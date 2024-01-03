// LINT_TAG 8794003D06FB51FEC4CEB8C066F08CC6CBDCF5051FD21061EEA84A7F8FA77054
//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.GCauseCodesDAO;
import com.tiptech.tipqadatamodel.dao.MemosDAO;
import com.tiptech.tipqadatamodel.dao.NcTypeDAO;
import com.tiptech.tipqadatamodel.dao.NonconformanceDAO;
import com.tiptech.tipqadatamodel.dao.NonconformanceTaskDAO;
import com.tiptech.tipqadatamodel.domain.GCauseCodes;
import com.tiptech.tipqadatamodel.domain.NcTaskPlan;
import com.tiptech.tipqadatamodel.domain.NcTaskPlanTemplateLower;
import com.tiptech.tipqadatamodel.domain.NcTaskPlanTemplateUpper;
import com.tiptech.tipqadatamodel.domain.NcTypeTaskPlanTemplate;
import com.tiptech.tipqadatamodel.domain.Nonconform;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.NcTypeHistDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqaservices.dto.DmWhereUsedDTO;
import com.tiptech.tipqaservices.dto.NCTypeTaskPLanTemplateRequestDTO;
import com.tiptech.tipqaservices.dto.NCTypeTaskPLanTemplateResponseDTO;
import com.tiptech.tipqaservices.dto.NcBaseDTO;
import com.tiptech.tipqaservices.dto.NcProcessToNextStatusRequestDTO;
import com.tiptech.tipqaservices.dto.NcProcessToNextStatusResponseDTO;
import com.tiptech.tipqaservices.dto.NcTaskPlanDTO;
import com.tiptech.tipqaservices.dto.NcTaskPlanListDTO;
import com.tiptech.tipqaservices.dto.NcTaskPlanTemplateResponseDTO;
import com.tiptech.tipqaservices.dto.NcTaskPlanTemplatesDTO;
import com.tiptech.tipqaservices.dto.NcTaskPlanUpdateDTO;
import com.tiptech.tipqaservices.dto.NonconformanceTaskLoadRequestDTO;
import com.tiptech.tipqaservices.dto.NonconformanceTaskLoadResponseDTO;
import com.tiptech.tipqaservices.dto.NonconformanceTaskSaveRequestDTO;
import com.tiptech.tipqaservices.dto.NonconformanceTaskSaveResponseDTO;
import com.tiptech.tipqaservices.util.NextDateInRange;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.Date;
import java.util.List;
import java.util.logging.Level;
import java.util.logging.Logger;

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import static java.util.Objects.isNull;
import static java.util.stream.Collectors.groupingBy;

@Service(value = "NonconformanceTaskService")
@Scope("singleton")
public class NonconformanceTaskService {

    @Autowired
    private NonconformanceTaskDAO nonconformanceTaskDAO;
    
    @Autowired
    private NonconformanceDAO nonconformanceDAO;
    
    @Autowired
    private MemosDAO memosDAO;
    
    @Autowired
    private NcTypeDAO ncTypeDAO;
    
    @Autowired
    DateUtils dateUtils;
    
    @Autowired
    MemoService memoService;
    
    @Autowired
    BusinessUnitService businessUnitService;
    
    @Autowired
    NonconformanceService nonconformanceService;
    
    @Autowired
    private NextDateInRange nextDateInRange;
    
    @Autowired
    private UserInfo userInfo;
    
    @Autowired
    private GCauseCodesDAO gCauseCodesDAO;
    
    @Autowired
    private NotificationTemplateService notificationTemplateService;

    @Autowired
    private DMDocumentService dmDocumentService;
    
