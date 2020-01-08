// LINT_TAG 583C24F2D7E98C81AFBC0DE39545AC9DDC4580E16643CD044534562748FF6B23
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

public class AssetHistoryTransactionDTO {
    private String firstName;
    private String lastName;
    private String outEmployee;
    private String fullName;
    private List<AssetHistoryResult> assetHistoryResult;

    public AssetHistoryTransactionDTO() {
    }

    public AssetHistoryTransactionDTO(String firstName, String lastName, String outEmployee, List<AssetHistoryResult> assetHistoryResult) {
        this.firstName = firstName;
        this.lastName = lastName;
        this.outEmployee = outEmployee;
        this.assetHistoryResult = assetHistoryResult;
        this.fullName = firstName +" "+lastName;
    }
    
    

    public String getFullName() {
        return fullName;
    }

    public void setFullName(String fullName) {
        this.fullName = fullName;
    }
    

    public String getOutEmployee() {
        return outEmployee;
    }

    public void setOutEmployee(String outEmployee) {
        this.outEmployee = outEmployee;
    }

    public List<AssetHistoryResult> getAssetHistoryResult() {
        return assetHistoryResult;
    }

    public void setAssetHistoryResult(List<AssetHistoryResult> assetHistoryResult) {
        this.assetHistoryResult = assetHistoryResult;
    }

    public String getFirstName() {
        return firstName;
    }

    public void setFirstName(String firstName) {
        this.firstName = firstName;
    }

    public String getLastName() {
        return lastName;
    }

    public void setLastName(String lastName) {
        this.lastName = lastName;
    }
    
}
