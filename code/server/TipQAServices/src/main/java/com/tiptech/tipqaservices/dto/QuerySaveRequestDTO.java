/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import java.sql.Clob;
import static java.util.Objects.isNull;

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
    
}
