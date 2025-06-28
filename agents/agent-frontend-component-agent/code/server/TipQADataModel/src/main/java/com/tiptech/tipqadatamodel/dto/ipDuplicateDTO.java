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
public class ipDuplicateDTO extends BaseDTO{
    String DuplicateWarning;
    List<String> reinspectionWarnData;

    public String getDuplicateWarning() {
        return DuplicateWarning;
    }

    public void setDuplicateWarning(String DuplicateWarning) {
        this.DuplicateWarning = DuplicateWarning;
    }

    public List<String> getReinspectionWarnData() {
        return reinspectionWarnData;
    }

    public void setReinspectionWarnData(List<String> reinspectionWarnData) {
        this.reinspectionWarnData = reinspectionWarnData;
    }
}
