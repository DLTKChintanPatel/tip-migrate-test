package com.tiptech.dela.service;

import com.tiptech.dela.model.*;
import com.tiptech.dela.repository.DelaSQLiteRepository;
import com.tiptech.tipqaservices.service.UserInfo;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.ai.chat.client.ChatClient;
import org.springframework.ai.document.Document;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

/**
 * DelaRAGOrchestrator - Main RAG Pipeline Orchestrator
 *
 * Coordinates the entire Retrieval-Augmented Generation pipeline:
 * 1. Extract user context from TIP UserInfo
 * 2. Perform hybrid search (vector + full-text)
 * 3. Filter results by TIP permissions
 * 4. Generate AI response with context
 * 5. Create citations with DMSN links
 * 6. Log query for audit
 *
 * Implements PBI 2491379: RAG Query Pipeline - Hybrid Search + LLM Integration
 *
 * @author Ramesh
 * @version 1.0.0
 */
public class DelaRAGOrchestrator {

    private static final Logger logger = LogManager.getLogger(DelaRAGOrchestrator.class);

    // Services injected via Spring XML
    private ChatClient chatClient;
    private DelaVectorSearchService vectorSearchService;
    private DelaPermissionFilterService permissionFilterService;
    private DelaCitationGeneratorService citationGenerator;
    private DelaSQLiteRepository sqliteRepository;
    private UserInfo userInfo;

    private boolean auditEnabled = true;

    /**
     * Process a user query through the complete RAG pipeline
     *
     * @param query User's natural language question
     * @return AI-generated response with citations
     */
    public DelaResponse processQuery(DelaQuery query) {
        long startTime = System.currentTimeMillis();

        try {
            logger.info("Processing Dela query for user: {}", userInfo.getLoginId());

            // Step 1: Create user context from TIP session
            DelaUserContext userContext = createUserContext();

            // Step 2: Verify user has Dela access
            if (!permissionFilterService.hasDelaAccess(userContext)) {
                logger.warn("User {} does not have Dela access", userContext.getLoginId());
                return createAccessDeniedResponse();
            }

            // Step 3: Hybrid search (vector + full-text)
            // Active RAG queries are handled via DelaController → PythonVectorService.
            // This orchestrator is an architectural reference; wire vectorSearchService
            // here when migrating queries to use this pipeline directly.
            List<Document> relevantDocuments = new java.util.ArrayList<>();
            logger.warn("Hybrid search not wired in this orchestrator — queries routed via PythonVectorService");

            // Step 4: Permission filtering
            List<Document> authorizedDocuments = permissionFilterService.filterDocuments(
                relevantDocuments,
                userContext
            );

            if (authorizedDocuments.isEmpty()) {
                logger.info("No authorized documents found for query");
                return createNoResultsResponse();
            }

            // Step 5: Build document context for LLM
            String documentContext = buildDocumentContext(authorizedDocuments);

            // Step 6: Generate AI response using Spring AI ChatClient
            String aiResponse = generateAIResponse(query.getQuestion(), documentContext);

            // Step 7: Generate citations with DMSN links
            List<Citation> citations = citationGenerator.generateCitations(authorizedDocuments);

            // Step 8: Build final response
            long processingTime = System.currentTimeMillis() - startTime;

            DelaResponse response = DelaResponse.builder()
                .answer(aiResponse)
                .citations(citations)
                .sourceCount(authorizedDocuments.size())
                .processingTimeMs(processingTime)
                .conversationId(query.getSessionId())
                .build();

            // Step 9: Log query for audit
            if (auditEnabled && sqliteRepository != null) {
                sqliteRepository.logQuery(userContext, query.getQuestion(),
                    authorizedDocuments.size(), processingTime, query.getSessionId());
            }

            logger.info("Query processed successfully in {} ms", processingTime);
            return response;

        } catch (Exception e) {
            logger.error("Error processing Dela query", e);
            return createErrorResponse(e);
        }
    }

