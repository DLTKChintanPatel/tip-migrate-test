// LINT_TAG 7260A7302CF9784F28746D93C08961601E1660E0835E26AB833AF0EE02E38EAF
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class TimeLapseOperationDataRequestDTO extends BaseRequestDTO {
    private long gOperationPk;
    private long gUiElementPk;
    private String workOrder;
    private long opCodeRevision;
    private long snsn;
    private String screenName;
    private Long modulePk;

    public TimeLapseOperationDataRequestDTO() {
    }

    public TimeLapseOperationDataRequestDTO(long gOperationPk, long gUiElementPk, String workOrder, long opCodeRevision,
                                            Long snsn, String screenName, String businessUnit) {
        this.gOperationPk = gOperationPk;
        this.gUiElementPk = gUiElementPk;
        this.workOrder = workOrder;
        this.opCodeRevision = opCodeRevision;
        this.snsn = snsn;
        this.screenName = screenName;
        this.setBusinessUnit(businessUnit);
    }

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

    public String getScreenName() {
        return screenName;
    }

    public void setScreenName(String screenName) {
        this.screenName = screenName;
    }

    public Long getModulePk() {
        return modulePk;
    }

    public void setModulePk(Long modulePk) {
        this.modulePk = modulePk;
    }

}
