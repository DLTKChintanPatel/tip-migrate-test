// LINT_TAG 4856FD5375EC98820707081D618BA4889B8391FBDC0988CB49FABFDB483105B0
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.GInspSkillLevelDAO;
import com.tiptech.tipqadatamodel.dao.TrainingManagementDAO;
import com.tiptech.tipqadatamodel.domain.GInspSkillLevel;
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
import com.tiptech.tipqaservices.dto.TmEscalationRequestDTO;
import com.tiptech.tipqaservices.dto.TmEscalationResponseDTO;
import com.tiptech.tipqaservices.dto.TmEscalationUpdateRequestDTO;
import java.sql.SQLException;
import java.util.ArrayList;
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
    private UserInfo userInfo;
    
    @Autowired
    private DateUtils dateUtils;
    
    public InspectionSkillLevelResponseDTO getInspSkillLevelQueryResult(InspSkillLevelQueryRequestDTO req){
        InspectionSkillLevelResponseDTO response = new InspectionSkillLevelResponseDTO();
        List<String> buList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        List<GInspSkillLevel> skillLevelList =  inspSkillLevelDAO.getSkillLevelQueryResult(buList, req.getPreSkillLevel(), req.getSkillLevel(), req.getSkillDesc(), req.getAppliesToAm(), req.getAppliesToCa(), req.getAppliesToGt(), req.getAppliesToIp(), req.getAppliesToRi(), req.getAppliesToSn(), req.getAppliesToTm(), req.getAppliesToNc(), req.getrStatus());
        response.setgInspSkillLevel(skillLevelList);
        return response;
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
