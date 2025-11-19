package com.tiptech.tipqaweb.controller;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.tiptech.tipqaservices.service.UserInfo;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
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

// Apache Tika for document text extraction
import org.apache.tika.Tika;
import org.apache.tika.exception.TikaException;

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

    @Autowired
    private com.tiptech.dela.service.DGPTService dgptService;

    @Autowired
    private com.tiptech.dela.service.DelaConversationService conversationService;

    // Apache Tika for extracting text from various document formats
    private final Tika tika = new Tika();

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

            logger.info("Dela JSON-RPC request - Method: {}, User: {}, Session: {}",
                    method, userInfo.getLoginId(), request.getSession().getId());
            logger.info("Request params: {}", params);

            // Route to appropriate handler based on method
            switch (method) {
                case "message/send":
                    return handleMessageSend(params, id, request);

                case "message/stream":
                    // Special handling for SSE streaming - returns void
                    handleMessageStream(params, id, request, response);
                    return null; // Response already written

                case "tasks/get":
                    return handleTaskGet(params, id, request);

                case "tasks/cancel":
                    return handleTaskCancel(params, id, request);

                case "tasks/resubscribe":
                    return handleTaskResubscribe(params, id, request, response);

                case "tasks/pushNotificationConfig/set":
                    return handleSetPushNotificationConfig(params, id, request);

                case "tasks/pushNotificationConfig/get":
                    return handleGetPushNotificationConfig(params, id, request);

                default:
                    logger.warn("Unsupported JSON-RPC method: {}", method);
                    return ResponseEntity.ok(createErrorResponse(-32601, "Method not found: " + method, id));
            }

        } catch (Exception e) {
            logger.error("Error processing Dela request", e);
            Object id = requestBody != null ? requestBody.get("id") : null;
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(createErrorResponse(-32603, "Internal error: " + e.getMessage(), id));
        }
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

            // Process document attachments and index them automatically
            List<Map<String, Object>> processedDocs = processDocumentAttachments(params);

            // Build response message
            StringBuilder responseText = new StringBuilder();

            if (!processedDocs.isEmpty()) {
                // User uploaded documents
                responseText.append("I've received and indexed your document(s):\n\n");

                for (Map<String, Object> doc : processedDocs) {
                    String fileName = (String) doc.get("fileName");
                    Boolean indexed = (Boolean) doc.get("indexed");

                    if (Boolean.TRUE.equals(indexed)) {
                        Integer chunks = (Integer) doc.get("chunksIndexed");
                        String dmsn = (String) doc.get("dmsn");
                        responseText.append(String.format("✅ **%s**\n", fileName));
                        responseText.append(String.format("   - Status: Successfully indexed\n"));
                        responseText.append(String.format("   - Chunks: %d\n", chunks));
                        responseText.append(String.format("   - DMSN: %s\n\n", dmsn));
                    } else {
                        String error = (String) doc.get("error");
                        responseText.append(String.format("❌ **%s**\n", fileName));
                        responseText.append(String.format("   - Status: Failed to index\n"));
                        if (error != null) {
                            responseText.append(String.format("   - Error: %s\n\n", error));
                        }
                    }
                }

                // Only show success message if at least one document was indexed
                long successCount = processedDocs.stream()
                    .filter(doc -> Boolean.TRUE.equals(doc.get("indexed")))
                    .count();

                if (successCount > 0) {
                    responseText.append("These documents are now part of my knowledge base and I can answer questions about them!\n\n");
                } else {
                    responseText.append("Please upload text files (.txt, .md, .json, .xml, .csv) for indexing.\n\n");
                }

                if (userMessage != null && !userMessage.trim().isEmpty()) {
                    responseText.append("Regarding your message: \"").append(userMessage).append("\"\n\n");
                    responseText.append("I'm currently in development mode. Full AI integration is coming soon!");
                }
            } else {
                // No documents, just a message - use RAG to answer
                if (userMessage != null && !userMessage.trim().isEmpty()) {
                    try {
                        // Step 1: Search for relevant document chunks
                        List<com.tiptech.dela.dto.SearchResult> searchResults = vectorSearchService.searchDocuments(
                            userInfo.getLoginId(),
                            userMessage,
                            5, // top 5 results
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

                            // Get completion from DGPT with conversation context
                            com.tiptech.dela.model.dgpt.DGPTCompletionResponse completionResponse = dgptService.getCompletion(
                                userInfo.getLoginId(),
                                messages,
                                conversationId,  // Use conversation ID as session UUID
                                1,
                                "dela-rag-chat"
                            );

                            // Step 5: Extract answer from completion
                            if (completionResponse != null && completionResponse.getCompletion() != null &&
                                completionResponse.getCompletion().getChoices() != null &&
                                !completionResponse.getCompletion().getChoices().isEmpty()) {

                                String aiAnswer = completionResponse.getCompletion().getChoices().get(0)
                                    .getMessage().getContent();

                                responseText.append(aiAnswer);

                                // Add source documents footer
                                responseText.append("\n\n---\n**Sources:** ");
                                for (int i = 0; i < searchResults.size() && i < 3; i++) {
                                    if (i > 0) responseText.append(", ");
                                    responseText.append(searchResults.get(i).getDocumentTitle());
                                }
                            } else {
                                responseText.append("I found relevant documents but couldn't generate a response. Please try again.");
                            }

                        } else {
                            // No relevant documents found
                            responseText.append("I couldn't find any documents in my knowledge base related to your question.\n\n");
                            responseText.append("**Your question:** ").append(userMessage).append("\n\n");
                            responseText.append("Please upload relevant documents first, and I'll be able to answer questions about them.");
                        }

                    } catch (Exception e) {
                        logger.error("Error in RAG pipeline", e);
                        responseText.append("I encountered an error while searching my knowledge base: ").append(e.getMessage()).append("\n\n");
                        responseText.append("Please try again or upload documents for me to search.");
                    }
                } else {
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

            // Process document attachments and index them automatically
            List<Map<String, Object>> processedDocs = processDocumentAttachments(params);

            // Build response message
            StringBuilder responseText = new StringBuilder();

            if (!processedDocs.isEmpty()) {
                // User uploaded documents
                responseText.append("I've received and indexed your document(s):\n\n");

                for (Map<String, Object> doc : processedDocs) {
                    String fileName = (String) doc.get("fileName");
                    Boolean indexed = (Boolean) doc.get("indexed");

                    if (Boolean.TRUE.equals(indexed)) {
                        Integer chunks = (Integer) doc.get("chunksIndexed");
                        String dmsn = (String) doc.get("dmsn");
                        responseText.append(String.format("✅ **%s**\n", fileName));
                        responseText.append(String.format("   - Status: Successfully indexed\n"));
                        responseText.append(String.format("   - Chunks: %d\n", chunks));
                        responseText.append(String.format("   - DMSN: %s\n\n", dmsn));
                    } else {
                        String error = (String) doc.get("error");
                        responseText.append(String.format("❌ **%s**\n", fileName));
                        responseText.append(String.format("   - Status: Failed to index\n"));
                        if (error != null) {
                            responseText.append(String.format("   - Error: %s\n\n", error));
                        }
                    }
                }

                // Only show success message if at least one document was indexed
                long successCount = processedDocs.stream()
                    .filter(doc -> Boolean.TRUE.equals(doc.get("indexed")))
                    .count();

                if (successCount > 0) {
                    responseText.append("These documents are now part of my knowledge base and I can answer questions about them!\n\n");
                } else {
                    responseText.append("Please upload text files (.txt, .md, .json, .xml, .csv) for indexing.\n\n");
                }

                if (userMessage != null && !userMessage.trim().isEmpty()) {
                    responseText.append("Regarding your message: \"").append(userMessage).append("\"\n\n");
                    responseText.append("I'm currently in development mode. Full AI integration is coming soon!");
                }
            } else {
                // No documents, just a message - use RAG to answer
                if (userMessage != null && !userMessage.trim().isEmpty()) {
                    try {
                        // Step 1: Search for relevant document chunks
                        List<com.tiptech.dela.dto.SearchResult> searchResults = vectorSearchService.searchDocuments(
                            userInfo.getLoginId(),
                            userMessage,
                            5, // top 5 results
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

                            // Get completion from DGPT with conversation context
                            com.tiptech.dela.model.dgpt.DGPTCompletionResponse completionResponse = dgptService.getCompletion(
                                userInfo.getLoginId(),
                                messages,
                                conversationId,  // Use conversation ID as session UUID
                                1,
                                "dela-rag-chat"
                            );

                            // Step 5: Extract answer from completion
                            if (completionResponse != null && completionResponse.getCompletion() != null &&
                                completionResponse.getCompletion().getChoices() != null &&
                                !completionResponse.getCompletion().getChoices().isEmpty()) {

                                String aiAnswer = completionResponse.getCompletion().getChoices().get(0)
                                    .getMessage().getContent();

                                responseText.append(aiAnswer);

                                // Add source documents footer
                                responseText.append("\n\n---\n**Sources:** ");
                                for (int i = 0; i < searchResults.size() && i < 3; i++) {
                                    if (i > 0) responseText.append(", ");
                                    responseText.append(searchResults.get(i).getDocumentTitle());
                                }
                            } else {
                                responseText.append("I found relevant documents but couldn't generate a response. Please try again.");
                            }

                        } else {
                            // No relevant documents found
                            responseText.append("I couldn't find any documents in my knowledge base related to your question.\n\n");
                            responseText.append("**Your question:** ").append(userMessage).append("\n\n");
                            responseText.append("Please upload relevant documents first, and I'll be able to answer questions about them.");
                        }

                    } catch (Exception e) {
                        logger.error("Error in RAG pipeline (stream)", e);
                        responseText.append("I encountered an error while searching my knowledge base: ").append(e.getMessage()).append("\n\n");
                        responseText.append("Please try again or upload documents for me to search.");
                    }
                } else {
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
     * Extract and process document attachments from A2A protocol message
     * Automatically indexes uploaded documents into the vector database
     *
     * @param params The message params from the A2A protocol request
     * @return List of processed document info (dmsn, filename, indexed status)
     */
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

                                // Extract text using Apache Tika (supports PDF, Word, Excel, PPT, images, etc.)
                                String textContent;
                                try {
                                    ByteArrayInputStream inputStream = new ByteArrayInputStream(decodedBytes);
                                    textContent = tika.parseToString(inputStream);
                                    logger.info("Successfully extracted text from {} ({} characters)", fileName, textContent.length());
                                } catch (TikaException e) {
                                    logger.error("Failed to extract text from {}: {}", fileName, e.getMessage());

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

    /**
     * Extract file type from filename
     */
    private String extractFileType(String fileName) {
        if (fileName == null || !fileName.contains(".")) {
            return "unknown";
        }
        int lastDot = fileName.lastIndexOf('.');
        return fileName.substring(lastDot + 1).toLowerCase();
    }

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
}
