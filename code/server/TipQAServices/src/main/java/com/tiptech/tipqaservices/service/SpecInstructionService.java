// LINT_TAG 2052AF0C84642D2D058D3E58D67457D23BFB4461BECD3158399F23EEA5644CF7
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.AttachmentsDAO;
import com.tiptech.tipqadatamodel.dao.CustomElementDAO;
import com.tiptech.tipqadatamodel.dao.GRouteCodeDAO;
import com.tiptech.tipqadatamodel.dao.ManufacturingPlanDAO;
import com.tiptech.tipqadatamodel.dao.SnSetupDAO;
import com.tiptech.tipqadatamodel.domain.GUiAssetSpecData;
import com.tiptech.tipqadatamodel.domain.SnGrpToAttach;
import com.tiptech.tipqadatamodel.domain.SnSpecInstructions;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import com.tiptech.tipqadatamodel.dto.AttachmentRequestDTO;
import com.tiptech.tipqadatamodel.dto.AttachmentResponseDTO;
import com.tiptech.tipqadatamodel.dto.CustomElementDTO;
import com.tiptech.tipqadatamodel.dto.ElementSpecificDataDTO;
import com.tiptech.tipqadatamodel.dto.SnSetupDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqaservices.dto.CustomElementGetRequestDTO;
import com.tiptech.tipqaservices.dto.CustomElementGetResponseDTO;
import com.tiptech.tipqaservices.dto.DmWhereUsedDTO;
import com.tiptech.tipqaservices.dto.DmWhereUsedRequestDTO;
import com.tiptech.tipqaservices.dto.MemoRequestDTO;
import com.tiptech.tipqaservices.dto.MemoResponseDTO;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

import java.io.IOException;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import static java.util.Objects.isNull;

@Service(value = "SpecInstructionService")
@Scope("singleton")
public class SpecInstructionService {

    final static Logger logger = LogManager.getLogger(SpecInstructionService.class);
    
    @Autowired
    private UserInfo userInfo;
    
    @Autowired
    private DateUtils dateUtils;
    
    @Autowired
    private GRouteCodeDAO gRouteCodeDAO;
    
    @Autowired
    private ManufacturingPlanDAO manufacturingPlanDAO;
    
    @Autowired
    private MemoService memoService;
    
    @Autowired
    private CustomDataCaptureService customDataCaptureService;

    @Autowired
    private CustomElementDAO customElementDao;

    @Autowired
    private SnSetupDAO snSetUpDAO;

    @Autowired
    private AttachmentsDAO attachmentsDAO;

    @Autowired
    private DMDocumentService dmDocumentService;

    private void copyInstructionAttachmentsSns(SnSpecInstructions instruction, List<Long> attachmentSns, List<Long> attachmentSnsViewableOnly) throws SQLException {
        if (instruction.getAttachmentGrp() > 0) {
            AttachmentRequestDTO attachmentRequestDTO = new AttachmentRequestDTO("SN", "A", instruction.getAttachmentGrp(), instruction.getBusinessUnit());
            List<AttachmentResponseDTO> attachmentResponseDTOList = attachmentsDAO.getAttachmentList(attachmentRequestDTO);
            for (AttachmentResponseDTO attach : attachmentResponseDTOList) {
                attachmentSns.add(attach.getAtSn());
            }
        }
        if (instruction.getAttachmentGrpViewable() > 0) {
            AttachmentRequestDTO attachmentRequestDTO = new AttachmentRequestDTO("SN", "A", instruction.getAttachmentGrpViewable(), instruction.getBusinessUnit());
            List<AttachmentResponseDTO> attachmentResponseDTOList = attachmentsDAO.getAttachmentList(attachmentRequestDTO);
            for (AttachmentResponseDTO attach : attachmentResponseDTOList) {
                attachmentSnsViewableOnly.add(attach.getAtSn());
            }
        }
    }

