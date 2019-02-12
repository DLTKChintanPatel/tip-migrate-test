// LINT_TAG 5F3A2E7D60A65CF8ABF0881D0F3B0CEB6B83CD540EA884562B080A0E636EDE6D
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

public class SrCategoryRequestDTO extends BaseSupplierRequestDTO {

    private String supplierCategory;

    public String getSupplierCategory() {
        return supplierCategory;
    }

    public void setSupplierCategory(String supplierCategory) {
        this.supplierCategory = supplierCategory;
    }

    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null || this.getSupplierCategory() == null) {
            String message = " request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit()
                    + ":\nSupplier Category : " + getSupplierCategory();
            throw new IllegalArgumentException(message);
        }
        result = true;

        return result;
    }

    @Override
    public String toString() {
        return "SrCategoryRequestDTO{" + "supplierCategory=" + supplierCategory + '}';
    }
    

}
