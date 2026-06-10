package org.springframework.ai.document;

import java.util.HashMap;
import java.util.Map;

/**
 * PLACEHOLDER CLASS - Temporary stub until Spring AI dependencies are added
 *
 * This class allows Dela code to compile without Spring AI dependencies.
 * When Spring AI is added to POM.xml, DELETE this file and use the real Spring AI Document class.
 *
 * @author Ramesh
 * @version STUB
 */
public class Document {

    private String content;
    private Map<String, Object> metadata;

    public Document(String content) {
        this.content = content;
        this.metadata = new HashMap<>();
    }

    public Document(String content, Map<String, Object> metadata) {
        this.content = content;
        this.metadata = metadata != null ? new HashMap<>(metadata) : new HashMap<>();
    }

    public String getContent() {
        return content;
    }

    public void setContent(String content) {
        this.content = content;
    }

    public Map<String, Object> getMetadata() {
        return metadata;
    }

    public void setMetadata(Map<String, Object> metadata) {
        this.metadata = metadata;
    }
}
