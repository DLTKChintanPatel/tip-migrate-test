// LINT_TAG F97E738E44417C41642A24A4B60393DA7DE51EF233DDD4132ABD57721E0ED7D0
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.TmCodeMaintDAO;
import com.tiptech.tipqadatamodel.domain.GInspSkillClass;
import com.tiptech.tipqadatamodel.domain.TmJobCode;
import com.tiptech.tipqadatamodel.domain.TmPersonnelClass;
import com.tiptech.tipqadatamodel.domain.TmPersonnelType;
import com.tiptech.tipqadatamodel.domain.TmRoomSetup;
import com.tiptech.tipqadatamodel.domain.TmSetup;
import com.tiptech.tipqadatamodel.domain.TmSurveyFreq;
import com.tiptech.tipqadatamodel.domain.TmTrainingMethod;
import com.tiptech.tipqadatamodel.domain.TmTrainingType;
import com.tiptech.tipqadatamodel.dto.JobTypeListRequestDTO;
import com.tiptech.tipqadatamodel.dto.JobTypeListResponseDTO;
import com.tiptech.tipqadatamodel.dto.JobTypeUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.JobTypeUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.PersonnelClassListRequestDTO;
import com.tiptech.tipqadatamodel.dto.PersonnelClassListResponseDTO;
import com.tiptech.tipqadatamodel.dto.PersonnelClassUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.PersonnelClassUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.PersonnelTypeListRequestDTO;
import com.tiptech.tipqadatamodel.dto.PersonnelTypeListResponseDTO;
import com.tiptech.tipqadatamodel.dto.PersonnelTypeUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.PersonnelTypeUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.RoomSetupListRequestDTO;
import com.tiptech.tipqadatamodel.dto.RoomSetupListResponseDTO;
import com.tiptech.tipqadatamodel.dto.RoomSetupUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.RoomSetupUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.SkillClassificationListRequestDTO;
import com.tiptech.tipqadatamodel.dto.SkillClassificationListResponseDTO;
import com.tiptech.tipqadatamodel.dto.SkillClassificationUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.SkillClassificationUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.SurveyFollowUpListRequestDTO;
import com.tiptech.tipqadatamodel.dto.SurveyFollowUpListResponseDTO;
import com.tiptech.tipqadatamodel.dto.SurveyFollowUpUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.SurveyFollowUpUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.TmParametersListRequestDTO;
import com.tiptech.tipqadatamodel.dto.TmParametersListResponseDTO;
import com.tiptech.tipqadatamodel.dto.TrainingMethodListRequestDTO;
import com.tiptech.tipqadatamodel.dto.TrainingMethodListResponseDTO;
import com.tiptech.tipqadatamodel.dto.TrainingMethodUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.TrainingMethodUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.TrainingTypeListRequestDTO;
import com.tiptech.tipqadatamodel.dto.TrainingTypeListResponseDTO;
import com.tiptech.tipqadatamodel.dto.TrainingTypeUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.TrainingTypeUpdateResponseDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.TmSetupUpdateRequestDTO;
import com.tiptech.tipqaservices.util.CodeMaintenanceUtilService;
import com.tiptech.tipqadatamodel.util.CodeMaintenanceUtilDAO;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.io.IOException;
import java.security.InvalidParameterException;
import java.util.List;

//import com.tiptech.tipqadatamodel.util.DateUtils;

/**
 *
 * @author rs
 */

@Service(value = "TmCodeMaintService")
public class TmCodeMaintService {
    
    @Autowired
    private UserInfo userInfo;

    @Autowired
    private DateUtils dateUtils;
    
    @Autowired
    MemoService memoService;
    

    @Autowired
    private BusinessUnitService businessUnitService;
    
    @Autowired 
    private TmCodeMaintDAO tmCodeMaintDAO;

    @Autowired
    private CodeMaintenanceUtilService codeMaintenanceUtilService;

    @Autowired
    private CodeMaintenanceUtilDAO codeMaintenanceUtilDAO;
    
    public JobTypeListResponseDTO getJobTypeList(JobTypeListRequestDTO request) throws Exception {
        JobTypeListResponseDTO response = new JobTypeListResponseDTO();
        List<String> businessUnits;
        if(request.getQueryLbu()){
            businessUnits = businessUnitService.getChildParentBusinessUnitList(request.getBusinessUnit());
        } else {
            businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        }
        response.setJobCodeList(tmCodeMaintDAO.getJobTypeCodes(request.getJobCode(), request.getJobCodeDesc(), request.getrStatus(), businessUnits));
        return response;
    }

