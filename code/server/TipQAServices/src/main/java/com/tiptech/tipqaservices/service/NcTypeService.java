// LINT_TAG 734C2FDAB94C59C60C239438F47F02A61EE5EE99F182FBDDC17E7CA329CE9EBA
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.CaTypeDAO;
import com.tiptech.tipqadatamodel.dao.DefectCodesDAO;
import com.tiptech.tipqadatamodel.dao.DispositionCodesDAO;
import com.tiptech.tipqadatamodel.dao.GApprovalGroupsDAO;
import com.tiptech.tipqadatamodel.dao.GCauseCodesDAO;
import com.tiptech.tipqadatamodel.dao.LocationDAO;
import com.tiptech.tipqadatamodel.dao.NcProcessReportDAO;
import com.tiptech.tipqadatamodel.dao.NcTypeDAO;
import com.tiptech.tipqadatamodel.dao.NcTypeRptTypeRelDAO;
import com.tiptech.tipqadatamodel.dao.NonconformanceGeneralDAO;
import com.tiptech.tipqadatamodel.domain.CaType;
import com.tiptech.tipqadatamodel.domain.GApprGroups;
import com.tiptech.tipqadatamodel.domain.GCauseCodes;
import com.tiptech.tipqadatamodel.domain.GDefectCodes;
import com.tiptech.tipqadatamodel.domain.GDispCodes;
import com.tiptech.tipqadatamodel.domain.GLocationCodes;
import com.tiptech.tipqadatamodel.domain.GSecToNcType;
import com.tiptech.tipqadatamodel.domain.NcApprovals;
import com.tiptech.tipqadatamodel.domain.NcProcessReport;
import com.tiptech.tipqadatamodel.domain.NcTaskPlanTemplateUpper;
import com.tiptech.tipqadatamodel.domain.NcTypDefCdRel;
import com.tiptech.tipqadatamodel.domain.NcTypDisCdRel;
import com.tiptech.tipqadatamodel.domain.NcType;
import com.tiptech.tipqadatamodel.domain.NcTypeCaTypeRel;
import com.tiptech.tipqadatamodel.domain.NcTypeCcCdRel;
import com.tiptech.tipqadatamodel.domain.NcTypeHist;
import com.tiptech.tipqadatamodel.domain.NcTypeRptTypeRel;
import com.tiptech.tipqadatamodel.domain.NcTypeTaskPlanTemplate;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.GetNcTypeToNcProcessReportTypeResponseDTO;
import com.tiptech.tipqadatamodel.dto.NcTypeCaRelationRequestDTO;
import com.tiptech.tipqadatamodel.dto.NcTypeCaRelationResponseDTO;
import com.tiptech.tipqadatamodel.dto.TaskPlanTemplateForNcTypeDTO;
import com.tiptech.tipqadatamodel.dto.UpdateNcTypeCaRelationRequestDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.CreateOrUpdateNcApprovalGroupRequestDTO;
import com.tiptech.tipqaservices.dto.CreateOrUpdateNcProcReportTypeRequestDTO;
import com.tiptech.tipqaservices.dto.CreateUpdateDeleteNcTypeToCauseCodeRequestDTO;
import com.tiptech.tipqaservices.dto.CreateUpdateDeleteNcTypeToDefectCodeRequestDTO;
import com.tiptech.tipqaservices.dto.CreateUpdateDeleteNcTypeToDispCodeRequestDTO;
import com.tiptech.tipqaservices.dto.GetApprovalGroupByNcTypeListRequestDTO;
import com.tiptech.tipqaservices.dto.GetDispositionCodeListResponseDTO;
import com.tiptech.tipqaservices.dto.GetNcProcessReportListResponseDTO;
import com.tiptech.tipqaservices.dto.GetNcTypeToCauseCodeListResponseDTO;
import com.tiptech.tipqaservices.dto.GetNcTypeToDefectCodeListResponseDTO;
import com.tiptech.tipqaservices.dto.GetNcTypeToDispCodeListResponseDTO;
import com.tiptech.tipqaservices.dto.GetTaskPlanTemplateListForNcTypeRequestDTO;
import com.tiptech.tipqaservices.dto.GetTaskPlanTemplateListForNcTypeResponseDTO;
import com.tiptech.tipqaservices.dto.NcBaseDTO;
import com.tiptech.tipqaservices.dto.NcTypeHistoryListResponseDTO;
import com.tiptech.tipqaservices.dto.NcTypeRequestDTO;
import com.tiptech.tipqaservices.dto.UpdateTaskPlanTemplateListForNcTypeRequestDTO;
import com.tiptech.tipqaservices.dto.UpdateTaskPlanTemplateListForNcTypeResponseDTO;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.HashSet;
import java.util.List;
import java.util.Set;

