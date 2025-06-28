// LINT_TAG F3877444A05147DD58500F6699D6F7422FBC809B156580905C0CBF5BC500A05
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class SpcSessionListRequestDTO extends BaseRequestDTO {

    private Long sessionSn;
    private String partNumber;
    private String partRevision;
    private String operationCode;

    public Long getSessionSn() {
        return sessionSn;
    }

    public void setSessionSn(Long sessionSn) {
        this.sessionSn = sessionSn;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getPartRevision() {
        return partRevision;
    }

    public void setPartRevision(String partRevision) {
        this.partRevision = partRevision;
    }

    public String getOperationCode() {
        return operationCode;
    }

    public void setOperationCode(String operationCode) {
        this.operationCode = operationCode;
    }
    
}
