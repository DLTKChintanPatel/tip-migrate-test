/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.PropertyNamingStrategy;
import com.fasterxml.jackson.databind.cfg.MapperConfig;
import com.fasterxml.jackson.databind.introspect.AnnotatedMethod;
import static com.sun.corba.se.spi.presentation.rmi.StubAdapter.request;
import com.tiptech.tipqadatamodel.dao.SupplierPerformanceCronDAO;
import com.tiptech.tipqadatamodel.domain.SupplierMonthlyResultOptions;
import com.tiptech.tipqadatamodel.dto.SupplierPerformanceRequestDTO;
import com.tiptech.tipqadatamodel.dto.SupplierPerformanceResponseDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.EnumTypes.SUPPLIER_PERFORMANCE_BY_MONTH_TYPE;
import com.tiptech.tipqadatamodel.util.StringHelper;
import static com.tiptech.tipqaservices.service.SupplierPerformanceCronService.logger;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.concurrent.Callable;
import java.util.concurrent.CompletableFuture;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.ScheduledExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.Future;
import java.util.concurrent.FutureTask;
import java.util.concurrent.TimeUnit;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

/**
 *
 * @author jmc
 */
@Service(value = "SupplierRatingAgentService")
public class SupplierRatingAgentService {
    
    @Autowired
    ThreadExecutorService executorService;
    
    @Autowired
    ScheduledTaskExecutorService scheduledTaskExecutorService;
    
    @Autowired
    SupplierPerformanceCronDAO supplierPerformanceCronDAO;
     
    @Autowired
    SupplierRatingCallable supplierRatingCallable;
    
    
   /** call startCron() from any controller to start the background processing **/
    
    public void startCron(SupplierPerformanceRequestDTO data) throws Exception{

/**     Get the instance of already created executor service   **/
        ExecutorService executor = executorService.getInstance();

  /**     Executor service can accept runnable or callable, in this case I am using callable    **/
//        ratingConfig = "{\"TSRMnthRsltOptions.Data\":{\"CalcTypeSet\":\"[ctVendor,ctPartNumber]\",\"SupplierNum\":\"MBUVENDOR\",\"PartNum\":\"11111\",\"CommCode\":\"\",\"PrintGrp\":\"\",\"MM\":\"01\",\"YYYY\":\"2015\",\"EndMM\":\"02\",\"EndYYYY\":\"2015\",\n" +
//                        "\"RatingType\":\"ALL\",\"DateGreater\":\"1899-12-30\",\"DateLess\":\"1899-12-30\",\"MonthBtns\":\"trbRange\",\"WhatIf\":false,\"SRCategory\":\"\",\"SRCategory_Partnbr\":\"DEFAULT\",\"SRCategory_CommRef\":\"DEFAULT\",\n" +
//                        "\"SiteLevelRating\":false,\"SiteCode\":\"\",\"IncludeChildSuppliers\":false,\"ScheduleInterval\":\"\",\"ScheduleType\":\"\",\"LogFileSize\":1,\"AdminLoginId\":\"mob\",\"ErrorLoggingName\":\"Warnings\"}}";

        List<Future<SupplierPerformanceResponseDTO>> futures = new ArrayList<Future<SupplierPerformanceResponseDTO>>(10);
        
        SupplierMonthlyResultOptions supplierMonthlyResultOptions = getSuppliersRatingConfig(data);        
        processOverrides( supplierMonthlyResultOptions, data);
          
        supplierMonthlyResultOptions.supplierMonthlyResultConfig.monthBtns = "R";
        String year = null;
        String month = null;
        Callable<SupplierPerformanceResponseDTO> callable;
                
            if ((EnumTypes.SUPPLIER_PERFORMANCE_BY_MONTH_TYPE.RANGE.equals(supplierMonthlyResultOptions.supplierMonthlyResultConfig.monthBtns)) ||
                   ("R".equals(supplierMonthlyResultOptions.supplierMonthlyResultConfig.monthBtns))){

                SimpleDateFormat dateFormat = new SimpleDateFormat("yyyy-MM-dd");
                String beginDateString = String.format("%4s-%2s-%2d", data.getRatingYear(),data.getRatingMonth(),01);
                String endDateString = String.format("%4s-%2s-%2d", data.getRatingEndYear(),data.getRatingEndMonth(),01);
                Date beginDate = dateFormat.parse(beginDateString);
                Date endDate = dateFormat.parse(endDateString);
    
                Date nextDate = beginDate;
                while (nextDate.compareTo(endDate) < 0 ) {
                    nextDate = DateUtils.addOrSubtractMonths(nextDate, 1);
                    year = String.format("%04d", DateUtils.getYearFromDate(nextDate));
                    month = String.format("%02d", DateUtils.getMonthFromDate(nextDate));
                    data.setRatingMonth(month);
                    data.setRatingYear(year);
                    supplierRatingCallable.setSupplierPerformanceRequestDTO(new SupplierPerformanceRequestDTO(
                                                                            data.getAgentType(), 
                                                                            data.getBusinessUnit(), 
                                                                            data.getSupplier(), 
                                                                            data.getPartNumber(), 
                                                                            data.getCommodityCode(), 
                                                                            month, 
                                                                            year, 
                                                                            data.getDebugMode(), 
                                                                            data.getSiteCode()));
                    callable = supplierRatingCallable;
                    futures.add(executor.submit(callable));                    
                }
            
            } else if ((SUPPLIER_PERFORMANCE_BY_MONTH_TYPE.PREVIOUS.equals(supplierMonthlyResultOptions.supplierMonthlyResultConfig.monthBtns)) ||
                      ("P".equals(supplierMonthlyResultOptions.supplierMonthlyResultConfig.monthBtns))){
                
                Date lastMonth = DateUtils.getPreviousMonthYear(new Date());
                year = String.format("%04d", DateUtils.getYearFromDate(lastMonth));
                month = String.format("%02d", DateUtils.getMonthFromDate(lastMonth));
                data.setRatingMonth(month);
                data.setRatingYear(year);

                supplierRatingCallable.setSupplierPerformanceRequestDTO(data);
                callable = supplierRatingCallable;
                    
                futures.add(executor.submit(callable));                    
                                    
                
            } else if ((SUPPLIER_PERFORMANCE_BY_MONTH_TYPE.SPECIFIC.equals(supplierMonthlyResultOptions.supplierMonthlyResultConfig.monthBtns))||
                      ("S".equals(supplierMonthlyResultOptions.supplierMonthlyResultConfig.monthBtns))){
                
                supplierRatingCallable.setSupplierPerformanceRequestDTO(data);
                callable = supplierRatingCallable;
                    
                futures.add(executor.submit(callable));                    
                
            } else {
                String errorMessage = "Invalid MONTH TYPE" + supplierMonthlyResultOptions.supplierMonthlyResultConfig.monthBtns;
                logger.error(errorMessage);
                throw new Exception(errorMessage);
            }

            try{    
                
                for(Future<SupplierPerformanceResponseDTO> future : futures){
                  SupplierPerformanceResponseDTO result = future.get();
                  logger.info(result);
                }
//               executor.shutdown();
//                if(executor.awaitTermination(10, TimeUnit.SECONDS)) {
//                  System.out.println("tasks completed");
//                }else{
//                  System.out.println("Executor is shutdown now");
//                }
            } catch( Exception ex ){
                SupplierPerformanceResponseDTO response = new SupplierPerformanceResponseDTO();
                response.setMessage("Service failed due to unexpected exception.");
                //return response;
            }
        
        }

