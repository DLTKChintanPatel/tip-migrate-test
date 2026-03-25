package com.tiptech.dela.service;

import com.tiptech.dela.repository.DelaSQLiteRepository;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.retry.annotation.Backoff;
import org.springframework.retry.annotation.Retryable;
import org.springframework.dao.DataAccessException;

import java.util.*;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.locks.Lock;
import java.util.concurrent.locks.ReentrantLock;
import java.util.stream.Collectors;

/**
 * DelaConversationService - Manages user-specific conversation history
 *
 * Provides conversation management with strict user isolation for security.
 * Each user has their own isolated conversation history that cannot be accessed
 * by other users.
 *
 * Thread-safe with per-user locking to prevent SQLite BUSY errors.
 *
 * @author Ramesh
 * @version 1.1.0
 */
public class DelaConversationService {

    private static final Logger logger = LogManager.getLogger(DelaConversationService.class);

    private final DelaSQLiteRepository repository;

    // Per-user locks to prevent concurrent conversation creation for same user
    // This fixes SQLite BUSY errors when multiple requests arrive simultaneously
    private final ConcurrentHashMap<String, Lock> userLocks = new ConcurrentHashMap<>();

    public DelaConversationService(DelaSQLiteRepository repository) {
        this.repository = repository;
    }

    /**
     * Get or create conversation for user
     * If conversationId is provided and belongs to user, returns it.
     * If conversationId is null or doesn't belong to user, creates new conversation.
     *
     * Thread-safe with per-user locking to prevent SQLite BUSY errors.
     * Automatically retries on database lock errors with exponential backoff.
     *
     * @param userLoginId User login ID
     * @param conversationId Optional conversation ID from client
     * @return Valid conversation ID for this user
     */
    @Retryable(
        value = {DataAccessException.class},
        maxAttempts = 5,
        backoff = @Backoff(delay = 100, multiplier = 2, maxDelay = 2000)
    )
    public String getOrCreateConversation(String userLoginId, String conversationId) {
        // Get or create lock for this user
        Lock userLock = userLocks.computeIfAbsent(userLoginId, k -> new ReentrantLock());

        userLock.lock();
        try {
            if (conversationId == null || conversationId.trim().isEmpty()) {
                // Create new conversation (protected by lock)
                String newConvId = UUID.randomUUID().toString();
                repository.createConversation(newConvId, userLoginId, null);
                logger.info("Created new conversation {} for user {}", newConvId, userLoginId);
                return newConvId;
            }

            // Check if conversation exists and belongs to user
            if (repository.conversationBelongsToUser(conversationId, userLoginId)) {
                logger.debug("Using existing conversation {} for user {}", conversationId, userLoginId);
                return conversationId;
            }

            // Conversation doesn't exist or doesn't belong to user - create new one
            logger.warn("User {} attempted to use conversation {} they don't own. Creating new conversation.",
                userLoginId, conversationId);
            String newConvId = UUID.randomUUID().toString();
            repository.createConversation(newConvId, userLoginId, null);
            return newConvId;

        } finally {
            userLock.unlock();
        }
    }

    /**
     * Get conversation history for user
     * Returns messages in chronological order (oldest to newest) ready for AI completion
     *
     * @param conversationId Conversation ID
     * @param userLoginId User login ID (for security)
     * @param maxMessages Maximum messages to retrieve
     * @return List of messages in chronological order
     */
    public List<ConversationMessage> getConversationHistory(String conversationId, String userLoginId, int maxMessages) {
        // Repository returns messages in DESC order (newest first)
        List<Map<String, Object>> rawMessages = repository.getConversationHistory(conversationId, userLoginId, maxMessages);

        // Convert to ConversationMessage objects and reverse to chronological order
        List<ConversationMessage> messages = rawMessages.stream()
            .map(this::mapToConversationMessage)
            .collect(Collectors.toList());

        // Reverse to chronological order (oldest to newest)
        Collections.reverse(messages);

        logger.debug("Retrieved {} messages for conversation {} (user: {})", messages.size(), conversationId, userLoginId);
        return messages;
    }

