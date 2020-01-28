// LINT_TAG 55A2A594DA2AA13C4C56BFCFB8C54063D2EDF3E96D6845F88EBEA7F88399DA99
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.QFieldDTO;
import com.tiptech.tipqadatamodel.dto.QueryOperationDTO;
import java.util.List;

/**
 *
 * @author Paul
 */
public class QuerySetupResponseDTO extends BaseDTO {

    private List<QueryOperationDTO> operations;
    private List<QFieldDTO> fields;
    private List<QFieldDTO> quickFields;

    public QuerySetupResponseDTO() {
    }

    public List<QueryOperationDTO> getOperations() {
        return operations;
    }

    public void setOperations(List<QueryOperationDTO> operations) {
        this.operations = operations;
    }

    public List<QFieldDTO> getFields() {
        return fields;
    }

    public void setFields(List<QFieldDTO> fields) {
        this.fields = fields;
    }

    public List<QFieldDTO> getQuickFields() {
        return quickFields;
    }

    public void setQuickFields(List<QFieldDTO> quickFields) {
        this.quickFields = quickFields;
    }

    @Override
    public String toString() {
        return "QuerySetupResponseDTO{" + "operations=" + operations + ", fields=" + fields + ", quickFields=" + quickFields + '}';
    }

}
