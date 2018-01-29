/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.util;

import com.tiptech.tipqadatamodel.dao.GDashboardConfigWebDAO;
import com.tiptech.tipqaservices.service.DashboardService;
import com.tiptech.tipqaservices.service.SchedulerService;
import java.awt.BorderLayout;
import java.util.Map;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.quartz.DisallowConcurrentExecution;
import org.quartz.Job;
import org.quartz.JobExecutionContext;
import org.quartz.JobExecutionException;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.scheduling.quartz.QuartzJobBean;
import org.springframework.stereotype.Component;
//import org.springframework.scheduling.quartz.QuartzJobBean;


/**
 *
 * @author prashant
 */
@Component
@DisallowConcurrentExecution
public class QueryExecutor extends QuartzJobBean{
    
    final static Logger LOGGER = LogManager.getLogger(QueryExecutor.class);
    
    @Autowired
    SchedulerService schedulerService;
           
    @Override
    protected void executeInternal(JobExecutionContext context) throws JobExecutionException {
        LOGGER.info("Scheduled job executing." + context.getJobDetail().getJobDataMap());
        LOGGER.info(context.getJobDetail().getJobDataMap());
        Map<String, Object> data = context.getJobDetail().getJobDataMap();        
        schedulerService.executeQuery((Long)data.get("itemId"), data.get("BU").toString(), data.get("MBU").toString());
    }    
}
