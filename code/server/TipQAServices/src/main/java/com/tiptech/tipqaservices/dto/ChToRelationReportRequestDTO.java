// LINT_TAG E43D86F020A6A8FA680E3076DC5B0C6E8C15D6F2B49FE96C2834956844A8AA21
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
