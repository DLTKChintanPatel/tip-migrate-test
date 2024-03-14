// LINT_TAG 2FB692AF284D5F6FC5D2AD30ECB60A2BFC5B3EBB6E762AAE9F509A1FBC07871
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.List;


public class ToolCurrentlyInUseGenericSubReportDTO {
    private String groupByName;
    private String groupByValue;
    private String supplierDesc;
    private String firstName;
    private String lastName;
    private String assetDesc;
    private List <ToolCurrentlyInUseSubSubReportDTO> subGroupList;

    public ToolCurrentlyInUseGenericSubReportDTO() {
    }

    public ToolCurrentlyInUseGenericSubReportDTO(String groupByName, String groupByValue, String firstName, String lastName, List<ToolCurrentlyInUseSubSubReportDTO> subGroupList) {
        this.groupByName = groupByName;
        this.groupByValue = groupByValue;
        this.firstName = firstName;
        this.lastName = lastName;
        this.subGroupList = subGroupList;
    }
    
    public String getGroupByName() {
        return groupByName;
    }

    public void setGroupByName(String groupByName) {
        this.groupByName = groupByName;
    }

    public String getGroupByValue() {
        return groupByValue;
    }

    public void setGroupByValue(String groupByValue) {
        this.groupByValue = groupByValue;
    }

    public String getSupplierDesc() {
        return supplierDesc;
    }

    public void setSupplierDesc(String supplierDesc) {
        this.supplierDesc = supplierDesc;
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

    public String getAssetDesc() {
        return assetDesc;
    }

    public void setAssetDesc(String assetDesc) {
        this.assetDesc = assetDesc;
    }

    public List<ToolCurrentlyInUseSubSubReportDTO> getSubGroupList() {
        return subGroupList;
    }

    public void setSubGroupList(List<ToolCurrentlyInUseSubSubReportDTO> subGroupList) {
        this.subGroupList = subGroupList;
    }
}
