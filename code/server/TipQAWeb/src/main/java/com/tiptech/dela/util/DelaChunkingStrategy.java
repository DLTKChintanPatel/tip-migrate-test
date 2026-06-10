package com.tiptech.dela.util;

import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;

import java.util.ArrayList;
import java.util.List;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

/**
 * DelaChunkingStrategy - Text Chunking Utilities for Document Processing
 *
 * Provides various strategies for splitting document text into chunks
 * suitable for embedding and vector search.
 *
 * Strategies:
 * - Token-based chunking (for LLM context limits)
 * - Paragraph-based chunking (semantic boundaries)
 * - Sentence-based chunking (fine-grained)
 * - Overlapping chunks (for context preservation)
 *
 * @author Ramesh
 * @version 1.0.0
 */
public class DelaChunkingStrategy {

    private static final Logger logger = LogManager.getLogger(DelaChunkingStrategy.class);

    // Average characters per token (approximation for English)
    private static final double CHARS_PER_TOKEN = 4.0;

    /**
     * Chunk text by token count with overlap
     *
     * @param text Text to chunk
     * @param chunkSize Maximum chunk size in tokens
     * @param overlapSize Overlap size in tokens
     * @return List of text chunks
     */
    public static List<String> chunkByTokens(String text, int chunkSize, int overlapSize) {
        if (text == null || text.trim().isEmpty()) {
            return new ArrayList<>();
        }

        // Approximate tokens by character count
        int chunkCharSize = (int) (chunkSize * CHARS_PER_TOKEN);
        int overlapCharSize = (int) (overlapSize * CHARS_PER_TOKEN);

        return chunkByCharacters(text, chunkCharSize, overlapCharSize);
    }

    /**
     * Chunk text by character count with overlap
     *
     * @param text Text to chunk
     * @param chunkSize Maximum chunk size in characters
     * @param overlapSize Overlap size in characters
     * @return List of text chunks
     */
    public static List<String> chunkByCharacters(String text, int chunkSize, int overlapSize) {
        List<String> chunks = new ArrayList<>();

        if (text == null || text.trim().isEmpty()) {
            return chunks;
        }

        text = text.trim();
        int textLength = text.length();

        if (textLength <= chunkSize) {
            chunks.add(text);
            return chunks;
        }

        int start = 0;
        while (start < textLength) {
            int end = Math.min(start + chunkSize, textLength);

            // Try to break at sentence boundary
            if (end < textLength) {
                int lastPeriod = text.lastIndexOf('.', end);
                int lastQuestion = text.lastIndexOf('?', end);
                int lastExclamation = text.lastIndexOf('!', end);
                int lastNewline = text.lastIndexOf('\n', end);

                int sentenceEnd = Math.max(Math.max(lastPeriod, lastQuestion),
                                          Math.max(lastExclamation, lastNewline));

                // Use sentence boundary if it's within reasonable range
                if (sentenceEnd > start + (chunkSize / 2)) {
                    end = sentenceEnd + 1;
                }
            }

            String chunk = text.substring(start, end).trim();
            if (!chunk.isEmpty()) {
                chunks.add(chunk);
            }

            // Move start position with overlap
            start = end - overlapSize;
            if (start < 0) start = 0;
        }

        logger.debug("Chunked text into {} chunks (size: {}, overlap: {})",
                    chunks.size(), chunkSize, overlapSize);

        return chunks;
    }

