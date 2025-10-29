// LINT_TAG F4E87994BA267CB46F483B225040B89F0C1542117BF93F317F82232816A57421
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.ArrayList;
import java.util.List;

/**
 *
 * @author mob
 */
public class SupplierMonthlyResultRequestDTO extends BaseRequestDTO implements Cloneable {

    private List<String> supplier;
    private String siteCode;
    private String supplierName;
    private String supplierType;
    private String supplierCategory;
    private String city;
    private String state;
    private String printGroup;
    private String ratingMonth;
    private String ratingYear;
    private String riActivity;
    private String riQualityActivity;
    private String parentSupplierId;
    private String surveyApprovalClass;
    private String orderBy;

    public List<String> getSupplier() {
        return supplier;
    }

    public void setSupplier(List<String> supplier) {
        this.supplier = supplier;
    }

    public String getSiteCode() {
        return siteCode;
    }

    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
    }

    public String getSupplierName() {
        return supplierName;
    }

    public void setSupplierName(String supplierName) {
        this.supplierName = supplierName;
    }

    public String getSupplierType() {
        return supplierType;
    }

    public void setSupplierType(String supplierType) {
        this.supplierType = supplierType;
    }

    public String getSupplierCategory() {
        return supplierCategory;
    }

    public void setSupplierCategory(String supplierCategory) {
        this.supplierCategory = supplierCategory;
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

    public String getPrintGroup() {
        return printGroup;
    }

    public void setPrintGroup(String printGroup) {
        this.printGroup = printGroup;
    }

    public String getRatingMonth() {
        return ratingMonth;
    }

    public void setRatingMonth(String ratingMonth) {
        this.ratingMonth = ratingMonth;
    }

    public String getRatingYear() {
        return ratingYear;
    }

    public void setRatingYear(String ratingYear) {
        this.ratingYear = ratingYear;
    }

    public String getRiActivity() {
        return riActivity;
    }

    public void setRiActivity(String riActivity) {
        this.riActivity = riActivity;
    }

    public String getRiQualityActivity() {
        return riQualityActivity;
    }

    public void setRiQualityActivity(String riQualityActivity) {
        this.riQualityActivity = riQualityActivity;
    }

    public String getParentSupplierId() {
        return parentSupplierId;
    }

    public void setParentSupplierId(String parentSupplierId) {
        this.parentSupplierId = parentSupplierId;
    }

    public String getSurveyApprovalClass() {
        return surveyApprovalClass;
    }

    public void setSurveyApprovalClass(String surveyApprovalClass) {
        this.surveyApprovalClass = surveyApprovalClass;
    }

    public String getOrderBy() {
        return orderBy;
    }

    public void setOrderBy(String orderBy) {
        this.orderBy = orderBy;
    }

    // This is a 'special' cloning method that returns a copy with at most one supplier in the List
    @Override
    public Object clone() throws CloneNotSupportedException {
        SupplierMonthlyResultRequestDTO mc = (SupplierMonthlyResultRequestDTO) super.clone();
        List<String> supList;
        if (this.supplier != null && this.supplier.size() > 0) {
            supList = this.supplier.subList(0, 1);
        } else {
            supList = new ArrayList();
        }
        mc.setSupplier(supList);
        return mc;
    }

    @Override
    public boolean validate() throws Exception {
        return true;
        
//        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
//        if (this.getBusinessUnit() == null || this.getSupplier() == null) {
//            String message = "Supplier Monthly Result request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit()
//                    + ":\nSupplier : " + getSupplier();
//            throw new IllegalArgumentException(message);
//        }
//        result = true;

//        return result;
    }

}
