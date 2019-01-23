/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.aspect;

import java.util.Arrays;
import org.aspectj.lang.ProceedingJoinPoint;
import org.aspectj.lang.annotation.Around;
import org.aspectj.lang.annotation.Aspect;

/**
 *
 * @author mob
 */

@Aspect
public class LoggingControllerAspect {
    
   @Around("execution(* com.tiptech.tipqaweb.controller.LoginController.sqmLogin(..))")
   public Object loggingControllerAdviceAround(ProceedingJoinPoint joinPoint) throws Throwable {
       
       Object result = null;
        
	System.out.println("####### loggingControllerAdviceAround() start #######");
	System.out.println("####### target method : " + joinPoint.getSignature().getName());
	System.out.println("####### target class : " + joinPoint.getTarget().toString());
	System.out.println("####### target arguments : " + Arrays.toString(joinPoint.getArgs()));
	System.out.println("####### target kind : " + joinPoint.getKind());
	System.out.println("####### target source location : " + joinPoint.getSourceLocation().toString());
	
        try {
            System.out.println("####### around before!");
            result = joinPoint.proceed(); //continue on the intercepted method
            
            com.tiptech.tipqaservices.dto.UserLoginResponseDTO userLoginResponseDTO = (com.tiptech.tipqaservices.dto.UserLoginResponseDTO) result;
            
            System.out.println("####### result of proceed from the method call = " + userLoginResponseDTO.toString());
            System.out.println("####### around after!");
        }
        catch(Throwable e) {
            System.out.println("####### after throwing");
        }

        System.out.println("####### after finally!");
		
	System.out.println("####### loggingControllerAdviceAround() end #######");
        return result;
        
   }

}
