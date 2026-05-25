// LINT_TAG 6D82122AFA4C6B67694CA3C2C405500AF673669E4DBF6F3E4B3BA62472FC6A70
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.AttachmentsDAO;
import com.tiptech.tipqadatamodel.dao.CustomElementDAO;
import com.tiptech.tipqadatamodel.dao.DeviceApprovalDAO;
import com.tiptech.tipqadatamodel.dao.ItemDAO;
import com.tiptech.tipqadatamodel.dao.SnSetupDAO;
import com.tiptech.tipqadatamodel.dao.TcmInventoryDAO;
import com.tiptech.tipqadatamodel.dao.TraceableConfigurationListDAO;
import com.tiptech.tipqadatamodel.dao.WorkOrderDAO;
import com.tiptech.tipqadatamodel.domain.TraceableCustomData;
import com.tiptech.tipqadatamodel.domain.GItemMaster;
import com.tiptech.tipqadatamodel.domain.GWorkOrderOperationSteps;
import com.tiptech.tipqadatamodel.domain.GWorkOrders;
import com.tiptech.tipqadatamodel.domain.ImMaterialAllocation;
import com.tiptech.tipqadatamodel.domain.SnLowerLevel;
import com.tiptech.tipqadatamodel.domain.SnLowerLevelExt;
import com.tiptech.tipqadatamodel.domain.SnTransHist;
import com.tiptech.tipqadatamodel.domain.SnUpperLevel;
import com.tiptech.tipqadatamodel.dto.ApproveDeviceApprovalRequestDTO;
import com.tiptech.tipqadatamodel.dto.DMDocumentDTO;
import com.tiptech.tipqadatamodel.dto.DeviceApprovalCorrectDTO;
import com.tiptech.tipqadatamodel.dto.DeviceApprovalIpRecordDTO;
import com.tiptech.tipqadatamodel.dto.DeviceApprovalNonconformDTO;
import com.tiptech.tipqadatamodel.dto.DeviceApprovalRequestDTO;
import com.tiptech.tipqadatamodel.dto.DeviceApprovalResponseDTO;
import com.tiptech.tipqadatamodel.dto.WorkOrderValidationDTO;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.tiptech.tipqadatamodel.dto.DeviceApprovalRiRecordDTO;
import com.tiptech.tipqadatamodel.dto.GWorkOrderStepRoutingDTO;
import com.tiptech.tipqadatamodel.dto.SnSetupDTO;
import com.tiptech.tipqadatamodel.dto.SnUpperLevelDTO;
import com.tiptech.tipqadatamodel.enums.ItemMasterHoldCheck;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.ItemMasterHoldRequestDTO;
import com.tiptech.tipqaservices.dto.ItemMasterHoldResponseDTO;
import com.tiptech.tipqaservices.dto.SnSetupRequestDTO;
import com.tiptech.tipqaservices.dto.SnSetupResponseDTO;
import com.tiptech.tipqaservices.dto.SnUpperLevelListRepsonseDTO;
import com.tiptech.tipqaservices.dto.TcApprovePassFailResponseDTO;
import com.tiptech.tipqaservices.dto.TcGetRequestDTO;
import com.tiptech.tipqaservices.dto.TcMassApproveRequestDTO;
import com.tiptech.tipqaservices.dto.TcMassApproveCompleteResponseDTO;
import org.apache.commons.beanutils.BeanUtils;
import org.apache.logging.log4j.Level;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Collection;
import java.util.Comparator;
import java.util.Iterator;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Objects;
import java.util.stream.Collectors;
import java.util.HashMap;
import java.util.Map;

import static com.tiptech.tipqadatamodel.util.DateUtils.formatDateTime;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import static com.tiptech.tipqaservices.util.DebugUtility.objToString;
import static java.util.Objects.isNull;

/**
 *
 * @author rjw
 */
@Service(value = "DeviceApprovalService")
@Scope("singleton")
public class DeviceApprovalService {

    @Autowired
    private DeviceApprovalDAO deviceApprovalDAO;
    @Autowired
    private ItemDAO itemDAO;
    @Autowired
    private TraceableConfigurationListDAO traceableConfigurationListDAO;
    @Autowired
    private DateUtils dateUtils;
    @Autowired
    private ItemMasterHoldService itemMasterHoldService;
    @Autowired
    private SnSetupDAO snSetupDAO;
    @Autowired
    private UserInfo userInfo;
    @Autowired
    private WorkOrderDAO workOrderDAO;
    @Autowired
    private AttachmentsDAO attachmentsDAO;
    @Autowired
    private TraceableConfigurationListService traceableConfigurationListService;
    @Autowired
    private BusinessUnitService businessUnitService;
    @Autowired
    private TcmInventoryDAO tcmInventoryDAO;
    @Autowired
    private CustomElementDAO customElementDAO;

    final static Logger logger = LogManager.getLogger(DeviceApprovalService.class);

    private int indentLevel = 1;
    private SnSetupDTO snSetup;
    private Boolean snUniquePartSerial = false; //NOPMD
    private Boolean useDeviceHistoryOnly = false;
    private Boolean showFullReport = false;
    private Boolean invokeTrace = false;
    private Boolean exceptionsFound = false;
    private Boolean removeFailChainChildRecs = false;
    private Boolean useAltOpDeviceApproval = false;
    private Boolean showAllNcViewConfig = false;
    private List<WorkOrderValidationDTO> currentWorkOrderValidations;

    private static boolean nullOrEmpty(String s) {
        return s == null || s.isEmpty();
    }

    private static String denull(String s) {
        return StringHelper.denull(s);
    }

    private static String getIndent(int rowLevel) {
        StringBuilder sb = new StringBuilder();
        sb.append(" | ");
        for(int i = 1; i < rowLevel; i++) {
            sb.append(" | ");
        }
        return sb.toString();
    }

    private String getExcept(int rowLevel, String msg) {
        StringBuilder sb = new StringBuilder();
        sb.append(getIndent(rowLevel));
        sb.append("**** EXCEPTION [").append(msg).append("] ****");
        exceptionsFound = true;
        return sb.toString();
    }

    private String getPotentialExcept(int rowLevel, String msg) {
        StringBuilder sb = new StringBuilder();
        sb.append(getIndent(rowLevel));
        sb.append("**** POTENTIAL EXCEPTION [").append(msg).append("] ****");
        exceptionsFound = true;
        return sb.toString();
    }

    private String getWarning(int rowLevel, String msg) {
        StringBuilder sb = new StringBuilder();
        sb.append(getIndent(rowLevel));
        sb.append("**** WARNING [").append(msg).append("] ****");
        return sb.toString();
    }

