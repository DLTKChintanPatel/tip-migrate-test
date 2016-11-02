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
        String projectAccess = request.getProjectAccess();
        String activateProjAccs = request.getActivateProjAccs();
        Long signNumOfPrjCh = request.getSigNumOfPrjCh();
        String inclNullProjects = request.getInclNullProjects();
        String loginId = request.getLoginId();
        
        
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
        if ((StringHelper.EMPTY_STRING).equals(projectAccess)) {
            projectAccess = null;
        }
        if ((StringHelper.EMPTY_STRING).equals(activateProjAccs)) {
            activateProjAccs = null;
        }
        if ((StringHelper.EMPTY_STRING).equals(inclNullProjects)) {
            inclNullProjects = null;
        }
        if ((StringHelper.EMPTY_STRING).equals(loginId)) {
            loginId = null;
        }
        if(signNumOfPrjCh == null){
            signNumOfPrjCh = (long)0;
        }
        
        //DATE FILTER.....................
        sfsWorkListQueryResponseDTO response = new sfsWorkListQueryResponseDTO();
                
          List<WorkListResults> woTempList = workOrderDAO.getWoList(partNumber,workOrder,workCenter,factoryCode,currentOperation,warehouse,lastOperation,serialNumber,dateReleased,workOrderStatus,businessUnit,maxRecordCount,masterBusinessUnit,projectAccess, activateProjAccs, signNumOfPrjCh, inclNullProjects, loginId);
          
          List<WorkListResults> woListResults = new ArrayList();
          for(WorkListResults woListItem : woTempList){
              
               if (!exportLicenseSvc.exportRestricted(woListItem.getPartNumber(), "", false)) {
                woListResults.add(woListItem);
            }
          }
          response.setWorkListResults(woListResults);      
        return response;
    }
    

}