    private boolean ignoreInstructionWithPlanZeroForCopy(SnSpecInstructions instruction, SnSetupDTO snSetup) {
        return  !isNullorEmpty(instruction.getRouteCode()) ||
                (!isNull(instruction.getWorkOrder()) && !snSetup.getSubstWorkOrder().equals(instruction.getWorkOrder())) ||
                (!isNull(instruction.getPartRevision()) && !snSetup.getSubstPartRevSpecInst().equals(instruction.getPartRevision()));

    }

    private boolean allowInstructionWithPlanZeroForCopy(SnSpecInstructions instructions, String partNumber, Long stepOrder, Long stepOrderSub, SnSetupDTO snSetup) {
        if (!isNullorEmpty(instructions.getPartNumber()) && !snSetup.getSubstPartNumber().equals(instructions.getPartNumber()) && !isNull(instructions.getStepOrder()) && !isNull(instructions.getStepOrderSub())) {
            return instructions.getPartNumber().equals(partNumber) && instructions.getStepOrder() == stepOrder && instructions.getStepOrderSub() == stepOrderSub;
        }
        else if (!isNull(instructions.getStepOrder()) && !isNull(instructions.getStepOrderSub())) {
            return instructions.getStepOrder() == stepOrder && instructions.getStepOrderSub() == stepOrderSub;
        }
        else if (!isNull(instructions.getStepOrder())) {
            return instructions.getStepOrder() == stepOrder;
        }
        else {
            return true;
        }
    }

    private String getHtmlToRemove(Long id) {
        return "<span id=\"" + id + "\" class=\"customElement\" contenteditable=\"false\" ng-model=\"input\"></span>";
    }

    public Long updateAttachmentGrpsOfInstruction(List<Long> snList, String businessUnit, Long attachmentGrp) {
        if (snList.size() > 0) {
            List<SnGrpToAttach> saveList = new ArrayList<>();
            if (isNull(attachmentGrp) || attachmentGrp == 0L) {
                attachmentGrp = attachmentsDAO.getNextAttachmentGrp("SN_GRP_TO_ATTACH", businessUnit);
            }
            for (Long sn : snList) {
                saveList.add(new SnGrpToAttach(0, attachmentGrp, sn, 0, "A", businessUnit));
            }
            manufacturingPlanDAO.saveOrUpdateObjects(saveList);
            return attachmentGrp;
        } else {
            return 0L;
        }
    }

    public void changeBusinessUnitOfSpecificInstruction(SnSpecInstructions snSpecInstructions, String toBusinessUnit) throws Exception {
        if(snSpecInstructions.getSpecInstMtsn() > 0) {
            snSpecInstructions.setSpecInstMtsn(memoService.copyMemo(
                    "SN", snSpecInstructions.getSpecInstMtsn(), snSpecInstructions.getBusinessUnit(),
                    "SN", toBusinessUnit));
        }
        if(snSpecInstructions.getAttachmentGrp() > 0) {
            snSpecInstructions.setAttachmentGrp(attachmentsDAO.copyAttachmentGroup(
                    "SN", snSpecInstructions.getAttachmentGrp(), snSpecInstructions.getBusinessUnit(),
                    "SN", toBusinessUnit));
        }
        if(snSpecInstructions.getAttachmentGrpViewable() > 0) {
            snSpecInstructions.setAttachmentGrpViewable(attachmentsDAO.copyAttachmentGroup(
                    "SN", snSpecInstructions.getAttachmentGrpViewable(), snSpecInstructions.getBusinessUnit(),
                    "SN", toBusinessUnit));
        }
        // approval mtsn and attachmentGrp are ignored since the operation will happen on NEW
        snSpecInstructions.setBusinessUnit(toBusinessUnit);
    }

