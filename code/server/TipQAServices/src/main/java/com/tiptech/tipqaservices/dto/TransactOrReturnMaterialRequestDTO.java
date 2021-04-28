package com.tiptech.tipqaservices.dto;// LINT_TAG 91A8CF8AF21FE48AF58D179288A2263CB6A1FF7A1D93FD18EA193027EA32A40B
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

import com.tiptech.tipqadatamodel.domain.GLotTransactions;
import com.tiptech.tipqadatamodel.domain.SnLowerLevel;
import com.tiptech.tipqadatamodel.domain.SnUpperLevel;
import com.tiptech.tipqadatamodel.domain.TcmInventory;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.TCMInventorySaveOrUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.UpdateGWorkOrdersPickListRequestDTO;
import com.tiptech.tipqadatamodel.dto.UpdateLotTransactionRecordRequestDTO;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;

import java.math.BigDecimal;
import java.util.List;

/**
 *
 * @author selva
 */
public class TransactOrReturnMaterialRequestDTO extends BaseRequestDTO {
    private String businessUnit;
    private String transactionType;
    private String lowerLevelPartNumber;
    private BigDecimal lowerLevelQuantity;
    private long lowerLevelStepOrder;
    private BigDecimal lowerLevelIssuedQuantity;
    private String lowerLevelInventoryItemNumber;
    private String lowerLevelLotCode;
    private String lowerLevelSerialNumber;
    private String container;
    private String traceByInventoryItemNumber;
    private String traceByLotCode;
    private String traceBySerialNumber;
    private String upperLevelInventoryItemNumber;
    private String upperLevelSerialNumber;
    private String upperLevelPartNumber;
    private String upperLevelWorkOrder;
    private String upperLevelLotCode;
    private String upperLevelQuantity;

//    public TransactOrReturnMaterialRequestDTO(String businessUnit,String transactionType, String lowerLevelPartNumber,String lowerLevelQuantity,long lowerLevelStepOrder,long lowerLevelIssuedQuantity,String lowerLevelInventoryItemNumber,String lowerLevelLotCode,String lowerLevelSerialNumber,String container,boolean traceByInventoryItemNumber,boolean traceByLotCode,boolean traceBySerialNumber,String upperLevelInventoryItemNumber,String upperLevelSerialNumber,String upperLevelPartNumber,String upperLevelWorkOrder,String upperLevelLotCode,String upperLevelQuantity) {
//        this.businessUnit = businessUnit;
//        this.transactionType = transactionType;
//        this.lowerLevelPartNumber = lowerLevelPartNumber;
//        this.lowerLevelQuantity = lowerLevelQuantity;
//        this.lowerLevelStepOrder = lowerLevelStepOrder;
//        this.lowerLevelIssuedQuantity = lowerLevelIssuedQuantity;
//        this.lowerLevelInventoryItemNumber =lowerLevelInventoryItemNumber;
//        this.lowerLevelLotCode =lowerLevelLotCode;
//        this.lowerLevelSerialNumber = lowerLevelSerialNumber;
//        this.container = container;
//        this.traceByInventoryItemNumber = traceByInventoryItemNumber;
//        this.traceByLotCode = traceByLotCode;
//        this.traceBySerialNumber = traceBySerialNumber;
//        this.upperLevelInventoryItemNumber = upperLevelInventoryItemNumber;
//        this.upperLevelSerialNumber = upperLevelSerialNumber;
//        this.upperLevelPartNumber = upperLevelPartNumber;
//        this.upperLevelWorkOrder = upperLevelWorkOrder;
//        this.upperLevelLotCode = upperLevelLotCode;
//        this.upperLevelQuantity = upperLevelQuantity;
//    }


    @Override
    public String getBusinessUnit() {
        return businessUnit;
    }

    @Override
    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public TransactOrReturnMaterialRequestDTO() {
    }

    public String getTransactionType() {
        return transactionType;
    }

    public void setTransactionType(String transactionType) {
        this.transactionType = transactionType;
    }

    public String getLowerLevelPartNumber() {
        return lowerLevelPartNumber;
    }

    public void setLowerLevelPartNumber(String lowerLevelPartNumber) {
        this.lowerLevelPartNumber = lowerLevelPartNumber;
    }

    public BigDecimal getLowerLevelQuantity() {
        return lowerLevelQuantity;
    }

    public void setLowerLevelQuantity(BigDecimal lowerLevelQuantity) {
        this.lowerLevelQuantity = lowerLevelQuantity;
    }

    public long getLowerLevelStepOrder() {
        return lowerLevelStepOrder;
    }

    public void setLowerLevelStepOrder(long lowerLevelStepOrder) {
        this.lowerLevelStepOrder = lowerLevelStepOrder;
    }

    public BigDecimal getLowerLevelIssuedQuantity() {
        return lowerLevelIssuedQuantity;
    }

