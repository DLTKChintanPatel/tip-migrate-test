// LINT_TAG F7E32F4EA2B1C46975DAFD8A827DEACEA068860B26C23DCCC0D84B2BA6BF8AE5
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author tab
 */
public class ListDMDocumentsRequestDTO extends BaseRequestDTO {

    private String loginId;
    private Long dmsn;
    private String title;
    private String dmType;
    private String dmCategoryCode;
    private String referenceDocument;
    private String factoryCode;
    private String locationCode;
    private String keyword;
    private boolean findFillInTemplates;

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public Long getDmsn() {
        return dmsn;
    }

    public void setDmsn(Long dmsn) {
        this.dmsn = dmsn;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getDmType() {
        return dmType;
    }

    public void setDmType(String dmType) {
        this.dmType = dmType;
    }

    public String getDmCategoryCode() {
        return dmCategoryCode;
    }

    public void setDmCategoryCode(String dmCategoryCode) {
        this.dmCategoryCode = dmCategoryCode;
    }

    public String getReferenceDocument() {
        return referenceDocument;
    }

    public void setReferenceDocument(String referenceDocument) {
        this.referenceDocument = referenceDocument;
    }

    public String getFactoryCode() {
        return factoryCode;
    }

    public void setFactoryCode(String factoryCode) {
        this.factoryCode = factoryCode;
    }

    public String getLocationCode() {
        return locationCode;
    }

    public void setLocationCode(String locationCode) {
        this.locationCode = locationCode;
    }

    public String getKeyword() {
        return keyword;
    }

    public void setKeyword(String keyword) {
        this.keyword = keyword;
    }

    public boolean isFindFillInTemplates() {
        return findFillInTemplates;
    }

    public void setFindFillInTemplates(boolean findFillInTemplates) {
        this.findFillInTemplates = findFillInTemplates;
    }
    
}
