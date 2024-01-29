//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.MemosDAO;
import com.tiptech.tipqadatamodel.dao.NonconformanceClosureDAO;
import com.tiptech.tipqadatamodel.dao.NonconformanceTaskDAO;
import com.tiptech.tipqadatamodel.dao.UtilDAO;
import com.tiptech.tipqadatamodel.domain.NcPwadmin;
import com.tiptech.tipqadatamodel.domain.NcTaskPlan;
import com.tiptech.tipqadatamodel.domain.NcTaskPlanHist;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqaservices.dto.NcPwadminRequestDTO;
import com.tiptech.tipqaservices.dto.NcPwadminResponseDTO;
import com.tiptech.tipqaservices.dto.NonconformanceTaskLoadRequestDTO;
import com.tiptech.tipqaservices.dto.NonconformanceTaskLoadResponseDTO;
import com.tiptech.tipqaservices.dto.NonconformanceTaskSaveRequestDTO;
import com.tiptech.tipqaservices.dto.NonconformanceTaskSaveResponseDTO;
import static com.tiptech.tipqaservices.util.DebugUtility.objToString;
import java.util.Date;
import static java.util.Objects.isNull;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service(value = "NonconformanceTaskService")
@Scope("singleton")
public class NonconformanceTaskService {

    @Autowired
    private MemosDAO memosDAO;
    
    @Autowired
    private NonconformanceClosureDAO nonconformanceClosureDAO;
    
    @Autowired
    private NonconformanceTaskDAO nonconformanceTaskDAO;
    
    @Autowired
    SessionFactory sessionFactory;
    
    @Autowired
    private UserInfo userInfo;
    
    @Autowired
    private UtilDAO utilDAO;
    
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
        Long ncLineNumber = request.getNcLineNumber();
        //DAO expects null, not empty strings.
        if ("".equals(businessUnit)) businessUnit = null;
        if ("".equals(masterBusinessUnit)) masterBusinessUnit = null;
        if ("".equals(loginId)) loginId = null;
        if ("".equals(ncLetter)) ncLetter = null;
        response.setSkillLevels(nonconformanceTaskDAO.getLoginSkillLevels(businessUnit, loginId));
        response.setTaskPlanData(nonconformanceTaskDAO.getTaskPlanData(businessUnit, masterBusinessUnit, ncsn, ncLetter, ncLineNumber));
        response.setApprovalGroups(nonconformanceTaskDAO.getUsersApprGrps(businessUnit, loginId));
        return response;
    }
    
    @Transactional
    public NonconformanceTaskSaveResponseDTO saveNonconformanceTask(NonconformanceTaskSaveRequestDTO req) throws Exception{
        if(isNull(req)){
            throw new IllegalArgumentException(objToString(req, NonconformanceTaskSaveRequestDTO.class));
        }
        NonconformanceTaskSaveResponseDTO response = new NonconformanceTaskSaveResponseDTO();
        
        Session session = sessionFactory.getCurrentSession();
        
        NcTaskPlan tp = nonconformanceTaskDAO.getNcTaskPlan(session, req.getTpsn(), req.getBusinessUnit());
        if (tp == null) {
            response.setMessage("There was an error updating the task plan record. Record not found.");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            return response;
        }
        
        tp.setRevision(tp.getRevision() + 1);
        tp.setWhoModified(userInfo.getLoginId());
        
        Long ncsn = req.getNcsn();
        if (tp.getNcsn() == 0 && ncsn != null && ncsn > 0 ) {
            tp.setNcsn(ncsn);
        }
        
        String resultsText = req.getResultsText();
        String isResultTextRevised = req.getIsResultTextRevised();
        if ("T".equals(isResultTextRevised)){
            if(isNull(ncsn)){
                throw new IllegalArgumentException(objToString(ncsn, Long.class));
            }
            long resultMtsn = memosDAO.updateMemo(session, "NC", resultsText, req.getBusinessUnit(), tp.getResultMtsn());
            tp.setResultMtsn(resultMtsn);
            tp.setIsResultTextRevised(isResultTextRevised);
        }
        
        tp.setTaskComplete(req.getTaskComplete());
        tp.setCompletedBy(req.getCompletedBy());
        tp.setInspectComplete(req.getInspectComplete());
        tp.setInspectedBy(req.getInspectedBy());
        
        Long attachGrpResult = req.getAttachGrpResult();
        if(isNull(attachGrpResult)){
            throw new IllegalArgumentException(objToString(attachGrpResult, Long.class));
        } 
        tp.setAttachGrpResult(attachGrpResult);
        
        String td = req.getTaskDesc();
        if (td != null) {
            td = td.trim();
        }
        tp.setTaskDesc(td);
        tp.setTaskSequence(req.getTaskSequence());
        tp.setAssignTo(req.getAssignTo());
        tp.setDateActionDue(req.getDateActionDue());
        
        Date now = utilDAO.getDBCurrentDate(session);
        
        if (req.getUpdateDateCompleted() && req.getModifyDateCompleted()) {
            tp.setDateCompleted(now);
        } else if (req.getModifyDateCompleted()) {
            tp.setDateCompleted(null);
        }
        
        if (req.getUpdateDateInspected() && req.getModifyDateInspected()) {
            tp.setDateInspected(now);
        } else if (req.getModifyDateInspected()) {
            tp.setDateInspected(null);
        }
        
        tp.setDateModified(now);
        
        NcTaskPlanHist hist = new NcTaskPlanHist();
        PropertyHelper.copyProperties(tp, hist);
        session.save(hist);
        
        response.setTpsn(tp.getTpsn());
        response.setResultMtsn(tp.getResultMtsn());
        response.setDateCompleted(tp.getDateCompleted());
        response.setDateInspected(tp.getDateInspected());
        
        return response;
    }
    
    public NcPwadminResponseDTO getNonconformancePwadmin(NcPwadminRequestDTO req) throws Exception {
        NcPwadminResponseDTO response = new NcPwadminResponseDTO();
        
        NcPwadmin pwAdminSecurity = nonconformanceClosureDAO.getPWAdminSecurity(req.getBusinessUnit(), req.getSecurityGroups());
        
        response.setNcPwadmin(pwAdminSecurity);
        
        return response;
    }
}
