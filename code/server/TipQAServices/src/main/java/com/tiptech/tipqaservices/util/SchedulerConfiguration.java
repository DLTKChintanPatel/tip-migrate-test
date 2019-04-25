// LINT_TAG 663114E2156F55C7D070B508D6D01F156485AC527B7D64BBC39611F8D39158CB
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.util;

import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.scheduling.concurrent.ThreadPoolTaskScheduler;

/**
 *
 * @author prashant
 */
@Configuration(value = "SchedulerConfiguration")
public class SchedulerConfiguration {
    
    final static Logger LOGGER = LogManager.getLogger(SchedulerConfiguration.class);
    
    @Qualifier(value = "SpringScheduler")
    @Bean
    @Qualifier(value = "SpringScheduler")
    public ThreadPoolTaskScheduler threadPoolTaskScheduler(){
        ThreadPoolTaskScheduler threadPoolTaskScheduler = new ThreadPoolTaskScheduler();
        threadPoolTaskScheduler.setPoolSize(10);
        threadPoolTaskScheduler.setThreadNamePrefix("ThreadPoolTaskScheduler");
        return threadPoolTaskScheduler;
    }
    
}
