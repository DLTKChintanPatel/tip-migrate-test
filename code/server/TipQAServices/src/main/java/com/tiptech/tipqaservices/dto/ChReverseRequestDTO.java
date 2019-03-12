// LINT_TAG 42687FCCA35DE9152DD1F7365CDA5FF33799287FE953B2A85AA226D0DD5C8D8D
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
