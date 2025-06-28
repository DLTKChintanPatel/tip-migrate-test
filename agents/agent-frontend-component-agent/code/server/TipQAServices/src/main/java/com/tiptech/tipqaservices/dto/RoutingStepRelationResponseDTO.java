// LINT_TAG F2CE9F905BE2E78F711D93D81E0326116B41DE8FD29DDFBAC23F3A2EAF1D9B8B
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GRouteCode;
import com.tiptech.tipqadatamodel.domain.GRouteOperationSteps;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author rs
 */
public class RoutingStepRelationResponseDTO extends BaseDTO{
    private List<GRouteOperationSteps> operationSteps;
    private GRouteCode gRouteCode;

    public List<GRouteOperationSteps> getOperationSteps() {
        return operationSteps;
    }

    public void setOperationSteps(List<GRouteOperationSteps> operationSteps) {
        this.operationSteps = operationSteps;
    }

    public GRouteCode getgRouteCode() {
        return gRouteCode;
    }

    public void setgRouteCode(GRouteCode gRouteCode) {
        this.gRouteCode = gRouteCode;
    }
    
    
}
