package com.tiptech.dela.service;

import com.tiptech.dela.model.Citation;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.ai.document.Document;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;


/**
 * DelaCitationGeneratorService - Generate Citations for Retrieved Documents
 *
 * Creates properly formatted citations with clickable links back to TIP
 * document viewer using DMSN.
 *
 * @author Ramesh
 * @version 1.0.0
 */
public class DelaCitationGeneratorService {

    private static final Logger logger = LogManager.getLogger(DelaCitationGeneratorService.class);

    private String tipDocumentViewerUrlPattern = "/TipQAWeb/dm/document/view?dmsn={dmsn}";

    /**
     * Generate citations from retrieved documents
     *
     * @param documents Retrieved documents with metadata
     * @return List of formatted citations
     */
    public List<Citation> generateCitations(List<Document> documents) {
        List<Citation> citations = new ArrayList<>();

        if (documents == null || documents.isEmpty()) {
            return citations;
        }

        for (Document document : documents) {
            try {
                Citation citation = generateCitation(document);
                if (citation != null) {
                    citations.add(citation);
                }
            } catch (Exception e) {
                logger.error("Failed to generate citation for document", e);
            }
        }

        logger.debug("Generated {} citations from {} documents", citations.size(), documents.size());
        return citations;
    }

    /**
     * Generate a single citation from a document
     */
    private Citation generateCitation(Document document) {
        Map<String, Object> metadata = document.getMetadata();

        String dmsn = (String) metadata.get("dmsn");
        if (dmsn == null || dmsn.isEmpty()) {
            logger.warn("Document missing DMSN, cannot generate citation");
            return null;
        }

        String documentTitle = (String) metadata.getOrDefault("documentTitle", "");
        String fileName = (String) metadata.getOrDefault("fileName", "");
        String revisionNumber = (String) metadata.getOrDefault("revisionNumber", "");

        // Generate link to TIP document viewer
        String link = tipDocumentViewerUrlPattern.replace("{dmsn}", dmsn);

        // Get relevance score if available
        Double relevanceScore = null;
        if (metadata.containsKey("distance")) {
            // Convert distance to relevance score (1 - distance for cosine)
            Double distance = (Double) metadata.get("distance");
            relevanceScore = 1.0 - distance;
        }

        return Citation.builder()
            .dmsn(dmsn)
            .documentTitle(documentTitle)
            .fileName(fileName)
            .revisionNumber(revisionNumber)
            .link(link)
            .relevanceScore(relevanceScore)
            .build();
    }

    /**
     * Format citation for display
     *
     * @param citation Citation to format
     * @return Formatted citation string
     */
    public String formatCitation(Citation citation) {
        StringBuilder formatted = new StringBuilder();

        // Format: "Document Title (Rev. X) - filename.pdf"
        if (citation.getDocumentTitle() != null && !citation.getDocumentTitle().isEmpty()) {
            formatted.append(citation.getDocumentTitle());
        } else {
            formatted.append(citation.getFileName());
        }

        if (citation.getRevisionNumber() != null && !citation.getRevisionNumber().isEmpty()) {
            formatted.append(" (Rev. ").append(citation.getRevisionNumber()).append(")");
        }

        if (citation.getSection() != null && !citation.getSection().isEmpty()) {
            formatted.append(" - ").append(citation.getSection());
        }

        return formatted.toString();
    }

    // Setter for Spring XML configuration
    public void setTipDocumentViewerUrlPattern(String urlPattern) {
        this.tipDocumentViewerUrlPattern = urlPattern;
    }
}
