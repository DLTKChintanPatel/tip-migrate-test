// LINT_TAG C211CAF10BAD12D6598CBDEE5ABA9FA1F97C7D165B7133A8267620C90E405C51

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.Map;


public class SaveGtIssuedToUpdateResponseDTO extends BaseDTO{
    Map<String, Map<String, String>> failsList;
    
    public SaveGtIssuedToUpdateResponseDTO() {
    }
    
    public Map<String, Map<String, String>> getFailsList() {
        return failsList;
    }

    public void setFailsList(Map<String, Map<String, String>> failsList) {
        this.failsList = failsList;
    }

}
