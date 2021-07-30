// LINT_TAG 3ACCFFE503B11F9AA43DF56D0D58E435152A7897369203B32830AD9EBDB6E94
package com.tiptech.tipqadatamodel.domain;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedSerializer;
import java.util.Date;


public class RskTypeCaTypeRel extends DomainBase {
    private long rskTypeCaTypeRelPk;
    private String rskType;
    private String caType;
    private String riskImpact;
    private String businessUnit;
    private String revisedBy;
    private Date dateRevised;

    public RskTypeCaTypeRel() {
    }

    public RskTypeCaTypeRel(long rskTypeCaTypeRelPk, String rskType, String caType, String riskImpact, String businessUnit,String revisedBy, Date dateRevised) {
        this.rskTypeCaTypeRelPk = rskTypeCaTypeRelPk;
        this.rskType = rskType;
        this.caType = caType;
        this.riskImpact = riskImpact;
        this.businessUnit = businessUnit;
        this.revisedBy = revisedBy;
        this.dateRevised = dateRevised;
    }

    public long getRskTypeCaTypeRelPk() {
        return rskTypeCaTypeRelPk;
    }

    public void setRskTypeCaTypeRelPk(long rskTypeCaTypeRelPk) {
        this.rskTypeCaTypeRelPk = rskTypeCaTypeRelPk;
    }

    public String getRskType() {
        return rskType;
    }

    public void setRskType(String rskType) {
        this.rskType = rskType;
    }

    public String getCaType() {
        return caType;
    }

    public void setCaType(String caType) {
        this.caType = caType;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getRiskImpact() {
        return riskImpact;
    }

    public void setRiskImpact(String riskImpact) {
        this.riskImpact = riskImpact;
    }

    public String getRevisedBy() {
        return revisedBy;
    }

    public void setRevisedBy(String revisedBy) {
        this.revisedBy = revisedBy;
    }

    public Date getDateRevised() {
        return dateRevised;
    }

    public void setDateRevised(Date dateRevised) {
        this.dateRevised = dateRevised;
    }
}