// LINT_TAG 9D6497E251A296AA0DF02E7F76EB304134E8FD215F3E906FFC2528FCB4C14C6F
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
