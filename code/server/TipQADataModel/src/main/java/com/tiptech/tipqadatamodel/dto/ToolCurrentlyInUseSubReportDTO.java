// LINT_TAG 1979822B7132C541FCB3945785C103A6C26258D90A3B09FAF831C73DF3FE96D
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.List;


public class ToolCurrentlyInUseSubReportDTO {
    private String assetType;
    private String groupBy;
    private String transaction;
    private List <ToolCurrentlyInUseFactoryCodeGroupByDTO> subReportsWithGroupBy;
    private List <ToolCurrentlyInUseGenericSubReportDTO> subReportsWithOutGroupBy;
    private List <ToolCurrentlyInUseGenericSubReportDTO> transferredGroupByList;

    
    public String getAssetType() {
        return assetType;
    }

    public void setAssetType(String assetType) {
        this.assetType = assetType;
    }

    public String getGroupBy() {
        return groupBy;
    }

    public void setGroupBy(String groupBy) {
        this.groupBy = groupBy;
    }
    
    public String getTransaction() {
        return transaction;
    }

    public void setTransaction(String transaction) {
        this.transaction = transaction;
    }

    public List<ToolCurrentlyInUseFactoryCodeGroupByDTO> getSubReportsWithGroupBy() {
        return subReportsWithGroupBy;
    }

    public void setSubReportsWithGroupBy(List<ToolCurrentlyInUseFactoryCodeGroupByDTO> subReportsWithGroupBy) {
        this.subReportsWithGroupBy = subReportsWithGroupBy;
    }

    public List<ToolCurrentlyInUseGenericSubReportDTO> getSubReportsWithOutGroupBy() {
        return subReportsWithOutGroupBy;
    }

    public void setSubReportsWithOutGroupBy(List<ToolCurrentlyInUseGenericSubReportDTO> subReportsWithOutGroupBy) {
        this.subReportsWithOutGroupBy = subReportsWithOutGroupBy;
    }
    
    public List<ToolCurrentlyInUseGenericSubReportDTO> getTransferredGroupByList() {
        return transferredGroupByList;
    }

    public void setTransferredGroupByList(List<ToolCurrentlyInUseGenericSubReportDTO> transferredGroupByList) {
        this.transferredGroupByList = transferredGroupByList;
    }
}
