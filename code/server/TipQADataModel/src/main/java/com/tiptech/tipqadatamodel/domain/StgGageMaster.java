// LINT_TAG 12959ABB5187E815347A74479C9928B46F0F6170EFA5131C0333C94E444FB2DE
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;

import jakarta.persistence.Basic;
import jakarta.persistence.Column;
import jakarta.persistence.FetchType;
import jakarta.persistence.Lob;
import java.math.BigDecimal;
import java.sql.Clob;
import java.sql.SQLException;
import java.util.Date;


public class StgGageMaster extends StgMasterBase {
    private long stgGageMasterPk;
    private String toolNum;
    private String stockRoom;
    private String gtype;
    private String category;
    private String location;
    private String toolNumDesc;
    private String partNumber;
    private String partRevision;
    private String fixedAssetNumber;
    private String poNumber;
    private Long lineNumber;
    @JsonSerialize(using = JsonDateSerializer.class)
    @JsonDeserialize(using = JsonDateDeserializer.class)
    private Date purchaseDate;
    private String calIntOrExt;
    private String certificateNum;
    private Long frequency;
    private String frequencyType;
    private String commRefNum;
    @JsonSerialize(using = JsonDateSerializer.class)
    @JsonDeserialize(using = JsonDateDeserializer.class)
    private Date lastCalDate;
    private String lastCalBy;
    @JsonSerialize(using = JsonDateSerializer.class)
    @JsonDeserialize(using = JsonDateDeserializer.class)
    private Date calDueDate;
    private Long totalNumUses;
    private String gtStatusCode;
    private String statusCodeLogin;
    @JsonSerialize(using = JsonDateSerializer.class)
    @JsonDeserialize(using = JsonDateDeserializer.class)
    private Date statusCodeDate;
    private String manufacturer;
    private String manufacturerSn;
    private String modelNum;
    @JsonSerialize(using = JsonDateSerializer.class)
    @JsonDeserialize(using = JsonDateDeserializer.class)
    private Date lastActivityDate;
    private String calStandard;
    private String environmentNum;
    private BigDecimal toolNumCost;
    private String rangeNum;
    private String useAsTstStation;
    @JsonSerialize(using = JsonDateSerializer.class)
    @JsonDeserialize(using = JsonDateDeserializer.class)
    private Date dateModified;
    private String whoModified;
    private String toolClass;
    private String testStationNum;
    private String owningDepartment;
    private String firmwareRevision;
    private String owningContract;
    private String contractAuthDoc;
    @JsonSerialize(using = JsonDateSerializer.class)
    @JsonDeserialize(using = JsonDateDeserializer.class)
    private Date contractAuthDate;
    @JsonSerialize(using = JsonDateSerializer.class)
    @JsonDeserialize(using = JsonDateDeserializer.class)
    private Date contractPostDate;
    private String owningOrganization;
    private String unitOfMeasure;
    private String weight;
    private String natoStockroomNumber;
    private String loantype;
    private String industrialSecClass;
    private String custodian;
    @JsonSerialize(using = JsonDateSerializer.class)
    @JsonDeserialize(using = JsonDateDeserializer.class)
    private Date invDate;
    private String invRefDoc;
    @JsonSerialize(using = JsonDateSerializer.class)
    @JsonDeserialize(using = JsonDateDeserializer.class)
    private Date invRefDocDate;
    @JsonSerialize(using = JsonDateSerializer.class)
    @JsonDeserialize(using = JsonDateDeserializer.class)
    private Date invPostDate;
    private String invLastAccounted;
    private Long toolQuantity;
    private BigDecimal cost;
    private BigDecimal extendedCost;
    private String fedSupplyCode;
    private String fedSupplyClass;
    private String locationCode;
    private String gtMasterText;
    @JsonIgnore
    @Lob
    @Basic(fetch = FetchType.EAGER)
    @Column(name = "gtMasterText", columnDefinition = "CLOB", nullable = true)
    private Clob gtMasterTextClob;
    private String warehouse;

    public long getStgGageMasterPk() {
        return stgGageMasterPk;
    }

    public void setStgGageMasterPk(long stgGageMasterPk) {
        this.stgGageMasterPk = stgGageMasterPk;
    }

    public String getToolNum() {
        return toolNum;
    }

