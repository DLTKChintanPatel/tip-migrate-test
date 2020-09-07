// LINT_TAG B415B67637D45CD14F95B76E6F47BAAA455B4440D19725BBE721380B17E7BB0
package com.tiptech.tipqaservices.dto;

public class ChToRelationReportRequestDTO {

    private String chnumber;
    private String businessUnit;
    private String location;
    private boolean showSql;

    public ChToRelationReportRequestDTO() {
    }


    public String getChnumber() {
        return chnumber;
    }

    public void setChnumber(String chnumber) {
        this.chnumber = chnumber;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getLocation() {
        return location;
    }

    public void setLocation(String location) {
        this.location = location;
    }

    public boolean isShowSql() {
        return showSql;
    }

    public void setShowSql(boolean showSql) {
        this.showSql = showSql;
    }
}
