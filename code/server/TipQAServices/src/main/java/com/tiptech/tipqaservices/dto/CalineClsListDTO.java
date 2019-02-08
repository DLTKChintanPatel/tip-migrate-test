// LINT_TAG 2844D2CCEA51F0FCB333B28E6D4D81A7A32F32195E222A6C69416602F3C81018
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.CalineCls;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class CalineClsListDTO extends CaBaseDTO{
    private List<CalineCls> calineClsList;

    public List<CalineCls> getCalineClsList() {
        return calineClsList;
    }

    public void setCalineClsList(List<CalineCls> calineClsList) {
        this.calineClsList = calineClsList;
    }

   @Override
		public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null) {
            String message = "CA Line Close request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit();
            throw new IllegalArgumentException(message);
        } 
        result = true;
        
        return result;
    }

    @Override
    public String toString() {
        return "CalineClsListDTO{" + "calineClsList=" + calineClsList + '}';
    }


}

