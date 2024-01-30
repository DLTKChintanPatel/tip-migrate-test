// LINT_TAG 80E8A0F1ED4B5ED1CF789EDED011C5A47D3A6763A420190EE84C187D2082B826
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
import java.util.ArrayList;
import java.util.Date;
import java.util.List;

/**
 *
 * @author rs
 */
public class TcBOMUpperQueryRequestDTO extends BaseRequestDTO{
    private String ulPartNumber;
    private String ulPartRevision;
    private String ulRevisedBy;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date ulDateRevised;
    private Long ulBomRevision;
    private String ulAlternate;
    private String ulHostOrg;
    private String ulWorkOrder;
    private String ulBomConfigId;
    private String ulPartCriticalityCode;
    private String ulPlanner;
    private String ulExternallyManaged;
    
    private String llPartNumber;
    private String llPartCriticalityCode;
    private String llplanner;
    private String llTraceBySerialNumber;
    private String llTraceByHeatCode;
    private String llTraceByDateCode;
    private String llTraceByLotCode;
    private String llTraceByTraceCode;
    private String llTraceByReceiverNumber;
    private String llTraceByWorkOrder;
    private String llTraceByUid;
    private List<String> llSoftwareType = new ArrayList<>();
    private List<String> llItemType = new ArrayList<>();
    private String llPhantomNextAssembly;
    private String llEcpNumber;
    private String llExternallyManaged;
    private Long stepOrder;
    private Long cureStepOrder;
    private Boolean active;
    private boolean allowMaxRecordsLimit;

    public Boolean getActive() {
        return active;
    }

    public void setActive(Boolean active) {
        this.active = active;
    }

    public List<String> getLlItemType() {
        return llItemType;
    }

    public void setLlItemType(List<String> llItemType) {
        this.llItemType = llItemType;
    }

    public List<String> getLlSoftwareType() {
        return llSoftwareType;
    }

    public void setLlSoftwareType(List<String> llSoftwareType) {
        this.llSoftwareType = llSoftwareType;
    }

    public String getUlPartNumber() {
        return ulPartNumber;
    }

    public void setUlPartNumber(String ulPartNumber) {
        this.ulPartNumber = ulPartNumber;
    }

    public String getUlPartRevision() {
        return ulPartRevision;
    }

    public void setUlPartRevision(String ulPartRevision) {
        this.ulPartRevision = ulPartRevision;
    }

    public String getUlRevisedBy() {
        return ulRevisedBy;
    }

    public void setUlRevisedBy(String ulRevisedBy) {
        this.ulRevisedBy = ulRevisedBy;
    }

    public Date getUlDateRevised() {
        return ulDateRevised;
    }

    public void setUlDateRevised(Date ulDateRevised) {
        this.ulDateRevised = ulDateRevised;
    }

    public Long getUlBomRevision() {
        return ulBomRevision;
    }

    public void setUlBomRevision(Long ulBomRevision) {
        this.ulBomRevision = ulBomRevision;
    }

    public String getUlAlternate() {
        return ulAlternate;
    }

    public void setUlAlternate(String ulAlternate) {
        this.ulAlternate = ulAlternate;
    }

    public String getUlHostOrg() {
        return ulHostOrg;
    }

    public void setUlHostOrg(String ulHostOrg) {
        this.ulHostOrg = ulHostOrg;
    }

    public String getUlWorkOrder() {
        return ulWorkOrder;
    }

    public void setUlWorkOrder(String ulWorkOrder) {
        this.ulWorkOrder = ulWorkOrder;
    }

    public String getUlBomConfigId() {
        return ulBomConfigId;
    }

    public void setUlBomConfigId(String ulBomConfigId) {
        this.ulBomConfigId = ulBomConfigId;
    }

    public String getUlPartCriticalityCode() {
        return ulPartCriticalityCode;
    }

    public void setUlPartCriticalityCode(String ulPartCriticalityCode) {
        this.ulPartCriticalityCode = ulPartCriticalityCode;
    }

    public String getUlPlanner() {
        return ulPlanner;
    }

