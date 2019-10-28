// LINT_TAG 9D65B4FA76E9694C616BAC545220F62DDF0F8BE760153D115DCF3D779C146C70
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

/**
 *
 * @author rahman
 */
public class NcToCaRelDataSourceDTO {
    private String query;
    private boolean showQuery;
    private List<CaDataByNcNumber> ncToCaRelationList;

    public List<CaDataByNcNumber> getNcToCaRelationList() {
        return ncToCaRelationList;
    }

    public void setNcToCaRelationList(List<CaDataByNcNumber> ncToCaRelationList) {
        this.ncToCaRelationList = ncToCaRelationList;
    }

    public String getQuery() {
        return query;
    }

    public void setQuery(String query) {
        this.query = query;
    }

    public boolean isShowQuery() {
        return showQuery;
    }

    public void setShowQuery(boolean showQuery) {
        this.showQuery = showQuery;
    }
}
