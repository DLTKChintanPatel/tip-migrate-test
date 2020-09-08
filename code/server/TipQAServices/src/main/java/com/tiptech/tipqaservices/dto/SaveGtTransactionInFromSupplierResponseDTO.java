// LINT_TAG 88EDD2224E116B8B30E518F9E1CEBF9C065BF12C36A8B5D54010E3610EC3E739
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
