// LINT_TAG 3E7DA25A2A09F032DE2163AD429A0A6C5C2C4148BF74FA1621223B398779DD5C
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
import java.util.Map;

/**
 *
 * @author Paul
 */
public class QuerySetupResponseDTO extends BaseDTO {

    private List<QueryOperationDTO> operations;
    private List<QFieldDTO> fields;
    private List<QFieldDTO> quickFields;
    private Map<String,String> specialHandlingMaps;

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

    public Map<String, String> getSpecialHandlingMaps() {
        return specialHandlingMaps;
    }

    public void setSpecialHandlingMaps(Map<String, String> specialHandlingMaps) {
        this.specialHandlingMaps = specialHandlingMaps;
    }

    @Override
    public String toString() {
        return "QuerySetupResponseDTO{" + "operations=" + operations + ", fields=" + fields + ", quickFields=" + quickFields + '}';
    }

}
