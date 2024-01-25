// LINT_TAG 1ACC34BC4F3B54D352CE295DDD756714EADDF27D26297E47D591F822ADDB1404
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.RskAppr;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

import java.util.List;

public class RskProcessStatusRequestDTO extends BaseRequestDTO {
    private long rsksn;
    private String conditions;
    private boolean reassignRskRecord;
    private String reassignTo;
    private String reassignToCcLoginId;
    private String reassignCommentText;
    private long reassignCommentAttachmentGrp;
    private String approvalOrLoginId;
    private List<RskAppr> rskApprList; // not used in client side

    public long getRsksn() {
        return rsksn;
    }

    public void setRsksn(long rsksn) {
        this.rsksn = rsksn;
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

    public boolean isReassignRskRecord() {
        return reassignRskRecord;
    }

    public void setReassignRskRecord(boolean reassignRskRecord) {
        this.reassignRskRecord = reassignRskRecord;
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

    public List<RskAppr> getRskApprList() {
        return rskApprList;
    }

    public void setRskApprList(List<RskAppr> rskApprList) {
        this.rskApprList = rskApprList;
    }

    @Override
    public boolean validate() throws Exception {
        super.validate();
        if (this.getRsksn() == 0L ) {
            String message = "Request expects a value for the following : \nReceived the values :\nRsksn : " + getRsksn();
            throw new IllegalArgumentException(message);
        }

        return true;
    }
}
