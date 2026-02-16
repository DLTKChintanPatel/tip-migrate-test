package com.tiptech.dela.config;

/**
 * DelaConfiguration - Central configuration holder for Dela AI Assistant
 *
 * This class holds runtime configuration values loaded from dela.properties.
 * In traditional Spring, this is populated via XML property injection.
 *
 * @author Ramesh
 * @version 1.0.0
 */
public class DelaConfiguration {

    // LLM Configuration
    private String llmProvider = "openai";
    private String openaiApiKey;
    private String openaiModel = "gpt-4";
    // FIXED TEMPERATURE: Not configurable - hardcoded to 0.0 in AICompletionRequest
    private Double openaiTemperature = 0.0;
    private Integer openaiMaxTokens = 2000;

    // Azure OpenAI Configuration
    private String azureEndpoint;
    private String azureApiKey;
    private String azureDeploymentName;
    // FIXED TEMPERATURE: Not configurable - hardcoded to 0.0 in AICompletionRequest
    private Double azureTemperature = 0.0;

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
    private Double ragSimilarityThreshold = 0.35;  // FEB 2026: Lowered from 0.5 for better recall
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

    // DGPT Configuration Fields (Deltek GPT Shared Service)
    private String dgptAuthEndpoint;
    private String dgptCompletionEndpoint;
    private String dgptEmbeddingsEndpoint;
    private String dgptCapabilitiesEndpoint;
    private String dgptSystemBearerToken;
    private Integer dgptJwtCacheDurationMinutes = 55;
    private String dgptPreferredCompletionModel = "gpt4o-mini";
    private String dgptPreferredEmbeddingModel = "text-embedding-3-large";
    private Integer dgptMaxRetries = 3;
    private Integer dgptRetryDelayMs = 2000;
    private Integer dgptRequestTimeoutSeconds = 120;

    // Redis Configuration (for DGPT JWT caching)
    private String redisHost = "localhost";
    private Integer redisPort = 6379;
    private String redisPassword;
    private Integer redisDatabase = 0;
    private Integer redisConnectionTimeout = 2000;

    // DGPT Getters and Setters

    public String getDgptAuthEndpoint() {
        return dgptAuthEndpoint;
    }

    public void setDgptAuthEndpoint(String dgptAuthEndpoint) {
        this.dgptAuthEndpoint = dgptAuthEndpoint;
    }

    public String getDgptCompletionEndpoint() {
        return dgptCompletionEndpoint;
    }

    public void setDgptCompletionEndpoint(String dgptCompletionEndpoint) {
        this.dgptCompletionEndpoint = dgptCompletionEndpoint;
    }

    public String getDgptEmbeddingsEndpoint() {
        return dgptEmbeddingsEndpoint;
    }

    public void setDgptEmbeddingsEndpoint(String dgptEmbeddingsEndpoint) {
        this.dgptEmbeddingsEndpoint = dgptEmbeddingsEndpoint;
    }

    public String getDgptCapabilitiesEndpoint() {
        return dgptCapabilitiesEndpoint;
    }

    public void setDgptCapabilitiesEndpoint(String dgptCapabilitiesEndpoint) {
        this.dgptCapabilitiesEndpoint = dgptCapabilitiesEndpoint;
    }

    public String getDgptSystemBearerToken() {
        return dgptSystemBearerToken;
    }

    public void setDgptSystemBearerToken(String dgptSystemBearerToken) {
        this.dgptSystemBearerToken = dgptSystemBearerToken;
    }

    public Integer getDgptJwtCacheDurationMinutes() {
        return dgptJwtCacheDurationMinutes;
    }

    public void setDgptJwtCacheDurationMinutes(Integer dgptJwtCacheDurationMinutes) {
        this.dgptJwtCacheDurationMinutes = dgptJwtCacheDurationMinutes;
    }

    public String getDgptPreferredCompletionModel() {
        return dgptPreferredCompletionModel;
    }

    public void setDgptPreferredCompletionModel(String dgptPreferredCompletionModel) {
        this.dgptPreferredCompletionModel = dgptPreferredCompletionModel;
    }

    public String getDgptPreferredEmbeddingModel() {
        return dgptPreferredEmbeddingModel;
    }

