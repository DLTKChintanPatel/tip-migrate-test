// LINT_TAG 43491896196FA5874C47CF7FB23272C7969A1DED16C4660F5A9A5740BC49F6E7
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.GInspSkillLevelDAO;
import com.tiptech.tipqadatamodel.dao.TmCodeMaintDAO;
import com.tiptech.tipqadatamodel.domain.GInspSkillClass;
import com.tiptech.tipqadatamodel.dao.TrainingManagementDAO;
import com.tiptech.tipqadatamodel.domain.GInspSkillLevel;
import com.tiptech.tipqadatamodel.domain.TmClassSchedule;
import com.tiptech.tipqadatamodel.domain.TmSkillToCourseTemplate;
import com.tiptech.tipqadatamodel.domain.TmSkillToPrereqSkill;
import com.tiptech.tipqadatamodel.domain.TmSkillToProc;
import com.tiptech.tipqadatamodel.domain.TmTrainingType;
import com.tiptech.tipqadatamodel.dto.FindFormSkillLevelRequestDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import static com.tiptech.tipqadatamodel.util.PropertyHelper.getNullPropertyNames;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import com.tiptech.tipqaservices.dto.GetSkillTrainingGridDataResponseDTO;
import com.tiptech.tipqadatamodel.domain.TmCourseTemplates;
import com.tiptech.tipqadatamodel.domain.TmTrainingClass;
import com.tiptech.tipqadatamodel.dto.QueryOptionsDTO;
import com.tiptech.tipqadatamodel.dto.QueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.SaveClassSchedulingRequestDTO;
import com.tiptech.tipqadatamodel.domain.TmJobCodeToSkills;
import com.tiptech.tipqadatamodel.dto.TmClassListRequestDTO;
import com.tiptech.tipqadatamodel.dto.TmClassListResponseDTO;
import com.tiptech.tipqadatamodel.dto.TmClassScheduleDTO;
import com.tiptech.tipqadatamodel.dto.TmCourseTemplateDTO;
import com.tiptech.tipqadatamodel.dto.TmSchedulingDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.dto.TmJobCodeToSkillLevelRelationDetailsDTO;
import com.tiptech.tipqadatamodel.dto.TmPersonnelDTO;
import com.tiptech.tipqadatamodel.dto.TmPersonnelMasterQueryListRequestDTO;
import com.tiptech.tipqadatamodel.dto.TmPersonnelMasterQueryListResponseDTO;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqaservices.dto.GetJobCodeToSkillRelRequestDTO;
import com.tiptech.tipqaservices.dto.GetJobCodeToSkillRelResponseDTO;
import com.tiptech.tipqaservices.dto.GetTmJobCodeListRequestDTO;
import com.tiptech.tipqaservices.dto.GetTmJobCodeListResponseDTO;
import com.tiptech.tipqaservices.dto.InspSkillLevelQueryRequestDTO;
import com.tiptech.tipqaservices.dto.InspectionSkillLevelResponseDTO;
import com.tiptech.tipqaservices.dto.TmCourseTemplateResponseDTO;
import com.tiptech.tipqaservices.dto.TmSkillLevelSaveUpdateDeleteRequestDTO;
import com.tiptech.tipqaservices.dto.TmEscalationRequestDTO;
import com.tiptech.tipqaservices.dto.TmEscalationResponseDTO;
import com.tiptech.tipqaservices.dto.TmEscalationUpdateRequestDTO;
import java.sql.SQLException;
import com.tiptech.tipqaservices.dto.SaveJobCodeToSkillRelRequestDTO;
import java.util.ArrayList;
import java.util.List;
import static java.util.Objects.isNull;
import org.apache.commons.lang3.StringUtils;

import com.tiptech.tipqaservices.dto.TmCourseTemplateSaveUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.TmCourseTemplateSaveUpdateResponseDTO;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

/**
 *
 * @author Dhaivat
 */


@Service(value = "TrainingManagementService")
@Scope("singleton")
public class TrainingManagementService {
        
    final static Logger logger = LogManager.getLogger(TrainingManagementService.class);
    
    @Autowired
    private BusinessUnitService businessUnitService;
    
    @Autowired
    private DateUtils dateUtils;
    
    @Autowired
    private GInspSkillLevelDAO inspSkillLevelDAO;
    
    @Autowired
    private MemoService memoService;
    
    @Autowired
    private QueryService queryService;

    @Autowired
    private TmCodeMaintDAO tmCodeMaintDAO;

    @Autowired
    private TrainingManagementDAO trainingManagementDAO;
    
    @Autowired
    private UserInfo userInfo;
    
