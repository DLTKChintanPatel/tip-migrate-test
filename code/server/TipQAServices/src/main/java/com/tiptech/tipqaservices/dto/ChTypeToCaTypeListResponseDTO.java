// LINT_TAG 2685D6401BABE29BB375A0A25B67B04F0FFB43B53F0B7EE58DFCA112C336E1EE
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.ChTypeCaTypeDTO;

import java.util.List;

public class ChTypeToCaTypeListResponseDTO extends BaseDTO {
    private List<ChTypeCaTypeDTO> caTypeRelList;

    public List<ChTypeCaTypeDTO> getCaTypeRelList() {
        return caTypeRelList;
    }

    public void setCaTypeRelList(List<ChTypeCaTypeDTO> caTypeRelList) {
        this.caTypeRelList = caTypeRelList;
    }
}
