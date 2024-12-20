// LINT_TAG FE9FAE9A625D2F99E9DABB6419B9AACE3CAF36986D5D70F837390300FE2CE00
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class GDllFormsRequestDTO{
    private String businessUnit;
    private String module;
    private Long dllFormSn;

    private List<Long> dllFormSnList;

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getModule() {
        return module;
    }

    public void setModule(String module) {
        this.module = module;
    }

    public Long getDllFormSn() {
        return dllFormSn;
    }

    public void setDllFormSn(Long dllFormSn) {
        this.dllFormSn = dllFormSn;
    }


    
    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null || this.getModule() == null) {
            String message = " request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit()+ "\nModule : " + getModule();
            throw new IllegalArgumentException(message);
        }
       
        result = true;

        return result;
    }

    public List<Long> getDllFormSnList() {
        return dllFormSnList;
    }

    public void setDllFormSnList(List<Long> dllFormSnList) {
        this.dllFormSnList = dllFormSnList;
    }
}
