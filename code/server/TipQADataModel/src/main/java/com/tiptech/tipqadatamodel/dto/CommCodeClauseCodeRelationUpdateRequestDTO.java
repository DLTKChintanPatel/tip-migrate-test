// LINT_TAG 95013CFCE7F7B7E8B8DE213AD1E0D717D28A6CF79733545649925FC4CF12D026
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author rs
 */
public class CommCodeClauseCodeRelationUpdateRequestDTO extends BaseRequestDTO{
    private boolean isNew;
    private boolean isUpdate;
    private boolean isDelete;
    private String commRefNum;
    private String clauseCode;
    private long GCommCodeToClauseRelPk;
    private String origBusinessUnit;

    public boolean isIsNew() {
        return isNew;
    }

    public void setIsNew(boolean isNew) {
        this.isNew = isNew;
    }

    public boolean isIsUpdate() {
        return isUpdate;
    }

    public void setIsUpdate(boolean isUpdate) {
        this.isUpdate = isUpdate;
    }

    public boolean isIsDelete() {
        return isDelete;
    }

    public void setIsDelete(boolean isDelete) {
        this.isDelete = isDelete;
    }

    public String getCommRefNum() {
        return commRefNum;
    }

    public void setCommRefNum(String commRefNum) {
        this.commRefNum = commRefNum;
    }

    public String getClauseCode() {
        return clauseCode;
    }

    public void setClauseCode(String clauseCode) {
        this.clauseCode = clauseCode;
    }

    public String getOrigBusinessUnit() {
        return origBusinessUnit;
    }

    public void setOrigBusinessUnit(String origBusinessUnit) {
        this.origBusinessUnit = origBusinessUnit;
    }

    public long getGCommCodeToClauseRelPk() {
        return GCommCodeToClauseRelPk;
    }

    public void setGCommCodeToClauseRelPk(long GCommCodeToClauseRelPk) {
        this.GCommCodeToClauseRelPk = GCommCodeToClauseRelPk;
    }
}
