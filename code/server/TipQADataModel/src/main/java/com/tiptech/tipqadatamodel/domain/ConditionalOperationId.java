package com.tiptech.tipqadatamodel.domain;

import java.io.Serializable;
import java.util.Objects;

import jakarta.persistence.Column;
import jakarta.persistence.Embeddable;

@Embeddable
public class ConditionalOperationId implements Serializable {

    @Column(name = "ID", nullable = false, length = 20)
    private String id;
    @Column(name = "OP_GROUP_NAME", nullable = false, length = 20)
    private String opGroupName;

    public ConditionalOperationId() {
    }

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getOpGroupName() {
        return opGroupName;
    }

    public void setOpGroupName(String opGroupName) {
        this.opGroupName = opGroupName;
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof ConditionalOperationId that)) return false;
        return getId().equals(that.getId()) && getOpGroupName().equals(that.getOpGroupName());
    }

    @Override
    public int hashCode() {
        return Objects.hash(getId(), getOpGroupName());
    }
}