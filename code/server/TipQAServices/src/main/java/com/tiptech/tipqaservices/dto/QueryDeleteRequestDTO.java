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
public class QueryDeleteRequestDTO {
    private long id;
    private String queryType;
    
    public QueryDeleteRequestDTO() {}
    
    public QueryDeleteRequestDTO(long id, String queryType) {
        this.id = id;
        this.queryType = queryType;
    }

    public long getId() {
        return id;
    }

    public void setId(long id) {
        this.id = id;
    }

    public String getQueryType() {
        return queryType;
    }

    public void setQueryType(String queryType) {
        this.queryType = queryType;
    }
    
}
