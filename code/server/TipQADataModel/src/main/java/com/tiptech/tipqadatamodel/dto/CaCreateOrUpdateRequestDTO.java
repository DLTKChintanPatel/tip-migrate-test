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
 * @author Anand
 */
public class CaCreateOrUpdateRequestDTO {
    //common
    private String loginId;
    private boolean isCaCreating;
    private boolean isCaUpdating;
    private boolean isCaDeleting;
    
    private long typeRev;
    private long casn;
    private String businessUnit;
    private String caSummary;
    private String caPn;
    private String caPo;
    private String caPnRev;
    //Part Description
    private long caLn;
    private String mfgPartNumber;
    private String caCommodity;
    private String caSupPn;
    private BigDecimal caLotQty;
    private BigDecimal caQtyInsp;
    private BigDecimal caQtyNc;
    private Date dateIdentified;
    private Date caDateReq;
    private String caDrawNum;
    private String caBuyer;
    private Date dateResponseReceived;
    private String caDrawRev;
    private String caInspector;
    private Date caExtension;
    private String caPartCriticality;
    private String caType;
    private String caSupplier;
    private String caRev;
    private String caWhoResp;

    public long getTypeRev() {
        return typeRev;
    }

    public void setTypeRev(long typeRev) {
        this.typeRev = typeRev;
    }

    public String getCaWhoResp() {
        return caWhoResp;
    }

    public void setCaWhoResp(String caWhoResp) {
        this.caWhoResp = caWhoResp;
    }
    
    public Long getCasn() {
        return casn;
    }

    public void setCasn(Long casn) {
        this.casn = casn;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public boolean isIsCaCreating() {
        return isCaCreating;
    }

    public void setIsCaCreating(boolean isCaCreating) {
        this.isCaCreating = isCaCreating;
    }

    public boolean isIsCaUpdating() {
        return isCaUpdating;
    }

    public void setIsCaUpdating(boolean isCaUpdating) {
        this.isCaUpdating = isCaUpdating;
    }

    public boolean isIsCaDeleting() {
        return isCaDeleting;
    }

    public void setIsCaDeleting(boolean isCaDeleting) {
        this.isCaDeleting = isCaDeleting;
    }

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }
    
    public String getCaRev() {
        return caRev;
    }

    public void setCaRev(String caRev) {
        this.caRev = caRev;
    }

    public String getCaType() {
        return caType;
    }

    public void setCaType(String caType) {
        this.caType = caType;
    }

    public String getCaSupplier() {
        return caSupplier;
    }

    public void setCaSupplier(String caSupplier) {
        this.caSupplier = caSupplier;
    }

    public Long getCaLn() {
        return caLn;
    }

    public void setCaLn(Long caLn) {
        this.caLn = caLn;
    }

    public BigDecimal getCaLotQty() {
        return caLotQty;
    }

    public void setCaLotQty(BigDecimal caLotQty) {
        this.caLotQty = caLotQty;
    }

    public BigDecimal getCaQtyInsp() {
        return caQtyInsp;
    }

    public void setCaQtyInsp(BigDecimal caQtyInsp) {
        this.caQtyInsp = caQtyInsp;
    }

    public BigDecimal getCaQtyNc() {
        return caQtyNc;
    }

    public void setCaQtyNc(BigDecimal caQtyNc) {
        this.caQtyNc = caQtyNc;
    }

    public Date getDateIdentified() {
        return dateIdentified;
    }

    public void setDateIdentified(Date dateIdentified) {
        this.dateIdentified = dateIdentified;
    }

    public Date getCaDateReq() {
        return caDateReq;
    }

    public void setCaDateReq(Date caDateReq) {
        this.caDateReq = caDateReq;
    }

    public String getCaDrawNum() {
        return caDrawNum;
    }

    public void setCaDrawNum(String caDrawNum) {
        this.caDrawNum = caDrawNum;
    }

    public String getCaBuyer() {
        return caBuyer;
    }

    public void setCaBuyer(String caBuyer) {
        this.caBuyer = caBuyer;
    }

    public Date getDateResponseReceived() {
        return dateResponseReceived;
    }

    public void setDateResponseReceived(Date dateResponseReceived) {
        this.dateResponseReceived = dateResponseReceived;
    }

    public String getCaDrawRev() {
        return caDrawRev;
    }

    public void setCaDrawRev(String caDrawRev) {
        this.caDrawRev = caDrawRev;
    }

    public String getCaInspector() {
        return caInspector;
    }

    public void setCaInspector(String caInspector) {
        this.caInspector = caInspector;
    }

    public Date getCaExtension() {
        return caExtension;
    }

    public void setCaExtension(Date caExtension) {
        this.caExtension = caExtension;
    }

    public String getCaPartCriticality() {
        return caPartCriticality;
    }

    public void setCaPartCriticality(String caPartCriticality) {
        this.caPartCriticality = caPartCriticality;
    }

    public String getCaSupPn() {
        return caSupPn;
    }

    public void setCaSupPn(String caSupPn) {
        this.caSupPn = caSupPn;
    }

    public String getCaSummary() {
        return caSummary;
    }

    public void setCaSummary(String caSummary) {
        this.caSummary = caSummary;
    }

    public String getCaPn() {
        return caPn;
    }

    public void setCaPn(String caPn) {
        this.caPn = caPn;
    }

    public String getCaPo() {
        return caPo;
    }

    public void setCaPo(String caPo) {
        this.caPo = caPo;
    }

    public String getCaPnRev() {
        return caPnRev;
    }

    public void setCaPnRev(String caPnRev) {
        this.caPnRev = caPnRev;
    }

    public String getMfgPartNumber() {
        return mfgPartNumber;
    }

    public void setMfgPartNumber(String mfgPartNumber) {
        this.mfgPartNumber = mfgPartNumber;
    }

    public String getCaCommodity() {
        return caCommodity;
    }

    public void setCaCommodity(String caCommodity) {
        this.caCommodity = caCommodity;
    }
}
