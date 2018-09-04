// LINT_TAG 17BFE0A3B29438AA793B79FBD9714148A6FB98D87842B0C63DC8B45F918F59E0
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
import javax.annotation.PreDestroy;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;
/**
 *
 * @author jmc
 */
@Service(value = "ScheduledTaskExecutorService")
@Scope("singleton")
public class ScheduledTaskExecutorService {
    
    private static ScheduledExecutorService executor = Executors.newScheduledThreadPool(20);
    
    public static ScheduledExecutorService getInstance(){
        System.out.println("ScheduledExecutor Service instance returned");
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
            throw new IllegalStateException(e);
        }
    }
    
    @PreDestroy
    public void destroy() {
        ExecutorService executor = getInstance();
        executor.shutdownNow();
    }
    
}
