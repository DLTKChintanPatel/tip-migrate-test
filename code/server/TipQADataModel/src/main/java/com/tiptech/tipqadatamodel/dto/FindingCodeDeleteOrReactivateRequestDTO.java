// LINT_TAG 18AD9467C805A1E3821A5F031A92558D94006071AEA2239BB0A65F529A173C27
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

public class FindingCodeDeleteOrReactivateRequestDTO extends BaseRequestDTO {

    private String findingCode;

    public String getFindingCode() {
        return findingCode;
    }

    public void setFindingCode(String findingCode) {
        this.findingCode = findingCode;
    }
}
