// LINT_TAG BB48BAF206C640F392CB165A9D7DFC641D80768038C54269E5F92E7B459EC7C0
//Matthew P. Menze, Saturn Systems - 2016
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.dao.CriteriaDAO;
import com.tiptech.tipqadatamodel.dao.CustomElementDAO;
import com.tiptech.tipqadatamodel.dao.GApprovalGroupsDAO;
import com.tiptech.tipqadatamodel.dao.GRouteCodeDAO;
import com.tiptech.tipqadatamodel.dao.ManufacturingPlanDAO;
import com.tiptech.tipqadatamodel.dao.OperationDAO;
import com.tiptech.tipqadatamodel.dao.SnSetupDAO;
import com.tiptech.tipqadatamodel.dao.SnSpecInstDAO;
import com.tiptech.tipqadatamodel.dao.WarehouseDAO;
import com.tiptech.tipqadatamodel.domain.GApprGroups;
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.GManufacturingChangeRecord;
import com.tiptech.tipqadatamodel.domain.GManufacturingPlan;
import com.tiptech.tipqadatamodel.domain.GOperation;
import com.tiptech.tipqadatamodel.domain.GOperationHist;
import com.tiptech.tipqadatamodel.domain.GOperationToSkill;
import com.tiptech.tipqadatamodel.domain.GOperationToSnDefect;
import com.tiptech.tipqadatamodel.domain.GRouteCode;
import com.tiptech.tipqadatamodel.domain.GRouteOperationSteps;
import com.tiptech.tipqadatamodel.domain.GUiCustomRecords;
import com.tiptech.tipqadatamodel.domain.IpOperationToCrit;
import com.tiptech.tipqadatamodel.domain.IpOperationToCritExt;
import com.tiptech.tipqadatamodel.domain.OpCritRequiredTools;
import com.tiptech.tipqadatamodel.domain.SnSpecInstructions;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.CopyOperationCodeRequestDTO;
import com.tiptech.tipqadatamodel.dto.ManufacturingPlanDTO;
import com.tiptech.tipqadatamodel.dto.OperationCodeQueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.OperationCodeQueryResponseDTO;
import com.tiptech.tipqadatamodel.dto.OperationCodeRequestDTO;
import com.tiptech.tipqadatamodel.dto.OperationCodeResponseDTO;
import com.tiptech.tipqadatamodel.dto.OperationCodeToCommonCriteriaResponseDTO;
import com.tiptech.tipqadatamodel.dto.OperationCodeToCommonCriteriaResponseListDTO;
import com.tiptech.tipqadatamodel.dto.OperationDefectRelationDTO;
import com.tiptech.tipqadatamodel.dto.OperationDefectRelationListResponseDTO;
import com.tiptech.tipqadatamodel.dto.OperationSkillAndDefectRelationRequestDTO;
import com.tiptech.tipqadatamodel.dto.OperationSkillRelationDTO;
import com.tiptech.tipqadatamodel.dto.OperationSkillRelationListResponseDTO;
import com.tiptech.tipqadatamodel.dto.OperationToCommonCriteriaListRequestDTO;
import com.tiptech.tipqadatamodel.dto.OperationToCommonCriteriaRequestDTO;
import com.tiptech.tipqadatamodel.dto.SnSetupDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqadatamodel.util.PropertyUtil;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.CloneOperationCodeRequestDTO;
import com.tiptech.tipqaservices.dto.CustomElementGetRequestDTO;
import com.tiptech.tipqaservices.dto.CustomElementGetResponseDTO;
import com.tiptech.tipqaservices.dto.OpCriteriaReqToolListRequestDTO;
import com.tiptech.tipqaservices.dto.OpCriteriaReqToolListResponseDTO;
import com.tiptech.tipqaservices.dto.OperationCodeAuditTrailRequestDTO;
import com.tiptech.tipqaservices.dto.OperationCodeAuditTrailResponseDTO;
import com.tiptech.tipqaservices.dto.ParentChileBuListResponseDTO;
import com.tiptech.tipqaservices.dto.SaveOperationCodeDataRequestDTO;
import com.tiptech.tipqaservices.dto.SaveOperationCodeResponseDTO;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import java.util.stream.Collectors;

import static java.util.Objects.isNull;

@Service(value = "OperationCodeService")
@Scope("singleton")
public class OperationCodeService {

    @Autowired
    private OperationDAO operationDAO;

    @Autowired
    private CriteriaDAO criteriaDAO;

    @Autowired
    private DateUtils dateUtils;

    @Autowired
    private UserInfo userInfo;

    @Autowired
    private BusinessUnitService businessUnitService;

    @Autowired
    private CustomDataCaptureService customDataCaptureService;

    @Autowired
    private ManufacturingPlanDAO manufacturingPlanDAO;

    @Autowired
    private ManufacturingPlanService manufacturingPlanService;

    @Autowired
    private SnSpecInstDAO snSpecInstDAO;

    @Autowired
    private GRouteCodeDAO gRouteCodeDAO;

    @Autowired
    private CustomElementDAO customElementDAO;

    @Autowired
    private GApprovalGroupsDAO gApprovalGroupsDAO;

    @Autowired
    private WarehouseDAO warehouseDAO;

    @Autowired
    private SnSetupDAO snSetupDAO;

    @Autowired
    private BusinessUnitDAO businessUnitDAO;


    public OperationCodeResponseDTO getOperationCode(String operationCode, String businessUnit) throws Exception{
        List<String> businessUnits = businessUnitService.getChildParentBusinessUnitList(businessUnit);

        GOperation operation = operationDAO.getOperation(operationCode, businessUnits);
        if(isNull(operation)){
            OperationCodeResponseDTO response = new OperationCodeResponseDTO();
            response.setMessage("INVALID_OPERATION_CODE");
            return response;
        }
        return new OperationCodeResponseDTO(operation);
    }

    public OperationCodeQueryResponseDTO getOperationCodeQueryResult(OperationCodeQueryRequestDTO request){
        OperationCodeQueryResponseDTO response = null;
        List<String> businessUnits;
        if(request.getQueryLbu()){
            businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        }else{
            businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        }
        response = operationDAO.getOperationCodeQueryResult(request, businessUnits);
        return response;
    }

    public OperationSkillRelationListResponseDTO getOperationSkillRelationListResult(OperationSkillAndDefectRelationRequestDTO request){
        OperationSkillRelationListResponseDTO response = null;
        List<String> businessUnits = businessUnitService.getChildParentBusinessUnitList(request.getBusinessUnit());
        response = operationDAO.getOperationSkillRelationList(request.getOperationCode(), request.getPlanNumber(), request.getPlanRevision(), businessUnits);
        return response;
    }

    public OperationDefectRelationListResponseDTO getOperationDefectRelationListResult(OperationSkillAndDefectRelationRequestDTO request){
        OperationDefectRelationListResponseDTO response = null;
        List<String> businessUnits = businessUnitService.getChildParentBusinessUnitList(request.getBusinessUnit());
        response = operationDAO.getOperationDefectRelationList(request.getOperationCode(), request.getPlanNumber(), request.getPlanRevision(), businessUnits);
        return response;
    }

    public OperationCodeAuditTrailResponseDTO getOperationCodeAuditTrail(OperationCodeAuditTrailRequestDTO request){
        OperationCodeAuditTrailResponseDTO response = new OperationCodeAuditTrailResponseDTO();
        List<GOperationHist> historyList = operationDAO.getOperationCodeAuditTrail(request.getOperationCode(), request.getPlanNumber(), request.getPlanRevision(), request.getBusinessUnit());
        response.setgOperationHistList(historyList);
        return response;
    }

