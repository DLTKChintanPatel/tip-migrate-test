// LINT_TAG 3AFA408C6DE7B71840612A558699ABD9C8EF85CF1F74325358415E8BB016C55E
package com.tiptech.tipqaweb.aspect;

import com.tiptech.tipqadatamodel.domain.GSetup;
import com.tiptech.tipqadatamodel.domain.GTransactLog;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqaservices.service.TransactionLogService;
import com.tiptech.tipqaservices.service.UserInfo;
import java.sql.Clob;
import java.sql.Timestamp;
import java.util.Arrays;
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
    private GSetup gSetup;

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
        
        if (gSetup != null && "T".equals(gSetup.getEnableTransactionLogging())) {
            String request = ((joinPoint.getArgs().length > 0) ? joinPoint.getArgs()[0].toString() : "");
            String response = result.toString();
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
