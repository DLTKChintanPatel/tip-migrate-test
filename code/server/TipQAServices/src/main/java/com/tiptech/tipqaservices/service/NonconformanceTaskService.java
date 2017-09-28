//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.MemosDAO;
import com.tiptech.tipqadatamodel.dao.NonconformanceTaskDAO;
import com.tiptech.tipqadatamodel.domain.NcTaskPlan;
import com.tiptech.tipqadatamodel.domain.NcTaskPlanTemplateLower;
import com.tiptech.tipqadatamodel.domain.NcTaskPlanTemplateUpper;
import com.tiptech.tipqadatamodel.domain.NcTypeTaskPlanTemplate;
import com.tiptech.tipqadatamodel.dto.TaskPlanDataDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.NcBaseDTO;
import com.tiptech.tipqaservices.dto.NcTaskPlanDTO;
import com.tiptech.tipqaservices.dto.NcTaskPlanListDTO;
import com.tiptech.tipqaservices.dto.NcTaskPlanTemplateResponseDTO;
import com.tiptech.tipqaservices.dto.NcTaskPlanUpdateDTO;
import com.tiptech.tipqaservices.dto.NonconformanceTaskLoadRequestDTO;
import com.tiptech.tipqaservices.dto.NonconformanceTaskLoadResponseDTO;
import com.tiptech.tipqaservices.dto.NonconformanceTaskSaveRequestDTO;
import com.tiptech.tipqaservices.dto.NonconformanceTaskSaveResponseDTO;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import static java.util.Objects.isNull;
import java.util.logging.Level;
import java.util.logging.Logger;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

@Service(value = "NonconformanceTaskService")
@Scope("singleton")
public class NonconformanceTaskService {

    @Autowired
    private NonconformanceTaskDAO nonconformanceTaskDAO;
    
    @Autowired
    private MemosDAO memosDAO;
    
    @Autowired
    DateUtils dateUtils;
    
    @Autowired
    MemoService memoService;
    
    @Autowired
    BusinessUnitService businessUnitService;
    
    @Autowired
    private UserInfo userInfo;
    public NonconformanceTaskLoadResponseDTO loadNonconformanceTask(NonconformanceTaskLoadRequestDTO request) throws Exception{
        NonconformanceTaskLoadResponseDTO response = new NonconformanceTaskLoadResponseDTO();
        String businessUnit = request.getBusinessUnit();
        String masterBusinessUnit = request.getMasterBusinessUnit();
        String loginId = request.getLoginId();
        Long ncsn = request.getNcsn();
        String ncLetter = request.getNcLetter();
        //DAO expects null, not empty strings.
        if ("".equals(businessUnit)) businessUnit = null;
        if ("".equals(masterBusinessUnit)) masterBusinessUnit = null;
        if ("".equals(loginId)) loginId = null;
        if ("".equals(ncLetter)) ncLetter = null;
        response.setSkillLevels(nonconformanceTaskDAO.getLoginSkillLevels(businessUnit, loginId));
        if(StringHelper.isNullorEmpty(request.getFromSQM())){
            response.setTaskPlanData(nonconformanceTaskDAO.getTaskPlanData(businessUnit, masterBusinessUnit, ncsn, ncLetter, null));
        }
        else{
            List<String> buList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
            response.setTaskPlanData(nonconformanceTaskDAO.getTaskPlanDataForSQM(buList, ncsn, null, request.getNcLetterList()));
        }

        response.setApprovalGroups(nonconformanceTaskDAO.getUsersApprGrps(businessUnit, loginId));
        return response;
    }
    
