// LINT_TAG 23AD6F222855F813FB1079FABEE27E4FFA51D59EF4D5E6AA80FA644EFE349E6D
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ApqAppr;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

import java.util.List;

public class ApqProcessStatusRequestDTO extends BaseRequestDTO {
    private long apqsn;
    private String conditions;
    private boolean reassignApqRecord;
    private String reassignTo;
    private String reassignToCcLoginId;
    private String reassignCommentText;
    private long reassignCommentAttachmentGrp;
    private String approvalOrLoginId;
    private List<ApqAppr> apqApprList; // not used in client side

    public long getApqsn() {
        return apqsn;
    }

    public void setApqsn(long apqsn) {
        this.apqsn = apqsn;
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

    public boolean isReassignApqRecord() {
        return reassignApqRecord;
    }

    public void setReassignApqRecord(boolean reassignApqRecord) {
        this.reassignApqRecord = reassignApqRecord;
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

    public List<ApqAppr> getApqApprList() {
        return apqApprList;
    }

    public void setApqApprList(List<ApqAppr> apqApprList) {
        this.apqApprList = apqApprList;
    }

    @Override
    public boolean validate() throws Exception {
        super.validate();
        if (this.getApqsn() == 0L ) {
            String message = "Request expects a value for the following : \nReceived the values :\nApqsn : " + getApqsn();
            throw new IllegalArgumentException(message);
        }

        return true;
    }
}
