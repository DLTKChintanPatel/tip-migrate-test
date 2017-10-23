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
public class NcSQMListRequestDTO extends NcBaseDTO{
    private String supplier;
    private List<String> suppliers;
    private List<String> ncTypeList;
    private List<String> securityGroups;

    public List<String> getSuppliers() {
        return suppliers;
    }

    public void setSuppliers(List<String> suppliers) {
        this.suppliers = suppliers;
    }
 
    public String getSupplier() {
        return supplier;
    }

    public void setSupplier(String supplier) {
        this.supplier = supplier;
    }

    public List<String> getNcTypeList() {
        return ncTypeList;
    }

    public void setNcTypeList(List<String> ncTypeList) {
        this.ncTypeList = ncTypeList;
    }

    public List<String> getSecurityGroups() {
        return securityGroups;
    }

    public void setSecurityGroups(List<String> securityGroups) {
        this.securityGroups = securityGroups;
    }
    
}
