package com.tiptech.dela.parser.impl;

import com.tiptech.dela.parser.DocumentParser;
import com.tiptech.dela.parser.ParseException;
import com.tiptech.dela.parser.ParsedDocument;
import org.apache.james.mime4j.dom.Message;
import org.apache.james.mime4j.dom.Multipart;
import org.apache.james.mime4j.dom.TextBody;
import org.apache.james.mime4j.dom.address.Address;
import org.apache.james.mime4j.dom.address.AddressList;
import org.apache.james.mime4j.dom.address.Mailbox;
import org.apache.james.mime4j.dom.address.MailboxList;
import org.apache.james.mime4j.dom.address.Group;
import org.apache.james.mime4j.message.DefaultMessageBuilder;
import org.apache.james.mime4j.stream.MimeConfig;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import java.io.ByteArrayInputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.InputStreamReader;
import java.io.Reader;
import java.util.ArrayList;
import java.util.List;

/**
 * Parser for email files in EML format (RFC 822/MIME).
 *
 * Extracts:
 * - From, To, CC, BCC
 * - Subject
 * - Date
 * - Email body (text and HTML)
 * - Attachment names (for context, not content)
 *
 * Uses Apache James Mime4J for robust MIME parsing.
 *
 * @author Ramesh
 * @version 1.0.0
 * @since 2024-12-29
 */
public class EmailParser implements DocumentParser {

    private static final Logger logger = LoggerFactory.getLogger(EmailParser.class);
    private static final int PRIORITY = 100; // Highest priority - emails are critical

    @Override
    public boolean supports(String mimeType, String fileName) {
        if (mimeType != null && (mimeType.contains("message/rfc822") ||
                                  mimeType.contains("message") ||
                                  mimeType.contains("eml"))) {
            return true;
        }

        return fileName != null && fileName.toLowerCase().endsWith(".eml");
    }

    @Override
    public ParsedDocument parse(byte[] content, String fileName) throws ParseException {
        if (content == null || content.length == 0) {
            throw new ParseException("Email content is empty");
        }

        ParsedDocument doc = new ParsedDocument();
        doc.getStructure().setType("email");

        try {
            // Configure Mime4J for lenient parsing
            MimeConfig config = MimeConfig.custom()
                .setMaxLineLen(-1) // No line length limit
                .setMaxHeaderLen(-1) // No header length limit
                .build();

            DefaultMessageBuilder builder = new DefaultMessageBuilder();
            builder.setMimeEntityConfig(config);

            // Parse email
            ByteArrayInputStream inputStream = new ByteArrayInputStream(content);
            Message message = builder.parseMessage(inputStream);

            // Extract headers
            extractHeaders(message, doc);

            // Extract body
            extractBody(message, doc);

            logger.info("Successfully parsed email: {} (from: {}, subject: {})",
                fileName,
                doc.getMetadata().get("from"),
                doc.getMetadata().get("subject"));

        } catch (IOException e) {
            throw new ParseException("Failed to parse email: " + fileName, e);
        } catch (Exception e) {
            throw new ParseException("Unexpected error parsing email: " + fileName, e);
        }

        return doc;
    }

    /**
     * Extract email headers (from, to, subject, date, etc.).
     */
    private void extractHeaders(Message message, ParsedDocument doc) {
        // From
        if (message.getFrom() != null && message.getFrom().size() > 0) {
            String from = mailboxListToString(message.getFrom());
            doc.addMetadata("from", from);
        }

        // To
        if (message.getTo() != null && message.getTo().size() > 0) {
            String to = addressListToString(message.getTo());
            doc.addMetadata("to", to);
        }

        // CC
        if (message.getCc() != null && message.getCc().size() > 0) {
            String cc = addressListToString(message.getCc());
            doc.addMetadata("cc", cc);
        }

        // BCC
        if (message.getBcc() != null && message.getBcc().size() > 0) {
            String bcc = addressListToString(message.getBcc());
            doc.addMetadata("bcc", bcc);
        }

        // Subject
        if (message.getSubject() != null) {
            doc.addMetadata("subject", message.getSubject());
        }

        // Date
        if (message.getDate() != null) {
            doc.addMetadata("date", message.getDate().toString());
        }

        // Message-ID
        if (message.getMessageId() != null) {
            doc.addMetadata("messageId", message.getMessageId());
        }
    }

