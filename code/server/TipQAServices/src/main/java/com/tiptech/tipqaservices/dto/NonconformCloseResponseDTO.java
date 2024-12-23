//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaservices.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.NCLetterDTO;
import com.tiptech.tipqadatamodel.dto.NCTypeDTO;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import java.math.BigDecimal;
import java.util.Date;
import java.util.List;

public class NonconformCloseResponseDTO extends BaseDTO{
    
    private String ncnumber;
    private long nonconformPk;
    private long ncsn;
    private String ncPn;
    private String ncPnDesc;    
    private String ncStatus;
    private String ncWhoResp;
    private String ncSummary;
    private String ncInspector;
    private BigDecimal ncQtyNc;
    private BigDecimal ncLotQty;
    private BigDecimal ncQtyInsp;
    private String operationCode;
    private Long stepOrder;
    private Long stepOrderSub;
    private String ncCommodity;
    private String ncPartCriticality;
    private String ncLocation;
    private String workOrder;
    private String ncFactoryCode;
    private String ncProgramcode;
    private String highestLetter;
    private String businessUnit;
    private String whoModified;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateModified;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date nextEscDate;
    private String lastEscLoginid;
    private long revision;
    private String taskPlanComplete;
    private String ncLotControlled;
    private Long escsn;
    private String ncDeptResp;
    private String modLinkFrom;
    private Long modLInkSN;
    private List<String> secApprGroups;   
    private List<NCLetterDTO> ncLineLetters;
    private NCTypeDTO ncType;
    private List<String> serialNumbers;
    private String allowEditDispTaskInstructions;
    private String allowTaskPlanWoSkill;
    private String allowDocumentCreation;
    private String alwReassign;
    private String allowProcWcl;
    private String holdOperationCode;//Added for issue 31427.
    private Long holdStepOrder;//Added for issue 31427.
    private Long holdStepOrderSub;//Added for issue 31427.
    private String reworkOperationCode;//Added for issue 31427.
    private Long reworkStepOrder;//Added for issue 31427.
    private Long reworkStepOrderSub;//Added for issue 31427.
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date ncDateCreat;
    private String ncDrawRev;

    public String getNcnumber() {
        return ncnumber;
    }

    public void setNcnumber(String ncnumber) {
        this.ncnumber = ncnumber;
    }

    public long getNonconformPk() {
        return nonconformPk;
    }

    public void setNonconformPk(long nonconformPk) {
        this.nonconformPk = nonconformPk;
    }

    public long getNcsn() {
        return ncsn;
    }

    public void setNcsn(long ncsn) {
        this.ncsn = ncsn;
    }

    public String getNcPn() {
        return ncPn;
    }

    public void setNcPn(String ncPn) {
        this.ncPn = ncPn;
    }

    public String getNcStatus() {
        return ncStatus;
    }

    public void setNcStatus(String ncStatus) {
        this.ncStatus = ncStatus;
    }

    public String getNcWhoResp() {
        return ncWhoResp;
    }

    public void setNcWhoResp(String ncWhoResp) {
        this.ncWhoResp = ncWhoResp;
    }

    public String getNcSummary() {
        return ncSummary;
    }

    public void setNcSummary(String ncSummary) {
        this.ncSummary = ncSummary;
    }

    public String getNcInspector() {
        return ncInspector;
    }

    public void setNcInspector(String ncInspector) {
        this.ncInspector = ncInspector;
    }

    public BigDecimal getNcQtyNc() {
        return ncQtyNc;
    }

    public void setNcQtyNc(BigDecimal ncQtyNc) {
        this.ncQtyNc = ncQtyNc;
    }

    public BigDecimal getNcLotQty() {
        return ncLotQty;
    }

    public void setNcLotQty(BigDecimal ncLotQty) {
        this.ncLotQty = ncLotQty;
    }

    public BigDecimal getNcQtyInsp() {
        return ncQtyInsp;
    }

    public void setNcQtyInsp(BigDecimal ncQtyInsp) {
        this.ncQtyInsp = ncQtyInsp;
    }

    public String getOperationCode() {
        return operationCode;
    }

    public void setOperationCode(String operationCode) {
        this.operationCode = operationCode;
    }

    public Long getStepOrder() {
        return stepOrder;
    }

    public void setStepOrder(Long stepOrder) {
        this.stepOrder = stepOrder;
    }

    public Long getStepOrderSub() {
        return stepOrderSub;
    }

    public void setStepOrderSub(Long stepOrderSub) {
        this.stepOrderSub = stepOrderSub;
    }

    public String getNcCommodity() {
        return ncCommodity;
    }

    public void setNcCommodity(String ncCommodity) {
        this.ncCommodity = ncCommodity;
    }

    public String getNcPartCriticality() {
        return ncPartCriticality;
    }

    public void setNcPartCriticality(String ncPartCriticality) {
        this.ncPartCriticality = ncPartCriticality;
    }

    public String getNcLocation() {
        return ncLocation;
    }

