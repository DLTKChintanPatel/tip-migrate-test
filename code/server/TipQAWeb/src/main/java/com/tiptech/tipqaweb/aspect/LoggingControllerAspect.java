// LINT_TAG A1468DF196F594CB7BCE8604B85E1645093A7D8DE26A50EF135F875661A7A4A6
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.aspect;

import com.tiptech.tipqaservices.service.UserInfo;
import java.util.Arrays;
import org.aspectj.lang.ProceedingJoinPoint;
import org.aspectj.lang.annotation.Around;
import org.aspectj.lang.annotation.Aspect;
import org.springframework.beans.factory.annotation.Autowired;

/**
 *
 * @author mob
 */

@Aspect
public class LoggingControllerAspect {
    
    @Autowired
    private UserInfo userInfo;
    
    @Around("@annotation(com.tiptech.tipqaweb.aspect.Loggable)")
    public void loggingControllerAdviceAroundLoggable(ProceedingJoinPoint joinPoint) throws Throwable {
         //@RequestMapping(value="/some/path", method=RequestMethod.POST)
        System.out.println("####### loggingControllerAdviceAroundLoggable() start ####### ");
        
        System.out.println("####### target method : " + joinPoint.getSignature().getName());
        System.out.println("####### target class : " + joinPoint.getTarget().toString());
        System.out.println("####### target arguments : " + Arrays.toString(joinPoint.getArgs()));
		
        System.out.println("####### around before!");
        joinPoint.proceed(); //continue on the intercepted method
        System.out.println("####### around after!");
        System.out.println("####### LoginId = " + userInfo.getLoginId());
        System.out.println("####### loggingControllerAdviceAroundLoggable() end ####### ");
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
//            
//            com.tiptech.tipqaservices.dto.UserLoginResponseDTO userLoginResponseDTO = (com.tiptech.tipqaservices.dto.UserLoginResponseDTO) result;
//            
//            //STATIC METHOD WHERE YOU WILL PASS REQUEST AND RESPONSE DTO  -BASEDTO
//            /**
//             * Public static void AspectUtils.LogAspectRecordsToDB (BaseDTO requestDTO, BaseDTO, responseDTO) throws Exception
//             * //DataModel project
//             * 
//             * PK that connects both Base and ResponseDTO
//             * Request Response Date Time
//             * User ID
//             * Business Unit
//             * Type -> Value should indicate if this row was a request or a response
//             * OPERATION
//             * User Type --> Supplier vs Internal
//             * 
//             * 01/23  Action Items:
//             * Naveen : To create a static method in DataModel project with the signature as above and call it from this example class. That method will just SYSOUT the request and response
//             * Munish : 
//             *  1) Create table design where these would be stored and ensure Monte inserts in today afternoon's build
//             *  2) For SQM access, Please identify the dataservice URL mapping for Audit Management
//             * 
//             */
//            
//            ;
//            
//            System.out.println("####### LoginId = " + userInfo.getLoginId());
//            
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
