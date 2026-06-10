// LINT_TAG 661CF9F022F1253E98F71F66BDC7EF53E191EF121346B4A5E829AEBC8304EC3B
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.ScheduledExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.TimeUnit;
import jakarta.annotation.PreDestroy;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;
/**
 *
 * @author jmc
 */
@Service(value = "ScheduledTaskExecutorService")
@Scope("singleton")
public class ScheduledTaskExecutorService {
    
    private static volatile ScheduledExecutorService executor;

    public static ScheduledExecutorService getInstance(){
        if(executor == null) {
            synchronized (ScheduledTaskExecutorService.class) {
                if(executor == null) {
                    System.out.println("ScheduledExecutor Service instantiated");
                    executor = Executors.newScheduledThreadPool(25);
                }
            }
        }
        return executor;
    }
    
    public static void stop(ScheduledExecutorService executor) {
        try {
            executor.shutdown();
            executor.awaitTermination(60, TimeUnit.SECONDS);
        }
        catch (InterruptedException e) {
            System.err.println("termination interrupted");
        }
        finally {
            if (!executor.isTerminated()) {
                System.err.println("killing non-finished tasks");
            }
            executor.shutdownNow();
        }
    }
    
    public static void sleep(int seconds) {
        try {
            TimeUnit.SECONDS.sleep(seconds);
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
            throw new IllegalStateException(e);
        }
    }
    
    @PreDestroy
    public void destroy() {
        ExecutorService executor = getInstance();
        executor.shutdownNow();
    }
    
}
