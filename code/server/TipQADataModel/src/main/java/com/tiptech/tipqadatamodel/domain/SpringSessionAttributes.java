package com.tiptech.tipqadatamodel.domain;

import java.sql.Blob;

import jakarta.persistence.Column;
import jakarta.persistence.EmbeddedId;
import jakarta.persistence.Entity;
import jakarta.persistence.Lob;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

/**
 * Domain class for the SPRING_SESSION_ATTRIBUTES table.
 * This table is managed at runtime by Spring Session JDBC (PBI 2407204).
 * This class exists solely so Hibernate can generate the schema on a new install.
 */
@Entity
@Table(name = "SPRING_SESSION_ATTRIBUTES")
public class SpringSessionAttributes extends DomainBase {

    @EmbeddedId
    private SpringSessionAttributesId springSessionAttributesId;
    @Lob
    @Column(name = "ATTRIBUTE_BYTES", nullable = false)
    private Blob attributeBytes;

    public SpringSessionAttributes() {
        this.springSessionAttributesId = new SpringSessionAttributesId();
    }

    public SpringSessionAttributesId getSpringSessionAttributesId() {
        return springSessionAttributesId;
    }

    public void setSpringSessionAttributesId(SpringSessionAttributesId springSessionAttributesId) {
        this.springSessionAttributesId = springSessionAttributesId;
    }

    public Blob getAttributeBytes() {
        return attributeBytes;
    }

    public void setAttributeBytes(Blob attributeBytes) {
        this.attributeBytes = attributeBytes;
    }
}