    public DeviceApprovalResponseDTO approveDeviceApproval(ApproveDeviceApprovalRequestDTO aRequest) throws Exception {
        if(isNull(aRequest)) {
            throw new IllegalArgumentException(objToString(aRequest, ApproveDeviceApprovalRequestDTO.class));
        }
        List<String> resultList = new ArrayList();
        DeviceApprovalResponseDTO responseDTO = new DeviceApprovalResponseDTO();
        DeviceApprovalRequestDTO snUpperRequest = new DeviceApprovalRequestDTO();
        BeanUtils.copyProperties(snUpperRequest, aRequest);
        SnUpperLevel oldSnUpperLevel = null;
        if(aRequest.getUlsn() == 0) {
            oldSnUpperLevel = deviceApprovalDAO.getSnUpperLevel(snUpperRequest, false, snSetup);
        } else {
            oldSnUpperLevel = itemDAO.getSnUpperLevel(aRequest.getBusinessUnit(), aRequest.getUlsn());
        }
        String approvalStatus = ((aRequest.getApproved()) ? "T" : "F");
        String checkStatus = ((aRequest.getApproved()) ? "F" : "T");
        if(oldSnUpperLevel != null && "T".equalsIgnoreCase(oldSnUpperLevel.getIsConfigComplete())
                && checkStatus.equalsIgnoreCase(oldSnUpperLevel.getDeviceApproved())) {
            oldSnUpperLevel.setRStatus("I");
            itemDAO.saveSnUpperLevel(oldSnUpperLevel);

            BigDecimal newULRev = oldSnUpperLevel.getUlRev().add(BigDecimal.ONE);

            SnUpperLevel newSnUpperLevel = new SnUpperLevel();
            BeanUtils.copyProperties(newSnUpperLevel, oldSnUpperLevel);
            newSnUpperLevel.setRStatus(("A"));
            newSnUpperLevel.setDeviceApproved(approvalStatus);
            newSnUpperLevel.setUlRev(newULRev);
            newSnUpperLevel.setWhoModified(aRequest.getLoginId());
            newSnUpperLevel.setDateModified(dateUtils.getCurrentUTCDate());
            newSnUpperLevel.setSnUpperLevelPk(0);
            itemDAO.saveSnUpperLevel(newSnUpperLevel);

            SnUpperLevelDTO snUpperLevelDto = new SnUpperLevelDTO();
            BeanUtils.copyProperties(snUpperLevelDto, newSnUpperLevel);
            responseDTO.setSnUpperLevel(snUpperLevelDto);


            //Update ULRev to newULRev on all lower rows and write audit trail.
            List<SnLowerLevel> snLowerLevelList = deviceApprovalDAO.getSnLowerLevel(oldSnUpperLevel);
            SnLowerLevel newSnLowerLevel;
            for(SnLowerLevel aSnLowerLevel : snLowerLevelList) {
                long llsn = traceableConfigurationListDAO.getLlsn(aRequest.getBusinessUnit());
                newSnLowerLevel = new SnLowerLevel();
                BeanUtils.copyProperties(newSnLowerLevel, aSnLowerLevel);
                newSnLowerLevel.setUlRev(newULRev);
                newSnLowerLevel.setLlsn(llsn);
                newSnLowerLevel.setSnLowerLevelPk(0);
                SnLowerLevelExt newSnLowerLevelExt = new SnLowerLevelExt();
                BeanUtils.copyProperties(newSnLowerLevelExt, newSnLowerLevel.getSnLowerLevelExt());
                newSnLowerLevelExt.setSnLowerLevelPk(0);
                newSnLowerLevel.setSnLowerLevelExt(newSnLowerLevelExt);
                newSnLowerLevelExt.setSnLowerLevel(newSnLowerLevel);

                traceableConfigurationListDAO.saveOrUpdateSnLowerLevel(newSnLowerLevel);

                newSnLowerLevel = traceableConfigurationListDAO.getSnLowerLevel(aRequest.getBusinessUnit(), llsn);

                if(traceableConfigurationListService.isMaterialAllocationNeededToAdd(newSnLowerLevel)) {
                    String allocationStatus = "";
                    ImMaterialAllocation imMaterialAllocation = tcmInventoryDAO.getMaterialAllocationByLowerLevelPk(aSnLowerLevel.getSnLowerLevelPk());
                    if(imMaterialAllocation != null && !isNullorEmpty(imMaterialAllocation.getAllocationStatus())) {
                        allocationStatus = imMaterialAllocation.getAllocationStatus();
                    }
                    traceableConfigurationListService.saveMaterialAllocationForLowerLevel(new ArrayList<>(), newSnLowerLevel,
                            newSnUpperLevel.getWorkOrder(), allocationStatus,
                            aRequest.getBusinessUnit(), dateUtils.getCurrentUTCDate(), businessUnitService.getBusinessUnitList(oldSnUpperLevel.getBusinessUnit()),
                            false,
                            (imMaterialAllocation != null && imMaterialAllocation.getTransactionSn() != 0) ? imMaterialAllocation.getTransactionSn() : null,
                            null,0, null, null);
                }
            }

            // Copy upper-level custom element data forward to the new ulRev.
            // Without this, custom fields (sn_textField, sn_textbox, custom
            // textareas, etc.) come back empty on the next load because
            // TRACEABLE_CUSTOM_DATA is keyed by (ulsn, ulRev, elementId) and
            // approval just bumped ulRev. Mirrors the pattern in
            // TraceableConfigurationListService.updateLowerLevel (~line 1944).
            List<TraceableCustomData> upperLevelCustomData = customElementDAO.getTraceableConfigCustomData(
                    newSnUpperLevel.getUlsn(),
                    oldSnUpperLevel.getUlRev(), // OLD ulRev
                    newSnUpperLevel.getBusinessUnit(),
                    null,
                    true
            );
            for (TraceableCustomData customData : upperLevelCustomData) {
                customData.setTraceableCustomDataPk(0);
                customData.setUlRev(newULRev);
                customElementDAO.saveOrUpdateCustomData(customData);
            }

            if(aRequest.getApproved()) {
                resultList.add("*** DEVICE HISTORY HAS BEEN APPROVED ***");
            } else {
                resultList.add("*** DEVICE HISTORY HAS BEEN DISAPPROVED ***");
            }
        }
        responseDTO.setResults(resultList);
        return responseDTO;
    }

    public DeviceApprovalResponseDTO getDeviceApproval(DeviceApprovalRequestDTO aRequest) throws SQLException {
        if(isNull(aRequest)) {
            throw new IllegalArgumentException(objToString(aRequest, DeviceApprovalRequestDTO.class));
        }
        logger.log(Level.DEBUG, aRequest);
        snSetup = snSetupDAO.getSnSetup(aRequest.getBusinessUnit());
        SnUpperLevel snUpperLevel = null;
        if(aRequest.getUlsn() == 0) {
            snUpperLevel = deviceApprovalDAO.getSnUpperLevel(aRequest, false, snSetup);
        } else {
            snUpperLevel = itemDAO.getSnUpperLevel(aRequest.getBusinessUnit(), aRequest.getUlsn());
        }
        exceptionsFound = false;
        indentLevel = 1;
        currentWorkOrderValidations = new ArrayList<>();

        StringBuilder sbDeviceInfo = new StringBuilder(200);
        sbDeviceInfo.append("Part Number ");
        if(!nullOrEmpty(aRequest.getPartNumber())) {
            sbDeviceInfo.append(aRequest.getPartNumber());
        }
        sbDeviceInfo.append(" / Serial Number ");
        if(!nullOrEmpty(aRequest.getSerialNumber())) {
            sbDeviceInfo.append(aRequest.getSerialNumber());
        }
        sbDeviceInfo.append(" / Lot Code ");
        if(!nullOrEmpty(aRequest.getLotCode())) {
            sbDeviceInfo.append(aRequest.getLotCode());
        }
        sbDeviceInfo.append(" / Date Code ");
        if(!nullOrEmpty(aRequest.getDateCode())) {
            sbDeviceInfo.append(aRequest.getDateCode());
        }
        sbDeviceInfo.append(" / Heat Code ");
        if(!nullOrEmpty(aRequest.getHeatCode())) {
            sbDeviceInfo.append(aRequest.getHeatCode());
        }
        sbDeviceInfo.append(" / Trace Code ");
        if(!nullOrEmpty(aRequest.getTraceCode())) {
            sbDeviceInfo.append(aRequest.getTraceCode());
        }
        sbDeviceInfo.append(" / Work Order ");
        if(!nullOrEmpty(aRequest.getOrderNum())) {
            sbDeviceInfo.append(aRequest.getOrderNum());
        }
        sbDeviceInfo.append(" / Inventory Item Number ");
        if(!nullOrEmpty(aRequest.getInventoryItemNumber())) {
            sbDeviceInfo.append(aRequest.getInventoryItemNumber());
        }

        DeviceApprovalResponseDTO responseDTO = new DeviceApprovalResponseDTO();
        responseDTO.setCanApprove(Boolean.FALSE);

        List<String> resultList = new ArrayList();

        if(snUpperLevel == null) {
            logger.log(Level.DEBUG, "snUpperLevel is null");
            responseDTO.setDeviceApproved(Boolean.FALSE);
            responseDTO.setIsConfigComplete(Boolean.FALSE);
            responseDTO.setDeviceHistoryExists(Boolean.FALSE);
            resultList.add("*** DEVICE HISTORY NOT FOUND ***");
            resultList.add(sbDeviceInfo.toString());
            responseDTO.setResults(resultList);
            return responseDTO;
        } else {
            logger.log(Level.DEBUG, "snUpperLevel is not null");
            responseDTO.setDeviceApproved(snUpperLevel.getDeviceApproved().equalsIgnoreCase("T"));
            responseDTO.setIsConfigComplete(snUpperLevel.getIsConfigComplete().equalsIgnoreCase("T"));
            responseDTO.setDeviceHistoryExists(Boolean.TRUE);
            if(aRequest.getCheckException() && responseDTO.getDeviceApproved()) {
                logger.log(Level.DEBUG, "Device History was already approved");
                resultList.add("*** DEVICE HISTORY WAS ALREADY APPROVED ***");
                resultList.add(sbDeviceInfo.toString());
                responseDTO.setResults(resultList);
                return responseDTO;
            }
        }

        // If we're still here we need to start looking for the details and see
        //  if this can be approved or there are warnings
        if(responseDTO.getDeviceHistoryExists()
                && !responseDTO.getDeviceApproved()) {
            snUniquePartSerial = Objects.equals(snSetup.getSnUniqueOrSnPn(), "P");
            invokeTrace = Objects.equals(snSetup.getInvokeTraceControlDevice(), "T");
            removeFailChainChildRecs = false;//Objects.equals(snSetup.getRemoveFailChainChildRecs(), "T");
            useAltOpDeviceApproval = Objects.equals(snSetup.getUseAltOpDeviceApproval(), "T");
            useDeviceHistoryOnly = true;//Objects.equals(Boolean.TRUE, aRequest.getUseDeviceHistoryRecordsOnly());
            showFullReport = Objects.equals(Boolean.FALSE, aRequest.getCheckException());
            showAllNcViewConfig = Objects.equals(snSetup.getShowAllNcViewConfig(), "T");

            logger.log(Level.DEBUG, "Load Device History");
            List<String> resultHist = loadDeviceHistory(snUpperLevel, null, aRequest);

            if(showFullReport) {
                logger.log(Level.DEBUG, "Show Full Report is true");
                resultList.add("*** DEVICE HISTORY FOUND ***");
                resultList.add("");
            } else {
                if(exceptionsFound) {
                    logger.log(Level.DEBUG, "Show Full Report is false and there are exceptions");
                    resultList.add("*** DEVICE HISTORY EXCEPTIONS WERE FOUND - CANNOT APPROVE ***");
                    resultList.add("");
                } else {
                    logger.log(Level.DEBUG, "Show Full Report is false and there are no exceptions");
                    resultList.add("*** NO DEVICE HISTORY EXCEPTIONS WERE FOUND - READY FOR APPROVAL ***");
                    responseDTO.setCanApprove(Boolean.TRUE);
                    resultList.add("");
                }
            }

            logger.log(Level.DEBUG, "Adding exceptions to the result list : " + resultHist.toString());
            resultList.addAll(resultHist);
            logger.log(Level.DEBUG, "Setting results list : " + resultList.toString());
            responseDTO.setResults(resultList);
            responseDTO.setWorkOrderValidations(currentWorkOrderValidations);
            logger.log(Level.DEBUG, "Setting work order validations : " + currentWorkOrderValidations.size() + " validations found");
        }
        return responseDTO;
    }

