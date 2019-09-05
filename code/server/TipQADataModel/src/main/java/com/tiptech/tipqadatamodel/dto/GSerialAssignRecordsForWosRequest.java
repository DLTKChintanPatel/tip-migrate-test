// LINT_TAG FA4BAE039689E5BEE9256A3F3C4D85DC0860DE74AB9947EAC08A6AE2D09F9A1A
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
