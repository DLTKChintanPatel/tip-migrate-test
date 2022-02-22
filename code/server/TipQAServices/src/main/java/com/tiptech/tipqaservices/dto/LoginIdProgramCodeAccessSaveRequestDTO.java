// LINT_TAG A5BD6CD266690341E057D7B4AFA6B8B342B7A7510FA7D9AC9D36F587E86360CB
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

import java.util.List;

public class LoginIdProgramCodeAccessSaveRequestDTO  extends BaseRequestDTO  {
    List<LoginIdProgramCodeAccessSaveUpdateDTO> programCodeList;

    public List<LoginIdProgramCodeAccessSaveUpdateDTO> getProgramCodeList() {
        return programCodeList;
    }

    public void setProgramCodeList(List<LoginIdProgramCodeAccessSaveUpdateDTO> programCodeList) {
        this.programCodeList = programCodeList;
    }
}
