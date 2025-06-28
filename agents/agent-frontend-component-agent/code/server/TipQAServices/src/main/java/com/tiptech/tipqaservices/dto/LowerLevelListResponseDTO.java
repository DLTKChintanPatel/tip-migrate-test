// LINT_TAG 54404FD8B98C38E0AF5378DF5D7ED7C07DE7DDCC27A1098316AEB49706BA394B
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.util.List;

public class LowerLevelListResponseDTO extends BaseDTO {
    private List<SnLowerLevelByPnDTO> snLowerLevelList;

    public List<SnLowerLevelByPnDTO> getSnLowerLevelList() {
        return snLowerLevelList;
    }

    public void setSnLowerLevelList(List<SnLowerLevelByPnDTO> snLowerLevelList) {
        this.snLowerLevelList = snLowerLevelList;
    }
}
