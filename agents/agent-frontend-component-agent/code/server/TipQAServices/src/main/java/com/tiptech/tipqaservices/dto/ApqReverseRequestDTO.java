// LINT_TAG 1ECDE5E9685F344B304CE4C4A3D62EDB19B90C23E6E4BF85B59650C399698638
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class ApqReverseRequestDTO extends BaseRequestDTO {

    private long apqsn;
    private String comments;
    private String reverseToStatus;
    private String conditions;

    public long getApqsn() {
        return apqsn;
    }

    public void setApqsn(long apqsn) {
        this.apqsn = apqsn;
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
        if (this.getApqsn() == 0L ) {
            String message = "Request expects a value for the following : \nReceived the values :\nApqsn : " + getApqsn();
            throw new IllegalArgumentException(message);
        }

        return true;
    }
}
