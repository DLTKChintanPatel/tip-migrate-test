// LINT_TAG 4507B801045F45493DD70C9CAC869DF564D0B4AE51F54D11D624E7583B763FC9
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.Map;

public class SaveGtTransactionInFromSupplierResponseDTO extends BaseDTO{
    Map<String, Map<String, String> > failsList;

    public Map<String, Map<String, String>> getFailsList() {
        return failsList;
    }

    public void setFailsList(Map<String, Map<String, String>> failsList) {
        this.failsList = failsList;
    }

    public SaveGtTransactionInFromSupplierResponseDTO() {
    }
}
