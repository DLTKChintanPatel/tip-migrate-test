package com.tiptech.tipqadatamodel.domain;

public class NcWorkCenterPopup extends DomainBase {
    private long ncWorkCenterRespPopupPk;
    private long ncsn;
    private String ncLetter;
    private Long ncLetterOrd;
    private String workCenterResp;
    private String businessUnit;

    public NcWorkCenterPopup() {
    }

    public NcWorkCenterPopup(long ncWorkCenterRespPopupPk, long ncsn, String ncLetter, String businessUnit) {
        this.ncWorkCenterRespPopupPk = ncWorkCenterRespPopupPk;
        this.ncsn = ncsn;
        this.ncLetter = ncLetter;
        this.businessUnit = businessUnit;
    }

    public NcWorkCenterPopup(long ncWorkCenterRespPopupPk, long ncsn, String ncLetter, Long ncLetterOrd, String workCenterResp, String businessUnit) {
        this.ncWorkCenterRespPopupPk = ncWorkCenterRespPopupPk;
        this.ncsn = ncsn;
        this.ncLetter = ncLetter;
        this.ncLetterOrd = ncLetterOrd;
        this.workCenterResp = workCenterResp;
        this.businessUnit = businessUnit;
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
