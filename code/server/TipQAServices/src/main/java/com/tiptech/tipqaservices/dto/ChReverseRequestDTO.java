// LINT_TAG F9F2D7F62759A3BEAF243044302EDD45CAD64BD0A15209892A0D81F35C37F3F2
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;


public class ChReverseRequestDTO extends ChBaseDTO {

    private String newChStatus;
    private String comments;
    private Boolean clearEvaluationData;

    public String getNewChStatus() {
        return newChStatus;
    }

    public void setNewChStatus(String newChStatus) {
        this.newChStatus = newChStatus;
    }

    public String getComments() {
        return comments;
    }

    public void setComments(String comments) {
        this.comments = comments;
    }

    public Boolean getClearEvaluationData() {
        return clearEvaluationData;
    }

    public void setClearEvaluationData(Boolean clearEvaluationData) {
        this.clearEvaluationData = clearEvaluationData;
    }


}
