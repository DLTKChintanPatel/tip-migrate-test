// LINT_TAG 6207CA404503C40E05827444A7742423B7D6C8B471A3EBB579B041B551DA0025
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.ArrayList;
import java.util.List;

/**
 *
 * @author rs
 */
public class RepairOrderCloseCheckResponseDTO extends BaseDTO{
    private String canClose;
    private List<String> results;

    public RepairOrderCloseCheckResponseDTO() {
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
