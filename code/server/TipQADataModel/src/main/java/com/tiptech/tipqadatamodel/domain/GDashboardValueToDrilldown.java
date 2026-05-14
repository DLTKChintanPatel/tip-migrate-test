// LINT_TAG 86E4336E7F729953FEDF2C487D1C35F08C42E205F22E568A5DCDDD1ECF1FE458
package com.tiptech.tipqadatamodel.domain;

import jakarta.persistence.Column;
import jakarta.persistence.Id;
import jakarta.persistence.IdClass;
import jakarta.persistence.Entity;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

@IdClass(GDashboardValueToDrilldownId.class)
@Entity
@Table(name = "G_DASHBOARD_VALUE_TO_DRILLDOWN")
public class GDashboardValueToDrilldown extends DomainBase {
    @Id
    @Column(name = "G_DASHBOARD_VALUE_PK", nullable = false)
    private long gDashboardValuePk;
    @Id
    @Column(name = "DRILLDOWN_TABLE_PK", nullable = false)
    private long drilldownTablePk;
    @Id
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;

    public GDashboardValueToDrilldown() {
    }

    public GDashboardValueToDrilldown(long gDashboardValuePk, long drilldownTablePk, String businessUnit) {
        this.gDashboardValuePk = gDashboardValuePk;
        this.drilldownTablePk = drilldownTablePk;
        this.businessUnit = businessUnit;
    }

    public long getgDashboardValuePk() {
        return gDashboardValuePk;
    }

    public void setgDashboardValuePk(long gDashboardValuePk) {
        this.gDashboardValuePk = gDashboardValuePk;
    }

    public long getDrilldownTablePk() {
        return drilldownTablePk;
    }

    public void setDrilldownTablePk(long drilldownTablePk) {
        this.drilldownTablePk = drilldownTablePk;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
}