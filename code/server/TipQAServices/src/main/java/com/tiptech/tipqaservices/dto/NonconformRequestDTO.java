/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.Nonconform;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

/**
 *
 * @author Dhaivat
 */
public class NonconformRequestDTO extends BaseDTO{
    private Nonconform nonconform;

    public Nonconform getNonconform() {
        return nonconform;
    }

    public void setNonconform(Nonconform nonconform) {
        this.nonconform = nonconform;
    }

}
