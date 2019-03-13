// LINT_TAG 56350FF9C6FD65300C4B470795FAAB9C11ECDC83743BB7B8B5C25D13E5EE9193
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
