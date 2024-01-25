// LINT_TAG 86E4336E7F729953FEDF2C487D1C35F08C42E205F22E568A5DCDDD1ECF1FE458
package com.tiptech.tipqadatamodel.domain;

public class GDashboardValueToDrilldown extends DomainBase {
    private long gDashboardValuePk;
    private long drilldownTablePk;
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
