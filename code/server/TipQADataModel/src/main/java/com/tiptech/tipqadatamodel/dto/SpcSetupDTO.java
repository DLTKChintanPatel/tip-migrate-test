// LINT_TAG B9FE89EBF3F45617F92725DC429B398815F949DC7BA5DCDBBCF299AEB7FF4F5C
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

public class SpcSetupDTO {
    private long spcSetupPk;
    private long spcsetupSn;
    private String skipToNext;
    private String wdsBarCode;
    private String skipObviousOut;
    private String varContrlLimits;
    private String machValidate;
    private Long maxMinFactor;
    private String revisedBy;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date revisionDate;
    private Long defaultSubgroups;
    private String recordIpMeasure;
    private String recordRiMeasure;
    private String operationValidate;
    private String dfltKeyValue;
    private String businessUnit;
    private Long commentsMtsn;
    private long attachmentGrp;
    private String removeRsltForFromri;
    private String removeRsltForFromip;
    private long spcWecoSetupPk;
    private String activateControlRules;
    private String weco1OutsideZoneA;
    private String weco2Of3SuccInZoneA;
    private String weco4Of5SuccInZoneB;
    private String weco8SuccInZoneC;
    private String weco9SuccInZoneC;
    private String weco6ConsTrend;
    private String weco14ConsAlt;
    private String weco8ConsNotInZoneC;
    private String weco15ConsInZoneC;
    private String sendRiViolationEmail;
    private String sendIpViolationEmail;
    private String sendShopViolationEmail;
    private String riEmailRecipient;
    private String ipEmailRecipient;
    private String shopEmailRecipient;
    private String commentsText;
    private boolean commentsUpdated;

    public String getWeco9SuccInZoneC() {
        return weco9SuccInZoneC;
    }

    public void setWeco9SuccInZoneC(String weco9SuccInZoneC) {
        this.weco9SuccInZoneC = weco9SuccInZoneC;
    }

    public long getSpcSetupPk() {
        return spcSetupPk;
    }

    public void setSpcSetupPk(long spcSetupPk) {
        this.spcSetupPk = spcSetupPk;
    }

    public long getSpcsetupSn() {
        return spcsetupSn;
    }

    public void setSpcsetupSn(long spcsetupSn) {
        this.spcsetupSn = spcsetupSn;
    }

    public String getSkipToNext() {
        return skipToNext;
    }

    public void setSkipToNext(String skipToNext) {
        this.skipToNext = skipToNext;
    }

    public String getWdsBarCode() {
        return wdsBarCode;
    }

    public void setWdsBarCode(String wdsBarCode) {
        this.wdsBarCode = wdsBarCode;
    }

    public String getSkipObviousOut() {
        return skipObviousOut;
    }

    public void setSkipObviousOut(String skipObviousOut) {
        this.skipObviousOut = skipObviousOut;
    }

    public String getVarContrlLimits() {
        return varContrlLimits;
    }

    public void setVarContrlLimits(String varContrlLimits) {
        this.varContrlLimits = varContrlLimits;
    }

    public String getMachValidate() {
        return machValidate;
    }

    public void setMachValidate(String machValidate) {
        this.machValidate = machValidate;
    }

    public Long getMaxMinFactor() {
        return maxMinFactor;
    }

    public void setMaxMinFactor(Long maxMinFactor) {
        this.maxMinFactor = maxMinFactor;
    }

    public String getRevisedBy() {
        return revisedBy;
    }

    public void setRevisedBy(String revisedBy) {
        this.revisedBy = revisedBy;
    }

    public Date getRevisionDate() {
        return revisionDate;
    }

    public void setRevisionDate(Date revisionDate) {
        this.revisionDate = revisionDate;
    }

    public Long getDefaultSubgroups() {
        return defaultSubgroups;
    }

    public void setDefaultSubgroups(Long defaultSubgroups) {
        this.defaultSubgroups = defaultSubgroups;
    }

    public String getRecordIpMeasure() {
        return recordIpMeasure;
    }

    public void setRecordIpMeasure(String recordIpMeasure) {
        this.recordIpMeasure = recordIpMeasure;
    }

    public String getRecordRiMeasure() {
        return recordRiMeasure;
    }

    public void setRecordRiMeasure(String recordRiMeasure) {
        this.recordRiMeasure = recordRiMeasure;
    }

    public String getOperationValidate() {
        return operationValidate;
    }

    public void setOperationValidate(String operationValidate) {
        this.operationValidate = operationValidate;
    }

    public String getDfltKeyValue() {
        return dfltKeyValue;
    }

