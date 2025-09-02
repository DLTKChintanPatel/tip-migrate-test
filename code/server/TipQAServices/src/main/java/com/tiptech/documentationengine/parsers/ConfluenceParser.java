package com.tiptech.documentationengine.parsers;

import com.tiptech.documentationengine.dto.*;
import org.springframework.stereotype.Component;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.jsoup.Jsoup;
import org.jsoup.nodes.Document;
import org.jsoup.nodes.Element;
import org.jsoup.select.Elements;

import java.io.IOException;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.util.*;
import java.util.regex.Pattern;
import java.util.regex.Matcher;

/**
 * Parser for Confluence documentation pages
 * Handles Confluence REST API and HTML content parsing
 */
@Component
public class ConfluenceParser implements DocumentParser {
    
    private static final Logger logger = LogManager.getLogger(ConfluenceParser.class);
    
    private final HttpClient httpClient = HttpClient.newHttpClient();
    private final Pattern codeBlockPattern = Pattern.compile("<ac:structured-macro ac:name=\"code\"[^>]*>(.*?)</ac:structured-macro>", Pattern.DOTALL);
    private final Pattern macroPattern = Pattern.compile("<ac:structured-macro[^>]*ac:name=\"([^\"]+)\"[^>]*>(.*?)</ac:structured-macro>", Pattern.DOTALL);
    
    @Override
    public ParsedDocumentResponse parse(DocumentSourceDTO source) {
        logger.info("Parsing Confluence document: {}", source.getUrl());
        
        ParsedDocumentResponse response = new ParsedDocumentResponse();
        response.setSourceUrl(source.getUrl());
        response.setSourceType(source.getType().toString());
        
        try {
            String content = fetchConfluenceContent(source);
            if (content == null || content.trim().isEmpty()) {
                throw new RuntimeException("Empty content received from Confluence");
            }
            
            parseConfluenceContent(content, response);
            
            response.setDocumentId(generateDocumentId(source.getUrl()));
            response.setSuccess(true);
            
            logger.info("Successfully parsed Confluence document: {} (sections: {}, links: {})", 
                       response.getTitle(), response.getSections().size(), response.getLinks().size());
            
        } catch (Exception e) {
            logger.error("Error parsing Confluence document {}: {}", source.getUrl(), e.getMessage(), e);
            response.setSuccess(false);
            response.setErrorMessage("Failed to parse Confluence document: " + e.getMessage());
        }
        
        return response;
    }
    
    /**
     * Fetch content from Confluence using REST API or direct HTML parsing
     */
    private String fetchConfluenceContent(DocumentSourceDTO source) throws IOException, InterruptedException {
        String url = source.getUrl();
        String username = source.getCredential("username");
        String token = source.getCredential("token");
        
        HttpRequest.Builder requestBuilder = HttpRequest.newBuilder()
            .uri(URI.create(url))
            .GET();
        
        // Add authentication if provided
        if (username != null && token != null) {
            String auth = Base64.getEncoder().encodeToString((username + ":" + token).getBytes());
            requestBuilder.header("Authorization", "Basic " + auth);
        }
        
        // Try to use Confluence REST API first
        if (url.contains("/wiki/spaces/") || url.contains("/display/")) {
            String apiUrl = convertToRestApiUrl(url);
            if (apiUrl != null) {
                try {
                    HttpRequest apiRequest = requestBuilder.uri(URI.create(apiUrl))
                        .header("Accept", "application/json")
                        .build();
                    
                    HttpResponse<String> apiResponse = httpClient.send(apiRequest, HttpResponse.BodyHandlers.ofString());
                    
                    if (apiResponse.statusCode() == 200) {
                        return parseConfluenceRestResponse(apiResponse.body());
                    }
                } catch (Exception e) {
                    logger.warn("Failed to use Confluence REST API, falling back to HTML parsing: {}", e.getMessage());
                }
            }
        }
        
        // Fallback to direct HTML parsing
        HttpRequest htmlRequest = requestBuilder.build();
        HttpResponse<String> htmlResponse = httpClient.send(htmlRequest, HttpResponse.BodyHandlers.ofString());
        
        if (htmlResponse.statusCode() != 200) {
            throw new RuntimeException("HTTP " + htmlResponse.statusCode() + " when fetching Confluence page");
        }
        
        return htmlResponse.body();
    }
    
