// LINT_TAG 7C79BA4C4A32E33827A8CDDF104411BA2678C226C3C3FB63DF1C309E3BDA3497
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.util.DateUtils;
import org.apache.logging.log4j.Level;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

@Service(value = "ConditionalFormatNotificationService")
public class ConditionalFormatNotificationService implements Runnable {
    
    private final static Logger logger = LogManager.getLogger(AgentScheduleExecutor.class);

    @Autowired
    private DateUtils dateUtils;

    @Autowired
    private InventoryMasterConditionalProcessingService inventoryMasterConditionalProcessingService;

    @Autowired
    private ViewTransactionConditionalProcessingService viewTransactionConditionalProcessingService;

    @Autowired
    private ViewAllocationConditionalProcessingService viewAllocationConditionalProcessingService;

    @Autowired
    private ShopFloorConditionalProcessingService shopFloorConditionalProcessingService;
    
    private final int delay = 60000 * 30; //30m
    
    @Override
    @Scheduled(fixedDelay = delay) 
    public void run() {
        logger.log(Level.DEBUG, "ConditionalFormatNotificationService started : " + dateUtils.getCurrentDBDate().toString());
        
        try {
            inventoryMasterConditionalProcessingService.process();
            viewTransactionConditionalProcessingService.process();
            viewAllocationConditionalProcessingService.process();
            shopFloorConditionalProcessingService.process();
        }
        catch (Exception ex) {
            logger.log(Level.ERROR, ex.getMessage());
        }
    }
}