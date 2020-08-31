// LINT_TAG AC53332441DA1C6BFC07CF0D19E84C778DF040CFA0DCFD2807EDB6B186B6162E

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GtMaster;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.Map;


public class GtTransactionInByEmployeeResponseDTO extends BaseDTO{
   Map<String, Map<String, String> > failsList;
    Map<String, Map<String, GtMaster> > advisoryList;
    
    public Map<String, Map<String, String> > getFailsList(){
        return failsList;
    }
    
    public void setFailsList(Map<String, Map<String, String>> failsList) {
        this.failsList = failsList;
    }

    public Map<String, Map<String, GtMaster>> getAdvisoryList() {
        return advisoryList;
    }

    public void setAdvisoryList(Map<String, Map<String, GtMaster>> advisoryList) {
        this.advisoryList = advisoryList;
    }
}
