// LINT_TAG C27B45155F79402133BDF932D09123E91F1E4C5E2E2BD726F3B016E8431468DD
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