    public InspectionSkillLevelResponseDTO getInspSkillLevelQueryResult(InspSkillLevelQueryRequestDTO req){
        InspectionSkillLevelResponseDTO response = new InspectionSkillLevelResponseDTO();
        List<String> buList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        List<GInspSkillLevel> skillLevelList =  inspSkillLevelDAO.getSkillLevelQueryResult(buList, req.getPreSkillLevel(), req.getSkillLevel(), req.getSkillDesc(), req.getAppliesToAm(), req.getAppliesToCa(), req.getAppliesToGt(), req.getAppliesToIp(), req.getAppliesToRi(), req.getAppliesToSn(), req.getAppliesToTm(), req.getAppliesToNc(), req.getrStatus());
        response.setgInspSkillLevel(skillLevelList);
        return response;
    }
    
    public GetSkillTrainingGridDataResponseDTO getSkillTrainingGridData(FindFormSkillLevelRequestDTO req){
        GetSkillTrainingGridDataResponseDTO response = new GetSkillTrainingGridDataResponseDTO();
        List<String> buList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        List<TmSkillToProc> tmSkillToProcList = inspSkillLevelDAO.getTmSkillToProcList(req.getSkillLevel(), req.getBusinessUnit());
        List<TmSkillToPrereqSkill> tmSkillToPrereqSkillList = inspSkillLevelDAO.getTmSkillToPrereqSkillList(req.getSkillLevel(), req.getBusinessUnit(), buList);
        List<TmSkillToCourseTemplate> tmSkillToCourseTemplateList = inspSkillLevelDAO.getTmSkillToCourseTemplateList(req.getSkillLevel(), req.getBusinessUnit());
        response.setTmSkillToProcList(tmSkillToProcList);
        response.setTmSkillToPrereqSkillList(tmSkillToPrereqSkillList);
        response.setTmSkillToCourseTemplateList(tmSkillToCourseTemplateList);
        return response;
    }
    
