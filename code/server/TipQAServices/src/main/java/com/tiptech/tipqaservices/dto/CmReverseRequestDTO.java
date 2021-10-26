// LINT_TAG C710C362B995D786496E7A02FD97B02281C865E33122606D4465E8A86C357CD7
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
