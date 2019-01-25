// LINT_TAG 4856FD5375EC98820707081D618BA4889B8391FBDC0988CB49FABFDB483105B0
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
import com.tiptech.tipqadatamodel.domain.TmSkillToCourseTemplate;
import com.tiptech.tipqadatamodel.domain.TmSkillToPrereqSkill;
import com.tiptech.tipqadatamodel.domain.TmSkillToProc;
import com.tiptech.tipqadatamodel.domain.TmTrainingType;
import com.tiptech.tipqadatamodel.dto.FindFormSkillLevelRequestDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import static com.tiptech.tipqadatamodel.util.PropertyHelper.getNullPropertyNames;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import com.tiptech.tipqaservices.dto.GetSkillTrainingGridDataResponseDTO;
import com.tiptech.tipqadatamodel.domain.TmClassSchedule;
import com.tiptech.tipqadatamodel.domain.TmCourseTemplates;
import com.tiptech.tipqadatamodel.domain.TmTrainingClass;
import com.tiptech.tipqadatamodel.dto.SaveClassSchedulingRequestDTO;
import com.tiptech.tipqadatamodel.dto.TmClassListRequestDTO;
import com.tiptech.tipqadatamodel.dto.TmClassListResponseDTO;
import com.tiptech.tipqadatamodel.dto.TmClassScheduleDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqaservices.dto.InspSkillLevelQueryRequestDTO;
import com.tiptech.tipqaservices.dto.InspectionSkillLevelResponseDTO;
import com.tiptech.tipqaservices.dto.TmSkillLevelSaveUpdateDeleteRequestDTO;
import java.util.ArrayList;
import com.tiptech.tipqaservices.dto.TmEscalationRequestDTO;
import com.tiptech.tipqaservices.dto.TmEscalationResponseDTO;
import com.tiptech.tipqaservices.dto.TmEscalationUpdateRequestDTO;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.List;
import static java.util.Objects.isNull;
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
    private GInspSkillLevelDAO inspSkillLevelDAO;
    
    @Autowired
    private TrainingManagementDAO trainingManagementDAO;
    
    @Autowired
    private BusinessUnitService businessUnitService;
    
    @Autowired
    private DateUtils dateUtils;
    
    @Autowired
    private UserInfo userInfo;
    
    @Autowired
    private MemoService memoService;
    
    @Autowired
    private TmCodeMaintDAO tmCodeMaintDAO;
    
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


            if ( request.isIsCreating()  || request.isIsUpdating()) {
                if(!this.validateSkillClassificationAndTrainingType(businessUnitList, requestData.getTrainingType(), requestData.getSkillClass(), request)){
                    return request;
                }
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
                org.springframework.beans.BeanUtils.copyProperties(requestData, skillLevelRec, excluded);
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
                    org.springframework.beans.BeanUtils.copyProperties(requestData, skillLevelRec, excluded);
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
            List<TmClassScheduleDTO> finalResult = new ArrayList();
            for(TmClassScheduleDTO result : trainingClassQueryResult){
                TmClassScheduleDTO tempData =  new TmClassScheduleDTO();
                PropertyHelper.copyProperties(result, tempData, PropertyHelper.getNullPropertyNames(result));
                TmCourseTemplates tmCourseTemplates = trainingManagementDAO.getTmCourseTemplate(result.getCourseId(), result.getBusinessUnit());
                if(!isNull(tmCourseTemplates)){
                    result.setCourseDesc(tmCourseTemplates.getCourseDesc());
                }
                TmClassScheduleDTO scheduleResult= trainingManagementDAO.getTrainingScheduleQueryResult(result.getTrainingClassSn(), result.getSkillLevel(), result.getBusinessUnit());
                PropertyHelper.copyProperties(scheduleResult, result, PropertyHelper.getNullPropertyNames(scheduleResult));
                //Set below values because it is changed on above copy
                result.setTrainingClassSn(tempData.getTrainingClassSn());
                result.setAttachmentGrp(tempData.getAttachmentGrp());
                result.setRevision(tempData.getRevision());
                finalResult.add(result);
            }
        }
        response.setTmClassScheduleDTO(trainingClassQueryResult);
        return response;
    }
    
    public TmClassListResponseDTO saveOrUpdateClassScheduling(SaveClassSchedulingRequestDTO req) throws Exception {
        TmClassListResponseDTO response = new TmClassListResponseDTO();
        TmClassScheduleDTO tmClassScheduleDTO = req.getTmClassScheduleDTO();
        //Save Training Class Data
        TmTrainingClass  tmTrainingClass = new TmTrainingClass();
        PropertyHelper.copyProperties(tmClassScheduleDTO, tmTrainingClass, PropertyHelper.getNullPropertyNames(tmClassScheduleDTO));
        trainingManagementDAO.updateSaveTrainingClass(tmTrainingClass, req.isIsNew());
        
        //Save Class Schedulr Data( WIP )
//        TmClassSchedule tmClassSchedule = new TmClassSchedule();
//        tmClassSchedule.setTmClassSchedulePk(tmClassScheduleDTO.getTmClassSchedulePk());
//        tmClassSchedule.setClassScheduleSn(tmClassScheduleDTO.getClassScheduleSn());
//        trainingManagementDAO.updateSaveTmClassSchedule(tmClassSchedule, req.isIsNew());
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
}
