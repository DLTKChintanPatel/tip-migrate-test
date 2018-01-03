/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import java.io.Serializable;

/**
 *
 * @author Paul
 */
public class QTypeFields implements Serializable {
    private String qType;
    private long qFieldId;
    
    public QTypeFields() {
    }
    
    public QTypeFields(String qType, long qFieldId) {
        this.qType = qType;
        this.qFieldId = qFieldId;
    }

    public String getqType() {
        return qType;
    }

    public void setqType(String qType) {
        this.qType = qType;
    }

    public long getqFieldId() {
        return qFieldId;
    }

    public void setqFieldId(long qFieldId) {
        this.qFieldId = qFieldId;
    }
    
}
