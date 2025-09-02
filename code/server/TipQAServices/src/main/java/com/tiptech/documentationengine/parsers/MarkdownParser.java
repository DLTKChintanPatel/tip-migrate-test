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
 * Parser for Markdown documentation files
 * Handles GitHub, GitLab, and local Markdown files
 */
@Component
public class MarkdownParser implements DocumentParser {
    
    private static final Logger logger = LogManager.getLogger(MarkdownParser.class);
    
    private final HttpClient httpClient = HttpClient.newHttpClient();
    
    // Markdown regex patterns
    private final Pattern headingPattern = Pattern.compile("^(#{1,6})\\s+(.*)$", Pattern.MULTILINE);
    private final Pattern codeBlockPattern = Pattern.compile("```(\\w*)\\n([\\s\\S]*?)```", Pattern.MULTILINE);
    private final Pattern inlineCodePattern = Pattern.compile("`([^`]+)`");
    private final Pattern linkPattern = Pattern.compile("\\[([^\\]]+)\\]\\(([^)]+)\\)");
    private final Pattern imagePattern = Pattern.compile("!\\[([^\\]]*)\\]\\(([^)]+)\\)");
    private final Pattern frontMatterPattern = Pattern.compile("^---\\n([\\s\\S]*?)\\n---\\n", Pattern.MULTILINE);
    private final Pattern listPattern = Pattern.compile("^(\\s*)[*+-]\\s+(.*)$", Pattern.MULTILINE);
    private final Pattern tablePattern = Pattern.compile("^\\|(.*)\\|$", Pattern.MULTILINE);
    
    @Override
    public ParsedDocumentResponse parse(DocumentSourceDTO source) {
        logger.info("Parsing Markdown document: {}", source.getUrl());
        
        ParsedDocumentResponse response = new ParsedDocumentResponse();
        response.setSourceUrl(source.getUrl());
        response.setSourceType(source.getType().toString());
        
        try {
            String markdownContent = fetchMarkdownContent(source);
            if (markdownContent == null || markdownContent.trim().isEmpty()) {
                throw new RuntimeException("Empty Markdown content received");
            }
            
            parseMarkdownContent(markdownContent, response);
            
            response.setDocumentId(generateDocumentId(source.getUrl()));
            response.setSuccess(true);
            
            logger.info("Successfully parsed Markdown document: {} (sections: {}, code blocks: {})", 
                       response.getTitle(), response.getSections().size(), response.getCodeSnippets().size());
            
        } catch (Exception e) {
            logger.error("Error parsing Markdown document {}: {}", source.getUrl(), e.getMessage(), e);
            response.setSuccess(false);
            response.setErrorMessage("Failed to parse Markdown document: " + e.getMessage());
        }
        
        return response;
    }
    
    /**
     * Fetch Markdown content from URL or file path
     */
    private String fetchMarkdownContent(DocumentSourceDTO source) throws IOException, InterruptedException {
        String url = source.getUrl();
        
        // Handle GitHub raw URLs
        if (url.contains("github.com") && !url.contains("raw.githubusercontent.com")) {
            url = convertToGitHubRawUrl(url);
        }
        
        // Handle GitLab raw URLs
        if (url.contains("gitlab.com") && !url.contains("raw")) {
            url = convertToGitLabRawUrl(url);
        }
        
        HttpRequest.Builder requestBuilder = HttpRequest.newBuilder()
            .uri(URI.create(url))
            .GET();
        
        // Add authentication for private repositories
        String token = source.getCredential("token");
        if (token != null) {
            if (url.contains("github.com")) {
                requestBuilder.header("Authorization", "token " + token);
            } else if (url.contains("gitlab.com")) {
                requestBuilder.header("PRIVATE-TOKEN", token);
            }
        }
        
        HttpRequest request = requestBuilder.build();
        HttpResponse<String> httpResponse = httpClient.send(request, HttpResponse.BodyHandlers.ofString());
        
        if (httpResponse.statusCode() != 200) {
            throw new RuntimeException("HTTP " + httpResponse.statusCode() + " when fetching Markdown file");
        }
        
        return httpResponse.body();
    }
    
    /**
     * Convert GitHub repository URL to raw content URL
     */
    private String convertToGitHubRawUrl(String url) {
        return url.replace("github.com", "raw.githubusercontent.com")
                 .replace("/blob/", "/");
    }
    
    /**
     * Convert GitLab repository URL to raw content URL
     */
    private String convertToGitLabRawUrl(String url) {
        return url.replace("/-/blob/", "/-/raw/");
    }
    
