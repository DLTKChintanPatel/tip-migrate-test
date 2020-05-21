// LINT_TAG 2D9AFEEF8131AB524AAA4AC6D383A96BC4EA66946BAAD10774D82FBFCB35BD74
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author rs
 */
public class LocationCodeListRequestDTO extends BaseRequestDTO{
    private String locateCode;
    private String rStatus;
    private String locateCodeDesc;
    private String primaryLocationContact;
    private String secondaryLocationContact;
    private String alternateLocationContact;
    private String useLocToBinLocRel;
    private String appliesToAm;
    private String appliesToCa;
    private String appliesToCh;
    private String appliesToDm;
    private String appliesToGt;
    private String appliesToTcm;
    private String appliesToIp;
    private String appliesToNc;
    private String appliesToRi;
    private String appliesToSn;
    private String appliesToTm;
    private String appliesToIm;

    public String getLocateCode() {
        return locateCode;
    }

    public void setLocateCode(String locateCode) {
        this.locateCode = locateCode;
    }

    public String getrStatus() {
        return rStatus;
    }

    public void setrStatus(String rStatus) {
        this.rStatus = rStatus;
    }

    public String getLocateCodeDesc() {
        return locateCodeDesc;
    }

    public void setLocateCodeDesc(String locateCodeDesc) {
        this.locateCodeDesc = locateCodeDesc;
    }

    public String getPrimaryLocationContact() {
        return primaryLocationContact;
    }

    public void setPrimaryLocationContact(String primaryLocationContact) {
        this.primaryLocationContact = primaryLocationContact;
    }

    public String getSecondaryLocationContact() {
        return secondaryLocationContact;
    }

    public void setSecondaryLocationContact(String secondaryLocationContact) {
        this.secondaryLocationContact = secondaryLocationContact;
    }

    public String getAlternateLocationContact() {
        return alternateLocationContact;
    }

    public void setAlternateLocationContact(String alternateLocationContact) {
        this.alternateLocationContact = alternateLocationContact;
    }

    public String getUseLocToBinLocRel() {
        return useLocToBinLocRel;
    }

    public void setUseLocToBinLocRel(String useLocToBinLocRel) {
        this.useLocToBinLocRel = useLocToBinLocRel;
    }

    public String getAppliesToAm() {
        return appliesToAm;
    }

    public void setAppliesToAm(String appliesToAm) {
        this.appliesToAm = appliesToAm;
    }

    public String getAppliesToCa() {
        return appliesToCa;
    }

    public void setAppliesToCa(String appliesToCa) {
        this.appliesToCa = appliesToCa;
    }

    public String getAppliesToCh() {
        return appliesToCh;
    }

    public void setAppliesToCh(String appliesToCh) {
        this.appliesToCh = appliesToCh;
    }

    public String getAppliesToDm() {
        return appliesToDm;
    }

    public void setAppliesToDm(String appliesToDm) {
        this.appliesToDm = appliesToDm;
    }

    public String getAppliesToGt() {
        return appliesToGt;
    }

    public void setAppliesToGt(String appliesToGt) {
        this.appliesToGt = appliesToGt;
    }

    public String getAppliesToTcm() {
        return appliesToTcm;
    }

    public void setAppliesToTcm(String appliesToTcm) {
        this.appliesToTcm = appliesToTcm;
    }

    public String getAppliesToIp() {
        return appliesToIp;
    }

    public void setAppliesToIp(String appliesToIp) {
        this.appliesToIp = appliesToIp;
    }

    public String getAppliesToNc() {
        return appliesToNc;
    }

    public void setAppliesToNc(String appliesToNc) {
        this.appliesToNc = appliesToNc;
    }

    public String getAppliesToRi() {
        return appliesToRi;
    }

    public void setAppliesToRi(String appliesToRi) {
        this.appliesToRi = appliesToRi;
    }

    public String getAppliesToSn() {
        return appliesToSn;
    }

    public void setAppliesToSn(String appliesToSn) {
        this.appliesToSn = appliesToSn;
    }

    public String getAppliesToTm() {
        return appliesToTm;
    }

    public void setAppliesToTm(String appliesToTm) {
        this.appliesToTm = appliesToTm;
    }

    public String getAppliesToIm() {
        return appliesToIm;
    }

    public void setAppliesToIm(String appliesToIm) {
        this.appliesToIm = appliesToIm;
    }

    @Override
    public String toString() {
        return "LocationCodeListRequestDTO{" +
                "locateCode='" + locateCode + '\'' +
                ", rStatus='" + rStatus + '\'' +
                ", locateCodeDesc='" + locateCodeDesc + '\'' +
                ", primaryLocationContact='" + primaryLocationContact + '\'' +
                ", secondaryLocationContact='" + secondaryLocationContact + '\'' +
                ", alternateLocationContact='" + alternateLocationContact + '\'' +
                ", useLocToBinLocRel='" + useLocToBinLocRel + '\'' +
                ", appliesToAm='" + appliesToAm + '\'' +
                ", appliesToCa='" + appliesToCa + '\'' +
                ", appliesToCh='" + appliesToCh + '\'' +
                ", appliesToDm='" + appliesToDm + '\'' +
                ", appliesToGt='" + appliesToGt + '\'' +
                ", appliesToTcm='" + appliesToTcm + '\'' +
                ", appliesToIp='" + appliesToIp + '\'' +
                ", appliesToNc='" + appliesToNc + '\'' +
                ", appliesToRi='" + appliesToRi + '\'' +
                ", appliesToSn='" + appliesToSn + '\'' +
                ", appliesToTm='" + appliesToTm + '\'' +
                '}';
    }
}
