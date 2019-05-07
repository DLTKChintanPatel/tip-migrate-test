// LINT_TAG C0AD1E387B5DAE29EC673F15C6ABD797326ED65E623378AADF88B42FF7C09622
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author rs
 */
public class ProductSubgroupListRequestDTO extends BaseRequestDTO{
    private String productSubgroup;
    private String productSubgroupDesc;
    private String RStatus;

    public String getProductSubgroup() {
        return productSubgroup;
    }

    public void setProductSubgroup(String productSubgroup) {
        this.productSubgroup = productSubgroup;
    }

    public String getProductSubgroupDesc() {
        return productSubgroupDesc;
    }

    public void setProductSubgroupDesc(String productSubgroupDesc) {
        this.productSubgroupDesc = productSubgroupDesc;
    }

    public String getRStatus() {
        return RStatus;
    }

    public void setRStatus(String RStatus) {
        this.RStatus = RStatus;
    }
    
}
