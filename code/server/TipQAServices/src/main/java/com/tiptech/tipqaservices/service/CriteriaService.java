// LINT_TAG C7701390B36AA781A2EBD59629443B23A9D032F4299AE18F7FDB0103E9F8341A
//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.CriteriaDAO;
import com.tiptech.tipqadatamodel.dao.WarehouseDAO;
import com.tiptech.tipqadatamodel.domain.IpCommToCrit;
import com.tiptech.tipqadatamodel.domain.IpCommToCritExt;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.IpCommodityCodeToCommonCriteriaResponseListDTO;
import com.tiptech.tipqadatamodel.dto.IpCommodityToCommonCritListRequestDTO;
import com.tiptech.tipqadatamodel.dto.IpCommodityToCommonCritRequestDTO;
import com.tiptech.tipqadatamodel.dto.IpCommodityToCommonCritResponseDTO;
import com.tiptech.tipqadatamodel.dto.SingleCommonCriteriaLookupDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.PropertyUtil;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.CommonCriteriaLookupRequestDTO;
import com.tiptech.tipqaservices.dto.CommonCriteriaLookupResponseDTO;
import com.tiptech.tipqaservices.dto.SingleCommonCriteriaLookupRequestDTO;
import com.tiptech.tipqaservices.dto.SingleCommonCriteriaLookupResponseDTO;
import com.tiptech.tipqaservices.util.CalculationHelper;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;

import org.springframework.beans.BeanUtils;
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

    @Autowired
    DateUtils dateUtils;

    @Autowired
    private WarehouseDAO warehouseDAO;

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
        List<IpCommToCrit> existingCriteria = criteriaDAO.getIpCommtoCritList(request.getCommRefNum(), request.getCritCode(), request.getWarehouse(), businessUnitList);
        if((request.isIsNew() && existingCriteria.size() > 0  && "A".equals(existingCriteria.get(0).getrStatus())) || existingCriteria.size() > 1 ){
            response.setMessage(PropertyUtil.getString("DUPLICATE_CRITERIA_EXISTS"));
            return response;
        }
        if(request.isIsNew()){
            boolean critExists = criteriaDAO.commonCriteriaExists(request.getCritCode(), businessUnitList);
            if(!critExists){
                response.setMessage("INVALID_CRITERIA");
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
        if(!StringHelper.isNullorEmpty(request.getWarehouse())) {
            boolean warehouseExists = warehouseDAO.warehouseExists(request.getWarehouse(), businessUnitList);
            if(!warehouseExists){
                response.setMessage("WAREHOUSE_EXIST");
                return response;
            }
        }
        IpCommToCrit ipCommToCrit = new IpCommToCrit();
        IpCommToCritExt ipCommToCritExt = new IpCommToCritExt();
        BeanUtils.copyProperties(request, ipCommToCrit);
        if(request.isIsNew() && existingCriteria.size() > 0 && "I".equals(existingCriteria.get(0).getrStatus())) {
            ipCommToCrit.setIpCommToCritPk(existingCriteria.get(0).getIpCommToCritPk());
        }
        criteriaDAO.saveOrUpdate(ipCommToCrit);

        BeanUtils.copyProperties(ipCommToCrit, ipCommToCritExt);
        ipCommToCritExt.setRevisedBy(request.getLoginId());
        ipCommToCritExt.setDateRevised(dateUtils.getCurrentDBDate());
        ipCommToCritExt.setrStatus("A");
        criteriaDAO.saveOrUpdate(ipCommToCritExt);
        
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
