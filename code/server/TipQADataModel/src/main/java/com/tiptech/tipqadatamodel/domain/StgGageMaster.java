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

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;


@Entity
@Table(name = "STG_GAGE_MASTER")
public class StgGageMaster extends StgMasterBase {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "STG_GAGE_MASTER_PK")
    private long stgGageMasterPk;
    @Column(name = "TOOL_NUM", nullable = false, length = 32)
    private String toolNum;
    @Column(name = "STOCK_ROOM", nullable = false, length = 2)
    private String stockRoom;
    @Column(name = "GTYPE", nullable = false, length = 4)
    private String gtype;
    @Column(name = "CATEGORY", length = 5)
    private String category;
    @Column(name = "LOCATION", length = 25)
    private String location;
    @Column(name = "TOOL_NUM_DESC", length = 40)
    private String toolNumDesc;
    @Column(name = "PART_NUMBER", length = 50)
    private String partNumber;
    @Column(name = "PART_REVISION", length = 20)
    private String partRevision;
    @Column(name = "FIXED_ASSET_NUMBER", length = 20)
    private String fixedAssetNumber;
    @Column(name = "PO_NUMBER", length = 20)
    private String poNumber;
    @Column(name = "LINE_NUMBER")
    private Long lineNumber;
    @JsonSerialize(using = JsonDateSerializer.class)
    @JsonDeserialize(using = JsonDateDeserializer.class)
    @Column(name = "PURCHASE_DATE", length = 8)
    private Date purchaseDate;
    @Column(name = "CAL_INT_OR_EXT", nullable = false, length = 1)
    private String calIntOrExt;
    @Column(name = "CERTIFICATE_NUM", length = 60)
    private String certificateNum;
    @Column(name = "FREQUENCY")
    private Long frequency;
    @Column(name = "FREQUENCY_TYPE", length = 8)
    private String frequencyType;
    @Column(name = "COMM_REF_NUM", length = 81)
    private String commRefNum;
    @JsonSerialize(using = JsonDateSerializer.class)
    @JsonDeserialize(using = JsonDateDeserializer.class)
    @Column(name = "LAST_CAL_DATE", length = 8)
    private Date lastCalDate;
    @Column(name = "LAST_CAL_BY", length = 30)
    private String lastCalBy;
    @JsonSerialize(using = JsonDateSerializer.class)
    @JsonDeserialize(using = JsonDateDeserializer.class)
    @Column(name = "CAL_DUE_DATE", length = 8)
    private Date calDueDate;
    @Column(name = "TOTAL_NUM_USES")
    private Long totalNumUses;
    @Column(name = "GT_STATUS_CODE", nullable = false, length = 4)
    private String gtStatusCode;
    @Column(name = "STATUS_CODE_LOGIN", length = 8)
    private String statusCodeLogin;
    @JsonSerialize(using = JsonDateSerializer.class)
    @JsonDeserialize(using = JsonDateDeserializer.class)
    @Column(name = "STATUS_CODE_DATE", length = 8)
    private Date statusCodeDate;
    @Column(name = "MANUFACTURER", length = 25)
    private String manufacturer;
    @Column(name = "MANUFACTURER_SN", length = 40)
    private String manufacturerSn;
    @Column(name = "MODEL_NUM", length = 50)
    private String modelNum;
    @JsonSerialize(using = JsonDateSerializer.class)
    @JsonDeserialize(using = JsonDateDeserializer.class)
    @Column(name = "LAST_ACTIVITY_DATE", length = 8)
    private Date lastActivityDate;
    @Column(name = "CAL_STANDARD", nullable = false, length = 1)
    private String calStandard;
    @Column(name = "ENVIRONMENT_NUM", length = 7)
    private String environmentNum;
    @Column(name = "TOOL_NUM_COST")
    private BigDecimal toolNumCost;
    @Column(name = "RANGE_NUM", length = 50)
    private String rangeNum;
    @Column(name = "USE_AS_TST_STATION", nullable = false, length = 1)
    private String useAsTstStation;
    @JsonSerialize(using = JsonDateSerializer.class)
    @JsonDeserialize(using = JsonDateDeserializer.class)
    @Column(name = "DATE_MODIFIED", length = 8)
    private Date dateModified;
    @Column(name = "WHO_MODIFIED", length = 8)
    private String whoModified;
    @Column(name = "TOOL_CLASS", length = 10)
    private String toolClass;
    @Column(name = "TEST_STATION_NUM", length = 20)
    private String testStationNum;
    @Column(name = "OWNING_DEPARTMENT", length = 20)
    private String owningDepartment;
    @Column(name = "FIRMWARE_REVISION", length = 20)
    private String firmwareRevision;
    @Column(name = "OWNING_CONTRACT", length = 130)
    private String owningContract;
    @Column(name = "CONTRACT_AUTH_DOC", length = 20)
    private String contractAuthDoc;
    @JsonSerialize(using = JsonDateSerializer.class)
    @JsonDeserialize(using = JsonDateDeserializer.class)
    @Column(name = "CONTRACT_AUTH_DATE", length = 8)
    private Date contractAuthDate;
    @JsonSerialize(using = JsonDateSerializer.class)
    @JsonDeserialize(using = JsonDateDeserializer.class)
    @Column(name = "CONTRACT_POST_DATE", length = 8)
    private Date contractPostDate;
    @Column(name = "OWNING_ORGANIZATION", length = 30)
    private String owningOrganization;
    @Column(name = "UNIT_OF_MEASURE", length = 4)
    private String unitOfMeasure;
    @Column(name = "WEIGHT", length = 10)
    private String weight;
    @Column(name = "NATO_STOCKROOM_NUMBER", length = 20)
    private String natoStockroomNumber;
    @Column(name = "LOANTYPE", length = 30)
    private String loantype;
    @Column(name = "INDUSTRIAL_SEC_CLASS", length = 20)
    private String industrialSecClass;
    @Column(name = "CUSTODIAN", length = 30)
    private String custodian;
    @JsonSerialize(using = JsonDateSerializer.class)
    @JsonDeserialize(using = JsonDateDeserializer.class)
    @Column(name = "INV_DATE", length = 8)
    private Date invDate;
    @Column(name = "INV_REF_DOC", length = 20)
    private String invRefDoc;
    @JsonSerialize(using = JsonDateSerializer.class)
    @JsonDeserialize(using = JsonDateDeserializer.class)
    @Column(name = "INV_REF_DOC_DATE", length = 8)
    private Date invRefDocDate;
    @JsonSerialize(using = JsonDateSerializer.class)
    @JsonDeserialize(using = JsonDateDeserializer.class)
    @Column(name = "INV_POST_DATE", length = 8)
    private Date invPostDate;
    @Column(name = "INV_LAST_ACCOUNTED", nullable = false, length = 1)
    private String invLastAccounted;
    @Column(name = "TOOL_QUANTITY")
    private Long toolQuantity;
    @Column(name = "COST")
    private BigDecimal cost;
    @Column(name = "EXTENDED_COST")
    private BigDecimal extendedCost;
    @Column(name = "FED_SUPPLY_CODE", length = 8)
    private String fedSupplyCode;
    @Column(name = "FED_SUPPLY_CLASS", length = 10)
    private String fedSupplyClass;
    @Column(name = "LOCATION_CODE", length = 60)
    private String locationCode;
    @Transient
    private String gtMasterText;
    @JsonIgnore
    @Lob
    @Basic(fetch = FetchType.EAGER)
    @Column(name = "GT_MASTER_TEXT")
    private Clob gtMasterTextClob;
    @Column(name = "WAREHOUSE", length = 8)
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