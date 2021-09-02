// LINT_TAG 385F2ADD67F1E8242D9137FB2F310FE2895D04E844BD95A035C34AE6E0CC8A66
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

public class ChangePriorityListRequestDTO extends BaseRequestDTO{
    private String changePriority;
    private String changePriorityDesc;

    public String getChangePriority() {
        return changePriority;
    }

    public void setChangePriority(String changePriority) {
        this.changePriority = changePriority;
    }

    public String getChangePriorityDesc() {
        return changePriorityDesc;
    }

    public void setChangePriorityDesc(String changePriorityDesc) {
        this.changePriorityDesc = changePriorityDesc;
    }
}
