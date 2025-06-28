// LINT_TAG A98FC063690EA757EC1C3BE3D1773DB54231F8C8807DDA2E6CF2E7E1C839B960
package com.tiptech.tipqadatamodel.domain;

import java.util.Date;

public class StgGtTstStation extends StgBase {
    private long stgGtTstStationPk;
    private String toolNum;
    private String subToolNum;
    private String whoModified;
    private Date dateModified;
    private String reasonModified;
    private Date hostLastImportDate;
    private String hostMrpType;

    public String getToolNum() {
        return toolNum;
    }

    public void setToolNum(String toolNum) {
        this.toolNum = toolNum;
    }

    public long getStgGtTstStationPk() {
        return stgGtTstStationPk;
    }

    public void setStgGtTstStationPk(long stgGtTstStationPk) {
        this.stgGtTstStationPk = stgGtTstStationPk;
    }

    public String getSubToolNum() {
        return subToolNum;
    }

    public void setSubToolNum(String subToolNum) {
        this.subToolNum = subToolNum;
    }

    public String getWhoModified() {
        return whoModified;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }

    public Date getDateModified() {
        return dateModified;
    }

    public void setDateModified(Date dateModified) {
        this.dateModified = dateModified;
    }

    public String getReasonModified() {
        return reasonModified;
    }

    public void setReasonModified(String reasonModified) {
        this.reasonModified = reasonModified;
    }

    public Date getHostLastImportDate() {
        return hostLastImportDate;
    }

    public void setHostLastImportDate(Date hostLastImportDate) {
        this.hostLastImportDate = hostLastImportDate;
    }

    public String getHostMrpType() {
        return hostMrpType;
    }

    public void setHostMrpType(String hostMrpType) {
        this.hostMrpType = hostMrpType;
    }

    @Override
    public String toString() {
        return "StgGtTstStation{" +
                "stgGtTstStationPk=" + stgGtTstStationPk +
                ", toolNum='" + toolNum + '\'' +
                ", subToolNum='" + subToolNum + '\'' +
                ", whoModified='" + whoModified + '\'' +
                ", dateModified=" + dateModified +
                ", reasonModified='" + reasonModified + '\'' +
                ", hostLastImportDate=" + hostLastImportDate +
                ", hostMrpType='" + hostMrpType + '\'' +
                '}';
    }
}