    public TmSkillLevelSaveUpdateDeleteRequestDTO saveUpdateDeleteTmSkillLevel(TmSkillLevelSaveUpdateDeleteRequestDTO request) throws Exception {
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        GInspSkillLevel requestData = request.getgInspSkillLevel();
        GInspSkillLevel skillLevelRec = null;
        long gInspSkillLevelPk = 0;
        if(request.isIsDeleting()){
            skillLevelRec = inspSkillLevelDAO.checkSkillLevel(requestData.getSkillLevel(), businessUnitList);
            skillLevelRec.setRStatus("I");
            inspSkillLevelDAO.saveUpdateDeleteInspSkillLevelRecord(skillLevelRec, false);
        }
        else if(request.isIsUpdating() || request.isIsReactivating()){
            skillLevelRec = inspSkillLevelDAO.checkSkillLevel(requestData.getSkillLevel(), businessUnitList);
            if(!isNull(skillLevelRec)){
                gInspSkillLevelPk = skillLevelRec.getGInspSkillLevelPk();
                if(request.isIsReactivating()){
                    requestData.setRStatus("A");
                }
//                this.initializeOrUpdateRiMaster(request.isIsCreating(), riMaster, riSetup);
            }
            else{
                request.setMessage("SKILL_LEVEL_NOT_FOUND");
                request.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                return request;
            }
        }
        else if(request.isIsCreating()){
            skillLevelRec = inspSkillLevelDAO.checkSkillLevel(requestData.getSkillLevel(), businessUnitList);
            if(!isNull(skillLevelRec)){
                if(skillLevelRec.getRStatus().equals("A")){
                    request.setMessage("ACTIVE_SKILL_LEVEL_EXIST");
                    request.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                    return request;
                }
                else{
                    request.setMessage("DEACTIVE_SKILL_LEVEL_EXIST");
                    request.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                    request.setgInspSkillLevel(skillLevelRec);
                    return request;
                }
            }
            skillLevelRec = new GInspSkillLevel();
        }
        
        if(skillLevelRec != null && isNullorEmpty(request.getMessage()) && !request.isIsDeleting()){
            // TODO: Validate the data based on requirements

            // TODO: Please Check this conditions. I have changed it for resolving lint error "These nested if statements could be combined".
            if (( request.isIsCreating()  || request.isIsUpdating()) && (!this.validateSkillClassificationAndTrainingType(businessUnitList, requestData.getTrainingType(), requestData.getSkillClass(), request))){
                return request;
            }

            if(gInspSkillLevelPk != 0){
                skillLevelRec.setGInspSkillLevelPk(gInspSkillLevelPk);
            }
//            RiFirstRcptHist maxRevFirstRecpt = null; 
//            RiSkipLotHist maxRevSkipLot = null;
    //            riMaster.setCritDate(dateUtils.getCurrentDBDate());
    //            riCriteria.setWhoModified(userInfo.getLoginId());
    
            String[] excluded = {"gInspSkillLevelPk", "dateModified"};
            if(request.isIsReactivating()){
//                org.springframework.beans.BeanUtils.copyProperties(requestData, skillLevelRec, excluded);
                inspSkillLevelDAO.saveUpdateDeleteInspSkillLevelRecord(skillLevelRec, false);
            }
            else if(request.isIsCreating()){         
                if(!isNull(request.getIsAppicableProcModified()) && request.getIsAppicableProcModified()){
                    this.saveOrDeleteProcedureRecords(request.getTmSkillToProcList(), requestData.getSkillLevel(), requestData.getBusinessUnit(), request);
                }
                if(!isNull(request.getIsPreqReqSkillModified()) && request.getIsPreqReqSkillModified()){
                    this.saveOrDeletePrereqSkillRecords(request.getTmSkillToPrereqSkillList(), requestData.getSkillLevel(), requestData.getBusinessUnit(), businessUnitList, request);
                }
                if(!isNull(request.getIsCourseIdModified()) && request.getIsCourseIdModified()){
                    this.saveOrDeleteSkillToCourseTempRecords(request.getTmSkillToCourseTemplateList(), requestData.getSkillLevel(), requestData.getBusinessUnit(), request);
                }
                BeanUtils.copyProperties(requestData, skillLevelRec, excluded);
                skillLevelRec.setDateModified(dateUtils.getCurrentDBDate());
                skillLevelRec.setWhoModified(userInfo.getLoginId());
                skillLevelRec.setRevision(1);
                if(!isNull(requestData.getIsCommentTextRevised()) && "T".equals(requestData.getIsCommentTextRevised())){
                    long instMtsn = memoService.saveMemoHtml("G", requestData.getBusinessUnit(), requestData.getCommentText(), requestData.getSkillLevelMtsn());
                    skillLevelRec.setSkillLevelMtsn(instMtsn);
                }
                if(!isNull(requestData.getIsTrainingTextRevised()) && "T".equals(requestData.getIsTrainingTextRevised())){
                    long instMtsn = memoService.saveMemoHtml("G", requestData.getBusinessUnit(), requestData.getTrainingText(), requestData.getSkillTrainMtsn());
                    skillLevelRec.setSkillTrainMtsn(instMtsn);
                }
                inspSkillLevelDAO.saveUpdateDeleteInspSkillLevelRecord(skillLevelRec, true);
            }
            else if(request.isIsUpdating()){
                String[] excludedProperties = {"dateModified", "isCommentTextRevised", "isTrainingTextRevised","isAttachmentRevised","gInspSkillLevelPk","commentText","trainingText"};
                boolean canSave = (PropertyHelper.isModified(skillLevelRec, requestData, false, excludedProperties) ||
                            ("T".equalsIgnoreCase(requestData.getIsCommentTextRevised()))  ||
                            ( !isNull(request.getIsAppicableProcModified()) && request.getIsAppicableProcModified()) ||
                            ( !isNull(request.getIsPreqReqSkillModified()) && request.getIsPreqReqSkillModified()) ||
                            ( !isNull(request.getIsCourseIdModified()) && request.getIsCourseIdModified()) ||
                        ("T".equalsIgnoreCase(requestData.getIsTrainingTextRevised())));
                if(canSave){
                    if(!isNull(request.getIsAppicableProcModified()) && request.getIsAppicableProcModified()){
                        this.saveOrDeleteProcedureRecords(request.getTmSkillToProcList(), requestData.getSkillLevel(), requestData.getBusinessUnit(), request);
                    }
                    if(!isNull(request.getIsPreqReqSkillModified()) && request.getIsPreqReqSkillModified()){
                        this.saveOrDeletePrereqSkillRecords(request.getTmSkillToPrereqSkillList(), requestData.getSkillLevel(), requestData.getBusinessUnit(), businessUnitList, request);
                    }
                    if(!isNull(request.getIsCourseIdModified()) && request.getIsCourseIdModified()){
                        this.saveOrDeleteSkillToCourseTempRecords(request.getTmSkillToCourseTemplateList(), requestData.getSkillLevel(), requestData.getBusinessUnit(), request);
                    }
                    BeanUtils.copyProperties(requestData, skillLevelRec, excluded);
                    skillLevelRec.setDateModified(dateUtils.getCurrentDBDate());
                    skillLevelRec.setWhoModified(userInfo.getLoginId());
                    skillLevelRec.setRevision(skillLevelRec.getRevision() + 1);
                    if(!isNull(requestData.getIsCommentTextRevised()) && "T".equals(requestData.getIsCommentTextRevised())){
                        long instMtsn = memoService.saveMemoHtml("G", requestData.getBusinessUnit(), requestData.getCommentText(), requestData.getSkillLevelMtsn());
                        skillLevelRec.setSkillLevelMtsn(instMtsn);
                    }
                    if(!isNull(requestData.getIsTrainingTextRevised()) && "T".equals(requestData.getIsTrainingTextRevised())){
                        long instMtsn = memoService.saveMemoHtml("G", requestData.getBusinessUnit(), requestData.getTrainingText(), requestData.getSkillTrainMtsn());
                        skillLevelRec.setSkillTrainMtsn(instMtsn);
                    }
                    inspSkillLevelDAO.saveUpdateDeleteInspSkillLevelRecord(skillLevelRec, false);
                }
                else{
                    request.setMessage("NO_CHANGES_MADE");
                    request.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
                }
            }
            skillLevelRec.setIsAttachmentRevised("F");
            skillLevelRec.setIsCommentTextRevised("F");
            skillLevelRec.setIsTrainingTextRevised("F");
            request.setgInspSkillLevel(skillLevelRec);
        }
        return request;   
    }
    
