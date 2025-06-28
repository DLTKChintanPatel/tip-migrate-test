// LINT_TAG 42D279F3325924C1D8095FAAE93FBB603F565C21605FE20D59D13DB3704F69C4
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import java.math.BigDecimal;
import java.util.List;

/**
 *
 * @author lgh
 */
public class DefectDTO {
    private String critCode;
    private Long critSN;
    private String critType;
    private String defectCode;
    private BigDecimal failQty;
    private String instructions;
    private String defectLocation;
    private String remarks;
    private String measurementText;
    private String loginId;
    private String modLinkFrom;
    private long modLinkSn;
    private List<String> serials;
    private String componentPart;
    private String componentSerial;
    private String refDesignator;
    private long attachmentGrp;
    public String getCritCode() {
        return critCode;
    }
    public void setCritCode(String critCode) {
        this.critCode = critCode;
    }
    public Long getCritSN() {
        return critSN;
    }
    public void setCritSN(Long critSN) {
        this.critSN = critSN;
    }
    public String getCritType() {
        return critType;
    }
    public void setCritType(String critType) {
        this.critType = critType;
    }

    public String getDefectCode() {
        return defectCode;
    }

    public void setDefectCode(String defectCode) {
        this.defectCode = defectCode;
    }

    public BigDecimal getFailQty() {
        return failQty;
    }

    public void setFailQty(BigDecimal failQty) {
        this.failQty = failQty;
    }

    public String getInstructions() {
        return instructions;
    }

    public void setInstructions(String instructions) {
        this.instructions = instructions;
    }

    public String getDefectLocation() {
        return defectLocation;
    }

    public void setDefectLocation(String defectLocation) {
        this.defectLocation = defectLocation;
    }

    public String getRemarks() {
        return remarks;
    }

    public void setRemarks(String remarks) {
        this.remarks = remarks;
    }

    public String getMeasurementText() {
        return measurementText;
    }

    public void setMeasurementText(String measurementText) {
        this.measurementText = measurementText;
    }

    public List<String> getSerials() {
        return serials;
    }

    public void setSerials(List<String> serials) {
        this.serials = serials;
    }

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public String getModLinkFrom() {
        return modLinkFrom;
    }

    public void setModLinkFrom(String modLinkFrom) {
        this.modLinkFrom = modLinkFrom;
    }

    public long getModLinkSn() {
        return modLinkSn;
    }

    public void setModLinkSn(long modLinkSn) {
        this.modLinkSn = modLinkSn;
    }

    public String getComponentPart(){
        return componentPart;
    }

    public void setComponentPart(String componentPart){
        this.componentPart = componentPart;
    }

    public String getComponentSerial(){
        return componentSerial;
    }

    public void setComponentSerial(String componentSerial){
        this.componentSerial = componentSerial;
    }

    public String getRefDesignator(){
        return refDesignator;
    }

    public void setRefDesignator(String refDesignator){
        this.refDesignator = refDesignator;
    }

    public long getAttachmentGrp() {
        return attachmentGrp;
    }

    public void setAttachmentGrp(long attachmentGrp) {
        this.attachmentGrp = attachmentGrp;
    }
}