    /**
     * Generate AI response using Spring AI ChatClient
     */
    private String generateAIResponse(String question, String documentContext) {
        if (chatClient == null) {
            logger.error("ChatClient not configured");
            return "I'm sorry, but the AI service is not properly configured. Please contact your administrator.";
        }

        try {
            String systemPrompt = buildSystemPrompt();
            String userPrompt = buildUserPrompt(question, documentContext);

            // Use Spring AI ChatClient fluent API
            String response = chatClient.prompt()
                .system(systemPrompt)
                .user(userPrompt)
                .call()
                .content();

            return response;

        } catch (Exception e) {
            logger.error("AI response generation failed", e);
            return "I encountered an error generating a response. Please try rephrasing your question.";
        }
    }

    /**
     * Build system prompt for AI
     */
    private String buildSystemPrompt() {
        return """
            You are Dela, an AI assistant integrated with the TIP Quality Assurance system.
            Your role is to help users find information from their internal documentation.

            IMPORTANT INSTRUCTIONS:
            - Answer questions based ONLY on the provided document context
            - Be factual, clear, and concise
            - If the context doesn't contain the answer, explicitly say so
            - Include specific references to document names or sections when possible
            - Never speculate or add information not in the context
            - Format responses in clear, professional language
            - Cite sources using the format: [Document Title (Rev. X)]
            """;
    }

    /**
     * Build user prompt with document context
     */
    private String buildUserPrompt(String question, String documentContext) {
        return String.format("""
            Document Context:
            %s

            User Question:
            %s

            Please provide a helpful answer based only on the document context above.
            Include citations to specific documents when referencing information.
            """, documentContext, question);
    }

    /**
     * Build document context string from retrieved documents
     */
    private String buildDocumentContext(List<Document> documents) {
        return documents.stream()
            .map(doc -> {
                String title = (String) doc.getMetadata().getOrDefault("fileName", "Unknown");
                String dmsn = (String) doc.getMetadata().get("dmsn");
                String content = doc.getContent();
                return String.format("[Document: %s (DMSN: %s)]\n%s\n", title, dmsn, content);
            })
            .collect(Collectors.joining("\n---\n"));
    }

    /**
     * Create user context from TIP UserInfo service
     */
    @SuppressWarnings("unchecked")
    private DelaUserContext createUserContext() {
        return DelaUserContext.builder()
            .loginId(userInfo.getLoginId())
            .businessUnit(userInfo.getBusinessUnit())
            .deptResp(userInfo.getDeptResp())
            .menuAccessMap((Map<String, Object>) (Map<?, ?>) userInfo.getMenuAccessMap())
            .firstName(userInfo.getFirstName())
            .lastName(userInfo.getLastName())
            .build();
    }

    // Response factory methods

    private DelaResponse createNoResultsResponse() {
        return DelaResponse.builder()
            .answer("I couldn't find that information in your available documents. " +
                   "Please try rephrasing your question or contact your document administrator.")
            .citations(List.of())
            .sourceCount(0)
            .build();
    }

    private DelaResponse createErrorResponse(Exception e) {
        return DelaResponse.builder()
            .answer("I encountered an error processing your question. Please try again later.")
            .error(e.getMessage())
            .sourceCount(0)
            .build();
    }

    private DelaResponse createAccessDeniedResponse() {
        return DelaResponse.builder()
            .answer("You do not have access to the Dela AI Assistant. Please contact your administrator.")
            .error("Access denied")
            .sourceCount(0)
            .build();
    }

    // Setters for Spring XML configuration

    public void setChatClient(ChatClient chatClient) {
        this.chatClient = chatClient;
        logger.info("ChatClient configured");
    }

    public void setVectorSearchService(DelaVectorSearchService vectorSearchService) {
        this.vectorSearchService = vectorSearchService;
    }

    public void setPermissionFilterService(DelaPermissionFilterService permissionFilterService) {
        this.permissionFilterService = permissionFilterService;
    }

    public void setCitationGenerator(DelaCitationGeneratorService citationGenerator) {
        this.citationGenerator = citationGenerator;
    }

    public void setSqliteRepository(DelaSQLiteRepository sqliteRepository) {
        this.sqliteRepository = sqliteRepository;
    }

    public void setUserInfo(UserInfo userInfo) {
        this.userInfo = userInfo;
    }

    public void setAuditEnabled(boolean auditEnabled) {
        this.auditEnabled = auditEnabled;
        logger.info("Query audit logging {}", auditEnabled ? "ENABLED" : "DISABLED");
    }
}