    public void setToolNum(String toolNum) {
        this.toolNum = toolNum;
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

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    public String getLocation() {
        return location;
    }

    public void setLocation(String location) {
        this.location = location;
    }

    public String getToolNumDesc() {
        return toolNumDesc;
    }

    public void setToolNumDesc(String toolNumDesc) {
        this.toolNumDesc = toolNumDesc;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getPartRevision() {
        return partRevision;
    }

    public void setPartRevision(String partRevision) {
        this.partRevision = partRevision;
    }

    public String getFixedAssetNumber() {
        return fixedAssetNumber;
    }

    public void setFixedAssetNumber(String fixedAssetNumber) {
        this.fixedAssetNumber = fixedAssetNumber;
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

    public Date getPurchaseDate() {
        return purchaseDate;
    }

    public void setPurchaseDate(Date purchaseDate) {
        this.purchaseDate = purchaseDate;
    }

    public String getCalIntOrExt() {
        return calIntOrExt;
    }

    public void setCalIntOrExt(String calIntOrExt) {
        this.calIntOrExt = calIntOrExt;
    }

    public String getCertificateNum() {
        return certificateNum;
    }

    public void setCertificateNum(String certificateNum) {
        this.certificateNum = certificateNum;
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

    public String getCommRefNum() {
        return commRefNum;
    }

    public void setCommRefNum(String commRefNum) {
        this.commRefNum = commRefNum;
    }

    public Date getLastCalDate() {
        return lastCalDate;
    }

    public void setLastCalDate(Date lastCalDate) {
        this.lastCalDate = lastCalDate;
    }

    public String getLastCalBy() {
        return lastCalBy;
    }

    public void setLastCalBy(String lastCalBy) {
        this.lastCalBy = lastCalBy;
    }

    public Date getCalDueDate() {
        return calDueDate;
    }

    public void setCalDueDate(Date calDueDate) {
        this.calDueDate = calDueDate;
    }

    public Long getTotalNumUses() {
        return totalNumUses;
    }

    public void setTotalNumUses(Long totalNumUses) {
        this.totalNumUses = totalNumUses;
    }

    public String getGtStatusCode() {
        return gtStatusCode;
    }

    public void setGtStatusCode(String gtStatusCode) {
        this.gtStatusCode = gtStatusCode;
    }

    public String getStatusCodeLogin() {
        return statusCodeLogin;
    }

    public void setStatusCodeLogin(String statusCodeLogin) {
        this.statusCodeLogin = statusCodeLogin;
    }

    public Date getStatusCodeDate() {
        return statusCodeDate;
    }

    public void setStatusCodeDate(Date statusCodeDate) {
        this.statusCodeDate = statusCodeDate;
    }

    public String getManufacturer() {
        return manufacturer;
    }

    public void setManufacturer(String manufacturer) {
        this.manufacturer = manufacturer;
    }

    public String getManufacturerSn() {
        return manufacturerSn;
    }

    public void setManufacturerSn(String manufacturerSn) {
        this.manufacturerSn = manufacturerSn;
    }

    public String getModelNum() {
        return modelNum;
    }

    public void setModelNum(String modelNum) {
        this.modelNum = modelNum;
    }

    public Date getLastActivityDate() {
        return lastActivityDate;
    }

    public void setLastActivityDate(Date lastActivityDate) {
        this.lastActivityDate = lastActivityDate;
    }

    public String getCalStandard() {
        return calStandard;
    }

    public void setCalStandard(String calStandard) {
        this.calStandard = calStandard;
    }

    public String getEnvironmentNum() {
        return environmentNum;
    }

    public void setEnvironmentNum(String environmentNum) {
        this.environmentNum = environmentNum;
    }

    public BigDecimal getToolNumCost() {
        return toolNumCost;
    }

    public void setToolNumCost(BigDecimal toolNumCost) {
        this.toolNumCost = toolNumCost;
    }

    public String getRangeNum() {
        return rangeNum;
    }

    public void setRangeNum(String rangeNum) {
        this.rangeNum = rangeNum;
    }

    public String getUseAsTstStation() {
        return useAsTstStation;
    }

    public void setUseAsTstStation(String useAsTstStation) {
        this.useAsTstStation = useAsTstStation;
    }

    public Date getDateModified() {
        return dateModified;
    }

    public void setDateModified(Date dateModified) {
        this.dateModified = dateModified;
    }

    public String getWhoModified() {
        return whoModified;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }

    public String getToolClass() {
        return toolClass;
    }

    public void setToolClass(String toolClass) {
        this.toolClass = toolClass;
    }

    public String getTestStationNum() {
        return testStationNum;
    }

    public void setTestStationNum(String testStationNum) {
        this.testStationNum = testStationNum;
    }

    public String getOwningDepartment() {
        return owningDepartment;
    }

    public void setOwningDepartment(String owningDepartment) {
        this.owningDepartment = owningDepartment;
    }

    public String getFirmwareRevision() {
        return firmwareRevision;
    }

    public void setFirmwareRevision(String firmwareRevision) {
        this.firmwareRevision = firmwareRevision;
    }

    public String getOwningContract() {
        return owningContract;
    }

    public void setOwningContract(String owningContract) {
        this.owningContract = owningContract;
    }

    public String getContractAuthDoc() {
        return contractAuthDoc;
    }

    public void setContractAuthDoc(String contractAuthDoc) {
        this.contractAuthDoc = contractAuthDoc;
    }

    public Date getContractAuthDate() {
        return contractAuthDate;
    }

    public void setContractAuthDate(Date contractAuthDate) {
        this.contractAuthDate = contractAuthDate;
    }

    public Date getContractPostDate() {
        return contractPostDate;
    }

    public void setContractPostDate(Date contractPostDate) {
        this.contractPostDate = contractPostDate;
    }

    public String getOwningOrganization() {
        return owningOrganization;
    }

    public void setOwningOrganization(String owningOrganization) {
        this.owningOrganization = owningOrganization;
    }

    public String getUnitOfMeasure() {
        return unitOfMeasure;
    }

    public void setUnitOfMeasure(String unitOfMeasure) {
        this.unitOfMeasure = unitOfMeasure;
    }

    public String getWeight() {
        return weight;
    }

    public void setWeight(String weight) {
        this.weight = weight;
    }

    public String getNatoStockroomNumber() {
        return natoStockroomNumber;
    }

    public void setNatoStockroomNumber(String natoStockroomNumber) {
        this.natoStockroomNumber = natoStockroomNumber;
    }

    public String getLoantype() {
        return loantype;
    }

    public void setLoantype(String loantype) {
        this.loantype = loantype;
    }

    public String getIndustrialSecClass() {
        return industrialSecClass;
    }

    public void setIndustrialSecClass(String industrialSecClass) {
        this.industrialSecClass = industrialSecClass;
    }

    public String getCustodian() {
        return custodian;
    }

    public void setCustodian(String custodian) {
        this.custodian = custodian;
    }

    public Date getInvDate() {
        return invDate;
    }

    public void setInvDate(Date invDate) {
        this.invDate = invDate;
    }

    public String getInvRefDoc() {
        return invRefDoc;
    }

    public void setInvRefDoc(String invRefDoc) {
        this.invRefDoc = invRefDoc;
    }

    public Date getInvRefDocDate() {
        return invRefDocDate;
    }

    public void setInvRefDocDate(Date invRefDocDate) {
        this.invRefDocDate = invRefDocDate;
    }

    public Date getInvPostDate() {
        return invPostDate;
    }

    public void setInvPostDate(Date invPostDate) {
        this.invPostDate = invPostDate;
    }

    public String getInvLastAccounted() {
        return invLastAccounted;
    }

    public void setInvLastAccounted(String invLastAccounted) {
        this.invLastAccounted = invLastAccounted;
    }

    public Long getToolQuantity() {
        return toolQuantity;
    }

    public void setToolQuantity(Long toolQuantity) {
        this.toolQuantity = toolQuantity;
    }

    public BigDecimal getCost() {
        return cost;
    }

    public void setCost(BigDecimal cost) {
        this.cost = cost;
    }

    public BigDecimal getExtendedCost() {
        return extendedCost;
    }

    public void setExtendedCost(BigDecimal extendedCost) {
        this.extendedCost = extendedCost;
    }

    public String getFedSupplyCode() {
        return fedSupplyCode;
    }

    public void setFedSupplyCode(String fedSupplyCode) {
        this.fedSupplyCode = fedSupplyCode;
    }

    public String getFedSupplyClass() {
        return fedSupplyClass;
    }

    public void setFedSupplyClass(String fedSupplyClass) {
        this.fedSupplyClass = fedSupplyClass;
    }

    public String getLocationCode() {
        return locationCode;
    }

    public void setLocationCode(String locationCode) {
        this.locationCode = locationCode;
    }

    public String getGtMasterText() {
        return gtMasterText;
    }

    public void setGtMasterText(String gtMasterText) throws SQLException {
        this.gtMasterText = gtMasterText;
        this.gtMasterTextClob = stringToClob(gtMasterText);
    }

    public Clob getGtMasterTextClob() {
        return gtMasterTextClob;
    }

    public void setGtMasterTextClob(Clob gtMasterTextClob) throws SQLException {
        this.gtMasterTextClob = gtMasterTextClob;
        this.gtMasterText = clobToString(gtMasterTextClob);
    }

    public String getWarehouse() {
        return warehouse;
    }

    public void setWarehouse(String warehouse) {
        this.warehouse = warehouse;
    }

    @Override
    public String toString() {
        return "StgGageMaster{" +
                "stgGageMasterPk=" + stgGageMasterPk +
                ", toolNum='" + toolNum + '\'' +
                ", stockRoom='" + stockRoom + '\'' +
                ", gtype='" + gtype + '\'' +
                ", category='" + category + '\'' +
                ", location='" + location + '\'' +
                ", toolNumDesc='" + toolNumDesc + '\'' +
                ", partNumber='" + partNumber + '\'' +
                ", partRevision='" + partRevision + '\'' +
                ", fixedAssetNumber='" + fixedAssetNumber + '\'' +
                ", poNumber='" + poNumber + '\'' +
                ", lineNumber=" + lineNumber +
                ", purchaseDate=" + purchaseDate +
                ", calIntOrExt='" + calIntOrExt + '\'' +
                ", certificateNum='" + certificateNum + '\'' +
                ", frequency=" + frequency +
                ", frequencyType='" + frequencyType + '\'' +
                ", commRefNum='" + commRefNum + '\'' +
                ", lastCalDate=" + lastCalDate +
                ", lastCalBy='" + lastCalBy + '\'' +
                ", calDueDate=" + calDueDate +
                ", totalNumUses=" + totalNumUses +
                ", gtStatusCode='" + gtStatusCode + '\'' +
                ", statusCodeLogin='" + statusCodeLogin + '\'' +
                ", statusCodeDate=" + statusCodeDate +
                ", manufacturer='" + manufacturer + '\'' +
                ", manufacturerSn='" + manufacturerSn + '\'' +
                ", modelNum='" + modelNum + '\'' +
                ", lastActivityDate=" + lastActivityDate +
                ", calStandard='" + calStandard + '\'' +
                ", environmentNum='" + environmentNum + '\'' +
                ", toolNumCost=" + toolNumCost +
                ", rangeNum='" + rangeNum + '\'' +
                ", useAsTstStation='" + useAsTstStation + '\'' +
                ", dateModified=" + dateModified +
                ", whoModified='" + whoModified + '\'' +
                ", toolClass='" + toolClass + '\'' +
                ", testStationNum='" + testStationNum + '\'' +
                ", owningDepartment='" + owningDepartment + '\'' +
                ", firmwareRevision='" + firmwareRevision + '\'' +
                ", owningContract='" + owningContract + '\'' +
                ", contractAuthDoc='" + contractAuthDoc + '\'' +
                ", contractAuthDate=" + contractAuthDate +
                ", contractPostDate=" + contractPostDate +
                ", owningOrganization='" + owningOrganization + '\'' +
                ", unitOfMeasure='" + unitOfMeasure + '\'' +
                ", weight='" + weight + '\'' +
                ", natoStockroomNumber='" + natoStockroomNumber + '\'' +
                ", loantype='" + loantype + '\'' +
                ", industrialSecClass='" + industrialSecClass + '\'' +
                ", custodian='" + custodian + '\'' +
                ", invDate=" + invDate +
                ", invRefDoc='" + invRefDoc + '\'' +
                ", invRefDocDate=" + invRefDocDate +
                ", invPostDate=" + invPostDate +
                ", invLastAccounted='" + invLastAccounted + '\'' +
                ", toolQuantity=" + toolQuantity +
                ", cost=" + cost +
                ", extendedCost=" + extendedCost +
                ", fedSupplyCode='" + fedSupplyCode + '\'' +
                ", fedSupplyClass='" + fedSupplyClass + '\'' +
                ", locationCode='" + locationCode + '\'' +
                ", gtMasterText='" + gtMasterText + '\'' +
                ", gtMasterTextClob=" + gtMasterTextClob + '\'' +
                ", warehouse=" + warehouse +
                '}';
    }
}
