// LINT_TAG 1CCCE94EC1E7BCF2C997EE7097610FAB7A082C7BF53418FB2D5FEDBDE2F3CD2E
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
