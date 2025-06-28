// LINT_TAG 54A8CC6B008FEE35691F23DCA78AE85155825482EAFE287CE97AB04963288094
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GWorkOrdersPickList;

public class WoPickListTransactMaterialGridDataDTO extends GWorkOrdersPickList {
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