    private SnUpperLevel convertLowerToUpper(SnLowerLevel snLowerLevel) {
        if(isNull(snLowerLevel)) {
            throw new IllegalArgumentException(objToString(snLowerLevel, SnLowerLevel.class));
        }
        SnUpperLevel snUpperLevel = new SnUpperLevel();
        snUpperLevel.setBusinessUnit(snLowerLevel.getBusinessUnit());
        snUpperLevel.setUlPartNumber(snLowerLevel.getLlPartNumber());
        snUpperLevel.setUlSerialNumber(snLowerLevel.getLlSerialNumber());
        snUpperLevel.setUlsn(snLowerLevel.getLlUlsn());
        snUpperLevel.setUlLotCode(snLowerLevel.getLotCode());
        snUpperLevel.setUlDateCode(snLowerLevel.getDateCode());
        snUpperLevel.setUlHeatCode(snLowerLevel.getHeatCode());
        snUpperLevel.setUlTraceCode(snLowerLevel.getTraceCode());
        snUpperLevel.setInventoryItemNumber(!isNull(snLowerLevel.getSnLowerLevelExt()) ? snLowerLevel.getSnLowerLevelExt().getInventoryItemNumber() : null);
        snUpperLevel.setDeviceApproved(null);

        return snUpperLevel;
    }

    private String getLineMessage(SnUpperLevel snUpperLevel, Boolean addPartDesc) {
        if(isNull(snUpperLevel)) {
            throw new IllegalArgumentException(objToString(snUpperLevel, SnUpperLevel.class));
        }
        StringBuilder sbMsg = new StringBuilder(200);
        if(indentLevel > 1) {
            sbMsg.append(getIndent(indentLevel)).append(" --->");
        }
        if(!nullOrEmpty(snUpperLevel.getUlSerialNumber())) {
            sbMsg.append("  SN: ").append(snUpperLevel.getUlSerialNumber());
        }
        if(!nullOrEmpty(snUpperLevel.getUlPartNumber())) {
            sbMsg.append("  PN: ").append(snUpperLevel.getUlPartNumber());
        }
        if(addPartDesc) {
            GItemMaster itemMaster = itemDAO.getItemMaster(snUpperLevel.getUlPartNumber(), snUpperLevel.getBusinessUnit());
            if(!nullOrEmpty(itemMaster.getPartDesc())){
                sbMsg.append("  Part Desc: ").append(itemMaster.getPartDesc());
            } else {
                sbMsg.append("  Part Desc: ");
            }
        }
        if(!nullOrEmpty(snUpperLevel.getUlLotCode())) {
            sbMsg.append("  Lot Code: ").append(snUpperLevel.getUlLotCode());
        }
        if(!nullOrEmpty(snUpperLevel.getUlDateCode())) {
            sbMsg.append("  Date Code: ").append(snUpperLevel.getUlDateCode());
        }
        if(!nullOrEmpty(snUpperLevel.getUlHeatCode())) {
            sbMsg.append("  Heat Code: ").append(snUpperLevel.getUlHeatCode());
        }
        if(!nullOrEmpty(snUpperLevel.getUlTraceCode())) {
            sbMsg.append("  Trace Code: ").append(snUpperLevel.getUlTraceCode());
        }
        if(!nullOrEmpty(snUpperLevel.getWorkOrder())) {
            sbMsg.append("  Work Order: ").append(snUpperLevel.getWorkOrder());
        }
        if(!nullOrEmpty(snUpperLevel.getUlReceiverNumber())) {
            sbMsg.append("  Receiver: ").append(snUpperLevel.getUlReceiverNumber());
        }
// not sure if these are needed, think from Lower level only. So they'd have
//  to be passed as params
//        sbMsg.append(" Design Rev: ").append(oldSnUpperLevel.getul());
//        sbMsg.append(" Build Rev: ").append(oldSnUpperLevel.getul());
//        sbMsg.append(" Cust Code: ").append(oldSnUpperLevel.getul());
        if(indentLevel > 1 && !nullOrEmpty(snUpperLevel.getDeviceApproved())) {
//        if (!nullOrEmpty(snUpperLevel.getDeviceApproved())) {
            if(snUpperLevel.getDeviceApproved().equalsIgnoreCase("T")) {
                sbMsg.append(" *** APPROVED ***");
            } else {
                sbMsg.append(" *** UNAPPROVED ***");
            }
        }
        return sbMsg.toString();
    }

    private String getLineMessage(SnUpperLevel snUpperLevel) {
        return getLineMessage(snUpperLevel, false);
    }

    private  boolean isAlterOperation(GWorkOrderOperationSteps opStep){
        return ("A".equals(opStep.getOperationStatus()) && ("Y".equals(opStep.getAltOperation())));
    }

    private boolean traceableValidationCheck(SnLowerLevel lowerLevel, String workOrder, String businessUnit) {
        if(isNullorEmpty(workOrder) || lowerLevel == null ) {
            return true;
        }
        List<GWorkOrderOperationSteps> opStepListFromWO = workOrderDAO.getGWorkOrderOperationSteps(workOrder, businessUnit);
        for(GWorkOrderOperationSteps opStep : opStepListFromWO) {
            if(lowerLevel.getStepOrder() != null && opStep.getStepOrder()==lowerLevel.getStepOrder() &&
                    (lowerLevel.getStepOrderSub() == null || opStep.getStepOrderSub() == lowerLevel.getStepOrderSub())){
                return !isAlterOperation(opStep);
            }
        }
        return true;
    }

    private List<String> checkAttach(String businessUnit, long attachGrp) {
        List<DMDocumentDTO> dtoList = attachmentsDAO.listDMDocumentsForAttachGrp("SN", businessUnit, attachGrp);
        List<String> lines = new ArrayList<>();
        for(DMDocumentDTO dto : dtoList) {
            if (!"REL".equals(dto.getDmStatus())) {
                lines.add(getExcept(indentLevel, "UNAPPROVED LINKED DM DOCUMENT"));
                lines.add(getIndent(indentLevel) + "  -  DM Document Number: " + dto.getDmsn() + "  DM Document Title: " + dto.getDocTitle());
            }
        }
        return lines;
    }

    private List<String> checkRiAttach(String businessUnit, String serialNumber, String partNumber, String lotCode, String dateCode, String heatCode, String traceCode, String inventoryItemNumber) {
        List<DMDocumentDTO> dtoList = attachmentsDAO.listDMDocumentsForRIRecords(businessUnit, serialNumber, partNumber, lotCode, dateCode, heatCode, traceCode, inventoryItemNumber);
        List<String> lines = new ArrayList<>();
        for(DMDocumentDTO dto : dtoList) {
            if (!"REL".equals(dto.getDmStatus())) {
                lines.add(getExcept(indentLevel, "UNAPPROVED LINKED DM DOCUMENT"));
                lines.add(getIndent(indentLevel) + "  -  Receiver Number: " + dto.getReceiverNum() + "  DM Document Number: " + dto.getDmsn() + "  DM Document Title: " + dto.getDocTitle());
            }
        }
        return lines;
    }

