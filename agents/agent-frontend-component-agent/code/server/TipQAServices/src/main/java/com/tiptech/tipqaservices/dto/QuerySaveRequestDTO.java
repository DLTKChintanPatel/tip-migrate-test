// LINT_TAG 54CB57CA117F1F04C52E298182C2C53C61FBE9EA082121C89EC3C9B537AF0C89
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import java.util.List;

/**
 *
 * @author Paul
 */
public class QuerySaveRequestDTO {
    private long id;
    private String name;
    private String queryType;
    private String qDefault;
    private String conditions;
    private String savePublic;
    private List<Long> securityGroups;
    private String supervisedLoginId;
    private List<String> loginIds;

    private String additionalProperties;
    public QuerySaveRequestDTO() {
    }
    
    public QuerySaveRequestDTO(long id, String name, String queryType, String qDefault, String conditions) {
        this.id = id;
        this.name = name;
        this.queryType = queryType;
        this.qDefault = qDefault;
        this.conditions = conditions;
    }

    public long getId() {
        return id;
    }

    public void setId(long id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getQueryType() {
        return queryType;
    }

    public void setQueryType(String queryType) {
        this.queryType = queryType;
    }

    public String getqDefault() {
        return qDefault;
    }

    public void setqDefault(String qDefault) {
        this.qDefault = qDefault;
    }

    public String getConditions() {
        return conditions;
    }

    public void setConditions(String conditions) {
        this.conditions = conditions;
    }
    
//    public boolean validate() throws Exception {
//        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
//        if (this.getId() == 0 || isNull(this.getId())) {
//            String message = " request expects a value for the following : \nReceived the values :\nLogin ID : " + getId();
//            throw new IllegalArgumentException(message);
//        } 
//        result = true;
//        
//        return result;
//    }

    public String getSavePublic() {
        return savePublic;
    }

    public void setSavePublic(String savePublic) {
        this.savePublic = savePublic;
    }

    public List<Long> getSecurityGroups() {
        return securityGroups;
    }

    public void setSecurityGroups(List<Long> securityGroups) {
        this.securityGroups = securityGroups;
    }

    public String getSupervisedLoginId() {
        return supervisedLoginId;
    }

    public void setSupervisedLoginId(String supervisedLoginId) {
        this.supervisedLoginId = supervisedLoginId;
    }

    public List<String> getLoginIds() {
        return loginIds;
    }

    public void setLoginIds(List<String> loginIds) {
        this.loginIds = loginIds;
    }

    public String getAdditionalProperties() {
        return additionalProperties;
    }

    public void setAdditionalProperties(String additionalProperties) {
        this.additionalProperties = additionalProperties;
    }
}
