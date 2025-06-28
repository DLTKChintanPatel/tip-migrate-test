// LINT_TAG 83F6370085341FA311AB7983DF70AA3A94276CCBFB0CDA2065183B5F95C3F840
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