    public void setDfltKeyValue(String dfltKeyValue) {
        this.dfltKeyValue = dfltKeyValue;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public Long getCommentsMtsn() {
        return commentsMtsn;
    }

    public void setCommentsMtsn(Long commentsMtsn) {
        this.commentsMtsn = commentsMtsn;
    }

    public long getAttachmentGrp() {
        return attachmentGrp;
    }

    public void setAttachmentGrp(long attachmentGrp) {
        this.attachmentGrp = attachmentGrp;
    }

    public String getRemoveRsltForFromri() {
        return removeRsltForFromri;
    }

    public void setRemoveRsltForFromri(String removeRsltForFromri) {
        this.removeRsltForFromri = removeRsltForFromri;
    }

    public String getRemoveRsltForFromip() {
        return removeRsltForFromip;
    }

    public void setRemoveRsltForFromip(String removeRsltForFromip) {
        this.removeRsltForFromip = removeRsltForFromip;
    }

    public long getSpcWecoSetupPk() {
        return spcWecoSetupPk;
    }

    public void setSpcWecoSetupPk(long spcWecoSetupPk) {
        this.spcWecoSetupPk = spcWecoSetupPk;
    }

    public String getActivateControlRules() {
        return activateControlRules;
    }

    public void setActivateControlRules(String activateControlRules) {
        this.activateControlRules = activateControlRules;
    }

    public String getWeco1OutsideZoneA() {
        return weco1OutsideZoneA;
    }

    public void setWeco1OutsideZoneA(String weco1OutsideZoneA) {
        this.weco1OutsideZoneA = weco1OutsideZoneA;
    }

    public String getWeco2Of3SuccInZoneA() {
        return weco2Of3SuccInZoneA;
    }

    public void setWeco2Of3SuccInZoneA(String weco2Of3SuccInZoneA) {
        this.weco2Of3SuccInZoneA = weco2Of3SuccInZoneA;
    }

    public String getWeco4Of5SuccInZoneB() {
        return weco4Of5SuccInZoneB;
    }

    public void setWeco4Of5SuccInZoneB(String weco4Of5SuccInZoneB) {
        this.weco4Of5SuccInZoneB = weco4Of5SuccInZoneB;
    }

    public String getWeco8SuccInZoneC() {
        return weco8SuccInZoneC;
    }

    public void setWeco8SuccInZoneC(String weco8SuccInZoneC) {
        this.weco8SuccInZoneC = weco8SuccInZoneC;
    }

    public String getWeco6ConsTrend() {
        return weco6ConsTrend;
    }

    public void setWeco6ConsTrend(String weco6ConsTrend) {
        this.weco6ConsTrend = weco6ConsTrend;
    }

    public String getWeco14ConsAlt() {
        return weco14ConsAlt;
    }

    public void setWeco14ConsAlt(String weco14ConsAlt) {
        this.weco14ConsAlt = weco14ConsAlt;
    }

    public String getWeco8ConsNotInZoneC() {
        return weco8ConsNotInZoneC;
    }

    public void setWeco8ConsNotInZoneC(String weco8ConsNotInZoneC) {
        this.weco8ConsNotInZoneC = weco8ConsNotInZoneC;
    }

    public String getWeco15ConsInZoneC() {
        return weco15ConsInZoneC;
    }

    public void setWeco15ConsInZoneC(String weco15ConsInZoneC) {
        this.weco15ConsInZoneC = weco15ConsInZoneC;
    }

    public String getSendRiViolationEmail() {
        return sendRiViolationEmail;
    }

    public void setSendRiViolationEmail(String sendRiViolationEmail) {
        this.sendRiViolationEmail = sendRiViolationEmail;
    }

    public String getSendIpViolationEmail() {
        return sendIpViolationEmail;
    }

    public void setSendIpViolationEmail(String sendIpViolationEmail) {
        this.sendIpViolationEmail = sendIpViolationEmail;
    }

    public String getSendShopViolationEmail() {
        return sendShopViolationEmail;
    }

    public void setSendShopViolationEmail(String sendShopViolationEmail) {
        this.sendShopViolationEmail = sendShopViolationEmail;
    }

    public String getRiEmailRecipient() {
        return riEmailRecipient;
    }

    public void setRiEmailRecipient(String riEmailRecipient) {
        this.riEmailRecipient = riEmailRecipient;
    }

    public String getIpEmailRecipient() {
        return ipEmailRecipient;
    }

    public void setIpEmailRecipient(String ipEmailRecipient) {
        this.ipEmailRecipient = ipEmailRecipient;
    }

    public String getShopEmailRecipient() {
        return shopEmailRecipient;
    }

    public void setShopEmailRecipient(String shopEmailRecipient) {
        this.shopEmailRecipient = shopEmailRecipient;
    }

    public String getCommentsText() {
        return commentsText;
    }

    public void setCommentsText(String commentsText) {
        this.commentsText = commentsText;
    }

    public boolean isCommentsUpdated() {
        return commentsUpdated;
    }

    public void setCommentsUpdated(boolean commentsUpdated) {
        this.commentsUpdated = commentsUpdated;
    }
}
