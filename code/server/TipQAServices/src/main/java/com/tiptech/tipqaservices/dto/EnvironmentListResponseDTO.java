// LINT_TAG 1AADFC9E14F1A3AF7B1FD1D2543D93D2CD81B3D8EBAF918E2535408AB2EF7BB
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ChEnvironment;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;


public class EnvironmentListResponseDTO extends BaseDTO{
    private List<ChEnvironment> environmentList;

    public void setEnvironmentList(List<ChEnvironment> environmentList) {
        this.environmentList = environmentList;
    }

    public List<ChEnvironment> getEnvironmentList() {
        return environmentList;
    }
}
