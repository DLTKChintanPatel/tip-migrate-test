/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.QField;
import com.tiptech.tipqadatamodel.domain.QOperation;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Paul
 */
public class QuerySetupResponseDTO extends BaseDTO {
    private List<QField> selections;
    private List<QOperation> operations;
    private List<QField> fields;
    
    public QuerySetupResponseDTO() {
    }

    public List<QField> getSelections() {
        return selections;
    }

    public void setSelections(List<QField> selections) {
        this.selections = selections;
    }

    public List<QOperation> getOperations() {
        return operations;
    }

    public void setOperations(List<QOperation> operations) {
        this.operations = operations;
    }

    public List<QField> getFields() {
        return fields;
    }

    public void setFields(List<QField> fields) {
        this.fields = fields;
    }
    
}
