package com.tiptech.tipqadatamodel.domain;

import java.io.Serializable;

public class QChoiceId implements Serializable {
    private static final long serialVersionUID = 1L;

    private String opId;
    private String qValue;

    public QChoiceId() {}

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof QChoiceId)) return false;
        QChoiceId other = (QChoiceId) o;
        return java.util.Objects.equals(opId, other.opId) &&
                java.util.Objects.equals(qValue, other.qValue);
    }

    @Override
    public int hashCode() {
        return java.util.Objects.hash(opId, qValue);
    }
}
