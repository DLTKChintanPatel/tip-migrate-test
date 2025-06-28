/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import java.util.concurrent.Callable;
import org.springframework.stereotype.Service;

/**
 *
 * @author Niraj
 */
@Service(value = "SrThreadService")
public class SrThreadService implements Callable<String>{
    
    private String message;

    public SrThreadService() {
    }

    SrThreadService(String data) {
        this.message = data;
    }
    
    /** Based on current implementation, call() function return String **/
    /** TODO: Implement callable in a different way that can return different type of object **/
    @Override
    public String call() throws Exception {
        
        /** Call any services to perform the task **/
        
        System.out.println(Thread.currentThread().getName()+" (Start) message = "+message);  
        processmessage();//call processmessage method that sleeps the thread for 2 seconds  
        System.out.println(Thread.currentThread().getName()+" (End)");//prints thread name  
        return message;
    }
    
    private void processmessage() {  
        try {  Thread.sleep(1000);  } catch (InterruptedException e) { e.printStackTrace(); }  
    } 
    
}
