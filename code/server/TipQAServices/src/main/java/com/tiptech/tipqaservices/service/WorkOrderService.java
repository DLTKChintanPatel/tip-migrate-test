// LINT_TAG 90E914456D66563A498279DB69C8E883732E7A4A8FB41B415CFC55D3F9B642C3
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.tiptech.tipqadatamodel.dao.AttachmentsDAO;
import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.dao.CustomElementDAO;
import com.tiptech.tipqadatamodel.dao.DMDocumentDAO;
import com.tiptech.tipqadatamodel.dao.GRouteCodeDAO;
import com.tiptech.tipqadatamodel.dao.GSerialAssignDAO;
import com.tiptech.tipqadatamodel.dao.GSetupDAO;
import com.tiptech.tipqadatamodel.dao.GWorkOrderOperationStepsDAO;
import com.tiptech.tipqadatamodel.dao.InspectionDAO;
import com.tiptech.tipqadatamodel.dao.ItemDAO;
import com.tiptech.tipqadatamodel.dao.ManufacturingPlanDAO;
import com.tiptech.tipqadatamodel.dao.NcTypeDAO;
import com.tiptech.tipqadatamodel.dao.NonconformanceDAO;
import com.tiptech.tipqadatamodel.dao.NonconformanceListDAO;
import com.tiptech.tipqadatamodel.dao.OperationDAO;
import com.tiptech.tipqadatamodel.dao.SFEToolUsageDAO;
import com.tiptech.tipqadatamodel.dao.SfeClockDAO;
import com.tiptech.tipqadatamodel.dao.SfePriorityDAO;
import com.tiptech.tipqadatamodel.dao.SfeWorkOrderPriorityDAO;
import com.tiptech.tipqadatamodel.dao.ShopFloorDAO;
import com.tiptech.tipqadatamodel.dao.SnProcDAO;
import com.tiptech.tipqadatamodel.dao.SnSetupDAO;
import com.tiptech.tipqadatamodel.dao.SnSpecInstDAO;
import com.tiptech.tipqadatamodel.dao.TransactionDAO;
import com.tiptech.tipqadatamodel.dao.WorkOrderDAO;
import com.tiptech.tipqadatamodel.dao.WorkOrderOperationStepsDAO;
import com.tiptech.tipqadatamodel.domain.ActionItem;
import com.tiptech.tipqadatamodel.domain.DmDocument;
import com.tiptech.tipqadatamodel.domain.DmRepository;
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.GFracasIdentifier;
import com.tiptech.tipqadatamodel.domain.GItemMaster;
import com.tiptech.tipqadatamodel.domain.GItemMasterExt;
import com.tiptech.tipqadatamodel.domain.GOperation;
import com.tiptech.tipqadatamodel.domain.GOperationHist;
import com.tiptech.tipqadatamodel.domain.GRouteOperationSteps;
import com.tiptech.tipqadatamodel.domain.GSerialAssign;
import com.tiptech.tipqadatamodel.domain.GSetup;
import com.tiptech.tipqadatamodel.domain.GSkillsToEmp;
import com.tiptech.tipqadatamodel.domain.GUiAssetSpecData;
import com.tiptech.tipqadatamodel.domain.GUiCustomRecords;
import com.tiptech.tipqadatamodel.domain.GWarehouse;
import com.tiptech.tipqadatamodel.domain.GWoOpStepSerialRel;
import com.tiptech.tipqadatamodel.domain.GWorkOrderOperationSteps;
import com.tiptech.tipqadatamodel.domain.GWorkOrderType;
import com.tiptech.tipqadatamodel.domain.GWorkOrders;
import com.tiptech.tipqadatamodel.domain.GWorkOrdersAudit;
import com.tiptech.tipqadatamodel.domain.GWorkOrdersPickList;
import com.tiptech.tipqadatamodel.domain.IpRecord;
import com.tiptech.tipqadatamodel.domain.Nonconform;
import com.tiptech.tipqadatamodel.domain.SfeBatchRecords;
import com.tiptech.tipqadatamodel.domain.SfeBatchToSerialNums;
import com.tiptech.tipqadatamodel.domain.SfePriority;
import com.tiptech.tipqadatamodel.domain.SfeWorkOrderPriority;
import com.tiptech.tipqadatamodel.domain.SnAssetCustomData;
import com.tiptech.tipqadatamodel.domain.SnBomLower;
import com.tiptech.tipqadatamodel.domain.SnBomUpper;
import com.tiptech.tipqadatamodel.domain.SnCustomData;
import com.tiptech.tipqadatamodel.domain.SnCustomDataSummary;
import com.tiptech.tipqadatamodel.domain.SnSpecInstructions;
import com.tiptech.tipqadatamodel.domain.SnSpecInstructionsExt;
import com.tiptech.tipqadatamodel.domain.SnTransCurr;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import com.tiptech.tipqadatamodel.dto.AssignedSerialNumberForWorkOrderResponseDTO;
import com.tiptech.tipqadatamodel.dto.AttachmentRequestDTO;
import com.tiptech.tipqadatamodel.dto.AttachmentResponseDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.CustomElementDTO;
import com.tiptech.tipqadatamodel.dto.DataSegmentTypeReportDTO;
import com.tiptech.tipqadatamodel.dto.ElementSpecificDataDTO;
import com.tiptech.tipqadatamodel.dto.GSerialAssignRecordsForWosRequest;
import com.tiptech.tipqadatamodel.dto.GSerialAssignRecordsForWosResponse;
import com.tiptech.tipqadatamodel.dto.GWorkOrderOperationStepsDTO;
import com.tiptech.tipqadatamodel.dto.GworkOrderOperationStepListResponseDTO;
import com.tiptech.tipqadatamodel.dto.MaterialAllocationWorkOrderDTO;
import com.tiptech.tipqadatamodel.dto.MemoTextForReportDTO;
import com.tiptech.tipqadatamodel.dto.NcAssocWorkOrder;
import com.tiptech.tipqadatamodel.dto.NcTypeExtDTO;
import com.tiptech.tipqadatamodel.dto.OperationNotesSubDTO;
import com.tiptech.tipqadatamodel.dto.PieceLevelSerialDTO;
import com.tiptech.tipqadatamodel.dto.PieceLevelSerialDataSegmentDTO;
import com.tiptech.tipqadatamodel.dto.RoutingDataRequestDTO;
import com.tiptech.tipqadatamodel.dto.RoutingListDTO;
import com.tiptech.tipqadatamodel.dto.RoutingListRequestDTO;
import com.tiptech.tipqadatamodel.dto.SFEInstructionDTO;
import com.tiptech.tipqadatamodel.dto.SFEInstructionDataRequestDTO;
import com.tiptech.tipqadatamodel.dto.SFEToolUsageDTO;
import com.tiptech.tipqadatamodel.dto.SFEToolUsageRequestDTO;
import com.tiptech.tipqadatamodel.dto.SFEOperationNotesRequestDTO;
import com.tiptech.tipqadatamodel.dto.SFEOperationNotesResponseDTO;
import com.tiptech.tipqadatamodel.dto.SerialOperationStepRelationRequestDTO;
import com.tiptech.tipqadatamodel.dto.SfeClockSubDTO;
import com.tiptech.tipqadatamodel.dto.ShopDataBatchForReportDTO;
import com.tiptech.tipqadatamodel.dto.SnSetupDTO;
import com.tiptech.tipqadatamodel.dto.SnSpecInstructionsDTO;
import com.tiptech.tipqadatamodel.dto.SpecificInstructionEditorDTO;
import com.tiptech.tipqadatamodel.dto.SpecificInstructionQueryResponseDTO;
import com.tiptech.tipqadatamodel.dto.SpecificInstructionReportAndDataDTO;
import com.tiptech.tipqadatamodel.dto.TcBOMRequestDTO;
import com.tiptech.tipqadatamodel.dto.TcBOMResponseDTO;
import com.tiptech.tipqadatamodel.dto.TcBOMUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.TcBOMUpperQueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.WoBOMRequestDTO;
import com.tiptech.tipqadatamodel.dto.WoBOMResponseDTO;
import com.tiptech.tipqadatamodel.dto.WoOpStepRelRequestDTO;
import com.tiptech.tipqadatamodel.dto.WoOpStepRelResponseDTO;
import com.tiptech.tipqadatamodel.dto.WoOpStepResultDTO;
import com.tiptech.tipqadatamodel.dto.WoOpStepResultTextDTO;
import com.tiptech.tipqadatamodel.dto.WoPickListRequestDTO;
import com.tiptech.tipqadatamodel.dto.WoPickListResponseDTO;
import com.tiptech.tipqadatamodel.dto.WoSerialNumbersRequestDTO;
import com.tiptech.tipqadatamodel.dto.WoSerialNumbersResponseDTO;
import com.tiptech.tipqadatamodel.dto.WorkInstChangeEventRequestDTO;
import com.tiptech.tipqadatamodel.dto.WorkInstChangeEventResponseDTO;
import com.tiptech.tipqadatamodel.dto.WorkInstructionListRequestDTO;
import com.tiptech.tipqadatamodel.dto.WorkOrderApprovalValidationRequestDTO;
import com.tiptech.tipqadatamodel.dto.WorkOrderApprovalValidationResponseDTO;
import com.tiptech.tipqadatamodel.dto.WorkOrderAssociatedPlanRequestDTO;
import com.tiptech.tipqadatamodel.dto.WorkOrderAssociatedPlanResponseDTO;
import com.tiptech.tipqadatamodel.dto.WorkOrderCompleteRequest;
import com.tiptech.tipqadatamodel.dto.WorkOrderCompleteResponse;
import com.tiptech.tipqadatamodel.dto.WorkOrderManufacturingDTO;
import com.tiptech.tipqadatamodel.dto.WorkOrderNotesRequestDTO;
import com.tiptech.tipqadatamodel.dto.WorkOrderNotesResponseDTO;
import com.tiptech.tipqadatamodel.dto.WorkOrderOperationRequestDTO;
import com.tiptech.tipqadatamodel.dto.WorkOrderOperationResponseDTO;
import com.tiptech.tipqadatamodel.dto.WorkOrderOperationStepModifiedResponseDTO;
import com.tiptech.tipqadatamodel.dto.WorkOrderOperationsListResponseDTO;
import com.tiptech.tipqadatamodel.dto.WorkOrderOperationsResponseDTO;
import com.tiptech.tipqadatamodel.dto.WorkOrderQueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.WorkOrderQueryResponseDTO;
import com.tiptech.tipqadatamodel.dto.WorkOrderQueryResult;
import com.tiptech.tipqadatamodel.dto.WorkOrderRequestDTO;
import com.tiptech.tipqadatamodel.dto.WorkOrderResponseDTO;
import com.tiptech.tipqadatamodel.dto.WorkOrderTravelerDetailReportDTO;
import com.tiptech.tipqadatamodel.dto.WorkOrderTravelerInProcessInspectionDTO;
import com.tiptech.tipqadatamodel.dto.WorkOrderTravelerTransactionSequencesDTO;
import com.tiptech.tipqadatamodel.dto.validatePartNumAndPopulateRequestDTO;
import com.tiptech.tipqadatamodel.dto.validatePartNumAndPopulateResponseDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.ListUtils;
import com.tiptech.tipqadatamodel.util.Pair;
import com.tiptech.tipqadatamodel.util.ProjectAccess;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqadatamodel.util.PropertyUtil;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqadatamodel.util.TipUtils;
import com.tiptech.tipqaservices.dto.ActiveWorkOrderRequestDTO;
import com.tiptech.tipqaservices.dto.ActiveWorkOrderResponseDTO;
import com.tiptech.tipqaservices.dto.CustomElementGetRequestDTO;
import com.tiptech.tipqaservices.dto.CustomElementGetResponseDTO;
import com.tiptech.tipqaservices.dto.CustomElementGetSaveDataRequestDTO;
import com.tiptech.tipqaservices.dto.CustomElementGetSaveDataResponseDTO;
import com.tiptech.tipqaservices.dto.GetGSerialAssignRecordsRequestDTO;
import com.tiptech.tipqaservices.dto.GetGSerialAssignRecordsResponseDTO;
import com.tiptech.tipqaservices.dto.GetGWorkOrderOperationStepsListRequestDTO;
import com.tiptech.tipqaservices.dto.GetSfePriorityRequestDTO;
import com.tiptech.tipqaservices.dto.GetSfeWorkOrderPriorityListResponseDTO;
import com.tiptech.tipqaservices.dto.LoadLayoutRequestDTO;
import com.tiptech.tipqaservices.dto.LoadLayoutResponseDTO;
import com.tiptech.tipqaservices.dto.MassUpdateOrSaveSfePriorityRequsetDTO;
import com.tiptech.tipqaservices.dto.MassUpdateOrSaveSfePriorityResponseDTO;
import com.tiptech.tipqaservices.dto.MemoRequestDTO;
import com.tiptech.tipqaservices.dto.MemoResponseDTO;
import com.tiptech.tipqaservices.dto.ReportResponseDTO;
import com.tiptech.tipqaservices.dto.RoutingListResponseDTO;
import com.tiptech.tipqaservices.dto.RoutingStepRelationResponseDTO;
import com.tiptech.tipqaservices.dto.SFEInstructionDataResponseDTO;
import com.tiptech.tipqaservices.dto.SaveWorkOrderDataRequestDTO;
import com.tiptech.tipqaservices.dto.SaveWorkOrderResponseDTO;
import com.tiptech.tipqaservices.dto.SerialListResponseDTO;
import com.tiptech.tipqaservices.dto.SerialNumberRangeRequestDTO;
import com.tiptech.tipqaservices.dto.SfePriorityResponseDTO;
import com.tiptech.tipqaservices.dto.TcBOMUpperResponseDTO;
import com.tiptech.tipqaservices.dto.TimeLapseOperationDataForAllBatchesResponseDTO;
import com.tiptech.tipqaservices.dto.TimeLapseOperationDataRequestDTO;
import com.tiptech.tipqaservices.dto.TimeLapseOperationDataResponseDTO;
import com.tiptech.tipqaservices.dto.UpdateOrSaveSfePriorityRequestDTO;
import com.tiptech.tipqaservices.dto.UpdateWorkOrderHoldStepRequestDTO;
import com.tiptech.tipqaservices.dto.WorkInstructionListResponseDTO;
import com.tiptech.tipqaservices.dto.WorkOrderHasRepairRequestDTO;
import com.tiptech.tipqaservices.dto.WorkOrderHasRepairResponseDTO;
import com.tiptech.tipqaservices.dto.WorkOrderInstDetailReportDTO;
import com.tiptech.tipqaservices.dto.WorkOrderPreQueryResponseDTO;
import com.tiptech.tipqaservices.dto.WorkOrderSerialsResponseDTO;
import com.tiptech.tipqaservices.dto.WorkOrderTravellerValidationResponseDTO;
import com.tiptech.tipqaservices.util.TimeZoneConvertService;
import net.sf.jasperreports.engine.JRException;
import net.sf.jasperreports.engine.JasperFillManager;
import net.sf.jasperreports.engine.JasperPrint;
import net.sf.jasperreports.engine.data.JRBeanCollectionDataSource;
import org.apache.commons.io.FileUtils;
import org.apache.commons.lang3.ArrayUtils;
import org.apache.commons.lang3.StringUtils;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import javax.imageio.ImageIO;
import jakarta.servlet.ServletContext;
import java.awt.Graphics2D;
import java.awt.RenderingHints;
import java.awt.image.BufferedImage;
import java.io.ByteArrayInputStream;
import java.io.File;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.math.BigDecimal;
import java.nio.file.Files;
import java.sql.SQLException;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Collections;
import java.util.Comparator;
import java.util.Date;
import java.util.HashMap;
import java.util.HashSet;
import java.util.Iterator;
import java.util.LinkedList;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.Set;
import java.util.stream.Collectors;
import java.util.zip.ZipOutputStream;

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import static com.tiptech.tipqaservices.util.DebugUtility.objToString;
import static java.util.Objects.isNull;

@Service(value = "WorkOrderService")
@Scope("singleton")
public class WorkOrderService {

    @Autowired
    private BusinessUnitService businessUnitService;

    @Autowired
    private GSerialAssignDAO gSerialAssignDAO;

    @Autowired
    private NcTypeDAO ncTypeDAO;

    @Autowired
    private NonconformanceListDAO nonconformanceListDAO;

    @Autowired
    private SnProcDAO snProcDAO;

    @Autowired
    private UserInfo userInfo;

    @Autowired
    private UtilService utilService;

    @Autowired
    private DateUtils dateUtils;

    @Autowired
    private ItemDAO itemDAO;

    @Autowired
    private MemoService memoService;

    @Autowired
    private WorkOrderDAO workOrderDAO;

    @Autowired
    private RoutingCodeService routingCodeService;

    @Autowired
    private ReportService reportService;

    @SuppressWarnings("SpringJavaInjectionPointsAutowiringInspection")
    @Autowired
    private ServletContext context;

    @Autowired
    private SnSetupDAO snSetupDAO;

    @Autowired
    private SnSpecInstDAO snSpecInstDAO;

    @Autowired
    private BusinessUnitDAO businessUnitDAO;

    @Autowired
    private InspectionDAO inspectionDAO;

    @Autowired
    TransactionDAO transactionDAO;

    @Autowired
    private SerialService serialService;

    @Autowired
    private ManufacturingPlanService manufacturingPlanService;

    @Autowired
    private SFEToolUsageDAO sfeToolUsageDAO;

    @Autowired
    private OperationDAO operationDAO;

    @Autowired
    private GWorkOrderOperationStepsDAO woOperationStepsDAO;

    @Autowired
    private NonconformanceDAO nonconformanceDAO;

    @Autowired
    private UserService userService;

    @Autowired
    private ValidationService validationService;

    @Autowired
    private SfePriorityDAO sfePriorityDAO;

    @Autowired
    private SfeWorkOrderPriorityDAO sfeWorkOrderPriorityDAO;

    @Autowired
    private SerialNumberRangeService serialNumberRangeService;

    @Autowired
    private SessionFactory sessionFactory;

    @Autowired
    private GRouteCodeDAO routeCodeDAO;

    @Autowired
    private CustomDataCaptureService customDataCaptureService;

    @Autowired
    private ShopFloorDAO shopFloorDAO;

//    @Autowired
//    private OperationCodeService operationCodeService;

    @Autowired
    private ShopFloorService shopFloorService;

    @Autowired
    private WorkOrderOperationStepsDAO workOrderOperationStepsDAO;

    @Autowired
    private SnSetupDAO snSetUpDAO;

    @Autowired
    private TraceableConfigurationListService traceableConfigurationListService;

    @Autowired
    private UiLayoutService uiLayoutService;

    @Autowired
    private ManufacturingPlanDAO manufacturingPlanDAO;

    @Autowired
    private SpecInstructionService specInstructionService;

    @Autowired
    private SfeClockDAO sfeClockDAO;

    @Autowired
    private CustomElementDAO customElementDao;

    @Autowired
    private GSetupDAO gSetupDAO;

    @Autowired
    private TimeZoneConvertService timeZoneConvertService;

    @Autowired
    private ProjectAccess projectAccess;

    @Autowired
    private AttachmentsDAO attachmentsDAO;

    @Autowired
    private DashboardService dashboardService;

    @Autowired
    private DMDocumentDAO dmDocumentDAO;

//    private static final String TRUE_FLAG = "T";

    final static Logger logger = LogManager.getLogger(WorkOrderService.class);

    public WorkOrderSerialsResponseDTO getWOSerials(String workOrder, String business) {
        List<String> woSerials = snProcDAO.getSnTransCurr(workOrder, business);
        WorkOrderSerialsResponseDTO resp = new WorkOrderSerialsResponseDTO();
        resp.setSerialnum(woSerials);
        return resp;
    }

    public WorkOrderHasRepairResponseDTO getWOHasRepairOrder(WorkOrderHasRepairRequestDTO request) {
        if(isNull(request)) {
            throw new IllegalArgumentException(objToString(request, WorkOrderHasRepairRequestDTO.class));
        }
        WorkOrderHasRepairResponseDTO response = new WorkOrderHasRepairResponseDTO();
        GWorkOrders gWorkOrder = workOrderDAO.getGWorkOrder(request.getOrderNum(), request.getBusinessUnit());
        if(isNull(gWorkOrder)) {
            response.setHasRepairOrder(Boolean.FALSE);
            response.setMessage("Work Order was not found in TIPQA.");
        } else {
            response.setHasRepairOrder(!isNullorEmpty(gWorkOrder.getRepairNumber()));
        }
        return response;
    }

    private List<WorkOrderOperationStepModifiedResponseDTO> getStepsThatWereChangedInApprovedChangeEvent(List<WorkOrderOperationsResponseDTO> currentSteps, GWorkOrders gWorkOrder) {
        List<WorkOrderOperationStepModifiedResponseDTO> stepsThatWereChangedInApprovedChangeEvent = new ArrayList<>();
        List<Long> groupIdOfStepsThatWereChangedInSomeChangeEvent = new ArrayList<>();
        for (WorkOrderOperationsResponseDTO step : currentSteps) {
            if (step.getChangeEventNum() > 0) {
                groupIdOfStepsThatWereChangedInSomeChangeEvent.add(step.getGroupId());
            }
        }
        if(!groupIdOfStepsThatWereChangedInSomeChangeEvent.isEmpty()) {
            List<Long> groupIds = workOrderDAO.getGroupIdOfTheStepsThatAreChangedWithinChangeEventNum(
                    groupIdOfStepsThatWereChangedInSomeChangeEvent,
                    "APPROVED".equals(gWorkOrder.getPlanApprovalStatus()) ? gWorkOrder.getChangeEventNum() : (gWorkOrder.getChangeEventNum() - 1),
                    gWorkOrder.getWorkOrder(),
                    gWorkOrder.getBusinessUnit());
            Set<Long> groupIdSet = new HashSet<>(groupIds);
            for (WorkOrderOperationsResponseDTO step : currentSteps) {
                if (groupIdSet.contains(step.getGroupId())) {
                    WorkOrderOperationStepModifiedResponseDTO stepInfo = new WorkOrderOperationStepModifiedResponseDTO();
                    stepInfo.setOperationStep(step.getStepOrder());
                    stepInfo.setOperationStepSub(step.getStepOrderSub());
                    stepsThatWereChangedInApprovedChangeEvent.add(stepInfo);
                }
            }
        }
        return stepsThatWereChangedInApprovedChangeEvent;
    }

    public boolean specificInstructionHasDataSegment(String workOrder, String operation, List<String> businessUnitList) throws SQLException {
        SFEInstructionDataRequestDTO specificInstruction = new SFEInstructionDataRequestDTO();
        specificInstruction.setOperationCode(operation);
        specificInstruction.setrStatus("A");
        specificInstruction.setWorkOrder(workOrder);
        SpecificInstructionQueryResponseDTO specificInstructions = shopFloorDAO.getSpecificInstructionList(specificInstruction, businessUnitList);
        boolean specInstHasDataSegment = false;
        if(specificInstructions != null) {
            for (SnSpecInstructions snSpecInstruction : specificInstructions.getSpecificInstructionList()) {
                CustomElementGetRequestDTO customElementGetRequestDTO =
                        new CustomElementGetRequestDTO(snSpecInstruction.getSnSpecInstructionsPk(),
                                snSpecInstruction.getSpecInstRev(), snSpecInstruction.getBusinessUnit(), "SNS", "specificInstructions");
                CustomElementGetResponseDTO customElementGetResponseDTO = customDataCaptureService.getElementsByCustomRecord(null, customElementGetRequestDTO);
                if (customElementGetResponseDTO.getgUiRecordsToElements().size() > 0) {
                    specInstHasDataSegment = true;
                    break;
                }
            }
        }
        return specInstHasDataSegment;
    }

    public void specInstByWorkOrderAndOperation(HashSet<String> workOrderOperationList, List<String> businessUnitList, Map<String, Boolean> workOrderOperationMap) throws SQLException {

        List<String> resultList = shopFloorDAO.specInstByWorkOrderAndOperation(workOrderOperationList, businessUnitList);
        resultList.forEach(res -> {
            workOrderOperationMap.put(res, true);
        });
    }

    public WorkOrderOperationsListResponseDTO getWorkOrderOperationsList(WorkOrderOperationRequestDTO request) throws Exception {
        WorkOrderOperationsListResponseDTO response = new WorkOrderOperationsListResponseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(userInfo.getBusinessUnit());
        // Update route revision
        GWorkOrders gWorkOrder = workOrderDAO.getGWorkOrder(request.getWorkOrder(), request.getBusinessUnit());
        request.setRouteRev(gWorkOrder.getRouteRev().longValue());
        logger.debug("TWJ-8149: Started Fetching Operation List.");
        List<WorkOrderOperationsResponseDTO> resultList = workOrderDAO.getWorkOrderOperationsItems(request, userInfo.getBusinessUnit(), businessUnitList, "F");

        logger.debug("TWJ-8149: Completed Fetching Operation List.");
        logger.debug("TWJ-8149: Total Record Fetched: " + resultList.size());
        if(!isNull(resultList) && resultList.size() > 0 && logger.isDebugEnabled()) {
            for(WorkOrderOperationsResponseDTO opStep: resultList) {
                logger.debug("TWJ-8149: Step - " + opStep.getStepOrder() + " Sub Step: " + opStep.getStepOrderSub());
            }
        }

        // for each response
        Map<String, NcTypeExtDTO> tmap = new HashMap<>();
        Map<Long, String> operationMap = new HashMap<>();

        if (!isNull(gWorkOrder.getPlanApprovalStatus()) && !"APPROVED".equals(gWorkOrder.getPlanApprovalStatus())) {
            List<WorkOrderOperationStepModifiedResponseDTO> modifiedOperations = workOrderDAO.getOperationStepsModifiedNotApproved(request.getWorkOrder(), request.getBusinessUnit(), request.getRouteRev());
            if(!isNull(modifiedOperations) && modifiedOperations.size() > 0) {
                response.setOperationListModifiedNotApproved(modifiedOperations);
            }
        }
        if(gWorkOrder.getChangeEventNum() > 0) {
            response.setStepsThatAreChangedInApprovedChangeEvent(getStepsThatWereChangedInApprovedChangeEvent(resultList, gWorkOrder));
        }

        resultList.parallelStream().forEach(item -> {

            List<Nonconform> ncList = nonconformanceListDAO.getNonconformList(item.getBusinessUnit(), item.getWorkOrder(), item.getOperationCode(), item.getStepOrder(), item.getStepOrderSub());

            int operationCnt = 0;
            int holdCnt = 0;
            int holdCloseCnt = 0;
            int reworkCloseCnt = 0;
            int closeCnt = 0;
            int reworkCnt = 0;
            nextNc:
            for(Nonconform nc : ncList) {
                // get NC_TYPE
                String tCode = nc.getNcType() + ":" + (nc.getNcTypeRev() != null ? nc.getNcTypeRev().toString() : "");
                NcTypeExtDTO nt = tmap.get(tCode);
                if(nt == null) {
                    nt = ncTypeDAO.getNcTypeExtDTO(nc.getNcType(), nc.getNcTypeRev(), nc.getBusinessUnit());
                    if(nt != null) {
                        tmap.put(tCode, nt);
                    }
                }

                boolean holdOpCheck = true;
                if (!isNullorEmpty(nc.getHoldOperationCode())) {
                    holdOpCheck = (nc.getHoldOperationCode().equals(item.getOperationCode()) && nc.getHoldStepOrder() == item.getStepOrder() && nc.getHoldStepOrderSub() == item.getStepOrderSub());
                }

                if("T".equals(nt.getUseSerialFromSn()) && "T".equals(nt.getEnableNcHold())) {

                    if("NEW".equals(nc.getNcStatus()) && holdOpCheck) {
                        operationCnt++;
                        continue nextNc;
                    }

                    if("CLS".equals(nc.getNcStatus())) {
                        if(!isNullorEmpty(nc.getReworkOperationCode())
                                && nc.getReworkOperationCode().equals(item.getOperationCode())
                                && nc.getReworkStepOrder() == item.getStepOrder()
                                && nc.getReworkStepOrderSub() == item.getStepOrderSub()) {
                            reworkCloseCnt = isStepTheLastInNcWorkFlow(nc, item) ? reworkCloseCnt + 1 : reworkCloseCnt;
                            continue nextNc;
                        }
                        if(!isNullorEmpty(nc.getHoldOperationCode())
                                && nc.getHoldOperationCode().equals(item.getOperationCode())
                                && nc.getHoldStepOrder() == item.getStepOrder()
                                && nc.getHoldStepOrderSub() == item.getStepOrderSub()) {
                            holdCloseCnt = isStepTheLastInNcWorkFlow(nc, item) ? holdCloseCnt + 1 : holdCloseCnt;
                            continue nextNc;
                        }
                    }

                    if(!isNullorEmpty(nc.getReworkOperationCode())
                            && ("WCL".equals(nc.getNcStatus())
                            || ("WCA".equals(nc.getNcStatus()) && "F".equals(nt.getMoveCcaToCls())))) {

                        if(!isNullorEmpty(nc.getReworkOperationCode())
                                && nc.getReworkOperationCode().equals(item.getOperationCode())
                                && nc.getReworkStepOrder() == item.getStepOrder()
                                && nc.getReworkStepOrderSub() == item.getStepOrderSub()) {
                            reworkCnt = reworkCnt + 1;
                        }
                        continue nextNc;
                    }

                    if(("SPR".equals(nc.getNcStatus())
                            || "WPD".equals(nc.getNcStatus())
                            || "WD".equals(nc.getNcStatus())
                            || "WA".equals(nc.getNcStatus())
                            || "WCL".equals(nc.getNcStatus())
                            || "WCA".equals(nc.getNcStatus()))
                            || holdOpCheck) {

                        if ("VD".equals(nc.getNcStatus())){
                            continue nextNc;
                        }
                        if(!isNullorEmpty(nc.getHoldOperationCode())
                                && nc.getHoldOperationCode().equals(item.getOperationCode())
                                && nc.getHoldStepOrder() == item.getStepOrder()
                                && nc.getHoldStepOrderSub() == item.getStepOrderSub()) {
                            holdCnt++;
                        }
                        continue nextNc;
                    }

                } // end of serialized

                if(!isNullorEmpty(nc.getOperationCode())
                        && "CLS".equals(nc.getNcStatus())
                        && nc.getOperationCode().equals(item.getOperationCode())
                        && nc.getStepOrder() == item.getStepOrder()
                        && nc.getStepOrderSub() == item.getStepOrderSub()) {
                    closeCnt = isStepTheLastInNcWorkFlow(nc, item) ? closeCnt + 1 : closeCnt;
                    continue nextNc;
                }

                if("VD".equals(nc.getNcStatus())) {
                    continue nextNc;
                }

                if("NC".equals(nc.getModLinkFrom())) {
                    continue nextNc;
                }

                // Count NC for current operation step (target of transfer)
                if(!isNullorEmpty(nc.getOperationCode())
                        && nc.getOperationCode().equals(item.getOperationCode())
                        && nc.getStepOrder() == item.getStepOrder()
                        && nc.getStepOrderSub() == item.getStepOrderSub()) {
                    operationCnt++;
                }
                
                // Also count NC for hold operation step (original step where NC was created)
                // This ensures both original and target steps show red Operation Status cells
                if(!isNullorEmpty(nc.getHoldOperationCode())
                        && nc.getHoldOperationCode().equals(item.getOperationCode())
                        && nc.getHoldStepOrder() != null && nc.getHoldStepOrder() == item.getStepOrder()
                        && nc.getHoldStepOrderSub() != null && nc.getHoldStepOrderSub() == item.getStepOrderSub()
                        && !(nc.getOperationCode().equals(item.getOperationCode()) 
                             && nc.getStepOrder() == item.getStepOrder() 
                             && nc.getStepOrderSub() == item.getStepOrderSub())) {
                    // Only count if this is different from the current operation step to avoid double counting
                    operationCnt++;
                }
            } // end of loop over non-conformances

            item.setNcFlagCount(Long.valueOf(holdCnt + operationCnt));
            item.setNcClosedFlagCount(Long.valueOf(holdCloseCnt + closeCnt));

            // Would like to move logic into main query but some records do not have G_OPERATION_HIST_PK
            if (!isNullorEmpty(item.getOperationCode())) {
                GOperation operationCode = null;
                if (!isNull(item.getGOperationHistPk())) {
                    operationCode = operationDAO.getOperationByHist(item.getGOperationHistPk());
                } else {
                    operationCode = operationDAO.getOperationCodeForStep(item.getOperationCode(), businessUnitList, item.getPlanNumber(), item.getPlanRevision(), item.getOpcodeRevision());
                }
                if (!isNull(operationCode)) {
                    item.setCommonOperation(operationCode.getCommonOperation());
                    item.setCloneAssociatedSpecInst(operationCode.getCloneAssociatedSpecInst());
                    String dataCaptureValue = operationMap.get(operationCode.getGOperationPk());
                    if (dataCaptureValue != null) {
                        item.setDataCapture(dataCaptureValue);
                    } else {
                        logger.debug("Started population of Data Capture flag for Step Order " + item.getStepOrder() + " Sub Step Order " + item.getStepOrderSub());
                        GUiCustomRecords gUiCustomRecords = customElementDao.getMaxVersionedCustomRecord(operationCode.getGOperationPk(), operationCode.getRevision(), "SN");
                        try {
                            if ((gUiCustomRecords != null && "T".equals(gUiCustomRecords.getEnableCustomDataCapture())) || specificInstructionHasDataSegment(item.getWorkOrder(), item.getOperationCode(), businessUnitList)) {
                                item.setDataCapture("T");
                            } else {
                                item.setDataCapture("F");
                            }
                            operationMap.put(operationCode.getGOperationPk(), item.getDataCapture());
                        } catch (SQLException e) {
                            throw new RuntimeException(e);
                        }
                        logger.debug("Completed population of Data Capture flag for Step Order " + item.getStepOrder() + " Sub Step Order " + item.getStepOrderSub());
                    }
                }
            }
        });

        response.setSfeToolUsage(sfeToolUsageDAO.getSFEToolUsagePerWo(request.getWorkOrder(), request.getBusinessUnit()));
        response.setRequiredToolsList(operationDAO.getOpCriteriaReqToolListPerWo(request.getWorkOrder(), businessUnitList));

        response.setWorkOrderOperationsList(resultList);
        response.setActionItemList(shopFloorDAO.getActionItemList(request.getWorkOrder(), null, null, null, request.getBusinessUnit()));

        if(!isNull(resultList) && resultList.size() > 0 && logger.isDebugEnabled()) {
            logger.debug("TWJ-8149: Finally total Op Step Remains: " + resultList.size());
            for(WorkOrderOperationsResponseDTO opStep: resultList) {
                logger.debug("TWJ-8149: Step - " + opStep.getStepOrder() + " Sub Step: " + opStep.getStepOrderSub());
            }
        }
        return response;

    }

