// LINT_TAG 1ECDE5E9685F344B304CE4C4A3D62EDB19B90C23E6E4BF85B59650C399698638
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class RskReverseRequestDTO extends BaseRequestDTO {

    private long rsksn;
    private String comments;
    private String reverseToStatus;
    private String conditions;

    public long getRsksn() {
        return rsksn;
    }

    public void setRsksn(long rsksn) {
        this.rsksn = rsksn;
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
        if (this.getRsksn() == 0L ) {
            String message = "Request expects a value for the following : \nReceived the values :\nRsksn : " + getRsksn();
            throw new IllegalArgumentException(message);
        }

        return true;
    }
}
