// LINT_TAG 13FA661297433349C8FB474CDC58A62CDFA19645A4336A69EE67D9BDEDF43FC7
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;


public class ReassignChRequestDTO extends ChBaseDTO{
    private String reassignComntText;
    private String newChWhoResp;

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

}
