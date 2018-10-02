// LINT_TAG 53D3373F94925219672A1560ABE94870A68F330D071626F0D127938D5D025332
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.DispositionCodesDAO;
import com.tiptech.tipqadatamodel.dao.GApprovalGroupsDAO;
import com.tiptech.tipqadatamodel.dao.LocationDAO;
import com.tiptech.tipqadatamodel.dao.NcTypeDAO;
import com.tiptech.tipqadatamodel.dao.NonconformanceGeneralDAO;
import com.tiptech.tipqadatamodel.domain.GApprGroups;
import com.tiptech.tipqadatamodel.domain.GDispCodes;
import com.tiptech.tipqadatamodel.domain.GLocationCodes;
import com.tiptech.tipqadatamodel.domain.NcApprovals;
import com.tiptech.tipqadatamodel.domain.NcTaskPlanTemplateUpper;
import com.tiptech.tipqadatamodel.domain.NcTypDisCdRel;
import com.tiptech.tipqadatamodel.domain.NcTypeHist;
import com.tiptech.tipqadatamodel.domain.NcTypeTaskPlanTemplate;
import com.tiptech.tipqadatamodel.dto.NcTypeCaRelationRequestDTO;
import com.tiptech.tipqadatamodel.dto.NcTypeCaRelationResponseDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.TaskPlanTemplateForNcTypeDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import com.tiptech.tipqaservices.dto.CreateOrUpdateNcApprovalGroupRequestDTO;
import com.tiptech.tipqaservices.dto.GetApprovalGroupByNcTypeListRequestDTO;
import com.tiptech.tipqaservices.dto.GetDispositionCodeListResponseDTO;
import com.tiptech.tipqaservices.dto.GetTaskPlanTemplateListForNcTypeRequestDTO;
import com.tiptech.tipqaservices.dto.GetTaskPlanTemplateListForNcTypeResponseDTO;
import com.tiptech.tipqaservices.dto.NcTypeHistoryListResponseDTO;
import com.tiptech.tipqaservices.dto.NcTypeRequestDTO;
import com.tiptech.tipqaservices.dto.UpdateTaskPlanTemplateListForNcTypeRequestDTO;
import java.util.List;
import static java.util.Objects.isNull;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

/**
 *
 * @author Dhaivat
 */

@Service(value = "NcTypeService")
@Scope("singleton")
public class NcTypeService {
    
    final static Logger logger = LogManager.getLogger(NcTypeService.class);
    
    @Autowired
    private NcTypeDAO ncTypeDAO;
    
    @Autowired
    private BusinessUnitService businessUnitService;
    
    @Autowired
    private DispositionCodesDAO dispositionCodesDAO;
    
    @Autowired
    private GApprovalGroupsDAO gApprovalGroupsDAO;
    
    @Autowired
    private NonconformanceGeneralDAO nonconformanceGeneralDAO;
    
    @Autowired
    private DateUtils dateUtils;
    
    @Autowired
    private UserInfo userInfo;
    
    @Autowired
    private LocationDAO locationDAO;
    
    
    public NcTypeHistoryListResponseDTO getNcTypeHistList(NcTypeRequestDTO request){
        NcTypeHistoryListResponseDTO response = new NcTypeHistoryListResponseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        List<NcTypeHist> ncTypeHistList =  ncTypeDAO.getNcTypeHistoryList(request.getTypeCode(), businessUnitList);
        response.setNcTypeHistList(ncTypeHistList);
        return response;
    }
    
    public NcTypeCaRelationResponseDTO getNcTypeCaRelation(NcTypeCaRelationRequestDTO request) throws Exception{
        NcTypeCaRelationResponseDTO response = new NcTypeCaRelationResponseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        response.setCaRelation(ncTypeDAO.getNcTypeCaRelation(businessUnitList, request.getNcType()));
        return response;
    }
  
    public GetApprovalGroupByNcTypeListRequestDTO getApprovalGroupByNcType(NcTypeRequestDTO aRequest){
        GetApprovalGroupByNcTypeListRequestDTO response = new GetApprovalGroupByNcTypeListRequestDTO();
        List<NcApprovals> ncApprovalsList =  ncTypeDAO.getNcApprovalsByType(aRequest.getTypeCode(), aRequest.getBusinessUnit());
        for(NcApprovals ncApproval: ncApprovalsList){
            ncApproval.setIsEdited("F");
            ncApproval.setIsNew("F");
            ncApproval.setIsDelete("F");
        }
        response.setApprovalGroupList(ncApprovalsList);
        return response;
    }
    