    public NonconformanceTaskSaveResponseDTO saveNonconformanceTask(NonconformanceTaskSaveRequestDTO request) throws Exception{
        NonconformanceTaskSaveResponseDTO response = new NonconformanceTaskSaveResponseDTO();
        Long tpsn = request.getTpsn();
        Long ncsn = request.getNcsn();
        Long getNcTaskPlanPk = request.getNcTaskPlanPk();
        String businessUnit = request.getBusinessUnit();
        String resultsText = request.getResultsText();
        Boolean updateDateCompleted = request.getUpdateDateCompleted();
        Boolean modifyDateCompleted = request.getModifyDateCompleted();
        Boolean updateDateInspected = request.getUpdateDateInspected();
        Boolean modifyDateInspected = request.getModifyDateInspected();
        String isResultTextRevised = request.getIsResultTextRevised();
        String taskComplete = request.getTaskComplete();
        String completedBy = request.getCompletedBy();
        String inspectComplete = request.getInspectComplete();
        String inspectedBy = request.getInspectedBy();
        //TODO: check for null/empty values and set to known value.
        Long resultMtsn = 0L;
        if ("T".equals(isResultTextRevised)){
            resultMtsn = memosDAO.updateMemo("NC", resultsText, businessUnit, ncsn);
        }
        Long attachGrpResult = request.getAttachGrpResult();
        int recordsUpdated = nonconformanceTaskDAO.updateTaskPlan(getNcTaskPlanPk, isResultTextRevised, taskComplete, completedBy, inspectComplete, inspectedBy, userInfo.getLoginId(), updateDateCompleted, updateDateInspected, resultMtsn, attachGrpResult, modifyDateCompleted, modifyDateInspected);
        if (recordsUpdated < 1){
            response.setMessage("There was an error updating the task plan records.");
            return response;
        }
        response.setTpsn(tpsn);
        response.setResultMtsn(resultMtsn);
        response.setDateCompleted(nonconformanceTaskDAO.getDateCompleted(getNcTaskPlanPk));
        response.setDateInspected(nonconformanceTaskDAO.getDateInspected(getNcTaskPlanPk));
        return response;
    }
    
    public NcTaskPlanListDTO insertOrUpdateNcTaskPlan(NcTaskPlanUpdateDTO request)throws Exception {
        NcTaskPlanListDTO response = new NcTaskPlanListDTO();
        List<NcTaskPlanDTO> responseList = new ArrayList<>();
        List<NcTaskPlanDTO> ncTaskPlans = request.getNcTaskPlans();
        List<NcTaskPlan> ncTaskPlansFromDb = nonconformanceTaskDAO.getNcTaskPlansFromDb(request.getBusinessUnit(), request.getNcsn(), request.getLetters());
                
        if(!isNull(ncTaskPlansFromDb)){
            for(int j =0; j<ncTaskPlansFromDb.size(); j++){
                boolean found = false;
                for(int i = 0; i < ncTaskPlans.size() && !found && ncTaskPlans.get(i).getTpsn() != 0; i++) {
                    found = (ncTaskPlans.get(i).getTpsn() == ncTaskPlansFromDb.get(j).getTpsn());
                    if(found){
                        ncTaskPlans.get(i).setIsExistInDb(true);
                        ncTaskPlans.get(i).setIndex(j);
                    }
                }
                if (!found) {
                    try {
                        nonconformanceTaskDAO.deleteNcTaskPlan(ncTaskPlansFromDb.get(j));
                    } catch (Exception ex) {
                        Logger.getLogger(CorrectiveActionService.class.getName()).log(Level.SEVERE, null, ex);
                    }
                }
            }
        }
        
        for(NcTaskPlanDTO ncTaskPlanDTO: ncTaskPlans){
            boolean isNew = !ncTaskPlanDTO.isIsExistInDb();
            boolean canSave = false;
            NcTaskPlan ncTaskPlan = new NcTaskPlan();

            if(isNew){
                canSave = true;
                ncTaskPlanDTO.setRevision(1);
                updateTaskPlan(ncTaskPlanDTO, ncTaskPlan, request, response);
                this.updateNcTaskPlanMemoText(ncTaskPlanDTO);
                BeanUtils.copyProperties(ncTaskPlanDTO, ncTaskPlan);
                ncTaskPlan.setLineNumber(0);
            }else{
                NcTaskPlan ncTaskPlanOrig = ncTaskPlansFromDb.get(ncTaskPlanDTO.getIndex());
                BeanUtils.copyProperties(ncTaskPlanOrig, ncTaskPlan);
                String[] excludedProperties = {"ncTaskPlanPk", "nextEscDate", "dateModified", "dateCompleted", "dateInspected", "dateActionDue","isResultTextRevised", "dateExtended","isTaskPlanTextRevised", "revision"};
                updateTaskPlan(ncTaskPlanDTO, ncTaskPlanOrig, request, response);
                this.updateNcTaskPlanMemoText(ncTaskPlanDTO);
                BeanUtils.copyProperties(ncTaskPlanDTO, ncTaskPlan);
                ncTaskPlan.setNcTaskPlanPk(ncTaskPlanOrig.getNcTaskPlanPk());
                canSave = (PropertyHelper.isModified(ncTaskPlanOrig, ncTaskPlan, false, excludedProperties) || 
                        ("T".equalsIgnoreCase(ncTaskPlanDTO.getIsResultTextRevised()))  ||
                        ("T".equalsIgnoreCase(ncTaskPlanDTO.getIsTaskPlanTextRevised())));
                ncTaskPlan.setRevision(canSave? ncTaskPlanOrig.getRevision() + 1 : ncTaskPlanOrig.getRevision());
            }
            if (canSave) {
                ncTaskPlan.setWhoModified(request.getLoginId());
                ncTaskPlan.setDateModified(dateUtils.getCurrentDBDate());
                if(ncTaskPlanDTO.getTaskPlanType().equalsIgnoreCase("B")){
                    if(ncTaskPlanDTO.getTaskComplete().equals("T")){
                        ncTaskPlan.setDateCompleted(dateUtils.getCurrentDBDate());
                    }else if(ncTaskPlanDTO.getInspectComplete().equals("I")){
                        ncTaskPlan.setDateInspected(dateUtils.getCurrentDBDate());
                    }
                }else if(ncTaskPlanDTO.getTaskPlanType().equalsIgnoreCase("T") && ncTaskPlanDTO.getTaskComplete().equals("T")){
                    ncTaskPlan.setDateCompleted(dateUtils.getCurrentDBDate());
                }
                else if(ncTaskPlanDTO.getTaskPlanType().equalsIgnoreCase("I") && ncTaskPlanDTO.getInspectComplete().equals("T")){
                    ncTaskPlan.setDateCompleted(dateUtils.getCurrentDBDate());
                }
                ncTaskPlan.setLineNumber(0);
                nonconformanceTaskDAO.saveNcTaskPlan(ncTaskPlan);
            }
            BeanUtils.copyProperties(ncTaskPlan, ncTaskPlanDTO);
            
            responseList.add(ncTaskPlanDTO);
            response.setNcTaskPlans(responseList);
        }
        return response;
    }
    
