// LINT_TAG 326934BB561207C7BF831D83EADFB6B45D9A8CA53B7529CD7AA31AF705E688F9
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedSerializer;

import java.math.BigDecimal;
import java.util.Date;
import java.util.List;

public class RiResultCSVGenerateRequestDTO {
    private String receiverNum;
    private String poNumber;
    private Long lineNumber;
    private String partNumber;
    private String partDesc;
    private String partRevision;
    private String supplier;

    @JsonSerialize(using=JsonDateDetailedSerializer.class)
    @JsonDeserialize(using= JsonDateDetailedDeserializer.class)
    private Date shelfLifeExpire;
    private BigDecimal lotQty;
    private BigDecimal acceptedQty;
    private String inspectedBy;
    private String remarks;
    private String siteCode;
    private String wdsProject;
    private String projectDesc;

    @JsonSerialize(using= JsonDateDetailedSerializer.class)
    @JsonDeserialize(using= JsonDateDetailedDeserializer.class)
    private Date dateCompleted;
    private String uom;
    private String lotCode;
    private String serialNumber;
    private List<RiResultSerialDTO> serialList;

    public String getReceiverNum() {
        return receiverNum;
    }

    public void setReceiverNum(String receiverNum) {
        this.receiverNum = receiverNum;
    }

    public String getPoNumber() {
        return poNumber;
    }

    public void setPoNumber(String poNumber) {
        this.poNumber = poNumber;
    }

    public Long getLineNumber() {
        return lineNumber;
    }

    public void setLineNumber(Long lineNumber) {
        this.lineNumber = lineNumber;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getPartDesc() {
        return partDesc;
    }

    public void setPartDesc(String partDesc) {
        this.partDesc = partDesc;
    }

    public String getPartRevision() {
        return partRevision;
    }

    public void setPartRevision(String partRevision) {
        this.partRevision = partRevision;
    }

    public String getSupplier() {
        return supplier;
    }

    public void setSupplier(String supplier) {
        this.supplier = supplier;
    }

    public Date getShelfLifeExpire() {
        return shelfLifeExpire;
    }

    public void setShelfLifeExpire(Date shelfLifeExpire) {
        this.shelfLifeExpire = shelfLifeExpire;
    }

    public BigDecimal getLotQty() {
        return lotQty;
    }

    public void setLotQty(BigDecimal lotQty) {
        this.lotQty = lotQty;
    }

    public BigDecimal getAcceptedQty() {
        return acceptedQty;
    }

    public void setAcceptedQty(BigDecimal acceptedQty) {
        this.acceptedQty = acceptedQty;
    }

    public String getInspectedBy() {
        return inspectedBy;
    }

    public void setInspectedBy(String inspectedBy) {
        this.inspectedBy = inspectedBy;
    }

    public String getRemarks() {
        return remarks;
    }

    public void setRemarks(String remarks) {
        this.remarks = remarks;
    }

    public String getSiteCode() {
        return siteCode;
    }

    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
    }

    public String getWdsProject() {
        return wdsProject;
    }

    public void setWdsProject(String wdsProject) {
        this.wdsProject = wdsProject;
    }

    public String getProjectDesc() {
        return projectDesc;
    }

    public void setProjectDesc(String projectDesc) {
        this.projectDesc = projectDesc;
    }

    public Date getDateCompleted() {
        return dateCompleted;
    }

    public void setDateCompleted(Date dateCompleted) {
        this.dateCompleted = dateCompleted;
    }

    public String getUom() {
        return uom;
    }

    public void setUom(String uom) {
        this.uom = uom;
    }

    public List<RiResultSerialDTO> getSerialList() {
        return serialList;
    }

    public void setSerialList(List<RiResultSerialDTO> serialList) {
        this.serialList = serialList;
    }

    public String getLotCode() {
        return lotCode;
    }

    public void setLotCode(String lotCode) {
        this.lotCode = lotCode;
    }

    public String getSerialNumber() {
        return serialNumber;
    }

    public void setSerialNumber(String serialNumber) {
        this.serialNumber = serialNumber;
    }
}
