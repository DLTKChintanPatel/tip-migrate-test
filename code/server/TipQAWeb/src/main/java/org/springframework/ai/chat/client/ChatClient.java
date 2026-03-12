package org.springframework.ai.chat.client;

import org.springframework.ai.chat.model.ChatModel;

/**
 * PLACEHOLDER CLASS - Temporary stub until Spring AI dependencies are added
 *
 * This class allows Dela code to compile without Spring AI dependencies.
 * When Spring AI is added to POM.xml, DELETE this file and use the real Spring AI ChatClient.
 *
 * @author Ramesh
 * @version STUB
 */
public class ChatClient {

    private ChatModel chatModel;

    private ChatClient(ChatModel chatModel) {
        this.chatModel = chatModel;
    }

    public static Builder builder(ChatModel chatModel) {
        return new Builder(chatModel);
    }

    public PromptBuilder prompt() {
        return new PromptBuilder();
    }

    public static class Builder {
        private ChatModel chatModel;

        Builder(ChatModel chatModel) {
            this.chatModel = chatModel;
        }

        public ChatClient build() {
            return new ChatClient(chatModel);
        }
    }

    public static class PromptBuilder {
        private String system;
        private String user;

        public PromptBuilder system(String system) {
            this.system = system;
            return this;
        }

        public PromptBuilder user(String user) {
            this.user = user;
            return this;
        }

        public CallBuilder call() {
            return new CallBuilder();
        }
    }

    public static class CallBuilder {
        public String content() {
            return "Dela AI is not yet configured with Spring AI dependencies. Please add Spring AI to POM.xml to enable AI responses.";
        }
    }
}