    private void updateNcTaskPlanMemoText(NcTaskPlanDTO taskPlan) {
        if(taskPlan.getIsTaskPlanTextRevised().equalsIgnoreCase("T")){
            taskPlan.setTaskPlanMtsn(memoService.saveMemo("NC", taskPlan.getBusinessUnit(), taskPlan.getTaskPlanText(), taskPlan.getTaskPlanMtsn()));  
        }
        if(taskPlan.getIsResultTextRevised().equalsIgnoreCase("T")){
            taskPlan.setResultMtsn(memoService.saveMemo("NC", taskPlan.getBusinessUnit(), taskPlan.getResultsText(), taskPlan.getResultMtsn()));  
        }
    }
    
    private void updateTaskPlan(NcTaskPlanDTO ncTaskPlanDTO, NcTaskPlan ncTaskPlanOrig, NcTaskPlanUpdateDTO request, NcTaskPlanListDTO response) throws SQLException {
        Date dateToday = dateUtils.getCurrentDBDate();
        //Clear last escalation id on assignedTo field change
        if((ncTaskPlanDTO.getAssignTo() != null && ncTaskPlanOrig.getAssignTo() !=null) && !ncTaskPlanDTO.getAssignTo().equals(ncTaskPlanOrig.getAssignTo())){
            ncTaskPlanDTO.setLastEscLoginid(null);
        }
        //Clear escalation fields on clear of assigned to field
        if(StringHelper.isNullorEmpty(ncTaskPlanDTO.getAssignTo()) && !StringHelper.isNullorEmpty(ncTaskPlanOrig.getAssignTo())){
            ncTaskPlanDTO.setLastEscLoginid(null);
            ncTaskPlanDTO.setNextEscDate(null); 
        }
        //Clear last escalation id on task completion
        if(ncTaskPlanDTO.isIsTaskCompleting()){
            ncTaskPlanDTO.setLastEscLoginid(null);
            ncTaskPlanDTO.setNextEscDate(null); 
            if("T".equals(request.getRestrictTaskCompletion())){
                response.setMessage("RESTRICT_TASK_PLAN_TO_ASSIGN_TO_LOGIN_ID");
                response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
            }else{
                ncTaskPlanDTO.setCompletedBy(request.getLoginId());
                ncTaskPlanDTO.setDateCompleted(dateToday);
            }
        }
//        //Fill in action due date if null
//        if(ncTaskPlanDTO.getDateActionDue() == null && request.getEscNotifyWfl() != null){
//            Date dateActionDue = nextDateInRange.getNextDateInRange(dateToday, request.getEscNotifyWfl(), caTaskPlanDTO.getBusinessUnit());
//            if (dateActionDue.compareTo(dateToday) == 0) {
//                dateActionDue = dateUtils.addDay(dateActionDue, request.getEscNotifyWfl());
//                caTaskPlanDTO.setDateActionDue(dateActionDue);
//            } else {
//                caTaskPlanDTO.setDateActionDue(dateActionDue);
//            }
//        }
//        //Clear copleted date and completed by field on reopening
//        if(caTaskPlanDTO.isIsTaskReopening()){
//            caTaskPlanDTO.setDateVerified(null);
//            caTaskPlanDTO.setVerifiedBy(null);
//            if(request.getEscNotifyWfl() != null && caTaskPlanDTO.getDateActionDue() != null && !StringHelper.isNullorEmpty(caTaskPlanDTO.getAssignTo())) {
//                Date indexDate = caTaskPlanDTO.getDateExtended()!= null? caTaskPlanDTO.getDateExtended():caTaskPlanDTO.getDateActionDue();
//                Date tempEscDate = nextDateInRange.getNextDateInRange(indexDate, request.getEscNotifyWfl(), caTaskPlanDTO.getBusinessUnit());
//                if (tempEscDate.compareTo(indexDate) == 0) {
//                    tempEscDate = dateUtils.addDay(tempEscDate, request.getEscNotifyWfl());
//                    caTaskPlanDTO.setNextEscDate(tempEscDate);
//                } else {
//                    caTaskPlanDTO.setNextEscDate(tempEscDate);
//                }
//            }
//        }
    }
    
