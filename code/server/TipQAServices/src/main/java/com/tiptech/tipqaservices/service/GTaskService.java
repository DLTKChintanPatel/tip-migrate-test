// LINT_TAG 86CB9925CDB94D0C47CB6B4C48EA7B32028C5E2C20886D6B3A29261E0041C4ED
//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.GTaskDAO;
import com.tiptech.tipqadatamodel.domain.GTaskPlan;
import com.tiptech.tipqadatamodel.domain.GTaskPlanTemplateLower;
import com.tiptech.tipqadatamodel.domain.GTaskPlanTemplateUpper;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import com.tiptech.tipqaservices.dto.GTaskBaseDTO;
import com.tiptech.tipqaservices.dto.GTaskLoadRequestDTO;
import com.tiptech.tipqaservices.dto.GTaskLoadResponseDTO;
import com.tiptech.tipqaservices.dto.GTaskPlanDTO;
import com.tiptech.tipqaservices.dto.GTaskPlanListDTO;
import com.tiptech.tipqaservices.dto.GTaskPlanTemplateResponseDTO;
import com.tiptech.tipqaservices.dto.GTaskPlanUpdateDTO;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.List;
import static java.util.Objects.isNull;
import java.util.logging.Level;
import java.util.logging.Logger;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

@Service(value = "GTaskService")
@Scope("singleton")
public class GTaskService {

    @Autowired
    private GTaskDAO gTaskDAO;
        
    @Autowired
    DateUtils dateUtils;
    
    @Autowired
    MemoService memoService;
    
    @Autowired
    EmailService emailService;
    
    @Autowired
    BusinessUnitService businessUnitService;
    
    @Autowired
    NonconformanceService nonconformanceService;
    
    public GTaskLoadResponseDTO loadGTask(GTaskLoadRequestDTO request) throws Exception{
        GTaskLoadResponseDTO response = new GTaskLoadResponseDTO();
        String businessUnit = request.getBusinessUnit();
        List<String> businessUnits = null;
        String loginId = request.getLoginId();
        Long sn = request.getSn();
        String moduleType = request.getModuleType();
        //DAO expects null, not empty strings.
        if ("".equals(businessUnit)) {businessUnit = null;}
        if (businessUnit != null) {
            businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        }

        if ("".equals(loginId)) {loginId = null;}
        response.setTaskPlanData(gTaskDAO.getGTaskPlansFromDb(businessUnits, sn, moduleType));

        response.setApprovalGroups(gTaskDAO.getUsersApprGrps(businessUnit, loginId));
        return response;
    }
    
//    public NonconformanceTaskSaveResponseDTO saveNonconformanceTask(NonconformanceTaskSaveRequestDTO request) throws Exception{
//        NonconformanceTaskSaveResponseDTO response = new NonconformanceTaskSaveResponseDTO();
//        Long tpsn = request.getTpsn();
//        Long gsn = request.getGsn();
//        Long getGTaskPlanPk = request.getGTaskPlanPk();
//        String businessUnit = request.getBusinessUnit();
//        String resultsText = request.getResultsText();
//        Boolean updateDateCompleted = request.getUpdateDateCompleted();
//        Boolean modifyDateCompleted = request.getModifyDateCompleted();
//        Boolean updateDateInspected = request.getUpdateDateInspected();
//        Boolean modifyDateInspected = request.getModifyDateInspected();
//        String isTaskResultTextRevised = request.getIsTaskResultTextRevised();
//        String taskComplete = request.getTaskComplete();
//        String completedBy = request.getCompletedBy();
//        String inspectComplete = request.getInspectComplete();
//        String inspectedBy = request.getInspectedBy();
//        //TODO: check for null/empty values and set to known value.
//        Long resultMtsn = 0L;
//        if ("T".equals(isTaskResultTextRevised)){
//            resultMtsn = memosDAO.updateMemo("NC", resultsText, businessUnit, gsn);
//        }
//        Long attachGrpResult = request.getAttachGrpResult();
//        int recordsUpdated = gTaskDAO.updateTaskPlan(getGTaskPlanPk, isTaskResultTextRevised, taskComplete, completedBy, inspectComplete, inspectedBy, userInfo.getLoginId(), updateDateCompleted, updateDateInspected, resultMtsn, attachGrpResult, modifyDateCompleted, modifyDateInspected);
//        if (recordsUpdated < 1){
//            response.setMessage("There was an error updating the task plan records.");
//            return response;
//        }
//        response.setTpsn(tpsn);
//        response.setResultMtsn(resultMtsn);
//        response.setDateCompleted(gTaskDAO.getDateCompleted(getGTaskPlanPk));
//        response.setDateInspected(gTaskDAO.getDateInspected(getGTaskPlanPk));
//        return response;
//    }
    
