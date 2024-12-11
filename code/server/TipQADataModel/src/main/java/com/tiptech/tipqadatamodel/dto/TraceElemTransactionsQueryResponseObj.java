// LINT_TAG 9DE70E972512A11A40B25F41B872787446882011DFE2E971CAEDD27CB7122889
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.domain.SnTransHist;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;

import java.math.BigDecimal;
import java.util.Date;

/**
 *
 * @author Dhaivat
 */
public class TraceElemTransactionsQueryResponseObj extends SnTransHist{
    private String project;
    private String tempCodeUsed;
    private Long tempCodeRev;
    private String planner;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date jobDate;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date schCompleteDate;
    private String itemType;
    private String genNcnumber;
    private String priority;
    private String workOrderStatus;
    private String groupNumber;
    private Long operationStepSn;

    public TraceElemTransactionsQueryResponseObj(Object[] element) {
        this.serialnum = (String) element[0];
        this.partNumber = (String) element[1];
        this.operation = (String) element[2];
        this.opdatetime = (Date) element[3];
        this.operator = (String) element[4];
        this.defectnum = (String) element[5];
        this.component = (String) element[6];
        this.designate = (String) element[7];
        this.compvend = (String) element[8];
        this.transHistMtsn = element[9] != null? ((Number)element[9]).longValue() : null;
        this.operresp = (String) element[10];
        this.queTimeHrs = element[11] != null? ((Number)element[11]).longValue() : null;
        this.retestInsp = (String) element[12];
        this.defectQty = element[13] != null? ((Number)element[13]).longValue() : null;
        this.ncsn = element[14] != null? ((Number)element[14]).longValue() : null;
        this.snsn = element[15] != null? ((Number)element[15]).longValue() : null;
        this.failureSn = element[16] != null? ((Number)element[16]).longValue() : null;
        this.failureGrouping = element[17] != null? ((Number)element[17]).longValue() : null;
        this.failureParent = element[18] != null? ((Number)element[18]).longValue() : null;
        this.essSetNumber = element[19] != null? ((Number)element[19]).longValue() : null;
        this.essSetPosition = element[20] != null? ((Number)element[20]).longValue() : null;
        this.essOccuranceNum = element[21] != null? ((Number)element[21]).longValue() : null;
        this.essSessionSn = element[22] != null? ((Number)element[22]).longValue() : null;
        this.essTestdate = (Date) element[23];
        this.dpmCounted = (String) element[24];
        this.attachmentGrp = element[25] != null? ((Number)element[25]).longValue() : 0;
        this.defectPopupSn = element[26] != null? ((Number)element[26]).longValue() : 0;
        this.businessUnit = (String) element[27];
        this.partRev = (String) element[28];
        this.RStatus = (String) element[29];
        this.workOrder = (String) element[30];
        this.prevWorkOrder = (String) element[31];
        this.ncnumber = (String) element[32];
        this.ncLetter = (String) element[33];
        this.lineQty =  element[34] != null? ((Number)element[34]).longValue() : 0;
        this.workCenter = (String) element[35];
        this.dateCode = (String) element[36];
        this.accepted = (String) element[37];
        this.dateCodeQuantity = element[38] != null? ((Number)element[38]).longValue() : null;
        this.lotCode = (String) element[39];
        this.revision = element[40] != null? ((Number)element[40]).longValue() : 0;
        this.whoModified = (String) element[41];
        this.dateModified = (Date) element[42];
        this.isTextRevised = (String) element[43];
        this.isAttachmentRevised = (String) element[44];
        this.snPopupType = (String) element[45];
        this.customPopRevision = element[46] != null? ((Number)element[46]).longValue() : 0;
        this.storedUid = (String) element[47];
        this.rawUid = (String) element[48];
        this.concatenatedUid = (String) element[49];
        this.stepOrder = element[50] != null? ((Number)element[50]).longValue() : null;
        this.heatCode = (String) element[51];
        this.siteCode = (String) element[52];
        this.fromHost = (String) element[53];
        this.hostMrpType = (String) element[54];
        this.hostOrganization = (String) element[55];
        this.hostLastImportDate = (Date) element[56];
        this.traceCode = (String) element[57];
        this.nextOperationStepOrder = element[58] != null? ((Number)element[58]).longValue() : null;
        this.locateCode = (String) element[59];
        this.factoryCode = (String) element[60];
        this.nextOperation = (String) element[61];
        this.inspectPartRevision = (String) element[62];
        this.stepOrderSub = element[63] != null? ((Number)element[63]).longValue() : null;
        this.nextOperationStepOrderSub = element[64] != null? ((Number)element[64]).longValue() : null;
        this.reworkStep = (String) element[65];
        this.uidConfirmed = (String) element[66];
        this.dateUidConfirmed = (Date) element[67];
        this.whoUidConfirmed = (String) element[68];
        this.opControlInspection = (String) element[69];
        this.opControlManufacturing = (String) element[70];
        this.opControlOsp = (String) element[71];
        this.snTransHistPk = element[72] != null? ((Number)element[72]).longValue() : 0;
        this.opcodeRevision = element[73] != null? ((Number)element[73]).longValue() : 0;
        this.overrideBy = (String) element[74];
        this.overrideMtsn = element[75] != null? ((Number)element[75]).longValue() : null;
        this.overrideAttachmentGrp = element[76] != null? ((Number)element[76]).longValue() : null;
        this.workShift = (String) element[77];
        this.project = (String) element[78];
        this.tempCodeUsed = (String) element[79];
        this.tempCodeRev = element[80] != null? ((Number)element[80]).longValue() : null;
        this.planner = (String) element[81];
        this.jobDate = (Date) element[82];
        this.schCompleteDate = (Date) element[83];
        this.workOrderStatus = (String) element[84];
        this.itemType = (String) element[85];
        this.ncnumber = (String) element[86];
        this.priority = (String) element[87];
        this.groupNumber = (String) element[88];
        this.operationStepSn = element[89] != null ? ((BigDecimal) element[89]).longValue() : null;
        this.isCommentRevised = "F";
        this.nextWorkCenter = (String) element[90];
    }

