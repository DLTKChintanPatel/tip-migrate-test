package com.tiptech.tipqadatamodel.domain;

import java.io.Serializable;

public class QTypeQuickfieldId implements Serializable {
    private static final long serialVersionUID = 1L;

    private String qType;
    private long qFieldId;

    public QTypeQuickfieldId() {}

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof QTypeQuickfieldId)) return false;
        QTypeQuickfieldId other = (QTypeQuickfieldId) o;
        return java.util.Objects.equals(qType, other.qType) &&
                qFieldId == other.qFieldId;
    }

    @Override
    public int hashCode() {
        return java.util.Objects.hash(qType, qFieldId);
    }
}
