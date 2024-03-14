/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqadatamodel.util;

import com.fasterxml.jackson.annotation.JsonCreator;
import com.fasterxml.jackson.annotation.JsonProperty;
import java.util.List;


public class DrillDownData {
    private List<List<Object>> values;
    private List<String> columnList ;

    @JsonCreator
    public DrillDownData(
        @JsonProperty("values") List<List<Object>> values,
        @JsonProperty("columnList") List<String> columnList) {
        this.values = values;
        this.columnList = columnList;
    }

    public List<List<Object>> getValues() {
        return values;
    }

    public void setValues(List<List<Object>> values) {
        this.values = values;
    }

    public List<String> getColumnList() {
        return columnList;
    }

    public void setColumnList(List<String> columnList) {
        this.columnList = columnList;
    }
    
    

}