    public void setNcLocation(String ncLocation) {
        this.ncLocation = ncLocation;
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public String getNcFactoryCode() {
        return ncFactoryCode;
    }

    public void setNcFactoryCode(String ncFactoryCode) {
        this.ncFactoryCode = ncFactoryCode;
    }

    public String getNcProgramcode() {
        return ncProgramcode;
    }

    public void setNcProgramcode(String ncProgramcode) {
        this.ncProgramcode = ncProgramcode;
    }

    public String getHighestLetter() {
        return highestLetter;
    }

    public void setHighestLetter(String highestLetter) {
        this.highestLetter = highestLetter;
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

    public Date getNextEscDate() {
        return nextEscDate;
    }

    public void setNextEscDate(Date nextEscDate) {
        this.nextEscDate = nextEscDate;
    }

    public String getLastEscLoginid() {
        return lastEscLoginid;
    }

    public void setLastEscLoginid(String lastEscLoginid) {
        this.lastEscLoginid = lastEscLoginid;
    }

    public long getRevision() {
        return revision;
    }

    public void setRevision(long revision) {
        this.revision = revision;
    }

    public String getTaskPlanComplete() {
        return taskPlanComplete;
    }

    public void setTaskPlanComplete(String taskPlanComplete) {
        this.taskPlanComplete = taskPlanComplete;
    }

    public String getNcLotControlled() {
        return ncLotControlled;
    }

    public void setNcLotControlled(String ncLotControlled) {
        this.ncLotControlled = ncLotControlled;
    }

    public Long getEscsn() {
        return escsn;
    }

    public void setEscsn(Long escsn) {
        this.escsn = escsn;
    }

    public String getNcDeptResp() {
        return ncDeptResp;
    }

    public void setNcDeptResp(String ncDeptResp) {
        this.ncDeptResp = ncDeptResp;
    }

    public String getModLinkFrom() {
        return modLinkFrom;
    }

    public void setModLinkFrom(String modLinkFrom) {
        this.modLinkFrom = modLinkFrom;
    }

    public Long getModLInkSN() {
        return modLInkSN;
    }

    public void setModLInkSN(Long modLInkSN) {
        this.modLInkSN = modLInkSN;
    }

    public List<String> getSecApprGroups() {
        return secApprGroups;
    }

    public void setSecApprGroups(List<String> secApprGroups) {
        this.secApprGroups = secApprGroups;
    }

    public List<NCLetterDTO> getNcLineLetters() {
        return ncLineLetters;
    }

    public void setNcLineLetters(List<NCLetterDTO> ncLineLetters) {
        this.ncLineLetters = ncLineLetters;
    }

    public NCTypeDTO getNcType() {
        return ncType;
    }

    public void setNcType(NCTypeDTO ncType) {
        this.ncType = ncType;
    }

    public List<String> getSerialNumbers() {
        return serialNumbers;
    }

    public void setSerialNumbers(List<String> serialNumbers) {
        this.serialNumbers = serialNumbers;
    }

    public String getAllowEditDispTaskInstructions() {
        return allowEditDispTaskInstructions;
    }

    public void setAllowEditDispTaskInstructions(String allowEditDispTaskInstructions) {
        this.allowEditDispTaskInstructions = allowEditDispTaskInstructions;
    }

    public String getAllowTaskPlanWoSkill() {
        return allowTaskPlanWoSkill;
    }
    public void setAllowTaskPlanWoSkill(String allowTaskPlanWoSkill) {
        this.allowTaskPlanWoSkill = allowTaskPlanWoSkill;
    }

    public String getAllowDocumentCreation() {
        return allowDocumentCreation;
    }

    public void setAllowDocumentCreation(String allowDocumentCreation) {
        this.allowDocumentCreation = allowDocumentCreation;
    }

    public String getAlwReassign() {
        return alwReassign;
    }

    public void setAlwReassign(String alwReassign) {
        this.alwReassign = alwReassign;
    }

    public String getAllowProcWcl() {
        return allowProcWcl;
    }

    public void setAllowProcWcl(String allowProcWcl) {
        this.allowProcWcl = allowProcWcl;
    }
    public String getHoldOperationCode() {
        return holdOperationCode;
    }

    public void setHoldOperationCode(String holdOperationCode) {
        this.holdOperationCode = holdOperationCode;
    }
    public Long getHoldStepOrder() {
        return holdStepOrder;
    }
    public void setHoldStepOrder(Long holdStepOrder) {
        this.holdStepOrder = holdStepOrder;
    }
    public Long getHoldStepOrderSub() {
        return holdStepOrderSub;
    }
    public void setHoldStepOrderSub(Long holdStepOrderSub) {
        this.holdStepOrderSub = holdStepOrderSub;
    }

    public String getReworkOperationCode() {
        return reworkOperationCode;
    }

    public void setReworkOperationCode(String reworkOperationCode) {
        this.reworkOperationCode = reworkOperationCode;
    }

    public Long getReworkStepOrder() {
        return reworkStepOrder;
    }

    public void setReworkStepOrder(Long reworkStepOrder) {
        this.reworkStepOrder = reworkStepOrder;
    }

    public Long getReworkStepOrderSub() {
        return reworkStepOrderSub;
    }

    public void setReworkStepOrderSub(Long reworkStepOrderSub) {
        this.reworkStepOrderSub = reworkStepOrderSub;
    }

    public String getNcPnDesc() {
        return ncPnDesc;
    }

    public void setNcPnDesc(String ncPnDesc) {
        this.ncPnDesc = ncPnDesc;
    }

    public Date getNcDateCreat() {
        return ncDateCreat;
    }

    public void setNcDateCreat(Date ncDateCreat) {
        this.ncDateCreat = ncDateCreat;
    }

    public String getNcDrawRev() {
        return ncDrawRev;
    }

    public void setNcDrawRev(String ncDrawRev) {
        this.ncDrawRev = ncDrawRev;
    }
}
