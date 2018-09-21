// LINT_TAG 649E10BC4852B8474A8900DD7AC5EA8B698D3055E53B1452E8B7BD26AF22F76A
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
