// LINT_TAG BCE2A80BFCCE62855A59A9DB9DC1FD51E071089432BF6C880BA2A724F9F89ED3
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
