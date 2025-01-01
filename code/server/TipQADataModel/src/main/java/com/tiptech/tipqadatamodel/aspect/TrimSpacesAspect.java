package com.tiptech.tipqadatamodel.aspect;

import com.tiptech.tipqadatamodel.util.TrimSpacesUtil;
import org.aspectj.lang.ProceedingJoinPoint;
import org.aspectj.lang.annotation.Around;
import org.aspectj.lang.annotation.Aspect;
import org.aspectj.lang.annotation.Before;
import org.aspectj.lang.annotation.Pointcut;
import org.hibernate.Session;
import org.springframework.stereotype.Component;

@Aspect
@Component
public class TrimSpacesAspect {
    @Pointcut("within(com.tiptech.tipqadatamodel.dao..*)")
    public void inDaoPackage() {}

    @Pointcut("execution(* save*(..)) || execution(* update*(..)) || " +
            "execution(* persist*(..)) || execution(* merge*(..))")
    public void saveOperations() {}

    @Around("inDaoPackage() && saveOperations()")
    public Object aroundSaveOperation(ProceedingJoinPoint joinPoint) throws Throwable {
        Object[] args = joinPoint.getArgs();
        if (args != null) {
            // Process all arguments that might be entities
            for (Object arg : args) {
                if (arg != null && !arg.getClass().getName().startsWith("java.")) {
                    Object entity = args[0];
                    TrimSpacesUtil.trimAnnotatedFields(entity);
                }
            }
        }
        return joinPoint.proceed();
    }
}

