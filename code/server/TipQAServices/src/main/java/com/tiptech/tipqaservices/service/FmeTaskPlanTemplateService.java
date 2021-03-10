// LINT_TAG 36BC840B96DD169335748643D459D6C212AEA9EA6783E99B04527997FC18E7F1
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.FmeTaskPlanTemplateDAO;
import com.tiptech.tipqadatamodel.domain.FmeTaskPlanTemplateLower;
import com.tiptech.tipqadatamodel.domain.FmeTaskPlanTemplateUpper;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import com.tiptech.tipqadatamodel.dto.FmeTaskPlanTemplateLowerDetailsDTO;
import com.tiptech.tipqadatamodel.dto.FmeTaskPlanTemplateUpperRequestDTO;
import com.tiptech.tipqadatamodel.dto.validationAssignToDataResponseDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.FmeTaskPlanTemplateDTO;
import com.tiptech.tipqaservices.dto.FmeTaskPlanTemplateListRequestDTO;
import com.tiptech.tipqaservices.dto.FmeTaskPlanTemplateListResponseDTO;
import com.tiptech.tipqaservices.dto.FmeTaskPlanTemplateLowerListResponseDTO;
import com.tiptech.tipqaservices.dto.FmeTaskPlanTemplateUpperResponseDTO;
import com.tiptech.tipqaservices.dto.FmeTaskPlanTemplatesResponseDTO;
import com.tiptech.tipqaservices.dto.ResultDTO;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.apache.maven.shared.utils.StringUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

import java.lang.reflect.InvocationTargetException;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.List;

import static com.tiptech.tipqadatamodel.util.PropertyHelper.copyProperties;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;

/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

/**
 *
 * @author Vinod Odapally
 */
@Service(value = "FmeTaskPlanTemplateService")
@Scope("singleton")
public class FmeTaskPlanTemplateService {

    final static Logger logger = LogManager.getLogger(FmeTaskPlanTemplateService.class);

    @Autowired
    private BusinessUnitService businessUnitService;

    @Autowired
    private FmeTaskPlanTemplateDAO fmeTaskPlanTemplateDAO;

    @Autowired
    private DateUtils dateUtils;
    
    @Autowired
    private UserInfo userInfo;
    
    @Autowired
    private NonconformanceService nonconformanceService;

    public FmeTaskPlanTemplatesResponseDTO getFmeTaskPlanTemplate(FmeTaskPlanTemplateListRequestDTO request) {
        FmeTaskPlanTemplatesResponseDTO response = new FmeTaskPlanTemplatesResponseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        List<FmeTaskPlanTemplateUpper> fmeTaskPlanTemplateUpperList = fmeTaskPlanTemplateDAO.getFmeTaskPlanTemplate(request.getTemplateName(),
                request.getTemplateDesc(), request.getAppliesToFME(), request.getRStatus(), businessUnitList);

        List<FmeTaskPlanTemplateDTO> fmeTaskPlanTemplateDtoList = new ArrayList();
        if (!fmeTaskPlanTemplateUpperList.isEmpty()) {
            for (FmeTaskPlanTemplateUpper fmeTaskPlanTemplateUpper : fmeTaskPlanTemplateUpperList) {
                FmeTaskPlanTemplateDTO temp = new FmeTaskPlanTemplateDTO();
                List<FmeTaskPlanTemplateLowerDetailsDTO> fmeTaskPlanLowerList = fmeTaskPlanTemplateDAO.getFmeTaskPlanTemplateLowerList(fmeTaskPlanTemplateUpper.getTemplateULSN(), businessUnitList);
                temp.setFmeTaskPlanTemplateUpper(fmeTaskPlanTemplateUpper);
                temp.setFmeTaskPlanTemplateLower(fmeTaskPlanLowerList);
                fmeTaskPlanTemplateDtoList.add(temp);
            }
        }

        response.setTaskPlanTemplates(fmeTaskPlanTemplateDtoList);
        return response;
    }

