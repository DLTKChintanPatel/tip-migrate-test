/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GCustomer;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author rs
 */
public class CustomerListResponseDTO extends BaseDTO {
    
    private List<GCustomer> gCustomerList;

    public List<GCustomer> getgCustomerList() {
        return gCustomerList;
    }

    public void setgCustomerList(List<GCustomer> gCustomerList) {
        this.gCustomerList = gCustomerList;
    }
    
}
