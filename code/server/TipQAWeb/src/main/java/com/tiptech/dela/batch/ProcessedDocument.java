package com.tiptech.dela.batch;

import java.util.List;

/**
 * DTO representing a processed document with chunks and embeddings
 *
 * Task 2536144: One-time sync of DMS documents to Vector DB
 *
 * @author Ragini Khandelwal
 * @version 1.0.0
 */
public class ProcessedDocument {
    private long dmsn;
    private String businessUnit;
    private String docRev;
    private DmsDocument sourceDocument;
    private List<String> chunks;
    private List<List<Double>> embeddings;

    // Getters and setters
    public long getDmsn() { return dmsn; }
    public void setDmsn(long dmsn) { this.dmsn = dmsn; }

    public String getBusinessUnit() { return businessUnit; }
    public void setBusinessUnit(String businessUnit) { this.businessUnit = businessUnit; }

    public String getDocRev() { return docRev; }
    public void setDocRev(String docRev) { this.docRev = docRev; }

    public DmsDocument getSourceDocument() { return sourceDocument; }
    public void setSourceDocument(DmsDocument sourceDocument) { this.sourceDocument = sourceDocument; }

    public List<String> getChunks() { return chunks; }
    public void setChunks(List<String> chunks) { this.chunks = chunks; }

    public List<List<Double>> getEmbeddings() { return embeddings; }
    public void setEmbeddings(List<List<Double>> embeddings) { this.embeddings = embeddings; }
}
