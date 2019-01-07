// LINT_TAG F76D89C634C70BDEAD14B41CB8511FA52F0A90524D20E90AFF9D93C2D874C88F
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GContract;

/**
 *
 * @author rs
 */
public class ProjectUpdateResponseDTO extends BaseDTO{
    private GContract contract;

    public GContract getContract() {
        return contract;
    }

    public void setContract(GContract contract) {
        this.contract = contract;
    }
}
