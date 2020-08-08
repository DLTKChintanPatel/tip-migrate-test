// LINT_TAG 439C1899D15E755DB08F2AF749DADAD720DA07320A2746BD5B78D71243234242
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
