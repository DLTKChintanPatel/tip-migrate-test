// LINT_TAG 70D64EF20DF179A87708C6E8A2291BEE69634A60118369A4B7C6748E30A99006
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;
import com.fasterxml.jackson.annotation.JsonProperty;
import com.tiptech.tipqadatamodel.domain.Nonconform;
import java.util.List;

/**
 *
 * @author rs
 */
public class TraceableIndenturedChartView {
    private String description;
    private String className;
    private int ipCount;
    private List<Long> ipsnList;
    private List<IpRecMinimalInfoObj> ipRecList;
    private int ncCount;
    private List<Nonconform> ncList;
    private int riCount;
    private List<Long> risnList;
    private List<RiRecMinimalInfoObj> riRecList;
    private int tiCount;
    private List<Long> tiList;
    private long ncsn;
    private String ncnumber;
    private String ncStatus;
    private String ncWhoResp;
    private String ncDrawNum;
    private String ncDrawRev;
    @JsonProperty("isTraceableItem")
    private boolean isTraceableItem;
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

    public String getNcnumber() {
        return ncnumber;
    }

    public void setNcnumber(String ncnumber) {
        this.ncnumber = ncnumber;
    }

    public String getNcStatus() {
        return ncStatus;
    }

    public void setNcStatus(String ncStatus) {
        this.ncStatus = ncStatus;
    }

    public String getNcWhoResp() {
        return ncWhoResp;
    }

    public void setNcWhoResp(String ncWhoResp) {
        this.ncWhoResp = ncWhoResp;
    }

    public String getNcDrawNum() {
        return ncDrawNum;
    }

    public void setNcDrawNum(String ncDrawNum) {
        this.ncDrawNum = ncDrawNum;
    }

    public String getNcDrawRev() {
        return ncDrawRev;
    }

    public void setNcDrawRev(String ncDrawRev) {
        this.ncDrawRev = ncDrawRev;
    }

    public long getNcsn() {
        return ncsn;
    }

    public void setNcsn(long ncsn) {
        this.ncsn = ncsn;
    }

    public List<Long> getIpsnList() {
        return ipsnList;
    }

    public void setIpsnList(List<Long> ipsnList) {
        this.ipsnList = ipsnList;
    }

    public List<Nonconform> getNcList() {
        return ncList;
    }

    public void setNcList(List<Nonconform> ncList) {
        this.ncList = ncList;
    }


    public List<Long> getRisnList() {
        return risnList;
    }

    public void setRisnList(List<Long> risnList) {
        this.risnList = risnList;
    }

    public List<Long> getTiList() {
        return tiList;
    }

    public void setTiList(List<Long> tiList) {
        this.tiList = tiList;
    }

    public List<IpRecMinimalInfoObj> getIpRecList() {
        return ipRecList;
    }

    public void setIpRecList(List<IpRecMinimalInfoObj> ipRecList) {
        this.ipRecList = ipRecList;
    }

    public List<RiRecMinimalInfoObj> getRiRecList() {
        return riRecList;
    }

    public void setRiRecList(List<RiRecMinimalInfoObj> riRecList) {
        this.riRecList = riRecList;
    }

    public boolean isTraceableItem() {
        return isTraceableItem;
    }

    public void setTraceableItem(boolean traceableItem) {
        isTraceableItem = traceableItem;
    }
}
