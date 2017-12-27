/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

/**
 *
 * @author Paul
 */
public class QueryUserSavedRequestDTO {
    private String queryType;
    
    public QueryUserSavedRequestDTO() {}
    
    public QueryUserSavedRequestDTO(String queryType) {
        this.queryType = queryType;
    }

    public String getQueryType() {
        return queryType;
    }

    public void setQueryType(String queryType) {
        this.queryType = queryType;
    }
    
}