    /**
     * Parse Markdown content into structured response
     */
    private void parseMarkdownContent(String content, ParsedDocumentResponse response) {
        // Remove and parse front matter first
        Map<String, Object> frontMatter = extractFrontMatter(content);
        content = removeFrontMatter(content);
        
        // Set basic document info
        String title = extractTitle(content, frontMatter);
        response.setTitle(title);
        response.setContent(stripMarkdown(content));
        response.setMetadata(frontMatter);
        
        // Extract structured elements
        List<ParsedDocumentResponse.DocumentSection> sections = extractSections(content);
        response.setSections(sections);
        
        List<ParsedDocumentResponse.CodeSnippet> codeSnippets = extractCodeSnippets(content);
        response.setCodeSnippets(codeSnippets);
        
        List<ParsedDocumentResponse.DocumentLink> links = extractLinks(content);
        response.setLinks(links);
        
        List<String> tags = extractTags(frontMatter);
        response.setTags(tags);
        
        // Add markdown-specific metadata
        response.addMetadata("word_count", countWords(content));
        response.addMetadata("line_count", content.split("\n").length);
        response.addMetadata("has_table_of_contents", hasTableOfContents(content));
        response.addMetadata("heading_count", countHeadings(content));
    }
    
    /**
     * Extract YAML front matter from Markdown
     */
    private Map<String, Object> extractFrontMatter(String content) {
        Map<String, Object> frontMatter = new HashMap<>();
        
        Matcher matcher = frontMatterPattern.matcher(content);
        if (matcher.find()) {
            String yamlContent = matcher.group(1);
            frontMatter = parseSimpleYaml(yamlContent);
        }
        
        return frontMatter;
    }
    
    /**
     * Remove front matter from content
     */
    private String removeFrontMatter(String content) {
        return frontMatterPattern.matcher(content).replaceFirst("");
    }
    
    /**
     * Simple YAML parser for front matter (basic key-value pairs)
     */
    private Map<String, Object> parseSimpleYaml(String yaml) {
        Map<String, Object> result = new HashMap<>();
        
        String[] lines = yaml.split("\n");
        for (String line : lines) {
            line = line.trim();
            if (line.isEmpty() || line.startsWith("#")) continue;
            
            int colonIndex = line.indexOf(':');
            if (colonIndex > 0) {
                String key = line.substring(0, colonIndex).trim();
                String value = line.substring(colonIndex + 1).trim();
                
                // Remove quotes if present
                if ((value.startsWith("\"") && value.endsWith("\"")) || 
                    (value.startsWith("'") && value.endsWith("'"))) {
                    value = value.substring(1, value.length() - 1);
                }
                
                // Handle arrays (simple comma-separated values)
                if (value.startsWith("[") && value.endsWith("]")) {
                    value = value.substring(1, value.length() - 1);
                    List<String> array = Arrays.asList(value.split(","));
                    array = array.stream().map(String::trim).toList();
                    result.put(key, array);
                } else {
                    result.put(key, value);
                }
            }
        }
        
        return result;
    }
    
    /**
     * Extract document title from content or front matter
     */
    private String extractTitle(String content, Map<String, Object> frontMatter) {
        // Check front matter first
        Object titleObj = frontMatter.get("title");
        if (titleObj != null) {
            return titleObj.toString();
        }
        
        // Look for first H1 heading
        Matcher matcher = headingPattern.matcher(content);
        if (matcher.find()) {
            String hashes = matcher.group(1);
            if (hashes.equals("#")) { // H1 only
                return matcher.group(2).trim();
            }
        }
        
        return "Untitled Document";
    }
    
    /**
     * Extract document sections based on headings
     */
    private List<ParsedDocumentResponse.DocumentSection> extractSections(String content) {
        List<ParsedDocumentResponse.DocumentSection> sections = new ArrayList<>();
        
        Matcher matcher = headingPattern.matcher(content);
        List<HeadingInfo> headings = new ArrayList<>();
        
        while (matcher.find()) {
            HeadingInfo heading = new HeadingInfo();
            heading.level = matcher.group(1).length();
            heading.title = matcher.group(2).trim();
            heading.start = matcher.end();
            headings.add(heading);
        }
        
        // Extract content for each section
        for (int i = 0; i < headings.size(); i++) {
            HeadingInfo heading = headings.get(i);
            int contentStart = heading.start;
            int contentEnd = (i < headings.size() - 1) ? headings.get(i + 1).start : content.length();
            
            String sectionContent = content.substring(contentStart, contentEnd).trim();
            sectionContent = stripMarkdown(sectionContent);
            
            ParsedDocumentResponse.DocumentSection section = new ParsedDocumentResponse.DocumentSection();
            section.setTitle(heading.title);
            section.setContent(sectionContent);
            section.setLevel(heading.level);
            section.setOrder(i);
            section.setId("section-" + i);
            
            sections.add(section);
        }
        
        return sections;
    }
    
