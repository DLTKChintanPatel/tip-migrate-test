/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GSerialAssign;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

/**
 *
 * @author Dhaivat
 */
public class ModifyKeyDataSnAssignmentsRequestDTO extends BaseRequestDTO{
    private GSerialAssign gSerialAssignRec;
    private String newSn;
    private String newPn;
    private String newWo;
    private String commnetText;

    public GSerialAssign getgSerialAssignRec() {
        return gSerialAssignRec;
    }

    public void setgSerialAssignRec(GSerialAssign gSerialAssignRec) {
        this.gSerialAssignRec = gSerialAssignRec;
    }

    public String getNewSn() {
        return newSn;
    }

    public void setNewSn(String newSn) {
        this.newSn = newSn;
    }

    public String getNewPn() {
        return newPn;
    }

    public void setNewPn(String newPn) {
        this.newPn = newPn;
    }

    public String getNewWo() {
        return newWo;
    }

    public void setNewWo(String newWo) {
        this.newWo = newWo;
    }

    public String getCommnetText() {
        return commnetText;
    }

    public void setCommnetText(String commnetText) {
        this.commnetText = commnetText;
    }
    
    
}
