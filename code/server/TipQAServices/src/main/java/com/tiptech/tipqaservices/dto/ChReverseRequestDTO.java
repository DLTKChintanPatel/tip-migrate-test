// LINT_TAG BFF58E9CEA07E6D2402E288AF8847CF63459C6F2644839BEA6C1D8636F0C05E4
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;


public class ChReverseRequestDTO extends ChBaseDTO {

    private String newChStatus;
    private String comments;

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
    
    
}
