// LINT_TAG 6E7759749041BB768BE064C1F1496C50CAC3F422F666B01EA5390ECD62CEEFF0
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class ReassignRskRequestDTO extends BaseRequestDTO {
    private long rsksn;
    private String reassignCommentText;
    private String newRskWhoResp;
    private String ccLoginId;
    private String conditions;

    public long getRsksn() {
        return rsksn;
    }

    public void setRsksn(long rsksn) {
        this.rsksn = rsksn;
    }

    public String getReassignCommentText() {
        return reassignCommentText;
    }

    public void setReassignCommentText(String reassignCommentText) {
        this.reassignCommentText = reassignCommentText;
    }

    public String getNewRskWhoResp() {
        return newRskWhoResp;
    }

    public void setNewRskWhoResp(String newRskWhoResp) {
        this.newRskWhoResp = newRskWhoResp;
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
        if (this.getNewRskWhoResp() == null) {
            String message = "Request expects a value for the following : \nReceived the values :\nNew Who Resp : " + getNewRskWhoResp();
            throw new IllegalArgumentException(message);
        }
        if (this.getRsksn() == 0L ) {
            String message = "Request expects a value for the following : \nReceived the values :\nRsksn : " + getRsksn();
            throw new IllegalArgumentException(message);
        }

        return true;
    }
}
