// LINT_TAG C1EC08B3DCBE159DB2E7E4EC8A9B4FD46C3CCAE5604DDD095542035D17619048
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GWoOpStepSerialRel;

import java.util.List;

public class SerialOperationStepRelationResponseDTO extends BaseDTO {
    private List<GWoOpStepSerialRel> gWoOpStepSerialRel;

    public List<GWoOpStepSerialRel> getgWoOpStepSerialRel() { return gWoOpStepSerialRel; }

    public void setgWoOpStepSerialRel(List<GWoOpStepSerialRel> gWoOpStepSerialRel) { this.gWoOpStepSerialRel = gWoOpStepSerialRel; }
}
