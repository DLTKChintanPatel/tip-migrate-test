// LINT_TAG 9014BB11136104F435C8CBE6E7B6B0BC4FF73FC064367BBEDB3B839C9C35187D
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author mob
 */
public class MotdLastReadResponseDTO extends MotdQueryResponseDTO {
    private Long lastMotdSn;

    public Long getLastMotdSn() {
        return lastMotdSn;
    }

    public void setLastMotdSn(Long lastMotdSn) {
        this.lastMotdSn = lastMotdSn;
    }


    
}
