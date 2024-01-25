// LINT_TAG 2547DB107F4DA7FBDDDF406E484ED2E87D466943951373352B600BE5291DBBC4
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

public class AssetHistoryResponseDTO {
    String query;
    private List<AssetHistoryGTypeDTO> gTypeListDto;

    public List<AssetHistoryGTypeDTO> getgTypeListDto() {
        return gTypeListDto;
    }

    public void setgTypeListDto(List<AssetHistoryGTypeDTO> gTypeListDto) {
        this.gTypeListDto = gTypeListDto;
    }

    public String getQuery() {
        return query;
    }

    public void setQuery(String query) {
        this.query = query;
    }
    
}
