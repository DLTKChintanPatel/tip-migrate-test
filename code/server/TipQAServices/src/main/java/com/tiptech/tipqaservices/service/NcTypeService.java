// LINT_TAG AA3B176AF89CEA30DE704B22082A65598B62730334E726221CE7728683A911D6
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.CaTypeDAO;
import com.tiptech.tipqadatamodel.dao.DispositionCodesDAO;
import com.tiptech.tipqadatamodel.dao.GApprovalGroupsDAO;
import com.tiptech.tipqadatamodel.dao.GCauseCodesDAO;
import com.tiptech.tipqadatamodel.dao.LocationDAO;
import com.tiptech.tipqadatamodel.dao.NcProcessReportDAO;
import com.tiptech.tipqadatamodel.dao.NcTypeDAO;
import com.tiptech.tipqadatamodel.dao.NonconformanceGeneralDAO;
import com.tiptech.tipqadatamodel.dao.NcTypeRptTypeRelDAO;
import com.tiptech.tipqadatamodel.domain.CaType;
import com.tiptech.tipqadatamodel.domain.GApprGroups;
import com.tiptech.tipqadatamodel.domain.GCauseCodes;
import com.tiptech.tipqadatamodel.domain.GDispCodes;
import com.tiptech.tipqadatamodel.domain.GLocationCodes;
import com.tiptech.tipqadatamodel.domain.NcApprovals;
import com.tiptech.tipqadatamodel.domain.NcTaskPlanTemplateUpper;
import com.tiptech.tipqadatamodel.domain.NcTypeTaskPlanTemplate;
import com.tiptech.tipqadatamodel.dto.TaskPlanTemplateForNcTypeDTO;
import com.tiptech.tipqadatamodel.domain.NcProcessReport;
import com.tiptech.tipqadatamodel.domain.NcTypDisCdRel;
import com.tiptech.tipqadatamodel.domain.NcTypeCcCdRel;
import com.tiptech.tipqadatamodel.domain.NcTypeHist;
import com.tiptech.tipqadatamodel.domain.NcTypeRptTypeRel;
import com.tiptech.tipqadatamodel.dto.NcTypeCaRelationRequestDTO;
import com.tiptech.tipqadatamodel.dto.NcTypeCaRelationResponseDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.GetNcTypeToNcProcessReportTypeResponseDTO;
import com.tiptech.tipqadatamodel.dto.updateNcTypeCaRelationRequestDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import com.tiptech.tipqaservices.dto.CreateOrUpdateNcApprovalGroupRequestDTO;
import com.tiptech.tipqaservices.dto.CreateOrUpdateNcProcReportTypeRequestDTO;
import com.tiptech.tipqaservices.dto.CreateUpdateDeleteNcTypeToCauseCodeRequestDTO;
import com.tiptech.tipqaservices.dto.GetApprovalGroupByNcTypeListRequestDTO;
import com.tiptech.tipqaservices.dto.GetDispositionCodeListResponseDTO;
import com.tiptech.tipqaservices.dto.GetTaskPlanTemplateListForNcTypeRequestDTO;
import com.tiptech.tipqaservices.dto.GetTaskPlanTemplateListForNcTypeResponseDTO;
import com.tiptech.tipqaservices.dto.UpdateTaskPlanTemplateListForNcTypeRequestDTO;
import com.tiptech.tipqaservices.dto.GetNcProcessReportListResponseDTO;
import com.tiptech.tipqaservices.dto.GetNcTypeToCauseCodeListRequestDTO;
import com.tiptech.tipqaservices.dto.NcBaseDTO;
import com.tiptech.tipqaservices.dto.NcTypeHistoryListResponseDTO;
import com.tiptech.tipqaservices.dto.NcTypeRequestDTO;
import com.tiptech.tipqaservices.dto.UpdateTaskPlanTemplateListForNcTypeResponseDTO;
import java.util.ArrayList;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import static java.util.Objects.isNull;
import java.util.Set;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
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
        Map<String, List<String>> allowDenyMap = userInfo.getAllowDenyMap();
        List<String> caTypesToCreate = allowDenyMap.get("CATypesCreate");
        List<CaType> caTypes = caTypeDAO.getCaTypesToCreate(caTypesToCreate, businessUnitList, "");
        response.setCaTypeList(caTypes);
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
    
    public UpdateTaskPlanTemplateListForNcTypeResponseDTO updateTaskPlanTemplateListForNcType(UpdateTaskPlanTemplateListForNcTypeRequestDTO request)throws Exception{
        UpdateTaskPlanTemplateListForNcTypeResponseDTO response = new UpdateTaskPlanTemplateListForNcTypeResponseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        List<TaskPlanTemplateForNcTypeDTO> taskPlanTemplateList =  request.getTaskPlanTemplateList();
        for(int i = 0; i < taskPlanTemplateList.size(); i++) {
            TaskPlanTemplateForNcTypeDTO element = taskPlanTemplateList.get(i);
            if(!"T".equals(element.getIsDelete()) && ( "T".equals(element.getIsNew()) || "T".equals(element.getIsEdited()))){
                if (isNullorEmpty(element.getDisposition()) || element.getDisposition().contains("%") || element.getDisposition().contains("_")) {
                    response.setMessage("INVALID_DISPOSITION");
                    response.setErrorIndex((long)i);
                    return response;
                }
                GDispCodes gDispCodes = dispositionCodesDAO.getDisposition(element.getDisposition(), businessUnitList);
                boolean dispCodeExist = !isNull(gDispCodes) && "A".equals(gDispCodes.getRStatus());
                if (!dispCodeExist) {
                    response.setMessage("INVALID_DISPOSITION");
                    response.setErrorIndex((long)i);
                    return response;
                }
                if (isNullorEmpty(element.getTemplateName()) || element.getTemplateName().contains("%") || element.getTemplateName().contains("_")) {
                    response.setMessage("INVALID_TASK_PLAN_TEMPLATE");
                    response.setErrorIndex((long)i);
                    return response;
                }
                List<NcTaskPlanTemplateUpper> taskPlanTemplateRecord = nonconformanceGeneralDAO.getTemplateNameList(element.getTemplateName(), null, businessUnitList);
                boolean apprExist = !taskPlanTemplateRecord.isEmpty();
                if (!apprExist) {
                    response.setMessage("INVALID_TASK_PLAN_TEMPLATE");
                    response.setErrorIndex((long)i);
                    return response;
                }
                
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

    public GetNcProcessReportListResponseDTO getNcProcessReportTypeRecordsList(NcBaseDTO request){
        GetNcProcessReportListResponseDTO response = new GetNcProcessReportListResponseDTO();
        List<NcProcessReport> ncProcessReportList = ncProcessReportDAO.getNcProcessReportTypeRecordsList(request.getBusinessUnit());
        response.setProcessReportList(ncProcessReportList);
        return response;
    }
    
    public GetNcTypeToNcProcessReportTypeResponseDTO getNcTypeToNcProcessReportList(NcTypeRequestDTO request){
        GetNcTypeToNcProcessReportTypeResponseDTO response = null;
        response = ncTypeRptTypeRelDAO.getNcTypeToNcProcessReportList(request.getBusinessUnit(), request.getTypeCode());
        return response;
    }
    
    public BaseDTO createUpdateDeleteNcTypeToNcProcReportTypeRecord(CreateOrUpdateNcProcReportTypeRequestDTO request)throws Exception{
        BaseDTO response = new BaseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        List<NcTypeRptTypeRel> ncTypeToNcProcessTypeRequestList =  request.getNcTypeToNcProcessTypeList();
        for(NcTypeRptTypeRel element: ncTypeToNcProcessTypeRequestList){
            if(!element.getIsDelete().equals("T") && ( element.getIsNew().equals("T") || element.getIsEdited().equals("T"))){
                if(!isNullorEmpty(element.getNcRptType())){
                    if(element.getNcRptType().contains("%") || element.getNcRptType().contains("_")){
                        response.setMessage("INVALID_PROCESS_REPORT_TYPE");
                        return response;
                    }
                    NcProcessReport ncProcessReportRecord = ncProcessReportDAO.getNcProcessReportRecordData(element.getNcRptType(), element.getBusinessUnit());
                    boolean recordExist = !isNull(ncProcessReportRecord);
                    if(!recordExist){
                        response.setMessage("INVALID_PROCESS_REPORT_TYPE");
                        return response;
                    }
                }

                boolean realtionExist = isNcTypeRptTypeRelExist(element, response, businessUnitList);
                if(realtionExist){
                    return response;
                }

            }
        }
        
        for(NcTypeRptTypeRel element: ncTypeToNcProcessTypeRequestList){
            if(!isNullorEmpty(element.getIsDelete()) && element.getIsDelete().equals("T")){
                ncTypeRptTypeRelDAO.deleteNcTypeRptTypeRel(element);
            }
            else if(!isNullorEmpty(element.getIsNew()) && element.getIsNew().equals("T")){
                element.setDateModified(dateUtils.getCurrentDBDate());
                element.setWhoModified(userInfo.getLoginId());
                ncTypeRptTypeRelDAO.saveOrUpdateNcTypeRptTypeRel(element, true);
            }
            else{
                if(!isNullorEmpty(element.getIsEdited()) && element.getIsEdited().equals("T")){
                    element.setDateModified(dateUtils.getCurrentDBDate());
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
    
    public NcTypeCaRelationResponseDTO updateNcTypeCaRelation(updateNcTypeCaRelationRequestDTO req) throws Exception{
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
            for(String temp : caTypes){
                ncTypeDAO.insertNcTypeCaRelation(req.getNcType(), temp, req.getBusinessUnit(), session);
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
    
    public GetNcTypeToCauseCodeListRequestDTO getNcTypeToCauseCodeList(NcTypeRequestDTO request){
        GetNcTypeToCauseCodeListRequestDTO response = new GetNcTypeToCauseCodeListRequestDTO();
        List<NcTypeCcCdRel> ncTypeToCauseCodeList = new ArrayList<>();
        List<Object[]> resultList = ncTypeDAO.getNcTypeToCauseCodeTab(request.getTypeCode(), request.getBusinessUnit());
        for(Object[] element: resultList){
            NcTypeCcCdRel record = new NcTypeCcCdRel(element);
            ncTypeToCauseCodeList.add(record);
        }
        response.setNcTypeToCauseCodeList(ncTypeToCauseCodeList);
        return response;
    }
    
    public BaseDTO createUpdateDeleteNcTypeToNcProcReportTypeRecord(CreateUpdateDeleteNcTypeToCauseCodeRequestDTO request)throws Exception{
        BaseDTO response = new BaseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        List<NcTypeCcCdRel> ncTypeToCauseCodeRequestList =  request.getNcTypeToCauseCodeRelationList();
        for(NcTypeCcCdRel element: ncTypeToCauseCodeRequestList){
            if(!element.getIsDelete().equals("T") && ( element.getIsNew().equals("T") || element.getIsEdited().equals("T"))){
                if(!isNullorEmpty(element.getCauseCode())){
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
                }

                boolean realtionExist = isNcTypeCcCdRelExist(element, response);
                if(realtionExist){
                    return response;
                }

            }
        }
        
        for(NcTypeCcCdRel element: ncTypeToCauseCodeRequestList){
            if(!isNullorEmpty(element.getIsDelete()) && element.getIsDelete().equals("T")){
                ncTypeDAO.deleteNcTypeToCauseCode(element);
            }
            else if(!isNullorEmpty(element.getIsNew()) && element.getIsNew().equals("T")){
//                element.setDateModified(dateUtils.getCurrentDBDate());
//                element.setWhoModified(userInfo.getLoginId());
                ncTypeDAO.createUpdateNcTypeToCauseCode(element, true);
            }
            else{
                if(!isNullorEmpty(element.getIsEdited()) && element.getIsEdited().equals("T")){
//                    element.setDateModified(dateUtils.getCurrentDBDate());
//                    element.setWhoModified(userInfo.getLoginId());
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
            response.setMessage("RELATION_EXIST");
        }
        return isRelationExist;
    }
}
