// LINT_TAG 73B106D69DED03AAEEEB708500D7BDF5981CE5263E2777D151474C9D9E27C4DD
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class ApqProcessStatusRequestDTO extends BaseRequestDTO {
    private long apqsn;
    private String conditions;
    private boolean reassignApqRecord;
    private String reassignTo;
    private String reassignToCcLoginId;
    private String reassignCommentText;
    private String reassignCommentAttachmentGrp;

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

    public String getReassignCommentAttachmentGrp() {
        return reassignCommentAttachmentGrp;
    }

    public void setReassignCommentAttachmentGrp(String reassignCommentAttachmentGrp) {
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
}
