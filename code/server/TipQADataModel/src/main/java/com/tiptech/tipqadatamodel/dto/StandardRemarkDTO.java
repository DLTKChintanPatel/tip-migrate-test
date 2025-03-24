//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqadatamodel.dto;

import java.math.BigDecimal;

public class StandardRemarkDTO {

    private String shortDesc;
    private String businessUnit;
    private Long standardTextMtsn;
    private Long attachmentGrp;
    private long attachmentGrpTemplate;

    public StandardRemarkDTO () {
    }

    public StandardRemarkDTO ( Object[] queryResult ) {
        this.shortDesc = (String) queryResult[0];
        this.businessUnit = (String) queryResult[1];
        if ( queryResult[2] != null ) {
            this.standardTextMtsn = ( (BigDecimal) queryResult[2] ).longValueExact();
        }
        if ( queryResult[3] != null ) {
            this.attachmentGrp = ( (BigDecimal) queryResult[3] ).longValueExact();
        }
        if (queryResult[4] != null) {
            this.attachmentGrpTemplate = ((Number) queryResult[4]).longValue();
        }
    }

    public String getShortDesc () {
        return shortDesc;
    }

    public void setShortDesc ( String shortDesc ) {
        this.shortDesc = shortDesc;
    }

    public String getBusinessUnit () {
        return businessUnit;
    }

    public void setBusinessUnit ( String businessUnit ) {
        this.businessUnit = businessUnit;
    }

    public Long getStandardTextMtsn () {
        return standardTextMtsn;
    }

    public void setStandardTextMtsn ( Long standardTextMtsn ) {
        this.standardTextMtsn = standardTextMtsn;
    }

    public Long getAttachmentGrp () {
        return attachmentGrp;
    }

    public void setAttachmentGrp ( Long attachmentGrp ) {
        this.attachmentGrp = attachmentGrp;
    }

    public long getAttachmentGrpTemplate() {
        return attachmentGrpTemplate;
    }

    public void setAttachmentGrpTemplate(long attachmentGrpTemplate) {
        this.attachmentGrpTemplate = attachmentGrpTemplate;
    }
}
