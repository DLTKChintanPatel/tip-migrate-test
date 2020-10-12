// LINT_TAG 18C06A74984895B784631FC8C8360014C584674538F54D68AB001C30B46FFC10
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;


public class ReassignChRequestDTO extends ChBaseDTO{
    private String reassignComntText;
    private String newChWhoResp;
    private String ccLoginId;

    public String getReassignComntText() {
        return reassignComntText;
    }

    public void setReassignComntText(String reassignComntText) {
        this.reassignComntText = reassignComntText;
    }

    public String getNewChWhoResp() {
        return newChWhoResp;
    }

    public void setNewChWhoResp(String newChWhoResp) {
        this.newChWhoResp = newChWhoResp;
    }

    public String getCcLoginId() {
        return ccLoginId;
    }

    public void setCcLoginId(String ccLoginId) {
        this.ccLoginId = ccLoginId;
    }
}