    public void setUlPlanner(String ulPlanner) {
        this.ulPlanner = ulPlanner;
    }

    public String getUlExternallyManaged() {
        return ulExternallyManaged;
    }

    public void setUlExternallyManaged(String ulExternallyManaged) {
        this.ulExternallyManaged = ulExternallyManaged;
    }

    public String getLlPartNumber() {
        return llPartNumber;
    }

    public void setLlPartNumber(String llPartNumber) {
        this.llPartNumber = llPartNumber;
    }

    public String getLlPartCriticalityCode() {
        return llPartCriticalityCode;
    }

    public void setLlPartCriticalityCode(String llPartCriticalityCode) {
        this.llPartCriticalityCode = llPartCriticalityCode;
    }

    public String getLlplanner() {
        return llplanner;
    }

    public void setLlplanner(String llplanner) {
        this.llplanner = llplanner;
    }

    public String getLlTraceBySerialNumber() {
        return llTraceBySerialNumber;
    }

    public void setLlTraceBySerialNumber(String llTraceBySerialNumber) {
        this.llTraceBySerialNumber = llTraceBySerialNumber;
    }

    public String getLlTraceByHeatCode() {
        return llTraceByHeatCode;
    }

    public void setLlTraceByHeatCode(String llTraceByHeatCode) {
        this.llTraceByHeatCode = llTraceByHeatCode;
    }

    public String getLlTraceByDateCode() {
        return llTraceByDateCode;
    }

    public void setLlTraceByDateCode(String llTraceByDateCode) {
        this.llTraceByDateCode = llTraceByDateCode;
    }

    public String getLlTraceByLotCode() {
        return llTraceByLotCode;
    }

    public void setLlTraceByLotCode(String llTraceByLotCode) {
        this.llTraceByLotCode = llTraceByLotCode;
    }

    public String getLlTraceByTraceCode() {
        return llTraceByTraceCode;
    }

    public void setLlTraceByTraceCode(String llTraceByTraceCode) {
        this.llTraceByTraceCode = llTraceByTraceCode;
    }

    public String getLlTraceByReceiverNumber() {
        return llTraceByReceiverNumber;
    }

    public void setLlTraceByReceiverNumber(String llTraceByReceiverNumber) {
        this.llTraceByReceiverNumber = llTraceByReceiverNumber;
    }

    public String getLlTraceByWorkOrder() {
        return llTraceByWorkOrder;
    }

    public void setLlTraceByWorkOrder(String llTraceByWorkOrder) {
        this.llTraceByWorkOrder = llTraceByWorkOrder;
    }

    public String getLlTraceByUid() {
        return llTraceByUid;
    }

    public void setLlTraceByUid(String llTraceByUid) {
        this.llTraceByUid = llTraceByUid;
    }

    public String getLlPhantomNextAssembly() {
        return llPhantomNextAssembly;
    }

    public void setLlPhantomNextAssembly(String llPhantomNextAssembly) {
        this.llPhantomNextAssembly = llPhantomNextAssembly;
    }

    public String getLlEcpNumber() {
        return llEcpNumber;
    }

    public void setLlEcpNumber(String llEcpNumber) {
        this.llEcpNumber = llEcpNumber;
    }

    public String getLlExternallyManaged() {
        return llExternallyManaged;
    }

    public void setLlExternallyManaged(String llExternallyManaged) {
        this.llExternallyManaged = llExternallyManaged;
    }

    public Long getStepOrder() {
        return stepOrder;
    }

    public void setStepOrder(Long stepOrder) {
        this.stepOrder = stepOrder;
    }

    public Long getCureStepOrder() {
        return cureStepOrder;
    }

    public void setCureStepOrder(Long cureStepOrder) {
        this.cureStepOrder = cureStepOrder;
    }

    public boolean isAllowMaxRecordsLimit() {
        return allowMaxRecordsLimit;
    }

    public void setAllowMaxRecordsLimit(boolean allowMaxRecordsLimit) {
        this.allowMaxRecordsLimit = allowMaxRecordsLimit;
    }
}