    public Long getOperationStepSn() {
        return operationStepSn;
    }

    public void setOperationStepSn(Long operationStepSn) {
        this.operationStepSn = operationStepSn;
    }

    public String getProject() {
        return project;
    }

    public void setProject(String project) {
        this.project = project;
    }

    public String getTempCodeUsed() {
        return tempCodeUsed;
    }

    public void setTempCodeUsed(String tempCodeUsed) {
        this.tempCodeUsed = tempCodeUsed;
    }

    public Long getTempCodeRev() {
        return tempCodeRev;
    }

    public void setTempCodeRev(Long tempCodeRev) {
        this.tempCodeRev = tempCodeRev;
    }



    public String getPlanner() {
        return planner;
    }

    public void setPlanner(String planner) {
        this.planner = planner;
    }

    public Date getJobDate() {
        return jobDate;
    }

    public void setJobDate(Date jobDate) {
        this.jobDate = jobDate;
    }

    public Date getSchCompleteDate() {
        return schCompleteDate;
    }

    public void setSchCompleteDate(Date schCompleteDate) {
        this.schCompleteDate = schCompleteDate;
    }

    public String getItemType() {
        return itemType;
    }

    public void setItemType(String itemType) {
        this.itemType = itemType;
    }

    public String getGenNcnumber() {
        return genNcnumber;
    }

    public void setGenNcnumber(String genNcnumber) {
        this.genNcnumber = genNcnumber;
    }

    public String getPriority() {
        return priority;
    }

    public void setPriority(String priority) {
        this.priority = priority;
    }

    public String getWorkOrderStatus() {
        return workOrderStatus;
    }

    public void setWorkOrderStatus(String workOrderStatus) {
        this.workOrderStatus = workOrderStatus;
    }

    public String getGroupNumber() {
        return groupNumber;
    }

    public void setGroupNumber(String groupNumber) {
        this.groupNumber = groupNumber;
    }




}
