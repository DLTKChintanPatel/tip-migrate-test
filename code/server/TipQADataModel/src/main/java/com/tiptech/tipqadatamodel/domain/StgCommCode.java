// LINT_TAG 708467088467E31AC45E35EC0376667C85BE3372A6B0749B1292499409A3BC90
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import javax.xml.bind.annotation.XmlElement;
import javax.xml.bind.annotation.XmlRootElement;
/**
 *
 * @author mob
 */
@XmlRootElement(name = "Commodity")
public class StgCommCode extends StgMasterBase {
    
    private long commCodeId;
    private String commRefNum;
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
