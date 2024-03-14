// LINT_TAG 8C1CF53C8954D0BA56061B146336DFD6500054930DDAE8CC09B3AC9AB8ECD0D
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
public class RiCommodityToCritSaveOrUpdateRequestDTO extends BaseRequestDTO{
    private String commRefNum;
    List<RiCommodityToCommonDTO> riCommodityToCommList;

    public String getCommRefNum() {
        return commRefNum;
    }

    public void setCommRefNum(String commRefNum) {
        this.commRefNum = commRefNum;
    }

    public List<RiCommodityToCommonDTO> getRiCommodityToCommList() {
        return riCommodityToCommList;
    }

    public void setRiCommodityToCommList(List<RiCommodityToCommonDTO> riCommodityToCommList) {
        this.riCommodityToCommList = riCommodityToCommList;
    }
}
