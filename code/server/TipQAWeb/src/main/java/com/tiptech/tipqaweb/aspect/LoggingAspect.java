// LINT_TAG 9253EB0DA5C39845314506D07D8E801891991EED016F76BE2C954514A505833E
package com.tiptech.tipqaweb.aspect;

import com.tiptech.tipqadatamodel.dao.GSetupDAO;
import com.tiptech.tipqadatamodel.domain.Correct;
import com.tiptech.tipqadatamodel.domain.GSetup;
import com.tiptech.tipqadatamodel.domain.GTransactLog;
import com.tiptech.tipqadatamodel.util.DateUtils;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import com.tiptech.tipqaservices.dto.CorrectiveActionResponseDTO;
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
    
    @Around("@annotation(com.tiptech.tipqadatamodel.aspect.LoggableCa)")
    public Object loggingControllerAdviceAroundLoggableCa(ProceedingJoinPoint joinPoint) throws Throwable {
        
        HttpServletRequest httpRequest = ((ServletRequestAttributes) RequestContextHolder
                .currentRequestAttributes())
                .getRequest();
        
        Object result = joinPoint.proceed(); //continue on the intercepted method
        
        GSetup gSetup = gSetupDAO.getGSetup();
        
        if (gSetup != null && ("T".equals(gSetup.getEnableExternalTransLogging()) && !StringUtils.isEmpty(userInfo.getRestrictSupplier()))) {
            
            CorrectiveActionResponseDTO caResultInfo = new CorrectiveActionResponseDTO();
            BeanUtils.copyProperties(caResultInfo, result);   
        
            Correct caInfo = caResultInfo.getCaResults();        
        
            GTransactLog transactLog = new GTransactLog();
            transactLog.setTransactDate(dateUtils.getDateTime());
            transactLog.setLoginId(userInfo.getLoginId());
            transactLog.setBusinessUnit(userInfo.getBusinessUnit());
            transactLog.setvNumber(caInfo.getCaSupplier());
            transactLog.setSiteCode(caInfo.getSiteCode());
            transactLog.setModuleType("CA");
            transactLog.setSequenceNumber(caInfo.getCasn());
            transactLog.setRevision(Long.toString(caInfo.getRevision()));
            transactLog.setEventType("Form View");
            transactLog.setConnectionIp(httpRequest.getRemoteAddr());
            transactLog.setOperation(joinPoint.getTarget().toString() + "." + joinPoint.getSignature().getName());
            
            //TODO - set export license info 
            
            transactLog.setUserType(StringUtils.isEmpty(userInfo.getRestrictSupplier()) ? "Internal" : "Supplier");
            
            if (!isNullorEmpty(caResultInfo.getMessage()) && caResultInfo.getMessage().length() > 0) {
                String request = ((joinPoint.getArgs().length > 0) ? joinPoint.getArgs()[0].toString() : "");
                String response = (Objects.isNull(result) ? "" : result.toString());
                Clob clob;
                clob = new javax.sql.rowset.serial.SerialClob(request.toCharArray());
                transactLog.setRequest(clob);
                clob = new javax.sql.rowset.serial.SerialClob(response.toCharArray());
                transactLog.setResponse(clob);
            }
            transactionLogService.processTransactionLog(transactLog);
        }
        return result;
    }
}
