// LINT_TAG CA373C43BDAAED502CCB09982AADCC4A0D2C917A8D1888911A7EBB1CCDFDB8E2
//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.CriteriaDAO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.IpCommodityCodeToCommonCriteriaResponseListDTO;
import com.tiptech.tipqadatamodel.dto.IpCommodityToCommonCritListRequestDTO;
import com.tiptech.tipqadatamodel.dto.IpCommodityToCommonCritRequestDTO;
import com.tiptech.tipqadatamodel.dto.IpCommodityToCommonCritResponseDTO;
import com.tiptech.tipqadatamodel.dto.SingleCommonCriteriaLookupDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.CommonCriteriaLookupRequestDTO;
import com.tiptech.tipqaservices.dto.CommonCriteriaLookupResponseDTO;
import com.tiptech.tipqaservices.dto.SingleCommonCriteriaLookupRequestDTO;
import com.tiptech.tipqaservices.dto.SingleCommonCriteriaLookupResponseDTO;
import com.tiptech.tipqaservices.util.CalculationHelper;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

@Service(value = "CriteriaService")
@Scope("singleton")
public class CriteriaService {
    
    @Autowired 
    private CriteriaDAO criteriaDAO;
    
    @Autowired
    private BusinessUnitService businessUnitService;
    
    @Autowired
    private OperationCodeService operationCodeService;

    public CommonCriteriaLookupResponseDTO lookupCommonCriteria(CommonCriteriaLookupRequestDTO request) throws Exception{
        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        CommonCriteriaLookupResponseDTO response = new CommonCriteriaLookupResponseDTO();
        response.setCommonCriteriaList(criteriaDAO.lookupCommonCriteria(businessUnits));
        return response;
    }
    
    public SingleCommonCriteriaLookupResponseDTO lookupSingleCommonCriteria(SingleCommonCriteriaLookupRequestDTO request) throws Exception{
        String businessUnit = request.getBusinessUnit();
        String critCode = request.getCritCode();
        //DAO expects null, not empty strings.
        if ("".equals(businessUnit)) {
            businessUnit = null;
        }
        if ("".equals(critCode)) {
            critCode = null;
        }
        SingleCommonCriteriaLookupDTO singleCriteria = criteriaDAO.lookupSingleCommonCriteria(businessUnit, critCode, request.getCritRev());
        BigDecimal sampleSize = CalculationHelper.calculateSamplingValues(singleCriteria.getPlanCode(), singleCriteria.getPercentQty(), request.getLotQty());
        SingleCommonCriteriaLookupResponseDTO response = new SingleCommonCriteriaLookupResponseDTO(singleCriteria, sampleSize);
        return response;
    }
    
    public IpCommodityCodeToCommonCriteriaResponseListDTO getIpCommodityToCommonCritList(IpCommodityToCommonCritRequestDTO request) throws Exception{
        List<String> businessUnits = null;
        businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        IpCommodityCodeToCommonCriteriaResponseListDTO response = criteriaDAO.getIpCommodityToCommonCriteriaList(request.getCommRefNum(), businessUnits);
        return response;
    }
    
    public IpCommodityToCommonCritResponseDTO getIpCommodityToCommonCriteria(IpCommodityToCommonCritRequestDTO request){
        List<String> businessUnits = new ArrayList<String>();
        businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        IpCommodityToCommonCritResponseDTO response = criteriaDAO.getIpCommodityToCommonCriteria(request.getCommRefNum(), request.getCritCode(), businessUnits);
        return response;
    }
        
    public BaseDTO createOrUpdateIpCommodityToCommonCriteria(IpCommodityToCommonCritRequestDTO request)throws Exception{
        BaseDTO response = new BaseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        if(request.isIsNew()){
            boolean isCritValid = isNewCritRelationValid(request.getCommRefNum(),request.getCritCode(), businessUnitList, response);
            if(!isCritValid){
                return response;
            }
        }
        if(!StringHelper.isNullorEmpty(request.getOperationCode())){
            if(request.getOperationCode().contains("%") || request.getOperationCode().contains("_")){
                response.setMessage("INVALID_OPERATION");
                return response;
            }
            boolean opCodeExists = operationCodeService.doesOperationCodeExist(request.getOperationCode(), businessUnitList);
            if(!opCodeExists){
                response.setMessage("INVALID_OPERATION");
                return response;
            }
        }
        criteriaDAO.createOrUpdateIpCommodityToCommonCriteria(request, businessUnitList);
        
        return response;
    }
    
    private boolean isNewCritRelationValid(String commRefNum, String critCode, List<String> businessUnitList, BaseDTO response){
        boolean critExists = criteriaDAO.commonCriteriaExists(critCode, businessUnitList);
        if(!critExists){
            response.setMessage("INVALID_CRITERIA");
            return false;
        }
        boolean pgToCritExists = (criteriaDAO.getIpCommodityToCommonCriteria(commRefNum, critCode, businessUnitList) != null);
        if(pgToCritExists){
            response.setMessage("RELATION_EXIST");
            return false;
        }
        return true;
    }
    
    public BaseDTO createOrUpdateMultipleIpCommToCommonCriteria(IpCommodityToCommonCritListRequestDTO request)throws Exception{
        BaseDTO response = new BaseDTO();
        List<String> businessUnitList;
        for(IpCommodityToCommonCritRequestDTO ipCommToCrit : request.getIpCommToCritList()){
            businessUnitList = businessUnitService.getBusinessUnitList(ipCommToCrit.getBusinessUnit());
            boolean isCritValid = isNewCritRelationValid(ipCommToCrit.getCommRefNum(),ipCommToCrit.getCritCode(), businessUnitList, response);
            if(!isCritValid){
                return response;
            }
            else{
                criteriaDAO.createOrUpdateIpCommodityToCommonCriteria(ipCommToCrit, businessUnitList);
            }
            
        }
        return response;
    }
    
    public BaseDTO deleteIpCommodityToCommonCriteria(IpCommodityToCommonCritRequestDTO request)throws Exception{
        BaseDTO response = new BaseDTO();
        criteriaDAO.deleteIpCommodityToCommonCriteria(request);
        return response;
    }
}
