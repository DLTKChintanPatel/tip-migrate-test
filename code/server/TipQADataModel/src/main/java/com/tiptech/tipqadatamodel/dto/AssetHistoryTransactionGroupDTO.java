// LINT_TAG 9391F1E9645C3A5B38A7F5CA5E9826E0583EA0C2669E1FDE20A6B21103E29C0F
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

public class AssetHistoryTransactionGroupDTO {
    private String firstName;
    private String lastName;
    private String outEmployee;
    private String fullName;
    private String vNumber;
    private String vName;
    private String toolNum;
    private String toolNumDesc;
    private List<AssetHistoryResult> assetHistoryResult;

    public AssetHistoryTransactionGroupDTO() {
    }

    public AssetHistoryTransactionGroupDTO(String firstName, String lastName, String outEmployee, List<AssetHistoryResult> assetHistoryResult) {
        this.firstName = firstName;
        this.lastName = lastName;
        this.outEmployee = outEmployee;
        this.fullName = firstName +" "+lastName;
        this.assetHistoryResult = assetHistoryResult;
    }

    public AssetHistoryTransactionGroupDTO(String vNumber, String vName, List<AssetHistoryResult> assetHistoryResult) {
        this.vNumber = vNumber;
        this.vName = vName;
        this.assetHistoryResult = assetHistoryResult;
    }

    public String getToolNum() {
        return toolNum;
    }

    public void setToolNum(String toolNum) {
        this.toolNum = toolNum;
    }

    public String getToolNumDesc() {
        return toolNumDesc;
    }

    public void setToolNumDesc(String toolNumDesc) {
        this.toolNumDesc = toolNumDesc;
    }

    public String getvNumber() {
        return vNumber;
    }

    public void setvNumber(String vNumber) {
        this.vNumber = vNumber;
    }

    public String getvName() {
        return vName;
    }

    public void setvName(String vName) {
        this.vName = vName;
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

    public String getOutEmployee() {
        return outEmployee;
    }

    public void setOutEmployee(String outEmployee) {
        this.outEmployee = outEmployee;
    }

    public String getFullName() {
        return fullName;
    }

    public void setFullName(String fullName) {
        this.fullName = fullName;
    }

    public List<AssetHistoryResult> getAssetHistoryResult() {
        return assetHistoryResult;
    }

    public void setAssetHistoryResult(List<AssetHistoryResult> assetHistoryResult) {
        this.assetHistoryResult = assetHistoryResult;
    }

}
