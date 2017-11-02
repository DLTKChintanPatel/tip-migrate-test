/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.dto.SupplierPerformanceRequestDTO;
import com.tiptech.tipqadatamodel.dto.SupplierPerformanceResponseDTO;
import java.util.concurrent.Callable;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

/**
 *
 * @author jmc
 */
@Service(value = "SupplierRatingCallable")
public class SupplierRatingCallable implements Callable<SupplierPerformanceResponseDTO>{
    
    private String message;
    private SupplierPerformanceRequestDTO supplierPerformanceRequestDTO;
    
    @Autowired
    private SupplierPerformanceCronService supplierPerformanceCronService;

    public SupplierRatingCallable() {
    }
    
    SupplierRatingCallable(SupplierPerformanceRequestDTO supplierPerformanceRequestDTO) {
        this.supplierPerformanceRequestDTO = supplierPerformanceRequestDTO;
    }
    
    /** Based on current implementation, call() function return String **/
    /** TODO: Implement callable in a different way that can return different type of object **/
    @Override
    public SupplierPerformanceResponseDTO call() throws Exception {
        
        /** Call any services to perform the task **/
        
        System.out.println(Thread.currentThread().getName()+" (Start) message = "+message);  
        SupplierPerformanceResponseDTO supplierPerformanceResponseDTO = new SupplierPerformanceResponseDTO(); 
        
    	supplierPerformanceResponseDTO = supplierPerformanceCronService.calculateSupplierRating(this.getSupplierPerformanceRequestDTO());
    
         System.out.println(Thread.currentThread().getName()+" (End)");//prints thread name  
        return supplierPerformanceResponseDTO;
    }
    
    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }

    public SupplierPerformanceRequestDTO getSupplierPerformanceRequestDTO() {
        return supplierPerformanceRequestDTO;
    }

    public void setSupplierPerformanceRequestDTO(SupplierPerformanceRequestDTO supplierPerformanceRequestDTO) {
        this.supplierPerformanceRequestDTO = supplierPerformanceRequestDTO;
    }   
}
