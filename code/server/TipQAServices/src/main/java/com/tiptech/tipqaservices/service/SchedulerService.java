/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.beust.jcommander.internal.Maps;
import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.ser.std.MapSerializer;
import com.tiptech.tipqadatamodel.dao.GDashboardChartDAO;
import com.tiptech.tipqadatamodel.dao.GDashboardConfigWebDAO;
import com.tiptech.tipqadatamodel.dao.QueryDAO;
import com.tiptech.tipqadatamodel.dao.UtilDAO;
import com.tiptech.tipqadatamodel.domain.GDashboardConfigWeb;
import com.tiptech.tipqadatamodel.domain.GDashboardValueWeb;
import com.tiptech.tipqadatamodel.dto.QueryOptionsDTO;
import com.tiptech.tipqadatamodel.util.Query;
import static com.tiptech.tipqaservices.service.DashboardService.LOGGER;
import com.tiptech.tipqaservices.util.QueryExecutor;
import java.io.IOException;
import java.io.StringReader;
import java.sql.SQLException;
import java.util.Calendar;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.quartz.SimpleTrigger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.scheduling.TaskScheduler;
import org.springframework.scheduling.quartz.SchedulerFactoryBean;
import org.springframework.scheduling.quartz.SimpleTriggerFactoryBean;
//import org.springframework.scheduling.quartz.SimpleTriggerFactoryBean;
import org.springframework.stereotype.Service;

/**
 *
 * @author prashant
 */
@Service
@Scope("singleton")
public class SchedulerService {
    final static Logger LOGGER = LogManager.getLogger(SchedulerService.class);
    
    @Autowired
    GDashboardConfigWebDAO gDashboardConfigWebDAO;
    
    @Autowired
    GDashboardChartDAO gDashboardChartDAO;
    
    @Autowired
    private UtilDAO utilDAO;
    
    @Autowired
    private QueryDAO queryDAO;
    
    @Autowired
    SchedulerFactoryBean sfBean;
    
    @Autowired
    SimpleTriggerFactoryBean stFactoryBean;
      
    @Autowired
    QueryService queryService;
    
    public void executeQuery(long itemId){
        LOGGER.info("Executing query with item id:: " + itemId);
        GDashboardConfigWeb request = gDashboardConfigWebDAO.getDashboardQuery(itemId);
        String queryClob = null;
        try {
            queryClob = request.getQuery().getSubString(1, (int)request.getQuery().length());
        } catch (Exception e) {
            //TODOs Need to decide appropriate action in this case
            LOGGER.error("Error reading query for scheduled execution.", e);
            return;
        }
        
        LOGGER.info("Query clob is " + queryClob);
        
        StringReader sr = new StringReader(queryClob);
        ObjectMapper objectMapper = new ObjectMapper();
        try {
            Query q = objectMapper.readValue(sr, Query.class);
            q.setColumns(q.getColumnList());
//            q.getColumns()
//                    .stream()
//                    .map(column -> queryDAO.getFieldById(column).getDbField())
//                    .map(field -> formatQuery(field))
//                    .map(query -> gDashboardConfigWebDAO.executeQuery(query))
//                    .map(record -> gDashboardConfigWebDAO.saveDashboardValue(itemId, column, record));

            for (Long columnId : q.getColumns()) {
                String column = queryDAO.getFieldById(columnId).getDbField();
                try {    
                    String query = formatQuery(q, column);
                    LOGGER.info("Query formed :: \n" + query);
                } catch (Exception e) {
                    LOGGER.info("Exception parsing conditions json");
                }
                
//                List<Object[]> response = gDashboardConfigWebDAO.executeQuery(query);
//                gDashboardConfigWebDAO.saveDashboardValue(itemId, column, response);
            }
        
         
        
        } catch (IOException e) {
            
        }
        


        scheduleExecution(request);
    }
    
    private String formatQuery(Query q, String column) throws JsonProcessingException {
        StringBuilder query = new StringBuilder(2048);
        String tableName = column.split("[.]")[0];
        
        QueryOptionsDTO queryOptions = queryService.processQuery(q.getQueryType(), new ObjectMapper().writeValueAsString(q));
        
        query.append("SELECT DISTINCT( " + column + "), (SELECT COUNT(*) FROM " + tableName);
        for ( String join : queryOptions.getJoins() ) {
            query.append(join);
            query.append("\n");
        }
        
        query.append("WHERE ");
        
        for ( String crit : queryOptions.getCriteria() ) {
            query.append(crit);
            query.append("\n");
        }
        
        return query.toString();
    }
    
    private void scheduleExecution(GDashboardConfigWeb request) {
        long delay = 0;

        switch(request.getScheduleType()){
            case "hourly":
                delay = 60 * 60;
                break;
            case "daily":
                delay = 24 * 60 * 60;
                break;
            case "weekly":
                delay = 7 * 24 * 60 * 60;
                break;
            case "monthly":
                delay = 30 * 24 * 60 * 60;
                break;
            case "custom":
            default:
                switch(request.getScheduleInterval()) {
                    case "hours":
                        delay = Integer.parseInt(request.getScheduleIntervalTime()) * 60 * 60;
                        break;
                    case "days":
                        delay = Integer.parseInt(request.getScheduleIntervalTime()) * 24 * 60 * 60;
                        break;
                    case "weeks":
                        delay = Integer.parseInt(request.getScheduleIntervalTime()) * 7 * 24 * 60 * 60;
                        break;
                    case "months":
                        delay = Integer.parseInt(request.getScheduleIntervalTime()) * 30 * 24 * 60 * 60;
                        break;
                    default:
                        return;
                }                
                break;
        }

        Map<String, Object> dataMap = Maps.newHashMap();
        dataMap.put("itemId", request.getItemId());
        
        stFactoryBean.setRepeatCount(1);
        LOGGER.info("Scheduling job with item id at " + (new Date(Calendar.getInstance().getTimeInMillis() + delay * 1000)).getTime() + request.getItemId());
        stFactoryBean.setStartDelay(2000);
        stFactoryBean.setJobDataAsMap(dataMap);
//        
        sfBean.setTriggers(stFactoryBean.getObject());
        
        request.setNextStartTime(new Date(Calendar.getInstance().getTimeInMillis() + (delay * 1000)));
        LOGGER.info("Starting scheduler");
//        sfBean.schedule(new QueryExecutor(), triggerBean.getObject());
        sfBean.start();
        gDashboardChartDAO.saveOrUpdate(request);
        return;
    }
}
