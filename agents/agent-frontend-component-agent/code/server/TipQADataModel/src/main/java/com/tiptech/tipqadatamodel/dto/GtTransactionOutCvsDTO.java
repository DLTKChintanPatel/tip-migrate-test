// LINT_TAG B355AA62DC96B2CDDEB2D8F3D1F3C58CE30A5F4A130BF718F8B9C43C7A19773B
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
    private String labelType;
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

    public String getLabelType() {
        return labelType;
    }

    public void setLabelType(String labelType) {
        this.labelType = labelType;
    }
}
