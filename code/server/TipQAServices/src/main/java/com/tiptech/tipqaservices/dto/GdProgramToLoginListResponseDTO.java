// LINT_TAG EBE0BE7E4FEF1096100ABE873C57F1B91A2FCF3394FB408EAABB49FD84397EF
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GdProgramToLogin;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;


public class GdProgramToLoginListResponseDTO extends BaseDTO{
    private List<GdProgramToLogin> gdProgrmaToLoginList;

    public void setGdProgrmaToLoginList(List<GdProgramToLogin> gdProgrmaToLoginList) {
        this.gdProgrmaToLoginList = gdProgrmaToLoginList;
    }

    public List<GdProgramToLogin> getGdProgrmaToLoginList() {
        return gdProgrmaToLoginList;
    }
}
