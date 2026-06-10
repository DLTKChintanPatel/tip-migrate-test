// LINT_TAG 702677F315A0307A19ABE6C828B118EFE9FB8A713CC8614172E17F869D5413C5
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.RiTransact;
import com.tiptech.tipqadatamodel.dto.RequestDTO;
import org.apache.commons.lang3.StringUtils;

import java.util.List;

/**
 *
 * @author Paul
 */
public class RiSkipLotRequestDTO extends RequestDTO {
    private Long risn;
    private String businessUnit;
    private String lotResultText;
    private Long attachmentGrp;
    private boolean labelPrint;
    private List<RiTransact> transactList;
    private Boolean userAcceptedAllWarnings;

    private String partRevision;
    private String manufacturer;
    private String factoryCode;
    private String location;
    private String supplier;
    private String siteCode;
    private String iitype;
    private String reinspect;
    private String faiIncomplete;
    private String programCode;

    boolean skipUsingSourceInspection;
    boolean skipUsingCertifiedSupPart;
    private String sourceInspectionUsed;

    private List<String> userAcceptedWarnings;

    public RiSkipLotRequestDTO() {}

    public Long getRisn() {
        return risn;
    }

    public void setRisn(Long risn) {
        this.risn = risn;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getLotResultText() {
        return lotResultText;
    }

    public void setLotResultText(String lotResultText) {
        this.lotResultText = lotResultText;
    }

    public Long getAttachmentGrp() {
        return attachmentGrp;
    }

    public void setAttachmentGrp(Long attachmentGrp) {
        this.attachmentGrp = attachmentGrp;
    }

    public boolean isLabelPrint() {
        return labelPrint;
    }

    public void setLabelPrint(boolean labelPrint) {
        this.labelPrint = labelPrint;
    }

    public List<RiTransact> getTransactList() {
        return transactList;
    }

    public void setTransactList(List<RiTransact> transactList) {
        this.transactList = transactList;
    }

    public Boolean getUserAcceptedAllWarnings() {
        return userAcceptedAllWarnings;
    }

    public void setUserAcceptedAllWarnings(Boolean userAcceptedAllWarnings) {
        this.userAcceptedAllWarnings = userAcceptedAllWarnings;
    }

    public String getPartRevision() {
        return partRevision;
    }

    public void setPartRevision(String partRevision) {
        this.partRevision = partRevision;
    }

    public String getManufacturer() {
        return manufacturer;
    }

    public void setManufacturer(String manufacturer) {
        this.manufacturer = manufacturer;
    }

    public String getFactoryCode() {
        return factoryCode;
    }

    public void setFactoryCode(String factoryCode) {
        this.factoryCode = factoryCode;
    }

    public String getLocation() {
        return location;
    }

    public void setLocation(String location) {
        this.location = location;
    }

    public String getSupplier() {
        return supplier;
    }

    public void setSupplier(String supplier) {
        this.supplier = supplier;
    }

    public String getSiteCode() {
        return siteCode;
    }

    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
    }

    public String getIitype() {
        return iitype;
    }

    public void setIitype(String iitype) {
        this.iitype = iitype;
    }

    public String getReinspect() {
        return reinspect;
    }

    public void setReinspect(String reinspect) {
        this.reinspect = reinspect;
    }

    public String getFaiIncomplete() {
        return faiIncomplete;
    }

    public void setFaiIncomplete(String faiIncomplete) {
        this.faiIncomplete = faiIncomplete;
    }

    public String getProgramCode() {
        return programCode;
    }

    public void setProgramCode(String programCode) {
        this.programCode = programCode;
    }

    public boolean isSkipUsingSourceInspection() {
        return skipUsingSourceInspection;
    }

    public void setSkipUsingSourceInspection(boolean skipUsingSourceInspection) {
        this.skipUsingSourceInspection = skipUsingSourceInspection;
    }

    public boolean isSkipUsingCertifiedSupPart() {
        return skipUsingCertifiedSupPart;
    }

    public void setSkipUsingCertifiedSupPart(boolean skipUsingCertifiedSupPart) {
        this.skipUsingCertifiedSupPart = skipUsingCertifiedSupPart;
    }

    public String getSourceInspectionUsed() {
        return sourceInspectionUsed;
    }

    public void setSourceInspectionUsed(String sourceInspectionUsed) {
        this.sourceInspectionUsed = sourceInspectionUsed;
    }

    public List<String> getUserAcceptedWarnings() {
        return userAcceptedWarnings;
    }

    public void setUserAcceptedWarnings(List<String> userAcceptedWarnings) {
        this.userAcceptedWarnings = userAcceptedWarnings;
    }
    @Override
    protected StringBuffer validateMsg() {
        StringBuffer message = null;
        if(StringUtils.isEmpty(businessUnit)) {
            message = addMessage(message, "\nBusiness Unit : ");
            message.append(businessUnit);
        }
        if(risn == null || risn == 0) {
            message = addMessage(message, "\nRISN : ");
            message.append(risn);
        }
        return message;
    }
}
