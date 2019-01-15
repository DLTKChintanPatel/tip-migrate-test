// LINT_TAG E86E2EEF79B41B22277AC950F8C9A414D832EC4B6FFE7CE3E66AB7F997063875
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
