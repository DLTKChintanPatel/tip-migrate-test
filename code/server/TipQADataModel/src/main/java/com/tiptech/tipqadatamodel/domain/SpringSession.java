package com.tiptech.tipqadatamodel.domain;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

/**
 * Domain class for the SPRING_SESSION table.
 * This table is managed at runtime by Spring Session JDBC (PBI 2407204).
 * This class exists solely so Hibernate can generate the schema on a new install.
 */
@Entity
@Table(name = "SPRING_SESSION")
public class SpringSession extends DomainBase {

    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "PRIMARY_ID")
    private String primaryId;
    @Column(name = "SESSION_ID", nullable = false, length = 36)
    private String sessionId;
    @Column(name = "CREATION_TIME", nullable = false)
    private long creationTime;
    @Column(name = "LAST_ACCESS_TIME", nullable = false)
    private long lastAccessTime;
    @Column(name = "MAX_INACTIVE_INTERVAL", nullable = false)
    private int maxInactiveInterval;
    @Column(name = "EXPIRY_TIME", nullable = false)
    private long expiryTime;
    @Column(name = "PRINCIPAL_NAME", length = 100)
    private String principalName;

    public SpringSession() {
    }

    public String getPrimaryId() {
        return primaryId;
    }

    public void setPrimaryId(String primaryId) {
        this.primaryId = primaryId;
    }

    public String getSessionId() {
        return sessionId;
    }

    public void setSessionId(String sessionId) {
        this.sessionId = sessionId;
    }

    public long getCreationTime() {
        return creationTime;
    }

    public void setCreationTime(long creationTime) {
        this.creationTime = creationTime;
    }

    public long getLastAccessTime() {
        return lastAccessTime;
    }

    public void setLastAccessTime(long lastAccessTime) {
        this.lastAccessTime = lastAccessTime;
    }

    public int getMaxInactiveInterval() {
        return maxInactiveInterval;
    }

    public void setMaxInactiveInterval(int maxInactiveInterval) {
        this.maxInactiveInterval = maxInactiveInterval;
    }

    public long getExpiryTime() {
        return expiryTime;
    }

    public void setExpiryTime(long expiryTime) {
        this.expiryTime = expiryTime;
    }

    public String getPrincipalName() {
        return principalName;
    }

    public void setPrincipalName(String principalName) {
        this.principalName = principalName;
    }
}