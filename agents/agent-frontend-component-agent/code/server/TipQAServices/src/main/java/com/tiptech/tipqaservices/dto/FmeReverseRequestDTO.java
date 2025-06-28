// LINT_TAG 5378297FD414844D2F76392609B293A2AEA37C4577FB83C5944CBDD14902627E
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class FmeReverseRequestDTO extends BaseRequestDTO {

    private long fmesn;
    private String comments;
    private String reverseToStatus;
    private String conditions;

    public long getFmesn() {
        return fmesn;
    }

    public void setFmesn(long fmesn) {
        this.fmesn = fmesn;
    }

    public String getReverseToStatus() {
        return reverseToStatus;
    }

    public void setReverseToStatus(String reverseToStatus) {
        this.reverseToStatus = reverseToStatus;
    }

    public String getComments() {
        return comments;
    }

    public void setComments(String comments) {
        this.comments = comments;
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
        if (this.getReverseToStatus() == null) {
            String message = "Request expects a value for the following : \nReceived the values :\nReverse to status : " + getReverseToStatus();
            throw new IllegalArgumentException(message);
        }
        if (this.getFmesn() == 0L ) {
            String message = "Request expects a value for the following : \nReceived the values :\nFmesn : " + getFmesn();
            throw new IllegalArgumentException(message);
        }

        return true;
    }
}
