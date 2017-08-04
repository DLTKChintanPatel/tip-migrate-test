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
}
