/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.domain.GItemMaster;
import com.tiptech.tipqadatamodel.domain.GOperationStatus;
import com.tiptech.tipqadatamodel.domain.GSkillsToEmp;
import com.tiptech.tipqadatamodel.domain.RiCommCrit;
import com.tiptech.tipqadatamodel.domain.RiCriteria;
import com.tiptech.tipqadatamodel.domain.RiPwadmin;
import com.tiptech.tipqadatamodel.domain.RiRecord;
import com.tiptech.tipqadatamodel.domain.RiSetup;
import com.tiptech.tipqadatamodel.dto.SourceInspectionCriteriaDTO;
import com.tiptech.tipqadatamodel.dto.SupplierStatusDTO;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;

/**
 *
 * @author Anand
 */
public class SiIdentificationResponseDTO extends UserLoginResponseDTO{
    
    private long risn;
    private GItemMaster siPartRecord;
    private RiRecord riRecord;
    private RiSetup riSetup;
    private String partGroup;
    private String commRefNum;
    private String partCriticalityCode;
    private String partDesc;
    private String factoryCode;
    private String supplier;
    private String inspStatus;
    private String fromHost;
    private String serializedFrmHst;
    private String isLotControlled;
    private Integer lotQty;
    private BigDecimal qtyMrb;
    private BigDecimal qtyAccepted;
    private String isSerialized;
    private String rStatus;
    private long attachmentGrp;
    private String reinspect;
    private String usedInZ14Samp;
    private String isKeyDataModified;
    private String checkedOut;
    private String copiedOffline;
    private String mrpStatus;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateInsp; 
    private String inspBy;
    private String startedBy;
    private String whoModified;
    private Long lotResultMtsn;
    private List<RiCommCrit> riCommCrit;
    private List<RiCriteria> riCriteria;
    private List<SourceInspectionCriteriaDTO> siCriteriaDTO;
    private List<SiSerialDTO> serialList;
    private List<GSkillsToEmp> gSkillsToEmpList;
    private List defectCodeList;
    private List<GOperationStatus> gOperationStatusList;
    private RiPwadmin riPwadmin;
    private SupplierStatusDTO supplierStatus;
    
    public SiIdentificationResponseDTO() {
        gOperationStatusList = new ArrayList();
        serialList = new ArrayList();
        siCriteriaDTO = new ArrayList();
    }

    public RiPwadmin getRiPwadmin() {
        return riPwadmin;
    }

    public void setRiPwadmin(RiPwadmin riPwadmin) {
        this.riPwadmin = riPwadmin;
    }

    public List<GOperationStatus> getgOperationStatusList() {
        return gOperationStatusList;
    }

    public void setgOperationStatusList(List<GOperationStatus> gOperationStatusList) {
        this.gOperationStatusList = gOperationStatusList;
    }

    public String getSupplier() {
        return supplier;
    }

    public void setSupplier(String supplier) {
        this.supplier = supplier;
    }
    
    public long getRisn() {
        return risn;
    }

    public void setRisn(long risn) {
        this.risn = risn;
    }

    public List getDefectCodeList() {
        return defectCodeList;
    }

    public void setDefectCodeList(List defectCodeList) {
        this.defectCodeList = defectCodeList;
    }
    
    public GItemMaster getSiPartRecord() {
        return siPartRecord;
    }

    public void setSiPartRecord(GItemMaster siPartRecord) {
        this.siPartRecord = siPartRecord;
    }

    public RiRecord getRiRecord() {
        return riRecord;
    }

    public void setRiRecord(RiRecord riRecord) {
        this.riRecord = riRecord;
    }

    public RiSetup getRiSetup() {
        return riSetup;
    }

    public void setRiSetup(RiSetup riSetup) {
        this.riSetup = riSetup;
    }

    public String getPartGroup() {
        return partGroup;
    }

    public void setPartGroup(String partGroup) {
        this.partGroup = partGroup;
    }

    public String getCommRefNum() {
        return commRefNum;
    }

    public void setCommRefNum(String commRefNum) {
        this.commRefNum = commRefNum;
    }

    public String getPartCriticalityCode() {
        return partCriticalityCode;
    }

    public void setPartCriticalityCode(String partCriticalityCode) {
        this.partCriticalityCode = partCriticalityCode;
    }

    public String getPartDesc() {
        return partDesc;
    }

    public void setPartDesc(String partDesc) {
        this.partDesc = partDesc;
    }

    public String getFactoryCode() {
        return factoryCode;
    }

    public void setFactoryCode(String factoryCode) {
        this.factoryCode = factoryCode;
    }

    public String getInspStatus() {
        return inspStatus;
    }

    public void setInspStatus(String inspStatus) {
        this.inspStatus = inspStatus;
    }

