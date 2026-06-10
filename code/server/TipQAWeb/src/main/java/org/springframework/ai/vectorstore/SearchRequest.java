package org.springframework.ai.vectorstore;

/**
 * PLACEHOLDER CLASS - Temporary stub until Spring AI dependencies are added
 *
 * This class allows Dela code to compile without Spring AI dependencies.
 * When Spring AI is added to POM.xml, DELETE this file and use the real Spring AI SearchRequest.
 *
 * @author Ramesh
 * @version STUB
 */
public class SearchRequest {

    private String query;
    private int topK;
    private double similarityThreshold;
    private String filterExpression;

    private SearchRequest(String query) {
        this.query = query;
    }

    public static SearchRequest query(String query) {
        return new SearchRequest(query);
    }

    public SearchRequest withTopK(int topK) {
        this.topK = topK;
        return this;
    }

    public SearchRequest withSimilarityThreshold(double threshold) {
        this.similarityThreshold = threshold;
        return this;
    }

    public SearchRequest withFilterExpression(String filter) {
        this.filterExpression = filter;
        return this;
    }

    public String getQuery() {
        return query;
    }

    public int getTopK() {
        return topK;
    }

    public double getSimilarityThreshold() {
        return similarityThreshold;
    }

    public String getFilterExpression() {
        return filterExpression;
    }
}
