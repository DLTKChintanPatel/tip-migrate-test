// LINT_TAG 50C7538FCE89FA91909FEB406AB8767FE7A9B22768FE04619586BD67552895E
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

/**
 *
 * @author Dhaivat
 */
public class NcReverseRequestDTO extends NcBaseDTO {

    private String newNcStatus;
    private String comments;

    public String getNewNcStatus() {
        return newNcStatus;
    }

    public void setNewNcStatus(String newNcStatus) {
        this.newNcStatus = newNcStatus;
    }

    public String getComments() {
        return comments;
    }

    public void setComments(String comments) {
        this.comments = comments;
    }
}
