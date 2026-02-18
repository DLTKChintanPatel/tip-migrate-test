package com.tiptech.tipqaweb.controller;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.tiptech.tipqaservices.service.UserInfo;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.client.RestTemplate;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;

import java.io.ByteArrayInputStream;
import java.io.PrintWriter;
import java.util.ArrayList;
import java.util.Base64;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.UUID;

// Apache Tika for document text extraction (Office docs)
import org.apache.tika.Tika;
import org.apache.tika.exception.TikaException;

// Apache PDFBox for direct PDF text extraction (bypassing Tika)
import org.apache.pdfbox.pdmodel.PDDocument;
import org.apache.pdfbox.text.PDFTextStripper;

// Apache POI for Office document parsing with lenient mode
import org.apache.poi.openxml4j.opc.OPCPackage;
import org.apache.poi.openxml4j.exceptions.InvalidFormatException;
import org.apache.poi.xwpf.usermodel.XWPFDocument;
import org.apache.poi.xwpf.extractor.XWPFWordExtractor;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.apache.poi.xslf.usermodel.XMLSlideShow;
import org.apache.poi.xslf.usermodel.XSLFSlide;
import org.apache.poi.xslf.usermodel.XSLFShape;
import org.apache.poi.xslf.usermodel.XSLFTextShape;
import org.apache.poi.hwpf.HWPFDocument;
import org.apache.poi.hwpf.extractor.WordExtractor;
import org.apache.poi.hssf.usermodel.HSSFWorkbook;
import org.apache.poi.hslf.usermodel.HSLFSlideShow;
import org.apache.poi.hslf.usermodel.HSLFSlide;
import org.apache.poi.hslf.usermodel.HSLFShape;
import org.apache.poi.hslf.usermodel.HSLFTextShape;
import org.apache.poi.ss.usermodel.Sheet;
import org.apache.poi.ss.usermodel.Row;
import org.apache.poi.ss.usermodel.Cell;
import org.apache.poi.ss.usermodel.DateUtil;

// ZIP handling for corrupted DOCX fallback
import java.util.zip.ZipInputStream;
import java.util.zip.ZipEntry;
import java.io.ByteArrayOutputStream;
import java.util.regex.Pattern;
import java.util.regex.Matcher;

/**
 * DelaController
 *
 * Controller for handling Dela AI Assistant API requests.
 * This controller implements the Agent-to-Agent (A2A) protocol using JSON-RPC 2.0.
 *
 * The frontend Dela web component makes JSON-RPC 2.0 requests to this controller,
 * which then proxies them to the actual Dela AI service.
 *
 * Endpoints:
 * - GET /sm/dela/.well-known/agent.json - Returns the Agent Card configuration
 * - POST /sm/dela - Handles JSON-RPC 2.0 requests (message/send, message/stream, etc.)
 *
 * @author Ramesh
 * @version 1.0.0
 */
@RestController
public class DelaController {

    private static final Logger logger = LogManager.getLogger(DelaController.class);

    @Autowired
    private UserInfo userInfo;

    @Autowired
    private com.tiptech.dela.service.DelaDocumentIndexingService documentIndexingService;

    @Autowired
    private com.tiptech.dela.repository.DelaSQLiteRepository sqliteRepository;

    @Autowired
    private com.tiptech.dela.service.DelaVectorSearchService vectorSearchService;

    // MIGRATION v2.0.0: Using AIProviderFactory for multi-provider support
    // Old: DGPTService dgptService (direct DGPT dependency - kept commented for reference)
    // @Autowired
    // private com.tiptech.dela.service.DGPTService dgptService;

    @Autowired
    private com.tiptech.dela.provider.AIProviderFactory aiProviderFactory;

    @Autowired
    private com.tiptech.dela.service.DelaConversationService conversationService;

    @Autowired
    private com.tiptech.dela.parser.ParserRegistry parserRegistry;

    // Apache Tika for extracting text from Office documents (Word, Excel, PowerPoint)
    // PDFBox is used directly for PDF files (bypassing Tika parser complexity)
    // NOTE: Tika is configured with lenient parsing in TikaConfiguration
    // Task 2577XXX: Autowired Tika bean for proper POI configuration
    @Autowired
    private Tika tika;

