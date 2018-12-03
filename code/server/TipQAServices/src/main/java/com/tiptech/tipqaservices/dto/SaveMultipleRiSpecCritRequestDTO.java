// LINT_TAG 769875624F5A36D99095E19E9CF7B701DCBD70205F7C637E4E3B18339B6922BE
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.RiCriteria;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class SaveMultipleRiSpecCritRequestDTO extends BaseDTO{
    private List<RiCriteria> riCritList;
    private String businessUnit;

    public List<RiCriteria> getRiCritList() {
        return riCritList;
    }

    public void setRiCritList(List<RiCriteria> riCritList) {
        this.riCritList = riCritList;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
    
    @Override
    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null || this.getRiCritList()== null) {
            String message = " request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit()+"\nRiCrit Code : " + this.getRiCritList();
            throw new IllegalArgumentException(message);
        }
        result = true;

        return result;
    }
    
    
}
