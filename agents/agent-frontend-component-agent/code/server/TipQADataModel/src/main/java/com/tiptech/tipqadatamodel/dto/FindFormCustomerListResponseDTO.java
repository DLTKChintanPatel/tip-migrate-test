/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class FindFormCustomerListResponseDTO extends BaseDTO{
    private List<FindFormCustomerResponseDTO> customerList;

    public List<FindFormCustomerResponseDTO> getCustomerList() {
        return customerList;
    }

    public void setCustomerList(List<FindFormCustomerResponseDTO> customerList) {
        this.customerList = customerList;
    }

}
