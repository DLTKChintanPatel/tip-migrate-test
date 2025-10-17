package com.tiptech.dela.config;

import org.springframework.ai.chat.client.ChatClient;
import org.springframework.ai.chat.model.ChatModel;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;

/**
 * ChatClientFactory - Factory for creating Spring AI ChatClient instances
 *
 * This factory is required for traditional Spring (non-Boot) configuration.
 * Spring Boot would auto-configure ChatClient, but in traditional Spring
 * we need to manually create it.
 *
 * @author TIP Development Team
 * @version 1.0.0
 */
public class ChatClientFactory {

    private static final Logger logger = LogManager.getLogger(ChatClientFactory.class);

    /**
     * Create a ChatClient instance from a ChatModelProvider
     *
     * @param chatModelProvider The multi-provider chat model source
     * @return Configured ChatClient instance
     */
    public static ChatClient createChatClient(DelaChatModelProvider chatModelProvider) {
        if (chatModelProvider == null) {
            throw new IllegalArgumentException("ChatModelProvider cannot be null");
        }

        try {
            ChatModel chatModel = chatModelProvider.getChatModel();
            ChatClient chatClient = ChatClient.builder(chatModel).build();

            logger.info("ChatClient created successfully using provider: {}",
                chatModelProvider.getDefaultProvider());

            return chatClient;

        } catch (Exception e) {
            logger.error("Failed to create ChatClient", e);
            throw new IllegalStateException("Failed to create ChatClient: " + e.getMessage(), e);
        }
    }

    /**
     * Create a ChatClient instance directly from a ChatModel
     *
     * @param chatModel The chat model to use
     * @return Configured ChatClient instance
     */
    public static ChatClient createChatClient(ChatModel chatModel) {
        if (chatModel == null) {
            throw new IllegalArgumentException("ChatModel cannot be null");
        }

        try {
            ChatClient chatClient = ChatClient.builder(chatModel).build();
            logger.info("ChatClient created successfully from ChatModel");
            return chatClient;

        } catch (Exception e) {
            logger.error("Failed to create ChatClient from ChatModel", e);
            throw new IllegalStateException("Failed to create ChatClient: " + e.getMessage(), e);
        }
    }
}
