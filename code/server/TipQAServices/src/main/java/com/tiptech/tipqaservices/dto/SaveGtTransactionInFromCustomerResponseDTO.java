// LINT_TAG 9B6198A522C87132B1BD7E520D8AC6972F432F61C32893D99D42CB031A1680F9
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.Map;

public class SaveGtTransactionInFromCustomerResponseDTO extends BaseDTO {

    Map<String, Map<String, String>> failsList;

    public SaveGtTransactionInFromCustomerResponseDTO() {
    }

    public Map<String, Map<String, String>> getFailsList() {
        return failsList;
    }

    public void setFailsList(Map<String, Map<String, String>> failsList) {
        this.failsList = failsList;
    }
}
