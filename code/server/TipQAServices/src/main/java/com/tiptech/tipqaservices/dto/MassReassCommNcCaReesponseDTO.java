/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.util.ArrayList;
import java.util.List;

import static java.util.Objects.isNull;

/**
 *
 * @author Dhaivat
 */
public class MassReassCommNcCaReesponseDTO extends BaseDTO{
    private boolean isSuccessful;
    private List<ValidationReportDTO> validationReportList;
    private List<NonconformanceDTO> updatedNcList;

    public boolean isIsSuccessful() {
        return isSuccessful;
    }

    public void setIsSuccessful(boolean isSuccessful) {
        this.isSuccessful = isSuccessful;
    }

    public List<ValidationReportDTO> getValidationReportList() {
        return validationReportList;
    }

    public void setValidationReportList(List<ValidationReportDTO> validationReportList) {
        this.validationReportList = validationReportList;
    }

    public void addToValidationReportList(List<ValidationReportDTO> validationReportList) {
        if (isNull(this.validationReportList)) {
            this.validationReportList = new ArrayList<>();
        }
        this.validationReportList.addAll(validationReportList);
    }

    public List<NonconformanceDTO> getUpdatedNcList() {
        return updatedNcList;
    }

    public void setUpdatedNcList(List<NonconformanceDTO> updatedNcList) {
        this.updatedNcList = updatedNcList;
    }
}