    public List<NcTaskPlanTemplateResponseDTO> getTaskPlanTemplate(NcBaseDTO request)throws Exception{       
        List<NcTypeTaskPlanTemplate> ncTaskPlanTemplateList = nonconformanceTaskDAO.getTaskPlanTemplate(request.getNcType(), request.getBusinessUnit());
        List<NcTaskPlanTemplateResponseDTO> response = new ArrayList();
        if(ncTaskPlanTemplateList.size() > 0){    
            for(NcTypeTaskPlanTemplate ncTaskPlanTemplate : ncTaskPlanTemplateList){
                List<NcTaskPlanTemplateUpper> ncTaskPlanTemplateUpperList = nonconformanceTaskDAO.getTaskPlanTemplateUpper(ncTaskPlanTemplate.getTemplateName(),ncTaskPlanTemplate.getBusinessUnit());
                for(NcTaskPlanTemplateUpper ncTaskPlanTemplateUpper : ncTaskPlanTemplateUpperList){
                    NcTaskPlanTemplateResponseDTO temp = new NcTaskPlanTemplateResponseDTO();
                    List<NcTaskPlanTemplateLower> taskPlanLowerList = nonconformanceTaskDAO.getTaskPlanTemplateLower(ncTaskPlanTemplateUpper.getTemplateUlsn(),ncTaskPlanTemplateUpper.getBusinessUnit());
                    temp.setNcTaskPlanTemplateUpper(ncTaskPlanTemplateUpper);
                    temp.setNcTaskPlanTemplateLower(taskPlanLowerList);
                    response.add(temp);
                }               
            }
        }
        else{
            List<NcTaskPlanTemplateUpper> ncTaskPlanTemplateUpperList = nonconformanceTaskDAO.getTaskPlanTemplateUpper(null, request.getBusinessUnit());
            for (NcTaskPlanTemplateUpper ncTaskPlanTemplateUpper : ncTaskPlanTemplateUpperList) {
                NcTaskPlanTemplateResponseDTO temp = new NcTaskPlanTemplateResponseDTO();
                List<NcTaskPlanTemplateLower> taskPlanLowerList = nonconformanceTaskDAO.getTaskPlanTemplateLower(ncTaskPlanTemplateUpper.getTemplateUlsn(), ncTaskPlanTemplateUpper.getBusinessUnit());
                temp.setNcTaskPlanTemplateUpper(ncTaskPlanTemplateUpper);
                temp.setNcTaskPlanTemplateLower(taskPlanLowerList);
                response.add(temp);
            }           
        }
        return response;
    }
}
