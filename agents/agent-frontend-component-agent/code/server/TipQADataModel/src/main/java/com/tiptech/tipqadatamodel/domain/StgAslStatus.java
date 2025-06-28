// LINT_TAG D0DA2098449E854456ED602F2EF8EFF919A432149DE1C790B483E531BC369E16
package com.tiptech.tipqadatamodel.domain;


/**
 * @author touhid
 */
public class StgAslStatus extends StgCommon {
    private String statusCode;
    private String supplierStatus;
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
