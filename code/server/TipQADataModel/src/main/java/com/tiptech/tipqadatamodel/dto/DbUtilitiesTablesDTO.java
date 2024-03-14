// LINT_TAG 90B7915AFA9E0AD3B4271A4C059C128E8CB6963C02ADCD40368E2AAFDC6B2585
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author mwi
 */
public class DbUtilitiesTablesDTO {
    private String tableName;
    
    public DbUtilitiesTablesDTO(String element) {
        this.tableName = element;
    }

    public String getTableName() {
        return tableName;
    }

    public void setTableName(String tableName) {
        this.tableName = tableName;
    }  
    
    @Override
    public String toString() {
        return tableName;
    }
}