    private List<String> loadDeviceHistory(SnUpperLevel snUpperLevel, SnLowerLevel snLowerLevel, DeviceApprovalRequestDTO aRequest) throws SQLException {
        if(isNull(snUpperLevel.getIsConfigComplete()) || isNull(snUpperLevel.getDeviceApproved())) {
            throw new IllegalArgumentException(objToString(snUpperLevel, SnUpperLevel.class));
        }
        if(isNull(aRequest)) {
            throw new IllegalArgumentException(objToString(aRequest, DeviceApprovalRequestDTO.class));
        }

        List<String> resultList = new ArrayList();
        List<String> checkList;
        SnUpperLevel lowerUpperLevel; // = new SnUpperLevel();

        if(aRequest.getPrintPartDesc() != null && aRequest.getPrintPartDesc()) {
            resultList.add(getLineMessage(snUpperLevel, true));
        } else {
            resultList.add(getLineMessage(snUpperLevel));
        }
        List<SnLowerLevel> snLowerLevelList = deviceApprovalDAO.getSnLowerLevel(snUpperLevel);
        resultList.addAll(checkLowerLevelConfirmed(snLowerLevelList, snUpperLevel.getWorkOrder(), snUpperLevel.getBusinessUnit()));

        // Keep here, not in checkUlExceptions. We only want this check if it's
        //  really a UL, but we call checkUlExceptions with a mocked up UL from
        //  the LL
        if(!snUpperLevel.getIsConfigComplete().equalsIgnoreCase("T")) {
            resultList.add(getExcept(indentLevel, "INCOMPLETE CONFIGURATION: The matching Upper Level Traceable Configuration has not been Completed."));
        }
        // If there are lower level records for this, we need to see if this
        //  upper has been approved
        if((indentLevel > 1) && (snLowerLevelList != null) && !snUpperLevel.getDeviceApproved().equalsIgnoreCase("T")) {
            resultList.add(getExcept(indentLevel, "DEVICE NOT APPROVED: The matching Upper Level Traceable Configuration has not been Device Approved"));
        }
        if(snLowerLevel != null) {
            logger.log(Level.DEBUG, "Checking Lower Level Exceptions");
            if(traceableValidationCheck(snLowerLevel, snUpperLevel.getWorkOrder(), snUpperLevel.getBusinessUnit())) {
                resultList.addAll(checkLlExceptions(snLowerLevel));
            }
        }
        logger.log(Level.DEBUG, "Checking Upper Level Exceptions");
        resultList.addAll(checkUlExceptions(snUpperLevel, aRequest.getMasterBusinessUnit(), aRequest));
        if(isNull(snLowerLevelList)) {
            throw new IllegalArgumentException(objToString(snLowerLevelList, List.class));
        }
        // Collect Work Order validations for this level
        if ("T".equals(snSetup.getEvalWoCompFailAsExcept())) {
            List<String> acceptedCombinations = (aRequest.getAcceptedWorkOrderCombinations() != null) ?
                    aRequest.getAcceptedWorkOrderCombinations() : new ArrayList<>();
            List<WorkOrderValidationDTO> levelValidations = checkWorkOrderCompletionStatus(snLowerLevelList, acceptedCombinations);
            currentWorkOrderValidations.addAll(levelValidations);
        }

        for(SnLowerLevel newSnLowerLevel : snLowerLevelList) {
            indentLevel = indentLevel + 1;

            if("Bulk".equals(newSnLowerLevel.getLlSupplyType())){
                continue;
            }

            // get from root request
            DeviceApprovalRequestDTO newRequest = new DeviceApprovalRequestDTO();
            newRequest.setCheckException(aRequest.getCheckException());
            newRequest.setBusinessUnit(aRequest.getBusinessUnit());
            newRequest.setMasterBusinessUnit(aRequest.getMasterBusinessUnit());
            newRequest.setLoginId(aRequest.getLoginId());
            newRequest.setUseDeviceHistoryRecordsOnly(aRequest.getUseDeviceHistoryRecordsOnly());
            // override from lower
            newRequest.setPartNumber(newSnLowerLevel.getLlPartNumber());
            newRequest.setSerialNumber(newSnLowerLevel.getLlSerialNumber());
            newRequest.setHeatCode(newSnLowerLevel.getHeatCode());
            newRequest.setDateCode(newSnLowerLevel.getDateCode());
            newRequest.setLotCode(newSnLowerLevel.getLotCode());
            newRequest.setTraceCode(newSnLowerLevel.getTraceCode());
            newRequest.setOrderNum(newSnLowerLevel.getWorkOrder());
            newRequest.setInventoryItemNumber(!isNull(newSnLowerLevel.getSnLowerLevelExt()) ? newSnLowerLevel.getSnLowerLevelExt().getInventoryItemNumber() : null);
            newRequest.setAcceptedWorkOrderCombinations(aRequest.getAcceptedWorkOrderCombinations());
            lowerUpperLevel = deviceApprovalDAO.getSnUpperLevel(newRequest, true, snSetup);

            if(lowerUpperLevel == null) {
                lowerUpperLevel = convertLowerToUpper(newSnLowerLevel);
                resultList.add("");
                if(aRequest.getPrintPartDesc() != null && aRequest.getPrintPartDesc()) {
                    resultList.add(getLineMessage(lowerUpperLevel,true));
                } else {
                    resultList.add(getLineMessage(lowerUpperLevel));
                }
                logger.log(Level.DEBUG, "Processing Lower Level records - checking Lower Level Exceptions");
                if(traceableValidationCheck(newSnLowerLevel, snUpperLevel.getWorkOrder(), snUpperLevel.getBusinessUnit())) {
                    resultList.addAll(checkLlExceptions(newSnLowerLevel));
                }
                logger.log(Level.DEBUG, "Processing Lower Level records - checking Upper Level Exceptions");
                resultList.addAll(checkUlExceptions(lowerUpperLevel, aRequest.getMasterBusinessUnit(), aRequest, true));
            } else {
                checkList = loadDeviceHistory(lowerUpperLevel, newSnLowerLevel, newRequest);
                resultList.add("");
                resultList.addAll(checkList);
                checkList.clear();
            }
            indentLevel = indentLevel - 1;
        }

        return resultList;
    }

    private List<String> checkLowerLevelConfirmed(List<SnLowerLevel> snLowerLevelList, String workOrder, String businessUnit) throws SQLException {
//        StringBuilder sbMsg = new StringBuilder(200);
        if(isNull(snLowerLevelList)) {
            throw new IllegalArgumentException(objToString(snLowerLevelList, List.class));
        }
        List<String> resultList = new ArrayList();
        if(snSetup.getEnableLowerQaConfirm().equalsIgnoreCase("T")) {
            search:
            {

                for(SnLowerLevel snLowerLevel : snLowerLevelList) {
                    if(!traceableValidationCheck(snLowerLevel, workOrder, businessUnit)) {
                        continue;
                    }
                    if(isNull(snLowerLevel.getQaConfirmed())) {
                        throw new IllegalArgumentException(snLowerLevel.toString());
                    }
                    if(!snLowerLevel.getQaConfirmed().equalsIgnoreCase("T") && !"Bulk".equals(snLowerLevel.getLlSupplyType())) {
                        resultList.add(getExcept(indentLevel, "UNCONFIRMED LOWER LEVEL: There are lower level records in the Traceable Configuration that have not been Confirmed"));
                        break search;
                    }
                }
            }
        }
        return resultList;
    }

    private List<String> checkUlExceptions(SnUpperLevel snUpperLevel, String masterBusinessUnit, DeviceApprovalRequestDTO aRequest) throws SQLException {
        return checkUlExceptions(snUpperLevel, masterBusinessUnit, aRequest, false);
    }

    private List<String> checkUlExceptions(SnUpperLevel snUpperLevel, String masterBusinessUnit, DeviceApprovalRequestDTO aRequest, boolean forLowerLevel) throws SQLException {
        List<String> checkList = new ArrayList(); // = new ArrayList();

        logger.log(Level.DEBUG, "Check ItemMasterHold");
        checkList.addAll(checkItemMasterHold(snUpperLevel, masterBusinessUnit));
        logger.log(Level.DEBUG, "Check Nonconformances");
        checkList.addAll(checkNonconforms(snUpperLevel, true, aRequest));
        if(isNullorEmpty(snSetup.getPvtDvaprSerialNoAcptRidis()) || snSetup.getPvtDvaprSerialNoAcptRidis().equals("T") || snSetup.getShowAllNonUniqTraceByRi().equals("T") || snSetup.getAlwDvaprSerialAccept().equals("T")) {
            logger.log(Level.DEBUG, "Check Receivers");
            checkList.addAll(checkReceivers(snUpperLevel));
        }
        if(isNullorEmpty(snSetup.getPvtDvaprSerialNoAcptIpdis()) || snSetup.getPvtDvaprSerialNoAcptIpdis().equals("T") || snSetup.getShowAllNonUniqTraceByIp().equals("T")) {
            logger.log(Level.DEBUG, "Check Inspections");
            checkList.addAll(checkInspections(snUpperLevel));
        }
        if(isNullorEmpty(snSetup.getShowSerialSntestInspFail()) || snSetup.getShowSerialSntestInspFail().equals("T")) {//if "Show all Serialized SN Test/ Inspection failures as Exceptions in Device Approval" is turned ON, then check T/I, otherwise don't
            logger.log(Level.DEBUG, "Check Test Inspections");
            checkList.addAll(checkTestInspections(snUpperLevel));
        }
        if(isNullorEmpty(snSetup.getPrvntDevApprIncompWoRoute()) || snSetup.getPrvntDevApprIncompWoRoute().equals("T")) {
            logger.log(Level.DEBUG, "Check For Incomplete Inspections");
            checkList.addAll(checkForIncompleteInspection(snUpperLevel));
        }
        if (!forLowerLevel) {
            checkList.addAll(checkAttach(snUpperLevel.getBusinessUnit(), snUpperLevel.getAttachmentGrp()));
            checkList.addAll(checkRiAttach(
                    snUpperLevel.getBusinessUnit(),
                    snUpperLevel.getUlSerialNumber(),
                    snUpperLevel.getUlPartNumber(),
                    snUpperLevel.getUlLotCode(),
                    snUpperLevel.getUlDateCode(),
                    snUpperLevel.getUlHeatCode(),
                    snUpperLevel.getUlTraceCode(),
                    snUpperLevel.getInventoryItemNumber()));
        }
        logger.log(Level.DEBUG, "The UL Exceptions are : " + checkList.toString());
        return checkList;
    }

