// LINT_TAG 816DB93B0399A428D9E21ABE3962FC4EA9F80A01D1180D4E82D6E79ACF7F914E
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class ReassignFmeRequestDTO extends BaseRequestDTO {
    private long fmesn;
    private String reassignCommentText;
    private String newFmeWhoResp;
    private String ccLoginId;
    private String conditions;

    public long getFmesn() {
        return fmesn;
    }

    public void setFmesn(long fmesn) {
        this.fmesn = fmesn;
    }

    public String getReassignCommentText() {
        return reassignCommentText;
    }

    public void setReassignCommentText(String reassignCommentText) {
        this.reassignCommentText = reassignCommentText;
    }

    public String getNewFmeWhoResp() {
        return newFmeWhoResp;
    }

    public void setNewFmeWhoResp(String newFmeWhoResp) {
        this.newFmeWhoResp = newFmeWhoResp;
    }

    public String getCcLoginId() {
        return ccLoginId;
    }

    public void setCcLoginId(String ccLoginId) {
        this.ccLoginId = ccLoginId;
    }

    public String getConditions() {
        return conditions;
    }

    public void setConditions(String conditions) {
        this.conditions = conditions;
    }

    @Override
    public boolean validate() throws Exception {
        super.validate();
        if (this.getNewFmeWhoResp() == null) {
            String message = "Request expects a value for the following : \nReceived the values :\nNew Who Resp : " + getNewFmeWhoResp();
            throw new IllegalArgumentException(message);
        }
        if (this.getFmesn() == 0L ) {
            String message = "Request expects a value for the following : \nReceived the values :\nFmesn : " + getFmesn();
            throw new IllegalArgumentException(message);
        }

        return true;
    }
}
