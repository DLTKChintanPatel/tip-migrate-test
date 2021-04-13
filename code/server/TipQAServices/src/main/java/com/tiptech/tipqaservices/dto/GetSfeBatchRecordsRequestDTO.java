// LINT_TAG 78D2069D1B7F5F04498839B2D30E2E8FC492B99ECE99FEEB12DFB96D18BDDC86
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
    private Long moduleFk;
    private Long moduleRev;
    private String moduleName;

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

    public Long getModuleFk() {
        return moduleFk;
    }

    public void setModuleFk(Long moduleFk) {
        this.moduleFk = moduleFk;
    }

    public Long getModuleRev() {
        return moduleRev;
    }

    public void setModuleRev(Long moduleRev) {
        this.moduleRev = moduleRev;
    }

    public String getModuleName() {
        return moduleName;
    }

    public void setModuleName(String moduleName) {
        this.moduleName = moduleName;
    }
}
