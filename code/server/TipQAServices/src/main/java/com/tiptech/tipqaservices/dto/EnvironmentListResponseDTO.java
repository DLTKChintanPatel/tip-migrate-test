// LINT_TAG D543E815BAD093F685E9987DC23256D6D009FE4947973CB66D60DE02DABABEEA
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
