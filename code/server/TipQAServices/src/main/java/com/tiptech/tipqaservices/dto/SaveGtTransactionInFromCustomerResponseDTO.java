// LINT_TAG 4C3B3B32F1FBBF96A82C106A1F45EDFFBAFCADA0EB66D81665D940C9267BA793
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GtMaster;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.Map;

public class SaveGtTransactionInFromCustomerResponseDTO extends BaseDTO {

    Map<String, Map<String, String>> failsList;
    Map<String, Map<String, GtMaster> > advisoryList;

    public SaveGtTransactionInFromCustomerResponseDTO() {
    }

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
