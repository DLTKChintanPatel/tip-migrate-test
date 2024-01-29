// LINT_TAG 5F14FDE9AB78418B2BE9CE804BAC67A7A0CBD42D7D2EFA3498E63EEEDBCAF500
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.CriteriaDAO;
import com.tiptech.tipqadatamodel.dao.GPartGroupDAO;
import com.tiptech.tipqadatamodel.dao.WarehouseDAO;
import com.tiptech.tipqadatamodel.domain.IpPgrpToCrit;
import com.tiptech.tipqadatamodel.domain.IpPgrpToCritExt;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.PartGroupToCommonCriteriaListRequestDTO;
import com.tiptech.tipqadatamodel.dto.PartGroupToCommonCriteriaListResponseDTO;
import com.tiptech.tipqadatamodel.dto.PartGroupToCommonCriteriaRequestDTO;
import com.tiptech.tipqadatamodel.dto.PartGroupToCommonCriteriaResponseDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.PropertyUtil;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.GetPartGroupResponseDTO;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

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

    @Autowired
    private WarehouseDAO warehouseDAO;

    @Autowired
    private DateUtils dateUtils;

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
        List<String> businessUnits;
        if(request.getQueryLbu()) {
            businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        } else {
            businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        }
        PartGroupToCommonCriteriaListResponseDTO response = criteriaDAO.getPartGroupToCommonCriteriaList(request.getPartGroup(), businessUnits, null, userInfo.getMasterBusinessUnit());

        return response;
    }

    public BaseDTO createOrUpdatePartGroupToCommonCriteria(PartGroupToCommonCriteriaRequestDTO request)throws Exception{
        BaseDTO response = new BaseDTO();
        List<String> businessUnitList = businessUnitService.getChildParentBusinessUnitList(request.getBusinessUnit());
        List<IpPgrpToCrit> existingCriteria = criteriaDAO.getIpPgrpToCritList(request.getPartGroup(), request.getCriteriaCode(), request.getWarehouse(), businessUnitList);

        if(hasDuplicateCriteriaForPartGroup(request, existingCriteria)) {
            response.setMessage(PropertyUtil.getString("DUPLICATE_CRITERIA_EXISTS"));
            return response;
        }

        boolean critExists = criteriaDAO.commonCriteriaExists(request.getCriteriaCode(), businessUnitList);
        if(!critExists){
            response.setMessage("PLEASE_ENTER_VALID_CRITERIA");
            return response;
        }
        if(!StringHelper.isNullorEmpty(request.getOperationCode())){
            if(request.getOperationCode().contains("%")){
                response.setMessage("PLEASE_ENTER_VALID_OPERATION");
                return response;
            }
            boolean opCodeExists = operationCodeService.doesOperationCodeExist(request.getOperationCode(), businessUnitList);
            if(!opCodeExists){
                response.setMessage("PLEASE_ENTER_VALID_OPERATION");
                return response;
            }
        }
        if(!StringHelper.isNullorEmpty(request.getWarehouse())) {
            boolean warehouseExists = warehouseDAO.warehouseExists(request.getWarehouse(), businessUnitList);
            if(!warehouseExists){
                response.setMessage("PLEASE_ENTER_VALID_WAREHOUSE");
                return response;
            }
        }

        IpPgrpToCrit ipPgrpToCrit = new IpPgrpToCrit();
        IpPgrpToCritExt ipPgrpToCritExt = new IpPgrpToCritExt();
        BeanUtils.copyProperties(request, ipPgrpToCrit);
        ipPgrpToCrit.setCritCode(request.getCriteriaCode());
        long ipPgrpToCritPk = request.getIpPgrpToCritPk();

        if(existingCriteria.size() > 0 && "I".equals(existingCriteria.get(0).getrStatus())) {
            ipPgrpToCritPk = existingCriteria.get(0).getIpPgrpToCritPk();
            ipPgrpToCrit.setIpPgrpToCritPk(ipPgrpToCritPk);
            if(!request.isIsNew()) {
                ipPgrpToCritExt.setIpPgrpToCritPk(request.getIpPgrpToCritPk());
                ipPgrpToCritExt.setRStatus("I");
                ipPgrpToCritExt.setRevisedBy(request.getLoginId());
                ipPgrpToCritExt.setDateRevised(dateUtils.getCurrentUTCDate());
                criteriaDAO.saveOrUpdate(ipPgrpToCritExt);
            }
        }
        criteriaDAO.saveOrUpdate(ipPgrpToCrit);

        BeanUtils.copyProperties(request, ipPgrpToCritExt);
        ipPgrpToCritExt.setRevisedBy(request.getLoginId());
        ipPgrpToCritExt.setDateRevised(dateUtils.getCurrentUTCDate());
        ipPgrpToCritExt.setRStatus("A");

        if(ipPgrpToCritPk == 0L){
            ipPgrpToCritPk = criteriaDAO.getIpPgrptoCrit(request.getPartGroup(), request.getCriteriaCode(), request.getWarehouse(), request.getBusinessUnit()).getIpPgrpToCritPk();
        }
        ipPgrpToCritExt.setIpPgrpToCritPk(ipPgrpToCritPk);

        criteriaDAO.saveOrUpdate(ipPgrpToCritExt);

        return response;
    }

    public BaseDTO createOrUpdateMultiplePgToCommonCriteria(PartGroupToCommonCriteriaListRequestDTO request)throws Exception{
        BaseDTO response = new BaseDTO();
        List<String> businessUnitList;
        boolean updateNeeded = false;
        boolean duplicate = false;
        for(PartGroupToCommonCriteriaRequestDTO pgToCrit : request.getPgToCritList()) {
            businessUnitList = businessUnitService.getChildParentBusinessUnitList(pgToCrit.getBusinessUnit());
            List<IpPgrpToCrit> existingCriteria = criteriaDAO.getIpPgrpToCritList(pgToCrit.getPartGroup(), pgToCrit.getCriteriaCode(), pgToCrit.getWarehouse(), businessUnitList);
            if((existingCriteria.size() > 0 && "A".equals(existingCriteria.get(0).getrStatus()))
                    || existingCriteria.size() > 1 ){
                duplicate = true;
            }
            else{
                updateNeeded = true;
                criteriaDAO.createOrUpdatePartGroupToCommonCriteria(pgToCrit, businessUnitList);
            }
        }
        if(duplicate) {
            if(updateNeeded) {
                response.setMessage("DUPLICATE_CRITERIA_EXISTS");
                response.setMessageType(EnumTypes.MESSAGE_TYPE.WARNING);
            }
            else {
                response.setMessage("DUPLICATE_CRITERIA_EXISTS");
                return response;
            }
        }
        return response;
    }

    public BaseDTO deletePartGroupToCommonCriteria(PartGroupToCommonCriteriaRequestDTO request)throws Exception{
        BaseDTO response = new BaseDTO();
        criteriaDAO.deletePartGroupToCommonCriteria( request );
        return response;
    }

    private boolean hasDuplicateCriteriaForPartGroup(PartGroupToCommonCriteriaRequestDTO req, List<IpPgrpToCrit> existingCriteria) {
        if((req.isIsNew() && existingCriteria.size() > 0 && "A".equals(existingCriteria.get(0).getrStatus()))
                || existingCriteria.size() > 1 ){
            return true;
        }
        if(!req.isIsNew() && existingCriteria.size() > 0 && existingCriteria.get(0).getCritCode().equals(req.getCriteriaCode())
                && existingCriteria.get(0).getIpPgrpToCritPk() != req.getIpPgrpToCritPk()) {
            return true;
        }

        return false;
    }
}
