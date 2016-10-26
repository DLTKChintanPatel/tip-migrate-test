/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.WorkOrderDAO;
import com.tiptech.tipqadatamodel.dto.WorkListResults;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.sfsWorkListQueryRequestDTO;
import com.tiptech.tipqaservices.dto.sfsWorkListQueryResponseDTO;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

/**
 *
 * @author Dhaivat
 * 
 */

@Service(value = "woListService")
@Scope("singleton")
public class woListService {
    
    @Autowired
    private WorkOrderDAO workOrderDAO;
    
    @Autowired
    private ExportLicenseService exportLicenseSvc;
    
    public sfsWorkListQueryResponseDTO getWoList(sfsWorkListQueryRequestDTO request) throws Exception{
        
        String businessUnit = request.getBusinessUnit();
        String partNumber = request.getPartNumber();
        String workOrder = request.getWorkOrder();
        String workCenter = request.getWorkCenter();
        String currentOperation = request.getCurrentOperation();
        String lastOperation = request.getLastOperation();
        Date dateReleased = request.getDateReleased();
        String factoryCode = request.getFactoryCode();
        String warehouse = request.getWarehouse();
        String serialNumber = request.getSerialNumber();
        String workOrderStatus = request.getWorkOrderStatus();
        long maxRecordCount = request.getMaxRecordCount();
        String masterBusinessUnit = request.getMasterBusinessUnit();
        
        if ((StringHelper.EMPTY_STRING).equals(masterBusinessUnit)) {
            masterBusinessUnit = null;
        }
        
         if ((StringHelper.EMPTY_STRING).equals(businessUnit)) {
            businessUnit = null;
        }
        
        if ((StringHelper.EMPTY_STRING).equals(partNumber)) {
            partNumber = null;
        }
        
        if ((StringHelper.EMPTY_STRING).equals(workOrder)) {
            workOrder = null;
        }
        
        if ((StringHelper.EMPTY_STRING).equals(workCenter)) {
            workCenter = null;
        }
        
        if ((StringHelper.EMPTY_STRING).equals(currentOperation)) {
            currentOperation = null;
        }
        
        if ((StringHelper.EMPTY_STRING).equals(lastOperation)) {
            lastOperation = null;
        }
        
        if ((StringHelper.EMPTY_STRING).equals(factoryCode)) {
            factoryCode = null;
        }
        
        if ((StringHelper.EMPTY_STRING).equals(warehouse)) {
            warehouse = null;
        }
        
         if ((StringHelper.EMPTY_STRING).equals(String.valueOf(maxRecordCount))) {
            System.out.println("max"+maxRecordCount);
            maxRecordCount = -1000;
        }
        
        if ((StringHelper.EMPTY_STRING).equals(serialNumber)) {
            serialNumber = null;
        }
        if ((StringHelper.EMPTY_STRING).equals(workOrderStatus)) {
            workOrderStatus = null;
        }
        
        //DATE FILTER.....................
        
       
        
        sfsWorkListQueryResponseDTO response = new sfsWorkListQueryResponseDTO();
                
          List<WorkListResults> woTempList = workOrderDAO.getWoList(partNumber,workOrder,workCenter,factoryCode,currentOperation,warehouse,lastOperation,serialNumber,dateReleased,workOrderStatus,businessUnit,maxRecordCount,masterBusinessUnit);
          
          List<WorkListResults> woListResults = new ArrayList();
          for(WorkListResults woListItem : woTempList){
              
               if (!exportLicenseSvc.exportRestricted(woListItem.getPartNumber(), "", false)) {
                woListResults.add(woListItem);
            }
          }
          response.setWorkListResults(woListResults);
//        String businessUnit = request.getBusinessUnit();
//        String masterBusinessUnit = request.getMasterBusinessUnit();
//        String orderNum = request.getOrderNum();
//        String operation = request.getOperation();
//        String stepOrder = request.getStepOrder();
//        String subStepOrder = request.getSubStepOrder();
//        List<String> serialsList = request.getSerials();
//        String partNum = request.getPartNum();
//        
//        //DAO expects null, not empty parameters.
//        if ((StringHelper.EMPTY_STRING).equals(businessUnit)) {
//            businessUnit = null;
//        }
//        
//        if ((StringHelper.EMPTY_STRING).equals(masterBusinessUnit)) {
//            masterBusinessUnit = null;
//        }
//        
//        if ((StringHelper.EMPTY_STRING).equals(orderNum)) {
//            orderNum = null;
//        }
//        
//        if ((StringHelper.EMPTY_STRING).equals(operation)) {
//            operation = null;
//        }
//        
//        if ((StringHelper.EMPTY_STRING).equals(stepOrder)) {
//            stepOrder = null;
//        }
//        
//        if ((StringHelper.EMPTY_STRING).equals(subStepOrder)) {
//            subStepOrder = null;
//        }
//        
//        if ((StringHelper.EMPTY_STRING).equals(partNum)) {
//            partNum = null;
//        }
//        if (serialsList != null && serialsList.size() <=0) {
//            serialsList = null;
//        }
//        
//        //Convert serialsList to string format expected by DAO:
//        String serials = "";
//
//        if (serialsList != null) {
//            int noOfSerials = serialsList.size();
//            for (int i=0; i < noOfSerials; i++) {
//                serials = serials+"'"+serialsList.get(i)+"'";
//                if(i != (noOfSerials-1)) {
//                    serials = serials+", ";
//                }
//            }
//        } else {
//            serials = null;
//        }
//        //Build response DTO:
//        WOStatusResponseDTO response = new WOStatusResponseDTO();
//        List<WOIPRecordsDTO> woIpTempList = woStatusDAO.getWOIPRecords(businessUnit, masterBusinessUnit, orderNum, operation, stepOrder, subStepOrder, serials, partNum);
//        List<WONCRecordsDTO> woNcTempList = woStatusDAO.getWONCRecords(businessUnit, masterBusinessUnit, orderNum, operation, stepOrder, subStepOrder, serials, partNum);
//        List<WOTCRecordsDTO> woTcTempList = woStatusDAO.getWOTCRecords(businessUnit, masterBusinessUnit, orderNum, operation, stepOrder, subStepOrder, serials, partNum);
//
//        
//        List<WOIPRecordsDTO> woIpList = new ArrayList();
//        List<WONCRecordsDTO> woNcList = new ArrayList();
//        List<WOTCRecordsDTO> woTcList = new ArrayList();
//        for(WOIPRecordsDTO woIpItem: woIpTempList){
//            if (!exportLicenseSvc.exportRestricted(woIpItem.getPartNumber(), "", false)) {
//                woIpList.add(woIpItem);
//            }
//        }
//
//        for(WONCRecordsDTO woNcItem: woNcTempList){
//            if (!exportLicenseSvc.exportRestricted(woNcItem.getNcPartNumber(), "", false)) {
//                woNcList.add(woNcItem);
//            }
//        }
//        
//        for(WOTCRecordsDTO woTcItem: woTcTempList){
//            if (!exportLicenseSvc.exportRestricted(woTcItem.getUlPartNumber(), "", false)) {
//                woTcList.add(woTcItem);
//            }
//        }
//        
//        response.setIp(woIpList);
//        response.setNc(woNcList);
//        response.setTc(woTcList);
//        
        return response;
    }
    
}
