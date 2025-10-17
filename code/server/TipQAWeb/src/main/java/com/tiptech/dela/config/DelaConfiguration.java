package com.tiptech.dela.config;

/**
 * DelaConfiguration - Central configuration holder for Dela AI Assistant
 *
 * This class holds runtime configuration values loaded from dela.properties.
 * In traditional Spring, this is populated via XML property injection.
 *
 * @author TIP Development Team
 * @version 1.0.0
 */
public class DelaConfiguration {

    // LLM Configuration
    private String llmProvider = "openai";
    private String openaiApiKey;
    private String openaiModel = "gpt-4";
    private Double openaiTemperature = 0.7;
    private Integer openaiMaxTokens = 2000;

    // Azure OpenAI Configuration
    private String azureEndpoint;
    private String azureApiKey;
    private String azureDeploymentName;
    private Double azureTemperature = 0.7;

    // Embedding Configuration
    private String embeddingModelPath;
    private String embeddingTokenizerPath;
    private Integer embeddingDimension = 384;

    // Vector Store Configuration
    private String vectorStorePath;
    private Boolean vectorStoreEncryptionEnabled = true;
    private String vectorStoreEncryptionKey;

    // SQLite Configuration
    private String sqlitePath;
    private Boolean sqliteFtsEnabled = true;

    // Document Processing Configuration
    private Integer documentChunkSize = 800;
    private Integer documentChunkOverlap = 200;
    private Integer documentBatchSize = 100;

    // OCR Configuration
    private Boolean ocrEnabled = true;
    private String ocrTessdataPath;
    private String ocrLanguage = "eng";

    // RAG Pipeline Configuration
    private Integer ragTopKResults = 5;
    private Double ragSimilarityThreshold = 0.7;
    private Boolean ragEnableHybridSearch = true;

    // Security Configuration
    private Boolean securityAuditEnabled = true;
    private Boolean securityPermissionCheckEnabled = true;

    // Getters and Setters

    public String getLlmProvider() {
        return llmProvider;
    }

    public void setLlmProvider(String llmProvider) {
        this.llmProvider = llmProvider;
    }

    public String getOpenaiApiKey() {
        return openaiApiKey;
    }

    public void setOpenaiApiKey(String openaiApiKey) {
        this.openaiApiKey = openaiApiKey;
    }

    public String getOpenaiModel() {
        return openaiModel;
    }

    public void setOpenaiModel(String openaiModel) {
        this.openaiModel = openaiModel;
    }

    public Double getOpenaiTemperature() {
        return openaiTemperature;
    }

    public void setOpenaiTemperature(Double openaiTemperature) {
        this.openaiTemperature = openaiTemperature;
    }

    public Integer getOpenaiMaxTokens() {
        return openaiMaxTokens;
    }

    public void setOpenaiMaxTokens(Integer openaiMaxTokens) {
        this.openaiMaxTokens = openaiMaxTokens;
    }

    public String getAzureEndpoint() {
        return azureEndpoint;
    }

    public void setAzureEndpoint(String azureEndpoint) {
        this.azureEndpoint = azureEndpoint;
    }

    public String getAzureApiKey() {
        return azureApiKey;
    }

    public void setAzureApiKey(String azureApiKey) {
        this.azureApiKey = azureApiKey;
    }

    public String getAzureDeploymentName() {
        return azureDeploymentName;
    }

    public void setAzureDeploymentName(String azureDeploymentName) {
        this.azureDeploymentName = azureDeploymentName;
    }

    public Double getAzureTemperature() {
        return azureTemperature;
    }

    public void setAzureTemperature(Double azureTemperature) {
        this.azureTemperature = azureTemperature;
    }

    public String getEmbeddingModelPath() {
        return embeddingModelPath;
    }

    public void setEmbeddingModelPath(String embeddingModelPath) {
        this.embeddingModelPath = embeddingModelPath;
    }

    public String getEmbeddingTokenizerPath() {
        return embeddingTokenizerPath;
    }

