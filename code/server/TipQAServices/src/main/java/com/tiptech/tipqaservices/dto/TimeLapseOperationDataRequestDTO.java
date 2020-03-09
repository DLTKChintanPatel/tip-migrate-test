// LINT_TAG 692E7804A9D9BABB0286B245A2B9930E121A6C3B80D7BA2D693F65AB31BA453E
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class TimeLapseOperationDataRequestDTO extends BaseRequestDTO {
    private long gOperationPk;
    private long gUiElementPk;
    private String workOrder;
    private long opCodeRevision;
    private long snsn;
    
    public long getOpCodeRevision() {
        return opCodeRevision;
    }

    public void setOpCodeRevision(long opCodeRevision) {
        this.opCodeRevision = opCodeRevision;
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public long getgOperationPk() {
        return gOperationPk;
    }
    
    public void setgOperationPk(long gOperationPk) {
        this.gOperationPk = gOperationPk;
    }

    public long getgUiElementPk() {
        return gUiElementPk;
    }

    public void setgUiElementPk(long gUiElementPk) {
        this.gUiElementPk = gUiElementPk;
    }

    public long getSnsn() {
        return snsn;
    }

    public void setSnsn(long snsn) {
        this.snsn = snsn;
    }
}
