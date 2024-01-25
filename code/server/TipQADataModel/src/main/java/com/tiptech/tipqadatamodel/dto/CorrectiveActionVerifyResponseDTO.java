/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author Dhaivat
 */
public class CorrectiveActionVerifyResponseDTO extends BaseDTO{
    private boolean found = false;
    private boolean inNcTypeToCaTypeRelation = false;

    public boolean getFound() {
        return found;
    }

    public void setFound(boolean found) {
        this.found = found;
    }

    public boolean getInNcTypeToCaTypeRelation() {
        return inNcTypeToCaTypeRelation;
    }

    public void setInNcTypeToCaTypeRelation(boolean inNcTypeToCaTypeRelation) {
        this.inNcTypeToCaTypeRelation = inNcTypeToCaTypeRelation;
    }
}