    @Transactional
    public GetGSerialAssignRecordsResponseDTO getGSerialAssignRecords(GetGSerialAssignRecordsRequestDTO request) throws Exception {
        Session session = sessionFactory.getCurrentSession();
        GetGSerialAssignRecordsResponseDTO response = new GetGSerialAssignRecordsResponseDTO();
        List<GSerialAssign> gSerialAssignList = gSerialAssignDAO.getGSerialAssignRecords(session, request.getWorkOrder(), request.getBusinessUnit());
        List<String> serialListByStep = null;
        if (request.hasStepInfo()) {
            serialListByStep = getSerialsByStep(request.getWorkOrder(), request.getOperation(), request.getStepOrder(),
                    request.getSubStepOrder(), request.getBusinessUnit());
            if (!ListUtils.isListNullOrEmpty(serialListByStep)) {
                List<String> finalSerialListByStep = serialListByStep;
                gSerialAssignList = gSerialAssignList.stream().filter(serial -> finalSerialListByStep.contains(serial.getSerialnum())).collect(Collectors.toList());
            }
        }

        if(!gSerialAssignList.isEmpty()) {
            String partNumber = gSerialAssignList.get(0).getPartNumber();
            List<String> assignedSerials = gSerialAssignList.stream().map(GSerialAssign::getSerialnum).collect(Collectors.toList());
            //Get serials which are dispositioned to scrap or distroyed
            SerialListResponseDTO serialWithFailedDisposition = serialService.serialDispositionValidation( session, partNumber, request.getBusinessUnit(), assignedSerials, false );
            for(String serialNuber : serialWithFailedDisposition.getSerialList()) {
                for(GSerialAssign serialAssignObj : gSerialAssignList) {
                    if(serialAssignObj.getSerialnum().equals(serialNuber) ) {
                        serialAssignObj.setIsScrapped(true);
                    }
                }
            }
        }
        
        List<String> gSerialUnassigned = gSerialAssignDAO.getGSerialUnassigned(request.getWorkOrder(), request.getBusinessUnit(), request.getOperation(), request.getStepOrder(), request.getSubStepOrder(), request.getControlMfg());
	if (!ListUtils.isListNullOrEmpty(serialListByStep)) {
            gSerialUnassigned = gSerialUnassigned.stream().filter(serialListByStep::contains).collect(Collectors.toList());
        }
        boolean serializedWorkOrder = (!gSerialAssignList.isEmpty() || !gSerialUnassigned.isEmpty());

        // CRITICAL FIX: Get serial list with configCreated flag instead of just strings
        // This allows frontend to detect existing configs and navigate directly to TC Detail
        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        AssignedSerialNumberForWorkOrderResponseDTO assignedSerialsWithConfig =
            gSerialAssignDAO.getAssignedSerialNumberForWO(businessUnits, request.getBusinessUnit(), request.getWorkOrder(), session, false);

        // Set gSerialSelectedList with objects containing configCreated flag
        if (assignedSerialsWithConfig != null && assignedSerialsWithConfig.getAssignedSerialNumberList() != null) {
            response.setgSerialSelectedListWithConfig(assignedSerialsWithConfig.getAssignedSerialNumberList());
        }

        if(!isNullorEmpty(request.getStartingSerial())){
            WorkOrderRequestDTO workOrderRequest = new WorkOrderRequestDTO();
            workOrderRequest.setBusinessUnit(request.getBusinessUnit());
            workOrderRequest.setWorkOrder(request.getWorkOrder());
            WorkOrderResponseDTO workOrderResponse = getWorkOrder(workOrderRequest);

            SerialNumberRangeRequestDTO serialNumberRangeRequestDTO = new SerialNumberRangeRequestDTO();
            serialNumberRangeRequestDTO.setStartingSerial(request.getStartingSerial());
            serialNumberRangeRequestDTO.setEndingSerial(request.getEndingSerial());
            serialNumberRangeRequestDTO.setBusinessUnit(request.getBusinessUnit());
            serialNumberRangeRequestDTO.setPartNumber(request.getPartNumber());
            serialNumberRangeRequestDTO.setQuantity(0);
            serialNumberRangeRequestDTO.setSerialPattern(workOrderResponse.getWorkOrder().getSnPattern());
            List<String> selectedSerials = serialNumberRangeService.getSerialNumberRange(serialNumberRangeRequestDTO).getSerialNumbers();
            response.setgSerialSelectedList(selectedSerials);
        }

        response.setSerializedWorkOrder(serializedWorkOrder);
        response.setgSerialAssignList(gSerialAssignList);
        response.setgSerialUnassigned(gSerialUnassigned);
        return response;

    }

    public WorkOrderResponseDTO getWorkOrder(WorkOrderRequestDTO request) {
        WorkOrderResponseDTO response = new WorkOrderResponseDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());

        GWorkOrders workOrder = workOrderDAO.getGWorkOrder(request.getWorkOrder(), businessUnits);
        if(!isNull(workOrder)) {
            response.setWorkOrder(workOrder);
            GWorkOrderType woType = workOrderDAO.getGWorkOrderType(workOrder.getWorkOrderType(), businessUnits);
            if(!isNull(workOrder)) {
                response.setWorkOrderType(woType);
            }
        } else {
            response.setMessage("ENTER_VALID_WORK_ORDER");
        }

