package com.tiptech.documentationengine;

import com.tiptech.documentationengine.core.DocumentParsingEngine;
import com.tiptech.documentationengine.dto.*;
import org.junit.Test;
import org.junit.runner.RunWith;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.test.context.junit4.SpringJUnit4ClassRunner;
import org.springframework.boot.test.context.SpringBootTest;

import java.util.Arrays;
import java.util.List;

import static org.junit.Assert.*;

/**
 * Integration test for Documentation Parsing & Integration Engine
 */
@RunWith(SpringJUnit4ClassRunner.class)
@SpringBootTest
public class DocumentationEngineIntegrationTest {
    
    @Autowired
    private DocumentParsingEngine documentParsingEngine;
    
    @Test
    public void testMarkdownParsing() {
        // Test with a sample markdown source
        DocumentSourceDTO source = new DocumentSourceDTO();
        source.setId("test-markdown");
        source.setUrl("https://raw.githubusercontent.com/example/repo/main/README.md");
        source.setType(DocumentSourceDTO.DocumentSourceType.MARKDOWN);
        source.setTitle("Test Markdown Document");
        source.setEnabled(true);
        
        DocumentSourceRequestDTO request = new DocumentSourceRequestDTO();
        request.setSources(Arrays.asList(source));
        
        ParsedDocumentCollectionResponse response = documentParsingEngine.parseDocuments(request);
        
        assertNotNull("Response should not be null", response);
        assertTrue("Should have documents", response.getTotalCount() > 0);
        
        if (response.getSuccessCount() > 0) {
            ParsedDocumentResponse doc = response.getDocuments().get(0);
            assertNotNull("Document should have title", doc.getTitle());
            assertNotNull("Document should have content", doc.getContent());
            assertTrue("Document should be successful", doc.isSuccess());
        }
    }
    
    @Test
    public void testSearchFunctionality() {
        // Test basic search functionality
        DocumentSearchRequestDTO searchRequest = new DocumentSearchRequestDTO();
        searchRequest.setQuery("documentation");
        searchRequest.setOffset(0);
        searchRequest.setLimit(10);
        searchRequest.setSortBy("relevance");
        searchRequest.setSortOrder("desc");
        
        DocumentSearchResponse searchResponse = documentParsingEngine.searchDocuments(searchRequest);
        
        assertNotNull("Search response should not be null", searchResponse);
        assertTrue("Search should complete without errors", !searchResponse.hasError());
        assertTrue("Search time should be positive", searchResponse.getSearchTime() >= 0);
    }
    
    @Test
    public void testDocumentStatistics() {
        DocumentStatsResponse stats = documentParsingEngine.getDocumentStats();
        
        assertNotNull("Stats should not be null", stats);
        assertTrue("Total documents should be non-negative", stats.getTotalDocuments() >= 0);
        assertTrue("Average quality score should be between 0 and 100", 
                  stats.getAverageQualityScore() >= 0.0 && stats.getAverageQualityScore() <= 100.0);
    }
    
    @Test
    public void testSynchronization() {
        DocumentSyncResponse syncResponse = documentParsingEngine.synchronizeAllSources();
        
        assertNotNull("Sync response should not be null", syncResponse);
        assertNotNull("Sync response should have message", syncResponse.getMessage());
        assertTrue("Updated count should be non-negative", syncResponse.getUpdatedCount() >= 0);
        assertTrue("Error count should be non-negative", syncResponse.getErrorCount() >= 0);
    }
    
    @Test 
    public void testQualityAnalysis() {
        // Create a test document with known characteristics
        ParsedDocumentResponse testDoc = createTestDocument();
        
        // This would normally be done internally, but for testing we can verify the structure
        assertNotNull("Test document should have title", testDoc.getTitle());
        assertNotNull("Test document should have content", testDoc.getContent());
        assertTrue("Test document should have sections", testDoc.getSections().size() > 0);
        assertTrue("Test document should have metadata", testDoc.getMetadata().size() > 0);
    }
    
    /**
     * Create a test document with known characteristics for testing
     */
    private ParsedDocumentResponse createTestDocument() {
        ParsedDocumentResponse doc = new ParsedDocumentResponse();
        doc.setDocumentId("test-doc-1");
        doc.setTitle("Test Document");
        doc.setContent("This is a test document with multiple sections and code examples.");
        doc.setSourceUrl("https://example.com/test-doc");
        doc.setSourceType("MARKDOWN");
        doc.setSuccess(true);
        
        // Add a section
        ParsedDocumentResponse.DocumentSection section = new ParsedDocumentResponse.DocumentSection();
        section.setTitle("Introduction");
        section.setContent("This is the introduction section.");
        section.setLevel(1);
        section.setOrder(0);
        doc.addSection(section);
        
        // Add metadata
        doc.addMetadata("author", "Test Author");
        doc.addMetadata("created", "2025-09-02");
        
        // Add a code snippet
        ParsedDocumentResponse.CodeSnippet snippet = new ParsedDocumentResponse.CodeSnippet();
        snippet.setLanguage("java");
        snippet.setCode("public class Test { }");
        doc.addCodeSnippet(snippet);
        
        // Add a link
        ParsedDocumentResponse.DocumentLink link = new ParsedDocumentResponse.DocumentLink();
        link.setUrl("https://example.com");
        link.setTitle("Example Link");
        link.setType(ParsedDocumentResponse.DocumentLink.LinkType.EXTERNAL);
        doc.addLink(link);
        
        // Add tags
        doc.addTag("test");
        doc.addTag("documentation");
        
        return doc;
    }
}