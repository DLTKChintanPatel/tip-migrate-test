// LINT_TAG 8958FCCD42B39F85D8C79761AA4674B7A3878612578B63B239515C9C3377A403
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
