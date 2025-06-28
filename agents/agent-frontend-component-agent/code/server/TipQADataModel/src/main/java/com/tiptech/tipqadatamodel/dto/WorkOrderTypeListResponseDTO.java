// LINT_TAG D6AF1F15584FA11F58BC467DFE564588AF29B2E54417E78A4228E9CD88975D87
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GWorkOrderType;
import java.util.List;

/**
 *
 * @author rs
 */
public class WorkOrderTypeListResponseDTO extends BaseDTO{
    private List<GWorkOrderType> workRecordList; 

    public List<GWorkOrderType> getWorkRecordList() {
        return workRecordList;
    }

    public void setWorkRecordList(List<GWorkOrderType> workRecordList) {
        this.workRecordList = workRecordList;
    }
}
