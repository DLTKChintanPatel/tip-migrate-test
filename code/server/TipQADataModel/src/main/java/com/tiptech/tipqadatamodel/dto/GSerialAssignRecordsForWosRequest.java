// LINT_TAG 4789A9770E9A71A4443FFB42A35D65ECF0FB55F9944BEF8234279AD20CBA99A0
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author rs
 */
public class GSerialAssignRecordsForWosRequest extends BaseRequestDTO {
    private Long ncsn;

    public Long getNcsn() {
        return ncsn;
    }

    public void setNcsn(Long ncsn) {
        this.ncsn = ncsn;
    }
}
