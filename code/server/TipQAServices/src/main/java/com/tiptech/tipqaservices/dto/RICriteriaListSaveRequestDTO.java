// LINT_TAG 115E59E1E24CE336B61747F93D784912032A8489C7834DD6616AA4E9F8F3FD56
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.RICriteriaRecordDTO;
import com.tiptech.tipqadatamodel.dto.RequestDTO;
import java.util.List;

/**
 *
 * @author Paul
 */
public class RICriteriaListSaveRequestDTO extends RequestDTO {

    private List<RICriteriaRecordDTO> riCriteriaRecords;

    public RICriteriaListSaveRequestDTO() {
    }

    public List<RICriteriaRecordDTO> getRiCriteriaRecords() {
        return riCriteriaRecords;
    }

    public void setRiCriteriaRecords(List<RICriteriaRecordDTO> riCriteriaRecords) {
        this.riCriteriaRecords = riCriteriaRecords;
    }

    @Override
    protected StringBuffer validateMsg() {
        StringBuffer message = null;
        if(getRiCriteriaRecords() == null || getRiCriteriaRecords().isEmpty()) {
            message = addMessage(message, "\nRI Criteria Records : ");
            if(getRiCriteriaRecords() == null) {
                message.append("null");
            } else {
                message.append("0 records");
            }
        }
        return message;
    }

}
