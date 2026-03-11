package com.tiptech.tipqadatamodel.domain;

import java.sql.Blob;

/**
 * Domain class for the SPRING_SESSION_ATTRIBUTES table.
 * This table is managed at runtime by Spring Session JDBC (PBI 2407204).
 * This class exists solely so Hibernate can generate the schema on a new install.
 */
public class SpringSessionAttributes extends DomainBase {

    private SpringSessionAttributesId springSessionAttributesId;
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
