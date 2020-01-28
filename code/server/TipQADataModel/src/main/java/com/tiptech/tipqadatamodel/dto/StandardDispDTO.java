// LINT_TAG FADCC2F4CCB729044D064E0E183B715CC197C6B8ACD59EE1D0E27EE5E508E25E
package com.tiptech.tipqadatamodel.dto;

import java.math.BigDecimal;

public class StandardDispDTO {
//    private long GStandardDispPk;
//    private long uniquesn;
    private String shortDesc;
    private String businessUnit;
    private Long standardDispMtsn;
    private long attachmentGrp;
    private String factoryCode;
     
    public StandardDispDTO(Object[] queryResult){
        this.shortDesc = (String)queryResult[0];
        this.businessUnit = (String)queryResult[1];
        if (queryResult[2] != null)
            this.standardDispMtsn = ((BigDecimal)queryResult[2]).longValueExact();
        if (queryResult[3] != null)
            this.attachmentGrp = ((BigDecimal)queryResult[3]).longValueExact();
        this.factoryCode = (String)queryResult[4];
    }    
//    public long getGStandardDispPk() {
//        return GStandardDispPk;
//    }
//
//    public void setGStandardDispPk(long GStandardDispPk) {
//        this.GStandardDispPk = GStandardDispPk;
//    }
//
//    public long getUniquesn() {
//        return uniquesn;
//    }
//
//    public void setUniquesn(long uniquesn) {
//        this.uniquesn = uniquesn;
//    }

    public String getShortDesc() {
        return shortDesc;
    }

    public void setShortDesc(String shortDesc) {
        this.shortDesc = shortDesc;
    }

    public Long getStandardDispMtsn() {
        return standardDispMtsn;
    }

    public void setStandardDispMtsn(Long standardDispMtsn) {
        this.standardDispMtsn = standardDispMtsn;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public long getAttachmentGrp() {
        return attachmentGrp;
    }

    public void setAttachmentGrp(long attachmentGrp) {
        this.attachmentGrp = attachmentGrp;
    }

    public String getFactoryCode() {
        return factoryCode;
    }

    public void setFactoryCode(String factoryCode) {
        this.factoryCode = factoryCode;
    }
}
