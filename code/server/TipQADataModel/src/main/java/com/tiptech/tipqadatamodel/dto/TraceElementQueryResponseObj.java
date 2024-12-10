// LINT_TAG 16741A5BAB9497D184418B7AB18FAAB67485BA24A99C2DFD2F0BDE7C6D99047A
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.domain.SnTransCurr;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import java.util.Date;

/**
 *
 * @author Dhaivat
 */
public class TraceElementQueryResponseObj extends SnTransCurr{
    private String itemType;
    private String woProject;
    private String woRoutingTempUsed;
    private Long woRoutingTempRev;
    private String woPlanner;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date woDateReleased;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date woDateCompSched;
    private String woStatus;
    private String woPriority;

    public TraceElementQueryResponseObj(Object[] element) {
        this.snsn = element[0] != null ? ((Number)element[0]).longValue() : 0;
        this.serialnum = (String) element[1];
        this.operator = (String) element[2];
        this.opdatetime = (Date) element[3];
        this.partNumber = (String) element[4];
        this.partRevision = (String) element[5];
        this.workOrder = (String) element[6];
        this.lastOperation = (String) element[7];
        this.passFail = (String) element[8];
        this.nextOperation = (String) element[9];
        this.RStatus = (String) element[10];
        this.ncsn = element[11] != null ? ((Number)element[11]).longValue() : null;
        this.businessUnit = (String) element[12];
        this.prevWorkOrder = (String) element[13];
        this.ncnumber = (String) element[14];
        this.ncLetter = (String) element[15];
        this.lineQty = element[16] != null ? ((Number)element[16]).longValue() : null;
        this.workCenter = (String) element[17];
        this.dateCode = (String) element[18];
        this.accepted = (String) element[19];
        this.dateCodeQuantity = element[20] != null ? ((Number)element[20]).longValue() : null;
        this.lotCode = (String) element[21];
        this.revision = element[22] != null ? ((Number)element[22]).longValue() : null;
        this.whoModified = (String) element[23];
        this.dateModified = (Date) element[24];
        this.storedUid = (String) element[25];
        this.rawUid = (String) element[26];
        this.concatenatedUid = (String) element[27];
        this.stepOrder = element[28] != null ? ((Number)element[28]).longValue() : null;
        this.heatCode = (String) element[29];
        this.fromHost = (String) element[30];
        this.hostMrpType = (String) element[31];
        this.hostOrganization = (String) element[32];
        this.hostLastImportDate = (Date) element[33];
        this.traceCode = (String) element[34];
        this.nextOperationStepOrder = element[35] != null ? ((Number)element[35]).longValue() : null;
        this.locateCode = (String) element[36];
        this.factoryCode = (String) element[37];
        this.stepOrderSub = element[38] != null ? ((Number)element[38]).longValue() : null;
        this.nextOperationStepOrderSub = element[39] != null ? ((Number)element[39]).longValue() : null;
        this.reworkStep = (String) element[40];
        this.uidConfirmed = (String) element[41];
        this.dateUidConfirmed = (Date) element[42];
        this.whoUidConfirmed = (String) element[43];
        this.opControlInspection = (String) element[44];
        this.opControlManufacturing = (String) element[45];
        this.opControlOsp = (String) element[46];
        this.snTransCurrPk = element[47] != null ? ((Number)element[47]).longValue() : 0;
        this.opcodeRevision = element[48] != null ? ((Number)element[48]).longValue() : 0;
//        String supervisor = (String) element[49];
//        long commentsMtsn = element[50] != null ? ((Number)element[50]).longValue() : 0;
//        long attachmentGrp = element[51] != null ? ((Number)element[51]).longValue() : 0;
        this.itemType = (String) element[52];
        this.woProject = (String) element[53];
        this.woRoutingTempUsed = (String) element[54];
        this.woRoutingTempRev = (element[55] != null ? ((Number)element[55]).longValue() : null);
        this.woPlanner = (String) element[56];
        this.woDateReleased = (Date) element[57];
        this.woDateCompSched = (Date) element[58];
        this.woStatus = (String) element[59];
        this.woPriority = (String) element[60];
        this.nextWorkCenter = (String) element[61];
    }
    
    

    public String getItemType() {
        return itemType;
    }

    public void setItemType(String itemType) {
        this.itemType = itemType;
    }

    public String getWoProject() {
        return woProject;
    }

    public void setWoProject(String woProject) {
        this.woProject = woProject;
    }

    public String getWoRoutingTempUsed() {
        return woRoutingTempUsed;
    }

    public void setWoRoutingTempUsed(String woRoutingTempUsed) {
        this.woRoutingTempUsed = woRoutingTempUsed;
    }

    public Long getWoRoutingTempRev() {
        return woRoutingTempRev;
    }

    public void setWoRoutingTempRev(Long woRoutingTempRev) {
        this.woRoutingTempRev = woRoutingTempRev;
    }

    public String getWoPlanner() {
        return woPlanner;
    }

    public void setWoPlanner(String woPlanner) {
        this.woPlanner = woPlanner;
    }

    public String getWoStatus() {
        return woStatus;
    }

    public void setWoStatus(String woStatus) {
        this.woStatus = woStatus;
    }



    public Date getWoDateReleased() {
        return woDateReleased;
    }

    public void setWoDateReleased(Date woDateReleased) {
        this.woDateReleased = woDateReleased;
    }

    public Date getWoDateCompSched() {
        return woDateCompSched;
    }

    public void setWoDateCompSched(Date woDateCompSched) {
        this.woDateCompSched = woDateCompSched;
    }

    public String getWoPriority() {
        return woPriority;
    }

    public void setWoPriority(String woPriority) {
        this.woPriority = woPriority;
    }
    
    
}
