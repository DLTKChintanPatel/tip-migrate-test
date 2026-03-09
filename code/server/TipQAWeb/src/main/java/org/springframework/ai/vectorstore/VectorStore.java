package org.springframework.ai.vectorstore;

import org.springframework.ai.document.Document;
import java.util.ArrayList;
import java.util.List;

/**
 * PLACEHOLDER INTERFACE - Temporary stub until Spring AI dependencies are added
 *
 * This interface allows Dela code to compile without Spring AI dependencies.
 * When Spring AI is added to POM.xml, DELETE this file and use the real Spring AI VectorStore.
 *
 * @author Ramesh
 * @version STUB
 */
public interface VectorStore {

    default void add(List<Document> documents) {
        // Placeholder - does nothing
    }

    default void delete(List<String> ids) {
        // Placeholder - does nothing
    }

    default List<Document> similaritySearch(SearchRequest request) {
        // Placeholder - returns empty list
        return new ArrayList<>();
    }
}
