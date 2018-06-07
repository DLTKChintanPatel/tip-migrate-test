/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GCustomer;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

/**
 *
 * @author Paul
 */
public class CustomerResponseDTO extends BaseDTO {

    private GCustomer customer;

    public CustomerResponseDTO () {
    }

    public GCustomer getCustomer () {
        return customer;
    }

    public void setCustomer ( GCustomer customer ) {
        this.customer = customer;
    }

}
