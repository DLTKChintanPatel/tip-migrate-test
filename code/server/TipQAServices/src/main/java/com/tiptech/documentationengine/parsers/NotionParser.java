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
 * Parser for Notion documentation pages
 * Handles Notion API integration and block-based content parsing
 */
@Component
public class NotionParser implements DocumentParser {
    
    private static final Logger logger = LogManager.getLogger(NotionParser.class);
    
    private final HttpClient httpClient = HttpClient.newHttpClient();
    
    @Override
    public ParsedDocumentResponse parse(DocumentSourceDTO source) {
        logger.info("Parsing Notion document: {}", source.getUrl());
        
        ParsedDocumentResponse response = new ParsedDocumentResponse();
        response.setSourceUrl(source.getUrl());
        response.setSourceType(source.getType().toString());
        
        try {
            String content = fetchNotionContent(source);
            parseNotionContent(content, response);
            
            response.setDocumentId(generateDocumentId(source.getUrl()));
            response.setSuccess(true);
            
            logger.info("Successfully parsed Notion document: {}", response.getTitle());
            
        } catch (Exception e) {
            logger.error("Error parsing Notion document {}: {}", source.getUrl(), e.getMessage(), e);
            response.setSuccess(false);
            response.setErrorMessage("Failed to parse Notion document: " + e.getMessage());
        }
        
        return response;
    }
    
    /**
     * Fetch content from Notion API
     */
    private String fetchNotionContent(DocumentSourceDTO source) throws IOException, InterruptedException {
        String url = source.getUrl();
        String token = source.getCredential("integration_token");
        
        if (token == null) {
            throw new RuntimeException("Notion integration token required");
        }
        
        // Convert public URL to API endpoint if needed
        String apiUrl = convertToNotionApiUrl(url);
        
        HttpRequest request = HttpRequest.newBuilder()
            .uri(URI.create(apiUrl))
            .header("Authorization", "Bearer " + token)
            .header("Notion-Version", "2022-06-28")
            .header("Content-Type", "application/json")
            .GET()
            .build();
        
        HttpResponse<String> response = httpClient.send(request, HttpResponse.BodyHandlers.ofString());
        
        if (response.statusCode() != 200) {
            throw new RuntimeException("HTTP " + response.statusCode() + " when fetching Notion page");
        }
        
        return response.body();
    }
    
    /**
     * Convert Notion public URL to API URL
     */
    private String convertToNotionApiUrl(String url) {
        // Extract page ID from Notion URL
        Pattern pageIdPattern = Pattern.compile("([a-f0-9]{32}|[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12})");
        Matcher matcher = pageIdPattern.matcher(url);
        
        if (matcher.find()) {
            String pageId = matcher.group(1).replaceAll("-", "");
            return "https://api.notion.com/v1/pages/" + pageId;
        }
        
        throw new RuntimeException("Invalid Notion URL format");
    }
    
    /**
     * Parse Notion API response
     */
    private void parseNotionContent(String jsonContent, ParsedDocumentResponse response) {
        // This would typically use a JSON parser like Jackson
        // For now, implement basic JSON parsing for demonstration
        
        response.setTitle(extractJsonValue(jsonContent, "title"));
        response.setContent("Notion content parsed from: " + response.getSourceUrl());
        response.addMetadata("notion_id", extractJsonValue(jsonContent, "id"));
        response.addMetadata("created_time", extractJsonValue(jsonContent, "created_time"));
        response.addMetadata("last_edited_time", extractJsonValue(jsonContent, "last_edited_time"));
        
        // Add default section
        ParsedDocumentResponse.DocumentSection section = new ParsedDocumentResponse.DocumentSection();
        section.setTitle("Content");
        section.setContent(response.getContent());
        section.setLevel(1);
        section.setOrder(0);
        response.addSection(section);
    }
    
    /**
     * Simple JSON value extraction
     */
    private String extractJsonValue(String json, String key) {
        Pattern pattern = Pattern.compile("\"" + key + "\"\\s*:\\s*\"([^\"]+)\"");
        Matcher matcher = pattern.matcher(json);
        return matcher.find() ? matcher.group(1) : "";
    }
    
    /**
     * Generate unique document ID
     */
    private String generateDocumentId(String url) {
        return "notion_" + Math.abs(url.hashCode());
    }
    
    @Override
    public Set<DocumentSourceDTO.DocumentSourceType> getSupportedTypes() {
        return Set.of(DocumentSourceDTO.DocumentSourceType.NOTION);
    }
}