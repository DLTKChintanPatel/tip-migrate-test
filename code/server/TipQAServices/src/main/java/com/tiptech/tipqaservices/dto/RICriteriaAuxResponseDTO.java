// LINT_TAG F1C9C58515E1473AEAB28B5CCD89138589424817AA49ECF9D1B042311FABB764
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

    @Override
    public String toString() {
        return "RICriteriaAuxResponseDTO{" + "defectCodes=" + defectCodes + ", toolList=" + toolList + ", operationStati=" + operationStati + '}';
    }

}
