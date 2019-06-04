// LINT_TAG D627F09E300010061F8E86B677C7263EC274C4DC41E6C7AA6BE399A96F129955
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.CalineD;
import com.tiptech.tipqadatamodel.domain.Correct;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class CalineDListDTO extends CaBaseDTO{
    private List<CalineD> caLineDList;
    //added for risk assesment 
    private Correct correct;
    private boolean riskInitiated;

    public boolean isRiskInitiated() {
        return riskInitiated;
    }

    public void setRiskInitiated(boolean riskInitiated) {
        this.riskInitiated = riskInitiated;
    }

    public Correct getCorrect() {
        return correct;
    }

    public void setCorrect(Correct correct) {
        this.correct = correct;
    }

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
