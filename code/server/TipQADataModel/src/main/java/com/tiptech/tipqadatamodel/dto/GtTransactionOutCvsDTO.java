// LINT_TAG A495B32529591CE26542289F78046EFFC5E9D01B4A49F55A16712A95418B1E57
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
public class GtTransactionOutCvsDTO {
    private String toolNum;
    private String lastCalDate;
    private String calDueDate;

    public String getToolNum() {
        return toolNum;
    }

    public void setToolNum(String toolNum) {
        this.toolNum = toolNum;
    }

    public String getLastCalDate() {
        return lastCalDate;
    }

    public void setLastCalDate(String lastCalDate) {
        this.lastCalDate = lastCalDate;
    }

    public String getCalDueDate() {
        return calDueDate;
    }

    public void setCalDueDate(String calDueDate) {
        this.calDueDate = calDueDate;
    }
}
