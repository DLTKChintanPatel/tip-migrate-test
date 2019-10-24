// LINT_TAG 26D4C8801E107C535F8565AD8447960E36F6DE183FC6964A9E9BD5FDF1A0E347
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
    private List<CaDataByNcNumber> NcToCaRelationList;

    public List<CaDataByNcNumber> getNcToCaRelationList() {
        return NcToCaRelationList;
    }

    public void setNcToCaRelationList(List<CaDataByNcNumber> NcToCaRelationList) {
        this.NcToCaRelationList = NcToCaRelationList;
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
