// LINT_TAG 7B293C1BBBF2231C5B514960C2B1D79E54A9FE1A1847BCCA169813D26EF014ED
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.util.List;

public class SupervisedLoginIdResponseDTO extends BaseDTO {
    private List<String> supervisedLoginIdList;

    public List<String> getSupervisedLoginIdList() {
        return supervisedLoginIdList;
    }

    public void setSupervisedLoginIdList(List<String> supervisedLoginIdList) {
        this.supervisedLoginIdList = supervisedLoginIdList;
    }
}
