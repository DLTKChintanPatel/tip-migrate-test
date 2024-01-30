// LINT_TAG BA44543C7A452AEF2F28D1CE6713510D25B0990F0F9B6762F4ED2CFD833B606B
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GModelToLoginidRel;

import java.util.List;

public class MassUpdateEndUsePartModelLoginRelRequestDTO extends  BaseRequestDTO {

    private List<String> modelNumbers;
    private String loginIdFrm;
    private String loginIdTo;
    private Boolean markConfirmed;
    private List<GModelToLoginidRel> relationsToBeSaved;

    public List<String> getModelNumbers() {
        return modelNumbers;
    }

    public void setModelNumbers(List<String> modelNumbers) {
        this.modelNumbers = modelNumbers;
    }


    public String getLoginIdFrm() {
        return loginIdFrm;
    }

    public void setLoginIdFrm(String loginIdFrm) {
        this.loginIdFrm = loginIdFrm;
    }

    public String getLoginIdTo() {
        return loginIdTo;
    }

    public void setLoginIdTo(String loginIdTo) {
        this.loginIdTo = loginIdTo;
    }

    public Boolean getMarkConfirmed() {
        return markConfirmed;
    }

    public void setMarkConfirmed(Boolean markConfirmed) {
        this.markConfirmed = markConfirmed;
    }

    public List<GModelToLoginidRel> getRelationsToBeSaved() {
        return relationsToBeSaved;
    }

    public void setRelationsToBeSaved(List<GModelToLoginidRel> relationsToBeSaved) {
        this.relationsToBeSaved = relationsToBeSaved;
    }




}