    public NonconformanceTaskLoadResponseDTO loadNonconformanceTask(NonconformanceTaskLoadRequestDTO request) throws Exception{
        NonconformanceTaskLoadResponseDTO response = new NonconformanceTaskLoadResponseDTO();
        String businessUnit = request.getBusinessUnit();
        List<String> businessUnits = null;
        String loginId = request.getLoginId();
        Long ncsn = request.getNcsn();
        String ncLetter = request.getNcLetter();
        //DAO expects null, not empty strings.
        if ("".equals(businessUnit)) {businessUnit = null;}
        if (businessUnit != null) {
            businessUnits = businessUnitService.getChildParentBusinessUnitList(request.getBusinessUnit());
        }

        if ("".equals(loginId)) {loginId = null;}
        if ("".equals(ncLetter)) {ncLetter = null;}
        response.setSkillLevels(nonconformanceTaskDAO.getLoginSkillLevels(businessUnit, loginId));
        if(isNullorEmpty(request.getFromSQM())){
            response.setTaskPlanData(nonconformanceTaskDAO.getTaskPlanData(businessUnits, ncsn, ncLetter, null));
        }
        else{
            response.setTaskPlanData(nonconformanceTaskDAO.getTaskPlanDataForSQM(businessUnits, ncsn, null, request.getNcLetterList(), request.getLineNumber()));
        }

        response.setApprovalGroups(nonconformanceTaskDAO.getUsersApprGrps(businessUnit, loginId));
        return response;
    }
    
