// LINT_TAG D32B1A82DF5E65D203D80CD4C73E0C4DD64FCD3280BBA9FBA67A15F09E46DA5B
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GtMaster;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.Map;

public class SaveGtTransactionInFromSupplierResponseDTO extends BaseDTO{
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

    public SaveGtTransactionInFromSupplierResponseDTO() {
    }
}
