// LINT_TAG 703BD2F266891B2362E68D2511D969B963C4AA2F30DADF95701512545430B343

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
