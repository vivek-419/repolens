package devPilot.backend.config;

import java.util.List;
import java.util.Map;
import java.util.stream.IntStream;

import org.springframework.ai.document.Document;
import org.springframework.ai.embedding.AbstractEmbeddingModel;
import org.springframework.ai.embedding.Embedding;
import org.springframework.ai.embedding.EmbeddingRequest;
import org.springframework.ai.embedding.EmbeddingResponse;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Primary;
import org.springframework.core.ParameterizedTypeReference;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.web.client.RestClient;

/**
 * Gemini's OpenAI-compatible /embeddings endpoint omits the {@code index} field
 * on each embedding item, which causes the strict openai-java SDK to throw
 * {@code `index` is not set}. This adapter calls the same endpoint via RestClient.
 */
@Configuration
@ConditionalOnProperty(name = "spring.ai.openai.embedding.model", havingValue = "gemini-embedding-001")
public class GeminiEmbeddingConfig {

    private static final ParameterizedTypeReference<Map<String, Object>> MAP_TYPE = new ParameterizedTypeReference<>() {
    };

    @Bean
    @Primary
    org.springframework.ai.embedding.EmbeddingModel geminiEmbeddingModel(
            RestClient.Builder restClientBuilder,
            @Value("${spring.ai.openai.base-url}") String baseUrl,
            @Value("${spring.ai.openai.api-key}") String apiKey,
            @Value("${spring.ai.openai.embedding.model}") String model,
            @Value("${spring.ai.openai.embedding.dimensions:1536}") int dimensions) {

        RestClient client = restClientBuilder
                .baseUrl(baseUrl)
                .defaultHeader(HttpHeaders.AUTHORIZATION, "Bearer " + apiKey)
                .defaultHeader(HttpHeaders.CONTENT_TYPE, MediaType.APPLICATION_JSON_VALUE)
                .build();

        return new AbstractEmbeddingModel() {
            @Override
            public int dimensions() {
                return dimensions;
            }

            @Override
            public float[] embed(Document document) {
                return embed(getEmbeddingContent(document));
            }

            @Override
            @SuppressWarnings("unchecked")
            public EmbeddingResponse call(EmbeddingRequest request) {
                List<String> inputs = request.getInstructions();
                if (inputs.isEmpty()) {
                    return new EmbeddingResponse(List.of());
                }

                Map<String, Object> body = Map.of(
                        "model", model,
                        "input", inputs,
                        "dimensions", dimensions);

                Map<String, Object> response = client.post()
                        .uri("/embeddings")
                        .body(body)
                        .retrieve()
                        .body(MAP_TYPE);

                List<Map<String, Object>> data = response != null
                        ? (List<Map<String, Object>>) response.get("data")
                        : List.of();

                List<Embedding> embeddings = IntStream.range(0, data.size())
                        .mapToObj(i -> {
                            List<Number> vec = (List<Number>) data.get(i).get("embedding");
                            float[] floats = new float[vec.size()];
                            for (int j = 0; j < vec.size(); j++) {
                                floats[j] = vec.get(j).floatValue();
                            }
                            return new Embedding(floats, i);
                        })
                        .toList();

                return new EmbeddingResponse(embeddings);
            }
        };
    }
}
