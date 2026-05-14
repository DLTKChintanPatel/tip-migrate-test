package com.tiptech.tipqadatamodel.domain;

import java.io.Serializable;

public class GDashboardValueToDrilldownId implements Serializable {
    private static final long serialVersionUID = 1L;

    private long gDashboardValuePk;
    private long drilldownTablePk;
    private String businessUnit;

    public GDashboardValueToDrilldownId() {}

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof GDashboardValueToDrilldownId)) return false;
        GDashboardValueToDrilldownId other = (GDashboardValueToDrilldownId) o;
        return gDashboardValuePk == other.gDashboardValuePk &&
                drilldownTablePk == other.drilldownTablePk &&
                java.util.Objects.equals(businessUnit, other.businessUnit);
    }

    @Override
    public int hashCode() {
        return java.util.Objects.hash(gDashboardValuePk, drilldownTablePk, businessUnit);
    }
}
