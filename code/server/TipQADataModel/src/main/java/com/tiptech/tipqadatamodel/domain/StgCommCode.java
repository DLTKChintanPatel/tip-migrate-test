// LINT_TAG 2166A6DE10912DAA3E238171A53579874735F02149BF080057444B9F2194F38B
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import jakarta.xml.bind.annotation.XmlElement;
import jakarta.xml.bind.annotation.XmlRootElement;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Lob;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;
/**
 *
 * @author mob
 */
@XmlRootElement(name = "Commodity")
@Entity
@Table(name = "STG_COMM_CODE")
public class StgCommCode extends StgMasterBase {
    
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "COMM_CODE_ID")
    private long commCodeId;
    @Column(name = "COMM_REF_NUM", nullable = false, length = 81)
    private String commRefNum;
    @Column(name = "COMM_DESC", length = 120)
    private String commDesc;

    public StgCommCode() {
        super();
    }

    public StgCommCode(long commCodeId, String businessUnit, String commRefNum, String commDesc, String rStatus, String transType) {
        this.commCodeId = commCodeId;
        this.commRefNum = commRefNum;
        this.commDesc = commDesc;
        super.setBusinessUnit(businessUnit);
        super.setrStatus(rStatus);
        super.setTransType(transType);
    }

    public long getCommCodeId() {
        return commCodeId;
    }

    public void setCommCodeId(long commCodeId) {
        this.commCodeId = commCodeId;
    }

    public String getCommRefNum() {
        return commRefNum;
    }

    @XmlElement
    public void setCommRefNum(String commRefNum) {
        this.commRefNum = commRefNum;
    }

    public String getCommDesc() {
        return commDesc;
    }

    @XmlElement
    public void setCommDesc(String commDesc) {
        this.commDesc = commDesc;
    }

    @Override
    public String toString() {
        return "StgCommCode{" + "commCodeId=" + commCodeId + ", commRefNum=" + commRefNum + ", commDesc=" + commDesc + '}';
    }

        
}