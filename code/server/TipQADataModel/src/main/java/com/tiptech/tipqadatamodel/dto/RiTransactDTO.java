// LINT_TAG 32E2D6BA47D60AB7B1635E13614B29E6F2B6459D260BB178B7E8073A5D5FA3D1
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedSerializer;
import java.math.BigDecimal;
import java.util.Date;

/**
 *
 * @author Paul
 */
public class RiTransactDTO {

    // riTransact fields
    private long riTransactPk;
    private String receiverNum;
    private String partNumber;
    private String beginningSn;
    private String endingSn;
    private String action;
    private String RStatus;
    private String whoResp;
    private BigDecimal qtySn;
    private Long riNcsn;
    @JsonSerialize(using=JsonDateDetailedSerializer.class)
    @JsonDeserialize(using=JsonDateDetailedDeserializer.class)
    private Date dateTransact;
    private long riTransactSn;
    private String businessUnit;
    private String supplierSn;
    private String usedInReceipt;
    private String uidConfirmed;
    private Date dateConfirmed;
    private String whoConfirmed;
    private String storedUid;
    private String dateCode;
    private String lotCode;
    private String heatCode;
    private String traceCode;
    private String rawUid;
    private String concatenatedUid;
    private Long hostSerialLotSubKey;
    private BigDecimal hostTransQty;
    private long revision;
    private Long modLinkTransactSn;
    private String siteCode;
    private String ardNumber;
    private String manufacturer;
    private String systemLot;
    private String hostOrderNumber;
    @JsonSerialize(using=JsonDateDetailedSerializer.class)
    @JsonDeserialize(using=JsonDateDetailedDeserializer.class)
    private Date shelfLifeExpire;
    private String inventoryItemNumber;
    
    // non-riTransact fields
    private String manufacturerDesc;
    private String configCreated;
    private String ncnumber;
    private String ncStatus;

    //custom data segment fields
    private String custom1;
    private String custom2;
    private String custom3;

    public RiTransactDTO() {
    }

    public long getRiTransactPk() {
        return riTransactPk;
    }

    public void setRiTransactPk(long riTransactPk) {
        this.riTransactPk = riTransactPk;
    }

    public String getReceiverNum() {
        return receiverNum;
    }

