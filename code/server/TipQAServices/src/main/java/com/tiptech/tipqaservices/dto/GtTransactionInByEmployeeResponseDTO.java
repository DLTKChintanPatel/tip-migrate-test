// LINT_TAG F3A3A28BDC4B2CB9CF10D3219CF8C216BD32117A908C9CB7726109BFC98D13DB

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
