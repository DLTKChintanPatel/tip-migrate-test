/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.NcSerialDisp;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class NcSerialDispListDTO {
    private List<NcSerialDisp> ncSerialDispList;

    public List<NcSerialDisp> getNcSerialDispList() {
        return ncSerialDispList;
    }

    public void setNcSerialDispList(List<NcSerialDisp> ncSerialDispList) {
        this.ncSerialDispList = ncSerialDispList;
    }
    
    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getNcSerialDispList()== null) {
            String message = "Nc Serial Disp List request expects a value for the following : \nReceived the values :\nNc Serial Disp List : " + getNcSerialDispList();
            throw new IllegalArgumentException(message);
        } 
        result = true;
        
        return result;
    }

}
