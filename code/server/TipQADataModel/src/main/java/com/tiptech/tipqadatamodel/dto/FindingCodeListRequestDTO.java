// LINT_TAG B343F250A567D6B0ED7BB6B4FE9A4F434D119AB19D58827A4EFF27AA2ED07A8B
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.annotation.JsonProperty;

/**
 *
 * @author rs
 */
public class FindingCodeListRequestDTO extends BaseRequestDTO {

    private String findingCode;
    private String findingCodeDesc;
    private String isReplacementFinding;
    private String isDfltReplacementFinding;
    @JsonProperty("RStatus")
    private String RStatus;

    public String getFindingCode() {
        return findingCode;
    }

    public void setFindingCode(String findingCode) {
        this.findingCode = findingCode;
    }

    public String getFindingCodeDesc() {
        return findingCodeDesc;
    }

    public void setFindingCodeDesc(String findingCodeDesc) {
        this.findingCodeDesc = findingCodeDesc;
    }

    public String getIsReplacementFinding() {
        return isReplacementFinding;
    }

    public void setIsReplacementFinding(String isReplacementFinding) {
        this.isReplacementFinding = isReplacementFinding;
    }

    public String getIsDfltReplacementFinding() {
        return isDfltReplacementFinding;
    }

    public void setIsDfltReplacementFinding(String isDfltReplacementFinding) {
        this.isDfltReplacementFinding = isDfltReplacementFinding;
    }

    public String getRStatus() {
        return RStatus;
    }

    public void setRStatus(String RStatus) {
        this.RStatus = RStatus;
    }
}
