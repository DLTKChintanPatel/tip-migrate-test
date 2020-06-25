// LINT_TAG 711B21BC81C98EAE14BD17650288039F7D56731676C65C4053195D033CE581D0
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.List;
import java.util.Map;

/**
 *
 * @author prashant
 */
public class DashboardDrillDownDTO extends BaseDTO {
    List<Map<String, Object>> data;
    List<String> headers;
    List<String> displayKeys;
    String queryData;
    Map<String, String> dataTypes;

    public List<Map<String, Object>> getData() {
        return data;
    }

    public void setData(List<Map<String, Object>> data) {
        this.data = data;
    }

    public List<String> getHeaders() {
        return headers;
    }

    public void setHeaders(List<String> headers) {
        this.headers = headers;
    }

    public List<String> getDisplayKeys() {
        return displayKeys;
    }

    public void setDisplayKeys(List<String> displayKeys) {
        this.displayKeys = displayKeys;
    }

    public String getQueryData() {
        return queryData;
    }

    public void setQueryData(String queryData) {
        this.queryData = queryData;
    }

    public Map<String, String> getDataTypes() {
        return dataTypes;
    }

    public void setDataTypes(Map<String, String> dataTypes) {
        this.dataTypes = dataTypes;
    }
}
