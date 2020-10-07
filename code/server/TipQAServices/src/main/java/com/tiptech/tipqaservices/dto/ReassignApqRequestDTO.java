// LINT_TAG 6E7759749041BB768BE064C1F1496C50CAC3F422F666B01EA5390ECD62CEEFF0
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class ReassignApqRequestDTO extends BaseRequestDTO {
    private long apqsn;
    private String reassignCommentText;
    private String newApqWhoResp;
    private String ccLoginId;
    private String conditions;

    public long getApqsn() {
        return apqsn;
    }

    public void setApqsn(long apqsn) {
        this.apqsn = apqsn;
    }

    public String getReassignCommentText() {
        return reassignCommentText;
    }

    public void setReassignCommentText(String reassignCommentText) {
        this.reassignCommentText = reassignCommentText;
    }

    public String getNewApqWhoResp() {
        return newApqWhoResp;
    }

    public void setNewApqWhoResp(String newApqWhoResp) {
        this.newApqWhoResp = newApqWhoResp;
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
        if (this.getNewApqWhoResp() == null) {
            String message = "Request expects a value for the following : \nReceived the values :\nNew Who Resp : " + getNewApqWhoResp();
            throw new IllegalArgumentException(message);
        }
        if (this.getApqsn() == 0L ) {
            String message = "Request expects a value for the following : \nReceived the values :\nApqsn : " + getApqsn();
            throw new IllegalArgumentException(message);
        }

        return true;
    }
}
