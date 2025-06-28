// LINT_TAG B9133510BF6088A40EFD4AA7331618D1DCE7459B0CD15C420B2CF2CFCABE6A2
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GLotTransactions;

public class GLotTransactMaterialGridDataDTO extends GLotTransactions {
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