    private List<String> checkItemMasterHold(SnUpperLevel snUpperLevel, String masterBusinessUnit) throws SQLException {
        if(isNull(snUpperLevel)) {
            throw new IllegalArgumentException(objToString(snUpperLevel, SnUpperLevel.class));
        }
        List<String> resultList = new ArrayList();

        ItemMasterHoldResponseDTO responseDTO = new ItemMasterHoldResponseDTO();
        ItemMasterHoldRequestDTO itemMasterHoldRequestDTO = new ItemMasterHoldRequestDTO();
        itemMasterHoldRequestDTO.setPartNumber(snUpperLevel.getUlPartNumber());
        itemMasterHoldRequestDTO.setBusinessUnit(snUpperLevel.getBusinessUnit());
        itemMasterHoldRequestDTO.setMasterBusinessUnit(masterBusinessUnit);
        itemMasterHoldRequestDTO.setHoldCheck(ItemMasterHoldCheck.DEVICEAPPROVAL);

        try {
            responseDTO = itemMasterHoldService.getItemMasterOnHold(itemMasterHoldRequestDTO);
            if(responseDTO.isIsOnHold()) {
                resultList.add(getExcept(indentLevel, "Cannot perform Device Approval on a Configuration where the Part Number is on Hold"));
            }
        } catch (Exception e) {
            logger.error("DeviceApprovalService.checkItemMasterHold" + e.getMessage());
            responseDTO.setIsOnHold(false);
        }

        if(!responseDTO.isIsOnHold()) {
            itemMasterHoldRequestDTO.setHoldCheck(ItemMasterHoldCheck.GIVEWARNING);
            try {
                responseDTO = itemMasterHoldService.getItemMasterOnHold(itemMasterHoldRequestDTO);
                if(responseDTO.isIsOnHold()) {
                    resultList.add(getWarning(indentLevel, "You are attempting to perform Device Approval on a Configuration where the Part Number is on Hold"));
                }
            } catch (Exception e) {
                logger.error("DeviceApprovalService.checkItemMasterHold" + e.getMessage());
                responseDTO.setIsOnHold(false);
            }
        }
        return resultList;
    }

    public List<String> checkNonconforms(SnUpperLevel snUpperLevel, Boolean isFromException, DeviceApprovalRequestDTO aRequest) throws SQLException {
        if(isNull(snUpperLevel)) {
            throw new IllegalArgumentException(objToString(snUpperLevel, SnUpperLevel.class));
        }

        logger.debug("Received the SN Upper Level Object to check for open Non conformances : " + snUpperLevel);
        List<String> resultList = new ArrayList();
        StringBuilder sbMsg = new StringBuilder(200);
        boolean serialAllocAtWcl;
        boolean autoAllocateSnAtWcl;
        boolean doNotAutoAllocateSnAtWcl;
        boolean checkOpenNc;
        boolean foundException;
        String result;

        // Similar to where we call:  TSnReports.FillNcSerialData
        List<DeviceApprovalNonconformDTO> nonconformList = deviceApprovalDAO.getNonconforms(snUpperLevel, showAllNcViewConfig, snSetup, isFromException);
        logger.trace("DEBUG checkNonconforms - NC List size: " + (nonconformList != null ? nonconformList.size() : 0));
        logger.trace("DEBUG checkNonconforms - Parameters: showAllNcViewConfig=" + showAllNcViewConfig + ", isFromException=" + isFromException);
        
        for(DeviceApprovalNonconformDTO nonconform : nonconformList) {
            logger.debug("Processing Non conformance : " + nonconform);

            sbMsg.setLength(0);
            serialAllocAtWcl = false;
            foundException = false;
            result = "";
            autoAllocateSnAtWcl = nonconform.getAutoAllocateSnAtWcl().equalsIgnoreCase("T");
            doNotAutoAllocateSnAtWcl = !autoAllocateSnAtWcl;

            if(doNotAutoAllocateSnAtWcl && nonconform.getNcStatus().equalsIgnoreCase("WCL")) {
                serialAllocAtWcl = deviceApprovalDAO.getNcClsAllocated(
                        nonconform.getNcsn(),
                        nonconform.getBusinessUnit(),
                        snUpperLevel.getUlSerialNumber(),
                        snUpperLevel.getUlLotCode(),
                        snUpperLevel.getUlDateCode(),
                        snUpperLevel.getUlHeatCode(),
                        snUpperLevel.getUlTraceCode());
            }
            checkOpenNc = (autoAllocateSnAtWcl || (doNotAutoAllocateSnAtWcl && !serialAllocAtWcl));

            if(checkOpenNc && !nonconform.getNcStatus().equalsIgnoreCase("CLS")) {
//                if(isNull(aRequest) || (!isNull(aRequest) && aRequest.getIsCheckOpenNC())){
                sbMsg.append(getExcept(indentLevel, "OPEN NONCONFORMANCE"));
                if(doNotAutoAllocateSnAtWcl && !serialAllocAtWcl) {
                    sbMsg.append(" - ")
                            .append("SERIAL NUMBER ")
                            .append(denull(snUpperLevel.getUlSerialNumber()))
                            .append(" NOT ALLOCATED AT WCL");
                }
                foundException = true;
//                }
            } else {
//                if(isNull(aRequest) || (!isNull(aRequest) && aRequest.getIsCheckClosedNonAcceptedDispoNC())){
                // For lot-code-based NCs (ncOpenNotUnique = "T"), don't pass upper level serial number
                // as the NC was created without a serial number
                List<String> businessUnitListPC = businessUnitService.getChildParentBusinessUnitList(nonconform.getBusinessUnit());
                String serialNumberForDispCheck = "T".equals(nonconform.getNcOpenNotUnique()) ? null : snUpperLevel.getUlSerialNumber();
                result = deviceApprovalDAO.getNcDispInfo(
                        nonconform.getNcsn(),
                        nonconform.getBusinessUnit(),
                        serialNumberForDispCheck,
                        snUpperLevel.getUlPartNumber(),
                        snUpperLevel.getUlLotCode(),
                        snUpperLevel.getUlDateCode(),
                        snUpperLevel.getUlHeatCode(),
                        snUpperLevel.getUlTraceCode(),
                        snUpperLevel.getInventoryItemNumber(),
                        nonconform.getNcDateCls(),
                        businessUnitListPC);
                logger.debug("Result after checking for NC disposition information is :" + result);
                if(result.length() > 0) {
                    sbMsg.append(getExcept(indentLevel, "UNACCEPTABLE NC DISPOSITION"));
                    foundException = true;
                }
//                }
            }

            if(foundException || showFullReport) {
                resultList.add(sbMsg.toString());
                sbMsg.setLength(0);

                sbMsg.append(getIndent(indentLevel));
                sbMsg.append("  -  NC: ").append(denull(nonconform.getNcnumber()));
                sbMsg.append("  Status: ").append(denull(nonconform.getNcStatus()));
                if(nonconform.getNcReceiverNumber() != null) {
                    sbMsg.append("  Receiver Number: ").append(denull(nonconform.getNcReceiverNumber()));
                }
                if(nonconform.getOperationCode() != null) {
                    sbMsg.append("  Operation Code: ").append(denull(nonconform.getOperationCode()));
                }

                if(nonconform.getStepOrder() != null) {
                    sbMsg.append("  Step Order: ");
                    sbMsg.append(String.valueOf(nonconform.getStepOrder()));
                }
                if(nonconform.getStepOrderSub() != null) {
                    sbMsg.append("  Sub Step Order: ");
                    sbMsg.append(String.valueOf(nonconform.getStepOrderSub()));
                }
                sbMsg.append("  Non_unique Traceability: ").append(denull(nonconform.getNcOpenNotUnique()));
                sbMsg.append("  Resp: ").append(denull(nonconform.getNcWhoResp()));
                sbMsg.append(result);
                resultList.add(sbMsg.toString());
                sbMsg.setLength(0);
            }

            resultList.addAll(checkCorrects(nonconform));
        }
        return resultList;
    }

    private List<String> checkCorrects(DeviceApprovalNonconformDTO nonconform) throws SQLException {
        if(isNull(nonconform)) {
            throw new IllegalArgumentException(objToString(nonconform, DeviceApprovalNonconformDTO.class));
        }
        List<String> resultList = new ArrayList();
        if(showFullReport) {
            logger.log(Level.DEBUG, "Check Corrective Actions");
            List<DeviceApprovalCorrectDTO> correctList = deviceApprovalDAO.getCorrectInfo(nonconform.getNcsn(), nonconform.getBusinessUnit());
            StringBuilder sbMsg = new StringBuilder(200);

            for(DeviceApprovalCorrectDTO correct : correctList) {
                sbMsg.setLength(0);
                sbMsg.append(getIndent(indentLevel))
                        .append("  -  CA: ")
                        .append(correct.getCanumber())
                        .append("  Status: ")
                        .append(correct.getCaStatus())
                        .append("  Resp: ")
                        .append(denull(correct.getCaWhoResp()));
                resultList.add(sbMsg.toString());
            }
        }
        return resultList;
    }

