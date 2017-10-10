/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import java.util.concurrent.Callable;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

/**
 *
 * @author Niraj
 */
@Service(value = "SrAgentService")
public class SrAgentService {
    
    @Autowired
    ThreadExecutorService executorService;
    
    
   /** call startCron() from any controller to start the background processing **/
    
    public void startCron(String data){

/**     Get the instance of already created executor service   **/
        ExecutorService executor = executorService.getInstance();
        for (int i = 0; i < 50; i++) {  
//            Runnable worker = new WorkerThread("" + i);  
//            executor.execute(worker);//calling execute method of ExecutorService 

  /**     Executor service can accept runnable or callable, in this case I am using callable    **/
            Callable<String> callable = new SrThreadService(data);
            executor.submit(callable);
          }
        
  /**  If we call shutdown on executor service, then executor service will not accept new task **/
      
//        executor.shutdown();
//        while (!executor.isTerminated()) {  
//        }  

        System.out.println(data + " tasks submited");
        
    }
}
