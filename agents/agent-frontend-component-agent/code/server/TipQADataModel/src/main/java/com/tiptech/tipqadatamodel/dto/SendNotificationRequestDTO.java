// LINT_TAG 3DCEDC6924DDA762B54F326E3FE92E8ACD554FB3C2A91100396AD9D1B1BB41A4
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqadatamodel.dto;


public class SendNotificationRequestDTO {
    
    private long GNotificationPk;
    private String notificationType;
    private String recipientTo;
    private String messageText;
    private String messageText2;

    public long getGNotificationPk() {
        return GNotificationPk;
    }

    public void setGNotificationPk(long GNotificationPk) {
        this.GNotificationPk = GNotificationPk;
    }

    public String getRecipientTo() {
        return recipientTo;
    }

    public void setRecipientTo(String recipientTo) {
        this.recipientTo = recipientTo;
    }

    public String getMessageText() {
        return messageText;
    }

    public void setMessageText(String messageText) {
        this.messageText = messageText;
    }

    public String getMessageText2() {
        return messageText2;
    }

    public void setMessageText2(String messageText2) {
        this.messageText2 = messageText2;
    }

    public String getNotificationType() {
        return notificationType;
    }

    public void setNotificationType(String notificationType) {
        this.notificationType = notificationType;
    }

}
