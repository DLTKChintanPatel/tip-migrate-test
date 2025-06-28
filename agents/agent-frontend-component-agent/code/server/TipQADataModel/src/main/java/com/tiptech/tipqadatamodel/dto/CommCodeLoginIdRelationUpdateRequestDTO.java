// LINT_TAG 59AD414BF0D716512CF130F9E6E968CD09071888318DAA9049880354D5D94035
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
public class CommCodeLoginIdRelationUpdateRequestDTO extends BaseRequestDTO{
    private boolean isNew;
    private boolean isUpdate;
    private boolean isDelete;
    private String commRefNum;
    private long GCommCodeToLoginRelPk;
    private String loginId;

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

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public long getGCommCodeToLoginRelPk() {
        return GCommCodeToLoginRelPk;
    }

    public void setGCommCodeToLoginRelPk(long GCommCodeToLoginRelPk) {
        this.GCommCodeToLoginRelPk = GCommCodeToLoginRelPk;
    }
}
