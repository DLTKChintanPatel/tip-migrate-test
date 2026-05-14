package com.tiptech.tipqadatamodel.domain;

import java.io.Serializable;
import java.util.Objects;

import jakarta.persistence.Column;
import jakarta.persistence.Embeddable;

/**
 * Composite primary key class for the SPRING_SESSION_ATTRIBUTES table (PBI 2407204).
 */
@Embeddable
public class SpringSessionAttributesId implements Serializable {

    @Column(name = "SESSION_PRIMARY_ID", nullable = false, length = 36)
    private String sessionPrimaryId;
    @Column(name = "ATTRIBUTE_NAME", nullable = false, length = 200)
    private String attributeName;

    public SpringSessionAttributesId() {
    }

    public String getSessionPrimaryId() {
        return sessionPrimaryId;
    }

    public void setSessionPrimaryId(String sessionPrimaryId) {
        this.sessionPrimaryId = sessionPrimaryId;
    }

    public String getAttributeName() {
        return attributeName;
    }

    public void setAttributeName(String attributeName) {
        this.attributeName = attributeName;
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof SpringSessionAttributesId that)) return false;
        return Objects.equals(sessionPrimaryId, that.sessionPrimaryId)
                && Objects.equals(attributeName, that.attributeName);
    }

    @Override
    public int hashCode() {
        return Objects.hash(sessionPrimaryId, attributeName);
    }
}