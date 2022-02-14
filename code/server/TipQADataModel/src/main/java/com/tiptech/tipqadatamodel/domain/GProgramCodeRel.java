// LINT_TAG 5531275827688CCD09A2693D0625F5C399D3CA5027526E423AFB503C7AFB410F
package com.tiptech.tipqadatamodel.domain;

import java.util.Date;

public class GProgramCodeRel {
    private String loginid;
    private String programCode;
    private String recordStatus;
    private String businessUnit;
    private long GProgramCodeRelPk;
    private Date dateModified;
    private String whoModified;

    public GProgramCodeRel() {}

    public GProgramCodeRel(String loginid, String programCode, String businessUnit, long GProgramCodeRelPk) {
        this.loginid = loginid;
        this.programCode = programCode;
        this.businessUnit = businessUnit;
        this.GProgramCodeRelPk = GProgramCodeRelPk;
    }

    public GProgramCodeRel(String loginid, String programCode, String recordStatus, String businessUnit, long GProgramCodeRelPk, Date dateModified, String whoModified) {
        this.loginid = loginid;
        this.programCode = programCode;
        this.recordStatus = recordStatus;
        this.businessUnit = businessUnit;
        this.GProgramCodeRelPk = GProgramCodeRelPk;
        this.dateModified = dateModified;
        this.whoModified = whoModified;
    }

    public String getLoginid() {
        return loginid;
    }

    public void setLoginid(String loginid) {
        this.loginid = loginid;
    }

    public String getProgramCode() {
        return programCode;
    }

    public void setProgramCode(String programCode) {
        this.programCode = programCode;
    }

    public String getRecordStatus() {
        return recordStatus;
    }

    public void setRecordStatus(String recordStatus) {
        this.recordStatus = recordStatus;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public long getGProgramCodeRelPk() {
        return GProgramCodeRelPk;
    }

    public void setGProgramCodeRelPk(long GProgramCodeRelPk) {
        this.GProgramCodeRelPk = GProgramCodeRelPk;
    }

    public Date getDateModified() {
        return dateModified;
    }

    public void setDateModified(Date dateModified) {
        this.dateModified = dateModified;
    }

    public String getWhoModified() {
        return whoModified;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }
}
