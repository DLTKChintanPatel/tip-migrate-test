// LINT_TAG 8EB4A13F5464C96650AEAA486BEEBB0ECD5512DF5D0EACBCC63E5A84F5ADE9B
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
