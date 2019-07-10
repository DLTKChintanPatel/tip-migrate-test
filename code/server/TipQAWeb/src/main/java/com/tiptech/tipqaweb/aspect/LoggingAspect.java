// LINT_TAG E50F7B03EDEC5E9F01D785AC89B7BA850E9E07F085C41B7CECAB86D1C2B1F49F
package com.tiptech.tipqaweb.aspect;

import com.tiptech.tipqadatamodel.dao.GSetupDAO;
import com.tiptech.tipqadatamodel.domain.GSetup;
import com.tiptech.tipqadatamodel.domain.GTransactLog;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqaservices.service.TransactionLogService;
import com.tiptech.tipqaservices.service.UserInfo;
import java.sql.Clob;
import java.sql.Timestamp;
import java.util.Arrays;
import java.util.Objects;
import org.apache.commons.lang3.StringUtils;
import org.aspectj.lang.ProceedingJoinPoint;
import org.aspectj.lang.annotation.Around;
import org.aspectj.lang.annotation.Aspect;
import org.springframework.beans.factory.annotation.Autowired;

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
}
