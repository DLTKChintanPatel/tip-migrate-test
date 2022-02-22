// LINT_TAG 2859EFE8592CEEAC3696F804C33A9D73B053E21EF96D225FEFDEE0F4BD5E1C0E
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
