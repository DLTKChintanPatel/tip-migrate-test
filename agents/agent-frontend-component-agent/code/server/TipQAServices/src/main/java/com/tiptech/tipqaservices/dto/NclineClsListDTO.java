/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.NclineCls;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class NclineClsListDTO extends NcBaseDTO{
    private List<NclineCls> ncLineClsList;

    public List<NclineCls> getNcLineClsList() {
        return ncLineClsList;
    }

    public void setNcLineClsList(List<NclineCls> ncLineClsList) {
        this.ncLineClsList = ncLineClsList;
    }
    
    @Override
		public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getNcLineClsList() == null) {
            String message = "Nc Lince Close List request expects a value for the following : \nReceived the values :\nNC Line Cls List : " + getNcLineClsList();
            throw new IllegalArgumentException(message);
        } 
        result = true;
        
        return result;
    }
    
}
