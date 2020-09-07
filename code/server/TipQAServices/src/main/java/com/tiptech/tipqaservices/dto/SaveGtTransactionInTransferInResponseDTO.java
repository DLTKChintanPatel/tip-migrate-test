// LINT_TAG 132B66B9BDDB29B2680EDAB08F81C91F5626DA53A56C79C7552B6EDCD45FCE55

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GtMaster;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.Map;


public class SaveGtTransactionInTransferInResponseDTO extends BaseDTO{
    Map<String, Map<String, String> > failsList;
    Map<String, Map<String, GtMaster> > advisoryList;

    public Map<String, Map<String, String>> getFailsList() {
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
