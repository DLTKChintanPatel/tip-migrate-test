// LINT_TAG F9BDF055D3F6D7C19E28FBBCFCBB6698BD1384EEF886C745589B8F7F98548B73
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.CmChangePriority;

import java.util.List;

public class ChangePriorityListResponseDTO extends BaseDTO{
    private List<CmChangePriority> changePriorityRecordList;

    public List<CmChangePriority> getChangePriorityRecordList() {
        return changePriorityRecordList;
    }

    public void setChangePriorityRecordList(List<CmChangePriority> changePriorityRecordList) {
        this.changePriorityRecordList = changePriorityRecordList;
    }
}
