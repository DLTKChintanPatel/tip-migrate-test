// LINT_TAG FBC40FA9B828321A1B693EB8C217557D7851ACE204BF4FD12365D481F19C9D77
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.annotation.JsonProperty;

public class EndUsePartModelLoginIdRelationUpdateRequestDTO extends BaseRequestDTO {
    private boolean newRelation;
    private boolean updateRelation;
    private boolean deleteRelation;
    private String modelNumber;
    @JsonProperty("GModelToLoginidRelPk")
    private long GModelToLoginidRelPk;
    private String loginId;
    private String emailRecipient;

    public String getEmailRecipient() {
        return emailRecipient;
    }

    public void setEmailRecipient(String emailRecipient) {
        this.emailRecipient = emailRecipient;
    }


    public String getModelNumber() {
        return modelNumber;
    }

    public void setModelNumber(String modelNumber) {
        this.modelNumber = modelNumber;
    }

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }


    public boolean isNewRelation() {
        return newRelation;
    }

    public void setNewRelation(boolean newRelation) {
        this.newRelation = newRelation;
    }

    public boolean isUpdateRelation() {
        return updateRelation;
    }

    public void setUpdateRelation(boolean updateRelation) {
        this.updateRelation = updateRelation;
    }

    public boolean isDeleteRelation() {
        return deleteRelation;
    }

    public void setDeleteRelation(boolean deleteRelation) {
        this.deleteRelation = deleteRelation;
    }

    public long getGModelToLoginidRelPk() {
        return GModelToLoginidRelPk;
    }

    public void setGModelToLoginidRelPk(long GModelToLoginidRelPk) {
        this.GModelToLoginidRelPk = GModelToLoginidRelPk;
    }



}
