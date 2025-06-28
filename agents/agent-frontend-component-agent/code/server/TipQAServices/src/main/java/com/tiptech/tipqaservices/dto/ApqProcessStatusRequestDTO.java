// LINT_TAG 1ACC34BC4F3B54D352CE295DDD756714EADDF27D26297E47D591F822ADDB1404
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
