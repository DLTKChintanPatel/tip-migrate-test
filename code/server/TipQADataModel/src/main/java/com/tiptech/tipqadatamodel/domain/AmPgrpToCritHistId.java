package com.tiptech.tipqadatamodel.domain;

import java.io.Serializable;

public class AmPgrpToCritHistId implements Serializable {
    private static final long serialVersionUID = 1L;

    private String partGroup;
    private String critCode;
    private String businessUnit;

    public AmPgrpToCritHistId() {}

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof AmPgrpToCritHistId)) return false;
        AmPgrpToCritHistId other = (AmPgrpToCritHistId) o;
        return java.util.Objects.equals(partGroup, other.partGroup) &&
                java.util.Objects.equals(critCode, other.critCode) &&
                java.util.Objects.equals(businessUnit, other.businessUnit);
    }

    @Override
    public int hashCode() {
        return java.util.Objects.hash(partGroup, critCode, businessUnit);
    }
}
