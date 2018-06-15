package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.GSerialAssignDTO;
import java.util.List;

/**
 *
 * @author Rich
 */
public class SerialAssignResponseDTO extends BaseDTO {
    private List<GSerialAssignDTO> serialAssignments;

    public List<GSerialAssignDTO> getSerialAssignments () {
        return serialAssignments;
    }

    public void setGSerialAssign ( List<GSerialAssignDTO> serialAssignments ) {
        this.serialAssignments = serialAssignments;
    }

}
