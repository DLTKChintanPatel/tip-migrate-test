// LINT_TAG DDBC4FA75AEC81065969CE083B0EA9FB62D4F468F943E70EA491B5C29C34E29B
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
        logger.log(Level.DEBUG, "ConditionalFormatNotificationService started : " + dateUtils.getCurrentUTCDate().toString());
        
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