// LINT_TAG 1D5AD9B406FA322450634B1EBB7682694B2769535FAE7E5FEFB16B2379247BE0
//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqadatamodel.dto;

import java.math.BigDecimal;

public class IPStandardRemarkDTO {
    
    private String shortDesc;
    private String businessUnit;
    private Long standardTextMtsn;
    private Long attachmentGrp;

    public IPStandardRemarkDTO(Object[] queryResult){
        this.shortDesc = (String)queryResult[0];
        this.businessUnit = (String)queryResult[1];
        if (queryResult[2] != null) {
            this.standardTextMtsn = ((BigDecimal) queryResult[2]).longValueExact();
        }
        if (queryResult[3] != null) {
            this.attachmentGrp = ((BigDecimal) queryResult[3]).longValueExact();
        }
    }
    
    public String getShortDesc() {
        return shortDesc;
    }

    public void setShortDesc(String shortDesc) {
        this.shortDesc = shortDesc;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public Long getStandardTextMtsn() {
        return standardTextMtsn;
    }

    public void setStandardTextMtsn(Long standardTextMtsn) {
        this.standardTextMtsn = standardTextMtsn;
    }

    public Long getAttachmentGrp() {
        return attachmentGrp;
    }

    public void setAttachmentGrp(Long attachmentGrp) {
        this.attachmentGrp = attachmentGrp;
    }
}