    public SaveOperationCodeResponseDTO saveOrUpdateOperationCodeData(SaveOperationCodeDataRequestDTO request) throws SQLException, Exception{
        SaveOperationCodeResponseDTO response = new SaveOperationCodeResponseDTO();
        Date dateModified = dateUtils.getCurrentUTCDate();
        if(!isNull(request)){
            List<String> businessUnits = businessUnitService.getChildParentBusinessUnitList(request.getOperationRecord().getBusinessUnit());
            String approvalGroup = request.getOperationRecord().getApprovalGroup();
            if(!StringHelper.isNullorEmpty(approvalGroup)){
                GApprGroups gApprGroups = gApprovalGroupsDAO.getGApprovalGroups(businessUnits, approvalGroup);
                if(isNull(gApprGroups)) {
                    String msg = "INVALID_APPROVAL_GROUP" + "_WITNESS_APPROVAL_GROUP";
                    response.setMessage(msg);
                    return response;
                }
            }
            approvalGroup = request.getOperationRecord().getInspectApprovalGrp();
            if(!StringHelper.isNullorEmpty(approvalGroup)){
                GApprGroups gApprGroups = gApprovalGroupsDAO.getGApprovalGroups(businessUnits, approvalGroup);
                if(isNull(gApprGroups)) {
                    String msg = "INVALID_APPROVAL_GROUP" + "_INSPECTION_APPROVAL_GROUP";
                    response.setMessage(msg);
                    return response;
                }
            }
            if(request.isIsOperationCodeDetailUpdated()){
                ManufacturingPlanDTO existingManufacturingPlanDto = new ManufacturingPlanDTO();
                if(request.getOperationRecord().getPlanNumber() != 0){
                    existingManufacturingPlanDto = manufacturingPlanDAO.getLatestManufacturingPlan(request.getOperationRecord().getPlanNumber(), request.getOperationRecord().getBusinessUnit(), businessUnits);
                }
                if(isNull(existingManufacturingPlanDto)){
                    response.setMessage("INVALID_PLAN_NUMBER");
                }else {
                    GOperation fetchedOperationRecord = operationDAO.getOperation(request.getOperationRecord().getOperationCode(),
                                request.getOperationRecord().getPlanNumber(),
                                request.getOperationRecord().getPlanRevision(),
                                businessUnits);
                    if(!isNull(request.getOperationRecord().getGOperationPk()) && request.getOperationRecord().getGOperationPk() != 0 ){
                        OperationCodeQueryRequestDTO requestForOpeartionCodeExistInDb =  new OperationCodeQueryRequestDTO();
                        requestForOpeartionCodeExistInDb.setOperationCode(request.getOperationRecord().getOperationCode());

                        String[] excludedProperties = {"isAttachmentGrpTemplateRevised","attachmentGrpTemplate","dateModified"};
                        boolean canSave =  false;
                        canSave = (PropertyHelper.isModified(fetchedOperationRecord, request.getOperationRecord(), false, excludedProperties)
                                || ("T".equalsIgnoreCase(request.getOperationRecord().getIsAttachmentGrpTemplateRevised())));
                        if(canSave){
                            boolean hasActiveRouteCode = false;
                            String concatenatedRouteCode = "";
                            if(request.getOperationRecord().getRStatus().equals("I")) {
                                List<GRouteOperationSteps> routeOperationSteps = gRouteCodeDAO.getRouteOperationStepsByOperation(request.getOperationRecord().getOperationCode(),
                                        request.getOperationRecord().getPlanNumber(),
                                        request.getOperationRecord().getPlanRevision(),
                                        businessUnits);
                                if(routeOperationSteps != null && routeOperationSteps.size() > 0) {
                                    for(GRouteOperationSteps steps: routeOperationSteps) {
                                        GRouteCode routeCode = gRouteCodeDAO.getLatestRouteCode(steps.getRouteCode(),
                                                steps.getRouteNumber(),
                                                businessUnits,
                                                steps.getRoutingSequenceId(),
                                                request.getOperationRecord().getPlanNumber(),
                                                request.getOperationRecord().getPlanRevision(),
                                                steps.getRoutingRevision(),
                                                steps.getAlternate());
                                        if(routeCode != null &&
                                           "A".equals(routeCode.getRStatus()) &&
                                           steps.getAuditTrailRevision() == routeCode.getAuditTrailRevision()) {
                                            if(concatenatedRouteCode == ""){
                                                concatenatedRouteCode += steps.getRouteCode();
                                            } else {
                                                concatenatedRouteCode += ", "+ steps.getRouteCode();
                                            }
                                            hasActiveRouteCode = true;

                                        }
                                    }
                                }
                            }
                            if(hasActiveRouteCode) {
                                response.setConcatenatedRouteCode(concatenatedRouteCode);
                                response.setMessage("HAS_ACTIVE_ROUTE_CODE_WITH_OPERATION_WARNING");
                            } else {
                                long oldRevision = request.getOperationRecord().getRevision();
                                request.getOperationRecord().setRevision(request.getOperationRecord().getRevision() + 1);
                                request.getOperationRecord().setDateModified(dateModified);
                                request.getOperationRecord().setWhoModified(userInfo.getLoginId());
                                request.getOperationRecord().setPlanNumber(request.getOperationRecord().getPlanNumber());
                                // If plan number is null then we do not need to add plan revision
                                if(isNull(request.getOperationRecord().getPlanRevision()) && !isNull(request.getOperationRecord().getPlanNumber())){
                                    request.getOperationRecord().setPlanRevision(existingManufacturingPlanDto.getPlanRevision());
                                }
                                GManufacturingChangeRecord changeEvent = updateChangeEventForOperationCode(request.getOperationRecord());
                                if(!isNull(changeEvent)) {
                                    changeEvent.setDateModified(dateModified);
                                }

                                // Copy asset requirements from previous revision if not provided
                                List<OpCritRequiredTools> requiredToolsToSave = request.getRequiredToolsList();
                                if(requiredToolsToSave == null || requiredToolsToSave.isEmpty()) {
                                    // Get asset requirements from previous revision
                                    List<OpCritRequiredTools> previousRevisionTools = operationDAO.getOpCriteriaReqToolList(
                                        request.getOperationRecord().getOperationCode(),
                                        oldRevision,
                                        request.getOperationRecord().getBusinessUnit(),
                                        request.getOperationRecord().getPlanNumber(),
                                        request.getOperationRecord().getPlanRevision()
                                    );
                                    if(previousRevisionTools != null && !previousRevisionTools.isEmpty()) {
                                        requiredToolsToSave = new ArrayList<>();
                                        for(OpCritRequiredTools oldTool : previousRevisionTools) {
                                            OpCritRequiredTools newTool = new OpCritRequiredTools();
                                            newTool.setAssetName(oldTool.getAssetName());
                                            newTool.setAssetType(oldTool.getAssetType());
                                            requiredToolsToSave.add(newTool);
                                        }
                                    }
                                }

                                operationDAO.saveOrUpdateOperationCode(request.getOperationRecord(), false, changeEvent, requiredToolsToSave);
                                if(!"N".equals(request.getOperationRecord().getLaunchExternalType())) {
                                    GUiCustomRecords latestCustomRecord = customElementDAO.getMaxVersionedCustomRecord(request.getOperationRecord().getGOperationPk(),
                                            request.getOperationRecord().getRevision(), "SN");
                                    if(latestCustomRecord != null) {
                                        latestCustomRecord.setEnableCustomDataCapture("F");
                                        latestCustomRecord.setWhoModified(userInfo.getLoginId());
                                        latestCustomRecord.setDateModified(dateModified);
                                        latestCustomRecord.setRevision(latestCustomRecord.getRevision()+1);
                                        customElementDAO.createOrUpdateCustomRecord(latestCustomRecord);
                                    }
                                }

                                if (request.getOperationRecord().getRStatus().equals("I")
                                        && request.getOperationRecord().getPlanNumber() != 0) { // inactive instructions if a plan operation get inactivate
                                    List<String> operationCodeList = new ArrayList<>();
                                    operationCodeList.add(request.getOperationRecord().getOperationCode());
                                    List<Object> recordToInactivate = getRecordsAssociatedToTheOperationListAndPlanInactivatingParams(
                                            operationCodeList,
                                            request.getOperationRecord().getPlanNumber(),
                                            request.getOperationRecord().getPlanRevision(),
                                            request.getOperationRecord().getBusinessUnit(),
                                            false
                                    );
                                    if(!recordToInactivate.isEmpty()){
                                        operationDAO.saveOrUpdateObjects(recordToInactivate);
                                    }
                                }
                                response.setOperationRecord(request.getOperationRecord());
                                response.setRequiredToolsList(operationDAO.getOpCriteriaReqToolList(request.getOperationRecord().getOperationCode(),
                                    request.getOperationRecord().getRevision(),
                                    request.getOperationRecord().getBusinessUnit(),
                                    request.getOperationRecord().getPlanNumber(),
                                    request.getOperationRecord().getPlanRevision()));
                            }
                        }
                        else{
                            response.setMessage("NO_DATA_CHANGES");
                        }
                    }
                    else{
                        //refactored check for existing operation code to doesOperationCodeExist
                        boolean operationCodeExist = !isNull(fetchedOperationRecord);
                        if(!operationCodeExist){
                            request.getOperationRecord().setRevision(request.getOperationRecord().getRevision() + 1);
                            request.getOperationRecord().setDateModified(dateModified);
                            request.getOperationRecord().setWhoModified(userInfo.getLoginId());
                            request.getOperationRecord().setPlanNumber(request.getOperationRecord().getPlanNumber());
                            // If plan number is null then we do not need to add plan revision
                            GManufacturingChangeRecord changeEvent = null;
                            if(request.getOperationRecord().getPlanRevision() == 0 && request.getOperationRecord().getPlanNumber() != 0){
                                request.getOperationRecord().setPlanRevision(existingManufacturingPlanDto.getPlanRevision());
                                changeEvent = updateChangeEventForOperationCode(request.getOperationRecord());
                                changeEvent.setDateModified(dateModified);
                            }
                            operationDAO.saveOrUpdateOperationCode(request.getOperationRecord(), true, changeEvent, request.getRequiredToolsList());
                            if(!"N".equals(request.getOperationRecord().getLaunchExternalType())) {
                                GUiCustomRecords latestCustomRecord = customElementDAO.getMaxVersionedCustomRecord(request.getOperationRecord().getGOperationPk(),
                                        request.getOperationRecord().getRevision(), "SN");
                                if(latestCustomRecord != null) {
                                    latestCustomRecord.setEnableCustomDataCapture("F");
                                    latestCustomRecord.setWhoModified(userInfo.getLoginId());
                                    latestCustomRecord.setDateModified(dateModified);
                                    latestCustomRecord.setRevision(latestCustomRecord.getRevision()+1);
                                    customElementDAO.createOrUpdateCustomRecord(latestCustomRecord);
                                }
                            }
                            response.setOperationRecord(request.getOperationRecord());
                            response.setRequiredToolsList(operationDAO.getOpCriteriaReqToolList(request.getOperationRecord().getOperationCode(),
                                    request.getOperationRecord().getRevision(),
                                    request.getOperationRecord().getBusinessUnit(),
                                    request.getOperationRecord().getPlanNumber(),
                                    request.getOperationRecord().getPlanRevision()));
                        }
                        else{
                            response.setMessage("DUPLICATE_OPERATION_CODE");
                        }
                    }
                }
            }
            if(request.isIsOpCodeToSkillLevelRelUpdated() && !isNull(request.getOpeartionCodeToSkillLevelList())){
                saveOpCodeToSkillLevelRel(request, businessUnits);
                OperationSkillRelationListResponseDTO skillRelationList = null;
                skillRelationList = operationDAO.getOperationSkillRelationList(request.getOperationRecord().getOperationCode(),
                        request.getOperationRecord().getPlanNumber(),
                        request.getOperationRecord().getPlanRevision(), businessUnits);
                response.setOpSkillRelationList(skillRelationList.getOpSkillRelationList());
            }
            if(request.isIsOpCodeToDefectCodeRelUpdated() && !isNull(request.getOperationCodeToDefectCodeList())){
                saveOpCodeToDefectCodeRel(request, businessUnits);
                OperationDefectRelationListResponseDTO defectRelationList = null;
                defectRelationList = operationDAO.getOperationDefectRelationList(request.getOperationRecord().getOperationCode(),
                        request.getOperationRecord().getPlanNumber(),
                        request.getOperationRecord().getPlanRevision(), businessUnits);
                response.setOpDefectRelationList(defectRelationList.getDefectRelationList());
            }
        }
        return response;
    }

