// LINT_TAG 52057D31C96067544C600F37A6BDB66AAA2C13DCEA1AF6B5D8BCCD348FBA32AD
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class ReceivingInspectionReceivingLotResultReportDTO extends BaseDTO {

    private String receiverNum;
    private String beginningSn;
    private String action;
    private String businessUnit;
    private String whoResp;
    private BigDecimal riNcsn;
    private Date dateTransact;
    private Date shelfLifeExpire;
    private String ncStatus;
    private String ncNumber;
    private String supplierSn;
    
    private List<ReceivingInspectionNonconformanceInformationReportDTO>  ncList =new ArrayList<>();
    
    public ReceivingInspectionReceivingLotResultReportDTO() {
        
    }

    public ReceivingInspectionReceivingLotResultReportDTO(Object[] element) {
        this.receiverNum = (String) element[0];
        this.beginningSn = (String) element[1];
        this.action = (String) element[2];
        this.businessUnit = (String) element[3];
        this.whoResp = (String) element[4];
        this.riNcsn = (BigDecimal) element[5];
        this.dateTransact = (element[6] != null) ? (Date) element[6] : null;
        this.shelfLifeExpire = (element[7] != null) ? (Date) element[7] : null;
        this.ncStatus = (String) element[8];
        this.ncNumber = (String) element[9];
        this.supplierSn = (String) element[10];

    }

    public String getReceiverNum() {
        return receiverNum;
    }

    public void setReceiverNum(String receiverNum) {
        this.receiverNum = receiverNum;
    }

    public String getBeginningSn() {
        return beginningSn;
    }

    public void setBeginningSn(String beginningSn) {
        this.beginningSn = beginningSn;
    }

    public String getAction() {
        return action;
    }

    public void setAction(String action) {
        this.action = action;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getWhoResp() {
        return whoResp;
    }

    public void setWhoResp(String whoResp) {
        this.whoResp = whoResp;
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

    public Date getShelfLifeExpire() {
        return shelfLifeExpire;
    }

    public void setShelfLifeExpire(Date shelfLifeExpire) {
        this.shelfLifeExpire = shelfLifeExpire;
    }

    public String getNcStatus() {
        return ncStatus;
    }

    public void setNcStatus(String ncStatus) {
        this.ncStatus = ncStatus;
    }

    public String getNcNumber() {
        return ncNumber;
    }

    public void setNcNumber(String ncNumber) {
        this.ncNumber = ncNumber;
    }

    public String getSupplierSn() {
        return supplierSn;
    }

    public void setSupplierSn(String supplierSn) {
        this.supplierSn = supplierSn;
    }

   
    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }

    public List<ReceivingInspectionNonconformanceInformationReportDTO> getNcList() {
        return ncList;
    }

    public void setNcList(List<ReceivingInspectionNonconformanceInformationReportDTO> ncList) {
        this.ncList = ncList;
    }
    
    

}
