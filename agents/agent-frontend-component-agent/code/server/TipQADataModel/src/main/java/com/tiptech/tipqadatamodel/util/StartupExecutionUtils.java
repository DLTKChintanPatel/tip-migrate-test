/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqadatamodel.util;

import org.apache.commons.beanutils.ConvertUtils;
import org.apache.commons.beanutils.converters.BigDecimalConverter;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.context.event.ContextRefreshedEvent;
import org.springframework.context.event.EventListener;
import org.springframework.stereotype.Component;

@Component(value = "StartupExecutionUtils")
public class StartupExecutionUtils {
    
    final static Logger logger = LogManager.getLogger(StartupExecutionUtils.class);
    @EventListener(ContextRefreshedEvent.class)
    public void contextRefreshedEvent(){
        //whatever we want to execute on application startup
      
        ConvertUtils.register(new BigDecimalConverter(null), java.math.BigDecimal.class);
        logger.debug("Default value set in BigDecimalConverter");
    }

}
