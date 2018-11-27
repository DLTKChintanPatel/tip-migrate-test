// LINT_TAG A05027006AC5205517ADCB3F068533014F46B94737AAB71E5811AC2F09BC4D60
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
