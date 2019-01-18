// LINT_TAG 83D16AB2AEDB04D038B8A60D79D8103927F29436AD917810DAF25BF5E46D3AC6
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GCustomer;
import com.tiptech.tipqadatamodel.domain.GCustomerSites;
import com.tiptech.tipqadatamodel.dto.BaseDTO;


public class DefaultCustomerSiteResponseDTO extends BaseDTO {
    
    private GCustomer customer;
    private GCustomerSites customerSite;

    public GCustomer getCustomer() {
        return customer;
    }

    public void setCustomer(GCustomer customer) {
        this.customer = customer;
    }

    public GCustomerSites getCustomerSite() {
        return customerSite;
    }

    public void setCustomerSite(GCustomerSites customerSite) {
        this.customerSite = customerSite;
    }
    
}
