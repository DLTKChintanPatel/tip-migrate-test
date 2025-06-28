// LINT_TAG 1E1AD623F334C0D06AFEB2233CBE885D228661344B15E1BE87596A08C9DD7229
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
public class PartGroupUpdateResponseDTO extends BaseDTO{
    private PartGroupDTO partGroup;

    public PartGroupDTO getPartGroup() {
        return partGroup;
    }

    public void setPartGroup(PartGroupDTO partGroup) {
        this.partGroup = partGroup;
    }
}
