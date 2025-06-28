// LINT_TAG 772E23714ADC7F59CBCDEB4B3178335A0E9DF10114C7FE47CC940F73EFBC88B0
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.CalineCls;
import com.tiptech.tipqadatamodel.domain.Correct;
import com.tiptech.tipqadatamodel.dto.CalineDDTO;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class CalineDListDTO extends CaBaseDTO{
    private List<CalineDDTO> caLineDList;
    private List<CalineCls> caLineCls;
    //added for risk assesment 
    private Correct correct;
    private boolean riskInitiated;
    private String currentLetter;
    private boolean userAcceptedAllWarnings;

    public List<CalineCls> getCaLineCls() {
        return caLineCls;
    }

    public void setCaLineCls(List<CalineCls> caLineCls) {
        this.caLineCls = caLineCls;
    }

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

    public List<CalineDDTO> getCaLineDList() {
        return caLineDList;
    }

    public void setCaLineDList(List<CalineDDTO> caLineDList) {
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

    public String getCurrentLetter() {
        return currentLetter;
    }

    public void setCurrentLetter(String currentLetter) {
        this.currentLetter = currentLetter;
    }

    public boolean isUserAcceptedAllWarnings() {
        return userAcceptedAllWarnings;
    }

    public void setUserAcceptedAllWarnings(boolean userAcceptedAllWarnings) {
        this.userAcceptedAllWarnings = userAcceptedAllWarnings;
    }
}
