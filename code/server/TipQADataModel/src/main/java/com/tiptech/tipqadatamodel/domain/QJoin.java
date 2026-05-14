// LINT_TAG 2C6F7FC83054B32622149A0C105FBE12F823C43C53C94BDEA6C995B5C5FF4287
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import jakarta.persistence.Column;
import jakarta.persistence.EmbeddedId;
import jakarta.persistence.Entity;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;



/**
 *
 * @author Paul
 */
@Entity
@Table(name = "Q_JOIN")
public class QJoin extends DomainBase implements Comparable<QJoin> {
    @EmbeddedId
    private QJoinId qJoinId;
    @Transient
    private String joinTable;
    @Transient
    private String qType;
    @Transient
    private String joinText;
    @Column(name = "JOIN_LEVEL", nullable = false)
    private Short joinLevel;
    
    public QJoin() {
        this.qJoinId = new QJoinId();
    }
    
    public QJoin(String joinTable, String qType, String joinText) {
        this.joinTable = joinTable;
        this.qType = qType;
        this.joinText = joinText;
        this.qJoinId = new QJoinId(joinTable, qType, joinText);
    }

    public String getJoinTable() {
        return joinTable;
    }

    public void setJoinTable(String joinTable) {
        this.joinTable = joinTable;
        this.qJoinId.setJoinTable(joinTable);
    }

    public String getqType() {
        return qType;
    }

    public void setqType(String qType) {
        this.qType = qType;
        this.qJoinId.setqType(qType);
    }

    public String getJoinText() {
        return joinText;
    }

    public void setJoinText(String joinText) {
        this.joinText = joinText;
        this.qJoinId.setJoinText(joinText);
    }

    public QJoinId getqJoinId() {
        return qJoinId;
    }

    public void setqJoinId(QJoinId qJoinId) {
        this.qJoinId = qJoinId;
        this.joinTable = qJoinId.getJoinTable();
        this.joinText = qJoinId.getJoinText();
        this.qType = qJoinId.getqType();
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