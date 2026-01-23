// LINT_TAG 204A6B2F5F5B6F112234525999C311533B1AE6B276B557A1FEC623FA30B2303
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GOperationStatus;
import com.tiptech.tipqadatamodel.domain.GSkillsToEmp;
import com.tiptech.tipqadatamodel.domain.GWorkOrders;
import com.tiptech.tipqadatamodel.domain.IpCritRequiredTools;
import com.tiptech.tipqadatamodel.domain.IpPwadmin;
import com.tiptech.tipqadatamodel.domain.IpSetup;
import com.tiptech.tipqadatamodel.domain.IpSkipLot;
import com.tiptech.tipqadatamodel.domain.IpType;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.IPInspectRecord;
import com.tiptech.tipqadatamodel.dto.InspectionCriteriaDTO;
import com.tiptech.tipqadatamodel.dto.IpRecordToProcDTO;
import com.tiptech.tipqadatamodel.dto.IpToolUsageDTO;
import com.tiptech.tipqadatamodel.dto.LinkedNcDTO;
import com.tiptech.tipqadatamodel.dto.SerialDTO;
import com.tiptech.tipqadatamodel.dto.ipDuplicateDTO;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;

/**
 *
 * @author Paul
 */
public class IPInspectionResponseDTO extends BaseDTO {

    private IPInspectRecord ipRec;
    private List<SerialDTO> serialList;
    private List<String> processCodeList;
    private List<InspectionCriteriaDTO> specificCriteriaDTOList;
    private List<GOperationStatus> gOperationStatusList;
    private IpType ipTypeObj;
    private IpPwadmin ipPwadmin;
    private List<DefectCodeSubsetDTO> defectCodeList;
    private List<CauseCodeSubsetDTO> causeCodeList;
    private List<IpToolUsageDTO> ipToolUsageData;
    private IpSetup ipSetup;
    private List<GSkillsToEmp> gSkillsToEmpList;
    private List<LinkedNcDTO> linkedNcRecords;
    private List<String> userAcceptedWarnings;
    private ipDuplicateDTO duplicateWarning;
    private boolean isFromSfe;
    private Boolean isInitiating;
    private Boolean isFromIpMaintainance = false;
    private GWorkOrders workOrder;
    private boolean updateComment;
    private String traceableWarningMessage;
    private IpSkipLot ipSkipLotRecord;
    private String isFromIpMainSerial;
    private BigDecimal stepQty;

    //added for for grid of processCode's
    private List<IpRecordToProcDTO> processCodeRel;

    // used if we shouldn't repeat faiComplete items
    private Long faiIpsn;

    private List<IpCritRequiredTools> critRequiredTools;
    private boolean autoCreateIp;

    private String editClosedComment;

    public IPInspectionResponseDTO () {
        gOperationStatusList = new ArrayList<>();
        serialList = new ArrayList<>();
        processCodeList = new ArrayList<>();
        specificCriteriaDTOList = new ArrayList<>();
        userAcceptedWarnings = new ArrayList<>();
        linkedNcRecords = new ArrayList<>();
        critRequiredTools = new ArrayList<>();
    }

    public void setCritRequiredTools(List<IpCritRequiredTools> critRequiredTools) {
        this.critRequiredTools = critRequiredTools;
    }

    public List<IpCritRequiredTools> getCritRequiredTools() {
        return critRequiredTools;
    }

    public List<IpRecordToProcDTO> getProcessCodeRel() {
        return processCodeRel;
    }

    public void setProcessCodeRel(List<IpRecordToProcDTO> processCodeRel) {
        this.processCodeRel = processCodeRel;
    }


    public boolean isIsFromSfe() {
        return isFromSfe;
    }

    public void setIsFromSfe(boolean isFromSfe) {
        this.isFromSfe = isFromSfe;
    }

    public IPInspectRecord getIpRec () {
        return ipRec;
    }

    public void setIpRec ( IPInspectRecord ipRec ) {
        this.ipRec = ipRec;
    }

    public List<SerialDTO> getSerialList () {
        return serialList;
    }

    public void setSerialList ( List<SerialDTO> serialList ) {
        this.serialList = serialList;
    }

    public List<String> getProcessCodeList () {
        return processCodeList;
    }

    public void setProcessCodeList ( List<String> processCodeList ) {
        this.processCodeList = processCodeList;
    }

    public List<InspectionCriteriaDTO> getSpecificCriteriaDTOList () {
        return specificCriteriaDTOList;
    }

    public void setSpecificCriteriaDTOList ( List<InspectionCriteriaDTO> specificCriteriaDTOList ) {
        this.specificCriteriaDTOList = specificCriteriaDTOList;
    }

    public List<GOperationStatus> getgOperationStatusList () {
        return gOperationStatusList;
    }

