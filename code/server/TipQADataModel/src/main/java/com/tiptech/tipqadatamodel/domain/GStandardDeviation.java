// LINT_TAG 9345F0731F17100FD879C8F06A87D4893096B06706FDDF1FCD7D2709E98B620E
package com.tiptech.tipqadatamodel.domain;

import java.math.BigDecimal;

public class GStandardDeviation extends DomainBase {
    private String sampleCode;
    private String inspectionLevel;
    private Long sampleSize;
    private BigDecimal kvalue;    
    private BigDecimal fvalue;
    private String businessUnit;

    public String getSampleCode() {
        return sampleCode;
    }

    public void setSampleCode(String sampleCode) {
        this.sampleCode = sampleCode;
    }

    public String getInspectionLevel() {
        return inspectionLevel;
    }

    public void setInspectionLevel(String inspectionLevel) {
        this.inspectionLevel = inspectionLevel;
    }

    public Long getSampleSize() {
        return sampleSize;
    }

    public void setSampleSize(Long sampleSize) {
        this.sampleSize = sampleSize;
    }

    public BigDecimal getKvalue() {
        return kvalue;
    }

    public void setKvalue(BigDecimal kvalue) {
        this.kvalue = kvalue;
    }

    public BigDecimal getFvalue() {
        return fvalue;
    }

    public void setFvalue(BigDecimal fvalue) {
        this.fvalue = fvalue;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
    
}
