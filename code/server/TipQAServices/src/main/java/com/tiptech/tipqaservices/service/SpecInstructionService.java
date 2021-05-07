// LINT_TAG 9AFD75D63567E8F78FA3F6FE15B9F79D7A7D835EDF3371CAFAEBAA7D837F83D6
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.*;
import com.tiptech.tipqadatamodel.domain.GUiAssetSpecData;
import com.tiptech.tipqadatamodel.domain.SnGrpToAttach;
import com.tiptech.tipqadatamodel.domain.SnSpecInstructions;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import com.tiptech.tipqadatamodel.dto.*;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqaservices.dto.CustomElementGetRequestDTO;
import com.tiptech.tipqaservices.dto.CustomElementGetResponseDTO;
import com.tiptech.tipqaservices.dto.MemoRequestDTO;
import com.tiptech.tipqaservices.dto.MemoResponseDTO;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.SessionFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

import java.io.IOException;
import java.sql.SQLException;
import java.util.*;

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import static java.util.Objects.isNull;

@Service(value = "SpecInstructionService")
@Scope("singleton")
public class SpecInstructionService {

    final static Logger logger = LogManager.getLogger(SpecInstructionService.class);

    @Autowired
    private GdProgramToLoginDAO gdProgramToLoginDAO;
    
    @Autowired
    private BusinessUnitService businessUnitService;
    
    @Autowired
    private UserInfo userInfo;
    
    @Autowired
    private DateUtils dateUtils;
    
    @Autowired
    private AccessControlDAO accessControlDAO;
    
    @Autowired
    private GPlanningTypeDAO gPlanningTypeDAO;
    
    @Autowired
    private ProjectDAO projectDAO;
    
    @Autowired
    private GdProjectToLoginDAO gdProjectToLoginDAO;
    
    @Autowired
    private GRouteCodeDAO gRouteCodeDAO;
    
    @Autowired
    private GRouteOperationStepsDAO gRouteOperationStepsDAO;
    
    @Autowired
    private OperationDAO operationDAO;
    
    @Autowired
    private RoutingCodeService routingCodeService;
    
    @Autowired
    private ManufacturingPlanDAO manufacturingPlanDAO;
    
    @Autowired
    private QueryService queryService;
    
    @Autowired
    private MemoService memoService;
    
    @Autowired
    private ItemDAO itemDAO;
    
    @Autowired
    private ShopFloorDAO shopFloorDAO;
    
    @Autowired
    private WorkOrderDAO workOrderDAO;
    
    @Autowired
    private WorkOrderOperationStepsDAO workOrderOperationStepsDAO;
    
    @Autowired
    private SnSpecInstDAO snSpecInstDAO;
    
    @Autowired
    private OperationCodeService operationCodeService;
    
    @Autowired
    private CustomDataCaptureService customDataCaptureService;
    
    @Autowired
    private ShopFloorService shopFloorService;
    
    @Autowired
    private UserDAO userDAO;
    
    @Autowired
    private SessionFactory sessionFactory;
    
    //@Autowired
    //private ServletContext context;
    
    @Autowired
    private ReportService reportService;
    
    @Autowired
    private CustomElementDAO customElementDAO;

    @Autowired
    private WorkOrderService workOrderSerive;

    @Autowired
    private CustomElementDAO customElementDao;

    @Autowired
    private UtilService utilService;

    @Autowired
    private UtilDAO utilDAO;

    @Autowired
    private SnSetupDAO snSetUpDAO;

    @Autowired
    private AttachmentsDAO attachmentsDAO;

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
                (!isNull(instruction.getPartRevision()) && !snSetup.getSubstPartRev().equals(instruction.getPartRevision()));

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

