// LINT_TAG 575C8C71154BCC06F69CC118CCF6882C8641FE2A5B12D65688E9A1212ECF8554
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