    public void cloneSpecicInstForOpStepWithPlanZero(
            //GRouteOperationSteps step,
            String operationCode,
            Long stepOrder,
            Long subStepOrder,
            //GManufacturingPlan toPlan,
            String partNumber,
            String partRevision,
            Long planNumber,
            Long planRevision,
            String routingRevision,  // TFS-2506375: Renamed from mrpRouteRev
            String alternate,
            String currentBU,
            List<SnSpecInstructions> instructionsList,
            Map<Long, List<ElementSpecificDataDTO>> dataSegmentsOfPlanZeroInsts,
            List<String> businessUnitList,
            String routeCode,
            Long routeNumber,
            Map<Long, Long> prevSpecInstPkToUpdatedSpecInstSn) throws Exception {
        cloneSpecicInstForOpStepWithPlanZero(
                operationCode,
                stepOrder,
                subStepOrder,
                //GManufacturingPlan toPlan,
                partNumber,
                partRevision,
                planNumber,
                planRevision,
                routingRevision,  // TFS-2506375
                alternate,
                currentBU,
                instructionsList,
                dataSegmentsOfPlanZeroInsts,
                businessUnitList,
                routeCode,
                routeNumber,
                prevSpecInstPkToUpdatedSpecInstSn,
                null, false, null, null, null);
    }

    // Bug 2298887: cache-aware overload. memo/element results in the plan-zero clone are deterministic reads;
    // memoizing them across the per-step calls within one copy turns K*N processings into N (K = OPTEXT steps).
    public void cloneSpecicInstForOpStepWithPlanZero(
            String operationCode, Long stepOrder, Long subStepOrder, String partNumber, String partRevision,
            Long planNumber, Long planRevision, String routingRevision, String alternate, String currentBU,
            List<SnSpecInstructions> instructionsList, Map<Long, List<ElementSpecificDataDTO>> dataSegmentsOfPlanZeroInsts,
            List<String> businessUnitList, String routeCode, Long routeNumber, Map<Long, Long> prevSpecInstPkToUpdatedSpecInstSn,
            Map<String, MemoResponseDTO> memoCache, Map<String, CustomElementGetResponseDTO> elementCache,
            Map<String, List<SnSpecInstructions>> instructionCache) throws Exception {
        cloneSpecicInstForOpStepWithPlanZero(operationCode, stepOrder, subStepOrder, partNumber, partRevision,
                planNumber, planRevision, routingRevision, alternate, currentBU, instructionsList, dataSegmentsOfPlanZeroInsts,
                businessUnitList, routeCode, routeNumber, prevSpecInstPkToUpdatedSpecInstSn, null, false, memoCache, elementCache, instructionCache);
    }

