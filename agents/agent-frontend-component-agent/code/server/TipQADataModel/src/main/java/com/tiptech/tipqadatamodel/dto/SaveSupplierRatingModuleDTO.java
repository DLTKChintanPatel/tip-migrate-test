// LINT_TAG CCEFD623F96EF27293C3EFC33D0694723F76FDF8825A020F7E0B245CBDC44CAE

package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.SrPwadmin;


public class SaveSupplierRatingModuleDTO {
    private SrPwadmin srPwadmin;
    
    public SrPwadmin getSrPwadmin(){
        return srPwadmin;
    } 
    
    public void setSrPwadmin(SrPwadmin srPwadmin){
        this.srPwadmin = srPwadmin;
    }
}
