/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

/**
 *
 * @author lgh
 */
public class PortalCaSummaryDTO {
    private long totalOpen;
    private long waitingCause;
    private long waitingApproval;
    private long waitingFollowup;

    public long getTotalOpen() {
        return totalOpen;
    }

    public void setTotalOpen(long totalOpen) {
        this.totalOpen = totalOpen;
    }

    public long getWaitingCause() {
        return waitingCause;
    }

    public void setWaitingCause(long waitingCause) {
        this.waitingCause = waitingCause;
    }

    public long getWaitingApproval() {
        return waitingApproval;
    }

    public void setWaitingApproval(long waitingApproval) {
        this.waitingApproval = waitingApproval;
    }

    public long getWaitingFollowup() {
        return waitingFollowup;
    }

    public void setWaitingFollowup(long waitingFollowup) {
        this.waitingFollowup = waitingFollowup;
    }
}
