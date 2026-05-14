// LINT_TAG A98FC063690EA757EC1C3BE3D1773DB54231F8C8807DDA2E6CF2E7E1C839B960
package com.tiptech.tipqadatamodel.domain;

import java.util.Date;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Lob;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

@Entity
@Table(name = "STG_GT_TST_STATION")
public class StgGtTstStation extends StgBase {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "STG_GT_TST_STATION_PK")
    private long stgGtTstStationPk;
    @Column(name = "TOOL_NUM", nullable = false, length = 32)
    private String toolNum;
    @Column(name = "SUB_TOOL_NUM", nullable = false, length = 32)
    private String subToolNum;
    @Column(name = "WHO_MODIFIED", length = 8)
    private String whoModified;
    @Column(name = "DATE_MODIFIED", length = 8)
    private Date dateModified;
    @Column(name = "REASON_MODIFIED", length = 1)
    private String reasonModified;
    @Column(name = "HOST_LAST_IMPORT_DATE", length = 8)
    private Date hostLastImportDate;
    @Column(name = "HOST_MRP_TYPE", nullable = false, length = 20)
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