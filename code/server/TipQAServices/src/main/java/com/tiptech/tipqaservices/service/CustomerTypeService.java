// LINT_TAG D101A97E34456AB1D1A0FF19AE8874C29FE86B3C2086C5763A35567ED908F518
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.CustomerTypeDAO;
import com.tiptech.tipqadatamodel.domain.ChCustomerType;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqaservices.dto.CustomerTypeListResponseDTO;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

@Service(value = "CustomerTypeService")
@Scope("singleton")
public class CustomerTypeService {
    
    @Autowired
    private BusinessUnitService businessUnitService;
    
    @Autowired
    private CustomerTypeDAO customerTypeDao;
    
    public CustomerTypeListResponseDTO getActiveorDeactiveCustomerTypeList(BaseRequestDTO req) {
        CustomerTypeListResponseDTO response = new CustomerTypeListResponseDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        List<ChCustomerType> customerTypeList = customerTypeDao.getAcitveDeactiveCustomerTypes(businessUnits, req.getrStatus());
        response.setCustomerTypeList(customerTypeList);
        return response;
    }

}
