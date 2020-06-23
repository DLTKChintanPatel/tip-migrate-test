// LINT_TAG C93EBFF29F99782962A51864E217DDD1F14525BA73F8BFCDC3F087F50258A29D
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.GDashboardConfigListForCreateDTO;

import java.util.List;

public class GDashboardConfigListForCreateResponseDTO extends BaseDTO {
    private List<GDashboardConfigListForCreateDTO> gDashboardConfigList;

    public List<GDashboardConfigListForCreateDTO> getgDashboardConfigList() {
        return gDashboardConfigList;
    }

    public void setgDashboardConfigList(List<GDashboardConfigListForCreateDTO> gDashboardConfigList) {
        this.gDashboardConfigList = gDashboardConfigList;
    }
}