    public GManufacturingChangeRecord updateChangeEventForOperationCode(GOperation operationCode) throws SQLException {
        GManufacturingChangeRecord changeEvent = null;
        if(operationCode.getPlanNumber() != 0 && operationCode.getPlanRevision() != 0) {
            List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(operationCode.getBusinessUnit());;
            businessUnitList.add(operationCode.getBusinessUnit());
            changeEvent = manufacturingPlanService.updateChangeEventForAll(
                    operationCode.getPlanNumber(),
                    operationCode.getPlanRevision(),
                    businessUnitList,
                    "O",
                    operationCode.getPlanApprovalStatus());
        }
        return changeEvent;
    }

    /// This method for user Input. As For a input value % Or _ is not expected to be Like operation. It is expected to exist in db as same as input.
    /// As like query returns most similar value at top. So, comparing with 0 only
    public boolean doesOperationCodeExist(String operationCode, List<String> businessUnitList){
        OperationCodeQueryRequestDTO requestForOperationCodeExistInDb =  new OperationCodeQueryRequestDTO();
        requestForOperationCodeExistInDb.setOperationCode(operationCode);
        boolean operationCodeExist = false;
        List<GOperation> operationCodeList = operationDAO.
                getOperationCodeQueryResult(requestForOperationCodeExistInDb, businessUnitList).getOperationCodeList();
        operationCodeExist = (!isNull(operationCodeList) && !operationCodeList.isEmpty());
        if(operationCodeExist){
            operationCodeExist &= checkIfTheExactOperationCodeExit(operationCode, operationCodeList);
        }
        return operationCodeExist;
    }

    private boolean checkIfTheExactOperationCodeExit(String operationCode, List<GOperation> operationList){
        return !operationList.stream().map(x -> operationCode.equals(x.getOperationCode()))
                .collect(Collectors.toList()).isEmpty();
    }

