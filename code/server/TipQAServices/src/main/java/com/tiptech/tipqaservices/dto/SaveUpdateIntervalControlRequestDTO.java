// LINT_TAG 541BBE567D7498D0E1BEAE9928E11F899CFD26FAC306F55BBB68C131DDFEF407
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GItemMasterIntControl;

import java.util.List;

/**
 *
 * @author tab
 */
public class SaveUpdateIntervalControlRequestDTO {

    private String partNumber;
    private String businessUnit;
    private List<GItemMasterIntControl> intervalControlList;

    public SaveUpdateIntervalControlRequestDTO() {
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public List<GItemMasterIntControl> getIntervalControlList() {
        return intervalControlList;
    }

    public void setIntervalControlList(List<GItemMasterIntControl> intervalControlList) {
        this.intervalControlList = intervalControlList;
    }

    public boolean validate () {
        if ( this.getPartNumber() == null ) {
            String message = "Item Master expects a value for the following : \nReceived the values :\nPart Number : " + getPartNumber();
            throw new IllegalArgumentException( message );
        }

        return true;
    }

    @Override
    public String toString() {
        return "ItemMasterRequestDTO{" + "partNumber=" + partNumber + ", businessUnit=" + businessUnit + '}';
    }
    
}
