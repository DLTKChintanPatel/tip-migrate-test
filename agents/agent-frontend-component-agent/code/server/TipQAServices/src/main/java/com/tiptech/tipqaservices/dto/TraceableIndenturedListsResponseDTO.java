// LINT_TAG 7C899CD51361F1BDBB9C26C2879AAC2FDD7477E77262CE693A241946FE924096
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GSerialAssign;
import com.tiptech.tipqadatamodel.domain.Nonconform;
import com.tiptech.tipqadatamodel.domain.RiRecord;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.IPInspectRecord;
import com.tiptech.tipqadatamodel.dto.TestInspectDTO;
import com.tiptech.tipqadatamodel.dto.WorkOrderOperationsListResponseDTO;
import java.util.List;

/**
 *
 * @author rs
 */
public class TraceableIndenturedListsResponseDTO extends BaseDTO{
    private List<Nonconform> ncList;
    private List<IPInspectRecord> ipList;
    private List<RiRecord> riList;
    private List<TestInspectDTO> tiList;
    private WorkOrderOperationsListResponseDTO routerList;
    
    private GSerialAssign serialRelation;

    public GSerialAssign getSerialRelation() {
        return serialRelation;
    }

    public void setSerialRelation(GSerialAssign serialRelation) {
        this.serialRelation = serialRelation;
    }

    public WorkOrderOperationsListResponseDTO getRouterList() {
        return routerList;
    }

    public void setRouterList(WorkOrderOperationsListResponseDTO routerList) {
        this.routerList = routerList;
    }

    public List<TestInspectDTO> getTiList() {
        return tiList;
    }

    public void setTiList(List<TestInspectDTO> tiList) {
        this.tiList = tiList;
    }

    public List<RiRecord> getRiList() {
        return riList;
    }

    public void setRiList(List<RiRecord> riList) {
        this.riList = riList;
    }

    public List<IPInspectRecord> getIpList() {
        return ipList;
    }

    public void setIpList(List<IPInspectRecord> ipList) {
        this.ipList = ipList;
    }

    public List<Nonconform> getNcList() {
        return ncList;
    }

    public void setNcList(List<Nonconform> ncList) {
        this.ncList = ncList;
    }
}