    private void saveOpCodeToSkillLevelRel(SaveOperationCodeDataRequestDTO request, List<String> businessUnits){
        OperationSkillRelationListResponseDTO opCodeToSkillFromDb = operationDAO.getOperationSkillRelationList(request.getOperationRecord().getOperationCode(),
                request.getOperationRecord().getPlanNumber(), request.getOperationRecord().getPlanRevision(), businessUnits);
        List<OperationSkillRelationDTO> opCodeSkillRelationListFormDb = opCodeToSkillFromDb.getOpSkillRelationList();
        if(!isNull(opCodeSkillRelationListFormDb)){
            opCodeSkillRelationListFormDb.forEach((opCodeSkillRelRecordFromDb) -> {
                boolean found = false;
                for(int i = 0; i < request.getOpeartionCodeToSkillLevelList().size() && !found; i++) {
                    found = request.getOpeartionCodeToSkillLevelList().get(i).getgOperationToSkill().getSkillLevel().equals(opCodeSkillRelRecordFromDb.getgOperationToSkill().getSkillLevel())
                            && request.getOpeartionCodeToSkillLevelList().get(i).getgOperationToSkill().getBusinessUnit().equals(opCodeSkillRelRecordFromDb.getgOperationToSkill().getBusinessUnit());
                }
                if (!found) {
                    operationDAO.deleteOpCodeToSkillLevelRecord(opCodeSkillRelRecordFromDb.getgOperationToSkill());
                }
            });
        }

        for(OperationSkillRelationDTO opCodeSkillRelation: request.getOpeartionCodeToSkillLevelList()){
            OperationSkillRelationDTO opCodeSkillRelationUpdate = null;
            OperationSkillRelationDTO fetchedOpCodeSkillRelation = null;

            boolean found = false;
            for(int i = 0; i < opCodeSkillRelationListFormDb.size() && !found; i++) {
                if (opCodeSkillRelationListFormDb.get(i).getgOperationToSkill().getSkillLevel().equals(opCodeSkillRelation.getgOperationToSkill().getSkillLevel())
                    && opCodeSkillRelationListFormDb.get(i).getgOperationToSkill().getBusinessUnit().equals(opCodeSkillRelation.getgOperationToSkill().getBusinessUnit())){
                    fetchedOpCodeSkillRelation = opCodeSkillRelationListFormDb.get(i);
                    found = true;
                }
            }

            boolean isNew = isNull(fetchedOpCodeSkillRelation);
            boolean canSave = false;

            OperationSkillRelationDTO updatesOpCodeSkillRelation = new OperationSkillRelationDTO();
            GOperationToSkill gOperationToSkill = new GOperationToSkill();
            updatesOpCodeSkillRelation.setgOperationToSkill(gOperationToSkill);
            BeanUtils.copyProperties(opCodeSkillRelation.getgOperationToSkill(), updatesOpCodeSkillRelation.getgOperationToSkill(),PropertyHelper.getNullPropertyNames(opCodeSkillRelation.getgOperationToSkill()));

            if (isNew) {
                canSave = true;
                opCodeSkillRelationUpdate = updatesOpCodeSkillRelation;
            } else {
                String[] excludedProperties = {};
                canSave = (PropertyHelper.isModified(fetchedOpCodeSkillRelation.getgOperationToSkill(), updatesOpCodeSkillRelation.getgOperationToSkill(), false, excludedProperties));
                opCodeSkillRelationUpdate = fetchedOpCodeSkillRelation;
            }
            if (!canSave) {
                continue;
            }

            if (isNew) {
                opCodeSkillRelationUpdate.getgOperationToSkill().setPlanNumber(request.getOperationRecord().getPlanNumber());
                opCodeSkillRelationUpdate.getgOperationToSkill().setPlanRevision(request.getOperationRecord().getPlanRevision());
                operationDAO.saveOrUpdateOpCodeToSkill(opCodeSkillRelationUpdate.getgOperationToSkill(), true);
            } else {
                GOperationToSkill modifiedObject = new GOperationToSkill();
                modifiedObject.setBusinessUnit(updatesOpCodeSkillRelation.getgOperationToSkill().getBusinessUnit());
                modifiedObject.setGOperationToSkillPk(updatesOpCodeSkillRelation.getgOperationToSkill().getGOperationToSkillPk());
                modifiedObject.setOperationCode(updatesOpCodeSkillRelation.getgOperationToSkill().getOperationCode());
                modifiedObject.setSkillLevel(updatesOpCodeSkillRelation.getgOperationToSkill().getSkillLevel());
                modifiedObject.setPlanNumber(request.getOperationRecord().getPlanNumber());
                modifiedObject.setPlanRevision(request.getOperationRecord().getPlanRevision());
                operationDAO.saveOrUpdateOpCodeToSkill(modifiedObject, false);
            }
        }
    }


    private void saveOpCodeToDefectCodeRel(SaveOperationCodeDataRequestDTO request, List<String> businessUnits){
        OperationDefectRelationListResponseDTO opCodeToDefectFromDb = operationDAO.getOperationDefectRelationList(request.getOperationRecord().getOperationCode(),
                request.getOperationRecord().getPlanNumber(), request.getOperationRecord().getPlanRevision(), businessUnits);
        List<OperationDefectRelationDTO> opCodeDefectRelationListFormDb = opCodeToDefectFromDb.getDefectRelationList();
        if(!isNull(opCodeDefectRelationListFormDb)){
            opCodeDefectRelationListFormDb.forEach((opCodeDefectRelRecordFromDb) -> {
                boolean found = false;
                for(int i = 0; i < request.getOperationCodeToDefectCodeList().size() && !found; i++) {
                    found = request.getOperationCodeToDefectCodeList().get(i).getgOperationDefect().getDefectCode().equals(opCodeDefectRelRecordFromDb.getgOperationDefect().getDefectCode());
                }
                if (!found) {
                    operationDAO.deleteOpCodeToDefectCodeRecord(opCodeDefectRelRecordFromDb.getgOperationDefect());
                }
            });
        }

        for(OperationDefectRelationDTO opCodeDefectRelation: request.getOperationCodeToDefectCodeList()){
            OperationDefectRelationDTO opCodeDefectRelationUpdate = null;
            OperationDefectRelationDTO fetchedOpCodeDefectRelation = null;

            boolean found = false;
            for(int i = 0; i < opCodeDefectRelationListFormDb.size() && !found; i++) {
                if (opCodeDefectRelationListFormDb.get(i).getgOperationDefect().getDefectCode().equals(opCodeDefectRelation.getgOperationDefect().getDefectCode())) {
                    fetchedOpCodeDefectRelation = opCodeDefectRelationListFormDb.get(i);
                    found = true;
                }
            }

            boolean isNew = isNull(fetchedOpCodeDefectRelation);
            boolean canSave = false;

            OperationDefectRelationDTO updatesOpCodeDefectRelation = new OperationDefectRelationDTO();
            GOperationToSnDefect opCodeToDefectRel =  new GOperationToSnDefect();
            updatesOpCodeDefectRelation.setgOperationDefect(opCodeToDefectRel);
            BeanUtils.copyProperties(opCodeDefectRelation.getgOperationDefect(), updatesOpCodeDefectRelation.getgOperationDefect(),PropertyHelper.getNullPropertyNames(opCodeDefectRelation.getgOperationDefect()));

            if (isNew) {
                canSave = true;
                opCodeDefectRelationUpdate = updatesOpCodeDefectRelation;
            } else {
                String[] excludedProperties = {};
                canSave = (PropertyHelper.isModified(fetchedOpCodeDefectRelation.getgOperationDefect(), updatesOpCodeDefectRelation.getgOperationDefect(), false, excludedProperties));
                opCodeDefectRelationUpdate = fetchedOpCodeDefectRelation;
            }
            if (!canSave) {
                continue;
            }

            if (isNew) {
                opCodeDefectRelationUpdate.getgOperationDefect().setPlanNumber(request.getOperationRecord().getPlanNumber());
                opCodeDefectRelationUpdate.getgOperationDefect().setPlanRevision(request.getOperationRecord().getPlanRevision());
                operationDAO.saveOrUpdateOpCodeToDefect(opCodeDefectRelationUpdate.getgOperationDefect(), true);
            } else {
                GOperationToSnDefect modifiedObject = new GOperationToSnDefect();
                modifiedObject.setBusinessUnit(updatesOpCodeDefectRelation.getgOperationDefect().getBusinessUnit());
                modifiedObject.setGOperationToSnDefectPk(updatesOpCodeDefectRelation.getgOperationDefect().getGOperationToSnDefectPk());
                modifiedObject.setOperationCode(updatesOpCodeDefectRelation.getgOperationDefect().getOperationCode());
                modifiedObject.setDefectCode(updatesOpCodeDefectRelation.getgOperationDefect().getDefectCode());
                modifiedObject.setPlanNumber(request.getOperationRecord().getPlanNumber());
                modifiedObject.setPlanRevision(request.getOperationRecord().getPlanRevision());
                operationDAO.saveOrUpdateOpCodeToDefect(modifiedObject, false);
            }
        }
    }

