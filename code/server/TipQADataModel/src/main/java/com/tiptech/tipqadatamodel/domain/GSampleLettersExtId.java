package com.tiptech.tipqadatamodel.domain;

import java.io.Serializable;
import java.util.Objects;

import jakarta.persistence.Column;
import jakarta.persistence.Embeddable;

@Embeddable
public class GSampleLettersExtId implements Serializable {
    @Column(name = "REVISED_BY", nullable = false, length = 8)
    private String revisedBy;

    public GSampleLettersExtId() {
    }

    public GSampleLettersExtId(String revisedBy) {
        this.revisedBy = revisedBy;
    }

    public String getRevisedBy() {
        return revisedBy;
    }

    public void setRevisedBy(String revisedBy) {
        this.revisedBy = revisedBy;
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof GSampleLettersExtId that)) return false;
        return getRevisedBy().equals(that.getRevisedBy());
    }

    @Override
    public int hashCode() {
        return Objects.hash(getRevisedBy());
    }
}