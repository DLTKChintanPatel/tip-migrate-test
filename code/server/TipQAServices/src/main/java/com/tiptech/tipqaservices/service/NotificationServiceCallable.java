// LINT_TAG DCDB8244B0EEB1819D6A6C20D17566B54A2AACECBC014F19DCD038D101C58737
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dto.SendNotificationRequestDTO;
import com.tiptech.tipqadatamodel.dto.SendNotificationResponseDTO;
import java.util.concurrent.Callable;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.context.annotation.ScopedProxyMode;
import org.springframework.stereotype.Service;

@Service(value = "NotificationServiceCallable")
@Scope(value="prototype", proxyMode=ScopedProxyMode.TARGET_CLASS)
public class NotificationServiceCallable implements Callable<SendNotificationResponseDTO> {

    @Autowired
    NotificationService notificationService;
    
    private SendNotificationRequestDTO sendNotificationRequest;

    public NotificationServiceCallable() {
    }

    public NotificationServiceCallable(SendNotificationRequestDTO sendNotificationRequest) {
        this.sendNotificationRequest = sendNotificationRequest;
    }
    
    @Override
    public SendNotificationResponseDTO call() throws Exception {
        SendNotificationResponseDTO response = notificationService.sendNotification( this.getSendNotificationRequest() );
        //TODO
        //If success, then  deactivate the record in G_NOTIFICATION
        //Else, reschedule the nofication again and increment the RETRIED_COUNT in G_NOTIFICATION
        //notificationService.createOrUpdateNotification();
        return response;
    }

    public NotificationService getNotificationService() {
        return notificationService;
    }

    public void setNotificationService(NotificationService notificationService) {
        this.notificationService = notificationService;
    }

    public SendNotificationRequestDTO getSendNotificationRequest() {
        return sendNotificationRequest;
    }

    public void setSendNotificationRequest(SendNotificationRequestDTO sendNotificationRequest) {
        this.sendNotificationRequest = sendNotificationRequest;
    }

}