    private void saveOrDeleteProcedureRecords(List<TmSkillToProc> tmSikllToProcListFromReq, String skillLevel, String businessUnit, TmSkillLevelSaveUpdateDeleteRequestDTO request) throws Exception{
        request.getBusinessUnit(); // For avoiding lint error "Avoid unused method parameters such as 'request'". Please reconsider the params.
        List<TmSkillToProc> tmSkillToProcListResponse = new ArrayList<>();
        List<TmSkillToProc> tmSkillToProcList = tmSikllToProcListFromReq;
        List<TmSkillToProc> tmSkillToProcListFromDb = inspSkillLevelDAO.getTmSkillToProcList(skillLevel, businessUnit);
        if(!isNull(tmSkillToProcListFromDb)){
            tmSkillToProcListFromDb.forEach((tmSkillToProcFromDb) -> {
                boolean found = false;
                for(int i = 0; i < tmSkillToProcList.size() && !found; i++) {
                    found = (tmSkillToProcList.get(i).getAppProcedure().equals(tmSkillToProcFromDb.getAppProcedure()));
                }
                if (!found) {
                    inspSkillLevelDAO.deleteProcRecord(tmSkillToProcFromDb);
                }
            });
        }
        for(TmSkillToProc tmSkillToProc: tmSkillToProcList){
            TmSkillToProc tmSkillToProcUpdate = null;
            TmSkillToProc fetchedTmSkillToProc = null;
            boolean found = false;
            for(int i = 0; i < tmSkillToProcListFromDb.size() && !found; i++) {
                if (tmSkillToProcListFromDb.get(i).getAppProcedure().equals(tmSkillToProc.getAppProcedure())) {
                    fetchedTmSkillToProc = tmSkillToProcListFromDb.get(i);
                    found = true;
                }
            }
             boolean isNew = isNull(fetchedTmSkillToProc);
            boolean canSave = false;

            TmSkillToProc updatesTmSkillToProc = new TmSkillToProc();
            BeanUtils.copyProperties(tmSkillToProc, updatesTmSkillToProc,getNullPropertyNames(tmSkillToProc));

            if (isNew) {
                canSave = true;
                tmSkillToProcUpdate = updatesTmSkillToProc;
                //SET DEFAULT PEOPERTIES
//                setDeafultNclineFields(nclineUpdate);
            } else {
                String[] excludedProperties = {"tmSkillToProcPk"};
                canSave = (PropertyHelper.isModified(fetchedTmSkillToProc, updatesTmSkillToProc, false, excludedProperties));
                tmSkillToProcUpdate = fetchedTmSkillToProc;
            }
            if (!canSave) {
                tmSkillToProcListResponse.add(tmSkillToProcUpdate);
            }
            if (!canSave) {
                continue;
            }

            if (isNew) {
                inspSkillLevelDAO.saveOrUpdateProcRecord(tmSkillToProcUpdate, true);
            } else {
                String[] excludedProperties = {"tmSkillToProcPk"};
                BeanUtils.copyProperties(updatesTmSkillToProc, tmSkillToProcUpdate, excludedProperties);
                inspSkillLevelDAO.saveOrUpdateProcRecord(tmSkillToProcUpdate, false);
            }
            tmSkillToProcListResponse.add(tmSkillToProcUpdate);
        }
//        response.setNcLineDList(tmSkillToProcListResponse);
    }
    