    public GTaskPlanListDTO insertOrUpdateGTaskPlan(GTaskPlanUpdateDTO request)throws Exception {
        GTaskPlanListDTO response = new GTaskPlanListDTO();
        List<GTaskPlanDTO> responseList = new ArrayList<>();
        List<GTaskPlanDTO> gTaskPlans = request.getGTaskPlans();
        List<String> businessUnitList = new ArrayList<>();
        businessUnitList.add(request.getBusinessUnit());
        List<GTaskPlan> gTaskPlansFromDb = gTaskDAO.getGTaskPlansFromDb(businessUnitList, request.getSn(), request.getModuleType());
                
        if(!isNull(gTaskPlansFromDb)){
            for(int j =0; j<gTaskPlansFromDb.size(); j++){
                boolean found = false;
                for(int i = 0; i < gTaskPlans.size() && !found && gTaskPlans.get(i).getTpsn() != 0; i++) {
                    found = (gTaskPlans.get(i).getTpsn() == gTaskPlansFromDb.get(j).getTpsn());
                    if(found){
                        gTaskPlans.get(i).setIsExistInDb(true);
                        gTaskPlans.get(i).setIndex(j);
                    }
                }
                if (!found) {
                    try {
                        gTaskDAO.deleteGTaskPlan(gTaskPlansFromDb.get(j));
                    } catch (Exception ex) {
                        Logger.getLogger(GTaskService.class.getName()).log(Level.SEVERE, null, ex);
                    }
                }
            }
        }
        
        if(gTaskPlans != null) {
            for (GTaskPlanDTO gTaskPlanDTO : gTaskPlans) {
                boolean isNew = !gTaskPlanDTO.isIsExistInDb();
                boolean canSave = false;
                GTaskPlan gTaskPlan = new GTaskPlan();

                if (isNew) {
                    canSave = true;
                    gTaskPlanDTO.setRevision(1);
                    updateTaskPlan(gTaskPlanDTO, gTaskPlan, request, isNew);
//                updateTaskPlan(gTaskPlanDTO, gTaskPlan, request, gTypeHist, isNew, gRecord);
                    this.updateGTaskPlanMemoText(gTaskPlanDTO);
                    BeanUtils.copyProperties(gTaskPlanDTO, gTaskPlan);
                } else {
                    GTaskPlan gTaskPlanOrig = gTaskPlansFromDb.get(gTaskPlanDTO.getIndex());
                    BeanUtils.copyProperties(gTaskPlanOrig, gTaskPlan);
                    String[] excludedProperties = {"gTaskPlanPk", "nextEscDate", "dateModified", "dateCompleted", "dateInspected", "isTaskResultTextRevised", "isTaskPlanTextRevised", "revision"};
                    updateTaskPlan(gTaskPlanDTO, gTaskPlanOrig, request, isNew);
//                updateTaskPlan(gTaskPlanDTO, gTaskPlanOrig, request, gTypeHist, isNew, gRecord);
                    updateGTaskPlanMemoText(gTaskPlanDTO);
                    BeanUtils.copyProperties(gTaskPlanDTO, gTaskPlan);
//                gTaskPlan.setGTaskPlanPk(gTaskPlanOrig.getGTaskPlanPk());
                    canSave = (PropertyHelper.isModified(gTaskPlanOrig, gTaskPlan, false, excludedProperties)
                            || ("T".equalsIgnoreCase(gTaskPlanDTO.getIsTaskResultTextRevised()))
                            || ("T".equalsIgnoreCase(gTaskPlanDTO.getIsTaskPlanTextRevised())));
                    gTaskPlan.setRevision(canSave ? gTaskPlanOrig.getRevision() + 1 : gTaskPlanOrig.getRevision());
                }
                if (canSave) {
                    gTaskPlan.setWhoModified(request.getLoginId());
                    gTaskPlan.setDateModified(dateUtils.getCurrentDBDate());
                    gTaskDAO.saveGTaskPlan(gTaskPlan);
                }
                BeanUtils.copyProperties(gTaskPlan, gTaskPlanDTO);
                responseList.add(gTaskPlanDTO);

//            if (!haveWhoResp && "WCL".equals(ncRecord.getGStatus())) {
//                if ("t".equals(gTaskPlanDTO.getTaskPlanType().toLowerCase()) && !"T".equals(gTaskPlanDTO.getTaskComplete())) {
//                    newWhoResp = gTaskPlanDTO.getAssignTo();
//                    haveWhoResp = true;
//                } else if ("i".equals(gTaskPlanDTO.getTaskPlanType().toLowerCase()) && !"T".equals(gTaskPlanDTO.getInspectComplete())) {
//                    newWhoResp = gTaskPlanDTO.getAssignTo();
//                    haveWhoResp = true;                    
//                } else if ("b".equals(gTaskPlanDTO.getTaskPlanType().toLowerCase()) && (!"T".equals(gTaskPlanDTO.getInspectComplete()) || !"T".equals(gTaskPlanDTO.getTaskComplete()))) {
//                    newWhoResp = gTaskPlanDTO.getAssignTo();
//                    haveWhoResp = true;                       
//                }
//            }
            }
        }
        
        response.setGTaskPlans(responseList);
//        Nonconform updatedGRecord = performActionBasedOnSetup(ncRecord, gTypeHist, newWhoResp);
//        response.setGRecord(updatedGRecord);
        return response;
    }
    
//    private void setNextEscalationDate(GTaskPlanDTO gTaskPlan, GTypeHist gTypeHist, String businessUnit) throws SQLException{
//        if(ncTypeHist.getTaskEscNotify()!= null && gTypeHist.getTaskEscNotify() > 0){
//            Date baseDate = null;
//            if(!isNull(gTaskPlan.getDateExtended())){
//                baseDate = gTaskPlan.getDateExtended();
//            }
//            else if(!isNull(gTaskPlan.getDateActionDue())){
//                baseDate = gTaskPlan.getDateActionDue();
//            }
//            else{
//                baseDate = dateUtils.getCurrentDBDate();
//            }
//            if(!isNull(baseDate)){
//                gTaskPlan.setNextEscDate(nextDateInRange.calculateNextDate(baseDate, gTypeHist.getTaskEscNotify(), businessUnit));
//                gTaskPlan.setLastEscLoginid("");
//            }
//        } else {
//            gTaskPlan.setNextEscDate(null);
//            gTaskPlan.setLastEscLoginid("");
//        }
//    }
    
//    private Nonconform performActionBasedOnSetup(Nonconform gRecord, GTypeHist gTypeHist, String whoResp) throws Exception{
//        // rjw 5/2/18: Changes here need to be reviewed for changes also in
//        //  nonconformanceService.processGToCLS
//        Nonconform gResponse = null;
//        if(nonconformanceService.hastaskPlan(ncRecord, gTypeHist)){
//            if(nonconformanceService.isTaskPlansCompleted(ncRecord)){
//                if(ncTypeHist.getAssignAuthorAfterTaskplan().equals("T")){
//                    gRecord.setGWhoResp(ncRecord.getGInspector());
//                }
//                
//                if(ncTypeHist.getAutoCloseAfterTaskPlan().equals("T")){
//                    if (nonconformanceService.isPventClsWOpenCaOk(ncRecord, gTypeHist) && nonconformanceService.isPhysicalAccountabilityOk(ncRecord, gTypeHist)) {
//                            nonconformanceService.insertDataInIntermediateStatses(ncRecord, true);
//                        gRecord.setGStatus("CLS");
//                        gRecord.setGDateCls(dateUtils.getCurrentDBDate());
//                        gResponse = nonconformanceService.updateG(ncRecord, null, false);                        
//                    }
//// rjw 5/22/2018: This makes no sense, believe it was an issue when we merged all servers
////  Why would we process to closed if autoprocess isn't enabled?
////                }else{
////                        nonconformanceService.insertDataInIntermediateStatses(ncRecord, true);
////                        gRecord.setGStatus("CLS");
////                        gRecord.setGDateCls(dateUtils.getCurrentDBDate());
////                        gResponse = nonconformanceService.updateG(ncRecord, null, false);
////                    }
//                }
////                else{
////                    if(ncTypeHist.getAssignAuthorAfterTaskplan().equals("T")){
////                        gResponse = nonconformanceService.updateG(ncRecord, null, false);
////                    }
////                }
//            }
////            else if (!isNullorEmpty(whoResp)) {
////                gRecord.setGWhoResp(whoResp);
////                gResponse = nonconformanceService.updateG(ncRecord, null, true);                
////            }
//        }
//        
//        if(isNull(ncResponse)){
//            return gRecord;
//        }else{
//            return gResponse;
//        }
//    }
    
