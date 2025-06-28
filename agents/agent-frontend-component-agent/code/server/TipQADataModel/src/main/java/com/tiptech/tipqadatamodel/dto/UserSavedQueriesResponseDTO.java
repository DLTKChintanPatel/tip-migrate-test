/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

public class UserSavedQueriesResponseDTO {

    private List<UserSavedQueryDTO> savedQueries;
    private String message;
    
    public UserSavedQueriesResponseDTO() {
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }
    
    public List<UserSavedQueryDTO> getSavedQueries() {
        return savedQueries;
    }

    public void setSavedQueries(List<UserSavedQueryDTO> savedQueries) {
        this.savedQueries = savedQueries;
    }
    
}
