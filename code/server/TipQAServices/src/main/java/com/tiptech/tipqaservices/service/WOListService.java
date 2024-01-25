// LINT_TAG 5E8ACDC94C5670742C2793C218FA4D26255B64B66443ADF4F90ABBA265000BE8
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.WorkOrderDAO;
import com.tiptech.tipqadatamodel.dto.WorkListResults;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.SFSWorkListQueryRequestDTO;
import com.tiptech.tipqaservices.dto.SFSWorkListQueryResponseDTO;
import java.util.ArrayList;
import java.util.Collections;
import java.util.Comparator;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

/**
 *
 * @author Dhaivat
 * 
 */

@Service(value = "WOListService")
@Scope("singleton")
public class WOListService {
    
    @Autowired
    private WorkOrderDAO workOrderDAO;
    
    @Autowired
    private ExportLicenseService exportLicenseSvc;
    
    @Autowired
    private BusinessUnitService businessUnitService;
    
    public SFSWorkListQueryResponseDTO getWoList(SFSWorkListQueryRequestDTO request) throws Exception {
        List<String> businessUnits = null;
        
        String businessUnit = request.getBusinessUnit();
        String partNumber = request.getPartNumber();
        String workOrder = request.getWorkOrder();
        String workCenter = request.getWorkCenter();
        String currentOperation = request.getCurrentOperation();
        String lastOperation = request.getLastOperation();
        String dateReleased = request.getDateReleased();
        String factoryCode = request.getFactoryCode();
        String warehouse = request.getWarehouse();
        String serialNumber = request.getSerialNumber();
        String workOrderStatus = request.getWorkOrderStatus();
        long maxRecordCount = request.getMaxRecordCount();
        String projectAccess = request.getProjectAccess();
        String activateProjAccs = request.getActivateProjAccs();
        Long signNumOfPrjCh = request.getSigNumOfPrjCh();
        String inclNullProjects = request.getInclNullProjects();
        String loginId = request.getLoginId();
                
         if ((StringHelper.EMPTY_STRING).equals(businessUnit)) {
            businessUnit = null;
        }
         
        if (businessUnit != null) {
            businessUnits = businessUnitService.getBusinessUnitList(businessUnit);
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
        SFSWorkListQueryResponseDTO response = new SFSWorkListQueryResponseDTO();
                
          List<WorkListResults> woTempList = workOrderDAO.getWoList(partNumber, workOrder, workCenter, factoryCode, currentOperation, 
                                                                    warehouse, lastOperation, serialNumber, dateReleased, workOrderStatus, 
                                                                    businessUnits, maxRecordCount, projectAccess, activateProjAccs, signNumOfPrjCh, 
                                                                    inclNullProjects, loginId);
          if(woTempList.size() == 1 && woTempList.get(0).getMessageType().equals(EnumTypes.MESSAGE_TYPE.INFO)){
                  response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
                  response.setMessage("So many records");
                  return response;

          }
          List<WorkListResults> woListResults = new ArrayList();
          for(WorkListResults woListItem : woTempList){
              
               if (!exportLicenseSvc.exportRestricted(woListItem.getPartNumber(), "", true)) {
                woListResults.add(woListItem);
            }
          }
          Collections.sort(woListResults, new Comparator() {

            @Override
            public int compare(Object o1, Object o2) {
                WorkListResults woListResult1 = (WorkListResults)o1;
                WorkListResults woListResult2 = (WorkListResults)o2;
                return (woListResult1.getWorkOrder().compareTo(woListResult2.getWorkOrder()));
            }
        });
          response.setWorkListResults(woListResults);      
        return response;
    }
    

}
