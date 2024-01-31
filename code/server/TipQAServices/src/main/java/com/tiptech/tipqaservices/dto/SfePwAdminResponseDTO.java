// LINT_TAG 30B1ABEB892388BE741D1D95090F7AD4E87AA7CAC70015FAC6351A808DE3EA68

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.SfePwadmin;
import com.tiptech.tipqadatamodel.dto.BaseDTO;


public class SfePwAdminResponseDTO extends BaseDTO{
    private SfePwadmin sfePwadmin;
    
    public SfePwadmin getSfePwadmin(){
        return sfePwadmin;
    }
    
    public void setSfePwadmin(SfePwadmin sfePwadmin){
        this.sfePwadmin = sfePwadmin;
    }
}
