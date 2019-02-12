// LINT_TAG 83AA74CF9203A6D7B78C9306AF520C98DC999BBABD9105D7DC0C84622D6C543B
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.CalineD;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class CalineDListDTO extends CaBaseDTO{
    private List<CalineD> caLineDList;

    public List<CalineD> getCaLineDList() {
        return caLineDList;
    }

    public void setCaLineDList(List<CalineD> caLineDList) {
        this.caLineDList = caLineDList;
    }
    
    @Override
		public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null) {
            String message = "CA Line D List request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit();
            throw new IllegalArgumentException(message);
        } 
        result = true;
        
        return result;
    }

    @Override
    public String toString() {
        return "CalineDListDTO{" + "caLineDList=" + caLineDList + '}';
    }
                
}
