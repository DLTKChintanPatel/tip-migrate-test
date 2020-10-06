// LINT_TAG A85C69E7B4DECCC2CCDFCD84D07BE9327D28D83FE88A94B027B78BEF694B88CE
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class ApqReverseRequestDTO extends BaseRequestDTO {

    private long apqsn;
    private String comments;
    private String reverseToStatus;
    private long attachmentGrp;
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

    public long getAttachmentGrp() {
        return attachmentGrp;
    }

    public void setAttachmentGrp(long attachmentGrp) {
        this.attachmentGrp = attachmentGrp;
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
