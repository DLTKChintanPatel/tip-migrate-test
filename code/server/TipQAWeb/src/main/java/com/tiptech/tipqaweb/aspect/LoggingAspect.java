// LINT_TAG D2A8EFA04FD8C3868FCB664EAA907E76D132DB6E3F9931EAC8A5E6A91560BE8E
package com.tiptech.tipqaweb.aspect;

import com.tiptech.tipqadatamodel.dao.GSetupDAO;
import com.tiptech.tipqadatamodel.domain.Correct;
import com.tiptech.tipqadatamodel.domain.GSetup;
import com.tiptech.tipqadatamodel.domain.GTransactLog;
import com.tiptech.tipqadatamodel.domain.Nonconform;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqaservices.dto.CorrectiveActionResponseDTO;
import com.tiptech.tipqaservices.dto.NonconformanceDTO;
import com.tiptech.tipqaservices.service.TransactionLogService;
import com.tiptech.tipqaservices.service.UserInfo;
import java.sql.Clob;
import java.sql.Timestamp;
import java.util.Arrays;
import java.util.Objects;
import javax.servlet.http.HttpServletRequest;
import org.apache.commons.beanutils.BeanUtils;
import org.apache.commons.lang3.StringUtils;
import org.aspectj.lang.ProceedingJoinPoint;
import org.aspectj.lang.annotation.Around;
import org.aspectj.lang.annotation.Aspect;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.context.request.RequestContextHolder;
import org.springframework.web.context.request.ServletRequestAttributes;

@Aspect
public class LoggingAspect {
    
    @Autowired
    private UserInfo userInfo;
    
    @Autowired
    TransactionLogService transactionLogService;
    
    @Autowired
    private DateUtils dateUtils;
    
    @Autowired
    private GSetupDAO gSetupDAO;

    @Around("@annotation(com.tiptech.tipqadatamodel.aspect.Loggable)")
    public Object loggingControllerAdviceAroundLoggable(ProceedingJoinPoint joinPoint) throws Throwable {
        
        System.out.println("####### loggingControllerAdviceAroundLoggable() start ####### ");
        
        System.out.println("####### target method : " + joinPoint.getSignature().getName());
        System.out.println("####### target class : " + joinPoint.getTarget().toString());
        System.out.println("####### target arguments : " + Arrays.toString(joinPoint.getArgs()));
	
        long startTime = System.currentTimeMillis();
        Timestamp ts = new Timestamp(startTime);
        System.out.println("####### " + joinPoint.getSignature().getName() + " started at : "+ ts.toString());
        
        Object result = joinPoint.proceed(); //continue on the intercepted method
        
        long endTime = System.currentTimeMillis();
        Timestamp es = new Timestamp(endTime);
        System.out.println("####### " + joinPoint.getSignature().getName() + " ended at : "+ es.toString());
        System.out.println("####### " + joinPoint.getSignature().getName() + " Total time the request took is : "+ ((endTime-startTime)/1000) + " seconds");
        
        GSetup gSetup = gSetupDAO.getGSetup();
        
        if (gSetup != null && ("T".equals(gSetup.getEnableExternalTransLogging()) && !StringUtils.isEmpty(userInfo.getRestrictSupplier()))) {
            String request = ((joinPoint.getArgs().length > 0) ? joinPoint.getArgs()[0].toString() : "");
            String response = (Objects.isNull(result) ? "" : result.toString());
            GTransactLog transactLog = new GTransactLog();
            transactLog.setBusinessUnit(userInfo.getBusinessUnit());
            transactLog.setLoginId(userInfo.getLoginId());
            transactLog.setTransactDate(dateUtils.getDateTime());
            transactLog.setUserType(StringUtils.isEmpty(userInfo.getRestrictSupplier()) ? "Internal" : "Supplier");
            transactLog.setOperation(joinPoint.getTarget().toString() + "." + joinPoint.getSignature().getName());

            Clob clob;
            clob = new javax.sql.rowset.serial.SerialClob(request.toCharArray());
            transactLog.setRequest(clob);
            clob = new javax.sql.rowset.serial.SerialClob(response.toCharArray());
            transactLog.setResponse(clob);
            transactionLogService.processTransactionLog(transactLog);
        }
        return result;
    }
    
