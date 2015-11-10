package com.tiptech.tipqadatamodel.dto;

import java.util.ArrayList;
import java.util.List;

public class WorkOrderCompleteResponse {

    private String canClose;
    private List<String> results;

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
    
}
