// LINT_TAG D8F2C8F02191ECB05AE8433A1D1735DB40242AEC9ED1DDF56A15E74B5DB16683
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GOperation;

import java.util.List;

public class GetSpecInstOperationInfoResponseDTO extends BaseDTO {
    private List<GOperation> routingOpList;
    private GOperation specInstOperation;

    public List<GOperation> getRoutingOpList() {
        return routingOpList;
    }

    public void setRoutingOpList(List<GOperation> routingOpList) {
        this.routingOpList = routingOpList;
    }

    public GOperation getSpecInstOperation() {
        return specInstOperation;
    }

    public void setSpecInstOperation(GOperation specInstOperation) {
        this.specInstOperation = specInstOperation;
    }

}
