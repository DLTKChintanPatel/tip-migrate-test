/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

/**
 *
 * @author Paul
 */
public class QueryOperationDTO {
    private String id;
    private String displayKey;
    private String qOpGroupName;
    private String valueType;
    private String valueAllowed;
    private List<QueryChoiceDTO> choices;
    
    public QueryOperationDTO() {
    }

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getDisplayKey() {
        return displayKey;
    }

    public void setDisplayKey(String displayKey) {
        this.displayKey = displayKey;
    }

    public String getqOpGroupName() {
        return qOpGroupName;
    }

    public void setqOpGroupName(String qOpGroupName) {
        this.qOpGroupName = qOpGroupName;
    }

    public String getValueType() {
        return valueType;
    }

    public void setValueType(String valueType) {
        this.valueType = valueType;
    }

    public String getValueAllowed() {
        return valueAllowed;
    }

    public void setValueAllowed(String valueAllowed) {
        this.valueAllowed = valueAllowed;
    }

    public List<QueryChoiceDTO> getChoices() {
        return choices;
    }

    public void setChoices(List<QueryChoiceDTO> choices) {
        this.choices = choices;
    }

    @Override
    public String toString() {
        return "QueryOperationDTO{" + "id=" + id + ", displayKey=" + displayKey + ", qOpGroupName=" + qOpGroupName + ", valueType=" + valueType + ", valueAllowed=" + valueAllowed + ", choices=" + choices + '}';
    }
    
}
