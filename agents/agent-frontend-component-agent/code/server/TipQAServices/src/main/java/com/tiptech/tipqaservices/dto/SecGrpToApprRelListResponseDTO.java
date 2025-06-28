// LINT_TAG EF1F46F51AE7F7A81F50DCABED4352E0B7678FEC73868F6444409664A87067EE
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
