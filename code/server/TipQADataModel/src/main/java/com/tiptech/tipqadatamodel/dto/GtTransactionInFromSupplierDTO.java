// LINT_TAG 37DF5A08C65B5D7728F27E6C64956749BA0578605D550C980F157BD316A41FFC
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.math.BigDecimal;
import java.util.Date;
import java.util.List;

public class GtTransactionInFromSupplierDTO {
    private String toolNum;
    private String toolNumDesc;
    private String testStationNum;
    private String outLocation; // GT_VEND_USE
    private String vnumber;
    private String vname;
    private String siteCode;
    private String shipperNumber; // GT_VEND_USE
    @JsonSerialize(using= JsonDateSerializer.class)
    @JsonDeserialize(using= JsonDateDeserializer.class)
    private Date shipperDate; // GT_VEND_USE
    private String partNumber;
    private String partDesc;
    private String partRevision;
    @JsonSerialize(using= JsonDateSerializer.class)
    @JsonDeserialize(using= JsonDateDeserializer.class)
    private Date lastCalDate;
    private String poNumber;
    private Long lineNumber;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date dueDate;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date outDate; // GT_VEND_USE
    private String outStockRoom; // GT_VEND_USE
    private String contractAuthDoc;
    private String gtStatusCode;
    @JsonSerialize(using= JsonDateSerializer.class)
    @JsonDeserialize(using= JsonDateDeserializer.class)
    private Date contractAuthDate;

    
    // Fields
    private BigDecimal calibrationCost;
    private String certificateNum;
    private String supplierAuthDoc;
    @JsonSerialize(using= JsonDateSerializer.class)
    @JsonDeserialize(using= JsonDateDeserializer.class)
    private Date supplierAuthDate;
    @JsonSerialize(using= JsonDateSerializer.class)
    @JsonDeserialize(using= JsonDateDeserializer.class)
    private Date calDueDate;
    @JsonSerialize(using= JsonDateSerializer.class)
    @JsonDeserialize(using= JsonDateDeserializer.class)
    private Date inDateCompleted; // GT_VEND_USE
    private Long outMtsn;
    private String location;
    
    // Additional Fields
    private long gtMasterPk;
    private String stockRoom;
    private String gtype;
    private Long frequency;
    private String frequencyType;
    private String calIntOrExt;
    private long gtVendUsePk;
    private long intervalCount;
    private long usesCount;
    private String businessUnit;
    private String commentInText;
    @JsonSerialize(using= JsonDateSerializer.class)
    @JsonDeserialize(using= JsonDateDeserializer.class)
    private Date inDate;
    private String useAssetStockLocRel;
    private List<GtAssetToStockRoomDTO> assetToStockRoomLocationList;

    public void setInDate(Date inDate) {
        this.inDate = inDate;
    }

    public Date getInDate() {
        return inDate;
    }

    public GtTransactionInFromSupplierDTO() {
    }
    
    public GtTransactionInFromSupplierDTO(Object[] element) {
        int i = 0;
        this.toolNum = (String) element[i++];
        this.toolNumDesc = (String) element[i++];
        this.testStationNum = (String) element[i++];
        this.outLocation = (String) element[i++];
        this.vnumber = (String) element[i++];
        this.vname = (String) element[i++];
        this.siteCode = (String) element[i++];
        this.shipperNumber = (String) element[i++];
        this.shipperDate = (Date) element[i++];
        this.partNumber = (String) element[i++];
        this.partDesc = (String) element[i++];
        this.partRevision = (String) element[i++];
        this.lastCalDate = (Date) element[i++];
        this.poNumber = (String) element[i++];
        this.lineNumber = element[i] == null ? null : ((Number) element[i]).longValue();
        i++;
        this.dueDate = (Date) element[i++];
        this.outDate = (Date) element[i++];
        this.outStockRoom = (String) element[i++];
        this.contractAuthDoc = (String) element[i++];
        this.gtStatusCode = (String) element[i++];
        this.certificateNum = (String) element[i++];
        this.supplierAuthDoc = (String) element[i++];
        this.supplierAuthDate = (Date) element[i++];
        this.calDueDate = (Date) element[i++];
        this.inDateCompleted = (Date) element[i++];
        this.location = (String) element[i++];
        this.gtMasterPk = element[i] == null ? null : ((Number) element[i]).longValue();
        i++;
        this.stockRoom = (String) element[i++];
        this.gtype = (String) element[i++];
        this.frequency = element[i] == null ? null : ((Number) element[i]).longValue();
        i++;
        this.frequencyType = (String) element[i++];
        this.calIntOrExt = (String) element[i++];
        this.gtVendUsePk = element[i] == null ? null : ((Number) element[i]).longValue();
        i++;
        this.contractAuthDate = (Date) element[i];
        i++;
        this.intervalCount = element[i] == null ? null : ((Number) element[i]).longValue();
        i++;
        this.usesCount = element[i] == null ? null : ((Number) element[i]).longValue();
        i++;
        this.businessUnit = (String) element[i++];
        this.outMtsn = element[i] == null ? null : ((Number) element[i]).longValue();
        i++;
        this.useAssetStockLocRel = (String) element[i++];
    }

    public String getToolNum() {
        return toolNum;
    }

    public void setToolNum(String toolNum) {
        this.toolNum = toolNum;
    }

    public String getToolNumDesc() {
        return toolNumDesc;
    }

    public void setToolNumDesc(String toolNumDesc) {
        this.toolNumDesc = toolNumDesc;
    }

    public String getTestStationNum() {
        return testStationNum;
    }

    public void setTestStationNum(String testStationNum) {
        this.testStationNum = testStationNum;
    }

