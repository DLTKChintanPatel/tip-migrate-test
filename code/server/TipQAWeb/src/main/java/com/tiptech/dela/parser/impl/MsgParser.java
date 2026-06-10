package com.tiptech.dela.parser.impl;

import com.tiptech.dela.parser.DocumentParser;
import com.tiptech.dela.parser.ParseException;
import com.tiptech.dela.parser.ParsedDocument;
import org.apache.poi.hsmf.MAPIMessage;
import org.apache.poi.hsmf.datatypes.AttachmentChunks;
import org.apache.poi.hsmf.exceptions.ChunkNotFoundException;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import java.io.ByteArrayInputStream;
import java.io.IOException;
import java.util.ArrayList;
import java.util.List;

/**
 * Parser for Outlook MSG files.
 *
 * Extracts:
 * - From, To, CC
 * - Subject
 * - Date
 * - Email body
 * - Attachment names
 *
 * Uses Apache POI-HSMF for MSG parsing.
 *
 * @author Ramesh
 * @version 1.0.0
 * @since 2024-12-29
 */
public class MsgParser implements DocumentParser {

    private static final Logger logger = LoggerFactory.getLogger(MsgParser.class);
    private static final int PRIORITY = 100; // Same as EmailParser

    @Override
    public boolean supports(String mimeType, String fileName) {
        if (mimeType != null && (mimeType.contains("application/vnd.ms-outlook") ||
                                  mimeType.contains("msg"))) {
            return true;
        }

        return fileName != null && fileName.toLowerCase().endsWith(".msg");
    }

    @Override
    public ParsedDocument parse(byte[] content, String fileName) throws ParseException {
        if (content == null || content.length == 0) {
            throw new ParseException("MSG content is empty");
        }

        ParsedDocument doc = new ParsedDocument();
        doc.getStructure().setType("email");

        try (ByteArrayInputStream inputStream = new ByteArrayInputStream(content);
             MAPIMessage msg = new MAPIMessage(inputStream)) {

            // Extract metadata
            extractMetadata(msg, doc);

            // Extract body
            extractBody(msg, doc);

            // Extract attachments
            extractAttachments(msg, doc);

            logger.info("Successfully parsed MSG: {} (from: {}, subject: {})",
                fileName,
                doc.getMetadata().get("from"),
                doc.getMetadata().get("subject"));

        } catch (IOException e) {
            throw new ParseException("Failed to parse MSG file: " + fileName, e);
        } catch (Exception e) {
            throw new ParseException("Unexpected error parsing MSG: " + fileName, e);
        }

        return doc;
    }

    /**
     * Extract email metadata (from, to, subject, date).
     */
    private void extractMetadata(MAPIMessage msg, ParsedDocument doc) throws ChunkNotFoundException {
        // From
        try {
            String from = msg.getDisplayFrom();
            if (from != null && !from.isEmpty()) {
                doc.addMetadata("from", from);
            }
        } catch (ChunkNotFoundException e) {
            logger.debug("From field not found in MSG");
        }

        // To
        try {
            String to = msg.getDisplayTo();
            if (to != null && !to.isEmpty()) {
                doc.addMetadata("to", to);
            }
        } catch (ChunkNotFoundException e) {
            logger.debug("To field not found in MSG");
        }

        // CC
        try {
            String cc = msg.getDisplayCC();
            if (cc != null && !cc.isEmpty()) {
                doc.addMetadata("cc", cc);
            }
        } catch (ChunkNotFoundException e) {
            logger.debug("CC field not found in MSG");
        }

        // BCC
        try {
            String bcc = msg.getDisplayBCC();
            if (bcc != null && !bcc.isEmpty()) {
                doc.addMetadata("bcc", bcc);
            }
        } catch (ChunkNotFoundException e) {
            logger.debug("BCC field not found in MSG");
        }

        // Subject
        try {
            String subject = msg.getSubject();
            if (subject != null && !subject.isEmpty()) {
                doc.addMetadata("subject", subject);
            }
        } catch (ChunkNotFoundException e) {
            logger.debug("Subject not found in MSG");
        }

        // Date
        try {
            if (msg.getMessageDate() != null) {
                doc.addMetadata("date", msg.getMessageDate().toString());
            }
        } catch (ChunkNotFoundException e) {
            logger.debug("Date not found in MSG");
        }
    }

    /**
     * Extract email body (text).
     */
    private void extractBody(MAPIMessage msg, ParsedDocument doc) throws ChunkNotFoundException {
        StringBuilder bodyText = new StringBuilder();

        // Add subject as first line
        if (doc.getMetadata().containsKey("subject")) {
            bodyText.append("Subject: ").append(doc.getMetadata().get("subject")).append("\n\n");
        }

        // Add from/to for context
        if (doc.getMetadata().containsKey("from")) {
            bodyText.append("From: ").append(doc.getMetadata().get("from")).append("\n");
        }
        if (doc.getMetadata().containsKey("to")) {
            bodyText.append("To: ").append(doc.getMetadata().get("to")).append("\n\n");
        }

        // Try to get text body first
        try {
            String textBody = msg.getTextBody();
            if (textBody != null && !textBody.isEmpty()) {
                bodyText.append(textBody);
            }
        } catch (ChunkNotFoundException e) {
            logger.debug("Text body not found, trying HTML body");

            // Fallback to HTML body (stripped of tags)
            try {
                String htmlBody = msg.getHtmlBody();
                if (htmlBody != null && !htmlBody.isEmpty()) {
                    // Simple HTML tag removal (not perfect, but good enough for search)
                    String strippedHtml = htmlBody.replaceAll("<[^>]+>", " ")
                                                    .replaceAll("\\s+", " ")
                                                    .trim();
                    bodyText.append(strippedHtml);
                }
            } catch (ChunkNotFoundException e2) {
                logger.warn("Neither text nor HTML body found in MSG");
            }
        }

        doc.setRawText(bodyText.toString().trim());
    }

    /**
     * Extract attachment names (not content).
     */
    private void extractAttachments(MAPIMessage msg, ParsedDocument doc) {
        try {
            AttachmentChunks[] attachments = msg.getAttachmentFiles();
            if (attachments != null && attachments.length > 0) {
                List<String> attachmentNames = new ArrayList<>();

                for (AttachmentChunks attachment : attachments) {
                    String filename = null;

                    // Get long filename (returns StringChunk, need to call getValue())
                    if (attachment.getAttachLongFileName() != null) {
                        filename = attachment.getAttachLongFileName().getValue();
                    }

                    // Fallback to short filename
                    if ((filename == null || filename.isEmpty()) && attachment.getAttachFileName() != null) {
                        filename = attachment.getAttachFileName().getValue();
                    }

                    if (filename != null && !filename.isEmpty()) {
                        attachmentNames.add(filename);
                    }
                }

                if (!attachmentNames.isEmpty()) {
                    doc.addMetadata("attachments", String.join(", ", attachmentNames));

                    // Append to body for context
                    String currentText = doc.getRawText();
                    doc.setRawText(currentText + "\n\nAttachments: " + String.join(", ", attachmentNames));
                }
            }
        } catch (Exception e) {
            logger.warn("Failed to extract attachments from MSG: {}", e.getMessage());
        }
    }

    @Override
    public int getPriority() {
        return PRIORITY;
    }

    @Override
    public String getParserName() {
        return "MsgParser";
    }
}
