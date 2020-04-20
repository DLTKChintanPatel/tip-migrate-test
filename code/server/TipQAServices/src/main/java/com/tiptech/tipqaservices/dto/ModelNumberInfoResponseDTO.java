// LINT_TAG E6A72F2B8A90CD19479FA162D78A54433746C928D101EE674C7B7E95EDC389
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;


public class ModelNumberInfoResponseDTO extends BaseDTO {
    private String modelNumber;
    private String modelDesc;
    private List<LoginIdModelNumberRelDTO> loginIdList;

    public String getModelNumber() {
        return modelNumber;
    }

    public void setModelNumber(String modelNumber) {
        this.modelNumber = modelNumber;
    }

    public String getModelDesc() {
        return modelDesc;
    }

    public void setModelDesc(String modelDesc) {
        this.modelDesc = modelDesc;
    }

    public List<LoginIdModelNumberRelDTO> getLoginIdList() {
        return loginIdList;
    }

    public void setLoginIdList(List<LoginIdModelNumberRelDTO> loginIdList) {
        this.loginIdList = loginIdList;
    }
}
