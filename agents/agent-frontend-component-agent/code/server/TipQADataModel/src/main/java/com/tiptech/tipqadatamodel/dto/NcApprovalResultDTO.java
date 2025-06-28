// LINT_TAG DE2AAB981E2618880140A8F45F4409E4C7C6D109523109E54F18A71EB09F100B
//Matthew P. Menze, Saturn Systems - 2016
package com.tiptech.tipqadatamodel.dto;

import java.math.BigDecimal;
import java.util.Date;

public class NcApprovalResultDTO {
    
    private Long ncApprovalsPk;
    private String ncType;
    private String approvalGroup;
    private String disposition;
    private Long asmntOrder;
    private String applyToWa;
    private String applyToPopup;
    private String businessUnit;
    private String locateCode;
    private Date dateModified;
    private String whoModified;
    private BigDecimal minimumExtendedCost;
    private BigDecimal maximumExtendedCost;
    private String forceLoginidUse;

    public NcApprovalResultDTO(Object[] queryResult){
        this.ncType = (String)queryResult[0];
        this.approvalGroup = (String)queryResult[1];
        this.disposition = (String)queryResult[2];
        this.asmntOrder = (queryResult[3] != null) ? ((BigDecimal)queryResult[3]).longValue() : 0;
        this.applyToWa = (String)queryResult[4];
        this.applyToPopup = (String)queryResult[5];
        this.businessUnit = (String)queryResult[6];
        this.locateCode = (String)queryResult[7];
        this.dateModified = (Date)queryResult[8];
        this.whoModified = (String)queryResult[9];
        this.ncApprovalsPk = (queryResult[10] != null) ? ((BigDecimal)queryResult[10]).longValue() : 0;
        this.minimumExtendedCost = (BigDecimal)queryResult[11];;
        this.maximumExtendedCost = (BigDecimal)queryResult[12];;
        this.forceLoginidUse = (String)queryResult[13];
    }
    
    public Long getNcApprovalsPk() {
        return ncApprovalsPk;
    }

    public void setNcApprovalsPk(Long ncApprovalsPk) {
        this.ncApprovalsPk = ncApprovalsPk;
    }

    public String getNcType() {
        return ncType;
    }

    public void setNcType(String ncType) {
        this.ncType = ncType;
    }

    public String getApprovalGroup() {
        return approvalGroup;
    }

    public void setApprovalGroup(String approvalGroup) {
        this.approvalGroup = approvalGroup;
    }

    public String getDisposition() {
        return disposition;
    }

    public void setDisposition(String disposition) {
        this.disposition = disposition;
    }

    public Long getAsmntOrder() {
        return asmntOrder;
    }

    public void setAsmntOrder(Long asmntOrder) {
        this.asmntOrder = asmntOrder;
    }

    public String getApplyToWa() {
        return applyToWa;
    }

    public void setApplyToWa(String applyToWa) {
        this.applyToWa = applyToWa;
    }

    public String getApplyToPopup() {
        return applyToPopup;
    }

    public void setApplyToPopup(String applyToPopup) {
        this.applyToPopup = applyToPopup;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getLocateCode() {
        return locateCode;
    }

    public void setLocateCode(String locateCode) {
        this.locateCode = locateCode;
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

    public BigDecimal getMinimumExtendedCost() {
        return minimumExtendedCost;
    }

    public void setMinimumExtendedCost(BigDecimal minimumExtendedCost) {
        this.minimumExtendedCost = minimumExtendedCost;
    }

    public BigDecimal getMaximumExtendedCost() {
        return maximumExtendedCost;
    }

    public void setMaximumExtendedCost(BigDecimal maximumExtendedCost) {
        this.maximumExtendedCost = maximumExtendedCost;
    }

    public String getForceLoginidUse() {
        return forceLoginidUse;
    }

    public void setForceLoginidUse(String forceLoginidUse) {
        this.forceLoginidUse = forceLoginidUse;
    }
    
}