    /**
     * Save user message to conversation
     *
     * @param conversationId Conversation ID
     * @param userLoginId User login ID
     * @param content Message content
     * @return message ID
     */
    public long saveUserMessage(String conversationId, String userLoginId, String content) {
        long messageId = repository.saveMessage(conversationId, userLoginId, "user", content, null);
        logger.debug("Saved user message {} to conversation {}", messageId, conversationId);
        return messageId;
    }

    /**
     * Save assistant response to conversation
     *
     * @param conversationId Conversation ID
     * @param userLoginId User login ID
     * @param content Response content
     * @param metadata Optional JSON metadata (citations, etc.)
     * @return message ID
     */
    public long saveAssistantMessage(String conversationId, String userLoginId, String content, String metadata) {
        long messageId = repository.saveMessage(conversationId, userLoginId, "assistant", content, metadata);
        logger.debug("Saved assistant message {} to conversation {}", messageId, conversationId);
        return messageId;
    }

    /**
     * Auto-generate conversation title from first user message
     * Uses first 50 characters of the first user message
     *
     * @param conversationId Conversation ID
     * @param userLoginId User login ID
     * @param firstUserMessage First message content
     */
    public void generateConversationTitle(String conversationId, String userLoginId, String firstUserMessage) {
        if (firstUserMessage == null || firstUserMessage.isEmpty()) {
            return;
        }

        // Take first 50 chars or up to first newline
        String title = firstUserMessage.split("\\n")[0];
        if (title.length() > 50) {
            title = title.substring(0, 47) + "...";
        }

        repository.updateConversationTitle(conversationId, userLoginId, title);
        logger.debug("Generated title for conversation {}: {}", conversationId, title);
    }

    /**
     * Get all conversations for a user
     *
     * @param userLoginId User login ID
     * @return List of conversation summaries
     */
    public List<Map<String, Object>> getUserConversations(String userLoginId) {
        return repository.getUserConversations(userLoginId);
    }

    /**
     * Get the most recent N messages across all conversations for a user.
     * Single DB query — replaces N+1 conversation/messages calls.
     *
     * @param userLoginId User login ID
     * @param limit       Max messages to return
     * @return Messages in chronological order (oldest first), with conversationId on each
     */
    public List<Map<String, Object>> getRecentMessages(String userLoginId, int limit) {
        List<Map<String, Object>> messages = repository.getRecentMessages(userLoginId, limit);
        Collections.reverse(messages); // DESC from DB → reverse to chronological
        return messages;
    }

    /**
     * Delete conversation (soft delete)
     *
     * @param conversationId Conversation ID
     * @param userLoginId User login ID
     */
    public void deleteConversation(String conversationId, String userLoginId) {
        repository.deleteConversation(conversationId, userLoginId);
        logger.debug("Deleted conversation {} for user {}", conversationId, userLoginId);
    }

    /**
     * Delete ALL conversations for a user (soft delete)
     *
     * @param userLoginId User login ID
     * @return Number of conversations deleted
     */
    public int deleteAllConversations(String userLoginId) {
        int count = repository.deleteAllConversations(userLoginId);
        logger.debug("Deleted {} conversations for user {}", count, userLoginId);
        return count;
    }

    /**
     * Map raw database result to ConversationMessage
     */
    private ConversationMessage mapToConversationMessage(Map<String, Object> raw) {
        ConversationMessage msg = new ConversationMessage();
        msg.setRole((String) raw.get("role"));
        msg.setContent((String) raw.get("content"));
        msg.setCreatedAt((java.sql.Timestamp) raw.get("createdAt"));
        msg.setMetadata((String) raw.get("metadata"));
        return msg;
    }

    /**
     * Conversation message data object
     */
    public static class ConversationMessage {
        private String role;
        private String content;
        private java.sql.Timestamp createdAt;
        private String metadata;

        public String getRole() {
            return role;
        }

        public void setRole(String role) {
            this.role = role;
        }

        public String getContent() {
            return content;
        }

        public void setContent(String content) {
            this.content = content;
        }

        public java.sql.Timestamp getCreatedAt() {
            return createdAt;
        }

        public void setCreatedAt(java.sql.Timestamp createdAt) {
            this.createdAt = createdAt;
        }

        public String getMetadata() {
            return metadata;
        }

        public void setMetadata(String metadata) {
            this.metadata = metadata;
        }
    }
}
