// LINT_TAG 40FC214049CAE35ADC4DE8E803256A0D3BBF68A9D4061867D5B383FC8F671575
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.FmeAppr;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

import java.util.List;

public class FmeProcessStatusRequestDTO extends BaseRequestDTO {
    private long fmesn;
    private String conditions;
    private boolean reassignFmeRecord;
    private String reassignTo;
    private String reassignToCcLoginId;
    private String reassignCommentText;
    private long reassignCommentAttachmentGrp;
    private String approvalOrLoginId;
    private List<FmeAppr> fmeApprList; // not used in client side
    private boolean userAcceptedAllWarnings;

    public long getFmesn() {
        return fmesn;
    }

    public void setFmesn(long fmesn) {
        this.fmesn = fmesn;
    }

    public String getConditions() {
        return conditions;
    }

    public void setConditions(String conditions) {
        this.conditions = conditions;
    }

    public String getReassignTo() {
        return reassignTo;
    }

    public void setReassignTo(String reassignTo) {
        this.reassignTo = reassignTo;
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

    public boolean isReassignFmeRecord() {
        return reassignFmeRecord;
    }

    public void setReassignFmeRecord(boolean reassignFmeRecord) {
        this.reassignFmeRecord = reassignFmeRecord;
    }

    public String getReassignToCcLoginId() {
        return reassignToCcLoginId;
    }

    public void setReassignToCcLoginId(String reassignToCcLoginId) {
        this.reassignToCcLoginId = reassignToCcLoginId;
    }

    public String getApprovalOrLoginId() {
        return approvalOrLoginId;
    }

    public void setApprovalOrLoginId(String approvalOrLoginId) {
        this.approvalOrLoginId = approvalOrLoginId;
    }

    public List<FmeAppr> getFmeApprList() {
        return fmeApprList;
    }

    public void setFmeApprList(List<FmeAppr> fmeApprList) {
        this.fmeApprList = fmeApprList;
    }

    public boolean isUserAcceptedAllWarnings() {
        return userAcceptedAllWarnings;
    }

    public void setUserAcceptedAllWarnings(boolean userAcceptedAllWarnings) {
        this.userAcceptedAllWarnings = userAcceptedAllWarnings;
    }

    @Override
    public boolean validate() throws Exception {
        super.validate();
        if (this.getFmesn() == 0L ) {
            String message = "Request expects a value for the following : \nReceived the values :\nFmesn : " + getFmesn();
            throw new IllegalArgumentException(message);
        }

        return true;
    }
}
