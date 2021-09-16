// LINT_TAG 3A566FC0ED7940E34771DBE9B56D562E8B29002B3F7031BEDE7A111DFDD47A46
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
    
    
    @Override
    @Scheduled(fixedDelay = 60000 * 15) //15m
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