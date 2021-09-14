// LINT_TAG 491F9ED5E48A6299B3ABCAE976DB4CD63547C8B8F5D7223C203C5AEBE6D21B6D
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import java.math.BigDecimal;
import java.util.Date;

/**
 *
 * @author lgh
 */
public class BaseNonconformanceDTO extends BaseDTO {
    protected long ncsn;
    protected String ncnumber;
    protected String businessUnit;
    private String whoModified;
    protected String ncType;
    protected Long ncTypeRev;
    protected String ncStatus;
    protected String modLinkFrom;
    protected Long modLinkSn;
    protected long revision;
    protected String ncPn;
    protected String ncPo;
    protected Long ncLn;
    protected String ncPnDesc;
    protected String ncPnRev;
    protected String workOrder;
    protected String operationCode;
    protected String stepOrder;
    protected String stepOrderSub;
    protected String ncDrawRev;
    protected String ncDrawNum;
    protected BigDecimal ncLotQty;
    protected BigDecimal ncQtyInsp;
    protected BigDecimal ncQtyNc;
    protected boolean seralized;
    protected String ncFactoryCode;
    protected String ncLocation;
    protected String ncProgramcode;
    protected String ncPartCriticality;
    protected String ncSupPn;
    protected String siteCode;
    protected String ncSupplier;
    protected String ncBuyer;
    protected String ncSummary;
    protected String customerNumber;
    protected String ncCommodity;
    protected String ncContract;
    protected String ncProject;
    protected String ncPriority;
    protected BigDecimal ncPnCost;
    protected String workCenter;
    protected boolean lotControlled;
    protected String loginId;
    private String ncWhoResp;
    private String holdOperationCode;//Added for issue 31427.
    private Long holdStepOrder;//Added for issue 31427.
    private Long holdStepOrderSub;//Added for issue 31427.
    private String reworkOperationCode;//Added for issue 31427.
    private Long reworkStepOrder;//Added for issue 31427.
    private Long reworkStepOrderSub;//Added for issue 31427. 
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date ncDateCreat;
    private String ncInspector;
    private String manufacturer;
    private String binLocationCode; // WR-II-35481-0160
    private String unitOfMeasure;   // WR-II-35481-0155
    private String mslLevel;        // WR-II-35481-0154
    
    private Boolean isFromSFE;
    private Boolean isIPReinspect;
    private String ncRecNum;
    private boolean preventPopulatingFactoryCodeFromPartNumber;

    public long getNcsn() {
        return ncsn;
    }

    public void setNcsn(long ncsn) {
        this.ncsn = ncsn;
    }

    public String getNcnumber() {
        return ncnumber;
    }

