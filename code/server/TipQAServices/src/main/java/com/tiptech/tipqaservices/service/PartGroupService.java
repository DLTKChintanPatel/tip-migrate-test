// LINT_TAG A6B99E0DCFE60FB05FB5E3120D29DD5C5E97EAF39A30FCC3D55FCD3382EB8754
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.CriteriaDAO;
import com.tiptech.tipqadatamodel.dao.GPartGroupDAO;
import com.tiptech.tipqadatamodel.domain.IpPgrpToCrit;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.PartGroupToCommonCriteriaListRequestDTO;
import com.tiptech.tipqadatamodel.dto.PartGroupToCommonCriteriaRequestDTO;
import com.tiptech.tipqadatamodel.dto.PartGroupToCommonCriteriaListResponseDTO;
import com.tiptech.tipqadatamodel.dto.PartGroupToCommonCriteriaResponseDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.GetPartGroupResponseDTO;
import java.util.ArrayList;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

/**
 *
 * @author rs
 */
@Service(value = "PartGroupService")
@Scope("singleton")
public class PartGroupService {
    
    @Autowired
    private GPartGroupDAO gPartGroupDAO;
    
    @Autowired
    private BusinessUnitService businessUnitService;
    
    @Autowired
    private OperationCodeService operationCodeService;
    
    @Autowired
    private UserInfo userInfo;
    
    @Autowired
    private CriteriaDAO criteriaDAO;
    
    public GetPartGroupResponseDTO getPartGroupList(){
        
        List<String> businessUnitList = businessUnitService.getChildParentBusinessUnitList(userInfo.getBusinessUnit());
        GetPartGroupResponseDTO response = new GetPartGroupResponseDTO();
        response.setPartGroupList(gPartGroupDAO.getPartGroupList(businessUnitList));
        return response;
    }
    
    public PartGroupToCommonCriteriaResponseDTO getPartGroupToCommonCriteria(PartGroupToCommonCriteriaRequestDTO request){
        List<String> businessUnits = new ArrayList<String>();
        businessUnits = businessUnitService.getChildParentBusinessUnitList(request.getBusinessUnit());
        PartGroupToCommonCriteriaResponseDTO response = new PartGroupToCommonCriteriaResponseDTO();
        IpPgrpToCrit ipPgroupToCrit = criteriaDAO.getPartGroupToCommonCriteria(request.getPartGroup(), request.getCriteriaCode(), businessUnits);
        response.setCriteriaCode(ipPgroupToCrit.getCritCode());
        response.setDescription(ipPgroupToCrit.getDescription());
        response.setCritCodeOrder(ipPgroupToCrit.getCritCodeOrder());
        response.setOperationCode(ipPgroupToCrit.getOperationCode());
        response.setRevisedBy(ipPgroupToCrit.getRevisedBy());
        response.setDateRevised(ipPgroupToCrit.getDateRevised());
        response.setOriginatingBusinessUnit(ipPgroupToCrit.getOriginatingBusinessUnit());
        response.setBusinessUnit(ipPgroupToCrit.getBusinessUnit());
        response.setWarehouse(ipPgroupToCrit.getWarehouse());
                
        return response;
    }
    
    public PartGroupToCommonCriteriaListResponseDTO getPartGroupToCommonCriteriaList(PartGroupToCommonCriteriaRequestDTO request){
        List<String> businessUnits = new ArrayList<String>();
        businessUnits = businessUnitService.getChildParentBusinessUnitList(request.getBusinessUnit());
        PartGroupToCommonCriteriaListResponseDTO response = criteriaDAO.getPartGroupToCommonCriteriaList(request.getPartGroup(), businessUnits);
        
        return response;
    }
    
    public BaseDTO createOrUpdatePartGroupToCommonCriteria(PartGroupToCommonCriteriaRequestDTO request)throws Exception{
        BaseDTO response = new BaseDTO();
        List<String> businessUnitList = businessUnitService.getChildParentBusinessUnitList(request.getBusinessUnit());
        if(request.isIsNew()){
            boolean critExists = criteriaDAO.commonCriteriaExists(request.getCriteriaCode(), businessUnitList);
            if(!critExists){
                response.setMessage("No Active Part Group Exists");
                return response;
            }
            boolean pgToCritExists = (criteriaDAO.getPartGroupToCommonCriteria(request.getPartGroup(), request.getCriteriaCode(), businessUnitList) != null);
            if(pgToCritExists == true){
                response.setMessage("Part Group Relation Exists");
                return response;
            }
        }
        if(!StringHelper.isNullorEmpty(request.getOperationCode())){
            if(request.getOperationCode().contains("%") || request.getOperationCode().contains("_")){
                response.setMessage("No Operation Exists");
                return response;
            }
            boolean opCodeExists = operationCodeService.doesOperationCodeExist(request.getOperationCode(), businessUnitList);
            if(!opCodeExists){
                response.setMessage("No Operation Exists");
                return response;
            }
        }
        criteriaDAO.createOrUpdatePartGroupToCommonCriteria(request, businessUnitList);
        
        return response;
    }
    
    public BaseDTO createOrUpdateMultiplePgToCommonCriteria(PartGroupToCommonCriteriaListRequestDTO request)throws Exception{
        BaseDTO response = new BaseDTO();
        List<String> businessUnitList;
        for(PartGroupToCommonCriteriaRequestDTO pgToCrit : request.getPgToCritList()){
            businessUnitList = businessUnitService.getChildParentBusinessUnitList(pgToCrit.getBusinessUnit());
            criteriaDAO.createOrUpdatePartGroupToCommonCriteria(pgToCrit, businessUnitList);
        }

        return response;
    }

    public BaseDTO deletePartGroupToCommonCriteria(PartGroupToCommonCriteriaRequestDTO request)throws Exception{
        BaseDTO response = new BaseDTO();
        criteriaDAO.deletePartGroupToCommonCriteria( request );
        return response;
    }
}
