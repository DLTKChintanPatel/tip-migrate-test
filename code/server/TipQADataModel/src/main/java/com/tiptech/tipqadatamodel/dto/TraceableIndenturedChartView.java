/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

/**
 *
 * @author rs
 */
public class TraceableIndenturedChartView {
    private String description;
    private List<TraceableIndenturedChartView> children;

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public List<TraceableIndenturedChartView> getChildren() {
        return children;
    }

    public void setChildren(List<TraceableIndenturedChartView> children) {
        this.children = children;
    }
    
}