    public String getOutLocation() {
        return outLocation;
    }

    public void setOutLocation(String outLocation) {
        this.outLocation = outLocation;
    }

    public String getVnumber() {
        return vnumber;
    }

    public void setVnumber(String vnumber) {
        this.vnumber = vnumber;
    }

    public String getVname() {
        return vname;
    }

    public void setVname(String vname) {
        this.vname = vname;
    }

    public String getSiteCode() {
        return siteCode;
    }

    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
    }

    public String getShipperNumber() {
        return shipperNumber;
    }

    public void setShipperNumber(String shipperNumber) {
        this.shipperNumber = shipperNumber;
    }

    public Date getShipperDate() {
        return shipperDate;
    }

    public void setShipperDate(Date shipperDate) {
        this.shipperDate = shipperDate;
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

    public Date getLastCalDate() {
        return lastCalDate;
    }

    public void setLastCalDate(Date lastCalDate) {
        this.lastCalDate = lastCalDate;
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

    public Date getDueDate() {
        return dueDate;
    }

    public void setDueDate(Date dueDate) {
        this.dueDate = dueDate;
    }

    public Date getOutDate() {
        return outDate;
    }

    public void setOutDate(Date outDate) {
        this.outDate = outDate;
    }

    public String getOutStockRoom() {
        return outStockRoom;
    }

    public void setOutStockRoom(String outStockRoom) {
        this.outStockRoom = outStockRoom;
    }

    public String getContractAuthDoc() {
        return contractAuthDoc;
    }

    public void setContractAuthDoc(String contractAuthDoc) {
        this.contractAuthDoc = contractAuthDoc;
    }

    public String getGtStatusCode() {
        return gtStatusCode;
    }

    public void setGtStatusCode(String gtStatusCode) {
        this.gtStatusCode = gtStatusCode;
    }

    public BigDecimal getCalibrationCost() {
        return calibrationCost;
    }

    public void setCalibrationCost(BigDecimal calibrationCost) {
        this.calibrationCost = calibrationCost;
    }

    public String getCertificateNum() {
        return certificateNum;
    }

    public void setCertificateNum(String certificateNum) {
        this.certificateNum = certificateNum;
    }

    public String getSupplierAuthDoc() {
        return supplierAuthDoc;
    }

    public void setSupplierAuthDoc(String supplierAuthDoc) {
        this.supplierAuthDoc = supplierAuthDoc;
    }

    public Date getCalDueDate() {
        return calDueDate;
    }

    public void setCalDueDate(Date calDueDate) {
        this.calDueDate = calDueDate;
    }

    public Date getInDateCompleted() {
        return inDateCompleted;
    }

    public void setInDateCompleted(Date inDateCompleted) {
        this.inDateCompleted = inDateCompleted;
    }

    public String getLocation() {
        return location;
    }

    public void setLocation(String location) {
        this.location = location;
    }

    public long getGtMasterPk() {
        return gtMasterPk;
    }

    public void setGtMasterPk(long gtMasterPk) {
        this.gtMasterPk = gtMasterPk;
    }

    public String getStockRoom() {
        return stockRoom;
    }

    public void setStockRoom(String stockRoom) {
        this.stockRoom = stockRoom;
    }

    public String getGtype() {
        return gtype;
    }

    public void setGtype(String gtype) {
        this.gtype = gtype;
    }

    public long getGtVendUsePk() {
        return gtVendUsePk;
    }

    public void setGtVendUsePk(long gtVendUsePk) {
        this.gtVendUsePk = gtVendUsePk;
    }

    public String getCommentInText() {
        return commentInText;
    }

    public void setCommentInText(String commentInText) {
        this.commentInText = commentInText;
    }

    public Date getSupplierAuthDate() {
        return supplierAuthDate;
    }

    public void setSupplierAuthDate(Date supplierAuthDate) {
        this.supplierAuthDate = supplierAuthDate;
    }

    public Long getFrequency() {
        return frequency;
    }

    public void setFrequency(Long frequency) {
        this.frequency = frequency;
    }

    public String getFrequencyType() {
        return frequencyType;
    }

    public void setFrequencyType(String frequencyType) {
        this.frequencyType = frequencyType;
    }

    public long getIntervalCount() {
        return intervalCount;
    }

    public void setIntervalCount(long intervalCount) {
        this.intervalCount = intervalCount;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getCalIntOrExt() {
        return calIntOrExt;
    }

    public void setCalIntOrExt(String calIntOrExt) {
        this.calIntOrExt = calIntOrExt;
    }

    public void setUsesCount(long usesCount) {
        this.usesCount = usesCount;
    }

    public long getUsesCount() {
        return usesCount;
    }

    public Long getOutMtsn() {
        return outMtsn;
    }

    public void setOutMtsn(Long outMtsn) {
        this.outMtsn = outMtsn;
    }

    public Date getContractAuthDate() {
        return contractAuthDate;
    }

    public void setContractAuthDate(Date contractAuthDate) {
        this.contractAuthDate = contractAuthDate;
    }

    public String getUseAssetStockLocRel() {
        return useAssetStockLocRel;
    }

    public void setUseAssetStockLocRel(String useAssetStockLocRel) {
        this.useAssetStockLocRel = useAssetStockLocRel;
    }

    public List<GtAssetToStockRoomDTO> getAssetToStockRoomLocationList() {
        return assetToStockRoomLocationList;
    }

    public void setAssetToStockRoomLocationList(List<GtAssetToStockRoomDTO> assetToStockRoomLocationList) {
        this.assetToStockRoomLocationList = assetToStockRoomLocationList;
    }
}