    public ResultDTO saveOrUpdateFmeTaskPlanTempalte(FmeTaskPlanTemplateUpperRequestDTO req) throws Throwable {
        ResultDTO response = new ResultDTO();
        List<String> buList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        FmeTaskPlanTemplateUpper fmeTaskPlanTemplateUpper = new FmeTaskPlanTemplateUpper();
        fmeTaskPlanTemplateUpper = fmeTaskPlanTemplateDAO.getFmeTaskPlanTemplate(buList, req.getTemplateName(), req.getTemplateULSN(), req.getRstatus());
        if (fmeTaskPlanTemplateUpper != null && req.getTemplateULSN() == 0) {
            response.setMessage("DUPLICATE_TEMPLATE_NAME");
        } else {
            if (req.getTemplateULSN() == 0) {
                fmeTaskPlanTemplateUpper = new FmeTaskPlanTemplateUpper();
                copyProperties(req, fmeTaskPlanTemplateUpper);
                fmeTaskPlanTemplateUpper.setRStatus("A");
               if (fmeTaskPlanTemplateUpper.getFmeTaskPlanTemplateLower()!= null && fmeTaskPlanTemplateUpper.getFmeTaskPlanTemplateLower().size() > 0 ) {
                    List<FmeTaskPlanTemplateLower> fmeTaskPlanTemplateLoweList = new ArrayList<FmeTaskPlanTemplateLower>();
                    for (FmeTaskPlanTemplateLower fmeTaskPlanTemplateLower : fmeTaskPlanTemplateUpper.getFmeTaskPlanTemplateLower()) {
                        fmeTaskPlanTemplateLoweList.add(fmeTaskPlanTemplateLower);
                    }
                    fmeTaskPlanTemplateUpper.setFmeTaskPlanTemplateLower(fmeTaskPlanTemplateLoweList);

                }
                boolean trueOFalse = fmeTaskPlanTemplateDAO.saveOrUpdateFmeTaskPlanTemplate(fmeTaskPlanTemplateUpper);
                if (trueOFalse) {
                    response = forAllmessages(req);
                }
            } else {
                fmeTaskPlanTemplateUpper.setTemplateDesc(req.getTemplateDesc());
                if (req.isIsDeleted()) {
                    if (req.getRstatus().equals("A")) {
                        fmeTaskPlanTemplateUpper.setRStatus("I");
                    }
                    if (req.getRstatus().equals("I")) {
                        fmeTaskPlanTemplateUpper.setRStatus("A");
                    }
                }
                 if (req.getFmeTaskPlanTemplateLower().size() > 0) {
                    List<FmeTaskPlanTemplateLower> fmeTaskPlanTemplateLoweList = new ArrayList<FmeTaskPlanTemplateLower>();
                    for (FmeTaskPlanTemplateLower fmeTaskPlanTemplateLower : req.getFmeTaskPlanTemplateLower()) {
                        //FmeTaskPlanTemplateLower fmeTaskPlanTemplateLowerExisted = null;
                        //fmeTaskPlanTemplateLowerExisted = fmeTaskPlanTemplateDAO.getFmeTaskPlanTemplateLowerData(fmeTaskPlanTemplateLower.getTemplateLLSN(), fmeTaskPlanTemplateLower.getBusinessUnit());
                        
                        fmeTaskPlanTemplateLoweList.add(fmeTaskPlanTemplateLower);
                    }
                    fmeTaskPlanTemplateUpper.setFmeTaskPlanTemplateLower(fmeTaskPlanTemplateLoweList);

                }
                boolean trueOFalse = fmeTaskPlanTemplateDAO.saveOrUpdateFmeTaskPlanTemplate(fmeTaskPlanTemplateUpper);
                if (trueOFalse) {
                    response = forAllmessages(req);
                }
            }
        }
        return response;
    }

    public FmeTaskPlanTemplateListResponseDTO getFmeTaskPlanTemplateUpperList(FmeTaskPlanTemplateUpperRequestDTO req) {
        FmeTaskPlanTemplateListResponseDTO response = new FmeTaskPlanTemplateListResponseDTO();
        List<String> buList = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        String rstat = req.getRstatus();
        if (StringUtils.isEmpty(rstat)) {
            rstat = "A";
        }
        List<FmeTaskPlanTemplateUpper> result = fmeTaskPlanTemplateDAO.getFmeTaskPlanTemplateUpperList(req.getTemplateName(), req.getTemplateDesc(), req.getAppliesToFME(), rstat, buList);
        response.setFmeTaskPlanTemplateUpper(result);
        return response;
    }
    
    public FmeTaskPlanTemplateUpperResponseDTO saveOrUpdateFmeTaskPlanTemplateUpper(FmeTaskPlanTemplateUpperResponseDTO req) throws Throwable {
        FmeTaskPlanTemplateUpperResponseDTO response = new FmeTaskPlanTemplateUpperResponseDTO();
        List<String> buList = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        FmeTaskPlanTemplateUpper fmeTaskPlanTemplateUpper = new FmeTaskPlanTemplateUpper();
        fmeTaskPlanTemplateUpper = fmeTaskPlanTemplateDAO.getFmeTaskPlanTemplate(buList, req.getTaskTemplate().getTemplateName(), req.getTaskTemplate().getTemplateULSN(), req.getTaskTemplate().getRStatus());
        if (fmeTaskPlanTemplateUpper != null && (req.getTaskTemplate().getTemplateULSN() == 0 || req.isIsNew() == true)) {
            response.setMessage("DUPLICATE_TEMPLATE_NAME");
        } else {
            fmeTaskPlanTemplateUpper = req.getTaskTemplate();
            fmeTaskPlanTemplateUpper.setDateModified(dateUtils.getCurrentDBDate());
            fmeTaskPlanTemplateUpper.setWhoModified(userInfo.getLoginId());
            if(req.isIsNew()) {
                ZNextId fmeTaskPlanTemplateUpperNext = null;
                fmeTaskPlanTemplateUpperNext = fmeTaskPlanTemplateDAO.getNext("FME_TASK_PLAN_TEMPLATE_UPPER", fmeTaskPlanTemplateUpper.getBusinessUnit(), "TEMPLATE_ULSN");
                fmeTaskPlanTemplateUpper.setTemplateULSN(fmeTaskPlanTemplateUpperNext.getNextId());
                fmeTaskPlanTemplateDAO.saveOrUpdate(fmeTaskPlanTemplateUpper);
            } else {  
                fmeTaskPlanTemplateDAO.saveOrUpdate(fmeTaskPlanTemplateUpper);
            }
            fmeTaskPlanTemplateUpper = fmeTaskPlanTemplateDAO.getFmeTaskPlanTemplate(buList, req.getTaskTemplate().getTemplateName(), req.getTaskTemplate().getTemplateULSN(), req.getTaskTemplate().getRStatus());
            response.setTaskTemplate(fmeTaskPlanTemplateUpper);
        }
        return response;
    }
    
