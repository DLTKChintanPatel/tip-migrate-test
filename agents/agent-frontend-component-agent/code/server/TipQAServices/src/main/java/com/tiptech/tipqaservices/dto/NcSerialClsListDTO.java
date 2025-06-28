/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.NcSerialCls;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class NcSerialClsListDTO {
    private List<NcSerialCls> ncSerialClsList;

    public List<NcSerialCls> getNcSerialClsList() {
        return ncSerialClsList;
    }

    public void setNcSerialClsList(List<NcSerialCls> ncSerialClsList) {
        this.ncSerialClsList = ncSerialClsList;
    }
    
    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getNcSerialClsList() == null) {
            String message = "Nc Serial Cls List request expects a value for the following : \nReceived the values :\nNc Serial Cls List : " + getNcSerialClsList();
            throw new IllegalArgumentException(message);
        } 
        result = true;
        
        return result;
    }

}
