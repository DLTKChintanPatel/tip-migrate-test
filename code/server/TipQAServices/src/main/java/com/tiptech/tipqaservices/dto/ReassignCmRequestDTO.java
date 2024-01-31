// LINT_TAG 2D743E2C2D14C230D731F1FA7395D4F1AA841FE793BA1F149B6A082766CCC6A
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class ReassignCmRequestDTO extends BaseRequestDTO {
    private long cmsn;
    private String reassignCommentText;
    private String newCmWhoResp;
    private String ccLoginId;
    private String conditions;

    public long getCmsn() {
        return cmsn;
    }

    public void setCmsn(long cmsn) {
        this.cmsn = cmsn;
    }

    public String getReassignCommentText() {
        return reassignCommentText;
    }

    public void setReassignCommentText(String reassignCommentText) {
        this.reassignCommentText = reassignCommentText;
    }

    public String getNewCmWhoResp() {
        return newCmWhoResp;
    }

    public void setNewCmWhoResp(String newCmWhoResp) {
        this.newCmWhoResp = newCmWhoResp;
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
        if (this.getNewCmWhoResp() == null) {
            String message = "Request expects a value for the following : \nReceived the values :\nNew Who Resp : " + getNewCmWhoResp();
            throw new IllegalArgumentException(message);
        }
        if (this.getCmsn() == 0L) {
            String message = "Request expects a value for the following : \nReceived the values :\nCmsn : " + getCmsn();
            throw new IllegalArgumentException(message);
        }

        return true;
    }
}