import static java.util.Objects.isNull;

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
    private SessionFactory sessionFactory;
    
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
    
    @Autowired
    private NcProcessReportDAO ncProcessReportDAO;
    
    @Autowired
    private NcTypeRptTypeRelDAO ncTypeRptTypeRelDAO;
    
    @Autowired
    private GCauseCodesDAO gCauseCodesDAO;
    
    @Autowired
    private  CaTypeDAO  caTypeDAO;
    
    @Autowired
    private  DefectCodesDAO  defectCodesDAO;

    @Autowired
    private CorrectiveActionService correctiveActionService;
    
    public NcTypeHistoryListResponseDTO getNcTypeHistList(NcTypeRequestDTO request){
        NcTypeHistoryListResponseDTO response = new NcTypeHistoryListResponseDTO();
        List<String> businessUnitList = businessUnitService.getChildParentBusinessUnitList(request.getBusinessUnit());
        List<NcTypeHist> ncTypeHistList =  ncTypeDAO.getNcTypeHistoryList(request.getTypeCode(), businessUnitList);
        response.setNcTypeHistList(ncTypeHistList);
        return response;
    }
    
    public NcTypeCaRelationResponseDTO getNcTypeCaRelation(NcTypeCaRelationRequestDTO request) {
        NcTypeCaRelationResponseDTO response = new NcTypeCaRelationResponseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        response.setCaRelation(ncTypeDAO.getNcTypeCaRelation(businessUnitList, request.getNcType()));
        response.setCaTypeList(correctiveActionService.getAllowedCaTypes(businessUnitList, null, "F"));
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
        List<String> businessUnitList = businessUnitService.getChildParentBusinessUnitList(request.getBusinessUnit());
        List<NcApprovals> ncApprovalsRequestList =  request.getNcApprovalsList();
        for(NcApprovals element: ncApprovalsRequestList){
            if(!element.getIsDelete().equals("T") && ( element.getIsNew().equals("T") || element.getIsEdited().equals("T"))){
                if(!StringHelper.isNullorEmpty(element.getDisposition())){
                    element.setDisposition(element.getDisposition().toUpperCase());
                    GDispCodes gDispCodes = dispositionCodesDAO.getDisposition(element.getDisposition(), businessUnitList);
                    boolean dispCodeExist = !isNull(gDispCodes) && gDispCodes.getRStatus().equals("A");
                    if(!dispCodeExist){
                        response.setMessage("INVALID_DISPOSITION");
                        return response;
                    }
                }
                if(!StringHelper.isNullorEmpty(element.getApprovalGroup())){
                    element.setApprovalGroup(element.getApprovalGroup().toUpperCase());
                    GApprGroups apprRecord = gApprovalGroupsDAO.getGApprovalGroups(businessUnitList, element.getApprovalGroup());
                    boolean apprExist = !isNull(apprRecord);
                    if(!apprExist){
                        response.setMessage("INVALID_APPROVAL_GROUP");
                        return response;
                    }
                    element.setOrigBusinessUnit(apprRecord.getBusinessUnit());
                }
                
                if(!StringHelper.isNullorEmpty(element.getLocateCode())){
                    element.setLocateCode(element.getLocateCode().toUpperCase());
                    GLocationCodes locationRecord = locationDAO.getLocationCodeByModule(businessUnitList, "NC", element.getLocateCode());
                    boolean locationExist = !isNull(locationRecord);
                    if(!locationExist){
                        response.setMessage("INVALID_LOCATION_CODE");
                        return response;
                    }
                }
                
                if(StringHelper.isNullorEmpty(element.getApplyToWa()) || (!element.getApplyToWa().equalsIgnoreCase("T") && !element.getApplyToWa().equalsIgnoreCase("F"))){
                    response.setMessage("INVALID_WA");
                    return response;
                }

                boolean realtionExist = element.getIsNew().equals("T") && isApprovalGroupExist(request.getTypeCode(),element.getBusinessUnit(), element.getDisposition(), element.getApprovalGroup(), element.getLocateCode(), response);
                if(realtionExist){
                    return response;
                }


            }
        }
        
        for(NcApprovals element: ncApprovalsRequestList){
            if(!StringHelper.isNullorEmpty(element.getIsDelete()) && element.getIsDelete().equals("T")){
                ncTypeDAO.deleteNcApproval(element);
            }
            else if(!StringHelper.isNullorEmpty(element.getIsNew()) && element.getIsNew().equals("T")){
                element.setDateModified(dateUtils.getCurrentUTCDate());
                element.setWhoModified(userInfo.getLoginId());
                ncTypeDAO.updateSaveNcApproval(element, true);
            }
            else{
                if(!StringHelper.isNullorEmpty(element.getIsEdited()) && element.getIsEdited().equals("T")){
                    element.setDateModified(dateUtils.getCurrentUTCDate());
                    element.setWhoModified(userInfo.getLoginId());
                    ncTypeDAO.updateSaveNcApproval(element, false);
                }
            }
        }
        
        return response;
    }
    
    private boolean isApprovalGroupExist(String ncType, String businessUnit, String disposition, String approvalGroup, String locateCode, BaseDTO response){
        boolean isRelationExist = false;
        NcApprovals result = ncTypeDAO.getNcApprovalsByTypeDispositionAndApprovalGrp(ncType, businessUnit,  disposition, locateCode, approvalGroup);
        if(result != null){
            isRelationExist = true;
            response.setMessage("RELATION_EXIST");
        }
        return isRelationExist;
    }
    
    public GetTaskPlanTemplateListForNcTypeResponseDTO getTaskPlanTemplateListForNcType(GetTaskPlanTemplateListForNcTypeRequestDTO aRequest){
        GetTaskPlanTemplateListForNcTypeResponseDTO response = new GetTaskPlanTemplateListForNcTypeResponseDTO();
        List<String> businessUnitList = businessUnitService.getChildParentBusinessUnitList(aRequest.getBusinessUnit());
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
    
    public UpdateTaskPlanTemplateListForNcTypeResponseDTO updateTaskPlanTemplateListForNcType(UpdateTaskPlanTemplateListForNcTypeRequestDTO request)throws Exception{
        UpdateTaskPlanTemplateListForNcTypeResponseDTO response = new UpdateTaskPlanTemplateListForNcTypeResponseDTO();
        List<String> businessUnitList = businessUnitService.getChildParentBusinessUnitList(request.getBusinessUnit());
        List<TaskPlanTemplateForNcTypeDTO> taskPlanTemplateList =  request.getTaskPlanTemplateList();
        for(int i = 0; i < taskPlanTemplateList.size(); i++) {
            TaskPlanTemplateForNcTypeDTO element = taskPlanTemplateList.get(i);
            if(!"T".equals(element.getIsDelete()) && ( "T".equals(element.getIsNew()) || "T".equals(element.getIsEdited()))){
                element.setDisposition(element.getDisposition().toUpperCase());
                GDispCodes gDispCodes = dispositionCodesDAO.getDisposition(element.getDisposition(), businessUnitList);
                boolean dispCodeExist = !isNull(gDispCodes) && "A".equals(gDispCodes.getRStatus());
                if (!dispCodeExist) {
                    response.setMessage("INVALID_DISPOSITION");
                    response.setErrorIndex((long)i);
                    return response;
                }
                NcTaskPlanTemplateUpper taskPlanTemplateRecord = nonconformanceGeneralDAO.getTaskPlanTemplateRecord(element.getTemplateName(), businessUnitList);
                boolean apprExist = taskPlanTemplateRecord != null;
                if (!apprExist) {
                    response.setMessage("INVALID_TASK_PLAN_TEMPLATE");
                    response.setErrorIndex((long)i);
                    return response;
                }
                element.setOrigBusinessUnit(taskPlanTemplateRecord.getBusinessUnit());
                
                if("T".equals(element.getIsNew())) {
                    boolean relationExist = isTaskPlanTemplateRelationExist(element.getNcType(),element.getBusinessUnit(), element.getDisposition(), element.getTemplateName(), response);
                    if(relationExist){
                        response.setErrorIndex((long)i);
                        return response;
                    }
                }
            }
        }
        
        for(TaskPlanTemplateForNcTypeDTO element: taskPlanTemplateList){
            if(!StringHelper.isNullorEmpty(element.getIsDelete()) && "T".equals(element.getIsDelete())){
                ncTypeDAO.deleteTaskPlanTemplateRelation(element);
            }
            else if(!StringHelper.isNullorEmpty(element.getIsNew()) && "T".equals(element.getIsNew())){
                element.setDateModified(dateUtils.getCurrentUTCDate());
                element.setWhoModified(userInfo.getLoginId());
                ncTypeDAO.updateSaveTaskPlanTemplateRelation(element, true);
            }
            else{
                if(!StringHelper.isNullorEmpty(element.getIsEdited()) && "T".equals(element.getIsEdited())){
                    element.setDateModified(dateUtils.getCurrentUTCDate());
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
        List<String> businessUnitList = businessUnitService.getChildParentBusinessUnitList(request.getBusinessUnit());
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

    public GetNcProcessReportListResponseDTO getNcProcessReportTypeRecordsList(NcBaseDTO request){
        GetNcProcessReportListResponseDTO response = new GetNcProcessReportListResponseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        List<NcProcessReport> ncProcessReportList = ncProcessReportDAO.getNcProcessReportTypeRecordsList(businessUnitList);
        response.setProcessReportList(ncProcessReportList);
        return response;
    }
    
    public GetNcTypeToNcProcessReportTypeResponseDTO getNcTypeToNcProcessReportList(NcTypeRequestDTO request){
        GetNcTypeToNcProcessReportTypeResponseDTO response = null;
        if(StringHelper.isNullorEmpty(request.getTypeCode())) {
            response = ncTypeRptTypeRelDAO.getNcTypeToNcProcessReportList(request.getBusinessUnit(), request.getTypeCode());
        } else {
            response = ncTypeRptTypeRelDAO.getNcTypeToNcProcessReportListByOrigBusinessUnit(request.getBusinessUnit(), request.getTypeCode());
        }
        return response;
    }
    
    public BaseDTO createUpdateDeleteNcTypeToNcProcReportTypeRecord(CreateOrUpdateNcProcReportTypeRequestDTO request)throws Exception{
        BaseDTO response = new BaseDTO();
        List<String> businessUnitList = businessUnitService.getChildParentBusinessUnitList(request.getBusinessUnit());
        List<NcTypeRptTypeRel> ncTypeToNcProcessTypeRequestList =  request.getNcTypeToNcProcessTypeList();
        for(NcTypeRptTypeRel element: ncTypeToNcProcessTypeRequestList){
            if(!element.getIsDelete().equals("T") && ( element.getIsNew().equals("T") || element.getIsEdited().equals("T"))){
                if(!StringHelper.isNullorEmpty(element.getNcRptType())){
                    element.setNcRptType(element.getNcRptType().toUpperCase());
                    if(element.getNcRptType().contains("%") || element.getNcRptType().contains("_")){
                        response.setMessage("INVALID_PROCESS_REPORT_TYPE");
                        return response;
                    }
                    NcProcessReport ncProcessReportRecord = ncProcessReportDAO.getNcProcessReportRecordData(element.getNcRptType(), businessUnitList);
                    boolean recordExist = !isNull(ncProcessReportRecord);
                    if(!recordExist){
                        response.setMessage("INVALID_PROCESS_REPORT_TYPE");
                        return response;
                    }
                    element.setOrigBusinessUnit(ncProcessReportRecord.getBusinessUnit());
                }

                boolean realtionExist = isNcTypeRptTypeRelExist(element, response, businessUnitList);
                if(realtionExist){
                    return response;
                }

            }
        }
        
        for(NcTypeRptTypeRel element: ncTypeToNcProcessTypeRequestList){
            if(!StringHelper.isNullorEmpty(element.getIsDelete()) && element.getIsDelete().equals("T")){
                ncTypeRptTypeRelDAO.deleteNcTypeRptTypeRel(element);
            }
            else if(!StringHelper.isNullorEmpty(element.getIsNew()) && element.getIsNew().equals("T")){
                element.setDateModified(dateUtils.getCurrentUTCDate());
                element.setWhoModified(userInfo.getLoginId());
                ncTypeRptTypeRelDAO.saveOrUpdateNcTypeRptTypeRel(element, true);
            }
            else{
                if(!StringHelper.isNullorEmpty(element.getIsEdited()) && element.getIsEdited().equals("T")){
                    element.setDateModified(dateUtils.getCurrentUTCDate());
                    element.setWhoModified(userInfo.getLoginId());
                    ncTypeRptTypeRelDAO.saveOrUpdateNcTypeRptTypeRel(element, false);
                }
            }
        }
        
        return response;
    }
    
    private boolean isNcTypeRptTypeRelExist(NcTypeRptTypeRel element, BaseDTO response, List<String> businessUnitList){
        boolean isRelationExist = false;
        NcTypeRptTypeRel result = ncTypeRptTypeRelDAO.getNcTypeToNcProcessReportRecord(element.getNcRptType(), businessUnitList, element.getNcType());
        if(result != null){
            isRelationExist = true;
            response.setMessage("RELATION_EXIST");
        }
        return isRelationExist;
    }
    
    public NcTypeCaRelationResponseDTO updateNcTypeCaRelation(UpdateNcTypeCaRelationRequestDTO req) throws Exception{
        NcTypeCaRelationResponseDTO response = new NcTypeCaRelationResponseDTO();
        //List<String> caTypes = new ArrayList<>();
        Set<String> caTypes = new HashSet(); 
        for(CaType rel : req.getCaTypeRelation()){
            if(!caTypes.add(rel.getType())){
                response.setMessage("DUPLICATE_NC_RELATION_EXISTS");
                return response;
            }
        }
        
        Session session = sessionFactory.openSession();
        Transaction tx = session.beginTransaction();
        tx.setTimeout(10000);
        
        try {
            ncTypeDAO.deleteNcTypeCaRelation(req.getNcType(), req.getBusinessUnit(), session);
            List<String> businessUnitList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
            for(String temp : caTypes){
                CaType caType = caTypeDAO.getCaType(businessUnitList, temp);
                NcTypeCaTypeRel ncTypeCaTypeRel = new NcTypeCaTypeRel(0, req.getNcType(), temp, 
                        req.getBusinessUnit(), caType.getBusinessUnit());
                ncTypeDAO.saveOrUpdate(session, ncTypeCaTypeRel);
            }
            tx.commit();
            session.close();
        } catch (Exception e) {
            tx.rollback();
            session.close();
            throw e;
        }
        
        NcTypeCaRelationRequestDTO responseRequest = new NcTypeCaRelationRequestDTO(req.getNcType());
        responseRequest.setBusinessUnit(req.getBusinessUnit());
        response = getNcTypeCaRelation(responseRequest);
        return response;
    }
    
    public GetNcTypeToCauseCodeListResponseDTO getNcTypeToCauseCodeList(NcTypeRequestDTO request){
        GetNcTypeToCauseCodeListResponseDTO response = new GetNcTypeToCauseCodeListResponseDTO();
        List<NcTypeCcCdRel> ncTypeToCauseCodeList = new ArrayList<>();
        List<Object[]> resultList = ncTypeDAO.getNcTypeToCauseCodeTab(request.getTypeCode(), request.getBusinessUnit());
        for(Object[] element: resultList){
            NcTypeCcCdRel record = new NcTypeCcCdRel(element);
            ncTypeToCauseCodeList.add(record);
        }
        response.setNcTypeToCauseCodeList(ncTypeToCauseCodeList);
        return response;
    }
    
    public BaseDTO createUpdateDeleteNcTypeToCauseCodeRealtionList(CreateUpdateDeleteNcTypeToCauseCodeRequestDTO request)throws Exception{
        BaseDTO response = new BaseDTO();
        List<String> businessUnitList = businessUnitService.getChildParentBusinessUnitList(request.getBusinessUnit());
        List<NcTypeCcCdRel> ncTypeToCauseCodeRequestList =  request.getNcTypeToCauseCodeRelationList();

        // Check for duplicates within the request list
        Set<String> causeCodesInRequest = new HashSet<>();
        for(NcTypeCcCdRel element: ncTypeToCauseCodeRequestList){
            if(!element.getIsDelete().equals("T") && element.getIsNew().equals("T")){
                if(!StringHelper.isNullorEmpty(element.getCauseCode())){
                    String upperCauseCode = element.getCauseCode().toUpperCase();
                    if(!causeCodesInRequest.add(upperCauseCode)){
                        response.setMessage("DUPLICATE_NC_TYPE_TO_CAUSE_CODE_EXIST");
                        return response;
                    }
                }
            }
        }

        for(NcTypeCcCdRel element: ncTypeToCauseCodeRequestList){
            if(!element.getIsDelete().equals("T") && ( element.getIsNew().equals("T") || element.getIsEdited().equals("T"))){
                if(!StringHelper.isNullorEmpty(element.getCauseCode())){
                    element.setCauseCode(element.getCauseCode().toUpperCase());
                    if(element.getCauseCode().contains("%") || element.getCauseCode().contains("_")){
                        response.setMessage("INVALID_CAUSE_CODE");
                        return response;
                    }
                    GCauseCodes causeCodeRecord = gCauseCodesDAO.getCauseCode(element.getCauseCode(), businessUnitList);
                    boolean recordExist = !isNull(causeCodeRecord);
                    if(!recordExist){
                        response.setMessage("INVALID_CAUSE_CODE");
                        return response;
                    }
                    else{
                        element.setOrigBusinessUnit(causeCodeRecord.getBusinessUnit());
                    }
                }

                boolean realtionExist = element.getIsNew().equals("T") && isNcTypeCcCdRelExist(element, response);
                if(realtionExist){
                    return response;
                }

            }
        }

        for(NcTypeCcCdRel element: ncTypeToCauseCodeRequestList){
            if(!StringHelper.isNullorEmpty(element.getIsDelete()) && element.getIsDelete().equals("T")){
                ncTypeDAO.deleteNcTypeToCauseCode(element);
            }
            else if(!StringHelper.isNullorEmpty(element.getIsNew()) && element.getIsNew().equals("T")){
                element.setDateModified(dateUtils.getCurrentUTCDate());
                element.setWhoModified(userInfo.getLoginId());
                ncTypeDAO.createUpdateNcTypeToCauseCode(element, true);
            }
            else{
                if(!StringHelper.isNullorEmpty(element.getIsEdited()) && element.getIsEdited().equals("T")){
                    element.setDateModified(dateUtils.getCurrentUTCDate());
                    element.setWhoModified(userInfo.getLoginId());
                    ncTypeDAO.createUpdateNcTypeToCauseCode(element, false);
                }
            }
        }
        
        return response;
    }
    
    private boolean isNcTypeCcCdRelExist(NcTypeCcCdRel element, BaseDTO response){
        boolean isRelationExist = false;
        NcTypeCcCdRel result = ncTypeDAO.getNcTypeToCauseCodeRecord(element.getNcType(), element.getBusinessUnit(), element.getCauseCode());
        if(result != null){
            isRelationExist = true;
            response.setMessage("DUPLICATE_NC_TYPE_TO_CAUSE_CODE_EXIST");
        }
        return isRelationExist;
    }
    
    public GetNcTypeToDefectCodeListResponseDTO getNcTypeToDefectCodeList(NcTypeRequestDTO request){
        GetNcTypeToDefectCodeListResponseDTO response = new GetNcTypeToDefectCodeListResponseDTO();
        List<NcTypDefCdRel> ncTypeToDefectCodeList = new ArrayList<>();
        List<Object[]> resultList = ncTypeDAO.getNcTypeToDefectCodeTab(request.getTypeCode(), request.getBusinessUnit());
        for(Object[] element: resultList){
            NcTypDefCdRel record = new NcTypDefCdRel(element);
            ncTypeToDefectCodeList.add(record);
        }
        response.setNcTypeToDefectCodeList(ncTypeToDefectCodeList);
        return response;
    }
    
    public BaseDTO createUpdateDeleteNcTypeToDefectCodeRealtionList(CreateUpdateDeleteNcTypeToDefectCodeRequestDTO request)throws Exception{
        BaseDTO response = new BaseDTO();
        List<String> businessUnitList = businessUnitService.getChildParentBusinessUnitList(request.getBusinessUnit());
        List<NcTypDefCdRel> ncTypeToDefectCodeRequestList =  request.getNcTypeToDefectCodeRelationList();

        // Check for duplicates within the request list
        Set<String> defectCodesInRequest = new HashSet<>();
        for(NcTypDefCdRel element: ncTypeToDefectCodeRequestList){
            if(!element.getIsDelete().equals("T") && element.getIsNew().equals("T")){
                if(!StringHelper.isNullorEmpty(element.getDefectCode())){
                    String upperDefectCode = element.getDefectCode().toUpperCase();
                    if(!defectCodesInRequest.add(upperDefectCode)){
                        response.setMessage("DUPLICATE_NC_TYPE_TO_DEFECT_CODE_EXIST");
                        return response;
                    }
                }
            }
        }

        for(NcTypDefCdRel element: ncTypeToDefectCodeRequestList){
            if(!element.getIsDelete().equals("T") && ( element.getIsNew().equals("T") || element.getIsEdited().equals("T"))){
                if(!StringHelper.isNullorEmpty(element.getDefectCode())){
                    element.setDefectCode(element.getDefectCode().toUpperCase());
                    GDefectCodes defectCodeRecord = defectCodesDAO.getDefectCode(element.getDefectCode(), businessUnitList);
                    boolean recordExist = !isNull(defectCodeRecord);
                    if(!recordExist){
                        response.setMessage("INVALID_DEFECT_CODE");
                        return response;
                    }
                    else{
                        element.setOrigBusinessUnit(defectCodeRecord.getBusinessUnit());
                    }
                }

                boolean realtionExist = element.getIsNew().equals("T") && isNcTypeDefectCodeRelExist(element, response);
                if(realtionExist){
                    return response;
                }

            }
        }
        
        for(NcTypDefCdRel element: ncTypeToDefectCodeRequestList){
            if(!StringHelper.isNullorEmpty(element.getIsDelete()) && element.getIsDelete().equals("T")){
                ncTypeDAO.deleteNcTypeToDefectCode(element);
            }
            else if(!StringHelper.isNullorEmpty(element.getIsNew()) && element.getIsNew().equals("T")){
                element.setDateModified(dateUtils.getCurrentUTCDate());
                element.setWhoModified(userInfo.getLoginId());
                ncTypeDAO.createUpdateNcTypeToDefectCode(element, true);
            }
            else{
                if(!StringHelper.isNullorEmpty(element.getIsEdited()) && element.getIsEdited().equals("T")){
                    element.setDateModified(dateUtils.getCurrentUTCDate());
                    element.setWhoModified(userInfo.getLoginId());
                    ncTypeDAO.createUpdateNcTypeToDefectCode(element, false);
                }
            }
        }
        
        return response;
    }
    
    private boolean isNcTypeDefectCodeRelExist(NcTypDefCdRel element, BaseDTO response){
        boolean isRelationExist = false;
        NcTypDefCdRel result = ncTypeDAO.getNcTypeToDefectCodeRecord(element.getNcType(), element.getBusinessUnit(), element.getDefectCode());
        if(result != null){
            isRelationExist = true;
            response.setMessage("DUPLICATE_NC_TYPE_TO_DEFECT_CODE_EXIST");
        }
        return isRelationExist;
    }
    
    public GetNcTypeToDispCodeListResponseDTO getNcTypeToDispCodeList(NcTypeRequestDTO request){
        GetNcTypeToDispCodeListResponseDTO response = new GetNcTypeToDispCodeListResponseDTO();
        List<NcTypDisCdRel> ncTypeToDisCodeList = new ArrayList<>();
        List<Object[]> resultList = ncTypeDAO.getNcTypeToDispCodeTab(request.getTypeCode(), request.getBusinessUnit());
        for(Object[] element: resultList){
            NcTypDisCdRel record = new NcTypDisCdRel(element);
            ncTypeToDisCodeList.add(record);
        }
        response.setNcTypeToDispCodeList(ncTypeToDisCodeList);
        return response;
    }
    
    public BaseDTO createUpdateDeleteNcTypeToDispCodeRealtionList(CreateUpdateDeleteNcTypeToDispCodeRequestDTO request)throws Exception{
        BaseDTO response = new BaseDTO();
        List<String> businessUnitList = businessUnitService.getChildParentBusinessUnitList(request.getBusinessUnit());
        List<NcTypDisCdRel> ncTypeToDispCodeRequestList =  request.getNcTypeToDispCodeRelationList();

        // Check for duplicates within the request list
        Set<String> dispCodesInRequest = new HashSet<>();
        for(NcTypDisCdRel element: ncTypeToDispCodeRequestList){
            if(!element.getIsDelete().equals("T") && element.getIsNew().equals("T")){
                if(!StringHelper.isNullorEmpty(element.getDisCode())){
                    String upperDisCode = element.getDisCode().toUpperCase();
                    if(!dispCodesInRequest.add(upperDisCode)){
                        response.setMessage("DUPLICATE_NC_TYPE_TO_DISP_CODE_EXIST");
                        return response;
                    }
                }
            }
        }

        for(NcTypDisCdRel element: ncTypeToDispCodeRequestList){
            if(!element.getIsDelete().equals("T") && ( element.getIsNew().equals("T") || element.getIsEdited().equals("T"))){
                if(!StringHelper.isNullorEmpty(element.getDisCode())){
                    element.setDisCode(element.getDisCode().toUpperCase());
                    if(element.getDisCode().contains("%") || element.getDisCode().contains("_")){
                        response.setMessage("INVALID_DISP_CODE");
                        return response;
                    }
                    GDispCodes dispCodeRecord = dispositionCodesDAO.getDisposition(element.getDisCode(), businessUnitList);
                    boolean recordExist = !isNull(dispCodeRecord);
                    if(!recordExist){
                        response.setMessage("INVALID_DISP_CODE");
                        return response;
                    }
                    else{
                        element.setOrigBusinessUnit(dispCodeRecord.getBusinessUnit());
                    }
                }

                boolean realtionExist = element.getIsNew().equals("T") && isNcTypeDispCodeRelExist(element, response);
                if(realtionExist){
                    return response;
                }

            }
        }

        for(NcTypDisCdRel element: ncTypeToDispCodeRequestList){
            if(!StringHelper.isNullorEmpty(element.getIsDelete()) && element.getIsDelete().equals("T")){
                ncTypeDAO.deleteNcTypeToDispCode(element);
            }
            else if(!StringHelper.isNullorEmpty(element.getIsNew()) && element.getIsNew().equals("T")){
                element.setDateModified(dateUtils.getCurrentUTCDate());
                element.setWhoModified(userInfo.getLoginId());
                ncTypeDAO.createUpdateNcTypeToDispCode(element, true);
            }
            else{
                if(!StringHelper.isNullorEmpty(element.getIsEdited()) && element.getIsEdited().equals("T")){
                    element.setDateModified(dateUtils.getCurrentUTCDate());
                    element.setWhoModified(userInfo.getLoginId());
                    ncTypeDAO.createUpdateNcTypeToDispCode(element, false);
                }
            }
        }
        
        return response;
    }
    
    private boolean isNcTypeDispCodeRelExist(NcTypDisCdRel element, BaseDTO response){
        boolean isRelationExist = false;
        NcTypDisCdRel result = ncTypeDAO.getNcTypeToDispCodeRecord(element.getNcType(), element.getBusinessUnit(), element.getDisCode());
        if(result != null){
            isRelationExist = true;
            response.setMessage("DUPLICATE_NC_TYPE_TO_DISP_CODE_EXIST");
        }
        return isRelationExist;
    }
    
    @Transactional
    public BaseDTO deleteNcTypeRecord(NcTypeRequestDTO request) throws Exception{
        BaseDTO response = new BaseDTO();
        
        Session session = sessionFactory.getCurrentSession();
        
        List<NcType> ncTypeList = ncTypeDAO.getNcTypeRecordsWithChildNcType(request.getTypeCode(), request.getBusinessUnit());
        if(!isNull(ncTypeList) && !ncTypeList.isEmpty()){
            String typeString = "NC_TYPE:";
            if(ncTypeList.size() == 1){
                typeString = typeString + ncTypeList.get(0).getTypeCode();
            }else{
                for(int i=0;i<ncTypeList.size();i++){
                    if(i==0){
                        typeString = typeString + ncTypeList.get(0).getTypeCode();
                    }
                    else{
                        typeString = typeString + ", " + ncTypeList.get(i).getTypeCode();
                    }
                }
            }
            response.setMessage(typeString);
        }
        else{
            NcType ncTypeRecord = ncTypeDAO.getNcType(request.getTypeCode(), 0, request.getBusinessUnit());
            if(!isNull(ncTypeRecord)){
                ncTypeDAO.deleteNcType(session, ncTypeRecord, userInfo.getLoginId());
                deleteNcTypeRelations(request.getTypeCode(), request.getBusinessUnit());
            }
            else{
                response.setMessage("NC_TYPE_NOT_FOUND");
            }
        }

        return response;
    }

    public void deleteNcTypeRelations(String ncType, String businessUnit) {
        List<String> businessUnitList = businessUnitService.getChildParentBusinessUnitList(businessUnit);
        ncTypeDAO.deleteNcTypeRelations(businessUnitList, ncType, "ncType", NcApprovals.class);
        ncTypeDAO.deleteNcTypeRelations(businessUnitList, ncType, "ncType", NcTypeTaskPlanTemplate.class);
        ncTypeDAO.deleteNcTypeRelations(businessUnitList, ncType, "ncType", NcTypeCaTypeRel.class);
        ncTypeDAO.deleteNcTypeRelations(businessUnitList, ncType, "ncType", NcTypeRptTypeRel.class);
        ncTypeDAO.deleteNcTypeRelations(businessUnitList, ncType, "ncType", NcTypeCcCdRel.class);
        ncTypeDAO.deleteNcTypeRelations(businessUnitList, ncType, "ncType", NcTypDefCdRel.class);
        ncTypeDAO.deleteNcTypeRelations(businessUnitList, ncType, "ncType", NcTypDisCdRel.class);
        ncTypeDAO.deleteNcTypeRelations(businessUnitList, ncType, "ncType", GSecToNcType.class);
    }
    
}
