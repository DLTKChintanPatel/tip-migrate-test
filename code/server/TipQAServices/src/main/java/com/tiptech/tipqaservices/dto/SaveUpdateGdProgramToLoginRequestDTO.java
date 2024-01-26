// LINT_TAG 928F40A340D3B29D6769E07B48BC31B3C6476147A2AD8364E67A6F59F5F0330
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GdProgramToLogin;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import java.util.List;


public class SaveUpdateGdProgramToLoginRequestDTO extends BaseRequestDTO{
    private List<GdProgramToLogin> gdProgramToLoginList;

    public void setGdProgramToLoginList(List<GdProgramToLogin> gdProgramToLoginList) {
        this.gdProgramToLoginList = gdProgramToLoginList;
    }

    public List<GdProgramToLogin> getGdProgramToLoginList() {
        return gdProgramToLoginList;
    }
}
