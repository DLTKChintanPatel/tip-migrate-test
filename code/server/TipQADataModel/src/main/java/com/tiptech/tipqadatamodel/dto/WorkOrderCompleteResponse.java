// LINT_TAG C144788D62DCDC4EAF01CF5FD1A553AD22C805627F7C37A16339B6CE679A53C5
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
