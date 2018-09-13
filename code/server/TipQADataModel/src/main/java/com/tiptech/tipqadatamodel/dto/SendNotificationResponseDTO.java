// LINT_TAG 247E2EAB29414C2708C1F3E4638A20173128E2E5DFBFA3C2C7B7479E49128992
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqadatamodel.dto;


public class SendNotificationResponseDTO extends BaseDTO {
    
    private long GNotificationPk;
    private boolean success;
    private boolean retryAgain;

    public long getGNotificationPk() {
        return GNotificationPk;
    }

    public void setGNotificationPk(long GNotificationPk) {
        this.GNotificationPk = GNotificationPk;
    }

    public boolean isSuccess() {
        return success;
    }

    public void setSuccess(boolean success) {
        this.success = success;
    }

    public boolean isRetryAgain() {
        return retryAgain;
    }

    public void setRetryAgain(boolean retryAgain) {
        this.retryAgain = retryAgain;
    }    
}
