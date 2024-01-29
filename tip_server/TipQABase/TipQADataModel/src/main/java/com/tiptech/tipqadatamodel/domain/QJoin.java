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
public class QJoin implements Serializable {
    private String joinTable;
    private String qType;
    private String joinText;
    
    public QJoin() {}
    
    public QJoin(String joinTable, String qType, String joinText) {
        this.joinTable = joinTable;
        this.qType = qType;
        this.joinText = joinText;
    }

    public String getJoinTable() {
        return joinTable;
    }

    public void setJoinTable(String joinTable) {
        this.joinTable = joinTable;
    }

    public String getqType() {
        return qType;
    }

    public void setqType(String qType) {
        this.qType = qType;
    }

    public String getJoinText() {
        return joinText;
    }

    public void setJoinText(String joinText) {
        this.joinText = joinText;
    }
    
}
