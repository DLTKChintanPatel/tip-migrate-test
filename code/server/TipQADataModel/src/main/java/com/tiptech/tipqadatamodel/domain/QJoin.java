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
    
    @Override
    public boolean equals(Object qj2) {
        if(qj2 == null || !(qj2 instanceof QJoin)) {
            return false;
        }
        String joinTable2 = ((QJoin)qj2).getJoinTable();
        if(joinTable == null) {
            if(joinTable2 != null) {
                return false;
            }
        } else if(!joinTable.equals(joinTable2)) {
            return false;
        }

        String qType2 = ((QJoin)qj2).getqType();
        if(qType == null) {
            if(qType2 != null) {
                return false;
            }
        } else if(!qType.equals(qType2)) {
            return false;
        }

        String joinText2 = ((QJoin)qj2).getJoinText();
        if(joinText == null) {
            if(joinText2 != null) {
                return false;
            }
        } else if(!joinText.equals(joinText2)) {
            return false;
        }
        return true;
    }
}