    public NonconformanceTaskSaveResponseDTO saveNonconformanceTask(NonconformanceTaskSaveRequestDTO request) throws Exception{
        NonconformanceTaskSaveResponseDTO response = new NonconformanceTaskSaveResponseDTO();
        Long tpsn = request.getTpsn();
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
            resultMtsn = memosDAO.updateMemo("NC", resultsText, businessUnit, 0L);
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
        Nonconform ncRecord = nonconformanceDAO.getNonconformance(request.getNcsn(), request.getBusinessUnit());
        NcTypeHistDTO ncTypeHistObj = ncTypeDAO.getNcTypeHistForBu(ncRecord.getNcType(), ncRecord.getNcTypeRev(), ncRecord.getBusinessUnit());
        List<NcTaskPlan> ncTaskPlansFromDb = nonconformanceTaskDAO.getNcTaskPlansFromDb(request.getBusinessUnit(), request.getNcsn(), request.getLetters(), request.getLineNumbers());
        boolean haveWhoResp = false;
        String newWhoResp = "";
                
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
                        NcTaskPlan taskToDelete = ncTaskPlansFromDb.get(j);
                        nonconformanceTaskDAO.deleteNcTaskPlan(taskToDelete);
                        List<DmWhereUsedDTO> dmWhereUsedDTOList = new ArrayList<>();
                        dmWhereUsedDTOList.add(new DmWhereUsedDTO(taskToDelete.getAttachGrpTaskPlan(), "NC",
                                taskToDelete.getBusinessUnit(), null, true));
                        dmWhereUsedDTOList.add(new DmWhereUsedDTO(taskToDelete.getAttachGrpResult(), "NC",
                                taskToDelete.getBusinessUnit(), null, true));
                        dmDocumentService.deleteOrReactivateDmWhereUsedList(dmWhereUsedDTOList);
                    } catch (Exception ex) {
                        Logger.getLogger(NonconformanceTaskService.class.getName()).log(Level.SEVERE, null, ex);
                    }
                }
            }
        }
        boolean priorTaskCompleted = false;
        List<NcTaskPlanDTO> selectedTaskPlansForPriorTaskCompleteEmail = new ArrayList<>();
        List<NcTaskPlan> selectedTaskPlansForAssignedEmail = new ArrayList<>();
        ncTaskPlans.sort(Comparator.comparing(NcTaskPlanDTO::getTaskSequence));
        
        for(NcTaskPlanDTO ncTaskPlanDTO: ncTaskPlans){
            boolean isNew = !ncTaskPlanDTO.isIsExistInDb();
            boolean canSave = false;
            NcTaskPlan ncTaskPlan = new NcTaskPlan();
            //boolean assignedToNewUser = false;
            boolean taskPlanCompleted = false;
            if(isNew){
                canSave = true;
                ncTaskPlanDTO.setRevision(1);
                updateTaskPlan(ncTaskPlanDTO, ncTaskPlan, request, ncTypeHistObj, isNew, ncRecord);
                this.updateNcTaskPlanMemoText(ncTaskPlanDTO);
                BeanUtils.copyProperties(ncTaskPlanDTO, ncTaskPlan);
                //if(!isNullorEmpty(ncTaskPlanDTO.getAssignTo())) {
                //    assignedToNewUser = true;
                //}

                taskPlanCompleted = isTaskPlanCompleted(ncTaskPlanDTO);
            }else{
                NcTaskPlan ncTaskPlanOrig = ncTaskPlansFromDb.get(ncTaskPlanDTO.getIndex());
                BeanUtils.copyProperties(ncTaskPlanOrig, ncTaskPlan);
                String[] excludedProperties = {"ncTaskPlanPk", "nextEscDate", "dateModified", "dateCompleted", "dateInspected", "isResultTextRevised", "isTaskPlanTextRevised", "revision"};
                updateTaskPlan(ncTaskPlanDTO, ncTaskPlanOrig, request, ncTypeHistObj, isNew, ncRecord);
                updateNcTaskPlanMemoText(ncTaskPlanDTO);
                BeanUtils.copyProperties(ncTaskPlanDTO, ncTaskPlan);
                ncTaskPlan.setNcTaskPlanPk(ncTaskPlanOrig.getNcTaskPlanPk());
                canSave = (PropertyHelper.isModified(ncTaskPlanOrig, ncTaskPlan, false, excludedProperties) || 
                        ("T".equalsIgnoreCase(ncTaskPlanDTO.getIsResultTextRevised()))  ||
                        ("T".equalsIgnoreCase(ncTaskPlanDTO.getIsTaskPlanTextRevised())));
                ncTaskPlan.setRevision(canSave? ncTaskPlanOrig.getRevision() + 1 : ncTaskPlanOrig.getRevision());
                //if(( (ncTaskPlanDTO.getAssignTo() != null && ncTaskPlanOrig.getAssignTo() !=null)
                //        && !ncTaskPlanDTO.getAssignTo().equals(ncTaskPlanOrig.getAssignTo())
                //        ) ||
                //        (ncTaskPlanDTO.getAssignTo() != null && isNullorEmpty(ncTaskPlanOrig.getAssignTo()))){
                //    assignedToNewUser = true;
                //}

                if (isTaskPlanCompleted(ncTaskPlanDTO)) {
                    NcTaskPlanDTO ncTaskPlanDtoTmp = new NcTaskPlanDTO();
                    BeanUtils.copyProperties(ncTaskPlanOrig, ncTaskPlanDtoTmp);
                    ncTaskPlanDtoTmp.setTaskPlanType(ncTaskPlanDTO.getTaskPlanType());
                    taskPlanCompleted = !isTaskPlanCompleted(ncTaskPlanDtoTmp);
                }
            }

            //We need to send this notification regardless of saving
            boolean isSelectedForEmail = false;
            boolean sendEmailOnPriorTaskCompletion = "T".equals(ncTypeHistObj.getSendTaskEmailPrior()) && priorTaskCompleted && !isTaskPlanCompleted(ncTaskPlanDTO);
            
            //NC Type - Send Email When Previous Task in Sequence is Completed
            if(sendEmailOnPriorTaskCompletion && "P".equals(ncTypeHistObj.getStatusForTaskEmail()) && !"WCL".equals(ncRecord.getNcStatus())) {
                isSelectedForEmail = true;
            } else if (sendEmailOnPriorTaskCompletion && "W".equals(ncTypeHistObj.getStatusForTaskEmail()) && "WCL".equals(ncRecord.getNcStatus())) {
                isSelectedForEmail = true;
            }
            
            if (isSelectedForEmail && !isNullorEmpty(ncTaskPlanDTO.getAssignTo())) { 
                selectedTaskPlansForPriorTaskCompleteEmail.add(ncTaskPlanDTO);
            } 
            
            if (canSave) {
                ncTaskPlan.setWhoModified(request.getLoginId());
                ncTaskPlan.setDateModified(dateUtils.getCurrentUTCDate());
                nonconformanceTaskDAO.saveNcTaskPlan(ncTaskPlan);

                if("T".equals(ncTypeHistObj.getSendTaskEmailAssigned()) && !isNullorEmpty(ncTaskPlan.getAssignTo())) {
                    selectedTaskPlansForAssignedEmail.add(ncTaskPlan);
                }

                //We do not need to do this here since we are already doing it in updateTaskPlan
//                if("P".equals(ncTypeHistObj.getStatusForTaskEmail()) && !"WCL".equals(ncRecord.getNcStatus())) {
//                    if(assignedToNewUser && "T".equals(ncTypeHistObj.getSendTaskEmailAssigned())) {
//                        notificationTemplateService.writeEmailRecordForNc(ncRecord, ncTypeHistObj.getNotiTempltAssigned(), null, false, "", null);
//                    }
//                }
            }
            if (!(priorTaskCompleted && isNullorEmpty(ncTaskPlanDTO.getAssignTo()))) {
                priorTaskCompleted = taskPlanCompleted;
            }
            BeanUtils.copyProperties(ncTaskPlan, ncTaskPlanDTO);
            responseList.add(ncTaskPlanDTO);
            
            if (!haveWhoResp && "WCL".equals(ncRecord.getNcStatus()) && !isTaskPlanCompleted(ncTaskPlanDTO)) {
                newWhoResp = ncTaskPlanDTO.getAssignTo();
                haveWhoResp = true;
            }
        }

        initiateAssigneeEmailNotification(selectedTaskPlansForPriorTaskCompleteEmail, selectedTaskPlansForAssignedEmail, ncRecord, ncTypeHistObj);
        
        response.setNcTaskPlans(responseList);
        if (ncRecord != null) {
            ncRecord.setPhysicalAccountability("T".equals(ncTypeHistObj.getPhysicalAccountability()));
        }
        if (request.isPerformActionBasedOnSetup()) {
            List<String> errors = new ArrayList<>();
            Nonconform updatedNcRecord = performActionBasedOnSetup(ncRecord, ncTypeHistObj, newWhoResp, errors);
            if(errors.isEmpty()) {
                response.setNcRecord(updatedNcRecord);
            } else {
                response.setNcRecord(ncRecord);
                response.setMessage(errors.get(0));
            }
        } else {
            response.setNcRecord(ncRecord);
        }

        return response;
    }
    
    private boolean isTaskPlanCompleted(NcTaskPlanDTO ncTaskPlanDTO) {
        boolean isTaskPlanCompleted = false;
        if ("t".equalsIgnoreCase(ncTaskPlanDTO.getTaskPlanType()) && "T".equals(ncTaskPlanDTO.getTaskComplete())) {
            isTaskPlanCompleted = true;
        } else if ("i".equalsIgnoreCase(ncTaskPlanDTO.getTaskPlanType()) && "T".equals(ncTaskPlanDTO.getInspectComplete())) {
            isTaskPlanCompleted = true;
        } else if ("b".equalsIgnoreCase(ncTaskPlanDTO.getTaskPlanType()) && ("T".equals(ncTaskPlanDTO.getInspectComplete()) && "T".equals(ncTaskPlanDTO.getTaskComplete()))) {
            isTaskPlanCompleted = true;
        }
        
        return isTaskPlanCompleted;
    }

    private void initiateAssigneeEmailNotification(List<NcTaskPlanDTO> selectedTaskPlansForPriorTaskCompleteEmail, List<NcTaskPlan> selectedTaskPlansForAssignedEmail,
                                                   Nonconform ncRecord, NcTypeHistDTO ncTypeHistObj) {
        selectedTaskPlansForPriorTaskCompleteEmail.stream().collect(groupingBy(NcTaskPlanDTO::getAssignTo)).forEach((assignTo, ncTaskPlanGroup) -> {
            List<String> taskCodeList = new ArrayList<>();
            for (NcTaskPlanDTO ncTaskPlan : ncTaskPlanGroup) {
                taskCodeList.add(ncTaskPlan.getTaskCode());
            }
            notificationTemplateService.sendSingleTaskPlanEmailForNc(ncRecord, ncTypeHistObj.getNotiTempltTaskCompleted(), assignTo, taskCodeList);
        });

        selectedTaskPlansForAssignedEmail.stream().collect(groupingBy(NcTaskPlan::getAssignTo)).forEach((assignTo, ncTaskPlanGroup) -> {
            List<String> taskCodeList = new ArrayList<>();
            for (NcTaskPlan ncTaskPlan : ncTaskPlanGroup) {
                taskCodeList.add(ncTaskPlan.getTaskCode());
            }
            notificationTemplateService.sendSingleTaskPlanEmailForNc(ncRecord, ncTypeHistObj.getNotiTempltAssigned(), assignTo, taskCodeList);
        });
    }
    
    private void setNextEscalationDate(NcTaskPlanDTO ncTaskPlan, NcTypeHistDTO ncTypeHist, String businessUnit) throws SQLException{
        if(ncTypeHist.getTaskEscNotify()!= null && ncTypeHist.getTaskEscNotify() > 0){
            Date baseDate = null;
            if(!isNull(ncTaskPlan.getDateExtended())){
                baseDate = ncTaskPlan.getDateExtended();
            }
            else if(!isNull(ncTaskPlan.getDateActionDue())){
                baseDate = ncTaskPlan.getDateActionDue();
            }
            else{
                baseDate = dateUtils.getCurrentUTCDate();
            }
            if(!isNull(baseDate)){
                ncTaskPlan.setNextEscDate(nextDateInRange.calculateNextDate(baseDate, ncTypeHist.getTaskEscNotify(), businessUnit));
                ncTaskPlan.setLastEscLoginid("");
            }
        } else {
            ncTaskPlan.setNextEscDate(null);
            ncTaskPlan.setLastEscLoginid("");
        }
    }
    
    private Nonconform performActionBasedOnSetup(Nonconform ncRecord, NcTypeHistDTO ncTypeHist, String whoResp, List<String> errors) throws Exception{
        // rjw 5/2/18: Changes here need to be reviewed for changes also in
        //  nonconformanceService.processNcToCLS
        Nonconform ncResponse = null;
        if(nonconformanceService.hastaskPlan(ncRecord, ncTypeHist)){
            if(nonconformanceService.isTaskPlansCompleted(ncRecord, false)){
                if(ncTypeHist.getAssignAuthorAfterTaskplan().equals("T")){
                    ncRecord.setNcWhoResp(ncRecord.getNcInspector());
                }

                if(ncTypeHist.getAutoCloseAfterTaskPlan().equals("T") && ncRecord.getNcStatus().equals("WCL")){
                    BaseDTO validDispCode = new BaseDTO();
                    validDispCode = nonconformanceService.getNcValidateDispositionCodes(ncRecord.getNcsn(),ncRecord.getBusinessUnit(), false, null);
                    if(isNullorEmpty(validDispCode.getMessage())){
                        if (nonconformanceService.isPventClsWOpenCaOk(ncRecord, ncTypeHist) && nonconformanceService.isPhysicalAccountabilityOk(ncRecord, ncTypeHist)) {
                            List<String> businessUnitList = businessUnitService.getChildParentBusinessUnitList(ncRecord.getBusinessUnit());
                            List<GCauseCodes> ncCauseCodes = gCauseCodesDAO.getCauseCodesForNc(businessUnitList, ncTypeHist.getTypeCode(), ncTypeHist.getUseCcToTypeRel());
                            nonconformanceService.insertDataInIntermediateStatses(ncRecord, true, ncCauseCodes, ncTypeHist);
                            ncRecord.setNcStatus("CLS");
                            ncRecord.setNcDateCls(dateUtils.getCurrentUTCDate());
                            ncResponse = nonconformanceService.updateNc(ncRecord, null, false, "PROCESS", "", true, true);
                            // TODO: send email for NC Approved
                            this.performClosingRitualsForLinkedRecords(ncRecord, businessUnitList);
                        }
                    } else {
                        errors.add(validDispCode.getMessage());
                    }
// rjw 5/22/2018: This makes no sense, believe it was an issue when we merged all servers
//  Why would we process to closed if autoprocess isn't enabled?
//                }else{
//                        nonconformanceService.insertDataInIntermediateStatses(ncRecord, true);
//                        ncRecord.setNcStatus("CLS");
//                        ncRecord.setNcDateCls(dateUtils.getCurrentUTCDate());
//                        ncResponse = nonconformanceService.updateNc(ncRecord, null, false);
//                    }
                }else{
                    if(ncTypeHist.getAssignAuthorAfterTaskplan().equals("T")){
                        ncResponse = nonconformanceService.updateNc(ncRecord, null, false, "REASSIGN", "", true, false);
                    }
                }
            } else if (!isNullorEmpty(whoResp)) {
                ncRecord.setNcWhoResp(whoResp);
                ncResponse = nonconformanceService.updateNc(ncRecord, null, true, "REASSIGN", "", true, false);
            }
        }
        
        if(isNull(ncResponse)){
            return ncRecord;
        }else{
            return ncResponse;
        }
    }

    private void performClosingRitualsForLinkedRecords(Nonconform ncRecord, List<String> businessUnitList) throws Exception {
        NcProcessToNextStatusRequestDTO request = new NcProcessToNextStatusRequestDTO();
        NcProcessToNextStatusResponseDTO response = new NcProcessToNextStatusResponseDTO();
        this.nonconformanceService.performClosingRitualsForLinkedRecords(request, ncRecord, response, businessUnitList, false);
    }
    
    private void updateNcTaskPlanMemoText(NcTaskPlanDTO taskPlan) {
        if(taskPlan.getIsTaskPlanTextRevised().equalsIgnoreCase("T")){
            taskPlan.setTaskPlanMtsn(memoService.saveMemo("NC", taskPlan.getBusinessUnit(), taskPlan.getTaskPlanText(), 0L));  
        }
        if(taskPlan.getIsResultTextRevised().equalsIgnoreCase("T")){
            taskPlan.setResultMtsn(memoService.saveMemo("NC", taskPlan.getBusinessUnit(), taskPlan.getResultsText(),0L));  
        }
    }
    
    private void updateTaskPlan(NcTaskPlanDTO ncTaskPlanDTO, NcTaskPlan ncTaskPlanOrig, NcTaskPlanUpdateDTO request, NcTypeHistDTO ncTypeHist, boolean isNew, Nonconform ncRecord) throws SQLException, Exception {
        
        //Change in date extended
        if((!isNull(ncTaskPlanDTO.getDateExtended()) && isNull(ncTaskPlanOrig.getDateExtended())) || (( !isNull(ncTaskPlanDTO.getDateExtended()) && !ncTaskPlanDTO.getDateExtended().equals(ncTaskPlanOrig.getDateExtended())))){
            ncTaskPlanDTO.setExtendedBy(request.getLoginId());
            setNextEscalationDate(ncTaskPlanDTO, ncTypeHist, request.getBusinessUnit());
        }else if(isNull(ncTaskPlanDTO.getDateExtended())){
            ncTaskPlanDTO.setExtendedBy(null);
        }
        
        //Chnage in date Action
        if((!isNull(ncTaskPlanDTO.getDateActionDue()) && isNull(ncTaskPlanOrig.getDateActionDue())) || (( !isNull(ncTaskPlanDTO.getDateActionDue()) && !ncTaskPlanDTO.getDateActionDue().equals(ncTaskPlanOrig.getDateActionDue())))){
            setNextEscalationDate(ncTaskPlanDTO, ncTypeHist, request.getBusinessUnit());
        }
        
        // Change in complete status cases
        if(ncTaskPlanDTO.getTaskPlanType().equalsIgnoreCase("B")){
            if(ncTaskPlanDTO.getTaskComplete().equals("T") && (isNew || ncTaskPlanOrig.getTaskComplete().equals("F") )){
                ncTaskPlanDTO.setDateCompleted(dateUtils.getCurrentUTCDate());
                ncTaskPlanDTO.setCompletedBy(request.getLoginId());
            }
            else if(ncTaskPlanDTO.getTaskComplete().equals("F") && (isNew || ncTaskPlanOrig.getTaskComplete().equals("T") )){
                ncTaskPlanDTO.setCompletedBy("");
                if(!isNew){
                    setNextEscalationDate(ncTaskPlanDTO, ncTypeHist, request.getBusinessUnit());
                }
//                ncTaskPlanDTO.setDateCompleted(null);
            }
            if(ncTaskPlanDTO.getInspectComplete().equals("T") && (isNew || ncTaskPlanOrig.getInspectComplete().equals("F") )){
                ncTaskPlanDTO.setDateInspected(dateUtils.getCurrentUTCDate());
                ncTaskPlanDTO.setInspectedBy(request.getLoginId());
            }else if(ncTaskPlanDTO.getInspectComplete().equals("F") && (isNew || ncTaskPlanOrig.getInspectComplete().equals("T"))){
                ncTaskPlanDTO.setInspectedBy("");
                if(!isNew && ncTaskPlanDTO.getNextEscDate() == null){
                    setNextEscalationDate(ncTaskPlanDTO, ncTypeHist, request.getBusinessUnit());
                }
//                ncTaskPlanDTO.setDateInspected(null);
            }
            
            if(!isNull(ncTaskPlanDTO.getDateCompleted()) && !isNull(ncTaskPlanDTO.getDateInspected())){
                ncTaskPlanDTO.setLastEscLoginid("");
                ncTaskPlanDTO.setNextEscDate(null);
            }
        }else if(ncTaskPlanDTO.getTaskPlanType().equalsIgnoreCase("T") ){
            if(ncTaskPlanDTO.getTaskComplete().equals("T") && (isNew || ncTaskPlanOrig.getTaskComplete().equals("F"))){
                ncTaskPlanDTO.setDateCompleted(dateUtils.getCurrentUTCDate());
                ncTaskPlanDTO.setCompletedBy(request.getLoginId());
                ncTaskPlanDTO.setLastEscLoginid("");
                ncTaskPlanDTO.setNextEscDate(null);
            }else if(ncTaskPlanDTO.getTaskComplete().equals("F") && (isNew || ncTaskPlanOrig.getTaskComplete().equals("T"))){
                ncTaskPlanDTO.setCompletedBy("");
                setNextEscalationDate(ncTaskPlanDTO, ncTypeHist, request.getBusinessUnit());
            }
        }
        else if(ncTaskPlanDTO.getTaskPlanType().equalsIgnoreCase("I")){
            if(ncTaskPlanDTO.getInspectComplete().equals("T") && (isNew || ncTaskPlanOrig.getInspectComplete().equals("F"))){
                ncTaskPlanDTO.setDateInspected(dateUtils.getCurrentUTCDate());
                ncTaskPlanDTO.setInspectedBy(request.getLoginId());
                ncTaskPlanDTO.setLastEscLoginid("");
                ncTaskPlanDTO.setNextEscDate(null);
            }else if(ncTaskPlanDTO.getInspectComplete().equals("F") && (isNew || ncTaskPlanOrig.getInspectComplete().equals("T"))){
                ncTaskPlanDTO.setInspectedBy("");
                setNextEscalationDate(ncTaskPlanDTO, ncTypeHist, request.getBusinessUnit());
            }
        }
        
        //Set last escalation id on assignedTo field change
        if(((ncTaskPlanDTO.getAssignTo() != null && ncTaskPlanOrig.getAssignTo() !=null) && !ncTaskPlanDTO.getAssignTo().equals(ncTaskPlanOrig.getAssignTo())) || (ncTaskPlanDTO.getAssignTo() != null && isNullorEmpty(ncTaskPlanOrig.getAssignTo()))){
            setNextEscalationDate(ncTaskPlanDTO, ncTypeHist, request.getBusinessUnit());
            //NC Type - Send Email when Assigned
            if(ncTypeHist.getSendTaskEmailAssigned().equals("T") && ((ncTypeHist.getStatusForTaskEmail().equals("P") && !ncRecord.getNcStatus().equals("WCL") && !ncRecord.getNcStatus().equals("WA")) || (ncTypeHist.getStatusForTaskEmail().equals("W") && ncRecord.getNcStatus().equals("WCL")))){
                createNcTaskPlanEmail(ncRecord, ncTypeHist, ncTaskPlanDTO);
            }
        }
        //Clear escalation fields on clear of assigned to field
        if(isNullorEmpty(ncTaskPlanDTO.getAssignTo()) && !isNullorEmpty(ncTaskPlanOrig.getAssignTo())){
            ncTaskPlanDTO.setDateActionDue(null);
            ncTaskPlanDTO.setDateExtended(null);
            ncTaskPlanDTO.setExtendedBy("");
//            ncTaskPlanDTO.setLastEscLoginid("");
//            ncTaskPlanDTO.setNextEscDate(null); 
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
    
    private void createNcTaskPlanEmail(Nonconform aNonconformance, NcTypeHistDTO ncType, NcTaskPlanDTO ncTaskPlanDTO) throws Exception{
        
        notificationTemplateService.writeEmailRecordForNc(aNonconformance, ncType.getNotiTempltAssigned(), "", false, ncTaskPlanDTO.getAssignTo(), ncTaskPlanDTO.getLastEscLoginid(), false, false, false, null);
        
    }
    
    public NcTaskPlanTemplatesDTO getTaskPlanTemplate(NcBaseDTO request)throws Exception{
        NcTaskPlanTemplatesDTO responseObj = new NcTaskPlanTemplatesDTO();
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        List<NcTypeTaskPlanTemplate> ncTaskPlanTemplateList = nonconformanceTaskDAO.getTaskPlanTemplate(request.getNcType(), request.getDisposition(), businessUnits);
//       should only bring task plans which have a mapped relation on type and disposition.
//        if(ncTaskPlanTemplateList == null || ncTaskPlanTemplateList.size() == 0 ) {
//            ncTaskPlanTemplateList = nonconformanceTaskDAO.getTaskPlanTemplate(request.getNcType(), request.getBusinessUnit());
//            responseObj.setTypeTemplateRel(false);
//        }
        List<NcTaskPlanTemplateResponseDTO> response = new ArrayList<>();
        if(!ncTaskPlanTemplateList.isEmpty()){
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
            List<NcTaskPlanTemplateUpper> ncTaskPlanTemplateUpperList = nonconformanceTaskDAO.getTaskPlanTemplateUpper(null, businessUnits);
            for (NcTaskPlanTemplateUpper ncTaskPlanTemplateUpper : ncTaskPlanTemplateUpperList) {
                NcTaskPlanTemplateResponseDTO temp = new NcTaskPlanTemplateResponseDTO();
                List<NcTaskPlanTemplateLower> taskPlanLowerList = nonconformanceTaskDAO.getTaskPlanTemplateLower(ncTaskPlanTemplateUpper.getTemplateUlsn(), ncTaskPlanTemplateUpper.getBusinessUnit());
                temp.setNcTaskPlanTemplateUpper(ncTaskPlanTemplateUpper);
                temp.setNcTaskPlanTemplateLower(taskPlanLowerList);
                response.add(temp);
                responseObj.setTypeTemplateRel(false);
            }           
        }
        responseObj.setTaskPlanTemplates(response);
        return responseObj;
    }
    
    public List<NcTaskPlanTemplateResponseDTO> getTaskPlanTemplateList(BaseRequestDTO request)throws Exception{  
        List<NcTaskPlanTemplateResponseDTO> response = new ArrayList();
        List<NcTaskPlanTemplateUpper> ncTaskPlanTemplateUpperList = nonconformanceTaskDAO.getTaskPlanTemplateUpper(null, request.getBusinessUnit());
        for (NcTaskPlanTemplateUpper ncTaskPlanTemplateUpper : ncTaskPlanTemplateUpperList) {
            NcTaskPlanTemplateResponseDTO temp = new NcTaskPlanTemplateResponseDTO();
            List<NcTaskPlanTemplateLower> taskPlanLowerList = nonconformanceTaskDAO.getTaskPlanTemplateLower(ncTaskPlanTemplateUpper.getTemplateUlsn(), ncTaskPlanTemplateUpper.getBusinessUnit());
            temp.setNcTaskPlanTemplateUpper(ncTaskPlanTemplateUpper);
            temp.setNcTaskPlanTemplateLower(taskPlanLowerList);
            response.add(temp);
        }  
        return response;
    }
    public NCTypeTaskPLanTemplateResponseDTO getNCTypeTaskPlanTemplates(NCTypeTaskPLanTemplateRequestDTO req) {
        NCTypeTaskPLanTemplateResponseDTO response = new NCTypeTaskPLanTemplateResponseDTO();
        List<NcTypeTaskPlanTemplate> ncTaskPlanTemplateList = nonconformanceTaskDAO.getTaskPlanTemplate(req.getNcType(),req.getDispositionCodes(),req.getBusinessUnit());
        response.setNcTypeTaskPlanTemplates(ncTaskPlanTemplateList);
        return response;
    }
}