    /**
     * Clone operation code when steps are copied from one route to another
     * @param req contains the info such as operation, mfg plan, routes to clone the operation for one route to another
     * @return Returns the cloned operation when original operation is not common, returns null otherwise
     * @throws Exception
     */
    public GOperation cloneOperationCode(CloneOperationCodeRequestDTO req) throws Exception {
        List<String> businessUnitList = businessUnitService.getChildParentBusinessUnitList(req.getBusinessUnit());
        return cloneOperationCode(req, businessUnitList);
    }

    public GOperation cloneOperationCode(CloneOperationCodeRequestDTO req, List<String> businessUnitList) throws Exception {

        GOperation newOperationRecord = null;
        GOperation existingOpCodeRecord = operationDAO.getOperation(req.getOldOperationCode(), req.getNewPlanNumber(), req.getNewPlanRevision(), businessUnitList);
        if(!isNull(existingOpCodeRecord)){
            // it's already been built
            if ("I".equals(existingOpCodeRecord.getRStatus())) {
                long oldRevision = existingOpCodeRecord.getRevision();
                existingOpCodeRecord.setRStatus("A");
                existingOpCodeRecord.setDateModified(dateUtils.getCurrentUTCDate());
                existingOpCodeRecord.setWhoModified(userInfo.getLoginId());
                existingOpCodeRecord.setRevision(existingOpCodeRecord.getRevision() + 1);

                // Copy asset requirements from previous revision
                List<OpCritRequiredTools> requiredToolsToCopy = operationDAO.getOpCriteriaReqToolList(
                    existingOpCodeRecord.getOperationCode(),
                    oldRevision,
                    existingOpCodeRecord.getBusinessUnit(),
                    existingOpCodeRecord.getPlanNumber(),
                    existingOpCodeRecord.getPlanRevision()
                );
                List<OpCritRequiredTools> requiredToolsToSave = null;
                if(requiredToolsToCopy != null && !requiredToolsToCopy.isEmpty()) {
                    requiredToolsToSave = new ArrayList<>();
                    for(OpCritRequiredTools oldTool : requiredToolsToCopy) {
                        OpCritRequiredTools newTool = new OpCritRequiredTools();
                        newTool.setAssetName(oldTool.getAssetName());
                        newTool.setAssetType(oldTool.getAssetType());
                        requiredToolsToSave.add(newTool);
                    }
                }

                operationDAO.saveOrUpdateOperationCodeInCurrentTransaction(existingOpCodeRecord, false, null, requiredToolsToSave);
            }
            newOperationRecord = existingOpCodeRecord;
        } else {
            GOperation oldOperationRecord = operationDAO.getOperation(req.getOldOperationCode(), req.getOldPlanNumber(), req.getOldPlanRevision(), businessUnitList);
            if (oldOperationRecord != null && !"T".equals(oldOperationRecord.getCommonOperation())) {
                newOperationRecord = new GOperation();
                BeanUtils.copyProperties(oldOperationRecord, newOperationRecord);
                newOperationRecord.setGOperationPk(0);
                newOperationRecord.setDateModified(dateUtils.getCurrentUTCDate());
                newOperationRecord.setWhoModified(userInfo.getLoginId());
                newOperationRecord.setHostLastImportDate(null);
                newOperationRecord.setHostMrpType("");
                newOperationRecord.setHostOrganization("");
                newOperationRecord.setBusinessUnit(userInfo.getBusinessUnit());
                newOperationRecord.setRStatus("A");
                newOperationRecord.setRevision(1);
                newOperationRecord.setCommonOperation("F");
                newOperationRecord.setPlanNumber(req.getNewPlanNumber());
                newOperationRecord.setPlanRevision(req.getNewPlanRevision());
                newOperationRecord.setPlanApprovalStatus(req.getNewPlanApprovalStatus());

                // Copy asset requirements from old operation
                List<OpCritRequiredTools> oldRequiredTools = operationDAO.getOpCriteriaReqToolList(
                    oldOperationRecord.getOperationCode(),
                    oldOperationRecord.getRevision(),
                    oldOperationRecord.getBusinessUnit(),
                    oldOperationRecord.getPlanNumber(),
                    oldOperationRecord.getPlanRevision()
                );
                List<OpCritRequiredTools> newRequiredTools = null;
                if(oldRequiredTools != null && !oldRequiredTools.isEmpty()) {
                    newRequiredTools = new ArrayList<>();
                    for(OpCritRequiredTools oldTool : oldRequiredTools) {
                        OpCritRequiredTools newTool = new OpCritRequiredTools();
                        newTool.setAssetName(oldTool.getAssetName());
                        newTool.setAssetType(oldTool.getAssetType());
                        newRequiredTools.add(newTool);
                    }
                }

                operationDAO.saveOrUpdateOperationCodeInCurrentTransaction(newOperationRecord, true, null, newRequiredTools);

                SaveOperationCodeDataRequestDTO operationRelationDataRequest = new SaveOperationCodeDataRequestDTO();
                operationRelationDataRequest.setOperationRecord(newOperationRecord);

                if (req.getOldPlan() != null
                        && req.getOldPlan().getPlanNumber() > 0
                        && req.getOldPlan().getPlanRevision() > 0) {
                    // specific instructions
                    List<SnSpecInstructions> oldInstructions = gRouteCodeDAO.getSnSpecInstForOperationAndPlan(
                            req.getOldOperationCode(),
                            req.getOldPlan().getPartNumber(),
                            req.getOldPlan().getPartRevision(),
                            req.getOldPlan().getPlanNumber(),
                            req.getOldPlan().getPlanRevision(),
                            null,
                            null,
                            businessUnitList);
                    for (SnSpecInstructions oldInstruction : oldInstructions) {
                        SnSpecInstructions instruction = new SnSpecInstructions();
                        BeanUtils.copyProperties(oldInstruction, instruction);
                        instruction.setSpecInstSn(0);
                        instruction.setSnSpecInstructionsPk(0);
                        instruction.setSpecInstRev(1);
                        instruction.setPlanNumber(req.getNewPlanNumber());
                        instruction.setPlanRevision(req.getNewPlanRevision());
                        instruction.setPartNumber(req.getNewPlan().getPartNumber());
                        instruction.setPartRevision(req.getNewPlan().getPartRevision());
                        instruction.setPlanApprovalStatus("NEW");
                        instruction.setBusinessUnit(userInfo.getBusinessUnit());
                        instruction.setStepOrder(req.getStepOrder());
                        instruction.setStepOrderSub(req.getStepOrderSub());
                        instruction.setWhoModified(userInfo.getLoginId());
                        instruction.setDateModified(dateUtils.getCurrentUTCDate());
                        instruction.setRecordChanged("F");

                        snSpecInstDAO.saveOrUpdateSnSpecInstruction(instruction);
                    }
                }

                // data capture
                CustomElementGetRequestDTO customElementRequest = new CustomElementGetRequestDTO();
                customElementRequest.setModuleFk(oldOperationRecord.getGOperationPk());
                customElementRequest.setModuleRev(oldOperationRecord.getRevision());
                customElementRequest.setModuleName("SN");
                CustomElementGetResponseDTO customElementsForOldOperation = customDataCaptureService.getElementsByCustomRecord(customElementRequest);
                if(customElementsForOldOperation.getCustomRecordDetail() != null) {
                    customDataCaptureService.copyElementsToNewRecord(customElementsForOldOperation.getElements(), newOperationRecord.getGOperationPk(), newOperationRecord.getRevision(), customElementsForOldOperation.getCustomRecordDetail().getModuleName(), userInfo.getLoginId(), customElementsForOldOperation.getCustomRecordDetail().getEnableCustomDataCapture());
                    // copy operation time lapse Data
//                    List<GOperation> oldOperationList = new ArrayList<>();
//                    oldOperationList.add(oldOperationRecord);
//                     List<GOperation> newOperationList = new ArrayList<>();
//                    newOperationList.add(newOperationRecord);
//                    customDataCaptureService.copyOperationTimeLapseEventData(oldOperationList, newOperationList);
                }

                // skill relation
                OperationSkillRelationListResponseDTO skillLevelRelation = operationDAO.getOperationSkillRelationList(req.getOldOperationCode(),req.getOldPlanNumber(), req.getOldPlanRevision(), businessUnitList);
                if(!isNull(skillLevelRelation) && !skillLevelRelation.getOpSkillRelationList().isEmpty()){
                    List<OperationSkillRelationDTO> newSkillRelationList = new ArrayList<>();
                    for(OperationSkillRelationDTO originalRecord : skillLevelRelation.getOpSkillRelationList()){
                        OperationSkillRelationDTO record = new OperationSkillRelationDTO();
                        GOperationToSkill newSkill = new GOperationToSkill();
                        BeanUtils.copyProperties(originalRecord.getgOperationToSkill(), newSkill);
                        newSkill.setBusinessUnit(userInfo.getBusinessUnit());
                        newSkill.setGOperationToSkillPk(0);
                        newSkill.setOperationCode(newOperationRecord.getOperationCode());
                        newSkill.setPlanNumber(newOperationRecord.getPlanNumber());
                        newSkill.setPlanRevision(newOperationRecord.getPlanRevision());
                        record.setgOperationToSkill(newSkill);
                        newSkillRelationList.add(record);
                    }
                    operationRelationDataRequest.setOpeartionCodeToSkillLevelList(newSkillRelationList);
                    saveOpCodeToSkillLevelRel(operationRelationDataRequest, businessUnitList);
                }

                // defect relation
                OperationDefectRelationListResponseDTO defectCodeRelation = operationDAO.getOperationDefectRelationList(req.getOldOperationCode(),req.getOldPlanNumber(), req.getOldPlanRevision(), businessUnitList);
                if(!isNull(defectCodeRelation) && !defectCodeRelation.getDefectRelationList().isEmpty()){
                    List<OperationDefectRelationDTO> newDefectRelationList = new ArrayList<>();
                    for(OperationDefectRelationDTO originalRecord : defectCodeRelation.getDefectRelationList()){
                        OperationDefectRelationDTO record = new OperationDefectRelationDTO();
                        GOperationToSnDefect newDefect = new GOperationToSnDefect();
                        BeanUtils.copyProperties(originalRecord.getgOperationDefect(), newDefect);
                        newDefect.setBusinessUnit(userInfo.getBusinessUnit());
                        newDefect.setGOperationToSnDefectPk(0);
                        newDefect.setOperationCode(newOperationRecord.getOperationCode());
                        newDefect.setPlanNumber(newOperationRecord.getPlanNumber());
                        newDefect.setPlanRevision(newOperationRecord.getPlanRevision());
                        record.setgOperationDefect(newDefect);
                        newDefectRelationList.add(record);
                    }
                    operationRelationDataRequest.setOperationCodeToDefectCodeList(newDefectRelationList);
                    saveOpCodeToDefectCodeRel(operationRelationDataRequest, businessUnitList);
                }
            }
        }
        return newOperationRecord;
    }

