// LINT_TAG B56A82A45A59F2FAF1FB8B2B2285FE871C52024391D6F88DE04081BF53B28C3B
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
