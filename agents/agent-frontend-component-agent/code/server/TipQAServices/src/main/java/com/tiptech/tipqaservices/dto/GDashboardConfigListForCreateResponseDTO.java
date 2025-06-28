// LINT_TAG C3BF2F9D74CF5B819811BFB0D5095D48B4B212A90145C98C27E5702C569F7ADA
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
