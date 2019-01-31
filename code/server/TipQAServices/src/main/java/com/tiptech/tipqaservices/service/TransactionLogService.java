// LINT_TAG A9334AC5BBE81C04FBBD889EF35C89DBA65D758ACA805AA336179585E91A9E54
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.AspectUtilsDAO;
import com.tiptech.tipqadatamodel.domain.GTransactLog;
import java.util.concurrent.ExecutionException;
//import java.util.concurrent.Future;
import java.util.concurrent.ScheduledExecutorService;
import java.util.concurrent.TimeUnit;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

/**
 *
 * @author mob
 */
@Service(value = "TransactionLogService")
public class TransactionLogService {
    
    @Autowired
    ScheduledTaskExecutorService scheduledTaskExecutorService;

    @Autowired
    private AspectUtilsDAO aspectUtilsDAO;
    
    public void processTransactionLog(GTransactLog transactLog) throws InterruptedException, ExecutionException{

        ScheduledExecutorService executor = scheduledTaskExecutorService.getInstance();
        TransactionLogThreadService callable = new TransactionLogThreadService(transactLog, aspectUtilsDAO);
        
        //Future<Boolean> future = 
        executor.schedule(callable, 0, TimeUnit.MILLISECONDS);

        //return future.get();  //use only for debugging!
    }
}
