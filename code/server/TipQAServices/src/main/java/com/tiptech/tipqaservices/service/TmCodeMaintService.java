// LINT_TAG D96DAD42465B5AD9D0E5BF59C62C47B8C0B14A4D752360449946DE9E3234BC8F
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
import com.tiptech.tipqadatamodel.util.ListUtils;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqaservices.dto.TmSetupUpdateRequestDTO;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.io.IOException;
import java.security.InvalidParameterException;
import java.util.Arrays;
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
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        if (!duplicateJobCodeExists(request, response, businessUnits)) {
            if(request.getIsNew() == true){
                request.getJobTypeRecord().setRStatus("A");
            }
            request.getJobTypeRecord().setDateRevised(dateUtils.getCurrentUTCDate());
            request.getJobTypeRecord().setRevisedBy(userInfo.getLoginId());
            tmCodeMaintDAO.saveOrUpdate(request.getJobTypeRecord());
            response.setJobTypeRecord(tmCodeMaintDAO.getJobTypeCode(request.getJobTypeRecord().getJobCode(), Arrays.asList(request.getBusinessUnit())));
        }

        return response;
    }
    
    public Boolean duplicateJobCodeExists(JobTypeUpdateRequestDTO request, JobTypeUpdateResponseDTO response, List<String> businessUnits) {
        Boolean isDuplicate = false;
        if (!request.getIsNew() && !request.getIsReactivating()) {
            return false;
        }
        List<TmJobCode> recordList = tmCodeMaintDAO.getJobTypeCodes(request.getJobTypeRecord().getJobCode(), null, "", businessUnits);
        if (recordList != null && recordList.size() > 0) {
            if (request.getIsNew()) {
                for (TmJobCode record: recordList) {
                    if (record.getBusinessUnit().equals(request.getBusinessUnit())) {
                        response.setMessage("DUPLICATE_RECORD_IN_SAME_BU");
                        isDuplicate = true;
                        break;
                    } else if (record.getRStatus().equals("A")) {
                        response.setMessage("DUPLICATE_RECORD_IN_OTHER_BU");
                        isDuplicate = true;
                        break;
                    }
                }
            } else if(request.getIsReactivating()) {
                for (TmJobCode record: recordList) {
                    if (record.getRStatus().equals("A")) {
                        response.setMessage("DUPLICATE_ACTIVE_RECORD");
                        isDuplicate = true;
                        break;
                    }
                }
            }
        }
        return isDuplicate;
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
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        if (!duplicatePersonnelClassExists(request, response, businessUnits)) {
            if(request.getIsNew() == true){
                request.getPersonnelClassRecord().setRStatus("A");
            }
            request.getPersonnelClassRecord().setRevisedBy(userInfo.getLoginId());
            request.getPersonnelClassRecord().setDateRevised(dateUtils.getCurrentUTCDate());
            tmCodeMaintDAO.saveOrUpdate(request.getPersonnelClassRecord());
            response.setPersonnelClassRecord(tmCodeMaintDAO.getDuplicatePersonnelClassList(request.getPersonnelClassRecord().getPersonnelClass(), Arrays.asList(request.getBusinessUnit())).get(0));
        }

        return response;
    }

    public Boolean duplicatePersonnelClassExists(PersonnelClassUpdateRequestDTO request, PersonnelClassUpdateResponseDTO response, List<String> businessUnits) {
        Boolean isDuplicate = false;
        if (!request.getIsNew() && !request.getIsReactivating()) {
            return false;
        }
        List<TmPersonnelClass> recordList = tmCodeMaintDAO.getDuplicatePersonnelClass(request.getPersonnelClassRecord().getPersonnelClass(), businessUnits);
        if (!recordList.isEmpty()) {
            if (request.getIsNew()) {
                for (TmPersonnelClass record: recordList) {
                    if (record.getBusinessUnit().equals(request.getBusinessUnit())) {
                        response.setMessage("DUPLICATE_RECORD_IN_SAME_BU");
                        isDuplicate = true;
                        break;
                    } else if (record.getRStatus().equals("A")) {
                        response.setMessage("DUPLICATE_RECORD_IN_OTHER_BU");
                        isDuplicate = true;
                        break;
                    }
                }
            } else if(request.getIsReactivating()) {
                for (TmPersonnelClass record: recordList) {
                    if (record.getRStatus().equals("A")) {
                        response.setMessage("DUPLICATE_ACTIVE_RECORD");
                        isDuplicate = true;
                        break;
                    }
                }
            }
        }
        return isDuplicate;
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
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        if (!duplicatePersonnelTypeExists(request, response, businessUnits)) {
            if(request.isIsNew() == true){
                request.getPersonnelType().setRStatus("A");
            }
            request.getPersonnelType().setRevisedBy(userInfo.getLoginId());
            request.getPersonnelType().setDateRevised(dateUtils.getCurrentUTCDate());
            tmCodeMaintDAO.saveOrUpdate(request.getPersonnelType());
            response.setPersonnelType(tmCodeMaintDAO.getPersonnelType(request.getPersonnelType().getPersonnelType(), Arrays.asList(request.getBusinessUnit())));
        }

        return response;
    }

    public Boolean duplicatePersonnelTypeExists(PersonnelTypeUpdateRequestDTO request, PersonnelTypeUpdateResponseDTO response, List<String> businessUnits) {
        Boolean isDuplicate = false;
        if (!request.isIsNew() && !request.getIsReactivating()) {
            return false;
        }
        List<TmPersonnelType> recordList = tmCodeMaintDAO.getPersonnelTypeList(request.getPersonnelType().getPersonnelType(), businessUnits);
        if (!recordList.isEmpty()) {
            if (request.isIsNew()) {
                for (TmPersonnelType record: recordList) {
                    if (record.getBusinessUnit().equals(request.getBusinessUnit())) {
                        response.setMessage("DUPLICATE_RECORD_IN_SAME_BU");
                        isDuplicate = true;
                        break;
                    } else if (record.getRStatus().equals("A")) {
                        response.setMessage("DUPLICATE_RECORD_IN_OTHER_BU");
                        isDuplicate = true;
                        break;
                    }
                }
            } else if(request.getIsReactivating()) {
                for (TmPersonnelType record: recordList) {
                    if (record.getRStatus().equals("A")) {
                        response.setMessage("DUPLICATE_ACTIVE_RECORD");
                        isDuplicate = true;
                        break;
                    }
                }
            }
        }
        return isDuplicate;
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
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        if (!duplicateSkillClassificationExists(request, response, businessUnits)) {
            if(request.isIsNew()== true){
                request.getSkillClassificationRecord().setRStatus("A");
            }
            request.getSkillClassificationRecord().setRevisedBy(userInfo.getLoginId());
            request.getSkillClassificationRecord().setDateRevised(dateUtils.getCurrentUTCDate());
            tmCodeMaintDAO.saveOrUpdate(request.getSkillClassificationRecord());
            response.setSkillClassificationRecord(tmCodeMaintDAO.getSkillClassification(request.getSkillClassificationRecord().getSkillClass(), Arrays.asList(request.getBusinessUnit())));
        }

        return response;
    }

    public Boolean duplicateSkillClassificationExists(SkillClassificationUpdateRequestDTO request, SkillClassificationUpdateResponseDTO response, List<String> businessUnits) {
        Boolean isDuplicate = false;
        if (!request.isIsNew() && !request.getIsReactivating()) {
            return false;
        }
        List<GInspSkillClass> recordList = tmCodeMaintDAO.getSkillClassificationList(request.getSkillClassificationRecord().getSkillClass(), businessUnits);
        if (!recordList.isEmpty()) {
            if (request.isIsNew()) {
                for (GInspSkillClass record: recordList) {
                    if (record.getBusinessUnit().equals(request.getBusinessUnit())) {
                        response.setMessage("DUPLICATE_RECORD_IN_SAME_BU");
                        isDuplicate = true;
                        break;
                    } else if (record.getRStatus().equals("A")) {
                        response.setMessage("DUPLICATE_RECORD_IN_OTHER_BU");
                        isDuplicate = true;
                        break;
                    }
                }
            } else if(request.getIsReactivating()) {
                for (GInspSkillClass record: recordList) {
                    if (record.getRStatus().equals("A")) {
                        response.setMessage("DUPLICATE_ACTIVE_RECORD");
                        isDuplicate = true;
                        break;
                    }
                }
            }
        }
        return isDuplicate;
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
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        if (!duplicateSurveyFollowExists(request, response, businessUnits)) {
            if(request.isIsNew()== true){
                request.getSurveyFollowUpRecord().setRStatus("A");
            }
            request.getSurveyFollowUpRecord().setDateRevised(dateUtils.getCurrentUTCDate());
            request.getSurveyFollowUpRecord().setRevisedBy(userInfo.getLoginId());
            tmCodeMaintDAO.saveOrUpdate(request.getSurveyFollowUpRecord());
            response.setSurveyFollowUpRecord(tmCodeMaintDAO.getSurveyFollowUp(request.getSurveyFollowUpRecord().getSurveyFreq(), Arrays.asList(request.getBusinessUnit())));
        }

        return response;
    }

    public Boolean duplicateSurveyFollowExists(SurveyFollowUpUpdateRequestDTO request, SurveyFollowUpUpdateResponseDTO response, List<String> businessUnits) {
        Boolean isDuplicate = false;
        if (!request.isIsNew() && !request.getIsReactivating()) {
            return false;
        }
        List<TmSurveyFreq> recordList = tmCodeMaintDAO.getSurveyFollowUpList(request.getSurveyFollowUpRecord().getSurveyFreq(), businessUnits);
        if (!recordList.isEmpty()) {
            if (request.isIsNew()) {
                for (TmSurveyFreq record: recordList) {
                    if (record.getBusinessUnit().equals(request.getBusinessUnit())) {
                        response.setMessage("DUPLICATE_RECORD_IN_SAME_BU");
                        isDuplicate = true;
                        break;
                    } else if (record.getRStatus().equals("A")) {
                        response.setMessage("DUPLICATE_RECORD_IN_OTHER_BU");
                        isDuplicate = true;
                        break;
                    }
                }
            } else if(request.getIsReactivating()) {
                for (TmSurveyFreq record: recordList) {
                    if (record.getRStatus().equals("A")) {
                        response.setMessage("DUPLICATE_ACTIVE_RECORD");
                        isDuplicate = true;
                        break;
                    }
                }
            }
        }
        return isDuplicate;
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
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        List<TmTrainingMethod> trainingMethodList = tmCodeMaintDAO.getTrainingMethodList(request.getTrainingMethodRecord().getTrainingMethod(), null, null, businessUnits);
        if (!ListUtils.isListNullOrEmpty(trainingMethodList) && request.isIsNew()) {
            response.setMessage("DUPLICATE_TRAINING_METHOD");
        } else {
            if(request.isIsNew()){
                request.getTrainingMethodRecord().setRStatus("A");
            }
            request.getTrainingMethodRecord().setDateRevised(dateUtils.getCurrentUTCDate());
            request.getTrainingMethodRecord().setRevisedBy(userInfo.getLoginId());
            tmCodeMaintDAO.saveOrUpdate(request.getTrainingMethodRecord());
            response.setTrainingMethodRecord(tmCodeMaintDAO.getTrainingMethod(request.getTrainingMethodRecord().getTrainingMethod(), businessUnits));
        }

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
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        List<TmRoomSetup> roomSetupList = tmCodeMaintDAO.getRoomSetupList(request.getRoomSetupRecord().getRoomSetup(), null, null, businessUnits);
        if (!ListUtils.isListNullOrEmpty(roomSetupList) && request.isIsNew()) {
            response.setMessage("DUPLICATE_ROOM_SETUP");
        } else {
            if(request.isIsNew()){
                request.getRoomSetupRecord().setRStatus("A");
            }
            request.getRoomSetupRecord().setDateRevised(dateUtils.getCurrentUTCDate());
            request.getRoomSetupRecord().setRevisedBy(userInfo.getLoginId());
            tmCodeMaintDAO.saveOrUpdate(request.getRoomSetupRecord());
            response.setRoomSetupRecord(tmCodeMaintDAO.getRoomSetup(request.getRoomSetupRecord().getRoomSetup(), businessUnits));
        }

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
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        List<TmTrainingType> trainingTypeList = tmCodeMaintDAO.getTrainingTypeList(request.getTrainingTypeRecord().getTrainingType(), null, null, businessUnits);
        if (!ListUtils.isListNullOrEmpty(trainingTypeList) && request.isIsNew()) {
            response.setMessage("DUPLICATE_TRAINING_TYPE");
        } else {
            if(request.isIsNew()){
                request.getTrainingTypeRecord().setRStatus("A");
            }
            request.getTrainingTypeRecord().setDateRevised(dateUtils.getCurrentUTCDate());
            request.getTrainingTypeRecord().setRevisedBy(userInfo.getLoginId());
            tmCodeMaintDAO.saveOrUpdate(request.getTrainingTypeRecord());
            response.setTrainingTypeRecord(tmCodeMaintDAO.getTrainingType(request.getTrainingTypeRecord().getTrainingType(), businessUnits));
        }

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
