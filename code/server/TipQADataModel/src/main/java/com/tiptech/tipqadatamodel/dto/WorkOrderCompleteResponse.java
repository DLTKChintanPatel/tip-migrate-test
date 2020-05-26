// LINT_TAG B61AD8936A3C519176A1C463A4DA2B68B6A3B06BAE4DE0C1971DCB6F99EFC44D
package com.tiptech.tipqadatamodel.dto;

import java.util.ArrayList;
import java.util.List;

public class WorkOrderCompleteResponse {

    private String canClose;
    private List<String> results;
    private boolean changeOperationStatusToS;
    private boolean isWorkOrderComplete;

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

    public boolean isWorkOrderComplete() {
        return isWorkOrderComplete;
    }

    public void setWorkOrderComplete(boolean workOrderComplete) {
        isWorkOrderComplete = workOrderComplete;
    }
}