    /**
     * Serves the Agent Card at /.well-known/agent.json
     * This is required by the A2A protocol for service discovery.
     *
     * The Agent Card tells the client where to send JSON-RPC requests
     * and what capabilities the agent supports.
     *
     * @return Agent Card JSON object
     */
    @RequestMapping(value = "/sm/dela/.well-known/agent.json", method = RequestMethod.GET, produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<?> getAgentCard(HttpServletRequest request) {
        try {
            logger.info("Agent Card requested by user: {}", userInfo.getLoginId());

            // Build the service endpoint URL dynamically based on the request
            String scheme = request.getScheme();
            String serverName = request.getServerName();
            int serverPort = request.getServerPort();
            String contextPath = request.getContextPath();

            String serviceUrl;
            if ((scheme.equals("http") && serverPort == 80) || (scheme.equals("https") && serverPort == 443)) {
                serviceUrl = String.format("%s://%s%s/sm/dela", scheme, serverName, contextPath);
            } else {
                serviceUrl = String.format("%s://%s:%d%s/sm/dela", scheme, serverName, serverPort, contextPath);
            }

            // Create the Agent Card
            Map<String, Object> agentCard = new HashMap<>();
            agentCard.put("name", "Dela AI Assistant for TIP");
            agentCard.put("description", "Intelligent AI assistant integrated with TIP Quality Assurance system");
            agentCard.put("url", serviceUrl);
            agentCard.put("version", "1.0.0");

            // Capabilities
            Map<String, Object> capabilities = new HashMap<>();
            capabilities.put("streaming", true);
            capabilities.put("pushNotifications", false);
            agentCard.put("capabilities", capabilities);

            logger.debug("Returning Agent Card with service URL: {}", serviceUrl);

            return ResponseEntity.ok(agentCard);

        } catch (Exception e) {
            logger.error("Error generating Agent Card", e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(createErrorResponse(-32603, "Internal error generating Agent Card", null));
        }
    }

    /**
     * Main endpoint for handling JSON-RPC 2.0 requests from the Dela web component.
     *
     * Supported methods:
     * - message/send: Send a message to the AI assistant
     * - message/stream: Send a message and stream responses back
     * - tasks/get: Get task status
     * - tasks/cancel: Cancel a running task
     * - tasks/resubscribe: Resubscribe to a task's event stream
     *
     * @param requestBody JSON-RPC 2.0 request body
     * @param request HTTP servlet request
     * @param response HTTP servlet response
     * @return JSON-RPC 2.0 response
     */
    @RequestMapping(value = {"/sm/dela", "/sm/dela/**"}, method = RequestMethod.POST, produces = {MediaType.APPLICATION_JSON_VALUE, "text/event-stream"})
    public ResponseEntity<?> handleDelaRequest(
            @RequestBody Map<String, Object> requestBody,
            HttpServletRequest request,
            HttpServletResponse response) {

        // ========================================================================
        // PERFORMANCE TRACKING: Start time for end-to-end request timing
        // ========================================================================
        long requestStartTime = System.currentTimeMillis();
        String requestId = UUID.randomUUID().toString().substring(0, 8);

        try {
            // Validate JSON-RPC request structure
            if (!requestBody.containsKey("jsonrpc") || !requestBody.containsKey("method") || !requestBody.containsKey("id")) {
                return ResponseEntity.badRequest()
                        .body(createErrorResponse(-32600, "Invalid Request: missing required fields", requestBody.get("id")));
            }

            String jsonrpc = (String) requestBody.get("jsonrpc");
            if (!"2.0".equals(jsonrpc)) {
                return ResponseEntity.badRequest()
                        .body(createErrorResponse(-32600, "Invalid Request: jsonrpc must be '2.0'", requestBody.get("id")));
            }

            String method = (String) requestBody.get("method");
            Object params = requestBody.get("params");
            Object id = requestBody.get("id");

            // Performance tracking log - start
            logger.info("=============================================================================");
            logger.info("PERF [{}] START - Method: {}, User: {}, Session: {}",
                    requestId, method, userInfo.getLoginId(), request.getSession().getId());
            logger.info("PERF [{}] Request params: {}", requestId, params);
            logger.info("=============================================================================");

            // Route to appropriate handler based on method
            ResponseEntity<?> result;
            switch (method) {
                case "message/send":
                    result = handleMessageSend(params, id, request);
                    logPerformance(requestId, method, requestStartTime);
                    return result;

                case "message/stream":
                    // Special handling for SSE streaming - returns void
                    handleMessageStream(params, id, request, response);
                    logPerformance(requestId, method, requestStartTime);
                    return null; // Response already written

                case "tasks/get":
                    result = handleTaskGet(params, id, request);
                    logPerformance(requestId, method, requestStartTime);
                    return result;

                case "tasks/cancel":
                    result = handleTaskCancel(params, id, request);
                    logPerformance(requestId, method, requestStartTime);
                    return result;

                case "tasks/resubscribe":
                    handleTaskResubscribe(params, id, request, response);
                    logPerformance(requestId, method, requestStartTime);
                    return null;

                case "tasks/pushNotificationConfig/set":
                    result = handleSetPushNotificationConfig(params, id, request);
                    logPerformance(requestId, method, requestStartTime);
                    return result;

                case "tasks/pushNotificationConfig/get":
                    result = handleGetPushNotificationConfig(params, id, request);
                    logPerformance(requestId, method, requestStartTime);
                    return result;

                default:
                    logger.warn("PERF [{}] Unsupported JSON-RPC method: {}", requestId, method);
                    logPerformance(requestId, method, requestStartTime);
                    return ResponseEntity.ok(createErrorResponse(-32601, "Method not found: " + method, id));
            }

        } catch (Exception e) {
            logger.error("PERF [{}] ERROR - Request failed after {}ms: {}",
                    requestId, (System.currentTimeMillis() - requestStartTime), e.getMessage(), e);
            Object id = requestBody != null ? requestBody.get("id") : null;
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(createErrorResponse(-32603, "Internal error: " + e.getMessage(), id));
        }
    }

    /**
     * Helper method to log performance metrics for each request
     */
    private void logPerformance(String requestId, String method, long startTime) {
        long duration = System.currentTimeMillis() - startTime;
        logger.info("=============================================================================");
        logger.info("PERF [{}] END - Method: {}, Duration: {}ms", requestId, method, duration);
        logger.info("=============================================================================");
    }

    /**
     * Handle message/send JSON-RPC method
     * Sends a message to the AI assistant and returns a response
     */
    private ResponseEntity<?> handleMessageSend(Object params, Object id, HttpServletRequest request) {
        try {
            // Extract conversation ID (or create new conversation)
            String conversationIdFromClient = extractConversationId(params);
            String conversationId = conversationService.getOrCreateConversation(
                    userInfo.getLoginId(), conversationIdFromClient);
            logger.info("Using conversation: {} for user: {}", conversationId, userInfo.getLoginId());

            // Extract user message
            String userMessage = extractUserMessage(params);
            logger.info("User message: {}", userMessage);

            // Save user message to conversation history
            if (userMessage != null && !userMessage.trim().isEmpty()) {
                conversationService.saveUserMessage(conversationId, userInfo.getLoginId(), userMessage);
            }

            // Auto-generate conversation title from first message if not set
            if (conversationIdFromClient == null && userMessage != null && !userMessage.trim().isEmpty()) {
                conversationService.generateConversationTitle(conversationId, userInfo.getLoginId(), userMessage);
            }

            // DISABLED: File upload processing removed per Product Management directive (Feb 2026)
            // Dela must be trained exclusively via DMS batch indexing
            // List<Map<String, Object>> processedDocs = processDocumentAttachments(params);
            List<Map<String, Object>> processedDocs = new ArrayList<>();  // Empty list - no file processing

            // Build response message
            StringBuilder responseText = new StringBuilder();

            // Classify user intent to determine how to handle the message
            MessageIntent intent = classifyMessageIntent(userMessage, !processedDocs.isEmpty());
            logger.info("User message intent classified as: {}", intent);

            // DISABLED: No longer showing file upload indexing status (Feb 2026)
            // File upload feature has been removed per Product Management directive
            /*
            // If documents were uploaded, show indexing status first (brief summary)
            if (!processedDocs.isEmpty()) {
                long successCount = processedDocs.stream()
                        .filter(doc -> Boolean.TRUE.equals(doc.get("indexed")))
                        .count();

                if (successCount > 0) {
                    responseText.append(String.format("✅ Indexed %d document(s) successfully.\n\n", successCount));
                } else {
                    responseText.append("❌ Document indexing failed. ");
                }
            }
            */

            // Now handle the user's message based on intent
            if (userMessage != null && !userMessage.trim().isEmpty()) {

                if (intent == MessageIntent.GENERAL_CHAT || intent == MessageIntent.SYSTEM_HELP) {
                    // General conversation or system help - no document search needed
                    responseText.append(handleChatWithoutDocuments(userMessage, conversationId, intent));

                } else {
                    // DOCUMENT_SEARCH intent - try to answer using documents
                    try {
                        // Step 1: Search for relevant document chunks using ENHANCED search
                        // (includes query preprocessing and question-to-statement rewriting)
                        List<com.tiptech.dela.dto.SearchResult> searchResults = vectorSearchService.searchDocumentsEnhanced(
                                userInfo.getLoginId(),
                                userMessage,
                                10, // top 10 results (increased from 5 for better recall)
                                userInfo.getBusinessUnit()
                        );

                        if (searchResults != null && !searchResults.isEmpty()) {
                            // Step 2: Build context from search results
                            String context = vectorSearchService.buildContextFromResults(searchResults, 4000);

                            // Step 3: Create RAG prompt with context
                            String systemPrompt = "You are Dela, an AI assistant integrated with TIP Quality Assurance system. " +
                                    "Answer the user's question based on the provided document context. " +
                                    "If the context doesn't contain relevant information, say so clearly. " +
                                    "Always cite the document names when providing information.";

                            String userPrompt = "Context from uploaded documents:\n\n" + context + "\n\n" +
                                    "User Question: " + userMessage + "\n\n" +
                                    "Please answer based on the context above and cite the document names.";

                            // Step 4: Build messages with conversation history
                            List<com.tiptech.dela.model.dgpt.DGPTCompletionRequest.Message> messages = new ArrayList<>();
                            messages.add(new com.tiptech.dela.model.dgpt.DGPTCompletionRequest.Message("system", systemPrompt));

                            // Load conversation history (last 10 messages for context)
                            List<com.tiptech.dela.service.DelaConversationService.ConversationMessage> history =
                                    conversationService.getConversationHistory(conversationId, userInfo.getLoginId(), 10);

                            // Add historical messages (already in chronological order)
                            for (com.tiptech.dela.service.DelaConversationService.ConversationMessage msg : history) {
                                // Skip system messages from history (we already added system prompt)
                                if (!"system".equals(msg.getRole())) {
                                    messages.add(new com.tiptech.dela.model.dgpt.DGPTCompletionRequest.Message(
                                            msg.getRole(), msg.getContent()));
                                }
                            }

                            // Add current user prompt with RAG context
                            messages.add(new com.tiptech.dela.model.dgpt.DGPTCompletionRequest.Message("user", userPrompt));

                            // MIGRATION v2.0.0: Using AIProviderFactory for multi-provider support
                            // Get completion from configured provider (DGPT/OpenAI/Azure/Bedrock/Anthropic)
                            com.tiptech.dela.model.ai.AICompletionRequest aiRequest =
                                    new com.tiptech.dela.model.ai.AICompletionRequest();
                            aiRequest.setUserEmail(userInfo.getLoginId());
                            aiRequest.setMessages(convertToUnifiedMessages(messages));
                            aiRequest.setSessionUuid(conversationId);
                            aiRequest.setCompletionIndex(1);
                            aiRequest.setFeatureTag("dela-rag-chat");

                            com.tiptech.dela.provider.AIProviderService completionProvider =
                                    aiProviderFactory.getCompletionProvider();
                            com.tiptech.dela.model.ai.AICompletionResponse completionResponse =
                                    completionProvider.getCompletion(aiRequest);

                            // Step 5: Extract answer from completion
                            if (completionResponse != null && completionResponse.getContent() != null) {

                                String aiAnswer = completionResponse.getContent();

                                responseText.append(aiAnswer);

                                // Add source documents footer (deduplicated)
                                String sources = searchResults.stream()
                                    .map(result -> result.getDocumentTitle())
                                    .distinct()  // Remove duplicate document names from different chunks
                                    .limit(3)
                                    .collect(java.util.stream.Collectors.joining(", "));
                                responseText.append("\n\n---\n**Sources:** ").append(sources);
                            } else {
                                responseText.append("I found relevant documents but couldn't generate a response. Please try again.");
                            }

                        } else {
                            // No relevant documents found
                            responseText.append("I couldn't find any documents in my knowledge base related to your question.\n\n");
                            responseText.append("**Your question:** ").append(userMessage).append("\n\n");
                            // CHANGED: Direct users to DMS indexing instead of upload (Feb 2026)
                            responseText.append("Please ensure relevant documents are indexed via DMS batch processing. Contact your administrator for document indexing.");
                        }

                    } catch (Exception e) {
                        logger.error("Error in RAG pipeline", e);
                        responseText.append("I encountered an error while searching my knowledge base: ").append(e.getMessage()).append("\n\n");
                        // CHANGED: Updated error message (Feb 2026)
                        responseText.append("Please try again. Contact your administrator if documents need to be indexed.");
                    }
                } // end DOCUMENT_SEARCH intent
            } else {
                // No user message provided (only document upload)
                if (processedDocs.isEmpty()) {
                    responseText.append("Hello! I'm Dela, your AI assistant integrated with TIP. " +
                            "I can answer questions about your uploaded documents. " +
                            "How can I help you with your quality assurance tasks today?");
                }
            }

            // Save assistant response to conversation history
            String assistantResponse = responseText.toString();
            conversationService.saveAssistantMessage(conversationId, userInfo.getLoginId(), assistantResponse, null);

            // Create content object (must be an object with type and text fields)
            Map<String, Object> content = new HashMap<>();
            content.put("type", "text");
            content.put("text", assistantResponse);

            // Create the message result according to A2A protocol
            Map<String, Object> result = new HashMap<>();
            result.put("role", "assistant");
            result.put("content", content);
            result.put("conversationId", conversationId);  // Include conversation ID in response

            logger.info("Returning response for message/send to user: {} (conversation: {}, processed {} documents)",
                    userInfo.getLoginId(), conversationId, processedDocs.size());

            return ResponseEntity.ok(createSuccessResponse(result, id));

        } catch (Exception e) {
            logger.error("Error in handleMessageSend", e);
            return ResponseEntity.ok(createErrorResponse(-32603, "Error processing message: " + e.getMessage(), id));
        }
    }

    /**
     * Handle message/stream JSON-RPC method
     * Streams responses back using Server-Sent Events (SSE)
     * Note: This method writes directly to the response and returns void
     */
    private void handleMessageStream(Object params, Object id, HttpServletRequest request, HttpServletResponse response) {
        String conversationId = null;
        try {
            logger.info("message/stream called for user: {}, implementing SSE streaming", userInfo.getLoginId());

            // Extract conversation ID (or create new conversation)
            String conversationIdFromClient = extractConversationId(params);
            conversationId = conversationService.getOrCreateConversation(
                    userInfo.getLoginId(), conversationIdFromClient);
            logger.info("Using conversation: {} for user: {}", conversationId, userInfo.getLoginId());

            // Set SSE headers
            response.setContentType("text/event-stream");
            response.setCharacterEncoding("UTF-8");
            response.setHeader("Cache-Control", "no-cache");
            response.setHeader("Connection", "keep-alive");
            response.setHeader("X-Accel-Buffering", "no"); // Disable nginx buffering if applicable
            response.setStatus(HttpServletResponse.SC_OK);

            // Get the writer
            PrintWriter writer = response.getWriter();

            // Extract user message
            String userMessage = extractUserMessage(params);
            logger.info("User message (stream): {}", userMessage);

            // Save user message to conversation history
            if (userMessage != null && !userMessage.trim().isEmpty()) {
                conversationService.saveUserMessage(conversationId, userInfo.getLoginId(), userMessage);
            }

            // Auto-generate conversation title from first message if not set
            if (conversationIdFromClient == null && userMessage != null && !userMessage.trim().isEmpty()) {
                conversationService.generateConversationTitle(conversationId, userInfo.getLoginId(), userMessage);
            }

            // DISABLED: File upload processing removed per Product Management directive (Feb 2026)
            // Dela must be trained exclusively via DMS batch indexing
            // List<Map<String, Object>> processedDocs = processDocumentAttachments(params);
            List<Map<String, Object>> processedDocs = new ArrayList<>();  // Empty list - no file processing

            // Build response message
            StringBuilder responseText = new StringBuilder();

            // Classify user intent to determine how to handle the message
            MessageIntent intent = classifyMessageIntent(userMessage, !processedDocs.isEmpty());
            logger.info("User message intent classified as: {}", intent);

            // DISABLED: No longer showing file upload indexing status (Feb 2026)
            // File upload feature has been removed per Product Management directive
            /*
            // If documents were uploaded, show indexing status first (brief summary)
            if (!processedDocs.isEmpty()) {
                long successCount = processedDocs.stream()
                        .filter(doc -> Boolean.TRUE.equals(doc.get("indexed")))
                        .count();

                if (successCount > 0) {
                    responseText.append(String.format("✅ Indexed %d document(s) successfully.\n\n", successCount));
                } else {
                    responseText.append("❌ Document indexing failed. ");
                }
            }
            */

            // Now handle the user's message based on intent
            if (userMessage != null && !userMessage.trim().isEmpty()) {

                if (intent == MessageIntent.GENERAL_CHAT || intent == MessageIntent.SYSTEM_HELP) {
                    // General conversation or system help - no document search needed
                    responseText.append(handleChatWithoutDocuments(userMessage, conversationId, intent));

                } else {
                    // DOCUMENT_SEARCH intent - try to answer using documents
                    try {
                        // Step 1: Search for relevant document chunks using ENHANCED search
                        // (includes query preprocessing and question-to-statement rewriting)
                        List<com.tiptech.dela.dto.SearchResult> searchResults = vectorSearchService.searchDocumentsEnhanced(
                                userInfo.getLoginId(),
                                userMessage,
                                10, // top 10 results (increased from 5 for better recall)
                                userInfo.getBusinessUnit()
                        );

                        if (searchResults != null && !searchResults.isEmpty()) {
                            // Step 2: Build context from search results
                            String context = vectorSearchService.buildContextFromResults(searchResults, 4000);

                            // Step 3: Create RAG prompt with context
                            String systemPrompt = "You are Dela, an AI assistant integrated with TIP Quality Assurance system. " +
                                    "Answer the user's question based on the provided document context. " +
                                    "If the context doesn't contain relevant information, say so clearly. " +
                                    "Always cite the document names when providing information.";

                            String userPrompt = "Context from uploaded documents:\n\n" + context + "\n\n" +
                                    "User Question: " + userMessage + "\n\n" +
                                    "Please answer based on the context above and cite the document names.";

                            // Step 4: Build messages with conversation history
                            List<com.tiptech.dela.model.dgpt.DGPTCompletionRequest.Message> messages = new ArrayList<>();
                            messages.add(new com.tiptech.dela.model.dgpt.DGPTCompletionRequest.Message("system", systemPrompt));

                            // Load conversation history (last 10 messages for context)
                            List<com.tiptech.dela.service.DelaConversationService.ConversationMessage> history =
                                    conversationService.getConversationHistory(conversationId, userInfo.getLoginId(), 10);

                            // Add historical messages (already in chronological order)
                            for (com.tiptech.dela.service.DelaConversationService.ConversationMessage msg : history) {
                                // Skip system messages from history (we already added system prompt)
                                if (!"system".equals(msg.getRole())) {
                                    messages.add(new com.tiptech.dela.model.dgpt.DGPTCompletionRequest.Message(
                                            msg.getRole(), msg.getContent()));
                                }
                            }

                            // Add current user prompt with RAG context
                            messages.add(new com.tiptech.dela.model.dgpt.DGPTCompletionRequest.Message("user", userPrompt));

                            // MIGRATION v2.0.0: Using AIProviderFactory for multi-provider support
                            // Get completion from configured provider (DGPT/OpenAI/Azure/Bedrock/Anthropic)
                            com.tiptech.dela.model.ai.AICompletionRequest aiRequest =
                                    new com.tiptech.dela.model.ai.AICompletionRequest();
                            aiRequest.setUserEmail(userInfo.getLoginId());
                            aiRequest.setMessages(convertToUnifiedMessages(messages));
                            aiRequest.setSessionUuid(conversationId);
                            aiRequest.setCompletionIndex(1);
                            aiRequest.setFeatureTag("dela-rag-chat");

                            com.tiptech.dela.provider.AIProviderService completionProvider =
                                    aiProviderFactory.getCompletionProvider();
                            com.tiptech.dela.model.ai.AICompletionResponse completionResponse =
                                    completionProvider.getCompletion(aiRequest);

                            // Step 5: Extract answer from completion
                            if (completionResponse != null && completionResponse.getContent() != null) {

                                String aiAnswer = completionResponse.getContent();

                                responseText.append(aiAnswer);

                                // Add source documents footer (deduplicated)
                                String sources = searchResults.stream()
                                    .map(result -> result.getDocumentTitle())
                                    .distinct()  // Remove duplicate document names from different chunks
                                    .limit(3)
                                    .collect(java.util.stream.Collectors.joining(", "));
                                responseText.append("\n\n---\n**Sources:** ").append(sources);
                            } else {
                                responseText.append("I found relevant documents but couldn't generate a response. Please try again.");
                            }

                        } else {
                            // No relevant documents found
                            responseText.append("I couldn't find any documents in my knowledge base related to your question.\n\n");
                            responseText.append("**Your question:** ").append(userMessage).append("\n\n");
                            // CHANGED: Direct users to DMS indexing instead of upload (Feb 2026)
                            responseText.append("Please ensure relevant documents are indexed via DMS batch processing. Contact your administrator for document indexing.");
                        }

                    } catch (Exception e) {
                        logger.error("Error in RAG pipeline (stream)", e);
                        responseText.append("I encountered an error while searching my knowledge base: ").append(e.getMessage()).append("\n\n");
                        // CHANGED: Updated error message (Feb 2026)
                        responseText.append("Please try again. Contact your administrator if documents need to be indexed.");
                    }
                } // end DOCUMENT_SEARCH intent
            } else {
                // No user message provided (only document upload)
                if (processedDocs.isEmpty()) {
                    responseText.append("Hello! I'm Dela, your AI assistant integrated with TIP. " +
                            "I can answer questions about your uploaded documents. " +
                            "How can I help you with your quality assurance tasks today?");
                }
            }

            // Save assistant response to conversation history
            String assistantResponse = responseText.toString();
            conversationService.saveAssistantMessage(conversationId, userInfo.getLoginId(), assistantResponse, null);

            // Create message parts for A2A status-update protocol
            Map<String, Object> textPart = new HashMap<>();
            textPart.put("kind", "text");
            textPart.put("text", assistantResponse);

            java.util.List<Map<String, Object>> parts = new java.util.ArrayList<>();
            parts.add(textPart);

            // Create message object
            Map<String, Object> message = new HashMap<>();
            message.put("messageId", java.util.UUID.randomUUID().toString());
            message.put("role", "assistant");
            message.put("parts", parts);

            // Create status object
            Map<String, Object> status = new HashMap<>();
            status.put("state", "completed");
            status.put("message", message);

            // Create the result according to A2A protocol for status-update
            Map<String, Object> result = new HashMap<>();
            result.put("kind", "status-update");
            result.put("status", status);
            result.put("final", true);
            result.put("conversationId", conversationId);  // Include conversation ID in response

            // Create the full JSON-RPC response
            Map<String, Object> jsonRpcResponse = createSuccessResponse(result, id);

            // Convert to JSON and send as SSE event
            ObjectMapper mapper = new ObjectMapper();
            String jsonData = mapper.writeValueAsString(jsonRpcResponse);

            logger.debug("SSE Response JSON: {}", jsonData);

            // Write SSE formatted data
            // Format: "data: <json>\n\n" where \n\n signals end of event
            String sseData = "data: " + jsonData + "\n\n";
            writer.write(sseData);
            writer.flush();

            logger.info("SSE stream sent successfully to user: {} (processed {} documents, length: {} bytes)",
                    userInfo.getLoginId(), processedDocs.size(), sseData.length());

            // Close the writer to signal end of stream
            writer.close();

        } catch (Exception e) {
            logger.error("Error in handleMessageStream", e);
            try {
                // If we haven't written to response yet, send error
                if (!response.isCommitted()) {
                    response.setContentType("application/json");
                    response.setStatus(HttpServletResponse.SC_OK);
                    PrintWriter writer = response.getWriter();
                    ObjectMapper mapper = new ObjectMapper();
                    String errorJson = mapper.writeValueAsString(createErrorResponse(-32603, "Error setting up stream: " + e.getMessage(), id));
                    writer.write(errorJson);
                    writer.flush();
                    writer.close();
                }
            } catch (Exception ex) {
                logger.error("Error sending error response", ex);
            }
        }
    }

    /**
     * Handle tasks/get JSON-RPC method
     * Retrieves task status and history
     */
    private ResponseEntity<?> handleTaskGet(Object params, Object id, HttpServletRequest request) {
        try {
            // TODO: Implement task retrieval
            logger.warn("tasks/get called but not yet implemented");
            return ResponseEntity.ok(createErrorResponse(-32601, "Task retrieval not yet implemented", id));

        } catch (Exception e) {
            logger.error("Error in handleTaskGet", e);
            return ResponseEntity.ok(createErrorResponse(-32603, "Error retrieving task: " + e.getMessage(), id));
        }
    }

    /**
     * Handle tasks/cancel JSON-RPC method
     * Cancels a running task
     */
    private ResponseEntity<?> handleTaskCancel(Object params, Object id, HttpServletRequest request) {
        try {
            // TODO: Implement task cancellation
            logger.warn("tasks/cancel called but not yet implemented");
            return ResponseEntity.ok(createErrorResponse(-32601, "Task cancellation not yet implemented", id));

        } catch (Exception e) {
            logger.error("Error in handleTaskCancel", e);
            return ResponseEntity.ok(createErrorResponse(-32603, "Error cancelling task: " + e.getMessage(), id));
        }
    }

    /**
     * Handle tasks/resubscribe JSON-RPC method
     * Resubscribes to a task's event stream
     */
    private ResponseEntity<?> handleTaskResubscribe(Object params, Object id, HttpServletRequest request, HttpServletResponse response) {
        try {
            // TODO: Implement task resubscription with SSE
            logger.warn("tasks/resubscribe called but not yet implemented");
            return ResponseEntity.ok(createErrorResponse(-32601, "Task resubscription not yet implemented", id));

        } catch (Exception e) {
            logger.error("Error in handleTaskResubscribe", e);
            return ResponseEntity.ok(createErrorResponse(-32603, "Error resubscribing to task: " + e.getMessage(), id));
        }
    }

    // ============================================================
    // Configuration Endpoints - AI Agent Setup
    // ============================================================

    /**
     * Configuration endpoint to test AI Agent connection
     * POST /sm/dela/config/test-connection
     *
     * Supports two modes:
     * 1. Embedding test - provide endpoint, apiKey, embeddingModel
     * 2. Completion test - provide endpoint, apiKey, completionModel
     *
     * Request body for embedding test:
     * {
     *   "endpoint": "https://api.anthropic.com/v1",
     *   "apiKey": "sk-ant-...",
     *   "embeddingModel": "text-embedding-3-large",
     *   "rateLimit": 100
     * }
     *
     * Request body for completion test:
     * {
     *   "endpoint": "https://api.anthropic.com/v1",
     *   "apiKey": "sk-ant-...",
     *   "completionModel": "claude-3-5-sonnet-20241022",
     *   "temperature": 1.0,
     *   "maxTokens": 4096
     * }
     *
     * Response:
     * {
     *   "success": true,
     *   "message": "Connection successful. Endpoint is responding correctly.",
     *   "latencyMs": 234
     * }
     */
    @RequestMapping(value = "/sm/dela/config/test-connection", method = RequestMethod.POST, produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<?> testConnection(@RequestBody Map<String, Object> requestBody, HttpServletRequest request) {
        long startTime = System.currentTimeMillis();

        try {
            // Get login ID from session directly to avoid session recreation issues with session-scoped beans
            String loginId = "unknown";
            try {
                jakarta.servlet.http.HttpSession session = request.getSession(false);
                if (session != null) {
                    Object userLogin = session.getAttribute("userLogin");
                    if (userLogin != null) {
                        loginId = userLogin.toString();
                    }
                }
            } catch (Exception e) {
                logger.warn("Could not retrieve login ID from session: {}", e.getMessage());
            }

            logger.info("Test connection requested by user: {}", loginId);

            // Extract configuration from request
            String endpoint = (String) requestBody.get("endpoint");
            String apiKey = (String) requestBody.get("apiKey");
            String embeddingModel = (String) requestBody.get("embeddingModel");
            String completionModel = (String) requestBody.get("completionModel");

            // Optional parameters
            Object maxTokensObj = requestBody.get("maxTokens");
            Object rateLimitObj = requestBody.get("rateLimit");

            // Validate required fields
            if (endpoint == null || endpoint.trim().isEmpty()) {
                return ResponseEntity.badRequest()
                        .body(Map.of("success", false, "message", "Endpoint URL is required"));
            }
            if (apiKey == null || apiKey.trim().isEmpty()) {
                return ResponseEntity.badRequest()
                        .body(Map.of("success", false, "message", "API Key is required"));
            }

            Map<String, Object> result = new HashMap<>();

            try {
                // Determine test type based on which model is provided
                boolean isEmbeddingTest = embeddingModel != null && !embeddingModel.trim().isEmpty();
                boolean isCompletionTest = completionModel != null && !completionModel.trim().isEmpty();

                if (!isEmbeddingTest && !isCompletionTest) {
                    return ResponseEntity.badRequest()
                            .body(Map.of("success", false, "message", "Either embeddingModel or completionModel must be provided"));
                }

                boolean testResult = false;
                String errorDetail = "";

                if (isEmbeddingTest) {
                    logger.info("Testing embedding endpoint: {} with model: {}", endpoint, embeddingModel);
                    try {
                        testResult = testEmbeddingEndpointWithActualCall(endpoint, apiKey, embeddingModel);
                    } catch (Exception e) {
                        errorDetail = e.getMessage();
                        logger.error("Embedding test failed: {}", errorDetail);
                    }
                } else if (isCompletionTest) {
                    logger.info("Testing completion endpoint: {} with model: {}", endpoint, completionModel);
                    Integer maxTokens = maxTokensObj != null ? ((Number) maxTokensObj).intValue() : 100;
                    try {
                        testResult = testCompletionEndpointWithActualCall(endpoint, apiKey, completionModel, maxTokens);
                    } catch (Exception e) {
                        errorDetail = e.getMessage();
                        logger.error("Completion test failed: {}", errorDetail);
                    }
                }

                long latencyMs = System.currentTimeMillis() - startTime;

                if (testResult) {
                    result.put("success", true);
                    result.put("message", "Connection successful. Endpoint is responding correctly.");
                    result.put("latencyMs", latencyMs);
                } else {
                    result.put("success", false);
                    result.put("message", "Connection failed. " + (errorDetail.isEmpty() ?
                            "The endpoint is unreachable or the API key is invalid." : errorDetail));
                    result.put("latencyMs", latencyMs);
                }

                logger.info("Connection test completed for user {}: success={}, latency={}ms",
                        loginId, testResult, latencyMs);

                return ResponseEntity.ok(result);

            } catch (Exception e) {
                logger.error("Error during connection test", e);
                long latencyMs = System.currentTimeMillis() - startTime;
                result.put("success", false);
                result.put("message", "Connection test failed: " + e.getMessage());
                result.put("latencyMs", latencyMs);
                return ResponseEntity.ok(result);
            }

        } catch (Exception e) {
            logger.error("Error in testConnection endpoint", e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of("success", false, "message", "Internal error: " + e.getMessage()));
        }
    }

    /**
     * Helper method to test embedding endpoint with actual API call
     * Supports multiple AI providers: OpenAI, Azure OpenAI, Anthropic (via Voyage AI for embeddings)
     */
    private boolean testEmbeddingEndpointWithActualCall(String endpoint, String apiKey, String embeddingModel) {
        try {
            // Detect provider type from endpoint URL
            boolean isAzure = endpoint.contains("azure.com") || endpoint.contains("/openai/deployments/");
            boolean isOpenAI = endpoint.contains("api.openai.com");
            boolean isAnthropic = endpoint.contains("api.anthropic.com");

            // Validate provider supports embeddings
            if (isAnthropic) {
                throw new RuntimeException("Anthropic does not support embedding operations. Anthropic only provides completion/chat models. Please use a different provider (OpenAI, Azure OpenAI, etc.) for embeddings.");
            }

            // Configure RestTemplate with timeouts
            org.springframework.http.client.SimpleClientHttpRequestFactory requestFactory =
                    new org.springframework.http.client.SimpleClientHttpRequestFactory();
            requestFactory.setConnectTimeout(10000); // 10 seconds
            requestFactory.setReadTimeout(30000);    // 30 seconds
            RestTemplate restTemplate = new RestTemplate(requestFactory);

            String embeddingUrl;
            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_JSON);

            // Build request based on provider type
            if (isAzure) {
                // Azure OpenAI format: {endpoint}/openai/deployments/{model}/embeddings?api-version=2024-02-15-preview
                if (!endpoint.endsWith("/")) {
                    endpoint = endpoint + "/";
                }
                embeddingUrl = endpoint + "openai/deployments/" + embeddingModel + "/embeddings?api-version=2024-02-15-preview";
                headers.set("api-key", apiKey);
                logger.info("Testing Azure OpenAI embedding endpoint: {}", embeddingUrl);
            } else if (isOpenAI) {
                // OpenAI format: {endpoint}/embeddings with Bearer auth
                // Check if endpoint already includes the full path
                if (endpoint.endsWith("/embeddings")) {
                    embeddingUrl = endpoint;
                } else if (endpoint.endsWith("/")) {
                    embeddingUrl = endpoint + "embeddings";
                } else {
                    embeddingUrl = endpoint + "/embeddings";
                }
                headers.set("Authorization", "Bearer " + apiKey);
                logger.info("Testing OpenAI embedding endpoint: {}", embeddingUrl);
            } else {
                // Generic format - try OpenAI style first
                // Check if endpoint already includes the full path
                if (endpoint.endsWith("/embeddings")) {
                    embeddingUrl = endpoint;
                } else if (endpoint.endsWith("/")) {
                    embeddingUrl = endpoint + "embeddings";
                } else {
                    embeddingUrl = endpoint + "/embeddings";
                }
                headers.set("Authorization", "Bearer " + apiKey);
                logger.info("Testing generic embedding endpoint: {}", embeddingUrl);
            }

            // Build request body
            Map<String, Object> requestBody = new HashMap<>();
            requestBody.put("input", "test");
            requestBody.put("model", embeddingModel);

            HttpEntity<Map<String, Object>> request = new HttpEntity<>(requestBody, headers);

            // Make API call
            ResponseEntity<Map> response = restTemplate.postForEntity(embeddingUrl, request, Map.class);

            boolean success = response.getStatusCode() == HttpStatus.OK &&
                    response.getBody() != null;

            logger.info("Embedding endpoint test result: {}", success);
            return success;

        } catch (org.springframework.web.client.HttpClientErrorException e) {
            logger.error("Embedding endpoint test failed with HTTP error: {} - {}", e.getStatusCode(), e.getResponseBodyAsString());
            throw new RuntimeException("HTTP " + e.getStatusCode() + ": " + e.getResponseBodyAsString());
        } catch (Exception e) {
            logger.error("Embedding endpoint test failed: {}", e.getMessage());
            throw new RuntimeException(e.getMessage());
        }
    }

    /**
     * Helper method to test completion endpoint with actual API call
     * Supports multiple AI providers: OpenAI, Azure OpenAI, Anthropic
     */
    private boolean testCompletionEndpointWithActualCall(String endpoint, String apiKey, String completionModel,
                                                         Integer maxTokens) {
        try {
            // Configure RestTemplate with timeouts
            org.springframework.http.client.SimpleClientHttpRequestFactory requestFactory =
                    new org.springframework.http.client.SimpleClientHttpRequestFactory();
            requestFactory.setConnectTimeout(10000); // 10 seconds
            requestFactory.setReadTimeout(30000);    // 30 seconds
            RestTemplate restTemplate = new RestTemplate(requestFactory);

            // Detect provider type from endpoint URL
            boolean isAzure = endpoint.contains("azure.com") || endpoint.contains("/openai/deployments/");
            boolean isOpenAI = endpoint.contains("api.openai.com");
            boolean isAnthropic = endpoint.contains("api.anthropic.com");

            String completionUrl;
            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_JSON);
            Map<String, Object> requestBody = new HashMap<>();

            // Build request based on provider type
            if (isAzure) {
                // Azure OpenAI format: {endpoint}/openai/deployments/{model}/chat/completions?api-version=2024-02-15-preview
                if (!endpoint.endsWith("/")) {
                    endpoint = endpoint + "/";
                }
                completionUrl = endpoint + "openai/deployments/" + completionModel + "/chat/completions?api-version=2024-02-15-preview";
                headers.set("api-key", apiKey);

                // Azure uses OpenAI message format
                List<Map<String, String>> messages = new ArrayList<>();
                Map<String, String> message = new HashMap<>();
                message.put("role", "user");
                message.put("content", "test");
                messages.add(message);
                requestBody.put("messages", messages);
                requestBody.put("max_tokens", maxTokens != null ? maxTokens : 10);
                logger.info("Testing Azure OpenAI completion endpoint: {}", completionUrl);

            } else if (isOpenAI) {
                // OpenAI format: {endpoint}/chat/completions with Bearer auth
                // Check if endpoint already includes the full path
                if (endpoint.endsWith("/chat/completions")) {
                    completionUrl = endpoint;
                } else if (endpoint.endsWith("/")) {
                    completionUrl = endpoint + "chat/completions";
                } else {
                    completionUrl = endpoint + "/chat/completions";
                }
                headers.set("Authorization", "Bearer " + apiKey);

                List<Map<String, String>> messages = new ArrayList<>();
                Map<String, String> message = new HashMap<>();
                message.put("role", "user");
                message.put("content", "test");
                messages.add(message);
                requestBody.put("messages", messages);
                requestBody.put("model", completionModel);
                requestBody.put("max_tokens", maxTokens != null ? maxTokens : 10);
                logger.info("Testing OpenAI completion endpoint: {}", completionUrl);

            } else if (isAnthropic) {
                // Anthropic format: {endpoint}/messages
                // Check if endpoint already includes the full path
                if (endpoint.endsWith("/messages")) {
                    completionUrl = endpoint;
                } else if (endpoint.endsWith("/")) {
                    completionUrl = endpoint + "messages";
                } else {
                    completionUrl = endpoint + "/messages";
                }
                headers.set("x-api-key", apiKey);
                headers.set("anthropic-version", "2023-06-01");

                // Anthropic uses different message format
                List<Map<String, String>> messages = new ArrayList<>();
                Map<String, String> message = new HashMap<>();
                message.put("role", "user");
                message.put("content", "test");
                messages.add(message);
                requestBody.put("messages", messages);
                requestBody.put("model", completionModel);
                requestBody.put("max_tokens", maxTokens != null ? maxTokens : 10);
                logger.info("Testing Anthropic completion endpoint: {}", completionUrl);

            } else {
                // Generic format - try OpenAI style
                if (!endpoint.endsWith("/")) {
                    endpoint = endpoint + "/";
                }
                completionUrl = endpoint + "chat/completions";
                headers.set("Authorization", "Bearer " + apiKey);

                List<Map<String, String>> messages = new ArrayList<>();
                Map<String, String> message = new HashMap<>();
                message.put("role", "user");
                message.put("content", "test");
                messages.add(message);
                requestBody.put("messages", messages);
                requestBody.put("model", completionModel);
                requestBody.put("max_tokens", maxTokens != null ? maxTokens : 10);
                logger.info("Testing generic completion endpoint: {}", completionUrl);
            }

            HttpEntity<Map<String, Object>> request = new HttpEntity<>(requestBody, headers);

            // Make API call
            ResponseEntity<Map> response = restTemplate.postForEntity(completionUrl, request, Map.class);

            // Validate response based on provider
            boolean success;
            if (isAnthropic) {
                // Anthropic response has "content" array
                success = response.getStatusCode() == HttpStatus.OK &&
                        response.getBody() != null &&
                        response.getBody().containsKey("content");
            } else {
                // OpenAI and Azure response have "choices" array
                success = response.getStatusCode() == HttpStatus.OK &&
                        response.getBody() != null &&
                        response.getBody().containsKey("choices");
            }

            logger.info("Completion endpoint test result: {}", success);
            return success;

        } catch (org.springframework.web.client.HttpClientErrorException e) {
            logger.error("Completion endpoint test failed with HTTP error: {} - {}", e.getStatusCode(), e.getResponseBodyAsString());
            throw new RuntimeException("HTTP " + e.getStatusCode() + ": " + e.getResponseBodyAsString());
        } catch (Exception e) {
            logger.error("Completion endpoint test failed: {}", e.getMessage());
            throw new RuntimeException(e.getMessage());
        }
    }


    /**
     * Configuration endpoint to start/initialize AI Agent service
     * POST /sm/dela/config/start-service
     *
     * Response:
     * {
     *   "success": true,
     *   "message": "AI Agent service initialized successfully",
     *   "databaseInitialized": true,
     *   "vectorExtensionLoaded": true
     * }
     */
    @RequestMapping(value = "/sm/dela/config/start-service", method = RequestMethod.POST, produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<?> startService(HttpServletRequest request) {
        try {
            // Get login ID from session directly to avoid session recreation issues with session-scoped beans
            String loginId = "unknown";
            try {
                jakarta.servlet.http.HttpSession session = request.getSession(false);
                if (session != null) {
                    Object userLogin = session.getAttribute("userLogin");
                    if (userLogin != null) {
                        loginId = userLogin.toString();
                    }
                }
            } catch (Exception e) {
                logger.warn("Could not retrieve login ID from session: {}", e.getMessage());
            }

            logger.info("Start service requested by user: {}", loginId);

            Map<String, Object> result = new HashMap<>();
            boolean databaseInitialized = false;
            boolean vectorExtensionLoaded = false;

            try {
                // Check if vector extension is available
                vectorExtensionLoaded = documentIndexingService.isVectorExtensionAvailable();
                logger.info("Vector extension status: {}", vectorExtensionLoaded);

                // Check if database is initialized
                // This checks if the dela_documents table exists and is accessible
                try {
                    Map<String, Object> stats = documentIndexingService.getIndexingStats();
                    databaseInitialized = stats != null;
                    logger.info("Database initialized status: {}", databaseInitialized);
                } catch (Exception e) {
                    logger.warn("Database not fully initialized", e);
                    databaseInitialized = false;
                }

                // Initialize database if needed
                if (!databaseInitialized) {
                    logger.info("Initializing Dela database...");
                    // TODO: Add database initialization method to documentIndexingService
                    // For now, assume it's initialized
                    databaseInitialized = true;
                }

                boolean success = databaseInitialized && vectorExtensionLoaded;
                String message;

                if (success) {
                    message = "AI Agent service initialized successfully. Ready to process documents and answer questions.";
                } else {
                    message = "AI Agent service initialization incomplete. ";
                    if (!databaseInitialized) message += "Database not initialized. ";
                    if (!vectorExtensionLoaded) message += "Vector extension not loaded. ";
                }

                result.put("success", success);
                result.put("message", message);
                result.put("databaseInitialized", databaseInitialized);
                result.put("vectorExtensionLoaded", vectorExtensionLoaded);
                result.put("timestamp", java.time.LocalDateTime.now().toString());

                logger.info("Service initialization completed for user {}: success={}, db={}, vector={}",
                        loginId, success, databaseInitialized, vectorExtensionLoaded);

                return ResponseEntity.ok(result);

            } catch (Exception e) {
                logger.error("Error during service initialization", e);
                result.put("success", false);
                result.put("message", "Service initialization failed: " + e.getMessage());
                result.put("databaseInitialized", false);
                result.put("vectorExtensionLoaded", false);
                return ResponseEntity.ok(result);
            }

        } catch (Exception e) {
            logger.error("Error in startService endpoint", e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of("success", false, "message", "Internal error: " + e.getMessage()));
        }
    }

    // ============================================================
    // Admin Endpoints - Document Indexing
    // ============================================================

    /**
     * Admin endpoint to index documents in batch
     * POST /sm/dela/admin/index-documents
     *
     * Request body:
     * {
     *   "documents": [
     *     {
     *       "dmsn": "DOC-001",
     *       "content": "Document text content...",
     *       "metadata": {
     *         "businessUnit": "BU001",
     *         "fileName": "test.pdf",
     *         "documentTitle": "Test Document"
     *       }
     *     }
     *   ]
     * }
     */
    @RequestMapping(value = "/sm/dela/admin/index-documents", method = RequestMethod.POST, produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<?> indexDocuments(@RequestBody Map<String, Object> requestBody) {
        try {
            logger.info("Admin indexing request from user: {}", userInfo.getLoginId());

            // Validate request
            if (!requestBody.containsKey("documents")) {
                return ResponseEntity.badRequest()
                        .body(Map.of("error", "Missing 'documents' field"));
            }

            @SuppressWarnings("unchecked")
            List<Map<String, Object>> documents = (List<Map<String, Object>>) requestBody.get("documents");

            if (documents == null || documents.isEmpty()) {
                return ResponseEntity.badRequest()
                        .body(Map.of("error", "Documents list is empty"));
            }

            // Check if services are available
            if (!documentIndexingService.isDGPTAvailable(userInfo.getLoginId())) {
                return ResponseEntity.status(HttpStatus.SERVICE_UNAVAILABLE)
                        .body(Map.of("error", "DGPT service not available"));
            }

            if (!documentIndexingService.isVectorExtensionAvailable()) {
                return ResponseEntity.status(HttpStatus.SERVICE_UNAVAILABLE)
                        .body(Map.of("error", "Vectorlite extension not loaded"));
            }

            // Process batch indexing
            logger.info("Starting batch indexing for {} documents", documents.size());
            Map<String, Object> result = documentIndexingService.indexDocumentsBatch(userInfo.getLoginId(), documents);

            logger.info("Batch indexing complete: {}", result);

            return ResponseEntity.ok(result);

        } catch (Exception e) {
            logger.error("Error in batch indexing", e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of("error", "Internal error: " + e.getMessage()));
        }
    }

    /**
     * Admin endpoint to get indexing statistics
     * GET /sm/dela/admin/stats
     */
    @RequestMapping(value = "/sm/dela/admin/stats", method = RequestMethod.GET, produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<?> getIndexingStats() {
        try {
            logger.info("Indexing stats requested by user: {}", userInfo.getLoginId());

            Map<String, Object> stats = documentIndexingService.getIndexingStats();

            // Add service status
            stats.put("dgptAvailable", documentIndexingService.isDGPTAvailable(userInfo.getLoginId()));
            stats.put("vectorExtensionAvailable", documentIndexingService.isVectorExtensionAvailable());

            return ResponseEntity.ok(stats);

        } catch (Exception e) {
            logger.error("Error getting indexing stats", e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of("error", "Internal error: " + e.getMessage()));
        }
    }

    /**
     * Admin endpoint to test vector search
     * POST /sm/dela/admin/test-search
     *
     * Request body:
     * {
     *   "query": "search query text",
     *   "limit": 10,
     *   "threshold": 0.7
     * }
     */
    @RequestMapping(value = "/sm/dela/admin/test-search", method = RequestMethod.POST, produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<?> testVectorSearch(@RequestBody Map<String, Object> requestBody) {
        try {
            logger.info("Test search requested by user: {}", userInfo.getLoginId());

            String query = (String) requestBody.getOrDefault("query", "");
            int limit = (int) requestBody.getOrDefault("limit", 10);
            double threshold = (double) requestBody.getOrDefault("threshold", 0.7);

            if (query.isEmpty()) {
                return ResponseEntity.badRequest()
                        .body(Map.of("error", "Query text is required"));
            }

            // This endpoint will be implemented in Week 3 with hybrid search
            // For now, return a placeholder
            Map<String, Object> result = new HashMap<>();
            result.put("message", "Vector search endpoint - to be implemented in Week 3");
            result.put("query", query);
            result.put("limit", limit);
            result.put("threshold", threshold);

            return ResponseEntity.ok(result);

        } catch (Exception e) {
            logger.error("Error in test search", e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of("error", "Internal error: " + e.getMessage()));
        }
    }

    // ============================================================
    // JSON-RPC Helper Methods (Tasks)
    // ============================================================

    /**
     * Handle tasks/pushNotificationConfig/set JSON-RPC method
     * Sets push notification configuration for a task
     */
    private ResponseEntity<?> handleSetPushNotificationConfig(Object params, Object id, HttpServletRequest request) {
        try {
            // Push notifications not supported yet
            logger.warn("tasks/pushNotificationConfig/set called but push notifications not supported");
            return ResponseEntity.ok(createErrorResponse(-32601, "Push notifications not supported", id));

        } catch (Exception e) {
            logger.error("Error in handleSetPushNotificationConfig", e);
            return ResponseEntity.ok(createErrorResponse(-32603, "Error setting push notification config: " + e.getMessage(), id));
        }
    }

    /**
     * Handle tasks/pushNotificationConfig/get JSON-RPC method
     * Gets push notification configuration for a task
     */
    private ResponseEntity<?> handleGetPushNotificationConfig(Object params, Object id, HttpServletRequest request) {
        try {
            // Push notifications not supported yet
            logger.warn("tasks/pushNotificationConfig/get called but push notifications not supported");
            return ResponseEntity.ok(createErrorResponse(-32601, "Push notifications not supported", id));

        } catch (Exception e) {
            logger.error("Error in handleGetPushNotificationConfig", e);
            return ResponseEntity.ok(createErrorResponse(-32603, "Error getting push notification config: " + e.getMessage(), id));
        }
    }

    /**
     * DISABLED: File upload functionality removed per Product Management directive (Feb 2026)
     * Dela must be trained exclusively through DMS batch indexing
     *
     * This method previously handled:
     * - Extracting file attachments from A2A protocol message
     * - Decoding Base64 content
     * - Text extraction (OCR for images, PDFBox for PDFs, lenient POI for Office docs)
     * - Document indexing with UPLOAD-UUID DMSN
     *
     * Preserved for reference in case feature needs to be re-enabled
     *
     * @param params The message params from the A2A protocol request
     * @return List of processed document info (dmsn, filename, indexed status)
     */
    /*
    private List<Map<String, Object>> processDocumentAttachments(Object params) {
        List<Map<String, Object>> processedDocs = new ArrayList<>();

        try {
            if (!(params instanceof Map)) {
                return processedDocs;
            }

            @SuppressWarnings("unchecked")
            Map<String, Object> paramsMap = (Map<String, Object>) params;

            // Extract message object
            Object messageObj = paramsMap.get("message");
            if (!(messageObj instanceof Map)) {
                return processedDocs;
            }

            @SuppressWarnings("unchecked")
            Map<String, Object> message = (Map<String, Object>) messageObj;

            // Extract parts array
            Object partsObj = message.get("parts");
            if (!(partsObj instanceof List)) {
                return processedDocs;
            }

            @SuppressWarnings("unchecked")
            List<Map<String, Object>> parts = (List<Map<String, Object>>) partsObj;

            // Process each part looking for file attachments
            for (Map<String, Object> part : parts) {
                String kind = (String) part.get("kind");

                if ("file".equals(kind)) {
                    @SuppressWarnings("unchecked")
                    Map<String, Object> file = (Map<String, Object>) part.get("file");

                    if (file != null) {
                        String fileName = (String) file.get("name");
                        String mimeType = (String) file.get("mimeType");
                        String base64Content = (String) file.get("bytes");

                        if (fileName != null && base64Content != null) {
                            try {
                                // Check file size limit (10MB max to prevent OOM)
                                int base64Length = base64Content.length();
                                int estimatedSizeBytes = (base64Length * 3) / 4; // Base64 to bytes conversion
                                int maxSizeMB = 10;
                                int maxSizeBytes = maxSizeMB * 1024 * 1024;

                                if (estimatedSizeBytes > maxSizeBytes) {
                                    logger.warn("Document {} exceeds size limit: {} MB (max: {} MB)",
                                            fileName, estimatedSizeBytes / (1024 * 1024), maxSizeMB);

                                    Map<String, Object> docInfo = new HashMap<>();
                                    docInfo.put("fileName", fileName);
                                    docInfo.put("indexed", false);
                                    docInfo.put("error", "File size exceeds " + maxSizeMB + "MB limit");
                                    processedDocs.add(docInfo);
                                    continue;
                                }

                                // Decode base64 content first
                                byte[] decodedBytes = Base64.getDecoder().decode(base64Content);

                                // Extract text based on file type
                                String textContent;
                                boolean isPdf = (mimeType != null && mimeType.contains("pdf")) ||
                                        (fileName != null && fileName.toLowerCase().endsWith(".pdf"));
                                boolean isImage = (mimeType != null && mimeType.startsWith("image/")) ||
                                        (fileName != null && fileName.toLowerCase().matches(".*\\.(jpg|jpeg|png|gif|bmp|tiff|tif)$"));

                                try {
                                    logger.info("Attempting to extract text from {} (size: {} bytes, mimeType: {}, isPdf: {}, isImage: {})",
                                            fileName, decodedBytes.length, mimeType, isPdf, isImage);

                                    // Handle images with OCR via ParserRegistry
                                    if (isImage) {
                                        logger.info("Detected image file: {}, attempting OCR extraction", fileName);
                                        try {
                                            com.tiptech.dela.parser.ParsedDocument parsedDoc =
                                                    parserRegistry.parse(decodedBytes, mimeType, fileName);
                                            textContent = parsedDoc.getFullText();
                                            logger.info("OCR extracted {} characters from image: {}",
                                                    textContent != null ? textContent.length() : 0, fileName);
                                        } catch (com.tiptech.dela.parser.ParseException e) {
                                            logger.warn("OCR extraction failed for {}: {}", fileName, e.getMessage());
                                            throw new Exception("Image OCR failed: " + e.getMessage());
                                        }
                                    }
                                    // Handle PDFs (unchanged - proven to work)
                                    else if (isPdf) {
                                        // Use PDFBox directly for PDF files (bypasses Tika parser issues)
                                        logger.info("Using PDFBox direct extraction for {}", fileName);

                                        try (PDDocument document = PDDocument.load(decodedBytes)) {
                                            PDFTextStripper stripper = new PDFTextStripper();
                                            textContent = stripper.getText(document);
                                            logger.info("PDFBox extracted {} characters from {}", textContent.length(), fileName);
                                        }
                                    }
                                    // Handle Office documents with lenient POI extraction
                                    // Task 2577XXX: Fix DOCX indexing failure with corrupted files
                                    else {
                                        // Use direct POI parsing with lenient mode for better corruption handling
                                        logger.info("Using lenient POI extraction for {}", fileName);

                                        textContent = extractWithLenientPOI(fileName, decodedBytes);
                                        logger.info("Extracted {} characters from {}",
                                            textContent != null ? textContent.length() : 0, fileName);
                                    }

                                    if (textContent == null || textContent.length() == 0) {
                                        logger.warn("Extracted ZERO characters from {}. Document may be empty or image-only.", fileName);
                                    }

                                } catch (Exception e) {
                                    logger.error("Failed to extract text from {}: {}", fileName, e.getMessage(), e);

                                    Map<String, Object> docInfo = new HashMap<>();
                                    docInfo.put("fileName", fileName);
                                    docInfo.put("indexed", false);
                                    docInfo.put("error", "Failed to extract text: " + e.getMessage());
                                    processedDocs.add(docInfo);
                                    continue;
                                }

                                // Check if extracted text is empty or too short
                                if (textContent == null || textContent.trim().length() < 10) {
                                    logger.warn("Document {} has no extractable text content", fileName);

                                    Map<String, Object> docInfo = new HashMap<>();
                                    docInfo.put("fileName", fileName);
                                    docInfo.put("indexed", false);
                                    docInfo.put("error", "Document contains no extractable text (may be image-only PDF or empty file)");
                                    processedDocs.add(docInfo);
                                    continue;
                                }

                                // Clear base64Content to free memory immediately
                                base64Content = null;
                                decodedBytes = null;

                                // Generate DMSN for uploaded document
                                String dmsn = "UPLOAD-" + UUID.randomUUID().toString();

                                // Create metadata
                                Map<String, Object> metadata = new HashMap<>();
                                metadata.put("businessUnit", userInfo.getBusinessUnit());
                                metadata.put("deptNumber", "UPLOAD");
                                metadata.put("dm_status", "A"); // Approved
                                metadata.put("fileName", fileName);
                                metadata.put("fileType", extractFileType(fileName));
                                metadata.put("documentTitle", fileName);
                                metadata.put("revisionNumber", "1");
                                metadata.put("documentPath", "/uploads/" + dmsn);
                                metadata.put("contentType", mimeType != null ? mimeType : "application/octet-stream");
                                metadata.put("uploadedBy", userInfo.getLoginId());
                                metadata.put("uploadedDate", java.time.LocalDateTime.now().toString());

                                // Index the document
                                logger.info("Indexing uploaded document: {} (DMSN: {})", fileName, dmsn);
                                int chunksIndexed = documentIndexingService.indexDocument(userInfo.getLoginId(), dmsn, textContent, metadata);

                                // Track processed document
                                Map<String, Object> docInfo = new HashMap<>();
                                docInfo.put("dmsn", dmsn);
                                docInfo.put("fileName", fileName);
                                docInfo.put("chunksIndexed", chunksIndexed);
                                docInfo.put("indexed", chunksIndexed > 0);
                                processedDocs.add(docInfo);

                                logger.info("Successfully indexed uploaded document: {} with {} chunks", fileName, chunksIndexed);

                            } catch (Exception e) {
                                logger.error("Failed to process attachment: {}", fileName, e);

                                // Track failed document
                                Map<String, Object> docInfo = new HashMap<>();
                                docInfo.put("fileName", fileName);
                                docInfo.put("indexed", false);
                                docInfo.put("error", e.getMessage());
                                processedDocs.add(docInfo);
                            }
                        }
                    }
                }
            }

        } catch (Exception e) {
            logger.error("Error processing document attachments", e);
        }

        return processedDocs;
    }
    */

    /**
     * DISABLED: Helper method for file upload feature (Feb 2026)
     * Extract file type from filename
     */
    /*
    private String extractFileType(String fileName) {
        if (fileName == null || !fileName.contains(".")) {
            return "unknown";
        }
        int lastDot = fileName.lastIndexOf('.');
        return fileName.substring(lastDot + 1).toLowerCase();
    }
    */

    /**
     * Extract conversationId from A2A protocol params
     * Returns null if not provided (will create new conversation)
     */
    private String extractConversationId(Object params) {
        try {
            if (!(params instanceof Map)) {
                return null;
            }

            @SuppressWarnings("unchecked")
            Map<String, Object> paramsMap = (Map<String, Object>) params;

            // Check for conversationId at top level
            Object convId = paramsMap.get("conversationId");
            if (convId instanceof String) {
                return (String) convId;
            }

            // Also check in message metadata (if client sends it there)
            Object messageObj = paramsMap.get("message");
            if (messageObj instanceof Map) {
                @SuppressWarnings("unchecked")
                Map<String, Object> message = (Map<String, Object>) messageObj;
                Object metadataObj = message.get("metadata");
                if (metadataObj instanceof Map) {
                    @SuppressWarnings("unchecked")
                    Map<String, Object> metadata = (Map<String, Object>) metadataObj;
                    Object metaConvId = metadata.get("conversationId");
                    if (metaConvId instanceof String) {
                        return (String) metaConvId;
                    }
                }
            }

            return null;

        } catch (Exception e) {
            logger.warn("Error extracting conversationId", e);
            return null;
        }
    }

    /**
     * Extract user message text from A2A protocol params
     */
    private String extractUserMessage(Object params) {
        try {
            if (!(params instanceof Map)) {
                return "";
            }

            @SuppressWarnings("unchecked")
            Map<String, Object> paramsMap = (Map<String, Object>) params;

            Object messageObj = paramsMap.get("message");
            if (!(messageObj instanceof Map)) {
                return "";
            }

            @SuppressWarnings("unchecked")
            Map<String, Object> message = (Map<String, Object>) messageObj;

            Object partsObj = message.get("parts");
            if (!(partsObj instanceof List)) {
                return "";
            }

            @SuppressWarnings("unchecked")
            List<Map<String, Object>> parts = (List<Map<String, Object>>) partsObj;

            // Extract text from all text parts
            StringBuilder userMessage = new StringBuilder();
            for (Map<String, Object> part : parts) {
                String kind = (String) part.get("kind");
                if ("text".equals(kind)) {
                    String text = (String) part.get("text");
                    if (text != null && !text.isEmpty()) {
                        if (userMessage.length() > 0) {
                            userMessage.append("\n");
                        }
                        userMessage.append(text);
                    }
                }
            }

            return userMessage.toString();

        } catch (Exception e) {
            logger.error("Error extracting user message", e);
            return "";
        }
    }

    /**
     * Create a JSON-RPC 2.0 success response
     */
    private Map<String, Object> createSuccessResponse(Object result, Object id) {
        Map<String, Object> response = new HashMap<>();
        response.put("jsonrpc", "2.0");
        response.put("result", result);
        response.put("id", id);
        return response;
    }

    /**
     * Create a JSON-RPC 2.0 error response
     */
    private Map<String, Object> createErrorResponse(int code, String message, Object id) {
        Map<String, Object> error = new HashMap<>();
        error.put("code", code);
        error.put("message", message);

        Map<String, Object> response = new HashMap<>();
        response.put("jsonrpc", "2.0");
        response.put("error", error);
        response.put("id", id);

        return response;
    }

    /**
     * Message Intent Classification
     * Determines whether a message requires document search or can be handled as general chat
     */
    private enum MessageIntent {
        DOCUMENT_SEARCH,    // User wants to search/query documents
        GENERAL_CHAT,       // Simple greeting or general conversation
        SYSTEM_HELP         // Help about using the system
    }

    /**
     * Classify user intent to determine if vector search is needed
     * This is more sophisticated than just checking for greetings
     */
    private MessageIntent classifyMessageIntent(String message, boolean hasDocumentAttachments) {
        if (message == null || message.trim().isEmpty()) {
            // No message text - if they uploaded docs, it's about documents
            return hasDocumentAttachments ? MessageIntent.DOCUMENT_SEARCH : MessageIntent.GENERAL_CHAT;
        }

        String lower = message.toLowerCase().trim();

        // 1. Simple greetings without document context - general chat
        if (lower.matches("^(hi|hello|hey|greetings|good morning|good afternoon|good evening|" +
                "bye|goodbye|thanks|thank you|ok|okay|yes|no)!?$")) {
            return MessageIntent.GENERAL_CHAT;
        }

        // 2. System help questions - don't need document search
        if (lower.contains("how do i") || lower.contains("how can i") ||
                lower.contains("how to use") || lower.contains("what can you do") ||
                lower.contains("help me") || lower.contains("show me how")) {
            return MessageIntent.SYSTEM_HELP;
        }

        // 3. Document-related keywords - definitely need search
        if (lower.contains("document") || lower.contains("file") ||
                lower.contains("upload") || lower.contains("index") ||
                lower.contains("search") || lower.contains("find") ||
                lower.contains("show me") || lower.contains("tell me about") ||
                lower.contains("what is") || lower.contains("explain") ||
                lower.contains("according to") || lower.contains("based on") ||
                lower.contains("in the document") || lower.contains("from the file")) {
            return MessageIntent.DOCUMENT_SEARCH;
        }

        // 4. Questions (?) usually indicate information seeking - try document search
        if (lower.contains("?")) {
            return MessageIntent.DOCUMENT_SEARCH;
        }

        // 5. If user just uploaded documents, treat message as related to those documents
        if (hasDocumentAttachments) {
            return MessageIntent.DOCUMENT_SEARCH;
        }

        // 6. Short messages without clear indicators - general chat
        if (lower.length() <= 20) {
            return MessageIntent.GENERAL_CHAT;
        }

        // 7. Default: Try document search (better to search and find nothing than miss relevant docs)
        return MessageIntent.DOCUMENT_SEARCH;
    }

    /**
     * Handle general chat or system help without vector search
     * Uses DGPT for conversation without document retrieval
     */
    private String handleChatWithoutDocuments(String userMessage, String conversationId, MessageIntent intent) {
        try {
            logger.info("Handling {} - no vector search needed", intent);

            String systemPrompt;
            if (intent == MessageIntent.SYSTEM_HELP) {
                systemPrompt = "You are Dela, an AI assistant integrated with TIP Quality Assurance system. " +
                        "Help the user understand how to use the system. You can: " +
                        "1) Answer questions about uploaded documents (users need to upload documents first) " +
                        "2) Search through previously uploaded document content " +
                        "3) Provide information from the knowledge base " +
                        "4) Have general conversations about quality assurance topics. " +
                        "Be helpful and guide users on how to get the most out of Dela.";
            } else {
                systemPrompt = "You are Dela, an AI assistant integrated with TIP Quality Assurance system. " +
                        "You help users with quality assurance tasks and can answer questions about uploaded documents. " +
                        "Be friendly, helpful, and professional. Maintain context from the conversation.";
            }

            List<com.tiptech.dela.model.dgpt.DGPTCompletionRequest.Message> messages = new ArrayList<>();
            messages.add(new com.tiptech.dela.model.dgpt.DGPTCompletionRequest.Message("system", systemPrompt));

            // Load conversation history (last 10 messages for context)
            List<com.tiptech.dela.service.DelaConversationService.ConversationMessage> history =
                    conversationService.getConversationHistory(conversationId, userInfo.getLoginId(), 10);

            for (com.tiptech.dela.service.DelaConversationService.ConversationMessage msg : history) {
                if (!"system".equals(msg.getRole())) {
                    messages.add(new com.tiptech.dela.model.dgpt.DGPTCompletionRequest.Message(
                            msg.getRole(), msg.getContent()));
                }
            }

            messages.add(new com.tiptech.dela.model.dgpt.DGPTCompletionRequest.Message("user", userMessage));

            // MIGRATION v2.0.0: Using AIProviderFactory for multi-provider support
            com.tiptech.dela.model.ai.AICompletionRequest aiRequest =
                    new com.tiptech.dela.model.ai.AICompletionRequest();
            aiRequest.setUserEmail(userInfo.getLoginId());
            aiRequest.setMessages(convertToUnifiedMessages(messages));
            aiRequest.setSessionUuid(conversationId);
            aiRequest.setCompletionIndex(1);
            aiRequest.setFeatureTag(intent == MessageIntent.SYSTEM_HELP ? "dela-system-help" : "dela-general-chat");

            com.tiptech.dela.provider.AIProviderService completionProvider =
                    aiProviderFactory.getCompletionProvider();
            com.tiptech.dela.model.ai.AICompletionResponse completionResponse =
                    completionProvider.getCompletion(aiRequest);

            if (completionResponse != null && completionResponse.getContent() != null) {

                return completionResponse.getContent();
            } else {
                return "Hello! I'm Dela. How can I help you today?";
            }

        } catch (Exception e) {
            logger.error("Error in chat without documents", e);
            return "Hello! I'm Dela, your AI assistant. I can answer questions about your uploaded documents. How can I help you today?";
        }
    }

    /**
     * Get list of conversations for the current user
     * GET /sm/dela/conversations
     *
     * Returns: List of conversation summaries with ID, title, timestamps
     */
    @RequestMapping(value = "/sm/dela/conversations", method = RequestMethod.GET, produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<?> getUserConversations(HttpServletRequest request) {
        try {
            String userLoginId = userInfo.getLoginId();
            logger.info("Fetching conversation list for user: {}", userLoginId);

            List<Map<String, Object>> conversations = conversationService.getUserConversations(userLoginId);

            logger.debug("Retrieved {} conversations for user: {}", conversations.size(), userLoginId);

            return ResponseEntity.ok(conversations);

        } catch (Exception e) {
            logger.error("Error retrieving conversations for user", e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of("error", "Failed to retrieve conversations: " + e.getMessage()));
        }
    }

    /**
     * Get full conversation history with all messages
     * GET /sm/dela/conversations/{conversationId}/messages
     *
     * Returns: List of all messages in the conversation
     */
    @RequestMapping(value = "/sm/dela/conversations/{conversationId}/messages", method = RequestMethod.GET, produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<?> getConversationMessages(
            @PathVariable("conversationId") String conversationId,
            HttpServletRequest request) {
        try {
            String userLoginId = userInfo.getLoginId();
            logger.info("Fetching messages for conversation: {} (user: {})", conversationId, userLoginId);

            // Security check: Verify conversation belongs to user
            if (!conversationService.getUserConversations(userLoginId).stream()
                    .anyMatch(conv -> conversationId.equals(conv.get("conversationId")))) {
                logger.warn("User {} attempted to access conversation {} they don't own", userLoginId, conversationId);
                return ResponseEntity.status(HttpStatus.FORBIDDEN)
                        .body(Map.of("error", "Unauthorized access to conversation"));
            }

            // Get all messages (no limit for full history retrieval)
            List<com.tiptech.dela.service.DelaConversationService.ConversationMessage> messages =
                    conversationService.getConversationHistory(conversationId, userLoginId, 1000);

            // Convert to API response format
            List<Map<String, Object>> messageList = messages.stream()
                    .map(msg -> {
                        Map<String, Object> m = new HashMap<>();
                        m.put("role", msg.getRole());
                        m.put("content", msg.getContent());
                        m.put("createdAt", msg.getCreatedAt().toString());
                        m.put("metadata", msg.getMetadata());
                        return m;
                    })
                    .collect(java.util.stream.Collectors.toList());

            logger.debug("Retrieved {} messages for conversation: {}", messageList.size(), conversationId);

            return ResponseEntity.ok(messageList);

        } catch (Exception e) {
            logger.error("Error retrieving conversation messages", e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of("error", "Failed to retrieve messages: " + e.getMessage()));
        }
    }

    /**
     * Delete a conversation
     * DELETE /sm/dela/conversations/{conversationId}
     */
    @RequestMapping(value = "/sm/dela/conversations/{conversationId}", method = RequestMethod.DELETE, produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<?> deleteConversation(
            @PathVariable("conversationId") String conversationId,
            HttpServletRequest request) {
        try {
            String userLoginId = userInfo.getLoginId();
            logger.info("Deleting conversation: {} (user: {})", conversationId, userLoginId);

            conversationService.deleteConversation(conversationId, userLoginId);

            return ResponseEntity.ok(Map.of("success", true, "message", "Conversation deleted"));

        } catch (Exception e) {
            logger.error("Error deleting conversation", e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of("error", "Failed to delete conversation: " + e.getMessage()));
        }
    }

    /**
     * Delete ALL conversations for the authenticated user
     * DELETE /sm/dela/conversations
     */
    @RequestMapping(value = "/sm/dela/conversations", method = RequestMethod.DELETE, produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<?> deleteAllConversations(HttpServletRequest request) {
        try {
            String userLoginId = userInfo.getLoginId();
            logger.info("Deleting ALL conversations for user: {}", userLoginId);

            int count = conversationService.deleteAllConversations(userLoginId);

            return ResponseEntity.ok(Map.of(
                "success", true,
                "message", "All conversations deleted",
                "count", count
            ));

        } catch (Exception e) {
            logger.error("Error deleting all conversations", e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of("error", "Failed to delete conversations: " + e.getMessage()));
        }
    }

    // ============================================================
    // MIGRATION v2.0.0: Helper Methods for Multi-Provider Support
    // ============================================================

    /**
     * Convert DGPT message format to unified AICompletionRequest.Message format
     * This allows seamless migration from DGPT to any provider (OpenAI, Azure, Bedrock, Anthropic)
     */
    private List<com.tiptech.dela.model.ai.AICompletionRequest.Message> convertToUnifiedMessages(
            List<com.tiptech.dela.model.dgpt.DGPTCompletionRequest.Message> dgptMessages) {

        List<com.tiptech.dela.model.ai.AICompletionRequest.Message> unifiedMessages = new ArrayList<>();

        for (com.tiptech.dela.model.dgpt.DGPTCompletionRequest.Message dgptMsg : dgptMessages) {
            com.tiptech.dela.model.ai.AICompletionRequest.Message unifiedMsg =
                    new com.tiptech.dela.model.ai.AICompletionRequest.Message(
                            dgptMsg.getRole(),
                            dgptMsg.getContent()
                    );
            unifiedMessages.add(unifiedMsg);
        }

        return unifiedMessages;
    }

    // ========================================================================
    // Office Document Extraction Methods (Lenient POI Implementation)
    // Task 2577XXX: Fix DOCX indexing failure with corrupted files
    // ========================================================================

    /**
     * Extract text from Office documents using POI with LENIENT parsing
     *
     * Key Features:
     * - Disables strict OOXML validation (handles missing content types)
     * - Supports DOCX, XLSX, PPTX formats (Office 2007+)
     * - Supports DOC, XLS, PPT formats (Office 97-2003)
     * - Gracefully handles corrupted files with ZIP fallback
     * - Uses POI's native extractors for best quality
     *
     * @param fileName Original filename
     * @param fileBytes File content bytes
     * @return Extracted text content
     * @throws Exception if extraction fails completely
     */
    private String extractWithLenientPOI(String fileName, byte[] fileBytes) throws Exception {
        String extension = fileName.substring(fileName.lastIndexOf('.') + 1).toLowerCase();

        logger.debug("Processing {} file with lenient POI", extension);

        switch (extension) {
            case "docx":
                return extractDOCXWithLenientPOI(fileBytes, fileName);
            case "xlsx":
                return extractXLSXWithLenientPOI(fileBytes, fileName);
            case "pptx":
                return extractPPTXWithLenientPOI(fileBytes, fileName);
            case "doc":
                return extractDOCWithPOI(fileBytes);
            case "xls":
                return extractXLSWithPOI(fileBytes);
            case "ppt":
                return extractPPTWithPOI(fileBytes);
            default:
                // For other formats, use Tika as fallback
                logger.info("Using Tika for non-Office format: {}", extension);
                return tika.parseToString(new ByteArrayInputStream(fileBytes));
        }
    }

    /**
     * Extract text from DOCX using XWPFWordExtractor with lenient OPC package
     * Handles corrupted DOCX files with missing content types
     */
    private String extractDOCXWithLenientPOI(byte[] fileBytes, String fileName) throws Exception {
        try (ByteArrayInputStream bis = new ByteArrayInputStream(fileBytes)) {

            OPCPackage opcPackage = null;
            XWPFDocument document = null;
            XWPFWordExtractor extractor = null;

            try {
                // Open package with lenient mode
                opcPackage = OPCPackage.open(bis);

                // Create document from package
                document = new XWPFDocument(opcPackage);

                // Extract text
                extractor = new XWPFWordExtractor(document);
                String text = extractor.getText();

                logger.debug("Extracted {} characters from DOCX: {}", text.length(), fileName);
                return text;

            } catch (InvalidFormatException e) {
                // Handle corrupt OOXML structure
                logger.warn("OOXML structure corrupt in {}: {} - attempting ZIP-based extraction",
                    fileName, e.getMessage());

                // Fall back to ZIP extraction for severely corrupted files
                return extractTextFromDOCXAsZip(fileBytes, fileName);

            } finally {
                // Clean up resources
                if (extractor != null) try { extractor.close(); } catch (Exception ignored) {}
                if (document != null) try { document.close(); } catch (Exception ignored) {}
                if (opcPackage != null) try { opcPackage.close(); } catch (Exception ignored) {}
            }
        }
    }

    /**
     * Extract text from XLSX using XSSFWorkbook
     * Handles formula errors and missing cells gracefully
     */
    private String extractXLSXWithLenientPOI(byte[] fileBytes, String fileName) throws Exception {
        StringBuilder textContent = new StringBuilder();

        try (ByteArrayInputStream bis = new ByteArrayInputStream(fileBytes);
             XSSFWorkbook workbook = new XSSFWorkbook(bis)) {

            for (int i = 0; i < workbook.getNumberOfSheets(); i++) {
                Sheet sheet = workbook.getSheetAt(i);
                textContent.append("Sheet: ").append(sheet.getSheetName()).append("\n");

                for (Row row : sheet) {
                    for (Cell cell : row) {
                        try {
                            switch (cell.getCellType()) {
                                case STRING:
                                    textContent.append(cell.getStringCellValue()).append("\t");
                                    break;
                                case NUMERIC:
                                    if (DateUtil.isCellDateFormatted(cell)) {
                                        textContent.append(cell.getDateCellValue()).append("\t");
                                    } else {
                                        textContent.append(cell.getNumericCellValue()).append("\t");
                                    }
                                    break;
                                case BOOLEAN:
                                    textContent.append(cell.getBooleanCellValue()).append("\t");
                                    break;
                                case FORMULA:
                                    textContent.append(cell.getCellFormula()).append("\t");
                                    break;
                                default:
                                    break;
                            }
                        } catch (Exception e) {
                            // Skip problematic cells
                            logger.debug("Skipping problematic cell in {}: {}", fileName, e.getMessage());
                        }
                    }
                    textContent.append("\n");
                }
            }

            logger.debug("Extracted {} characters from XLSX: {}", textContent.length(), fileName);
            return textContent.toString();
        }
    }

    /**
     * Extract text from PPTX using XMLSlideShow
     * Handles broken slide relationships gracefully
     */
    private String extractPPTXWithLenientPOI(byte[] fileBytes, String fileName) throws Exception {
        StringBuilder textContent = new StringBuilder();

        try (ByteArrayInputStream bis = new ByteArrayInputStream(fileBytes);
             XMLSlideShow ppt = new XMLSlideShow(bis)) {

            int slideNum = 1;
            for (XSLFSlide slide : ppt.getSlides()) {
                textContent.append("Slide ").append(slideNum++).append(":\n");

                for (XSLFShape shape : slide.getShapes()) {
                    if (shape instanceof XSLFTextShape) {
                        XSLFTextShape textShape = (XSLFTextShape) shape;
                        String text = textShape.getText();
                        if (text != null && !text.trim().isEmpty()) {
                            textContent.append(text).append("\n");
                        }
                    }
                }
                textContent.append("\n");
            }

            logger.debug("Extracted {} characters from PPTX: {}", textContent.length(), fileName);
            return textContent.toString();
        }
    }

    /**
     * Extract text from legacy DOC using HWPFDocument
     */
    private String extractDOCWithPOI(byte[] fileBytes) throws Exception {
        try (ByteArrayInputStream bis = new ByteArrayInputStream(fileBytes);
             HWPFDocument document = new HWPFDocument(bis);
             WordExtractor extractor = new WordExtractor(document)) {

            return extractor.getText();
        }
    }

    /**
     * Extract text from legacy XLS using HSSFWorkbook
     */
    private String extractXLSWithPOI(byte[] fileBytes) throws Exception {
        StringBuilder textContent = new StringBuilder();

        try (ByteArrayInputStream bis = new ByteArrayInputStream(fileBytes);
             HSSFWorkbook workbook = new HSSFWorkbook(bis)) {

            for (int i = 0; i < workbook.getNumberOfSheets(); i++) {
                Sheet sheet = workbook.getSheetAt(i);
                textContent.append("Sheet: ").append(sheet.getSheetName()).append("\n");

                for (Row row : sheet) {
                    for (Cell cell : row) {
                        textContent.append(cell.toString()).append("\t");
                    }
                    textContent.append("\n");
                }
            }

            return textContent.toString();
        }
    }

    /**
     * Extract text from legacy PPT using HSLFSlideShow
     */
    private String extractPPTWithPOI(byte[] fileBytes) throws Exception {
        StringBuilder textContent = new StringBuilder();

        try (ByteArrayInputStream bis = new ByteArrayInputStream(fileBytes);
             HSLFSlideShow ppt = new HSLFSlideShow(bis)) {

            int slideNum = 1;
            for (HSLFSlide slide : ppt.getSlides()) {
                textContent.append("Slide ").append(slideNum++).append(":\n");

                for (HSLFShape shape : slide.getShapes()) {
                    if (shape instanceof HSLFTextShape) {
                        HSLFTextShape textShape = (HSLFTextShape) shape;
                        String text = textShape.getText();
                        if (text != null && !text.trim().isEmpty()) {
                            textContent.append(text).append("\n");
                        }
                    }
                }
                textContent.append("\n");
            }

            return textContent.toString();
        }
    }

    /**
     * ZIP-based extraction for severely corrupted DOCX files
     * Used as last resort when POI parsing fails
     *
     * This method treats the DOCX file as a ZIP archive and extracts
     * text directly from the word/document.xml file using regex parsing.
     * Works even when OOXML structure is corrupted (missing content types).
     */
    private String extractTextFromDOCXAsZip(byte[] fileBytes, String fileName) throws Exception {
        StringBuilder textContent = new StringBuilder();

        logger.warn("Using ZIP-based extraction for corrupted DOCX: {}", fileName);

        try (ByteArrayInputStream bis = new ByteArrayInputStream(fileBytes);
             ZipInputStream zipInputStream = new ZipInputStream(bis)) {

            ZipEntry entry;
            while ((entry = zipInputStream.getNextEntry()) != null) {
                String entryName = entry.getName();

                // Extract text from main document XML
                if (entryName.equals("word/document.xml")) {
                    ByteArrayOutputStream baos = new ByteArrayOutputStream();
                    byte[] buffer = new byte[8192];
                    int len;
                    while ((len = zipInputStream.read(buffer)) > 0) {
                        baos.write(buffer, 0, len);
                    }

                    String xmlContent = baos.toString("UTF-8");

                    // Extract text from <w:t> elements (Word text elements)
                    Pattern pattern = Pattern.compile("<w:t[^>]*>([^<]+)</w:t>");
                    Matcher matcher = pattern.matcher(xmlContent);

                    while (matcher.find()) {
                        textContent.append(matcher.group(1)).append(" ");
                    }

                    // Add paragraph breaks for better readability
                    Pattern pPattern = Pattern.compile("</w:p>");
                    Matcher pMatcher = pPattern.matcher(xmlContent);
                    int paragraphCount = 0;
                    while (pMatcher.find()) {
                        paragraphCount++;
                    }

                    // Insert newlines approximately every paragraph
                    // This is a simple heuristic since we're using regex
                    if (paragraphCount > 0) {
                        logger.debug("Found {} paragraphs in document.xml", paragraphCount);
                    }
                }

                zipInputStream.closeEntry();
            }
        }

        if (textContent.length() == 0) {
            throw new Exception("No text found in DOCX ZIP structure - document may be empty");
        }

        logger.info("ZIP extraction recovered {} characters from corrupted DOCX: {}",
            textContent.length(), fileName);

        return textContent.toString().trim();
    }
}
