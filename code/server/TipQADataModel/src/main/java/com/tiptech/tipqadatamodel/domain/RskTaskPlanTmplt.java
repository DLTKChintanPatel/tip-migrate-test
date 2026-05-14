// LINT_TAG C387BADE603F7B10B4638F31E1EC7C902082620649573E9575AAB622D50D33D6
package com.tiptech.tipqadatamodel.domain;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;


@Entity
@Table(name = "RSK_TYPE_TASK_PLAN_TMPLT")
public class RskTaskPlanTmplt extends DomainBase {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "RSK_TYPE_TASK_PLAN_TMPLT_PK")
    private long rskTypeTaskPlanTmpltPk;
    @Column(name = "RSK_TYPE", nullable = false, length = 2)
    private String rskType;
    @Column(name = "TEMPLATE_NAME", nullable = false, length = 30)
    private String templateName;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;

    public long getRskTypeTaskPlanTmpltPk() {
        return rskTypeTaskPlanTmpltPk;
    }

    public void setRskTypeTaskPlanTmpltPk(long rskTypeTaskPlanTmpltPk) {
        this.rskTypeTaskPlanTmpltPk = rskTypeTaskPlanTmpltPk;
    }

    public String getRskType() {
        return rskType;
    }

    public void setRskType(String rskType) {
        this.rskType = rskType;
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
}