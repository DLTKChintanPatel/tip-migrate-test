// LINT_TAG EC88FA2049873E2F61909CB191D7C9F04785A63A622C105F5B32F6CBA35BEA77

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.Map;


public class GtTransactionInByEmployeeResponseDTO extends BaseDTO{
   Map<String, Map<String, String> > failsList;
    
    public Map<String, Map<String, String> > getFailsList(){
        return failsList;
    }
    
    public void setFailsList(Map<String, Map<String, String>> failsList) {
        this.failsList = failsList;
    }
}
