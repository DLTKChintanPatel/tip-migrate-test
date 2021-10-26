// LINT_TAG FAFEAFDC2326728EEC97BDEB1E47313C023BEFE42A8D86C85C912BD4C7622DDB
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.util.Map;

public class ConsumableTransactionOutResponseDTO extends BaseDTO {
    Map<String, String> fails;

    public Map<String, String> getFails() {
        return fails;
    }

    public void setFails(Map<String, String> fails) {
        this.fails = fails;
    }
}