    public void setDgptPreferredEmbeddingModel(String dgptPreferredEmbeddingModel) {
        this.dgptPreferredEmbeddingModel = dgptPreferredEmbeddingModel;
    }

    public Integer getDgptMaxRetries() {
        return dgptMaxRetries;
    }

    public void setDgptMaxRetries(Integer dgptMaxRetries) {
        this.dgptMaxRetries = dgptMaxRetries;
    }

    public Integer getDgptRetryDelayMs() {
        return dgptRetryDelayMs;
    }

    public void setDgptRetryDelayMs(Integer dgptRetryDelayMs) {
        this.dgptRetryDelayMs = dgptRetryDelayMs;
    }

    public Integer getDgptRequestTimeoutSeconds() {
        return dgptRequestTimeoutSeconds;
    }

    public void setDgptRequestTimeoutSeconds(Integer dgptRequestTimeoutSeconds) {
        this.dgptRequestTimeoutSeconds = dgptRequestTimeoutSeconds;
    }

    // Redis Getters and Setters

    public String getRedisHost() {
        return redisHost;
    }

    public void setRedisHost(String redisHost) {
        this.redisHost = redisHost;
    }

    public Integer getRedisPort() {
        return redisPort;
    }

    public void setRedisPort(Integer redisPort) {
        this.redisPort = redisPort;
    }

    public String getRedisPassword() {
        return redisPassword;
    }

    public void setRedisPassword(String redisPassword) {
        this.redisPassword = redisPassword;
    }

    public Integer getRedisDatabase() {
        return redisDatabase;
    }

    public void setRedisDatabase(Integer redisDatabase) {
        this.redisDatabase = redisDatabase;
    }

    public Integer getRedisConnectionTimeout() {
        return redisConnectionTimeout;
    }

    public void setRedisConnectionTimeout(Integer redisConnectionTimeout) {
        this.redisConnectionTimeout = redisConnectionTimeout;
    }

    // ============================================
    // Multi-Provider Configuration (BYOK - v2.0.0)
    // ============================================

    // Provider Selection (BYOK - Dynamic Detection from G_SETUP URLs)
    // Set by BYOKConfigurationService based on URL detection - DO NOT hardcode!
    // Users can mix any provider combination (e.g., Bedrock embed + Anthropic completion)
    private String aiProviderCompletion = null;  // Auto-detected from COMPLETION_API_URL
    private String aiProviderEmbedding = null;   // Auto-detected from EMBEDDING_API_URL
    private Boolean aiProviderFallbackEnabled = false;  // Fallback disabled (test connection required)

    // OpenAI BYOK Configuration
    private Boolean openaiEnabled = false;
    private String openaiEndpoint = "https://api.openai.com/v1";
    private String openaiModelCompletion = "gpt-4o";
    private String openaiModelEmbedding = "text-embedding-3-large";

    // Azure OpenAI BYOK Configuration (additional properties)
    private Boolean azureEnabled = false;
    private String azureDeploymentCompletion;
    private String azureDeploymentEmbedding;
    private Integer azureMaxTokens = 4096;

    // AWS Bedrock BYOK Configuration
    private Boolean bedrockEnabled = false;
    private String bedrockBearerToken;  // Bearer Token authentication (from Postman)
    private String bedrockAccessKeyId;   // Alternative: IAM authentication
    private String bedrockSecretAccessKey;
    private String bedrockRegion = "us-east-1";
    private String bedrockModelCompletion = null;  // Must be configured in G_SETUP (no hardcoded default)
    private String bedrockModelEmbedding = null;   // Must be configured in G_SETUP (no hardcoded default)
    // FIXED TEMPERATURE: Not configurable - hardcoded to 0.0 in AICompletionRequest
    private Double bedrockTemperature = 0.0;
    private Integer bedrockMaxTokens = 4096;

    // Anthropic BYOK Configuration
    private Boolean anthropicEnabled = false;
    private String anthropicApiKey;
    private String anthropicApiVersion = "2023-06-01";
    private String anthropicModelCompletion = "claude-3-5-haiku-20241022";
    // FIXED TEMPERATURE: Not configurable - hardcoded to 0.0 in AICompletionRequest
    private Double anthropicTemperature = 0.0;
    private Integer anthropicMaxTokens = 4096;

