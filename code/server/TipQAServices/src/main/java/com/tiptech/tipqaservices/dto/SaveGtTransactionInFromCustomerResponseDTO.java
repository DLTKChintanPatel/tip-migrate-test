// LINT_TAG A55BC16EBC2C1172E739CEC7D42DE9BA88DF61098442DD2D526CC125E224CF0D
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
