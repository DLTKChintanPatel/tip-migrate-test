package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.enums.RecordStatus;
import java.util.Date;

/**
 *
 * @author Rich Werning
 */
public class PortalRequestDTO {
    private String loginId;
    private String supplier;
    private String customer;
    private String businessUnit;
    private String masterBusinessUnit;
    private String siteCode;
    private Boolean activateSupplierBySiteCode;
    private RecordStatus recordStatus;

    public String getSupplier() {
        return supplier;
    }

    public void setSupplier(String supplier) {
        this.supplier = supplier;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getMasterBusinessUnit() {
        return masterBusinessUnit;
    }

    public void setMasterBusinessUnit(String MBU) {
        this.masterBusinessUnit = MBU;
    }

    public String getSiteCode() {
        return siteCode;
    }

    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
    }

    public Boolean getActivateSupplierBySiteCode() {
        return activateSupplierBySiteCode;
    }

    public void setActivateSupplierBySiteCode(Boolean activateSupplierBySiteCode) {
        this.activateSupplierBySiteCode = activateSupplierBySiteCode;
    }

    public String getCustomer() {
        return customer;
    }

    public void setCustomer(String customer) {
        this.customer = customer;
    }

    public RecordStatus getRecordStatus() {
        return recordStatus;
    }

    public void setRecordStatus(RecordStatus recordStatus) {
        this.recordStatus = recordStatus;
    }

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }
    
}