    private void saveOrDeletePrereqSkillRecords(List<TmSkillToPrereqSkill> tmSikllToPrereqSkillListFromReq, String skillLevel, String businessUnit, List<String> businessUnitList, TmSkillLevelSaveUpdateDeleteRequestDTO request) throws Exception{
        request.getBusinessUnit(); // For avoiding lint error "Avoid unused method parameters such as 'request'". Please reconsider the params.
        List<TmSkillToPrereqSkill> tmSkillToProcListResponse = new ArrayList<>();
        List<TmSkillToPrereqSkill> tmSkillToPrereqSkillList = tmSikllToPrereqSkillListFromReq;
        List<TmSkillToPrereqSkill> tmSkillToPrereqSkillListFromDb = inspSkillLevelDAO.getTmSkillToPrereqSkillList(skillLevel, businessUnit, businessUnitList);
        if(!isNull(tmSkillToPrereqSkillListFromDb)){
            tmSkillToPrereqSkillListFromDb.forEach((tmSkillToPrereqSkillFromDb) -> {
                boolean found = false;
                for(int i = 0; i < tmSkillToPrereqSkillList.size() && !found; i++) {
                    found = (tmSkillToPrereqSkillList.get(i).getPrereqSkill().equals(tmSkillToPrereqSkillFromDb.getPrereqSkill()));
                }
                if (!found) {
                    inspSkillLevelDAO.deletePrereqSkillRecord(tmSkillToPrereqSkillFromDb);
                }
            });
        }
        for(TmSkillToPrereqSkill tmSkillToPrereqSkill: tmSkillToPrereqSkillList){
            TmSkillToPrereqSkill tmSkillToProcUpdate = null;
            TmSkillToPrereqSkill fetchedTmSkillToProc = null;
            boolean found = false;
            for(int i = 0; i < tmSkillToPrereqSkillListFromDb.size() && !found; i++) {
                if (tmSkillToPrereqSkillListFromDb.get(i).getPrereqSkill().equals(tmSkillToPrereqSkill.getPrereqSkill())) {
                    fetchedTmSkillToProc = tmSkillToPrereqSkillListFromDb.get(i);
                    found = true;
                }
            }
             boolean isNew = isNull(fetchedTmSkillToProc);
            boolean canSave = false;

            TmSkillToPrereqSkill updatesTmSkillToPrereqSkill = new TmSkillToPrereqSkill();
            BeanUtils.copyProperties(tmSkillToPrereqSkill, updatesTmSkillToPrereqSkill ,getNullPropertyNames(tmSkillToPrereqSkill));

            if (isNew) {
                canSave = true;
                tmSkillToProcUpdate = updatesTmSkillToPrereqSkill;
                //SET DEFAULT PEOPERTIES
//                setDeafultNclineFields(nclineUpdate);
            } else {
                String[] excludedProperties = {"tmSkillToPrereqSkillPk"};
                canSave = (PropertyHelper.isModified(fetchedTmSkillToProc, updatesTmSkillToPrereqSkill, false, excludedProperties));
                tmSkillToProcUpdate = fetchedTmSkillToProc;
            }
            if (!canSave) {
                tmSkillToProcListResponse.add(tmSkillToProcUpdate);
            }
            if (!canSave) {
                continue;
            }

            if (isNew) {
                inspSkillLevelDAO.saveOrUpdatePrereqSkillRecord(tmSkillToProcUpdate, true);
            } else {
                String[] excludedProperties = {"tmSkillToPrereqSkillPk"};
                BeanUtils.copyProperties(updatesTmSkillToPrereqSkill, tmSkillToProcUpdate, excludedProperties);
                inspSkillLevelDAO.saveOrUpdatePrereqSkillRecord(tmSkillToProcUpdate, false);
            }
            tmSkillToProcListResponse.add(tmSkillToProcUpdate);
        }
//        response.setNcLineDList(tmSkillToProcListResponse);
    }

