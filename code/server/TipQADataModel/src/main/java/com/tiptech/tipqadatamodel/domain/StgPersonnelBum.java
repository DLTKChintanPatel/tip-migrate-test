// LINT_TAG 8A53D3AA3C387E296BF1E0B90B106F324E4549B1A09AA6BA50A8B3CA72BF3F6F
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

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
@Table(name = "STG_PERSONNEL_BUM")
public class StgPersonnelBum extends StgBase {

    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "PERSONNEL_BUM_ID")
    private long personnelBumId;
    @Column(name = "TM_SUPERVISOR", length = 20)
    private String tmSupervisor;
    @Column(name = "DEPT_NUM", length = 20)
    private String deptNum;
    @Column(name = "LOCATION_CODE", length = 20)
    private String locationCode;
    @Column(name = "WORK_SHIFT", length = 20)
    private String workShift;
    @Column(name = "LOGINID", length = 8)
    private String loginid;
    @Column(name = "AC_SUPERVISOR", length = 8)
    private String acSupervisor;
    @Column(name = "PERSONNEL_TITLE", length = 40)
    private String personnelTitle;
    @Column(name = "TM_ALLOW_BU_ACCESS", nullable = false, length = 1)
    private String tmAllowBuAccess;
    @Column(name = "AC_ALLOW_BU_ACCESS", nullable = false, length = 1)
    private String acAllowBuAccess;
    @Column(name = "INSTRUCTOR", nullable = false, length = 1)
    private String instructor;
    @Column(name = "SHOW_PART_COST", nullable = false, length = 1)
    private String showPartCost;
    @Column(name = "PROJECT_ACCESS", nullable = false, length = 1)
    private String projectAccess;
    @Column(name = "PRINT_PART_COST", nullable = false, length = 1)
    private String printPartCost;
    @Column(name = "AC_TRACE", nullable = false, length = 1)
    private String acTrace;
    @Column(name = "AM_TRACE", nullable = false, length = 1)
    private String amTrace;
    @Column(name = "CA_TRACE", nullable = false, length = 1)
    private String caTrace;
    @Column(name = "CH_TRACE", nullable = false, length = 1)
    private String chTrace;
    @Column(name = "DM_TRACE", nullable = false, length = 1)
    private String dmTrace;
    @Column(name = "GT_TRACE", nullable = false, length = 1)
    private String gtTrace;
    @Column(name = "IP_TRACE", nullable = false, length = 1)
    private String ipTrace;
    @Column(name = "NC_TRACE", nullable = false, length = 1)
    private String ncTrace;
    @Column(name = "PS_TRACE", nullable = false, length = 1)
    private String psTrace;
    @Column(name = "RI_TRACE", nullable = false, length = 1)
    private String riTrace;
    @Column(name = "SN_TRACE", nullable = false, length = 1)
    private String snTrace;
    @Column(name = "SPC_TRACE", nullable = false, length = 1)
    private String spcTrace;
    @Column(name = "SR_TRACE", nullable = false, length = 1)
    private String srTrace;
    @Column(name = "TM_TRACE", nullable = false, length = 1)
    private String tmTrace;
    @Column(name = "SPR_TRACE", nullable = false, length = 1)
    private String sprTrace;
    @Column(name = "SFE_TRACE", nullable = false, length = 1)
    private String sfeTrace;
    @Column(name = "PERSONNEL_ID", length = 50)
    private String personnelId;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    @Column(name = "HOST_LAST_IMPORT_DATE", nullable = false, length = 8)
    private Date hostLastImportDate;

    public String getPersonnelId() {
        return personnelId;
    }

    public void setPersonnelId(String personnelId) {
        this.personnelId = personnelId;
    }

    public StgPersonnelBum() {
    }

    public StgPersonnelBum(long personnelBumId, String tmSupervisor, String deptNum, String locationCode, String workShift, String loginid, String acSupervisor, String personnelTitle, String tmAllowBuAccess, String acAllowBuAccess, String instructor, String showPartCost, String projectAccess, String printPartCost, String acTrace, String amTrace, String caTrace, String chTrace, String dmTrace, String gtTrace, String ipTrace, String ncTrace, String psTrace, String riTrace, String snTrace, String spcTrace, String srTrace, String tmTrace, String sprTrace, String sfeTrace) {
        this.personnelBumId = personnelBumId;
        this.tmSupervisor = tmSupervisor;
        this.deptNum = deptNum;
        this.locationCode = locationCode;
        this.workShift = workShift;
        this.loginid = loginid;
        this.acSupervisor = acSupervisor;
        this.personnelTitle = personnelTitle;
        this.tmAllowBuAccess = tmAllowBuAccess;
        this.acAllowBuAccess = acAllowBuAccess;
        this.instructor = instructor;
        this.showPartCost = showPartCost;
        this.projectAccess = projectAccess;
        this.printPartCost = printPartCost;
        this.acTrace = acTrace;
        this.amTrace = amTrace;
        this.caTrace = caTrace;
        this.chTrace = chTrace;
        this.dmTrace = dmTrace;
        this.gtTrace = gtTrace;
        this.ipTrace = ipTrace;
        this.ncTrace = ncTrace;
        this.psTrace = psTrace;
        this.riTrace = riTrace;
        this.snTrace = snTrace;
        this.spcTrace = spcTrace;
        this.srTrace = srTrace;
        this.tmTrace = tmTrace;
        this.sprTrace = sprTrace;
        this.sfeTrace = sfeTrace;
    }

    public void setPersonnelBumId(long personnelBumId) {
        this.personnelBumId = personnelBumId;
    }

    public void setTmSupervisor(String tmSupervisor) {
        this.tmSupervisor = tmSupervisor;
    }

    public void setDeptNum(String deptNum) {
        this.deptNum = deptNum;
    }

    public void setLocationCode(String locationCode) {
        this.locationCode = locationCode;
    }

    public void setWorkShift(String workShift) {
        this.workShift = workShift;
    }

    public void setLoginid(String loginid) {
        this.loginid = loginid;
    }

    public void setAcSupervisor(String acSupervisor) {
        this.acSupervisor = acSupervisor;
    }

    public void setPersonnelTitle(String personnelTitle) {
        this.personnelTitle = personnelTitle;
    }

    public void setTmAllowBuAccess(String tmAllowBuAccess) {
        this.tmAllowBuAccess = tmAllowBuAccess;
    }

    public void setAcAllowBuAccess(String acAllowBuAccess) {
        this.acAllowBuAccess = acAllowBuAccess;
    }

    public void setInstructor(String instructor) {
        this.instructor = instructor;
    }

    public void setShowPartCost(String showPartCost) {
        this.showPartCost = showPartCost;
    }

    public void setProjectAccess(String projectAccess) {
        this.projectAccess = projectAccess;
    }

    public void setPrintPartCost(String printPartCost) {
        this.printPartCost = printPartCost;
    }

    public void setAcTrace(String acTrace) {
        this.acTrace = acTrace;
    }

    public void setAmTrace(String amTrace) {
        this.amTrace = amTrace;
    }

    public void setCaTrace(String caTrace) {
        this.caTrace = caTrace;
    }

    public void setChTrace(String chTrace) {
        this.chTrace = chTrace;
    }

    public void setDmTrace(String dmTrace) {
        this.dmTrace = dmTrace;
    }

    public void setGtTrace(String gtTrace) {
        this.gtTrace = gtTrace;
    }

    public void setIpTrace(String ipTrace) {
        this.ipTrace = ipTrace;
    }

    public void setNcTrace(String ncTrace) {
        this.ncTrace = ncTrace;
    }

    public void setPsTrace(String psTrace) {
        this.psTrace = psTrace;
    }

    public void setRiTrace(String riTrace) {
        this.riTrace = riTrace;
    }

    public void setSnTrace(String snTrace) {
        this.snTrace = snTrace;
    }

    public void setSpcTrace(String spcTrace) {
        this.spcTrace = spcTrace;
    }

    public void setSrTrace(String srTrace) {
        this.srTrace = srTrace;
    }

    public void setTmTrace(String tmTrace) {
        this.tmTrace = tmTrace;
    }

    public void setSprTrace(String sprTrace) {
        this.sprTrace = sprTrace;
    }

    public void setSfeTrace(String sfeTrace) {
        this.sfeTrace = sfeTrace;
    }

    public long getPersonnelBumId() {
        return personnelBumId;
    }

    public String getTmSupervisor() {
        return tmSupervisor;
    }

    public String getDeptNum() {
        return deptNum;
    }

    public String getLocationCode() {
        return locationCode;
    }

    public String getWorkShift() {
        return workShift;
    }

    public String getLoginid() {
        return loginid;
    }

    public String getAcSupervisor() {
        return acSupervisor;
    }

    public String getPersonnelTitle() {
        return personnelTitle;
    }

    public String getTmAllowBuAccess() {
        return tmAllowBuAccess;
    }

    public String getAcAllowBuAccess() {
        return acAllowBuAccess;
    }

    public String getInstructor() {
        return instructor;
    }

    public String getShowPartCost() {
        return showPartCost;
    }

    public String getProjectAccess() {
        return projectAccess;
    }

    public String getPrintPartCost() {
        return printPartCost;
    }

    public String getAcTrace() {
        return acTrace;
    }

    public String getAmTrace() {
        return amTrace;
    }

    public String getCaTrace() {
        return caTrace;
    }

    public String getChTrace() {
        return chTrace;
    }

    public String getDmTrace() {
        return dmTrace;
    }

    public String getGtTrace() {
        return gtTrace;
    }

    public String getIpTrace() {
        return ipTrace;
    }

    public String getNcTrace() {
        return ncTrace;
    }

    public String getPsTrace() {
        return psTrace;
    }

    public String getRiTrace() {
        return riTrace;
    }

    public String getSnTrace() {
        return snTrace;
    }

    public String getSpcTrace() {
        return spcTrace;
    }

    public String getSrTrace() {
        return srTrace;
    }

    public String getTmTrace() {
        return tmTrace;
    }

    public String getSprTrace() {
        return sprTrace;
    }

    public String getSfeTrace() {
        return sfeTrace;
    }

    public Date getHostLastImportDate() {
        return hostLastImportDate;
    }

    public void setHostLastImportDate(Date hostLastImportDate) {
        this.hostLastImportDate = hostLastImportDate;
    }

    @Override
    public String toString() {
        return "StgPersonnelBum{" +
                "personnelBumId=" + personnelBumId +
                ", tmSupervisor='" + tmSupervisor + '\'' +
                ", deptNum='" + deptNum + '\'' +
                ", locationCode='" + locationCode + '\'' +
                ", workShift='" + workShift + '\'' +
                ", loginid='" + loginid + '\'' +
                ", acSupervisor='" + acSupervisor + '\'' +
                ", personnelTitle='" + personnelTitle + '\'' +
                ", tmAllowBuAccess='" + tmAllowBuAccess + '\'' +
                ", acAllowBuAccess='" + acAllowBuAccess + '\'' +
                ", instructor='" + instructor + '\'' +
                ", showPartCost='" + showPartCost + '\'' +
                ", projectAccess='" + projectAccess + '\'' +
                ", printPartCost='" + printPartCost + '\'' +
                ", acTrace='" + acTrace + '\'' +
                ", amTrace='" + amTrace + '\'' +
                ", caTrace='" + caTrace + '\'' +
                ", chTrace='" + chTrace + '\'' +
                ", dmTrace='" + dmTrace + '\'' +
                ", gtTrace='" + gtTrace + '\'' +
                ", ipTrace='" + ipTrace + '\'' +
                ", ncTrace='" + ncTrace + '\'' +
                ", psTrace='" + psTrace + '\'' +
                ", riTrace='" + riTrace + '\'' +
                ", snTrace='" + snTrace + '\'' +
                ", spcTrace='" + spcTrace + '\'' +
                ", srTrace='" + srTrace + '\'' +
                ", tmTrace='" + tmTrace + '\'' +
                ", sprTrace='" + sprTrace + '\'' +
                ", sfeTrace='" + sfeTrace + '\'' +
                ", personnelId='" + personnelId + '\'' +
                '}';
    }
}