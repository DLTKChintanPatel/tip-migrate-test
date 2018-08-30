// LINT_TAG 3B2A84BBD42422CFD12F60BDE4EE3A7EBA71ED2EDC920638AF3BFA0511A5D091
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.GNotificationDAO;
import com.tiptech.tipqadatamodel.dto.GNotificationCreateUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.GNotificationCreateUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.SendNotificationRequestDTO;
import com.tiptech.tipqadatamodel.dto.SendNotificationResponseDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import java.util.concurrent.Callable;
import java.util.concurrent.Future;
import java.util.concurrent.ScheduledExecutorService;
import java.util.concurrent.TimeUnit;
import javax.annotation.PostConstruct;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

@Service(value = "NotificationService")
@Scope("singleton")
public class NotificationService {
    
    final static Logger logger = LogManager.getLogger(NotificationService.class);
    
    @Autowired
    private GNotificationDAO gNotificationDao;
    
    @Autowired
    NotificationServiceCallable notificationServiceCallable;
    
    @Autowired
    ScheduledTaskExecutorService scheduledTaskExecutorService;
    
    @Autowired
    DateUtils dateUtils;
    
    public final long RETRY_LIMIT = 3;
    
    List<Future<SendNotificationResponseDTO>> futures = new ArrayList<>();

    public GNotificationCreateUpdateResponseDTO createOrUpdateNotification( GNotificationCreateUpdateRequestDTO request ) throws SQLException {
        ScheduledExecutorService executor = scheduledTaskExecutorService.getInstance();
        GNotificationCreateUpdateResponseDTO response = new GNotificationCreateUpdateResponseDTO();
        
        //TODO: update G_NOTIFICATION
            
        
        //Schedule Thread
        SendNotificationRequestDTO sendNotificationRequest = new SendNotificationRequestDTO();
        //TODO: update SendNotificationRequestDTO dto
        notificationServiceCallable.setSendNotificationRequest(sendNotificationRequest);   //njp - NotificationServiceCallable is not a singleton. My assumption is that I am getting new instance of notificationServiceCallable on every call of this function. If that doesn't happen than we need fix it when we catch that
        Callable<SendNotificationResponseDTO> callable = notificationServiceCallable;
        Date scheduledTime = new Date();    //TODO use actual scheduled time
        Date timeNow = dateUtils.getCurrentDBDate();
        long diffInMillies = Math.abs(scheduledTime.getTime() - timeNow.getTime());
        futures.add(executor.schedule(callable, diffInMillies, TimeUnit.MILLISECONDS));
        
        return response;
    }
    
    public void deleteNotification() {
        //TODO
    }
    
    public SendNotificationResponseDTO sendNotification( SendNotificationRequestDTO request ) {
        SendNotificationResponseDTO response = new SendNotificationResponseDTO();
        //TODO send actual notification
        return response;
    }
    
    public void reinitializeNotifications() {
        //TODO
    }
    
    @PostConstruct
    public void initNotifications() {
        //TODO
    }
}
