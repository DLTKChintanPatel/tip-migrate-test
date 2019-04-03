// LINT_TAG 258B57CE86AA24E8B6EEFF74E6F9FC34A235920F8DE90350F00B524E1509DFF7
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.tiptech.tipqadatamodel.dao.TcmInventoryDAO;
import com.tiptech.tipqadatamodel.domain.TcmInventory;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.QueryOptionsDTO;
import com.tiptech.tipqadatamodel.dto.QueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.TCMInventoryDeleteOrReactivateRequestDTO;
import com.tiptech.tipqadatamodel.dto.TCMInventoryListResponseDTO;
import com.tiptech.tipqadatamodel.dto.TCMInventoryPartDataDTO;
import com.tiptech.tipqadatamodel.dto.TCMInventoryPartResponseDTO;
import com.tiptech.tipqadatamodel.dto.TCMInventoryPoValidationDTO;
import com.tiptech.tipqadatamodel.dto.TCMInventoryRecordDTO;
import com.tiptech.tipqadatamodel.dto.TCMInventorySaveOrUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.TCMInventorySaveOrUpdateResponseDTO;
import java.util.List;

/**
 *
 * @author rafiul
 */
@Service(value = "TCMInventoryMasterService")
public class TCMInventoryMasterService {
    @Autowired
    private TcmInventoryDAO tcmInventoryDAO;
    
    @Autowired
    private BusinessUnitService businessUnitService;
    
    @Autowired
    private QueryService queryService;
    
    @Autowired
    private UserInfo userInfo;
    
    public TCMInventoryListResponseDTO queryTcmInventoryList(QueryRequestDTO req) throws Throwable {
        TCMInventoryListResponseDTO response = new TCMInventoryListResponseDTO();
        List<String> buList = businessUnitService.getBusinessUnitList(userInfo.getBusinessUnit());
        QueryOptionsDTO qOptions = queryService.processQuery(req.getQueryType(), req.getConditions());
        
        List<TCMInventoryRecordDTO> tList = tcmInventoryDAO.queryTcmInventoryList(buList, qOptions, req.getBusinessUnit(), req.getrStatus());
        
        response.setInventoryRecords(tList);
        return response;
    }
    
    public TCMInventorySaveOrUpdateResponseDTO saveOrUpdateInventory(TCMInventorySaveOrUpdateRequestDTO req) throws Throwable {
        TCMInventorySaveOrUpdateResponseDTO response = new TCMInventorySaveOrUpdateResponseDTO();
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        //List<String> businessUnitList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        TcmInventory inventory = tcmInventoryDAO.getTCMInventory(businessUnitList, req.getInventory().getInventoryItemNumber(), req.getInventory().getrStatus());
        
        if(inventory != null && req.isIsNew()) {
           response.setMessage("DUPLICATE_INVENTORY");
        } else if(inventory == null && !req.isIsNew()) {
            response.setMessage("RECORD_NOT_FOUND");
        } else {
            inventory = req.getInventory();
            
//            if(req.isCommentUpdated()){
//                inventory.setTaskPlanMtsn(memoService.saveMemo("G", request.getBusinessUnit(), request.getTaskPlanText(), request.getGTaskCode().getTaskPlanMtsn()));
//            }
            
            inventory.setBusinessUnit(req.getBusinessUnit());
            tcmInventoryDAO.saveOrUpdateInventory(inventory, req.isIsNew());
            response.setInventory(req.getInventory());
        }
        
        return response;
    }

    public long getMaxContainerVal() {
        long response = tcmInventoryDAO.getNextContainerVal();
        return response;
    }

    public BaseDTO deleteOrReactivateInventory(TCMInventoryDeleteOrReactivateRequestDTO req) {
        return tcmInventoryDAO.deleteOrReactivateInventory(req.getTcmInventoryPk());
    }

    public boolean validatePoData(TCMInventoryPoValidationDTO req) {
        return tcmInventoryDAO.validatePoData(req);
    }

    public TCMInventoryPartResponseDTO getAdditionalPartData(TCMInventoryPartDataDTO req) {
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        return tcmInventoryDAO.getAdditionalPartData(req, businessUnitList);
    }
}