    public ParentChileBuListResponseDTO getParentAndChildBuList(BaseRequestDTO request) throws SQLException{
        ParentChileBuListResponseDTO response = new ParentChileBuListResponseDTO();
        List<String> buList = businessUnitService.getChildParentBusinessUnitList(request.getBusinessUnit());
        response.setParentChildBuList(buList);
        GBusinessUnit gBusinessUnit = businessUnitDAO.getGBusinessUnit(request.getBusinessUnit());
        if (!StringHelper.isNullorEmpty(gBusinessUnit.getParentBu()) && !gBusinessUnit.getParentBu().equals(gBusinessUnit.getBusinessUnit())) {
            response.setParentBu(false);
        } else{
            response.setParentBu(true);
        }
        return response;
    }

    public SaveOperationCodeResponseDTO copyOperationCodeData(CopyOperationCodeRequestDTO request) throws SQLException{
        SaveOperationCodeResponseDTO response = new SaveOperationCodeResponseDTO();
        List<String> businessUnitList = businessUnitService.getChildParentBusinessUnitList(request.getBusinessUnit());

        GOperation existingOpCodeRecord = operationDAO.getOperation(request.getNewOperationCode(), null, null, businessUnitList); //According to requirement WR-2019-PLAN-MISC-0003.13 New Plan Number is Read Only with a default of blank
        if(!isNull(existingOpCodeRecord)){
            response.setMessage("DUPLICATE_OPERATION_CODE");
        }
        else{
            OperationCodeQueryRequestDTO oldOperationRecordRequest = new OperationCodeQueryRequestDTO();
            oldOperationRecordRequest.setOperationCode(request.getOldOperationCode());
            GOperation oldOperationRecord = operationDAO.getOperation(request.getOldOperationCode(), request.getOldPlanNumber(), request.getOldPlanRevision(), businessUnitList);
            GOperation newOperationRecord = new GOperation();
            BeanUtils.copyProperties(oldOperationRecord, newOperationRecord);
            newOperationRecord.setGOperationPk(0);
            newOperationRecord.setDateModified(dateUtils.getCurrentUTCDate());
            newOperationRecord.setWhoModified(userInfo.getLoginId());
            newOperationRecord.setHostLastImportDate(null);
            newOperationRecord.setHostMrpType("");
            newOperationRecord.setHostOrganization("");
            newOperationRecord.setOperationCode(request.getNewOperationCode());
            newOperationRecord.setOperationDesc(request.getNewOperationCodeDesc());
            newOperationRecord.setBusinessUnit(userInfo.getBusinessUnit());
            newOperationRecord.setRStatus("A");
            newOperationRecord.setRevision(1);
            newOperationRecord.setPlanNumber(request.getNewPlanNumber());
            newOperationRecord.setPlanRevision(request.getNewPlanRevision());
            newOperationRecord.setPlanApprovalStatus(request.getNewPlanApprovalStatus());

            // Copy asset requirements from old operation
            List<OpCritRequiredTools> oldRequiredTools = operationDAO.getOpCriteriaReqToolList(
                oldOperationRecord.getOperationCode(),
                oldOperationRecord.getRevision(),
                oldOperationRecord.getBusinessUnit(),
                oldOperationRecord.getPlanNumber(),
                oldOperationRecord.getPlanRevision()
            );
            List<OpCritRequiredTools> newRequiredTools = null;
            if(oldRequiredTools != null && !oldRequiredTools.isEmpty()) {
                newRequiredTools = new ArrayList<>();
                for(OpCritRequiredTools oldTool : oldRequiredTools) {
                    OpCritRequiredTools newTool = new OpCritRequiredTools();
                    newTool.setAssetName(oldTool.getAssetName());
                    newTool.setAssetType(oldTool.getAssetType());
                    newRequiredTools.add(newTool);
                }
            }

            operationDAO.saveOrUpdateOperationCode(newOperationRecord, true, null, newRequiredTools);

            SaveOperationCodeDataRequestDTO operationRelationDataRequest = new SaveOperationCodeDataRequestDTO();
            operationRelationDataRequest.setOperationRecord(newOperationRecord);

            OperationSkillRelationListResponseDTO skillLevelRelation = operationDAO.getOperationSkillRelationList(request.getOldOperationCode(),request.getOldPlanNumber(), request.getOldPlanRevision(), businessUnitList);
            if(!isNull(skillLevelRelation) && !skillLevelRelation.getOpSkillRelationList().isEmpty()){
                for(OperationSkillRelationDTO record : skillLevelRelation.getOpSkillRelationList()){
                    record.getgOperationToSkill().setBusinessUnit(userInfo.getBusinessUnit());
                    record.getgOperationToSkill().setGOperationToSkillPk(0);
                    record.getgOperationToSkill().setOperationCode(newOperationRecord.getOperationCode());
                    record.getgOperationToSkill().setPlanNumber(newOperationRecord.getPlanNumber());
                    record.getgOperationToSkill().setPlanRevision(newOperationRecord.getPlanRevision());
                }
                operationRelationDataRequest.setOpeartionCodeToSkillLevelList(skillLevelRelation.getOpSkillRelationList());
                saveOpCodeToSkillLevelRel(operationRelationDataRequest, businessUnitList);
            }

            OperationDefectRelationListResponseDTO defectCodeRelation = operationDAO.getOperationDefectRelationList(request.getOldOperationCode(),request.getOldPlanNumber(), request.getOldPlanRevision(), businessUnitList);
            if(!isNull(defectCodeRelation) && !defectCodeRelation.getDefectRelationList().isEmpty()){
                for(OperationDefectRelationDTO record : defectCodeRelation.getDefectRelationList()){
                    record.getgOperationDefect().setBusinessUnit(userInfo.getBusinessUnit());
                    record.getgOperationDefect().setGOperationToSnDefectPk(0);
                    record.getgOperationDefect().setOperationCode(newOperationRecord.getOperationCode());
                    record.getgOperationDefect().setPlanNumber(newOperationRecord.getPlanNumber());
                    record.getgOperationDefect().setPlanRevision(newOperationRecord.getPlanRevision());
                }
                operationRelationDataRequest.setOperationCodeToDefectCodeList(defectCodeRelation.getDefectRelationList());
                saveOpCodeToDefectCodeRel(operationRelationDataRequest, businessUnitList);
            }
            GManufacturingChangeRecord changeEvent = updateChangeEventForOperationCode(newOperationRecord);
            if (changeEvent != null) {
                operationDAO.saveOrUpdate(changeEvent);
            }

            //Pk incremented twice after saving in to he database, so we need to find the correct pk by querying the db again
//            GOperation tempNewOperationCode = operationDAO.getOperation(newOperationRecord.getOperationCode(),
//                    newOperationRecord.getPlanNumber(), newOperationRecord.getPlanRevision(), businessUnitList);
//            newOperationRecord.setGOperationPk(tempNewOperationCode.getGOperationPk());
            //Copy custom elements
            CustomElementGetRequestDTO customElementRequest = new CustomElementGetRequestDTO();
            customElementRequest.setModuleFk(oldOperationRecord.getGOperationPk());
            customElementRequest.setModuleRev(oldOperationRecord.getRevision());
            customElementRequest.setModuleName("SN");
            CustomElementGetResponseDTO customElementsForOldOperation = customDataCaptureService.getElementsByCustomRecord(customElementRequest);
            if(customElementsForOldOperation.getCustomRecordDetail() != null) {
                customDataCaptureService.copyElementsToNewRecord(customElementsForOldOperation.getElements(), newOperationRecord.getGOperationPk(), newOperationRecord.getRevision(), customElementsForOldOperation.getCustomRecordDetail().getModuleName(), userInfo.getLoginId(), customElementsForOldOperation.getCustomRecordDetail().getEnableCustomDataCapture());
                // copy operation time lapse Data
                List<GOperation> oldOperationList = new ArrayList<>();
                oldOperationList.add(oldOperationRecord);
                 List<GOperation> newOperationList = new ArrayList<>();
                newOperationList.add(newOperationRecord);
                customDataCaptureService.copyOperationTimeLapseEventData(oldOperationList, newOperationList);
            }
            response.setOperationRecord(newOperationRecord);
        }

        return response;
    }
    public OperationCodeToCommonCriteriaResponseDTO getOperationCodeToCommonCriteria(OperationToCommonCriteriaRequestDTO request){
        List<String> businessUnits = new ArrayList<String>();
        businessUnits = businessUnitService.getChildParentBusinessUnitList(request.getBusinessUnit());
        OperationCodeToCommonCriteriaResponseDTO response = new OperationCodeToCommonCriteriaResponseDTO();
        IpOperationToCrit ipOpToCrit = criteriaDAO.getOperationCodeToCommonCriteria(request.getOperationCode(), request.getCriteriaCode(), businessUnits);
        response.setCriteriaCode(ipOpToCrit.getCritCode());
        response.setDescription(ipOpToCrit.getDescription());
        response.setCritCodeOrder(ipOpToCrit.getCritCodeOrder());
        response.setWarehouse(ipOpToCrit.getWarehouse());
        response.setRevisedBy(ipOpToCrit.getRevisedBy());
        response.setDateRevised(ipOpToCrit.getDateRevised());
        response.setOriginatingBusinessUnit(ipOpToCrit.getOriginatingBusinessUnit());
        response.setBusinessUnit(ipOpToCrit.getBusinessUnit());

        return response;
    }

