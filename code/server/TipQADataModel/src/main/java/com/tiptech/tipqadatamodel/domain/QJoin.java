// LINT_TAG A3592C3190067514AA97A56F472676D7B1F122174CECB9FC1FCB432855F54FDA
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
public class QJoin implements Serializable, Comparable<QJoin> {
    
    private String joinTable;
    private String qType;
    private String joinText;
    private Short joinLevel;
    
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

    public Short getJoinLevel() {
        return joinLevel;
    }

    public void setJoinLevel(Short joinLevel) {
        this.joinLevel = joinLevel;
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
        
        Short joinLevel2 = ((QJoin)qj2).getJoinLevel();
        if (joinLevel == null) {
            if (joinLevel2 != null) {
                return false;
            }
        } else if (!joinLevel.equals(joinLevel2)) {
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
    
    @Override
    public int compareTo(QJoin q2) {
        int result;
        result = this.qType.compareTo(q2.qType);
        if ( result != 0 ) {
            return result;
        }
        result = this.joinTable.compareTo(q2.joinTable);
        if ( result != 0 ) {
            return result;
        }
        result = this.joinLevel > q2.joinLevel ? 1 : (this.joinLevel < q2.joinLevel ? -1 : 0);
        if ( result != 0 ) {
            return result;
        }
        result = this.joinText.compareTo(q2.joinText);
        
        return result;
    }
    
    @Override
    public int hashCode() {
        return (
            (joinTable==null?0:joinTable.hashCode())
                ^
            (qType==null?0:qType.hashCode())
                ^
            (joinText==null?0:joinText.hashCode())
                );
    }
}
