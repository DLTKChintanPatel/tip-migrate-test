// LINT_TAG 6B55480797B457B6A967ADEA01AE531F83A05FC043A596CED1B8BBFF6B9B45A1
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ChCustomerType;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;


public class CustomerTypeListResponseDTO extends BaseDTO{
    
    private List<ChCustomerType> customerTypeList;

    public List<ChCustomerType> getCustomerTypeList() {
        return customerTypeList;
    }

    public void setCustomerTypeList(List<ChCustomerType> customerTypeList) {
        this.customerTypeList = customerTypeList;
    }
    
}
