// LINT_TAG BDC897655689301985C1345B61EF9EB9E07BE7D599968BEEB878B15FA7081B8D
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GCustomer;
import com.tiptech.tipqadatamodel.domain.GCustomerSites;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

/**
 *
 * @author Paul
 */
public class CustomerResponseDTO extends BaseDTO {

    private GCustomer customer;
    private GCustomerSites customerSite;

    public GCustomerSites getCustomerSite() {
        return customerSite;
    }

    public void setCustomerSite(GCustomerSites customerSite) {
        this.customerSite = customerSite;
    }

    public CustomerResponseDTO () {
    }

    public GCustomer getCustomer () {
        return customer;
    }

    public void setCustomer ( GCustomer customer ) {
        this.customer = customer;
    }

}
