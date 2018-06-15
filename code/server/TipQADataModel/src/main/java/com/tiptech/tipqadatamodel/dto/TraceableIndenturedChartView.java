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
    private String className;
    private int ipCount;
    private int ncCount;
    private int riCount;
    private int tiCount;
    private List<TraceableIndenturedChartView> children;

    public String getClassName() {
        return className;
    }

    public void setClassName(String className) {
        this.className = className;
    }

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

    public int getIpCount() {
        return ipCount;
    }

    public void setIpCount(int ipCount) {
        this.ipCount = ipCount;
    }

    public int getNcCount() {
        return ncCount;
    }

    public void setNcCount(int ncCount) {
        this.ncCount = ncCount;
    }

    public int getRiCount() {
        return riCount;
    }

    public void setRiCount(int riCount) {
        this.riCount = riCount;
    }

    public int getTiCount() {
        return tiCount;
    }

    public void setTiCount(int tiCount) {
        this.tiCount = tiCount;
    }


    
}