    private Long updateAttachmentGrpsOfInstruction(List<Long> snList, String businessUnit) {
        if (snList.size() > 0) {
            List<SnGrpToAttach> saveList = new ArrayList<>();
            Long attachmentGrp = attachmentsDAO.getNextAttachmentGrp("SN_GRP_TO_ATTACH", businessUnit);
            for (Long sn : snList) {
                saveList.add(new SnGrpToAttach(0, attachmentGrp, sn, 0, "A", businessUnit));
            }
            manufacturingPlanDAO.saveOrUpdateObjects(saveList);
            return attachmentGrp;
        } else {
            return 0L;
        }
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
                                                     String mrpRouteRev,
                                                     String alternate,
                                                     String currentBU,
                                                     List<SnSpecInstructions> instructionsList,
                                                     Map<Long, List<ElementSpecificDataDTO>> dataSegmentsOfPlanZeroInsts,
                                                     List<String> businessUnitList,
                                                     String routeCode,
                                                     Long routeNumber) throws SQLException, IOException {


        String memoTextConcatenated = "";
        List<Long> attachmentSns  = new ArrayList<>();
        List<Long> attachmentSnsViewableOnly  = new ArrayList<>();
        Set<Long> dataSegmentAlreadyAdded = new HashSet<>();
        List<ElementSpecificDataDTO> dataSegments = new ArrayList<>();
        SnSetupDTO snSetup = snSetUpDAO.getSnSetup(userInfo.getBusinessUnit());

        List<SnSpecInstructions> instructionsToBeCopied = manufacturingPlanDAO.getSpecificInstructionsForMfgPlan(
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
                snSetup.getSubstWorkOrder()); // to make thing consistent, though not needed as the filtering is happening below

        for (SnSpecInstructions instruction : instructionsToBeCopied) {
            if (ignoreInstructionWithPlanZeroForCopy(instruction, snSetup) || !allowInstructionWithPlanZeroForCopy(instruction, partNumber, stepOrder, subStepOrder, snSetup)) {
                continue;
            }

            copyInstructionAttachmentsSns(instruction, attachmentSns, attachmentSnsViewableOnly);

            MemoRequestDTO memoRequestDTO = new MemoRequestDTO("SN", instruction.getRStatus(), instruction.getSpecInstMtsn(), instruction.getBusinessUnit());
            MemoResponseDTO memoResponseDTO = memoService.getMemoText(memoRequestDTO, instruction.getBusinessUnit());
            String currentInstMemoText = memoResponseDTO.getMemoHtml();

            CustomElementGetResponseDTO allElements = customDataCaptureService.getElementsByCustomRecord(new CustomElementGetRequestDTO(
                    instruction.getSnSpecInstructionsPk(),
                    instruction.getSpecInstRev(),
                    instruction.getBusinessUnit(),
                    "SNS",
                    "specificInstructions"));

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
                    }
                    dataSegments.add(spec);
                    dataSegmentAlreadyAdded.add(element.getElementId());
                }
            }

            if (!isNullorEmpty(currentInstMemoText)) {
                if (memoTextConcatenated.length() > 0) {
                    memoTextConcatenated += "<p style=\"margin-bottom:11px;\"><span style=\"font-family:Calibri,sans-serif;color:#000000;font-size:11pt;\">*************************************************</span></p>";
                }
                memoTextConcatenated += currentInstMemoText;
            }
        }

        if (!isNullorEmpty(memoTextConcatenated)) {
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
            concatenatedInstruction.setDateModified(dateUtils.getCurrentDBDate());
            concatenatedInstruction.setWorkOrder(snSetup.getSubstWorkOrder());
            concatenatedInstruction.setPartNumber(isNullorEmpty(partNumber) ? snSetup.getSubstPartNumber() : partNumber);
            concatenatedInstruction.setPartRevision(isNullorEmpty(partRevision) ? snSetup.getSubstPartRev() : partRevision);
            concatenatedInstruction.setMrpRouteRev(mrpRouteRev);
            concatenatedInstruction.setAlternate(alternate);
            concatenatedInstruction.setStepOrder(stepOrder);
            concatenatedInstruction.setStepOrderSub(subStepOrder);
            concatenatedInstruction.setRouteCode(routeCode);
            concatenatedInstruction.setRouteNumber(routeNumber);
            concatenatedInstruction.setRStatus("A");
            concatenatedInstruction.setBusinessUnit(currentBU);
            concatenatedInstruction.setSpecInstMtsn(memoService.saveMemoHtml("SN", currentBU, memoTextConcatenated, null));
            concatenatedInstruction.setAttachmentGrp(updateAttachmentGrpsOfInstruction(attachmentSns, currentBU));
            concatenatedInstruction.setAttachmentGrpViewable(updateAttachmentGrpsOfInstruction(attachmentSnsViewableOnly, currentBU));
            instructionsList.add(concatenatedInstruction);
            if (dataSegments.size() > 0) {
                dataSegmentsOfPlanZeroInsts.put(concatenatedInstruction.getSpecInstSn(), dataSegments);
            }
        }
    }
}