    public void setgOperationStatusList ( List<GOperationStatus> gOperationStatusList ) {
        this.gOperationStatusList = gOperationStatusList;
    }

    public IpType getIpTypeObj () {
        return ipTypeObj;
    }

    public void setIpTypeObj ( IpType ipTypeObj ) {
        this.ipTypeObj = ipTypeObj;
    }

    public IpPwadmin getIpPwadmin () {
        return ipPwadmin;
    }

    public void setIpPwadmin ( IpPwadmin ipPwadmin ) {
        this.ipPwadmin = ipPwadmin;
    }

    public List<DefectCodeSubsetDTO> getDefectCodeList() {
        return defectCodeList;
    }

    public void setDefectCodeList(List<DefectCodeSubsetDTO> defectCodeList) {
        this.defectCodeList = defectCodeList;
    }

    public List<CauseCodeSubsetDTO> getCauseCodeList() {
        return causeCodeList;
    }

    public void setCauseCodeList(List<CauseCodeSubsetDTO> causeCodeList) {
        this.causeCodeList = causeCodeList;
    }

    public List<IpToolUsageDTO> getIpToolUsageData () {
        return ipToolUsageData;
    }

    public void setIpToolUsageData ( List<IpToolUsageDTO> ipToolUsageData ) {
        this.ipToolUsageData = ipToolUsageData;
    }

    public IpSetup getIpSetup () {
        return ipSetup;
    }

    public void setIpSetup ( IpSetup ipSetup ) {
        this.ipSetup = ipSetup;
    }

    public List<GSkillsToEmp> getgSkillsToEmpList () {
        return gSkillsToEmpList;
    }

    public void setgSkillsToEmpList ( List<GSkillsToEmp> gSkillsToEmpList ) {
        this.gSkillsToEmpList = gSkillsToEmpList;
    }

    public List<String> getUserAcceptedWarnings () {
        return userAcceptedWarnings;
    }

    public void setUserAcceptedWarnings ( List<String> userAcceptedWarnings ) {
        this.userAcceptedWarnings = userAcceptedWarnings;
    }

    public Long getFaiIpsn () {
        return faiIpsn;
    }

    public void setFaiIpsn ( Long faiIpsn ) {
        this.faiIpsn = faiIpsn;
    }

    public ipDuplicateDTO getDuplicateWarning() {
        return duplicateWarning;
    }

    public void setDuplicateWarning(ipDuplicateDTO duplicateWarning) {
        this.duplicateWarning = duplicateWarning;
    }

    public Boolean getIsInitiating() {
        return isInitiating;
    }

    public void setIsInitiating(Boolean isInitiating) {
        this.isInitiating = isInitiating;
    }

    public Boolean getIsFromIpMaintainance() {
        return isFromIpMaintainance;
    }

    public void setIsFromIpMaintainance(Boolean isFromIpMaintainance) {
        this.isFromIpMaintainance = isFromIpMaintainance;
    }

    public List<LinkedNcDTO> getLinkedNcRecords() {
        return linkedNcRecords;
    }

    public void setLinkedNcRecords(List<LinkedNcDTO> linkedNcRecords) {
        this.linkedNcRecords = linkedNcRecords;
    }

    public GWorkOrders getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(GWorkOrders workOrder) {
        this.workOrder = workOrder;
    }

    public boolean getUpdateComment() {
        return updateComment;
    }

    public void setUpdateComment(boolean updateComment) {
        this.updateComment = updateComment;
    }

    public String getTraceableWarningMessage() {
        return traceableWarningMessage;
    }

    public void setTraceableWarningMessage(String traceableWarningMessage) {
        this.traceableWarningMessage = traceableWarningMessage;
    }

    public IpSkipLot getIpSkipLotRecord() {
        return ipSkipLotRecord;
    }

    public void setIpSkipLotRecord(IpSkipLot ipSkipLotRecord) {
        this.ipSkipLotRecord = ipSkipLotRecord;
    }

    public boolean isAutoCreateIp() {
        return autoCreateIp;
    }

    public void setAutoCreateIp(boolean autoCreateIp) {
        this.autoCreateIp = autoCreateIp;
    }

    public String getIsFromIpMainSerial() {
        return isFromIpMainSerial;
    }

    public void setIsFromIpMainSerial(String isFromIpMainSerial) {
        this.isFromIpMainSerial = isFromIpMainSerial;
    }

    public String getEditClosedComment() {
        return editClosedComment;
    }

    public void setEditClosedComment(String editClosedComment) {
        this.editClosedComment = editClosedComment;
    }

 public BigDecimal getStepQty() {
        return stepQty;
    }

    public void setStepQty(BigDecimal stepQty) {
        this.stepQty = stepQty;
    }
}
