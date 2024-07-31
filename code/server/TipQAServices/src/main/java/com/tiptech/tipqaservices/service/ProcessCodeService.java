// LINT_TAG 5F5811ED7107E9F94322D30F171A20B1C79F21FAC4E5AAAACE8F04151B44A594
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.CriteriaDAO;
import com.tiptech.tipqadatamodel.dao.GProcessCodesDAO;
import com.tiptech.tipqadatamodel.dao.WarehouseDAO;
import com.tiptech.tipqadatamodel.domain.IpProcessToCrit;
import com.tiptech.tipqadatamodel.domain.IpProcessToCritExt;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.IpProcessToCommonCriteriaListRequestDTO;
import com.tiptech.tipqadatamodel.dto.IpProcessToCommonCriteriaListResponseDTO;
import com.tiptech.tipqadatamodel.dto.IpProcessToCommonCriteriaRequestDTO;
import com.tiptech.tipqadatamodel.dto.IpProcessToCommonCriteriaResponseDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.PropertyUtil;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.ProcessCodeListDTO;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

import static java.util.Objects.isNull;

/**
 *
 * @author rs
 */
@Service(value = "ProcessCodeService")
@Scope("singleton")
public class ProcessCodeService {

    @Autowired
    private GProcessCodesDAO gprocessCodesDAO;

    @Autowired
    private BusinessUnitService businessUnitService;

    @Autowired
    private UserInfo userInfo;

    @Autowired
    private CriteriaDAO criteriaDAO;

    @Autowired
    private WarehouseDAO warehouseDAO;

    @Autowired
    DateUtils dateUtils;



    public ProcessCodeListDTO getProcessCodeList(){

        List<String> businessUnitList = businessUnitService.getChildParentBusinessUnitList(userInfo.getBusinessUnit());
        ProcessCodeListDTO response = new ProcessCodeListDTO();
        response.setProcessCodesList(gprocessCodesDAO.getProcessCodesForAM(businessUnitList));
        return response;
    }
    //returns list of response object
    public IpProcessToCommonCriteriaListResponseDTO getIpProcessToCommonCriteriaList(IpProcessToCommonCriteriaRequestDTO request){
        List<String> businessUnits;
        if(request.getQueryLbu()) {
            businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        } else {
            businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        }

        IpProcessToCommonCriteriaListResponseDTO response = criteriaDAO.getIpProcessToCommonCriteriaList(request.getProcessCode(), businessUnits, null, userInfo.getMasterBusinessUnit());

        return response;
    }
    //get singular object and sets to response
    public IpProcessToCommonCriteriaResponseDTO getIpProcessToCommonCriteria(IpProcessToCommonCriteriaRequestDTO request){
        List<String> businessUnits = new ArrayList<String>();
        businessUnits = businessUnitService.getChildParentBusinessUnitList(request.getBusinessUnit());
        IpProcessToCommonCriteriaResponseDTO response = new IpProcessToCommonCriteriaResponseDTO();
        IpProcessToCrit ipProcessToCrit = criteriaDAO.getIpProcessToCommonCriteria(request.getProcessCode(), request.getCriteriaCode(), businessUnits);
        response.setCriteriaCode(ipProcessToCrit.getCritCode());
        response.setDescription(ipProcessToCrit.getDescription());
        response.setCritCodeOrder(ipProcessToCrit.getCritCodeOrder());
        response.setRevisedBy(ipProcessToCrit.getRevisedBy());
        response.setDateRevised(ipProcessToCrit.getDateRevised());
        response.setOriginatingBusinessUnit(ipProcessToCrit.getOriginatingBusinessUnit());
        response.setBusinessUnit(ipProcessToCrit.getBusinessUnit());

        return response;
    }

