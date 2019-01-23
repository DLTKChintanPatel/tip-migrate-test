/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.aspect;

import java.util.Arrays;
import org.aspectj.lang.JoinPoint;
import org.aspectj.lang.ProceedingJoinPoint;
import org.aspectj.lang.annotation.After;
import org.aspectj.lang.annotation.AfterReturning;
import org.aspectj.lang.annotation.AfterThrowing;
import org.aspectj.lang.annotation.Around;
import org.aspectj.lang.annotation.Aspect;
import org.aspectj.lang.annotation.Before;
import org.aspectj.lang.annotation.Pointcut;



/**
 *
 * @author mob
 */

@Aspect
public class LoggingDAOAspect {
    
//    @Before("execution(* com.tiptech.tipqadatamodel.dao.BusinessUnitDAO.getLoginAlias(..))")
//    public void loggingAdviceBefore() {
//        System.out.println("******");
//        System.out.println("Advice run-> loggingAdviceBefore called");
//        System.out.println("******");
//    }
    
//    @After("execution(* com.tiptech.tipqadatamodel.dao.BusinessUnitDAO.getLoginAlias(..))")
//    public void loggingAdviceAfter(JoinPoint joinPoint) {
//        System.out.println("Advice run-> loggingAdviceAfter called");
//        System.out.println("target : " + joinPoint.getSignature().getName());
//        System.out.println("******");
//    }
//
//    @AfterReturning(pointcut = "execution(* com.tiptech.tipqadatamodel.dao.BusinessUnitDAO.getLoginAlias(..))",
//                    returning = "result")
//    public void loggingAdviceAfter(JoinPoint joinPoint, Object result) {
//        System.out.println("Advice run-> loggingAdviceAfter called");
//        System.out.println("target : " + joinPoint.getSignature().getName());
//     	System.out.println("Method returned value is : " + result);
//        System.out.println("******");
//    }
//    
//   @AfterThrowing(pointcut = "execution(* com.tiptech.tipqadatamodel.dao.BusinessUnitDAO.getLoginAlias(..))",
//                  throwing= "error")
//    public void loggingAdviceAfterThrowing(JoinPoint joinPoint, Throwable error) {
//	System.out.println("loggingAdviceAfterThrowing() is called");
//	System.out.println("target : " + joinPoint.getSignature().getName());
//	System.out.println("Exception : " + error);
//	System.out.println("******");
//    }
//

   @Around("execution(* com.tiptech.tipqadatamodel.dao.BusinessUnitDAO.getLoginAlias(..))")
   public Object loggingDAOAdviceAround(ProceedingJoinPoint joinPoint) throws Throwable {
       
       Object result = null;
        
	System.out.println("******* loggingDAOAdviceAround() start ********");
	System.out.println("target method : " + joinPoint.getSignature().getName());
	System.out.println("target arguments : " + Arrays.toString(joinPoint.getArgs()));
		
	try {
            System.out.println("around before!");
            result = joinPoint.proceed(); //continue on the intercepted method
            System.out.println("result of proceed from the method call = " + result);
            System.out.println("around after!");
        }
        catch(Throwable e) {
            System.out.println("after throwing");
        }

        System.out.println("after finally!");
		
	System.out.println("****** loggingDAOAdviceAround() end ********");
        return result;
   }
   
    @Before("allMethodsPointcut()")
    public void allDaoMethodsAdvice() {
        System.out.println("****** allMethodsPointcut() begin ******");
        System.out.println("before executing DAO method");
        System.out.println("****** allMethodsPointcut() end ******");
    }

    //Pointcut to execute on all the methods of classes in a package
    @Pointcut("within(com.tiptech.tipqadatamodel.dao.AccessControlDAO.*)")
    public void allMethodsPointcut() {}

   
//   with @annotation	
//   @Around("@annotation(org.munish.SpringDemo.aspect.Loggable)")
//   public void anotherAroundAdvice(ProceedingJoinPoint joinPoint) throws Throwable {
//	System.out.println("******* anotherAroundAdvice() start ******* ");
//	System.out.println("target method : " + joinPoint.getSignature().getName());
//	System.out.println("target arguments : " + Arrays.toString(joinPoint.getArgs()));
//		
//        System.out.println("around before!");
//        joinPoint.proceed(); //continue on the intercepted method
//        System.out.println("around after!");
//
//	System.out.println("******* anotherAroundAdvice() end ******* ");
//   }

}
