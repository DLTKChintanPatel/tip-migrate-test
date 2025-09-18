// LINT_TAG 759FA3DD71606615C57C0E871070D6A299BED99FC95E7C5853995C7612CA737D
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.annotation.JsonIgnore;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class ReceivingInspectionPurchasingDetailReportDTO extends BaseDTO {
    private BigDecimal risn;
    private String businessUnit;
    private String clauseCode;
    private BigDecimal clauseMtsn;
    private BigDecimal attachmentGrp;
    private BigDecimal riReceiverClausePk;
    private String origBusinessUnit;
    private String clauseDesc;
    private String clauseNotes;
    private  List<ReceivingInspectionAttachmentReportDTO> attlist= new ArrayList<>();
    @JsonIgnore
    private List<MemoTextForReportDTO> clauseNotesContent;

    public ReceivingInspectionPurchasingDetailReportDTO() {}

    public ReceivingInspectionPurchasingDetailReportDTO(Object[] element) {
        this.risn = (BigDecimal) element[0];
        this.businessUnit = (String) element[1];
        this.clauseCode = (String) element[2];
        this.clauseMtsn = (BigDecimal) element[3];
        this.attachmentGrp = (BigDecimal) element[4];
        this.riReceiverClausePk = (BigDecimal) element[5];
        this.origBusinessUnit = (String) element[6];
        this.clauseDesc = (String) element[7];
    }

    public BigDecimal getRisn() {
        return risn;
    }

    public void setRisn(BigDecimal risn) {
        this.risn = risn;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getClauseCode() {
        return clauseCode;
    }

    public void setClauseCode(String clauseCode) {
        this.clauseCode = clauseCode;
    }

    public BigDecimal getClauseMtsn() {
        return clauseMtsn;
    }

    public void setClauseMtsn(BigDecimal clauseMtsn) {
        this.clauseMtsn = clauseMtsn;
    }

    public BigDecimal getAttachmentGrp() {
        return attachmentGrp;
    }

    public void setAttachmentGrp(BigDecimal attachmentGrp) {
        this.attachmentGrp = attachmentGrp;
    }

    public BigDecimal getRiReceiverClausePk() {
        return riReceiverClausePk;
    }

    public void setRiReceiverClausePk(BigDecimal riReceiverClausePk) {
        this.riReceiverClausePk = riReceiverClausePk;
    }

    public String getOrigBusinessUnit() {
        return origBusinessUnit;
    }

    public void setOrigBusinessUnit(String origBusinessUnit) {
        this.origBusinessUnit = origBusinessUnit;
    }

    public String getClauseDesc() {
        return clauseDesc;
    }

    public void setClauseDesc(String clauseDesc) {
        this.clauseDesc = clauseDesc;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }

    public List<ReceivingInspectionAttachmentReportDTO> getAttlist() {
        return attlist;
    }

    public void setAttlist(List<ReceivingInspectionAttachmentReportDTO> attlist) {
        this.attlist = attlist;
    }

    public String getClauseNotes() {
        return clauseNotes;
    }

    public void setClauseNotes(String clauseNotes) {
        this.clauseNotes = clauseNotes;
    }

    public List<MemoTextForReportDTO> getClauseNotesContent() {
        return clauseNotesContent;
    }

    public void setClauseNotesContent(List<MemoTextForReportDTO> clauseNotesContent) {
        this.clauseNotesContent = clauseNotesContent;
    }
}
