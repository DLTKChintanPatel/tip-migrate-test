// LINT_TAG 90DC98330450D330138E8703A24D51E1CA78E3D96616960A9960450F88885138
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;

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
