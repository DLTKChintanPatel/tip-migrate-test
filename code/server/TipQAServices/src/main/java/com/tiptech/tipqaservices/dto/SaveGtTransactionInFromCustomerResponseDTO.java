// LINT_TAG 9BBF4C0FF892810E9C993EA8C21CB965EF9704BBC90A1164894D6608115F29A8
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
