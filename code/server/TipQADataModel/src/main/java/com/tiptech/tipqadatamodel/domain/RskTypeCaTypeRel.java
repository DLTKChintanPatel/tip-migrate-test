// LINT_TAG 37781E6E347DAF46E8F3770785E79671F21D67122F7B7C6413CCC03A89169C4D
package com.tiptech.tipqadatamodel.domain;
import java.util.Date;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;


@Entity
@Table(name = "RSK_TYPE_CA_TYPE_REL")
public class RskTypeCaTypeRel extends DomainBase {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "RSK_TYPE_CA_TYPE_REL_PK")
    private long rskTypeCaTypeRelPk;
    @Column(name = "RSK_TYPE", nullable = false, length = 2)
    private String rskType;
    @Column(name = "CA_TYPE", nullable = false, length = 2)
    private String caType;
    @Column(name = "RISK_IMPACT", nullable = false, length = 20)
    private String riskImpact;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    @Column(name = "REVISED_BY", length = 8)
    private String revisedBy;
    @Column(name = "DATE_REVISED", length = 7)
    private Date dateRevised;
    @Column(name = "ORIG_BUSINESS_UNIT", length = 3)
    private String origBusinessUnit;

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

    public String getOrigBusinessUnit() {
        return origBusinessUnit;
    }

    public void setOrigBusinessUnit(String origBusinessUnit) {
        this.origBusinessUnit = origBusinessUnit;
    }

    public String getParentRecordBusinessUnitKey() {
        return rskType + '-' + businessUnit;
    }
}