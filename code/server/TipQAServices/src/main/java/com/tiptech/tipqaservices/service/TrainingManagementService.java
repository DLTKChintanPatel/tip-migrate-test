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
import com.tiptech.tipqadatamodel.dto.TmSchedulingDTO;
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
            PropertyHelper.copyProperties(tmClassScheduleDTO, tmTrainingClass, PropertyHelper.getNullPropertyNames(tmClassScheduleDTO));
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
                PropertyHelper.copyProperties(result, tmClassSchedule, PropertyHelper.getNullPropertyNames(result));
           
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
        PropertyHelper.copyProperties(tmClassScheduleDTO, request, PropertyHelper.getNullPropertyNames(tmClassScheduleDTO));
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
}