    public JobTypeUpdateResponseDTO updateSaveJobType(JobTypeUpdateRequestDTO request) throws Exception {
        JobTypeUpdateResponseDTO response = new JobTypeUpdateResponseDTO();
        if (request.getIsNew() || request.isReactivating()) {
            String duplicateMessage = codeMaintenanceUtilService.isDuplicateCodeFound(
                    TmJobCode.class, 
                    "jobCode",
                    request.getJobTypeRecord().getJobCode(), 
                    request.getBusinessUnit(),
                    request.getIsNew(),
                    request.isReactivating()
            );
            if (!StringHelper.isNullorEmpty(duplicateMessage)) {
                response.setMessage(duplicateMessage);
                return response;
            }
        }
        
        if(request.getIsNew()){
            request.getJobTypeRecord().setRStatus("A");
        }
        request.getJobTypeRecord().setDateRevised(dateUtils.getCurrentUTCDate());
        request.getJobTypeRecord().setRevisedBy(userInfo.getLoginId());
        tmCodeMaintDAO.saveOrUpdate(request.getJobTypeRecord());
        response.setJobTypeRecord(codeMaintenanceUtilDAO.querySingleCode(TmJobCode.class, "jobCode", request.getJobTypeRecord().getJobCode(), request.getBusinessUnit()));
        return response;
    }
    
    public PersonnelClassListResponseDTO getPersonnelClassList(PersonnelClassListRequestDTO request) throws Exception {
        PersonnelClassListResponseDTO response = new PersonnelClassListResponseDTO();
        List<String> businessUnits;
        if(request.getQueryLbu()){
            businessUnits = businessUnitService.getChildParentBusinessUnitList(request.getBusinessUnit());
        } else {
            businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        }
        response.setPersonnelClassList(tmCodeMaintDAO.getPersonnelClassList(request.getPersonnelClass(), request.getPersonnelClassDesc(), request.getrStatus(), businessUnits));
        return response;
    }

    public PersonnelClassUpdateResponseDTO updateSavePersonnelClass(PersonnelClassUpdateRequestDTO request) throws Exception {
        PersonnelClassUpdateResponseDTO response = new PersonnelClassUpdateResponseDTO();

        // Convert personnelClass to uppercase to ensure consistent data storage and display
        if (request.getPersonnelClassRecord().getPersonnelClass() != null) {
            request.getPersonnelClassRecord().setPersonnelClass(
                request.getPersonnelClassRecord().getPersonnelClass().trim().toUpperCase()
            );
        }

        if (request.getIsNew() || request.isReactivating()) {
            String duplicateMessage = codeMaintenanceUtilService.isDuplicateCodeFound(
                    TmPersonnelClass.class,
                    "personnelClass",
                    request.getPersonnelClassRecord().getPersonnelClass(),
                    request.getBusinessUnit(),
                    request.getIsNew(),
                    request.isReactivating()
            );
            if (!StringHelper.isNullorEmpty(duplicateMessage)) {
                response.setMessage(duplicateMessage);
                return response;
            }
        }
        
        if(request.getIsNew() == true){
            request.getPersonnelClassRecord().setRStatus("A");
        }
        request.getPersonnelClassRecord().setRevisedBy(userInfo.getLoginId());
        request.getPersonnelClassRecord().setDateRevised(dateUtils.getCurrentUTCDate());
        tmCodeMaintDAO.saveOrUpdate(request.getPersonnelClassRecord());
        response.setPersonnelClassRecord(codeMaintenanceUtilDAO.querySingleCode(TmPersonnelClass.class, "personnelClass", request.getPersonnelClassRecord().getPersonnelClass(), request.getBusinessUnit()));
        return response;
    }
    
    public PersonnelTypeListResponseDTO getPersonnelTypeList(PersonnelTypeListRequestDTO request) throws Exception {
        PersonnelTypeListResponseDTO response = new PersonnelTypeListResponseDTO();
        List<String> businessUnits;
        if(request.getQueryLbu()){
            businessUnits = businessUnitService.getChildParentBusinessUnitList(request.getBusinessUnit());
        } else {
            businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        }
        response.setPersonnelTypeList(tmCodeMaintDAO.getPersonnelTypeList(request.getPersonnelType(), request.getPersonnelTypeDesc(), request.getrStatus(), businessUnits));
        return response;
    }
    
