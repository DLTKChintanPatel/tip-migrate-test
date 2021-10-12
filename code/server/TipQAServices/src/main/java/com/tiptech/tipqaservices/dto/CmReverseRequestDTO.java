// LINT_TAG 174F2F058D50F2C16CF416237A2AADE22517657FC765351C2DA4D1110EC0BE50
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

    public void setCmsn(long apqsn) {
        this.cmsn = apqsn;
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
            String message = "Request expects a value for the following : \nReceived the values :\nApqsn : " + getCmsn();
            throw new IllegalArgumentException(message);
        }

        return true;
    }
}
