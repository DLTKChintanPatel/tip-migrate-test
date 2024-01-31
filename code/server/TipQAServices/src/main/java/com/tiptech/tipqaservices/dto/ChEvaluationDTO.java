// LINT_TAG FC8F89D6C34EB4B4FF1B607A243016555C744047E8747E2AB0403DF19716057C
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.math.BigDecimal;
import java.util.Date;


public class ChEvaluationDTO {
    
    //common
    private long chsn;
    private String businessUnit;
    private String whoModified;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using=UTCDateDeserializer.class)
    private Date dateModified;
    private long revision;
    private String chLetter;
    
    //ChEvaluation
    private long chEvaluationPk;
    private String complaintValid;
    private String complaintCode;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateActualReturn;
    private Long ncsn;
    private Long evaluationMtsn;
    private long attachmentGrp;
    private String popupComplete;
    private String isTextRevised;
    private String isPopupRevised;
    private String isAttachmentRevised;
    private BigDecimal lineQty;
    private Long chLetterOrd;
    private String returnAuthNumber;
    private String rplSalesOrderNumber;
    private String isLetterDeleted;
    private String defectCode;
    private String commentsText;
    
    //ChEvaluationStd
    private long chEvaluationStdPk;
    private String costWorkType;

    // Other
    private String ncStatus;
    private String ncnumber;
    private Long casn;
    private boolean canRemoveCa;

    public long getChsn() {
        return chsn;
    }

    public void setChsn(long chsn) {
        this.chsn = chsn;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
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

    public long getRevision() {
        return revision;
    }

    public void setRevision(long revision) {
        this.revision = revision;
    }

    public String getChLetter() {
        return chLetter;
    }

    public void setChLetter(String chLetter) {
        this.chLetter = chLetter;
    }

    public long getChEvaluationPk() {
        return chEvaluationPk;
    }

    public void setChEvaluationPk(long chEvaluationPk) {
        this.chEvaluationPk = chEvaluationPk;
    }

    public String getComplaintValid() {
        return complaintValid;
    }

    public void setComplaintValid(String complaintValid) {
        this.complaintValid = complaintValid;
    }

    public String getComplaintCode() {
        return complaintCode;
    }

    public void setComplaintCode(String complaintCode) {
        this.complaintCode = complaintCode;
    }

    public Date getDateActualReturn() {
        return dateActualReturn;
    }

    public void setDateActualReturn(Date dateActualReturn) {
        this.dateActualReturn = dateActualReturn;
    }

    public Long getNcsn() {
        return ncsn;
    }

    public void setNcsn(Long ncsn) {
        this.ncsn = ncsn;
    }

    public Long getEvaluationMtsn() {
        return evaluationMtsn;
    }

    public void setEvaluationMtsn(Long evaluationMtsn) {
        this.evaluationMtsn = evaluationMtsn;
    }

    public long getAttachmentGrp() {
        return attachmentGrp;
    }

    public void setAttachmentGrp(long attachmentGrp) {
        this.attachmentGrp = attachmentGrp;
    }

    public String getPopupComplete() {
        return popupComplete;
    }

    public void setPopupComplete(String popupComplete) {
        this.popupComplete = popupComplete;
    }

    public String getIsTextRevised() {
        return isTextRevised;
    }

    public void setIsTextRevised(String isTextRevised) {
        this.isTextRevised = isTextRevised;
    }

    public String getIsPopupRevised() {
        return isPopupRevised;
    }

    public void setIsPopupRevised(String isPopupRevised) {
        this.isPopupRevised = isPopupRevised;
    }

    public String getIsAttachmentRevised() {
        return isAttachmentRevised;
    }

    public void setIsAttachmentRevised(String isAttachmentRevised) {
        this.isAttachmentRevised = isAttachmentRevised;
    }

    public BigDecimal getLineQty() {
        return lineQty;
    }

    public void setLineQty(BigDecimal lineQty) {
        this.lineQty = lineQty;
    }

    public Long getChLetterOrd() {
        return chLetterOrd;
    }

    public void setChLetterOrd(Long chLetterOrd) {
        this.chLetterOrd = chLetterOrd;
    }

    public String getReturnAuthNumber() {
        return returnAuthNumber;
    }

    public void setReturnAuthNumber(String returnAuthNumber) {
        this.returnAuthNumber = returnAuthNumber;
    }

    public String getRplSalesOrderNumber() {
        return rplSalesOrderNumber;
    }

    public void setRplSalesOrderNumber(String rplSalesOrderNumber) {
        this.rplSalesOrderNumber = rplSalesOrderNumber;
    }

    public String getIsLetterDeleted() {
        return isLetterDeleted;
    }

    public void setIsLetterDeleted(String isLetterDeleted) {
        this.isLetterDeleted = isLetterDeleted;
    }

    public String getDefectCode() {
        return defectCode;
    }

    public void setDefectCode(String defectCode) {
        this.defectCode = defectCode;
    }

    public String getCommentsText() {
        return commentsText;
    }

    public void setCommentsText(String commentsText) {
        this.commentsText = commentsText;
    }

    public long getChEvaluationStdPk() {
        return chEvaluationStdPk;
    }

    public void setChEvaluationStdPk(long chEvaluationStdPk) {
        this.chEvaluationStdPk = chEvaluationStdPk;
    }

    public String getCostWorkType() {
        return costWorkType;
    }

    public void setCostWorkType(String costWorkType) {
        this.costWorkType = costWorkType;
    }

    public String getNcStatus() {
        return ncStatus;
    }

    public void setNcStatus(String ncStatus) {
        this.ncStatus = ncStatus;
    }

    public String getNcnumber() {
        return ncnumber;
    }

    public void setNcnumber(String ncnumber) {
        this.ncnumber = ncnumber;
    }

    public Long getCasn() {
        return casn;
    }

    public void setCasn(Long casn) {
        this.casn = casn;
    }

    public boolean isCanRemoveCa() {
        return canRemoveCa;
    }

    public void setCanRemoveCa(boolean canRemoveCa) {
        this.canRemoveCa = canRemoveCa;
    }
}
