// LINT_TAG 8BECDE562C7FDA41BA519BF990EFDA18B9862A8EB384B2F81509FD00C284AA46

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GtToolUse;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;


public class GtTransactionInByEmployeeResponseListDTO extends BaseDTO {
    List<GtToolUse> gtToolUseList;
    
    public List<GtToolUse> getGtToolUseList(){
        return gtToolUseList;
    }
    
    public void setGtToolUseList(List<GtToolUse> gtToolUseList){
        this.gtToolUseList = gtToolUseList;
    }
}
