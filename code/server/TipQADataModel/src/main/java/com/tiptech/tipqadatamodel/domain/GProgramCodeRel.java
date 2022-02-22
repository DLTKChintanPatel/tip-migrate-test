// LINT_TAG 7F201BE6B446E3E610AEA4FCEA50E928837FD9B245071076D873612B13C0F3BC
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