    // SQLite Vector Configuration (additional properties)
    private String sqliteVectorPath;
    private Integer sqliteVectorDimension = 1024;  // PHASE 3: Changed from 3072 to 1024 (legacy default removed)
    private Boolean sqliteHybridSearchEnabled = true;
    private Integer sqliteVectorTopK = 30;

    // ============================================
    // Multi-Dimension HNSW Support (PHASE 3 COMPLETE)
    // ============================================
    // Comma-separated list of supported embedding dimensions
    // PHASE 3: Removed 3072d support (12x slower than 256d)
    // Example: "256,512,1024,1536"
    //   - 256d: AWS Bedrock Titan v2 (fastest, recommended for new deployments)
    //   - 512d: Various fast models (excellent balance)
    //   - 1024d: Bedrock Titan v1, Cohere (fast)
    //   - 1536d: OpenAI ada-002, text-embedding-3-small/large (moderate)
    //
    // Migration from 3072d:
    //   Option 1: text-embedding-3-large with dimensions=1536 (same model, 2x faster)
    //   Option 2: amazon.titan-embed-text-v2 (256d, 12x faster)
    private String sqliteVectorSupportedDimensions = "256,512,1024,1536";

    // Document Processing Configuration (additional properties)
    private Integer dgptIndexingBatchSize = 50;
    private Integer dgptChunkSize = 1024;
    private Integer dgptChunkOverlap = 200;

    // Vectorlite HNSW Configuration
    private Integer vectorliteHnswMaxElements = 10000000;
    private Integer vectorliteHnswM = 32;
    private Integer vectorliteHnswEfConstruction = 200;
    private Integer vectorliteHnswEfSearch = 100;
    private String vectorliteHnswDistance = "cosine";
    private Boolean vectorliteQuantizationEnabled = false;
    private Integer vectorliteQuantizationBits = 8;

    // Feature Flags (additional properties)
    private Boolean delaEnabled = true;
    private Boolean delaStreamingEnabled = false;
    private Boolean conversationHistoryEnabled = true;
    private Integer conversationHistoryMaxSize = 50;

    // ============================================
    // Multi-Provider Getters and Setters
    // ============================================

    // Provider Selection
    public String getAiProviderCompletion() { return aiProviderCompletion; }
    public void setAiProviderCompletion(String aiProviderCompletion) { this.aiProviderCompletion = aiProviderCompletion; }

    public String getAiProviderEmbedding() { return aiProviderEmbedding; }
    public void setAiProviderEmbedding(String aiProviderEmbedding) { this.aiProviderEmbedding = aiProviderEmbedding; }

    public Boolean getAiProviderFallbackEnabled() { return aiProviderFallbackEnabled; }
    public void setAiProviderFallbackEnabled(Boolean aiProviderFallbackEnabled) { this.aiProviderFallbackEnabled = aiProviderFallbackEnabled; }

    // OpenAI BYOK
    public Boolean getOpenaiEnabled() { return openaiEnabled; }
    public void setOpenaiEnabled(Boolean openaiEnabled) { this.openaiEnabled = openaiEnabled; }

    public String getOpenaiEndpoint() { return openaiEndpoint; }
    public void setOpenaiEndpoint(String openaiEndpoint) { this.openaiEndpoint = openaiEndpoint; }

    public String getOpenaiModelCompletion() { return openaiModelCompletion; }
    public void setOpenaiModelCompletion(String openaiModelCompletion) { this.openaiModelCompletion = openaiModelCompletion; }

    public String getOpenaiModelEmbedding() { return openaiModelEmbedding; }
    public void setOpenaiModelEmbedding(String openaiModelEmbedding) { this.openaiModelEmbedding = openaiModelEmbedding; }

    // Azure OpenAI BYOK (additional)
    public Boolean getAzureEnabled() { return azureEnabled; }
    public void setAzureEnabled(Boolean azureEnabled) { this.azureEnabled = azureEnabled; }

    public String getAzureDeploymentCompletion() { return azureDeploymentCompletion; }
    public void setAzureDeploymentCompletion(String azureDeploymentCompletion) { this.azureDeploymentCompletion = azureDeploymentCompletion; }