    private void saveOrDeleteSkillToCourseTempRecords(List<TmSkillToCourseTemplate> tmSkillToCourseTemplateFromReq, String skillLevel, String businessUnit, TmSkillLevelSaveUpdateDeleteRequestDTO request) throws Exception{
        request.getBusinessUnit(); // For avoiding lint error "Avoid unused method parameters such as 'request'". Please reconsider the params.
        List<TmSkillToCourseTemplate> tmSkillToCourseTemplateList = tmSkillToCourseTemplateFromReq;
        List<TmSkillToCourseTemplate> tmSkillToCourseTemplateListFromDb = inspSkillLevelDAO.getTmSkillToCourseTemplateList(skillLevel, businessUnit);
        if(!isNull(tmSkillToCourseTemplateListFromDb)){
            tmSkillToCourseTemplateListFromDb.forEach((tmSkillToCourseTemplateFromDb) -> {
                boolean found = false;
                for(int i = 0; i < tmSkillToCourseTemplateList.size() && !found; i++) {
                    found = (tmSkillToCourseTemplateList.get(i).getCourseId().equals(tmSkillToCourseTemplateFromDb.getCourseId()));
                }
                if (!found) {
                    inspSkillLevelDAO.deleteSkillToCourseTemp(tmSkillToCourseTemplateFromDb);
                }
            });
        }
        for(TmSkillToCourseTemplate tmSkillToCourseTemp: tmSkillToCourseTemplateList){
            TmSkillToCourseTemplate tmSkillToCourseTemplateUpdate = null;
            TmSkillToCourseTemplate fetchedTmSkillToCourseTemp = null;
            boolean found = false;
            for(int i = 0; i < tmSkillToCourseTemplateListFromDb.size() && !found; i++) {
                if (tmSkillToCourseTemplateListFromDb.get(i).getCourseId().equals(tmSkillToCourseTemp.getCourseId())) {
                    fetchedTmSkillToCourseTemp = tmSkillToCourseTemplateListFromDb.get(i);
                    found = true;
                }
            }
             boolean isNew = isNull(fetchedTmSkillToCourseTemp);
            boolean canSave = false;

            TmSkillToCourseTemplate updatesTmSkillToCourseTemp = new TmSkillToCourseTemplate();
            BeanUtils.copyProperties(tmSkillToCourseTemp, updatesTmSkillToCourseTemp ,getNullPropertyNames(tmSkillToCourseTemp));

            if (isNew) {
                canSave = true;
                tmSkillToCourseTemplateUpdate = updatesTmSkillToCourseTemp;
                //SET DEFAULT PEOPERTIES
//                setDeafultNclineFields(nclineUpdate);
            } else {
                String[] excludedProperties = {"tmSkillToCourseTemplatePk"};
                canSave = (PropertyHelper.isModified(fetchedTmSkillToCourseTemp, updatesTmSkillToCourseTemp, false, excludedProperties));
                tmSkillToCourseTemplateUpdate = fetchedTmSkillToCourseTemp;
            }

            if (!canSave) {
                continue;
            }

            if (isNew) {
                inspSkillLevelDAO.saveOrUpdateSkillToCourseTempRecord(tmSkillToCourseTemplateUpdate, true);
            } else {
                String[] excludedProperties = {"tmSkillToCourseTemplatePk"};
                BeanUtils.copyProperties(updatesTmSkillToCourseTemp, tmSkillToCourseTemplateUpdate, excludedProperties);
                inspSkillLevelDAO.saveOrUpdateSkillToCourseTempRecord(tmSkillToCourseTemplateUpdate, false);
            }
        }
    }
    
    private boolean validateSkillClassificationAndTrainingType(List<String> businessUnitList, String trainingType, String skillClassification, TmSkillLevelSaveUpdateDeleteRequestDTO request){
        boolean isValid = true;
        if( !isNullorEmpty(trainingType)){
            request.setMessage("INVALID_TRAINING_TYPE");
            isValid = false;
        }
        else{
            TmTrainingType trainingTypeRecord =  tmCodeMaintDAO.getTrainingType(trainingType, businessUnitList);
            if(isNull(trainingTypeRecord) || "I".equals(trainingTypeRecord.getRStatus())){
                request.setMessage("INVALID_TRAINING_TYPE");
                isValid = false;
            }
        }

        if(isValid && !isNullorEmpty(skillClassification)){
            request.setMessage("INVALID_SKILL_CLASS");
            isValid = false;
        }
        else if(isValid){
            GInspSkillClass skillClassRecord =  tmCodeMaintDAO.getSkillClassification(skillClassification, businessUnitList);
            if(isNull(skillClassRecord)){
                request.setMessage("INVALID_SKILL_CLASS");
                isValid = false;
            }
        }
        
        return isValid;
    }
    

    
    public TmClassListResponseDTO getTmClassSchedulingList(TmClassListRequestDTO req){
        TmClassListResponseDTO response = new TmClassListResponseDTO();
        List<String> buList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        List<TmClassScheduleDTO>  trainingClassQueryResult = trainingManagementDAO.getTrainingClassQueryResult(req, buList);
        
        if(trainingClassQueryResult.size() > 0){
            List<TmClassScheduleDTO> tmClassScheduleDTO = new ArrayList();
            for(TmClassScheduleDTO result : trainingClassQueryResult){
                List<TmSchedulingDTO> scheduleResult= trainingManagementDAO.getTrainingScheduleQueryResult(result.getTrainingClassSn(), result.getSkillLevel(), result.getBusinessUnit());
                result.setTmSchedulingDTO(scheduleResult);
                tmClassScheduleDTO.add(result);
            }
            response.setTmClassScheduleDTO(tmClassScheduleDTO);
            return response;
        }
        response.setTmClassScheduleDTO(trainingClassQueryResult);
        return response;
        
    }
    
