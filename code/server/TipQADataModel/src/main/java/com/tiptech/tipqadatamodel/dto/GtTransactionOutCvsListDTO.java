// LINT_TAG 4AE25B8AD6355F8ACF748F17F610371303E53F4B1A4E6A4B51C7ABBF26F57E52
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author rs
 */
public class GtTransactionOutCvsListDTO {
    private String toolNum;
    private String calDueDate;
    private String locationCode;

    public String getLocationCode() {
        return locationCode;
    }

    public void setLocationCode(String locationCode) {
        this.locationCode = locationCode;
    }

    public String getToolNum() {
        return toolNum;
    }

    public void setToolNum(String toolNum) {
        this.toolNum = toolNum;
    }

    public String getCalDueDate() {
        return calDueDate;
    }

    public void setCalDueDate(String calDueDate) {
        this.calDueDate = calDueDate;
    }
}
