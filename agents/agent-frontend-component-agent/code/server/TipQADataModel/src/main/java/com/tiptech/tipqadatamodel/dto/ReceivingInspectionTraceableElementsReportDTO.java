// LINT_TAG A868BFBBADD4C2331D45BDE859B0410AB53AD28B39C3C70AF0943A7C48470E46
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.math.BigDecimal;
import java.util.Date;

/**
 *
 * @author Dhaivat
 */
public class ReceivingInspectionTraceableElementsReportDTO extends BaseDTO {

    private BigDecimal riTransactPk;
    private String receiverNum;
    private String partNumber;
    private String beginningSn;
    private String endingSn;
    private String action;
    private String RStatus;
    private String whoResp;
    private BigDecimal qtySn;
    private BigDecimal riNcsn;
    private Date dateTransact;
    private BigDecimal riTransactSn;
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
    private BigDecimal hostSerialLotSubKey;
    private BigDecimal hostTransQty;
    private BigDecimal revision;
    private BigDecimal modLinkTransactSn;
    private String siteCode;
    private String ardNumber;
    private String manufacturer;
    private String systemLot;
    private String hostOrderNumber;
    private Date shelfLifeExpire;
   private String manufacturerDesc; 
   
   public ReceivingInspectionTraceableElementsReportDTO() {
       
   }

    public ReceivingInspectionTraceableElementsReportDTO(Object[] element) {
        this.receiverNum = (String) element[0];
        this.partNumber = (String) element[1];
        this.beginningSn = (String) element[2];
        this.endingSn = (String) element[3];
        this.action = (String) element[4];
        this.RStatus = (String) element[5];
        this.whoResp = (String) element[6];

        this.qtySn = (BigDecimal) element[7];
        this.riNcsn = (BigDecimal) element[8];
        this.dateTransact = (element[9] != null) ? (Date) element[9] : null;

        // this.dateTransact = (String) element[2];      kkkkkkkkkkkkkk
        this.riTransactSn = (BigDecimal) element[10];
        this.businessUnit = (String) element[11];
        this.supplierSn = (String) element[12];
        this.usedInReceipt = (String) element[13];

        this.uidConfirmed = (String) element[14];
        //this.dateConfirmed = (BigDecimal) element[1]; kkkkkkddddddd
        this.dateConfirmed = (element[15] != null) ? (Date) element[15] : null;
        this.whoConfirmed = (String) element[16];
        this.storedUid = (String) element[17];
        this.dateCode = (String) element[18];
        this.lotCode = (String) element[19];
        this.heatCode = (String) element[20];

        this.traceCode = (String) element[21];
        this.rawUid = (String) element[22];
        this.concatenatedUid = (String) element[23];
        this.hostSerialLotSubKey = (BigDecimal) element[24];
        this.hostTransQty = (BigDecimal) element[25];
        this.revision = (BigDecimal) element[26];
        this.modLinkTransactSn = (BigDecimal) element[27];

        this.siteCode = (String) element[28];
        this.ardNumber = (String) element[29];
        this.manufacturer = (String) element[30];
        this.systemLot = (String) element[31];
        this.hostOrderNumber = (String) element[32];
        this.riTransactPk=(BigDecimal) element[33];
        // this.shelfLifeExpire = (String) element[5]; dddddddddddddd
        this.shelfLifeExpire = (element[34] != null) ? (Date) element[34] : null;
        this.manufacturerDesc = (String) element[35]; 
        

    }

    public BigDecimal getRiTransactPk() {
        return riTransactPk;
    }

    public void setRiTransactPk(BigDecimal riTransactPk) {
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

    public BigDecimal getRiNcsn() {
        return riNcsn;
    }

    public void setRiNcsn(BigDecimal riNcsn) {
        this.riNcsn = riNcsn;
    }

    public Date getDateTransact() {
        return dateTransact;
    }

    public void setDateTransact(Date dateTransact) {
        this.dateTransact = dateTransact;
    }

    public BigDecimal getRiTransactSn() {
        return riTransactSn;
    }

    public void setRiTransactSn(BigDecimal riTransactSn) {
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

    public BigDecimal getHostSerialLotSubKey() {
        return hostSerialLotSubKey;
    }

    public void setHostSerialLotSubKey(BigDecimal hostSerialLotSubKey) {
        this.hostSerialLotSubKey = hostSerialLotSubKey;
    }

    public BigDecimal getHostTransQty() {
        return hostTransQty;
    }

    public void setHostTransQty(BigDecimal hostTransQty) {
        this.hostTransQty = hostTransQty;
    }

    public BigDecimal getRevision() {
        return revision;
    }

    public void setRevision(BigDecimal revision) {
        this.revision = revision;
    }

    public BigDecimal getModLinkTransactSn() {
        return modLinkTransactSn;
    }

    public void setModLinkTransactSn(BigDecimal modLinkTransactSn) {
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

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }

    public String getManufacturerDesc() {
        return manufacturerDesc;
    }

    public void setManufacturerDesc(String manufacturerDesc) {
        this.manufacturerDesc = manufacturerDesc;
    }
    

}