    /**
     * Extract code snippets from code blocks
     */
    private List<ParsedDocumentResponse.CodeSnippet> extractCodeSnippets(String content) {
        List<ParsedDocumentResponse.CodeSnippet> snippets = new ArrayList<>();
        
        Matcher matcher = codeBlockPattern.matcher(content);
        
        while (matcher.find()) {
            String language = matcher.group(1);
            String code = matcher.group(2).trim();
            
            if (language.isEmpty()) {
                language = "text";
            }
            
            ParsedDocumentResponse.CodeSnippet snippet = new ParsedDocumentResponse.CodeSnippet();
            snippet.setLanguage(language);
            snippet.setCode(code);
            
            snippets.add(snippet);
        }
        
        return snippets;
    }
    
    /**
     * Extract links from Markdown
     */
    private List<ParsedDocumentResponse.DocumentLink> extractLinks(String content) {
        List<ParsedDocumentResponse.DocumentLink> links = new ArrayList<>();
        
        Matcher matcher = linkPattern.matcher(content);
        
        while (matcher.find()) {
            String title = matcher.group(1);
            String url = matcher.group(2);
            
            ParsedDocumentResponse.DocumentLink.LinkType linkType;
            if (url.startsWith("http") || url.startsWith("https")) {
                linkType = ParsedDocumentResponse.DocumentLink.LinkType.EXTERNAL;
            } else if (url.startsWith("#")) {
                linkType = ParsedDocumentResponse.DocumentLink.LinkType.INTERNAL;
            } else if (url.contains("api") || url.contains("swagger")) {
                linkType = ParsedDocumentResponse.DocumentLink.LinkType.API_REFERENCE;
            } else {
                linkType = ParsedDocumentResponse.DocumentLink.LinkType.INTERNAL;
            }
            
            ParsedDocumentResponse.DocumentLink link = new ParsedDocumentResponse.DocumentLink();
            link.setUrl(url);
            link.setTitle(title);
            link.setType(linkType);
            
            links.add(link);
        }
        
        return links;
    }
    
    /**
     * Extract tags from front matter
     */
    private List<String> extractTags(Map<String, Object> frontMatter) {
        List<String> tags = new ArrayList<>();
        
        Object tagsObj = frontMatter.get("tags");
        if (tagsObj instanceof List) {
            @SuppressWarnings("unchecked")
            List<String> tagsList = (List<String>) tagsObj;
            tags.addAll(tagsList);
        } else if (tagsObj instanceof String) {
            // Handle comma-separated tags
            String[] tagArray = tagsObj.toString().split(",");
            for (String tag : tagArray) {
                tags.add(tag.trim());
            }
        }
        
        Object keywordsObj = frontMatter.get("keywords");
        if (keywordsObj instanceof List) {
            @SuppressWarnings("unchecked")
            List<String> keywordsList = (List<String>) keywordsObj;
            tags.addAll(keywordsList);
        }
        
        return tags;
    }
    
    /**
     * Strip Markdown formatting from text
     */
    private String stripMarkdown(String content) {
        // Remove headings
        content = headingPattern.matcher(content).replaceAll("$2");
        
        // Remove code blocks
        content = codeBlockPattern.matcher(content).replaceAll("");
        
        // Remove inline code
        content = inlineCodePattern.matcher(content).replaceAll("$1");
        
        // Remove links (keep text)
        content = linkPattern.matcher(content).replaceAll("$1");
        
        // Remove images
        content = imagePattern.matcher(content).replaceAll("$1");
        
        // Remove bold/italic
        content = content.replaceAll("\\*\\*([^*]+)\\*\\*", "$1");
        content = content.replaceAll("\\*([^*]+)\\*", "$1");
        content = content.replaceAll("__([^_]+)__", "$1");
        content = content.replaceAll("_([^_]+)_", "$1");
        
        // Remove list markers
        content = listPattern.matcher(content).replaceAll("$1$2");
        
        // Clean up extra whitespace
        content = content.replaceAll("\n+", " ");
        content = content.trim();
        
        return content;
    }
    
    /**
     * Count words in content
     */
    private int countWords(String content) {
        String cleanContent = stripMarkdown(content);
        return cleanContent.split("\\s+").length;
    }
    
    /**
     * Check if document has table of contents
     */
    private boolean hasTableOfContents(String content) {
        String lowerContent = content.toLowerCase();
        return lowerContent.contains("table of contents") || 
               lowerContent.contains("toc") ||
               lowerContent.matches(".*- \\[.*\\]\\(#.*\\).*");
    }
    
    /**
     * Count headings in document
     */
    private int countHeadings(String content) {
        Matcher matcher = headingPattern.matcher(content);
        int count = 0;
        while (matcher.find()) {
            count++;
        }
        return count;
    }
    
    /**
     * Generate unique document ID from URL
     */
    private String generateDocumentId(String url) {
        return "markdown_" + Math.abs(url.hashCode());
    }
    
    @Override
    public Set<DocumentSourceDTO.DocumentSourceType> getSupportedTypes() {
        return Set.of(DocumentSourceDTO.DocumentSourceType.MARKDOWN);
    }
    
    /**
     * Helper class for heading information
     */
    private static class HeadingInfo {
        int level;
        String title;
        int start;
    }
}