        return response;
    }

    public WorkOrderPreQueryResponseDTO getPreWOQueryData(WorkOrderQueryRequestDTO req) throws Exception {
        WorkOrderPreQueryResponseDTO response = new WorkOrderPreQueryResponseDTO();
        String busUnit = req.getBusinessUnit();
        List<String> buList = businessUnitService.getBusinessUnitList(busUnit);

        List<GFracasIdentifier> fracasIdentifierList = itemDAO.getGFracasIdentifierList(buList);
        List<GWarehouse> GWarehouseList = itemDAO.getGWarehouseList(buList);
        List<GWorkOrderType> typeList = workOrderDAO.getGWorkOrderTypeList(req.getBusinessUnit());

        response.setgFracasIdentifierList(fracasIdentifierList);
        response.setgWarehouseList(GWarehouseList);
        response.setTypeList(typeList);

        return response;
    }

    public WorkOrderQueryResponseDTO getWOQueryResult(WorkOrderQueryRequestDTO req) throws Exception {
        WorkOrderQueryResponseDTO response = new WorkOrderQueryResponseDTO();
        String busUnit = req.getBusinessUnit();
        List<String> buList = businessUnitService.getBusinessUnitList(busUnit);
        List<String> allowedApprovalGroupsList = new ArrayList<>();
        if(req.isIsFromDashboard() && !isNullorEmpty(req.getDashboardSelectedGroup())){
            allowedApprovalGroupsList.add(req.getDashboardSelectedGroup());
        } else {
            allowedApprovalGroupsList = manufacturingPlanService.getApprovalGroupsBySecurityGroup(userInfo.getLoginId(), userInfo.getBusinessUnit());
        }

        GSetup setup = gSetupDAO.getGSetup(TipUtils.TIPWEB_IDENTIFIER);
        int max = (int) setup.getMaxRecordCount();
        int maxplus = 0;
        if (max > 0) {
            maxplus = max + 1;
        }

        String projectAccessCondition = projectAccess.createProjectSQL("G_WORK_ORDERS.PROJECT", userInfo.getLoginId(), userInfo.getBusinessUnit(), true);

        List<WorkOrderQueryResult> workOrderQueryResult = workOrderDAO.getWorkOrderQueryList(req, buList, allowedApprovalGroupsList, req.isIgnoreWildCard(), maxplus, projectAccessCondition);
        if (workOrderQueryResult != null && max > 0 && workOrderQueryResult.size() > max) {
            response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
            response.setMessage("RESULT_EXCEEDED_MAX_RECORD_COUNT");
            workOrderQueryResult.subList(max, workOrderQueryResult.size()).clear();
        }
        response.setWorkOrderQueryResult(workOrderQueryResult);
        return response;
    }
    public WorkOrderQueryResponseDTO getWOQueryResultWithPagination(WorkOrderQueryRequestDTO req) throws Exception {
        WorkOrderQueryResponseDTO response = new WorkOrderQueryResponseDTO();
        String busUnit = req.getBusinessUnit();
        List<String> buList = businessUnitService.getBusinessUnitList(busUnit);
        List<String> allowedApprovalGroupsList = new ArrayList<>();
        if(req.isIsFromDashboard() && !isNullorEmpty(req.getDashboardSelectedGroup())){
            allowedApprovalGroupsList.add(req.getDashboardSelectedGroup());
        } else {
            allowedApprovalGroupsList = manufacturingPlanService.getApprovalGroupsBySecurityGroup(userInfo.getLoginId(), userInfo.getBusinessUnit());
        }

        String projectAccessCondition = projectAccess.createProjectSQL("G_WORK_ORDERS.PROJECT", userInfo.getLoginId(), userInfo.getBusinessUnit(), true);

        // Get work order query results with pagination
        Map<Long, List<WorkOrderQueryResult>> resultMap = workOrderDAO.getWOQueryResultWithPagination(req, buList, allowedApprovalGroupsList,
                req.isIgnoreWildCard(), projectAccessCondition);

        // Extract total count and work order list from the result map
        Long totalCount = 0L;
        List<WorkOrderQueryResult> workOrderQueryResult = new ArrayList<>();

        for (Map.Entry<Long, List<WorkOrderQueryResult>> entry : resultMap.entrySet()) {
            totalCount = entry.getKey();
            workOrderQueryResult = entry.getValue();
            break;
        }

        // Set pagination info in response
        response.setTotalCount(totalCount);
        response.setWorkOrderQueryResult(workOrderQueryResult);

        GSetup setup = gSetupDAO.getGSetup(TipUtils.TIPWEB_IDENTIFIER);
        int max = (int) setup.getMaxRecordCount();

        // Check if results exceed maximum record count
        if (totalCount > max && max > 0) {
            response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
            response.setMessage("RESULT_EXCEEDED_MAX_RECORD_COUNT");
        }

        response.setWorkOrderQueryResult(workOrderQueryResult);
        return response;
    }


    public SaveWorkOrderResponseDTO updateWorkOrder(SaveWorkOrderDataRequestDTO request) throws Exception, Throwable {
        SaveWorkOrderResponseDTO response = new SaveWorkOrderResponseDTO();
        GWorkOrders workOrder = workOrderDAO.getGWorkOrder(request.getWorkOrderRecord().getWorkOrder(), request.getBusinessUnit());
        if(workOrder == null) {
            response.setMessage("WORK_ORDER_NOT_FOUND");
            return response;
        }
        BeanUtils.copyProperties(request.getWorkOrderRecord(), workOrder);
        workOrder.setWorkOrderRevision(workOrder.getWorkOrderRevision() + 1);
        workOrder.setWhoModifiedRouting(userInfo.getLoginId());
        workOrder.setDateModifiedRouting(dateUtils.getCurrentUTCDate());
        workOrderDAO.saveGWorkOrders(workOrder);
        response.setWorkOrder(workOrder);
        return response;
    }

    public SaveWorkOrderResponseDTO saveOrUpdateWorkOrderData(SaveWorkOrderDataRequestDTO request) throws Exception, Throwable {
        SaveWorkOrderResponseDTO response = new SaveWorkOrderResponseDTO();
        GWorkOrders workOrderNew = request.getWorkOrderRecord();
        if(workOrderNew.getRouteNumber() < 1) {
            response.setMessage("PLEASE_ENTER_A_NUMERIC_VALUE_IN_THE_ROUTING_NUMBER_FIELD_BEFORE_CONTINUING");
            return response;
        }
        //Sending workOrderRevision = -1 from Work Instruction screen so that
        //Work order can be update by latest revision
        if(workOrderNew.getWorkOrderRevision() < 0) {
            workOrderNew.setWorkOrderRevision(workOrderDAO.getMaxWorkOrderRevision(workOrderNew.getWorkOrder(), workOrderNew.getBusinessUnit()));
        }
        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        if(request.isSpecificRoutingInit()) {
            GItemMaster gItemMaster = itemDAO.getItemMaster(workOrderNew.getPartNumber(), businessUnits);
            GItemMasterExt gItemMasterExt = itemDAO.getItemMasterExt(workOrderNew.getPartNumber(), businessUnits);
            if ( gItemMasterExt != null && !isNullorEmpty(gItemMasterExt.getManufacturingPlanRequired()) && gItemMasterExt.getManufacturingPlanRequired().equals("T") ) {
                // goto saveUpdateData
                saveUpdateData(workOrderNew, response, request , businessUnits);
            }
            //check Part number's Route code and  Routing Template Used or Work Order Template
            else if (!isNull(gItemMaster) && !isNullorEmpty(gItemMaster.getRouteCodeSn())) {
                RoutingListDTO routeCode = getSingleRouteCodeForWoOpRelation(gItemMaster);
                if(isNull(routeCode)) {
                    response.setMessage("ROUTE_ASSOCIATED_WITH_ITEM_MASTER_NOT_FOUND");
                    response.setRouteCodeSn(gItemMaster.getRouteCodeSn());
                } else if (isNull(workOrderNew.getTemplateRouteCodeUsed()) && isNull(workOrderNew.getWoRoutingTemplate())) {
                    response.setMessage("WANT_TO_CREATE_WO_SPECIFIC_ROUTING_USING_ROUTE_CODE");
                    response.setRouteCodeSn(gItemMaster.getRouteCodeSn());
                } else {
                    saveUpdateData(workOrderNew, response, request, businessUnits);
                }
            } else {
                saveUpdateData(workOrderNew, response, request, businessUnits);
            }
        } else {
            saveUpdateData(workOrderNew, response, request, businessUnits);
        }

        if (request.getSerialOperationStepRelationList() != null && !request.getSerialOperationStepRelationList().isEmpty() ) {
            saveMultipleSerialOperationStepRelation(request.getSerialOperationStepRelationList());
        }

        return response;
    }

    public SfePriorityResponseDTO getSfePriority(GetSfePriorityRequestDTO request) {
        SfePriorityResponseDTO response = new SfePriorityResponseDTO();
        SfePriority sfePriority = sfePriorityDAO.getWorkOrderSFEPriority(request.getWorkOrder(),
                request.getBusinessUnit());
        SfeWorkOrderPriority sfeWorkOrderPriority;
        if(!isNull(sfePriority)) {
            List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
            sfeWorkOrderPriority = sfeWorkOrderPriorityDAO.getSfeWorkOrderPriority(sfePriority.getPriority(), businessUnitList);
            response.setPrioritySequence(isNull(sfeWorkOrderPriority) ? 0L : sfeWorkOrderPriority.getPrioritySequence());
        } else {
            sfePriority = new SfePriority();
            sfePriority.setPriority("");
            response.setPrioritySequence(0L);
        }
        response.setSfePriority(sfePriority);
        return response;
    }

    public SfePriorityResponseDTO updateSaveSfePriority(UpdateOrSaveSfePriorityRequestDTO request) throws Exception {
        SfePriorityResponseDTO response = new SfePriorityResponseDTO();
        sfePriorityDAO.saveOrUpdateWorkOrderPriority(request.getWorkOrder(), request.getPriority(),
                userInfo.getLoginId(), request.getBusinessUnit());
        SfePriority sfePriority = sfePriorityDAO.getWorkOrderSFEPriority(request.getWorkOrder(),
                request.getBusinessUnit());
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        SfeWorkOrderPriority sfeWorkOrderPriority = sfeWorkOrderPriorityDAO.getSfeWorkOrderPriority(sfePriority.getPriority(), businessUnitList);
        response.setSfePriority(sfePriority);
        response.setPrioritySequence(sfeWorkOrderPriority == null ? 0L : sfeWorkOrderPriority.getPrioritySequence());
        return response;
    }

    public BaseDTO deleteSfePriority(UpdateOrSaveSfePriorityRequestDTO request) throws Exception {
        BaseDTO response = new BaseDTO();
        sfePriorityDAO.deleteSfePriorityRecord(request.getWorkOrder(), request.getBusinessUnit());
        return response;
    }

    public MassUpdateOrSaveSfePriorityResponseDTO massUpdateSaveSfePriority(MassUpdateOrSaveSfePriorityRequsetDTO request) throws Exception {
        MassUpdateOrSaveSfePriorityResponseDTO response = new MassUpdateOrSaveSfePriorityResponseDTO();
        List<String> businessUnitList = businessUnitDAO.getBusinessUnitList(request.getBusinessUnit());
        if(!request.isIsDelete()) {
            massUpdateOrSaveWorkOrderPriority(request.getWorkOrderList(), request.getPriority(), businessUnitList);
            response.setSfePriorityList(sfePriorityDAO.getWorkOrderSFEPriorityList(request.getWorkOrderList(), businessUnitList));
        } else {
            List<SfePriority> sfePriorityList = sfePriorityDAO.getWorkOrderSFEPriorityList(request.getWorkOrderList(), businessUnitList);
            if(sfePriorityList.size() > 0) {
                sfePriorityDAO.deleteObjects(sfePriorityList);
            }
        }
        return response;
    }

    public boolean massUpdateOrSaveWorkOrderPriority(List<String> workOrderList,
                                                     String priority,
                                                     List<String> businessUnitList) throws SQLException {

        List<SfePriority> sfePriorityListToSave = new ArrayList<>();
        Date now = dateUtils.getCurrentUTCDate();
        boolean result = true;
        List<SfePriority> sfePriorityList = sfePriorityDAO.getWorkOrderSFEPriorityList(workOrderList, businessUnitList);
        List<GWorkOrders> gWorkOrdersList = workOrderDAO.getWorkOrders(workOrderList, "A", businessUnitList);

        for(GWorkOrders workOrder : gWorkOrdersList) {
            SfePriority sfePriority = sfePriorityList.stream().filter(item -> item.getWorkOrder().equals(workOrder.getWorkOrder())
                    && item.getBusinessUnit().equals(workOrder.getBusinessUnit()))
                    .findFirst().orElse(null);
            if (sfePriority == null) {
                sfePriority = new SfePriority();
                sfePriority.setBusinessUnit(workOrder.getBusinessUnit());
                sfePriority.setAddedBy(userInfo.getLoginId());
                sfePriority.setDateAdded(now);
                sfePriority.setWorkOrder(workOrder.getWorkOrder());
                ZNextId prioritySn = sfePriorityDAO.getNext("SFE_PRIORITY", workOrder.getBusinessUnit(), "PRIORITY_SN");
                sfePriority.setPrioritySn(prioritySn.getNextId());
            }
            if ((sfePriority.getPriority() == null
                    || !priority.equals(sfePriority.getPriority()))) {
                sfePriority.setPriority(priority);
                sfePriority.setWhoModified(userInfo.getLoginId());
                sfePriority.setDateModified(now);
                sfePriorityListToSave.add(sfePriority);
            }
        }
        if(sfePriorityListToSave.size() > 0) {
            result = sfePriorityDAO.saveOrUpdateObjects(sfePriorityListToSave);
        }
        return result;
    }

    public GetSfeWorkOrderPriorityListResponseDTO getSfeWorkOrderPriorityList(BaseRequestDTO req) {
        GetSfeWorkOrderPriorityListResponseDTO response  = new GetSfeWorkOrderPriorityListResponseDTO();
        response.setSfeWorkOrderPriorityList(
                sfePriorityDAO.getSfeWorkOrderPriorityList(
                        businessUnitService.getBusinessUnitList(req.getBusinessUnit())));
        return response;
    }

    private void saveUpdateData(GWorkOrders workOrderNew, SaveWorkOrderResponseDTO response, SaveWorkOrderDataRequestDTO request, List<String> businessUnits) throws Exception, Throwable {

        String buTimeZoneId = userInfo.getTimeZoneInfo().getTimeZone();
        Date now = dateUtils.convertToBuTimeZone(dateUtils.getCurrentUTCDate(), buTimeZoneId);
        Set<String> newInstructionSnAndBu = new HashSet<>();
        now = DateUtils.truncate(now);
        workOrderNew.setWhoModifiedRouting(userInfo.getLoginId());
        workOrderNew.setDateModifiedRouting(dateUtils.getCurrentUTCDate());
        workOrderNew.setWorkOrderRevision(workOrderNew.getWorkOrderRevision()+1L);
        GWorkOrders workOrder = workOrderDAO.getGWorkOrder(workOrderNew.getWorkOrder(), businessUnits);
        List<WoOpStepResultDTO> woOpStepRelList = new ArrayList<>();
        List<WoOpStepResultDTO> oldWoOpStepRelList = new ArrayList<>();
        if (workOrder != null) {
            oldWoOpStepRelList = workOrderDAO.getWorkOrderOpStepRelationWithOperationPlan(workOrder.getWorkOrder(), workOrder.getBusinessUnit(), businessUnits, workOrder.getRouteRev());
        }
        if(request.isIsNew()) {
            //check for duplicate WO
            if(!isNull(workOrder)) {
                response.setMessage("DUPLICATE_WORK_ORDER");
            } else {
                //create New Work Order
                GItemMaster gItemMaster = itemDAO.getItemMaster(workOrderNew.getPartNumber(), businessUnits);
                GItemMasterExt gItemMasterExt = itemDAO.getItemMasterExt(workOrderNew.getPartNumber(), businessUnits);
                if ( StringUtils.isEmpty(workOrderNew.getWorkOrderType()) ) {
                    workOrderNew.setWorkOrderType("P");
                }
                if(StringUtils.isEmpty(workOrderNew.getWorkOrderStatus())) {
                    workOrderNew.setWorkOrderStatus("REL");
                }
                workOrderNew.setAttachmentGrp(0);
                if(StringUtils.isEmpty(workOrderNew.getBusinessUnit())) {
                    workOrderNew.setBusinessUnit(request.getBusinessUnit());
                }
                workOrderNew.setAdddate(now);
                workOrderNew.setWorkOrderNoteMtsn(0);
                workOrderNew.setTemplateRouteNumberUsed(0);
                workOrderNew.setRoutingFromHost("F");
                workOrderNew.setRouteReleased("T");
                workOrderNew.setRStatus("A");
                workOrderNew.setRouteType("S");
                workOrderNew.setRouteRev(Long.valueOf(1));

                if (gItemMasterExt != null && !isNullorEmpty(gItemMasterExt.getManufacturingPlanRequired()) && gItemMasterExt.getManufacturingPlanRequired().equals("T")) {
                    List<WorkOrderManufacturingDTO> woManufacturingList = workOrderDAO.getWorkOrderManufacturing(
                            request.getWorkOrderRecord().getPartNumber(),
                            request.getWorkOrderRecord().getPartRevision(),
                            request.getWorkOrderRecord().getAlternate(),
                            request.getWorkOrderRecord().getMrpRouteRev(),
                            request.getWorkOrderRecord().getRouteNumber(),
                            businessUnits);
                    if (woManufacturingList.isEmpty()) {
                        response.setWorkOrderManufacturingPlan(new WorkOrderManufacturingDTO("AN_APPROVED_MANUFACTURING_PLAN_REQUIRED_BY_THE_PART_NUMBER_CANNOT_BE_FOUND"));
                    } else {
                        WorkOrderManufacturingDTO planWithMaxRevision = woManufacturingList.get(0);
                        if ( "APPROVED".equals(planWithMaxRevision.getPlanApprovalStatus()) ) {
                            workOrderNew.setPlanNumber(planWithMaxRevision.getPlanNumber());
                            workOrderNew.setPlanRevision(planWithMaxRevision.getPlanRevision());
                            workOrderNew.setAlternate(planWithMaxRevision.getAlternate());

                            response.setWorkOrderManufacturingPlan(planWithMaxRevision);
                            IntegrateRoutingWithWo(workOrderNew, planWithMaxRevision.getPlanNumber(), planWithMaxRevision.getPlanRevision(), planWithMaxRevision.getAlternate(), gItemMasterExt.getManufacturingPlanRequired().equals("T"));
                        } else {
                            if (planWithMaxRevision.getPlanRevision() == 1 ) {
                                response.setWorkOrderManufacturingPlan(new WorkOrderManufacturingDTO("AN_APPROVED_MANUFACTURING_PLAN_REQUIRED_BY_THE_PART_NUMBER_CANNOT_BE_FOUND"));
                            } else if ( ! "T".equals(planWithMaxRevision.getPriorPlanOnHold())) {
                                Boolean foundPlan = false;
                                for (WorkOrderManufacturingDTO record : woManufacturingList) {
                                    if (record.getPlanRevision() >= 1 && "APPROVED".equals(record.getPlanApprovalStatus())) {
                                        workOrderNew.setPlanNumber(record.getPlanNumber());
                                        workOrderNew.setPlanRevision(record.getPlanRevision());
                                        workOrderNew.setAlternate(record.getAlternate());

                                        response.setWorkOrderManufacturingPlan(record);
                                        IntegrateRoutingWithWo(workOrderNew, record.getPlanNumber(), record.getPlanRevision(), record.getAlternate(), gItemMasterExt.getManufacturingPlanRequired().equals("T"));
                                        foundPlan = true;
                                        break;
                                    }
                                }
                                if (!foundPlan) {
                                    response.setWorkOrderManufacturingPlan(new WorkOrderManufacturingDTO("AN_APPROVED_MANUFACTURING_PLAN_REQUIRED_BY_THE_PART_NUMBER_CANNOT_BE_FOUND"));
                                }
                            } else if ( "T".equals(planWithMaxRevision.getPriorPlanOnHold()) ) {
                                response.setWorkOrderManufacturingPlan(new WorkOrderManufacturingDTO("THE_MANUFACTURING_PLAN_ASSOCIATED_TO_THIS_PART_NUMBER_IS_UNDER_REVISION_AND_NO_ROUTING_CAN_BE_APPLIED"));
                            }
                        }
                    }
                }
                else if( request.isSkipSpecificRouting() == false && (!isNull(gItemMaster) && !isNull(gItemMaster.getRouteCodeSn())) ) {
                    RoutingListRequestDTO routeListDTO = new RoutingListRequestDTO();
                    routeListDTO.setRouteCode(gItemMaster.getRouteCodeSn());
                    routeListDTO.setRoutingNumber(gItemMaster.getRouteNumber());
                    routeListDTO.setBusinessUnit(gItemMaster.getBusinessUnit());
                    routeListDTO.setrStatus("A");
                    RoutingListResponseDTO routeListResponseDTO = routingCodeService.getRoutingList(routeListDTO);
                    if(routeListResponseDTO.getRouteList().size() > 0) {
                        workOrderNew.setTemplateRouteCodeUsed(routeListResponseDTO.getRouteList().get(0).getRouteCode());
                        workOrderNew.setTemplateRoutingSeqIdUsed(routeListResponseDTO.getRouteList().get(0).getRoutingSequenceId());
                        workOrderNew.setTemplateRouteRevUsed(routeListResponseDTO.getRouteList().get(0).getRouteRev());
                        workOrderNew.setTemplateRouteNumberUsed(routeListResponseDTO.getRouteList().get(0).getRouteNumber());
                        AddWoOpStepRelation(workOrderNew, false);
                    }
                }
                workOrderDAO.saveGWorkOrders(workOrderNew);
                response.setWorkOrder(workOrderNew);
                sfePriorityDAO.saveOrUpdateWorkOrderPriority(workOrderNew.getWorkOrder(),
                        request.getPriority(),
                        userInfo.getLoginId(),
                        workOrderNew.getBusinessUnit());

                woOpStepRelList = workOrderDAO.getWorkOrderOpStepRelationWithOperationPlan(request.getWorkOrderRecord().getWorkOrder(), request.getBusinessUnit(), businessUnits, workOrderNew.getRouteRev());
                response.setWoOperationStepsList(getWoOpStepRelText(woOpStepRelList));

                if(!isNullorEmpty(workOrderNew.getPartNumber())) {
                    TcBOMResponseDTO defaultBomCreateResponse = createWobomFromDefaultBom(workOrderNew, businessUnits);
                    if (isNullorEmpty(response.getMessage())) {
                        response.setMessage(defaultBomCreateResponse.getMessage());
                    }
                }
            }
        } else {
            //Update Work Order
            workOrderNew.setRouteRev(request.getWorkOrderRecord().getRouteRev() + 1);
//            if(workOrderNew.getPlanNumber() != 0) {
//                workOrderNew.setPlanApprovalStatus("NEW");
//            }
            //Check if G Work Orders Audit Exists for the new Revision record
            GWorkOrdersAudit histRecord = workOrderDAO.getMaxGWorkOrdersAuditByRevision(workOrderNew.getWorkOrder(), workOrderNew.getBusinessUnit());
            if(histRecord != null && histRecord.getWorkOrderRevision() >= workOrderNew.getWorkOrderRevision()) {
                workOrderNew.setWorkOrderRevision(histRecord.getWorkOrderRevision()+1);
            }
            workOrderDAO.saveGWorkOrders(workOrderNew);
            response.setWorkOrder(workOrderNew);
            sfePriorityDAO.saveOrUpdateWorkOrderPriority(workOrderNew.getWorkOrder(),
                    request.getPriority(),
                    userInfo.getLoginId(),
                    workOrderNew.getBusinessUnit());

            GItemMasterExt gItemMasterExt = itemDAO.getItemMasterExt(workOrderNew.getPartNumber(), businessUnits);
            //Add new Specific instructions routing
            if(request.isSkipSpecificRouting() == false) {
                if (gItemMasterExt != null && !isNullorEmpty(gItemMasterExt.getManufacturingPlanRequired()) && gItemMasterExt.getManufacturingPlanRequired().equals("T")) {
                    AddWoOpStepRelation(workOrderNew, true);
                } else {
                    AddWoOpStepRelation(workOrderNew, false);
                }
            } else {
                //Update Work Order Operation Steps
                List<GWorkOrderOperationSteps> allOldWoOpSteps = new ArrayList<>();
                allOldWoOpSteps = workOrderDAO.getWorkOrderOpStepList(request.getWorkOrderRecord().getWorkOrder(),
                        businessUnits, request.getWorkOrderRecord().getRouteRev(), false);
                List<WoOpStepResultTextDTO> opSteps = request.getWoOperationStepsList();
                if(opSteps != null && !opSteps.isEmpty()) {
                    for(WoOpStepResultTextDTO op : opSteps) {
                        if(op.isTextEdited() == true) {
                            long mtsn = memoService.saveMemo("G", userInfo.getBusinessUnit(), op.getText(), op.getStepOrderMtsn());
                            op.setStepOrderMtsn(mtsn);
                        }
                        op.setRouteRev(workOrderNew.getRouteRev());
                        op.setWhoModifiedStep(userInfo.getLoginId());
                        op.setDateModifiedStep(dateUtils.getCurrentUTCDate());
                        if(null != op.getAltOperation() && "Y".equals(op.getAltOperation())){
                            op.setOperationStatus("A");
                        }else if(isNullorEmpty(op.getOperationStatus())) {
                            op.setOperationStatus("W");
                        }
                        if(op.getQtyAccepted() == null) {
                            op.setQtyAccepted(BigDecimal.ZERO);
                        }
                        if(op.getQtyScrap() == null) {
                            op.setQtyScrap(BigDecimal.ZERO);
                        }
                        if(op.getQtyNcr() == null) {
                            op.setQtyNcr(BigDecimal.ZERO);
                        }
                        if(op.getQtyMfg() == null) {
                            op.setQtyMfg(BigDecimal.ZERO);
                        }
                        if(isNull(op.getMfgPercentageCmplt())) {
                            op.setMfgPercentageCmplt(0L);
                        }

                        GWorkOrderOperationSteps gWorkOrderOperationSteps = new GWorkOrderOperationSteps();
                        BeanUtils.copyProperties(op, gWorkOrderOperationSteps);
                        if(request.isFromSfeWorkInstructionScreen()) {
                            gWorkOrderOperationSteps.setChangeEventNum(workOrderNew.getChangeEventNum());
                        }
                        gWorkOrderOperationSteps.setStepSn(0L);
                        workOrderDAO.updateOperationStepTotalRunHours(gWorkOrderOperationSteps, workOrderNew);
                        allOldWoOpSteps.stream().filter(step ->
                                        step.getStepOrder() == op.getStepOrder() && step.getStepOrderSub() == op.getStepOrderSub())
                                .findAny().ifPresent(oldOpStep -> gWorkOrderOperationSteps.setGroupId(oldOpStep.getGroupId()));
                        saveOperationStepWithCustomData(gWorkOrderOperationSteps, true);
                        if ("I".equals(gWorkOrderOperationSteps.getRStatus())) {
                            List<ActionItem> actionItemList = shopFloorDAO.getActionItemList(
                                    gWorkOrderOperationSteps.getWorkOrder(),
                                    gWorkOrderOperationSteps.getOperationCode(),
                                    gWorkOrderOperationSteps.getStepOrder(),
                                    gWorkOrderOperationSteps.getStepOrderSub(),
                                    gWorkOrderOperationSteps.getBusinessUnit()
                            );
                            for (ActionItem actionItem : actionItemList) {
                                actionItem.setRStatus("I");
                            }
                            shopFloorDAO.saveOrUpdateObjects(actionItemList);
                        }

                        // cloning specific instructions
                        if (request.isCloneInstructions()) {
                            cloneSpecificInstruction(workOrderNew, op, request, businessUnits, newInstructionSnAndBu);
                        }
                        if (!isWorkOrderClosed(workOrderNew.getWorkOrderStatus())
                                && "C".equals(gWorkOrderOperationSteps.getOperationStatus())
                                && (manufacturingPlanService.isInspectionOpStep(gWorkOrderOperationSteps.getLaunchExternalType()))) {
                            dashboardService.decreaseCallBoardCount(gWorkOrderOperationSteps.getWorkOrder(),
                                    gWorkOrderOperationSteps.getBusinessUnit(),
                                    gWorkOrderOperationSteps.getStepOrder(),
                                    gWorkOrderOperationSteps.getStepOrderSub());
                        }
                    }
                }
            }
            woOpStepRelList = workOrderDAO.getWorkOrderOpStepRelationWithOperationPlan(request.getWorkOrderRecord().getWorkOrder(), request.getBusinessUnit(), businessUnits, workOrderNew.getRouteRev());
            response.setWoOperationStepsList(getWoOpStepRelText(woOpStepRelList));
            TcBOMResponseDTO defaultBomCreateResponse = handleBomCreationForWoUpdate(workOrderNew, workOrder, businessUnits);
            if (isNullorEmpty(response.getMessage())) {
                response.setMessage(defaultBomCreateResponse.getMessage());
            }
        }
        if (isWorkOrderClosed(workOrderNew.getWorkOrderStatus())) {
            dashboardService.decreaseCallBoardCount(workOrderNew.getWorkOrder(), workOrderNew.getBusinessUnit());
        } else {
            increaseCallBoardCountIfFirstStepIsInspection(oldWoOpStepRelList, woOpStepRelList);
        }
    }

    public void increaseCallBoardCountIfFirstStepIsInspection(List<WoOpStepResultDTO> oldWoOpStepRelList, List<WoOpStepResultDTO> woOpStepRelList) {
        WoOpStepResultDTO prevOpStep = !oldWoOpStepRelList.isEmpty() ? oldWoOpStepRelList.get(0) : null;
        WoOpStepResultDTO opStep = !woOpStepRelList.isEmpty() ? woOpStepRelList.get(0) : null;
        if (opStep != null && manufacturingPlanService.isInspectionOpStep(opStep.getLaunchExternalType()) && !"C".equals(opStep.getOperationStatus())
                && (prevOpStep == null || (!(prevOpStep.getLaunchExternalType().equals(opStep.getLaunchExternalType()))
                && prevOpStep.getStepOrder() != opStep.getStepOrder() || (prevOpStep.getStepOrder() == opStep.getStepOrder() && prevOpStep.getStepOrderSub() != opStep.getStepOrderSub())))) {
            dashboardService.increaseCallBoardCount(opStep);
        }
    }

    private boolean checkIfWoItemDataUpdated(GWorkOrders workOrderNew, GWorkOrders workOrder) {
        boolean result = false;
        if (!isNullorEmpty(workOrderNew.getPartNumber()) && !workOrderNew.getPartNumber().equals(workOrder.getPartNumber())) {
            result = true;
        }
        if (!isNullorEmpty(workOrderNew.getPartRevision()) && !workOrderNew.getPartRevision().equals(workOrder.getPartRevision())) {
            result = true;
        }
        return result;
    }

    private TcBOMResponseDTO handleBomCreationForWoUpdate(GWorkOrders workOrderNew, GWorkOrders workOrder, List<String> businessUnits) throws SQLException, Exception {
        TcBOMResponseDTO defaultBomCreateResponse = new TcBOMResponseDTO();
        // check if Work Order part Number or Part Revision has been updated
        if (!checkIfWoItemDataUpdated(workOrderNew, workOrder)) {
            return defaultBomCreateResponse;
        }

        TcBOMUpperQueryRequestDTO tcBOMUpperQueryRequestDTO = new TcBOMUpperQueryRequestDTO();
        tcBOMUpperQueryRequestDTO.setUlWorkOrder(workOrder.getWorkOrder());
        tcBOMUpperQueryRequestDTO.setBusinessUnit(workOrder.getBusinessUnit());
        tcBOMUpperQueryRequestDTO.setActive(true);
        TcBOMUpperResponseDTO tcBOMUpperResponseDTO = traceableConfigurationListService.getTraceableBOMUpperList(tcBOMUpperQueryRequestDTO);

        // check if BOM was applied for this Work Order previously and if not, apply default BOM
        if (tcBOMUpperResponseDTO.getSnBOMUpperList().size() == 0) {
            defaultBomCreateResponse = createWobomFromDefaultBom(workOrderNew, businessUnits);
        }
        return defaultBomCreateResponse;
    }

    private TcBOMResponseDTO createWobomFromDefaultBom(GWorkOrders workOrder, List<String> buList) throws SQLException, Exception {
        TcBOMResponseDTO response = new TcBOMResponseDTO();
        SnSetupDTO snSetup = snSetUpDAO.getSnSetup(workOrder.getBusinessUnit());
        String defaultWo = snSetup.getSubstWorkOrder() != null ? snSetup.getSubstWorkOrder() : "N/A";
        SnBomUpper upper = itemDAO.getSnBomUpperLatestModified(workOrder.getPartNumber(), defaultWo, workOrder.getPartRevision(), buList);

        if (upper == null) {
            return response;
        }

        TcBOMRequestDTO currentBomReq = traceableConfigurationListService.buildTcBOMRequestDTO(upper);
        TcBOMResponseDTO currentBom = traceableConfigurationListService.getTraceableBOM(currentBomReq);
        long mtsn = upper.getUlBomMtsn() != null? upper.getUlBomMtsn(): 0L;
        MemoRequestDTO memoReq = memoService.createMemoRequestDTO("SN", mtsn, workOrder.getBusinessUnit());
        MemoResponseDTO memo = memoService.getMemoText(memoReq, workOrder.getBusinessUnit());

        TcBOMUpdateRequestDTO req = new TcBOMUpdateRequestDTO();
        req.setOrignalRecord(currentBom.getUpperLevel());
        req.setCopyUlsn(upper.getUlsn());
        req.setUpper(upper);
        // Making the BOM current WO specific WOBOM
        req.getUpper().setWorkOrder(workOrder.getWorkOrder());
        req.getUpper().setBusinessUnit(workOrder.getBusinessUnit());
        req.setLowerList(currentBom.getLowerLevels());
        for(SnBomLower lList : req.getLowerList()) {
            lList.setBusinessUnit(workOrder.getBusinessUnit());
        }
        req.setBusinessUnit(workOrder.getBusinessUnit());
        if (!isNullorEmpty(memo.getMemoHtml())) {
            req.setUlMemoTextEdited(true);
            req.setUlMemoText(memo.getMemoHtml());
        } else {
            req.setUlMemoTextEdited(false);
        }
        req.setIsNew(true);
        req.setFromWo(true);
        response = traceableConfigurationListService.updateTraceableBOM(req);

        return response;
    }

    public void IntegrateRoutingWithWo(GWorkOrders workOrderNew, Long planNumber, Long planRevision, String alternate, boolean mfgPlanSpecific) throws SQLException {
        RoutingListRequestDTO routeListDTO = new RoutingListRequestDTO();

        routeListDTO.setPlanNumber(planNumber);
        routeListDTO.setPlanRevision(planRevision);

        routeListDTO.setBusinessUnit(workOrderNew.getBusinessUnit());
        routeListDTO.setrStatus("A");
        RoutingListResponseDTO routeListResponseDTO = routingCodeService.getRoutingList(routeListDTO);
        if (routeListResponseDTO.getRouteList().size() > 0) {
            workOrderNew.setTemplateRouteCodeUsed(routeListResponseDTO.getRouteList().get(0).getRouteCode());
            workOrderNew.setTemplateRoutingSeqIdUsed(routeListResponseDTO.getRouteList().get(0).getRoutingSequenceId());
            workOrderNew.setTemplateRouteRevUsed(routeListResponseDTO.getRouteList().get(0).getRouteRev());
            workOrderNew.setTemplateRouteNumberUsed(routeListResponseDTO.getRouteList().get(0).getRouteNumber());
            AddWoOpStepRelation(workOrderNew, mfgPlanSpecific);
        }
    }

    public void AddWoOpStepRelation(GWorkOrders workOrder, boolean mfgPlanSpecific) throws SQLException {
        AddWoOpStepRelation(workOrder, mfgPlanSpecific, userInfo.getLoginId());
    }

    public void AddWoOpStepRelation(GWorkOrders workOrder, boolean mfgPlanSpecific, String loginId) throws SQLException{
        //Remove old Records
        List<String> businessUnits = businessUnitService.getBusinessUnitList(workOrder.getBusinessUnit());
        workOrderDAO.deleteWoStepRelation(workOrder.getWorkOrder(), null, businessUnits);

        Date now = dateUtils.getCurrentUTCDate();
        if(!isNullorEmpty(workOrder.getTemplateRouteCodeUsed())) {
            RoutingDataRequestDTO opStepReqDTO = new RoutingDataRequestDTO();
            opStepReqDTO.setRouteCode(workOrder.getTemplateRouteCodeUsed());
            opStepReqDTO.setRouteRev(workOrder.getTemplateRouteRevUsed());
            opStepReqDTO.setRoutingSequenceId(workOrder.getTemplateRoutingSeqIdUsed());
            opStepReqDTO.setBusinessUnit(workOrder.getBusinessUnit());
            opStepReqDTO.setRouteNumber(workOrder.getTemplateRouteNumberUsed());
            opStepReqDTO.setPlanNumber(workOrder.getPlanNumber());
            opStepReqDTO.setPlanRevision(workOrder.getPlanRevision());
            RoutingStepRelationResponseDTO opStepResponseDTO = routingCodeService.getRoutingStepRelation(opStepReqDTO, mfgPlanSpecific);
            for(GRouteOperationSteps opSp : opStepResponseDTO.getOperationSteps()) {
                GWorkOrderOperationSteps gWorkOrderOperationSteps = new GWorkOrderOperationSteps();
                BeanUtils.copyProperties(workOrder, gWorkOrderOperationSteps);
                BeanUtils.copyProperties(opSp, gWorkOrderOperationSteps);
                if(opSp.getAltOperation().equals("N")) {
                    gWorkOrderOperationSteps.setOperationStatus("W");
                } else {
                    gWorkOrderOperationSteps.setOperationStatus("A");
                }

                if(gWorkOrderOperationSteps.getQtyAccepted() == null) {
                    gWorkOrderOperationSteps.setQtyAccepted(BigDecimal.ZERO);
                }
                if(gWorkOrderOperationSteps.getQtyScrap() == null) {
                    gWorkOrderOperationSteps.setQtyScrap(BigDecimal.ZERO);
                }
                if(gWorkOrderOperationSteps.getQtyNcr() == null) {
                    gWorkOrderOperationSteps.setQtyNcr(BigDecimal.ZERO);
                }
                if(gWorkOrderOperationSteps.getQtyMfg() == null) {
                    gWorkOrderOperationSteps.setQtyMfg(BigDecimal.ZERO);
                }
                gWorkOrderOperationSteps.setRouteRev(workOrder.getRouteRev());
                gWorkOrderOperationSteps.setDateModifiedStep(now);
                gWorkOrderOperationSteps.setWhoModifiedStep(loginId);
                gWorkOrderOperationSteps.setStepQty(workOrder.getOrderQty());
                decideStepPlanNumberWhileAddingWoOpStep(gWorkOrderOperationSteps);
                gWorkOrderOperationSteps.setMfgPercentageCmplt(0L);
                gWorkOrderOperationSteps.setStepQty(workOrder.getOrderQty());
                gWorkOrderOperationSteps.setBusinessUnit(workOrder.getBusinessUnit());
                workOrderDAO.updateOperationStepTotalRunHours(gWorkOrderOperationSteps, workOrder);
                saveOperationStepWithCustomData(gWorkOrderOperationSteps, false);
            }
        } else if(!isNullorEmpty(workOrder.getWoRoutingTemplate())) {
            List<WoOpStepResultDTO> woOpStepRelList = workOrderDAO.getWorkOrderOpStepRelationWithOperationPlan(workOrder.getWoRoutingTemplate(), workOrder.getBusinessUnit(), businessUnits, workOrder.getWoRoutingTemplateRev());
            for(WoOpStepResultDTO opSp : woOpStepRelList) {
                GWorkOrderOperationSteps gWorkOrderOperationSteps = new GWorkOrderOperationSteps();
                BeanUtils.copyProperties(opSp, gWorkOrderOperationSteps, new String[]{ "GWorkOrderOperStepsPk", "stepSn", "groupId" });
                BeanUtils.copyProperties(workOrder, gWorkOrderOperationSteps);
                gWorkOrderOperationSteps.setOperationStatus("W");
                gWorkOrderOperationSteps.setQtyAccepted(BigDecimal.ZERO);
                gWorkOrderOperationSteps.setQtyScrap(BigDecimal.ZERO);
                gWorkOrderOperationSteps.setQtyNcr(BigDecimal.ZERO);
                gWorkOrderOperationSteps.setQtyMfg(BigDecimal.ZERO);
                gWorkOrderOperationSteps.setMfgPercentageCmplt(0L);
                gWorkOrderOperationSteps.setRouteRev(workOrder.getRouteRev());
                gWorkOrderOperationSteps.setDateModifiedStep(now);
                gWorkOrderOperationSteps.setWhoModifiedStep(loginId);
                gWorkOrderOperationSteps.setStepQty(workOrder.getOrderQty());
                gWorkOrderOperationSteps.setBusinessUnit(workOrder.getBusinessUnit());
                decideStepPlanNumberWhileAddingWoOpStep(gWorkOrderOperationSteps);
                workOrderDAO.updateOperationStepTotalRunHours(gWorkOrderOperationSteps, workOrder);
                saveOperationStepWithCustomData(gWorkOrderOperationSteps, true);
            }
        }
    }

    public void decideStepPlanNumberWhileAddingWoOpStep(GWorkOrderOperationSteps woOpStep) {
        //Wo op step can only have specific plan number and revision if there is an operation instance for that plan
        List<String> businessUnitList = new ArrayList<>();
        businessUnitList.add(woOpStep.getBusinessUnit());
        //This method looks for plan specific op instance, if not found, return (0,0) instance
        GOperation operation = operationDAO.getOperationByHist(woOpStep.getGOperationHistPk());
//        GOperation operation = operationCodeService.getPlanSpecificOperation(woOpStep.getOperationCode(), woOpStep.getPlanNumber(), woOpStep.getPlanRevision(), businessUnitList);
        if(operation != null) {
            woOpStep.setPlanNumber(operation.getPlanNumber());
            woOpStep.setPlanRevision(operation.getPlanRevision());
        }
    }


    public BaseDTO deleteWorkOrderData(WorkOrderQueryRequestDTO req) throws Exception {
        BaseDTO response = new BaseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        GWorkOrders workOrder = workOrderDAO.getGWorkOrder(req.getWorkOrder(), businessUnitList);
        workOrder.setRStatus("I");
        if(workOrder.getRouteRev() == null) {
            workOrder.setRouteRev(0L);
        }
        workOrder.setRouteRev(workOrder.getRouteRev() + 1);
        workOrder.setWorkOrderRevision(workOrder.getWorkOrderRevision()+1L);

        workOrder.setWhoModifiedRouting(userInfo.getLoginId());
        workOrder.setDateModifiedRouting(dateUtils.getCurrentUTCDate());

        dashboardService.decreaseCallBoardCount(workOrder.getWorkOrder(), workOrder.getBusinessUnit());
        workOrderDAO.saveGWorkOrders(workOrder);
        return response;
    }

    public validatePartNumAndPopulateResponseDTO validatePartNumAndPopulate(validatePartNumAndPopulateRequestDTO req) throws Exception {
        validatePartNumAndPopulateResponseDTO response = new validatePartNumAndPopulateResponseDTO();

        List<String> businessUnitList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        GWorkOrders workOrder = workOrderDAO.getGWorkOrder(req.getWorkOrder(), businessUnitList);
        GItemMaster gItemMaster = itemDAO.getItemMaster(req.getPartNumber(), businessUnitList);
        if(gItemMaster == null) {
            response.setIsValid(false);
        } else {
            response.setIsValid(true);
            response.setPartRevision(gItemMaster.getPartRevision());
            response.setPartStdCost(gItemMaster.getPartStdCost());
            response.setPartPlanner(gItemMaster.getPartPlanner());
            response.setProdGroup(gItemMaster.getProdGroup());
            response.setProductSubgroup(gItemMaster.getProductSubgroup());
            response.setRouteCodeSn(gItemMaster.getRouteCodeSn());
            response.setSnPattern(gItemMaster.getPatternNumber());
            if(workOrder != null) {
                response.setFracasIdentifier(workOrder.getFracasIdentifier());
            }

            GItemMasterExt gItemMasterExt = itemDAO.getItemMasterExt(req.getPartNumber(), businessUnitList);
            response.setManufacturingPlanRequired(gItemMasterExt != null ? gItemMasterExt.getManufacturingPlanRequired() : "F");
        }
        return response;
    }

    public WorkOrderNotesResponseDTO getWorkOrderNotes(WorkOrderNotesRequestDTO req) {
        WorkOrderNotesResponseDTO response = new WorkOrderNotesResponseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        GWorkOrders workOrder = workOrderDAO.getGWorkOrder(req.getWorkOrder(), businessUnitList);
        MemoRequestDTO memoReq = new MemoRequestDTO();
        memoReq.setModuleType("G");
        memoReq.setMtsn(workOrder.getWorkOrderNoteMtsn());
        memoReq.setrStatus("A");
        memoReq.setBusinessUnit(userInfo.getBusinessUnit());
        response.setText(memoService.getMemoText(memoReq, req.getBusinessUnit()).getText());
        response.setAttachmentGrp(workOrder.getAttachmentGrp());
        response.setNotesMtsn(workOrder.getWorkOrderNoteMtsn());

        return response;
    }

    public WorkOrderNotesResponseDTO updateWorkOrderNotes(WorkOrderNotesRequestDTO req) throws Exception {

        WorkOrderNotesResponseDTO response = new WorkOrderNotesResponseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        GWorkOrders workOrder = workOrderDAO.getGWorkOrder(req.getWorkOrder(), businessUnitList);
        workOrder.setAttachmentGrp(req.getAttachmentGrp());
        if(workOrder.getRouteRev() == null) {
            workOrder.setRouteRev(0L);
        }
        workOrder.setRouteRev(workOrder.getRouteRev() + 1);
        workOrder.setWorkOrderRevision(workOrder.getWorkOrderRevision()+1L);
        workOrder.setWhoModifiedRouting(userInfo.getLoginId());
        workOrder.setDateModifiedRouting(dateUtils.getCurrentUTCDate());
        long workOrderMtsn = memoService.saveMemo("G", userInfo.getBusinessUnit(), req.getText(), workOrder.getWorkOrderNoteMtsn());
        workOrder.setWorkOrderNoteMtsn(workOrderMtsn);
        workOrderDAO.saveGWorkOrders(workOrder);
        WorkOrderNotesRequestDTO ret = new WorkOrderNotesRequestDTO();
        ret.setWorkOrder(req.getWorkOrder());
        ret.setBusinessUnit(req.getBusinessUnit());
        ret.setAttachmentGrp(workOrder.getAttachmentGrp());
        response = getWorkOrderNotes(ret);

        return response;
    }

    public WoSerialNumbersResponseDTO getWoSerialNumbers(WoSerialNumbersRequestDTO req) {

        WoSerialNumbersResponseDTO response = new WoSerialNumbersResponseDTO();
        List<SnTransCurr> snTransCurrList = workOrderDAO.getsnTransCurr(req.getWorkOrder(), req.getBusinessUnit());
        response.setSnTransCurrList(snTransCurrList);
        return response;
    }

    public WoPickListResponseDTO getWoPickList(WoPickListRequestDTO req) {

        WoPickListResponseDTO response = new WoPickListResponseDTO();
        List<GWorkOrdersPickList> gWoPickList = workOrderDAO.getWoPickList(req.getWorkOrder(), req.getBusinessUnit());
        response.setgWoPickList(gWoPickList);
        return response;
    }

    public WoBOMResponseDTO getWoBOM(WoBOMRequestDTO req) {

        WoBOMResponseDTO response = new WoBOMResponseDTO();
        List<SnBomLower> snBomLowerList = workOrderDAO.getWoBOM(req.getWorkOrder(), req.getPartNumber(), req.getBusinessUnit());
        response.setSnBomLower(snBomLowerList);
        return response;
    }

    public WoOpStepRelResponseDTO getWoOpStepRel(WoOpStepRelRequestDTO req) {

        WoOpStepRelResponseDTO response = new WoOpStepRelResponseDTO();
        List<WoOpStepResultDTO> WoOpStepRelList = new ArrayList<>();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        GWorkOrders workOrderObj = workOrderDAO.getGWorkOrder(req.getWorkOrder(), businessUnitList);
        if(!isNull(workOrderObj)) {
            logger.debug("TWJ-8149: Started fetching Operation Steps.");
            WoOpStepRelList = workOrderDAO.getWorkOrderOpStepRelationWithOperationPlan(req.getWorkOrder(), req.getBusinessUnit(), businessUnitList, req.getRouteRev());
            logger.debug("TWJ-8149: Ended fetching Operation Steps.");
            logger.debug("TWJ-8149: List of operation steps below:");
            for(WoOpStepResultDTO opStep: WoOpStepRelList) {
                logger.debug("TWJ-8149: Step Order " + opStep.getStepOrder() + " Sub Step Order: " + opStep.getStepOrderSub());
            }
            logger.debug("TWJ-8149: Ended List.");
        }

        if (WoOpStepRelList != null && WoOpStepRelList.size() > 0) {
            for (WoOpStepResultDTO opstep : WoOpStepRelList) {
                if (!isNullorEmpty(opstep.getOperationCode())) {
                    GOperation operationCode;
                    if(opstep.getGOperationHistPk() != null) {
                        operationCode = operationDAO.getOperationByHist(opstep.getGOperationHistPk());
                    } else {
                        operationCode = operationDAO.getOperationCodeForStep(opstep.getOperationCode(), businessUnitList, opstep.getPlanNumber(), opstep.getPlanRevision(), opstep.getOpcodeRevision());
                    }
                    if (!isNull(operationCode)) {
                        opstep.setCommonOperation(operationCode.getCommonOperation());
                        opstep.setCloneAssociatedSpecInst(operationCode.getCloneAssociatedSpecInst());
                    }
                }
            }
        }
        response.setWoOpStepList(getWoOpStepRelText(WoOpStepRelList));

        return response;
    }

    public List<WoOpStepResultTextDTO> getWoOpStepRelText(List<WoOpStepResultDTO> WoOpStepRelList) {
        List<WoOpStepResultTextDTO> WoOpStepRelTextList = new ArrayList<>();
        for(WoOpStepResultDTO wo : WoOpStepRelList) {
            WoOpStepResultTextDTO step = new WoOpStepResultTextDTO();
            BeanUtils.copyProperties(wo, step);
            if(step.getStepOrderMtsn() != 0) {
                MemoRequestDTO memoReq = new MemoRequestDTO();
                memoReq.setModuleType("G");
                memoReq.setMtsn(step.getStepOrderMtsn());
                memoReq.setrStatus("A");
                memoReq.setBusinessUnit(userInfo.getBusinessUnit());
                step.setText(memoService.getMemoTextAudit(memoReq, step.getBusinessUnit()).getText());
            }
            WoOpStepRelTextList.add(step);
        }
        return WoOpStepRelTextList;
    }

    public ReportResponseDTO generateWorkOrderTravelerReport(WorkOrderQueryRequestDTO request) throws JRException, IOException, Exception {
        ReportResponseDTO response = new ReportResponseDTO();
        String webAppContextPath = context.getRealPath("");
        String compiledReportFilePath = webAppContextPath + File.separator + "WEB-INF" + File.separator + "reports" + File.separator + "workOrderTravelerReport" + File.separator + "workOrderTravelerReport.jasper";
        if (request.getWorkOrderList() != null && !request.getWorkOrderList().isEmpty()) {
            response = this.fillWorkOrderTravelerReportMultiple(request, compiledReportFilePath);
        } else {
            response = this.fillWorkOrderTravelerReport(compiledReportFilePath, request);
        }
        return response;
    }

    private String getCurrentLocalDateTimeStamp() throws SQLException {
        return LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyy-MM-dd HH-mm-ss-SSS"));
    }

    public ReportResponseDTO fillWorkOrderTravelerReportMultiple(WorkOrderQueryRequestDTO request, String compiledReportFilePath) throws Exception {
        ReportResponseDTO response = new ReportResponseDTO();

        String webAppContextPath = context.getRealPath("");
        String reportTempFolder = webAppContextPath + "WEB-INF" + File.separator + "reports" + File.separator +
                "workOrderTravelerReport";
        File parentFolder = new File(webAppContextPath + "WEB-INF" + File.separator + "reports");
        String strDate = getCurrentLocalDateTimeStamp();
        String zipFileName = "WorkOrderTravelerReport";
        String folderName = zipFileName + "_" + strDate;
        String actualfolderPath = reportTempFolder + File.separator + folderName;
        File file = new File(actualfolderPath);

        if (file.mkdirs() && parentFolder.exists() && parentFolder.canWrite()) {
            WorkOrderQueryRequestDTO reportRequest = new WorkOrderQueryRequestDTO();
            BeanUtils.copyProperties(request, reportRequest, "workOrderList");

            for (String workOrder : request.getWorkOrderList()) {
                try {
                    reportRequest.setWorkOrder(workOrder);
                    List<JasperPrint> jasperPrint = this.getPrintableReports(reportRequest, compiledReportFilePath);
                    ReportResponseDTO responsePdf = new ReportResponseDTO();

                    String reportName = workOrder + " Traveler Report.pdf";
                    reportName = reportService.removeSpecialCharacters(reportName);

                    if (!isNull(jasperPrint) && jasperPrint.size() != 0) {
                        reportService.exportToPdf(jasperPrint, responsePdf, reportName);
                        Map<Long, List<Pair<Long, AttachmentResponseDTO>>> stepToAttachmentsMap = new HashMap<>();
                        if (request.isPrintRelatedAttachments() || request.isPrintRelatedAttachmentsAndLinkedDm()) {
                            stepToAttachmentsMap = getStepToAttachmentsMap(reportRequest);
                        }
                        if (stepToAttachmentsMap.size() > 0) {
                            fillWorkOrderTravelerReportAlongWithAttachments(reportRequest, responsePdf, stepToAttachmentsMap);
                            String fileName = reportService.removeSpecialCharacters(workOrder) + ".zip";
                            reportService.writeToOutputStream(actualfolderPath + File.separator + fileName, responsePdf.getAttachment());
                        } else {
                            reportService.writeToOutputStream(actualfolderPath + File.separator + responsePdf.getFilename(), responsePdf.getAttachment());
                        }
                    }
                } finally {
                    // Clean up ThreadLocal to prevent memory leaks
                    reportService.clearCollectedCustomDataAttachments();
                }
            }
        }
        ZipOutputStream reportZip = new ZipOutputStream(new FileOutputStream(actualfolderPath + ".zip"));
        reportService.convertToZipIncludingSubFolders(file, reportZip, actualfolderPath);
        reportZip.close();
        File zipFile = new File(actualfolderPath + ".zip");
        byte[] zipByteArr = Files.readAllBytes(zipFile.toPath());
        response.setAttachment(zipByteArr);
        response.setFilename(zipFileName + ".zip");
        if (file.exists()) {
            FileUtils.forceDelete(file);
        }
        if (zipFile.exists()) {
            FileUtils.forceDelete(zipFile);
        }
        return response;
    }

    public ReportResponseDTO fillWorkOrderTravelerReport(String compiledReportFilePath, WorkOrderQueryRequestDTO request) throws Exception {

        ReportResponseDTO response = new ReportResponseDTO();
        try {
            List<JasperPrint> reportList = getPrintableReports(request, compiledReportFilePath);
            long start = System.currentTimeMillis();
            System.out.println("Report filling time : " + (System.currentTimeMillis() - start));
            String reportName;
            if(reportList != null && reportList.size() == 1) {
                reportName = request.getWorkOrder() + " Traveler Report.pdf";
            } else {
                reportName = "Traveler Report.pdf";
            }

            if (reportList == null || reportList.size() == 0) {
                response.setMessage(PropertyUtil.getString("NO_ROUTING_EXISTS_FOR_WORK_ORDER"));
                return response;
            }
            reportName = reportService.removeSpecialCharacters(reportName);
            reportService.exportToPdf(reportList, response, reportName);
            Map<Long, List<Pair<Long, AttachmentResponseDTO>>> stepToAttachmentsMap = new HashMap<>();
            if (request.isPrintRelatedAttachments() || request.isPrintRelatedAttachmentsAndLinkedDm()) {
                stepToAttachmentsMap = getStepToAttachmentsMap(request);
            }
            if (stepToAttachmentsMap.size() > 0) {
                fillWorkOrderTravelerReportAlongWithAttachments(request, response, stepToAttachmentsMap);
            }
        } finally {
            // Clean up ThreadLocal to prevent memory leaks
            reportService.clearCollectedCustomDataAttachments();
        }
        return response;
    }

    public List<JasperPrint> getPrintableReports(WorkOrderQueryRequestDTO request, String compiledReportFilePath) throws Exception {
        List<JasperPrint> reportList = new ArrayList();
        boolean isAllStepInclude = true;
        List<String> buList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        GSetup gSetup = gSetupDAO.getGSetup(TipUtils.TIPWEB_IDENTIFIER);
        int maxLimit = 0;
        if (gSetup != null) {
            maxLimit = (int) gSetup.getMaxRecordCount();
        }
        List<WorkOrderQueryResult> workOrderTravelerReportList = workOrderDAO.getWorkOrderQueryList(request, buList, null, true, maxLimit);
        for (WorkOrderQueryResult workOrder : workOrderTravelerReportList) {
            List<WorkOrderTravelerDetailReportDTO> workOrderTravelerDetailList = workOrderDAO.getWorkOrderTravelerDetailRepor(workOrder.getWorkOrder(),
                    workOrder.getBusinessUnit(), request.getSerialNmber(), request.getWorkCenter(), workOrder.getRouteRev(), buList);
            List<WorkOrderTravelerDetailReportDTO> workOrderTravelerDetailReportData = prepareWorkOrderTravelerDataForReport(workOrderTravelerDetailList,
                    workOrder.getWorkOrder(), workOrder.getBusinessUnit(), request.getSerialNmber(), request);
            List<GSerialAssign> gSerialAssignList = gSerialAssignDAO.getGSerialAssignRecords(workOrder.getWorkOrder(), workOrder.getBusinessUnit());
            List<String> serialNums = gSerialAssignList.stream().map(GSerialAssign::getSerialnum).collect(Collectors.toList());
            if (request.getSelectedWorkOrderStepsSnList() != null && !request.getSelectedWorkOrderStepsSnList().isEmpty()) {
                Long [] stepSnList = new Long[request.getSelectedWorkOrderStepsSnList().size()];
                request.getSelectedWorkOrderStepsSnList().toArray(stepSnList);

                if (workOrderTravelerDetailReportData.size() > stepSnList.length) {
                    isAllStepInclude = false;
                }

                for (int i = workOrderTravelerDetailReportData.size() - 1; i >= 0; i--) {
                    if (!ArrayUtils.contains(stepSnList, workOrderTravelerDetailReportData.get(i).getStepSn())) {
                        workOrderTravelerDetailReportData.remove(i);
                    }
                }
            }

            Map parameters = new HashMap();
            parameters.put("reportHeader", "WORK ORDER TRAVELER");
            parameters.put("workOrder", workOrder.getWorkOrder());
            parameters.put("partNumber", workOrder.getPartNumber());
            parameters.put("orderQty", workOrder.getOrderQty());
            parameters.put("woPriority", workOrder.getWoPriority());
            parameters.put("workOrderType", workOrder.getWorkOrderType());
            parameters.put("adddate", workOrder.getAdddate());
            parameters.put("schCompleteDate", workOrder.getSchCompleteDate());
            parameters.put("jobdate", workOrder.getJobdate());
            parameters.put("partRevision", workOrder.getPartRevision());
            parameters.put("project", workOrder.getProject());
            parameters.put("contract", workOrder.getContract());
            parameters.put("partDesc", workOrder.getPartDesc());
            parameters.put("stepIncludeMsg", isAllStepInclude ? "" : "Not all Operation Steps are Included in this Report");
            parameters.put("partCriticalityCode", workOrder.getPartCriticalityCode());
            parameters.put("changeEventNum", request.getChangeEventNum());

            if (request.isPrintOneReportForEachSerial() && serialNums != null && !serialNums.isEmpty()) {
                for (String serialNum : serialNums) {
                    List<String> singleSerialList = Arrays.asList(serialNum);
                    parameters.put("serialNums", singleSerialList);
                    for (int i = 0; i < workOrderTravelerDetailReportData.size(); i++) {
                        WorkOrderTravelerDetailReportDTO workOrderDetailReportDTO = workOrderTravelerDetailReportData.get(i);
                        if (workOrderDetailReportDTO.getProcesInspectionListBySerial() != null && workOrderDetailReportDTO.getProcesInspectionListBySerial().get(serialNum) != null) {
                            workOrderDetailReportDTO.setProcesInspectionList(workOrderDetailReportDTO.getProcesInspectionListBySerial().get(serialNum));
                        } else {
                            workOrderDetailReportDTO.setProcesInspectionList(new ArrayList<>());
                        }
                        if (workOrderDetailReportDTO.getTransactionSequencesListBySerial() != null && workOrderDetailReportDTO.getTransactionSequencesListBySerial().get(serialNum) != null) {
                            workOrderDetailReportDTO.setTransactionSequencesList(workOrderDetailReportDTO.getTransactionSequencesListBySerial().get(serialNum));
                        } else {
                            workOrderDetailReportDTO.setTransactionSequencesList(new ArrayList<>());
                        }
                    }

                    if(!isNull(workOrderTravelerDetailReportData) && !workOrderTravelerDetailReportData.isEmpty()){
                        JRBeanCollectionDataSource workOrderTravelerReportDataSource
                                = new JRBeanCollectionDataSource(workOrderTravelerDetailReportData, false);
                        JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters, workOrderTravelerReportDataSource.cloneDataSource());
                        if (jasperPrint != null) {
                            reportList.add(jasperPrint);
                        }
                    }
                }
            } else {
                // Filter serial numbers to requested serial if specified
                List<String> filteredSerialNums = serialNums;
                if (request.getSerialNmber() != null && !request.getSerialNmber().trim().isEmpty()) {
                    filteredSerialNums = serialNums.stream()
                            .filter(serialNum -> serialNum.equals(request.getSerialNmber().trim()))
                            .collect(Collectors.toList());
                }
                parameters.put("serialNums", filteredSerialNums);

                if(!isNull(workOrderTravelerDetailReportData) && !workOrderTravelerDetailReportData.isEmpty()){
                    JRBeanCollectionDataSource workOrderTravelerReportDataSource
                            = new JRBeanCollectionDataSource(workOrderTravelerDetailReportData, false);
                    JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters, workOrderTravelerReportDataSource);
                    if (jasperPrint != null) {
                        reportList.add(jasperPrint);
                    }
                }
            }
        }
        if(workOrderTravelerReportList.size() == 1) {
            //Need this to set the file name
            request.setWorkOrder(workOrderTravelerReportList.get(0).getWorkOrder());
        }
        return reportList;
    }


    public List<JasperPrint> getWorkInstructionReport(WorkOrderQueryRequestDTO req, String compiledReportFilePath) throws IOException, JRException, SQLException {
        List<JasperPrint> reportList = new ArrayList();
        boolean isAllStepInclude = false;
        ObjectMapper objectMapper = new ObjectMapper();
        List<File> cleanupList = new ArrayList<>();
        List<GWorkOrderOperationStepsDTO> stepList = objectMapper.readValue(req.getSelectedWorkOrderSteps(), new TypeReference<List<GWorkOrderOperationStepsDTO>>() {});
        Collections.sort(stepList, GWorkOrderOperationStepsDTO.opStepComparatorByStepSubStepAndChangeEvent);
        if (stepList.size() == req.getAllStepCount()) {
            isAllStepInclude = true;
        }

        List<String> buList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        GSetup gSetup = gSetupDAO.getGSetup(TipUtils.TIPWEB_IDENTIFIER);
        int maxLimit = 0;
        if (gSetup != null) {
            maxLimit = (int) gSetup.getMaxRecordCount();
        }
        List<WorkOrderQueryResult> woList = workOrderDAO.getWorkOrderQueryList(req, buList, null, true, maxLimit);

        WorkOrderQueryResult wo = woList.get(0);
        List<GSerialAssign> gSerialAssignList = gSerialAssignDAO.getGSerialAssignRecords(wo.getWorkOrder(), wo.getBusinessUnit());
        List<String> serialNums = gSerialAssignList.stream().map(GSerialAssign::getSerialnum).collect(Collectors.toList());
        SnSetupDTO snSetup = snSetupDAO.getSnSetup(req.getBusinessUnit());


        //List<WorkOrderQueryResult> workOrderTravelerReportList = workOrderDAO.getWorkOrderQueryList(req, buList, null, true);
        List<WorkOrderInstDetailReportDTO> workOrderInstDetailList = new ArrayList<>();
        for (GWorkOrderOperationStepsDTO item : stepList ) {
            WorkOrderInstDetailReportDTO dto = new WorkOrderInstDetailReportDTO();
            PropertyHelper.copyProperties(item, dto);
            dto.setChangeEventNum(item.getChangeEventNum());
            GOperation op = operationDAO.getOperation(dto.getOperationCode(), buList);
            if (op != null) {
                dto.setOperationDesc(op.getOperationDesc());
            }

            List<String> businessUnitList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
            List<SnSpecInstructions> instructionList = snSpecInstDAO.getSnSpecInstructionForChangeEvent(wo.getPlanNumber(), wo.getPlanRevision(), wo.getWorkOrder(),
                    snSetup.getSubstWorkOrder(), wo.getPartNumber(), snSetup.getSubstPartNumber(), businessUnitList, item.getOperationCode(), item.getStepOrder(), item.getStepOrderSub(), item.getChangeEventNum(), false);
            if ( instructionList.isEmpty() ) {
                instructionList = snSpecInstDAO.getSnSpecInstructionForChangeEvent(wo.getPlanNumber(), wo.getPlanRevision(), wo.getWorkOrder(),
                        snSetup.getSubstWorkOrder(), wo.getPartNumber(), snSetup.getSubstPartNumber(), businessUnitList, item.getOperationCode(), item.getStepOrder(), item.getStepOrderSub(), item.getChangeEventNum(), true);
            }

//            List<String> businessUnitList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
//            List<SnSpecInstructionsExt> instructionsExt = shopFloorDAO.getSpecificInstructionExtByPlan(wo.getPlanNumber(), wo.getPlanRevision(), businessUnitList);
//            List<SnSpecInstructionsExt> finalInstructionsExt = instructionsExt;
//            instructionList = instructionList.stream().filter(inst -> finalInstructionsExt.stream().filter(ext -> ext.getSpecInstSn() == inst.getSpecInstSn()).findFirst().isPresent()).collect(Collectors.toList());

            List<SnSpecInstructionsDTO> specialList = new ArrayList<>();

            for (SnSpecInstructions instruction : instructionList) {
                // We are skipping the deletion changes that were done outside a changeEvent (changes made in MFG plan) which is when changeEventNum is equal to 0
                if (instruction.getChangeEventNum() == 0 && "I".equals(instruction.getRStatus())) {
                    continue;
                }
                MemoRequestDTO memoReq = new MemoRequestDTO();
                memoReq.setModuleType("SN");
                memoReq.setrStatus("A");
                SnSpecInstructionsDTO iDto = new SnSpecInstructionsDTO();

                if(instruction != null){
                    PropertyHelper.copyProperties(instruction, iDto);
                    if(dto.getChangeEventNum() != null) {
                        iDto.setEditedSn(req.getChangeEventNum() != instruction.getChangeEventNum());
                    }
                    if(instruction.getSpecInstMtsn() != null) {
                        memoReq.setMtsn(instruction.getSpecInstMtsn());
                        MemoResponseDTO memo = memoService.getMemoText(memoReq, instruction.getBusinessUnit());
                        List<MemoTextForReportDTO> memoTextForReportDTOList = utilService.getMemoTextForReportDTO(memo.getMemoHtml());
                        CustomElementGetRequestDTO customElementGetRequest = new CustomElementGetRequestDTO(instruction.getSnSpecInstructionsPk(),
                                instruction.getSpecInstRev(), instruction.getBusinessUnit(), "SNS", "specificInstructions");
                        CustomElementGetResponseDTO customElementResponse = customDataCaptureService.getElementsByCustomRecord(customElementGetRequest);
                        if (!isNull(customElementResponse.getElements()) && !customElementResponse.getElements().isEmpty()) {
                            StringBuilder sb = new StringBuilder(1024);
                            sb.append("Custom Data Segments: \n");
                            for (CustomElementDTO element : customElementResponse.getElements()) {
                                sb.append(element.getLabel() + "\n");
                            }
                            iDto.setSegmentList(sb.toString());
                        }
                        long operationPkForOperationTimeLapse = (op != null) ? op.getGOperationPk() : 0;
                        List<SpecificInstructionEditorDTO> specificInstructionEditorDTOList = reportService.prepareTextImageAndCustomDataOfSpecificInstForReport(memoTextForReportDTOList,
                                customElementResponse, operationPkForOperationTimeLapse, "changeEventReport", instruction.getSnSpecInstructionsPk());
                        iDto.setSpecInstructionEditorDTO(specificInstructionEditorDTOList);
                    }
                }
                specialList.add(iDto);
            }

            dto.setInstList(specialList);
            workOrderInstDetailList.add(dto);
        }
        Map parameters = new HashMap();
        parameters.put("reportHeader", "WORK ORDER TRAVELER");
        parameters.put("workOrder", wo.getWorkOrder());
        parameters.put("partNumber", wo.getPartNumber());
        parameters.put("orderQty", wo.getOrderQty());
        parameters.put("woPriority", wo.getWoPriority());
        parameters.put("workOrderType", wo.getWorkOrderType());
        parameters.put("adddate", wo.getAdddate());
        parameters.put("schCompleteDate", wo.getSchCompleteDate());
        parameters.put("jobdate", wo.getJobdate());
        parameters.put("partRevision", wo.getPartRevision());
        parameters.put("project", wo.getProject());
        parameters.put("partDesc", wo.getPartDesc());
        parameters.put("stepIncludeMsg", isAllStepInclude ? "" : "Not all Operation Steps are Included in this Report");
        parameters.put("partCriticalityCode", wo.getPartCriticalityCode());
        parameters.put("changeEventNum", req.getChangeEventNum());
        parameters.put("serialNums", serialNums);
        JRBeanCollectionDataSource workOrderTravelerReportDataSource
                = new JRBeanCollectionDataSource(workOrderInstDetailList, false);
        JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters, workOrderTravelerReportDataSource);
        if (jasperPrint != null) {
            reportList.add(jasperPrint);
        }

        if ( !cleanupList.isEmpty() ) {
            for (File f : cleanupList) {
                f.delete();
            }
        }

        return reportList;
    }

    public ReportResponseDTO generateWorkInstructionChangeEventReport( WorkOrderQueryRequestDTO request) throws JRException, IOException, Exception {
        ReportResponseDTO response = new ReportResponseDTO();
        String webAppContextPath = context.getRealPath("");
        String compiledReportFilePath = webAppContextPath + File.separator + "WEB-INF" + File.separator + "reports" + File.separator + "workInstructionChangeEvent" + File.separator + "workInstructionChangeEvent.jasper";
        response = this.fillWorkInstructionChangeEventReport(compiledReportFilePath, request);
        return response;
    }

    public ReportResponseDTO fillWorkInstructionChangeEventReport(String compiledReportFilePath, WorkOrderQueryRequestDTO request) throws IOException, JRException, IllegalArgumentException, IllegalAccessException, SQLException {

        ReportResponseDTO response = new ReportResponseDTO();
        List<JasperPrint> reportList = getWorkInstructionReport(request, compiledReportFilePath);
        long start = System.currentTimeMillis();
        System.out.println("Report filling time : " + (System.currentTimeMillis() - start));
        reportService.exportToPdf(reportList, response, "Work Order Traveler Report.pdf");
        return response;
    }

    public ActiveWorkOrderResponseDTO getActiveWorkOrder(ActiveWorkOrderRequestDTO request) {
        ActiveWorkOrderResponseDTO response = new ActiveWorkOrderResponseDTO();
        List<String> businessUnitList = new ArrayList<>();
        businessUnitList.add(request.getBusinessUnit());
        MaterialAllocationWorkOrderDTO workOrder = workOrderDAO.getMaterialAllocationWorkOrder(request.getWorkOrder(), businessUnitList);
        List<GSerialAssign> gSerialAssignList = gSerialAssignDAO.getSerialAssignRecordForWo(workOrder, request.getBusinessUnit());
        if (gSerialAssignList.isEmpty()) {
            workOrder.setSerialized(false);
        } else {
            workOrder.setSerialized(true);
        }
        response.setWorkOrder(workOrder);
        return response;
    }

    public WorkOrderCompleteResponse calculateWorkOrderComplete(WorkOrderCompleteRequest req, Boolean isBeforeCompletingStepOrder, GWorkOrders gWorkOrders) throws SQLException {
        if(isNull(req)) {
            throw new IllegalArgumentException(objToString(req, WorkOrderCompleteRequest.class));
        }
        String defaultScrapOperation;
        Long routeRev;
        BigDecimal orderQty;
        GBusinessUnit gBusinessUnit;
        GItemMaster gItemMaster;
        BigDecimal orderQtySN;
        BigDecimal orderQtySNScrapped;
        BigDecimal orderQtyIP;
        BigDecimal orderQtyIPAccept;
        BigDecimal orderQtyIPScrap;

        WorkOrderCompleteResponse response = new WorkOrderCompleteResponse();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        SnSetupDTO snSetup = snSetupDAO.getSnSetup(req.getBusinessUnit());
        if(isNull(snSetup)) {
            throw new IllegalArgumentException(objToString(snSetup, SnSetupDTO.class));
        }

        defaultScrapOperation = snSetup.getDfltScrapOpCode();

        if(gWorkOrders == null) {
            gWorkOrders = (GWorkOrders)workOrderDAO.getGWorkOrder(req.getOrderNum(), req.getBusinessUnit());
        }
        routeRev = gWorkOrders.getRouteRev();
        orderQty = gWorkOrders.getOrderQty();

        List<GWorkOrderOperationSteps> gWorkOrderOperationStepsList = new ArrayList<>();
        if (!isBeforeCompletingStepOrder) {
            gWorkOrderOperationStepsList = workOrderDAO.getGWorkOrderOperationStepsWithoutFilteringAltOperation(req.getOrderNum(), req.getBusinessUnit(), routeRev);
        } else {
            gWorkOrderOperationStepsList = workOrderDAO.getGWorkOrderOperationSteps(req.getOrderNum(), req.getBusinessUnit(), routeRev);
        }

        gBusinessUnit = (GBusinessUnit)businessUnitDAO.getGBusinessUnit(req.getBusinessUnit());
        if(isNull(gBusinessUnit)) {
            throw new IllegalArgumentException(objToString(gBusinessUnit, GBusinessUnit.class));
        }

        gItemMaster = itemDAO.getItemMasterWithMatchingWorkOrder(req.getOrderNum(), businessUnits);
        if(isNull(gItemMaster)) {
            gItemMaster = new GItemMaster();
        }

        boolean activateSkillLevelWoClose = false;
        if ("T".equals(gBusinessUnit.getActivateSkillLevelWoClose()) && StringUtils.isNotBlank(gBusinessUnit.getSkillLevelWoClose()) ) {
            activateSkillLevelWoClose = true;
        }

        boolean prvntWoCloseOpenNc = "T".equals(gItemMaster.getPrvntWoCloseOpenNc());
        boolean prvntWoCloseOpenIp = "T".equals(gItemMaster.getPrvntWoCloseOpenIp());
        boolean prvntWoCloseMissingConfig = "T".equals(gItemMaster.getPrvntWoCloseMissingConfig());
        boolean prvntWoCloseIncompConfig = "T".equals(gItemMaster.getPrvntWoCloseIncompConfig());
        boolean prvntWoCloseDeviceConfig = "T".equals(gItemMaster.getPrvntWoCloseDeviceConfig());
        boolean prvntWoCloseRoutedQty = "T".equals(gItemMaster.getPrvntWoCloseRoutedQty());
        boolean configurationRequired = "T".equals(gItemMaster.getConfigurationRequired());

        // Check for Skill Level
        if (activateSkillLevelWoClose) {
            List<GSkillsToEmp> gSkillsToEmpList = userService.getGSkillsToEmpList(utilService.getCurrentLoginId(), gWorkOrders.getBusinessUnit());
            String match = validationService.validateSkillLevel(gSkillsToEmpList, gBusinessUnit.getSkillLevelWoClose());
            boolean userHasSkills = ((match.compareTo("")) == 0);
            if (!userHasSkills) {
                response.setCanClose("N");
                response.getResults().add("User does not have skill require: " + gBusinessUnit.getSkillLevelWoClose());
            }
        }

        // Check for open NCs
        if(prvntWoCloseOpenNc) {
            BigDecimal openNcCount = inspectionDAO.getNonConformCount(req.getOrderNum(), req.getBusinessUnit());
            if(isNull(openNcCount)) {
                throw new IllegalArgumentException(objToString(openNcCount, BigDecimal.class));
            }
            if(openNcCount.compareTo(BigDecimal.ZERO) == 1) {
                response.setCanClose("N");
                response.getResults().add("There are " + openNcCount.toPlainString() + " Open Nonconformance(s)");
            }
        }
        // Check for open IPs
        if(prvntWoCloseOpenIp) {
            int inspectionsInProgress = inspectionDAO.getOpenInspectionCount(req.getOrderNum(), req.getBusinessUnit());
            if(inspectionsInProgress > 0) {
                response.setCanClose("N");
                response.getResults().add("There are " + inspectionsInProgress + " Open IP Inspection(s)");
            }
        }
        // Check for missing configurations associated to the work order
        if(isNull(gBusinessUnit.getPrvntWoCloseMissingConfig())) {
            throw new IllegalArgumentException(objToString(gBusinessUnit, GBusinessUnit.class));
        }
        if(prvntWoCloseMissingConfig && configurationRequired) {

            BigDecimal configCount = itemDAO.getSnUpperLevelSumUlQuantity(req.getOrderNum(), req.getBusinessUnit());
            if(configCount == null || configCount.longValue() == 0) {
                BigDecimal scrapCount = itemDAO.getSnUpperLevelConfigScrapCount(req.getOrderNum(), req.getBusinessUnit(), gItemMaster.getPartNumber(), defaultScrapOperation, "", "");
                if(isNull(scrapCount)) {
                    throw new IllegalArgumentException(objToString(scrapCount, BigDecimal.class));
                }
                if(0 == scrapCount.compareTo(BigDecimal.ZERO)) {
                    response.setCanClose("N");
                    response.getResults().add("The Part Number associated to the Work Order requires a Traceable Configuration and none is on file");
                }
            } else {
                if(isNull(orderQty)) {
                    throw new IllegalArgumentException(objToString(orderQty, BigDecimal.class));
                }
                if(configCount.longValue() < orderQty.longValue()) {
                    response.setCanClose("N");
                    response.getResults().add("The Part Number associated to the Work Order requires a Traceable Configuration whose quantity matches the Work Order quantity and none is on file");
                }
            }
        }


        // Check for incomplete configurations associated to the work order
        if(prvntWoCloseIncompConfig) {
            //First check and see if any non-serialized configuration have been created for this work order that are not marked complete
            BigDecimal configCount = itemDAO.getSnUpperLevelConfigCount(req.getOrderNum(), req.getBusinessUnit(), defaultScrapOperation,"F", "");
            if(isNull(configCount)) {
                throw new IllegalArgumentException(objToString(configCount, BigDecimal.class));
            }
            if(configCount.longValue() == 0) {
                // no incomplete configurations were found for the work order, so now lets check the individual Serial Numbers assigned to the work
                // order and the Part Number from the work order that are not marked complete and have not been scrapped.
                configCount = itemDAO.getSnUpperLevelConfigScrapCount(req.getOrderNum(), req.getBusinessUnit(), gItemMaster.getPartNumber(), defaultScrapOperation, "F", "");
            }
            if(isNull(configCount)) {
                throw new IllegalArgumentException(objToString(configCount, BigDecimal.class));
            }
            if(configCount.longValue() > 0) {
                response.setCanClose("N");
                response.getResults().add("The Work Order has " + configCount.toPlainString() + " incomplete Traceable Configuration(s)");
            }
        }

        // Check for non device approved non-serialized configurations associated to the work order
        if(prvntWoCloseDeviceConfig) {
            BigDecimal configCount = itemDAO.getSnUpperLevelConfigCount(req.getOrderNum(), req.getBusinessUnit(),  defaultScrapOperation,"", "F");
            if(isNull(configCount)) {
                throw new IllegalArgumentException(objToString(configCount, BigDecimal.class));
            }
            if(configCount.longValue() == 0) {
                configCount = itemDAO.getSnUpperLevelConfigScrapCount(req.getOrderNum(), req.getBusinessUnit(), gItemMaster.getPartNumber(), defaultScrapOperation, "", "F");
            }
            if(isNull(configCount)) {
                throw new IllegalArgumentException(objToString(configCount, BigDecimal.class));
            }
            if(configCount.longValue() > 0) {
                response.setCanClose("N");
                response.getResults().add("The Work Order has " + configCount + " Traceable Configuration(s) that are not Device-Approved");
            }
        }

        // Check for Routed Operations do not have full Order Quantity completed

        if(prvntWoCloseRoutedQty && (routeRev > 0) && !isBeforeCompletingStepOrder) {
            logger.debug("WO NUM : " + req.getOrderNum() + ", BUSINESS UNIT : " + req.getBusinessUnit() + ", ROUTE_REV : " + routeRev);

            for(GWorkOrderOperationSteps gWorkOrderOperationSteps : gWorkOrderOperationStepsList) {

//                if (TRUE_FLAG.equals(gItemMaster.getPrvntWoCloseRoutedQty()) && "A".equals(gWorkOrderOperationSteps.getRStatus()) && "A".equals(gWorkOrderOperationSteps.getOperationStatus())) {
//                    continue;
//                }

                //If operation step is not part of alternate group then ignore
                if ("Y".equals(gWorkOrderOperationSteps.getAltOperation()) && gWorkOrderOperationSteps.getAlternateGrp() == null) {
                    continue;
                }

                //If operation step is part of alternate group then verify that alternate group is complete. If alternate group is complete then ignore current operation step
                if ("Y".equals(gWorkOrderOperationSteps.getAltOperation()) && gWorkOrderOperationSteps.getAlternateGrp() != null && this.allSubStepsInAlternateGroupComplete(gWorkOrderOperationSteps, gWorkOrderOperationStepsList)) {
                    continue;
                }

                orderQtySN = new BigDecimal(0L);
                orderQtySNScrapped = new BigDecimal(0L);
                orderQtyIP = new BigDecimal(0L);
                orderQtyIPAccept = new BigDecimal(0L);
                orderQtyIPScrap = new BigDecimal(0L);

                orderQtySN = orderQtySN.add((BigDecimal)transactionDAO.getSnTransHistDateCodeQty(req.getOrderNum(), req.getBusinessUnit(), gWorkOrderOperationSteps.getOperationCode(), gWorkOrderOperationSteps.getStepOrder(), gWorkOrderOperationSteps.getStepOrderSub()));
                orderQtySNScrapped = orderQtySNScrapped.add((BigDecimal)transactionDAO.getSnTransHistScrappedSerialNumbers(req.getOrderNum(), req.getBusinessUnit(), gWorkOrderOperationSteps.getOperationCode()));
                orderQtyIP = orderQtyIP.add((BigDecimal)transactionDAO.getIpTransactionTotQty(req.getOrderNum(), req.getBusinessUnit(), gWorkOrderOperationSteps.getOperationCode(), gWorkOrderOperationSteps.getStepOrder(), gWorkOrderOperationSteps.getStepOrderSub()));
                IpRecord ipRecord = (IpRecord)inspectionDAO.getOneIpRecord(req.getOrderNum(), req.getBusinessUnit(), gWorkOrderOperationSteps.getOperationCode(), gWorkOrderOperationSteps.getStepOrder(), gWorkOrderOperationSteps.getStepOrderSub());
                if(ipRecord != null) {
                    orderQtyIPAccept = orderQtyIPAccept.add(ipRecord.getQtyAccepted());
                    orderQtyIPScrap = orderQtyIPScrap.add(ipRecord.getQtyScrap());
                }
                String tempLaunchtType = gWorkOrderOperationSteps.getLaunchExternalType();

                BigDecimal stepQty = isNull(gWorkOrderOperationSteps.getStepQty()) ? orderQty : gWorkOrderOperationSteps.getStepQty();

                if(!"N".equals(tempLaunchtType) && !"P".equals(tempLaunchtType) &&
                        (orderQtySN.add(orderQtySNScrapped).add(orderQtyIP).add(orderQtyIPAccept).add(orderQtyIPScrap).compareTo(stepQty) < 0)) {
                    response.setCanClose("N");
                    response.getResults().add("The Work Order Step's Total Order Quantity " + stepQty.longValue() + " has not been completed for one or more Operation Steps on the Routing");
                    break;
                }
                if("N".equals(tempLaunchtType) || "P".equals(tempLaunchtType)) {
                    BigDecimal scrapQty = gWorkOrderOperationSteps.getQtyScrap() == null
                            ? new BigDecimal(0L)
                            : gWorkOrderOperationSteps.getQtyScrap();
                    BigDecimal mfgQty = gWorkOrderOperationSteps.getQtyMfg() == null
                            ? new BigDecimal(0L)
                            :gWorkOrderOperationSteps.getQtyMfg();
                    BigDecimal workOrderQty = stepQty == null 
                            ? new BigDecimal(0L)
                            :stepQty;
                    if(mfgQty.compareTo(workOrderQty.subtract(scrapQty)) < 0) {
                        response.setCanClose("N");
                        response.getResults().add("The Work Order Step's Total Order Quantity " + stepQty.longValue() + " has not been completed for one or more Operation Steps on the Routing");
                        break;
                    }
                }
            }
        }

        List<ActionItem> actionItemList = shopFloorDAO.getActionItemList(gWorkOrders.getWorkOrder(), null, null, null, gWorkOrders.getBusinessUnit());
        if(actionItemList.size() > 0) {

            String openAction = actionItemList.stream().filter(action -> !action.getStatus().equals("CLS")).
                    map(action -> action.getStepOrder() + "/" + action.getStepOrderSub()).
                    distinct().
                    collect((Collectors.joining(",")));
            if(openAction.length() > 0 ) {
                response.setCanClose("N");
                response.getResults().add("One or more unresolved action items exist for Operation Step/Sub-Steps: " + openAction);
            }

        }

        if("N".equals(response.getCanClose())) {
            response.getResults().add(0, "Cannot Close This Work Order due to the following reasons:");
        }
        logger.debug("WorkOrderCompleteResponse : " + response);
        return response;
    }

    //Need to verify that all steps of alternate group is complete (not just one)
    private boolean allSubStepsInAlternateGroupComplete(GWorkOrderOperationSteps woOpStep, List<GWorkOrderOperationSteps> woOpStepRelList) {
        Long alternateGroup = woOpStep.getAlternateGrp();
        if(alternateGroup == null) {
            return false;
        }
        boolean isComplete = false;
        Map<Long, Boolean> stepByCompletionStatus = new HashMap<>();
        for(GWorkOrderOperationSteps woOpStepResult : woOpStepRelList) {
            if(alternateGroup.equals(woOpStepResult.getAlternateGrp()) && woOpStep.getStepOrder() != woOpStepResult.getStepOrder()) {
                stepByCompletionStatus.putIfAbsent(woOpStepResult.getStepOrder(), true);
            }
            if(alternateGroup.equals(woOpStepResult.getAlternateGrp()) && !"C".equals(woOpStepResult.getOperationStatus()) && woOpStep.getStepOrder() != woOpStepResult.getStepOrder()) {
                stepByCompletionStatus.put(woOpStepResult.getStepOrder(), false);
            }
        }
        for (Map.Entry<Long, Boolean> entry : stepByCompletionStatus.entrySet()) {
            if(entry.getValue()) {
                isComplete = true;
                break;
            }
        }
        return isComplete;
    }

    public WorkOrderOperationResponseDTO getWorkOrderOperationStepsRecord(GetGWorkOrderOperationStepsListRequestDTO request) throws Exception  {

        return woOperationStepsDAO.getWorkOrderOperationStepsRecord(
                request.getWorkOrder(),
                request.getOperationCode(),
                request.getStepOrder(),
                request.getStepOrderSub(),
                request.getBusinessUnit());

    }

    public GSerialAssignRecordsForWosResponse getGSerialAssignRecordsForWos(GSerialAssignRecordsForWosRequest req) {
        GSerialAssignRecordsForWosResponse response = new GSerialAssignRecordsForWosResponse();
        List<String> woList = new ArrayList<>();
        //get associated work orders
        String parentBusinessUnit = userService.getParentBusinessUnit(req.getBusinessUnit());
        List<NcAssocWorkOrder> multipleWo = nonconformanceDAO.getAssociatedWorkOrders(req.getNcsn(), req.getBusinessUnit(), parentBusinessUnit);
        for(NcAssocWorkOrder temp : multipleWo){
            woList.add(temp.getWorkOrder());
        }
        //get Nonconform
        Nonconform nonconform = nonconformanceDAO.getNonconformance(req.getNcsn(), req.getBusinessUnit());
        if(!isNullorEmpty(nonconform.getWorkOrder())) {
            woList.add(nonconform.getWorkOrder());
        }
        if(woList.isEmpty()) {
            response.setSerialList(new ArrayList<>());
        } else {
            List<GSerialAssign> serialList = null;
            if (nonconformHasStepInfo(nonconform)) {
                long minStepSn = shopFloorDAO.getMinStepSn(nonconform.getWorkOrder(), nonconform.getOperationCode(),
                        nonconform.getStepOrder(), nonconform.getStepOrderSub(), nonconform.getBusinessUnit());
                serialList = gSerialAssignDAO.getSerialNumbersByStep(minStepSn, nonconform.getBusinessUnit());
            }
            if (!isNull(serialList) && !serialList.isEmpty()) {
                response.setSerialList(serialList);
            } else {
                response.setSerialList(gSerialAssignDAO.getGSerialAssignRecordsForWos(woList, req.getBusinessUnit()));
            }
        }
        return response;
    }

    public WorkOrderApprovalValidationResponseDTO getWorkOrderApprovalValidation(WorkOrderApprovalValidationRequestDTO request) {
        WorkOrderApprovalValidationResponseDTO response = new WorkOrderApprovalValidationResponseDTO();
        List<String> businessUnitList = new ArrayList<>();
        businessUnitList.add(request.getBusinessUnit());
        response = workOrderDAO.getWorkOrderApprovalValidation(request.getProject(), businessUnitList);
        if(response == null) {
            // if no project found then ignoring project validation, otherwise it was giving exception
            // Verified by JMW: TQ-1102
            response = new WorkOrderApprovalValidationResponseDTO();
            response.setMessage("NO_VALIDATION_REQUIRED");
            return response;
        }

        response.setMessage(null); // default message

        if ( !isNull(request.getLoginId()) ) {
            if (isNull(workOrderDAO.ProjectLoginID(request.getProject(), request.getLoginId(), businessUnitList))) {
                // no loginID found
                response.setMessage("THE_CURRENTLY_LOGGED_IN_USER_IS_NOT_ASSIGNED_TO_THE_PROJECT_TO_APPROVAL_RELATION_FOR_THE_PROJECT_ENTERED_ON_THE_IDENTIFICATION_TAB");
            }
            return response;
        }
        if ( "F".equals( response.getUseProjMrbAppr()) ) {
            response.setMessage("NO_VALIDATION_REQUIRED");
        } else {
            if ( "F".equals( response.getActivateAcControlByProjNum()) ) {
                if ( isNull(workOrderDAO.ProjectLoginID(request.getProject(), userInfo.getLoginId(), businessUnitList)) ) {
                    // no loginID found
                    response.setMessage("THE_CURRENTLY_LOGGED_IN_USER_IS_NOT_ASSIGNED_TO_THE_PROJECT_TO_APPROVAL_RELATION_FOR_THE_PROJECT_ENTERED_ON_THE_IDENTIFICATION_TAB");
                }
            } else {
                // checked
                if ( ! isNull(response.getBuNumSigChar())) {
                    // populated
                    String proj = response.getProject();
                    int sigNum = Integer.parseInt(response.getBuNumSigChar().toString());
                    int endIndex =sigNum > proj.length() ? proj.length() : sigNum;
                    String sigProject = proj.substring(0, endIndex);
                    if (isNull(workOrderDAO.ProjectLoginID(sigProject, userInfo.getLoginId(), businessUnitList))) {
                        // no loginID found
                        response.setMessage("THE_CURRENTLY_LOGGED_IN_USER_IS_NOT_ASSIGNED_TO_THE_PROJECT_TO_APPROVAL_RELATION_FOR_THE_PROJECT_ENTERED_ON_THE_IDENTIFICATION_TAB");
                    }
                } else {
                    // not populated
                    if (isNull(workOrderDAO.ProjectLoginID(request.getProject(), userInfo.getLoginId(), businessUnitList))) {
                        // no loginID found
                        response.setMessage("THE_CURRENTLY_LOGGED_IN_USER_IS_NOT_ASSIGNED_TO_THE_PROJECT_TO_APPROVAL_RELATION_FOR_THE_PROJECT_ENTERED_ON_THE_IDENTIFICATION_TAB");
                    }
                }
            }
        }
        return response;
    }

    public ReportResponseDTO checkForPrintableTravellerReports(WorkOrderQueryRequestDTO request) throws Exception {
        ReportResponseDTO response = new ReportResponseDTO();
        String webAppContextPath = context.getRealPath("");
        String compiledReportFilePath = webAppContextPath + File.separator + "WEB-INF" + File.separator + "reports" + File.separator + "workOrderTravelerReport" + File.separator + "workOrderTravelerReport.jasper";
        List<JasperPrint> reportList = getPrintableReports(request, compiledReportFilePath);
        if (reportList.isEmpty()) {
            logger.info("Can not find any workOrder based on your inputs.");
            response.setMessage("TRAVELER_REPORT_CANNOT_BE_GENERATED_WITH_GIVEN_DATA");
        }
        return response;
    }

    public WorkOrderTravellerValidationResponseDTO checkForPrintableWorkOrders(WorkOrderQueryRequestDTO request) throws Exception {
        WorkOrderTravellerValidationResponseDTO response = new WorkOrderTravellerValidationResponseDTO();
        List<String> buList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        List<WorkOrderQueryResult> workOrdersList = workOrderDAO.getWorkOrderQueryList(request, buList, null, false, 0);

        if (workOrdersList != null && !workOrdersList.isEmpty()) {
            List<String> approvedWorkOrderList = workOrdersList.stream()
                    .filter(item -> "APPROVED".equals(item.getPlanApprovalStatus()))
                    .map(WorkOrderQueryResult::getWorkOrder)
                    .collect(Collectors.toList());
            response.setApprovedWorkOrderList(approvedWorkOrderList);

            List<WorkOrderQueryResult> unApprovedWorkOrders = workOrdersList.stream()
                    .filter(item -> !"APPROVED".equals(item.getPlanApprovalStatus()))
                    .collect(Collectors.toList());

            if (unApprovedWorkOrders != null && !unApprovedWorkOrders.isEmpty()) {
                response.setPlanApprovalStatus(unApprovedWorkOrders.get(0).getPlanApprovalStatus());

                List<String> unApprovedWorkOrderList = unApprovedWorkOrders.stream()
                                .map(WorkOrderQueryResult::getWorkOrder)
                                .collect(Collectors.toList());

                if (workOrdersList.size() == 1) {
                    response.setMessage("TRAVELLER_REPORT_NOT_AVAILABLE_FOR_SINGLE_WORK_ORDER");
                } else {
                    response.setMessage("TRAVELLER_REPORT_NOT_AVAILABLE_FOR_MULTIPLE_WORK_ORDER");
                    String commaSeparatedList = String.join(",", unApprovedWorkOrderList);
                    response.setCommaSeparatedUnApprovedWorkOrderList(commaSeparatedList);
                }
            }
        } else {
            response.setMessage("TRAVELER_REPORT_CANNOT_BE_GENERATED_WITH_GIVEN_DATA");
        }

        return response;
    }

    public WorkInstChangeEventResponseDTO workInstChangeEvent(WorkInstChangeEventRequestDTO req) throws Exception {
        WorkInstChangeEventResponseDTO response = new WorkInstChangeEventResponseDTO();
        GWorkOrders workOrder = workOrderDAO.getGWorkOrder(req.getQryResult().getWorkOrder(), req.getBusinessUnit());
        if(!isNull(workOrder)){
            List<GWorkOrderOperationSteps> opSteps = workOrderDAO.getGWorkOrderOperationSteps(workOrder.getWorkOrder(), workOrder.getBusinessUnit(), workOrder.getRouteRev());
            int latestWaitingRecordIndex = indexOfLatestWaitingStep(opSteps);
            if(latestWaitingRecordIndex != opSteps.size()) {
                workOrder.setHoldStepOrder(opSteps.get(latestWaitingRecordIndex).getStepOrder());
                workOrder.setHoldStepOrderSub(opSteps.get(latestWaitingRecordIndex).getStepOrderSub());
            }
            workOrder.setPlanApprovalStatus("NEW");
            workOrder.setChangeEventNum(workOrder.getChangeEventNum() + 1L);
            workOrder.setRouteRev(workOrder.getRouteRev() + 1L);
            workOrder.setWorkOrderRevision(workOrder.getWorkOrderRevision() + 1L);
            workOrder.setDateModifiedRouting(dateUtils.getCurrentUTCDate());
            workOrder.setWhoModifiedRouting(utilService.getCurrentLoginId());
            workOrderDAO.saveGWorkOrders(workOrder);
            //updated -- should not increase rev if change event is happened.
            //update operation steps
            //for(GWorkOrderOperationSteps opStep : opSteps) {
                //List<SnSpecInstructions> specInstructions = shopFloorDAO.getWorkinstructionListForWorkOrder(workOrder.getWorkOrder(), workOrder.getPlanNumber(), workOrder.getPlanRevision(), businessUnitService.getBusinessUnitList(userInfo.getBusinessUnit()));
                //new record at rev
//                opStep.setStepSn(0L);
//                opStep.setRouteRev(workOrder.getRouteRev());
//                opStep.setChangeEventNum(workOrder.getChangeEventNum());
                //opStep.setPlanApprovalStatus("NEW");
                //workOrderDAO.saveGWorkOrderOperationSteps(opStep, false);
                //update specific instructions
               // for(SnSpecInstructions specInstruction : specInstructions) {
                   // SnSpecInstructions spec = shopFloorDAO.getSpecificInstructionByPk(specInstruction.getSnSpecInstructionsPk());
//                    spec.setRStatus("I");
//                    shopFloorDAO.saveOrUpdateSpecificInstruction(spec, false, null);
//                    // set only record to inactive and create new record for history
//                    spec.setRStatus("A");
//                    long nextSn = shopFloorDAO.getNextSpecificInstructionSn(userInfo.getBusinessUnit());
//                    spec.setSpecInstSn(nextSn);
                    //spec.setPlanApprovalStatus("NEW");
//                    spec.setChangeEventNum(workOrder.getChangeEventNum());
//                    spec.setSpecInstRev(spec.getSpecInstRev() + 1L);
                    //shopFloorDAO.saveOrUpdateSpecificInstruction(spec, false, null);
               // }
            //}
            // set return object
            req.getQryResult().setChangeEventNum(workOrder.getChangeEventNum());
            req.getQryResult().setPlanApprovalStatus("NEW");
            req.getQryResult().setRouteRev(workOrder.getRouteRev());
            req.getQryResult().setDateModifiedRouting(workOrder.getDateModifiedRouting());
            req.getQryResult().setWhoModifiedRouting(workOrder.getWhoModifiedRouting());
            req.getQryResult().setWorkOrderRevision(workOrder.getWorkOrderRevision());
            req.getQryResult().setHoldStepOrder(workOrder.getHoldStepOrder());
            req.getQryResult().setHoldStepOrderSub(workOrder.getHoldStepOrderSub());
            response.setWorkOrder(req.getQryResult());
        }
        return response;
    }

    public WorkInstChangeEventResponseDTO workInstCancelEvent(WorkInstChangeEventRequestDTO req) throws Exception {
        WorkInstChangeEventResponseDTO response = new WorkInstChangeEventResponseDTO();
        if(req.getQryResult().getChangeEventNum() > 0) {
            List<GWorkOrdersAudit> workOrderAuditList = workOrderDAO.getGWorkOrderAuditChangeList(req.getQryResult().getWorkOrder(), req.getBusinessUnit(), (req.getQryResult().getChangeEventNum() - 1L ));
            if(workOrderAuditList != null && workOrderAuditList.size() > 0) {
                GWorkOrdersAudit woAudit = workOrderAuditList.get(0);
                GWorkOrders workOrder = workOrderDAO.getGWorkOrder(woAudit.getWorkOrder(), woAudit.getBusinessUnit());
                BeanUtils.copyProperties(woAudit, workOrder);
                workOrderDAO.reactivateGWorkOrders(workOrder);
                //delete wo's at change event
                workOrderDAO.workInstCancelWo(req.getQryResult().getWorkOrder(), req.getQryResult().getChangeEventNum(), businessUnitService.getBusinessUnitList(userInfo.getBusinessUnit()));
                //delete wo op steps at change event
                workOrderDAO.workInstCancelOpStep(req.getQryResult().getWorkOrder(), req.getQryResult().getChangeEventNum(), businessUnitService.getBusinessUnitList(userInfo.getBusinessUnit()));
                //todo delete work inst and reactivate old ones

                //cancel event has been defered based on new requirements

                //set return object
                req.getQryResult().setChangeEventNum(workOrder.getChangeEventNum());
                req.getQryResult().setPlanApprovalStatus("APPROVED");
                req.getQryResult().setRouteRev(workOrder.getRouteRev());
                req.getQryResult().setDateModifiedRouting(workOrder.getDateModifiedRouting());
                req.getQryResult().setWhoModifiedRouting(workOrder.getWhoModifiedRouting());
                response.setWorkOrder(req.getQryResult());
            }
        }
        return response;
    }

    public WorkInstChangeEventResponseDTO workInstAtChangeEvent(WorkInstChangeEventRequestDTO req)  {
        WorkInstChangeEventResponseDTO response = new WorkInstChangeEventResponseDTO();
        List<GWorkOrderOperationSteps> opSteps = workOrderDAO.getGWorkOrderOperationStepsPerChange(req.getWorkOrder(), req.getBusinessUnit(),req.getChangeEventNum());
        List<GWorkOrderOperationStepsDTO> result = new ArrayList<>();
        for (GWorkOrderOperationSteps item : opSteps) {
            GWorkOrderOperationStepsDTO dto = new GWorkOrderOperationStepsDTO();
            PropertyHelper.copyProperties(item, dto);
            result.add(dto);
        }
        response.setOpSteps(result);
        return response;
    }

    public WorkInstChangeEventResponseDTO workOrderPlanApprovalUpdate(WorkInstChangeEventRequestDTO req) throws Exception {
        WorkInstChangeEventResponseDTO response = new WorkInstChangeEventResponseDTO();
        GWorkOrders workOrder = workOrderDAO.getGWorkOrder(req.getQryResult().getWorkOrder(), req.getBusinessUnit());
        workOrder.setPlanningApprovalType(req.getQryResult().getPlanningApprovalType());
        workOrder.setWorkOrderRevision(workOrder.getWorkOrderRevision() + 1L);
        workOrder.setDateModifiedRouting(dateUtils.getCurrentUTCDate());
        workOrder.setWhoModifiedRouting(userInfo.getLoginId());
        workOrderDAO.saveGWorkOrders(workOrder);
        return response;
    }

    public WorkInstChangeEventResponseDTO workOrderChangeCommentsSaveOrUpdate(WorkInstChangeEventRequestDTO req) throws Exception {
        WorkInstChangeEventResponseDTO response = new WorkInstChangeEventResponseDTO();
        WorkOrderQueryResult qryResult = req.getQryResult();
        GWorkOrders workOrder = workOrderDAO.getGWorkOrder(req.getQryResult().getWorkOrder(), req.getBusinessUnit());
        workOrder.setChangeCommentsMtsn(memoService.saveMemo("G", qryResult.getBusinessUnit(), qryResult.getChangeCommentsText(), qryResult.getChangeCommentsMtsn()));
        workOrder.setAttachGrpChangeComments(qryResult.getAttachGrpChangeComments());
        workOrder.setWorkOrderRevision(workOrder.getWorkOrderRevision() + 1L);
        workOrder.setDateModifiedRouting(dateUtils.getCurrentUTCDate());
        workOrder.setWhoModifiedRouting(userInfo.getLoginId());
        workOrderDAO.saveGWorkOrders(workOrder);
        qryResult.setChangeCommentsMtsn(workOrder.getChangeCommentsMtsn());
        qryResult.setAttachGrpChangeComments(workOrder.getAttachGrpChangeComments());
        qryResult.setWorkOrderRevision(workOrder.getWorkOrderRevision());
        qryResult.setDateModifiedRouting(workOrder.getDateModifiedRouting());
        qryResult.setWhoModifiedRouting(workOrder.getWhoModifiedRouting());
        response.setWorkOrder(qryResult);
        return response;
    }

    private List<GWorkOrderOperationSteps> getChangeList(List<GWorkOrderOperationSteps> opSteps, long changeEvent) {
        List<GWorkOrderOperationSteps> res = new ArrayList<>();
        for (GWorkOrderOperationSteps item : opSteps) {
            if (item.getChangeEventNum() == changeEvent) {
                GWorkOrderOperationSteps found = res.stream()
                        .filter(x -> x.getOperationCode().equals(item.getOperationCode()) &&
                                     x.getStepOrder() == item.getStepOrder() &&
                                     x.getStepOrderSub() == item.getStepOrderSub()
                        )
                        .findFirst().orElse(null);
                if (isNull(found)) {
                    res.add(item);
                }
            }
        }
        return res;
    }

    public WorkInstChangeEventResponseDTO workInstChangeEvents(ActiveWorkOrderRequestDTO req) {
        WorkInstChangeEventResponseDTO response = new WorkInstChangeEventResponseDTO();

        String busUnit = req.getBusinessUnit();
        if (StringUtils.isEmpty(busUnit)) {
            busUnit = userInfo.getBusinessUnit();
        }

        GWorkOrders wo = workOrderDAO.getGWorkOrder(req.getWorkOrder(), req.getBusinessUnit());
        long maxChange = 0;
        if (wo != null) {
            maxChange = wo.getChangeEventNum();
        }

        List<GWorkOrderOperationSteps> opSteps = workOrderDAO.getAllWorkOrderOperationSteps(req.getWorkOrder(), busUnit);
        List<GWorkOrderOperationStepsDTO> resList = new ArrayList<>();
        if (!opSteps.isEmpty()) {
            List<GWorkOrderOperationStepsDTO> baseSteps = new LinkedList<>();
            // get changeEventNum 0, that is our base
            List<GWorkOrderOperationSteps> subSteps = getChangeList(opSteps, 0);
            for (GWorkOrderOperationSteps item : subSteps) {
                GWorkOrderOperationStepsDTO dto = new GWorkOrderOperationStepsDTO();
                PropertyHelper.copyProperties(item, dto);
                dto.setInsertEvent(item.getChangeEventNum());
                baseSteps.add(dto);
                resList.add(dto);
            }
            // iterate across any change events, one at a time
            for (int i = 1; i <= maxChange; i++) {
                subSteps = getChangeList(opSteps, i);
                int limit = subSteps.size();
                int ssIdx = 0;
                GWorkOrderOperationSteps current = null;
                if (ssIdx < limit) {
                    current = subSteps.get(ssIdx);
                }
                for (int j = 0; j < baseSteps.size(); j++) {
                    GWorkOrderOperationStepsDTO bStep = baseSteps.get(j);
                    if (current != null && current.getGroupId() == bStep.getGroupId()) {
                        if ( "A".equals(current.getRStatus()) ) {
                            // replace item
                            // GWorkOrderOperationStepsDTO replaced = new GWorkOrderOperationStepsDTO();
                            // PropertyHelper.copyProperties(bStep, replaced);
                            // replaced.setRStatus("I");
                            // replaced.setInsertEvent(replaced.getChangeEventNum());
                            // replaced.setChangeEventNum(i);
                            // resList.add(replaced);
                            GWorkOrderOperationStepsDTO dto = new GWorkOrderOperationStepsDTO();
                            PropertyHelper.copyProperties(current, dto);
                            dto.setAdded(true);
                            dto.setInsertEvent(dto.getChangeEventNum());
                            resList.add(dto);
                            baseSteps.set(j, dto);
                        } else {
                            // removed item
                            GWorkOrderOperationStepsDTO dto = new GWorkOrderOperationStepsDTO();
                            PropertyHelper.copyProperties(current, dto);
                            dto.setInsertEvent(dto.getChangeEventNum());
                            resList.add(dto);
                            baseSteps.remove(j);
                            j--;
                        }
                        ssIdx++;
                        if (ssIdx < limit) {
                            current = subSteps.get(ssIdx);
                        } else {
                            current = null;
                        }
                    } else {
                        if ( current != null && (current.getStepOrder() < bStep.getStepOrder() ||
                                (current.getStepOrder() == bStep.getStepOrder() && current.getStepOrderSub() < bStep.getStepOrderSub()))) {
                            GWorkOrderOperationStepsDTO dto = new GWorkOrderOperationStepsDTO();
                            PropertyHelper.copyProperties(current, dto);
                            dto.setAdded(true);
                            dto.setInsertEvent(dto.getChangeEventNum());
                            resList.add(dto);
                            baseSteps.add(j, dto);
                            ssIdx++;
                            if (ssIdx < limit) {
                                current = subSteps.get(ssIdx);
                            } else {
                                current = null;
                            }
                        }
                    }
                } // end of for across baseSteps
                while (ssIdx < limit) {
                    GWorkOrderOperationStepsDTO dto = new GWorkOrderOperationStepsDTO();
                    PropertyHelper.copyProperties(current, dto);
                    dto.setAdded(true);
                    dto.setInsertEvent(dto.getChangeEventNum());
                    resList.add(dto);
                    baseSteps.add(dto);
                    ssIdx++;
                    if (ssIdx < limit) {
                        current = subSteps.get(ssIdx);
                    }
                }
            } // end of for across changeEvents
        }
        resList.sort(GWorkOrderOperationStepsDTO.opStepComparatorByStepSubStepAndChangeEvent);
        response.setOpSteps(resList);
        return response;
    }

    public RoutingListDTO getSingleRouteCodeForWoOpRelation(GItemMaster gItemMaster) {
        if(isNullorEmpty(gItemMaster.getRouteCodeSn()) || isNull(gItemMaster.getRouteNumber())) {
            return null;
        }
        RoutingListRequestDTO routeListDTO = new RoutingListRequestDTO();
        routeListDTO.setRouteCode(gItemMaster.getRouteCodeSn());
        routeListDTO.setRoutingNumber(gItemMaster.getRouteNumber());
        routeListDTO.setBusinessUnit(gItemMaster.getBusinessUnit());
        routeListDTO.setrStatus("A");
        List<String> businessUnitList = businessUnitService.getBusinessUnitList( gItemMaster.getBusinessUnit());
        List<RoutingListDTO> gRoutingList = routeCodeDAO.getRouteCodeQuery(routeListDTO, businessUnitList, 0);
        return gRoutingList.isEmpty() ?  null : gRoutingList.get(0);
    }

    private boolean isStepTheLastInNcWorkFlow(Nonconform ncRecord, WorkOrderOperationsResponseDTO item) {
        boolean response = false;
        Long maxStep = TipUtils.nullSafeMax(ncRecord.getStepOrder(),
                TipUtils.nullSafeMax(ncRecord.getHoldStepOrder(), ncRecord.getReworkStepOrder()));
        Long maxStepOrderSub = 0L;
        if (maxStep.equals(ncRecord.getStepOrder())) {
            maxStepOrderSub = TipUtils.nullSafeMax(maxStepOrderSub, ncRecord.getStepOrderSub());
        }
        if (maxStep.equals(ncRecord.getHoldStepOrder())) {
            maxStepOrderSub = TipUtils.nullSafeMax(maxStepOrderSub, ncRecord.getHoldStepOrderSub());
        }
        if (maxStep.equals(ncRecord.getReworkStepOrder())) {
            maxStepOrderSub = TipUtils.nullSafeMax(maxStepOrderSub, ncRecord.getReworkStepOrderSub());
        }
        if (maxStep != null && maxStepOrderSub != null && maxStep.equals(item.getStepOrder()) && maxStepOrderSub.equals(item.getStepOrderSub())){
            response = true;
        }
        return response;
    }

    public GworkOrderOperationStepListResponseDTO getGWorkOrderOperationStepList(WoOpStepRelRequestDTO req) {
        GworkOrderOperationStepListResponseDTO response = new GworkOrderOperationStepListResponseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        List<GWorkOrderOperationSteps> woOpStepList = new ArrayList<>();

        GWorkOrders workOrderObj = workOrderDAO.getGWorkOrder(req.getWorkOrder(), businessUnitList);
        if (!isNull(workOrderObj)) {
            List<WoOpStepResultDTO> stepList = workOrderDAO.getWorkOrderOpStepRelationWithOperationPlan(workOrderObj.getWorkOrder(), req.getBusinessUnit(), businessUnitList, workOrderObj.getRouteRev(), req.getLaunchExternalTypeList());
            if (stepList != null && !stepList.isEmpty()) {
                for (WoOpStepResultDTO step : stepList) {
                    GWorkOrderOperationSteps newStep = new GWorkOrderOperationSteps();
                    PropertyHelper.copyProperties(step, newStep);
                    woOpStepList.add(newStep);
                }
            }
        }

        response.setWoOpStepList(woOpStepList);
        return response;
    }

    public static String getInstructionKey(SnSpecInstructions inst) {
        return inst == null ? "#": (inst.getSpecInstSn() + "#" + inst.getBusinessUnit());
    }

    private void cloneSpecificInstruction(GWorkOrders workOrderNew, WoOpStepResultTextDTO woOpStepResult,
                                          SaveWorkOrderDataRequestDTO request, List<String> businessUnits, Set<String> newInstructionSnAndBu) throws Throwable{
        List<WoOpStepResultTextDTO> existingWoOperationStepsList = request.getInitWoOperationStepsList();
        List<SnSpecInstructions> instructionList = new ArrayList<>();
        long stepOrder = 0;
        long stepOrderSub = 0;
        boolean isOperationCodeUpdated = false;
        boolean isNewStep = true;
        WoOpStepResultTextDTO oldWoStep = null;

        if(existingWoOperationStepsList != null && !existingWoOperationStepsList.isEmpty()) {
            // finding any changed step order, step order sub or operation code
            for (WoOpStepResultTextDTO initWoOpStep : existingWoOperationStepsList) {
                if (initWoOpStep.getGWorkOrderOperStepsPk() == woOpStepResult.getGWorkOrderOperStepsPk()) {
                    isNewStep = false;
                    if ((initWoOpStep.getStepOrder() != woOpStepResult.getStepOrder() || initWoOpStep.getStepOrderSub() != woOpStepResult.getStepOrderSub())) {
                        stepOrder = initWoOpStep.getStepOrder();
                        stepOrderSub = initWoOpStep.getStepOrderSub();
                        oldWoStep = initWoOpStep;
                    }

                    if (initWoOpStep.getOperationCode() != null && !initWoOpStep.getOperationCode().equals(woOpStepResult.getOperationCode())) {
                        isOperationCodeUpdated = true;
                        oldWoStep = initWoOpStep;
                    }

                    break;
                }
            }
        }

        GOperation operation;
        if(woOpStepResult.getGOperationHistPk() == null || woOpStepResult.getGOperationHistPk() == 0) {
            operation = operationDAO.getOperationCodeForStep(woOpStepResult.getOperationCode(), businessUnits, woOpStepResult.getPlanNumber(), woOpStepResult.getPlanRevision(), woOpStepResult.getOpcodeRevision());
        } else {
            operation = operationDAO.getOperationByHist(woOpStepResult.getGOperationHistPk());
        }

        List<SnSpecInstructions> instructionToDelete = new ArrayList<>();
        //updating operation code from setps or adding new steps
        if (isNewStep || isOperationCodeUpdated){
            Map<Long, List<ElementSpecificDataDTO>> dataSegmentsOfPlanZeroInsts = new HashMap<>();
            Map<Long, Long> previousSpecInstPkToUpdatedSpecInstSn = new HashMap<>();
            if(oldWoStep != null) {
                getInstructionsToBeDeleted(oldWoStep, newInstructionSnAndBu, workOrderNew, instructionToDelete);
            }
            instructionList = getSpecificInstructionsByOperationForCopy(workOrderNew, woOpStepResult, operation, businessUnits, dataSegmentsOfPlanZeroInsts, 0L, 0L, previousSpecInstPkToUpdatedSpecInstSn, false);

            if(instructionList != null && !instructionList.isEmpty()){
                operationDAO.saveObjectListOfOperationWithCapture(Collections.<Object>emptyList(), Collections.<GOperation>emptyList(), null, instructionList, Collections.<GRouteOperationSteps>emptyList(), new HashMap<>());
                for (SnSpecInstructions inst: instructionList) {
                    newInstructionSnAndBu.add(getInstructionKey(inst));
                }
                manufacturingPlanService.updateDataSegmentsForPlanZeroInstructions(dataSegmentsOfPlanZeroInsts, request.getBusinessUnit());
                if(!previousSpecInstPkToUpdatedSpecInstSn.isEmpty()) {
                    manufacturingPlanService.prepareOperationTimeLapseDataAndCopyToNewSpecInst(previousSpecInstPkToUpdatedSpecInstSn, instructionList);
                }
            }
        } else if(stepOrder != 0 && stepOrderSub != 0){
            WorkInstructionListRequestDTO instructionRequest = new WorkInstructionListRequestDTO(woOpStepResult.getOperationCode(), workOrderNew.getPartNumber(), workOrderNew.getPartRevision(), workOrderNew.getWorkOrder(), woOpStepResult.getBusinessUnit(), stepOrder, stepOrderSub, woOpStepResult.getPlanNumber(), woOpStepResult.getPlanRevision(), false);
            if(woOpStepResult.getGOperationHistPk() != null && woOpStepResult.getGOperationHistPk() != 0) {
                instructionRequest.setGOperationHistPk(woOpStepResult.getGOperationHistPk());
            }
            WorkInstructionListResponseDTO responseDTO = shopFloorService.getWorkInstructionList(instructionRequest, newInstructionSnAndBu);
            if (responseDTO != null) {
                instructionList = responseDTO.getSpecInstructionList();
            }

            if(instructionList != null && !instructionList.isEmpty()){
                instructionToDelete = saveSpecificInstructionsWithDataSegment(workOrderNew, woOpStepResult, instructionList, newInstructionSnAndBu);
            }
        } else if ("I".equals(woOpStepResult.getRStatus())) {
            getInstructionsToBeDeleted(woOpStepResult, newInstructionSnAndBu, workOrderNew, instructionToDelete);
        }
        List<SnSpecInstructions> updatedInstructions = new ArrayList<>();
        Set<Long> updatedInstructionPks = new HashSet<>();
        for (SnSpecInstructions inst : instructionToDelete) {
            if(inst != null
                    && inst.getWorkOrder() != null
                    && inst.getWorkOrder().equals(workOrderNew.getWorkOrder()) // will only delete work order specific instructions
                    && !updatedInstructionPks.contains(inst.getSnSpecInstructionsPk())) {
                inst.setRStatus("I");
                updatedInstructions.add(inst);
                updatedInstructionPks.add(inst.getSnSpecInstructionsPk());
            }
        }
        snSpecInstDAO.saveOrUpdateObjects(updatedInstructions);
    }

    private void getInstructionsToBeDeleted( WoOpStepResultTextDTO woOpStepResult, Set<String> newInstructionSnAndBu, GWorkOrders workOrderNew, List<SnSpecInstructions> instructionToDelete) {
        WorkInstructionListRequestDTO instructionRequest = new WorkInstructionListRequestDTO(woOpStepResult.getOperationCode(), workOrderNew.getPartNumber(), workOrderNew.getPartRevision(), workOrderNew.getWorkOrder(), woOpStepResult.getBusinessUnit(), woOpStepResult.getStepOrder(), woOpStepResult.getStepOrderSub(), woOpStepResult.getPlanNumber(), woOpStepResult.getPlanRevision(), false);
        if(woOpStepResult.getGOperationHistPk() != null && woOpStepResult.getGOperationHistPk() != 0) {
            instructionRequest.setGOperationHistPk(woOpStepResult.getGOperationHistPk());
        }
        WorkInstructionListResponseDTO responseDTO = shopFloorService.getWorkInstructionList(instructionRequest, newInstructionSnAndBu);
        if (!isNull(responseDTO.getSpecInstructionList())) {
            for (SnSpecInstructions inst : responseDTO.getSpecInstructionList()) {
                if(!newInstructionSnAndBu.contains(getInstructionKey(inst))
                        && inst.getWorkOrder() != null
                        && inst.getWorkOrder().equals(workOrderNew.getWorkOrder())) {
                    // will not delete any new instruction that has been created in this session and not work order specific
                    instructionToDelete.add(inst);
                }
            }
        }
    }

    private boolean ignoreCloningSpecInstForThisOperation(GOperation operationCode) {
        return !isNull(operationCode) && "A".equals(operationCode.getRStatus()) && "T".equals(operationCode.getCommonOperation()) && "F".equals(operationCode.getCloneAssociatedSpecInst());
    }

    private List<SnSpecInstructions> saveSpecificInstructionsWithDataSegment(GWorkOrders workOrderNew , WoOpStepResultTextDTO woOpStepResult, List<SnSpecInstructions> instructionList, Set<String> newInstructionSnAndBu)  throws Throwable {
        List<SnSpecInstructions> newInstructionList = new ArrayList<>();
        Map<Long, SnSpecInstructions> instructionRelList = new HashMap<>();
        List<SnSpecInstructions> oldInstructionSns = new ArrayList<>();
        Date now = dateUtils.getCurrentUTCDate();

        // preparing new instructions to clone
        for (SnSpecInstructions instruction : instructionList) {
            if (instruction == null || newInstructionSnAndBu.contains(getInstructionKey(instruction))) {
                continue;
            }
            SnSpecInstructions instructionExt = snSpecInstDAO.getSpecificInstructionDetails(instruction.getSpecInstSn(),instruction.getBusinessUnit(), null);
            BeanUtils.copyProperties(instructionExt, instruction);
            SnSpecInstructions copiedSnSpecInstruction = manufacturingPlanService.getCopiedSnSpecInstruction(instruction, workOrderNew, "NEW", now, instructionRelList);
            copiedSnSpecInstruction.setStepOrder(woOpStepResult.getStepOrder());
            copiedSnSpecInstruction.setStepOrderSub(woOpStepResult.getStepOrderSub());
            copiedSnSpecInstruction.setPlanNumber(woOpStepResult.getPlanNumber());
            copiedSnSpecInstruction.setPlanRevision(woOpStepResult.getPlanRevision());
            copiedSnSpecInstruction.setMrpRouteRev(workOrderNew.getMrpRouteRev());
            copiedSnSpecInstruction.setRouteCode(null);
            copiedSnSpecInstruction.setRouteNumber(null);
            specInstructionService.copyAttachmentsAndUpdateDmWhereUsed(instruction, true);
            newInstructionSnAndBu.add(getInstructionKey(copiedSnSpecInstruction));
            oldInstructionSns.add(instruction);
            newInstructionList.add(copiedSnSpecInstruction);
        }

        shopFloorDAO.saveOrUpdateSpecificInstructionList(newInstructionList);

        // cloning data segments associated with instructions
        for (Map.Entry<Long, SnSpecInstructions> entry : instructionRelList.entrySet()) {
            SnSpecInstructions newInst = snSpecInstDAO.getSpecificInstructionDetails(entry.getKey(), woOpStepResult.getBusinessUnit(), null);
            if (newInst != null) {
                manufacturingPlanService.updateSnInstructionsDataSegments(newInst, entry.getValue());
            }
        }
        return oldInstructionSns;
    }

    private List<WorkOrderTravelerDetailReportDTO> prepareWorkOrderTravelerDataForReport(List<WorkOrderTravelerDetailReportDTO> travelerList,
                                                                                         String workOrder, String businessUnit, String serialNumber, WorkOrderQueryRequestDTO request) throws Exception {
        reportService.startCollectingCustomDataAttachments();
        List<WorkOrderTravelerDetailReportDTO> resultList = new ArrayList<>();
        for (WorkOrderTravelerDetailReportDTO detailReport : travelerList) {
            List<WorkOrderTravelerInProcessInspectionDTO> procesInspectionList = workOrderDAO.getWOTInProcessInspectionDetailReport(workOrder,
                    businessUnit, detailReport.getStepOrder(), serialNumber);
            timeZoneConvertService.convertTimeZoneForTravelerIPDto(procesInspectionList);
            List<WorkOrderTravelerTransactionSequencesDTO> transactionSequencesList = workOrderDAO.getWOTTransactionSequencesDetailReport(workOrder,
                    businessUnit, detailReport.getStepOrder(), detailReport.getStepOrderSub(), serialNumber);
            timeZoneConvertService.convertTimeZoneForTravelerTransaction(transactionSequencesList);
            detailReport.setTransactionSequencesList(transactionSequencesList);
            detailReport.setProcesInspectionList(procesInspectionList);

            //Create a map by serial which is needed for printing seperate report for each serial number
            if(!detailReport.getTransactionSequencesList().isEmpty()) {
                Map<String, List<WorkOrderTravelerTransactionSequencesDTO>> transactionSequencesListBySerial = transactionSequencesList.stream().filter(x -> x.getSerialNumber() != null).collect(Collectors.groupingBy(WorkOrderTravelerTransactionSequencesDTO::getSerialNumber));
                detailReport.setTransactionSequencesListBySerial(transactionSequencesListBySerial);
            }
            if(!detailReport.getProcesInspectionList().isEmpty()) {
                Map<String, List<WorkOrderTravelerInProcessInspectionDTO>> procesInspectionListBySerial = procesInspectionList.stream().filter(x -> x.getSerialNumber() != null).collect(Collectors.groupingBy(WorkOrderTravelerInProcessInspectionDTO::getSerialNumber));
                detailReport.setProcesInspectionListBySerial(procesInspectionListBySerial);
            }

            List<SFEInstructionDTO> sfeInstructions = new ArrayList<>();
            if(request.isIncludeInstructions()) {

                logger.debug("TWJ-8825: Started Fetching Instruction Text");
                SpecificInstructionReportAndDataDTO resp = getInstructionListForTravelerReport(detailReport, workOrder, businessUnit);
                List<SnSpecInstructionsDTO> instructionList = resp.getTravelerReportInstructionList();
                addBreakToSpecInstructionsHtmlText(instructionList);
                sfeInstructions = resp.getInstructionData();
                detailReport.setSpecInstructionList(instructionList);
            }

            if(request.isIncludeBatchData()) {
                List<ShopDataBatchForReportDTO> shopDataBatchList = getShopDataBatchListForTravelerReport(detailReport, businessUnit, sfeInstructions);
                detailReport.setShopDataBatchList(shopDataBatchList);

                //Do not print an empty Data Segment in Specific Instruction when a completed one exists
                if(!shopDataBatchList.isEmpty()) {
                    List<SnSpecInstructionsDTO> instructionList = detailReport.getSpecInstructionList();
                    if(instructionList != null && !instructionList.isEmpty()) {
                        for(SnSpecInstructionsDTO specInstruction : instructionList) {
                            List<SpecificInstructionEditorDTO> specInstructionEditorDTO = specInstruction.getSpecInstructionEditorDTO();
                            for(SpecificInstructionEditorDTO item : specInstructionEditorDTO) {
                                if(item.getDataSegmentTypesDTO() != null && !item.getDataSegmentTypesDTO().isEmpty()) {
                                    item.setDataSegmentTypesDTO(null);
                                }
                            }
                        }
                    }
                }
            }

            if(request.isIncludeTimeCharges()) {
                List<SfeClockSubDTO> sfeClockList = sfeClockDAO.getSfeClockData(workOrder, businessUnit, detailReport.getStepOrder(), detailReport.getStepOrderSub());
                timeZoneConvertService.convertTimeZoneForSfeClock(sfeClockList);
                detailReport.setSfeClockData( sfeClockList );
            }

            // Prepare Operation Notes and its attachments
            prepareOperationNotes(detailReport, businessUnit);

            resultList.add(detailReport);
        }
        return resultList;
    }

    public SpecificInstructionReportAndDataDTO getInstructionListForTravelerReport(WorkOrderTravelerDetailReportDTO detailReport, String workOrder, String businessUnit) throws SQLException, IOException {
        SpecificInstructionReportAndDataDTO response = new SpecificInstructionReportAndDataDTO();
        List<SnSpecInstructionsDTO> travelerReportInstructionList = new ArrayList<>();
        GWorkOrders workOrderRecord = workOrderDAO.getGWorkOrder(workOrder, businessUnit);
        GWorkOrderOperationSteps operationStepsRecord = workOrderOperationStepsDAO.getWorkOrderOperationStepsByPk(detailReport.getGworkOrderOperStepsPk());
        if (operationStepsRecord != null) {
            SFEInstructionDataRequestDTO instructionDataRequestDTO = prepareInstructionDataRequestDTO(operationStepsRecord, workOrderRecord);
            SFEInstructionDataResponseDTO sfeInstructionData = shopFloorService.getInstructionData(instructionDataRequestDTO, null);
            if (isNullorEmpty(sfeInstructionData.getMessage())) {
                long minStepSn = shopFloorDAO.getMinStepSn(workOrder, detailReport.getOperationCode(),
                        detailReport.getStepOrder(), detailReport.getStepOrderSub(), businessUnit);
                reportService.setCurrentStepForCustomDataCollection(detailReport.getStepOrder());
                travelerReportInstructionList = prepareInstructionListForTravelerReport(sfeInstructionData, minStepSn);
                response.setInstructionData(sfeInstructionData.getInstructionData());
            }
        }
        response.setTravelerReportInstructionList(travelerReportInstructionList);
        return response;
    }

    private SFEInstructionDataRequestDTO prepareInstructionDataRequestDTO(GWorkOrderOperationSteps operationStepsRecord, GWorkOrders workOrderRecord) {
        SFEInstructionDataRequestDTO requestDTO = new SFEInstructionDataRequestDTO();
        requestDTO.setOperationCode(operationStepsRecord.getOperationCode());
        requestDTO.setOpcodeRevision(operationStepsRecord.getOpcodeRevision());
        requestDTO.setWorkOrder(operationStepsRecord.getWorkOrder());
        requestDTO.setStepOrder(operationStepsRecord.getStepOrder());
        requestDTO.setSubStepOrder(operationStepsRecord.getStepOrderSub());
        requestDTO.setPlanNumber(operationStepsRecord.getPlanNumber());
        requestDTO.setPlanRevision(operationStepsRecord.getPlanRevision());
        requestDTO.setPartNumber(workOrderRecord != null ? workOrderRecord.getPartNumber() : null);
        requestDTO.setPartRevision(workOrderRecord != null ? workOrderRecord.getPartRevision() : null);
        requestDTO.setRouteCode(workOrderRecord != null ? workOrderRecord.getTemplateRouteCodeUsed() : null);
        requestDTO.setRouteNumber(workOrderRecord != null ? workOrderRecord.getTemplateRouteNumberUsed() : null);
        requestDTO.setBusinessUnit(workOrderRecord != null ? workOrderRecord.getBusinessUnit() : null);
        requestDTO.setGOperationHistPk(operationStepsRecord.getGOperationHistPk());
        requestDTO.setIsFromSFEInstruction(true);
        requestDTO.setChangeEventNumber(workOrderRecord.getChangeEventNum());
        return requestDTO;
    }

    private List<SnSpecInstructionsDTO> prepareInstructionListForTravelerReport(SFEInstructionDataResponseDTO sfeInstructionData, Long stepSn) throws IOException, SQLException {
        List<SnSpecInstructionsDTO> specInstructionsDTOList = new ArrayList<>();
        List<SFEInstructionDTO> sfeInstructionList = sfeInstructionData.getInstructionData();
        for (SFEInstructionDTO sfeInstructionDTO : sfeInstructionList) {
            SnSpecInstructionsDTO specInstruction = new SnSpecInstructionsDTO();
            String memoText = sfeInstructionDTO.getMemoText();
            List<MemoTextForReportDTO> memoTextForReportDTOList = utilService.getMemoTextForReportDTO(memoText);
            CustomElementGetResponseDTO customElementResponse = new CustomElementGetResponseDTO();
            customElementResponse.setElements(sfeInstructionDTO.getCustomElementsData());
            List<SpecificInstructionEditorDTO> specificInstructionEditorDTOList = reportService.prepareTextImageAndCustomDataOfSpecificInstForReport(memoTextForReportDTOList,
                    customElementResponse, 0, "workOrderTravelerReport", sfeInstructionDTO.getSnSpecInstructionsPk(), stepSn);

            specInstruction.setSpecInstructionEditorDTO(specificInstructionEditorDTOList);
            if (sfeInstructionDTO.getAttatchment() != null) {
                List<AttachmentResponseDTO> visibleAttachmentsList = new ArrayList<>();
                visibleAttachmentsList.add(sfeInstructionDTO.getAttatchment());
                specInstruction.setVisibleAttachments(prepareVisibleAttachments(visibleAttachmentsList));
            }
            specInstructionsDTOList.add(specInstruction);
        }
        return specInstructionsDTOList;
    }

    public WorkOrderAssociatedPlanResponseDTO getWorkOrderAssociatedPlan(WorkOrderAssociatedPlanRequestDTO req) {
        List<String> businessUnits = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        List<WorkOrderManufacturingDTO> woPlanList = workOrderDAO.getWorkOrderManufacturing(
                req.getPartNumber(),
                req.getPartRevision(),
                req.getAlternate(),
                req.getMrpRouteRev(),
                req.getRouteNumber(),
                businessUnits
        );

        WorkOrderAssociatedPlanResponseDTO response = new WorkOrderAssociatedPlanResponseDTO();
        if (woPlanList != null && !woPlanList.isEmpty()) {
            response.setMfgPlan(woPlanList.get(0));
        }
        return response;
    }

    public WorkOrderResponseDTO updateWorkOrderHoldStep(UpdateWorkOrderHoldStepRequestDTO request) {
        WorkOrderResponseDTO response = new WorkOrderResponseDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        Session session = sessionFactory.openSession();
        Transaction tx = null;
        try {
            tx = session.beginTransaction();
            GWorkOrders workOrder = workOrderDAO.getGWorkOrder(request.getWorkOrder(), businessUnits);
            if (workOrder != null) {
                List<GWorkOrders> workOrderList = workOrderDAO.getChildWorkOrders(session,
                        workOrder.getWorkOrder(),
                        workOrder.getBusinessUnit());
                workOrderList.add(workOrder);
                Date currentDate = dateUtils.getCurrentUTCDate();
                List<GWorkOrders> updatedWorkOrderList = new ArrayList<>();
                for (GWorkOrders wo : workOrderList) {
                    GWorkOrders updatedWorkOrder = getWorkOrdersWithHoldStepUpdated(wo, request.getHoldStepOrder(), request.getHoldStepOrderSub(), currentDate);
                    workOrderDAO.saveGWorkOrders(session, updatedWorkOrder);
                    if (wo.getWorkOrder().equals(workOrder.getWorkOrder())) {
                        response.setWorkOrder(updatedWorkOrder);
                    }
                    updatedWorkOrderList.add(updatedWorkOrder);
                }
                response.setUpdatedWorkOrderList(updatedWorkOrderList);
            }
            tx.commit();
        } catch (Exception ex) {
            if (tx != null) {
                tx.rollback();
            }
            throw ex;
        } finally {
            session.close();
        }

        return response;
    }

    private GWorkOrders getWorkOrdersWithHoldStepUpdated(GWorkOrders workOrder, Long stepOrder, Long stepOrderSub, Date currentDate) {
        workOrder.setRouteRev(workOrder.getRouteRev() + 1);
        workOrder.setWorkOrderRevision(workOrder.getWorkOrderRevision() + 1);
        workOrder.setHoldStepOrder(stepOrder);
        workOrder.setHoldStepOrderSub(stepOrderSub);
        workOrder.setWhoModifiedRouting(userInfo.getLoginId());
        workOrder.setDateModifiedRouting(currentDate);
        return workOrder;
    }

    public int indexOfLatestWaitingStep(List<GWorkOrderOperationSteps> sortedWorkOrderOperationSteps) {
        int lastWaitingStepIndex = sortedWorkOrderOperationSteps.size();
        for (int i= sortedWorkOrderOperationSteps.size() -1; i>=0; i--) {
            GWorkOrderOperationSteps step = sortedWorkOrderOperationSteps.get(i);
            if("S".equals(step.getOperationStatus()) || "C".equals(step.getOperationStatus())) {
                break;
            }
            if("W".equals(step.getOperationStatus())) {
                lastWaitingStepIndex = i;
            }
        }
        return lastWaitingStepIndex;
    }

    private List<ShopDataBatchForReportDTO> getShopDataBatchListForTravelerReport(WorkOrderTravelerDetailReportDTO detailReport,
                                                                                  String businessUnit, List<SFEInstructionDTO> sftInstructions) throws Exception {
        List<ShopDataBatchForReportDTO> shopDataBatchList = new ArrayList<>();
        List <String> businessUnitList = businessUnitService.getBusinessUnitList(businessUnit);

        GWorkOrderOperationSteps operationStep = workOrderOperationStepsDAO.getWorkOrderOperationStepsByPk(detailReport.getGworkOrderOperStepsPk());
        if (!isNull(operationStep)) {
            GOperation operation;
            if(operationStep.getGOperationHistPk() != null) {
                operation = operationDAO.getOperationByHist(operationStep.getGOperationHistPk());
            } else {
                operation = operationDAO.getOperationCodeForStep(operationStep.getOperationCode(), businessUnitList,
                        operationStep.getPlanNumber(), operationStep.getPlanRevision(), operationStep.getOpcodeRevision());
            }
            long minStepSn = shopFloorDAO.getMinStepSn(operationStep.getWorkOrder(), operationStep.getOperationCode(),
                    operationStep.getStepOrder(), operationStep.getStepOrderSub(), businessUnit);
            reportService.setCurrentStepForCustomDataCollection(operationStep.getStepOrder());
            List<SfeBatchRecords> batchRecords = shopFloorDAO.getBatchRecordsBySnsn(minStepSn, businessUnitList);

            if (!isNull(operation) && !isNull(batchRecords) && !batchRecords.isEmpty()) {

                //1. Generate custom elements withing Shop Data
                CustomElementGetRequestDTO customElementGetRequest = new CustomElementGetRequestDTO(operation.getGOperationPk(),
                        operationStep.getOpcodeRevision(), businessUnit, "SN", "shopData");
                CustomElementGetResponseDTO customElementList = customDataCaptureService.getElementsByCustomRecord(customElementGetRequest);

                List<Long> elementIdList = new ArrayList<>();
                if (!isNull(customElementList) && !isNull(customElementList.getElements()) && !customElementList.getElements().isEmpty()) {
                    elementIdList = customElementList.getElements().stream().map(CustomElementDTO::getElementId).collect(Collectors.toList());
                }

                LoadLayoutRequestDTO layoutRequest = new LoadLayoutRequestDTO(userInfo.getLoginId(), "operationCustomDataCapture",
                        operationStep.getOperationCode(), operationStep.getOpcodeRevision(), operation.getBusinessUnit());
                LoadLayoutResponseDTO layout = uiLayoutService.loadUILayout(layoutRequest);
                String layoutObject = !isNull(layout) ? layout.getLayoutObject() : "";
                CustomElementGetSaveDataRequestDTO custElementDataGetRequest = new CustomElementGetSaveDataRequestDTO(elementIdList,
                        minStepSn, businessUnit);
                custElementDataGetRequest.setrStatus("A");
                CustomElementGetSaveDataResponseDTO customElementDataList = customDataCaptureService.getSnCustomElementsDataAll(custElementDataGetRequest);
                for (SnCustomData snCustomData : customElementDataList.getCustomElementsData()) {
                    if (snCustomData.getDateValue() != null) {
                        timeZoneConvertService.convertTimeZoneForSnCustomData(snCustomData);
                    }
                }

                CustomElementDTO timeLapseElement = elementInCustomElementList(customElementList.getElements(), "timeLapseEvent");

                TimeLapseOperationDataForAllBatchesResponseDTO timeLapseDataList = null;
                if (!isNull(timeLapseElement)) {
                    TimeLapseOperationDataRequestDTO timeLapseDataRequest = new TimeLapseOperationDataRequestDTO(operation.getGOperationPk(),
                            timeLapseElement.getGUiElementsPk(), operationStep.getWorkOrder(), operationStep.getOpcodeRevision(),
                            minStepSn, "shopData", businessUnit);
                    timeLapseDataList = shopFloorService.getTimeLapseOperationDataForAllBatches(timeLapseDataRequest, false);
                }
                List<ShopDataBatchForReportDTO> shopDataBatchList1 = prepareShopDataSegmentsForReport(customElementList, customElementDataList, batchRecords, timeLapseDataList,
                        operation.getGOperationPk(), layoutObject, detailReport.getOrderQty(), false, null);

                //2. Generate custom elements within Specific Instruction and add it in batch grouping
                for(SFEInstructionDTO sfeInstruction : sftInstructions) {
                    CustomElementGetRequestDTO customElementGetRequest2 = new CustomElementGetRequestDTO(sfeInstruction.getSnSpecInstructionsPk(),
                            sfeInstruction.getSpecInstRev(), businessUnit, "SNS", "specificInstructions");
                    CustomElementGetResponseDTO customElementList2 = customDataCaptureService.getElementsByCustomRecord(customElementGetRequest2);

                    List<Long> elementIdList2 = new ArrayList<>();
                    if (!isNull(customElementList2) && !isNull(customElementList2.getElements()) && !customElementList2.getElements().isEmpty()) {
                        elementIdList2 = customElementList2.getElements().stream().map(CustomElementDTO::getElementId).collect(Collectors.toList());
                    }

                    CustomElementGetSaveDataRequestDTO custElementDataGetRequest2 = new CustomElementGetSaveDataRequestDTO(elementIdList2,
                            minStepSn, businessUnit);
                    CustomElementGetSaveDataResponseDTO customElementDataList2 = customDataCaptureService.getSnCustomElementsDataAll(custElementDataGetRequest2);

                    CustomElementDTO timeLapseElement2 = elementInCustomElementList(customElementList2.getElements(), "timeLapseEvent");

                    TimeLapseOperationDataForAllBatchesResponseDTO timeLapseDataList2 = null;
                    if (!isNull(timeLapseElement2)) {
                        TimeLapseOperationDataRequestDTO timeLapseDataRequest = new TimeLapseOperationDataRequestDTO(operation.getGOperationPk(),
                                timeLapseElement.getGUiElementsPk(), operationStep.getWorkOrder(), operationStep.getOpcodeRevision(),
                                minStepSn, "specificInstructions", businessUnit);
                        timeLapseDataList2 = shopFloorService.getTimeLapseOperationDataForAllBatches(timeLapseDataRequest, false);
                    }
                    List<ShopDataBatchForReportDTO> shopDataBatchList2 = prepareShopDataSegmentsForReport(customElementList2, customElementDataList2, batchRecords, timeLapseDataList2,
                            operation.getGOperationPk(), layoutObject, detailReport.getOrderQty(), true, sfeInstruction.getSnSpecInstructionsPk());

                    //Combine custom elements of Shop Data and Specific Instruction under 1 batch
                    for(int i = 0; i < shopDataBatchList2.size(); i++) {
                        for(int j = 0; j < shopDataBatchList1.size(); j++) {
                            if(shopDataBatchList1.get(j).getBatchNumber().equals(shopDataBatchList2.get(i).getBatchNumber())) {
                                List<DataSegmentTypeReportDTO> dataSegmentTypesDTO = shopDataBatchList1.get(j).getDataSegmentTypesDTO();
                                dataSegmentTypesDTO.addAll(shopDataBatchList2.get(i).getDataSegmentTypesDTO());
                                shopDataBatchList1.get(j).setDataSegmentTypesDTO(dataSegmentTypesDTO);
                            }
                        }
                    }
                }
                shopDataBatchList.addAll(shopDataBatchList1);
            }
        }
        return shopDataBatchList;
    }

    private List<ShopDataBatchForReportDTO> prepareShopDataSegmentsForReport(CustomElementGetResponseDTO customElementList,
                                                                             CustomElementGetSaveDataResponseDTO customElementDataList,
                                                                             List<SfeBatchRecords> batchRecords,
                                                                             TimeLapseOperationDataForAllBatchesResponseDTO timeLapseDataList,
                                                                             long operationPkForTimeLapse, String layoutObj, BigDecimal orderQty, boolean forSpecificInstruction,
                                                                             Long modulePk) {
        List<ShopDataBatchForReportDTO> shopDataBatchList = new ArrayList<>();

        for (SfeBatchRecords batchRecord : batchRecords) {
            if(!"C".equals(batchRecord.getStatus())) {
                continue;
            }
            ShopDataBatchForReportDTO shopDataBatch = new ShopDataBatchForReportDTO();
            shopDataBatch.setBatchNumber(batchRecord.getBatchNumber());
            List<DataSegmentTypeReportDTO> dataSegmentTypesList = new ArrayList<>();
            if(forSpecificInstruction) {
                //Prepare custom elements of Specific Instruction
                if (!isNull(customElementList.getElements()) && !customElementList.getElements().isEmpty()) {
                    try {
                        if (!isNull(customElementList.getElements())) {
                            for (int i = 0; i < customElementList.getElements().size(); i++) {
                                CustomElementDTO customElement = customElementList.getElements().get(i);
                                if (!isNull(customElement) && !"P".equals(customElement.getDataCaptureLevel())) {
                                    SnCustomData customData = null;
                                    if (!isNull(customElementDataList.getCustomElementsData()) && !customElementDataList.getCustomElementsData().isEmpty()) {
                                        customData = customElementDataList.getCustomElementsData().stream().
                                                filter(element -> element.getElementId() == customElement.getElementId()
                                                        && element.getScreenName().equals(customElement.getScreenName())
                                                        && batchRecord.getBatchNumber().equals(element.getBatchNumber())).findAny().orElse(null);
                                    }

                                    List <SnAssetCustomData> assetCustomData = new ArrayList<>();
                                    if ("recordAsset".equals(customElement.getElementType()) && !isNull(customData)
                                            && !isNull(customElementDataList.getAssetCustomData()) && !customElementDataList.getAssetCustomData().isEmpty()) {
                                        SnCustomData finalCustomData = customData;
                                        assetCustomData = customElementDataList.getAssetCustomData().stream().
                                                filter(element -> finalCustomData.getSnCustomDataPk() == element.getSnCustomDataPk()).collect(Collectors.toList());
                                    }

                                    TimeLapseOperationDataResponseDTO timeLapseOperationData = null;
                                    if ("timeLapseEvent".equals(customElement.getElementType()) && !isNull(timeLapseDataList)
                                            && !isNull(timeLapseDataList.getTimeLapseOperationDataList()) && !timeLapseDataList.getTimeLapseOperationDataList().isEmpty()) {
                                        timeLapseOperationData = timeLapseDataList.getTimeLapseOperationDataList().stream().
                                                filter(element -> batchRecord.getBatchNumber().equals(element.getBatchNumber())).findAny().orElse(null);
                                    }
                                    dataSegmentTypesList.add(reportService.getFormattedCustomDataForReport(customElement, operationPkForTimeLapse,
                                            "specificInstructions", customData, assetCustomData, batchRecord, timeLapseOperationData, modulePk));
                                }

                            }
                        }
                    } catch (Exception ex) {
                        logger.error(ex.getMessage(), ex);
                    }
                }
                shopDataBatch.setDataSegmentTypesDTO(dataSegmentTypesList);
                List<SfeBatchToSerialNums> serialNumsPerBatch = shopFloorDAO.getSerialNumbersListPerBatch(batchRecord.getSfeBatchRecordsPk());
                List<Long> consumedSerialPks = new ArrayList<>();
                if(serialNumsPerBatch != null && serialNumsPerBatch.size() > 0) {
                    consumedSerialPks.addAll(serialNumsPerBatch.stream().map(SfeBatchToSerialNums::getgSerialAssignPk).collect(Collectors.toList()));
                    List<GSerialAssign> assignedSerialObj = gSerialAssignDAO.getGSerialAssignRecordByPk(consumedSerialPks);
                    StringBuilder assignedSerialString = new StringBuilder();
                    for(GSerialAssign assignedSerial : assignedSerialObj) {
                        if(!isNullorEmpty(assignedSerial.getSerialnum())) {
                            assignedSerialString.append(assignedSerial.getSerialnum() + " ");
                        }
                    }
                    if(assignedSerialString.length() > 0) {
                        shopDataBatch.setBatchSerials(assignedSerialString.toString());
                    }
                }
                shopDataBatch.setQuantity(batchRecord.getQuantity());
                shopDataBatch.setWorkorderQty(orderQty);
                shopDataBatch.setPieceLevelSerialDTOList(getPieceLevelDataSegments(batchRecord.getBatchNumber(), customElementList, customElementDataList));
                shopDataBatchList.add(shopDataBatch);
            } else {
                //Handle custom elements of Shop Data
                if (!isNull(customElementList.getElements()) && !customElementList.getElements().isEmpty() && !isNullorEmpty(layoutObj)) {
                    ObjectMapper mapper = new ObjectMapper();
                    try {
                        JsonNode layoutJson = mapper.readTree(layoutObj);
                        JsonNode uiElementList = !isNull(layoutJson)  ? layoutJson.get("customDataCaptureView") : null;
                        if (!isNull(uiElementList)) {
                            for (int i = 0; i < uiElementList.size(); i++) {
                                JsonNode uiElement = uiElementList.get(i);
                                CustomElementDTO customElement = customElementList.getElements().stream()
                                        .filter(elem -> elem.getElementId() == uiElement.get("id").asLong()).findFirst().orElse(null);
                                if (!isNull(customElement) && !"P".equals(customElement.getDataCaptureLevel())) {
                                    SnCustomData customData = null;
                                    if (!isNull(customElementDataList.getCustomElementsData()) && !customElementDataList.getCustomElementsData().isEmpty()) {
                                        customData = customElementDataList.getCustomElementsData().stream().
                                                filter(element -> element.getElementId() == customElement.getElementId()
                                                        && batchRecord.getBatchNumber().equals(element.getBatchNumber())).findAny().orElse(null);
                                    }

                                    List <SnAssetCustomData> assetCustomData = new ArrayList<>();
                                    if ("recordAsset".equals(customElement.getElementType()) && !isNull(customData)
                                            && !isNull(customElementDataList.getAssetCustomData()) && !customElementDataList.getAssetCustomData().isEmpty()) {
                                        SnCustomData finalCustomData = customData;
                                        assetCustomData = customElementDataList.getAssetCustomData().stream().
                                                filter(element -> finalCustomData.getSnCustomDataPk() == element.getSnCustomDataPk()).collect(Collectors.toList());
                                    }

                                    TimeLapseOperationDataResponseDTO timeLapseOperationData = null;
                                    if ("timeLapseEvent".equals(customElement.getElementType()) && !isNull(timeLapseDataList)
                                            && !isNull(timeLapseDataList.getTimeLapseOperationDataList()) && !timeLapseDataList.getTimeLapseOperationDataList().isEmpty()) {
                                        timeLapseOperationData = timeLapseDataList.getTimeLapseOperationDataList().stream().
                                                filter(element -> batchRecord.getBatchNumber().equals(element.getBatchNumber())).findAny().orElse(null);
                                    }
                                    dataSegmentTypesList.add(reportService.getFormattedCustomDataForReport(customElement, operationPkForTimeLapse,
                                            "shopData", customData, assetCustomData, batchRecord, timeLapseOperationData, modulePk));
                                }

                            }
                        }
                    } catch (Exception ex) {
                        logger.error(ex.getMessage(), ex);
                    }
                }
                shopDataBatch.setDataSegmentTypesDTO(dataSegmentTypesList);
                List<SfeBatchToSerialNums> serialNumsPerBatch = shopFloorDAO.getSerialNumbersListPerBatch(batchRecord.getSfeBatchRecordsPk());
                List<Long> consumedSerialPks = new ArrayList<>();
                if(serialNumsPerBatch != null && serialNumsPerBatch.size() > 0) {
                    consumedSerialPks.addAll(serialNumsPerBatch.stream().map(SfeBatchToSerialNums::getgSerialAssignPk).collect(Collectors.toList()));
                    List<GSerialAssign> assignedSerialObj = gSerialAssignDAO.getGSerialAssignRecordByPk(consumedSerialPks);
                    StringBuilder assignedSerialString = new StringBuilder();
                    for(GSerialAssign assignedSerial : assignedSerialObj) {
                        if(!isNullorEmpty(assignedSerial.getSerialnum())) {
                            assignedSerialString.append(assignedSerial.getSerialnum() + " ");
                        }
                    }
                    if(assignedSerialString.length() > 0) {
                        shopDataBatch.setBatchSerials(assignedSerialString.toString());
                    }
                }
                shopDataBatch.setQuantity(batchRecord.getQuantity());
                shopDataBatch.setWorkorderQty(orderQty);
                shopDataBatch.setPieceLevelSerialDTOList(getPieceLevelDataSegments(batchRecord.getBatchNumber(), customElementList, customElementDataList));
                shopDataBatchList.add(shopDataBatch);
            }
        }
        return shopDataBatchList;
    }

    private List<PieceLevelSerialDTO> getPieceLevelDataSegments(String batchNumber, CustomElementGetResponseDTO customElementList, CustomElementGetSaveDataResponseDTO customElementDataList) {
        List<PieceLevelSerialDTO> pieceLevelSerialDTOList = new ArrayList<>();

        if (!isNull(customElementList)) {
            List<CustomElementDTO> elementList = customElementList.getElements();
            if (!isNull(elementList) && !elementList.isEmpty()) {
                for (CustomElementDTO customElement : elementList) {
                    if (!isNull(customElement) && "P".equals(customElement.getDataCaptureLevel())) {

                        List<SnCustomData> customElementsDataList = new ArrayList<>();
                        if (!isNull(customElementDataList.getCustomElementsData()) && !customElementDataList.getCustomElementsData().isEmpty()) {
                            customElementsDataList = customElementDataList.getCustomElementsData().stream().filter(element ->
                                    element.getElementId() == customElement.getElementId() && batchNumber.equals(element.getBatchNumber())
                            ).collect(Collectors.toList());
                        }

                        for (SnCustomData customData : customElementsDataList) {
                            boolean found = false;
                            for (int i = 0; i < pieceLevelSerialDTOList.size(); ++i) {
                                if (pieceLevelSerialDTOList.get(i).getSerialNumber().equals(customData.getSerialNum()) && customData.getPieceSequence() == pieceLevelSerialDTOList.get(i).getPieceSequence()) {
                                    pieceLevelSerialDTOList.get(i).getPieceLevelSerialDataSegmentDTOList().add(
                                            new PieceLevelSerialDataSegmentDTO(reportService.getValueForSingleValueCustomElement(customData, customElement.getElementType()), customElement.getLabel())
                                    );
                                    found = true;
                                    break;
                                }
                            }
                            if (!found) {
                                PieceLevelSerialDTO pieceLevelSerial = new PieceLevelSerialDTO();
                                pieceLevelSerial.setSerialNumber(customData.getSerialNum());
                                pieceLevelSerial.setPieceSequence(customData.getPieceSequence());
                                pieceLevelSerial.setPieceLevelSerialDataSegmentDTOList(new ArrayList<>());
                                pieceLevelSerial.getPieceLevelSerialDataSegmentDTOList().add(
                                        new PieceLevelSerialDataSegmentDTO(reportService.getValueForSingleValueCustomElement(customData, customElement.getElementType()), customElement.getLabel())
                                );
                                pieceLevelSerialDTOList.add(pieceLevelSerial);
                            }
                        }
                    }
                }
            }
        }

        for (PieceLevelSerialDTO pieceLevelSerial : pieceLevelSerialDTOList) {
            Collections.sort(pieceLevelSerial.getPieceLevelSerialDataSegmentDTOList(), new Comparator() {
                @Override
                public int compare(Object o1, Object o2) {
                    PieceLevelSerialDataSegmentDTO customData1 = (PieceLevelSerialDataSegmentDTO)o1;
                    PieceLevelSerialDataSegmentDTO customData2 = (PieceLevelSerialDataSegmentDTO)o2;
                    return (customData1.getCustomDataProperty().compareTo(customData2.getCustomDataProperty()));
                }
            });
        }

        pieceLevelSerialDTOList = sortPieceLevelSerialList(pieceLevelSerialDTOList);
        return pieceLevelSerialDTOList;
    }

    private List<PieceLevelSerialDTO> sortPieceLevelSerialList(List<PieceLevelSerialDTO> pieceLevelSerialDTOList) {
        Collections.sort(pieceLevelSerialDTOList, new Comparator() {
            @Override
            public int compare(Object o1, Object o2) {
                PieceLevelSerialDTO pieceLevel1 = (PieceLevelSerialDTO)o1;
                PieceLevelSerialDTO pieceLevel2 = (PieceLevelSerialDTO)o2;
                return (pieceLevel1.getSerialNumber().compareTo(pieceLevel2.getSerialNumber()));
            }
        });

        return pieceLevelSerialDTOList;
    }

    public CustomElementDTO elementInCustomElementList(List<CustomElementDTO> elementList, String elementType) {
        return elementList.stream().filter(element -> elementType.equals(element.getElementType())).findAny().orElse(null);
    }

    public boolean cloneSpecInstToWorkOrderOrRouteForOperationStep(GWorkOrderOperationSteps step,
                                                                GWorkOrders workOrder,
                                                                GOperation origOperation,
                                                                List<SnSpecInstructions> instructionsList,
                                                                Map<Long, List<ElementSpecificDataDTO>> dataSegmentsOfPlanZeroInsts,
                                                                List<String> businessUnitList,
                                                                String routeCode,
                                                                Long routeNumber,
                                                                long stepOrder,
                                                                long stepOrderSub, Map<Long,
                                                                Long> prevSpecInstPkToUpdatedSpecInstSn, boolean fromWorkOrder) throws Exception {
        Date currentDBDate = dateUtils.getCurrentUTCDate();
        SnSetupDTO snSetup = snSetUpDAO.getSnSetup(workOrder.getBusinessUnit());
        List<SnSpecInstructions> existingSpecInstForCurrentPlan = manufacturingPlanDAO.getSpecificInstructionsForMfgPlan(
                step.getOperationCode(),
                step.getStepOrder(),
                step.getStepOrderSub(),
                0L,
                0L,
                workOrder.getPartNumber(),
                workOrder.getPartRevision(),
                null,
                null,
                businessUnitList,
                workOrder.getWorkOrder()
        );
        if(existingSpecInstForCurrentPlan != null && !existingSpecInstForCurrentPlan.isEmpty() && !fromWorkOrder) {
            return false;
        }

        boolean isCommonOperation = origOperation != null && "T".equals(origOperation.getCommonOperation());
        // 2 cases
        // 1. Step is being cloned from another WO, in that case we should clone instruction specific to that step // Copy Steps
        // 2. Step is part of the current WO and being added/edited in grid, in this case for common operation we should clone instruction associated to that operation's plan
        // Edge case: In copy steps if user selects the same route code having same plan details as of the toPlan, (copying self to self), in that case the existingSpecInstForCurrentPlan check is resolving the issue of duplicating/inserting incorrect instructions
        boolean stepIsAlreadyRelatedToTheToWorkOrder = workOrder.getWorkOrder().equals(step.getWorkOrder());
        boolean usePlanNumberOfOperation = isCommonOperation && (step.getPlanNumber() == 0L || stepIsAlreadyRelatedToTheToWorkOrder);

        if(stepOrder == 0 && stepOrderSub == 0){
            stepOrder = step.getStepOrder();
            stepOrderSub = step.getStepOrderSub();
        }
        Long planNumber = usePlanNumberOfOperation ? origOperation.getPlanNumber(): step.getPlanNumber();
        Long planRevision = usePlanNumberOfOperation ? origOperation.getPlanRevision(): step.getPlanRevision();
        long planNumberOfWorkOrderOfFromStep = 0;
        long planRevisionOfWorkOrderOfFromStep = 0;
        if (fromWorkOrder && planNumber == 0 && planRevision == 0) {
            GWorkOrders workOrderOfFromStep = workOrderDAO.getGWorkOrder(step.getWorkOrder(), step.getBusinessUnit());
            if (workOrderOfFromStep != null) {
                planNumberOfWorkOrderOfFromStep = workOrderOfFromStep.getPlanNumber();
                planRevisionOfWorkOrderOfFromStep = workOrderOfFromStep.getPlanRevision();
            }
        }
        if (planNumber == 0 && planRevision == 0 && planNumberOfWorkOrderOfFromStep == 0 && planRevisionOfWorkOrderOfFromStep == 0) {
            return true;
        }
        List <SnSpecInstructions> instructions = manufacturingPlanDAO.getSpecificInstructionsWithNoWorkOrderForPlan(
                planNumber == 0 ? planNumberOfWorkOrderOfFromStep : planNumber,
                planRevision == 0 ? planRevisionOfWorkOrderOfFromStep: planRevision,
                businessUnitList,
                step.getOperationCode(),
                null,
                (step.getPlanNumber() == 0L || usePlanNumberOfOperation) && !fromWorkOrder,
                stepOrder,
                stepOrderSub,
                step.getPlanNumber() == 0L || usePlanNumberOfOperation,
                false,
                (fromWorkOrder ? step.getWorkOrder() : null));

        if ((instructions == null || instructions.isEmpty()) && stepIsAlreadyRelatedToTheToWorkOrder) {
            return false;
        }
        for(SnSpecInstructions instruction:instructions) {
            ZNextId zNextIdStepSN = workOrderDAO.getNext("SN_SPEC_INSTRUCTIONS", instruction.getBusinessUnit(), "SPEC_INST_SN");
            SnSpecInstructions instCopy = new SnSpecInstructions();
            BeanUtils.copyProperties(instruction, instCopy);

            List<ElementSpecificDataDTO> dataSegments = new ArrayList<>();

            CustomElementGetResponseDTO allElements = customDataCaptureService.getElementsByCustomRecord(new CustomElementGetRequestDTO(
                    instruction.getSnSpecInstructionsPk(),
                    instruction.getSpecInstRev(),
                    instruction.getBusinessUnit(),
                    "SNS",
                    "specificInstructions"));

            boolean hasTimeLapseEventDataSegment = false;

            for (CustomElementDTO element : allElements.getElements()) {
                ElementSpecificDataDTO spec = new ElementSpecificDataDTO();
                spec.setElementId(element.getElementId());
                spec.setIsRequired(element.getIsRequired());
                if ("recordAsset".equals(element.getElementType())) {
                    List<GUiAssetSpecData> assetSpecData = customElementDao.getGUiAssetSpecDataByCustomRecPkAndElementId(
                            allElements.getCustomRecordDetail().getGUiCustomRecordsPk(),
                            element.getElementId(),
                            "specificInstructions");
                    spec.setRecordAssetGroupsGrid(assetSpecData);
                } else if ("timeLapseEvent".equals(element.getElementType())) {
                    hasTimeLapseEventDataSegment = true;
                }
                dataSegments.add(spec);
            }

            long planNumberForInstruction = planNumber == 0 ? workOrder.getPlanNumber() : planNumber;
            long planRevisionForInstruction = planRevision == 0 ? workOrder.getPlanRevision() : planRevision;
            instruction.setOperationCode(step.getOperationCode());
            instruction.setSpecInstSn(zNextIdStepSN.getNextId());
            if (hasTimeLapseEventDataSegment) {
                prevSpecInstPkToUpdatedSpecInstSn.put(instruction.getSnSpecInstructionsPk(), instruction.getSpecInstSn());
            }
            instruction.setSnSpecInstructionsPk(0);
            instruction.setSpecInstRev(1);
            instruction.setPlanNumber(planNumberForInstruction);
            instruction.setPlanRevision(planRevisionForInstruction);
            instruction.setPlanApprovalStatus("NEW");
            instruction.setRecordChanged("F");
            instruction.setWhoModified(userInfo.getLoginId());
            instruction.setDateModified(currentDBDate);
            instruction.setPartNumber(isNullorEmpty(workOrder.getPartNumber()) ? snSetup.getSubstPartNumber() : workOrder.getPartNumber());
            instruction.setPartRevision(isNullorEmpty(workOrder.getPartRevision()) ? snSetup.getSubstPartRevSpecInst() : workOrder.getPartRevision());
            instruction.setMrpRouteRev(workOrder.getMrpRouteRev());
            instruction.setAlternate(workOrder.getAlternate());
            instruction.setStepOrder(step.getStepOrder());
            instruction.setStepOrderSub(step.getStepOrderSub());
            instruction.setRouteCode(routeCode);
            instruction.setRouteNumber(routeNumber);
            if(!instruction.getBusinessUnit().equals(workOrder.getBusinessUnit())) {
                specInstructionService.changeBusinessUnitOfSpecificInstruction(instruction, workOrder.getBusinessUnit());
            }
            specInstructionService.copyAttachmentsAndUpdateDmWhereUsed(instruction, instruction.getBusinessUnit().equals(workOrder.getBusinessUnit()));
            instructionsList.add(instruction);

            if (dataSegments.size() > 0) {
                dataSegmentsOfPlanZeroInsts.put(instruction.getSpecInstSn(), dataSegments);
            }
        }
        if (fromWorkOrder && existingSpecInstForCurrentPlan != null && !existingSpecInstForCurrentPlan.isEmpty()) {
            for (SnSpecInstructions existingInstruction : existingSpecInstForCurrentPlan) {
                existingInstruction.setRStatus("I");
                existingInstruction.setWhoModified(userInfo.getLoginId());
                existingInstruction.setDateModified(currentDBDate);
                instructionsList.add(existingInstruction);
            }
        }
        return false;
    }


    public List<SnSpecInstructions> getSpecificInstructionsByOperationForCopy(
            GWorkOrders workOrder,
            WoOpStepResultTextDTO woOpStepResult,
            GOperation operation,
            List<String> businessUnits,
            Map<Long, List<ElementSpecificDataDTO>> dataSegmentsOfPlanZeroInsts,
            Long stepOrder,
            Long subStepOrder,
            Map<Long, Long> previousSpecInstPkToUpdateSpecInstSn,
            boolean fromWorkOrder) throws Exception {
        List <SnSpecInstructions> instructions = new ArrayList<>();
        boolean ignoreCloningSpecInst = ignoreCloningSpecInstForThisOperation(operation);

        if(operation != null){
            GWorkOrderOperationSteps step = new GWorkOrderOperationSteps();
            BeanUtils.copyProperties(woOpStepResult, step);
            boolean clonePlanZeroInstruction = cloneSpecInstToWorkOrderOrRouteForOperationStep(step, workOrder, operation, instructions, dataSegmentsOfPlanZeroInsts, businessUnits, null, null, stepOrder, subStepOrder, previousSpecInstPkToUpdateSpecInstSn, fromWorkOrder);

            if(clonePlanZeroInstruction && (operation.getPlanNumber() == 0 && !"T".equals(operation.getCommonOperation()) || ("T".equals(operation.getCommonOperation()) && !ignoreCloningSpecInst))){
                specInstructionService.cloneSpecicInstForOpStepWithPlanZero(operation.getOperationCode(), woOpStepResult.getStepOrder(), woOpStepResult.getStepOrderSub(), workOrder.getPartNumber(),
                        workOrder.getPartRevision(), woOpStepResult.getPlanNumber(), woOpStepResult.getPlanRevision(), workOrder.getMrpRouteRev(), workOrder.getAlternate(), workOrder.getBusinessUnit(),
                        instructions, dataSegmentsOfPlanZeroInsts, businessUnits, null, null, previousSpecInstPkToUpdateSpecInstSn);

            }
        }

        List <SnSpecInstructions> instructionsList = new ArrayList<>();
        Date now = dateUtils.getCurrentUTCDate();
        for(SnSpecInstructions instruction : instructions){
            if (fromWorkOrder && "I".equals(instruction.getRStatus())) {
                instructionsList.add(instruction);
                continue;
            }
            instructionsList.add(updateSpecificInstructionWithWoData(instruction, workOrder, "NEW", now));
        }

        return instructionsList;
    }


    private SnSpecInstructions updateSpecificInstructionWithWoData(SnSpecInstructions instruction, GWorkOrders workOrder, String planApprovalStatus, Date now){
        instruction.setSnSpecInstructionsPk(0);
        instruction.setSpecInstRev(1);
        instruction.setRecordChanged("F");
        instruction.setWorkOrder(workOrder.getWorkOrder());
        instruction.setChangeEventNum(workOrder.getChangeEventNum());
        instruction.setPartNumber(workOrder.getPartNumber());
        instruction.setPartRevision(workOrder.getPartRevision());
        instruction.setPlanApprovalStatus(planApprovalStatus);
        instruction.setWhoModified(userInfo.getLoginId());
        instruction.setDateModified(now);

        return instruction;
    }

    private void addBreakToSpecInstructionsHtmlText(List<SnSpecInstructionsDTO>instructionList){
        for(SnSpecInstructionsDTO instruction: instructionList){
            List<SpecificInstructionEditorDTO> specInstructionEditorDTO = instruction.getSpecInstructionEditorDTO();
            for(SpecificInstructionEditorDTO specInstruction : specInstructionEditorDTO) {
                String text = specInstruction.getText();
                logger.debug("TWJ-8825: Spec Inst text before adding breaks: \n" + text + "\n\n");
                String modifiedText =  StringHelper.replaceUnsupportedHtmlTagsInJasper(text);
                logger.debug("TWJ-8825: Spec Inst text after adding breaks: \n" + modifiedText + "\n\n");
                logger.debug("TWJ-8825: Does spec inst has image: \n" + !isNull(specInstruction.getImage()) + "\n\n");
                logger.debug("TWJ-8825: Does spec inst has html table: \n" + !isNull(specInstruction.getHtmlTable()) + "\n\n");
                logger.debug("TWJ-8825: Does spec inst has dataSegment: \n" + ListUtils.isListNullOrEmpty(specInstruction.getDataSegmentTypesDTO()) + "\n\n");
                specInstruction.setText(modifiedText);
            }

        }
    }

    public void prepareOperationNotes(WorkOrderTravelerDetailReportDTO detailReport, String businessUnit) throws SQLException {
        SFEOperationNotesRequestDTO sfeOperationNotesRequestDTO = new SFEOperationNotesRequestDTO();
        sfeOperationNotesRequestDTO.setStepSn(detailReport.getStepSn());
        sfeOperationNotesRequestDTO.setBusinessUnit(businessUnit);

        SFEOperationNotesResponseDTO sfeOperationNotesResponseDTO = shopFloorService.getOperationNotes(sfeOperationNotesRequestDTO);

        AttachmentRequestDTO attachmentRequestDTO = new AttachmentRequestDTO();
        attachmentRequestDTO.setModuleType("G");
        attachmentRequestDTO.setrStatus("A");
        attachmentRequestDTO.setAttachmentGrp(sfeOperationNotesResponseDTO.getAttachmentGrp());
        attachmentRequestDTO.setBusinessUnit(businessUnit);

        List<AttachmentResponseDTO> attachmentResponseDTOList = attachmentsDAO.getAttachmentList(attachmentRequestDTO);
        List<String> attachmentFileNameList = attachmentResponseDTOList.stream().map(AttachmentResponseDTO :: getFilename).collect(Collectors.toList());

        if (!(attachmentFileNameList.isEmpty() && sfeOperationNotesResponseDTO.getText().isEmpty())) {
            OperationNotesSubDTO operationNotesSubDTO = new OperationNotesSubDTO();
            operationNotesSubDTO.setOperationNotes(sfeOperationNotesResponseDTO.getText());
            operationNotesSubDTO.setAttachmentFileNameList(attachmentFileNameList);

            List<OperationNotesSubDTO> operationNotesSubDTOList = new ArrayList<>();
            operationNotesSubDTOList.add(operationNotesSubDTO);
            detailReport.setOperationNotesList(operationNotesSubDTOList);
        }
    }

    /// Currently, visible attachment only covers images
    public List<BufferedImage> prepareVisibleAttachments(List<AttachmentResponseDTO> visibleAttachmentsList) throws IOException, SQLException {
        /// prepare / convert visible attachments list from byte[] to buffered image for report
        final int JASPER_MAX_WIDTH = 750;   // Slightly less than report width
        final int JASPER_MAX_HEIGHT = 30;  // Reasonable height for report
        final int LARGE_IMAGE_THRESHOLD = 5 * 1024 * 1024; // 5MB threshold for garbage collection
        final int PROCESSING_DELAY_MS = 5; // Small delay to reduce CPU spikes

        List<BufferedImage> results = new ArrayList<>();
        
        for (AttachmentResponseDTO attachment : visibleAttachmentsList) {
            try {
                InputStream inputStream = new ByteArrayInputStream(attachment.getAttachment());
                BufferedImage originalImage = ImageIO.read(inputStream);
                inputStream.close();

                if (originalImage == null) continue;

                BufferedImage scaledImage;
                
                // Check if scaling is actually needed to avoid unnecessary processing
                if (originalImage.getWidth() <= JASPER_MAX_WIDTH && 
                    originalImage.getHeight() <= JASPER_MAX_HEIGHT) {
                    scaledImage = originalImage;
                } else {
                    // Use faster Graphics2D scaling instead of Thumbnails library
                    scaledImage = createScaledImage(originalImage, JASPER_MAX_WIDTH, JASPER_MAX_HEIGHT);
                    
                    // Dispose original to free memory immediately
                    originalImage.flush();
                }
                
                results.add(scaledImage);


            } catch (Exception e) {
                // Continue processing other images
            }
        }

        // Explicitly call garbage collection after processing large images
        boolean hasLargeImages = visibleAttachmentsList.stream()
                .anyMatch(attachment -> attachment.getAttachment().length > LARGE_IMAGE_THRESHOLD);
        
        if (hasLargeImages) {
            System.gc();
        }
        
        return results;
    }
    
    private BufferedImage createScaledImage(BufferedImage originalImage, int maxWidth, int maxHeight) {
        // Calculate scaling ratios
        double scaleX = (double) maxWidth / originalImage.getWidth();
        double scaleY = (double) maxHeight / originalImage.getHeight();
        double scale = Math.min(scaleX, scaleY);
        
        int newWidth = (int) (originalImage.getWidth() * scale);
        int newHeight = (int) (originalImage.getHeight() * scale);
        
        // Create scaled image using faster Graphics2D with performance hints
        BufferedImage scaledImage = new BufferedImage(newWidth, newHeight, BufferedImage.TYPE_INT_RGB);
        Graphics2D g2d = scaledImage.createGraphics();
        
        // Set rendering hints for better performance vs quality balance
        g2d.setRenderingHint(RenderingHints.KEY_INTERPOLATION, RenderingHints.VALUE_INTERPOLATION_BILINEAR);
        g2d.setRenderingHint(RenderingHints.KEY_RENDERING, RenderingHints.VALUE_RENDER_SPEED);
        g2d.setRenderingHint(RenderingHints.KEY_COLOR_RENDERING, RenderingHints.VALUE_COLOR_RENDER_SPEED);
        
        g2d.drawImage(originalImage, 0, 0, newWidth, newHeight, null);
        g2d.dispose();
        
        return scaledImage;
    }


    public BigDecimal getWorkOrderStepQty(GWorkOrders workOrder, String stepOrder, String stepOrderSub, String operationCode) {
        GWorkOrderOperationSteps step = null;
        if (!isNull(operationCode) && !isNull(stepOrder) & !isNull(stepOrderSub)) {
            step = workOrderDAO.getGWorkOrderOperationStep(workOrder.getWorkOrder(), operationCode, stepOrder, stepOrderSub,
                    workOrder.getBusinessUnit(), "");
        }
        return (!isNull(step) && !isNull(step.getStepQty())) ? step.getStepQty() : workOrder.getOrderQty();
    }

    public List<String> getSerialsByStep(String workOrder, String operationCode, long stepOrder, long stepOrderSub,
                                         String businessUnit) {
        Long minStepSn = shopFloorDAO.getMinStepSn(workOrder, operationCode, stepOrder, stepOrderSub, businessUnit);
        return gSerialAssignDAO.getSerialListByStep(minStepSn, businessUnit);
    }

    public void saveMultipleSerialOperationStepRelation(List <SerialOperationStepRelationRequestDTO> serialOperationStepRelationList)  throws Exception {

        for (SerialOperationStepRelationRequestDTO serialOperationStepRelation: serialOperationStepRelationList) {
            saveSingleSerialOperationStepRelation(serialOperationStepRelation.getWorkOrder(), serialOperationStepRelation.getOperationCode(),
                    serialOperationStepRelation.getStepOrder(), serialOperationStepRelation.getStepOrderSub(), serialOperationStepRelation.getBusinessUnit(),
                    serialOperationStepRelation.getgSerialAssignPkList());
        }
    }

    public void saveSingleSerialOperationStepRelation(String workOrder, String operationCode,
                                                                                  long stepOrder, long stepOrderSub,
                                                                                  String businessUnit, List<Long> gSerialAssignPkList) throws Exception {
        Date now = dateUtils.getCurrentUTCDate();
        Long minStepSn = shopFloorDAO.getMinStepSn(workOrder, operationCode, stepOrder, stepOrderSub, businessUnit);
        List <GWoOpStepSerialRel> existingWoOpStepSerialRelList = workOrderDAO.getWoOpStepSerialRelList(minStepSn, businessUnit);
        List <GWoOpStepSerialRel> woOpStepSerialRelList = new ArrayList<>();
        for (Long gSerialAssignPk : gSerialAssignPkList) {
            GWoOpStepSerialRel matchStep = existingWoOpStepSerialRelList.stream()
                    .filter(item -> gSerialAssignPk.equals(item.getgSerialAssignPk())).findAny().orElse(null);
            if (matchStep == null) {
                woOpStepSerialRelList.add(setEachSerialOperationStepRelationRecord(minStepSn, businessUnit, "A", now, gSerialAssignPk));
            }
            else {
                if (matchStep.getrStatus().equals("I")) {
                    matchStep.setrStatus("A");
                    woOpStepSerialRelList.add(matchStep);
                }
                existingWoOpStepSerialRelList.get(existingWoOpStepSerialRelList.indexOf(matchStep)).setrStatus("C"); // C for Complete when we want to keep the record active in DB
            }
        }
        for (GWoOpStepSerialRel gWoOpStepSerialRel:existingWoOpStepSerialRelList) {
            if (!gWoOpStepSerialRel.getrStatus().equals("C") && gWoOpStepSerialRel.getrStatus().equals("A")) {
                gWoOpStepSerialRel.setrStatus("I");
                woOpStepSerialRelList.add(gWoOpStepSerialRel);
            }
        }
        workOrderDAO.saveOrUpdateObjects(woOpStepSerialRelList);
    }

    public GWoOpStepSerialRel setEachSerialOperationStepRelationRecord(Long minStepSn, String businessUnit, String rStatus, Date now, Long gSerialAssignPk) {
        GWoOpStepSerialRel newStepRel = new GWoOpStepSerialRel();

        newStepRel.setOpMinStepSn(minStepSn);
        newStepRel.setBusinessUnit(businessUnit);
        newStepRel.setrStatus(rStatus);
        newStepRel.setDateModified(now);
        newStepRel.setWhoModified(userInfo.getLoginId());
        newStepRel.setgSerialAssignPk(gSerialAssignPk);

        return newStepRel;
    }

    public boolean nonconformHasStepInfo(Nonconform nonconform) {
        return !isNull(nonconform.getWorkOrder()) && !isNull(nonconform.getOperationCode()) && !isNull(nonconform.getStepOrder())
                && !isNull(nonconform.getStepOrderSub());
    }

    public void fillWorkOrderTravelerReportAlongWithAttachments(WorkOrderQueryRequestDTO request, ReportResponseDTO response,
                                                                Map<Long, List<Pair<Long, AttachmentResponseDTO>>> stepToAttachmentsMap) throws IOException, SQLException {
        String webAppContextPath = context.getRealPath("");
        String reportTempFolder = webAppContextPath + "WEB-INF" + File.separator + "reports" + File.separator + "workOrderTravelerReport";
        File parentFolder = new File(webAppContextPath + "WEB-INF" + File.separator + "reports");
        String zipFileName = reportService.removeSpecialCharacters(request.getWorkOrder());
        String actualFolderPath = reportTempFolder + File.separator + zipFileName;
        File file = new File(actualFolderPath);

        if (file.mkdirs() && parentFolder.exists() && parentFolder.canWrite()) {
            reportService.writeToOutputStream(actualFolderPath + File.separator + response.getFilename(), response.getAttachment());

            for (Map.Entry<Long, List<Pair<Long, AttachmentResponseDTO>>> stepToAttachments: stepToAttachmentsMap.entrySet()) {
                String insideFolderName = "Step Order " + stepToAttachments.getKey();
                File insideFolder = new File(actualFolderPath + File.separator + insideFolderName);
                if (insideFolder.mkdir()) {
                    List<Pair<Long, AttachmentResponseDTO>> subStepOrderAndAttachmentPairList = stepToAttachments.getValue();
                    subStepOrderAndAttachmentPairList.sort(Comparator.comparing(Pair::getLeft));
                    for (Pair<Long, AttachmentResponseDTO> subStepOrderAndAttachmentPair: subStepOrderAndAttachmentPairList) {
                        AttachmentResponseDTO attach = subStepOrderAndAttachmentPair.getRight();
                        if (!isNull(attach)) {
                            reportService.writeToOutputStream(actualFolderPath + File.separator + insideFolderName +
                                    File.separator + attach.getFilename(), attach.getAttachment());
                        }
                    }
                }
            }
        }

        ZipOutputStream reportZip = new ZipOutputStream(new FileOutputStream(actualFolderPath + ".zip"));
        ReportService.convertToZipIncludingSubFolders(file, reportZip, actualFolderPath);
        reportZip.close();
        File zipFile = new File(actualFolderPath + ".zip");
        byte[] zipByteArr = Files.readAllBytes(zipFile.toPath());
        response.setAttachment(zipByteArr);
        response.setFilename(zipFileName + ".zip");
        if (file.exists()) {
            FileUtils.forceDelete(file);
        }
        if (zipFile.exists()) {
            FileUtils.forceDelete(zipFile);
        }
    }

    public Map<Long, List<Pair<Long, AttachmentResponseDTO>>> getStepToAttachmentsMap(WorkOrderQueryRequestDTO request) throws SQLException {
        Map<Long, List<Pair<Long, AttachmentResponseDTO>>> stepToAttachmentsMap = new HashMap<>();
        List<String> buList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        GWorkOrders workOrder = workOrderDAO.getGWorkOrder(request.getWorkOrder(), buList);
        List<Long> stepSnList = new ArrayList<>();
        if (!isNull(request.getSelectedWorkOrderStepsSnList()) && !request.getSelectedWorkOrderStepsSnList().isEmpty()) {
            stepSnList.addAll(request.getSelectedWorkOrderStepsSnList());
        } else {
            List<GWorkOrderOperationSteps> operationStepsList = workOrderDAO.getWorkOrderOpStepList(request.getWorkOrder(), buList, workOrder.getRouteRev(), false);
            operationStepsList.forEach(operationStep -> stepSnList.add(operationStep.getStepSn()));
        }

        for (Long stepSn: stepSnList) {
            GWorkOrderOperationSteps operationStep = shopFloorDAO.getOperationSteps(stepSn, request.getBusinessUnit());

            // Operation Notes Attachments
            AttachmentRequestDTO attachmentRequestDTO = new AttachmentRequestDTO("G", "A", operationStep.getStepOrderAttachmentGrp(), request.getBusinessUnit());
            List<AttachmentResponseDTO> operationNoteAttachments = attachmentsDAO.getFatAttachmentList(attachmentRequestDTO);
            if (!isNull(operationNoteAttachments) && !operationNoteAttachments.isEmpty()) {
                operationNoteAttachments.forEach(attachment -> {
                    putKeyValueInStepToAttachmentsMap(stepToAttachmentsMap, operationStep.getStepOrder(), operationStep.getStepOrderSub(), attachment);
                });
            }

            SFEInstructionDataRequestDTO instructionDataRequestDTO = prepareInstructionDataRequestDTO(operationStep, workOrder);
            SFEInstructionDataResponseDTO sfeInstructionData = shopFloorService.getInstructionData(instructionDataRequestDTO, null);

            // Viewable Specific Attachments
            if (!isNull(sfeInstructionData.getInstructionData()) && !sfeInstructionData.getInstructionData().isEmpty()) {
                sfeInstructionData.getInstructionData().forEach(item -> {
                    if (item.getAttachmentGrp() != 0) {
                        putKeyValueInStepToAttachmentsMap(stepToAttachmentsMap, operationStep.getStepOrder(), operationStep.getStepOrderSub(), item.getAttatchment());
                    }
                });
            }

            // Non-viewable Specific Attachments
            for (Long attachmentGrp: sfeInstructionData.getNonViewableAttachments()) {
                attachmentRequestDTO = new AttachmentRequestDTO("SN", "A", attachmentGrp, request.getBusinessUnit());
                List<AttachmentResponseDTO> nonViewAbleSpecificAttachments = attachmentsDAO.getFatAttachmentList(attachmentRequestDTO);
                if (!isNull(nonViewAbleSpecificAttachments) && !nonViewAbleSpecificAttachments.isEmpty()) {
                    nonViewAbleSpecificAttachments.forEach(attachment -> {
                        putKeyValueInStepToAttachmentsMap(stepToAttachmentsMap, operationStep.getStepOrder(), operationStep.getStepOrderSub(), attachment);
                    });
                }
            }

            // Add collected custom data attachments for this step
            List<AttachmentRequestDTO> collectedAttachments = reportService.getCollectedCustomDataAttachmentsForStep(operationStep.getStepOrder());
            for (AttachmentRequestDTO attachmentRequest : collectedAttachments) {
                List<AttachmentResponseDTO> attachments = attachmentsDAO.getFatAttachmentList(attachmentRequest);
                attachments.forEach(attachment -> putKeyValueInStepToAttachmentsMap(stepToAttachmentsMap, operationStep.getStepOrder(), operationStep.getStepOrderSub(), attachment));
            }
        }

        // Linked DM
        Iterator<Map.Entry<Long, List<Pair<Long, AttachmentResponseDTO>>>> mapIterator = stepToAttachmentsMap.entrySet().iterator();
        while (mapIterator.hasNext()) {
            Map.Entry<Long, List<Pair<Long, AttachmentResponseDTO>>> stepToAttachments = mapIterator.next();
            Iterator<Pair<Long, AttachmentResponseDTO>> listIterator = stepToAttachments.getValue().iterator();
            while (listIterator.hasNext()) {
                Pair<Long, AttachmentResponseDTO> subStepOrderAndAttachmentPair = listIterator.next();
                AttachmentResponseDTO item = subStepOrderAndAttachmentPair.getRight();
                if (item != null && item.getDmsn() != null && item.getDmsn() > 0) {
                    if (request.isPrintRelatedAttachmentsAndLinkedDm()) {
                        DmDocument doc = dmDocumentDAO.getDmDocument(item.getDmsnBusinessUnit(), item.getDmsn());
                        if (doc.getDmrsn() > 0) {
                            DmRepository rep = dmDocumentDAO.getDmRepository(doc.getBusinessUnit(), doc.getDmrsn());
                            if (rep != null && rep.getDocument() != null) {
                                item.setAttachment(rep.getDocument());
                            }
                        }
                    } else {
                        listIterator.remove();
                    }
                }
            }
            if (isNull(stepToAttachments.getValue()) || stepToAttachments.getValue().isEmpty()) {
                mapIterator.remove();
            }
        }

        return stepToAttachmentsMap;
    }

    private void putKeyValueInStepToAttachmentsMap(Map<Long, List<Pair<Long, AttachmentResponseDTO>>> stepToAttachmentsMap,
                                                   long stepOrder, long stepOrderSub, AttachmentResponseDTO attachment) {
        List<Pair<Long, AttachmentResponseDTO>> subStepOrderAndAttachmentPairList = stepToAttachmentsMap.get(stepOrder);
        if (isNull(subStepOrderAndAttachmentPairList)) {
            stepToAttachmentsMap.put(stepOrder, new ArrayList<>(List.of(new Pair<>(stepOrderSub, attachment))));
        } else {
            stepToAttachmentsMap.get(stepOrder).add(new Pair<>(stepOrderSub, attachment));
        }
    }

    private boolean isWorkOrderClosed(String workOrderStatus) {
        return "CMP".equals(workOrderStatus) || "CLS".equals(workOrderStatus);
    }

    /**
     * Saves operation step and populates SN_CUSTOM_DATA_SUMMARY table.
     * Creates normalized custom data records for pagination queries in shop floor execution.
     *
     * @param gWorkOrderOperationSteps The operation step to save
     * @param isNew Whether this is a new operation step
     */
    public void saveOperationStepWithCustomData(GWorkOrderOperationSteps gWorkOrderOperationSteps, boolean isNew) {
        try {
            // Save the operation step
            workOrderDAO.saveGWorkOrderOperationSteps(gWorkOrderOperationSteps, isNew);

            // Populate custom data summary
            populateCustomDataSummaryForOperationStep(gWorkOrderOperationSteps);

        } catch (Exception e) {
            throw new RuntimeException("Error saving operation step with custom data: " + e.getMessage(), e);
        }
    }

    /**
     * Populates SN_CUSTOM_DATA_SUMMARY table for an already-saved operation step.
     * Use this method when the operation step has already been persisted through a batch operation.
     * Creates normalized custom data records for pagination queries in shop floor execution.
     *
     * @param gWorkOrderOperationSteps The already-saved operation step to populate custom data for
     * @param isNew Whether this is a new operation step (use persist), false if updating (use merge)
     */
    public void populateCustomDataForSavedStep(GWorkOrderOperationSteps gWorkOrderOperationSteps, boolean isNew) {
        try {
            // Populate custom data summary only (step is already saved)
            populateCustomDataSummaryForOperationStep(gWorkOrderOperationSteps);
        } catch (Exception e) {
            throw new RuntimeException("Error populating custom data for saved operation step: " + e.getMessage(), e);
        }
    }

    /**
     * Populates SN_CUSTOM_DATA_SUMMARY table for an operation step.
     * Fetches custom elements using CustomDataCaptureService and processes them in Java.
     *
     * @param gWorkOrderOperationSteps The operation step to populate custom data for
     */
    private void populateCustomDataSummaryForOperationStep(GWorkOrderOperationSteps gWorkOrderOperationSteps) {
        Session session = null;
        Transaction transaction = null;
        try {
            // Get operation history data
            session = sessionFactory.openSession();
            transaction = session.beginTransaction();
            Long gOperationHistPk = gWorkOrderOperationSteps.getGOperationHistPk();
            if (gOperationHistPk == null) {
                return; // No operation history, skip
            }

            // Query G_OPERATION_HIST to get G_OPERATION_PK and REVISION
            String sql = "SELECT G_OPERATION_PK, REVISION FROM G_OPERATION_HIST WHERE G_OPERATION_HIST_PK = :gOperationHistPk";
            Object[] result = (Object[]) session.createNativeQuery(sql)
                    .setParameter("gOperationHistPk", gOperationHistPk)
                    .uniqueResult();

            if (result == null) {
                return; // No operation history found
            }

            Long gOperationPk = ((Number) result[0]).longValue();
            Long revision = ((Number) result[1]).longValue();

            // Create request for CustomDataCaptureService
            CustomElementGetRequestDTO request = new CustomElementGetRequestDTO(
                    gOperationPk,
                    revision,
                    "SN",
                    "",  // screenName not needed
                    gWorkOrderOperationSteps.getStepSn(),
                    gWorkOrderOperationSteps.getBusinessUnit()
            );

            // Fetch custom elements
            CustomElementGetResponseDTO response = customDataCaptureService.getElementsByCustomRecord(session, request);
            if (response == null || response.getElements() == null || response.getElements().isEmpty()) {
                return; // No custom elements configured
            }

            ObjectMapper objectMapper = new ObjectMapper();
            int recordsInserted = 0;

            // Process each element
            for (CustomElementDTO element : response.getElements()) {
                String elementType = element.getElementType();

                // Only process operation-level elements (DATA_CAPTURE_LEVEL = 'O')
                if (!"O".equals(element.getDataCaptureLevel())) {
                    continue;
                }

                // Skip non-data element types
                if ("sectionHeader".equals(elementType) || "textarea".equals(elementType) ||
                        "attachmentbarWithTextarea".equals(elementType) || "spcDataEntry".equals(elementType)) {
                    continue;
                }

                // Handle special element types
                if ("timeControlled".equals(elementType)) {
                    recordsInserted += insertTimeControlledRecords(session, gWorkOrderOperationSteps, element);
                } else if ("timeLapseEvent".equals(elementType)) {
                    recordsInserted += insertTimeLapseEventRecords(session, gWorkOrderOperationSteps);
                } else if ("recordAsset".equals(elementType)) {
                    recordsInserted += insertRecordAssetRecords(session, gWorkOrderOperationSteps, element, objectMapper);
                } else {
                    // Standard element
                    recordsInserted += insertStandardElement(session, gWorkOrderOperationSteps, element);
                }
            }

            System.out.println("Inserted " + recordsInserted + " custom data summary records for operation step SNSN=" +
                    gWorkOrderOperationSteps.getStepSn() + ", BU=" + gWorkOrderOperationSteps.getBusinessUnit());

        } catch (Exception e) {
            System.err.println("Error populating custom data summary for operation step: " + e.getMessage());
            e.printStackTrace();
            // Rollback transaction on error
            if (transaction != null) {
                try {
                    transaction.rollback();
                } catch (Exception rollbackEx) {
                    System.err.println("Error rolling back transaction: " + rollbackEx.getMessage());
                }
            }
            // Don't throw exception - this is not critical for operation step creation
        } finally {
            // Commit transaction if no exceptions occurred
            if (transaction != null && transaction.isActive()) {
                try {
                    transaction.commit();
                } catch (Exception commitEx) {
                    System.err.println("Error committing transaction: " + commitEx.getMessage());
                    commitEx.printStackTrace();
                }
            }
            if (session != null) {
                session.close();
            }
        }
    }

    private int insertStandardElement(Session session, GWorkOrderOperationSteps opStep, CustomElementDTO element) {
        SnCustomDataSummary record = new SnCustomDataSummary();
        record.setBusinessUnit(opStep.getBusinessUnit());
        record.setSnsn(opStep.getStepSn());
        record.setBatchNumber(null);
        record.setElementId(String.valueOf(element.getElementId()));
        record.setDisplayName(element.getLabel());
        record.setElementValue("");

        // Determine data type
        String dataType = "string";
        String elementType = element.getElementType();
        if ("date".equals(elementType)) {
            dataType = "date";
        } else if ("datetime".equals(elementType)) {
            dataType = "datetime";
        } else if ("number".equals(elementType) || "customDataCalculation".equals(elementType)) {
            dataType = "number";
        }
        record.setDataType(dataType);

        workOrderDAO.saveOrUpdateCustomDataSummaryRecord(session, record);
        return 1;
    }

    private int insertTimeControlledRecords(Session session, GWorkOrderOperationSteps opStep, CustomElementDTO element) {
        // TIME_DURATION
        SnCustomDataSummary record1 = new SnCustomDataSummary();
        record1.setBusinessUnit(opStep.getBusinessUnit());
        record1.setSnsn(opStep.getStepSn());
        record1.setBatchNumber(null);
        record1.setElementId("TIME_DURATION");
        record1.setDisplayName("Time Duration");
        record1.setElementValue(element.getLabel());
        record1.setDataType("string");
        workOrderDAO.saveOrUpdateCustomDataSummaryRecord(session, record1);

        // START_TIME
        SnCustomDataSummary record2 = new SnCustomDataSummary();
        record2.setBusinessUnit(opStep.getBusinessUnit());
        record2.setSnsn(opStep.getStepSn());
        record2.setBatchNumber(null);
        record2.setElementId("START_TIME");
        record2.setDisplayName("Start Time");
        record2.setElementValue("");
        record2.setDataType("datetime");
        workOrderDAO.saveOrUpdateCustomDataSummaryRecord(session, record2);

        // END_TIME
        SnCustomDataSummary record3 = new SnCustomDataSummary();
        record3.setBusinessUnit(opStep.getBusinessUnit());
        record3.setSnsn(opStep.getStepSn());
        record3.setBatchNumber(null);
        record3.setElementId("END_TIME");
        record3.setDisplayName("End Time");
        record3.setElementValue("");
        record3.setDataType("datetime");
        workOrderDAO.saveOrUpdateCustomDataSummaryRecord(session, record3);

        // DURATION - extract from element attributes JSON
        String durationValue = extractDurationFromElement(element);
        SnCustomDataSummary record4 = new SnCustomDataSummary();
        record4.setBusinessUnit(opStep.getBusinessUnit());
        record4.setSnsn(opStep.getStepSn());
        record4.setBatchNumber(null);
        record4.setElementId("DURATION");
        record4.setDisplayName("Duration");
        record4.setElementValue(durationValue != null ? durationValue : "");
        record4.setDataType("number");
        workOrderDAO.saveOrUpdateCustomDataSummaryRecord(session, record4);

        return 4;
    }

    /**
     * Extracts the duration value from a timeControlled element's attributes JSON.
     *
     * @param element The custom element DTO
     * @return The duration value as a string, or null if not found
     */
    private String extractDurationFromElement(CustomElementDTO element) {
        try {
            String attributes = element.getAttributes();
            if (attributes != null && !attributes.trim().isEmpty()) {
                ObjectMapper objectMapper = new ObjectMapper();
                JsonNode attributesNode = objectMapper.readTree(attributes);
                if (attributesNode.has("duration")) {
                    JsonNode durationNode = attributesNode.get("duration");
                    return durationNode.isNull() ? null : durationNode.asText();
                }
            }
        } catch (Exception e) {
            System.err.println("Error extracting duration from element attributes: " + e.getMessage());
        }
        return null;
    }

    private int insertTimeLapseEventRecords(Session session, GWorkOrderOperationSteps opStep) {
        // TIME_LAPSE_WARNING
        SnCustomDataSummary record1 = new SnCustomDataSummary();
        record1.setBusinessUnit(opStep.getBusinessUnit());
        record1.setSnsn(opStep.getStepSn());
        record1.setBatchNumber(null);
        record1.setElementId("TIME_LAPSE_WARNING");
        record1.setDisplayName("Time Lapse Warning");
        record1.setElementValue("");
        record1.setDataType("string");
        workOrderDAO.saveOrUpdateCustomDataSummaryRecord(session, record1);

        // TIME_LAPSE_EXPIRATION_DATE
        SnCustomDataSummary record2 = new SnCustomDataSummary();
        record2.setBusinessUnit(opStep.getBusinessUnit());
        record2.setSnsn(opStep.getStepSn());
        record2.setBatchNumber(null);
        record2.setElementId("TIME_LAPSE_EXPIRATION_DATE");
        record2.setDisplayName("Time Lapse Expiration Date");
        record2.setElementValue("");
        record2.setDataType("datetime");
        workOrderDAO.saveOrUpdateCustomDataSummaryRecord(session, record2);

        return 2;
    }

    private int insertRecordAssetRecords(Session session, GWorkOrderOperationSteps opStep, CustomElementDTO element, ObjectMapper objectMapper) {
        try {
            String attributes = element.getAttributes();
            if (attributes == null || attributes.trim().isEmpty()) {
                // No attributes, insert standard record
                return insertRecordAssetUndefined(session, opStep, element);
            }

            JsonNode attributesNode = objectMapper.readTree(attributes);
            JsonNode assetInputTypeNode = attributesNode.get("assetInputType");
            String assetInputType = (assetInputTypeNode != null) ? assetInputTypeNode.asText() : "undefined";

            if ("undefined".equals(assetInputType) || assetInputTypeNode == null) {
                return insertRecordAssetUndefined(session, opStep, element);
            } else if ("assetNumber".equals(assetInputType) || "assetFamily".equals(assetInputType)) {
                return insertRecordAssetGrouped(session, opStep, element, attributesNode, assetInputType);
            } else {
                return insertRecordAssetUndefined(session, opStep, element);
            }

        } catch (Exception e) {
            System.err.println("Error processing recordAsset element: " + e.getMessage());
            return 0;
        }
    }

    private int insertRecordAssetUndefined(Session session, GWorkOrderOperationSteps opStep, CustomElementDTO element) {
        SnCustomDataSummary record = new SnCustomDataSummary();
        record.setBusinessUnit(opStep.getBusinessUnit());
        record.setSnsn(opStep.getStepSn());
        record.setBatchNumber(null);
        record.setElementId(String.valueOf(element.getElementId()));
        record.setDisplayName(element.getLabel());
        record.setElementValue("");
        record.setDataType("string");
        workOrderDAO.saveOrUpdateCustomDataSummaryRecord(session, record);
        return 1;
    }

    private int insertRecordAssetGrouped(Session session, GWorkOrderOperationSteps opStep, CustomElementDTO element,
                                         JsonNode attributesNode, String assetInputType) {
        try {
            JsonNode groupsNode = attributesNode.get("recordAssetGroupsGrid");
            if (groupsNode == null || !groupsNode.isArray()) {
                return 0;
            }

            // Collect distinct groupName values
            java.util.Set<String> distinctGroupNames = new java.util.LinkedHashSet<>();
            for (JsonNode groupNode : groupsNode) {
                JsonNode groupNameNode = groupNode.get("groupName");
                if (groupNameNode != null) {
                    distinctGroupNames.add(groupNameNode.asText());
                }
            }

            // Insert one record per distinct groupName
            int count = 0;
            for (String groupName : distinctGroupNames) {
                String elementId = element.getElementId() + "_" + groupName.replace(" ", "_");
                String displayName;
                if ("assetNumber".equals(assetInputType)) {
                    displayName = "Record Asset Number \"" + groupName + "\" When Used";
                } else {
                    displayName = "Record Asset From Asset Family \"" + groupName + "\" When Used";
                }

                SnCustomDataSummary record = new SnCustomDataSummary();
                record.setBusinessUnit(opStep.getBusinessUnit());
                record.setSnsn(opStep.getStepSn());
                record.setBatchNumber(null);
                record.setElementId(elementId);
                record.setDisplayName(displayName);
                record.setElementValue("");
                record.setDataType("string");
                workOrderDAO.saveOrUpdateCustomDataSummaryRecord(session, record);
                count++;
            }
            return count;

        } catch (Exception e) {
            System.err.println("Error processing recordAsset grouped elements: " + e.getMessage());
            return 0;
        }
    }
}
