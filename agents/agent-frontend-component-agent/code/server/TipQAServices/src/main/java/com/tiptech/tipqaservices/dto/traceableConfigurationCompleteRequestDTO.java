// LINT_TAG 9675C273E6F323294B42B071C854B243B40FF1BF863A69891FA48432F5681ABF
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.SnUpperLevel;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;


/**
 *
 * @author rs
 */
public class traceableConfigurationCompleteRequestDTO extends BaseRequestDTO{
    private SnUpperLevel snUpperLevel;

    public SnUpperLevel getSnUpperLevel() {
        return snUpperLevel;
    }

    public void setSnUpperLevel(SnUpperLevel snUpperLevel) {
        this.snUpperLevel = snUpperLevel;
    }



}
