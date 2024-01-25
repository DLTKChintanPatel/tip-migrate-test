// LINT_TAG 7D3D45FBA1940D2AEE1F0967FDFBE00259E57951433B69120950EDF046069000
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GSnTransactions;

public class SnTransactMaterialGridDataDTO extends GSnTransactions {
    private String project;
    private String task;

    public String getProject() {
        return project;
    }

    public void setProject(String project) {
        this.project = project;
    }

    public String getTask() {
        return task;
    }

    public void setTask(String task) {
        this.task = task;
    }
}