    private List<String> checkReceivers(SnUpperLevel snUpperLevel) throws SQLException {
        List<String> resultList = new ArrayList();
        StringBuilder sbMsg = new StringBuilder(200);
        String status;
        Boolean foundException;

        List<DeviceApprovalRiRecordDTO> receiverList = deviceApprovalDAO.getReceiverInfo(snUpperLevel, snSetup);
        for(DeviceApprovalRiRecordDTO receiver : receiverList) {
            sbMsg.setLength(0);
            foundException = false;

            if(!receiver.getAction().equalsIgnoreCase("A")) {

                if(isNullorEmpty(snSetup.getShowAllNonUniqTraceByRi()) || snSetup.getShowAllNonUniqTraceByRi().equals("T")) {
                    resultList.add(getPotentialExcept(indentLevel, "UNACCEPTABLE RECEIVER DISPOSITION"));
                }else if(isNullorEmpty(snSetup.getPvtDvaprSerialNoAcptRidis()) || snSetup.getPvtDvaprSerialNoAcptRidis().equals("T") || snSetup.getAlwDvaprSerialAccept().equals("T")) { //if "Prevent Device Approval for Serial Number without Accept RI Disposition" is turned on
                    resultList.add(getExcept(indentLevel, "UNACCEPTABLE RECEIVER DISPOSITION"));
                }

                foundException = true;
            }
            switch(receiver.getAction()) {
                case "A":
                    status = "Accept";
                    break;
                case "R":
                case "N":
                case "D":
                case "S":
                    status = "Reject";
                    break;
                case "O":
                    status = "Open";
                    break;
                default:
                    throw new IllegalArgumentException("Invalid Receiver Action: " + receiver.getAction());
            }

            if(foundException || showFullReport) {
                sbMsg.append(getIndent(indentLevel))
                        .append("  -  RI: ")
                        .append(receiver.getReceiverNum())
                        .append("  Status: ")
                        .append(status)
                        .append("  Disposition Code: ")
                        .append(denull(receiver.getAction()))
                        .append("  RI Status: ")
                        .append(denull(receiver.getInspStatus()))
                        .append("  PN: ")
                        .append(denull(receiver.getPartNumber()))
                        .append("  Lot Code: ")
                        .append(denull(receiver.getLotCode()))
                        .append("  Date Code: ")
                        .append(denull(receiver.getDateCode()))
                        .append("  Heat Code: ")
                        .append(denull(receiver.getHeatCode()))
                        .append("  Inventory Item Number: ")
                        .append(denull(receiver.getInventoryItemNumber()))
                        .append("  Date Completed: ")
                        .append(denull(formatDateTime(receiver.getDateCompleted())))
                        .append("  Completed By: ")
                        .append(denull(receiver.getInspBy()));
                resultList.add(sbMsg.toString());
            }
        }
        return resultList;
    }

    private List<String> checkInspections(SnUpperLevel snUpperLevel) throws SQLException {
        List<String> resultList = new ArrayList();
        StringBuilder sbMsg = new StringBuilder(200);
        Boolean foundException;

        List<DeviceApprovalIpRecordDTO> inspectionList = deviceApprovalDAO.getInspectionInfo(snUpperLevel, useDeviceHistoryOnly, snSetup);
        for(DeviceApprovalIpRecordDTO inspection : inspectionList) {
            sbMsg.setLength(0);
            foundException = false;
            String inpectionCompletedDate = denull(formatDateTime(inspection.getDateCompleted()));

            if(!inspection.getMrpStatus().equalsIgnoreCase("A")) {
                if(isNullorEmpty(snSetup.getPvtDvaprSerialNoAcptIpdis()) || snSetup.getPvtDvaprSerialNoAcptIpdis().equals("T")) { //Check Serial if "Prevent Device Approval for Serial Number without Accept IP Disposition" is on, else do not
                    resultList.add(getExcept(indentLevel, "UNACCEPTABLE IN-PROCESS DISPOSITION"));
                } else if(isNullorEmpty(snSetup.getShowAllNonUniqTraceByIp()) || snSetup.getShowAllNonUniqTraceByIp().equals("T")) {
                    resultList.add(getPotentialExcept(indentLevel, "UNACCEPTABLE IN-PROCESS DISPOSITION"));
                }
                foundException = true;
            }

            if(foundException || showFullReport) {
                sbMsg.append(getIndent(indentLevel))
                        .append("  -  IP: ")
                        .append(denull(Long.toString(inspection.getIpsn())))
                        .append("  Operation: ")
                        .append(denull(inspection.getOperationCode()))
                        .append("  Status: ")
                        .append(denull(inspection.getMrpStatus()))
                        .append("  SN: ")
                        .append(denull(inspection.getSerialNumber()))
                        .append("  Lot Code: ")
                        .append(denull(inspection.getLotCode()))
                        .append("  Date Code: ")
                        .append(denull(inspection.getDateCode()))
                        .append("  Heat Code: ")
                        .append(denull(inspection.getHeatCode()))
                        .append("  Date Completed: ")
                        .append(inpectionCompletedDate)
                        .append("  Completed By: ")
                        .append(isNullorEmpty(inpectionCompletedDate) ? "" : denull(inspection.getInspBy()));
                resultList.add(sbMsg.toString());
            }
        }
        return resultList;
    }

    private List<String> checkTestInspections(SnUpperLevel snUpperLevel) throws SQLException {
        List<String> resultList = new ArrayList();
        StringBuilder sbMsg = new StringBuilder(200);
        String temp;
        String defectStatus;
        String operation = "";
        long stepOrder = 0L;
        long stepOrderSub = 0L;
        boolean sameOp;

        //Process T/I exceptions only for serialized transactions
        if(nullOrEmpty(snUpperLevel.getUlSerialNumber())) {
            return resultList;
        }

        // rjw 10/11/2016 #32602 - Fix sorting issue, Hashmap doesn't sort, LinkedHashMap preserves order.
        //  So just add it in correct order and retrieve values by keyset order
        LinkedHashMap<Integer, String> opMap = new LinkedHashMap();
        List<GWorkOrderOperationSteps> operationStepsList = deviceApprovalDAO.getWorkOrderOperationStepsForTestInspections(
                snUpperLevel, useAltOpDeviceApproval, useDeviceHistoryOnly);
        if (!isNull(operationStepsList) && !operationStepsList.isEmpty()) {
            operationStepsList = operationStepsList.stream()
                    .sorted(Comparator.comparingLong(GWorkOrderOperationSteps::getStepOrder)
                            .thenComparingLong(GWorkOrderOperationSteps::getStepOrderSub)).collect(Collectors.toList());
        }

        for(GWorkOrderOperationSteps operationStep : operationStepsList) {
            sbMsg.setLength(0);
            sbMsg.append(operationStep.getOperationCode())
                    .append(" Step Order: ")
                    .append(operationStep.getStepOrder())
                    .append(" Sub Step Order: ")
                    .append(operationStep.getStepOrderSub());
            opMap.put(opMap.size(), sbMsg.toString());
            logger.log(Level.DEBUG, "Added Work Order Operation Step " + sbMsg.toString());
        }

        List<SnTransHist> snTransHistList = deviceApprovalDAO.getSnTransHists(snUpperLevel,
                 useDeviceHistoryOnly, removeFailChainChildRecs);

        for(SnTransHist snTransHist : snTransHistList) {
            sbMsg.setLength(0);
            sbMsg.append(snTransHist.getOperation())
                    .append(" Step Order: ")
                    .append(snTransHist.getStepOrder())
                    .append(" Sub Step Order: ")
                    .append(snTransHist.getStepOrderSub());
            temp = sbMsg.toString();
            opMap.values().remove(temp);
            logger.log(Level.DEBUG, "Removed Work Order Operation Step " + sbMsg.toString());

            if(nullOrEmpty(snTransHist.getDefectnum()) || ("0".equals(snTransHist.getDefectnum()))) {
                defectStatus = "Accept";
            } else {
                defectStatus = "Reject";
            }

            sameOp = Objects.equals(snTransHist.getOperation(), operation)
                    && Objects.equals(snTransHist.getStepOrder(), stepOrder)
                    && Objects.equals(snTransHist.getStepOrderSub(), stepOrderSub);

            //mwi 4/29/2016 #32455 - we need to set these values after doing the compare above
            operation = (snTransHist.getOperation() == null ? "" : snTransHist.getOperation());
            stepOrder = (snTransHist.getStepOrder() == null ? 0 : snTransHist.getStepOrder());
            stepOrderSub = (snTransHist.getStepOrderSub() == null ? 0 : snTransHist.getStepOrderSub());

            logger.log(Level.DEBUG, "Check for Failed T/I Operation");
            if(showFullReport || (!sameOp && ("Reject".equals(defectStatus)))) {
                logger.log(Level.DEBUG, "Failed T/I Operation Found");
                if(("Reject".equals(defectStatus)) && (!Objects.equals(snTransHist.getOperation(), operation))) {
                    logger.log(Level.DEBUG, "Add Failed T/I Operation Found");
                    resultList.add(getExcept(indentLevel, "FAILED T/I OPERATION"));
                }
                sbMsg.setLength(0);
                sbMsg.append(getIndent(indentLevel));
                sbMsg.append("  - T/I-Operation Code: ")
                        .append(temp)
                        .append(" Status: ")
                        .append(defectStatus);
                if(snTransHist.getOpdatetime() != null) {
                    sbMsg.append(snTransHist.getOpdatetime().toString());
                }
                sbMsg.append(" Completed By: ")
                        .append(denull(snTransHist.getOperator()));
                resultList.add(sbMsg.toString());
            }
        }
        logger.log(Level.DEBUG, "Check for Missing T/I Operation");
        if(!opMap.isEmpty()) {
            logger.log(Level.DEBUG, "Missing T/I Operation found");
            resultList.add(getExcept(indentLevel, "MISSING T/I OPERATION: "));
            sbMsg.setLength(0);
            Collection<String> values = opMap.values();
            for(Iterator<String> i = values.iterator(); i.hasNext();) {
                resultList.add(getIndent(indentLevel) + "  -  " + i.next());
            }
        }

        return resultList;
    }

