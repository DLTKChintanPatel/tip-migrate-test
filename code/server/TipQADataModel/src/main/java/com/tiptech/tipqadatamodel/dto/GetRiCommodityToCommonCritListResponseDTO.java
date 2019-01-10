// LINT_TAG B6DB86EF89EE2EB8704D9B12C735199EB8850211DB175DD9D64921216DF16963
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