    public String getAzureDeploymentEmbedding() { return azureDeploymentEmbedding; }
    public void setAzureDeploymentEmbedding(String azureDeploymentEmbedding) { this.azureDeploymentEmbedding = azureDeploymentEmbedding; }

    public Integer getAzureMaxTokens() { return azureMaxTokens; }
    public void setAzureMaxTokens(Integer azureMaxTokens) { this.azureMaxTokens = azureMaxTokens; }

    // AWS Bedrock BYOK
    public Boolean getBedrockEnabled() { return bedrockEnabled; }
    public void setBedrockEnabled(Boolean bedrockEnabled) { this.bedrockEnabled = bedrockEnabled; }

    public String getBedrockBearerToken() { return bedrockBearerToken; }
    public void setBedrockBearerToken(String bedrockBearerToken) { this.bedrockBearerToken = bedrockBearerToken; }

    public String getBedrockAccessKeyId() { return bedrockAccessKeyId; }
    public void setBedrockAccessKeyId(String bedrockAccessKeyId) { this.bedrockAccessKeyId = bedrockAccessKeyId; }

    public String getBedrockSecretAccessKey() { return bedrockSecretAccessKey; }
    public void setBedrockSecretAccessKey(String bedrockSecretAccessKey) { this.bedrockSecretAccessKey = bedrockSecretAccessKey; }

    public String getBedrockRegion() { return bedrockRegion; }
    public void setBedrockRegion(String bedrockRegion) { this.bedrockRegion = bedrockRegion; }

    public String getBedrockModelCompletion() { return bedrockModelCompletion; }
    public void setBedrockModelCompletion(String bedrockModelCompletion) { this.bedrockModelCompletion = bedrockModelCompletion; }

    public String getBedrockModelEmbedding() { return bedrockModelEmbedding; }
    public void setBedrockModelEmbedding(String bedrockModelEmbedding) { this.bedrockModelEmbedding = bedrockModelEmbedding; }

    public Double getBedrockTemperature() { return bedrockTemperature; }
    public void setBedrockTemperature(Double bedrockTemperature) { this.bedrockTemperature = bedrockTemperature; }

    public Integer getBedrockMaxTokens() { return bedrockMaxTokens; }
    public void setBedrockMaxTokens(Integer bedrockMaxTokens) { this.bedrockMaxTokens = bedrockMaxTokens; }

    // Anthropic BYOK
    public Boolean getAnthropicEnabled() { return anthropicEnabled; }
    public void setAnthropicEnabled(Boolean anthropicEnabled) { this.anthropicEnabled = anthropicEnabled; }

    public String getAnthropicApiKey() { return anthropicApiKey; }
    public void setAnthropicApiKey(String anthropicApiKey) { this.anthropicApiKey = anthropicApiKey; }

    public String getAnthropicApiVersion() { return anthropicApiVersion; }
    public void setAnthropicApiVersion(String anthropicApiVersion) { this.anthropicApiVersion = anthropicApiVersion; }

    public String getAnthropicModelCompletion() { return anthropicModelCompletion; }
    public void setAnthropicModelCompletion(String anthropicModelCompletion) { this.anthropicModelCompletion = anthropicModelCompletion; }

    public Double getAnthropicTemperature() { return anthropicTemperature; }
    public void setAnthropicTemperature(Double anthropicTemperature) { this.anthropicTemperature = anthropicTemperature; }

    public Integer getAnthropicMaxTokens() { return anthropicMaxTokens; }
    public void setAnthropicMaxTokens(Integer anthropicMaxTokens) { this.anthropicMaxTokens = anthropicMaxTokens; }

    // SQLite Vector (additional)
    public String getSqliteVectorPath() { return sqliteVectorPath; }
    public void setSqliteVectorPath(String sqliteVectorPath) { this.sqliteVectorPath = sqliteVectorPath; }

    public Integer getSqliteVectorDimension() { return sqliteVectorDimension; }
    public void setSqliteVectorDimension(Integer sqliteVectorDimension) { this.sqliteVectorDimension = sqliteVectorDimension; }

