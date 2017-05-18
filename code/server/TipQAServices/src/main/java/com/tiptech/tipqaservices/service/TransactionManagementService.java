/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.GTransactionAuditDAO;
import com.tiptech.tipqadatamodel.domain.GTransactionAudit;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import java.io.File;
import java.net.InetAddress;
import java.net.UnknownHostException;
import java.sql.SQLException;
import java.util.Map;
import javax.servlet.ServletContext;
import javax.xml.parsers.DocumentBuilder;
import javax.xml.parsers.DocumentBuilderFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;
import org.springframework.web.context.support.WebApplicationContextUtils;
import org.w3c.dom.Document;
import org.w3c.dom.Node;
import org.w3c.dom.NodeList;

@Service(value = "TransactionManagementService")
@Scope("singleton")
public class TransactionManagementService {
    
    private Map<String, Boolean> transactionDefinitions;
    
    private TransactionManagementService instance;
            
    @Autowired
    ServletContext context;
    
    @Autowired
    private GTransactionAuditDAO gTransactionAuditDAO;
    
    @Autowired
    UserInfo userInfo;
    
    public TransactionManagementService(){
        
    }
    
    public TransactionManagementService getInstance() {
        return this.instance = WebApplicationContextUtils.getRequiredWebApplicationContext(context).getBean(TransactionManagementService.class);
    }
    
    public void setTransactionDefinitions(Map<String, Boolean> map){
        this.transactionDefinitions = map;
    }
    
    public Map<String, Boolean> getTransactionDefinitions(){
        return this.transactionDefinitions;
    }
 
    public Boolean getTransactionDefinitionsByKey(String key){
        return this.transactionDefinitions.get(key); 
    }
    
    public Boolean recordTransaction(String applicationId, String transactionType, String remoteHost, long numberOfTransactions) throws UnknownHostException, SQLException{
        //Insert record only if flag is true in transaction definitions map
        if(getTransactionDefinitionsByKey(transactionType)){
            GTransactionAudit gTransactionAuditObj =  new GTransactionAudit();
            gTransactionAuditObj.setLoginId(userInfo.getLoginId());
            gTransactionAuditObj.setApplicationId(applicationId);
            gTransactionAuditObj.setBusinessUnit(userInfo.getBusinessUnit());
            gTransactionAuditObj.setTransactionType(transactionType);
            gTransactionAuditObj.setTransactionQuantity(numberOfTransactions);
            gTransactionAuditObj.setMachine(remoteHost);
            gTransactionAuditObj.setServerName(InetAddress.getLocalHost().getHostName());
            return gTransactionAuditDAO.insertIntoGTransactionAudit(gTransactionAuditObj);
        }
        //True determines the successfull execution of the routine regardless of transasaction is enabled or not 
        return true; 
    }
}
