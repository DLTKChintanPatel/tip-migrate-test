/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.math.BigDecimal;

/**
 *
 * @author Dhaivat
 */
public class CaLinkedDocumentInsertRequestDTO extends BaseRequestDTO {
    
    private String caNumber;
    private BigDecimal caSn;
    private String oldCaNumber;
    private BigDecimal oldCaSn;
    private String modLinkFrom;
    private BigDecimal modLinkSn;
    private String modLinkNum;
    private String isMaster;
    private String loginId;
    
    public CaLinkedDocumentInsertRequestDTO() {}
    
    public String getCaNumber() {
        return caNumber;
    }
    
    public void setCaNumber(String caNumber) {
        this.caNumber = caNumber;
    }
    
    public BigDecimal getCaSn() {
        return caSn;
    }
    
    public void setCaSn(BigDecimal caSn) {
        this.caSn = caSn;
    }
    
    public String getOldCaNumber() {
        return oldCaNumber;
    }
    
    public void setOldCaNumber(String oldCaNumber) {
        this.oldCaNumber = oldCaNumber;
    }
    
    public BigDecimal getOldCaSn() {
        return oldCaSn;
    }
    
    public void setOldCaSn(BigDecimal oldCaSn) {
        this.oldCaSn = oldCaSn;
    }
    
    public String getModLinkFrom() {
        return modLinkFrom;
    }
    
    public void setModLinkFrom(String modLinkFrom) {
        this.modLinkFrom = modLinkFrom;
    }
    
    public BigDecimal getModLinkSn() {
        return modLinkSn;
    }
    
    public void setModLinkSn(BigDecimal modLinkSn) {
        this.modLinkSn = modLinkSn;
    }
    
    public String getModLinkNum() {
        return modLinkNum;
    }
    
    public void setModLinkNum(String modLinkNum) {
        this.modLinkNum = modLinkNum;
    }
    
    public String getIsMaster() {
        return isMaster;
    }
    
    public void setIsMaster(String isMaster) {
        this.isMaster = isMaster;
    }
    
    public String getLoginId() {
        return loginId;
    }
    
    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }
    
    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null || this.getLoginId() == null || this.getModLinkFrom() == null || this.getModLinkSn() == null || this.getModLinkNum() == null || this.getIsMaster() == null) {
            String message = "Insert CA linked document request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit() + "\n login ID : " + getLoginId() + "\nMod Link From : " + getModLinkFrom() + "\nMod Link Sn : " + getModLinkSn() + "\nMod LInk Num : " + getModLinkNum() + "\nIs Master : " + getIsMaster();
            throw new IllegalArgumentException(message);
        }
        result = true;

        return result;
    }

}
