// LINT_TAG 862F37C0830D5B963CCFA60941B87A0AFF89E724C1F93A95E6CF582D7DFC49D0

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
