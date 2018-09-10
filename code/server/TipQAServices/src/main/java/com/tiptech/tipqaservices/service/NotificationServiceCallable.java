// LINT_TAG 422697616FAA52F279E7089CFA0B65718FFCA8705468D678C1D16BAC13FFF22E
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

    NotificationService notificationService;
    
    private SendNotificationRequestDTO sendNotificationRequest;

    public NotificationServiceCallable(SendNotificationRequestDTO sendNotificationRequest, NotificationService notificationService) {
        this.sendNotificationRequest = sendNotificationRequest;
        this.notificationService = notificationService;
    }
    
    @Override
    public SendNotificationResponseDTO call() throws Exception {
        SendNotificationResponseDTO response = notificationService.sendNotification( this.getSendNotificationRequest() );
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
