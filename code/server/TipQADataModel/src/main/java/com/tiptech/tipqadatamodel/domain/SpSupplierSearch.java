/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

/**
 *
 * @author mob
 */
public class SpSupplierSearch {
    private String supplier;
    private String distributionGroup;
    private String partNumber;
    private String commodity;

    public String getSupplier() {
        return supplier;
    }

    public void setSupplier(String supplier) {
        this.supplier = supplier;
    }

    public String getDistributionGroup() {
        return distributionGroup;
    }

    public void setDistributionGroup(String distributionGroup) {
        this.distributionGroup = distributionGroup;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getCommodity() {
        return commodity;
    }

    public void setCommodity(String commodity) {
        this.commodity = commodity;
    }
    
}
