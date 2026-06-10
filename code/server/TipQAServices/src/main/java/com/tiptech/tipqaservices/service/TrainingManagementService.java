// LINT_TAG BF434422E418A0039B4220A02156B630AA6A4EA61B0CFFAD04DA3793CA1B85
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.habarisoft.scroogexhtml.ScroogeXHTML;
import com.habarisoft.scroogexhtml.converter.DocumentType;
import com.tiptech.tipqadatamodel.dao.AccessControlDAO;
import com.tiptech.tipqadatamodel.dao.GInspSkillLevelDAO;
import com.tiptech.tipqadatamodel.dao.GSetupDAO;
import com.tiptech.tipqadatamodel.dao.SecurityDAO;
import com.tiptech.tipqadatamodel.dao.TmCodeMaintDAO;
import com.tiptech.tipqadatamodel.dao.TmPersonnelDAO;
import com.tiptech.tipqadatamodel.dao.TrainingManagementDAO;
import com.tiptech.tipqadatamodel.dao.UtilDAO;
import com.tiptech.tipqadatamodel.domain.AcIds;
import com.tiptech.tipqadatamodel.domain.AcIdsBum;
import com.tiptech.tipqadatamodel.domain.GInspSkillLevel;
import com.tiptech.tipqadatamodel.domain.GInspSkillLevelAudit;
import com.tiptech.tipqadatamodel.domain.GSetup;
import com.tiptech.tipqadatamodel.domain.GSkillsToEmp;
import com.tiptech.tipqadatamodel.domain.GSkillsToEmpHist;
import com.tiptech.tipqadatamodel.domain.GSkillsToEmpTest;
import com.tiptech.tipqadatamodel.domain.TmClassSchedule;
import com.tiptech.tipqadatamodel.domain.TmCourseTemplates;
import com.tiptech.tipqadatamodel.domain.TmJobCode;
import com.tiptech.tipqadatamodel.domain.TmJobCodeToSkills;
import com.tiptech.tipqadatamodel.domain.TmPersonnel;
import com.tiptech.tipqadatamodel.domain.TmPersonnelAudit;
import com.tiptech.tipqadatamodel.domain.TmPersonnelBum;
import com.tiptech.tipqadatamodel.domain.TmPersonnelBumAudit;
import com.tiptech.tipqadatamodel.domain.TmPersonnelBumJob;
import com.tiptech.tipqadatamodel.domain.TmPwadmin;
import com.tiptech.tipqadatamodel.domain.TmSetup;
import com.tiptech.tipqadatamodel.domain.TmSkillToCourseTemplate;
import com.tiptech.tipqadatamodel.domain.TmSkillToPrereqSkill;
import com.tiptech.tipqadatamodel.domain.TmSkillToProc;
import com.tiptech.tipqadatamodel.domain.TmTrainingClass;
import com.tiptech.tipqadatamodel.domain.TmTrainingClassHist;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.ExpiredSkillPersonnelIdResponseDTO;
import com.tiptech.tipqadatamodel.dto.FindFormSkillLevelRequestDTO;
import com.tiptech.tipqadatamodel.dto.PersonnelToSkillRelationObject;
import com.tiptech.tipqadatamodel.dto.PersonnelToSkillRelationQueryResponseDTO;
import com.tiptech.tipqadatamodel.dto.QueryOptionsDTO;
import com.tiptech.tipqadatamodel.dto.QueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.QuerySpecificDTO;
import com.tiptech.tipqadatamodel.dto.SaveClassSchedulingRequestDTO;
import com.tiptech.tipqadatamodel.dto.SkillLevelListByLogInIdRequestDTO;
import com.tiptech.tipqadatamodel.dto.SkillLevelListByLoginIdResponseDTO;
import com.tiptech.tipqadatamodel.dto.SkillRelationRecordsListResponseDTO;
import com.tiptech.tipqadatamodel.dto.SkillsTestResultsResponseDTO;
import com.tiptech.tipqadatamodel.dto.TmClassHistRequestDTO;
import com.tiptech.tipqadatamodel.dto.TmClassHistResponseDTO;
import com.tiptech.tipqadatamodel.dto.TmClassListRequestDTO;
import com.tiptech.tipqadatamodel.dto.TmClassListResponseDTO;
import com.tiptech.tipqadatamodel.dto.TmClassScheduleDTO;
import com.tiptech.tipqadatamodel.dto.TmCourseTemplateDTO;
import com.tiptech.tipqadatamodel.dto.TmJobCodeToSkillLevelRelationDetailsDTO;
import com.tiptech.tipqadatamodel.dto.TmParametersRequestDTO;
import com.tiptech.tipqadatamodel.dto.TmParametersResponseDTO;
import com.tiptech.tipqadatamodel.dto.TmPersonnelDTO;
import com.tiptech.tipqadatamodel.dto.TmPersonnelJobListDTO;
import com.tiptech.tipqadatamodel.dto.TmPersonnelMasterQueryListRequestDTO;
import com.tiptech.tipqadatamodel.dto.TmPersonnelMasterQueryListResponseDTO;
import com.tiptech.tipqadatamodel.dto.TmPersonnelMasterSaveUpdateDTO;
import com.tiptech.tipqadatamodel.dto.TmSchedulingDTO;
import com.tiptech.tipqadatamodel.dto.TmValidateDTO;
import com.tiptech.tipqadatamodel.dto.TmpersonnelJobDTO;
import com.tiptech.tipqadatamodel.dto.PersonnelToDeptNumRequestDTO;
import com.tiptech.tipqadatamodel.dto.PersonnelToDeptNumResponseDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.Pair;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqadatamodel.util.TipUtils;
import com.tiptech.tipqaservices.dto.EmployeeToSkillRelationHistoryResponseDTO;
import com.tiptech.tipqaservices.dto.GetJobCodeToSkillRelRequestDTO;
import com.tiptech.tipqaservices.dto.GetJobCodeToSkillRelResponseDTO;
import com.tiptech.tipqaservices.dto.GetSkillTrainingGridDataResponseDTO;
import com.tiptech.tipqaservices.dto.GetTmJobCodeListRequestDTO;
import com.tiptech.tipqaservices.dto.GetTmJobCodeListResponseDTO;
import com.tiptech.tipqaservices.dto.InspSkillLevelQueryRequestDTO;
import com.tiptech.tipqaservices.dto.InspectionSkillLevelResponseDTO;
import com.tiptech.tipqaservices.dto.PersonnelIdWithExpiredSkillRequestDTO;
import com.tiptech.tipqaservices.dto.PersonnelToSkillRelationQueryRequestDTO;
import com.tiptech.tipqaservices.dto.PersonnelToSkillRelationSaveUpdateDelRequestDTO;
import com.tiptech.tipqaservices.dto.SaveJobCodeToSkillRelRequestDTO;
import com.tiptech.tipqaservices.dto.SkillLevelHistoryResponseDTO;
import com.tiptech.tipqaservices.dto.SkillRelationListByPersonnelCommonRequestDTO;
import com.tiptech.tipqaservices.dto.TmCourseTemplateResponseDTO;
import com.tiptech.tipqaservices.dto.TmCourseTemplateSaveUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.TmCourseTemplateSaveUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.TmEscalationRequestDTO;
import com.tiptech.tipqaservices.dto.TmEscalationResponseDTO;
import com.tiptech.tipqaservices.dto.TmEscalationUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.TmNotificationTemplateFieldsDTO;
import com.tiptech.tipqaservices.dto.TmPersonnelMasterAuditRequestDTO;
import com.tiptech.tipqaservices.dto.TmPersonnelMasterAuditResponseDTO;
import com.tiptech.tipqaservices.dto.TmPwAdminResponseDTO;
import com.tiptech.tipqaservices.dto.TmSkillLevelSaveUpdateDeleteRequestDTO;
import com.tiptech.tipqaservices.dto.UpdatePersonnelToSkillRecordsRequestDTO;
import com.tiptech.tipqaservices.dto.UpdatePersonnelToSkillRecordsResponseDTO;
import com.tiptech.tipqaservices.dto.ValidationResponse;
import com.tiptech.tipqaservices.enums.ValidationType;
import com.tiptech.tipqaservices.util.NextDateInRange;
import com.tiptech.tipqaservices.util.ResultAndMessage;
import org.apache.commons.io.IOUtils;
import org.apache.commons.lang3.StringUtils;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

import javax.sql.rowset.serial.SerialClob;
import javax.swing.text.BadLocationException;
import javax.swing.text.Document;
import javax.swing.text.rtf.RTFEditorKit;
import java.io.ByteArrayInputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.StringWriter;
import java.lang.reflect.Field;
import java.security.InvalidParameterException;
import java.sql.Clob;
import java.sql.SQLException;
import java.text.SimpleDateFormat;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.logging.Level;
import java.util.stream.Collectors;

import static com.tiptech.tipqadatamodel.util.PropertyHelper.copyProperties;
import static com.tiptech.tipqadatamodel.util.PropertyHelper.getNullPropertyNames;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import static com.tiptech.tipqadatamodel.util.StringHelper.stringToSQLString;
import static java.util.Objects.isNull;

/**
 *
 * @author Dhaivat
 */


@Service(value = "TrainingManagementService")
@Scope("singleton")
public class TrainingManagementService {

    final static Logger logger = LogManager.getLogger(TrainingManagementService.class);

    @Autowired
    private AccessControlDAO accessControlDAO;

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
    private TmPersonnelDAO tmPersonnelDAO;


    @Autowired
    private SecurityDAO securityDAO;

    @Autowired
    private UserInfo userInfo;

    @Autowired
    private NotificationTemplateService notificationTemplateService;

    @Autowired
    private ValidationService validationService;

    @Autowired
    private GSetupDAO gSetupDAO;

    @Autowired
    private GInspSkillLevelDAO gInspSkillLevelDAO;

    @Autowired
    NextDateInRange nextDateInRange;

    @Autowired
    UtilDAO utilDAO;

