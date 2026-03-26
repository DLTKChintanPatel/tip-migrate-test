package com.tiptech.dela.dto;

/**
 * SearchResult DTO
 *
 * Represents a single search result from vector similarity search.
 * Contains the document chunk, metadata, and similarity score.
 *
 * @author Ramesh
 * @version 1.0.0
 */
public class SearchResult {

    private String chunkId;
    private String dmsn;
    private String documentTitle;
    private String fileName;
    private String chunkText;
    private int chunkIndex;
    private double similarityScore;
    private String documentPath;
    private String businessUnit;
    private String uploadedBy;
    private String fileType;
    private String dmStatus;
    private String deptNumber;
    // JMW-0001.05: project code for project number access control filtering
    private String projectCode;
    // JMW-0002: comma-separated Part Numbers for export control filtering (nullable = no associated parts)
    private String partNumbers;

    // Constructors

    public SearchResult() {
    }

    public SearchResult(String chunkId, String dmsn, String documentTitle, String chunkText,
                       int chunkIndex, double similarityScore) {
        this.chunkId = chunkId;
        this.dmsn = dmsn;
        this.documentTitle = documentTitle;
        this.chunkText = chunkText;
        this.chunkIndex = chunkIndex;
        this.similarityScore = similarityScore;
    }

    // Getters and Setters

    public String getChunkId() {
        return chunkId;
    }

    public void setChunkId(String chunkId) {
        this.chunkId = chunkId;
    }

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

    public String getChunkText() {
        return chunkText;
    }

    public void setChunkText(String chunkText) {
        this.chunkText = chunkText;
    }

    public int getChunkIndex() {
        return chunkIndex;
    }

    public void setChunkIndex(int chunkIndex) {
        this.chunkIndex = chunkIndex;
    }

    public double getSimilarityScore() {
        return similarityScore;
    }

    public void setSimilarityScore(double similarityScore) {
        this.similarityScore = similarityScore;
    }

    public String getDocumentPath() {
        return documentPath;
    }

    public void setDocumentPath(String documentPath) {
        this.documentPath = documentPath;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getUploadedBy() {
        return uploadedBy;
    }

    public void setUploadedBy(String uploadedBy) {
        this.uploadedBy = uploadedBy;
    }

    public String getFileType() {
        return fileType;
    }

    public void setFileType(String fileType) {
        this.fileType = fileType;
    }

    public String getDmStatus() {
        return dmStatus;
    }

    public void setDmStatus(String dmStatus) {
        this.dmStatus = dmStatus;
    }

    public String getDeptNumber() {
        return deptNumber;
    }

    public void setDeptNumber(String deptNumber) {
        this.deptNumber = deptNumber;
    }

    public String getProjectCode() {
        return projectCode;
    }

    public void setProjectCode(String projectCode) {
        this.projectCode = projectCode;
    }

    public String getPartNumbers() {
        return partNumbers;
    }

    public void setPartNumbers(String partNumbers) {
        this.partNumbers = partNumbers;
    }

    @Override
    public String toString() {
        return String.format(
            "SearchResult{dmsn='%s', title='%s', chunk=%d, score=%.4f}",
            dmsn, documentTitle, chunkIndex, similarityScore
        );
    }
}
