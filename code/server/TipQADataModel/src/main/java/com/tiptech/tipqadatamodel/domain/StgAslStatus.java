// LINT_TAG D0DA2098449E854456ED602F2EF8EFF919A432149DE1C790B483E531BC369E16
package com.tiptech.tipqadatamodel.domain;

import jakarta.persistence.AttributeOverride;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Table;


/**
 * @author touhid
 */
@AttributeOverride(name = "id", column = @Column(name = "ASL_STATUS_ID"))
@Entity
@Table(name = "STG_ASL_STATUS")
public class StgAslStatus extends StgCommon {
    @Column(name = "STATUS_CODE", nullable = false, length = 3)
    private String statusCode;
    @Column(name = "STATUS", nullable = false, length = 20)
    private String supplierStatus;
    @Column(name = "STATUS_DESC", length = 30)
    private String statusDescription;

    public StgAslStatus() {
    }

    public String getStatusCode() {
        return statusCode;
    }

    public void setStatusCode(String statusCode) {
        this.statusCode = statusCode;
    }

    public String getSupplierStatus() {
        return supplierStatus;
    }

    public void setSupplierStatus(String supplierStatus) {
        this.supplierStatus = supplierStatus;
    }

    public String getStatusDescription() {
        return statusDescription;
    }

    public void setStatusDescription(String statusDescription) {
        this.statusDescription = statusDescription;
    }

    @Override
    public String toString() {
        return "StgAslStatus{" +
                "statusCode='" + statusCode + '\'' +
                ", supplierStatus='" + supplierStatus + '\'' +
                ", statusDescription='" + statusDescription + '\'' +
                '}';
    }
}