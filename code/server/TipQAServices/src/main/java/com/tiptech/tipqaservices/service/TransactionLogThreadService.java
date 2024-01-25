// LINT_TAG 21E22ECD9BC04A5FD66E39336A9549B15B5EE0DA7E79934606F29A8567B2352A
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.AspectUtilsDAO;
import com.tiptech.tipqadatamodel.domain.GTransactLog;
import java.util.concurrent.Callable;
import org.springframework.context.annotation.Scope;
import org.springframework.context.annotation.ScopedProxyMode;
import org.springframework.stereotype.Service;

/**
 *
 * @author mob
 */
@Service(value = "TransactionLogThreadService")
@Scope(value="prototype", proxyMode=ScopedProxyMode.TARGET_CLASS)
public class TransactionLogThreadService implements Callable<Boolean> {
    
    private AspectUtilsDAO aspectUtilsDAO;
    
    private GTransactLog transactLog;
    
    public TransactionLogThreadService() {}
    
    public TransactionLogThreadService(GTransactLog transactLog, AspectUtilsDAO aspectUtilsDAO) {
        this.transactLog = transactLog;
        this.aspectUtilsDAO = aspectUtilsDAO;
    }
    
    @Override
    public Boolean call() throws Exception {

        System.out.println("Transaction Log thread name: " + Thread.currentThread().getName());  

        return this.aspectUtilsDAO.save(this.transactLog);
        
    }
    
    public GTransactLog getTransactionLogData() {
        return transactLog;
    }

    public void setTransactionLogData(GTransactLog transactLog) {
        this.transactLog = transactLog;
    }
    
}
