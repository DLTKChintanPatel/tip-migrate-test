/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.util.StringHelper;


public class SupplierAddressDTO {
    
    private String supplier;
    private String siteCode;
    private String supplierName;
    private String businessUnit;
    private String add1;
    private String add2;
    private String add3;
    private String add4;
    private String add5;
    private String add6;
    private String city;
    private String state;
    private String zip;
    private String destinationEmail;
    private String defaultInternalContact1;

    public String getSupplier() {
        return supplier;
    }

    public void setSupplier(String supplier) {
        this.supplier = supplier;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getAdd1() {
        return add1;
    }

    public void setAdd1(String add1) {
        this.add1 = add1;
    }

    public String getAdd2() {
        return add2;
    }

    public void setAdd2(String add2) {
        this.add2 = add2;
    }

    public String getAdd3() {
        return add3;
    }

    public void setAdd3(String add3) {
        this.add3 = add3;
    }

    public String getCity() {
        return city;
    }

    public void setCity(String city) {
        this.city = city;
    }

    public String getState() {
        return state;
    }

    public void setState(String state) {
        this.state = state;
    }

    public String getZip() {
        return zip;
    }

    public void setZip(String zip) {
        this.zip = zip;
    }

    public String getAdd4() {
        return add4;
    }

    public void setAdd4(String add4) {
        this.add4 = add4;
    }

    public String getAdd5() {
        return add5;
    }

    public void setAdd5(String add5) {
        this.add5 = add5;
    }

    public String getAdd6() {
        return add6;
    }

    public void setAdd6(String add6) {
        this.add6 = add6;
    }

    public String getSupplierName() {
        return supplierName;
    }

    public void setSupplierName(String supplierName) {
        this.supplierName = supplierName;
    }

    public String getSiteCode() {
        return siteCode;
    }

    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
    }

    public String getDestinationEmail() {
        return destinationEmail;
    }

    public void setDestinationEmail(String destinationEmail) {
        this.destinationEmail = destinationEmail;
    }

    public String getDefaultInternalContact1() { return defaultInternalContact1; }

    public void setDefaultInternalContact1(String defaultInternalContact1) { this.defaultInternalContact1 = defaultInternalContact1; }

    @Override
    public String toString() {
        StringBuilder address = new StringBuilder();
        address.append("Supplier:\n");
        address.append(this.supplierName).append(" - ").append(this.supplier).append("\n");
        if(!StringHelper.isNullorEmpty(this.siteCode) && !this.siteCode.equals("N/A")){
            address.append("Supplier Site :\n");
            address.append(this.siteCode).append("\n");
        }
        address.append("Supplier Address:\n");
        if(!StringHelper.isNullorEmpty(this.getAdd1())){
            address.append(this.getAdd1()).append("\n");
        }
        if(!StringHelper.isNullorEmpty(this.getAdd2())){
            address.append(this.getAdd2()).append("\n");
        }
        if(!StringHelper.isNullorEmpty(this.getAdd3())){
            address.append(this.getAdd3()).append("\n");
        }
        if(!StringHelper.isNullorEmpty(this.getAdd4())){
            address.append(this.getAdd4()).append("\n");
        }
        if(!StringHelper.isNullorEmpty(this.getAdd5())){
            address.append(this.getAdd5()).append("\n");
        }
        if(!StringHelper.isNullorEmpty(this.getAdd6())){
            address.append(this.getAdd6()).append("\n");
        }
        if(!StringHelper.isNullorEmpty(this.getCity())){
            address.append(this.getCity()).append(", ");
        }
        if(!StringHelper.isNullorEmpty(this.getState())){
            address.append(this.getState()).append(" ");
        }
        if(!StringHelper.isNullorEmpty(this.getZip())){
            address.append(this.getZip());
        }
        return address.toString(); 
    }
}
