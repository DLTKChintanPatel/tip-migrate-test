// LINT_TAG 7BE3D54C1B995B71B246EBEB81C7B79D9DFE7E167A6C083BFD0774C651BE5FBA
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GDefectCodes;
import com.tiptech.tipqadatamodel.domain.GOperationStatus;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.RiToolUsageDTO;
import java.util.List;

/**
 *
 * @author Paul
 */
public class RICriteriaAuxResponseDTO extends BaseDTO {

    private List<GDefectCodes> defectCodes;
    private List<RiToolUsageDTO> toolList;
    private List<GOperationStatus> operationStati;

    public RICriteriaAuxResponseDTO() {
    }

    public List<GDefectCodes> getDefectCodes() {
        return defectCodes;
    }

    public void setDefectCodes(List<GDefectCodes> defectCodes) {
        this.defectCodes = defectCodes;
    }

    public List<RiToolUsageDTO> getToolList() {
        return toolList;
    }

    public void setToolList(List<RiToolUsageDTO> toolList) {
        this.toolList = toolList;
    }

    public List<GOperationStatus> getOperationStati() {
        return operationStati;
    }

    public void setOperationStati(List<GOperationStatus> operationStati) {
        this.operationStati = operationStati;
    }

}
