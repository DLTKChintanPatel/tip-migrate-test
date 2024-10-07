// LINT_TAG 91D9B832B4025245A9F9CF2DF54F13195DC5798E72CC72BD66D06C459BF88F47
package com.tiptech.tipqaweb.aspect;

/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */


import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.Arrays;
import org.apache.commons.lang3.builder.ReflectionToStringBuilder;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.aspectj.lang.JoinPoint;
import org.aspectj.lang.ProceedingJoinPoint;
import org.aspectj.lang.annotation.AfterReturning;
import org.aspectj.lang.annotation.AfterThrowing;
import org.aspectj.lang.annotation.Around;
import org.aspectj.lang.annotation.Aspect;
import org.aspectj.lang.annotation.Before;
import org.aspectj.lang.annotation.Pointcut;
import org.springframework.stereotype.Component;


/**
 *
 * @author SriHarsha
 */
@Aspect
@Component(value = "ControllerAspect")
public class ControllerAspect {
    
    Logger log = LogManager.getLogger(this.getClass());
//    Logger log = LoggerFactory.getLogger(this.getClass());

	@Pointcut("within(@org.springframework.stereotype.Controller *)")
	public void controller() {
	}

	@Pointcut("execution(* *.*(..))")
	protected void allMethod() {
	}

	@Pointcut("execution(public * *(..))")
	protected void loggingPublicOperation() {
	}

	@Pointcut("execution(* *.*(..))")
	protected void loggingAllOperation() {
	}

	@Pointcut("within(org.learn.log..*)")
	private void logAnyFunctionWithinResource() {//NOPMD
	}
        
        //before -> Any resource annotated with @Controller annotation 
	//and all method and function taking HttpServletRequest as first parameter
	@Before("controller() && allMethod() && args(..,request)")
	public void logBefore(JoinPoint joinPoint, BaseDTO request) {

		log.debug("Entering in Method :  " + joinPoint.getSignature().getName());
		log.debug("Class Name :  " + joinPoint.getSignature().getDeclaringTypeName());
		log.debug("Arguments :  " + Arrays.toString(joinPoint.getArgs()));
		log.debug("Target class : " + joinPoint.getTarget().getClass().getName());

//		if (null != request) {
//			log.debug("Start Header Section of request ");
//			log.debug("Method Type : " + request.getMethod());
//			Enumeration headerNames = request.getHeaderNames();
//			while (headerNames.hasMoreElements()) {
//				String headerName = headerNames.nextElement();
//				String headerValue = request.getHeader(headerName);
//				log.debug("Header Name: " + headerName + " Header Value : " + headerValue);
//			}
//			log.debug("Request Path info :" + request.getServletPath());
//			log.debug("End Header Section of request ");
//		}
	}
         
        //After -> All method within resource annotated with @Controller annotation 
	// and return a  value
	@AfterReturning(pointcut = "controller() && allMethod()", returning = "result")
	public void logAfter(JoinPoint joinPoint, Object result) {
		String returnValue = this.getValue(result);
		log.debug("Method Return value : " + returnValue);
	}
        
        //After -> Any method within resource annotated with @Controller annotation 
	// throws an exception ...Log it
	@AfterThrowing(pointcut = "controller() && allMethod()", throwing = "exception")
	public void logAfterThrowing(JoinPoint joinPoint, Throwable exception) {
		log.error("An exception has been thrown in " + joinPoint.getSignature().getName() + " ()");
		log.error("Cause : " + exception.getCause());
	}
	//Around -> Any method within resource annotated with @Controller annotation 
	@Around("controller() && allMethod()")
	public Object logAround(ProceedingJoinPoint joinPoint) throws Throwable {
		
		long start = System.currentTimeMillis();
		try {
			String className = joinPoint.getSignature().getDeclaringTypeName();
			String methodName = joinPoint.getSignature().getName();
			Object result = joinPoint.proceed();
			long elapsedTime = System.currentTimeMillis() - start;
			log.debug("Method " + className + "." + methodName + " ()" + " execution time : "
					+ elapsedTime + " ms");
		
			return result;
		} catch (IllegalArgumentException e) {
			log.error("Illegal argument " + Arrays.toString(joinPoint.getArgs()) + " in "
					+ joinPoint.getSignature().getName() + "()");
			throw e;
		}
	}
	private String getValue(Object result) {
		String returnValue = null;
		if (null != result) {
			if (result.toString().endsWith("***" + Integer.toHexString(result.hashCode()))) {
				returnValue = ReflectionToStringBuilder.toString(result);
			} else {
				returnValue = result.toString();
			}
		}
		return returnValue;
	}
}
        
       
    
    
    
    
    
    
    
//        @AfterThrowing (pointcut = "execution(*  GtCustTransDAO.*(..))", throwing = "ex")
//    public void logAfterThrowingAllMethods(Exception ex) throws Throwable
//    {
//        System.out.println("****LoggingAspect.logAfterThrowingAllMethods() " + ex);
//    }
//
//	@Before("execution(public void saveOrUpdateOutTransactions(GtCustTrans gtCustTrans, boolean isNewRecord))")
//	public void getOutTransactionsadvice(){
//               
//		System.out.println("Executing Advice on saveorupdateouttransactions()");
//	}
//	
//	@Before("execution(* com.tiptech.tipqadatamodel.dao.GtCustTransDAO.*.get*())")
//	public void getAllAdvice(){
//		System.out.println("DAO class method get called");
//	}

    