    public void setNcnumber(String ncnumber) {
        this.ncnumber = ncnumber;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getNcType() {
        return ncType;
    }

    public void setNcType(String ncType) {
        this.ncType = ncType;
    }

    public Long getNcTypeRev() {
        return ncTypeRev;
    }

    public void setNcTypeRev(Long ncTypeRev) {
        this.ncTypeRev = ncTypeRev;
    }

    public String getNcStatus() {
        return ncStatus;
    }

    public void setNcStatus(String ncStatus) {
        this.ncStatus = ncStatus;
    }

    public String getModLinkFrom() {
        return modLinkFrom;
    }

    public void setModLinkFrom(String modLinkFrom) {
        this.modLinkFrom = modLinkFrom;
    }

    public Long getModLinkSn() {
        return modLinkSn;
    }

    public void setModLinkSn(Long modLinkSn) {
        this.modLinkSn = modLinkSn;
    }
    
    public long getRevision() {
        return revision;
    }

    public void setRevision(long revision) {
        this.revision = revision;
    }

    public String getNcPn() {
        return ncPn;
    }

    public void setNcPn(String ncPn) {
        this.ncPn = ncPn;
    }

    public String getNcPnRev() {
        return ncPnRev;
    }

    public void setNcPnRev(String ncPnRev) {
        this.ncPnRev = ncPnRev;
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public String getOperationCode() {
        return operationCode;
    }

    public void setOperationCode(String operationCode) {
        this.operationCode = operationCode;
    }

    public String getStepOrder() {
        return stepOrder;
    }

    public void setStepOrder(String stepOrder) {
        this.stepOrder = stepOrder;
    }

    public String getStepOrderSub() {
        return stepOrderSub;
    }

    public void setStepOrderSub(String stepOrderSub) {
        this.stepOrderSub = stepOrderSub;
    }

    public String getNcDrawRev() {
        return ncDrawRev;
    }

    public void setNcDrawRev(String ncDrawRev) {
        this.ncDrawRev = ncDrawRev;
    }

    public String getNcDrawNum() {
        return ncDrawNum;
    }

    public void setNcDrawNum(String ncDrawNum) {
        this.ncDrawNum = ncDrawNum;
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

    public BigDecimal getNcQtyNc() {
        return ncQtyNc;
    }

    public void setNcQtyNc(BigDecimal ncQtyNc) {
        this.ncQtyNc = ncQtyNc;
    }

    public boolean isSeralized() {
        return seralized;
    }

    public void setSeralized(boolean seralized) {
        this.seralized = seralized;
    }

    public String getNcFactoryCode() {
        return ncFactoryCode;
    }

    public void setNcFactoryCode(String ncFactoryCode) {
        this.ncFactoryCode = ncFactoryCode;
    }

    public String getNcLocation() {
        return ncLocation;
    }

    public void setNcLocation(String ncLocation) {
        this.ncLocation = ncLocation;
    }

    public String getNcProgramcode() {
        return ncProgramcode;
    }

    public void setNcProgramcode(String ncProgramcode) {
        this.ncProgramcode = ncProgramcode;
    }

    public String getNcPartCriticality() {
        return ncPartCriticality;
    }

    public void setNcPartCriticality(String ncPartCriticality) {
        this.ncPartCriticality = ncPartCriticality;
    }

    public String getNcSupPn() {
        return ncSupPn;
    }

    public void setNcSupPn(String ncSupPn) {
        this.ncSupPn = ncSupPn;
    }

    public String getNcBuyer() {
        return ncBuyer;
    }

    public void setNcBuyer(String ncBuyer) {
        this.ncBuyer = ncBuyer;
    }

    public String getNcSummary() {
        return ncSummary;
    }

    public void setNcSummary(String ncSummary) {
        this.ncSummary = ncSummary;
    }

    public String getCustomerNumber() {
        return customerNumber;
    }

    public void setCustomerNumber(String customerNumber) {
        this.customerNumber = customerNumber;
    }

    public String getNcCommodity() {
        return ncCommodity;
    }

    public void setNcCommodity(String ncCommodity) {
        this.ncCommodity = ncCommodity;
    }

    public String getNcContract() {
        return ncContract;
    }

    public void setNcContract(String ncContract) {
        this.ncContract = ncContract;
    }

    public String getNcProject() {
        return ncProject;
    }

    public void setNcProject(String ncProject) {
        this.ncProject = ncProject;
    }

    public String getNcPriority() {
        return ncPriority;
    }

    public void setNcPriority(String ncPriority) {
        this.ncPriority = ncPriority;
    }

    public BigDecimal getNcPnCost() {
        return ncPnCost;
    }

    public void setNcPnCost(BigDecimal ncPnCost) {
        this.ncPnCost = ncPnCost;
    }

    public String getWorkCenter() {
        return workCenter;
    }

    public void setWorkCenter(String workCenter) {
        this.workCenter = workCenter;
    }

    public boolean isLotControlled() {
        return lotControlled;
    }

    public void setLotControlled(boolean lotControlled) {
        this.lotControlled = lotControlled;
    }

    public String getWhoModified() {
        return whoModified;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public String getNcWhoResp() {
        return ncWhoResp;
    }

    public void setNcWhoResp(String ncWhoResp) {
        this.ncWhoResp = ncWhoResp;
    }
    
    public String getNcPnDesc() {
        return ncPnDesc;
    }
    public void setNcPnDesc(String ncPnDesc) {
        this.ncPnDesc = ncPnDesc;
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

    public Date getNcDateCreat() {
        return ncDateCreat;
    }

    public void setNcDateCreat(Date ncDateCreat) {
        this.ncDateCreat = ncDateCreat;
    }

    public String getNcInspector() {
        return ncInspector;
    }

    public void setNcInspector(String ncInspector) {
        this.ncInspector = ncInspector;
    }

    public String getNcPo() {
        return ncPo;
    }

    public void setNcPo(String ncPo) {
        this.ncPo = ncPo;
    }

    public Long getNcLn() {
        return ncLn;
    }

    public void setNcLn(Long ncLn) {
        this.ncLn = ncLn;
    }

    public String getSiteCode() {
        return siteCode;
    }

    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
    }

    public String getNcSupplier() {
        return ncSupplier;
    }

    public void setNcSupplier(String ncSupplier) {
        this.ncSupplier = ncSupplier;
    }
    

    @Override
    public String toString() {
                
        StringBuffer strBuff = new StringBuffer(150);
        strBuff.append(BaseNonconformanceDTO.class.getCanonicalName().toUpperCase())
                .append("\n")
                .append("NC TYPE : ")
                .append(ncType)
                .append("\n")
                .append("NC TYPE REV : ")
                .append(ncTypeRev)
                .append("\n")
                .append("BUSINESS UNIT : ")
                .append(businessUnit)
                .append("\n");
        return strBuff.toString(); //To change body of generated methods, choose Tools | Templates.
    }
    
    public String getManufacturer() {
        return manufacturer;
    }

    public void setManufacturer(String manufacturer) {
        this.manufacturer = manufacturer;
    }    
    
    public String getBinLocationCode() {
        return binLocationCode;
    }

    public void setBinLocationCode(String binLocationCode) {
        this.binLocationCode = binLocationCode;
    }

    public String getUnitOfMeasure() {
        return unitOfMeasure;
    }

    public void setUnitOfMeasure(String binLocationCode) {
        this.unitOfMeasure = unitOfMeasure;
    }

    public String getMslLevel() {
        return mslLevel;
    }

    public void setMslLevel(String mslLevel) {
        this.mslLevel = mslLevel;
    }

    public Boolean getIsFromSFE() {
        return isFromSFE;
    }

    public void setIsFromSFE(Boolean isFromSFE) {
        this.isFromSFE = isFromSFE;
    }

    public Boolean getIsIPReinspect() {
        return isIPReinspect;
    }

    public void setIsIPReinspect(Boolean isIPReinspect) {
        this.isIPReinspect = isIPReinspect;
    }

    public String getNcRecNum() {
        return ncRecNum;
    }

    public void setNcRecNum(String ncRecNum) {
        this.ncRecNum = ncRecNum;
    }

    public boolean isPreventPopulatingFactoryCodeFromPartNumber() {
        return preventPopulatingFactoryCodeFromPartNumber;
    }

    public void setPreventPopulatingFactoryCodeFromPartNumber(boolean preventPopulatingFactoryCodeFromPartNumber) {
        this.preventPopulatingFactoryCodeFromPartNumber = preventPopulatingFactoryCodeFromPartNumber;
    }
}