    private List<String> checkForIncompleteInspection(SnUpperLevel snUpperLevel) throws SQLException {
        List<String> resultList = new ArrayList();
        StringBuilder sbMsg = new StringBuilder(200);
        Boolean foundException;
        String workOrder = "";
        boolean useLotCodeAsWOForLowerLevel = false;
        useLotCodeAsWOForLowerLevel = ((indentLevel > 1) && !isNullorEmpty(snSetup.getEvalLlLotCodeAsWo()) && snSetup.getEvalLlLotCodeAsWo().equals("T"));
        if(useLotCodeAsWOForLowerLevel) {
            workOrder = snUpperLevel.getUlLotCode();
        } else {
            workOrder = snUpperLevel.getWorkOrder();
        }
        GWorkOrders workOrderObj = workOrderDAO.getGWorkOrder(workOrder, snUpperLevel.getBusinessUnit());
        List<GWorkOrderStepRoutingDTO> gWoRoutingStepList = null;
        if(workOrderObj != null && StringHelper.areEqual(snUpperLevel.getUlPartNumber(), workOrderObj.getPartNumber())) {
            gWoRoutingStepList = deviceApprovalDAO.getWoOperationRoutingSteps(snUpperLevel.getBusinessUnit(), workOrder, snSetup);
        }
        if (!isNull(gWoRoutingStepList) && !gWoRoutingStepList.isEmpty()) {
            gWoRoutingStepList = gWoRoutingStepList.stream()
                    .sorted(Comparator.comparingLong(GWorkOrderStepRoutingDTO::getStepOrder)
                            .thenComparingLong(GWorkOrderStepRoutingDTO::getStepOrderSub)).collect(Collectors.toList());
            for(GWorkOrderStepRoutingDTO gWoRoutingStep : gWoRoutingStepList) {
                sbMsg.setLength(0);
                foundException = false;

                if(!gWoRoutingStep.getOperationStatus().equalsIgnoreCase("C")) {
                    resultList.add(getExcept(indentLevel, "INCOMPLETE INSPECTION OPERATION"));
                    foundException = true;
                }

                if(foundException || showFullReport) {
                    sbMsg.append(getIndent(indentLevel))
                            .append("  -  WO: ")
                            .append(denull(gWoRoutingStep.getWorkOrder()))
                            .append("  Operation: ")
                            .append(denull(gWoRoutingStep.getOperationCode()))
                            .append("  Step Order: ")
                            .append(denull(String.valueOf(gWoRoutingStep.getStepOrder())))
                            .append("  Step Order Sub: ")
                            .append(denull(String.valueOf(gWoRoutingStep.getStepOrderSub())));
                    resultList.add(sbMsg.toString());
                }
            }
        }
        return resultList;
    }

    private List<String> checkLlExceptions(SnLowerLevel snLowerLevel) throws SQLException {
        if(isNull(snLowerLevel.getAllowRevDifference())) {
            throw new IllegalArgumentException(objToString(snLowerLevel, SnLowerLevel.class));
        }

        List<String> resultList = new ArrayList();
        String trace = checkTraceability(snLowerLevel);

        if(!trace.isEmpty()) {
            resultList.add(trace);
        }

        resultList.addAll(checkAttach(snLowerLevel.getBusinessUnit(), snLowerLevel.getAttachmentGrp()));
        resultList.addAll(checkRiAttach(
                snLowerLevel.getBusinessUnit(),
                snLowerLevel.getLlSerialNumber(),
                snLowerLevel.getLlPartNumber(),
                snLowerLevel.getLotCode(),
                snLowerLevel.getDateCode(),
                snLowerLevel.getHeatCode(),
                snLowerLevel.getTraceCode(),
                !isNull(snLowerLevel.getSnLowerLevelExt()) ? snLowerLevel.getSnLowerLevelExt().getInventoryItemNumber() : null));

        if(snSetup.getActivateRevDiffCheck().equalsIgnoreCase("T")
                && snLowerLevel.getAllowRevDifference().equalsIgnoreCase("F")
                && !Objects.equals(snLowerLevel.getLlPartRevision(), snLowerLevel.getLlDesignRevision())) {
            resultList.add(getExcept(indentLevel, "REVISION MISMATCH: Lower Level Build Revision does not match Lower Level Design Revision"));
        }

        return resultList;
    }

    private String checkTraceability(SnLowerLevel snLowerLevel) {
        if(isNull(snLowerLevel)) {
            throw new IllegalArgumentException(objToString(snLowerLevel, SnLowerLevel.class));
        }
        String response = "";

        if(invokeTrace) {
            StringBuilder sbMsg = new StringBuilder(200);
            if(Objects.equals(snLowerLevel.getTraceBySerialNumber(), "T") && nullOrEmpty(snLowerLevel.getLlSerialNumber())) {
                sbMsg.append("Serial Number, ");
            }
            if(Objects.equals(snLowerLevel.getTraceByReceiverNumber(), "T") && nullOrEmpty(snLowerLevel.getReceiverNumber())) {
                sbMsg.append("Receiver Number, ");
            }
            if(Objects.equals(snLowerLevel.getTraceByLotCode(), "T") && nullOrEmpty(snLowerLevel.getLotCode())) {
                sbMsg.append("Lot Code, ");
            }
            if(Objects.equals(snLowerLevel.getTraceByDateCode(), "T") && nullOrEmpty(snLowerLevel.getDateCode())) {
                sbMsg.append("Date Code, ");
            }
            if(Objects.equals(snLowerLevel.getTraceByHeatCode(), "T") && nullOrEmpty(snLowerLevel.getHeatCode())) {
                sbMsg.append("Heat Code, ");
            }
            if(Objects.equals(snLowerLevel.getTraceByTraceCode(), "T") && nullOrEmpty(snLowerLevel.getTraceCode())) {
                sbMsg.append("Trace Code, ");
            }
            if(Objects.equals(snLowerLevel.getTraceByWorkOrder(), "T") && nullOrEmpty(snLowerLevel.getWorkOrder())) {
                sbMsg.append("Work Order, ");
            }
            if(!isNull(snLowerLevel.getSnLowerLevelExt()) && Objects.equals(snLowerLevel.getSnLowerLevelExt().getTraceByInventoryItemNumber(), "T") && nullOrEmpty(snLowerLevel.getSnLowerLevelExt().getInventoryItemNumber())) {
                sbMsg.append("Inventory Item Number, ");
            }
            if(Objects.equals(snLowerLevel.getTraceByUid(), "T") && (nullOrEmpty(snLowerLevel.getStoredUid()) && nullOrEmpty(snLowerLevel.getRawUid()) && nullOrEmpty(snLowerLevel.getConcatenatedUid()))) {
                sbMsg.append("UID, ");
            }
            if(sbMsg.length() > 0) {
                sbMsg.insert(0, "MISSING TRACEABILITY : ");
                response = sbMsg.toString();
                response = getExcept(indentLevel, response.substring(0, (response.length() - 2)));
            }
        }
        return response;
    }

    public SnSetupResponseDTO saveDeviceApprovalSetup(SnSetupRequestDTO request) throws Exception {
        SnSetupResponseDTO response = new SnSetupResponseDTO();
        SnSetupDTO snSetup = request.getSnSetup();
        snSetup.setSnsetupSn(snSetup.getSnsetupSn() + 1);
        snSetup.setRevisedBy(userInfo.getLoginId());
        snSetupDAO.saveSnSetup(snSetup);
        response.setSnSetup(snSetup);
        return response;
    }

    public SnUpperLevelListRepsonseDTO getSnUpperLevelHistory(TcGetRequestDTO request) throws Exception {
        SnUpperLevelListRepsonseDTO response = new SnUpperLevelListRepsonseDTO();
        response.setSnUpperLevelHistList(deviceApprovalDAO.getSnUpperLevelHistory(request.getUlsn(), request.getBusinessUnit()));
        return response;
    }

