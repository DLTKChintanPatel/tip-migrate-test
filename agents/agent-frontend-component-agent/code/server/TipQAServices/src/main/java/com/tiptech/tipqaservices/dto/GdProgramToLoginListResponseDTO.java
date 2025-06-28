// LINT_TAG EFAEFEAB9669AEB6933C671D5418BEC2751E81B50CA2DED5AC736DF3F243B686
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.GdProgramToLoginDTO;
import java.util.List;


public class GdProgramToLoginListResponseDTO extends BaseDTO{
    private List<GdProgramToLoginDTO> gdProgrmaToLoginList;

    public void setGdProgrmaToLoginList(List<GdProgramToLoginDTO> gdProgrmaToLoginList) {
        this.gdProgrmaToLoginList = gdProgrmaToLoginList;
    }

    public List<GdProgramToLoginDTO> getGdProgrmaToLoginList() {
        return gdProgrmaToLoginList;
    }
}