    public void startScheduled(SupplierPerformanceRequestDTO data) throws Exception{

        ScheduledExecutorService executor = scheduledTaskExecutorService.getInstance();
        Map<Future<SupplierPerformanceResponseDTO>, Callable<SupplierPerformanceResponseDTO>> scheduledMap = new HashMap<>();
   
/**     Executor service can accept runnable or callable, in this case I am using callable    **/
//        ratingConfig = "{\"TSRMnthRsltOptions.Data\":{\"CalcTypeSet\":\"[ctVendor,ctPartNumber]\",\"SupplierNum\":\"MBUVENDOR\",\"PartNum\":\"11111\",\"CommCode\":\"\",\"PrintGrp\":\"\",\"MM\":\"01\",\"YYYY\":\"2015\",\"EndMM\":\"02\",\"EndYYYY\":\"2015\",\n" +
//                        "\"RatingType\":\"ALL\",\"DateGreater\":\"1899-12-30\",\"DateLess\":\"1899-12-30\",\"MonthBtns\":\"trbRange\",\"WhatIf\":false,\"SRCategory\":\"\",\"SRCategory_Partnbr\":\"DEFAULT\",\"SRCategory_CommRef\":\"DEFAULT\",\n" +
//                        "\"SiteLevelRating\":false,\"SiteCode\":\"\",\"IncludeChildSuppliers\":false,\"ScheduleInterval\":\"\",\"ScheduleType\":\"\",\"LogFileSize\":1,\"AdminLoginId\":\"mob\",\"ErrorLoggingName\":\"Warnings\"}}";

        List<Future<SupplierPerformanceResponseDTO>> futures = new ArrayList<Future<SupplierPerformanceResponseDTO>>(10);
        
        SupplierMonthlyResultOptions supplierMonthlyResultOptions = getSuppliersRatingConfig(data);
        
        String scheduleInterval = (StringHelper.isNullorEmpty(supplierMonthlyResultOptions.supplierMonthlyResultConfig.scheduleInterval)?"1":supplierMonthlyResultOptions.supplierMonthlyResultConfig.scheduleInterval);
        int interval = Integer.parseInt(scheduleInterval);
        String scheduleType = (StringHelper.isNullorEmpty(supplierMonthlyResultOptions.supplierMonthlyResultConfig.scheduleType)?"MINUTES":supplierMonthlyResultOptions.supplierMonthlyResultConfig.scheduleType);
        TimeUnit type = this.convertScheduleType(scheduleType);
        
        processOverrides( supplierMonthlyResultOptions, data);
        supplierMonthlyResultOptions.supplierMonthlyResultConfig.monthBtns = "R";
            String year = null;
            String month = null;
            Callable<SupplierPerformanceResponseDTO> callable;
                
                if ((EnumTypes.SUPPLIER_PERFORMANCE_BY_MONTH_TYPE.RANGE.equals(supplierMonthlyResultOptions.supplierMonthlyResultConfig.monthBtns)) ||
                   ("R".equals(supplierMonthlyResultOptions.supplierMonthlyResultConfig.monthBtns))){

                SimpleDateFormat dateFormat = new SimpleDateFormat("yyyy-MM-dd");
                String beginDateString = String.format("%4s-%2s-%2d", data.getRatingYear(),data.getRatingMonth(),01);
                String endDateString = String.format("%4s-%2s-%2d", data.getRatingEndYear(),data.getRatingEndMonth(),01);
                Date beginDate = dateFormat.parse(beginDateString);
                Date endDate = dateFormat.parse(endDateString);

                Date nextDate = beginDate;
                while (nextDate.compareTo(endDate) < 0 ) {
                    nextDate = DateUtils.addOrSubtractMonths(nextDate, 1);
                    year = String.format("%04d", DateUtils.getYearFromDate(nextDate));
                    month = String.format("%02d", DateUtils.getMonthFromDate(nextDate));
                    data.setRatingMonth(month);
                    data.setRatingYear(year);
                    logger.info(data);
                    //supplierRatingCallable.setSupplierPerformanceRequestDTO(data);
                    supplierRatingCallable.setSupplierPerformanceRequestDTO(new SupplierPerformanceRequestDTO(
                                                                            data.getAgentType(), 
                                                                            data.getBusinessUnit(), 
                                                                            data.getSupplier(), 
                                                                            data.getPartNumber(), 
                                                                            data.getCommodityCode(), 
                                                                            month, 
                                                                            year, 
                                                                            data.getDebugMode(), 
                                                                            data.getSiteCode()));
                    callable = supplierRatingCallable;            
                    executor.schedule(callable, interval, type);
                }
            
            } else if ((SUPPLIER_PERFORMANCE_BY_MONTH_TYPE.PREVIOUS.equals(supplierMonthlyResultOptions.supplierMonthlyResultConfig.monthBtns)) ||
                      ("P".equals(supplierMonthlyResultOptions.supplierMonthlyResultConfig.monthBtns))){
                
                Date lastMonth = DateUtils.getPreviousMonthYear(new Date());
                year = String.format("%04d", DateUtils.getYearFromDate(lastMonth));
                month = String.format("%02d", DateUtils.getMonthFromDate(lastMonth));
                data.setRatingMonth(month);
                data.setRatingYear(year);

                supplierRatingCallable.setSupplierPerformanceRequestDTO(data);
                callable = supplierRatingCallable;
                executor.schedule(callable, interval, type);
                
            } else if ((SUPPLIER_PERFORMANCE_BY_MONTH_TYPE.SPECIFIC.equals(supplierMonthlyResultOptions.supplierMonthlyResultConfig.monthBtns))||
                      ("S".equals(supplierMonthlyResultOptions.supplierMonthlyResultConfig.monthBtns))){
                
                supplierRatingCallable.setSupplierPerformanceRequestDTO(data);
                callable = supplierRatingCallable;
                executor.schedule(callable, interval, type);
                
            } else {
                String errorMessage = "Invalid MONTH TYPE" + supplierMonthlyResultOptions.supplierMonthlyResultConfig.monthBtns;
                logger.error(errorMessage);
                throw new Exception(errorMessage);
            }
            
            try{
                              
//                for(Future<SupplierPerformanceResponseDTO> future : futures){
//                  SupplierPerformanceResponseDTO result = future.get();
//                  logger.info(result);
//                }
//                executor.shutdown();
//                if(executor.awaitTermination(10, TimeUnit.SECONDS)) {
//                  System.out.println("tasks completed");
//                }else{
//                  System.out.println("Executor is shutdown now");
//                }

            } catch( Exception ex ){
                SupplierPerformanceResponseDTO response = new SupplierPerformanceResponseDTO();
                response.setMessage("Service failed due to unexpected exception.");
                //return response;
            }
        }
    
private void processOverrides( SupplierMonthlyResultOptions supplierMonthlyResultOptions, SupplierPerformanceRequestDTO request) {
            if (!StringHelper.isNullorEmpty(supplierMonthlyResultOptions.supplierMonthlyResultConfig.supplierNum))
                request.setSupplier(supplierMonthlyResultOptions.supplierMonthlyResultConfig.supplierNum);
            if (!StringHelper.isNullorEmpty(supplierMonthlyResultOptions.supplierMonthlyResultConfig.partNum))
                request.setPartNumber(supplierMonthlyResultOptions.supplierMonthlyResultConfig.partNum);
            if (!StringHelper.isNullorEmpty(supplierMonthlyResultOptions.supplierMonthlyResultConfig.commCode))
                request.setCommodityCode(supplierMonthlyResultOptions.supplierMonthlyResultConfig.commCode);
            if (!StringHelper.isNullorEmpty(supplierMonthlyResultOptions.supplierMonthlyResultConfig.printGrp))
                request.setPrintGroup(supplierMonthlyResultOptions.supplierMonthlyResultConfig.printGrp);
            if (!StringHelper.isNullorEmpty(supplierMonthlyResultOptions.supplierMonthlyResultConfig.mm))
                request.setRatingMonth(supplierMonthlyResultOptions.supplierMonthlyResultConfig.mm);
            if (!StringHelper.isNullorEmpty(supplierMonthlyResultOptions.supplierMonthlyResultConfig.yyyy))
                request.setRatingYear(supplierMonthlyResultOptions.supplierMonthlyResultConfig.yyyy);
            if (!StringHelper.isNullorEmpty(supplierMonthlyResultOptions.supplierMonthlyResultConfig.endMM))
                request.setRatingEndMonth(supplierMonthlyResultOptions.supplierMonthlyResultConfig.endMM);
            if (!StringHelper.isNullorEmpty(supplierMonthlyResultOptions.supplierMonthlyResultConfig.endYYYY))
                request.setRatingEndYear(supplierMonthlyResultOptions.supplierMonthlyResultConfig.endYYYY);
            if (!StringHelper.isNullorEmpty(supplierMonthlyResultOptions.supplierMonthlyResultConfig.srCategory_commRef))
                request.setSrCategoryCommodity(supplierMonthlyResultOptions.supplierMonthlyResultConfig.srCategory_commRef);
            if (!StringHelper.isNullorEmpty(supplierMonthlyResultOptions.supplierMonthlyResultConfig.srCategory_partNumber))
                request.setSrCategoryPartNumber(supplierMonthlyResultOptions.supplierMonthlyResultConfig.srCategory_partNumber);
            if (!StringHelper.isNullorEmpty(supplierMonthlyResultOptions.supplierMonthlyResultConfig.siteCode))
                request.setSiteCode(supplierMonthlyResultOptions.supplierMonthlyResultConfig.siteCode);
            
            //request.setSrCategoryCommodity(supplierMonthlyResultOptions.supplierMonthlyResultConfig.includeChildSuppliers);
            if ("ALL".equalsIgnoreCase(supplierMonthlyResultOptions.supplierMonthlyResultConfig.ratingType)){
                request.setRatingByCommodityCode(Boolean.TRUE);
                request.setRatingByPartNumber(Boolean.TRUE);
                request.setRatingBySupplier(Boolean.TRUE);
            }
    }

