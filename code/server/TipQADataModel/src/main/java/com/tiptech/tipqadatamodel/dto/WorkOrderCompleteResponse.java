// LINT_TAG B16281CC8390261DB00DD45943DAF56F4B6D2DA091D13CF63BBABB8DA5A778EC
package com.tiptech.tipqadatamodel.dto;

import java.util.ArrayList;
import java.util.List;

public class WorkOrderCompleteResponse {

    private String canClose;
    private List<String> results;
    private boolean changeOperationStatusToS;

    public WorkOrderCompleteResponse() {
        setCanClose("Y");
        setResults(new ArrayList<String>());
    }
    
    public String getCanClose() {
        return canClose;
    }

    public void setCanClose(String canClose) {
        this.canClose = canClose;
    }

    public List<String> getResults() {
        return results;
    }

    public void setResults(List<String> results) {
        this.results = results;
    }

    public boolean isChangeOperationStatusToS() {
        return changeOperationStatusToS;
    }

    public void setChangeOperationStatusToS(boolean changeOperationStatusToS) {
        this.changeOperationStatusToS = changeOperationStatusToS;
    }
}