    @Around("@annotation(com.tiptech.tipqadatamodel.aspect.LoggableList)")
    public Object loggingControllerAdviceAroundLoggableList(ProceedingJoinPoint joinPoint) throws Throwable {
        
        HttpServletRequest httpRequest = ((ServletRequestAttributes) RequestContextHolder
                .currentRequestAttributes())
                .getRequest();
        
        Object result = joinPoint.proceed(); //continue on the intercepted method
        
        GSetup gSetup = gSetupDAO.getGSetup();
        
        if (gSetup != null && ("T".equals(gSetup.getEnableExternalTransLogging()) && !StringUtils.isEmpty(userInfo.getRestrictSupplier()))) {      
        
            GTransactLog transactLog = new GTransactLog();
            switch(joinPoint.getSignature().getName()) {
                case "queryCAList":
                    transactLog.setModuleType("CA");
                    break;
                default:
                    break;
            }
            transactLog.setTransactDate(dateUtils.getDateTime());
            transactLog.setLoginId(userInfo.getLoginId());
            transactLog.setBusinessUnit(userInfo.getBusinessUnit());
            transactLog.setEventType("Form View");
            transactLog.setForm("List");
            transactLog.setConnectionIp(httpRequest.getRemoteAddr());
            transactLog.setOperation(joinPoint.getTarget().toString() + "." + joinPoint.getSignature().getName());
            
            transactLog.setUserType(StringUtils.isEmpty(userInfo.getRestrictSupplier()) ? "Internal" : "Supplier");
            
            transactionLogService.processTransactionLog(transactLog);
        }
        return result;
    }
    
    @Around("@annotation(com.tiptech.tipqadatamodel.aspect.LoggableProcessScreen)")
    public Object loggingControllerAdviceAroundLoggableProcessScreen(ProceedingJoinPoint joinPoint) throws Throwable {
        
        HttpServletRequest httpRequest = ((ServletRequestAttributes) RequestContextHolder
                .currentRequestAttributes())
                .getRequest();
        
        Object result = joinPoint.proceed(); //continue on the intercepted method
        
        GSetup gSetup = gSetupDAO.getGSetup();
        
        if (gSetup != null && ("T".equals(gSetup.getEnableExternalTransLogging()) && !StringUtils.isEmpty(userInfo.getRestrictSupplier()))) {      
        
            GTransactLog transactLog = new GTransactLog();
            switch(joinPoint.getSignature().getName()) {
                case "getCA":
                    transactLog = populateCaData(transactLog, result);
                    break;
                case "getNcRecord":
                    transactLog = populateNcData(transactLog, result);
                    break;
                default:
                    break;    
            }
            transactLog.setTransactDate(dateUtils.getDateTime());
            transactLog.setLoginId(userInfo.getLoginId());
            transactLog.setBusinessUnit(userInfo.getBusinessUnit());
            transactLog.setEventType("Form View");
            transactLog.setConnectionIp(httpRequest.getRemoteAddr());
            transactLog.setOperation(joinPoint.getTarget().toString() + "." + joinPoint.getSignature().getName());
            
            transactLog.setUserType(StringUtils.isEmpty(userInfo.getRestrictSupplier()) ? "Internal" : "Supplier");
            
            transactionLogService.processTransactionLog(transactLog);
        }
        return result;
    }
    
    public GTransactLog populateCaData(GTransactLog logData, Object result) throws Throwable {
        
        CorrectiveActionResponseDTO caResultInfo = new CorrectiveActionResponseDTO();
        BeanUtils.copyProperties(caResultInfo, result);   
        
        Correct caInfo = caResultInfo.getCaResults(); 
        
        logData.setvNumber(caInfo.getCaSupplier());
        logData.setSiteCode(caInfo.getSiteCode());
        logData.setModuleType("CA");
        logData.setSequenceNumber(caInfo.getCasn());
        logData.setRevision(Long.toString(caInfo.getRevision()));
        
        //TODO - set export license info 
              
        return logData;
    }
    
    public GTransactLog populateNcData(GTransactLog logData, Object result) throws Throwable {
        
        NonconformanceDTO ncResultInfo = new NonconformanceDTO();
        BeanUtils.copyProperties(ncResultInfo, result);   
        
        Nonconform ncInfo = ncResultInfo.getNcRecord();
        
        logData.setvNumber(ncInfo.getNcSupplier());
        logData.setSiteCode(ncInfo.getSiteCode());
        logData.setModuleType("NC");
        logData.setSequenceNumber(ncInfo.getNcsn());
        logData.setRevision(Long.toString(ncInfo.getRevision()));
        
        //TODO - set export license info 
        
        return logData;
    }
}
