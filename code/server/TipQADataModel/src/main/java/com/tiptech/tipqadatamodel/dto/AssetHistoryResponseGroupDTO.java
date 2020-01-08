// LINT_TAG B4A4C49B5DDA9715D074A6B81C731CE05666EE6553EB0CEE25538783D486DAA9
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

public class AssetHistoryResponseGroupDTO {
    String query;
    List<AssetHistoryGTypeGroupDTO> assetHistoryGTypeList;

    public List<AssetHistoryGTypeGroupDTO> getAssetHistoryGTypeList() {
        return assetHistoryGTypeList;
    }

    public void setAssetHistoryGTypeList(List<AssetHistoryGTypeGroupDTO> AssetHistoryGTypeList) {
        this.assetHistoryGTypeList = AssetHistoryGTypeList;
    }    

    public String getQuery() {
        return query;
    }

    public void setQuery(String query) {
        this.query = query;
    }
    
}
