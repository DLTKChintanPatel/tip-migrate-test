// LINT_TAG 43B177DDEB765FAEA3AE38A072320E25B3885FF9A2CFD60269BB00540761BE17
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.DmAppr;
import java.util.List;

/**
 *
 * @author CSD5597
 */
public class DmSortApprovalRequestDTO {
    
    private long dmsn;
    private String businessUnit;
    private List<DmAppr> dmApprList;

    public long getDmsn() {
        return dmsn;
    }

    public void setDmsn(long dmsn) {
        this.dmsn = dmsn;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public List<DmAppr> getDmApprList() {
        return dmApprList;
    }

    public void setDmApprList(List<DmAppr> dmApprList) {
        this.dmApprList = dmApprList;
    }
    
}
