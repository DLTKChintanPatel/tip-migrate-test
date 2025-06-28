// LINT_TAG 57F347973C65D86AEAC7470787FFF35D88E18780251A2D354DAAB86C84F2A689
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import java.util.Date;

/**
 *
 * @author mob
 */
public class MotdQueryRequestDTO extends BaseRequestDTO {
    
    private long GMotdPk;
    private long motdSn;
    private String motdTitle;
    private Long motdMtsn;

    @JsonDeserialize(using = JsonDateDeserializer.class)
    @JsonSerialize(using = JsonDateSerializer.class)
    private Date expireDateFrom;

    @JsonDeserialize(using = JsonDateDeserializer.class)
    @JsonSerialize(using = JsonDateSerializer.class)
    private Date expireDateTo;

    private String readEveryLogin;
    private String appliesToAc;
    private String appliesToCa;
    private String appliesToGt;
    private String appliesToIp;
    private String appliesToNc;
    private String appliesToRi;
    private String appliesToSn;
    private String appliesToSpc;
    private String appliesToSr;
    private String appliesToAm;
    private String businessUnit;
    private String appliesToCh;
    private String appliesToTm;
    private long attachmentGrp;
    private String appliesToDm;
    private String appliesToDmv;
    private String dmvUnrestricted;
    private String appliesToSpr;
    private String appliesToSfe;
    private String appliesToApq;
    private String appliesToRsk;
    private String appliesToFme;
    private String appliesToCm;

    public long getGMotdPk() {
        return GMotdPk;
    }

    public void setGMotdPk(long GMotdPk) {
        this.GMotdPk = GMotdPk;
    }

    public long getMotdSn() {
        return motdSn;
    }

    public void setMotdSn(long motdSn) {
        this.motdSn = motdSn;
    }

    public String getMotdTitle() {
        return motdTitle;
    }

    public void setMotdTitle(String motdTitle) {
        this.motdTitle = motdTitle;
    }

    public Long getMotdMtsn() {
        return motdMtsn;
    }

    public void setMotdMtsn(Long motdMtsn) {
        this.motdMtsn = motdMtsn;
    }

    public Date getExpireDateFrom() {
        return expireDateFrom;
    }

    public void setExpireDateFrom(Date expireDateFrom) {
        this.expireDateFrom = expireDateFrom;
    }

    public Date getExpireDateTo() {
        return expireDateTo;
    }

    public void setExpireDateTo(Date expireDateTo) {
        this.expireDateTo = expireDateTo;
    }

    public String getReadEveryLogin() {
        return readEveryLogin;
    }

    public void setReadEveryLogin(String readEveryLogin) {
        this.readEveryLogin = readEveryLogin;
    }

    public String getAppliesToAc() {
        return appliesToAc;
    }

    public void setAppliesToAc(String appliesToAc) {
        this.appliesToAc = appliesToAc;
    }

    public String getAppliesToCa() {
        return appliesToCa;
    }

    public void setAppliesToCa(String appliesToCa) {
        this.appliesToCa = appliesToCa;
    }

    public String getAppliesToGt() {
        return appliesToGt;
    }

    public void setAppliesToGt(String appliesToGt) {
        this.appliesToGt = appliesToGt;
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

    public String getAppliesToSpc() {
        return appliesToSpc;
    }

    public void setAppliesToSpc(String appliesToSpc) {
        this.appliesToSpc = appliesToSpc;
    }

    public String getAppliesToSr() {
        return appliesToSr;
    }

    public void setAppliesToSr(String appliesToSr) {
        this.appliesToSr = appliesToSr;
    }

    public String getAppliesToAm() {
        return appliesToAm;
    }

    public void setAppliesToAm(String appliesToAm) {
        this.appliesToAm = appliesToAm;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getAppliesToCh() {
        return appliesToCh;
    }

    public void setAppliesToCh(String appliesToCh) {
        this.appliesToCh = appliesToCh;
    }

    public String getAppliesToTm() {
        return appliesToTm;
    }

    public void setAppliesToTm(String appliesToTm) {
        this.appliesToTm = appliesToTm;
    }

    public long getAttachmentGrp() {
        return attachmentGrp;
    }

    public void setAttachmentGrp(long attachmentGrp) {
        this.attachmentGrp = attachmentGrp;
    }

    public String getAppliesToDm() {
        return appliesToDm;
    }

    public void setAppliesToDm(String appliesToDm) {
        this.appliesToDm = appliesToDm;
    }

    public String getAppliesToDmv() {
        return appliesToDmv;
    }

    public void setAppliesToDmv(String appliesToDmv) {
        this.appliesToDmv = appliesToDmv;
    }

    public String getDmvUnrestricted() {
        return dmvUnrestricted;
    }

    public void setDmvUnrestricted(String dmvUnrestricted) {
        this.dmvUnrestricted = dmvUnrestricted;
    }

    public String getAppliesToSpr() {
        return appliesToSpr;
    }

    public void setAppliesToSpr(String appliesToSpr) {
        this.appliesToSpr = appliesToSpr;
    }

    public String getAppliesToSfe() {
        return appliesToSfe;
    }

    public void setAppliesToSfe(String appliesToSfe) {
        this.appliesToSfe = appliesToSfe;
    }

    public String getAppliesToApq() {
        return appliesToApq;
    }

    public void setAppliesToApq(String appliesToApq) {
        this.appliesToApq = appliesToApq;
    }

    public String getAppliesToRsk() {
        return appliesToRsk;
    }

    public void setAppliesToRsk(String appliesToRsk) {
        this.appliesToRsk = appliesToRsk;
    }

    public String getAppliesToFme() {
        return appliesToFme;
    }

    public void setAppliesToFme(String appliesToFme) {
        this.appliesToFme = appliesToFme;
    }

    public String getAppliesToCm() {
        return appliesToCm;
    }

    public void setAppliesToCm(String appliesToCm) {
        this.appliesToCm = appliesToCm;
    }
}
