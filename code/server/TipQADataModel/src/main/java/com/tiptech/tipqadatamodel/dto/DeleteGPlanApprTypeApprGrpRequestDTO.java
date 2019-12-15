// LINT_TAG 535DB5CF72D2EF20031375EB3AC6507373FC1E3C4F5421EB4042438EA93D4689

package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedSerializer;
import com.tiptech.tipqadatamodel.domain.GPlanApprTypeApprGrp;
import java.util.Date;


public class DeleteGPlanApprTypeApprGrpRequestDTO extends BaseRequestDTO{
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
 
    public GPlanApprTypeApprGrp getgPlanApprTypeApprGrp() {
        GPlanApprTypeApprGrp gPlanApprTypeApprGrp = new GPlanApprTypeApprGrp();
        gPlanApprTypeApprGrp.setgPlanApprTypeApprGrpPk(getgPlanApprTypeApprGrpPk());
        gPlanApprTypeApprGrp.setApprovalGroup(getApprovalGroup());
        gPlanApprTypeApprGrp.setAsmntOrder(getAsmntOrder());
        gPlanApprTypeApprGrp.setBusinessUnit(getBusinessUnit());
        gPlanApprTypeApprGrp.setDateModified(getDateModified());
        gPlanApprTypeApprGrp.setOrigBusinessUnit(getOrigBusinessUnit());
        gPlanApprTypeApprGrp.setPlanningApprovalType(getPlanningApprovalType());
        gPlanApprTypeApprGrp.setWhoModified(getWhoModified());
        return gPlanApprTypeApprGrp;
    }

    @Override
    public String toString() {
        return "DeleteGPlanApprTypeApprGrpRequestDTO{" + "gPlanApprTypeApprGrpPk=" + gPlanApprTypeApprGrpPk + ", planningApprovalType=" + planningApprovalType + ", approvalGroup=" + approvalGroup + ", asmntOrder=" + asmntOrder + ", businessUnit=" + businessUnit + ", origBusinessUnit=" + origBusinessUnit + ", whoModified=" + whoModified + ", dateModified=" + dateModified + '}';
    }

}