    public void setLowerLevelIssuedQuantity(BigDecimal lowerLevelIssuedQuantity) {
        this.lowerLevelIssuedQuantity = lowerLevelIssuedQuantity;
    }

    public String getLowerLevelInventoryItemNumber() {
        return lowerLevelInventoryItemNumber;
    }

    public void setLowerLevelInventoryItemNumber(String lowerLevelInventoryItemNumber) {
        this.lowerLevelInventoryItemNumber = lowerLevelInventoryItemNumber;
    }

    public String getLowerLevelLotCode() {
        return lowerLevelLotCode;
    }

    public void setLowerLevelLotCode(String lowerLevelLotCode) {
        this.lowerLevelLotCode = lowerLevelLotCode;
    }

    public String getLowerLevelSerialNumber() {
        return lowerLevelSerialNumber;
    }

    public void setLowerLevelSerialNumber(String lowerLevelSerialNumber) {
        this.lowerLevelSerialNumber = lowerLevelSerialNumber;
    }

    public String getContainer() {
        return container;
    }

    public void setContainer(String container) {
        this.container = container;
    }

    public String getTraceByInventoryItemNumber() {
        return traceByInventoryItemNumber;
    }

    public void setTraceByInventoryItemNumber(String traceByInventoryItemNumber) {
        this.traceByInventoryItemNumber = traceByInventoryItemNumber;
    }

    public String getTraceByLotCode() {
        return traceByLotCode;
    }

    public void setTraceByLotCode(String traceByLotCode) {
        this.traceByLotCode = traceByLotCode;
    }

    public String getTraceBySerialNumber() {
        return traceBySerialNumber;
    }

    public void setTraceBySerialNumber(String traceBySerialNumber) {
        this.traceBySerialNumber = traceBySerialNumber;
    }

    public String getUpperLevelInventoryItemNumber() {
        return upperLevelInventoryItemNumber;
    }

    public void setUpperLevelInventoryItemNumber(String upperLevelInventoryItemNumber) {
        this.upperLevelInventoryItemNumber = upperLevelInventoryItemNumber;
    }

    public String getUpperLevelSerialNumber() {
        return upperLevelSerialNumber;
    }

    public void setUpperLevelSerialNumber(String upperLevelSerialNumber) {
        this.upperLevelSerialNumber = upperLevelSerialNumber;
    }

    public String getUpperLevelPartNumber() {
        return upperLevelPartNumber;
    }

    public void setUpperLevelPartNumber(String upperLevelPartNumber) {
        this.upperLevelPartNumber = upperLevelPartNumber;
    }

    public String getUpperLevelWorkOrder() {
        return upperLevelWorkOrder;
    }

    public void setUpperLevelWorkOrder(String upperLevelWorkOrder) {
        this.upperLevelWorkOrder = upperLevelWorkOrder;
    }

    public String getUpperLevelLotCode() {
        return upperLevelLotCode;
    }

    public void setUpperLevelLotCode(String upperLevelLotCode) {
        this.upperLevelLotCode = upperLevelLotCode;
    }

    public String getUpperLevelQuantity() {
        return upperLevelQuantity;
    }

    public void setUpperLevelQuantity(String upperLevelQuantity) {
        this.upperLevelQuantity = upperLevelQuantity;
    }
    //    public String getUpperLevelInventoryItemNumber() {
//        return upperLevelInventoryItemNumber;
//    }
//
//    public void setUpperLevelInventoryItemNumber(String upperLevelInventoryItemNumber) {
//        this.upperLevelInventoryItemNumber = upperLevelInventoryItemNumber;
//    }
//
//    public String getUpperLevelSerialNumber() {
//        return upperLevelSerialNumber;
//    }
//
//    public void setUpperLevelSerialNumber(String upperLevelSerialNumber) {
//        this.upperLevelSerialNumber = upperLevelSerialNumber;
//    }
//
//    public String getUpperLevelPartNumber() {
//        return upperLevelPartNumber;
//    }
//
//    public void setUpperLevelPartNumber(String upperLevelPartNumber) {
//        this.upperLevelPartNumber = upperLevelPartNumber;
//    }
//
//    public String getUpperLevelWorkOrder() {
//        return upperLevelWorkOrder;
//    }
//
//    public void setUpperLevelWorkOrder(String upperLevelWorkOrder) {
//        this.upperLevelWorkOrder = upperLevelWorkOrder;
//    }
//
//    public String getUpperLevelLotCode() {
//        return upperLevelLotCode;
//    }
//
//    public void setUpperLevelLotCode(String upperLevelLotCode) {
//        this.upperLevelLotCode = upperLevelLotCode;
//    }
//
//    public String getUpperLevelQuantity() {
//        return upperLevelQuantity;
//    }
//
//    public void setUpperLevelQuantity(String upperLevelQuantity) {
//        this.upperLevelQuantity = upperLevelQuantity;
//    }
}
