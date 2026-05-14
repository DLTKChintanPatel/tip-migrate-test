package com.tiptech.tipqadatamodel.domain;

import java.io.Serializable;
import java.util.Objects;

import jakarta.persistence.Column;
import jakarta.persistence.Embeddable;

@Embeddable
public class ConditionalFormatId implements Serializable {

    @Column(name = "OWNER_ID", nullable = false, length = 8)
    private String ownerId;
    @Column(name = "FORMAT_NAME", nullable = false, length = 255)
    private String formatName;
    @Column(name = "MODULE_TYPE", nullable = false, length = 20)
    private String moduleType;

    public ConditionalFormatId() {
    }

    public String getOwnerId() {
        return ownerId;
    }

    public void setOwnerId(String ownerId) {
        this.ownerId = ownerId;
    }

    public String getFormatName() {
        return formatName;
    }

    public void setFormatName(String formatName) {
        this.formatName = formatName;
    }

    public String getModuleType() {
        return moduleType;
    }

    public void setModuleType(String moduleType) {
        this.moduleType = moduleType;
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof ConditionalFormatId that)) return false;
        return getOwnerId().equals(that.getOwnerId()) && getFormatName().equals(that.getFormatName()) && getModuleType().equals(that.getModuleType());
    }

    @Override
    public int hashCode() {
        return Objects.hash(getOwnerId(), getFormatName(), getModuleType());
    }
}