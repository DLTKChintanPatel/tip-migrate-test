// LINT_TAG E37C7E30970AA622EFC542D1BB936D459967BAC187452CA1DA77DEAF93F56C81
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

public class SaveMultipleDataClockOnClockOffRequestDTO {
    List<SaveDataClockOnClockOffRequestDTO> multipleClockOnClockOffDataList;

    public List<SaveDataClockOnClockOffRequestDTO> getMultipleClockOnClockOffDataList() {
        return multipleClockOnClockOffDataList;
    }

    public void setMultipleClockOnClockOffDataList(List<SaveDataClockOnClockOffRequestDTO> multipleClockOnClockOffDataList) {
        this.multipleClockOnClockOffDataList = multipleClockOnClockOffDataList;
    }
}
