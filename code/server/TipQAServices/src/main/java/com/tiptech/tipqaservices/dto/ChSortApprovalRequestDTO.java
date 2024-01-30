// LINT_TAG 295A6E99A890E7C7F677F1D485E01D0274700C1D77306B32A1AD947E9CE3FA46
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ChAppr;
import java.util.List;


public class ChSortApprovalRequestDTO {
    
    private long chsn;
    private String businessUnit;
    private List<ChAppr> chApprList;

    public long getChsn() {
        return chsn;
    }

    public void setChsn(long chsn) {
        this.chsn = chsn;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public List<ChAppr> getChApprList() {
        return chApprList;
    }

    public void setChApprList(List<ChAppr> chApprList) {
        this.chApprList = chApprList;
    }

}
