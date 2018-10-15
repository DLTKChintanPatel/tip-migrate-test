// LINT_TAG 6E47963487CBE2987E656E8FB659AEB14A9411CAB099FD0195B70A534F8C22AD
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;


public class SecGrpToApprRelListResponseDTO extends BaseDTO {
    
    private List<SecGrpToApprDTO> securityGrpToApprRelList;

    public List<SecGrpToApprDTO> getSecurityGrpToApprRelList() {
        return securityGrpToApprRelList;
    }

    public void setSecurityGrpToApprRelList(List<SecGrpToApprDTO> securityGrpToApprRelList) {
        this.securityGrpToApprRelList = securityGrpToApprRelList;
    }    

}
