package com.tiptech.documentationengine.parsers;

import com.tiptech.documentationengine.dto.*;
import org.springframework.stereotype.Component;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;

import java.io.IOException;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.util.*;
import java.util.regex.Pattern;
import java.util.regex.Matcher;

/**
 * Parser for API Specifications (OpenAPI, Swagger, RAML)
 * Extracts endpoints, schemas, and documentation from API specs
 */
@Component
public class ApiSpecParser implements DocumentParser {
    
    private static final Logger logger = LogManager.getLogger(ApiSpecParser.class);
    
    private final HttpClient httpClient = HttpClient.newHttpClient();
    
    @Override
    public ParsedDocumentResponse parse(DocumentSourceDTO source) {
        logger.info("Parsing API specification: {}", source.getUrl());
        
        ParsedDocumentResponse response = new ParsedDocumentResponse();
        response.setSourceUrl(source.getUrl());
        response.setSourceType(source.getType().toString());
        
        try {
            String content = fetchApiSpecContent(source);
            parseApiSpecContent(content, response);
            
            response.setDocumentId(generateDocumentId(source.getUrl()));
            response.setSuccess(true);
            
            logger.info("Successfully parsed API specification: {}", response.getTitle());
            
        } catch (Exception e) {
            logger.error("Error parsing API specification {}: {}", source.getUrl(), e.getMessage(), e);
            response.setSuccess(false);
            response.setErrorMessage("Failed to parse API specification: " + e.getMessage());
        }
        
        return response;
    }
    
    /**
     * Fetch API specification content
     */
    private String fetchApiSpecContent(DocumentSourceDTO source) throws IOException, InterruptedException {
        String url = source.getUrl();
        
        HttpRequest.Builder requestBuilder = HttpRequest.newBuilder()
            .uri(URI.create(url))
            .GET();
        
        // Add authentication if provided
        String token = source.getCredential("token");
        if (token != null) {
            requestBuilder.header("Authorization", "Bearer " + token);
        }
        
        String apiKey = source.getCredential("api_key");
        if (apiKey != null) {
            requestBuilder.header("X-API-Key", apiKey);
        }
        
        HttpRequest request = requestBuilder.build();
        HttpResponse<String> response = httpClient.send(request, HttpResponse.BodyHandlers.ofString());
        
        if (response.statusCode() != 200) {
            throw new RuntimeException("HTTP " + response.statusCode() + " when fetching API specification");
        }
        
        return response.body();
    }
    
    /**
     * Parse API specification content
     */
    private void parseApiSpecContent(String content, ParsedDocumentResponse response) {
        // Determine format (JSON/YAML)
        boolean isJson = content.trim().startsWith("{");
        
        if (isJson) {
            parseOpenApiJson(content, response);
        } else {
            parseOpenApiYaml(content, response);
        }
    }
    
    /**
     * Parse OpenAPI JSON specification
     */
    private void parseOpenApiJson(String json, ParsedDocumentResponse response) {
        // Extract basic info
        String title = extractJsonValue(json, "title");
        String description = extractJsonValue(json, "description");
        String version = extractJsonValue(json, "version");
        
        response.setTitle(title.isEmpty() ? "API Specification" : title);
        response.setContent(description);
        response.addMetadata("version", version);
        response.addMetadata("format", "OpenAPI/Swagger JSON");
        
        // Extract paths/endpoints
        List<ParsedDocumentResponse.DocumentSection> sections = extractEndpoints(json);
        response.setSections(sections);
        
        // Extract schemas as code snippets
        List<ParsedDocumentResponse.CodeSnippet> schemas = extractSchemas(json);
        response.setCodeSnippets(schemas);
    }
    
    /**
     * Parse OpenAPI YAML specification
     */
    private void parseOpenApiYaml(String yaml, ParsedDocumentResponse response) {
        // Extract basic info from YAML
        String title = extractYamlValue(yaml, "title");
        String description = extractYamlValue(yaml, "description");
        String version = extractYamlValue(yaml, "version");
        
        response.setTitle(title.isEmpty() ? "API Specification" : title);
        response.setContent(description);
        response.addMetadata("version", version);
        response.addMetadata("format", "OpenAPI/Swagger YAML");
        
        // Extract paths (simplified)
        List<ParsedDocumentResponse.DocumentSection> sections = extractYamlEndpoints(yaml);
        response.setSections(sections);
    }
    