    public BaseDTO createOrUpdateIpProcessToCommonCriteria(IpProcessToCommonCriteriaRequestDTO request)throws Exception{
        BaseDTO response = new BaseDTO();
        List<String> businessUnitList = businessUnitService.getChildParentBusinessUnitList(request.getBusinessUnit());
        List<IpProcessToCrit> existingCriteria = criteriaDAO.getIpProcessToCritList(request.getProcessCode(), request.getCriteriaCode(), request.getWarehouse(), businessUnitList, request.getIpProcessToCritPk(), true);
        IpProcessToCritExt existingCriteriaExt = null;
        if((request.isIsNew() && existingCriteria.size() > 0 )) {
            existingCriteriaExt = criteriaDAO.getIpProcessToCritExt(existingCriteria.get(0).getIpProcessToCritPk());
            if (isNull(existingCriteriaExt) || StringHelper.isNullorEmpty(existingCriteriaExt.getRStatus()) || "A".equals(existingCriteriaExt.getRStatus())) {
                response.setMessage(PropertyUtil.getString("DUPLICATE_CRITERIA_EXISTS"));
                return response;
            }
        }

        boolean critExists = criteriaDAO.commonCriteriaExists(request.getCriteriaCode(), businessUnitList);
        if(!critExists){
            response.setMessage("PLEASE_ENTER_VALID_CRITERIA");
            return response;
        }
        if(!StringHelper.isNullorEmpty(request.getWarehouse())) {
            boolean warehouseExists = warehouseDAO.warehouseExists(request.getWarehouse(), businessUnitList);
            if(!warehouseExists){
                response.setMessage("PLEASE_ENTER_VALID_WAREHOUSE");
                return response;
            }
        }
        //check duplicate if changing
        List<IpProcessToCrit> dupCriteria = criteriaDAO.getIpProcessToCritList(request.getProcessCode(), request.getCriteriaCode(), request.getWarehouse(), businessUnitList, request.getIpProcessToCritPk(), false);
        if(!request.isIsNew() && dupCriteria.size() != 0) {
            response.setMessage(PropertyUtil.getString("DUPLICATE_CRITERIA_EXISTS"));
            return response;
        }
        IpProcessToCrit ipProcessToCrit = new IpProcessToCrit();
        IpProcessToCritExt ipProcessToCritExt = new IpProcessToCritExt();
        BeanUtils.copyProperties(request, ipProcessToCrit);
        ipProcessToCrit.setCritCode(request.getCriteriaCode());

        long ipProcessToCritPk = 0L;
        if(!request.isIsNew() || !isNull(existingCriteriaExt)){
            ipProcessToCritPk = existingCriteria.get(0).getIpProcessToCritPk();
            ipProcessToCrit.setIpProcessToCritPk(ipProcessToCritPk);
        }
        criteriaDAO.saveOrUpdate(ipProcessToCrit);
        BeanUtils.copyProperties(request, ipProcessToCritExt);
        ipProcessToCritExt.setRevisedBy(request.getLoginId());
        ipProcessToCritExt.setDateRevised(isNull(request.getTransactionDate()) ? dateUtils.getCurrentUTCDate() : request.getTransactionDate());
        ipProcessToCritExt.setRStatus("A");
        if(ipProcessToCritPk == 0L){
            ipProcessToCritPk = criteriaDAO.getIpProcessToCrit(request.getProcessCode(), request.getCriteriaCode(), request.getWarehouse(), request.getBusinessUnit()).getIpProcessToCritPk();
        }
        ipProcessToCritExt.setIpProcessToCritPk(ipProcessToCritPk);

        criteriaDAO.saveOrUpdate(ipProcessToCritExt);

        return response;
    }

    public BaseDTO createOrUpdateMultipleIpProcessToCommonCriteria(IpProcessToCommonCriteriaListRequestDTO request)throws Exception{
        BaseDTO response = new BaseDTO();
        List<String> businessUnitList;
        for(IpProcessToCommonCriteriaRequestDTO pgToCrit : request.getProcessToCritList()){
            businessUnitList = businessUnitService.getChildParentBusinessUnitList(pgToCrit.getBusinessUnit());
            criteriaDAO.createOrUpdateIpProcessToCommonCriteria(pgToCrit, businessUnitList);
        }

        return response;
    }

    public BaseDTO deleteIpProcessToCommonCriteria(IpProcessToCommonCriteriaRequestDTO request)throws Exception{
        BaseDTO response = new BaseDTO();
        criteriaDAO.deleteIpProcessToCommonCriteria( request );
        return response;
    }
}
