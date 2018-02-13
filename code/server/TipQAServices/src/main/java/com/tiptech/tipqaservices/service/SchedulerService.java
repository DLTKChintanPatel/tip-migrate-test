/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.beust.jcommander.internal.Maps;
import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.tiptech.tipqadatamodel.dao.GDashboardChartDAO;
import com.tiptech.tipqadatamodel.dao.GDashboardConfigWebDAO;
import com.tiptech.tipqadatamodel.dao.GDashboardUserWebDAO;
import com.tiptech.tipqadatamodel.dao.QueryDAO;
import com.tiptech.tipqadatamodel.dao.UserDAO;
import com.tiptech.tipqadatamodel.dao.UtilDAO;
import com.tiptech.tipqadatamodel.domain.AcIds;
import com.tiptech.tipqadatamodel.domain.GDashboardConfigWeb;
import com.tiptech.tipqadatamodel.dto.QueryOptionsDTO;
import com.tiptech.tipqadatamodel.util.GDashboardConfigWebQuery;
import com.tiptech.tipqadatamodel.util.ConnectionStats;
import java.io.IOException;
import java.io.StringReader;
import java.util.Calendar;
import java.util.Date;
import java.util.List;
import java.util.Map;
import javax.annotation.PostConstruct;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.ApplicationContext;
import org.springframework.context.annotation.Scope;
import org.springframework.scheduling.annotation.EnableScheduling;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.scheduling.concurrent.ThreadPoolTaskScheduler;
import org.springframework.stereotype.Service;
import org.springframework.util.StringUtils;

/**
 *
 * @author prashant
 */
@Service
@Scope("singleton")
@EnableScheduling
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
    DashboardService dashboardService;
    
    @Autowired
    GDashboardUserWebDAO gDashboardUserWebDAO;
    
    @Autowired
    ThreadPoolTaskScheduler taskScheduler;
    
    @Autowired
    ApplicationContext context;
    
    @Autowired
    UserDAO userDAO;

    @Autowired
    private ConnectionStats connectionStats;
    
    // ToDo: We'll probably want to make the schedule run time configurable
    //  for customers, and give them a way of disabling it altogether
    @Scheduled(fixedDelay = 60000)
    public void scheduleDashboard() {
        LOGGER.debug("Database Connection Properties: " + connectionStats.getConnectionStats());
        if (ConnectionStats.USED_DATABASE != null) {
            scheduleOverdueJobs();
           LOGGER.debug("scheduleDashboard run Server.DateTime: " + new Date(Calendar.getInstance().getTimeInMillis()));
        }
    }      
    
//    @PostConstruct
    public void scheduleOverdueJobs() {
        List<GDashboardConfigWeb> jobs = gDashboardConfigWebDAO.getScheduledJobs();
        
        LOGGER.info (jobs.size() + " jobs found ===================================");
 
        jobs.forEach(job -> {
            taskScheduler.schedule(
                    () -> { 
                        processJob(job); 
                    },                    
                    new Date(Calendar.getInstance().getTimeInMillis() + 1000)); // use server date (not DB) to determine when to start this job
        });
    }
    
    private boolean processJob(GDashboardConfigWeb request) {
        long delay = calculateDelay(request);
        boolean response = false;
        Date curDate = utilDAO.getDBCurrentDate();
        
        LOGGER.debug("Process job at " + curDate + " for item id: " + request.getItemId());

        String eMsg = "processJob: executeQuery ItemId " + request.getItemId();
        try {
            executeQuery(request.getgDashboardConfigWebPk());
            eMsg = "processJob: saveOrUpdate ItemId " + request.getItemId();
            request.setLastRunTime(curDate);
            request.setNextStartTime(new Date(curDate.getTime() + delay * 1000));
            
            response = gDashboardConfigWebDAO.saveOrUpdate(request);
        } catch (Exception e) {
            LOGGER.error(eMsg, e);
        }
        return response;
    }
        
    public void executeQuery(long getDashboardConfigWebPk){
//         LOGGER.info("Executing query with configwebPK id: " + getDashboardConfigWebPk);
        GDashboardConfigWeb request = gDashboardConfigWebDAO.getDashboardWebQuery(getDashboardConfigWebPk);
        String queryClob = null;
        try {
            queryClob = request.getQuery().getSubString(1, (int)request.getQuery().length());
        } catch (Exception e) {
            //TODOs Need to decide appropriate action in this case
            LOGGER.error("Error reading query clob for scheduled execution.", e);
        }
        
        LOGGER.debug("Query clob is " + queryClob);

        StringReader sr = new StringReader(queryClob);
        ObjectMapper objectMapper = new ObjectMapper();
        try {
            GDashboardConfigWebQuery q = objectMapper.readValue(sr, GDashboardConfigWebQuery.class);
            q.setColumns(q.getColumnList());

            for (Long columnId : q.getColumns()) {
                String column = queryDAO.getFieldById(columnId).getDbField();
                try {    
                    String query = formatQuery(q, column);
                    LOGGER.debug("Query formed :: \n" + query);
                    List<Object[]> response = gDashboardConfigWebDAO.executeQuery(query);
                    gDashboardConfigWebDAO.saveDashboardValue(request.getItemId(), column, response);
                    request.setLastRunTime(utilDAO.getDBCurrentDate());
                } catch (Exception e) {
                    LOGGER.warn("Exception parsing and executing query", e);                    
                }
            }
        } catch (IOException e) {
            LOGGER.warn("Exception parsing and executing query", e);
        }
    }
    
    private String formatQuery(GDashboardConfigWebQuery q, String dbColumn) throws JsonProcessingException {
        StringBuilder query = new StringBuilder(2048);
        String tableName = dbColumn.split("[.]")[0];
        String column = dbColumn.split("[.]")[1];
        
        QueryOptionsDTO queryOptions = dashboardService.processQuery(q.getQueryType(), new ObjectMapper().writeValueAsString(q));
        
        query.append("SELECT DISTINCT( ")
             .append("qb.").append(column)
             .append("), (SELECT COUNT(*) FROM ")
             .append(tableName)
             .append(" ");
        
        for ( String join : queryOptions.getJoins() ) {
            query.append(join);
            query.append("\n");
        }
        
        query.append(" WHERE BUSINESS_UNIT = qb.BUSINESS_UNIT ")
             .append(" AND qb.").append(column).append("=").append(column);        
        for ( String crit : queryOptions.getCriteria() ) {
            query.append(crit.replace(tableName, "qb"));
            query.append("\n");
        }
        
        query.append(" ) as total FROM ")
             .append(tableName)
             .append(" qb WHERE 1=1 ");
        
        for ( String crit : queryOptions.getCriteria() ) {
            query.append(crit.replace(tableName, "qb"));
            query.append("\n");
        }
        
        return query.toString();
    }
    
    public long calculateDelay(GDashboardConfigWeb request) {
    long delay = 0;

        switch (request.getScheduleType()) {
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
                switch (request.getScheduleInterval()) {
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
                        break;
                }
                break;
        }
        
        return delay;
    }
}
