// LINT_TAG B818E23BF0223AE4C1C90E9B9BC775AE58445EDFBA02E25103D93A29574B258C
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
public class TraceableIndenturedListsRequestDTO extends BaseRequestDTO{
    private long ulsn;
    private String llPartNumber;
    private String llSerialNumber;
    private String lotCode;
    private String heatCode;
    private String dateCode;
    private String workOrder;

    public long getUlsn() {
        return ulsn;
    }

    public void setUlsn(long ulsn) {
        this.ulsn = ulsn;
    }

    public String getLlPartNumber() {
        return llPartNumber;
    }

    public void setLlPartNumber(String llPartNumber) {
        this.llPartNumber = llPartNumber;
    }

    public String getLlSerialNumber() {
        return llSerialNumber;
    }

    public void setLlSerialNumber(String llSerialNumber) {
        this.llSerialNumber = llSerialNumber;
    }

    public String getLotCode() {
        return lotCode;
    }

    public void setLotCode(String lotCode) {
        this.lotCode = lotCode;
    }

    public String getHeatCode() {
        return heatCode;
    }

    public void setHeatCode(String heatCode) {
        this.heatCode = heatCode;
    }

    public String getDateCode() {
        return dateCode;
    }

    public void setDateCode(String dateCode) {
        this.dateCode = dateCode;
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }
}
