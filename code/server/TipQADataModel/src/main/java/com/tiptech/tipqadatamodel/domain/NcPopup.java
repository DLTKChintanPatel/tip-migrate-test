package com.tiptech.tipqadatamodel.domain;

import java.util.Date;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

@Entity
@Table(name = "NC_POPUP")
public class NcPopup extends DomainBase {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "NC_POPUP_PK")
    private long ncPopupPk;
    @Column(name = "NCSN", nullable = false)
    private long ncsn;
    @Column(name = "NC_LETTER", nullable = false, length = 2)
    private String ncLetter;
    @Column(name = "PHASE_NMBR", length = 7)
    private String phaseNmbr;
    @Column(name = "MFG_OPER", length = 5)
    private String mfgOper;
    @Column(name = "INSP_OPER", length = 5)
    private String inspOper;
    @Column(name = "HISTORY", length = 5)
    private String history;
    @Column(name = "R_FACTOR", length = 3)
    private String rFactor;
    @Column(name = "B_P_NMBR", length = 20)
    private String bPNmbr;
    @Column(name = "B_P_REV", length = 3)
    private String bPRev;
    @Column(name = "BP_SHT_NMBR", length = 3)
    private String bpShtNmbr;
    @Column(name = "B_P_ZONE", length = 5)
    private String bPZone;
    @Column(name = "STA", length = 10)
    private String sta;
    @Column(name = "W_L", length = 10)
    private String wL;
    @Column(name = "B_L", length = 8)
    private String bL;
    @Column(name = "CHD", length = 8)
    private String chd;
    @Column(name = "SURF", length = 5)
    private String surf;
    @Column(name = "INSP_COMP", nullable = false, length = 1)
    private String inspComp;
    @Column(name = "COST_PLUS", nullable = false, length = 1)
    private String costPlus;
    @Column(name = "PART_TIME", length = 10)
    private String partTime;
    @Column(name = "SERIAL_NMBR", nullable = false, length = 1)
    private String serialNmbr;
    @Column(name = "UNIT_NMBR", nullable = false, length = 1)
    private String unitNmbr;
    @Column(name = "R_STATUS", nullable = false, length = 1)
    private String RStatus;
    @Column(name = "EXPIRE", length = 1)
    private String expire;
    @Column(name = "REF_DOC", length = 12)
    private String refDoc;
    @Column(name = "CUSTOM1", length = 20)
    private String custom1;
    @Column(name = "CUSTOM2", length = 20)
    private String custom2;
    @Column(name = "CUSTOM3")
    private Long custom3;
    @Column(name = "WORK_CENTER", length = 30)
    private String workCenter;
    @Column(name = "MFG_OPER_DATE", length = 7)
    private Date mfgOperDate;
    @Column(name = "NC_LETTER_ORD")
    private Long ncLetterOrd;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;

    public NcPopup() {
    }

    public long getNcPopupPk() {
        return ncPopupPk;
    }

    public void setNcPopupPk(long ncPopupPk) {
        this.ncPopupPk = ncPopupPk;
    }

    public long getNcsn() {
        return ncsn;
    }

    public void setNcsn(long ncsn) {
        this.ncsn = ncsn;
    }

    public String getNcLetter() {
        return ncLetter;
    }

    public void setNcLetter(String ncLetter) {
        this.ncLetter = ncLetter;
    }

    public String getPhaseNmbr() {
        return phaseNmbr;
    }

    public void setPhaseNmbr(String phaseNmbr) {
        this.phaseNmbr = phaseNmbr;
    }

    public String getMfgOper() {
        return mfgOper;
    }

    public void setMfgOper(String mfgOper) {
        this.mfgOper = mfgOper;
    }

    public String getInspOper() {
        return inspOper;
    }

    public void setInspOper(String inspOper) {
        this.inspOper = inspOper;
    }

    public String getHistory() {
        return history;
    }

    public void setHistory(String history) {
        this.history = history;
    }

    public String getrFactor() {
        return rFactor;
    }

    public void setrFactor(String rFactor) {
        this.rFactor = rFactor;
    }

    public String getbPNmbr() {
        return bPNmbr;
    }

    public void setbPNmbr(String bPNmbr) {
        this.bPNmbr = bPNmbr;
    }

    public String getbPRev() {
        return bPRev;
    }

    public void setbPRev(String bPRev) {
        this.bPRev = bPRev;
    }

    public String getBpShtNmbr() {
        return bpShtNmbr;
    }

    public void setBpShtNmbr(String bpShtNmbr) {
        this.bpShtNmbr = bpShtNmbr;
    }

    public String getbPZone() {
        return bPZone;
    }

    public void setbPZone(String bPZone) {
        this.bPZone = bPZone;
    }

    public String getSta() {
        return sta;
    }

    public void setSta(String sta) {
        this.sta = sta;
    }

    public String getwL() {
        return wL;
    }

    public void setwL(String wL) {
        this.wL = wL;
    }

    public String getbL() {
        return bL;
    }

    public void setbL(String bL) {
        this.bL = bL;
    }

    public String getChd() {
        return chd;
    }

    public void setChd(String chd) {
        this.chd = chd;
    }

    public String getSurf() {
        return surf;
    }

    public void setSurf(String surf) {
        this.surf = surf;
    }

    public String getInspComp() {
        return inspComp;
    }

    public void setInspComp(String inspComp) {
        this.inspComp = inspComp;
    }

    public String getCostPlus() {
        return costPlus;
    }

    public void setCostPlus(String costPlus) {
        this.costPlus = costPlus;
    }

    public String getPartTime() {
        return partTime;
    }

    public void setPartTime(String partTime) {
        this.partTime = partTime;
    }

    public String getSerialNmbr() {
        return serialNmbr;
    }

    public void setSerialNmbr(String serialNmbr) {
        this.serialNmbr = serialNmbr;
    }

    public String getUnitNmbr() {
        return unitNmbr;
    }

    public void setUnitNmbr(String unitNmbr) {
        this.unitNmbr = unitNmbr;
    }

    public String getRStatus() {
        return RStatus;
    }

    public void setRStatus(String RStatus) {
        this.RStatus = RStatus;
    }

    public String getExpire() {
        return expire;
    }

    public void setExpire(String expire) {
        this.expire = expire;
    }

    public String getRefDoc() {
        return refDoc;
    }

    public void setRefDoc(String refDoc) {
        this.refDoc = refDoc;
    }

    public String getCustom1() {
        return custom1;
    }

    public void setCustom1(String custom1) {
        this.custom1 = custom1;
    }

    public String getCustom2() {
        return custom2;
    }

    public void setCustom2(String custom2) {
        this.custom2 = custom2;
    }

    public Long getCustom3() {
        return custom3;
    }

    public void setCustom3(Long custom3) {
        this.custom3 = custom3;
    }

    public String getWorkCenter() {
        return workCenter;
    }

    public void setWorkCenter(String workCenter) {
        this.workCenter = workCenter;
    }

    public Date getMfgOperDate() {
        return mfgOperDate;
    }

    public void setMfgOperDate(Date mfgOperDate) {
        this.mfgOperDate = mfgOperDate;
    }

    public Long getNcLetterOrd() {
        return ncLetterOrd;
    }

    public void setNcLetterOrd(Long ncLetterOrd) {
        this.ncLetterOrd = ncLetterOrd;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
}


