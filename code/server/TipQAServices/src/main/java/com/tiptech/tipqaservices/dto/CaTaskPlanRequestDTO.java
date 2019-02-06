// LINT_TAG C9F00591986B336A4B78D8FE5F390CA3179ED9CBE15898246E5C4B8F453B9CC0
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;
import java.util.List;
/**
 *
 * @author rs
 */
public class CaTaskPlanRequestDTO {
    private String businessUnit;
    private long casn;
    private List<String> letters;
    
    public long getCasn() {
        return casn;
    }

    public void setCasn(long casn) {
        this.casn = casn;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
    
    public List<String> getLetters(){
        return letters;
    }
    
    public void setLetter(List<String> letters){
        this.letters = letters;
    }
    
    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null) {
            String message = "CA Task Plan request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit();
            throw new IllegalArgumentException(message);
        } 
        result = true;
        
        return result;
    }

    @Override
    public String toString() {
        return "CaTaskPlanRequestDTO{" + "businessUnit=" + businessUnit + ", casn=" + casn + ", letters=" + letters + '}';
    }
    
    
}
