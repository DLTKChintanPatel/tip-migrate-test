// LINT_TAG 559F4D94855AE0D477397068DCE3007F051E97348F806D46FF6D5ACC767D29E7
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