    public BaseDTO createOrUpdateNcApprovalGroup(CreateOrUpdateNcApprovalGroupRequestDTO request)throws Exception{
        BaseDTO response = new BaseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        List<NcApprovals> ncApprovalsRequestList =  request.getNcApprovalsList();
        for(NcApprovals element: ncApprovalsRequestList){
            if(!element.getIsDelete().equals("T") && ( element.getIsNew().equals("T") || element.getIsEdited().equals("T"))){
                if(!isNullorEmpty(element.getDisposition())){
                    if(element.getDisposition().contains("%") || element.getDisposition().contains("_")){
                        response.setMessage("INVALID_DISPOSITION");
                        return response;
                    }
                    GDispCodes gDispCodes = dispositionCodesDAO.getDisposition(element.getDisposition(), businessUnitList);
                    boolean dispCodeExist = !isNull(gDispCodes) && gDispCodes.getRStatus().equals("A");
                    if(!dispCodeExist){
                        response.setMessage("INVALID_DISPOSITION");
                        return response;
                    }
                }
                if(!isNullorEmpty(element.getApprovalGroup())){
                    if(element.getApprovalGroup().contains("%") || element.getApprovalGroup().contains("_")){
                        response.setMessage("INVALID_APPROVAL_GROUP");
                        return response;
                    }
                    GApprGroups apprRecord = gApprovalGroupsDAO.getGApprovalGroups(businessUnitList, element.getApprovalGroup());
                    boolean apprExist = !isNull(apprRecord);
                    if(!apprExist){
                        response.setMessage("INVALID_APPROVAL_GROUP");
                        return response;
                    }
                }
                
                if(!isNullorEmpty(element.getLocateCode())){
                    if(element.getLocateCode().contains("%") || element.getLocateCode().contains("_")){
                        response.setMessage("INVALID_LOCATION_CODE");
                        return response;
                    }
                    GLocationCodes locationRecord = locationDAO.getLocationCodeByModule(businessUnitList, "NC", element.getLocateCode());
                    boolean locationExist = !isNull(locationRecord);
                    if(!locationExist){
                        response.setMessage("INVALID_LOCATION_CODE");
                        return response;
                    }
                }

                boolean realtionExist = isApprovalGroupExist(request.getTypeCode(),element.getBusinessUnit(), element.getDisposition(), element.getApprovalGroup(), response);
                if(realtionExist){
                    return response;
                }

                if(isNullorEmpty(element.getApplyToWa()) || (!element.getApplyToWa().equalsIgnoreCase("T") && !element.getApplyToWa().equalsIgnoreCase("F"))){
                    response.setMessage("INVALID_WA");
                    return response;
                }
            }
        }
        
        for(NcApprovals element: ncApprovalsRequestList){
            if(!isNullorEmpty(element.getIsDelete()) && element.getIsDelete().equals("T")){
                ncTypeDAO.deleteNcApproval(element);
            }
            else if(!isNullorEmpty(element.getIsNew()) && element.getIsNew().equals("T")){
                element.setDateModified(dateUtils.getCurrentDBDate());
                element.setWhoModified(userInfo.getLoginId());
                ncTypeDAO.updateSaveNcApproval(element, true);
            }
            else{
                if(!isNullorEmpty(element.getIsEdited()) && element.getIsEdited().equals("T")){
                    element.setDateModified(dateUtils.getCurrentDBDate());
                    element.setWhoModified(userInfo.getLoginId());
                    ncTypeDAO.updateSaveNcApproval(element, false);
                }
            }
        }
        
        return response;
    }
    
    private boolean isApprovalGroupExist(String ncType, String businessUnit, String disposition, String approvalGroup, BaseDTO response){
        boolean isRelationExist = false;
        NcApprovals result = ncTypeDAO.getNcApprovalsByTypeDispositionAndApprovalGrp(ncType, businessUnit,  disposition,  approvalGroup);
        if(result != null){
            isRelationExist = true;
            response.setMessage("RELATION_EXIST");
        }
        return isRelationExist;
    }
    
    public GetTaskPlanTemplateListForNcTypeResponseDTO getTaskPlanTemplateListForNcType(GetTaskPlanTemplateListForNcTypeRequestDTO aRequest){
        GetTaskPlanTemplateListForNcTypeResponseDTO response = new GetTaskPlanTemplateListForNcTypeResponseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(aRequest.getBusinessUnit());
        List<TaskPlanTemplateForNcTypeDTO> taskPlanTemplateList =
                ncTypeDAO.getTaskPlanTemplateListForNcType(aRequest.getNcType(), businessUnitList);
        for(TaskPlanTemplateForNcTypeDTO taskPlanTemplate : taskPlanTemplateList) {
            taskPlanTemplate.setIsEdited("F");
            taskPlanTemplate.setIsNew("F");
            taskPlanTemplate.setIsDelete("F");
        }
        response.setTaskPlanTemplateList(taskPlanTemplateList);
        return response;
    }
    
