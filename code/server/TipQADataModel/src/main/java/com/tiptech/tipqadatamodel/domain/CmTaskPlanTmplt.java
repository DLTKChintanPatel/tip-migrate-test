// LINT_TAG 8ABC0C3B53F0227F51A98A5FA2125E3BE25821A0BA30A50C35A869D2D1D362D5
package com.tiptech.tipqadatamodel.domain;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;


@Entity
@Table(name = "CM_TYPE_TASK_PLAN_TMPLT")
public class CmTaskPlanTmplt extends DomainBase {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "CM_TYPE_TASK_PLAN_TMPLT_PK")
    private long cmTypeTaskPlanTmpltPk;
    @Column(name = "CM_TYPE", nullable = false, length = 4)
    private String cmType;
    @Column(name = "TEMPLATE_NAME", nullable = false, length = 30)
    private String templateName;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    @Column(name = "ORIG_BUSINESS_UNIT", length = 3)
    private String origBusinessUnit;

    public long getCmTypeTaskPlanTmpltPk() {
        return cmTypeTaskPlanTmpltPk;
    }

    public void setCmTypeTaskPlanTmpltPk(long cmTypeTaskPlanTmpltPk) {
        this.cmTypeTaskPlanTmpltPk = cmTypeTaskPlanTmpltPk;
    }

    public String getCmType() {
        return cmType;
    }

    public void setCmType(String cmType) {
        this.cmType = cmType;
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
        return cmType + '-' + businessUnit;
    }
}