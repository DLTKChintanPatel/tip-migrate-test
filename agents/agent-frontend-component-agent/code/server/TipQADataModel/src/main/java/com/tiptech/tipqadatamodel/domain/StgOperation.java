// LINT_TAG 47609C6EF258D2100120B6F100CA013442596E6FA07332CC6DE47A2DEB8626EC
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
    private String opControlInspection;
    private String opControlManufacturing;
    private String opControlOsp;

    public StgOperation() {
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

    public String getOpControlInspection() {
        return opControlInspection;
    }

    public void setOpControlInspection(String opControlInspection) {
        this.opControlInspection = opControlInspection;
    }

    public String getOpControlManufacturing() {
        return opControlManufacturing;
    }

    public void setOpControlManufacturing(String opControlManufacturing) {
        this.opControlManufacturing = opControlManufacturing;
    }

    public String getOpControlOsp() {
        return opControlOsp;
    }

    public void setOpControlOsp(String opControlOsp) {
        this.opControlOsp = opControlOsp;
    }

    @Override
    public String toString() {
        return "StgOperation{" +
                "operationId=" + operationId +
                ", operationCode='" + operationCode + '\'' +
                ", departmentCode='" + departmentCode + '\'' +
                ", operationDesc='" + operationDesc + '\'' +
                ", departmentId=" + departmentId +
                ", standardOperationId=" + standardOperationId +
                ", opControlInspection='" + opControlInspection + '\'' +
                ", opControlManufacturing='" + opControlManufacturing + '\'' +
                ", opControlOsp='" + opControlOsp + '\'' +
                '}';
    }
}