    public void cloneSpecicInstForOpStepWithPlanZero(
                                                    //GRouteOperationSteps step,
                                                    String operationCode,
                                                    Long stepOrder,
                                                     Long subStepOrder,
                                                     //GManufacturingPlan toPlan,
                                                    String partNumber,
                                                     String partRevision,
                                                     Long planNumber,
                                                     Long planRevision,
                                                     String routingRevision,
                                                     String alternate,
                                                     String currentBU,
                                                     List<SnSpecInstructions> instructionsList,
                                                     Map<Long, List<ElementSpecificDataDTO>> dataSegmentsOfPlanZeroInsts,
                                                     List<String> businessUnitList,
                                                     String routeCode,
                                                     Long routeNumber,
                                                     Map<Long, Long> prevSpecInstPkToUpdatedSpecInstSn,
                                                    List<SnSpecInstructions> instructionsToBeCopied,
                                                    boolean fromReportPrinting,
                                                    Map<String, MemoResponseDTO> memoCache,
                                                    Map<String, CustomElementGetResponseDTO> elementCache,
                                                    Map<String, List<SnSpecInstructions>> instructionCache) throws Exception {

        String memoTextConcatenated = "";
        List<Long> attachmentSns  = new ArrayList<>();
        List<Long> attachmentSnsViewableOnly  = new ArrayList<>();
        Set<Long> dataSegmentAlreadyAdded = new HashSet<>();
        List<ElementSpecificDataDTO> dataSegments = new ArrayList<>();
        SnSetupDTO snSetup = snSetUpDAO.getSnSetup(userInfo.getBusinessUnit());
        long concatenatedAttachmentGrp = 0;
        long concatenatedAttachmentGrpViewable = 0;

        if (isNull(instructionsToBeCopied)) {
            // Bug 2298887 (Lever 1): the plan-zero lookup depends only on (operationCode, businessUnitList,
            // substWorkOrder), all constant within one copy. It was being re-run once per copied step, so for K
            // steps sharing a common op code (e.g. OPTEXT) the whole-BU MAX(SPEC_INST_REV) scan ran K times.
            // Cache the result per op code so it runs once per copy instead. The loop below still applies its
            // per-step filters (stepOrder/part) to the shared list, and only reads the entities (never mutates
            // them), so reuse across steps is safe. Assumption-free: same SQL, just not repeated.
            String instrCacheKey = operationCode + "|" + (isNull(businessUnitList) ? "" : String.join(",", businessUnitList));
            if (instructionCache != null && instructionCache.containsKey(instrCacheKey)) {
                instructionsToBeCopied = instructionCache.get(instrCacheKey);
            } else {
                instructionsToBeCopied = manufacturingPlanDAO.getSpecificInstructionsForMfgPlan(
                        operationCode,
                        null,
                        null,
                        0,
                        0,
                        null,
                        null,
                        null,
                        null,
                        businessUnitList,
                        snSetup.getSubstWorkOrder(), // to make thing consistent, though not needed as the filtering is happening below
                        false,                       // shouldIncludeNullStep - matches the previous 11-arg overload
                        instructionCache != null);   // Bug 2298887: gate the BU-scoped MAX scan on the flag (cache active = ON); OFF = original SQL
                // Bug 2298887: when the per-copy cache is active (feature flag ON) this list is fetched once and
                // reused across every step, so impose a deterministic order before caching it. The query has no
                // ORDER BY and the memo/attachment concatenation is order-sensitive; ordering by SPEC_INST_ORDER
                // ("display order preference") with SPEC_INST_SN as a unique tiebreaker makes the concatenation
                // repeatable for op codes with more than one plan-zero instruction. When the flag is OFF
                // (instructionCache == null) the list is left in its original order and re-fetched per step -
                // behavior unchanged from before the fix.
                if (instructionCache != null) {
                    instructionsToBeCopied.sort(
                            Comparator.comparing(SnSpecInstructions::getSpecInstOrder, Comparator.nullsLast(Comparator.naturalOrder()))
                                    .thenComparing(SnSpecInstructions::getSpecInstSn));
                    instructionCache.put(instrCacheKey, instructionsToBeCopied);
                }
            }
        }

        List<Long> instructionPkListThatHasTimeLapseSegment = new ArrayList<>();

        for (SnSpecInstructions instruction : instructionsToBeCopied) {
            if (ignoreInstructionWithPlanZeroForCopy(instruction, snSetup) || (!fromReportPrinting && !allowInstructionWithPlanZeroForCopy(instruction, partNumber, stepOrder, subStepOrder, snSetup))) {
                continue;
            }

            if (instruction.getAttachmentGrp() > 0) {
                concatenatedAttachmentGrp = attachmentsDAO.copyAttachmentGroup("SN", instruction.getAttachmentGrp(),
                        instruction.getBusinessUnit(), "SN", currentBU, concatenatedAttachmentGrp);
            }
            if (instruction.getAttachmentGrpViewable() > 0) {
                concatenatedAttachmentGrpViewable = attachmentsDAO.copyAttachmentGroup("SN", instruction.getAttachmentGrpViewable(),
                        instruction.getBusinessUnit(), "SN", currentBU, concatenatedAttachmentGrpViewable);
            }

            // Don't need to go through instruction logic if instruction is blank.
            if(instruction.getSpecInstMtsn() == null) {
                continue;
            }

            MemoRequestDTO memoRequestDTO = new MemoRequestDTO("SN", instruction.getRStatus(), instruction.getSpecInstMtsn(), instruction.getBusinessUnit());
            String memoCacheKey = instruction.getSpecInstMtsn() + "|" + instruction.getRStatus() + "|" + instruction.getBusinessUnit();
            MemoResponseDTO memoResponseDTO;
            if (memoCache != null && memoCache.containsKey(memoCacheKey)) {
                memoResponseDTO = memoCache.get(memoCacheKey);
            } else {
                memoResponseDTO = memoService.getMemoText(memoRequestDTO, instruction.getBusinessUnit());
                if (memoCache != null) { memoCache.put(memoCacheKey, memoResponseDTO); }
            }
            String currentInstMemoText = memoResponseDTO.getMemoHtml();

            String elementCacheKey = instruction.getSnSpecInstructionsPk() + "|" + instruction.getSpecInstRev() + "|" + instruction.getBusinessUnit();
            CustomElementGetResponseDTO allElements;
            if (elementCache != null && elementCache.containsKey(elementCacheKey)) {
                allElements = elementCache.get(elementCacheKey);
            } else {
                allElements = customDataCaptureService.getElementsByCustomRecord(new CustomElementGetRequestDTO(
                    instruction.getSnSpecInstructionsPk(),
                    instruction.getSpecInstRev(),
                    instruction.getBusinessUnit(),
                    "SNS",
                    "specificInstructions"));

                if (elementCache != null) { elementCache.put(elementCacheKey, allElements); }
            }
            for (CustomElementDTO element : allElements.getElements()) {
                if (dataSegmentAlreadyAdded.contains(element.getElementId())) {
                    String htmlToRemove = getHtmlToRemove(element.getElementId());
                    currentInstMemoText = currentInstMemoText.replace(htmlToRemove, "");
                } else {
                    ElementSpecificDataDTO spec = new ElementSpecificDataDTO();
                    spec.setElementId(element.getElementId());
                    spec.setIsRequired(element.getIsRequired());
                    if ("recordAsset".equals(element.getElementType())) {
                        List<GUiAssetSpecData> assetSpecData = customElementDao.getGUiAssetSpecDataByCustomRecPkAndElementId(
                                allElements.getCustomRecordDetail().getGUiCustomRecordsPk(),
                                element.getElementId(),
                                "specificInstructions");
                        spec.setRecordAssetGroupsGrid(assetSpecData);
                    } else if("timeLapseEvent".equals(element.getElementType()) && !instructionPkListThatHasTimeLapseSegment.contains(instruction.getSnSpecInstructionsPk())) {
                        instructionPkListThatHasTimeLapseSegment.add(instruction.getSnSpecInstructionsPk());
                    }
                    dataSegments.add(spec);
                    dataSegmentAlreadyAdded.add(element.getElementId());
                }
            }

            if (!isNullorEmpty(currentInstMemoText)) {
                if (memoTextConcatenated.length() > 0) {
                    memoTextConcatenated += "<p style=\"margin-bottom:11px;\"><span style=\"font-family:Calibri,sans-serif;color:#000000;font-size:11pt;\">*************************************************</span></p>";
                    memoTextConcatenated += "<br>";
                }
                memoTextConcatenated += currentInstMemoText;
            }
        }

        if (!isNullorEmpty(memoTextConcatenated) || concatenatedAttachmentGrp > 0 || concatenatedAttachmentGrpViewable > 0) {
            SnSpecInstructions concatenatedInstruction = new SnSpecInstructions();
            ZNextId zNextIdStepSN = gRouteCodeDAO.getNext("SN_SPEC_INSTRUCTIONS", currentBU, "SPEC_INST_SN");
            concatenatedInstruction.setOperationCode(operationCode);
            concatenatedInstruction.setSpecInstSn(zNextIdStepSN.getNextId());
            concatenatedInstruction.setSpecInstRev(1);
            concatenatedInstruction.setPlanNumber(planNumber);
            concatenatedInstruction.setPlanRevision(planRevision);
            concatenatedInstruction.setPlanApprovalStatus("NEW");
            concatenatedInstruction.setRecordChanged("F");
            concatenatedInstruction.setWhoModified(userInfo.getLoginId());
            concatenatedInstruction.setDateModified(dateUtils.getCurrentUTCDate());
            concatenatedInstruction.setWorkOrder(snSetup.getSubstWorkOrder());
            concatenatedInstruction.setPartNumber(isNullorEmpty(partNumber) ? snSetup.getSubstPartNumber() : partNumber);
            concatenatedInstruction.setPartRevision(isNullorEmpty(partRevision) ? snSetup.getSubstPartRevSpecInst() : partRevision);
            concatenatedInstruction.setRoutingRevision(routingRevision);
            concatenatedInstruction.setAlternate(alternate);
            concatenatedInstruction.setStepOrder(stepOrder);
            concatenatedInstruction.setStepOrderSub(subStepOrder);
            concatenatedInstruction.setRouteCode(routeCode);
            concatenatedInstruction.setRouteNumber(routeNumber);
            concatenatedInstruction.setRStatus("A");
            concatenatedInstruction.setBusinessUnit(currentBU);
            concatenatedInstruction.setSpecInstMtsn(memoService.saveMemoHtml("SN", currentBU, memoTextConcatenated, null));
            concatenatedInstruction.setAttachmentGrp(concatenatedAttachmentGrp);
            concatenatedInstruction.setAttachmentGrpViewable(concatenatedAttachmentGrpViewable);
            copyAttachmentsAndUpdateDmWhereUsed(concatenatedInstruction, false);
            instructionsList.add(concatenatedInstruction);
            if (dataSegments.size() > 0) {
                dataSegmentsOfPlanZeroInsts.put(concatenatedInstruction.getSpecInstSn(), dataSegments);
            }
            for(Long instructionPk : instructionPkListThatHasTimeLapseSegment) {
                prevSpecInstPkToUpdatedSpecInstSn.put(instructionPk, concatenatedInstruction.getSpecInstSn());
            }
        }
    }

