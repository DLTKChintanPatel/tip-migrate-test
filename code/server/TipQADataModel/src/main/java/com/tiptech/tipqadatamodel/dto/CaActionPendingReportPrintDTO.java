// LINT_TAG B4286C0F65E9CF5FD9B4FEA8BE53F7423EC4C85A682295B280131D02BF4EF11B
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.Date;


public class CaActionPendingReportPrintDTO {
    private String canumber;
    private String lateAction;
    private String caSummary;
    private Date dateActionDue;
    private String assignedTo;
    private String caType;

    public String getCanumber() {
        return canumber;
    }

    public void setCanumber(String canumber) {
        this.canumber = canumber;
    }

    public String getLateAction() {
        return lateAction;
    }

    public void setLateAction(String lateAction) {
        this.lateAction = lateAction;
    }

    public String getCaSummary() {
        return caSummary;
    }

    public void setCaSummary(String caSummary) {
        this.caSummary = caSummary;
    }

    public Date getDateActionDue() {
        return dateActionDue;
    }

    public void setDateActionDue(Date dateActionDue) {
        this.dateActionDue = dateActionDue;
    }

    public String getAssignedTo() {
        return assignedTo;
    }

    public void setAssignedTo(String assignedTo) {
        this.assignedTo = assignedTo;
    }

    public String getCaType() {
        return caType;
    }

    public void setCaType(String caType) {
        this.caType = caType;
    }
}
