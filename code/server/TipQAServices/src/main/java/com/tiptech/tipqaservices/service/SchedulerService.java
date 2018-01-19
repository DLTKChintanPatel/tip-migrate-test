/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.GDashboardChartDAO;
import com.tiptech.tipqadatamodel.dao.GDashboardConfigWebDAO;
import com.tiptech.tipqadatamodel.dao.UtilDAO;
import com.tiptech.tipqadatamodel.domain.GDashboardConfigWeb;
import com.tiptech.tipqadatamodel.domain.GDashboardValueWeb;
import static com.tiptech.tipqaservices.service.DashboardService.LOGGER;
import com.tiptech.tipqaservices.util.QueryExecutor;
import java.sql.SQLException;
import java.util.Calendar;
import java.util.Date;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.quartz.SimpleTrigger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.scheduling.TaskScheduler;
//import org.springframework.scheduling.quartz.SimpleTriggerFactoryBean;
import org.springframework.stereotype.Service;

/**
 *
 * @author prashant
 */
@Service(value = "SchedulerService")
@Scope("singleton")
public class SchedulerService {
    final static Logger LOGGER = LogManager.getLogger(SchedulerService.class);
    
    @Autowired
    GDashboardConfigWebDAO gDashboardConfigWebDAO;
    
    @Autowired
    GDashboardChartDAO gDashboardChartDAO;
    
    @Autowired
    private UtilDAO utilDAO;
    
//    @Autowired
    private TaskScheduler scheduler;
    
    public void executeQuery(long itemId){
        GDashboardConfigWeb request = gDashboardConfigWebDAO.getDashboardQuery(itemId);
        String query = null;
        try {
            query = request.getQuery().getSubString(1, (int)request.getQuery().length());
        } catch (SQLException e) {
            //TODO Need to decide appropriate action in this case
            LOGGER.error("Error reading query for scheduled execution.", e);
            return;
        }
        
        long value = gDashboardConfigWebDAO.executeQuery(query);
        gDashboardConfigWebDAO.saveDashboardValue(itemId, value);
        scheduleExecution(request);
    }
    
    private void scheduleExecution(GDashboardConfigWeb request) {
        
        
//        SimpleTriggerFactoryBean triggerBean = new SimpleTriggerFactoryBean();
//        triggerBean.
        long delay = 0;

        switch(request.getScheduleType()){
            case "daily":
                delay = 24 * 60 * 60;
                break;
            
            case "weekly":
                delay = 7 * 24 * 60 * 60;
                break;
                
            case "monthly":
                delay = 30 * 24 * 60 * 60;
                break;
                
            default:
                switch(request.getScheduleInterval()) {
                    case "days":
                        delay = request.getScheduleIntervalTime() * 24 * 60 * 60;
                        break;
                        
                    case "weeks":
                        delay = request.getScheduleIntervalTime() * 7 * 24 * 60 * 60;
                        break;
                        
                    case "months":
                        delay = request.getScheduleIntervalTime() * 30 * 24 * 60 * 60;
                        break;
                
                    default:
                        return;
                }                
                break;
        }

        request.setNextStartTime(new Date(Calendar.getInstance().getTimeInMillis() + delay));
        

        
//        scheduler.schedule(new QueryExecutor(), triggerBean.getObject());
        
        gDashboardChartDAO.saveOrUpdate(request);
        return;
    }
}
