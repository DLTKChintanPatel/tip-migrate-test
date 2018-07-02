/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author rs
 */
public class TcCheckUlValidationResponseDTO extends BaseDTO{
    private Boolean lowerLevelCompleted;
    private List<String> records;

    public Boolean getLowerLevelCompleted() {
        return lowerLevelCompleted;
    }

    public void setLowerLevelCompleted(Boolean lowerLevelCompleted) {
        this.lowerLevelCompleted = lowerLevelCompleted;
    }

    public List<String> getRecords() {
        return records;
    }

    public void setRecords(List<String> records) {
        this.records = records;
    }
}
