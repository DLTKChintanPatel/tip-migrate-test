// LINT_TAG F09DBA982F4ED781901BE20722D5FA5D370F63FB291BD7434791C974D08178E
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.CmAppr;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

import java.util.List;

public class CmProcessStatusRequestDTO extends BaseRequestDTO {
    private long cmsn;
    private String conditions;
    private boolean reassignCmRecord;
    private String reassignTo;
    private String reassignToCcLoginId;
    private String reassignCommentText;
    private long reassignCommentAttachmentGrp;
    private String approvalOrLoginId;
    private String cmWhoResp;
    private Boolean forceLoginidUse;
    private Boolean isCreateApprovalGroup;

    public long getCmsn() {
        return cmsn;
    }

    public void setCmsn(long cmsn) {
        this.cmsn = cmsn;
    }

    public String getConditions() {
        return conditions;
    }

    public void setConditions(String conditions) {
        this.conditions = conditions;
    }

    public boolean isReassignCmRecord() {
        return reassignCmRecord;
    }

    public void setReassignCmRecord(boolean reassignCmRecord) {
        this.reassignCmRecord = reassignCmRecord;
    }

    public String getReassignTo() {
        return reassignTo;
    }

    public void setReassignTo(String reassignTo) {
        this.reassignTo = reassignTo;
    }

    public String getReassignToCcLoginId() {
        return reassignToCcLoginId;
    }

    public void setReassignToCcLoginId(String reassignToCcLoginId) {
        this.reassignToCcLoginId = reassignToCcLoginId;
    }

    public String getReassignCommentText() {
        return reassignCommentText;
    }

    public void setReassignCommentText(String reassignCommentText) {
        this.reassignCommentText = reassignCommentText;
    }

    public long getReassignCommentAttachmentGrp() {
        return reassignCommentAttachmentGrp;
    }

    public void setReassignCommentAttachmentGrp(long reassignCommentAttachmentGrp) {
        this.reassignCommentAttachmentGrp = reassignCommentAttachmentGrp;
    }

    public String getApprovalOrLoginId() {
        return approvalOrLoginId;
    }

    public void setApprovalOrLoginId(String approvalOrLoginId) {
        this.approvalOrLoginId = approvalOrLoginId;
    }

    public List<CmAppr> getCmApprList() {
        return cmApprList;
    }

    public void setCmApprList(List<CmAppr> cmApprList) {
        this.cmApprList = cmApprList;
    }

    public String getCmWhoResp() {
        return cmWhoResp;
    }

    public void setCmWhoResp(String cmWhoResp) {
        this.cmWhoResp = cmWhoResp;
    }

    public Boolean getForceLoginidUse() {
        return forceLoginidUse;
    }

    public void setForceLoginidUse(Boolean forceLoginidUse) {
        this.forceLoginidUse = forceLoginidUse;
    }

    public Boolean getIsCreateApprovalGroup() {
        return isCreateApprovalGroup;
    }

    public void setIsCreateApprovalGroup(Boolean isCreateApprovalGroup) {
        this.isCreateApprovalGroup = isCreateApprovalGroup;
    }

    private List<CmAppr> cmApprList;
}
