package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.CaAppr;
import java.util.List;

/**
 *
 * @author Anand
 */
public class CASortApprovalRequestDTO {
    
    private long casn;
    private String businessUnit;
    private List<CaAppr> caApprList;

    public long getCasn() {
        return casn;
    }

    public void setCasn(long casn) {
        this.casn = casn;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public List<CaAppr> getCaApprList() {
        return caApprList;
    }

    public void setCaApprList(List<CaAppr> caApprList) {
        this.caApprList = caApprList;
    }
    
}
