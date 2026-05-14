package com.tiptech.tipqadatamodel.domain;

import java.io.Serializable;

public class Ca6MPopupCodesRelId implements Serializable {
    private static final long serialVersionUID = 1L;

    private long ca6MPopupPk;
    private long gDllCodesPk;

    public Ca6MPopupCodesRelId() {}

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof Ca6MPopupCodesRelId)) return false;
        Ca6MPopupCodesRelId other = (Ca6MPopupCodesRelId) o;
        return ca6MPopupPk == other.ca6MPopupPk &&
                gDllCodesPk == other.gDllCodesPk;
    }

    @Override
    public int hashCode() {
        return java.util.Objects.hash(ca6MPopupPk, gDllCodesPk);
    }
}
