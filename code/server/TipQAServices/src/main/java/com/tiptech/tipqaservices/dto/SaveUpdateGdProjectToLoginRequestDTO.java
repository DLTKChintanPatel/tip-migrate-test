// LINT_TAG E8FB4B1915D2D170373F931A7E4CB8FA72181ADAF925E40133FCF16917C25B01

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GdProjectToLogin;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import java.util.List;


public class SaveUpdateGdProjectToLoginRequestDTO extends BaseRequestDTO{
    private List<GdProjectToLogin> gdProjectToLoginList;

    public List<GdProjectToLogin> getGdProjectToLoginList() {
        return gdProjectToLoginList;
    }

    public void setGdProjectToLoginList(List<GdProjectToLogin> gdProjectToLoginList) {
        this.gdProjectToLoginList = gdProjectToLoginList;
    }
    
}
