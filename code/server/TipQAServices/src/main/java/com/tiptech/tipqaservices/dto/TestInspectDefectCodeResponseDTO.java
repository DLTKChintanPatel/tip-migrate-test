// LINT_TAG 73D02ECAE31542696DDEB79D824F6DBB1E7229B3C7A1003695435E39886B8CDA
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GDefectCodes;
import com.tiptech.tipqadatamodel.domain.GOperation;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.util.List;

public class TestInspectDefectCodeResponseDTO extends BaseDTO {
    private List<GDefectCodes> defectCodesList;
    private GOperation gOperation;

    public List<GDefectCodes> getDefectCodesList() {
        return defectCodesList;
    }

    public void setDefectCodesList(List<GDefectCodes> defectCodesList) {
        this.defectCodesList = defectCodesList;
    }

    public GOperation getgOperation() {
        return gOperation;
    }

    public void setgOperation(GOperation gOperation) {
        this.gOperation = gOperation;
    }
}
