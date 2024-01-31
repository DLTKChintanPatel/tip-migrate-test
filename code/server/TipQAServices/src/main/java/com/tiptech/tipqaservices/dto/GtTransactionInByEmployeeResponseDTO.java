// LINT_TAG E847B1582A47E914BF48987377F9BD2F5BEE1B069B5D2DEE055A2EA325A802F3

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
