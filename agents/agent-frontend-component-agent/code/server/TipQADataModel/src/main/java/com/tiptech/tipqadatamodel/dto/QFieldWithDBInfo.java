// LINT_TAG B98D3603004D535E110D3A3A307DF93C6C0EB3111135D59D2582F88F9B58A808
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author Paul
 */
public class QFieldWithDBInfo extends QFieldDTO{
    private String dbField;

    public String getDbField() {
        return dbField;
    }

    public void setDbField(String dbField) {
        this.dbField = dbField;
    }
}
