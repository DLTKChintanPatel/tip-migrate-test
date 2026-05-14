package com.tiptech.tipqadatamodel.domain;

import java.io.Serializable;

public class SrConfigurationHistId implements Serializable {
    private static final long serialVersionUID = 1L;

    private String businessUnit;
    private String srCategory;
    private long srCategoryRev;

    public SrConfigurationHistId() {}

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof SrConfigurationHistId)) return false;
        SrConfigurationHistId other = (SrConfigurationHistId) o;
        return java.util.Objects.equals(businessUnit, other.businessUnit) &&
                java.util.Objects.equals(srCategory, other.srCategory) &&
                srCategoryRev == other.srCategoryRev;
    }

    @Override
    public int hashCode() {
        return java.util.Objects.hash(businessUnit, srCategory, srCategoryRev);
    }
}
