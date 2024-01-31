// LINT_TAG 7F318D6314B63FD9062794D35C9BF84020D77893C40797A1C43DAAB379BC8E6A
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class GetOperationTimeLapseRequestDTO extends BaseRequestDTO {
    private long gOperationPk;
    private long gUiElementPk;
    private Long modulePk;
    private long planNumber;
    private long planRevision;

    public GetOperationTimeLapseRequestDTO() {

    }

    public GetOperationTimeLapseRequestDTO(long gOperationPk, long gUiElementPk) {
        this.gOperationPk = gOperationPk;
        this.gUiElementPk = gUiElementPk;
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

    public Long getModulePk() {
        return modulePk;
    }

    public void setModulePk(Long modulePk) {
        this.modulePk = modulePk;
    }

    public long getPlanNumber() {
        return planNumber;
    }

    public void setPlanNumber(long planNumber) {
        this.planNumber = planNumber;
    }

    public long getPlanRevision() {
        return planRevision;
    }

    public void setPlanRevision(long planRevision) {
        this.planRevision = planRevision;
    }

}