    private void updateGTaskPlanMemoText(GTaskPlanDTO taskPlan) {
        if(taskPlan.getIsTaskPlanTextRevised().equalsIgnoreCase("T")){
            taskPlan.setTaskPlanMtsn(memoService.saveMemo(taskPlan.getModuleType(), taskPlan.getBusinessUnit(), taskPlan.getTaskPlanText(), taskPlan.getTaskPlanMtsn()));  
        }
        if(taskPlan.getIsTaskResultTextRevised().equalsIgnoreCase("T")){
            taskPlan.setTaskResultMtsn(memoService.saveMemo(taskPlan.getModuleType(), taskPlan.getBusinessUnit(), taskPlan.getResultsText(), taskPlan.getTaskResultMtsn()));  
        }
    }
    
    private void updateTaskPlan(GTaskPlanDTO gTaskPlanDTO, GTaskPlan gTaskPlanOrig, GTaskPlanUpdateDTO request, boolean isNew) throws SQLException, Exception {
//    private void updateTaskPlan(GTaskPlanDTO gTaskPlanDTO, GTaskPlan gTaskPlanOrig, GTaskPlanUpdateDTO request, GTypeHist gTypeHist, boolean isNew, Nonconform gRecord) throws SQLException, Exception {
        
        if(isNew){}
        //Change in date extended
        if((!isNull(gTaskPlanDTO.getDateExtended()) && isNull(gTaskPlanOrig.getDateExtended())) || (( !isNull(gTaskPlanDTO.getDateExtended()) && !gTaskPlanDTO.getDateExtended().equals(gTaskPlanOrig.getDateExtended())))){
            gTaskPlanDTO.setExtendedBy(request.getLoginId());
//            setNextEscalationDate(gTaskPlanDTO, gTypeHist, request.getBusinessUnit());
        }else if(isNull(gTaskPlanDTO.getDateExtended())){
            gTaskPlanDTO.setExtendedBy(null);
        }
        
        //Chnage in date Action
        if((!isNull(gTaskPlanDTO.getDateActionDue()) && isNull(gTaskPlanOrig.getDateActionDue())) || (( !isNull(gTaskPlanDTO.getDateActionDue()) && !gTaskPlanDTO.getDateActionDue().equals(gTaskPlanOrig.getDateActionDue())))){
//            setNextEscalationDate(gTaskPlanDTO, gTypeHist, request.getBusinessUnit());
        }
        
        // Change in complete status cases
//        if(gTaskPlanDTO.getTaskPlanType().equalsIgnoreCase("B")){
//            if(gTaskPlanDTO.getTaskComplete().equals("T") && (isNew || gTaskPlanOrig.getTaskComplete().equals("F") )){
//                gTaskPlanDTO.setDateCompleted(dateUtils.getCurrentDBDate());
//                gTaskPlanDTO.setCompletedBy(request.getLoginId());
//            }
//            else if(gTaskPlanDTO.getTaskComplete().equals("F") && (isNew || gTaskPlanOrig.getTaskComplete().equals("T") )){
//                gTaskPlanDTO.setCompletedBy("");
//                if(!isNew){
////                    setNextEscalationDate(gTaskPlanDTO, gTypeHist, request.getBusinessUnit());
//                }
////                gTaskPlanDTO.setDateCompleted(null);
//            }
//            if(gTaskPlanDTO.getInspectComplete().equals("T") && (isNew || gTaskPlanOrig.getInspectComplete().equals("F") )){
//                gTaskPlanDTO.setDateInspected(dateUtils.getCurrentDBDate());
//                gTaskPlanDTO.setInspectedBy(request.getLoginId());
//            }else if(gTaskPlanDTO.getInspectComplete().equals("F") && (isNew || gTaskPlanOrig.getInspectComplete().equals("T"))){
//                gTaskPlanDTO.setInspectedBy("");
//                if(!isNew && gTaskPlanDTO.getNextEscDate() == null){
////                    setNextEscalationDate(gTaskPlanDTO, gTypeHist, request.getBusinessUnit());
//                }
////                gTaskPlanDTO.setDateInspected(null);
//            }
//            
//            if(!isNull(gTaskPlanDTO.getDateCompleted()) && !isNull(gTaskPlanDTO.getDateInspected())){
//                gTaskPlanDTO.setLastEscLoginid("");
//                gTaskPlanDTO.setNextEscDate(null);
//            }
//        }else if(gTaskPlanDTO.getTaskPlanType().equalsIgnoreCase("T") ){
//            if(gTaskPlanDTO.getTaskComplete().equals("T") && (isNew || gTaskPlanOrig.getTaskComplete().equals("F"))){
//                gTaskPlanDTO.setDateCompleted(dateUtils.getCurrentDBDate());
//                gTaskPlanDTO.setCompletedBy(request.getLoginId());
//                gTaskPlanDTO.setLastEscLoginid("");
//                gTaskPlanDTO.setNextEscDate(null);
//            }else if(gTaskPlanDTO.getTaskComplete().equals("F") && (isNew || gTaskPlanOrig.getTaskComplete().equals("T"))){
//                gTaskPlanDTO.setCompletedBy("");
////                setNextEscalationDate(gTaskPlanDTO, gTypeHist, request.getBusinessUnit());
//            }
//        }
//        else if(gTaskPlanDTO.getTaskPlanType().equalsIgnoreCase("I")){
//            if(gTaskPlanDTO.getInspectComplete().equals("T") && (isNew || gTaskPlanOrig.getInspectComplete().equals("F"))){
//                gTaskPlanDTO.setDateInspected(dateUtils.getCurrentDBDate());
//                gTaskPlanDTO.setInspectedBy(request.getLoginId());
//                gTaskPlanDTO.setLastEscLoginid("");
//                gTaskPlanDTO.setNextEscDate(null);
//            }else if(gTaskPlanDTO.getInspectComplete().equals("F") && (isNew || gTaskPlanOrig.getInspectComplete().equals("T"))){
//                gTaskPlanDTO.setInspectedBy("");
////                setNextEscalationDate(gTaskPlanDTO, gTypeHist, request.getBusinessUnit());
//            }
//        }
        
        //Set last escalation id on assignedTo field change
        if(((gTaskPlanDTO.getAssignTo() != null && gTaskPlanOrig.getAssignTo() !=null) && !gTaskPlanDTO.getAssignTo().equals(gTaskPlanOrig.getAssignTo())) || (gTaskPlanDTO.getAssignTo() != null && isNullorEmpty(gTaskPlanOrig.getAssignTo()))){
//            setNextEscalationDate(gTaskPlanDTO, gTypeHist, request.getBusinessUnit());
//            if(ncTypeHist.getSendTaskEmailAssigned().equals("T") && ((ncTypeHist.getStatusForTaskEmail().equals("P") && !ncRecord.getGStatus().equals("WCL") && !ncRecord.getGStatus().equals("WA")) || (ncTypeHist.getStatusForTaskEmail().equals("W") && gRecord.getGStatus().equals("WCL")))){
//                createGTaskPlanEmail(ncRecord, gTaskPlanDTO);
//            }
        }
        //Clear escalation fields on clear of assigned to field
        if(isNullorEmpty(gTaskPlanDTO.getAssignTo()) && !isNullorEmpty(gTaskPlanOrig.getAssignTo())){
            gTaskPlanDTO.setDateActionDue(null);
            gTaskPlanDTO.setDateExtended(null);
            gTaskPlanDTO.setExtendedBy("");
//            gTaskPlanDTO.setLastEscLoginid("");
//            gTaskPlanDTO.setNextEscDate(null); 
        }
        
        
//        //Fill in action due date if null
//        if(gTaskPlanDTO.getDateActionDue() == null && request.getEscNotifyWfl() != null){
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
    
//    private void createGTaskPlanEmail(Nonconform aNonconformance, GTaskPlanDTO gTaskPlanDTO) throws Exception{
//        
//        emailService.createEmailRecord(null, aNonconformance.getGnumber(), "NC", aNonconformance.getGWhoResp(), aNonconformance.getGStatus(), 
//                                        userInfo.getLoginId(), aNonconformance.getBusinessUnit(), null, null, "", aNonconformance.getGsn(),
//                                        0, aNonconformance.getGQtyG(), null, null, gTaskPlanDTO.getDateActionDue(), false, false, "TASK_PLAN", gTaskPlanDTO.getTaskCode(), gTaskPlanDTO.getTaskDesc());
//                
//    }
    
    public List<GTaskPlanTemplateResponseDTO> getTaskPlanTemplate(GTaskBaseDTO request)throws Exception{       
        List<GTaskPlanTemplateUpper> gTaskPlanTemplateUpperList = gTaskDAO.getTaskPlanTemplate(request.getModuleType(), request.getBusinessUnit());
        List<GTaskPlanTemplateResponseDTO> response = new ArrayList();
        if (gTaskPlanTemplateUpperList.isEmpty()) {
            for (GTaskPlanTemplateUpper gTaskPlanTemplateUpper : gTaskPlanTemplateUpperList) {
                GTaskPlanTemplateResponseDTO temp = new GTaskPlanTemplateResponseDTO();
                List<GTaskPlanTemplateLower> taskPlanLowerList = gTaskDAO.getTaskPlanTemplateLower(gTaskPlanTemplateUpper.getTemplateULSN(), gTaskPlanTemplateUpper.getBusinessUnit());
                temp.setGTaskPlanTemplateUpper(gTaskPlanTemplateUpper);
                temp.setGTaskPlanTemplateLower(taskPlanLowerList);
                response.add(temp);
            }
        }
        return response;
    }
}
