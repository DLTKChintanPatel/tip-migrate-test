// LINT_TAG D50B62004C6A60EB74FDB29BE3CD04E31C23461F4BDF9A8F71A983567987BF06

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
