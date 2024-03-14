// LINT_TAG 99ACD75289D3315EB2F22DC8DA3E78AEE7257B3AEC7BB3B09C83EDDF64859E5D

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.SpcPwadmin;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

public class SpcPwAdminResponseDTO extends BaseDTO{
    private SpcPwadmin spcPwadmin;
    
    public SpcPwadmin getSpcPwadmin(){
        return spcPwadmin;
    }
    
    public void setSpcPwadmin(SpcPwadmin spcPwadmin){
        this.spcPwadmin = spcPwadmin;
    }
}
