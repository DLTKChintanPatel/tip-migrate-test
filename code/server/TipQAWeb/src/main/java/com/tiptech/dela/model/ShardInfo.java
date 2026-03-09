package com.tiptech.dela.model;

import java.io.Serializable;
import java.util.Date;

/**
 * Shard Information DTO
 *
 * Represents metadata about a vector table shard for multi-table sharding architecture.
 * Each shard contains up to max_elements vectors for a specific business unit and dimension.
 *
 * @author Ramesh Kumar S
 * @version 1.0
 * @since 2026-02-02
 */
public class ShardInfo implements Serializable {

    private static final long serialVersionUID = 1L;

    /**
     * Unique shard identifier (e.g., "BU001_3072d_S001")
     */
    private String shardId;

    /**
     * Physical table name (e.g., "dela_embeddings_3072d_BU001_S001")
     */
    private String tableName;

    /**
     * Embedding dimension (1024, 1536, 3072)
     */
    private int dimension;

    /**
     * Business unit code (e.g., "BU001")
     */
    private String businessUnit;

    /**
     * Current number of vectors in this shard
     */
    private int currentCount;

    /**
     * Maximum capacity of this shard (typically 100,000)
     */
    private int maxElements;

    /**
     * Shard status: active, full, archived, deleted
     */
    private String status;

    /**
     * Path to HNSW index file
     */
    private String indexFilePath;

    /**
     * Shard creation timestamp
     */
    private Date createdDate;

    /**
     * Last indexing timestamp
     */
    private Date lastIndexedDate;

    /**
     * Sharding strategy used (business_unit, date, hybrid)
     */
    private String shardStrategy;

    // Constructors

    public ShardInfo() {
    }

    /**
     * Minimal constructor for shard operations
     */
    public ShardInfo(String shardId, String tableName, int currentCount, int maxElements) {
        this.shardId = shardId;
        this.tableName = tableName;
        this.currentCount = currentCount;
        this.maxElements = maxElements;
    }

    /**
     * Full constructor
     */
    public ShardInfo(String shardId, String tableName, int dimension, String businessUnit,
                     int currentCount, int maxElements, String status, String indexFilePath,
                     Date createdDate, Date lastIndexedDate, String shardStrategy) {
        this.shardId = shardId;
        this.tableName = tableName;
        this.dimension = dimension;
        this.businessUnit = businessUnit;
        this.currentCount = currentCount;
        this.maxElements = maxElements;
        this.status = status;
        this.indexFilePath = indexFilePath;
        this.createdDate = createdDate;
        this.lastIndexedDate = lastIndexedDate;
        this.shardStrategy = shardStrategy;
    }

    // Business Logic Methods

    /**
     * Check if shard has available capacity
     */
    public boolean hasCapacity() {
        return currentCount < maxElements;
    }

    /**
     * Get remaining capacity
     */
    public int getRemainingCapacity() {
        return Math.max(0, maxElements - currentCount);
    }

    /**
     * Get fill percentage (0-100)
     */
    public double getFillPercentage() {
        if (maxElements == 0) return 0.0;
        return ((double) currentCount / maxElements) * 100.0;
    }

    /**
     * Check if shard is nearly full (>90%)
     */
    public boolean isNearlyFull() {
        return getFillPercentage() >= 90.0;
    }

    /**
     * Check if shard is active
     */
    public boolean isActive() {
        return "active".equalsIgnoreCase(status);
    }

    /**
     * Check if shard is full
     */
    public boolean isFull() {
        return "full".equalsIgnoreCase(status) || !hasCapacity();
    }

    // Getters and Setters

    public String getShardId() {
        return shardId;
    }

    public void setShardId(String shardId) {
        this.shardId = shardId;
    }

    public String getTableName() {
        return tableName;
    }

    public void setTableName(String tableName) {
        this.tableName = tableName;
    }

    public int getDimension() {
        return dimension;
    }

    public void setDimension(int dimension) {
        this.dimension = dimension;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public int getCurrentCount() {
        return currentCount;
    }

    public void setCurrentCount(int currentCount) {
        this.currentCount = currentCount;
    }

    public int getMaxElements() {
        return maxElements;
    }

    public void setMaxElements(int maxElements) {
        this.maxElements = maxElements;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public String getIndexFilePath() {
        return indexFilePath;
    }

    public void setIndexFilePath(String indexFilePath) {
        this.indexFilePath = indexFilePath;
    }

    public Date getCreatedDate() {
        return createdDate;
    }

    public void setCreatedDate(Date createdDate) {
        this.createdDate = createdDate;
    }

    public Date getLastIndexedDate() {
        return lastIndexedDate;
    }

    public void setLastIndexedDate(Date lastIndexedDate) {
        this.lastIndexedDate = lastIndexedDate;
    }

    public String getShardStrategy() {
        return shardStrategy;
    }

    public void setShardStrategy(String shardStrategy) {
        this.shardStrategy = shardStrategy;
    }

    // toString, equals, hashCode

    @Override
    public String toString() {
        return String.format(
            "ShardInfo{shardId='%s', table='%s', bu='%s', dim=%d, count=%d/%d (%.1f%%), status='%s'}",
            shardId, tableName, businessUnit, dimension, currentCount, maxElements,
            getFillPercentage(), status
        );
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (o == null || getClass() != o.getClass()) return false;
        ShardInfo shardInfo = (ShardInfo) o;
        return shardId != null && shardId.equals(shardInfo.shardId);
    }

    @Override
    public int hashCode() {
        return shardId != null ? shardId.hashCode() : 0;
    }
}