    public FmeTaskPlanTemplateLowerListResponseDTO getFmeTaskPlanTemplateLowerList(FmeTaskPlanTemplateUpperRequestDTO req) {
        FmeTaskPlanTemplateLowerListResponseDTO response = new FmeTaskPlanTemplateLowerListResponseDTO();
        List<String> buList = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        List<FmeTaskPlanTemplateLowerDetailsDTO> result = fmeTaskPlanTemplateDAO.getFmeTaskPlanTemplateLowerList(req.getTemplateULSN(), buList);
        response.setLowerTemplateList(result);
        return response;
    }
    
    public FmeTaskPlanTemplateLowerListResponseDTO saveOrUpdateOrDeleteFmeTaskPlanTemplateLowerList(FmeTaskPlanTemplateLowerListResponseDTO req) throws IllegalAccessException, InvocationTargetException, SQLException, Exception {
        FmeTaskPlanTemplateLowerListResponseDTO response = new FmeTaskPlanTemplateLowerListResponseDTO();
//        List<String> buList = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        List<FmeTaskPlanTemplateLowerDetailsDTO> relationList = req.getLowerTemplateList();
        List<FmeTaskPlanTemplateLowerDetailsDTO> resultList = new ArrayList<>();
        for(FmeTaskPlanTemplateLowerDetailsDTO relation: relationList){
            FmeTaskPlanTemplateLower lowerRecord = new FmeTaskPlanTemplateLower();
            org.apache.commons.beanutils.BeanUtils.copyProperties(lowerRecord, relation);
            if(req.isIsDeleting()) {
                fmeTaskPlanTemplateDAO.deleteObject(lowerRecord);
            } else {
                if(!isNullorEmpty(lowerRecord.getAssignTo())){
                   validationAssignToDataResponseDTO validationResp = nonconformanceService.validateAssignToData(lowerRecord.getAssignTo());
                    if(!isNullorEmpty(validationResp.getMessage())){
                       response.setMessage(validationResp.getMessage());
                       continue;
                    } 
                }
                lowerRecord.setDateModified(dateUtils.getCurrentDBDate());
                lowerRecord.setWhoModified(userInfo.getLoginId());
                if (req.isIsNew()) {
                    ZNextId fmeTaskPlanTemplateLowerNext = null;
                    fmeTaskPlanTemplateLowerNext = fmeTaskPlanTemplateDAO.getNext("FME_TASK_PLAN_TEMPLATE_LOWER", lowerRecord.getBusinessUnit(), "TEMPLATE_LLSN");
                    lowerRecord.setTemplateLLSN(fmeTaskPlanTemplateLowerNext.getNextId());
                    fmeTaskPlanTemplateDAO.saveOrUpdate(lowerRecord);
                } else {
                    fmeTaskPlanTemplateDAO.saveOrUpdate(lowerRecord);
                }
                FmeTaskPlanTemplateLower taskPlanTemplateLower = fmeTaskPlanTemplateDAO.getUniqueFmeTaskPlanTemplateLower(lowerRecord.getTemplateLLSN(), lowerRecord.getBusinessUnit());
                FmeTaskPlanTemplateLowerDetailsDTO details = new FmeTaskPlanTemplateLowerDetailsDTO();
                copyProperties(taskPlanTemplateLower, details);
                resultList.add(details);
            }
        }
        response.setLowerTemplateList(resultList);
        return response;
    }

    public ResultDTO forAllmessages(FmeTaskPlanTemplateUpperRequestDTO req) {
        ResultDTO response = new ResultDTO();
        boolean success = true;
        if (req.getTemplateULSN() != 0) {
            if (req.isIsDeleted()) {
                if (req.getRstatus().equals("I")) {
                    response.setMessage("RECORD_RE_ACTIVE");
                    response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
                    response.setSuccess(success);
                } else {
                    response.setMessage("RECORD_DELETED");
                    response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
                    response.setSuccess(success);
                }
            } else {
                response.setMessage("RECORD_UPDATED");
                response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
                response.setSuccess(success);
            }
        } else {
            response.setMessage("RECORD_SAVE");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
            response.setSuccess(success);
        }
        return response;

    }

}
