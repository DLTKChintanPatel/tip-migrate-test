/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class FindAssigneeResponseDTO extends BaseDTO{
    private List<AssigneeRecordDataDTO> assigneeRecordList;

    public List<AssigneeRecordDataDTO> getAssigneeRecordList() {
        return assigneeRecordList;
    }

    public void setAssigneeRecordList(List<AssigneeRecordDataDTO> assigneeRecordList) {
        this.assigneeRecordList = assigneeRecordList;
    }

    @Override
    public String toString() {
        return "FindAssigneeResponseDTO{" + "assigneeRecordList=" + assigneeRecordList + '}';
    }
    

}
