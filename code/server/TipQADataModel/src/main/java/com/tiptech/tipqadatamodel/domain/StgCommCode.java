// LINT_TAG AEBE2C5EFFB6C51C4FBC25C9526BFA25C443E879C369F61BA5B8C88A54C0C426
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

/**
 *
 * @author mob
 */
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

    public void setCommRefNum(String commRefNum) {
        this.commRefNum = commRefNum;
    }

    public String getCommDesc() {
        return commDesc;
    }

    public void setCommDesc(String commDesc) {
        this.commDesc = commDesc;
    }

    @Override
    public String toString() {
        return "StgCommCode{" + "commCodeId=" + commCodeId + ", commRefNum=" + commRefNum + ", commDesc=" + commDesc + '}';
    }

        
}
