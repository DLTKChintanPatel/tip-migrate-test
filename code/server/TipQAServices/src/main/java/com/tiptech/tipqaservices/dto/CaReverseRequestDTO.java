// LINT_TAG 186A1CEFE039AE0CEF835F032B12EF84166B52B481B1AD4F396B4C3F3EF4384C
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
public class CaReverseRequestDTO extends CaBaseDTO {

    private String newCaStatus;
    private String comments;

    public String getNewCaStatus() {
        return newCaStatus;
    }

    public void setNewCaStatus(String newCaStatus) {
        this.newCaStatus = newCaStatus;
    }

    public String getComments() {
        return comments;
    }

    public void setComments(String comments) {
        this.comments = comments;
    }
}
