// LINT_TAG 939D95F837DB0D31736C7608B9254F605516C488F27AADEA53B026CB96FA3829
/*
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GSerialAssign;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Paul
 */
public class GSerialAssignListResponseDTO extends BaseDTO {

    private List<GSerialAssign> gSerialAssignList;

    public GSerialAssignListResponseDTO() {
    }

    public List<GSerialAssign> getgSerialAssignList() {
        return gSerialAssignList;
    }

    public void setgSerialAssignList(List<GSerialAssign> gSerialAssignList) {
        this.gSerialAssignList = gSerialAssignList;
    }

}
