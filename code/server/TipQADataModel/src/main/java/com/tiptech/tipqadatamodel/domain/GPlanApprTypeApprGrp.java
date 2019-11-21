// LINT_TAG 2FB5615E420D2D578C5BAD8FF659CBAC33B4B1892F6EAECB0242AAB5EDD97006

package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedSerializer;
import java.util.Date;

public class GPlanApprTypeApprGrp extends DomainBase {
    private long gPlanApprTypeApprGrpPk;
    private String planningApprovalType;
    private String approvalGroup;
    private Long asmntOrder;
    private String businessUnit;
    private String origBusinessUnit;
    private String whoModified;
    @JsonSerialize(using=JsonDateDetailedSerializer.class)
    @JsonDeserialize(using=JsonDateDetailedDeserializer.class)
    private Date dateModified;

    public GPlanApprTypeApprGrp() {
    }

    public GPlanApprTypeApprGrp(long gPlanApprTypeApprGrpPk, String planningApprovalType, String approvalGroup, Long asmntOrder, String businessUnit, String origBusinessUnit, String whoModified, Date dateModified) {
        this.gPlanApprTypeApprGrpPk = gPlanApprTypeApprGrpPk;
        this.planningApprovalType = planningApprovalType;
        this.approvalGroup = approvalGroup;
        this.asmntOrder = asmntOrder;
        this.businessUnit = businessUnit;
        this.origBusinessUnit = origBusinessUnit;
        this.whoModified = whoModified;
        this.dateModified = dateModified;
    }

    public long getgPlanApprTypeApprGrpPk() {
        return gPlanApprTypeApprGrpPk;
    }

    public void setgPlanApprTypeApprGrpPk(long gPlanApprTypeApprGrpPk) {
        this.gPlanApprTypeApprGrpPk = gPlanApprTypeApprGrpPk;
    }

    public String getPlanningApprovalType() {
        return planningApprovalType;
    }

    public void setPlanningApprovalType(String planningApprovalType) {
        this.planningApprovalType = planningApprovalType;
    }

    public String getApprovalGroup() {
        return approvalGroup;
    }

    public void setApprovalGroup(String approvalGroup) {
        this.approvalGroup = approvalGroup;
    }

    public Long getAsmntOrder() {
        return asmntOrder;
    }

    public void setAsmntOrder(Long asmntOrder) {
        this.asmntOrder = asmntOrder;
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

    public String getWhoModified() {
        return whoModified;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }

    public Date getDateModified() {
        return dateModified;
    }

    public void setDateModified(Date dateModified) {
        this.dateModified = dateModified;
    }
}
