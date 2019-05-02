// LINT_TAG F55F5437AF1E62BB26B64BCE2237CF26F94C92DE73B90ECD17F5B738FD168B68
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
public class ProductGroupListRequestDTO extends BaseRequestDTO{
    private String productGroup;
    private String productGroupDesc;
    private String RStatus;

    public String getProductGroup() {
        return productGroup;
    }

    public void setProductGroup(String productGroup) {
        this.productGroup = productGroup;
    }

    public String getProductGroupDesc() {
        return productGroupDesc;
    }

    public void setProductGroupDesc(String productGroupDesc) {
        this.productGroupDesc = productGroupDesc;
    }

    public String getRStatus() {
        return RStatus;
    }

    public void setRStatus(String RStatus) {
        this.RStatus = RStatus;
    }
    
}
