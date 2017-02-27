//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.MemosDAO;
import com.tiptech.tipqadatamodel.dao.NonconformanceTaskDAO;
import com.tiptech.tipqaservices.dto.NonconformanceTaskLoadRequestDTO;
import com.tiptech.tipqaservices.dto.NonconformanceTaskLoadResponseDTO;
import com.tiptech.tipqaservices.dto.NonconformanceTaskSaveRequestDTO;
import com.tiptech.tipqaservices.dto.NonconformanceTaskSaveResponseDTO;
import static com.tiptech.tipqaservices.util.DebugUtility.objToString;
import static java.util.Objects.isNull;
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
    private UserInfo userInfo;
    public NonconformanceTaskLoadResponseDTO loadNonconformanceTask(NonconformanceTaskLoadRequestDTO request) throws Exception{
        if(isNull(request)){
            throw new IllegalArgumentException(objToString(request, NonconformanceTaskLoadRequestDTO.class));
        }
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
        response.setTaskPlanData(nonconformanceTaskDAO.getTaskPlanData(businessUnit, masterBusinessUnit, ncsn, ncLetter));
        response.setApprovalGroups(nonconformanceTaskDAO.getUsersApprGrps(businessUnit, loginId));
        return response;
    }
    
    public NonconformanceTaskSaveResponseDTO saveNonconformanceTask(NonconformanceTaskSaveRequestDTO request) throws Exception{
        if(isNull(request)){
            throw new IllegalArgumentException(objToString(request, NonconformanceTaskSaveRequestDTO.class));
        }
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
            if(isNull(ncsn)){
                throw new IllegalArgumentException(objToString(ncsn, Long.class));
            }
            resultMtsn = memosDAO.updateMemo("NC", resultsText, businessUnit, ncsn);
        }
        Long attachGrpResult = request.getAttachGrpResult();
        if(isNull(attachGrpResult)){
            throw new IllegalArgumentException(objToString(attachGrpResult, Long.class));
        }        
        int recordsUpdated = nonconformanceTaskDAO.updateTaskPlan(getNcTaskPlanPk, isResultTextRevised, taskComplete, completedBy, inspectComplete, inspectedBy, request.getLoginId(), updateDateCompleted, updateDateInspected, resultMtsn, attachGrpResult, modifyDateCompleted, modifyDateInspected);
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
}
