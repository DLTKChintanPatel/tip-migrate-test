// LINT_TAG EE01AB6133F866E7C553AFC43A7B7F0570F25E6D5752852C003F235D5ECEE300
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.util.List;
import java.util.Map;

public class ReprocessForAutomationRespDTO extends BaseDTO {

    private Map<String, String> automatedReceivers;
    private Map<String, String> notAutomatedReceiver;

    public Map<String, String> getAutomatedReceivers() {
        return automatedReceivers;
    }

    public void setAutomatedReceivers(Map<String, String> automatedReceivers) {
        this.automatedReceivers = automatedReceivers;
    }

    public Map<String, String> getNotAutomatedReceiver() {
        return notAutomatedReceiver;
    }

    public void setNotAutomatedReceiver(Map<String, String> notAutomatedReceiver) {
        this.notAutomatedReceiver = notAutomatedReceiver;
    }
}
