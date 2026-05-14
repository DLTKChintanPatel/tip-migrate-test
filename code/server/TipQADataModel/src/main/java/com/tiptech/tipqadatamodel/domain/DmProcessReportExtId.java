package com.tiptech.tipqadatamodel.domain;

import java.io.Serializable;

public class DmProcessReportExtId implements Serializable {
    private static final long serialVersionUID = 1L;

    private String businessUnit;
    private String rptHeader;

    public DmProcessReportExtId() {}

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof DmProcessReportExtId)) return false;
        DmProcessReportExtId other = (DmProcessReportExtId) o;
        return java.util.Objects.equals(businessUnit, other.businessUnit) &&
                java.util.Objects.equals(rptHeader, other.rptHeader);
    }

    @Override
    public int hashCode() {
        return java.util.Objects.hash(businessUnit, rptHeader);
    }
}
