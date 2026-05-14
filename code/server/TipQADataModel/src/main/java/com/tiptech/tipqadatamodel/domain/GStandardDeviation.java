// LINT_TAG 9345F0731F17100FD879C8F06A87D4893096B06706FDDF1FCD7D2709E98B620E
package com.tiptech.tipqadatamodel.domain;

import java.math.BigDecimal;

import jakarta.persistence.Column;
import jakarta.persistence.EmbeddedId;
import jakarta.persistence.Entity;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

@Entity
@Table(name = "G_STANDARD_DEVIATION")
public class GStandardDeviation extends DomainBase {
    @EmbeddedId
    private GStandardDeviationId gStandardDeviationId;
    @Transient
    private String sampleCode;
    @Transient
    private String inspectionLevel;
    @Column(name = "SAMPLE_SIZE")
    private Long sampleSize;
    @Column(name = "KVALUE")
    private BigDecimal kvalue;    
    @Column(name = "FVALUE")
    private BigDecimal fvalue;
    @Transient
    private String businessUnit;

    public GStandardDeviation() {
        this.gStandardDeviationId = new GStandardDeviationId();
    }

    public String getSampleCode() {
        return sampleCode;
    }

    public void setSampleCode(String sampleCode) {
        this.sampleCode = sampleCode;
        this.gStandardDeviationId.setSampleCode(sampleCode);
    }

    public String getInspectionLevel() {
        return inspectionLevel;
    }

    public void setInspectionLevel(String inspectionLevel) {
        this.inspectionLevel = inspectionLevel;
        this.gStandardDeviationId.setInspectionLevel(inspectionLevel);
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
        this.gStandardDeviationId.setBusinessUnit(businessUnit);
    }

    public GStandardDeviationId getgStandardDeviationId() {
        return gStandardDeviationId;
    }

    public void setgStandardDeviationId(GStandardDeviationId gStandardDeviationId) {
        this.gStandardDeviationId = gStandardDeviationId;
        this.sampleCode = this.gStandardDeviationId.getSampleCode();
        this.inspectionLevel = this.gStandardDeviationId.getInspectionLevel();
        this.businessUnit = this.gStandardDeviationId.getBusinessUnit();
    }
}