// LINT_TAG 1F47FD4F1F7B77C40C15CC8F114EF88375270F0980419545DCC18857ECF34A1
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class CmReverseRequestDTO extends BaseRequestDTO {

    private long cmsn;
    private String comments;
    private String reverseToStatus;
    private String conditions;

    public long getCmsn() {
        return cmsn;
    }

    public void setCmsn(long cmsn) {
        this.cmsn = cmsn;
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
        if (this.getCmsn() == 0L ) {
            String message = "Request expects a value for the following : \nReceived the values :\nCmsn : " + getCmsn();
            throw new IllegalArgumentException(message);
        }

        return true;
    }
}
