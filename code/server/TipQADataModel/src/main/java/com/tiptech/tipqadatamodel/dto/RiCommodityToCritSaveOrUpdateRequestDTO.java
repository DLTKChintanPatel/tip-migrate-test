// LINT_TAG 837DE681A08DD20163EF74E184C0F1952A642B92A85538B44FA1DBAFFD3FC23D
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