    public InspectionSkillLevelResponseDTO getInspSkillLevelQueryResult(InspSkillLevelQueryRequestDTO req){
        InspectionSkillLevelResponseDTO response = new InspectionSkillLevelResponseDTO();
        List<String> buList;
        if(req.getQueryLbu()) {
            buList = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        } else {
            buList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        }
        GSetup setup = gSetupDAO.getGSetup(TipUtils.TIPWEB_IDENTIFIER);
        int max = (int) setup.getMaxRecordCount();
        int maxplus = 0;
        if (max > 0) {
            maxplus = max + 1;
        }

        List<GInspSkillLevel> skillLevelList =  inspSkillLevelDAO.getSkillLevelQueryResult(buList, req.getPreSkillLevel(), req.getSkillLevel(), req.getSkillDesc(), req.getAppliesToAm(), req.getAppliesToCa(), req.getAppliesToGt(), req.getAppliesToIp(), req.getAppliesToRi(), req.getAppliesToSn(), req.getAppliesToTm(), req.getAppliesToNc(), req.getrStatus(), maxplus, req.getAllowSupervisorOverride());
        if (skillLevelList != null && max > 0 && skillLevelList.size() > max) {
            response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
            response.setMessage("RESULT_EXCEEDED_MAX_RECORD_COUNT");
            skillLevelList.subList(max, skillLevelList.size()).clear();
        }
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
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        GInspSkillLevel requestData = request.getgInspSkillLevel();
        GInspSkillLevel skillLevelRec = null;
        long gInspSkillLevelPk = 0;
        if(request.isIsDeleting()){
            skillLevelRec = inspSkillLevelDAO.checkSkillLevel(requestData.getSkillLevel(), Arrays.asList(request.getBusinessUnit()));
            skillLevelRec.setRStatus("I");
            skillLevelRec.setRevision(skillLevelRec.getRevision() + 1);
            skillLevelRec.setDateModified(dateUtils.getCurrentUTCDate());
            skillLevelRec.setWhoModified(userInfo.getLoginId());
            inspSkillLevelDAO.saveUpdateDeleteInspSkillLevelRecord(skillLevelRec, false);
        }
        else if(request.isIsUpdating() || request.isIsReactivating()){
            skillLevelRec = inspSkillLevelDAO.checkSkillLevel(requestData.getSkillLevel(), Arrays.asList(request.getBusinessUnit()));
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
            List<GInspSkillLevel> skillLevelList = inspSkillLevelDAO.getInspSkillLevelList(requestData.getSkillLevel(), "", "", "", "", "","", businessUnitList, false);
            if(!skillLevelList.isEmpty()){
                if(skillLevelList.get(0).getRStatus().equals("A")){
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


//            if ( (request.isIsCreating()  || request.isIsUpdating()) && !request.isIsReactivating() && !this.validateSkillClassificationAndTrainingType(businessUnitList, requestData.getTrainingType(), requestData.getSkillClass(), request)) {
//                return request;
//            }

            if(gInspSkillLevelPk != 0){
                skillLevelRec.setGInspSkillLevelPk(gInspSkillLevelPk);
            }
//            RiFirstRcptHist maxRevFirstRecpt = null;
//            RiSkipLotHist maxRevSkipLot = null;
    //            riMaster.setCritDate(dateUtils.getCurrentUTCDate());
    //            riCriteria.setWhoModified(userInfo.getLoginId());

            String[] excluded = {"GInspSkillLevelPk", "dateModified"};
            if(request.isIsReactivating()){
//                org.springframework.beans.BeanUtils.copyProperties(requestData, skillLevelRec, excluded);
                requestData.setRevision(skillLevelRec.getRevision() + 1);
                requestData.setDateModified(dateUtils.getCurrentUTCDate());
                requestData.setWhoModified(userInfo.getLoginId());
                inspSkillLevelDAO.saveUpdateDeleteInspSkillLevelRecord(requestData, false);
            }
            else if(request.isIsCreating()){
                TmValidateDTO tmVal = new TmValidateDTO(requestData.getBusinessUnit(), requestData.getTrainingType(), requestData.getSkillClass());
                String saveValidation = getValidationMsgSkillLevel(tmVal, request.isUserAcceptedWarnings());
                if(!isNullorEmpty(saveValidation)){
                    request.setMessage(saveValidation);
                    return request;
                }
                if(!isNull(request.getIsAppicableProcModified()) && request.getIsAppicableProcModified()){
                    this.saveOrDeleteProcedureRecords(request.getTmSkillToProcList(), requestData.getSkillLevel(), requestData.getBusinessUnit());
                }
                if(!isNull(request.getIsPreqReqSkillModified()) && request.getIsPreqReqSkillModified()){
                    this.saveOrDeletePrereqSkillRecords(request.getTmSkillToPrereqSkillList(), requestData.getSkillLevel(), requestData.getBusinessUnit(), businessUnitList);
                }
                if(!isNull(request.getIsCourseIdModified()) && request.getIsCourseIdModified()){
                    this.saveOrDeleteSkillToCourseTempRecords(request.getTmSkillToCourseTemplateList(), requestData.getSkillLevel(), requestData.getBusinessUnit());
                }
                BeanUtils.copyProperties(requestData, skillLevelRec, excluded);
                skillLevelRec.setDateModified(dateUtils.getCurrentUTCDate());
                skillLevelRec.setWhoModified(userInfo.getLoginId());
                skillLevelRec.setRevision(1);
                if(!isNull(requestData.getIsCommentTextRevised()) && "T".equals(requestData.getIsCommentTextRevised())){
                    long instMtsn = memoService.saveMemoHtml("G", requestData.getBusinessUnit(), requestData.getCommentText(), requestData.getSkillLevelMtsn());
                    skillLevelRec.setSkillLevelMtsn(instMtsn);
                }
                if(!isNull(requestData.getIsTrainingTextRevised()) && "T".equals(requestData.getIsTrainingTextRevised())){
                    long instMtsn = memoService.saveMemoHtml("TM", requestData.getBusinessUnit(), requestData.getTrainingText(), requestData.getSkillTrainMtsn());
                    skillLevelRec.setSkillTrainMtsn(instMtsn);
                }
                inspSkillLevelDAO.saveUpdateDeleteInspSkillLevelRecord(skillLevelRec, true);
            }
            else if(request.isIsUpdating()){

                TmValidateDTO tmVal = new TmValidateDTO(requestData.getBusinessUnit(), requestData.getTrainingType(), requestData.getSkillClass());
                String saveValidation = getValidationMsgSkillLevel(tmVal, request.isUserAcceptedWarnings());
                if(!isNullorEmpty(saveValidation)){
                    request.setMessage(saveValidation);
                    return request;
                }

                String[] excludedProperties = {"dateModified", "isCommentTextRevised", "isTrainingTextRevised","isAttachmentRevised","GInspSkillLevelPk","commentText","trainingText"};
                boolean canSave = (PropertyHelper.isModified(skillLevelRec, requestData, false, excludedProperties) ||
                            ("T".equalsIgnoreCase(requestData.getIsCommentTextRevised()))  ||
                            ( !isNull(request.getIsAppicableProcModified()) && request.getIsAppicableProcModified()) ||
                            ( !isNull(request.getIsPreqReqSkillModified()) && request.getIsPreqReqSkillModified()) ||
                            ( !isNull(request.getIsCourseIdModified()) && request.getIsCourseIdModified()) ||
                        ("T".equalsIgnoreCase(requestData.getIsTrainingTextRevised())));
                if(canSave){
                    if(!isNull(request.getIsAppicableProcModified()) && request.getIsAppicableProcModified()){
                        this.saveOrDeleteProcedureRecords(request.getTmSkillToProcList(), requestData.getSkillLevel(), requestData.getBusinessUnit());
                    }
                    if(!isNull(request.getIsPreqReqSkillModified()) && request.getIsPreqReqSkillModified()){
                        this.saveOrDeletePrereqSkillRecords(request.getTmSkillToPrereqSkillList(), requestData.getSkillLevel(), requestData.getBusinessUnit(), businessUnitList);
                    }
                    if(!isNull(request.getIsCourseIdModified()) && request.getIsCourseIdModified()){
                        this.saveOrDeleteSkillToCourseTempRecords(request.getTmSkillToCourseTemplateList(), requestData.getSkillLevel(), requestData.getBusinessUnit());
                    }
                    BeanUtils.copyProperties(requestData, skillLevelRec, excluded);
                    skillLevelRec.setDateModified(dateUtils.getCurrentUTCDate());
                    skillLevelRec.setWhoModified(userInfo.getLoginId());
                    skillLevelRec.setRevision(skillLevelRec.getRevision() + 1);
                    if(!isNull(requestData.getIsCommentTextRevised()) && "T".equals(requestData.getIsCommentTextRevised())){
                        long instMtsn = memoService.saveMemoHtml("G", requestData.getBusinessUnit(), requestData.getCommentText(), requestData.getSkillLevelMtsn());
                        skillLevelRec.setSkillLevelMtsn(instMtsn);
                    }
                    if(!isNull(requestData.getIsTrainingTextRevised()) && "T".equals(requestData.getIsTrainingTextRevised())){
                        long instMtsn = memoService.saveMemoHtml("TM", requestData.getBusinessUnit(), requestData.getTrainingText(), requestData.getSkillTrainMtsn());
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

    public String getValidationMsgSkillLevel(TmValidateDTO req, boolean userAcceptedWarnings) throws Exception {
        //List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        ResultAndMessage resultPair;
        List<ValidationResponse> fails = new ArrayList<>();
        ValidationType validation = ValidationType.Off;

        String validMessage = new String();

        TmSetup tmSetup = tmCodeMaintDAO.getTmSetupRecord(req.getBusinessUnit());

        validation = ValidationType.fromString(tmSetup.getTrainingTypeValidate());
        resultPair = validationService.validateTrainingType(req.getTrainingType(), req.getBusinessUnit(), validation);
        if (addThisFailure(resultPair, validation, userAcceptedWarnings)) {
            fails.add(new ValidationResponse("trainingType", validation.getText(), null));
        }

        validation = ValidationType.fromString(tmSetup.getSkillClassValidate());
        resultPair = validationService.validateSkillClassification(req.getSkillClassification(), req.getBusinessUnit(), validation);
        if (addThisFailure(resultPair, validation, userAcceptedWarnings)) {
            fails.add(new ValidationResponse("skillClassification", validation.getText(), null));
        }

        if(!fails.isEmpty()) {
            validMessage = new ObjectMapper().writeValueAsString(fails);
            return validMessage;
        }

        return validMessage;
    }

    public String getValidationMsgPersonnelMaster(TmValidateDTO req, boolean userAcceptedWarnings) throws Exception {
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        ResultAndMessage resultPair;
        List<ValidationResponse> fails = new ArrayList<>();
        ValidationType validation = ValidationType.Off;

        String validMessage = new String();

        TmSetup tmSetup = tmCodeMaintDAO.getTmSetupRecord(req.getBusinessUnit());

        validation = ValidationType.fromString(tmSetup.getDeptValidate());
        resultPair = validationService.validateDeptNumber(req.getDepartmentNumber(), req.getBusinessUnit(), validation);
        if (addThisFailure(resultPair, validation, userAcceptedWarnings)) {
            fails.add(new ValidationResponse("departmentNumber", validation.getText(), null));
        }

        validation = ValidationType.fromString(tmSetup.getWorkCenterValidate());
        if(!(ValidationType.Lookup.equals(validation) && isNullorEmpty(req.getWorkCenter()))) {
            resultPair = validationService.validateWorkCenter(req.getWorkCenter(), req.getBusinessUnit(), validation);
            if (addThisFailure(resultPair, validation, userAcceptedWarnings)) {
                fails.add(new ValidationResponse("workCenter", validation.getText(), null));
            }
        }

        validation = ValidationType.fromString(tmSetup.getLocationValidate());
        resultPair = validationService.validateLocationCode(req.getLocationCode(), businessUnits, validation);
        if (addThisFailure(resultPair, validation, userAcceptedWarnings)) {
            fails.add(new ValidationResponse("locationCode", validation.getText(), null));
        }

        validation = ValidationType.fromString(tmSetup.getSupervisorValidate());
        resultPair = validationService.validatePersonnelId(req.getSupervisor(), validation);
        if (addThisFailure(resultPair, validation, userAcceptedWarnings)) {
            fails.add(new ValidationResponse("supervisor", validation.getText(), null));
        }

        validation = ValidationType.fromString(tmSetup.getPersonnelTypeValidate());
        resultPair = validationService.validatePersonnelType(req.getPersonnelType(), req.getBusinessUnit(), validation);
        if (addThisFailure(resultPair, validation, userAcceptedWarnings)) {
            fails.add(new ValidationResponse("personnelType", validation.getText(), null));
        }

        validation = ValidationType.fromString(tmSetup.getPersonnelClassValidate());
        resultPair = validationService.validatePersonnelClass(req.getPersonnelClass(), req.getBusinessUnit(), validation);
        if (addThisFailure(resultPair, validation, userAcceptedWarnings)) {
            fails.add(new ValidationResponse("personnelClass", validation.getText(), null));
        }

        validation = ValidationType.fromString(tmSetup.getWorkShiftValidate());
        resultPair = validationService.validateWorkShift(req.getWorkShift(), req.getBusinessUnit(), validation);
        if (addThisFailure(resultPair, validation, userAcceptedWarnings)) {
            fails.add(new ValidationResponse("workShift", validation.getText(), null));
        }


        if(!fails.isEmpty()) {
            validMessage = new ObjectMapper().writeValueAsString(fails);
            return validMessage;
        }

        return validMessage;
    }

    public String getValidationMsgClassSchedule(TmValidateDTO req, boolean userAcceptedWarnings) throws Exception {
        //List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        ResultAndMessage resultPair;
        List<ValidationResponse> fails = new ArrayList<>();
        ValidationType validation = ValidationType.Off;

        String validMessage = new String();

        TmSetup tmSetup = tmCodeMaintDAO.getTmSetupRecord(req.getBusinessUnit());

        //if(!isNullorEmpty(req.getTrainingMethod())) {
            validation = ValidationType.fromString(tmSetup.getTrainingMethodValidate());
            resultPair = validationService.validateTrainingMethod(req.getTrainingMethod(), req.getBusinessUnit(), validation);
            if (addThisFailure(resultPair, validation, userAcceptedWarnings)) {
                fails.add(new ValidationResponse("trainingMethod", validation.getText(), null));
            }
        //}

        validation = ValidationType.fromString(tmSetup.getRoomSetupValidate());
        resultPair = validationService.validateRoomSetup(req.getRoomSetup(), req.getBusinessUnit(), validation);
        if (addThisFailure(resultPair, validation, userAcceptedWarnings)) {
            fails.add(new ValidationResponse("roomSetup", validation.getText(), null));
        }

        //if(!isNullorEmpty(req.getSurveyFollowUpFrequency())) {
            validation = ValidationType.fromString(tmSetup.getSurveyFreqValidate());
            resultPair = validationService.validateSurveyFreq(req.getSurveyFollowUpFrequency(), req.getBusinessUnit(), validation);
            if (addThisFailure(resultPair, validation, userAcceptedWarnings)) {
                fails.add(new ValidationResponse("surveyFreq", validation.getText(), null));
            }
        //}

        if(!fails.isEmpty()) {
            validMessage = new ObjectMapper().writeValueAsString(fails);
            return validMessage;
        }

        return validMessage;
    }

    private boolean addThisFailure(ResultAndMessage resultPair, ValidationType validation,
                                   boolean userAcceptedWarnings) {
        boolean fail =
                (!resultPair.isSuccessful && (validation != ValidationType.Lookup || (validation == ValidationType.Lookup && !userAcceptedWarnings)));
        return fail;
    }

    private void saveOrDeleteProcedureRecords(List<TmSkillToProc> tmSikllToProcListFromReq, String skillLevel, String businessUnit) throws Exception{
//        request.getBusinessUnit(); // For avoiding lint error "Avoid unused method parameters such as 'request'". Please reconsider the params.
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

    private void saveOrDeletePrereqSkillRecords(List<TmSkillToPrereqSkill> tmSikllToPrereqSkillListFromReq, String skillLevel, String businessUnit, List<String> businessUnitList) throws Exception{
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
//            if (!canSave) {
//                tmSkillToProcListResponse.add(tmSkillToProcUpdate);
//            }
            if (!canSave) {
                continue;
            }

            GInspSkillLevel inspSkillLevel = inspSkillLevelDAO.checkActiveSkillLevel(tmSkillToProcUpdate.getPrereqSkill(), businessUnitList);

            if (inspSkillLevel == null) {
                throw new IllegalArgumentException("Invalid prerequisite skill level: " + tmSkillToProcUpdate.getPrereqSkill() + ".");
            }
            if (isNew) {
                tmSkillToProcUpdate.setOrigBusinessUnit(inspSkillLevel.getBusinessUnit());
                inspSkillLevelDAO.saveOrUpdatePrereqSkillRecord(tmSkillToProcUpdate, true);
            } else {
                String[] excludedProperties = {"tmSkillToPrereqSkillPk"};
                BeanUtils.copyProperties(updatesTmSkillToPrereqSkill, tmSkillToProcUpdate, excludedProperties);
                tmSkillToProcUpdate.setOrigBusinessUnit(inspSkillLevel.getBusinessUnit());
                inspSkillLevelDAO.saveOrUpdatePrereqSkillRecord(tmSkillToProcUpdate, false);
            }
        }
    }

    private void saveOrDeleteSkillToCourseTempRecords(List<TmSkillToCourseTemplate> tmSkillToCourseTemplateFromReq, String skillLevel, String businessUnit) throws Exception{
//        request.getBusinessUnit(); // For avoiding lint error "Avoid unused method parameters such as 'request'". Please reconsider the params.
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

//    private boolean validateSkillClassificationAndTrainingType(List<String> businessUnitList, String trainingType, String skillClassification, TmSkillLevelSaveUpdateDeleteRequestDTO request){
//        boolean isValid = true;
//        if( isNullorEmpty(trainingType)){
//            request.setMessage("INVALID_TRAINING_TYPE");
//            isValid = false;
//        }
//        else{
//            TmTrainingType trainingTypeRecord =  tmCodeMaintDAO.getTrainingType(trainingType, businessUnitList);
//            if(isNull(trainingTypeRecord) || "I".equals(trainingTypeRecord.getRStatus())){
//                request.setMessage("INVALID_TRAINING_TYPE");
//                isValid = false;
//            }
//        }
//
//        if(isValid && isNullorEmpty(skillClassification)){
//            request.setMessage("INVALID_SKILL_CLASS");
//            isValid = false;
//        }
//        else if(isValid){
//            GInspSkillClass skillClassRecord =  tmCodeMaintDAO.getSkillClassification(skillClassification, businessUnitList);
//            if(isNull(skillClassRecord)){
//                request.setMessage("INVALID_SKILL_CLASS");
//                isValid = false;
//            }
//        }
//
//        return isValid;
//    }

    public SkillLevelHistoryResponseDTO getSkillLevelHistoryList(FindFormSkillLevelRequestDTO request){
        SkillLevelHistoryResponseDTO response = new SkillLevelHistoryResponseDTO();
        List<GInspSkillLevelAudit> inspSkillLevelHistoryList =  inspSkillLevelDAO.getInspSkillLevelHistoryList(request.getSkillLevel(), request.getBusinessUnit());
        response.setSkillLevelHistoryList(inspSkillLevelHistoryList);
        return response;
    }

    public TmClassListResponseDTO getTmClassSchedulingList(TmClassListRequestDTO req) throws Exception {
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

    public TmClassHistResponseDTO getTmTrainingClassHist(TmClassHistRequestDTO req) {
        TmClassHistResponseDTO response = new TmClassHistResponseDTO();
        List<TmTrainingClassHist> classHist = trainingManagementDAO.getTmTrainingClassHist(req.getBusinessUnit(), req.getTrainngClassSn());
        response.setClassHist(classHist);
        return response;
    }

    public boolean isValidClassSchedule(TmClassSchedule classSchedule, TmClassListResponseDTO response) {
        if(!trainingManagementDAO.checkDuplicateForClassSchedule(classSchedule.getPersonnelId(), classSchedule.getTrainingClassSn(), classSchedule.getClassScheduleSn(), classSchedule.getBusinessUnit(), classSchedule.getTmClassSchedulePk())){
            response.setMessage("CANCELING_DUPLICATE_PERSONNEL_ID_EXIST");
            return false;
        }

        if(!tmPersonnelDAO.validPersonnelID(classSchedule.getPersonnelId())) {
            response.setMessage("PLEASE_ENTER_A_VALID_PERSONNEL_ID");
            return false;
        }

        return  true;
    }

    private boolean isValidDateComplete(TmClassScheduleDTO tmClassScheduleDTO, TmTrainingClass tmTrainingClassOld) {
        boolean response = true;
        if(tmTrainingClassOld != null && tmTrainingClassOld.getDateCompleted() == null && tmClassScheduleDTO.getDateCompleted() != null && "T".equals(tmClassScheduleDTO.getTestingReq())) {
            List<TmSchedulingDTO> tmSchedulingDTOList = tmClassScheduleDTO.getTmSchedulingDTO();
            for(TmSchedulingDTO tmSchedulingDTO : tmSchedulingDTOList) {
                if("P".equals(tmSchedulingDTO.getAttendance())
                        && (tmSchedulingDTO.getTestResults() == null
                        || tmSchedulingDTO.getTestScore() == null
                        || tmSchedulingDTO.getDateTested() == null
                        || tmSchedulingDTO.getDateClassTaken() == null)) {
                    response = false;
                }
            }
        }
        return  response;
    }

    public TmClassListResponseDTO saveOrUpdateClassScheduling(SaveClassSchedulingRequestDTO req) throws Exception {
        TmClassListResponseDTO response = new TmClassListResponseDTO();
        TmClassScheduleDTO tmClassScheduleDTO = req.getTmClassScheduleDTO();

        if (tmClassScheduleDTO.getTrainingClassSn() == 0) {
            req.setIsNew(true);
        } else {
            req.setIsNew(false);
        }
        if(req.isIsClassUpdated()){
            //Save Training Class Data
            TmTrainingClass tmTrainingClassOld = trainingManagementDAO.getTmTrainingClassRecord(tmClassScheduleDTO.getTrainingClassSn(),
                    tmClassScheduleDTO.getBusinessUnit());
            if(!isValidDateComplete(tmClassScheduleDTO, tmTrainingClassOld)) {
                    response.setMessage("THE_CLASS_CANNOT_BE_CLOSED");
                    return response;
                }
            boolean isDateCompletedUpdated = false;
            if (!isNull(tmClassScheduleDTO) && !isNull(tmClassScheduleDTO.getDateCompleted())) {
                if (!isNull(tmTrainingClassOld) && !isNull(tmTrainingClassOld.getDateCompleted())) {
                    SimpleDateFormat sdf = new SimpleDateFormat("yyyyMMdd");
                    isDateCompletedUpdated = !sdf.format(tmTrainingClassOld.getDateCompleted()).equals(sdf.format(tmClassScheduleDTO.getDateCompleted()));
                } else {
                    isDateCompletedUpdated = true;
                }
            }
            TmTrainingClass  tmTrainingClass = new TmTrainingClass();
            copyProperties(tmClassScheduleDTO, tmTrainingClass, getNullPropertyNames(tmClassScheduleDTO));
            tmTrainingClass.setWhoModified(userInfo.getLoginId());
            tmTrainingClass.setDateModified(dateUtils.getCurrentUTCDate());

            TmValidateDTO tmVal = new TmValidateDTO(tmTrainingClass.getBusinessUnit(), tmTrainingClass.getTrainingMethod(), tmTrainingClass.getRoomSetup(), tmTrainingClass.getSurveyFreq());
            String saveValidation = getValidationMsgClassSchedule(tmVal, req.isUserAcceptedWarnings());
            if(!isNullorEmpty(saveValidation)){
                response.setMessage(saveValidation);
                return response;
            }

            if(req.isIsNew()){
                tmTrainingClass.setRevision(1);
                tmTrainingClass.setRStatus("A");
            }else{
                tmTrainingClass.setRevision(tmTrainingClassOld.getRevision() + 1);
            }
            if(!isNullorEmpty(req.getIsClassPurposeRevised()) && "T".equals(req.getIsClassPurposeRevised())){
                long instMtsn = memoService.saveMemoHtml("TM", req.getBusinessUnit(), tmClassScheduleDTO.getClassPurpose(), tmTrainingClass.getTcMtsn());
                tmTrainingClass.setTcMtsn(instMtsn);
            }
            if(!isNullorEmpty(req.getIsInstCommentsRevised()) && "T".equals(req.getIsInstCommentsRevised())){
                long instMtsn = memoService.saveMemoHtml("TM", req.getBusinessUnit(), tmClassScheduleDTO.getInstructorComments(), tmTrainingClass.getTiMtsn());
                tmTrainingClass.setTiMtsn(instMtsn);
            }
            trainingManagementDAO.updateSaveTrainingClass(tmTrainingClass, req.isIsNew());
            copyProperties(tmTrainingClass, tmClassScheduleDTO, getNullPropertyNames(tmTrainingClass));

            // For saving test data when date completed is updated
            if (isDateCompletedUpdated) {
                List<TmSchedulingDTO> tmSchedulingDTOList = tmClassScheduleDTO.getTmSchedulingDTO();
                if(!isNull(tmSchedulingDTOList) && tmSchedulingDTOList.size() > 0) {
                    for(TmSchedulingDTO result: tmSchedulingDTOList) {
                        TmClassSchedule  tmClassSchedule = new TmClassSchedule();
                        copyProperties(result, tmClassSchedule, getNullPropertyNames(result));
                        saveOrUpdateGSkillsToEmpTestFromClassSchedule(req, result, tmClassScheduleDTO, tmClassSchedule);
                    }
                }
            }
        }else{
        //Save Scheduling Data
            List<TmSchedulingDTO> tmSchedulingDTOList = new ArrayList();
            tmSchedulingDTOList = tmClassScheduleDTO.getTmSchedulingDTO();
            TmSetup tmSetup = tmCodeMaintDAO.getTmSetupRecord(req.getBusinessUnit());
            for(TmSchedulingDTO result: tmSchedulingDTOList){
                TmClassSchedule  tmClassSchedule = new TmClassSchedule();
                copyProperties(result, tmClassSchedule, getNullPropertyNames(result));

                if(req.getIsDeleting() == null || !req.getIsDeleting()){
                  boolean sendAbsenceMail = false;
                  boolean sendMinAttnedanceMail = false;
                  boolean sendClassScheduleConfirmationMail = false;
                  if(!isValidClassSchedule(tmClassSchedule, response)) {
                      if("CANCELING_DUPLICATE_PERSONNEL_ID_EXIST".equals(response.getMessage())) {
                          TmClassListRequestDTO request = new TmClassListRequestDTO();
                          copyProperties(tmClassScheduleDTO, request, getNullPropertyNames(tmClassScheduleDTO));
                          response = getTmClassSchedulingList(request);
                          response.setMessage("CANCELING_DUPLICATE_PERSONNEL_ID_EXIST");
                      }
                      return response;
                  }
                  if("A".equals(tmClassSchedule.getAttendance()) || "T".equals(tmClassSchedule.getConfirmed())) {
                      TmClassSchedule prevTmClassSchedule = trainingManagementDAO.getTmClassSchedule(tmClassSchedule.getClassScheduleSn(), tmClassSchedule.getTrainingClassSn(),
                              tmClassSchedule.getPersonnelId(), tmClassSchedule.getBusinessUnit());

                      if("A".equals(tmClassSchedule.getAttendance()) && (prevTmClassSchedule == null ||
                              (prevTmClassSchedule != null && !"A".equals(prevTmClassSchedule.getAttendance())))) {
                          sendAbsenceMail = true;
                      }

                      if("T".equals(tmClassSchedule.getConfirmed())
                              && (prevTmClassSchedule == null || !"T".equals(prevTmClassSchedule.getConfirmed()))) {
                          sendClassScheduleConfirmationMail = true;
                      }
                  }

                  if(req.getTmClassScheduleDTO().isNewRelationInserted() && !isNull(req.getTmClassScheduleDTO().getMinAttendees())
                          && req.getTmClassScheduleDTO().getNumRegistered() == req.getTmClassScheduleDTO().getMinAttendees().longValue()
                          && tmSetup.getTrainingCoordinatorId() != null) {
                      sendMinAttnedanceMail = true;
                  }
                  tmClassSchedule.setRevision(tmClassSchedule.getRevision() + 1);
                  tmClassSchedule.setWhoModified(userInfo.getLoginId());
                  tmClassSchedule.setDateModified(dateUtils.getCurrentUTCDate());
                  tmClassSchedule.setCsMtsn(memoService.saveMemo("TM", result.getBusinessUnit(), result.getMemoText(), 0L));
                  trainingManagementDAO.updateSaveTmClassSchedule(tmClassSchedule, req.isIsNew());
                  if(sendAbsenceMail || sendMinAttnedanceMail || sendClassScheduleConfirmationMail) {
                      TmNotificationTemplateFieldsDTO templateFieldsDTO  = new TmNotificationTemplateFieldsDTO();
                      templateFieldsDTO.setTrainingClassSn(req.getTmClassScheduleDTO().getTrainingClassSn());
                      templateFieldsDTO.setSkillLevel(req.getTmClassScheduleDTO().getSkillLevel());
                      templateFieldsDTO.setInstructorId(req.getTmClassScheduleDTO().getInstructorId());
                      templateFieldsDTO.setBusinessUnit(req.getTmClassScheduleDTO().getBusinessUnit());
                      String templateDescription = "";
                      List<String> toIds = new ArrayList<>();
                      String subject = "";
                      if(sendMinAttnedanceMail) {
                          templateFieldsDTO.setMinAttendees(req.getTmClassScheduleDTO().getMinAttendees());
                          templateFieldsDTO.setNumRegistered(req.getTmClassScheduleDTO().getNumRegistered());
                          subject = "TIPQA Alert: Class Registration Minimum Attendees Reached";
                          templateDescription = "The Class ID: <CLASS ID>  Minimum Attendees value <MIN ATTENDEES> has been reached or exceeded with a Registered value of <NUMBER REGISTERED>.\n\n" +
                                  "Instructor ID: <INSTRUCTOR ID>\nSkill Level: <SKILL LEVEL>";
                          toIds.add(tmSetup.getTrainingCoordinatorId());
                          templateFieldsDTO.setPersonnelId(tmSetup.getTrainingCoordinatorId());
                          notificationTemplateService.writeEmailRecordForTm(templateFieldsDTO, templateDescription, toIds, subject, false);
                      }
                      if(sendAbsenceMail) {
                          templateFieldsDTO.setDateCompleted(req.getTmClassScheduleDTO().getDateCompleted());
                          templateFieldsDTO.setPersonnelFirstName(result.getFirstname());
                          templateFieldsDTO.setPersonnelLastName(result.getLastname());
                          subject = "TIPQA Alert: Class Absence Notification";
                          templateDescription =  "<FISRT NAME> <LAST NAME> was scheduled for Class ID: <CLASS ID>  and was marked as being absent.\n\n" +
                                  "Instructor ID: <INSTRUCTOR ID>\nSkill Level: <SKILL LEVEL>\nDate Held: <DATE COMPLETED>";
                          TmPersonnel user = tmPersonnelDAO.getTmPersonnelToCheckValidation(result.getPersonnelId(), result.getLoginid());
                          if(user != null) {
                              if("U".equals(tmSetup.getAbsenceNotificationTo())) {
                                  toIds.add(user.getPersonnelId());
                              } else if("S".equals(tmSetup.getAbsenceNotificationTo()) || "B".equals(tmSetup.getAbsenceNotificationTo())) {
                                  TmPersonnelBum personnelBum = trainingManagementDAO.getTmPersonalBum(user.getPisn(), req.getBusinessUnit());
                                  if(personnelBum != null && personnelBum.getSupervisor() != null) {
                                      toIds.add(personnelBum.getSupervisor());
                                  }
                                  if("B".equals(tmSetup.getAbsenceNotificationTo())) {
                                      toIds.add(user.getPersonnelId());
                                  }
                              }
                              templateFieldsDTO.setPersonnelId(user.getPersonnelId());
                              notificationTemplateService.writeEmailRecordForTm(templateFieldsDTO, templateDescription, toIds, subject, false);
                          }
                      }
                      if(sendClassScheduleConfirmationMail) {
                          SimpleDateFormat formatter = new SimpleDateFormat("MM/dd/yyyy");
                          subject = "Confirmation for "+  tmClassScheduleDTO.getCourseDesc() + " Scheduled for "
                                  + (tmClassScheduleDTO.getPlannedStartDate() != null ?
                                  formatter.format(tmClassScheduleDTO.getPlannedStartDate()) : "<no date specified>");
                          templateDescription = "This is to inform you that <FISRT NAME> <LAST NAME> has been confirmed for the <Course/Description> " +
                                  "training which is scheduled to begin on <Planned Start Date>.";

                          toIds.add(tmClassSchedule.getPersonnelId());
                          templateFieldsDTO.setPersonnelId(tmClassSchedule.getPersonnelId());
                          templateFieldsDTO.setPersonnelFirstName(result.getFirstname());
                          templateFieldsDTO.setPersonnelLastName(result.getLastname());
                          templateFieldsDTO.setCourseDesc(tmClassScheduleDTO.getCourseDesc());
                          templateFieldsDTO.setPlannedStartDate(tmClassScheduleDTO.getPlannedStartDate());
                          notificationTemplateService.writeEmailRecordForTm(templateFieldsDTO, templateDescription, toIds, subject, false);
                      }

                  }
                }
                else if(req.getIsDeleting()){
                    trainingManagementDAO.deleteTmClassSchedule(tmClassSchedule);
                }

                // For updating test data
                saveOrUpdateGSkillsToEmpTestFromClassSchedule(req, result, tmClassScheduleDTO, tmClassSchedule);
            }
        }

        TmClassListRequestDTO request = new TmClassListRequestDTO();
        copyProperties(tmClassScheduleDTO, request, getNullPropertyNames(tmClassScheduleDTO));
        response = getTmClassSchedulingList(request);
        return response;
    }

    private void saveOrUpdateGSkillsToEmpTestFromClassSchedule(SaveClassSchedulingRequestDTO req,
                                                               TmSchedulingDTO tmSchedulingDTO,
                                                               TmClassScheduleDTO tmClassScheduleDTO,
                                                               TmClassSchedule  tmClassSchedule) throws Exception{
        TmPersonnel personnel = null;
        List<TmPersonnel> personnelList = trainingManagementDAO.getTmPersonnelByPersonnelId(tmSchedulingDTO.getPersonnelId());
        if(personnelList != null && personnelList.size() > 0) {

            //As per requirement there should not be same personnel id for multiple login id.
            //But in database we found that there exist multiple record with same personnel id and different login id
            //That's why we are applying this filter.
            //If we found nothing then we are taking first one.
            personnel = personnelList.stream()
                    .filter(item -> item.getPersonnelId().equals(tmSchedulingDTO.getPersonnelId())
                            && ((item.getLoginid() == null && tmSchedulingDTO.getLoginid() == null)
                            || (item.getLoginid() != null && item.getLoginid().equals(tmSchedulingDTO.getLoginid()))))
                    .findFirst()
                    .orElse(null);

            if(personnel == null) {
                personnel = personnelList.get(0); //PersonnelId should be unique
            }
        }
        GSkillsToEmpTest gSkillsToEmpTest = null;
        if(personnel != null) {
            gSkillsToEmpTest = inspSkillLevelDAO.getSkillToTestResult(personnel.getPisn(), tmClassScheduleDTO.getSkillLevel(),
                    tmClassSchedule.getClassScheduleSn(), tmClassScheduleDTO.getBusinessUnit());
        }

        if(req.getIsDeleting() == null || !req.getIsDeleting()) {
            if(gSkillsToEmpTest == null) {
                gSkillsToEmpTest = new GSkillsToEmpTest();
                gSkillsToEmpTest.setTestConsumed("F");
            }
            copyProperties(tmClassSchedule, gSkillsToEmpTest);
            if(personnel != null) {
                setValuesInSkillToEmpTest(gSkillsToEmpTest, tmClassScheduleDTO, personnel.getPisn());
            }
            if("F".equals(gSkillsToEmpTest.getTestConsumed()) && tmClassScheduleDTO.getDateCompleted() != null) {
                trainingManagementDAO.saveUpdateObject(gSkillsToEmpTest);
            }
        } else if(req.getIsDeleting() && gSkillsToEmpTest != null && "F".equals(gSkillsToEmpTest.getTestConsumed())
                && tmClassScheduleDTO.getDateCompleted() != null) {
            trainingManagementDAO.deleteObject(gSkillsToEmpTest);
        }
    }

    private void setValuesInSkillToEmpTest(GSkillsToEmpTest gSkillsToEmpTest, TmClassScheduleDTO tmClassScheduleDTO, long pisn) {
        gSkillsToEmpTest.setCourseId(tmClassScheduleDTO.getCourseId());
        gSkillsToEmpTest.setInstructorId(tmClassScheduleDTO.getInstructorId());
        gSkillsToEmpTest.setRefresherCourseOnly(tmClassScheduleDTO.getRefresherCourseOnly());
        gSkillsToEmpTest.setSkillLevel(tmClassScheduleDTO.getSkillLevel());
        gSkillsToEmpTest.setPisn(pisn);
        gSkillsToEmpTest.setDateTestResultEntered(dateUtils.getCurrentUTCDate());
        gSkillsToEmpTest.setWhoEnteredTestResult(userInfo.getLoginId());
    }


    public ExpiredSkillPersonnelIdResponseDTO getPersonnelIdWithExpiredSkill(PersonnelIdWithExpiredSkillRequestDTO request) throws SQLException {
        ExpiredSkillPersonnelIdResponseDTO response = tmPersonnelDAO.getPersonnelIdsWithExpiredSkill(request.getBusinessUnit(), request.getSkillLevel(), request.getLookAheadDays());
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
        request.getEscalation().setDateModified(dateUtils.getCurrentUTCDate());
        return trainingManagementDAO.updatetTmEscalation(request.getEscalation());
    }

    private void applyModule(StringBuilder sql, QuerySpecificDTO curr) {
        List<String> values = curr.getValues();
        boolean isFirstIteration = true;
        for( String val : values) {
            if( !isFirstIteration ) {
                sql.append("OR ");
            } else {
                isFirstIteration = false;
            }
            switch(val) {
                case "AM":
                    sql.append("G_INSP_SKILL_LEVEL.APPLIES_TO_AM = 'T' \n");
                    break;
                case "CA":
                    sql.append("G_INSP_SKILL_LEVEL.APPLIES_TO_CA = 'T' \n");
                    break;
                case "GT":
                    sql.append("G_INSP_SKILL_LEVEL.APPLIES_TO_GT = 'T' \n");
                    break;
                case "IP":
                    sql.append("G_INSP_SKILL_LEVEL.APPLIES_TO_IP = 'T' \n");
                    break;
                case "NC":
                    sql.append("G_INSP_SKILL_LEVEL.APPLIES_TO_NC = 'T' \n");
                    break;
                case "RI":
                    sql.append("G_INSP_SKILL_LEVEL.APPLIES_TO_RI = 'T' \n");
                    break;
                case "SN":
                    sql.append("G_INSP_SKILL_LEVEL.APPLIES_TO_SN = 'T' \n");
                    break;
                case "TM":
                    sql.append("G_INSP_SKILL_LEVEL.APPLIES_TO_TM = 'T' \n");
                    break;
                default:
                    break;
            }
        }
    }

    private void specialPtoSHandlingJoins(QueryOptionsDTO qOptions) {
        List<String> joins = qOptions.getJoins();
        List<QuerySpecificDTO> specs = qOptions.getSpecialRequests();
        for(QuerySpecificDTO entry : specs) {

            switch(entry.getName()) {
                case "SHAND_PER_SKILL_APPLYMODULE":
                    if(!StringHelper.stringListHasSubstring(qOptions.getJoins(), "JOIN G_SKILLS_TO_EMP ")) {
                        String join = "LEFT JOIN G_SKILLS_TO_EMP ON G_SKILLS_TO_EMP.PISN = TM_PERSONNEL_BUM.PISN AND G_SKILLS_TO_EMP.BUSINESS_UNIT = TM_PERSONNEL_BUM.BUSINESS_UNIT AND G_SKILLS_TO_EMP.R_STATUS = 'A'";
                        joins.add(join);
                    }
                    if(!StringHelper.stringListHasSubstring(qOptions.getJoins(), "JOIN G_INSP_SKILL_LEVEL ")) {
                        String join = "LEFT JOIN G_INSP_SKILL_LEVEL ON G_INSP_SKILL_LEVEL.SKILL_LEVEL = G_SKILLS_TO_EMP.SKILL_LEVEL AND G_INSP_SKILL_LEVEL.BUSINESS_UNIT = G_SKILLS_TO_EMP.BUSINESS_UNIT";
                        joins.add(join);
                    }
                    break;
                default:
                    break;
            }
        }
    }

    private void specialPtoSHandling(QueryOptionsDTO qOptions) {
        int critIdx = -1;
        int specIdx = -1;
        List<String> criteria = qOptions.getCriteria();
        for(String crit : criteria) {
            critIdx++;
            if(!crit.contains("SHAND_")) {
                continue;
            }
            specIdx++;
            QuerySpecificDTO curr = qOptions.getSpecialRequests().get(specIdx);
            StringBuilder sql = new StringBuilder(256);
            if(!curr.isFirst()) {
                sql.append(curr.getRelation());
                sql.append(" ");
            }
            switch(crit) {
                case "SHAND_PER_SKILL_APPLYMODULE":
                    sql.append("(");
                    applyModule(sql, curr);
                    sql.append(")");
                    criteria.set(critIdx, sql.toString());
                    break;
                default:
                    logger.error("Unknown special handling request: " + crit);
                    if ( "AND".equals(curr.getRelation()) ) {
                        sql.append("(1 = 1)"); // don't cause AND to fail
                    } else {
                        sql.append("(1 <> 1)"); // don't cause OR to succeed
                    }
                    criteria.set(critIdx, sql.toString());
                    break;
            }
        }
        if(specIdx > -1) {
            specialPtoSHandlingJoins(qOptions);
        }
    }

    // Personnel TO Skill Relation
    public PersonnelToSkillRelationQueryResponseDTO queryPersonnelToSkillRel(QueryRequestDTO req) throws Throwable {
        PersonnelToSkillRelationQueryResponseDTO response = new PersonnelToSkillRelationQueryResponseDTO();

        List<String> buList;
        if(userInfo.getConsolidatedSecurityGroup() != null && "T".equals(userInfo.getConsolidatedSecurityGroup().getAllowQueryLbuCodeMaint())) {
            buList = businessUnitService.getChildParentBusinessUnitList(userInfo.getBusinessUnit());
        } else {
            buList = businessUnitService.getBusinessUnitList(userInfo.getBusinessUnit());
        }

        QueryOptionsDTO qOptions = queryService.processQuery(req.getQueryType(), req.getConditions());

        List<String> additionalCriteria = getCriteriaWithPersonnelAccess(buList.get(0), response);
        if(!isNullorEmpty(response.getMessage())) {
            return response;
        }
        // special handling at this time
        if(!qOptions.getSpecialRequests().isEmpty()) {
            specialPtoSHandling(qOptions);
        }

        if (StringUtils.isNotEmpty(req.getrStatus())) {
            additionalCriteria.add(" AND TM_PERSONNEL.R_STATUS = :rStatus ");
        }

        List<Object[]> queryResponse = tmPersonnelDAO.queryPersonnelToSkillRel(buList, qOptions, additionalCriteria, req.getrStatus(), req.getLoadOptions());

        List<PersonnelToSkillRelationObject> result = new ArrayList<>();

        long totalCount = 0;
        for (Object[] item : queryResponse) {
            PersonnelToSkillRelationObject record = new PersonnelToSkillRelationObject(item);
            result.add(record);
            totalCount = ((Number)item[item.length - 1]).longValue();
        }

        response.setPersonnelToSkillRelList(result);
        response.setTotalCount(totalCount);

        return response;
    }

    public PersonnelToSkillRelationQueryResponseDTO getPersonnelToSkillRaltionQueryResult(PersonnelToSkillRelationQueryRequestDTO req){
        PersonnelToSkillRelationQueryResponseDTO result =  tmPersonnelDAO.getPersonnelToSkillRelQueryResult(req.getBusinessUnit(), req.getLoginId(), req.getPersonnelId(), req.getFirstName(), req.getLastName(), req.getDepartmentNumber(), req.getSupervisor(), req.getSkillLevel(), req.getDateSkillObtained(), req.getDateSkillExpires(), req.getSkillRequired(), req.getDesignatorAchieved(), req.getDocumentAchieved(), req.getAppliesToAm(), req.getAppliesToNc(), req.getAppliesToCa(), req.getAppliesToRi(), req.getAppliesToGt(), req.getAppliesToSn(), req.getAppliesToIp(), req.getAppliesToTm(), req.getrStatus());
        return result;
    }

    public SkillRelationRecordsListResponseDTO getSkillLevelListByPersonnel(SkillRelationListByPersonnelCommonRequestDTO request){
        SkillRelationRecordsListResponseDTO response = null;
        String masterBusinessUnit = userInfo.getMasterBusinessUnit();
        response = inspSkillLevelDAO.getSkillRelationList(request.getPisn(), masterBusinessUnit, request.getBusinessUnit(), null);
        return response;
    }

    public BaseDTO saveOrDeletePersonnelToSkillRelRecords(PersonnelToSkillRelationSaveUpdateDelRequestDTO request) throws Exception{
        BaseDTO response = new BaseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        List<GSkillsToEmp> tmPersonnelToSkillRelList = request.getPersonnelToSkillRelList();
        List<GSkillsToEmp> tmPersonnelToSkillRelListFromDb = inspSkillLevelDAO.getTmPersonnelToSkillRelList(request.getPisn(), request.getBusinessUnit(), null);
        if(!isNull(tmPersonnelToSkillRelListFromDb)){
            tmPersonnelToSkillRelListFromDb.forEach((tmPersonnelToSkillRelFromDb) -> {
                boolean found = false;
                for(int i = 0; i < tmPersonnelToSkillRelList.size() && !found; i++) {
                    found = (tmPersonnelToSkillRelList.get(i).getSkillLevel().equals(tmPersonnelToSkillRelFromDb.getSkillLevel()) || "I".equals(tmPersonnelToSkillRelFromDb.getRStatus()));
                }
                if (!found) {
                    tmPersonnelToSkillRelFromDb.setRStatus("I");
                    try {
                        tmPersonnelToSkillRelFromDb.setDateModified(dateUtils.getCurrentUTCDate());
                    } catch (Exception ex) {
                        java.util.logging.Logger.getLogger(TrainingManagementService.class.getName()).log(Level.SEVERE, null, ex);
                    }
                    tmPersonnelToSkillRelFromDb.setWhoModified(userInfo.getLoginId());
                    inspSkillLevelDAO.saveOrUpdatePersonnelToSkillLevel(tmPersonnelToSkillRelFromDb, false);
                }
            });
        }

        for(GSkillsToEmp gSkillsToEmp: tmPersonnelToSkillRelList){
            GSkillsToEmp gSkillsToEmpUpdate = null;
            GSkillsToEmp fetchedTmSkillsToEmp = null;
            boolean found = false;
            for(int i = 0; i < tmPersonnelToSkillRelListFromDb.size() && !found; i++) {
                if (tmPersonnelToSkillRelListFromDb.get(i).getSkillLevel().equals(gSkillsToEmp.getSkillLevel())) {
                    fetchedTmSkillsToEmp = tmPersonnelToSkillRelListFromDb.get(i);
                    found = true;
                }
            }
            boolean isNew = isNull(fetchedTmSkillsToEmp);
            boolean canSave = false;
            boolean updateSkillExpireDate = true;
            boolean isDateObtainedEdited = false;
            boolean isDateObtainedCleared = false;
            boolean isDateExpireEdited = false;
            boolean isDateExtendedEdited = false;

            GSkillsToEmp updatesTmSkillToCourseTemp = new GSkillsToEmp();
            BeanUtils.copyProperties(gSkillsToEmp, updatesTmSkillToCourseTemp ,getNullPropertyNames(gSkillsToEmp));

            if (isNew) {
                canSave = true;
                gSkillsToEmpUpdate = updatesTmSkillToCourseTemp;
                //SET DEFAULT PEOPERTIES
//                setDeafultNclineFields(nclineUpdate);
            } else {
                String[] excludedProperties = {"GSkillsToEmpPk","commentText","isCommentTextRevised", "dateModified"};
                canSave = (PropertyHelper.isModified(fetchedTmSkillsToEmp, updatesTmSkillToCourseTemp, false, excludedProperties) || "T".equals(updatesTmSkillToCourseTemp.getIsCommentTextRevised()));
                if (  gSkillsToEmp.getDateSkillObtained() != null && fetchedTmSkillsToEmp.getDateSkillObtained() != null && gSkillsToEmp.getDateSkillObtained().equals(fetchedTmSkillsToEmp.getDateSkillObtained())) {
                    updateSkillExpireDate = false;
                }
                if(isFieldValueChanged(gSkillsToEmp, fetchedTmSkillsToEmp, "dateSkillObtained")) {
                    isDateObtainedEdited = true;
                }
                if(isDateSkillObtainedCleared(gSkillsToEmp, fetchedTmSkillsToEmp)){
                    isDateObtainedCleared = true;
                }
                if(isFieldValueChanged(gSkillsToEmp, fetchedTmSkillsToEmp, "dateSkillExpires")) {
                    isDateExpireEdited = true;
                }
                if(isFieldValueChanged(gSkillsToEmp, fetchedTmSkillsToEmp, "dateExtended")) {
                    isDateExtendedEdited = true;
                }
                gSkillsToEmpUpdate = fetchedTmSkillsToEmp;
            }

            if (!canSave) {
                continue;
            }

            List<GSkillsToEmp> skilToValidate = new ArrayList<>();
            skilToValidate.add(gSkillsToEmpUpdate);
            if(!this.validateSkillLevelForPrereqSkills(skilToValidate, response, request.getBusinessUnit(), businessUnitList, request.getPisn())){
                return response;
            }

            if (isNew) {
                GInspSkillLevel skillLevelRec = inspSkillLevelDAO.checkActiveSkillLevel(gSkillsToEmpUpdate.getSkillLevel(), businessUnitList);
                if(isNull(skillLevelRec)){
                    response.setMessage("INVALID_SKILL_LEVEL");
                    return response;
                }
                else{
                    gSkillsToEmpUpdate.setOrigBusinessUnit(skillLevelRec.getBusinessUnit());
                }
                this.setSkillExpiryDate(skillLevelRec, gSkillsToEmpUpdate, businessUnitList, false);
                this.updateEscalationFields(gSkillsToEmpUpdate);
                this.savePersonnelToSkillRelComments(gSkillsToEmpUpdate);
                gSkillsToEmpUpdate.setDateModified(dateUtils.getCurrentUTCDate());
                gSkillsToEmpUpdate.setWhoModified(userInfo.getLoginId());
                gSkillsToEmpUpdate.setRevision(1);
                inspSkillLevelDAO.saveOrUpdatePersonnelToSkillLevel(gSkillsToEmpUpdate, true);
            } else {
                String[] excludedProperties = {"GSkillsToEmpPk"};
                BeanUtils.copyProperties(updatesTmSkillToCourseTemp, gSkillsToEmpUpdate, excludedProperties);
                this.savePersonnelToSkillRelComments(gSkillsToEmpUpdate);
                if (updateSkillExpireDate) {
                    this.setSkillExpiryDate(null, gSkillsToEmpUpdate, businessUnitList, true);
                }
                this.setupEscalationFields(gSkillsToEmpUpdate, isDateObtainedEdited, isDateExpireEdited, isDateExtendedEdited, isDateObtainedCleared);
                gSkillsToEmpUpdate.setDateModified(dateUtils.getCurrentUTCDate());
                gSkillsToEmpUpdate.setWhoModified(userInfo.getLoginId());
                gSkillsToEmpUpdate.setRevision(gSkillsToEmpUpdate.getRevision() + 1);
                inspSkillLevelDAO.saveOrUpdatePersonnelToSkillLevel(gSkillsToEmpUpdate, false);
            }
        }
        return response;
    }

    private void setSkillDate(Date calculatedDateSkillExpires, Date currentDate, GSkillsToEmp gSkillsToEmpUpdate) {
        if((!isNull(gSkillsToEmpUpdate.getDateExtended()) && calculatedDateSkillExpires.compareTo(gSkillsToEmpUpdate.getDateExtended()) > 0) || (!isNull(gSkillsToEmpUpdate.getDateExtended()) && currentDate.compareTo(gSkillsToEmpUpdate.getDateExtended()) > 0)) {
            gSkillsToEmpUpdate.setDateExtended(null);
        }
        gSkillsToEmpUpdate.setDateSkillExpires(calculatedDateSkillExpires);
    }

    private void setSkillExpiryDate(GInspSkillLevel skillLevelRec, GSkillsToEmp gSkillsToEmpUpdate, List<String> busienssUnitList, boolean ignoreExistingExpiry){
        if(isNull(skillLevelRec)){
            skillLevelRec = inspSkillLevelDAO.checkSkillLevel(gSkillsToEmpUpdate.getSkillLevel(), busienssUnitList);
        }
        if(!isNull(skillLevelRec) && !isNull(gSkillsToEmpUpdate.getDateSkillObtained()) && (isNull( gSkillsToEmpUpdate.getDateSkillExpires()) || ignoreExistingExpiry) && !isNullorEmpty(skillLevelRec.getFrequencyType()) ){
            Long frequency = isNull(skillLevelRec.getFrequency()) ? 0L : skillLevelRec.getFrequency();
            switch(skillLevelRec.getFrequencyType()){
                case "D":
                    int daysToAdd = frequency.intValue();
                    this.setSkillDate(dateUtils.addDay(gSkillsToEmpUpdate.getDateSkillObtained(), daysToAdd), utilDAO.getCurrentUTCDate(), gSkillsToEmpUpdate);
                    break;
                case "W":
                    int weeksToAdd = frequency.intValue();
                    this.setSkillDate(dateUtils.addOrSubtractWeeks(gSkillsToEmpUpdate.getDateSkillObtained(), weeksToAdd), utilDAO.getCurrentUTCDate(), gSkillsToEmpUpdate);
                    break;
                case "M":
                    int monthsToAdd = frequency.intValue();
                    this.setSkillDate(dateUtils.addOrSubtractMonths(gSkillsToEmpUpdate.getDateSkillObtained(), monthsToAdd), utilDAO.getCurrentUTCDate(), gSkillsToEmpUpdate);
                    break;
                default:
                    break;
            }
        } else if (gSkillsToEmpUpdate.getDateSkillObtained() == null) {
            gSkillsToEmpUpdate.setDateSkillExpires(null);
            gSkillsToEmpUpdate.setDateExtended(null);
        }
    }

    private void savePersonnelToSkillRelComments(GSkillsToEmp record) throws InvalidParameterException, IOException{
        if(!isNull(record.getIsCommentTextRevised()) && "T".equals(record.getIsCommentTextRevised())){
            long instMtsn = memoService.saveMemoHtml("TM", record.getBusinessUnit(), record.getCommentText(), record.getSkillRelMtsn());
            record.setSkillRelMtsn(instMtsn);
        }
    }

    private boolean validateSkillLevelForPrereqSkills(List<GSkillsToEmp> dataListFromReq, BaseDTO response, String businessUnit, List<String> businessUnitList, long pisn) throws SQLException{
        boolean isValidSkill = true;
        List<GSkillsToEmp> listFromDb = inspSkillLevelDAO.getTmPersonnelToSkillRelList(pisn, businessUnit, null);
        HashMap<String, GSkillsToEmp> skillListMap = new HashMap<>();
        for(GSkillsToEmp recFromDb: listFromDb){
            skillListMap.put(recFromDb.getSkillLevel(), recFromDb);
        }
        for(int i =0;i<dataListFromReq.size() && isValidSkill;i++){
            if(!isNull(dataListFromReq.get(i).getDateSkillObtained())){
                List<TmSkillToPrereqSkill> tmSkillToPrereqSkillList = inspSkillLevelDAO.getTmSkillToPrereqSkillList(dataListFromReq.get(i).getSkillLevel(), dataListFromReq.get(i).getOrigBusinessUnit(), businessUnitList);
                if(tmSkillToPrereqSkillList != null && !tmSkillToPrereqSkillList.isEmpty()){
                    for(TmSkillToPrereqSkill skillToPrereq: tmSkillToPrereqSkillList){
                        if(skillListMap.containsKey(skillToPrereq.getPrereqSkill())){
                            GSkillsToEmp fromDbRec = skillListMap.get(skillToPrereq.getPrereqSkill());
                            if(isNull(fromDbRec.getDateSkillObtained()) || ((!isNull(fromDbRec.getDateSkillExpires()) && fromDbRec.getDateSkillExpires().before(dateUtils.getCurrentUTCDate())) && (isNull(fromDbRec.getDateExtended()) || fromDbRec.getDateExtended().before(dateUtils.getCurrentUTCDate())))){
                                response.setMessage("(Skill Level: "+dataListFromReq.get(i).getSkillLevel()+", Prereq Skill: "+skillToPrereq.getPrereqSkill()+", Date Obtained: "+fromDbRec.getDateSkillObtained()+", Date Skill Expires: "+fromDbRec.getDateSkillExpires()+", Date Extended: "+fromDbRec.getDateExtended()+")");
                                isValidSkill = false;
                                return isValidSkill;
                            }
                        }
                        else{
                            response.setMessage("(Skill Level: "+dataListFromReq.get(i).getSkillLevel()+")");
                            isValidSkill = false;
                            return isValidSkill;
                        }
                    }
                }
            }
        }

        return isValidSkill;
    }

    public SkillsTestResultsResponseDTO getSkillToEmpTestList(SkillRelationListByPersonnelCommonRequestDTO request){
        SkillsTestResultsResponseDTO response = null;
        response = inspSkillLevelDAO.getSkillToTestResultList(request.getPisn(), request.getBusinessUnit(), request.getSkillLevel());
        return response;
    }

    public TmPwAdminResponseDTO getTmPwadmin(BaseRequestDTO request) throws Exception{
        TmPwadmin tmPwadmin = securityDAO.getPwadmin(userInfo.getSecurityGroups(), request.getBusinessUnit(), TmPwadmin.class);
        TmPwAdminResponseDTO response = new TmPwAdminResponseDTO();
        response.setTmPwadmin(tmPwadmin);
        return response;
    }

    public EmployeeToSkillRelationHistoryResponseDTO getSkillLevelListByPersonnelHistory(SkillRelationListByPersonnelCommonRequestDTO request){
        EmployeeToSkillRelationHistoryResponseDTO response = new EmployeeToSkillRelationHistoryResponseDTO();
        response.setSkillToEmployeeRelHistList(inspSkillLevelDAO.getSkillstoEmpRelHist(request.getPisn(), request.getBusinessUnit(), request.getSkillLevel()));
        return response;
    }

    public GetTmJobCodeListResponseDTO getTmJobCodeList(GetTmJobCodeListRequestDTO req) {
        GetTmJobCodeListResponseDTO response = new GetTmJobCodeListResponseDTO();
        List<String> buList;
        if(req.getQueryLbu()) {
            buList = businessUnitService.getChildrenOrParentBusinessUnits(isNullorEmpty(req.getBusinessUnit()) ? userInfo.getBusinessUnit() : req.getBusinessUnit());
        } else {
            buList = businessUnitService.getBusinessUnitList(isNullorEmpty(req.getBusinessUnit()) ? userInfo.getBusinessUnit() : req.getBusinessUnit());
        }
        response.setJobCodeList(trainingManagementDAO.getTmJobCodeList(req.getJobCode(), req.getJobCodeDesc(), buList));
        return response;
    }

    public GetJobCodeToSkillRelResponseDTO getTmJobCodeToSkillRelationList(GetJobCodeToSkillRelRequestDTO req) {
        GetJobCodeToSkillRelResponseDTO response = new GetJobCodeToSkillRelResponseDTO();
        List<String> buList;
        if(req.getQueryLbu()) {
            buList = businessUnitService.getChildrenOrParentBusinessUnits(isNullorEmpty(req.getBusinessUnit()) ? userInfo.getBusinessUnit() : req.getBusinessUnit());
        } else {
            buList = businessUnitService.getBusinessUnitList(isNullorEmpty(req.getBusinessUnit()) ? userInfo.getBusinessUnit() : req.getBusinessUnit());
        }
        response.setJobCodeToSkillRelationList(trainingManagementDAO.getTmJobCodeToSkillRelationList(req.getJobCode(), buList));
        return response;
    }

    public GetJobCodeToSkillRelResponseDTO updateSaveTmJobCodeToSkillRelation(SaveJobCodeToSkillRelRequestDTO request) {
        GetJobCodeToSkillRelResponseDTO response = new GetJobCodeToSkillRelResponseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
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

        List<String> buList = businessUnitService.getChildrenOrParentBusinessUnits(userInfo.getBusinessUnit());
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

    public TmPersonnelMasterQueryListResponseDTO getPersonnelMasterQueryResultList(TmPersonnelMasterQueryListRequestDTO req) throws Exception {
        TmPersonnelMasterQueryListResponseDTO response = new TmPersonnelMasterQueryListResponseDTO();
        TmPwadmin tmPwadmin = securityDAO.getPwadmin(userInfo.getSecurityGroups(), req.getBusinessUnit(), TmPwadmin.class);
        //TODO: Get personnel ID. Need to ask Jim
        List<TmPersonnelDTO> tmPersonnelDTOList =  trainingManagementDAO.getPersonnelMasterQueryResult(req, tmPwadmin.getPersonnelAccess(), req.getBusinessUnit(), userInfo.getLoginId(), null, userInfo.getDeptResp());
        if(tmPersonnelDTOList.size() > 0){
            List<TmPersonnelDTO> resultList = new ArrayList<>();
            for(TmPersonnelDTO tmPersonnelDTO: tmPersonnelDTOList){
                List<TmpersonnelJobDTO> tmpersonnelJobDTOList = trainingManagementDAO.getTmPersonnelBumJob(tmPersonnelDTO.getPisn(), tmPersonnelDTO.getBusinessUnit());
                    tmPersonnelDTO.setTmpersonnelJobDTO(tmpersonnelJobDTOList);
                    resultList.add(tmPersonnelDTO);
            }
                response.setTmPersonnelDTO(resultList);
                return response;
        }
        response.setTmPersonnelDTO(tmPersonnelDTOList);
        return response;
    }

    private String checkValidationParametersForCourseTemplate(TmCourseTemplates courseTemplate, String businessUnit) throws JsonProcessingException {
        TmSetup tmSetup = trainingManagementDAO.getTmSetup(businessUnit);
        Map<String, String> fails = new HashMap<>();
        if("V".equals(tmSetup.getTrainingMethodValidate()) && isNullorEmpty(courseTemplate.getTrainingMethod())) {
            fails.put("trainingMethod", "V");
        }
        if("V".equals(tmSetup.getRoomSetupValidate()) && isNullorEmpty(courseTemplate.getRoomSetup())) {
            fails.put("roomSetup", "V");
        }
        if("V".equals(tmSetup.getSurveyFreqValidate()) && isNullorEmpty(courseTemplate.getSurveyFreq())) {
            fails.put("surveyFreq", "V");
        }
        return fails.size() > 0 ? new ObjectMapper().writeValueAsString(fails).trim(): null;
    }

    public TmCourseTemplateSaveUpdateResponseDTO saveUpdateTmCourseTemplate(TmCourseTemplateSaveUpdateRequestDTO request) throws Exception {
        TmCourseTemplateSaveUpdateResponseDTO response = new TmCourseTemplateSaveUpdateResponseDTO();
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        if(isNullorEmpty(request.getTmCourseTemplate().getCourseId())){
            response.setMessage("ENTER_VALID_COURSE_ID");
            return response;
        }
        List<TmCourseTemplates> tmCourseTemplates = trainingManagementDAO.getTmCourseTemplateList(request.getTmCourseTemplate().getCourseId(), businessUnits);
        if(!tmCourseTemplates.isEmpty() && !(request.getTmCourseTemplate().getTmCourseTemplatesPk() > 0)){
            response.setMessage("DUPLICATE_COURSE_ID");
            return response;
        }
        TmCourseTemplates tmCourseTemplate = null;
        if(tmCourseTemplates != null && !tmCourseTemplates.isEmpty()) {
            tmCourseTemplate = tmCourseTemplates.stream().filter(item -> item.getBusinessUnit().equals(request.getTmCourseTemplate().getBusinessUnit()))
                    .collect(Collectors.toList())
                    .get(0);
        }
        boolean rstatusChanged = false;

        if(tmCourseTemplate != null) {
            rstatusChanged = !tmCourseTemplate.getRStatus().equals(request.getTmCourseTemplate().getRStatus());
        }

        tmCourseTemplate = request.getTmCourseTemplate();
        tmCourseTemplate.setBusinessUnit(request.getBusinessUnit());
        tmCourseTemplate.setWhoModified(userInfo.getLoginId());
        tmCourseTemplate.setDateModified(dateUtils.getCurrentUTCDate());

        List<GInspSkillLevel> skillLevelList = inspSkillLevelDAO.getInspSkillLevelList(tmCourseTemplate.getSkillLevel(), "", "", "", "", "","", businessUnits);

        if(skillLevelList.isEmpty()) {
            throw new Exception("THE_SKILL_LEVEL_ENTERED_IS_NOT_VALID");
        }
        if(!rstatusChanged) { // when deleting a record, not checking validation
            String tmSetupValidationMsg = checkValidationParametersForCourseTemplate(tmCourseTemplate, request.getBusinessUnit());
            if(!isNullorEmpty(tmSetupValidationMsg)) {
                response.setMessage(tmSetupValidationMsg);
                response.setTmSetupValidationFailed(true);
                return response;
            }
        }

        if (!isNull(request.isMemoTextEdited()) && request.isMemoTextEdited()) {
            tmCourseTemplate.setCtMtsn(memoService.saveMemoHtml("TM", request.getBusinessUnit(), request.getMemoText(), tmCourseTemplate.getCtMtsn()));
        }

        trainingManagementDAO.saveUpdateTmCourseTemplate(tmCourseTemplate);
        tmCourseTemplate = trainingManagementDAO.getTmCourseTemplate(tmCourseTemplate.getCourseId(), businessUnits);
        response.setTmCourseTemplate(new TmCourseTemplateDTO(tmCourseTemplate));
        if (!isNullorEmpty(request.getTmCourseTemplate().getSkillLevelDesc())) {
            response.getTmCourseTemplate().setSkillLevelDesc(request.getTmCourseTemplate().getSkillLevelDesc());
        } else if (skillLevelList.size() == 1) {
            response.getTmCourseTemplate().setSkillLevelDesc(skillLevelList.get(0).getSkillDesc());
        }

        return response;
    }

    public TmPersonnelJobListDTO saveOrUpdatePersonnelJobCode(TmPersonnelJobListDTO req) throws Exception {
        TmPersonnelJobListDTO response = new TmPersonnelJobListDTO();
        List<String> buList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        List<TmJobCodeToSkills> tmJobCodeToSkillList = new ArrayList<>();

        TmSetup tmSetup = tmCodeMaintDAO.getTmSetupRecord(req.getBusinessUnit());
        ValidationType validationType = ValidationType.fromString(tmSetup.getJobCodeValidate());
        if(!req.isAcceptWarning() && !req.isIsDeleting()) {
            for(int i = 0; i < req.getTmpersonnelJobDTO().size(); i++) {
                TmpersonnelJobDTO jobCodeDto = req.getTmpersonnelJobDTO().get(i);
                ResultAndMessage resultAndMessage = validationService.validateJobCode(jobCodeDto.getJobCode(),
                        jobCodeDto.getBusinessUnit(),
                        validationType);
                if(!resultAndMessage.isSuccessful) {
                    response.setFailedJobCode(jobCodeDto.getJobCode());
                    response.setJobCodeValidationType(validationType.getText());
                    response.setMessage(resultAndMessage.getMessage());
                    return response;
                }
            }
        }
        if (!req.isAcceptInsertSkillRelationWarning() && !req.isIsDeleting()) {
            for(int i = 0; i < req.getTmpersonnelJobDTO().size(); i++) {
                TmpersonnelJobDTO personnelJobDTO = req.getTmpersonnelJobDTO().get(i);
                tmJobCodeToSkillList = trainingManagementDAO.getTmJobCodeToSkillList(personnelJobDTO.getJobCode(), personnelJobDTO.getBusinessUnit());
                // warn user if there is more than 1 skill level exists for job code
                if (tmJobCodeToSkillList.size() > 0) {
                    response.setFailedJobCode(personnelJobDTO.getJobCode());
                    response.setMessage("WARN_INSERT_PERSONNEL_TO_SKILL_RELATION");
                    return response;
                }
            }
        }

        if (req.isIsDeleting() && !req.isAcceptDeleteWarning()) {
            // Warn user if one or more Skill Level records that have been related to the Job Code are not related to any other associated Job Code's, but they exist in the Personnel to Skill Relation table for the Personnel ID / Login ID record
            boolean deleteSkillLevel = false;
            for (int i = 0; i < req.getTmpersonnelJobDTO().size(); i++) {
                TmpersonnelJobDTO tmpersonnelJobDTO = req.getTmpersonnelJobDTO().get(i);
                tmJobCodeToSkillList = trainingManagementDAO.getTmJobCodeToSkillList(tmpersonnelJobDTO.getJobCode(), tmpersonnelJobDTO.getBusinessUnit());
                if (tmJobCodeToSkillList != null && tmJobCodeToSkillList.size() > 0) {
                    List<GSkillsToEmp> personnelToSkillRelListFromDb = inspSkillLevelDAO.getTmPersonnelToSkillRelList(tmpersonnelJobDTO.getPisn(), tmpersonnelJobDTO.getBusinessUnit(), null);
                    GSkillsToEmp skillsToEmpDb = new GSkillsToEmp();
                    List<String> associatedJobCodes = new ArrayList<>();
                    List<String> jobCodeSkilsToDelete = new ArrayList<>();
                    List<TmpersonnelJobDTO> jobList = trainingManagementDAO.getTmPersonnelBumJob(tmpersonnelJobDTO.getPisn(), tmpersonnelJobDTO.getBusinessUnit());
                    if (jobList != null && jobList.size() > 0 && tmpersonnelJobDTO.getJobCode() != null) {
                        List<TmpersonnelJobDTO> associatedJobList = jobList.stream().filter(item -> !item.getJobCode().equals(tmpersonnelJobDTO.getJobCode())).collect(Collectors.toList());
                        if (associatedJobList.size() > 0) {
                            for (TmpersonnelJobDTO jobCode : associatedJobList) {
                                associatedJobCodes.add(jobCode.getJobCode());
                            }
                            jobCodeSkilsToDelete = trainingManagementDAO.getTmAssociatedJobCodeToSkills(tmpersonnelJobDTO.getJobCode(), associatedJobCodes, tmpersonnelJobDTO.getBusinessUnit());
                            if (jobCodeSkilsToDelete.size() > 0) {
                                for (String skill : jobCodeSkilsToDelete) {
                                    if (personnelToSkillRelListFromDb != null && personnelToSkillRelListFromDb.size() > 0) {
                                        skillsToEmpDb = personnelToSkillRelListFromDb.stream().filter(item -> item.getSkillLevel().equals(skill)).findFirst().orElse(null);
                                        if (skillsToEmpDb != null) {
                                            deleteSkillLevel = true;
                                            break;
                                        }
                                    }
                                }
                            }
                        } else {
                            deleteSkillLevel = true;
                        }
                    }
                    if (deleteSkillLevel) {
                        response.setFailedJobCode(tmpersonnelJobDTO.getJobCode());
                        response.setMessage("WARN_DELETE_JOB_CODE");
                        return response;
                    }
                }
            }
        }

        for(int i = 0; i < req.getTmpersonnelJobDTO().size(); i++) {
            if(!req.isIsDeleting()) {
                TmPersonnelBumJob tmPersonnelBumJob = new TmPersonnelBumJob();
                BeanUtils.copyProperties(req.getTmpersonnelJobDTO().get(i), tmPersonnelBumJob);
                TmJobCode jobCodeRecord = trainingManagementDAO.getActiveTmJobCode(req.getTmpersonnelJobDTO().get(i).getJobCode(), buList);
                if(!isNull(jobCodeRecord)) {
                    tmPersonnelBumJob.setOrigBusinessUnit(jobCodeRecord.getBusinessUnit());
                }
                tmPersonnelBumJob.setRStatus("A");
                trainingManagementDAO.saveUpdateObject(tmPersonnelBumJob);

                // Insert personnel to skill relation
                List<GSkillsToEmp> tmPersonnelToSkillRelListFromDb = inspSkillLevelDAO.getTmPersonnelToSkillRelList(tmPersonnelBumJob.getPisn(), tmPersonnelBumJob.getBusinessUnit(), null);
                //For a job code Skill can be added from MBU and CBU. So we are querying skill from MBU and CBU
                tmJobCodeToSkillList = trainingManagementDAO.getTmJobCodeToSkillListUsingBuList(tmPersonnelBumJob.getJobCode(), buList);
                boolean skillExist = false;
                if (tmJobCodeToSkillList.size() > 0) {
                    for(TmJobCodeToSkills jobCodeToskill : tmJobCodeToSkillList) {
                        if (tmPersonnelToSkillRelListFromDb != null && tmPersonnelToSkillRelListFromDb.size() > 0) {
                            skillExist = tmPersonnelToSkillRelListFromDb.stream().anyMatch(item -> item.getSkillLevel().equals(jobCodeToskill.getSkillLevel()));
                        }
                        GSkillsToEmp gSkillsToEmpDTO = new GSkillsToEmp();
                        if(!skillExist) {
                            // If not exists then insert new Personnel to skill relation
                            GInspSkillLevel skillLevelFromDb = gInspSkillLevelDAO.checkSkillLevel(jobCodeToskill.getSkillLevel(),buList);
                            if (skillLevelFromDb != null) {
                                gSkillsToEmpDTO.setPisn(tmPersonnelBumJob.getPisn());
                                gSkillsToEmpDTO.setGSkillsToEmpPk(0);
                                gSkillsToEmpDTO.setSkillLevel(skillLevelFromDb.getSkillLevel());
                                gSkillsToEmpDTO.setBusinessUnit(req.getBusinessUnit());
                                gSkillsToEmpDTO.setOrigBusinessUnit(skillLevelFromDb.getBusinessUnit());
                                gSkillsToEmpDTO.setRStatus("A");
                                gSkillsToEmpDTO.setRevision(1);
                                gSkillsToEmpDTO.setSkillRelMtsn(0L);
                                gSkillsToEmpDTO.setAttachmentGrp(0);
                                gSkillsToEmpDTO.setEscsn(0L);
                                gSkillsToEmpDTO.setSkillReq("T");
                                gSkillsToEmpDTO.setLoginid(req.getLoginId());
                                gSkillsToEmpDTO.setDateModified(dateUtils.getCurrentUTCDate());
                                gSkillsToEmpDTO.setWhoModified(userInfo.getLoginId());
                                inspSkillLevelDAO.saveOrUpdatePersonnelToSkillLevel(gSkillsToEmpDTO, true);
                            }
                        } else {
                            // If exists then update Personnel to skill relation and set skill req to "T"
                            gSkillsToEmpDTO = tmPersonnelToSkillRelListFromDb.stream().filter( item -> item.getSkillLevel().equals(jobCodeToskill.getSkillLevel())).findFirst().orElse(null);
                            if (gSkillsToEmpDTO != null && gSkillsToEmpDTO.getGSkillsToEmpPk() > 0) {
                                gSkillsToEmpDTO.setSkillReq("T");
                                gSkillsToEmpDTO.setDateModified(dateUtils.getCurrentUTCDate());
                                gSkillsToEmpDTO.setWhoModified(userInfo.getLoginId());
                                gSkillsToEmpDTO.setLoginid(req.getLoginId());
                                gSkillsToEmpDTO.setRevision(gSkillsToEmpDTO.getRevision() + 1);
                                inspSkillLevelDAO.saveOrUpdatePersonnelToSkillLevel(gSkillsToEmpDTO, false);
                            }
                        }
                    }
                }
            } else {
                // TWJ-4866 - set skill required "F" if  one or more Skill Level records that have been related to the Job Code are not related to any other associated Job Code's, but they exist in the Personnel to Skill Relation table for the Personnel ID / Login ID record
                for (int k = 0; k < req.getTmpersonnelJobDTO().size(); k++) {
                    TmpersonnelJobDTO tmpersonnelJobDTO = req.getTmpersonnelJobDTO().get(i);
                    List<GSkillsToEmp> personnelToSkillRelListFromDb = inspSkillLevelDAO.getTmPersonnelToSkillRelList(tmpersonnelJobDTO.getPisn(), tmpersonnelJobDTO.getBusinessUnit(), null);
                    GSkillsToEmp skillsToEmpDb = new GSkillsToEmp();
                    List<String> associatedJobCodes = new ArrayList<>();
                    List<String> jobCodeSkilsToDelete = new ArrayList<>();
                    List<TmpersonnelJobDTO> jobList = trainingManagementDAO.getTmPersonnelBumJob(tmpersonnelJobDTO.getPisn(), tmpersonnelJobDTO.getBusinessUnit());
                    if (jobList != null && jobList.size() > 0 && tmpersonnelJobDTO.getJobCode() != null) {
                        List<TmpersonnelJobDTO> associatedJobList = jobList.stream().filter(item -> !item.getJobCode().equals(tmpersonnelJobDTO.getJobCode())).collect(Collectors.toList());
                        if (associatedJobList.size() > 0) {
                            for (TmpersonnelJobDTO jobCode : associatedJobList) {
                                associatedJobCodes.add(jobCode.getJobCode());
                            }
                        }
                        jobCodeSkilsToDelete = trainingManagementDAO.getTmAssociatedJobCodeToSkills(tmpersonnelJobDTO.getJobCode(), associatedJobCodes, tmpersonnelJobDTO.getBusinessUnit());
                        if (jobCodeSkilsToDelete.size() > 0) {
                            for (String skill : jobCodeSkilsToDelete) {
                                if (personnelToSkillRelListFromDb != null && personnelToSkillRelListFromDb.size() > 0) {
                                    skillsToEmpDb = personnelToSkillRelListFromDb.stream().filter(item -> item.getSkillLevel().equals(skill)).findFirst().orElse(null);
                                    if (skillsToEmpDb != null && skillsToEmpDb.getSkillReq() != null && skillsToEmpDb.getSkillReq().equals("T")) {
                                        skillsToEmpDb.setSkillReq("F");
                                        skillsToEmpDb.setDateModified(dateUtils.getCurrentUTCDate());
                                        skillsToEmpDb.setWhoModified(userInfo.getLoginId());
                                        skillsToEmpDb.setLoginid(req.getLoginId());
                                        skillsToEmpDb.setRevision(skillsToEmpDb.getRevision() + 1);
                                        inspSkillLevelDAO.saveOrUpdatePersonnelToSkillLevel(skillsToEmpDb, false);
                                    }
                                }
                            }
                        }
                    }
                }

                TmPersonnelBumJob tmPersonnelBumJob = new TmPersonnelBumJob();
                BeanUtils.copyProperties(req.getTmpersonnelJobDTO().get(i), tmPersonnelBumJob);
                trainingManagementDAO.deleteObject(tmPersonnelBumJob);
            }
            if(isNullorEmpty(response.getMessage())) {
                List<TmpersonnelJobDTO> tmpersonnelJobDTOList = trainingManagementDAO.getTmPersonnelBumJob(req.getPisn(), req.getBusinessUnit());
                response.setTmpersonnelJobDTO(tmpersonnelJobDTOList);
            }
        }

        return response;
    }

    public TmPersonnelMasterSaveUpdateDTO saveOrUpdatePersonnelMaster(TmPersonnelMasterSaveUpdateDTO request) throws Exception {
        return saveOrUpdatePersonnelMaster(request, null);
    }

    public TmPersonnelMasterSaveUpdateDTO saveOrUpdatePersonnelMaster(TmPersonnelMasterSaveUpdateDTO request, Session session) throws Exception {
        TmPersonnelMasterSaveUpdateDTO response = new TmPersonnelMasterSaveUpdateDTO();

        TmPersonnelDTO tmPersonnelDTO = request.getTmPersonnelDTO();
        tmPersonnelDTO.setBusinessUnit(request.getBusinessUnit());
        tmPersonnelDTO.setWhoModified(userInfo.getLoginId());
        tmPersonnelDTO.setDateModified(dateUtils.getCurrentUTCDate());
        if(isNullorEmpty(tmPersonnelDTO.getRStatus())){
            tmPersonnelDTO.setRStatus("A");
        }
        if(!isNull(tmPersonnelDTO.getRevision())){
            tmPersonnelDTO.setRevision(tmPersonnelDTO.getRevision() + 1);
        }else{
            tmPersonnelDTO.setRevision(1);
        }

        if(isNullorEmpty(tmPersonnelDTO.getInstructor())) {
            tmPersonnelDTO.setInstructor("F");
        }

        TmPersonnel tmPersonnelByPersonnelId = tmPersonnelDAO.getTmPersonnelByPersonnelId(tmPersonnelDTO.getPersonnelId(), tmPersonnelDTO.getLoginid());
    
        boolean isNewBuRelSaveAttempt = false;
        TmPersonnelBum tmPersonnelBumForCheck = session == null ? trainingManagementDAO.getTmPersonalBum(request.getTmPersonnelDTO().getPisn(), request.getBusinessUnit())
                                                : trainingManagementDAO.getTmPersonalBum(request.getTmPersonnelDTO().getPisn(), request.getBusinessUnit(), session);
        if (!isNull(tmPersonnelBumForCheck) && !isNull(request.isIsNewBuRecord()) && request.isIsNewBuRecord()) {
            isNewBuRelSaveAttempt = true;
        }

        if (tmPersonnelByPersonnelId != null
                && (request.isIsNew() || isNewBuRelSaveAttempt|| tmPersonnelByPersonnelId.getTmPersonnelPk() != tmPersonnelDTO.getTmPersonnelPk())) {
                response.setMessage("DUPLICATE_PERSONNEL_ID_EXISTS");
                return response;
        }

        TmPersonnel personnel = tmPersonnelDAO.getTmPersonnelToCheckValidation(tmPersonnelDTO.getPersonnelId(), tmPersonnelDTO.getLoginid());
        if(personnel != null && (request.isIsNew() || isNewBuRelSaveAttempt || personnel.getTmPersonnelPk() != tmPersonnelDTO.getTmPersonnelPk())) {
            throw new Exception("DUPLICATE_PERSONNEL_ID_AND_LOGIN_ID_COMBINATION");
        }

        List<TmPersonnel> personnelList = tmPersonnelDAO.checkIfRecordsWithLoginidExist(tmPersonnelDTO.getLoginid());
        if(personnelList != null && personnelList.size() > 0
                   && (request.isIsNew() || isNewBuRelSaveAttempt || isNull(personnel) || personnel.getTmPersonnelPk() != tmPersonnelDTO.getTmPersonnelPk())
                   && (request.isDeleteLoginIdRecords() == null)) {
            response.setMessage("WARN_LOGIN_ID_PERSONNEL_MASTER");
            return response;
        } else if(personnelList != null && personnelList.size() > 0 && request.isDeleteLoginIdRecords()!= null && request.isDeleteLoginIdRecords()){
            TmPersonnelBum tmPersonnelBum = null;
            List<TmPersonnelBumAudit> tmPersonnelBumAudit = new ArrayList<>();
            List<TmPersonnelBumJob> tmPersonnelBumJob = new ArrayList<>();
            for (TmPersonnel tmPersonnel : personnelList) {
                tmPersonnelBum = trainingManagementDAO.getTmPersonalBum(tmPersonnel.getPisn(), request.getBusinessUnit(), session);
                if (tmPersonnelBum != null) {
                    if (session == null) {
                        trainingManagementDAO.deleteObject(tmPersonnelBum);
                    } else {
                        trainingManagementDAO.deleteObject(tmPersonnelBum, session);
                    }
                }
                tmPersonnelBumAudit = trainingManagementDAO.getTmPersonalBumAudit(tmPersonnel.getPisn(), request.getBusinessUnit(), session);
                if (tmPersonnelBumAudit != null && tmPersonnelBumAudit.size() > 0) {
                    if (session == null) {
                        trainingManagementDAO.deleteObjects(tmPersonnelBumAudit);
                    } else {
                        trainingManagementDAO.deleteObjects(tmPersonnelBumAudit, session);
                    }
                }

                tmPersonnelBumJob = trainingManagementDAO.getTmPersonnelBumJobList(tmPersonnel.getPisn(), request.getBusinessUnit(), session);
                if (tmPersonnelBumJob != null && tmPersonnelBumJob.size() > 0) {
                    if (session == null) {
                        trainingManagementDAO.deleteObjects(tmPersonnelBumJob);
                    } else {
                        trainingManagementDAO.deleteObjects(tmPersonnelBumJob, session);
                    }
                }
            }
            if (session == null) {
                trainingManagementDAO.deleteObjects(personnelList);
            } else {
                trainingManagementDAO.deleteObjects(personnelList, session);
            }
            // Delete audit records using PISN for all personnel in personnelList - efficient single query
            List<Long> pisnList = personnelList.stream().map(TmPersonnel::getPisn).collect(Collectors.toList());
            List<TmPersonnelAudit> tmPersonnelAuditList = trainingManagementDAO.getTmPersonnelAuditList(pisnList);
            if (tmPersonnelAuditList != null && tmPersonnelAuditList.size() > 0) {
                if (session == null) {
                    trainingManagementDAO.deleteObjects(tmPersonnelAuditList);
                } else {
                    trainingManagementDAO.deleteObjects(tmPersonnelAuditList, session);
                }
            }
        }

        TmPersonnel tmPersonnel = null;

        if(!isNull(tmPersonnelDTO)){
            if(!request.isBypassValidation()) {
                TmValidateDTO tmVal = new TmValidateDTO(tmPersonnelDTO.getBusinessUnit(), tmPersonnelDTO.getDeptNum(), tmPersonnelDTO.getWorkCenter(), tmPersonnelDTO.getLocationCode(), tmPersonnelDTO.getSupervisor(), tmPersonnelDTO.getPersonnelType(), tmPersonnelDTO.getPersonnelClass(), tmPersonnelDTO.getWorkShift());
                String saveValidation = getValidationMsgPersonnelMaster(tmVal, request.isUserAcceptedWarnings());
                if(!isNullorEmpty(saveValidation)){
                    request.setMessage(saveValidation);
                    return request;
                }
            }

            if(tmPersonnelDTO.getTmPersonnelPk() > 0){
               tmPersonnel =  tmPersonnelDAO.getTmPersonnelRecordByPk(tmPersonnelDTO.getTmPersonnelPk());
            }

            boolean acFieldChanged = false;
            if(tmPersonnelDTO.getRevision() > 1 && tmPersonnel != null){
                acFieldChanged = !Objects.equals(tmPersonnelDTO.getPersonnelId(), tmPersonnel.getPersonnelId())
                    || !Objects.equals(tmPersonnelDTO.getFirstInitial(), tmPersonnel.getFirstInitial())
                    || !Objects.equals(tmPersonnelDTO.getFirstname(), tmPersonnel.getFirstname())
                    || !Objects.equals(tmPersonnelDTO.getLastname(), tmPersonnel.getLastname())
                    || !Objects.equals(tmPersonnelDTO.getPhone(), tmPersonnel.getPhone())
                    || !Objects.equals(tmPersonnelDTO.getPhoneExtension(), tmPersonnel.getPhoneExtension())
                    || !Objects.equals(tmPersonnelDTO.getInspStampId(), tmPersonnel.getInspStampId())
                    || !Objects.equals(tmPersonnelDTO.getEmail(), tmPersonnel.getEmail());
            }

            if((!isNullorEmpty(tmPersonnelDTO.getLoginid()) && tmPersonnelDTO.getRevision() == 1) || (tmPersonnelDTO.getRevision() > 1 && tmPersonnel != null && (isNullorEmpty(tmPersonnelDTO.getLoginid()) || !tmPersonnelDTO.getLoginid().equals(tmPersonnel.getLoginid())))
               || (!isNullorEmpty(tmPersonnelDTO.getLoginid()) && tmPersonnelDTO.getRevision() > 1 && acFieldChanged)){
                if((tmPersonnel != null && acFieldChanged) || (!isNullorEmpty(tmPersonnelDTO.getPersonnelId()) || !isNullorEmpty(tmPersonnelDTO.getFirstInitial()) || !isNullorEmpty(tmPersonnelDTO.getFirstname()) || !isNullorEmpty(tmPersonnelDTO.getLastname()) || !isNullorEmpty(tmPersonnelDTO.getPhone()) || !isNullorEmpty(tmPersonnelDTO.getPhoneExtension()) || !isNullorEmpty(tmPersonnelDTO.getInspStampId()) || !isNullorEmpty(tmPersonnelDTO.getEmail()))){
                    AcIds acIds = session == null? accessControlDAO.getLoginId(tmPersonnelDTO.getLoginid())
                            : accessControlDAO.getLoginId(session, tmPersonnelDTO.getLoginid());
                    if(!isNull(acIds)){
                        if (tmPersonnel != null && acFieldChanged) {
                            acIds.setPersonnelId(!Objects.equals(tmPersonnelDTO.getPersonnelId(), tmPersonnel.getPersonnelId()) ? tmPersonnelDTO.getPersonnelId() : acIds.getPersonnelId());
                            acIds.setFirstname(!Objects.equals(tmPersonnelDTO.getFirstname(), tmPersonnel.getFirstname()) ? tmPersonnelDTO.getFirstname() : acIds.getFirstname());
                            acIds.setLastname(!Objects.equals(tmPersonnelDTO.getLastname(), tmPersonnel.getLastname()) ? tmPersonnelDTO.getLastname() : acIds.getLastname());
                            acIds.setFirstInitial(!Objects.equals(tmPersonnelDTO.getFirstInitial(), tmPersonnel.getFirstInitial()) ? tmPersonnelDTO.getFirstInitial() : acIds.getFirstInitial());
                            acIds.setPhone(!Objects.equals(tmPersonnelDTO.getPhone(), tmPersonnel.getPhone()) ? tmPersonnelDTO.getPhone() : acIds.getPhone());
                            acIds.setPhoneExtension(!Objects.equals(tmPersonnelDTO.getPhoneExtension(), tmPersonnel.getPhoneExtension()) ? tmPersonnelDTO.getPhoneExtension() : acIds.getPhoneExtension());
                            acIds.setInspStampId(!Objects.equals(tmPersonnelDTO.getInspStampId(), tmPersonnel.getInspStampId()) ? tmPersonnelDTO.getInspStampId() : acIds.getInspStampId());
                            acIds.setEmail(!Objects.equals(tmPersonnelDTO.getEmail(), tmPersonnel.getEmail()) ? tmPersonnelDTO.getEmail() : acIds.getEmail());
                        } else {
                            acIds.setPersonnelId(!isNullorEmpty(tmPersonnelDTO.getPersonnelId())? tmPersonnelDTO.getPersonnelId() : acIds.getPersonnelId());
                            acIds.setFirstname(!isNullorEmpty(tmPersonnelDTO.getFirstname())? tmPersonnelDTO.getFirstname() : acIds.getFirstname());
                            acIds.setLastname(!isNullorEmpty(tmPersonnelDTO.getLastname())? tmPersonnelDTO.getLastname() : acIds.getLastname());
                            acIds.setFirstInitial(!isNullorEmpty(tmPersonnelDTO.getFirstInitial())? tmPersonnelDTO.getFirstInitial() : acIds.getFirstInitial());
                            acIds.setPhone(!isNullorEmpty(tmPersonnelDTO.getPhone())? tmPersonnelDTO.getPhone() : acIds.getPhone());
                            acIds.setPhoneExtension(!isNullorEmpty(tmPersonnelDTO.getPhoneExtension())? tmPersonnelDTO.getPhoneExtension() : acIds.getPhoneExtension());
                            acIds.setInspStampId(!isNullorEmpty(tmPersonnelDTO.getInspStampId())? tmPersonnelDTO.getInspStampId() : acIds.getInspStampId());
                            acIds.setEmail(!isNullorEmpty(tmPersonnelDTO.getEmail())? tmPersonnelDTO.getEmail() : acIds.getEmail());
                        }
                        acIds.setRevision(acIds.getRevision() + 1);
                        acIds.setWhoModified(userInfo.getLoginId());
                        acIds.setDateModified(dateUtils.getCurrentUTCDate());
                        if (session == null) {
                            accessControlDAO.saveOrUpdateLoginId(acIds, false);
                        } else {
                            accessControlDAO.saveOrUpdateLoginId(acIds, false, session);
                        }
                    }
                }
                if(!isNullorEmpty(tmPersonnelDTO.getDeptNum())){
                    AcIdsBum acIdsBum = session == null ? accessControlDAO.getAcIdsBumByLoginIdAndBusinessUnit(tmPersonnelDTO.getLoginid(), tmPersonnelDTO.getBusinessUnit())
                            : accessControlDAO.getAcIdsBumByLoginIdAndBusinessUnit(session, tmPersonnelDTO.getLoginid(), tmPersonnelDTO.getBusinessUnit());
                    if(!isNull(acIdsBum)){
                        acIdsBum.setDeptNum(tmPersonnelDTO.getDeptNum());
                        acIdsBum.setRevision(acIdsBum.getRevision() + 1);
                        acIdsBum.setDateRevised(dateUtils.getCurrentUTCDate());
                        acIdsBum.setRevisedBy(userInfo.getLoginId());
                        if (session == null) {
                            accessControlDAO.saveOrUpdateAcIdsBum(acIdsBum, false);
                        } else {
                            accessControlDAO.saveOrUpdateAcIdsBum(acIdsBum, false, session);
                        }
                    }
                }
            }
        }

        if (isNull(tmPersonnel)) {
            tmPersonnel = new TmPersonnel();
        }
        BeanUtils.copyProperties(tmPersonnelDTO , tmPersonnel);

        if (!isNullorEmpty(tmPersonnelDTO.getCommentsText())) {
            tmPersonnel.setCommentsText(new SerialClob(tmPersonnelDTO.getCommentsText().toCharArray()));
        }
        if(tmPersonnel.getPisn() == 0) {
            long pisn = trainingManagementDAO.getNextPisn();
            tmPersonnel.setPisn(pisn);
        }
        if (session == null) {
            trainingManagementDAO.saveUpdateObject(tmPersonnel);
        } else {
            trainingManagementDAO.saveUpdateObject(tmPersonnel, session);
        }
        TmPersonnelAudit tmPersonnelAudit = new TmPersonnelAudit();
        BeanUtils.copyProperties(tmPersonnel , tmPersonnelAudit);
        tmPersonnelAudit.setTmPersonnelAuditPk(0);
        if (session == null) {
            trainingManagementDAO.saveUpdateObject(tmPersonnelAudit);
        } else {
            trainingManagementDAO.saveUpdateObject(tmPersonnelAudit, session);
        }
        if (request.isDeleteLoginIdRecords() != null && request.isDeleteLoginIdRecords()) {
            AcIds acIdsToUpdate = session == null? accessControlDAO.getLoginId(tmPersonnelDTO.getLoginid()):
                    accessControlDAO.getLoginId(session, tmPersonnelDTO.getLoginid());

            if (!isNull(acIdsToUpdate)) {
                acIdsToUpdate.setPersonnelId(tmPersonnel.getPersonnelId());
                acIdsToUpdate.setRevision(acIdsToUpdate.getRevision() + 1);
                if (session == null) {
                    accessControlDAO.saveOrUpdateLoginId(acIdsToUpdate, false);
                } else {
                    accessControlDAO.saveOrUpdateLoginId(acIdsToUpdate, false, session);
                }
            }
        }



        TmPersonnelBum tmPersonnelBum = session == null ? trainingManagementDAO.getTmPersonalBum(tmPersonnel.getPisn(), request.getBusinessUnit())
                : trainingManagementDAO.getTmPersonalBum(tmPersonnel.getPisn(), request.getBusinessUnit(), session);
        if(tmPersonnelBum == null) {
            tmPersonnelBum = new TmPersonnelBum();
            tmPersonnelBum.setAllowBuAccess("T");
            tmPersonnelBum.setInstructor("F");
        }
        BeanUtils.copyProperties(tmPersonnel , tmPersonnelDTO);
        String[] ignorProps = {"tmPersonnelBumPk"};
        BeanUtils.copyProperties(tmPersonnelDTO , tmPersonnelBum, ignorProps);
        TmPersonnelBumAudit tmPersonnelBumAudit =  new TmPersonnelBumAudit();
        if(isNullorEmpty(tmPersonnelBum.getAllowBuAccess())) {
            tmPersonnelBum.setAllowBuAccess("T");
        }
        if (session == null) {
            trainingManagementDAO.saveUpdateObject(tmPersonnelBum);
        } else {
            trainingManagementDAO.saveUpdateObject(tmPersonnelBum, session);
        }
        BeanUtils.copyProperties(tmPersonnelBum , tmPersonnelBumAudit);
        if (session == null) {
            trainingManagementDAO.saveUpdateObject(tmPersonnelBumAudit);
        } else {
            trainingManagementDAO.saveUpdateObject(tmPersonnelBumAudit, session);
        }

        TmPersonnelMasterQueryListRequestDTO tmPersonnelMasterQueryListRequestDTO = new TmPersonnelMasterQueryListRequestDTO();
        BeanUtils.copyProperties(tmPersonnelDTO , tmPersonnelMasterQueryListRequestDTO);
//        TmPwadmin tmPwadmin = securityDAO.getPwadmin(userInfo.getSecurityGroups(), request.getBusinessUnit(), TmPwadmin.class);

        List<TmpersonnelJobDTO> jobList = trainingManagementDAO.getTmPersonnelBumJob(tmPersonnelBum.getPisn(), tmPersonnelBum.getBusinessUnit());
        tmPersonnelDTO.setTmpersonnelJobDTO(jobList);

        response.setTmPersonnelDTO(tmPersonnelDTO);
        return response;
    }



    public TmPersonnelMasterQueryListResponseDTO queryPersonnelMaster(QueryRequestDTO req) throws Throwable {
        TmPersonnelMasterQueryListResponseDTO response = new TmPersonnelMasterQueryListResponseDTO();
        List<String> buList;
        if(userInfo.getConsolidatedSecurityGroup() != null && "T".equals(userInfo.getConsolidatedSecurityGroup().getAllowQueryLbuCodeMaint())) {
            buList = businessUnitService.getChildParentBusinessUnitList(userInfo.getBusinessUnit());
        } else {
            buList = businessUnitService.getBusinessUnitList(userInfo.getBusinessUnit());
        }
        
        GSetup setup = gSetupDAO.getGSetup(TipUtils.TIPWEB_IDENTIFIER);
        boolean skipBuFilter;   // variable used in lambda expression should be final or effectively final
        QueryOptionsDTO qOptions = queryService.processQuery(req.getQueryType(), req.getConditions());
        if(!isNull(qOptions.getCriteria()) && qOptions.getCriteria().size() > 0) {
            skipBuFilter = qOptions.getCriteria().stream().anyMatch(str -> str.contains("TM_PERSONNEL_BUM.BUSINESS_UNIT"));
        } else {
            skipBuFilter = false;
        }
        List<String> additionalCriteria = getCriteriaWithPersonnelAccess(buList.get(0), response);
        if(!isNullorEmpty(response.getMessage())) {
                    return response;
                }

        // no special handling at this time

        String active = StringUtils.isNotEmpty(req.getrStatus()) ? req.getrStatus() : "A";

        Pair<Long, List<TmPersonnelDTO>> resultPair = trainingManagementDAO.queryPersonnelMaster(req, qOptions, buList, active, additionalCriteria,
                skipBuFilter, userInfo.getBusinessUnit());

        List<TmPersonnelDTO> filteredListWithoutDuplicate = new ArrayList<>();

        for(TmPersonnelDTO tmPersonnelDTO: resultPair.getRight()){
            TmPersonnelDTO duplicateTmPersonnel = filteredListWithoutDuplicate
                                                          .stream()
                                                          .filter(record -> (record.getTmPersonnelPk() == tmPersonnelDTO.getTmPersonnelPk()
                                                                          && (!skipBuFilter || (isNullorEmpty(record.getBusinessUnit())
                                                                                                  || record.getBusinessUnit().equals(tmPersonnelDTO.getBusinessUnit())))))
                                                          .findAny().orElse(null);
            if(duplicateTmPersonnel == null) {
                //we need to convert the memo text here. The Personnel Memo is stored in TM_PERSONNEL.
                //Legacy memo data will be in RTF so we need to do the conversion
                if(tmPersonnelDTO.getCommentsText() != null){
                    InputStream inForText = null;
                    InputStream inForHtml = null;
                    String text = null;
                    String htmlText = null;

                    htmlText = tmPersonnelDTO.getCommentsText();
                    if (htmlText.startsWith("{\\rtf1")) {
                        inForText = new ByteArrayInputStream(tmPersonnelDTO.getCommentsText().getBytes());
                        inForHtml = new ByteArrayInputStream(tmPersonnelDTO.getCommentsText().getBytes());
                        RTFEditorKit rtfParser = new RTFEditorKit();
                        Document document = rtfParser.createDefaultDocument();
                        rtfParser.read(inForText, document, 0);
                        text = document.getText(0, document.getLength());
                        String rtfText = IOUtils.toString(inForHtml, "UTF-8");
                        // create a converter instance
                        ScroogeXHTML scrooge = new ScroogeXHTML();
                        //                 configure conversion options
                        scrooge.setAddOuterHTML(true);
                        scrooge.setConvertTables(true);
                        scrooge.setDocumentType(DocumentType.HTML5);
                        htmlText = scrooge.convert(rtfText);
                    } else {
                        htmlText = tmPersonnelDTO.getCommentsText();
                        text = htmlText;
                    }

                    if (!isNull(htmlText)) { // DDD 2/21/2018: Need to remove title tag from appearing in the memo text to user
                        htmlText = htmlText.replace("<title>Untitled document</title>", "");
                    }
                    if (text.length() == 0) {
                        StringWriter w = new StringWriter();
                        Clob commentsText = new SerialClob(tmPersonnelDTO.getCommentsText().toCharArray());
                        IOUtils.copy(commentsText.getCharacterStream(), w);
                        text = w.toString();
                        htmlText = text;
                    }
                    tmPersonnelDTO.setCommentsText(htmlText);
                }

                filteredListWithoutDuplicate.add(tmPersonnelDTO);
                if (!skipBuFilter || userInfo.getBusinessUnit().equals(tmPersonnelDTO.getBusinessUnit() )) {
                    List<TmpersonnelJobDTO> jobList = trainingManagementDAO.getTmPersonnelBumJob(tmPersonnelDTO.getPisn(), tmPersonnelDTO.getBusinessUnit());
                    tmPersonnelDTO.setTmpersonnelJobDTO(jobList);
                }
            }
        }
        response.setTmPersonnelDTO(filteredListWithoutDuplicate);
        response.setTotalCount(resultPair.getLeft());

        return response;
    }

    public SkillRelationRecordsListResponseDTO getSkillLevelListByPersonnelAndLoginId(SkillRelationListByPersonnelCommonRequestDTO request){
        SkillRelationRecordsListResponseDTO response = null;
        String masterBusinessUnit = userInfo.getMasterBusinessUnit();
        response = inspSkillLevelDAO.getSkillRelationList(request.getPisn(), masterBusinessUnit, request.getBusinessUnit(), request.getLoginId());
        return response;
    }

    public BaseDTO updatePersonnelToSkillFromWhenChangingLoginId(SkillRelationListByPersonnelCommonRequestDTO request) throws SQLException{
        BaseDTO response = new BaseDTO();
        List<GSkillsToEmpHist> histList = new ArrayList<>();
        List<GSkillsToEmp> gInspToSkillEmpList  = inspSkillLevelDAO.getTmPersonnelToSkillRelList(request.getPisn(), request.getBusinessUnit(), request.getLoginId());
        for(GSkillsToEmp gSkillsToEmp: gInspToSkillEmpList){
            gSkillsToEmp.setLoginid(request.getNewLoginId());
            if(request.isIncludeHistory()){
                histList.addAll(inspSkillLevelDAO.getSkillstoEmpRelHist(gSkillsToEmp.getPisn(), gSkillsToEmp.getBusinessUnit(), gSkillsToEmp.getSkillLevel()));
            }
        }

        for(GSkillsToEmpHist histRecord : histList){
            if(!isNull(histRecord)){
                histRecord.setLoginid(request.getNewLoginId());
            }
        }

        inspSkillLevelDAO.updateMutiplePersonnelToSkillRecords(gInspToSkillEmpList, histList);
        return response;
    }

    public TmClassListResponseDTO queryClassSchedule(QueryRequestDTO req) throws Throwable {
        TmClassListResponseDTO response = new TmClassListResponseDTO();

        List<String> buList = businessUnitService.getListOfCBUAndMBU();

        QueryOptionsDTO qOptions = queryService.processQuery(req.getQueryType(), req.getConditions());

        List<String> additionalCriteria = new ArrayList<>();

        TmPwadmin tmPwadmin = securityDAO.getPwadmin(userInfo.getSecurityGroups(), buList.get(0), TmPwadmin.class);
        GSetup setup = gSetupDAO.getGSetup(TipUtils.TIPWEB_IDENTIFIER);
        int max = (int) setup.getMaxRecordCount();
        int maxplus = 0;
        if(max > 0) {
            maxplus = max + 1;
        }

        // no special handling at this time
        int personnelAccess = (int) tmPwadmin.getPersonnelAccess();
        StringBuilder sb;
        switch(personnelAccess) {
            case 0:
                AcIds acIds = accessControlDAO.getLoginId(userInfo.getLoginId());
                sb = new StringBuilder(128);
                if (StringUtils.isNotEmpty(acIds.getPersonnelId())) {
                    sb.append("AND (TM_TRAINING_CLASS.INSTRUCTOR_ID = ").append(stringToSQLString(acIds.getPersonnelId())).append(" AND TM_TRAINING_CLASS.INSTRUCTOR_ID IS NOT NULL )");
                }
                additionalCriteria.add(sb.toString());
                break;
            case 1:
                // No action on Department Access
                break;
            case 2:
                // no restrictions
                break;
            default:
                break;
        }

        String active = StringUtils.isNotEmpty(req.getrStatus()) ? req.getrStatus() : "A";

        List<TmClassScheduleDTO> list = trainingManagementDAO.queryClassSchedule(active, buList, qOptions, additionalCriteria, maxplus);
        if (!list.isEmpty() && max > 0 && list.size() > max) {
            response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
            response.setMessage("RESULT_EXCEEDED_MAX_RECORD_COUNT");
            list.subList(max, list.size()).clear();
        }

        for(TmClassScheduleDTO dto : list){
            List<TmSchedulingDTO> scheduleResult= trainingManagementDAO.getTrainingScheduleQueryResult(dto.getTrainingClassSn(), dto.getSkillLevel(), dto.getBusinessUnit());
            dto.setTmSchedulingDTO(scheduleResult);
        }

        response.setTmClassScheduleDTO(list);

        return response;
    }

    public TmPersonnelMasterAuditResponseDTO getTmPersonnelMasterHistory(TmPersonnelMasterAuditRequestDTO request) throws SQLException, IOException, BadLocationException{
        TmPersonnelMasterAuditResponseDTO response = new TmPersonnelMasterAuditResponseDTO();
        if(request.getPisn() > 0){
            if(request.isIsFromTmPmBumScreen()){
                response.setTmPersonnelBumAuditList(trainingManagementDAO.getTmPersonnelBumAuditList(request.getPisn(), request.getBusinessUnit()));
            }
            else{
                List<TmPersonnelAudit> tmPersonnelAuditList = trainingManagementDAO.getTmPersonnelAuditList(request.getPisn());
                for(TmPersonnelAudit record : tmPersonnelAuditList){
                    if(record.getCommentsText() != null){
                        InputStream inForText = null;
                        InputStream inForHtml = null;
                        String text = null;
                        String htmlText = null;

                        htmlText = record.getCommentsText().getSubString(1, (int) record.getCommentsText().length());
                        if (htmlText.startsWith("{\\rtf1")) {
                            inForText = record.getCommentsText().getAsciiStream();
                            inForHtml = record.getCommentsText().getAsciiStream();
                            RTFEditorKit rtfParser = new RTFEditorKit();
                            Document document = rtfParser.createDefaultDocument();
                            rtfParser.read(inForText, document, 0);
                            text = document.getText(0, document.getLength());
                            String rtfText = IOUtils.toString(inForHtml, "UTF-8");
                            // create a converter instance
                            ScroogeXHTML scrooge = new ScroogeXHTML();
        //                 configure conversion options
                            scrooge.setAddOuterHTML(true);
                            scrooge.setConvertTables(true);
                            scrooge.setDocumentType(DocumentType.HTML5);
                            htmlText = scrooge.convert(rtfText);
                        } else {
                            htmlText = record.getCommentsText().getSubString(1, (int) record.getCommentsText().length());
                            text = htmlText;
                        }

                        if (!isNull(htmlText)) { // DDD 2/21/2018: Need to remove title tag from appearing in the memo text to user
                            htmlText = htmlText.replace("<title>Untitled document</title>", "");
                        }
                        if (text.length() == 0) {
                            StringWriter w = new StringWriter();
                            IOUtils.copy(record.getCommentsText().getCharacterStream(), w);
                            text = w.toString();
                            htmlText = text;
                        }
                        record.setCommentsTextString(htmlText);
                        record.setCommentsText(null);
                    }
                }
                response.setTmPersonnelAuditList(tmPersonnelAuditList);
            }
        }
        return response;
    }

    public TmParametersResponseDTO tmParameters(TmParametersRequestDTO req) {
        TmParametersResponseDTO response = new TmParametersResponseDTO();
        response.setSetup(trainingManagementDAO.getTmSetup(req.getBusinessUnit()));
        return response;
    }

    public UpdatePersonnelToSkillRecordsResponseDTO updatePersonnelToSkillRecords(UpdatePersonnelToSkillRecordsRequestDTO req) throws Exception {
        UpdatePersonnelToSkillRecordsResponseDTO response = new UpdatePersonnelToSkillRecordsResponseDTO();
        TmClassScheduleDTO tmClassScheduleDTO = req.getTmClassScheduleDTO();
        List <String> failedPersonnelIds = new ArrayList<>();
        List<String> businessUnits = new ArrayList<>();
        businessUnits.add(tmClassScheduleDTO.getBusinessUnit());
        Date today = dateUtils.getCurrentUTCDate();
        GInspSkillLevel inspSkillLevel = inspSkillLevelDAO.checkSkillLevel(tmClassScheduleDTO.getSkillLevel(), businessUnits);
        if (inspSkillLevel == null) {
            throw new IllegalArgumentException("SKILL_LEVEL_REQUIRED");
        }
        for(TmSchedulingDTO tmSchedulingDTO : tmClassScheduleDTO.getTmSchedulingDTO()) {
            if( !("P").equals(tmSchedulingDTO.getAttendance()) ) {
                failedPersonnelIds.add(tmSchedulingDTO.getPersonnelId());
                continue;
            }
            if ("T".equals(inspSkillLevel.getTestingReq()) &&
                    ((!("P").equals(tmSchedulingDTO.getTestResults()) && !("N").equals(tmSchedulingDTO.getTestResults()))
                    || tmClassScheduleDTO.getDateCompleted() == null) ) {
                failedPersonnelIds.add(tmSchedulingDTO.getPersonnelId());
                continue;
            } else if (tmSchedulingDTO.getDateClassTaken() == null) {
                failedPersonnelIds.add(tmSchedulingDTO.getPersonnelId());
                continue;
            }
            TmPersonnel personnel = tmPersonnelDAO.getTmPersonnelToCheckValidation(tmSchedulingDTO.getPersonnelId(), tmSchedulingDTO.getLoginid());
            GSkillsToEmp gSkillsToEmp = inspSkillLevelDAO.getSkillstoEmpRelByMaxRevision(personnel.getPisn(), tmClassScheduleDTO.getSkillLevel(),
                tmSchedulingDTO.getLoginid(), tmClassScheduleDTO.getBusinessUnit());

            boolean isNew = false;
            if(gSkillsToEmp == null) {
//                As per requirement, Personnel to Skill Relation must include a pre-defined record for the Skill being obtained,
//                via the scheduled class. So we are not inserting a new G skills to Emp record. If we need to insert then we can uncommnet out
//                this changes.
                isNew = true;
                gSkillsToEmp = new GSkillsToEmp();
                gSkillsToEmp.setRevision(1);
                gSkillsToEmp.setRStatus("A");
                gSkillsToEmp.setSkillReq("F");
                gSkillsToEmp.setOrigBusinessUnit(inspSkillLevel.getBusinessUnit());
            } else {
                gSkillsToEmp.setRevision(gSkillsToEmp.getRevision() + 1);
            }
            String[] excludeProperties = { "attachmentGrp", "revision" };
            copyProperties(tmSchedulingDTO, gSkillsToEmp, excludeProperties);
            gSkillsToEmp.setSkillLevel(tmClassScheduleDTO.getSkillLevel());
            gSkillsToEmp.setPisn(personnel.getPisn());
            if ("T".equals(inspSkillLevel.getTestingReq())) {
                gSkillsToEmp.setDateSkillObtained(tmClassScheduleDTO.getDateCompleted());
            } else {
                gSkillsToEmp.setDateSkillObtained(tmSchedulingDTO.getDateClassTaken());
            }
            setSkillExpiryDate(inspSkillLevel, gSkillsToEmp, businessUnits, true);
            gSkillsToEmp.setReasonModified(req.getReasonModified());
            gSkillsToEmp.setTestResult(tmSchedulingDTO.getTestResults());
            gSkillsToEmp.setDateExtended(null);
            gSkillsToEmp.setDateModified(today);
            gSkillsToEmp.setWhoModified(userInfo.getLoginId());
            updateEscalationFields(gSkillsToEmp);

            if(!isNew && gSkillsToEmp.getDateSkillObtained() == null) {
                gSkillsToEmp.setNextEscDate(null);
                gSkillsToEmp.setLastEscLoginid(null);
            }

            inspSkillLevelDAO.saveOrUpdatePersonnelToSkillLevel(gSkillsToEmp, isNew);

            GSkillsToEmpTest gSkillsToEmpTest = inspSkillLevelDAO.getSkillToTestResult(gSkillsToEmp.getPisn(), gSkillsToEmp.getSkillLevel(),
                    tmSchedulingDTO.getClassScheduleSn(), gSkillsToEmp.getBusinessUnit());
            if(gSkillsToEmpTest != null) {
                gSkillsToEmpTest.setTestConsumed("T");
                inspSkillLevelDAO.saveOrUpdate(gSkillsToEmpTest);
            }
        }
        if(failedPersonnelIds.size() > 0) {
            response.setFailedToUpdatePersonnelIdList(failedPersonnelIds);
        }
        List<TmSchedulingDTO> scheduleResult = trainingManagementDAO.getTrainingScheduleQueryResult(tmClassScheduleDTO.getTrainingClassSn(),
                tmClassScheduleDTO.getSkillLevel(), tmClassScheduleDTO.getBusinessUnit());
        tmClassScheduleDTO.setTmSchedulingDTO(scheduleResult);
        response.setTmClassScheduleDTO(tmClassScheduleDTO);
        return response;
    }

    public SkillLevelListByLoginIdResponseDTO getSkillLevelListByLoginId(SkillLevelListByLogInIdRequestDTO req) {
        SkillLevelListByLoginIdResponseDTO response = new SkillLevelListByLoginIdResponseDTO();
        if(req.getLoginId() != null) {
            List<GSkillsToEmp> skillLevelRelations = inspSkillLevelDAO.getSkillLevelRelationListByLoginId(req.getLoginId(), req.getBusinessUnit());
            if(skillLevelRelations != null && skillLevelRelations.size() > 0) {
                response.setSkillLevelsByLoginId(skillLevelRelations);
            }
        }
        return response;
    }
    
    public PersonnelToDeptNumResponseDTO getDeptNumByPersonnelId(PersonnelToDeptNumRequestDTO req) {
        PersonnelToDeptNumResponseDTO response = new PersonnelToDeptNumResponseDTO();
        if (!isNullorEmpty(req.getPersonnelId())) {
            List<TmPersonnel> personnelIdList = trainingManagementDAO.getActiveTmPersonnelByPersonnelId(req.getPersonnelId());
            if(personnelIdList != null && personnelIdList.size() > 0) {
                List<String> deptNumList = new ArrayList<>();
                for (TmPersonnel personnelId : personnelIdList) {
                    TmPersonnelBum tmPersonnelBum = trainingManagementDAO.getTmPersonalBum(personnelId.getPisn(), req.getBusinessUnit());
                    if (!isNull(tmPersonnelBum) && !isNullorEmpty(tmPersonnelBum.getDeptNum())) {
                        deptNumList.add(tmPersonnelBum.getDeptNum().toUpperCase());
                    }
                }
                response.setDeptNumList(deptNumList);
            }
        }
        return response;
    }

    public List<String> getCriteriaWithPersonnelAccess(String businessUnit, BaseDTO response) throws Exception {
        List<String> additionalCriteria = new ArrayList<>();
        TmPwadmin tmPwadmin = securityDAO.getPwadmin(userInfo.getSecurityGroups(), businessUnit, TmPwadmin.class);
        int personnelAccess = (int) tmPwadmin.getPersonnelAccess();
        StringBuilder sb;
        switch(personnelAccess) {
            case 0:
                AcIds acIds = accessControlDAO.getLoginId(userInfo.getLoginId());
                sb = new StringBuilder(128);
                sb.append("AND ((TM_PERSONNEL.LOGINID = ").append(stringToSQLString(acIds.getLoginid())).append(" AND TM_PERSONNEL.LOGINID IS NOT NULL) ");
                if (StringUtils.isNotEmpty(acIds.getPersonnelId())) {
                    sb.append("OR (TM_PERSONNEL.PERSONNEL_ID = ").append(stringToSQLString(acIds.getPersonnelId())).append(" AND TM_PERSONNEL.PERSONNEL_ID IS NOT NULL )");
                }
                sb.append(")");
                additionalCriteria.add(sb.toString());
                break;
            case 1:
                AcIdsBum acIdsBum = accessControlDAO.getAcIdsBumByLoginIdAndBusinessUnit(userInfo.getLoginId(), businessUnit);
                if(acIdsBum == null || StringUtils.isEmpty(acIdsBum.getDeptNum())) {
                    response.setMessage("Department required but you do not have a department assigned.");
                    return additionalCriteria;
                }
                sb = new StringBuilder(128);
                sb.append("AND (TM_PERSONNEL_BUM.DEPT_NUM = ").append(stringToSQLString(acIdsBum.getDeptNum())).append(" AND TM_PERSONNEL_BUM.DEPT_NUM IS NOT NULL )");
                additionalCriteria.add(sb.toString());
                break;
            case 2:
                // no restrictions
                break;
            default:
                break;
        }
        return additionalCriteria;
    }

    private boolean isDateSkillObtainedCleared(GSkillsToEmp gSkillsToEmp, GSkillsToEmp fetchedSkillsToEmp) throws NoSuchFieldException, IllegalAccessException {
        if (isFieldValueChanged(gSkillsToEmp, fetchedSkillsToEmp, "dateSkillObtained") && gSkillsToEmp.getDateSkillObtained() == null) {
            return true;
        }
        return false;
    }

    private boolean isFieldValueChanged(GSkillsToEmp gSkillsToEmp, GSkillsToEmp fetchedSkillsToEmp, String propertyName) throws NoSuchFieldException, IllegalAccessException {
        Field field = GSkillsToEmp.class.getDeclaredField(propertyName);
        field.setAccessible(true);
        Object currentValue = field.get(gSkillsToEmp);
        Object fetchedValue = field.get(fetchedSkillsToEmp);
        if (currentValue == null && fetchedValue == null) {
            return false;
        }
        if (currentValue != null && fetchedValue != null && currentValue.equals(fetchedValue)) {
            return false;
        }
        return true;
    }

    private void setupEscalationFields(GSkillsToEmp gSkillsToEmp, boolean isDateObtainedEdited, boolean isDateExpireEdited, boolean isDateExtendedEdited, boolean isDateObtainedCleared) {
        if( (isDateObtainedEdited && gSkillsToEmp.getDateSkillExpires() != null) || isDateExpireEdited || isDateExtendedEdited) {
            this.updateEscalationFields(gSkillsToEmp);
        }
        if(isDateObtainedCleared){
            gSkillsToEmp.setNextEscDate(null);
            gSkillsToEmp.setLastEscLoginid(null);
        }
    }

    private void updateEscalationFields(GSkillsToEmp gSkillsToEmp) {
        gSkillsToEmp.setLastEscLoginid(userInfo.getLoginId());
        TmSetup tmSetup = tmCodeMaintDAO.getTmSetupRecord(gSkillsToEmp.getBusinessUnit());
        Integer escONotify = tmSetup.getEscNotify();
        Date date = null;
        if(gSkillsToEmp.getDateExtended() != null) {
            date = gSkillsToEmp.getDateExtended();
        } else if(gSkillsToEmp.getDateSkillExpires() != null) {
            date = gSkillsToEmp.getDateSkillExpires();
        }
        if (escONotify != null && escONotify != 0) {
            if (date != null) {
                Date dateEscalationDue = nextDateInRange.calculateNextDate(date, escONotify.intValue(), gSkillsToEmp.getBusinessUnit());
                gSkillsToEmp.setNextEscDate(dateEscalationDue);
            }
            gSkillsToEmp.setLastEscLoginid(null);
        }
    }
}
