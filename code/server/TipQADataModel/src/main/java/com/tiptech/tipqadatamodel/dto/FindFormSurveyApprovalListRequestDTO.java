// LINT_TAG 411BFA5715BF22FC7F71446E509661F6D0CCCA8D31EAB237DA01F36233D5A59A
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author rs
 */
public class FindFormSurveyApprovalListRequestDTO extends BaseRequestDTO {
    private String appClass;
    private String appDescription;

    public String getAppClass() {
        return appClass;
    }

    public void setAppClass(String appClass) {
        this.appClass = appClass;
    }

    public String getAppDescription() {
        return appDescription;
    }

    public void setAppDescription(String appDescription) {
        this.appDescription = appDescription;
    }
}