    public BaseDTO updateTaskPlanTemplateListForNcType(UpdateTaskPlanTemplateListForNcTypeRequestDTO request)throws Exception{
        BaseDTO response = new BaseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        List<TaskPlanTemplateForNcTypeDTO> taskPlanTemplateList =  request.getTaskPlanTemplateList();
        for(TaskPlanTemplateForNcTypeDTO element: taskPlanTemplateList){
            if(!"T".equals(element.getIsDelete()) && ( "T".equals(element.getIsNew()) || "T".equals(element.getIsEdited()))){
                if (isNullorEmpty(element.getDisposition()) || element.getDisposition().contains("%") || element.getDisposition().contains("_")) {
                    response.setMessage("INVALID_DISPOSITION");
                    return response;
                }
                GDispCodes gDispCodes = dispositionCodesDAO.getDisposition(element.getDisposition(), businessUnitList);
                boolean dispCodeExist = !isNull(gDispCodes) && "A".equals(gDispCodes.getRStatus());
                if (!dispCodeExist) {
                    response.setMessage("INVALID_DISPOSITION");
                    return response;
                }
                if (isNullorEmpty(element.getTemplateName()) || element.getTemplateName().contains("%") || element.getTemplateName().contains("_")) {
                    response.setMessage("INVALID_TASK_PLAN_TEMPLATE");
                    return response;
                }
                List<NcTaskPlanTemplateUpper> taskPlanTemplateRecord = nonconformanceGeneralDAO.getTemplateNameList(element.getTemplateName(), null, businessUnitList);
                boolean apprExist = !taskPlanTemplateRecord.isEmpty();
                if (!apprExist) {
                    response.setMessage("INVALID_TASK_PLAN_TEMPLATE");
                    return response;
                }
                
                if("T".equals(element.getIsNew())) {
                    boolean realtionExist = isTaskPlanTemplateRelationExist(element.getNcType(),element.getBusinessUnit(), element.getDisposition(), element.getTemplateName(), response);
                    if(realtionExist){
                        return response;
                    }
                }
            }
        }
        
        for(TaskPlanTemplateForNcTypeDTO element: taskPlanTemplateList){
            if(!isNullorEmpty(element.getIsDelete()) && "T".equals(element.getIsDelete())){
                ncTypeDAO.deleteTaskPlanTemplateRelation(element);
            }
            else if(!isNullorEmpty(element.getIsNew()) && "T".equals(element.getIsNew())){
                element.setDateModified(dateUtils.getCurrentDBDate());
                element.setWhoModified(userInfo.getLoginId());
                ncTypeDAO.updateSaveTaskPlanTemplateRelation(element, true);
            }
            else{
                if(!isNullorEmpty(element.getIsEdited()) && "T".equals(element.getIsEdited())){
                    element.setDateModified(dateUtils.getCurrentDBDate());
                    element.setWhoModified(userInfo.getLoginId());
                    ncTypeDAO.updateSaveTaskPlanTemplateRelation(element, false);
                }
            }
        }
        
        return response;
    }
    
    private boolean isTaskPlanTemplateRelationExist(String ncType, String businessUnit, String disposition, String templateName, BaseDTO response){
        boolean isRelationExist = false;
        NcTypeTaskPlanTemplate result = ncTypeDAO.getTaskPlanTemplateRelationByNcTypeDispositionAndTemplateName(ncType, businessUnit,  disposition,  templateName);
        if(result != null){
            isRelationExist = true;
            response.setMessage("DUPLICATE_RECORD");
        }
        return isRelationExist;
    }
    
    
    public GetDispositionCodeListResponseDTO getDispositionCodeListForNcType(NcTypeRequestDTO request){
        GetDispositionCodeListResponseDTO response = new GetDispositionCodeListResponseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        List<NcTypDisCdRel> ncTypeToDispList = dispositionCodesDAO.getNcTypeToDispCodeDataByNcType(businessUnitList, request.getTypeCode());
        if(!isNull(ncTypeToDispList) && !ncTypeToDispList.isEmpty()){
            response.setgNcTypeToDispCodeList(ncTypeToDispList);
        }
        else{
            List<GDispCodes> gDispCodeList = dispositionCodesDAO.getAllDispositionCodes(businessUnitList);
            response.setgDispCodes(gDispCodeList);
        }
        
        return response;
    }

    
}
