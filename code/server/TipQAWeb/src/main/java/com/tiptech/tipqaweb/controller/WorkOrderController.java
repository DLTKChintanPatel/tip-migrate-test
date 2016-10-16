/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.WorkOrderSerialsRequestDTO;
import com.tiptech.tipqaservices.dto.WorkOrderSerialsResponseDTO;
import com.tiptech.tipqaservices.service.WorkOrderService;
import javax.servlet.http.HttpServletRequest;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;

@RestController(value = "WorkOrderControllerSN")
public class WorkOrderController {
     final static Logger logger = LogManager.getLogger(WorkOrderController.class);
     
     @Autowired
     WorkOrderService workOrderService;
     
     @RequestMapping(value = "/workorder/getserials", method = RequestMethod.PUT)
     public WorkOrderSerialsResponseDTO getWorkOrderSerials(@RequestBody WorkOrderSerialsRequestDTO woSerialsReqDTO, HttpServletRequest request){
         String workOrder = woSerialsReqDTO.getWoOrder();
         String businessUnit = woSerialsReqDTO.getBusinessUnit();
         
         WorkOrderSerialsResponseDTO workOrderResponseDTO = null;
         try{
             workOrderResponseDTO = workOrderService.getWOSerials(workOrder, businessUnit);
         }catch(Throwable th){
             workOrderResponseDTO = new WorkOrderSerialsResponseDTO();
             workOrderResponseDTO.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
             workOrderResponseDTO.setMessage("Exception Occured: " + th.getMessage()); 
         }
         
         return workOrderResponseDTO;
     }
}