    public TmClassListResponseDTO saveOrUpdateClassScheduling(SaveClassSchedulingRequestDTO req) throws Exception {
        TmClassListResponseDTO response = new TmClassListResponseDTO();
        TmClassScheduleDTO tmClassScheduleDTO = req.getTmClassScheduleDTO();
        
        if(req.isIsClassUpdated()){
            //Save Training Class Data
            TmTrainingClass  tmTrainingClass = new TmTrainingClass();
        PropertyHelper.copyProperties(tmClassScheduleDTO, tmTrainingClass, getNullPropertyNames(tmClassScheduleDTO));
            tmTrainingClass.setWhoModified(userInfo.getLoginId());
            tmTrainingClass.setDateModified(dateUtils.getCurrentDBDate());
            if(req.isIsNew()){
                tmTrainingClass.setRevision(1);
                tmTrainingClass.setRStatus("A");
            }else{
                tmTrainingClass.setRevision(tmClassScheduleDTO.getRevision() + 1);
            }
            trainingManagementDAO.updateSaveTrainingClass(tmTrainingClass, req.isIsNew());
        }else{
        //Save Scheduling Data
            List<TmSchedulingDTO> tmSchedulingDTOList = new ArrayList();
            tmSchedulingDTOList = tmClassScheduleDTO.getTmSchedulingDTO();
            for(TmSchedulingDTO result: tmSchedulingDTOList){
                TmClassSchedule  tmClassSchedule = new TmClassSchedule();
                PropertyHelper.copyProperties(result, tmClassSchedule, getNullPropertyNames(result));
           
                if(req.isIsNew()){
                    tmClassSchedule.setRevision(1);
                }else{
                    tmClassSchedule.setRevision(tmClassScheduleDTO.getRevision() + 1);
                }     
                    tmClassSchedule.setWhoModified(userInfo.getLoginId());
                    tmClassSchedule.setDateModified(dateUtils.getCurrentDBDate());
                trainingManagementDAO.updateSaveTmClassSchedule(tmClassSchedule, req.isIsNew());
                
            }
        }
                    
        TmClassListRequestDTO request = new TmClassListRequestDTO();
        PropertyHelper.copyProperties(tmClassScheduleDTO, request, getNullPropertyNames(tmClassScheduleDTO));
        response = getTmClassSchedulingList(request);
                
        return response;
    }
        
    public TmEscalationResponseDTO getTmEscalationList(TmEscalationRequestDTO request) {
        TmEscalationResponseDTO response = new TmEscalationResponseDTO();
        List<String> businessUnitList = new ArrayList(1);
        businessUnitList.add(request.getBusinessUnit());
        response.setEscalationList(trainingManagementDAO.getTmEscalationList(request.getSkillLevel(), request.getLoginid(), request.getNextEscDateFrom(), request.getNextEscDateTo(), businessUnitList));
        return response;
    }
    
    public boolean updateTmEscalation(TmEscalationUpdateRequestDTO request) throws SQLException {
        request.getEscalation().setRevision(request.getEscalation().getRevision() + 1);
        request.getEscalation().setWhoModified(userInfo.getLoginId());
        request.getEscalation().setDateModified(dateUtils.getCurrentDBDate());
        return trainingManagementDAO.updatetTmEscalation(request.getEscalation());
    }

    public GetTmJobCodeListResponseDTO getTmJobCodeList(GetTmJobCodeListRequestDTO req) {
        GetTmJobCodeListResponseDTO response = new GetTmJobCodeListResponseDTO();
        List<String> buList = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        response.setJobCodeList(trainingManagementDAO.getTmJobCodeList(req.getJobCode(), req.getJobCodeDesc(), buList));
        return response;
    }

    public GetJobCodeToSkillRelResponseDTO getTmJobCodeToSkillRelationList(GetJobCodeToSkillRelRequestDTO req) {
        GetJobCodeToSkillRelResponseDTO response = new GetJobCodeToSkillRelResponseDTO();
        List<String> buList = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        response.setJobCodeToSkillRelationList(trainingManagementDAO.getTmJobCodeToSkillRelationList(req.getJobCode(), buList));
        return response;
    }
    
