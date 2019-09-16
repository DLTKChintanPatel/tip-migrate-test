// LINT_TAG 990E0ED7273FF8F9935B13AAE74EE90528E5DC76322F71CB5B4565DC6DF561AA
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

/**
 *
 * @author rs
 */
public class GtTransactionOutCvsDTO {
    private String toolNum;
    private String lastCalDate;
    private String calDueDate;
    private String locationCode;
    private List<GtTransactionOutCvsListDTO> cvsList;

    public String getLocationCode() {
        return locationCode;
    }

    public void setLocationCode(String locationCode) {
        this.locationCode = locationCode;
    }

    public List<GtTransactionOutCvsListDTO> getCvsList() {
        return cvsList;
    }

    public void setCvsList(List<GtTransactionOutCvsListDTO> cvsList) {
        this.cvsList = cvsList;
    }

    public String getToolNum() {
        return toolNum;
    }

    public void setToolNum(String toolNum) {
        this.toolNum = toolNum;
    }

    public String getLastCalDate() {
        return lastCalDate;
    }

    public void setLastCalDate(String lastCalDate) {
        this.lastCalDate = lastCalDate;
    }

    public String getCalDueDate() {
        return calDueDate;
    }

    public void setCalDueDate(String calDueDate) {
        this.calDueDate = calDueDate;
    }
}
