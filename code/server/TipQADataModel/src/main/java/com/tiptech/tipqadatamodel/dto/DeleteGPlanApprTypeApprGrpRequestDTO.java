// LINT_TAG 5104A5D8C2F534ABDCB0F901E8608E392A2703C097FB1ADF940359CBA010DD92

package com.tiptech.tipqadatamodel.dto;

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