    /**
     * Chunk text by paragraphs
     *
     * @param text Text to chunk
     * @param maxChunkSize Maximum size per chunk in characters
     * @return List of paragraph chunks
     */
    public static List<String> chunkByParagraphs(String text, int maxChunkSize) {
        List<String> chunks = new ArrayList<>();

        if (text == null || text.trim().isEmpty()) {
            return chunks;
        }

        // Split by double newlines (paragraphs)
        String[] paragraphs = text.split("\n\n+");

        StringBuilder currentChunk = new StringBuilder();

        for (String paragraph : paragraphs) {
            paragraph = paragraph.trim();
            if (paragraph.isEmpty()) {
                continue;
            }

            // If adding this paragraph exceeds max size, save current chunk
            if (currentChunk.length() > 0 &&
                currentChunk.length() + paragraph.length() > maxChunkSize) {
                chunks.add(currentChunk.toString().trim());
                currentChunk = new StringBuilder();
            }

            if (currentChunk.length() > 0) {
                currentChunk.append("\n\n");
            }
            currentChunk.append(paragraph);
        }

        // Add final chunk
        if (currentChunk.length() > 0) {
            chunks.add(currentChunk.toString().trim());
        }

        logger.debug("Chunked text into {} paragraph chunks", chunks.size());

        return chunks;
    }

    /**
     * Chunk text by sentences
     *
     * @param text Text to chunk
     * @param sentencesPerChunk Number of sentences per chunk
     * @return List of sentence chunks
     */
    public static List<String> chunkBySentences(String text, int sentencesPerChunk) {
        List<String> chunks = new ArrayList<>();

        if (text == null || text.trim().isEmpty()) {
            return chunks;
        }

        // Split by sentence boundaries (simple regex)
        Pattern sentencePattern = Pattern.compile("[^.!?\\n]+[.!?\\n]+");
        Matcher matcher = sentencePattern.matcher(text);

        List<String> sentences = new ArrayList<>();
        while (matcher.find()) {
            sentences.add(matcher.group().trim());
        }

        // Group sentences into chunks
        for (int i = 0; i < sentences.size(); i += sentencesPerChunk) {
            StringBuilder chunk = new StringBuilder();
            int end = Math.min(i + sentencesPerChunk, sentences.size());

            for (int j = i; j < end; j++) {
                if (chunk.length() > 0) {
                    chunk.append(" ");
                }
                chunk.append(sentences.get(j));
            }

            if (chunk.length() > 0) {
                chunks.add(chunk.toString().trim());
            }
        }

        logger.debug("Chunked text into {} sentence chunks ({} sentences per chunk)",
                    chunks.size(), sentencesPerChunk);

        return chunks;
    }

    /**
     * Smart chunking that tries to preserve semantic boundaries
     *
     * @param text Text to chunk
     * @param targetSize Target chunk size in characters
     * @param overlap Overlap size in characters
     * @return List of semantically chunked text
     */
    public static List<String> smartChunk(String text, int targetSize, int overlap) {
        if (text == null || text.trim().isEmpty()) {
            return new ArrayList<>();
        }

        // First try paragraph-based chunking
        List<String> paragraphChunks = chunkByParagraphs(text, targetSize * 2);

        List<String> finalChunks = new ArrayList<>();

        for (String chunk : paragraphChunks) {
            if (chunk.length() <= targetSize) {
                // Chunk is small enough, add as-is
                finalChunks.add(chunk);
            } else {
                // Chunk is too large, split further with character-based chunking
                List<String> subChunks = chunkByCharacters(chunk, targetSize, overlap);
                finalChunks.addAll(subChunks);
            }
        }

        logger.debug("Smart chunked text into {} chunks (target: {}, overlap: {})",
                    finalChunks.size(), targetSize, overlap);

        return finalChunks;
    }

    /**
     * Clean and normalize text before chunking
     *
     * @param text Raw text
     * @return Cleaned text
     */
    public static String cleanText(String text) {
        if (text == null) {
            return "";
        }

        // Remove excessive whitespace
        text = text.replaceAll("\\s+", " ");

        // Normalize line breaks
        text = text.replaceAll("\\r\\n", "\n");
        text = text.replaceAll("\\r", "\n");

        // Remove excessive newlines
        text = text.replaceAll("\\n{3,}", "\n\n");

        return text.trim();
    }

    /**
     * Estimate token count for text
     *
     * @param text Text to estimate
     * @return Approximate token count
     */
    public static int estimateTokenCount(String text) {
        if (text == null || text.isEmpty()) {
            return 0;
        }

        // Simple approximation: characters / 4
        return (int) Math.ceil(text.length() / CHARS_PER_TOKEN);
    }
}