 private SupplierMonthlyResultOptions getSuppliersRatingConfig( SupplierPerformanceRequestDTO data) throws Exception {
        String ratingConfig = supplierPerformanceCronDAO.getSuppliersRatingConfig(data);

        SupplierMonthlyResultOptions supplierMonthlyResultOptions = null;
        
        if (!StringHelper.isNullorEmpty(ratingConfig)) {
            ObjectMapper mapper = new ObjectMapper();
            mapper.setPropertyNamingStrategy(new PropertyNamingStrategy.PascalCaseStrategy() {
                @Override
                public String nameForGetterMethod(final MapperConfig<?> config, final AnnotatedMethod method, final String defaultName) {
                    final JsonProperty annotation = method.getAnnotation(JsonProperty.class);
                    if (annotation != null) {
                        return annotation.value();
                    }
                    return super.nameForGetterMethod(config, method, defaultName);
                }
            });
            supplierMonthlyResultOptions = mapper.readValue(ratingConfig, SupplierMonthlyResultOptions.class);    
        }
        return supplierMonthlyResultOptions;
    }
 
    private TimeUnit convertScheduleType( String scheduleType ) {
    
        if ("MINUTES".equalsIgnoreCase(scheduleType))
            return TimeUnit.MINUTES;
        else if ("HOURS".equalsIgnoreCase(scheduleType))
            return TimeUnit.HOURS;
        else if ("DAYS".equalsIgnoreCase(scheduleType))
            return TimeUnit.DAYS;
        else
            return TimeUnit.MINUTES;
    }
 
}