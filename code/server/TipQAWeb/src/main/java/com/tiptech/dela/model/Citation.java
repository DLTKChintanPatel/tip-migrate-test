package com.tiptech.dela.model;

import java.io.Serializable;

/**
 * Citation - Represents a document citation in the Dela response
 *
 * Contains metadata about the source document including DMSN,
 * title, and link to the TIP document viewer.
 *
 * @author TIP Development Team
 * @version 1.0.0
 */
public class Citation implements Serializable {

    private static final long serialVersionUID = 1L;

    private String dmsn;
    private String documentTitle;
    private String fileName;
    private String revisionNumber;
    private String section;
    private String link;
    private Double relevanceScore;

    // Constructors

    public Citation() {
    }

    public Citation(String dmsn, String documentTitle, String link) {
        this.dmsn = dmsn;
        this.documentTitle = documentTitle;
        this.link = link;
    }

    // Builder pattern

    public static Builder builder() {
        return new Builder();
    }

    public static class Builder {
        private String dmsn;
        private String documentTitle;
        private String fileName;
        private String revisionNumber;
        private String section;
        private String link;
        private Double relevanceScore;

        public Builder dmsn(String dmsn) {
            this.dmsn = dmsn;
            return this;
        }

        public Builder documentTitle(String documentTitle) {
            this.documentTitle = documentTitle;
            return this;
        }

        public Builder fileName(String fileName) {
            this.fileName = fileName;
            return this;
        }

        public Builder revisionNumber(String revisionNumber) {
            this.revisionNumber = revisionNumber;
            return this;
        }

        public Builder section(String section) {
            this.section = section;
            return this;
        }

        public Builder link(String link) {
            this.link = link;
            return this;
        }

        public Builder relevanceScore(Double relevanceScore) {
            this.relevanceScore = relevanceScore;
            return this;
        }

        public Citation build() {
            Citation citation = new Citation();
            citation.dmsn = this.dmsn;
            citation.documentTitle = this.documentTitle;
            citation.fileName = this.fileName;
            citation.revisionNumber = this.revisionNumber;
            citation.section = this.section;
            citation.link = this.link;
            citation.relevanceScore = this.relevanceScore;
            return citation;
        }
    }

    // Getters and Setters

    public String getDmsn() {
        return dmsn;
    }

    public void setDmsn(String dmsn) {
        this.dmsn = dmsn;
    }

    public String getDocumentTitle() {
        return documentTitle;
    }

    public void setDocumentTitle(String documentTitle) {
        this.documentTitle = documentTitle;
    }

    public String getFileName() {
        return fileName;
    }

    public void setFileName(String fileName) {
        this.fileName = fileName;
    }

    public String getRevisionNumber() {
        return revisionNumber;
    }

    public void setRevisionNumber(String revisionNumber) {
        this.revisionNumber = revisionNumber;
    }

    public String getSection() {
        return section;
    }

    public void setSection(String section) {
        this.section = section;
    }

    public String getLink() {
        return link;
    }

    public void setLink(String link) {
        this.link = link;
    }

    public Double getRelevanceScore() {
        return relevanceScore;
    }

    public void setRelevanceScore(Double relevanceScore) {
        this.relevanceScore = relevanceScore;
    }

    @Override
    public String toString() {
        return "Citation{" +
                "dmsn='" + dmsn + '\'' +
                ", documentTitle='" + documentTitle + '\'' +
                ", fileName='" + fileName + '\'' +
                ", revisionNumber='" + revisionNumber + '\'' +
                ", section='" + section + '\'' +
                ", link='" + link + '\'' +
                ", relevanceScore=" + relevanceScore +
                '}';
    }
}
