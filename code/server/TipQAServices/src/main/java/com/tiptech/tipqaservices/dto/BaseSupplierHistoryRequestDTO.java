// LINT_TAG 4820458F83CC2B20B989DBE68588F44A655C6A57348040C5C2641B5E8056C36D
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class BaseSupplierHistoryRequestDTO extends BaseRequestDTO {
    private String supplierNumber;

    public String getSupplierNumber() {
        return supplierNumber;
    }

    public void setSupplierNumber(String supplierNumber) {
        this.supplierNumber = supplierNumber;
    }

    @Override
    public boolean validate() throws Exception {
        boolean result = super.validate();
        if (this.getSupplierNumber() == null || this.getSupplierNumber().isEmpty()) {
            String message = "Request expects a value for the following : \nReceived the values :\nSupplier Number : " + getSupplierNumber();
            throw new IllegalArgumentException(message);
        }
        result = true;

        return result;
    }
}
