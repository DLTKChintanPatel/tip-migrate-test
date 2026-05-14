// LINT_TAG 47609C6EF258D2100120B6F100CA013442596E6FA07332CC6DE47A2DEB8626EC
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import lombok.AllArgsConstructor;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Lob;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

@AllArgsConstructor
@Entity
@Table(name = "STG_OPERATION")
public class StgOperation extends StgMasterBase {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "OPERATION_ID")
    private long operationId;
    @Column(name = "OPERATION_CODE", nullable = false, length = 15)
    private String operationCode;
    @Column(name = "DEPARTMENT_CODE", length = 10)
    private String departmentCode;
    @Column(name = "OPERATION_DESC", length = 240)
    private String operationDesc;
    @Column(name = "DEPARTMENT_ID")
    private Long departmentId;
    @Column(name = "STANDARD_OPERATION_ID", nullable = false)
    private long standardOperationId;
    @Column(name = "OP_CONTROL_INSPECTION", length = 1)
    private String opControlInspection;
    @Column(name = "OP_CONTROL_MANUFACTURING", length = 1)
    private String opControlManufacturing;
    @Column(name = "OP_CONTROL_OSP", length = 1)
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

    public Long getDepartmentId() {
        return departmentId;
    }

    public void setDepartmentId(Long departmentId) {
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