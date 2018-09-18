// LINT_TAG 52FFB18C52D58E286353767F6E09B6613129A19D5DEBDF054776EF16473E3AC
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.NcTaskCode;

/**
 *
 * @author rs
 */
public class TaskCodeUpdateRequestDTO extends BaseRequestDTO{
    private boolean isNew;
    private NcTaskCode taskRecord;
    private String memoText;
    private boolean textUpdated;

    public boolean isIsNew() {
        return isNew;
    }

    public void setIsNew(boolean isNew) {
        this.isNew = isNew;
    }

    public NcTaskCode getTaskRecord() {
        return taskRecord;
    }

    public void setTaskRecord(NcTaskCode taskRecord) {
        this.taskRecord = taskRecord;
    }

    public String getMemoText() {
        return memoText;
    }

    public void setMemoText(String memoText) {
        this.memoText = memoText;
    }

    public boolean isTextUpdated() {
        return textUpdated;
    }

    public void setTextUpdated(boolean textUpdated) {
        this.textUpdated = textUpdated;
    }
}