    public PersonnelTypeUpdateResponseDTO updateSavePersonnelType(PersonnelTypeUpdateRequestDTO request) throws Exception {
        PersonnelTypeUpdateResponseDTO response = new PersonnelTypeUpdateResponseDTO();

        // Convert personnelType to uppercase to ensure consistent data storage and display
        if (request.getPersonnelType().getPersonnelType() != null) {
            request.getPersonnelType().setPersonnelType(
                request.getPersonnelType().getPersonnelType().trim().toUpperCase()
            );
        }

        if (request.isIsNew() || request.isReactivating()) {
            String duplicateMessage = codeMaintenanceUtilService.isDuplicateCodeFound(
                    TmPersonnelType.class,
                    "personnelType",
                    request.getPersonnelType().getPersonnelType(),
                    request.getBusinessUnit(),
                    request.isIsNew(),
                    request.isReactivating()
            );
            if (!StringHelper.isNullorEmpty(duplicateMessage)) {
                response.setMessage(duplicateMessage);
                return response;
            }
        }
        
        if(request.isIsNew() == true){
            request.getPersonnelType().setRStatus("A");
        }
        request.getPersonnelType().setRevisedBy(userInfo.getLoginId());
        request.getPersonnelType().setDateRevised(dateUtils.getCurrentUTCDate());
        tmCodeMaintDAO.saveOrUpdate(request.getPersonnelType());
        response.setPersonnelType(codeMaintenanceUtilDAO.querySingleCode(TmPersonnelType.class, "personnelType", request.getPersonnelType().getPersonnelType(), request.getBusinessUnit()));
        return response;
    }
    
    public SkillClassificationListResponseDTO getSkillClassificationList(SkillClassificationListRequestDTO request) throws Exception {
        SkillClassificationListResponseDTO response = new SkillClassificationListResponseDTO();
        List<String> businessUnits;
        if(request.getQueryLbu()) {
            businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        } else {
            businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        }
        response.setSkillClassificationList(tmCodeMaintDAO.getSkillClassificationList(request.getSkillClass(), request.getSkillClassDesc(), request.getrStatus(), businessUnits));
        return response;
    }
    
    public SkillClassificationUpdateResponseDTO updateSaveSkillClassification(SkillClassificationUpdateRequestDTO request) throws Exception {
        SkillClassificationUpdateResponseDTO response = new SkillClassificationUpdateResponseDTO();
        if (request.isIsNew() || request.isReactivating()) {
            String duplicateMessage = codeMaintenanceUtilService.isDuplicateCodeFound(
                    GInspSkillClass.class,
                    "skillClass",
                    request.getSkillClassificationRecord().getSkillClass(),
                    request.getBusinessUnit(),
                    request.isIsNew(),
                    request.isReactivating()
            );
            if (!StringHelper.isNullorEmpty(duplicateMessage)) {
                response.setMessage(duplicateMessage);
                return response;
            }
        }
        
        if(request.isIsNew()== true){
            request.getSkillClassificationRecord().setRStatus("A");
        }
        request.getSkillClassificationRecord().setRevisedBy(userInfo.getLoginId());
        request.getSkillClassificationRecord().setDateRevised(dateUtils.getCurrentUTCDate());
        tmCodeMaintDAO.saveOrUpdate(request.getSkillClassificationRecord());
        response.setSkillClassificationRecord(codeMaintenanceUtilDAO.querySingleCode(GInspSkillClass.class, "skillClass", request.getSkillClassificationRecord().getSkillClass(), request.getBusinessUnit()));
        return response;
    }
    
    public SurveyFollowUpListResponseDTO getSurveyFollowUpList(SurveyFollowUpListRequestDTO request) throws Exception {
        SurveyFollowUpListResponseDTO response = new SurveyFollowUpListResponseDTO();
        List<String> businessUnits;
        if(request.getQueryLbu()) {
            businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        } else {
            businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        }
        response.setSurveyFollowUpList(tmCodeMaintDAO.getSurveyFollowUpList(request.getSurveyFreq(), request.getSurveyFreqDesc(), request.getrStatus(), businessUnits));
        return response;
    }
    
