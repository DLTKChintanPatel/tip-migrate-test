// LINT_TAG 3D9FBDE92536BEF9141EE020CE6D49F79E7F854B60B7D3EB55BA7CAF4FDE080A
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;


public class GetSfeBatchRecordsRequestDTO extends BaseRequestDTO {
    private long snsn;
    private String businessUnit;
    private boolean workOrderSerializable;
    private String groupNumber;
    private String serialNumForGroup;
    private TimeLapseOperationDataRequestDTO timeLapseElemInfo;

    public boolean isWorkOrderSerializable() {
        return workOrderSerializable;
    }

    public void setWorkOrderSerializable(boolean workOrderSerializable) {
        this.workOrderSerializable = workOrderSerializable;
    }

    public long getSnsn() {
        return snsn;
    }

    public void setSnsn(long snsn) {
        this.snsn = snsn;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }


    public String getGroupNumber() {
        return groupNumber;
    }

    public void setGroupNumber(String groupNumber) {
        this.groupNumber = groupNumber;
    }

    public String getSerialNumForGroup() {
        return serialNumForGroup;
    }

    public void setSerialNumForGroup(String serialNumForGroup) {
        this.serialNumForGroup = serialNumForGroup;
    }

    public TimeLapseOperationDataRequestDTO getTimeLapseElemInfo() {
        return timeLapseElemInfo;
    }

    public void setTimeLapseElemInfo(TimeLapseOperationDataRequestDTO timeLapseElemInfo) {
        this.timeLapseElemInfo = timeLapseElemInfo;
    }

}
