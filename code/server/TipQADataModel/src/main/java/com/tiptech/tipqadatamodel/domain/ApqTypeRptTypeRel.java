// LINT_TAG F77C0FADA5A31AE4AE38FA9CF1936EA8D009B5EDAAEEDA5A8FF9FEDCB4AC44EA
package com.tiptech.tipqadatamodel.domain;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

@Entity
@Table(name = "APQ_TYPE_RPT_TYPE_REL")
public class ApqTypeRptTypeRel extends DomainBase {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "APQ_TYPE_RPT_TYPE_REL_PK")
    private long apqTypeRptTypeRelPk;
    @Column(name = "APQ_TYPE", nullable = false, length = 2)
    private String apqType;
    @Column(name = "APQ_RPT_TYPE", nullable = false, length = 20)
    private String apqRptType;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    @Column(name = "ORIG_BUSINESS_UNIT", length = 3)
    private String origBusinessUnit;

    public long getApqTypeRptTypeRelPk() {
        return apqTypeRptTypeRelPk;
    }

    public void setApqTypeRptTypeRelPk(long apqTypeRptTypeRelPk) {
        this.apqTypeRptTypeRelPk = apqTypeRptTypeRelPk;
    }

    public String getApqType() {
        return apqType;
    }

    public void setApqType(String apqType) {
        this.apqType = apqType;
    }

    public String getApqRptType() {
        return apqRptType;
    }

    public void setApqRptType(String apqRptType) {
        this.apqRptType = apqRptType;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getOrigBusinessUnit() {
        return origBusinessUnit;
    }

    public void setOrigBusinessUnit(String origBusinessUnit) {
        this.origBusinessUnit = origBusinessUnit;
    }

    public String getParentRecordBusinessUnitKey() {
        return apqType + '-' + businessUnit;
    }

}