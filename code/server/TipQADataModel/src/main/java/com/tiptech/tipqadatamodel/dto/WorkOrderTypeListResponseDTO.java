// LINT_TAG 6572892F120155D064BF14997FB86FE52B0F1EA21E4D7D4FBE4CB3B7D0066FDE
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
