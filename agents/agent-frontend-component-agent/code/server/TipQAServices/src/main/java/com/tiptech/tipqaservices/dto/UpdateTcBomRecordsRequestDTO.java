// LINT_TAG 20D6C8CEAD0C3EDC20DD97FE86DA7C6601DE5651B10D0A76797272FBA19AF9E5
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.GetItemMasterQueryResponseObject;

import java.util.List;

public class UpdateTcBomRecordsRequestDTO extends BaseRequestDTO {
    private List<Long> upperLevelPkList;
    private List<Long> lowerLevelPkList;
    private String businessUnit;
    private GetItemMasterQueryResponseObject itemMaster;

    public List<Long> getUpperLevelPkList() {
        return upperLevelPkList;
    }

    public void setUpperLevelPkList(List<Long> upperLevelPkList) {
        this.upperLevelPkList = upperLevelPkList;
    }

    public List<Long> getLowerLevelPkList() {
        return lowerLevelPkList;
    }

    public void setLowerLevelPkList(List<Long> lowerLevelPkList) {
        this.lowerLevelPkList = lowerLevelPkList;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public GetItemMasterQueryResponseObject getItemMaster() {
        return itemMaster;
    }

    public void setItemMaster(GetItemMasterQueryResponseObject itemMaster) {
        this.itemMaster = itemMaster;
    }
}
