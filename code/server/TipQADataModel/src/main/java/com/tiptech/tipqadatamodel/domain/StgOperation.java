// LINT_TAG 4B9887F56BA1FE6E8B429A44CF222690C588DF333BACB0F80B6884019D44731A
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import lombok.AllArgsConstructor;

@AllArgsConstructor
public class StgOperation extends StgMasterBase {
    private long operationId;
    private String operationCode;
    private String departmentCode;
    private String operationDesc;
    private long departmentId;
    private long standardOperationId;
    private String oPControlInspection;
    private String oPControlManufacturing;
    private String oPControlOsp;

    public StgOperation() {
    }

    public String getoPControlInspection() {
        return oPControlInspection;
    }

    public void setoPControlInspection(String oPControlInspection) {
        this.oPControlInspection = oPControlInspection;
    }

    public String getoPControlManufacturing() {
        return oPControlManufacturing;
    }

    public void setoPControlManufacturing(String oPControlManufacturing) {
        this.oPControlManufacturing = oPControlManufacturing;
    }

    public String getoPControlOsp() {
        return oPControlOsp;
    }

    public void setoPControlOsp(String oPControlOsp) {
        this.oPControlOsp = oPControlOsp;
    }

    public long getOperationId() {
        return operationId;
    }

    public void setOperationId(long operationId) {
        this.operationId = operationId;
    }

    public String getOperationCode() {
        return operationCode;
    }

    public void setOperationCode(String operationCode) {
        this.operationCode = operationCode;
    }

    public String getDepartmentCode() {
        return departmentCode;
    }

    public void setDepartmentCode(String departmentCode) {
        this.departmentCode = departmentCode;
    }

    public String getOperationDesc() {
        return operationDesc;
    }

    public void setOperationDesc(String operationDesc) {
        this.operationDesc = operationDesc;
    }

    public long getDepartmentId() {
        return departmentId;
    }

    public void setDepartmentId(long departmentId) {
        this.departmentId = departmentId;
    }

    public long getStandardOperationId() {
        return standardOperationId;
    }

    public void setStandardOperationId(long standardOperationId) {
        this.standardOperationId = standardOperationId;
    }
}