    public Boolean getSqliteHybridSearchEnabled() { return sqliteHybridSearchEnabled; }
    public void setSqliteHybridSearchEnabled(Boolean sqliteHybridSearchEnabled) { this.sqliteHybridSearchEnabled = sqliteHybridSearchEnabled; }

    public Integer getSqliteVectorTopK() { return sqliteVectorTopK; }
    public void setSqliteVectorTopK(Integer sqliteVectorTopK) { this.sqliteVectorTopK = sqliteVectorTopK; }

    public String getSqliteVectorSupportedDimensions() { return sqliteVectorSupportedDimensions; }
    public void setSqliteVectorSupportedDimensions(String sqliteVectorSupportedDimensions) { this.sqliteVectorSupportedDimensions = sqliteVectorSupportedDimensions; }

    // Document Processing (additional)
    public Integer getDgptIndexingBatchSize() { return dgptIndexingBatchSize; }
    public void setDgptIndexingBatchSize(Integer dgptIndexingBatchSize) { this.dgptIndexingBatchSize = dgptIndexingBatchSize; }

    public Integer getDgptChunkSize() { return dgptChunkSize; }
    public void setDgptChunkSize(Integer dgptChunkSize) { this.dgptChunkSize = dgptChunkSize; }

    public Integer getDgptChunkOverlap() { return dgptChunkOverlap; }
    public void setDgptChunkOverlap(Integer dgptChunkOverlap) { this.dgptChunkOverlap = dgptChunkOverlap; }

    // Vectorlite HNSW
    public Integer getVectorliteHnswMaxElements() { return vectorliteHnswMaxElements; }
    public void setVectorliteHnswMaxElements(Integer vectorliteHnswMaxElements) { this.vectorliteHnswMaxElements = vectorliteHnswMaxElements; }

    public Integer getVectorliteHnswM() { return vectorliteHnswM; }
    public void setVectorliteHnswM(Integer vectorliteHnswM) { this.vectorliteHnswM = vectorliteHnswM; }

    public Integer getVectorliteHnswEfConstruction() { return vectorliteHnswEfConstruction; }
    public void setVectorliteHnswEfConstruction(Integer vectorliteHnswEfConstruction) { this.vectorliteHnswEfConstruction = vectorliteHnswEfConstruction; }

    public Integer getVectorliteHnswEfSearch() { return vectorliteHnswEfSearch; }
    public void setVectorliteHnswEfSearch(Integer vectorliteHnswEfSearch) { this.vectorliteHnswEfSearch = vectorliteHnswEfSearch; }

    public String getVectorliteHnswDistance() { return vectorliteHnswDistance; }
    public void setVectorliteHnswDistance(String vectorliteHnswDistance) { this.vectorliteHnswDistance = vectorliteHnswDistance; }

    public Boolean getVectorliteQuantizationEnabled() { return vectorliteQuantizationEnabled; }
    public void setVectorliteQuantizationEnabled(Boolean vectorliteQuantizationEnabled) { this.vectorliteQuantizationEnabled = vectorliteQuantizationEnabled; }

    public Integer getVectorliteQuantizationBits() { return vectorliteQuantizationBits; }
    public void setVectorliteQuantizationBits(Integer vectorliteQuantizationBits) { this.vectorliteQuantizationBits = vectorliteQuantizationBits; }

    // Feature Flags (additional)
    public Boolean getDelaEnabled() { return delaEnabled; }
    public void setDelaEnabled(Boolean delaEnabled) { this.delaEnabled = delaEnabled; }

    public Boolean getDelaStreamingEnabled() { return delaStreamingEnabled; }
    public void setDelaStreamingEnabled(Boolean delaStreamingEnabled) { this.delaStreamingEnabled = delaStreamingEnabled; }

    public Boolean getConversationHistoryEnabled() { return conversationHistoryEnabled; }
    public void setConversationHistoryEnabled(Boolean conversationHistoryEnabled) { this.conversationHistoryEnabled = conversationHistoryEnabled; }

    public Integer getConversationHistoryMaxSize() { return conversationHistoryMaxSize; }
    public void setConversationHistoryMaxSize(Integer conversationHistoryMaxSize) { this.conversationHistoryMaxSize = conversationHistoryMaxSize; }
}