    /**
     * Extract endpoints from JSON API spec
     */
    private List<ParsedDocumentResponse.DocumentSection> extractEndpoints(String json) {
        List<ParsedDocumentResponse.DocumentSection> sections = new ArrayList<>();
        
        // Find paths section
        Pattern pathsPattern = Pattern.compile("\"paths\"\\s*:\\s*\\{([^}]+(?:\\{[^}]*\\}[^}]*)*?)\\}", Pattern.DOTALL);
        Matcher pathsMatcher = pathsPattern.matcher(json);
        
        if (pathsMatcher.find()) {
            String pathsContent = pathsMatcher.group(1);
            
            // Extract individual paths
            Pattern pathPattern = Pattern.compile("\"([^\"]+)\"\\s*:\\s*\\{", Pattern.DOTALL);
            Matcher pathMatcher = pathPattern.matcher(pathsContent);
            
            int order = 0;
            while (pathMatcher.find()) {
                String path = pathMatcher.group(1);
                
                ParsedDocumentResponse.DocumentSection section = new ParsedDocumentResponse.DocumentSection();
                section.setTitle("Endpoint: " + path);
                section.setContent("API endpoint: " + path);
                section.setLevel(2);
                section.setOrder(order++);
                section.setId("endpoint-" + order);
                
                sections.add(section);
            }
        }
        
        return sections;
    }
    
    /**
     * Extract schemas from JSON API spec
     */
    private List<ParsedDocumentResponse.CodeSnippet> extractSchemas(String json) {
        List<ParsedDocumentResponse.CodeSnippet> snippets = new ArrayList<>();
        
        // Find components/schemas section
        Pattern schemasPattern = Pattern.compile("\"schemas\"\\s*:\\s*\\{([^}]+(?:\\{[^}]*\\}[^}]*)*?)\\}", Pattern.DOTALL);
        Matcher schemasMatcher = schemasPattern.matcher(json);
        
        if (schemasMatcher.find()) {
            String schemasContent = schemasMatcher.group(1);
            
            ParsedDocumentResponse.CodeSnippet snippet = new ParsedDocumentResponse.CodeSnippet();
            snippet.setLanguage("json");
            snippet.setCode(schemasContent);
            snippet.setTitle("API Schemas");
            
            snippets.add(snippet);
        }
        
        return snippets;
    }
    
    /**
     * Extract endpoints from YAML API spec
     */
    private List<ParsedDocumentResponse.DocumentSection> extractYamlEndpoints(String yaml) {
        List<ParsedDocumentResponse.DocumentSection> sections = new ArrayList<>();
        
        // Simple YAML path extraction
        Pattern pathPattern = Pattern.compile("^\\s+(/[^:]+):", Pattern.MULTILINE);
        Matcher pathMatcher = pathPattern.matcher(yaml);
        
        int order = 0;
        while (pathMatcher.find()) {
            String path = pathMatcher.group(1);
            
            ParsedDocumentResponse.DocumentSection section = new ParsedDocumentResponse.DocumentSection();
            section.setTitle("Endpoint: " + path);
            section.setContent("API endpoint: " + path);
            section.setLevel(2);
            section.setOrder(order++);
            section.setId("endpoint-" + order);
            
            sections.add(section);
        }
        
        return sections;
    }
    
    /**
     * Extract value from JSON
     */
    private String extractJsonValue(String json, String key) {
        Pattern pattern = Pattern.compile("\"" + key + "\"\\s*:\\s*\"([^\"]+)\"");
        Matcher matcher = pattern.matcher(json);
        return matcher.find() ? matcher.group(1) : "";
    }
    
    /**
     * Extract value from YAML
     */
    private String extractYamlValue(String yaml, String key) {
        Pattern pattern = Pattern.compile("^\\s*" + key + "\\s*:\\s*([^\\n]+)", Pattern.MULTILINE);
        Matcher matcher = pattern.matcher(yaml);
        if (matcher.find()) {
            return matcher.group(1).trim().replaceAll("^[\"']|[\"']$", "");
        }
        return "";
    }
    
    /**
     * Generate unique document ID
     */
    private String generateDocumentId(String url) {
        return "apispec_" + Math.abs(url.hashCode());
    }
    
    @Override
    public Set<DocumentSourceDTO.DocumentSourceType> getSupportedTypes() {
        return Set.of(DocumentSourceDTO.DocumentSourceType.API_SPEC);
    }
}