    /**
     * Extract email body (text and HTML parts).
     */
    private void extractBody(Message message, ParsedDocument doc) throws IOException {
        StringBuilder bodyText = new StringBuilder();

        // Add subject as first line for better context
        if (message.getSubject() != null) {
            bodyText.append("Subject: ").append(message.getSubject()).append("\n\n");
        }

        // Add from/to for context
        if (doc.getMetadata().containsKey("from")) {
            bodyText.append("From: ").append(doc.getMetadata().get("from")).append("\n");
        }
        if (doc.getMetadata().containsKey("to")) {
            bodyText.append("To: ").append(doc.getMetadata().get("to")).append("\n\n");
        }

        // Extract body parts
        if (message.getBody() instanceof TextBody) {
            // Simple text body
            TextBody textBody = (TextBody) message.getBody();
            bodyText.append(readTextBody(textBody));
        } else if (message.getBody() instanceof Multipart) {
            // Multipart body (text + HTML + attachments)
            Multipart multipart = (Multipart) message.getBody();
            extractMultipartBody(multipart, bodyText, doc);
        }

        doc.setRawText(bodyText.toString().trim());
    }

    /**
     * Extract text from multipart email body.
     */
    private void extractMultipartBody(Multipart multipart, StringBuilder bodyText, ParsedDocument doc) throws IOException {
        List<String> attachmentNames = new ArrayList<>();

        for (int i = 0; i < multipart.getCount(); i++) {
            org.apache.james.mime4j.dom.Entity part = multipart.getBodyParts().get(i);
            String mimeType = part.getMimeType();
            String disposition = part.getDispositionType();

            if ("attachment".equalsIgnoreCase(disposition)) {
                // Track attachment names
                String filename = part.getFilename();
                if (filename != null) {
                    attachmentNames.add(filename);
                }
            } else if (mimeType != null && mimeType.startsWith("text/")) {
                // Extract text content
                if (part.getBody() instanceof TextBody) {
                    TextBody textBody = (TextBody) part.getBody();
                    String text = readTextBody(textBody);

                    if (text != null && !text.trim().isEmpty()) {
                        bodyText.append(text).append("\n\n");
                    }
                }
            } else if (part.getBody() instanceof Multipart) {
                // Recursive multipart (e.g., mixed messages)
                extractMultipartBody((Multipart) part.getBody(), bodyText, doc);
            }
        }

        // Add attachment list to metadata
        if (!attachmentNames.isEmpty()) {
            doc.addMetadata("attachments", String.join(", ", attachmentNames));
            bodyText.append("\n\nAttachments: ").append(String.join(", ", attachmentNames));
        }
    }

    /**
     * Read text from TextBody.
     */
    private String readTextBody(TextBody textBody) throws IOException {
        try (InputStream is = textBody.getInputStream();
             Reader reader = new InputStreamReader(is, textBody.getMimeCharset())) {

            StringBuilder text = new StringBuilder();
            char[] buffer = new char[8192];
            int len;

            while ((len = reader.read(buffer)) != -1) {
                text.append(buffer, 0, len);
            }

            return text.toString();
        }
    }

    /**
     * Convert MailboxList to comma-separated string.
     */
    private String mailboxListToString(MailboxList mailboxList) {
        List<String> addresses = new ArrayList<>();
        for (Mailbox mailbox : mailboxList) {
            String name = mailbox.getName();
            String email = mailbox.getAddress();

            if (name != null && !name.isEmpty()) {
                addresses.add(name + " <" + email + ">");
            } else {
                addresses.add(email);
            }
        }
        return String.join(", ", addresses);
    }

    /**
     * Convert AddressList to comma-separated string.
     * AddressList can contain both Mailbox and Group addresses.
     */
    private String addressListToString(AddressList addressList) {
        List<String> addresses = new ArrayList<>();
        for (Address address : addressList) {
            if (address instanceof Mailbox) {
                Mailbox mailbox = (Mailbox) address;
                String name = mailbox.getName();
                String email = mailbox.getAddress();

                if (name != null && !name.isEmpty()) {
                    addresses.add(name + " <" + email + ">");
                } else {
                    addresses.add(email);
                }
            } else if (address instanceof Group) {
                Group group = (Group) address;
                // For groups, add the group name and all members
                String groupName = group.getName();
                MailboxList members = group.getMailboxes();
                if (members != null && members.size() > 0) {
                    addresses.add(groupName + ": " + mailboxListToString(members));
                } else {
                    addresses.add(groupName);
                }
            }
        }
        return String.join(", ", addresses);
    }

    @Override
    public int getPriority() {
        return PRIORITY;
    }

    @Override
    public String getParserName() {
        return "EmailParser";
    }
}
