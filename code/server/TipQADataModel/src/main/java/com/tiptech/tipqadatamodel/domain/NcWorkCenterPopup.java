package com.tiptech.tipqadatamodel.domain;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

@Entity
@Table(name = "NC_WORK_CENTER_RESP_POPUP")
public class NcWorkCenterPopup extends DomainBase {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "NC_WORK_CENTER_RESP_POPUP_PK")
    private long ncWorkCenterRespPopupPk;
    @Column(name = "NCSN", nullable = false)
    private long ncsn;
    @Column(name = "NC_LETTER", nullable = false, length = 2)
    private String ncLetter;
    @Column(name = "NC_LETTER_ORD")
    private Long ncLetterOrd;
    @Column(name = "WORK_CENTER_RESP", length = 30)
    private String workCenterResp;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;

    public NcWorkCenterPopup() {
    }

    public long getNcWorkCenterRespPopupPk() {
        return ncWorkCenterRespPopupPk;
    }

    public void setNcWorkCenterRespPopupPk(long ncWorkCenterRespPopupPk) {
        this.ncWorkCenterRespPopupPk = ncWorkCenterRespPopupPk;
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

    public Long getNcLetterOrd() {
        return ncLetterOrd;
    }

    public void setNcLetterOrd(Long ncLetterOrd) {
        this.ncLetterOrd = ncLetterOrd;
    }

    public String getWorkCenterResp() {
        return workCenterResp;
    }

    public void setWorkCenterResp(String workCenterResp) {
        this.workCenterResp = workCenterResp;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
}