    public void setEmbeddingTokenizerPath(String embeddingTokenizerPath) {
        this.embeddingTokenizerPath = embeddingTokenizerPath;
    }

    public Integer getEmbeddingDimension() {
        return embeddingDimension;
    }

    public void setEmbeddingDimension(Integer embeddingDimension) {
        this.embeddingDimension = embeddingDimension;
    }

    public String getVectorStorePath() {
        return vectorStorePath;
    }

    public void setVectorStorePath(String vectorStorePath) {
        this.vectorStorePath = vectorStorePath;
    }

    public Boolean getVectorStoreEncryptionEnabled() {
        return vectorStoreEncryptionEnabled;
    }

    public void setVectorStoreEncryptionEnabled(Boolean vectorStoreEncryptionEnabled) {
        this.vectorStoreEncryptionEnabled = vectorStoreEncryptionEnabled;
    }

    public String getVectorStoreEncryptionKey() {
        return vectorStoreEncryptionKey;
    }

    public void setVectorStoreEncryptionKey(String vectorStoreEncryptionKey) {
        this.vectorStoreEncryptionKey = vectorStoreEncryptionKey;
    }

    public String getSqlitePath() {
        return sqlitePath;
    }

    public void setSqlitePath(String sqlitePath) {
        this.sqlitePath = sqlitePath;
    }

    public Boolean getSqliteFtsEnabled() {
        return sqliteFtsEnabled;
    }

    public void setSqliteFtsEnabled(Boolean sqliteFtsEnabled) {
        this.sqliteFtsEnabled = sqliteFtsEnabled;
    }

    public Integer getDocumentChunkSize() {
        return documentChunkSize;
    }

    public void setDocumentChunkSize(Integer documentChunkSize) {
        this.documentChunkSize = documentChunkSize;
    }

    public Integer getDocumentChunkOverlap() {
        return documentChunkOverlap;
    }

    public void setDocumentChunkOverlap(Integer documentChunkOverlap) {
        this.documentChunkOverlap = documentChunkOverlap;
    }

    public Integer getDocumentBatchSize() {
        return documentBatchSize;
    }

    public void setDocumentBatchSize(Integer documentBatchSize) {
        this.documentBatchSize = documentBatchSize;
    }

    public Boolean getOcrEnabled() {
        return ocrEnabled;
    }

    public void setOcrEnabled(Boolean ocrEnabled) {
        this.ocrEnabled = ocrEnabled;
    }

    public String getOcrTessdataPath() {
        return ocrTessdataPath;
    }

    public void setOcrTessdataPath(String ocrTessdataPath) {
        this.ocrTessdataPath = ocrTessdataPath;
    }

    public String getOcrLanguage() {
        return ocrLanguage;
    }

    public void setOcrLanguage(String ocrLanguage) {
        this.ocrLanguage = ocrLanguage;
    }

    public Integer getRagTopKResults() {
        return ragTopKResults;
    }

    public void setRagTopKResults(Integer ragTopKResults) {
        this.ragTopKResults = ragTopKResults;
    }

    public Double getRagSimilarityThreshold() {
        return ragSimilarityThreshold;
    }

    public void setRagSimilarityThreshold(Double ragSimilarityThreshold) {
        this.ragSimilarityThreshold = ragSimilarityThreshold;
    }

    public Boolean getRagEnableHybridSearch() {
        return ragEnableHybridSearch;
    }

    public void setRagEnableHybridSearch(Boolean ragEnableHybridSearch) {
        this.ragEnableHybridSearch = ragEnableHybridSearch;
    }

    public Boolean getSecurityAuditEnabled() {
        return securityAuditEnabled;
    }

    public void setSecurityAuditEnabled(Boolean securityAuditEnabled) {
        this.securityAuditEnabled = securityAuditEnabled;
    }

    public Boolean getSecurityPermissionCheckEnabled() {
        return securityPermissionCheckEnabled;
    }

    public void setSecurityPermissionCheckEnabled(Boolean securityPermissionCheckEnabled) {
        this.securityPermissionCheckEnabled = securityPermissionCheckEnabled;
    }
}
