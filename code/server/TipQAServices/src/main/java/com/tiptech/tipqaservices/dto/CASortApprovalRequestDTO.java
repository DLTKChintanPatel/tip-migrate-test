// LINT_TAG 70CF759E84954CF8358602C4E783427D7115443E184EFB2E7578E25A68480688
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
    
    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null) {
            String message = "CA Sort Approval request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit();
            throw new IllegalArgumentException(message);
        } 
        result = true;
        
        return result;
    }

    @Override
    public String toString() {
        return "CASortApprovalRequestDTO{" + "casn=" + casn + ", businessUnit=" + businessUnit + ", caApprList=" + caApprList + '}';
    }

}

