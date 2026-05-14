package com.tiptech.tipqadatamodel.domain;

import java.io.Serializable;
import java.util.Objects;

import jakarta.persistence.Column;
import jakarta.persistence.Embeddable;

@Embeddable
public class QJoinId implements Serializable {
    @Column(name = "JOIN_TABLE", nullable = false, length = 128)
    private String joinTable;
    @Column(name = "Q_TYPE", nullable = false, length = 20)
    private String qType;
    @Column(name = "JOIN_TEXT", nullable = false, length = 1024)
    private String joinText;

    public QJoinId() {
    }

    public QJoinId(String joinTable, String qType, String joinText) {
        this.joinTable = joinTable;
        this.qType = qType;
        this.joinText = joinText;
    }

    public String getJoinTable() {
        return joinTable;
    }

    public void setJoinTable(String joinTable) {
        this.joinTable = joinTable;
    }

    public String getqType() {
        return qType;
    }

    public void setqType(String qType) {
        this.qType = qType;
    }

    public String getJoinText() {
        return joinText;
    }

    public void setJoinText(String joinText) {
        this.joinText = joinText;
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof QJoinId qJoinId)) return false;
        return getJoinTable().equals(qJoinId.getJoinTable()) && getqType().equals(qJoinId.getqType()) && getJoinText().equals(qJoinId.getJoinText());
    }

    @Override
    public int hashCode() {
        return Objects.hash(getJoinTable(), getqType(), getJoinText());
    }
}