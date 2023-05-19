package com.tiptech.tipqadatamodel.domain;

import java.io.Serializable;
import java.util.Objects;

public class ConditionalFieldId implements Serializable {

    private String id;
    private String moduleType;

    public ConditionalFieldId() {
    }

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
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
        if (!(o instanceof ConditionalFieldId that)) return false;
        return getId().equals(that.getId()) && getModuleType().equals(that.getModuleType());
    }

    @Override
    public int hashCode() {
        return Objects.hash(getId(), getModuleType());
    }
}
