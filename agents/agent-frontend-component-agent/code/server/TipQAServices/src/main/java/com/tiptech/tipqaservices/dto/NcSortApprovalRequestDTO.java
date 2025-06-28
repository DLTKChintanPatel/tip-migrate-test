/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.NcAppr;
import java.util.List;


public class NcSortApprovalRequestDTO {

    private long ncsn;
    private String businessUnit;
    private List<NcAppr> ncApprList;

    public long getNcsn() {
        return ncsn;
    }

    public void setNcsn(long ncsn) {
        this.ncsn = ncsn;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public List<NcAppr> getNcApprList() {
        return ncApprList;
    }

    public void setNcApprList(List<NcAppr> ncApprList) {
        this.ncApprList = ncApprList;
    }
    
}
