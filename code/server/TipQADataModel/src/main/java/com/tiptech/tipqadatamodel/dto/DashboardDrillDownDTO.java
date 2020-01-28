// LINT_TAG 1A1D006AB154CBF1E010B46A70EBA40A68435B156C2B61233E707E95C0AE91B1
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
}
