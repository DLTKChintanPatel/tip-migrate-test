// LINT_TAG 9F769309007BF17F2B3FB0086736EBDEE4E19B01D5F67BD0735E8205D7F6A2A3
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
public class StgCommCode extends StgBase {
    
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
