// LINT_TAG 5AEC45E300985638B8495A06E2F1AFFE4452157C9AD0335C170F069654552C0F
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