    public OperationCodeToCommonCriteriaResponseListDTO getOperationToCommonCriteriaList(OperationCodeRequestDTO request){
        List<String> businessUnits;
        if(request.getQueryLbu()) {
            businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        } else {
            businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        }
        OperationCodeToCommonCriteriaResponseListDTO response = criteriaDAO.getOperationToCommonCriteriaList(request.getOperation(), businessUnits,null, userInfo.getMasterBusinessUnit());

        return response;
    }
    public IpOperationToCrit getOperationToCommonCriteria(String operationCode, String criteriaCode, List<String> businessUnitList){
        criteriaDAO.getOperationCodeToCommonCriteria(operationCode, criteriaCode, businessUnitList);
        return null;
    }

    public BaseDTO createOrUpdateOperationCodeToCommonCriteria(OperationToCommonCriteriaRequestDTO request)throws Exception{
        BaseDTO response = new BaseDTO();
        List<String> businessUnitList = businessUnitService.getChildParentBusinessUnitList(request.getBusinessUnit());
        List<IpOperationToCrit> existingCriteria = criteriaDAO.getIpOperationtoCritList(request.getOperationCode(), request.getCriteriaCode(), request.getWarehouse(), businessUnitList);
        if((request.isIsNew() && existingCriteria.size() > 0 )
                || (existingCriteria.size() > 0 && !StringHelper.isNullorEmpty(existingCriteria.get(0).getWarehouse())
                    && existingCriteria.get(0).getIpOperationToCritPk() != request.getIpOperationToCritPk()) || existingCriteria.size() > 1 ){
            response.setMessage(PropertyUtil.getString("DUPLICATE_CRITERIA_EXISTS"));
            return response;
        }

        boolean critExists = criteriaDAO.commonCriteriaExists(request.getCriteriaCode(), businessUnitList);
        if(!critExists){
            response.setMessage("PLEASE_ENTER_VALID_CRITERIA");
            return response;
        }

        if(!StringHelper.isNullorEmpty(request.getWarehouse())) {
            boolean warehouseExists = warehouseDAO.warehouseExists(request.getWarehouse(), businessUnitList);
            if(!warehouseExists){
                response.setMessage("PLEASE_ENTER_VALID_WAREHOUSE");
                return response;
            }
        }

        IpOperationToCrit ipOpToCrit = new IpOperationToCrit();
        IpOperationToCritExt ipOpToCritExt = new IpOperationToCritExt();

        BeanUtils.copyProperties(request, ipOpToCrit);
        ipOpToCrit.setCritCode(request.getCriteriaCode());

        long ipOpToCritPk = 0L;
        if(!request.isIsNew() && existingCriteria.size() > 0){
            ipOpToCritPk = existingCriteria.get(0).getIpOperationToCritPk();
            ipOpToCrit.setIpOperationToCritPk(ipOpToCritPk);
        }
        criteriaDAO.saveOrUpdate(ipOpToCrit);
        Date currentDate = isNull(request.getTransactionDate()) ? dateUtils.getCurrentUTCDate() : request.getTransactionDate();
        ipOpToCritExt.setRevisedBy(request.getLoginId());
        ipOpToCritExt.setDateRevised(currentDate);
        ipOpToCritExt.setRStatus("A");

       if(ipOpToCritPk == 0L){
            ipOpToCritPk = criteriaDAO.getIpOperationtoCrit(request.getOperationCode(), request.getCriteriaCode(), request.getWarehouse(), request.getBusinessUnit()).getIpOperationToCritPk();
        }

        ipOpToCritExt.setIpOperationToCritPk(ipOpToCritPk);
        criteriaDAO.saveOrUpdate(ipOpToCritExt);

        return response;
    }