    public String getFromHost() {
        return fromHost;
    }

    public void setFromHost(String fromHost) {
        this.fromHost = fromHost;
    }

    public String getSerializedFrmHst() {
        return serializedFrmHst;
    }

    public void setSerializedFrmHst(String serializedFrmHst) {
        this.serializedFrmHst = serializedFrmHst;
    }

    public String getIsLotControlled() {
        return isLotControlled;
    }

    public void setIsLotControlled(String isLotControlled) {
        this.isLotControlled = isLotControlled;
    }

    public Integer getLotQty() {
        return lotQty;
    }

    public void setLotQty(Integer lotQty) {
        this.lotQty = lotQty;
    }

    public BigDecimal getQtyMrb() {
        return qtyMrb;
    }

    public void setQtyMrb(BigDecimal qtyMrb) {
        this.qtyMrb = qtyMrb;
    }

    public BigDecimal getQtyAccepted() {
        return qtyAccepted;
    }

    public void setQtyAccepted(BigDecimal qtyAccepted) {
        this.qtyAccepted = qtyAccepted;
    }

    public String getIsSerialized() {
        return isSerialized;
    }

    public void setIsSerialized(String isSerialized) {
        this.isSerialized = isSerialized;
    }

    public String getrStatus() {
        return rStatus;
    }

    public void setrStatus(String rStatus) {
        this.rStatus = rStatus;
    }

    public long getAttachmentGrp() {
        return attachmentGrp;
    }

    public void setAttachmentGrp(long attachmentGrp) {
        this.attachmentGrp = attachmentGrp;
    }

    public String getReinspect() {
        return reinspect;
    }

    public void setReinspect(String reinspect) {
        this.reinspect = reinspect;
    }

    public String getUsedInZ14Samp() {
        return usedInZ14Samp;
    }

    public void setUsedInZ14Samp(String usedInZ14Samp) {
        this.usedInZ14Samp = usedInZ14Samp;
    }

    public String getIsKeyDataModified() {
        return isKeyDataModified;
    }

    public void setIsKeyDataModified(String isKeyDataModified) {
        this.isKeyDataModified = isKeyDataModified;
    }

    public String getCheckedOut() {
        return checkedOut;
    }

    public void setCheckedOut(String checkedOut) {
        this.checkedOut = checkedOut;
    }

    public String getCopiedOffline() {
        return copiedOffline;
    }

    public void setCopiedOffline(String copiedOffline) {
        this.copiedOffline = copiedOffline;
    }

    public String getMrpStatus() {
        return mrpStatus;
    }

    public void setMrpStatus(String mrpStatus) {
        this.mrpStatus = mrpStatus;
    }

    public Date getDateInsp() {
        return dateInsp;
    }

    public void setDateInsp(Date dateInsp) {
        this.dateInsp = dateInsp;
    }

    public String getInspBy() {
        return inspBy;
    }

    public void setInspBy(String inspBy) {
        this.inspBy = inspBy;
    }

    public String getStartedBy() {
        return startedBy;
    }

    public void setStartedBy(String startedBy) {
        this.startedBy = startedBy;
    }

    public String getWhoModified() {
        return whoModified;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }

    public Long getLotResultMtsn() {
        return lotResultMtsn;
    }

    public void setLotResultMtsn(Long lotResultMtsn) {
        this.lotResultMtsn = lotResultMtsn;
    }

    public List<RiCommCrit> getRiCommCrit() {
        return riCommCrit;
    }

    public void setRiCommCrit(List<RiCommCrit> riCommCrit) {
        this.riCommCrit = riCommCrit;
    }

    public List<RiCriteria> getRiCriteria() {
        return riCriteria;
    }

    public void setRiCriteria(List<RiCriteria> riCriteria) {
        this.riCriteria = riCriteria;
    }

    public List<SourceInspectionCriteriaDTO> getSiCriteriaDTO() {
        return siCriteriaDTO;
    }

    public void setSiCriteriaDTO(List<SourceInspectionCriteriaDTO> siCriteriaDTO) {
        this.siCriteriaDTO = siCriteriaDTO;
    }

    public List<SiSerialDTO> getSerialList() {
        return serialList;
    }

    public void setSerialList(List<SiSerialDTO> serialList) {
        this.serialList = serialList;
    }

    public List<GSkillsToEmp> getgSkillsToEmpList() {
        return gSkillsToEmpList;
    }

    public void setgSkillsToEmpList(List<GSkillsToEmp> gSkillsToEmpList) {
        this.gSkillsToEmpList = gSkillsToEmpList;
    }

    public SupplierStatusDTO getSupplierStatus() {
        return supplierStatus;
    }

    public void setSupplierStatus(SupplierStatusDTO supplierStatus) {
        this.supplierStatus = supplierStatus;
    }

}
