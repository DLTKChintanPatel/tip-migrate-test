// LINT_TAG F4B49A39A044852D3497E7604AE78950B7B97967ECF10A7E2A37E22234505CE0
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
