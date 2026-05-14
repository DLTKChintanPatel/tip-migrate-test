package com.tiptech.tipqadatamodel.domain;


import java.io.Serializable;
import java.util.Objects;

import jakarta.persistence.Column;
import jakarta.persistence.Embeddable;

@Embeddable
public class QTypeFieldsId implements Serializable {
    @Column(name = "Q_TYPE", nullable = false, length = 20)
    private String qType;
    @Column(name = "Q_FIELD_ID", nullable = false)
    private long qFieldId;

    public QTypeFieldsId() {
    }

    public QTypeFieldsId(String qType, long qFieldId) {
        this.qType = qType;
        this.qFieldId = qFieldId;
    }



    public String getqType() {
        return qType;
    }

    public void setqType(String qType) {
        this.qType = qType;
    }

    public long getqFieldId() {
        return qFieldId;
    }

    public void setqFieldId(long qFieldId) {
        this.qFieldId = qFieldId;
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof QTypeFieldsId that)) return false;
        return qFieldId == that.qFieldId && Objects.equals(qType, that.qType);
    }

    @Override
    public int hashCode() {
        return Objects.hash(qType, qFieldId);
    }
}