    /**
     * Convert Confluence display URL to REST API URL
     */
    private String convertToRestApiUrl(String displayUrl) {
        try {
            // Extract page information from display URL
            Pattern pagePattern = Pattern.compile("/(display|wiki/spaces)/([^/]+)/(.*?)(?:\\?|$)");
            Matcher matcher = pagePattern.matcher(displayUrl);
            
            if (matcher.find()) {
                String baseUrl = displayUrl.substring(0, displayUrl.indexOf("/wiki/") != -1 ? 
                                                    displayUrl.indexOf("/wiki/") : displayUrl.indexOf("/display/"));
                String spaceKey = matcher.group(2);
                String pageTitle = matcher.group(3).replace('+', ' ');
                
                return String.format("%s/rest/api/content?spaceKey=%s&title=%s&expand=body.storage,metadata.labels,version", 
                                   baseUrl, spaceKey, java.net.URLEncoder.encode(pageTitle, "UTF-8"));
            }
        } catch (Exception e) {
            logger.debug("Could not convert to REST API URL: {}", e.getMessage());
        }
        return null;
    }
    
    /**
     * Parse Confluence REST API JSON response
     */
    private String parseConfluenceRestResponse(String jsonResponse) {
        // This would typically use a JSON parser like Jackson
        // For now, extract the storage format content
        Pattern contentPattern = Pattern.compile("\"value\"\\s*:\\s*\"(.*?)\"", Pattern.DOTALL);
        Matcher matcher = contentPattern.matcher(jsonResponse);
        
        if (matcher.find()) {
            return matcher.group(1)
                .replace("\\\"", "\"")
                .replace("\\n", "\n")
                .replace("\\r", "\r")
                .replace("\\t", "\t");
        }
        
        return jsonResponse;
    }
    
    /**
     * Parse Confluence HTML/Storage format content
     */
    private void parseConfluenceContent(String htmlContent, ParsedDocumentResponse response) {
        Document doc = Jsoup.parse(htmlContent);
        
        // Extract title
        String title = extractTitle(doc);
        response.setTitle(title);
        
        // Extract main content
        String mainContent = extractMainContent(doc);
        response.setContent(mainContent);
        
        // Extract sections
        List<ParsedDocumentResponse.DocumentSection> sections = extractSections(doc);
        response.setSections(sections);
        
        // Extract links
        List<ParsedDocumentResponse.DocumentLink> links = extractLinks(doc);
        response.setLinks(links);
        
        // Extract code snippets
        List<ParsedDocumentResponse.CodeSnippet> codeSnippets = extractCodeSnippets(htmlContent);
        response.setCodeSnippets(codeSnippets);
        
        // Extract metadata
        Map<String, Object> metadata = extractMetadata(doc);
        response.setMetadata(metadata);
        
        // Extract labels/tags
        List<String> tags = extractLabels(doc);
        response.setTags(tags);
    }
    
    /**
     * Extract document title
     */
    private String extractTitle(Document doc) {
        // Try different selectors for title
        Element titleElement = doc.selectFirst("h1.pagetitle");
        if (titleElement == null) {
            titleElement = doc.selectFirst(".page-title");
        }
        if (titleElement == null) {
            titleElement = doc.selectFirst("title");
        }
        if (titleElement == null) {
            titleElement = doc.selectFirst("h1");
        }
        
        return titleElement != null ? titleElement.text().trim() : "Untitled Document";
    }
    
    /**
     * Extract main content text
     */
    private String extractMainContent(Document doc) {
        Element contentElement = doc.selectFirst(".wiki-content");
        if (contentElement == null) {
            contentElement = doc.selectFirst(".page-content");
        }
        if (contentElement == null) {
            contentElement = doc.selectFirst("main");
        }
        if (contentElement == null) {
            contentElement = doc.body();
        }
        
        return contentElement != null ? contentElement.text() : "";
    }
    
    /**
     * Extract document sections
     */
    private List<ParsedDocumentResponse.DocumentSection> extractSections(Document doc) {
        List<ParsedDocumentResponse.DocumentSection> sections = new ArrayList<>();
        
        Elements headings = doc.select("h1, h2, h3, h4, h5, h6");
        
        for (int i = 0; i < headings.size(); i++) {
            Element heading = headings.get(i);
            String title = heading.text().trim();
            int level = Integer.parseInt(heading.tagName().substring(1)); // h1 -> 1, h2 -> 2, etc.
            
            // Get content until next heading of same or higher level
            StringBuilder content = new StringBuilder();
            Element next = heading.nextElementSibling();
            
            while (next != null && !isHeadingOfLevelOrHigher(next, level)) {
                if (!next.tagName().matches("h[1-6]")) {
                    content.append(next.text()).append(" ");
                }
                next = next.nextElementSibling();
            }
            
            ParsedDocumentResponse.DocumentSection section = new ParsedDocumentResponse.DocumentSection();
            section.setTitle(title);
            section.setContent(content.toString().trim());
            section.setLevel(level);
            section.setOrder(i);
            section.setId("section-" + i);
            
            sections.add(section);
        }
        
        return sections;
    }
    