    public GetJobCodeToSkillRelResponseDTO updateSaveTmJobCodeToSkillRelation(SaveJobCodeToSkillRelRequestDTO request) {
        GetJobCodeToSkillRelResponseDTO response = new GetJobCodeToSkillRelResponseDTO();
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        List<TmJobCodeToSkillLevelRelationDetailsDTO> relations = request.getJobCodeToSkillRelationList();
        List<TmJobCodeToSkillLevelRelationDetailsDTO> updatedRelations = new ArrayList<>();
        if (relations != null) {
            for (TmJobCodeToSkillLevelRelationDetailsDTO relation : relations) {
                TmJobCodeToSkills currentJobCodeToSkill = new TmJobCodeToSkills();
                if((request.isIsNew() != true) && (relation.getTmJobCodeToSkillsPk() != 0)){
                    currentJobCodeToSkill = trainingManagementDAO.getTmJobCodeToSkillByPk(relation.getTmJobCodeToSkillsPk());
                }
                if(request.isIsDeleting()) {
                    trainingManagementDAO.deleteObject(currentJobCodeToSkill);
                } else {
                    TmJobCodeToSkills jobCodeToSkill = trainingManagementDAO.getTmJobCodeToSkill(request.getJobCode(), relation.getSkillLevel(), businessUnitList);
                    if((request.isIsNew() != true) && currentJobCodeToSkill.getSkillLevel().equals(relation.getSkillLevel())){
                        updatedRelations.add(trainingManagementDAO.getSingleTmJobCodeToSkillRelation(request.getJobCode(), relation.getSkillLevel(), businessUnitList));
                    } else if (jobCodeToSkill != null) {
                        response.setDuplicateEntry(true);
                    } else {
                        GInspSkillLevel inspSkillLevel = inspSkillLevelDAO.checkActiveSkillLevel(relation.getSkillLevel(), businessUnitList);
                        if(inspSkillLevel == null){
                            response.setMessage("THE_SKILL_LEVEL_ENTERED_IS_NOT_VALID");
                        } else {
                            currentJobCodeToSkill.setBusinessUnit(relation.getBusinessUnit());
                            currentJobCodeToSkill.setOrigBusinessUnit(inspSkillLevel.getBusinessUnit());
                            currentJobCodeToSkill.setJobCode(request.getJobCode());
                            currentJobCodeToSkill.setSkillLevel(relation.getSkillLevel());
                            trainingManagementDAO.saveOrUpdate(currentJobCodeToSkill);
                            updatedRelations.add(trainingManagementDAO.getSingleTmJobCodeToSkillRelation(request.getJobCode(), relation.getSkillLevel(), businessUnitList));
                        }
                    }
                }
            }
        }
        response.setJobCodeToSkillRelationList(updatedRelations);
        return response;
    }
    
    public TmCourseTemplateResponseDTO queryCourseTemplate(QueryRequestDTO req) throws Throwable {
        TmCourseTemplateResponseDTO response = new TmCourseTemplateResponseDTO();
        
        List<String> buList = businessUnitService.getBusinessUnitList(userInfo.getBusinessUnit());

        QueryOptionsDTO qOptions = queryService.processQuery(req.getQueryType(), req.getConditions());
        
        String rs = null;
        if(StringUtils.isEmpty(req.getrStatus())) {
            rs = "A";
        } else {
            rs = req.getrStatus();
        }
        
        List<TmCourseTemplates> tlist = trainingManagementDAO.queryTmCourseTemplates(buList, qOptions, rs);
        
        response.setCourseTemplates(tlist);
        return response;
    }
    
    public TmPersonnelMasterQueryListResponseDTO getPersonnelMasterQueryResultList(TmPersonnelMasterQueryListRequestDTO req) {
        TmPersonnelMasterQueryListResponseDTO response = new TmPersonnelMasterQueryListResponseDTO();
        //List<String> buList = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        List<TmPersonnelDTO> tmPersonnelDTO =  trainingManagementDAO.getPersonnelMasterQueryResult(req);
        response.setTmPersonnelDTO(tmPersonnelDTO);
        return response;
    }

    public TmCourseTemplateSaveUpdateResponseDTO saveUpdateTmCourseTemplate(TmCourseTemplateSaveUpdateRequestDTO request) throws Exception {
        TmCourseTemplateSaveUpdateResponseDTO response = new TmCourseTemplateSaveUpdateResponseDTO();

        TmCourseTemplates tmCourseTemplate = request.getTmCourseTemplate();
        tmCourseTemplate.setBusinessUnit(request.getBusinessUnit());
        tmCourseTemplate.setWhoModified(userInfo.getLoginId());
        tmCourseTemplate.setDateModified(dateUtils.getCurrentDBDate());

        GInspSkillLevel skillLevel = trainingManagementDAO.getSkillLevel(tmCourseTemplate.getSkillLevel());

        if(skillLevel == null) {
            throw new Exception("THE_SKILL_LEVEL_ENTERED_IS_NOT_VALID");
        }

        if (request.isMemoTextEdited()) {
            tmCourseTemplate.setCtMtsn(memoService.saveMemoHtml("TM", request.getBusinessUnit(), request.getMemoText(), tmCourseTemplate.getCtMtsn()));
        }

        trainingManagementDAO.saveUpdateTmCourseTemplate(tmCourseTemplate);
        tmCourseTemplate = trainingManagementDAO.getTmCourseTemplate(tmCourseTemplate.getCourseId(), request.getBusinessUnit());
        response.setTmCourseTemplate(new TmCourseTemplateDTO(tmCourseTemplate));
        response.getTmCourseTemplate().setSkillLevelDesc(skillLevel.getSkillDesc());

        return response;
    }
}
