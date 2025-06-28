// LINT_TAG 9F01B9AA01D549AEE00A87841D4AD8CEAF22077B0ED9688E17347E8D48353272
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

/**
 *
 * @author rs
 */
public class GetRiCommodityToCommonCritListResponseDTO extends BaseDTO{
    List<RiCommodityToCommonDTO> riCommodityToCommList;

    public List<RiCommodityToCommonDTO> getRiCommodityToCommList() {
        return riCommodityToCommList;
    }

    public void setRiCommodityToCommList(List<RiCommodityToCommonDTO> riCommodityToCommList) {
        this.riCommodityToCommList = riCommodityToCommList;
    }
}
