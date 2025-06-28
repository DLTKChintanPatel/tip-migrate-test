package com.tiptech.tipqadatamodel.dto;

import java.util.Date;
import java.math.BigDecimal;

/**
 *
 * @author Rich Werning
 */
public class SupplierPurchaseResponseDTO extends BaseDTO{

    private String siteCode;
    private String poNumber;
    private Long poLineNumber;
    private String poLineStatus;
    private String partNumber;
    private String partRevision;
    private String commRefNum;
    private String partGroup;
    private Date dateScheduled;
    private Date datePromised;
    private String businessUnit;

    public String getSiteCode() {
        return siteCode;
    }

    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
    }

    public String getPoNumber() {
        return poNumber;
    }

    public void setPoNumber(String poNumber) {
        this.poNumber = poNumber;
    }

    public Long getPoLineNumber() {
        return poLineNumber;
    }

    public void setPoLineNumber(Long poLineNumber) {
        this.poLineNumber = poLineNumber;
    }

    public void setPoLineNumber(BigDecimal poLineNumber){
        this.poLineNumber = poLineNumber.longValue();
    }

    public String getPoLineStatus() {
        return poLineStatus;
    }

    public void setPoLineStatus(String poLineStatus) {
        this.poLineStatus = poLineStatus;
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

    public String getCommRefNum() {
        return commRefNum;
    }

    public void setCommRefNum(String commRefNum) {
        this.commRefNum = commRefNum;
    }
    
    public String getPartGroup() {
        return partGroup;
    }

    public void setPartGroup(String partGroup) {
        this.partGroup = partGroup;
    }

    public Date getDateScheduled() {
        return dateScheduled;
    }

    public void setDateScheduled(Date dateScheduled) {
        this.dateScheduled = dateScheduled;
    }

    public Date getDatePromised() {
        return datePromised;
    }

    public void setDatePromised(Date datePromised) {
        this.datePromised = datePromised;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
    
}
