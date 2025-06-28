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

public class TraceableIndenturedListRec {
    private List<Long> ncList;
    private List<Long> ipList;
    private List<Long> riList;
    private List<Long> tiList;
    private List<Long> dmList;

    public List<Long> getNcList() {
        return ncList;
    }

    public void setNcList(List<Long> ncList) {
        this.ncList = ncList;
    }

    public List<Long> getIpList() {
        return ipList;
    }

    public void setIpList(List<Long> ipList) {
        this.ipList = ipList;
    }

    public List<Long> getRiList() {
        return riList;
    }

    public void setRiList(List<Long> riList) {
        this.riList = riList;
    }

    public List<Long> getTiList() {
        return tiList;
    }

    public void setTiList(List<Long> tiList) {
        this.tiList = tiList;
    }

    public List<Long> getDmList() {
        return dmList;
    }

    public void setDmList(List<Long> dmList) {
        this.dmList = dmList;
    }
    

}