    /**
     * Check if element is a heading of specified level or higher
     */
    private boolean isHeadingOfLevelOrHigher(Element element, int level) {
        String tagName = element.tagName().toLowerCase();
        if (tagName.matches("h[1-6]")) {
            int elementLevel = Integer.parseInt(tagName.substring(1));
            return elementLevel <= level;
        }
        return false;
    }
    
    /**
     * Extract document links
     */
    private List<ParsedDocumentResponse.DocumentLink> extractLinks(Document doc) {
        List<ParsedDocumentResponse.DocumentLink> links = new ArrayList<>();
        
        Elements linkElements = doc.select("a[href]");
        
        for (Element linkElement : linkElements) {
            String url = linkElement.attr("href");
            String title = linkElement.text().trim();
            
            if (url.isEmpty()) continue;
            
            ParsedDocumentResponse.DocumentLink.LinkType linkType;
            if (url.startsWith("http") || url.startsWith("https")) {
                linkType = ParsedDocumentResponse.DocumentLink.LinkType.EXTERNAL;
            } else if (url.contains("/display/") || url.contains("/wiki/")) {
                linkType = ParsedDocumentResponse.DocumentLink.LinkType.INTERNAL;
            } else if (url.contains("api") || url.contains("swagger")) {
                linkType = ParsedDocumentResponse.DocumentLink.LinkType.API_REFERENCE;
            } else {
                linkType = ParsedDocumentResponse.DocumentLink.LinkType.INTERNAL;
            }
            
            ParsedDocumentResponse.DocumentLink link = new ParsedDocumentResponse.DocumentLink();
            link.setUrl(url);
            link.setTitle(title.isEmpty() ? url : title);
            link.setType(linkType);
            
            links.add(link);
        }
        
        return links;
    }
    
    /**
     * Extract code snippets from Confluence macros
     */
    private List<ParsedDocumentResponse.CodeSnippet> extractCodeSnippets(String content) {
        List<ParsedDocumentResponse.CodeSnippet> snippets = new ArrayList<>();
        
        Matcher matcher = codeBlockPattern.matcher(content);
        
        while (matcher.find()) {
            String macroContent = matcher.group(1);
            
            // Extract language parameter
            String language = "text";
            Pattern langPattern = Pattern.compile("ac:parameter ac:name=\"language\">([^<]+)</ac:parameter>");
            Matcher langMatcher = langPattern.matcher(macroContent);
            if (langMatcher.find()) {
                language = langMatcher.group(1);
            }
            
            // Extract code content
            Pattern codeContentPattern = Pattern.compile("<ac:plain-text-body><!\\[CDATA\\[(.*?)\\]\\]></ac:plain-text-body>", Pattern.DOTALL);
            Matcher codeMatcher = codeContentPattern.matcher(macroContent);
            
            if (codeMatcher.find()) {
                String code = codeMatcher.group(1).trim();
                
                ParsedDocumentResponse.CodeSnippet snippet = new ParsedDocumentResponse.CodeSnippet();
                snippet.setLanguage(language);
                snippet.setCode(code);
                
                snippets.add(snippet);
            }
        }
        
        return snippets;
    }
    
    /**
     * Extract metadata from Confluence page
     */
    private Map<String, Object> extractMetadata(Document doc) {
        Map<String, Object> metadata = new HashMap<>();
        
        // Extract meta tags
        Elements metaTags = doc.select("meta");
        for (Element meta : metaTags) {
            String name = meta.attr("name");
            String content = meta.attr("content");
            if (!name.isEmpty() && !content.isEmpty()) {
                metadata.put(name, content);
            }
        }
        
        // Extract Confluence specific metadata
        Elements adfMeta = doc.select("[data-confluence-*]");
        for (Element element : adfMeta) {
            element.attributes().forEach(attr -> {
                if (attr.getKey().startsWith("data-confluence-")) {
                    metadata.put(attr.getKey(), attr.getValue());
                }
            });
        }
        
        return metadata;
    }
    
    /**
     * Extract labels/tags from Confluence page
     */
    private List<String> extractLabels(Document doc) {
        List<String> labels = new ArrayList<>();
        
        // Look for label elements
        Elements labelElements = doc.select(".labels .label, .page-metadata .label");
        
        for (Element labelElement : labelElements) {
            String label = labelElement.text().trim();
            if (!label.isEmpty() && !labels.contains(label)) {
                labels.add(label);
            }
        }
        
        return labels;
    }
    
    /**
     * Generate unique document ID from URL
     */
    private String generateDocumentId(String url) {
        return "confluence_" + Math.abs(url.hashCode());
    }
}