// LINT_TAG 31209F830CF874B6C0358D8801974B006B070A058F966F0BFEADB4EE5629B5B0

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