    public SurveyFollowUpUpdateResponseDTO updateSaveSurveyFollowUp(SurveyFollowUpUpdateRequestDTO request) throws Exception {
        SurveyFollowUpUpdateResponseDTO response = new SurveyFollowUpUpdateResponseDTO();
        if (request.isIsNew() || request.isReactivating()) {
            String duplicateMessage = codeMaintenanceUtilService.isDuplicateCodeFound(
                    TmSurveyFreq.class,
                    "surveyFreq",
                    request.getSurveyFollowUpRecord().getSurveyFreq(),
                    request.getBusinessUnit(),
                    request.isIsNew(),
                    request.isReactivating()
            );
            if (!StringHelper.isNullorEmpty(duplicateMessage)) {
                response.setMessage(duplicateMessage);
                return response;
            }
        }
        
        if(request.isIsNew()== true){
            request.getSurveyFollowUpRecord().setRStatus("A");
        }
        request.getSurveyFollowUpRecord().setDateRevised(dateUtils.getCurrentUTCDate());
        request.getSurveyFollowUpRecord().setRevisedBy(userInfo.getLoginId());
        tmCodeMaintDAO.saveOrUpdate(request.getSurveyFollowUpRecord());
        response.setSurveyFollowUpRecord(codeMaintenanceUtilDAO.querySingleCode(TmSurveyFreq.class, "surveyFreq", request.getSurveyFollowUpRecord().getSurveyFreq(), request.getBusinessUnit()));
        return response;
    }
    
    public TrainingMethodListResponseDTO getTrainingMethodList(TrainingMethodListRequestDTO request) throws Exception {
        TrainingMethodListResponseDTO response = new TrainingMethodListResponseDTO();
        List<String> businessUnits;
        if(request.getQueryLbu()) {
            businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        } else {
            businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        }
        response.setTrainingMethodList(tmCodeMaintDAO.getTrainingMethodList(request.getTrainingMethod(), request.getTrainingMethodDesc(), request.getrStatus(), businessUnits));
        return response;
    }
    
    public TrainingMethodUpdateResponseDTO updateSaveTrainingMethod(TrainingMethodUpdateRequestDTO request) throws Exception {
        TrainingMethodUpdateResponseDTO response = new TrainingMethodUpdateResponseDTO();
        if (request.isIsNew() || request.isReactivating()) {
            String duplicateMessage = codeMaintenanceUtilService.isDuplicateCodeFound(
                    TmTrainingMethod.class,
                    "trainingMethod",
                    request.getTrainingMethodRecord().getTrainingMethod(),
                    request.getBusinessUnit(),
                    request.isIsNew(),
                    request.isReactivating()
            );
            if (!StringHelper.isNullorEmpty(duplicateMessage)) {
                response.setMessage(duplicateMessage);
                return response;
            }
        }
        
        if(request.isIsNew()){
            request.getTrainingMethodRecord().setRStatus("A");
        }
        request.getTrainingMethodRecord().setDateRevised(dateUtils.getCurrentUTCDate());
        request.getTrainingMethodRecord().setRevisedBy(userInfo.getLoginId());
        tmCodeMaintDAO.saveOrUpdate(request.getTrainingMethodRecord());
        response.setTrainingMethodRecord(codeMaintenanceUtilDAO.querySingleCode(TmTrainingMethod.class, "trainingMethod", request.getTrainingMethodRecord().getTrainingMethod(), request.getBusinessUnit()));
        return response;
    }
    
    public RoomSetupListResponseDTO getRoomSetupList(RoomSetupListRequestDTO request) throws Exception {
        RoomSetupListResponseDTO response = new RoomSetupListResponseDTO();
        List<String> businessUnits;
        if(request.getQueryLbu()) {
            businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        } else {
            businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        }
        response.setRoomSetupList(tmCodeMaintDAO.getRoomSetupList(request.getRoomSetup(), request.getRoomSetupDesc(), request.getrStatus(), businessUnits));
        return response;
    }
    
    public RoomSetupUpdateResponseDTO updateSaveRoomSetup(RoomSetupUpdateRequestDTO request) throws Exception {
        RoomSetupUpdateResponseDTO response = new RoomSetupUpdateResponseDTO();
        if (request.isIsNew() || request.isReactivating()) {
            String duplicateMessage = codeMaintenanceUtilService.isDuplicateCodeFound(
                    TmRoomSetup.class,
                    "roomSetup",
                    request.getRoomSetupRecord().getRoomSetup(),
                    request.getBusinessUnit(),
                    request.isIsNew(),
                    request.isReactivating()
            );
            if (!StringHelper.isNullorEmpty(duplicateMessage)) {
                response.setMessage(duplicateMessage);
                return response;
            }
        }
        
        if(request.isIsNew()){
            request.getRoomSetupRecord().setRStatus("A");
        }
        request.getRoomSetupRecord().setDateRevised(dateUtils.getCurrentUTCDate());
        request.getRoomSetupRecord().setRevisedBy(userInfo.getLoginId());
        tmCodeMaintDAO.saveOrUpdate(request.getRoomSetupRecord());
        response.setRoomSetupRecord(codeMaintenanceUtilDAO.querySingleCode(TmRoomSetup.class, "roomSetup", request.getRoomSetupRecord().getRoomSetup(), request.getBusinessUnit()));
        return response;
    }
    