    public void setReceiverNum(String receiverNum) {
        this.receiverNum = receiverNum;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getBeginningSn() {
        return beginningSn;
    }

    public void setBeginningSn(String beginningSn) {
        this.beginningSn = beginningSn;
    }

    public String getEndingSn() {
        return endingSn;
    }

    public void setEndingSn(String endingSn) {
        this.endingSn = endingSn;
    }

    public String getAction() {
        return action;
    }

    public void setAction(String action) {
        this.action = action;
    }

    public String getRStatus() {
        return RStatus;
    }

    public void setRStatus(String RStatus) {
        this.RStatus = RStatus;
    }

    public String getWhoResp() {
        return whoResp;
    }

    public void setWhoResp(String whoResp) {
        this.whoResp = whoResp;
    }

    public BigDecimal getQtySn() {
        return qtySn;
    }

    public void setQtySn(BigDecimal qtySn) {
        this.qtySn = qtySn;
    }

    public Long getRiNcsn() {
        return riNcsn;
    }

    public void setRiNcsn(Long riNcsn) {
        this.riNcsn = riNcsn;
    }

    public Date getDateTransact() {
        return dateTransact;
    }

    public void setDateTransact(Date dateTransact) {
        this.dateTransact = dateTransact;
    }

    public long getRiTransactSn() {
        return riTransactSn;
    }

    public void setRiTransactSn(long riTransactSn) {
        this.riTransactSn = riTransactSn;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getSupplierSn() {
        return supplierSn;
    }

    public void setSupplierSn(String supplierSn) {
        this.supplierSn = supplierSn;
    }

    public String getUsedInReceipt() {
        return usedInReceipt;
    }

    public void setUsedInReceipt(String usedInReceipt) {
        this.usedInReceipt = usedInReceipt;
    }

    public String getUidConfirmed() {
        return uidConfirmed;
    }

    public void setUidConfirmed(String uidConfirmed) {
        this.uidConfirmed = uidConfirmed;
    }

    public Date getDateConfirmed() {
        return dateConfirmed;
    }

    public void setDateConfirmed(Date dateConfirmed) {
        this.dateConfirmed = dateConfirmed;
    }

    public String getWhoConfirmed() {
        return whoConfirmed;
    }

    public void setWhoConfirmed(String whoConfirmed) {
        this.whoConfirmed = whoConfirmed;
    }

    public String getStoredUid() {
        return storedUid;
    }

    public void setStoredUid(String storedUid) {
        this.storedUid = storedUid;
    }

    public String getDateCode() {
        return dateCode;
    }

    public void setDateCode(String dateCode) {
        this.dateCode = dateCode;
    }

    public String getLotCode() {
        return lotCode;
    }

    public void setLotCode(String lotCode) {
        this.lotCode = lotCode;
    }

    public String getHeatCode() {
        return heatCode;
    }

    public void setHeatCode(String heatCode) {
        this.heatCode = heatCode;
    }

    public String getTraceCode() {
        return traceCode;
    }

    public void setTraceCode(String traceCode) {
        this.traceCode = traceCode;
    }

    public String getRawUid() {
        return rawUid;
    }

    public void setRawUid(String rawUid) {
        this.rawUid = rawUid;
    }

    public String getConcatenatedUid() {
        return concatenatedUid;
    }

    public void setConcatenatedUid(String concatenatedUid) {
        this.concatenatedUid = concatenatedUid;
    }

    public Long getHostSerialLotSubKey() {
        return hostSerialLotSubKey;
    }

    public void setHostSerialLotSubKey(Long hostSerialLotSubKey) {
        this.hostSerialLotSubKey = hostSerialLotSubKey;
    }

    public BigDecimal getHostTransQty() {
        return hostTransQty;
    }

    public void setHostTransQty(BigDecimal hostTransQty) {
        this.hostTransQty = hostTransQty;
    }

    public long getRevision() {
        return revision;
    }

    public void setRevision(long revision) {
        this.revision = revision;
    }

    public Long getModLinkTransactSn() {
        return modLinkTransactSn;
    }

    public void setModLinkTransactSn(Long modLinkTransactSn) {
        this.modLinkTransactSn = modLinkTransactSn;
    }

    public String getSiteCode() {
        return siteCode;
    }

    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
    }

    public String getArdNumber() {
        return ardNumber;
    }

    public void setArdNumber(String ardNumber) {
        this.ardNumber = ardNumber;
    }

    public String getManufacturer() {
        return manufacturer;
    }

    public void setManufacturer(String manufacturer) {
        this.manufacturer = manufacturer;
    }

    public String getManufacturerDesc() {
        return manufacturerDesc;
    }

    public void setManufacturerDesc(String manufacturerDesc) {
        this.manufacturerDesc = manufacturerDesc;
    }

    public String getSystemLot() {
        return systemLot;
    }

    public void setSystemLot(String systemLot) {
        this.systemLot = systemLot;
    }

    public String getHostOrderNumber() {
        return hostOrderNumber;
    }

    public void setHostOrderNumber(String hostOrderNumber) {
        this.hostOrderNumber = hostOrderNumber;
    }

    public Date getShelfLifeExpire() {
        return shelfLifeExpire;
    }

    public void setShelfLifeExpire(Date shelfLifeExpire) {
        this.shelfLifeExpire = shelfLifeExpire;
    }

    public String getConfigCreated() {
        return configCreated;
    }

    public String getInventoryItemNumber() {
        return inventoryItemNumber;
    }

    public void setInventoryItemNumber(String inventoryItemNumber) {
        this.inventoryItemNumber = inventoryItemNumber;
    }
    
    public void setConfigCreated(String configCreated) {
        this.configCreated = configCreated;
    }

    public String getNcnumber() {
        return ncnumber;
    }

    public void setNcnumber(String ncnumber) {
        this.ncnumber = ncnumber;
    }

    public String getNcStatus() {
        return ncStatus;
    }

    public void setNcStatus(String ncStatus) {
        this.ncStatus = ncStatus;
    }

    public String getCustom1() {
        return custom1;
    }

    public void setCustom1(String custom1) {
        this.custom1 = custom1;
    }

    public String getCustom2() {
        return custom2;
    }

    public void setCustom2(String custom2) {
        this.custom2 = custom2;
    }

    public String getCustom3() {
        return custom3;
    }

    public void setCustom3(String custom3) {
        this.custom3 = custom3;
    }

    @Override
    public String toString() {
        return "RiTransactDTO{" + "riTransactPk=" + riTransactPk + ", receiverNum=" + receiverNum + ", partNumber=" + partNumber + ", beginningSn=" + beginningSn + ", endingSn=" + endingSn + ", action=" + action + ", RStatus=" + RStatus + ", whoResp=" + whoResp + ", qtySn=" + qtySn + ", riNcsn=" + riNcsn + ", dateTransact=" + dateTransact + ", riTransactSn=" + riTransactSn + ", businessUnit=" + businessUnit + ", supplierSn=" + supplierSn + ", usedInReceipt=" + usedInReceipt + ", uidConfirmed=" + uidConfirmed + ", dateConfirmed=" + dateConfirmed + ", whoConfirmed=" + whoConfirmed + ", storedUid=" + storedUid + ", dateCode=" + dateCode + ", lotCode=" + lotCode + ", heatCode=" + heatCode + ", traceCode=" + traceCode + ", rawUid=" + rawUid + ", concatenatedUid=" + concatenatedUid + ", hostSerialLotSubKey=" + hostSerialLotSubKey + ", hostTransQty=" + hostTransQty + ", revision=" + revision + ", modLinkTransactSn=" + modLinkTransactSn + ", siteCode=" + siteCode + ", ardNumber=" + ardNumber + ", manufacturer=" + manufacturer + ", manufacturerDesc=" + manufacturerDesc + ", systemLot=" + systemLot + ", hostOrderNumber=" + hostOrderNumber + ", shelfLifeExpire=" + shelfLifeExpire + '}';
    }

}
