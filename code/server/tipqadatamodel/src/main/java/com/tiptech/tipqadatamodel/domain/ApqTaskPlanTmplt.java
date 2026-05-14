// LINT_TAG 5649597D11BD879867844EF9C6FFCE2372ACD9EFEF5B1DE238E7173C02B4E96D
package com.tiptech.tipqadatamodel.domain;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;


@Entity
@Table(name = "APQ_TYPE_TASK_PLAN_TMPLT")
public class ApqTaskPlanTmplt extends DomainBase {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "APQ_TYPE_TASK_PLAN_TMPLT_PK")
    private long apqTypeTaskPlanTmpltPk;
    @Column(name = "APQ_TYPE", nullable = false, length = 2)
    private String apqType;
    @Column(name = "TEMPLATE_NAME", nullable = false, length = 30)
    private String templateName;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    @Column(name = "ORIG_BUSINESS_UNIT", length = 3)
    private String origBusinessUnit;

    public long getApqTypeTaskPlanTmpltPk() {
        return apqTypeTaskPlanTmpltPk;
    }

    public void setApqTypeTaskPlanTmpltPk(long apqTypeTaskPlanTmpltPk) {
        this.apqTypeTaskPlanTmpltPk = apqTypeTaskPlanTmpltPk;
    }

    public String getApqType() {
        return apqType;
    }

    public void setApqType(String apqType) {
        this.apqType = apqType;
    }

    public String getTemplateName() {
        return templateName;
    }

    public void setTemplateName(String templateName) {
        this.templateName = templateName;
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