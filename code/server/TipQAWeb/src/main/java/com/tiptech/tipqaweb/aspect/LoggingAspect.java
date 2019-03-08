// LINT_TAG 6DCB3EC81B40A475A01B696CF875C97C2E73E6E2B1E6D5E0AB2FB0C941AF1FEF
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.aspect;

import com.tiptech.tipqadatamodel.domain.GTransactLog;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqaservices.service.TransactionLogService;
import com.tiptech.tipqaservices.service.UserInfo;
import java.sql.Clob;
import java.util.Arrays;
import org.apache.maven.shared.utils.StringUtils;
import org.aspectj.lang.ProceedingJoinPoint;
//import org.aspectj.lang.annotation.Around;
import org.aspectj.lang.annotation.Aspect;
import org.springframework.beans.factory.annotation.Autowired;

/**
 *
 * @author mob
 */

@Aspect
public class LoggingAspect {
    
    @Autowired
    private UserInfo userInfo;
    
    @Autowired
    TransactionLogService transactionLogService;
    
    @Autowired
    private DateUtils dateUtils;

    //Disabled the logging for now until we fix the displaying of the log in the
    // UI in AccessControl>Admin/General>TransactionLog after BO release
    //@Around("@annotation(com.tiptech.tipqaweb.aspect.Loggable)")
    public Object loggingControllerAdviceAroundLoggable(ProceedingJoinPoint joinPoint) throws Throwable {
        System.out.println("####### loggingControllerAdviceAroundLoggable() start ####### ");
        
        System.out.println("####### target method : " + joinPoint.getSignature().getName());
        System.out.println("####### target class : " + joinPoint.getTarget().toString());
        System.out.println("####### target arguments : " + Arrays.toString(joinPoint.getArgs()));
		
        System.out.println("####### around before!");
        Object result = joinPoint.proceed(); //continue on the intercepted method
        System.out.println("####### around after!");
        
        String request = ((joinPoint.getArgs().length > 0) ? joinPoint.getArgs()[0].toString() : "");
        String response = result.toString();
        GTransactLog transactLog = new GTransactLog();
        transactLog.setBusinessUnit(userInfo.getBusinessUnit());
        transactLog.setLoginId(userInfo.getLoginId());
        transactLog.setTransactDate(dateUtils.getDateTime());
        transactLog.setUserType(StringUtils.isNotEmpty(userInfo.getRestrictSupplier()) ? "Supplier" : "Internal");
        transactLog.setOperation(joinPoint.getTarget().toString() + "." + joinPoint.getSignature().getName());
        
        Clob clob; 
        clob = new javax.sql.rowset.serial.SerialClob(request.toCharArray());
        transactLog.setRequest(clob);
        clob = new javax.sql.rowset.serial.SerialClob(response.toCharArray());
        transactLog.setResponse(clob);
        transactionLogService.processTransactionLog(transactLog);

        System.out.println("####### LoginId = " + userInfo.getLoginId());
        System.out.println("####### loggingControllerAdviceAroundLoggable() end ####### ");
        
        return result;
    }
   
   
    
//    @Around("execution(* com.tiptech.tipqaweb.controller.LoginController.sqmLogin(..))")
//    public Object loggingControllerAdviceAround(ProceedingJoinPoint joinPoint) throws Throwable {
//       
//       Object result = null;
//        
//	System.out.println("####### loggingControllerAdviceAround() start #######");
//	System.out.println("####### target method : " + joinPoint.getSignature().getName());
//	System.out.println("####### target class : " + joinPoint.getTarget().toString());
//	System.out.println("####### target arguments : " + Arrays.toString(joinPoint.getArgs()));
//	System.out.println("####### target kind : " + joinPoint.getKind());
//	System.out.println("####### target source location : " + joinPoint.getSourceLocation().toString());
//	
//        try {
//            System.out.println("####### around before!");
//            result = joinPoint.proceed(); //continue on the intercepted method
//            com.tiptech.tipqaservices.dto.UserLoginResponseDTO userLoginResponseDTO = (com.tiptech.tipqaservices.dto.UserLoginResponseDTO) result;
//            System.out.println("####### LoginId = " + userInfo.getLoginId());
//            System.out.println("####### result of proceed from the method call = " + userLoginResponseDTO.toString());
//            System.out.println("####### around after!");
//        }
//        catch(Throwable e) {
//            System.out.println("####### after throwing");
//        }
//
//        System.out.println("####### after finally!");
//		
//	System.out.println("####### loggingControllerAdviceAround() end #######");
//        return result;
//        
//   }

   
}
