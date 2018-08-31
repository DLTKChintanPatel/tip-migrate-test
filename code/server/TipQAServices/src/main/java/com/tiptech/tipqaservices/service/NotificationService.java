// LINT_TAG 3F42C10837A5BDFC0F824B7134B5FC8AB6E57F89AE4E17CA39C84154D8C954CD
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.dao.GNotificationDAO;
import com.tiptech.tipqadatamodel.domain.AcIds;
import com.tiptech.tipqadatamodel.domain.GNotification;
import com.tiptech.tipqadatamodel.dto.GNotificationCreateUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.GNotificationCreateUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.SendNotificationRequestDTO;
import com.tiptech.tipqadatamodel.dto.SendNotificationResponseDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.sql.SQLException;
import java.util.Date;
import java.util.HashMap;
import java.util.Map;
import java.util.concurrent.Callable;
import java.util.concurrent.Future;
import java.util.concurrent.ScheduledExecutorService;
import java.util.concurrent.TimeUnit;
import javax.annotation.PostConstruct;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.BeanUtils;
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
    
    @Autowired
    BusinessUnitDAO businessUnitDao;
    
    public final long RETRY_LIMIT = 3;
    
    Map<String , Future<SendNotificationResponseDTO>> futures = new HashMap<>();

    public GNotificationCreateUpdateResponseDTO createOrUpdateNotification( GNotificationCreateUpdateRequestDTO request ) throws SQLException, Exception {
        GNotificationCreateUpdateResponseDTO response = new GNotificationCreateUpdateResponseDTO();
        
        //Create update G_NOTIFICATION table
        GNotification gNotification = null;
        if( request.isIsCreating() ) {
            gNotification = new GNotification();
            BeanUtils.copyProperties(request, gNotification);
        } else if( request.isIsUpdating() ) {
            gNotification = gNotificationDao.getSavedNotificationRecord(request.getModuleSn(), request.getModuleName(), request.getBusinessUnit());
            BeanUtils.copyProperties(request, gNotification);
        } 
        if( gNotification == null ) {
            response.setMessage("NOTIFICATION_RECORD_NOT_FOUND");
            logger.error("GNotification record not found.");
        } else {
            gNotificationDao.createOrUpdateGNotification(gNotification);
            response.setSuccess(true);
        }
         
        if(response.isSuccess()) {
            //First terminate running thread in case of rescheduling
            if( request.isIsUpdating() ) {
                Future<SendNotificationResponseDTO> notificationFuture = futures.get(String.valueOf(gNotification.getGNotificationPk()));
                notificationFuture.cancel(true);   
            }
            //Schedule thread 
            Date scheduledTime = request.getScheduledDatetime();
            SendNotificationRequestDTO sendNotificationRequest = new SendNotificationRequestDTO();
            BeanUtils.copyProperties(request, sendNotificationRequest);
            this.scheduleNotificationThread(sendNotificationRequest, scheduledTime);   
        }

        return response;
    }
    
    private void scheduleNotificationThread(SendNotificationRequestDTO sendNotificationRequest, Date scheduledTime) throws SQLException {
        
        ScheduledExecutorService executor = scheduledTaskExecutorService.getInstance();
        notificationServiceCallable.setSendNotificationRequest(sendNotificationRequest);   //njp - NotificationServiceCallable is not a singleton. My assumption is that I am getting new instance of notificationServiceCallable on every call of this function. If that doesn't happen than we need fix it when we catch that
        Callable<SendNotificationResponseDTO> callable = notificationServiceCallable;
        Date timeNow = dateUtils.getCurrentDBDate();
        
        if(scheduledTime != null && scheduledTime.compareTo(timeNow) >= 0) {
            long diffInMillies = Math.abs(scheduledTime.getTime() - timeNow.getTime());
            //Use GNotificationPk as key so that we can retrieve Future object later
            futures.put(String.valueOf(sendNotificationRequest.getGNotificationPk()), executor.schedule(callable, diffInMillies, TimeUnit.MILLISECONDS));
        } else {
            logger.error("Scheduled Time can not be null or can not be date from past.");
        }
        
    }
    
    public GNotificationCreateUpdateResponseDTO deleteNotification( GNotificationCreateUpdateRequestDTO request ) throws Exception {
        GNotificationCreateUpdateResponseDTO response = new GNotificationCreateUpdateResponseDTO();
        if( request.isIsDeleting() ) {
            //Deactivate record in G_NOTIFICATION
            GNotification gNotification = gNotificationDao.getSavedNotificationRecord(request.getModuleSn(), request.getModuleName(), request.getBusinessUnit());
            gNotification.setRStatus("I");
            gNotificationDao.createOrUpdateGNotification(gNotification);
            response.setSuccess(true);
            //Terminate running thread
            Future<SendNotificationResponseDTO> notificationFuture = futures.get(String.valueOf(gNotification.getGNotificationPk()));
            notificationFuture.cancel(true);
        }
        return response;
    }
    
    public SendNotificationResponseDTO sendNotification( SendNotificationRequestDTO request ) throws SQLException, Exception {
        SendNotificationResponseDTO response = new SendNotificationResponseDTO();
        AcIds loginIdObj = businessUnitDao.getAcIds(request.getRecipientTo());
        String email = loginIdObj.getEmail();
        String phoneNumber = loginIdObj.getPhone();
        switch(request.getNotificationType()) {
            case "E":
                if(!StringHelper.isNullorEmpty(email)) {
                    //TODO - Send email and fill response DTO
                    //Read SMTP/SMPP configuration from system.properties file which is already added
                } else {
                    response.setMessage("Email not on file");
                    response.setSuccess(false);
                    response.setRetryAgain(false);
                }
                break;
            case "T":
                if(!StringHelper.isNullorEmpty(phoneNumber)) {
                    //TODO - Send text message and fill response DTO
                    //Read SMTP/SMPP configuration from system.properties file which already added
                } else {
                    response.setMessage("Phone number not on file");
                    response.setSuccess(false);
                    response.setRetryAgain(false);
                }
                break;
            default:
                break;
        }
        
        Date timeNow = dateUtils.getCurrentDBDate();
        GNotification gNotificationRecord = gNotificationDao.getSavedNotificationRecord(response.getGNotificationPk());
        //If success, then  deactivate the record in G_NOTIFICATION
        //Else, reschedule the nofication again and increment the RETRIED_COUNT in G_NOTIFICATION
        if( response.isSuccess() ) {
            gNotificationRecord.setSentDatetime(timeNow);
            gNotificationRecord.setRStatus("I");
            gNotificationDao.createOrUpdateGNotification(gNotificationRecord);
        } else {
            if(response.isRetryAgain() && gNotificationRecord.getRetriedCount() < RETRY_LIMIT) {
                //Retry is needed if there is any connection error with SMTP/SMPP server
                gNotificationRecord.setRetriedCount(gNotificationRecord.getRetriedCount() + 1);
                Date delayedTime = new Date(timeNow.getTime() + (1 * 60000));   //Retry after one minute
                gNotificationRecord.setScheduledDatetime(delayedTime);
                gNotificationDao.createOrUpdateGNotification(gNotificationRecord);
                //Schedule another thread to be executed after one minute
                this.scheduleNotificationThread(request, delayedTime);   
            } else {    
                //Do not need to retry if SMTP/SMPP configuration not found or Email/phone not found
                gNotificationRecord.setRStatus("A");
                gNotificationRecord.setComments(response.getMessage());
                gNotificationDao.createOrUpdateGNotification(gNotificationRecord);
            }
        }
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
