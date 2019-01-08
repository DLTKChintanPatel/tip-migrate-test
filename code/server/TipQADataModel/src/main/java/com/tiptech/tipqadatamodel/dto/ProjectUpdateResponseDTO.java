// LINT_TAG BBE5EFC73C19D4BA5EFA1E68F024A536D300C4F88237EDCFE94D2D8C539C95F5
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
