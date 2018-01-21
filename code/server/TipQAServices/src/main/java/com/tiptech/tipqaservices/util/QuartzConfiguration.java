/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.util;

import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.ApplicationContext;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.scheduling.quartz.JobDetailFactoryBean;
import org.springframework.scheduling.quartz.SchedulerFactoryBean;
import org.springframework.scheduling.quartz.SimpleTriggerFactoryBean;
import org.springframework.scheduling.quartz.SpringBeanJobFactory;

/**
 *
 * @author prashant
 */
@Configuration
public class QuartzConfiguration {
    
    final static Logger LOGGER = LogManager.getLogger(QuartzConfiguration.class);
    
    @Autowired
    private ApplicationContext appContext;
    
    @Bean
    public JobDetailFactoryBean jobDetailFactoryBean() {
        JobDetailFactoryBean factory = new JobDetailFactoryBean();
        factory.setJobClass(QueryExecutor.class);
        factory.setGroup("SqmScheduler");
        factory.setName("queryExecutor");
        return factory;
    }
    
    @Bean
    public SimpleTriggerFactoryBean simpleTriggerFactoryBean() {
        SimpleTriggerFactoryBean stFactory =  new SimpleTriggerFactoryBean();
        stFactory.setJobDetail(jobDetailFactoryBean().getObject());
        stFactory.setGroup("SqmScheduler");
        stFactory.setName("JobTrigger");
        stFactory.afterPropertiesSet();
        return stFactory;
    }
    
    @Bean
    public SchedulerFactoryBean schedulerFactoryBean() {
        SchedulerFactoryBean scheduler = new SchedulerFactoryBean();
//        scheduler.setTriggers(simpleTriggerFactoryBean().getObject());
        scheduler.setJobFactory(springBeanJobFactory());
//        LOGGER.info("Scheduler started..");
        return scheduler;
    }
    
    @Bean
    public SpringBeanJobFactory springBeanJobFactory() {
        AutowiringSpringBeanJobFactory jobFactory = new AutowiringSpringBeanJobFactory();
        jobFactory.setApplicationContext(appContext);
        return jobFactory;
    }
}
