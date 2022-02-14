// LINT_TAG 46E1877DB4D97F2D921139A083F64E4B84D49E1BF1F34D9A8C4D6821558B6F59
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

public class LoginIdProgramCodeAccessHistoryResponseDTO extends BaseDTO {
    List<ProgramCodeAccessHistoryDTO> programCodeAccessHistoryData;

    public List<ProgramCodeAccessHistoryDTO> getProgramCodeAccessHistoryData() {
        return programCodeAccessHistoryData;
    }

    public void setProgramCodeAccessHistoryData(List<ProgramCodeAccessHistoryDTO> programCodeAccessHistoryData) {
        this.programCodeAccessHistoryData = programCodeAccessHistoryData;
    }
}