    public TcMassApproveCompleteResponseDTO massApproveTc(TcMassApproveRequestDTO request) throws Exception {
        TcMassApproveCompleteResponseDTO response = new TcMassApproveCompleteResponseDTO();
        List<TcApprovePassFailResponseDTO> tcApproveList = new ArrayList<>();
        if (!isNull(request.getDeviceApprovalListToApprove()) && !request.getDeviceApprovalListToApprove().isEmpty()) {
            for (DeviceApprovalRequestDTO checkApprovalRequest : request.getDeviceApprovalListToApprove()) {
                try {
                    DeviceApprovalResponseDTO checkApprovalResponse = getDeviceApproval(checkApprovalRequest);
                    if (checkApprovalResponse.getCanApprove()) {
                        ApproveDeviceApprovalRequestDTO approvalRequest = new ApproveDeviceApprovalRequestDTO();
                        BeanUtils.copyProperties(approvalRequest, checkApprovalRequest);
                        approvalRequest.setApproved(true);
                        DeviceApprovalResponseDTO approvalResponse = approveDeviceApproval(approvalRequest);
                        tcApproveList.add(new TcApprovePassFailResponseDTO(checkApprovalRequest.getUlsn(),
                                    "T".equals(approvalResponse.getSnUpperLevel().getDeviceApproved())));
                    } else {
                        tcApproveList.add(new TcApprovePassFailResponseDTO(checkApprovalRequest.getUlsn(), false));
                    }
                } catch (Exception e) {
                    logger.error(e.getMessage(), e);
                    tcApproveList.add(new TcApprovePassFailResponseDTO(checkApprovalRequest.getUlsn(), false));
                }
            }
        }
        response.setTcApproveList(tcApproveList);
        return response;
    }

    private List<WorkOrderValidationDTO> checkWorkOrderCompletionStatus(List<SnLowerLevel> snLowerLevelList, List<String> acceptedCombinations) throws SQLException {
        List<WorkOrderValidationDTO> workOrderValidations = new ArrayList<>();
        if(!isNull(snLowerLevelList) && snLowerLevelList.size() > 0) {
            List<String> businessUnits = businessUnitService.getSiblingBusinessUnits(snLowerLevelList.get(0).getBusinessUnit());
            try {
                for (SnLowerLevel snLowerLevel : snLowerLevelList) {
                    if (!nullOrEmpty(snLowerLevel.getLlSerialNumber())) {
                        workOrderValidations.addAll(checkSerialNumberWorkOrders(snLowerLevel, businessUnits, acceptedCombinations));
                    } else if (!nullOrEmpty(snLowerLevel.getLotCode())) {
                        workOrderValidations.addAll(checkLotCodeWorkOrders(snLowerLevel, businessUnits, acceptedCombinations));
                    }
                }
            } catch (Exception e) {
                logger.error("Error checking Work Order completion status separately: " + e.getMessage(), e);
            }
        }

        return workOrderValidations;
    }

    private List<WorkOrderValidationDTO> checkSerialNumberWorkOrders(SnLowerLevel snLowerLevel, List<String> businessUnits, List<String> acceptedCombinations) throws SQLException {
        List<WorkOrderValidationDTO> workOrderValidations = new ArrayList<>();

        List<Object[]> workOrderAssociations = deviceApprovalDAO.getWorkOrderAssociationsForSerialNumber(
            snLowerLevel.getLlPartNumber(),
            snLowerLevel.getLlSerialNumber(),
            businessUnits
        );

        if (workOrderAssociations == null || workOrderAssociations.isEmpty()) {
            return workOrderValidations;
        }

        for (Object[] wo : workOrderAssociations) {
            String workOrder = (String) wo[0];
            String workOrderStatus = (String) wo[1];
            BigDecimal woQty = wo[2] != null ? BigDecimal.valueOf(((Number) wo[2]).longValue()) : null;
            String partNumber = (String) wo[3];
            String bu = (String) wo[4];

            if (!"CMP".equalsIgnoreCase(workOrderStatus) && !"CLS".equalsIgnoreCase(workOrderStatus)) {
                String rawData = createSerialNumberRawData(snLowerLevel.getLlSerialNumber(), partNumber, workOrder, workOrderStatus, woQty, bu);

                if (woQty != null && woQty.compareTo(BigDecimal.ONE) == 0) {
                    WorkOrderValidationDTO validation = new WorkOrderValidationDTO(
                        "PREVENT",
                        "EXCEPTION_OPEN_SERIALIZED_WO_FOR_DEVICE_APPROVE_PREVENT",
                        rawData
                    );
                    workOrderValidations.add(validation);
                } else {
                    String combinationKey = denull(snLowerLevel.getLlSerialNumber()) + "#" + denull(partNumber) + "#" + denull(snLowerLevel.getBusinessUnit());
                    boolean isAccepted = acceptedCombinations != null && acceptedCombinations.contains(combinationKey);

                    if (!isAccepted) {
                        WorkOrderValidationDTO validation = new WorkOrderValidationDTO(
                            "SOFT",
                            "EXCEPTION_OPEN_SERIALIZED_WO_FOR_DEVICE_APPROVE_WARNING",
                            rawData
                        );
                        workOrderValidations.add(validation);
                    }
                }
            }
        }

        return workOrderValidations;
    }

    private List<WorkOrderValidationDTO> checkLotCodeWorkOrders(SnLowerLevel snLowerLevel, List<String> businessUnits, List<String> acceptedCombinations) throws SQLException {
        List<WorkOrderValidationDTO> workOrderValidations = new ArrayList<>();

        List<Object[]> workOrderAssociations = deviceApprovalDAO.getWorkOrderAssociationsForLotCode(
            snLowerLevel.getLlPartNumber(),
            snLowerLevel.getLotCode(),
            businessUnits
        );

        if (workOrderAssociations == null || workOrderAssociations.isEmpty()) {
            return workOrderValidations;
        }

        for (Object[] wo : workOrderAssociations) {
            String workOrder = (String) wo[0];
            String workOrderStatus = (String) wo[1];
            BigDecimal woQty = wo[2] != null ? BigDecimal.valueOf(((Number) wo[2]).longValue()) : null;
            String partNumber = (String) wo[3];
            String bu = (String) wo[4];

            if (!"CMP".equalsIgnoreCase(workOrderStatus) && !"CLS".equalsIgnoreCase(workOrderStatus)) {
                String rawData = createLotCodeRawData(snLowerLevel.getLotCode(), partNumber, workOrder, workOrderStatus, woQty, bu);

                if (woQty != null && woQty.compareTo(BigDecimal.ONE) == 0) {
                    WorkOrderValidationDTO validation = new WorkOrderValidationDTO(
                        "PREVENT",
                        "EXCEPTION_OPEN_LOT_WO_FOR_DEVICE_APPROVE_PREVENT",
                        rawData
                    );
                    workOrderValidations.add(validation);
                } else {
                    String combinationKey = denull(snLowerLevel.getLotCode()) + "#" + denull(partNumber) + "#" + denull(snLowerLevel.getBusinessUnit());
                    boolean isAccepted = acceptedCombinations != null && acceptedCombinations.contains(combinationKey);

                    if (!isAccepted) {
                        WorkOrderValidationDTO validation = new WorkOrderValidationDTO(
                            "SOFT",
                            "EXCEPTION_OPEN_LOT_WO_FOR_DEVICE_APPROVE_WARNING",
                            rawData
                        );
                        workOrderValidations.add(validation);
                    }
                }
            }
        }

        return workOrderValidations;
    }

    private String createSerialNumberRawData(String serialNumber, String partNumber, String workOrder, String workOrderStatus, BigDecimal woQty, String businessUnit) {
        String jsonData = null;
        try {
            Map<String, Object> dataMap = new HashMap<>();
            dataMap.put("serialNum", denull(serialNumber));
            dataMap.put("partNum", denull(partNumber));
            dataMap.put("workOrder", denull(workOrder));
            dataMap.put("status", denull(workOrderStatus));
            dataMap.put("quantity", woQty);
            dataMap.put("businessUnit", businessUnit);
            jsonData = new ObjectMapper().writeValueAsString(dataMap);
        } catch (Exception e) {
            logger.error("Error creating JSON rawData: " + e.getMessage(), e);
        }
        return jsonData;
    }

    private String createLotCodeRawData(String lotCode, String partNumber, String workOrder, String workOrderStatus, BigDecimal woQty, String businessUnit) {
        String jsonData = null;
        try {
            Map<String, Object> dataMap = new HashMap<>();
            dataMap.put("lotCode", denull(lotCode));
            dataMap.put("partNum", denull(partNumber));
            dataMap.put("workOrder", denull(workOrder));
            dataMap.put("status", denull(workOrderStatus));
            dataMap.put("quantity", woQty);
            dataMap.put("businessUnit", businessUnit);
            jsonData = new ObjectMapper().writeValueAsString(dataMap);
        } catch (Exception e) {
            logger.error("Error creating JSON rawData: " + e.getMessage(), e);
        }
        return jsonData;
    }
}
