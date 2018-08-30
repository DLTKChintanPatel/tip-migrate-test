// LINT_TAG 7069746F27947D5B1CA3508940469A871D837A05E1BD197378E0447081510CE8
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;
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
        //TODO implement
    }
    
}