    public void copyAttachmentsAndUpdateDmWhereUsed(SnSpecInstructions instruction, boolean copyAttachments) throws Exception {
        if (copyAttachments) {
            if (instruction.getAttachmentGrp() > 0) {
                instruction.setAttachmentGrp(attachmentsDAO.copyAttachmentGroup(
                        "SN", instruction.getAttachmentGrp(), instruction.getBusinessUnit(),
                        "SN", instruction.getBusinessUnit()));
            }
            if (instruction.getAttachmentGrpViewable() > 0) {
                instruction.setAttachmentGrpViewable(attachmentsDAO.copyAttachmentGroup(
                        "SN", instruction.getAttachmentGrpViewable(), instruction.getBusinessUnit(),
                        "SN", instruction.getBusinessUnit()));
            }
        }
        DmWhereUsedDTO dmWhereUsedDTO = getDmWhereUsedDTO(instruction);
        dmDocumentService.updateDmWhereUsedList(new DmWhereUsedRequestDTO(List.of(dmWhereUsedDTO)));
    }

    private DmWhereUsedDTO getDmWhereUsedDTO(SnSpecInstructions instruction) {
        DmWhereUsedDTO dmWhereUsedDTO = new DmWhereUsedDTO();
        dmWhereUsedDTO.setAttachmentGrp(instruction.getAttachmentGrp());
        dmWhereUsedDTO.setModuleType("SN");
        dmWhereUsedDTO.setBusinessUnit(instruction.getBusinessUnit());
        dmWhereUsedDTO.setAttachBarName("Instruction");
        dmWhereUsedDTO.setPartAssetNum(instruction.getPartNumber());
        dmWhereUsedDTO.setPlanNumber(String.valueOf(instruction.getPlanNumber()));
        dmWhereUsedDTO.setPlanRevision(String.valueOf(instruction.getPlanRevision()));
        dmWhereUsedDTO.setOperationCode(instruction.getOperationCode());
        dmWhereUsedDTO.setSeqSuppNum(String.valueOf(instruction.getSpecInstSn()));
        return dmWhereUsedDTO;
    }
}
