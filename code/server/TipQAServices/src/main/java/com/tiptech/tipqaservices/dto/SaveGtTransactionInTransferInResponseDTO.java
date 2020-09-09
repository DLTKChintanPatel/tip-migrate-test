// LINT_TAG EC960CB2EC3B6EE89D137B2E26765221E9408B874DA5F0AE815C786F93CF78D2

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
