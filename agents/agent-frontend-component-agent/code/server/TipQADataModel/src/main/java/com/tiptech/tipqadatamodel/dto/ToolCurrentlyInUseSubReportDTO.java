// LINT_TAG 6142F9DCE72BE00304CEC654ABEFF957F6782FA840328484AB8DC5203664F999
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
    
    public ToolCurrentlyInUseSubReportDTO() {
    }

    public ToolCurrentlyInUseSubReportDTO(String assetType, String groupBy, String transaction, List<ToolCurrentlyInUseFactoryCodeGroupByDTO> subReportsWithGroupBy) {
        this.assetType = assetType;
        this.groupBy = groupBy;
        this.transaction = transaction;
        this.subReportsWithGroupBy = subReportsWithGroupBy;
    }

    public ToolCurrentlyInUseSubReportDTO(String assetType, String transaction, List<ToolCurrentlyInUseGenericSubReportDTO> subReportsWithOutGroupBy) {
        this.assetType = assetType;
        this.transaction = transaction;
        this.subReportsWithOutGroupBy = subReportsWithOutGroupBy;
    }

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