    public BaseDTO createOrUpdateMultipleOpToCommonCriteria(OperationToCommonCriteriaListRequestDTO request)throws Exception{
        BaseDTO response = new BaseDTO();
        List<String> businessUnitList;
        businessUnitList = businessUnitService.getChildParentBusinessUnitList(request.getBusinessUnit());
        for (OperationToCommonCriteriaRequestDTO opToComCrit : request.getOpToCritList()) {
            List<IpOperationToCrit> existingCriteria = criteriaDAO.getIpOperationtoCritList(opToComCrit.getOperationCode(), opToComCrit.getCriteriaCode(), opToComCrit.getWarehouse(), businessUnitList);
            if (existingCriteria.size() > 0) {
                response.setMessage("DUPLICATE_CRITERIA_EXISTS");
                return response;
            }
        }
        for(OperationToCommonCriteriaRequestDTO opToComCrit : request.getOpToCritList()){
            criteriaDAO.createOrUpdateOperationCodeToCommonCriteria(opToComCrit, businessUnitList);
        }

        return response;
    }

    public BaseDTO deleteOperationCodeToCommonCriteria(OperationToCommonCriteriaRequestDTO request)throws Exception{
        BaseDTO response = new BaseDTO();
        criteriaDAO.deleteOperationCodeToCommonCriteria( request );
        return response;
    }

    public OpCriteriaReqToolListResponseDTO getOpCriteriaReqToolList(OpCriteriaReqToolListRequestDTO request){
        OpCriteriaReqToolListResponseDTO response = new OpCriteriaReqToolListResponseDTO();
        List<OpCritRequiredTools> results = operationDAO.getOpCriteriaReqToolList(request.getOperationCode(),
                request.getRevision(), request.getBusinessUnit(), request.getPlanNumber(), request.getPlanRevision());
        response.setOpCritRequiredToolList(results);
        return response;
    }


    public List<Object> getRecordsAssociatedToTheOperationListAndPlanInactivatingParams(List<String> operationCodeList,
                                                                                        Long planNumber,
                                                                                        Long planRevision,
                                                                                        String businessUnit,
                                                                                        boolean addOperationRecord) {
        List<Object> associatedRecords = new ArrayList<>();
        for (String operationCode : operationCodeList) {
            GOperation operation = operationDAO.getGOperationByPlanNumber(null, operationCode, planNumber, planRevision, businessUnit);
            if (addOperationRecord
                    && operation != null) { // operation might be null if common operation
                operation.setRStatus("I"); // It is a logical delete and not a hard delete from database
                associatedRecords.add(operation);
            }
            // Since while cloning we are not cloning the relations if operation already under plan
            // and here we are just inactivating the operation,
            // we will not do any changes on the relation records as it will make issue while cloning the same operation again
            List<SnSpecInstructions> instructions = manufacturingPlanDAO.getSpecificInstructionsWithNoWorkOrderForPlan(
                    planNumber,
                    planRevision,
                    businessUnitService.getBusinessUnitList(businessUnit),
                    operationCode, // as instruction cloned even if the operation is common, so we removing instruction without checking for common operation
                    null);
            for (SnSpecInstructions instruction : instructions) {
                instruction.setRStatus("I"); // inactivating the record
                associatedRecords.add(instruction);
            }
        }
        return associatedRecords;
    }

    public List<SnSpecInstructions> getInstructionsAssociatedToTheRouteStepInactivated(List<GRouteOperationSteps> routeSteps, List<String> buList, GManufacturingPlan plan) {
        List<SnSpecInstructions> instructionsInactivated = new ArrayList<>();
        SnSetupDTO snSetup = snSetupDAO.getSnSetup(plan.getBusinessUnit());
        for(GRouteOperationSteps routeStep: routeSteps) {
            List<SnSpecInstructions> instructions = manufacturingPlanDAO.getSpecificInstructionsForMfgPlan(routeStep.getOperationCode(), routeStep.getStepOrder(),
                    routeStep.getStepOrderSub(), routeStep.getPlanNumber(),
                    routeStep.getPlanRevision(), plan.getPartNumber(), plan.getPartRevision(), null, null, buList, snSetup.getSubstWorkOrder()); // to make instruction fetch consistent, though it is not required here and the function would still fetch only non work order instructions
            for (SnSpecInstructions instruction : instructions) {
                SnSpecInstructions instructionInactivated = new SnSpecInstructions();
                BeanUtils.copyProperties(instruction, instructionInactivated);
                instructionInactivated.setRStatus("I"); // inactivating the record
                instructionsInactivated.add(instructionInactivated);
            }
        }
        return instructionsInactivated;
    }

    public GOperation getPlanSpecificOperation(String operationCode, Long planNumber, Long planRevision, List<String> businessUnitList) {
        GOperation operationRecord = null;
        if(operationCode != null && businessUnitList != null) {
            operationRecord = operationDAO.getOperation(operationCode, planNumber, planRevision, businessUnitList);
            //If no plan specific instance is found, try to find operation instance with no plan details
            if(operationRecord == null) {
                operationRecord = operationDAO.getOperation(operationCode, 0L, 0L, businessUnitList);
            }
        }
        return operationRecord;
    }
}