    public TrainingTypeListResponseDTO getTrainingTypeList(TrainingTypeListRequestDTO request) throws Exception {
        TrainingTypeListResponseDTO response = new TrainingTypeListResponseDTO();
        List<String> businessUnits;
        if(request.getQueryLbu()) {
            businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        } else {
            businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        }
        response.setTrainingTypeList(tmCodeMaintDAO.getTrainingTypeList(request.getTrainingType(), request.getTrainingTypeDesc(), request.getrStatus(), businessUnits));
        return response;
    }
    
    public TrainingTypeUpdateResponseDTO updateSaveTrainingType(TrainingTypeUpdateRequestDTO request) throws Exception {
        TrainingTypeUpdateResponseDTO response = new TrainingTypeUpdateResponseDTO();
        if (request.isIsNew() || request.isReactivating()) {
            String duplicateMessage = codeMaintenanceUtilService.isDuplicateCodeFound(
                    TmTrainingType.class,
                    "trainingType",
                    request.getTrainingTypeRecord().getTrainingType(),
                    request.getBusinessUnit(),
                    request.isIsNew(),
                    request.isReactivating()
            );
            if (!StringHelper.isNullorEmpty(duplicateMessage)) {
                response.setMessage(duplicateMessage);
                return response;
            }
        }
        
        if(request.isIsNew()){
            request.getTrainingTypeRecord().setRStatus("A");
        }
        request.getTrainingTypeRecord().setDateRevised(dateUtils.getCurrentUTCDate());
        request.getTrainingTypeRecord().setRevisedBy(userInfo.getLoginId());
        tmCodeMaintDAO.saveOrUpdate(request.getTrainingTypeRecord());
        response.setTrainingTypeRecord(codeMaintenanceUtilDAO.querySingleCode(TmTrainingType.class, "trainingType", request.getTrainingTypeRecord().getTrainingType(), request.getBusinessUnit()));
        return response;
    }
    
    public TmParametersListResponseDTO tmParametersList(TmParametersListRequestDTO req) {
        TmParametersListResponseDTO response = new TmParametersListResponseDTO();
        response.setSetupList(tmCodeMaintDAO.getTmSetupList(req.getBusinessUnit()));
        return response;
    }
    
    public TmSetupUpdateRequestDTO updateTmSetup(TmSetupUpdateRequestDTO request) throws InvalidParameterException, IOException, Exception{
        TmSetupUpdateRequestDTO response = new TmSetupUpdateRequestDTO();
        TmSetup potentiallyUpdatedTmSetup = request.getTmSetupRecord();
        TmSetup tmSetupFromDb = tmCodeMaintDAO.getTmSetupRecord(request.getBusinessUnit());
        String[] excludedProperties = {"isCommentRevised", "commentsText","isActive","tmSetupPk","tmsetupSn"};
        boolean isUpdated = true;
        if(tmSetupFromDb == null) {
            tmSetupFromDb = new TmSetup();
        }
        if(potentiallyUpdatedTmSetup.getTmsetupSn() != 0L) {
            isUpdated = (PropertyHelper.isModified(tmSetupFromDb, potentiallyUpdatedTmSetup, false, excludedProperties) ||
                            ("T".equalsIgnoreCase(potentiallyUpdatedTmSetup.getIsCommentRevised())));
        }
        if(isUpdated){
            if("T".equalsIgnoreCase(potentiallyUpdatedTmSetup.getIsCommentRevised())){
                potentiallyUpdatedTmSetup.setCommentsMtsn(memoService.saveMemoHtml("TM", potentiallyUpdatedTmSetup.getBusinessUnit(), potentiallyUpdatedTmSetup.getCommentsText(), null));
            }
            potentiallyUpdatedTmSetup.setRevisedBy(userInfo.getLoginId());
            potentiallyUpdatedTmSetup.setTmsetupSn(tmSetupFromDb.getTmsetupSn() + 1);
            potentiallyUpdatedTmSetup.setTmSetupPk(0L);
            tmCodeMaintDAO.saveTmSetup(potentiallyUpdatedTmSetup);
            response.setTmSetupRecord(potentiallyUpdatedTmSetup);
        }
        return response;
    }
}
