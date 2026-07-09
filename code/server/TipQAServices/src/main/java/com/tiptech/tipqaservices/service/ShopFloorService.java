// LINT_TAG 351B998969707E354D6B85E1AA9F073855B71C1BB464519616A5CB164B0D2924
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.node.ArrayNode;
import com.fasterxml.jackson.databind.node.ObjectNode;
import com.tiptech.tipqadatamodel.dao.*;
import com.tiptech.tipqadatamodel.domain.*;
import com.tiptech.tipqadatamodel.dto.AcSecurityGroupDTO;
import com.tiptech.tipqadatamodel.dto.ActionItemSaveUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.ActionItemSaveUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.AdditionalParamsToFetchInstruction;
import com.tiptech.tipqadatamodel.dto.AgentLogDTO;
import com.tiptech.tipqadatamodel.dto.AssignedSerialNumberForWorkOrderDTO;
import com.tiptech.tipqadatamodel.dto.AssignedSerialNumberForWorkOrderResponseDTO;
import com.tiptech.tipqadatamodel.dto.AttachmentRequestDTO;
import com.tiptech.tipqadatamodel.dto.AttachmentResponseDTO;
import com.tiptech.tipqadatamodel.dto.AttachmentUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.CustomDataFieldDTO;
import com.tiptech.tipqadatamodel.dto.CustomElementDTO;
import com.tiptech.tipqadatamodel.dto.DataSegmentExportDTO;
import com.tiptech.tipqadatamodel.dto.DataSegmentTypeReportDTO;
import com.tiptech.tipqadatamodel.dto.ElementSpecificDataDTO;
import com.tiptech.tipqadatamodel.dto.ExternalClockDataRequestDTO;
import com.tiptech.tipqadatamodel.dto.ExternalClockDataResponseDTO;
import com.tiptech.tipqadatamodel.dto.ExternalClockedInDataRequestDTO;
import com.tiptech.tipqadatamodel.dto.FindFormRouteCodeRequestDTO;
import com.tiptech.tipqadatamodel.dto.GLotTransactMaterialGridDataDTO;
import com.tiptech.tipqadatamodel.dto.GSerialAssignDTO;
import com.tiptech.tipqadatamodel.dto.GetAllOpenGroupsResponseDTO;
import com.tiptech.tipqadatamodel.dto.GetCustomElementsFromBothOpAndSpecInstResponseDTO;
import com.tiptech.tipqadatamodel.dto.GetOpStepsInfoListForGroupCreationRequestDTO;
import com.tiptech.tipqadatamodel.dto.GetOpStepsInfoListForGroupCreationResponseDTO;
import com.tiptech.tipqadatamodel.dto.GetSfeBatchRecordsResponseDTO;
import com.tiptech.tipqadatamodel.dto.GetSfeMultipleOperarionClockWarningDataResponseDTO;
import com.tiptech.tipqadatamodel.dto.GetSpecInstOperationInfoRequestDTO;
import com.tiptech.tipqadatamodel.dto.GetSpecInstOperationInfoResponseDTO;
import com.tiptech.tipqadatamodel.dto.IPInspectRecord;
import com.tiptech.tipqadatamodel.dto.LabelValuePairDTO;
import com.tiptech.tipqadatamodel.dto.LowerLevelResponseDTO;
import com.tiptech.tipqadatamodel.dto.ManufacturingPlanDTO;
import com.tiptech.tipqadatamodel.dto.MatAllocCureValidationForWoResponseDTO;
import com.tiptech.tipqadatamodel.dto.MaterialAllocationDTO;
import com.tiptech.tipqadatamodel.dto.MemoTextForReportDTO;
import com.tiptech.tipqadatamodel.dto.OpCodeSpecificSerializedGroupCreateInfoDTO;
import com.tiptech.tipqadatamodel.dto.OpenWOWaitingOperationRoutingRecordAndRouteCodeTemplateRequestDTO;
import com.tiptech.tipqadatamodel.dto.OpenWOWaitingOperationRoutingRecordResponseDTO;
import com.tiptech.tipqadatamodel.dto.OpenWOWithWaitingOperationRoutingRecordsUpdateDTO;
import com.tiptech.tipqadatamodel.dto.OperationCustomElement;
import com.tiptech.tipqadatamodel.dto.OperationStepBatchDTO;
import com.tiptech.tipqadatamodel.dto.OperationTimeLapseBatchDataDTO;
import com.tiptech.tipqadatamodel.dto.ParameterizedFilter;
import com.tiptech.tipqadatamodel.dto.QueryOptionsDTO;
import com.tiptech.tipqadatamodel.dto.QueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.RadioOptionsSubReportDTO;
import com.tiptech.tipqadatamodel.dto.RadioSelectTypeDTO;
import com.tiptech.tipqadatamodel.dto.ReverseOpStatusResponseDTO;
import com.tiptech.tipqadatamodel.dto.RouteCodeTemplateListUpdateDTO;
import com.tiptech.tipqadatamodel.dto.RouteCodeTemplateResponseDTO;
import com.tiptech.tipqadatamodel.dto.RoutingDataRequestDTO;
import com.tiptech.tipqadatamodel.dto.SFEClockAPIRequestDTO;
import com.tiptech.tipqadatamodel.dto.SFEClockOnValidationsRequestDTO;
import com.tiptech.tipqadatamodel.dto.SFEClockRequestDTO;
import com.tiptech.tipqadatamodel.dto.SFEClockResponseDTO;
import com.tiptech.tipqadatamodel.dto.SFEClockStateForMultipleStepRequestDTO;
import com.tiptech.tipqadatamodel.dto.SFEInstructionConcatenatedDTO;
import com.tiptech.tipqadatamodel.dto.SFEInstructionDTO;
import com.tiptech.tipqadatamodel.dto.SFEInstructionDataApiRequestDTO;
import com.tiptech.tipqadatamodel.dto.SFEInstructionDataRequestDTO;
import com.tiptech.tipqadatamodel.dto.SFELowerLevelTransactMaterialGridDataRequestDTO;
import com.tiptech.tipqadatamodel.dto.SFELowerLevelTransactMaterialGridDataResponseDTO;
import com.tiptech.tipqadatamodel.dto.SFEOperationNotesRequestDTO;
import com.tiptech.tipqadatamodel.dto.SFEOperationNotesResponseDTO;
import com.tiptech.tipqadatamodel.dto.SFEToolUsageDTO;
import com.tiptech.tipqadatamodel.dto.SFEToolUsageRequestDTO;
import com.tiptech.tipqadatamodel.dto.SFEToolUsageResponseDTO;
import com.tiptech.tipqadatamodel.dto.SFEToolUsageSaveResponseDTO;
import com.tiptech.tipqadatamodel.dto.SFETraceableItemDTO;
import com.tiptech.tipqadatamodel.dto.SFEUpdateOperationNotesRequestDTO;
import com.tiptech.tipqadatamodel.dto.SFEWitnessTransSaveRequestDTO;
import com.tiptech.tipqadatamodel.dto.SFEWorkOrderDTO;
import com.tiptech.tipqadatamodel.dto.SaveClockOffRequestDTO;
import com.tiptech.tipqadatamodel.dto.SaveDataClockOnClockOffRequestDTO;
import com.tiptech.tipqadatamodel.dto.SerialNumberByStepRequestDTO;
import com.tiptech.tipqadatamodel.dto.SaveMultipleDataClockOnClockOffRequestDTO;
import com.tiptech.tipqadatamodel.dto.SfeBatchRecordsDTO;
import com.tiptech.tipqadatamodel.dto.SfeBatchWithSerialRelationDTO;
import com.tiptech.tipqadatamodel.dto.SfeClockApiDTO;
import com.tiptech.tipqadatamodel.dto.SfeClockRetDTO;
import com.tiptech.tipqadatamodel.dto.SfeClockSubDTO;
import com.tiptech.tipqadatamodel.dto.SfeGroupCreateDTO;
import com.tiptech.tipqadatamodel.dto.SfeProductIdentDTO;
import com.tiptech.tipqadatamodel.dto.SfeProductIdentRequestDTO;
import com.tiptech.tipqadatamodel.dto.SfeWoOpStepNotificationDTO;
import com.tiptech.tipqadatamodel.dto.SnSetupDTO;
import com.tiptech.tipqadatamodel.dto.SnToolUsageListDTO;
import com.tiptech.tipqadatamodel.dto.SnTransHistParamsFromSfeDTO;
import com.tiptech.tipqadatamodel.dto.SnTransHistReponseDTO;
import com.tiptech.tipqadatamodel.dto.SnTransSnDTO;
import com.tiptech.tipqadatamodel.dto.SnTransactMaterialGridDataDTO;
import com.tiptech.tipqadatamodel.dto.SnTransactionsDTO;
import com.tiptech.tipqadatamodel.dto.SnTransactionsRequestDTO;
import com.tiptech.tipqadatamodel.dto.SnUpperLevelDTO;
import com.tiptech.tipqadatamodel.dto.SpecificInstructionQueryResponseDTO;
import com.tiptech.tipqadatamodel.dto.TCMAllocationStatusDTO;
import com.tiptech.tipqadatamodel.dto.TCMAllocationStatusListResponseDTO;
import com.tiptech.tipqadatamodel.dto.TestInspectDTO;
import com.tiptech.tipqadatamodel.dto.TextBoxAndAttachmentTypeDTO;
import com.tiptech.tipqadatamodel.dto.CheckboxAndSectionHeaderTypeDTO;
import com.tiptech.tipqadatamodel.dto.CustomDataCalculationTypeDTO;
import com.tiptech.tipqadatamodel.dto.SpcDataEntryTypeDTO;
import com.tiptech.tipqadatamodel.dto.TimeDurationTypeDTO;
import com.tiptech.tipqadatamodel.dto.TimeLapseEventTypeDTO;
import com.tiptech.tipqadatamodel.dto.TimeLapseBatchSelectListRecordDTO;
import com.tiptech.tipqadatamodel.dto.UidDTO;
import com.tiptech.tipqadatamodel.dto.UpdateGWorkOrdersPickListRequestDTO;
import com.tiptech.tipqadatamodel.dto.UpdateLotTransactionRecordRequestDTO;
import com.tiptech.tipqadatamodel.dto.UpdateSnTransactionRecordRequestDTO;
import com.tiptech.tipqadatamodel.dto.UpdateWorkOrderOperationStepsRequestDTO;
import com.tiptech.tipqadatamodel.dto.WoOpStepResultDTO;
import com.tiptech.tipqadatamodel.dto.WoPickListTransactMaterialGridDataDTO;
import com.tiptech.tipqadatamodel.dto.WorkInstructionListRequestDTO;
import com.tiptech.tipqadatamodel.dto.WorkOrderCompleteRequest;
import com.tiptech.tipqadatamodel.dto.WorkOrderCompleteResponse;
import com.tiptech.tipqadatamodel.dto.WorkOrderOperationRequestDTO;
import com.tiptech.tipqadatamodel.dto.WorkOrderOperationStepBatchDTO;
import com.tiptech.tipqadatamodel.dto.WorkOrderOperationsListResponseDTO;
import com.tiptech.tipqadatamodel.dto.WorkOrderOperationsResponseDTO;
import com.tiptech.tipqadatamodel.dto.WorkOrderRequestDTO;
import com.tiptech.tipqadatamodel.dto.WorkOrderResponseDTO;
import com.tiptech.tipqadatamodel.dto.pwAdminRequestDTO;
import com.tiptech.tipqadatamodel.dto.sfePwAdminResponseDTO;
import com.tiptech.tipqadatamodel.dto.snSetupResponseDTO;
import com.tiptech.tipqadatamodel.enums.UpdateKind;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.ConnectionStats;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.JsonHelper;
import com.tiptech.tipqadatamodel.util.Pair;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqadatamodel.util.PropertyUtil;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqadatamodel.util.TipUtils;
import com.tiptech.tipqaservices.dto.*;
import com.tiptech.tipqaservices.dto .TimeLapseOperationDataRowDTO;
import com.tiptech.tipqaservices.dto.TimeLapseWarningDataRequestDTO;
import com.tiptech.tipqaservices.dto.TimeLapseWarningDataResponseDTO;
import com.tiptech.tipqaservices.dto.ValidateAllRecordAssetElementDataRequestDTO;
import com.tiptech.tipqaservices.dto.WitnessCompletionResponseDTO;
import com.tiptech.tipqaservices.dto.WoOperationStepCompletionQtyUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.WoOperationStepCompletionQtyUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.WoOperationStepUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.WorkInstructionListResponseDTO;
import com.tiptech.tipqaservices.dto.WorkOrderSnOperationsDTO;
import com.tiptech.tipqaservices.dto.WorkOrderSnOperationsListRequestDTO;
import com.tiptech.tipqaservices.dto.WorkOrderSnOperationsListResponseDTO;
import com.tiptech.tipqaservices.dto.WorkinstructionListForWorkOrderRequestDTO;
import com.tiptech.tipqaservices.service.featureflag.FeatureFlagKeys;
import com.tiptech.tipqaservices.service.featureflag.FeatureFlagService;
import com.tiptech.tipqaservices.enums.ToolUpdateType;
import com.tiptech.tipqaservices.enums.ValidationType;
import com.tiptech.tipqaservices.util.TimeZoneConvertService;
import net.sf.jasperreports.engine.JRException;
import net.sf.jasperreports.engine.JasperFillManager;
import net.sf.jasperreports.engine.JasperPrint;
import net.sf.jasperreports.engine.data.JRBeanCollectionDataSource;
import org.apache.commons.collections4.CollectionUtils;
import org.apache.commons.io.FileUtils;
import org.apache.commons.lang3.time.DateUtils;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.apache.logging.log4j.util.Strings;
import org.apache.maven.shared.utils.StringUtils;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import jakarta.servlet.ServletContext;

import java.io.BufferedReader;
import java.io.File;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.InputStreamReader;
import java.io.OutputStream;
import java.math.BigDecimal;
import java.net.HttpURLConnection;
import java.net.SocketTimeoutException;
import java.net.URL;
import java.nio.file.Files;
import java.sql.Clob;
import java.sql.SQLException;
import java.text.DateFormat;
import java.text.ParseException;
import java.text.SimpleDateFormat;
import java.time.Duration;
import java.time.LocalDateTime;
import java.time.temporal.ChronoUnit;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Calendar;
import java.util.Collections;
import java.util.Date;
import java.util.HashMap;
import java.util.HashSet;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.Optional;
import java.util.Scanner;
import java.util.Set;
import java.util.TimeZone;
import java.util.concurrent.TimeUnit;
import java.util.stream.Collectors;
import java.util.stream.IntStream;
import java.util.zip.ZipOutputStream;

import static com.tiptech.tipqadatamodel.util.ListUtils.isListNullOrEmpty;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import static com.tiptech.tipqaservices.util.DebugUtility.objToString;
import static java.util.Objects.isNull;
import static com.tiptech.tipqadatamodel.util.PropertyHelper.copyProperties;

//import com.tiptech.tipqaservices.dto.CustomElementGetSaveDataRequestDTO;

/**
 *
 * @author Paul
 */
@Service( value = "ShopFloorService" )
@Scope( "singleton" )
public class ShopFloorService {

    final static Logger logger = LogManager.getLogger( ShopFloorService.class );

    @Autowired
    private AttachmentsService attachmentsService;

    @Autowired
    private FeatureFlagService featureFlagService;

    @Autowired
    private BusinessUnitDAO businessUnitDAO;

    @Autowired
    private BusinessUnitService businessUnitService;

    @Autowired
    private CustomerDAO customerDAO;

    @Autowired
    private com.tiptech.tipqadatamodel.util.DateUtils dateUtils;

    @Autowired
    private ExportLicenseService exportLicenseSvc;

    @Autowired
    private GRouteCodeDAO routeCodeDAO;

    @Autowired
    private GSerialAssignDAO gSerialAssignDAO;

    @Autowired
    private GSetupDAO gSetupDAO;

    @Autowired
    private InspectionDAO inspectionDAO;

    @Autowired
    private ItemDAO itemDAO;

    @Autowired
    private MemoService memoService;

    @Autowired
    private NonconformanceListDAO nonconformanceListDAO;

    @Autowired
    private OperationDAO operationDAO;

    @Autowired
    private QueryService queryService;

    @Autowired
    private SecurityDAO securityDAO;

    @Autowired
    private UserDAO userDAO;

    @Autowired
    private SerialNumberRangeService serialNumberRangeService;

    @Autowired
    private SerialService serialService;

    @Autowired
    private SessionFactory sessionFactory;

    @Autowired
    private SFEToolUsageDAO sfeToolUsageDAO;

    @Autowired
    private SfeClockDAO sfeClockDAO;

    @Autowired
    private ShopFloorDAO shopFloorDAO;

    @Autowired
    private SnProcDAO snProcDAO;

    @Autowired
    private SnSetupDAO snSetUpDAO;

    @Autowired
    private ToolUsageService toolUsageService;

    @Autowired
    private UserInfo userInfo;

    @Autowired
    private UserService userService;

    @Autowired
    private UtilDAO utilDAO;

    @Autowired
    private WOStatusDAO woStatusDAO;

    @Autowired
    private WorkOrderDAO workOrderDAO;

    @Autowired
    private CustomDataCaptureService customDataCaptureService;

    @Autowired
    private CustomElementDAO customElementDao;

    @Autowired
    private WorkOrderOperationStepsDAO workOrderOperationStepsDAO;

    @Autowired
    private GRouteOperationStepsDAO gRouteOperationStepsDAO;

    @Autowired
    private RoutingCodeService routingCodeService;

    @Autowired
    private ManufacturingPlanDAO manufacturingPlanDAO;

    @Autowired
    private ManufacturingPlanService manufacturingPlanService;

    @Autowired
    private ValidationService validationService;

    @Autowired
    private TraceableConfigurationListService traceableConfigurationListService;

    @Autowired
    private AccessControlDAO accessControlDAO;

    @Autowired
    private NotificationTemplateService notificationTemplateService;

    @Autowired
    private TemperatureControlledMaterialDAO temperatureControlledMaterialDAO;

    @Autowired
    private StgWoPickListDAO stgWoPickListDAO;

    @Autowired
    private WorkOrderService workOrderService;

    @Autowired
    private InterfaceDAO interfaceDAO;

    @Autowired
    private GtMasterDAO gtMasterDAO;

    @Autowired
    private GtPreventMaintenanceDAO gtPreventMaintenanceDAO;

    @Autowired
    private SnSpecInstReviewHistDAO snSpecInstReviewHistDAO;

    @Autowired
    private TcmInventoryDAO tcmInventoryDAO;

    @Autowired
    private TCMInventoryMasterService tcmInventoryMasterService;

    @Autowired
    private GProjectTaskDAO gProjectTaskDAO;

    @Autowired
    private AccessService accessService;

    @Autowired
    private SecurityGroupService securityGroupService;

    @Autowired
    private NonconformanceListService nonconformanceListService;

    @Autowired
    private TestInspectListDAO testInspectListDAO;

    @Autowired
    private OperationCodeService operationCodeService;

    @Autowired
    private ServletContext context;

    @Autowired
    private ReportService reportService;

    @Autowired
    private SnSpecInstDAO snSpecInstDAO;

    @Autowired
    private ToolDAO toolDAO;

    @Autowired
    private SpecInstructionService specInstructionService;

    @Autowired
    private UtilService utilService;

    @Autowired
    private RiTransactDAO riTransactDAO;

    @Autowired
    private RiRecordDAO riRecordDAO;

    @Autowired
    private InterfaceService interfaceService;

    @Autowired
    private TimeZoneConvertService timeZoneConvertService;

    @Autowired
    private AgentLog agentLog;

    @Autowired
    private DashboardService dashboardService;

    @Autowired
    private TCMAllocationStatusDAO TCMAllocationStatusDAO;

    @Autowired
    private MemosDAO memosDAO;

    @Autowired
    private AttachmentsDAO attachmentsDAO;

    @Autowired
    private PaginationUtilDAO paginationUtilDAO;

    public SFEWorkOrderListResponseDTO getWorkOrderList ( QueryRequestDTO req ) throws Throwable {

        List<String> buList = new ArrayList<>();
        buList.add( userInfo.getBusinessUnit() );
        if (userInfo.getMasterBusinessUnit() != null) {
            buList.add(userInfo.getMasterBusinessUnit());
        }

        QueryOptionsDTO qOptions = null;
        if (!req.getIsFromDashboard()) {
            qOptions = queryService.processQuery(req.getQueryType(), req.getConditions());
        }

        SFEWorkOrderListResponseDTO response = new SFEWorkOrderListResponseDTO();
        if (req.isShowRouteOperations() || "T".equals(req.getShowGroupOp())) {
            fetchAndEnrichPaginatedWorkOrderOperations(req, qOptions, response);
        } else {
            List<SFEWorkOrderDTO> result = shopFloorDAO.getPaginatedSfeWorkOrders(req, qOptions, buList,
                    userInfo.getLoginId(), userInfo.getRestrictCustomer());
            response.setList(result);
            response.setWorkOrderBatchs(new ArrayList<>());
        }

        long total = !response.getList().isEmpty() ? response.getList().get(0).getTotalCount() : 0;
        response.setTotalCount(total);

        if (!response.getList().isEmpty()) {
            List<String> workOrderList = response.getList().stream().map(SFEWorkOrderDTO::getWorkOrder).distinct().toList();
            response.setSfeMaterialAllocationList(tcmInventoryDAO.getSfeMaterialAllocationList(workOrderList, userInfo.getBusinessUnit(), buList));
        }
        return response;
    }

    public SFEWorkOrderListResponseDTO getBatchInformationForWorkOrders(BatchInformationForWorkOrdersRequestDTO req) {
        List<String> buList = new ArrayList<>();
        buList.add( userInfo.getBusinessUnit() );
        if ( userInfo.getMasterBusinessUnit() != null ) {
            buList.add( userInfo.getMasterBusinessUnit() );
        }
        SFEWorkOrderListResponseDTO response = new SFEWorkOrderListResponseDTO();
        List<SFEWorkOrderDTO> workOrders = req.getWorkOrders();
        List<WorkOrderOperationStepBatchDTO> woBatchRecords = new ArrayList<>();
        if (!isNull(workOrders) && workOrders.size() > 0) {
            logger.debug("getBatchInformationForWorkOrders: Login = " + userInfo.getLoginId() + " Record Count = " + workOrders.size());
        }
        for(SFEWorkOrderDTO workOrderData : workOrders) {
            List<WorkOrderOperationsResponseDTO> operationListByWo = workOrderDAO.getWorkOrderOperationsItems(
                    workOrderData.getWorkOrder(), userInfo.getBusinessUnit(), buList, workOrderData.getAuditTrailRevision(), false, 0, req.getShowGroupOp());
            WorkOrderOperationStepBatchDTO woBatchDto = new WorkOrderOperationStepBatchDTO();
            woBatchDto.setWorkOrder(workOrderData.getWorkOrder());
            woBatchDto.setBusinessUnit(isNullorEmpty(workOrderData.getBusinessUnit()) ? userInfo.getBusinessUnit() : workOrderData.getBusinessUnit());
            List<OperationStepBatchDTO> operationBatches = new ArrayList<>();
            operationListByWo.parallelStream().forEach( operationData -> {
            //for(WorkOrderOperationsResponseDTO operationData : operationListByWo) {
                List<SfeWorkOrderGroups> groupInfo = shopFloorDAO.getWorkOrderGroupBySnsnAndBu(operationData.getMinStepSn(), operationData.getBusinessUnit());
                if(groupInfo != null && groupInfo.size() > 0)  {
                    for(SfeWorkOrderGroups group : groupInfo) {
                        OperationStepBatchDTO groupDto = new OperationStepBatchDTO();
                        BeanUtils.copyProperties(group, groupDto);
                        BeanUtils.copyProperties(workOrderData, groupDto);
                        BeanUtils.copyProperties(operationData, groupDto);
                        groupDto.setgOperationPk(operationData.getGOperationPk());
                        if(group.getBatchNumber() != null) {
                            SfeBatchRecords opBatchRecord = shopFloorDAO.getBatchRecordBySnsnAndBatchNumber(group.getSnsn(), group.getBatchNumber(), group.getBusinessUnit());
                            if(opBatchRecord != null)  {
                                BeanUtils.copyProperties(opBatchRecord, groupDto);
                                groupDto.setBatchRevision(opBatchRecord.getRevision());
                                List<SfeBatchToSerialNums> serialNumsPerBatch = shopFloorDAO.getSerialNumbersListPerBatch(opBatchRecord.getSfeBatchRecordsPk());
                                groupDto.setSerialNumbersAssociatedToBatch(serialNumsPerBatch);
                            }
                        }
                        operationBatches.add(groupDto);
                    }
                }
            });
            woBatchDto.setBatchesUnderWo(operationBatches);
            //Populating all the batches associated with this work order
            woBatchRecords.add(woBatchDto);
        }
        response.setWorkOrderBatchs(woBatchRecords);
        return response;
    }

    void fetchAndEnrichPaginatedWorkOrderOperations(QueryRequestDTO req, QueryOptionsDTO qOptions,
                                                            SFEWorkOrderListResponseDTO response) throws SQLException {
        Map<String, CustomDataFieldDTO> customDataFields = new LinkedHashMap<>();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(userInfo.getBusinessUnit());

        // Register custom columns from client request before executing pagination query
        registerCustomDataColumns(req.getCustomDataFields());

        // Get paginated work order operation list
        List<SFEWorkOrderDTO> operationList = shopFloorDAO.getPaginatedSfeWorkOrderOperations(
                req, qOptions, businessUnitList, userInfo.getLoginId(), userInfo.getRestrictCustomer());

        // Build work order batch records with group information
        response.setWorkOrderBatchs(buildWorkOrderBatchRecords(operationList));

        // Build map to check if operation steps have any data segments under specific instructions
        HashSet<String> workOrderOperationList = operationList.stream()
                .map(op -> op.getWorkOrder() + "@" + op.getOperationCode())
                .collect(Collectors.toCollection(HashSet::new));
        Map<String, Boolean> workOrderOperationMap = new HashMap<>();
        workOrderService.specInstByWorkOrderAndOperation(workOrderOperationList, businessUnitList, workOrderOperationMap);
        List<CustomElementDTO> timeLapseEventElements = new ArrayList<>();

        Set<String> processedOpConfigs = new HashSet<>();
        for (SFEWorkOrderDTO op : operationList) {
            if (!"T".equals(op.getDataCapture())) continue;
            if (!processedOpConfigs.add(op.getGOperationPk() + "_" + op.getOpcodeRevision())) continue;
            try {
                CustomElementGetRequestDTO elementsRequest = new CustomElementGetRequestDTO(
                        op.getGOperationPk(), op.getOpcodeRevision(),
                        "SN", "", op.getStepSn(), op.getBusinessUnit());
                CustomElementGetResponseDTO elemResponse = customDataCaptureService.getElementsByCustomRecord(elementsRequest);

                if (elemResponse != null && elemResponse.getElements() != null) {
                    for (CustomElementDTO element : elemResponse.getElements()) {
                        if ("O".equals(element.getDataCaptureLevel())) {
                            if ("timeControlled".equals(element.getElementType())) {
                                if (!customDataFields.containsKey("timeDuration")) {
                                    customDataFields.put("timeDuration",   new CustomDataFieldDTO("timeDuration",   "Time Duration",  "string"));
                                    customDataFields.put("startTime",      new CustomDataFieldDTO("startTime",      "Start Time",     "string"));
                                    customDataFields.put("endTime",        new CustomDataFieldDTO("endTime",        "End Time",       "string"));
                                    customDataFields.put("elapsedTime",    new CustomDataFieldDTO("elapsedTime",    "Elapsed Time",   "number"));
                                    customDataFields.put("remainingTime",  new CustomDataFieldDTO("remainingTime",  "Remaining Time", "number"));
                                }
                            } else if ("timeLapseEvent".equals(element.getElementType())) {
                                if (!customDataFields.containsKey("timeLapseExpirationDate")) {
                                    customDataFields.put("timeLapseExpirationDate", new CustomDataFieldDTO("timeLapseExpirationDate", "Time Lapse Expiration Date", "string"));
                                    customDataFields.put("timeLapseWarning",         new CustomDataFieldDTO("timeLapseWarning",         "Time Lapse Warning",          "string"));
                                }
                                timeLapseEventElements.add(element);
                            } else if ("recordAsset".equals(element.getElementType())) {
                                prepopulateRecordAssetColumns(element, customDataFields);
                            } else if (!"customDataCalculation".equals(element.getElementType())) {
                                String elementId = String.valueOf(element.getElementId());
                                customDataFields.put(elementId, new CustomDataFieldDTO(elementId, element.getLabel(), "string"));
                            }
                        }
                    }
                }
            } catch (Exception e) {
                logger.error("Error fetching custom element definitions for op {}", op.getDynamicKey(), e);
            }
        }

        // Fetch all custom data for all operations in a single batch query
        Map<String, List<SnCustomDataSummary>> customDataByDynamicKey = fetchCustomDataInBatch(operationList);

        // Populate custom data
        for(SFEWorkOrderDTO row : operationList) {
            String workOrderOp = row.getWorkOrder() + "@" + row.getOperationCode();
            // The dataCapture property is already being set using G_UI_CUSTOM_RECORDS.ENABLE_CUSTOM_DATA_CAPTURE from the main query.
            if (Boolean.TRUE.equals(workOrderOperationMap.get(workOrderOp))) {
//                TODO: integrate it in the main query
                row.setDataCapture("T");
            }

            // Populate custom data segments from normalized custom data and calculate time duration fields
            List<SnCustomDataSummary> customDataRows = customDataByDynamicKey.get(row.getDynamicKey());
            Map<String, OperationCustomElement> customDataSegmentsResponse = populateCustomDataSegments(customDataRows, customDataFields);
            calculateTimeDurationFields(customDataSegmentsResponse, customDataFields);
            if ("T".equals(row.getDataCapture()) && !timeLapseEventElements.isEmpty()) {
                for (CustomElementDTO timeLapseElement : timeLapseEventElements) {
                    try {
                        fillTimeLapseElementData(timeLapseElement, customDataSegmentsResponse, row);
                    } catch (Exception e) {
                        logger.error("Error filling time lapse element data for operation {}", row.getDynamicKey(), e);
                    }
                }
            }

            row.setCustomDataSegments(customDataSegmentsResponse);
        }
        response.setCustomDataFields(customDataFields);
        response.setList(operationList);
    }

    /**
     * Registers custom data columns with DynamicColumnManager for filtering and sorting.
     * Client sends customDataFields from previous response, which allows query to use them for sorting/filtering.
     * Excludes calculated fields (elapsedTime, remainingTime) as they don't have database columns.
     *
     * @param customDataFields Map of custom data field definitions from client request
     */
    void registerCustomDataColumns(Map<String, CustomDataFieldDTO> customDataFields) {
        if (customDataFields != null && !customDataFields.isEmpty()) {
            for (Map.Entry<String, CustomDataFieldDTO> entry : customDataFields.entrySet()) {
                CustomDataFieldDTO customField = entry.getValue();
                String elementId = customField.getElementId();

                // Skip calculated fields - they don't need DynamicColumnManager registration
                if ("elapsedTime".equals(elementId) || "remainingTime".equals(elementId)) {
                    continue;
                }

                if (!isNullorEmpty(elementId)) {
                    String tableAlias = "scds_" + elementId;
                    Map<String, String> columnDef = new HashMap<>();
                    columnDef.put("dbName", tableAlias);
                    columnDef.put("columnName1", "ELEMENT_VALUE");
                    columnDef.put("aliasName1", "cd_" + elementId);
                    columnDef.put("dataType", customField.getDataType());
                    // TFS 2625740 (feature-flagged by com.deltek.tip.sfe.2625740):
                    // ELEMENT_VALUE is physically VARCHAR(255) regardless of the element's logical
                    // data type. Flag it so numeric filters are wrapped in a safe convert instead of
                    // forcing a per-row varchar->numeric conversion that crashes the page query.
                    // When the flag is disabled the column is registered exactly as before (no
                    // storedAsString), so PaginationUtilDAO emits the original SQL.
                    if (featureFlagService.isEnabled(
                            com.tiptech.tipqaservices.service.featureflag.FeatureFlagKeys.SFE_CUSTOM_DATA_NUMERIC_CONVERT)) {
                        columnDef.put("storedAsString", "true");
                    }
                    DynamicColumnManager.addDynamicColumn(elementId, columnDef);
                }
            }
        }
    }

    /**
     * Builds work order batch records with associated group information.
     * Creates a hierarchical structure of work orders with their operation batches and serial numbers.
     *
     * @param operationList List of operations to process (already unique)
     * @return List of work order batch records with complete hierarchy
     */
    List<WorkOrderOperationStepBatchDTO> buildWorkOrderBatchRecords(
            List<SFEWorkOrderDTO> operationList) {
        // LinkedHashMap preserves insertion order so WOs and their steps appear in the same
        // sequence as operationList (already sorted by STEP_ORDER, STEP_ORDER_SUB from the DB query).
        LinkedHashMap<Pair<String, String>, WorkOrderOperationStepBatchDTO> woBatchMap = new LinkedHashMap<>();

        for (SFEWorkOrderDTO operationData : operationList) {
            Pair<String, String> key = new Pair<>(operationData.getWorkOrder(), operationData.getBusinessUnit());

            List<SfeWorkOrderGroups> groupInfo = shopFloorDAO.getWorkOrderGroupBySnsnAndBu(operationData.getMinStepSn(), operationData.getBusinessUnit());
            operationData.setAssociatedToGroup(!groupInfo.isEmpty());

            List<OperationStepBatchDTO> operationBatches = new ArrayList<>();
            if (!groupInfo.isEmpty()) {
                for (SfeWorkOrderGroups group : groupInfo) {
                    OperationStepBatchDTO groupDto = new OperationStepBatchDTO();
                    BeanUtils.copyProperties(group, groupDto);
                    BeanUtils.copyProperties(operationData, groupDto);
                    groupDto.setgOperationPk(operationData.getGOperationPk());
                    if (group.getBatchNumber() != null) {
                        SfeBatchRecords opBatchRecord = shopFloorDAO.getBatchRecordBySnsnAndBatchNumber(group.getSnsn(), group.getBatchNumber(), group.getBusinessUnit());
                        if (opBatchRecord != null) {
                            groupDto.setQuantity(opBatchRecord.getQuantity().longValue());
                            String[] propertiesToSkip = {"quantity"};
                            BeanUtils.copyProperties(opBatchRecord, groupDto, propertiesToSkip);
                            groupDto.setBatchRevision(opBatchRecord.getRevision());
                            List<SfeBatchToSerialNums> serialNumsPerBatch = shopFloorDAO.getSerialNumbersListPerBatch(opBatchRecord.getSfeBatchRecordsPk());
                            groupDto.setSerialNumbersAssociatedToBatch(serialNumsPerBatch);
                        }
                    }
                    operationBatches.add(groupDto);
                }
            }

            WorkOrderOperationStepBatchDTO dto = woBatchMap.computeIfAbsent(key, k -> {
                WorkOrderOperationStepBatchDTO newDto = new WorkOrderOperationStepBatchDTO();
                newDto.setWorkOrder(operationData.getWorkOrder());
                newDto.setBusinessUnit(operationData.getBusinessUnit());
                newDto.setBatchesUnderWo(new ArrayList<>());
                return newDto;
            });
            dto.getBatchesUnderWo().addAll(operationBatches);
        }

        return new ArrayList<>(woBatchMap.values());
    }

    /**
     * Fetches custom data for all operations in a single batch query.
     * Builds a map keyed by dynamicKey (SNSN|BU|Batch) for efficient lookup.
     *
     * @param operationList List of operations to fetch custom data for (already unique)
     * @return Map of dynamicKey to list of custom data summaries
     */
    Map<String, List<SnCustomDataSummary>> fetchCustomDataInBatch(List<SFEWorkOrderDTO> operationList) {
        List<SnCustomDataSummary> allCustomData = new ArrayList<>();
        try {
            if (!operationList.isEmpty()) {
                allCustomData = shopFloorDAO.getCustomDataByOperationBatches(operationList);
            }
        } catch (SQLException e) {
            logger.error("Error fetching custom data for operations", e);
        }

        // Build map of custom data keyed by dynamicKey (SNSN|BU|Batch) matching getStepCompositeKey format
        Map<String, List<SnCustomDataSummary>> customDataByDynamicKey = new HashMap<>();
        for (SnCustomDataSummary customData : allCustomData) {
            String batchPart = (customData.getBatchNumber() != null && !customData.getBatchNumber().isEmpty())
                ? customData.getBatchNumber() : "";
            String dynamicKey = customData.getSnsn() + "|" + customData.getBusinessUnit() + "|" + batchPart;
            customDataByDynamicKey.computeIfAbsent(dynamicKey, k -> new ArrayList<>()).add(customData);
        }

        return customDataByDynamicKey;
    }

    /**
     * Populates custom data segments from normalized custom data query results.
     * Also updates the shared customDataFields map for column definitions.
     *
     * @param customDataRows List of custom data summaries for this operation
     * @param customDataFields Shared map of custom data field definitions (updated in place)
     * @return Map of elementId to OperationCustomElement for this operation
     */
    Map<String, OperationCustomElement> populateCustomDataSegments(
            List<SnCustomDataSummary> customDataRows,
            Map<String, CustomDataFieldDTO> customDataFields) {

        Map<String, OperationCustomElement> customDataSegmentsResponse = new HashMap<>();

        if (customDataRows != null) {
            for (SnCustomDataSummary customData : customDataRows) {
                if (!isNullorEmpty(customData.getElementId())) {
                    OperationCustomElement element = new OperationCustomElement();
                    element.setElementId(customData.getElementId());
                    element.setDisplayName(customData.getDisplayName());
                    element.setDataType(customData.getDataType());
                    element.setElementType(customData.getDataType());
                    element.setElementValue(customData.getElementValue());
                    customDataSegmentsResponse.put(element.getElementId(), element);

                    if (!customDataFields.containsKey(element.getElementId())) {
                        CustomDataFieldDTO customDataField = new CustomDataFieldDTO();
                        customDataField.setElementId(element.getElementId());
                        customDataField.setDisplayName(element.getDisplayName());
                        customDataField.setDataType(element.getDataType());
                        customDataFields.put(element.getElementId(), customDataField);
                    }
                }
            }
        }

        return customDataSegmentsResponse;
    }

    /**
     * Calculates elapsedTime and remainingTime for timeDuration custom data elements.
     * elapsedTime = difference between current/end time and start time
     * remainingTime = duration - elapsedTime (clamped to 0 minimum)
     *
     * @param customDataSegments Map of custom data segments (updated in place with calculated fields)
     * @param customDataFields Shared map of custom data field definitions (updated in place)
     */
    void calculateTimeDurationFields(
            Map<String, OperationCustomElement> customDataSegments,
            Map<String, CustomDataFieldDTO> customDataFields) {

        if (!customDataSegments.containsKey("timeDuration")) {
            return;
        }
        if (!customDataFields.containsKey("startTime")) {
            customDataFields.put("startTime", new CustomDataFieldDTO("startTime", "Start Time", "string"));
        }
        if (!customDataFields.containsKey("endTime")) {
            customDataFields.put("endTime", new CustomDataFieldDTO("endTime", "End Time", "string"));
        }
        if (!customDataSegments.containsKey("startTime")) {
            OperationCustomElement st = new OperationCustomElement();
            st.setElementId("startTime");
            st.setDisplayName("Start Time");
            st.setElementValue("");
            customDataSegments.put("startTime", st);
        }
        if (!customDataSegments.containsKey("endTime")) {
            OperationCustomElement et = new OperationCustomElement();
            et.setElementId("endTime");
            et.setDisplayName("End Time");
            et.setElementValue("");
            customDataSegments.put("endTime", et);
        }

        SimpleDateFormat sdf = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss");
        String userTZ = (userInfo != null && userInfo.getTimeZoneInfo() != null) ? userInfo.getTimeZoneInfo().getTimeZone() : null;
        if (userTZ != null) {
            sdf.setTimeZone(TimeZone.getTimeZone(userTZ));
        }
        Date currentTime = dateUtils.getCurrentUTCDate();

        OperationCustomElement startTimeElement = customDataSegments.get("startTime");
        OperationCustomElement endTimeElement = customDataSegments.get("endTime");
        OperationCustomElement durationElement = customDataSegments.get("duration");

        String startTimeValue = startTimeElement != null ? startTimeElement.getElementValue() : null;
        String endTimeValue = endTimeElement != null ? endTimeElement.getElementValue() : null;
        String durationValue = durationElement != null ? durationElement.getElementValue() : null;

        long elapsedTimeMinutes = 0;

        try {
            // Calculate elapsedTime
            if (!isNullorEmpty(endTimeValue) && !isNullorEmpty(startTimeValue)) {
                // Both start and end times exist: elapsed = end - start
                Date startTime = sdf.parse(startTimeValue);
                Date endTime = sdf.parse(endTimeValue);
                long diff = endTime.getTime() - startTime.getTime();
                elapsedTimeMinutes = TimeUnit.MILLISECONDS.toMinutes(diff);
            } else if (!isNullorEmpty(startTimeValue)) {
                // Only start time exists: elapsed = current - start
                Date startTime = sdf.parse(startTimeValue);
                long diff = currentTime.getTime() - startTime.getTime();
                elapsedTimeMinutes = TimeUnit.MILLISECONDS.toMinutes(diff);
            }
        } catch (Exception e) {
            logger.error("Error calculating elapsed time for timeDuration", e);
        }

        // Add elapsedTime to customDataSegments
        OperationCustomElement elapsedTimeElement = new OperationCustomElement();
        elapsedTimeElement.setElementId("elapsedTime");
        elapsedTimeElement.setDisplayName("Elapsed Time");
        elapsedTimeElement.setElementValue(String.valueOf(elapsedTimeMinutes));
        elapsedTimeElement.setDataType("number");
        customDataSegments.put("elapsedTime", elapsedTimeElement);

        // Add elapsedTime to customDataFields if not already present
        if (!customDataFields.containsKey("elapsedTime")) {
            CustomDataFieldDTO elapsedTimeField = new CustomDataFieldDTO();
            elapsedTimeField.setElementId("elapsedTime");
            elapsedTimeField.setDisplayName("Elapsed Time");
            elapsedTimeField.setDataType("number");
            customDataFields.put("elapsedTime", elapsedTimeField);
        }

        // Calculate remainingTime
        long remainingTimeMinutes = 0;

        if (!isNullorEmpty(startTimeValue) && !isNullorEmpty(durationValue)) {
            try {
                long durationMinutes = Long.parseLong(durationValue);
                remainingTimeMinutes = Math.max(durationMinutes - elapsedTimeMinutes, 0);
            } catch (NumberFormatException e) {
                logger.error("Error parsing duration value for remainingTime", e);
            }
        }

        // Add remainingTime to customDataSegments
        OperationCustomElement remainingTimeElement = new OperationCustomElement();
        remainingTimeElement.setElementId("remainingTime");
        remainingTimeElement.setDisplayName("Remaining Time");
        remainingTimeElement.setElementValue(String.valueOf(remainingTimeMinutes));
        remainingTimeElement.setDataType("number");
        customDataSegments.put("remainingTime", remainingTimeElement);

        // Add remainingTime to customDataFields if not already present (don't register with DynamicColumnManager)
        if (!customDataFields.containsKey("remainingTime")) {
            CustomDataFieldDTO remainingTimeField = new CustomDataFieldDTO();
            remainingTimeField.setElementId("remainingTime");
            remainingTimeField.setDisplayName("Remaining Time");
            remainingTimeField.setDataType("number");
            customDataFields.put("remainingTime", remainingTimeField);
        }
    }

    public void getCustomDataSegments(List<SFEWorkOrderDTO> newResponse) throws Exception {
        //TODO: check if we can use SN_CUSTOM_DATA_SUMMARY similar to the fetchAndEnrichPaginatedWorkOrderOperations method

        Map<String, CustomDataFieldDTO> customDataFields = new LinkedHashMap<>();
        List<Long> timeControlledElements = new ArrayList<>();
        List<Long> timeLapseElements = new ArrayList<>();
        Date currentTime = dateUtils.getCurrentUTCDate();

        for(SFEWorkOrderDTO row : newResponse) {
            //If WO routing is at revision 1 then stepSn will be minimum
            long minStepSn = row.getAuditTrailRevision() == 1 ? row.getStepSn() : shopFloorDAO.getMinStepSn(row.getWorkOrder(), row.getOperationCode(), row.getStepOrder(), row.getStepOrderSub(), row.getBusinessUnit());
            //To get data for custom datasegment, need stepSn of lowest revision of routing
            //minStepSn will be used when we use start/stop button on sfeList grid
            row.setMinStepSn(minStepSn);

            CustomElementGetRequestDTO elementsRequest = new CustomElementGetRequestDTO(row.getGOperationPk(), row.getOpcodeRevision(), "SN", "", row.getStepSn(), row.getBusinessUnit());
            CustomElementGetResponseDTO customElementResponse = customDataCaptureService.getElementsByCustomRecord(elementsRequest);
            //Contains elements other than time controlled
            Map<String, OperationCustomElement> customDataSegments = new HashMap<>();
            //Contains all elements including time controlled
            Map<String, OperationCustomElement> customDataSegmentsResponse = new HashMap<>();
            //Contains all custom elements for current row
            Map<Long, CustomElementDTO> customElementsMap = new HashMap<>();
            for(CustomElementDTO elementDto : customElementResponse.getElements()){
                if("O".equals(elementDto.getDataCaptureLevel())) {  //No need to display piece level elements in work order list screen
                    customElementsMap.put(elementDto.getElementId(), elementDto);
                }
            }
            for(CustomElementDTO elementDto : customElementResponse.getElements()){
                if("O".equals(elementDto.getDataCaptureLevel())) {  //No need to display piece level elements in work order list screen
                    OperationCustomElement operationCustomElement = new OperationCustomElement();
                    operationCustomElement.setElementId(String.valueOf(elementDto.getElementId()));
                    operationCustomElement.setElementType(String.valueOf(elementDto.getElementType()));
                    operationCustomElement.setDisplayName(String.valueOf(elementDto.getLabel()));
                    customDataSegments.put(String.valueOf(elementDto.getElementId()), operationCustomElement);
                    //Create columns for custom elements
                    if((customDataFields.get(String.valueOf(elementDto.getElementId())) == null && !elementDto.getElementType().equals("timeControlled")) || (customDataFields.get("timeDuration") == null && elementDto.getElementType().equals("timeControlled")) || (customDataFields.get("timeLapseWarning") == null && elementDto.getElementType().equals("timeLapseEvent"))) {
                        //if not timeControlled and timeLapseEvent
                        if(!elementDto.getElementType().equals("timeControlled") && !elementDto.getElementType().equals("sectionHeader") && !elementDto.getElementType().equals("timeLapseEvent") && !elementDto.getElementType().equals("customDataCalculation")) {
                            CustomDataFieldDTO customDataField = new CustomDataFieldDTO();
                            customDataField.setElementId(String.valueOf(elementDto.getElementId()));
                            customDataField.setDisplayName(elementDto.getLabel());
                            customDataFields.put(String.valueOf(elementDto.getElementId()), customDataField);
                        } else if (elementDto.getElementType().equals("timeControlled")) {
                            //if timeControlled
                            timeControlledElements.add(elementDto.getElementId());
                            CustomDataFieldDTO timeDuration = new CustomDataFieldDTO("timeDuration", "Time Duration");
                            customDataFields.put("timeDuration", timeDuration);
                            CustomDataFieldDTO startTime = new CustomDataFieldDTO("startTime", "Start Time");
                            customDataFields.put("startTime", startTime);
                            CustomDataFieldDTO endTime = new CustomDataFieldDTO("endTime", "End Time");
                            customDataFields.put("endTime", endTime);
                            CustomDataFieldDTO elapsedTime = new CustomDataFieldDTO("elapsedTime", "Elapsed Time");
                            customDataFields.put("elapsedTime", elapsedTime);
                            CustomDataFieldDTO remainingTime = new CustomDataFieldDTO("remainingTime", "Remaining Time");
                            customDataFields.put("remainingTime", remainingTime);
                            CustomDataFieldDTO duration = new CustomDataFieldDTO("duration", "Duration");
                            customDataFields.put("duration", duration);
                        }
                        else if(elementDto.getElementType().equals("timeLapseEvent")){
                            timeLapseElements.add(elementDto.getElementId());
                            CustomDataFieldDTO timeLapseExpirationDate = new CustomDataFieldDTO("timeLapseExpirationDate", "Time Lapse Expiration Date");
                            customDataFields.put("timeLapseExpirationDate", timeLapseExpirationDate);
                            CustomDataFieldDTO timeLapseWarning = new CustomDataFieldDTO("timeLapseWarning", "Time Lapse Warning");
                            customDataFields.put("timeLapseWarning", timeLapseWarning);
                        }
                    } else {
                        if(elementDto.getElementType().equals("timeControlled")) {
                            timeControlledElements.add(elementDto.getElementId());
                        }
                        else if(elementDto.getElementType().equals("timeLapseEvent")) {
                            timeLapseElements.add(elementDto.getElementId());
                        }
                    }
                }
            }
            //Fill row data with values of custom elements
            List<Long> allElementsByWo = new ArrayList<>();
            allElementsByWo.addAll(customDataSegments.keySet().stream().map(Long::valueOf).collect(Collectors.toList()));
            customDataSegmentsResponse = new HashMap<>(customDataSegments);
            if(minStepSn != 0 && !allElementsByWo.isEmpty()) {
                List<SnCustomData> savedData = customElementDao.getSnCustomElementsData(minStepSn, 0, allElementsByWo, row.getBusinessUnit(), null, null);
                Map<String, SnCustomData> savedDataMap = new HashMap<>();
                for (SnCustomData dataByElement : savedData) {
                    savedDataMap.put(String.valueOf(dataByElement.getElementId()), dataByElement);
                }
                for(CustomElementDTO elementDto : customElementResponse.getElements()){
                    if(!timeControlledElements.contains(elementDto.getElementId()) && !timeLapseElements.contains(elementDto.getElementId())) {
                        //Fill data for the elements other than time duration
                        if(savedDataMap.get(String.valueOf(elementDto.getElementId())) != null) {
                            switch(elementDto.getElementType()) {
                                case "input":
                                    customDataSegmentsResponse.get(String.valueOf(elementDto.getElementId())).setElementValue(savedDataMap.get(String.valueOf(elementDto.getElementId())).getTextValue());
                                    break;
                                case "checkbox":
                                case "dropdown":
                                case "radiogroup":
                                    customDataSegmentsResponse.get(String.valueOf(elementDto.getElementId())).setElementValue(savedDataMap.get(String.valueOf(elementDto.getElementId())).getTextValue());
                                    break;
                                case "textarea":
                                case "attachmentbarWithTextarea":
                                    customDataSegmentsResponse.get(String.valueOf(elementDto.getElementId())).setElementValue(String.valueOf(savedDataMap.get(String.valueOf(elementDto.getElementId())).getTextMtsn()));
                                    break;
                                case "number":
                                    customDataSegmentsResponse.get(String.valueOf(elementDto.getElementId())).setElementValue(String.valueOf(savedDataMap.get(String.valueOf(elementDto.getElementId())).getNumberValue()));
                                    break;
                                case "date":
                                case "datetime":
                                    Date customDateElement = savedDataMap.get(String.valueOf(elementDto.getElementId())).getDateValue();
                                    customDataSegmentsResponse.get(String.valueOf(elementDto.getElementId())).setElementValue(customDateElement != null ? customDateElement.toString(): null);
                                    break;
                                default:
                                    break;
                            }
                        }
                    } else if(timeControlledElements.contains(elementDto.getElementId())){
                        //Fill data for Time Duration Fields
                        if(savedDataMap.get(String.valueOf(elementDto.getElementId())) != null) {
                            this.fillTimeDurationElementData(elementDto.getElementId(), customElementsMap, customDataSegmentsResponse, savedDataMap.get(String.valueOf(elementDto.getElementId())), currentTime);
                        } else {
                            this.fillTimeDurationElementData(elementDto.getElementId(), customElementsMap, customDataSegmentsResponse, new SnCustomData(), currentTime);
                        }
                    } else if(timeLapseElements.contains(elementDto.getElementId())){
                        //Fill data for Time Lapse Fields
                        this.fillTimeLapseElementData(elementDto, customDataSegmentsResponse, row);
                    }
                }
            }
            //Set data of custom elements for each row
            row.setCustomDataSegments(customDataSegmentsResponse);
        }
    }

    private void fillTimeDurationElementData(long elementId, Map<Long, CustomElementDTO> customElementsMap,  Map<String, OperationCustomElement> customDataSegmentsResponse, SnCustomData dataByElement, Date currentTime) throws IOException, ParseException, ParseException {
        SimpleDateFormat sdf = new SimpleDateFormat("MM/dd/yyyy HH:mm:ss");

        //Time Duration
        OperationCustomElement operationCustomElement = new OperationCustomElement();
        operationCustomElement.setElementId("timeDuration");
        operationCustomElement.setTimeControlElementId(elementId);
        operationCustomElement.setElementValue(customElementsMap.get(elementId).getLabel());
        operationCustomElement.setElementType(customElementsMap.get(elementId).getElementType());
        operationCustomElement.setDisplayName(customElementsMap.get(elementId).getLabel());
        customDataSegmentsResponse.put(String.valueOf("timeDuration"), operationCustomElement);
        //Duration
        OperationCustomElement operationCustomElement2 = new OperationCustomElement();
        operationCustomElement2.setElementId("duration");
        operationCustomElement2.setTimeControlElementId(elementId);
        CustomElementDTO currentElement = customElementsMap.get(elementId);
        //Get duration from JSON object
        long duration = 0;
        if(!isNullorEmpty(currentElement.getAttributes())){
            String jsonString = currentElement.getAttributes();
            ObjectMapper mapper = new ObjectMapper();
            JsonNode actualObj = mapper.readTree(jsonString);
            JsonNode jsonNode1 = actualObj.get("duration");
            duration = jsonNode1 != null ? jsonNode1.asLong() : 0;
        }
        operationCustomElement2.setElementValue(String.valueOf(duration));
        operationCustomElement2.setElementType(customElementsMap.get(elementId).getElementType());
        operationCustomElement2.setDisplayName(customElementsMap.get(elementId).getLabel());
        customDataSegmentsResponse.put(String.valueOf("duration"), operationCustomElement2);

        //start time
        OperationCustomElement operationCustomElement3 = new OperationCustomElement();
        operationCustomElement3.setElementId("startTime");
        Date startTime = dataByElement.getStartTime();
        String strStartTime = (startTime!= null) ? sdf.format(startTime) : "";
        operationCustomElement3.setElementValue(strStartTime);
        operationCustomElement3.setTimeControlElementId(elementId);
        operationCustomElement3.setElementType(customElementsMap.get(elementId).getElementType());
        operationCustomElement3.setDisplayName(customElementsMap.get(elementId).getLabel());
        customDataSegmentsResponse.put(String.valueOf("startTime"), operationCustomElement3);

        //end time
        OperationCustomElement operationCustomElement4 = new OperationCustomElement();
        operationCustomElement4.setElementId("endTime");
        Date endTime = dataByElement.getEndTime();
        String strEndTime = (endTime!= null) ? sdf.format(endTime) : "";
        operationCustomElement4.setElementValue(strEndTime);
        operationCustomElement4.setTimeControlElementId(elementId);
        operationCustomElement4.setElementType(customElementsMap.get(elementId).getElementType());
        operationCustomElement4.setDisplayName(customElementsMap.get(elementId).getLabel());
        customDataSegmentsResponse.put(String.valueOf("endTime"), operationCustomElement4);

        //elapsed time
        OperationCustomElement operationCustomElement5 = new OperationCustomElement();
        operationCustomElement5.setElementId("elapsedTime");
        operationCustomElement5.setTimeControlElementId(elementId);
        operationCustomElement5.setElementType(customElementsMap.get(elementId).getElementType());
        operationCustomElement5.setDisplayName(customElementsMap.get(elementId).getLabel());
        if(dataByElement.getElapsedTime() != null) {
            //when start time and end time is not null
            operationCustomElement5.setElementValue(String.valueOf(dataByElement.getElapsedTime()));
        } else {
            //when start time is not null and end time is null
            //calculate elapsed time
            if(dataByElement.getStartTime()!= null && dataByElement.getEndTime() == null) {
                Date dtStartTime = dataByElement.getStartTime();
                long diff  = currentTime.getTime() - dtStartTime.getTime();
                long diffInMinutes = TimeUnit.MILLISECONDS.toMinutes(diff);
                operationCustomElement5.setElementValue(String.valueOf(diffInMinutes));
            }
        }
        customDataSegmentsResponse.put(String.valueOf("elapsedTime"), operationCustomElement5);

        //Remaining time
        OperationCustomElement operationCustomElement6 = new OperationCustomElement();
        operationCustomElement6.setElementId("remainingTime");
        operationCustomElement6.setTimeControlElementId(elementId);
        operationCustomElement6.setElementType(customElementsMap.get(elementId).getElementType());
        operationCustomElement6.setDisplayName(customElementsMap.get(elementId).getLabel());
        //It is derived column and value will be calculated at client side
        customDataSegmentsResponse.put(String.valueOf("remainingTime"), operationCustomElement6);
    }


    public SFETraceableItemListResponseDTO getTraceableItemList ( QueryRequestDTO req ) throws Throwable {
        List<String> buList = new ArrayList<>();
        buList.add( userInfo.getBusinessUnit() );
        if ( userInfo.getMasterBusinessUnit() != null ) {
            buList.add( userInfo.getMasterBusinessUnit() );
        }

        QueryOptionsDTO qOptions = queryService.processQuery( req.getQueryType(), req.getConditions() );

        Pair<Long, List<SFETraceableItemDTO>> result = shopFloorDAO.getPaginatedSfeTraceableItems(userInfo.getLoginId(), buList,
                userInfo.getRestrictCustomer(), qOptions, req);
        SFETraceableItemListResponseDTO response = new SFETraceableItemListResponseDTO();

        response.setList(result.getRight());
        response.setTotalCount(result.getLeft());
        return response;
    }

    public SpecificInstructionQueryResponseDTO getSpecificInstructionQueryResultApi(SFEInstructionDataApiRequestDTO request) {

        SFEInstructionDataRequestDTO requestDTO = new SFEInstructionDataRequestDTO();
        PropertyHelper.copyProperties(request, requestDTO);
        SpecificInstructionQueryResponseDTO response = getSpecificInstructionQueryResult(requestDTO);
        GBusinessUnit gBusinessUnit = businessUnitDAO.getGBusinessUnit(request.getBusinessUnit());
        String timeZoneId = gBusinessUnit.getgBusinessUnitExt() == null ? TimeZone.getDefault().getID()
                : gBusinessUnit.getgBusinessUnitExt().getTimeZoneId();
        List<SnSpecInstructions> convertedInstructions = new ArrayList<>();
        if(response.getSpecificInstructionList() != null) {
            for (SnSpecInstructions instruction : response.getSpecificInstructionList()) {
                SnSpecInstructions responseInstruction = new SnSpecInstructions();
                PropertyHelper.copyProperties(instruction, responseInstruction);
                responseInstruction.setDateModified(dateUtils.convertTimeZone(responseInstruction.getDateModified(), "UTC", timeZoneId));
                convertedInstructions.add(responseInstruction);
            }
        }
        response.setSpecificInstructionList(convertedInstructions);
        return response;
    }
    public SpecificInstructionQueryResponseDTO getSpecificInstructionQueryResult(SFEInstructionDataRequestDTO request) {
        SpecificInstructionQueryResponseDTO response = null;
        List<String> businessUnits;
        if(request.getQueryLbu()) {
            businessUnits = businessUnitService.getChildParentBusinessUnitList(request.getBusinessUnit());
        } else {
            businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        }
        response = shopFloorDAO.getSpecificInstructionQueryResult(request, businessUnits);
        return response;
    }

    private List<SnSpecInstructions> getSpecInstructionsByHeader(SnSpecInstructions headerParams, List<String> businessUnits) {
        SFEInstructionDataRequestDTO requestSpecificInstructionExistInDb = new SFEInstructionDataRequestDTO();
        requestSpecificInstructionExistInDb.setOperationCode(headerParams.getOperationCode());
        requestSpecificInstructionExistInDb.setPartNumber(headerParams.getPartNumber());
        requestSpecificInstructionExistInDb.setWorkOrder(headerParams.getWorkOrder());
        requestSpecificInstructionExistInDb.setStepOrder(headerParams.getStepOrder());
        requestSpecificInstructionExistInDb.setPartRevision(headerParams.getPartRevision());
        requestSpecificInstructionExistInDb.setSubStepOrder(headerParams.getStepOrderSub());
        requestSpecificInstructionExistInDb.setRouteCode(headerParams.getRouteCode());
        requestSpecificInstructionExistInDb.setRouteNumber(headerParams.getRouteNumber());
        requestSpecificInstructionExistInDb.setRoutingRevision(headerParams.getRoutingRevision());  // TFS-2506375
        requestSpecificInstructionExistInDb.setAlternate(headerParams.getAlternate());
        requestSpecificInstructionExistInDb.setrStatus("A");
        List<SnSpecInstructions> fetchedSpecificInstruction = shopFloorDAO.getSpecificInstructionQueryResult(requestSpecificInstructionExistInDb, businessUnits).getSpecificInstructionList();
        List<SnSpecInstructions> filteredSpecificInstruction = new ArrayList<>();
        for(SnSpecInstructions ins: fetchedSpecificInstruction) {
            if((ins.getOperationCode() == null ? headerParams.getOperationCode() == null : ins.getOperationCode().equals(headerParams.getOperationCode()))
                    && (ins.getPartNumber() == null ? headerParams.getPartNumber() == null : ins.getPartNumber().equals(headerParams.getPartNumber()))
                    && (ins.getWorkOrder() == null ? headerParams.getWorkOrder() == null : ins.getWorkOrder().equals(headerParams.getWorkOrder()))
                    && (Objects.equals(ins.getStepOrder(), headerParams.getStepOrder()))
                    && (ins.getPartRevision() == null ? headerParams.getPartRevision() == null : ins.getPartRevision().equals(headerParams.getPartRevision()))
                    && (Objects.equals(ins.getStepOrderSub(), headerParams.getStepOrderSub()))
                    && (ins.getRouteCode() == null ? headerParams.getRouteCode() == null : ins.getRouteCode().equals(headerParams.getRouteCode()))
                    && (Objects.equals(ins.getRouteNumber(), headerParams.getRouteNumber()))
                    && (Objects.equals(ins.getPlanNumber(), TipUtils.denull(headerParams.getPlanNumber())))
                    && (Objects.equals(ins.getPlanRevision(), TipUtils.denull(headerParams.getPlanRevision())))
                    && (TipUtils.denull(ins.getSpecInstOrder(), 1L) == TipUtils.denull(headerParams.getSpecInstOrder(), 1L))
                    && "A".equals(ins.getRStatus())
            ) {
                filteredSpecificInstruction.add(ins);
            }
        }
        return filteredSpecificInstruction;
    }

    public SpecificInstructionQueryResponseDTO saveOrUpdateSpecificInstructionFromAPI(SaveSpecificInstructionApiRequestDTO req) {
        SpecificInstructionQueryResponseDTO response = new SpecificInstructionQueryResponseDTO();
        response.setSpecificInstructionList(new ArrayList<>());
        List<String> businessUnits = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        GBusinessUnit gBusinessUnit = businessUnitDAO.getGBusinessUnit(req.getBusinessUnit());
        String timeZoneId = gBusinessUnit.getgBusinessUnitExt() == null ? TimeZone.getDefault().getID()
                : gBusinessUnit.getgBusinessUnitExt().getTimeZoneId();
        SnSetupDTO snSetup = snSetUpDAO.getSnSetup(req.getBusinessUnit());

        for(SpecificInstructionApiRequestDTO apiInstruction: req.getSnSpecificInstructions()) {
            SpecificInstructionQueryResponseDTO singleResponse = new SpecificInstructionQueryResponseDTO();
            try {
                singleResponse = processSingleApiInstruction(apiInstruction, req.getBusinessUnit(),
                        businessUnits, snSetup, req.getTransType(), timeZoneId, req.getTransactionDate());
            } catch (Throwable e) {
                logger.error(e.getMessage(), e);
                singleResponse.setMessage(e.getMessage());
                singleResponse.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            }
            if(!isNullorEmpty(singleResponse.getMessage())) {
                response.setMessage(singleResponse.getMessage());
                break;
            } else if (singleResponse.getSpecificInstructionList() != null){
                response.getSpecificInstructionList().addAll(singleResponse.getSpecificInstructionList());
            }
        }
        if(!isNullorEmpty(response.getMessage())) {
            response.setMessage(switch (response.getMessage()) {
                case "WARNING_ENTER_VALID_OPERATION_CODE" -> "Please provide a valid Operation Code";
                case "PLEASE_ENTER_AN_OPERATION_CODE_BEFORE_CONTINUING" -> "Please provide an Operation Code";
                case "INVALID_PART_NUMBER" -> "Please provide a valid Part Number";
                case "ENTER_VALID_WORK_ORDER" -> "Please provide a valid Work Order";
                case "INVALID_PLAN_NUMBER" -> "Please provide a valid Plan Number";
                case "MANUFACTURING_PLAN_IS_NOT_NEW" -> "The Manufacturing Plan for this Specific Instruction is not in \"NEW\" Approval Status";
                case "PLEASE_ENTER_A_VALID_ROUTE_CODE_ROUTING_NUMBER_COMBINATION_BEFORE_CONTINUING" -> "Please enter a valid Route Code / Routing Number combination";
                case "DUPLICATE_ACTIVE_SPECIFIC_INSTRUCTION" -> "A duplicate active Specific Instruction record with a matching header already exists in the database";
                case "RECORD_NOT_FOUND" -> "Record Not Found";
                default -> response.getMessage();
            });
        }

        return response;
    }

    private SpecificInstructionQueryResponseDTO processSingleApiInstruction(SpecificInstructionApiRequestDTO apiInstruction,
                                             String businessUnit, List<String> businessUnitList, SnSetupDTO snSetup,
                                             String transType, String timezone, Date transactionDate) throws Throwable {
        SpecificInstructionQueryResponseDTO response = new SpecificInstructionQueryResponseDTO();
        response.setSpecificInstructionList(new ArrayList<>());
        boolean isDelete = "I".equals(transType);
        prepareInstructionApiRecordToDomain(apiInstruction, businessUnit, snSetup, isDelete);
        SnSpecInstructions headerInstruction = new SnSpecInstructions();
        PropertyHelper.copyProperties(apiInstruction, headerInstruction);
        List<SnSpecInstructions> existingInstructions = getSpecInstructionsByHeader(headerInstruction, businessUnitList);
        if(isDelete) {
            for(SnSpecInstructions instruction: existingInstructions) {
                DeleteSpecificInstructionRequestDTO req = new DeleteSpecificInstructionRequestDTO();
                req.setSpecInstructions(instruction);
                req.setTransactionDate(transactionDate);
                String message = deleteSpecificInstructionData(req).getMessage();
                if (!isNullorEmpty(message)) {
                    response.setMessage(message);
                    break;
                }
                response.getSpecificInstructionList().add(instruction);
            }
        } else {
            List<SnSpecInstructions> instructionsToUpdate = new ArrayList<>();
            if(existingInstructions.isEmpty()) {
                instructionsToUpdate.add(headerInstruction);
            } else {
                for(SnSpecInstructions instruction: existingInstructions) {
                    SnSpecInstructions updatedInstruction = new SnSpecInstructions();
                    PropertyHelper.copyProperties(instruction, updatedInstruction);
                    PropertyHelper.copyProperties(apiInstruction, updatedInstruction);
                    instructionsToUpdate.add(updatedInstruction);
                }
            }
            for(SnSpecInstructions instruction: instructionsToUpdate) {
                instruction.setBusinessUnit(businessUnit);
                instruction.setRStatus("A");

                if(isNullorEmpty(instruction.getRecordChanged())) {
                    instruction.setRecordChanged("F");
                }
                SaveSpecificInstructionRequestDTO req = new SaveSpecificInstructionRequestDTO();
                req.setSnSpecificInstruction(instruction);
                req.setIsSpecificInstructionDetailUpdated(true);
                req.setIsSpecificInstructionCommentUpdated(true);
                req.setSpecificInstructionCommentText(apiInstruction.getSpecificInstructionText());
                SaveSpecificInstructionResponseDTO instructionResponseDTO = saveOrUpdateSpecificInstruction(req, transactionDate);
                if(!isNullorEmpty(instructionResponseDTO.getMessage())) {
                    response.setMessage(instructionResponseDTO.getMessage());
                    break;
                } else if (instructionResponseDTO.getSnSpecificInstruction() != null){
                    SnSpecInstructions responseInstruction = new SnSpecInstructions();
                    PropertyHelper.copyProperties(instructionResponseDTO.getSnSpecificInstruction(), responseInstruction);
                    responseInstruction.setDateModified(dateUtils.convertTimeZone(responseInstruction.getDateModified(),"UTC", timezone));
                    response.getSpecificInstructionList().add(responseInstruction);
                }
            }
        }
        return response;
    }

    public void prepareInstructionApiRecordToDomain(SpecificInstructionApiRequestDTO apiInstruction,
                                                                        String businessUnit,
                                                    SnSetupDTO snSetup, boolean skipAttachment) throws IOException {

        if(isNullorEmpty(apiInstruction.getPartRevision())) {
            apiInstruction.setPartRevision(snSetup.getSubstPartRevSpecInst());
        }

        if(isNullorEmpty(apiInstruction.getPartNumber())) {
            apiInstruction.setPartNumber(snSetup.getSubstPartNumber());
        }

        if(isNullorEmpty(apiInstruction.getWorkOrder())) {
            apiInstruction.setWorkOrder(snSetup.getSubstWorkOrder());
        }
        if(apiInstruction.getSpecInstOrder() == null || apiInstruction.getSpecInstOrder() <= 0L) {
            apiInstruction.setSpecInstOrder(1L);
        }
        if(!skipAttachment) {
            if (apiInstruction.getAttachmentList() != null && !apiInstruction.getAttachmentList().isEmpty()) {
                for (ApiAttachmentDTO attachment : apiInstruction.getAttachmentList()) {
                    apiInstruction.setAttachmentGrp(uploadAttachmentFromLinkForInstruction(attachment, businessUnit, apiInstruction.getAttachmentGrp()));
                }
            }
            apiInstruction.setAttachmentGrpViewable(uploadAttachmentFromLinkForInstruction(apiInstruction.getVisibleAttachment(), businessUnit, 0));
        }
    }

    private long uploadAttachmentFromLinkForInstruction(ApiAttachmentDTO attachment, String businessUnit, long attachmentGrp) {
        if(attachment != null && !isNullorEmpty(attachment.getUrl())) {
            try {
                AttachmentUpdateRequestDTO requestDTO = new AttachmentUpdateRequestDTO();
                logger.debug("Fetching file name from the attachment link of specific instruction");
                requestDTO.setFilename(attachment.getFilename());
                if (isNullorEmpty(requestDTO.getFilename())) {
                    requestDTO.setFilename(com.tiptech.tipqadatamodel.util.FileUtils.readFilenameFromLink(attachment.getUrl()));
                }
                requestDTO.setModuleType("SN");
                requestDTO.setUpdateKind(UpdateKind.Insert);
                requestDTO.setAttachmentGrp(attachmentGrp);
                requestDTO.setStoreFile("T");
                requestDTO.setBusinessUnit(businessUnit);
                requestDTO.setStoreDoc("F");
                requestDTO.setProprietary("F");
                requestDTO.setDocViewed("F");
                requestDTO.setReuseAttachGrp(attachmentGrp > 0);
                logger.debug("Fetching file bytes from the attachment link of specific instruction");
                requestDTO.setAttachment(com.tiptech.tipqadatamodel.util.FileUtils.readFileFromLink(attachment.getUrl()));
                AttachmentResponseDTO response = attachmentsService.updateAttachment(requestDTO, EnumTypes.LOG_MESSAGE.SYSTEM.getValue());
                return response.getAttachmentGrp();
            } catch (Exception ex) {
                ex.printStackTrace();
            }
        }
        return attachmentGrp;
    }

    public SaveSpecificInstructionResponseDTO saveOrUpdateSpecificInstruction(SaveSpecificInstructionRequestDTO request) throws Exception {
        return saveOrUpdateSpecificInstruction(request, null);
    }

    public SaveSpecificInstructionResponseDTO saveOrUpdateSpecificInstruction(SaveSpecificInstructionRequestDTO request,
                                                                              Date transactionDate) throws Exception {
        SaveSpecificInstructionResponseDTO response = new SaveSpecificInstructionResponseDTO();
        if(!isNull(request) && !isNull(request.getSnSpecificInstruction()) && request.isIsSpecificInstructionDetailUpdated()) {
            SnSpecInstructions specificInstructionToSave = request.getSnSpecificInstruction();
            String businessUnit = specificInstructionToSave.getBusinessUnit();
            if(userInfo != null && userInfo.getBusinessUnit() != null) {
                businessUnit = userInfo.getBusinessUnit();
            }
            List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(specificInstructionToSave.getBusinessUnit());
            String mfgPlanBusinessUnit = isNullorEmpty(request.getMfgPlanBusinessUnit()) ? specificInstructionToSave.getBusinessUnit(): request.getMfgPlanBusinessUnit();

            SnSetupDTO snSetup = snSetUpDAO.getSnSetup(specificInstructionToSave.getBusinessUnit());

            ManufacturingPlanDTO existingManufacturingPlanDto = null;
            if (!isNullorEmpty(request.getSnSpecificInstruction().getOperationCode()) && !"N/A".equals(request.getSnSpecificInstruction().getOperationCode())
                    && validationService.validateOperation(specificInstructionToSave.getOperationCode(),
                        businessUnit,
                        ValidationType.Validation,
                        EnumTypes.MODULE_NAME.SFE,
                        "F",
                        null).isIsSuccessful() != true) {
                    response.setMessage("WARNING_ENTER_VALID_OPERATION_CODE");
                    return response;
            }
            if(isNullorEmpty(request.getSnSpecificInstruction().getOperationCode())) {
                response.setMessage("PLEASE_ENTER_AN_OPERATION_CODE_BEFORE_CONTINUING");
                return response;
            }
            if (!isNullorEmpty(request.getSnSpecificInstruction().getPartNumber())&& !request.getSnSpecificInstruction().getPartNumber().equals(snSetup.getSubstPartNumber())
                    && !validationService.validatePartNumber(specificInstructionToSave.getPartNumber(),
                    businessUnit).isIsValid()) {
                    response.setMessage("INVALID_PART_NUMBER");
                    return response;
            }
            if (!isNullorEmpty(request.getSnSpecificInstruction().getWorkOrder()) && !request.getSnSpecificInstruction().getWorkOrder().equals(snSetup.getSubstWorkOrder())
                    && !validationService.validateWorkOrder(specificInstructionToSave.getWorkOrder(),
                    businessUnit, ValidationType.Validation).isIsSuccessful()) {
                    response.setMessage("ENTER_VALID_WORK_ORDER");
                    return response;
            }

            if(!isNull(specificInstructionToSave.getSnSpecInstructionsPk()) && specificInstructionToSave.getSnSpecInstructionsPk() != 0) {
                SFEInstructionDataRequestDTO sfeInstDataRequestDto = new SFEInstructionDataRequestDTO(specificInstructionToSave.getBusinessUnit(),
                                                                                                      specificInstructionToSave.getSpecInstSn(),
                                                                                                      specificInstructionToSave.getSpecInstRev());

                if(!isNull(specificInstructionToSave.getPlanNumber()) && isNull(specificInstructionToSave.getPlanRevision())){
                    existingManufacturingPlanDto = manufacturingPlanDAO.getLatestManufacturingPlan(specificInstructionToSave.getPlanNumber(), mfgPlanBusinessUnit, businessUnits);
                    if(isNull(existingManufacturingPlanDto)){
                        response.setMessage("INVALID_PLAN_NUMBER");
                        return response;
                    } else if(!"NEW".equals(existingManufacturingPlanDto.getPlanApprovalStatus()) &&
                            (isNullorEmpty(request.getSnSpecificInstruction().getWorkOrder()) ||
                                    request.getSnSpecificInstruction().getWorkOrder().equals(snSetup.getSubstWorkOrder()))) {
                        response.setMessage("MANUFACTURING_PLAN_IS_NOT_NEW");
                        return response;
                    }
                }
                List<SnSpecInstructions> existingInstructions = shopFloorDAO.getSpecificInstructions(sfeInstDataRequestDto,
                        Arrays.asList(sfeInstDataRequestDto.getBusinessUnit()), false, snSetup);
                if(existingInstructions.size() > 0) {
                    SnSpecInstructions oldSpecInstruction = existingInstructions.get(0);
                    oldSpecInstruction.setRStatus("I");
                    shopFloorDAO.saveOrUpdateSpecificInstruction(oldSpecInstruction, false, null);

                    // set it to make sure new SnSpecInstructions is saved
                    specificInstructionToSave.setSnSpecInstructionsPk(0);

                    specificInstructionToSave.setSpecInstRev(oldSpecInstruction.getSpecInstRev() + 1);
                    specificInstructionToSave.setSpecInstMtsn(oldSpecInstruction.getSpecInstMtsn());
                    if(specificInstructionToSave.getSpecInstOrder() == null || specificInstructionToSave.getSpecInstOrder() <= 0L) {
                        specificInstructionToSave.setSpecInstOrder(1L);
                    }
                    //display order should not be updating on edit
//                    if(oldSpecInstruction.getSpecInstOrder() != null &&
//                            specificInstructionToSave.getSpecInstOrder() != null &&
//                            oldSpecInstruction.getSpecInstOrder() >= specificInstructionToSave.getSpecInstOrder()) {
//                        specificInstructionToSave.setSpecInstOrder(oldSpecInstruction.getSpecInstOrder() + 1L);
//                    }
                } else {
                    response.setMessage("No SnSpecInstructions found to updateRelation");
                    return response;
                }
            } else {
                boolean invlaidRouteCombination = false;
                if(isNullorEmpty(specificInstructionToSave.getRouteCode())
                        || specificInstructionToSave.getRouteNumber() == null) {
                    invlaidRouteCombination = true;
                } else {
                    List<GRouteCode> routeCodeList = routeCodeDAO.getRouteCodeList(
                            specificInstructionToSave.getRouteCode(), null,
                            specificInstructionToSave.getRouteNumber(),businessUnits);
                    if(routeCodeList == null || routeCodeList.isEmpty()) {
                        invlaidRouteCombination = true;
                    }
                }
                if(isNullorEmpty(specificInstructionToSave.getRouteCode())
                        && specificInstructionToSave.getRouteNumber() == null) {
                    if(!isNull(specificInstructionToSave.getPlanNumber()) && !isNull(specificInstructionToSave.getPlanRevision())
                     && specificInstructionToSave.getPlanNumber() != 0 && specificInstructionToSave.getPlanRevision() != 0){
                        GRouteCode routeCode = routeCodeDAO.getRouteCodeByManufacturingPlan(specificInstructionToSave.getPlanNumber(), specificInstructionToSave.getPlanRevision(), businessUnits);
                        if(routeCode != null) {
                            specificInstructionToSave.setRouteCode(routeCode.getRouteCode());
                            specificInstructionToSave.setRouteNumber(routeCode.getRouteNumber());
                            specificInstructionToSave.setRoutingRevision(routeCode.getRoutingRevision());  // TFS-2506375
                            specificInstructionToSave.setAlternate(routeCode.getAlternate());
                        }
                    }
                    invlaidRouteCombination = false;
                }

                if(invlaidRouteCombination == true) {
                    response.setMessage("PLEASE_ENTER_A_VALID_ROUTE_CODE_ROUTING_NUMBER_COMBINATION_BEFORE_CONTINUING");
                    return response;
                }
                if(isNullorEmpty(specificInstructionToSave.getPartRevision())) {
                    specificInstructionToSave.setPartRevision(snSetup.getSubstPartRevSpecInst());
                }

                if(isNullorEmpty(specificInstructionToSave.getPartNumber())) {
                    specificInstructionToSave.setPartNumber(snSetup.getSubstPartNumber());
                }

                if(isNullorEmpty(specificInstructionToSave.getWorkOrder())) {
                    specificInstructionToSave.setWorkOrder(snSetup.getSubstWorkOrder());
                }

                specificInstructionToSave.setSpecInstRev(1);

                if(specificInstructionToSave.getSpecInstOrder() == null || specificInstructionToSave.getSpecInstOrder() <= 0L) {
                    specificInstructionToSave.setSpecInstOrder(1L);
                }

                long nextSn = shopFloorDAO.getNextSpecificInstructionSn(businessUnit);
                specificInstructionToSave.setSpecInstSn(nextSn);

                SFEInstructionDataRequestDTO requestSpecificInstructionExistInDb = new SFEInstructionDataRequestDTO();
                requestSpecificInstructionExistInDb.setOperationCode(specificInstructionToSave.getOperationCode());
                requestSpecificInstructionExistInDb.setPartNumber(specificInstructionToSave.getPartNumber());
                requestSpecificInstructionExistInDb.setWorkOrder(specificInstructionToSave.getWorkOrder());
                requestSpecificInstructionExistInDb.setStepOrder(specificInstructionToSave.getStepOrder());
                requestSpecificInstructionExistInDb.setPartRevision(specificInstructionToSave.getPartRevision());
                requestSpecificInstructionExistInDb.setSubStepOrder(specificInstructionToSave.getStepOrderSub());
                requestSpecificInstructionExistInDb.setRouteCode(specificInstructionToSave.getRouteCode());
                requestSpecificInstructionExistInDb.setRouteNumber(specificInstructionToSave.getRouteNumber());
                requestSpecificInstructionExistInDb.setRoutingRevision(specificInstructionToSave.getRoutingRevision());  // TFS-2506375
                requestSpecificInstructionExistInDb.setAlternate(specificInstructionToSave.getAlternate());
                requestSpecificInstructionExistInDb.setrStatus("A");
                List<SnSpecInstructions> fetchedSpecificInstruction = shopFloorDAO.getSpecificInstructionQueryResult(requestSpecificInstructionExistInDb, businessUnits).getSpecificInstructionList();
                List<SnSpecInstructions> filteredSpecificInstruction = new ArrayList<>();
                for(SnSpecInstructions ins: fetchedSpecificInstruction) {
                    if((ins.getOperationCode() == null ? specificInstructionToSave.getOperationCode() == null : ins.getOperationCode().equals(specificInstructionToSave.getOperationCode()))
                            && (ins.getPartNumber() == null ? specificInstructionToSave.getPartNumber() == null : ins.getPartNumber().equals(specificInstructionToSave.getPartNumber()))
                            && (ins.getWorkOrder() == null ? specificInstructionToSave.getWorkOrder() == null : ins.getWorkOrder().equals(specificInstructionToSave.getWorkOrder()))
                            && (Objects.equals(ins.getStepOrder(), specificInstructionToSave.getStepOrder()))
                            && (ins.getPartRevision() == null ? specificInstructionToSave.getPartRevision() == null : ins.getPartRevision().equals(specificInstructionToSave.getPartRevision()))
                            && (Objects.equals(ins.getStepOrderSub(), specificInstructionToSave.getStepOrderSub()))
                            && (ins.getRouteCode() == null ? specificInstructionToSave.getRouteCode() == null : ins.getRouteCode().equals(specificInstructionToSave.getRouteCode()))
                            && (Objects.equals(ins.getRouteNumber(), specificInstructionToSave.getRouteNumber()))
                            && (Objects.equals(ins.getPlanNumber(), TipUtils.denull(specificInstructionToSave.getPlanNumber())))
                            && (Objects.equals(ins.getPlanRevision(), TipUtils.denull(specificInstructionToSave.getPlanRevision())))
                            && (TipUtils.denull(ins.getSpecInstOrder(), 1L) == TipUtils.denull(specificInstructionToSave.getSpecInstOrder(), 1L))
                            && "A".equals(ins.getRStatus())
                            ) {
                        filteredSpecificInstruction.add(ins);
                    }
                }
                boolean specificInstructionExist = !isNull(filteredSpecificInstruction) && !filteredSpecificInstruction.isEmpty();
                if(specificInstructionExist) {
                    response.setMessage("DUPLICATE_ACTIVE_SPECIFIC_INSTRUCTION");
                    return response;
                }

                if (!isNull(request.getAttachmentGrpList()) && !request.getAttachmentGrpList().isEmpty()) {
                    List<Long> atSnList = getAtSnListForConcatenatedInstruction(request.getAttachmentGrpList(),
                            specificInstructionToSave.getBusinessUnit());
                    if (!isNull(atSnList) && !atSnList.isEmpty()) {
                        specificInstructionToSave.setAttachmentGrp(specInstructionService.updateAttachmentGrpsOfInstruction(atSnList,
                                specificInstructionToSave.getBusinessUnit(), specificInstructionToSave.getAttachmentGrp()));
                    }
                }

                if (!isNull(request.getVisibleAttachmentGrpList()) && !request.getVisibleAttachmentGrpList().isEmpty()) {
                    List<Long> atSnList = getAtSnListForConcatenatedInstruction(request.getVisibleAttachmentGrpList(),
                            specificInstructionToSave.getBusinessUnit());
                    if (!isNull(atSnList) && !atSnList.isEmpty()) {
                        specificInstructionToSave.setAttachmentGrpViewable(specInstructionService.updateAttachmentGrpsOfInstruction(atSnList,
                                specificInstructionToSave.getBusinessUnit(), specificInstructionToSave.getAttachmentGrpViewable()));
                    }
                }
            }

            if (request.isIsSpecificInstructionCommentUpdated()) {
                specificInstructionToSave.setSpecInstMtsn(memoService.saveMemoHtml("SN", specificInstructionToSave.getBusinessUnit(), request.getSpecificInstructionCommentText(), 0L, false));
            }
            Date now = isNull(transactionDate) ? dateUtils.getCurrentUTCDate() : transactionDate;
            specificInstructionToSave.setDateModified(now);
            String currentLoginId = utilService.getCurrentLoginId();
            if(isNullorEmpty(currentLoginId)) {
                currentLoginId = EnumTypes.LOG_MESSAGE.SYSTEM.getValue();
            }
            specificInstructionToSave.setWhoModified(currentLoginId);
            if(!isNull(existingManufacturingPlanDto)){
                specificInstructionToSave.setPlanRevision(existingManufacturingPlanDto.getPlanRevision());
            }

            GManufacturingChangeRecord changeEvent = updateChangeEventForSpecInstruction(specificInstructionToSave);
            GWorkOrders workOrder = workOrderDAO.getGWorkOrder(specificInstructionToSave.getWorkOrder(), businessUnits);
            if(workOrder != null && workOrder.getPlanNumber() != 0) {
                workOrder.setPlanApprovalStatus("NEW");
                specificInstructionToSave.setPlanApprovalStatus("NEW");
                if(workOrder.getAuditTrailRevision() == null) {
                    workOrder.setAuditTrailRevision(0L);
                }
                workOrder.setAuditTrailRevision(workOrder.getAuditTrailRevision() + 1);
                workOrder.setWorkOrderRevision(workOrder.getWorkOrderRevision()+1L);
                workOrder.setWhoModifiedRouting(userInfo.getLoginId());
                workOrder.setDateModifiedRouting(dateUtils.getCurrentUTCDate());
                workOrderDAO.saveGWorkOrders(workOrder);
                response.setPlanApprovalStatus("NEW");
            }
            if(workOrder != null && workOrder.getChangeEventNum() != 0) {
                specificInstructionToSave.setChangeEventNum(workOrder.getChangeEventNum());
            }
            if (request.isIsFromManufacturingPlan() && !mfgPlanBusinessUnit.equals(specificInstructionToSave.getBusinessUnit())) {
                // update at the end to avoid relational loading issue
                specInstructionService.changeBusinessUnitOfSpecificInstruction(specificInstructionToSave, mfgPlanBusinessUnit);
            }
            shopFloorDAO.saveOrUpdateSpecificInstruction(specificInstructionToSave, true, changeEvent);
            if (request.isIsFromManufacturingPlan()) {
                specInstructionService.copyAttachmentsAndUpdateDmWhereUsed(specificInstructionToSave, mfgPlanBusinessUnit.equals(specificInstructionToSave.getBusinessUnit()));
            }
            if (!isNull(specificInstructionToSave.getOperationCode()) && !isNull(specificInstructionToSave.getStepOrder()) && !isNull(specificInstructionToSave.getStepOrderSub())) {
                GWorkOrderOperationSteps operationStep = workOrderDAO.getGWorkOrderOperationStep(specificInstructionToSave.getWorkOrder(), specificInstructionToSave.getOperationCode(),
                        specificInstructionToSave.getStepOrder().toString(), specificInstructionToSave.getStepOrderSub().toString(), specificInstructionToSave.getBusinessUnit(), "");
                if (!isNull(operationStep)) {
                    operationStep.setDateModifiedStep(now);
                    operationStep.setWhoModifiedStep(currentLoginId);
                    workOrderDAO.saveGWorkOrderOperationSteps(operationStep, false);
                }
            }

            if(!isNull(request.isIsFromManufacturingPlan()) && request.isIsFromManufacturingPlan()) {
                GManufacturingPlan gManufacturingPlan = manufacturingPlanDAO.getManufacturingPlan(specificInstructionToSave.getPlanNumber(), specificInstructionToSave.getPlanRevision(), businessUnits, null);
                gManufacturingPlan.setAuditRevision(gManufacturingPlan.getAuditRevision() + 1);
                gManufacturingPlan.setWhoModified(currentLoginId);
                gManufacturingPlan.setDateModified(now);
                manufacturingPlanDAO.saveOrUpdateManufacturingPlan(gManufacturingPlan, null);
            }
            SFEInstructionDataRequestDTO sfeInstDataRequestDto = new SFEInstructionDataRequestDTO(specificInstructionToSave.getBusinessUnit(),
                                                                                                      specificInstructionToSave.getSpecInstSn(),
                                                                                                      specificInstructionToSave.getSpecInstRev());
            List<SnSpecInstructions> specificInstructions = shopFloorDAO.getSpecificInstructions(sfeInstDataRequestDto,
                    businessUnits, false, snSetup);
            if(specificInstructions != null && specificInstructions.size() > 0) {
                String userInfoBusinessUnit =  businessUnit;
                SnSpecInstructions specificInstructionResponse = specificInstructions.stream().filter(specInst -> userInfoBusinessUnit.equals(specInst.getBusinessUnit()))
                        .findFirst().orElse(null);
                if (specificInstructionResponse == null) {
                    specificInstructionResponse = specificInstructions.get(0);
                }
                specificInstructionResponse.setPlanNumber(specificInstructionToSave.getPlanNumber());
                specificInstructionResponse.setPlanRevision(specificInstructionToSave.getPlanRevision());
                specificInstructionResponse.setPlanApprovalStatus(specificInstructionToSave.getPlanApprovalStatus());
                specificInstructionResponse.setPlanningApprovalType(specificInstructionToSave.getPlanningApprovalType());
                specificInstructionResponse.setRecordChanged(specificInstructionToSave.getRecordChanged());
                GOperation op = operationCodeService.getPlanSpecificOperation(specificInstructionResponse.getOperationCode(), specificInstructionResponse.getPlanNumber(), specificInstructionResponse.getPlanRevision(), businessUnits);
                if(op != null){
                    specificInstructionResponse.setGoperationPk(op.getGOperationPk());
                    specificInstructionResponse.setLaunchExternalType(op.getLaunchExternalType());
                }
                response.setSnSpecificInstruction(specificInstructionResponse);
            } else {
                response.setMessage("RECORD_NOT_FOUND");
            }
        }

        return response;
    }

    public GManufacturingChangeRecord updateChangeEventForSpecInstruction(SnSpecInstructions specInstructions) throws SQLException {
        GManufacturingChangeRecord changeEvent = null;
        if(specInstructions.getPlanNumber() != null && specInstructions.getPlanRevision() != null) {
            List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(specInstructions.getBusinessUnit());
            businessUnitList.add(specInstructions.getBusinessUnit());
            changeEvent = manufacturingPlanService.updateChangeEventForAll(
                    specInstructions.getPlanNumber(),
                    specInstructions.getPlanRevision(),
                    businessUnitList,
                    "S",
                    specInstructions.getPlanApprovalStatus());
        }
        return changeEvent;
    }

    public SfeInstructinoDataForGroupManagementResponseDTO getInstructionDataForGroupManagement(SfeInstructionDataForGroupManagementRequestDTO req) throws  SQLException {
        SfeInstructinoDataForGroupManagementResponseDTO response = new SfeInstructinoDataForGroupManagementResponseDTO();
        List<SFEInstructionDataResponseDTO> responseDTOS = new ArrayList<>();
        List<SFEInstructionDataRequestDTO> requestDTOS = req.getRequestDTOs();

        if(requestDTOS != null && requestDTOS.size() > 0) {

            gatherAllInstructinDataForGroupManagement(responseDTOS, requestDTOS);

            CustomElementGetResponseDTO customElementsAssociatedToTheGroupOp = gatherCustomElementsFromOperation(requestDTOS.get(0).getgOperationPk(),
                    requestDTOS.get(0).getOpcodeRevision(), "SN", "shopData", requestDTOS.get(0).getBusinessUnit());

            response.setCustomElementsAssociatedToTheGroupOp(customElementsAssociatedToTheGroupOp);
        }


        response.setResponseDTOList(responseDTOS);
        return response;
    }

    public CustomElementGetResponseDTO gatherCustomElementsFromOperation(long operationPk, long opCodeRevision, String moduleName, String screenName, String businessUnit) throws SQLException {
        CustomElementGetRequestDTO customElementReq = new CustomElementGetRequestDTO(operationPk, opCodeRevision, businessUnit, moduleName, screenName);
        return customDataCaptureService.getElementsByCustomRecord(customElementReq);
    }

    public void gatherAllInstructinDataForGroupManagement(List<SFEInstructionDataResponseDTO> instructionData, List<SFEInstructionDataRequestDTO> requestDTOS) throws SQLException {
        if(requestDTOS != null && requestDTOS.size() > 0) {
            for(SFEInstructionDataRequestDTO requestDTO : requestDTOS) {
                SFEInstructionDataResponseDTO responseDTO = getInstructionData(requestDTO, null);
                instructionData.add(responseDTO);
            }
        }
    }

    public List<SnSpecInstructions> getWorkInstructionUptoChangeEvent(String workOrder,
                                                                      List<String> businessUnits,
                                                                      long changeEventNum,
                                                                      AdditionalParamsToFetchInstruction additionalParams) {
        return getWorkInstructionUptoChangeEvent(null, workOrder, businessUnits, changeEventNum, additionalParams);
    }


    public List<SnSpecInstructions> getWorkInstructionUptoChangeEvent(Session session, String workOrder,
                                                                      List<String> businessUnits,
                                                                      long changeEventNum,
                                                                      AdditionalParamsToFetchInstruction additionalParams) {
        List<SnSpecInstructions> instructions = snSpecInstDAO.getSnSpecInstructionUptoChangeEvent(session, workOrder, businessUnits, changeEventNum, additionalParams);
        List<SnSpecInstructions> activeInstructions = new ArrayList<>();
        for(SnSpecInstructions inst: instructions) {
            if("I".equals(inst.getRStatus())) {
                // The instruction might deactivated in this change event
                // or the instruction might be updated in the later change event
                // Deactivated: if no later revision exists for the instruction
                // otherwise updated
                long maxRevision = session != null ?
                        snSpecInstDAO.maxRevisionOfASpecificInstruction(session, inst.getSpecInstSn(), inst.getBusinessUnit())
                        : snSpecInstDAO.maxRevisionOfASpecificInstruction(inst.getSpecInstSn(), inst.getBusinessUnit());
                if(maxRevision > inst.getSpecInstRev()) {
                    activeInstructions.add(inst);
                }
            } else {
                activeInstructions.add(inst);
            }
        }
        return activeInstructions;
    }


    public SFEInstructionDataResponseDTO getInstructionData(SFEInstructionDataRequestDTO req, Session session) throws SQLException {
        List<String> buList = new ArrayList<>();
        buList.add( userInfo.getBusinessUnit() );
        if ( userInfo.getMasterBusinessUnit() != null ) {
            buList.add( userInfo.getMasterBusinessUnit() );
        }
        GWorkOrders gWorkOrders = session != null ?
                workOrderDAO.getGWorkOrder(session, req.getWorkOrder(), buList)
                : workOrderDAO.getGWorkOrder(req.getWorkOrder(), buList);

        List<SnTransHist> transHist = session != null ?
                shopFloorDAO.getSnIdentHist(session, req, buList )
                : shopFloorDAO.getSnIdentHist(req, buList ) ;
        return getInstructionData(req, gWorkOrders,  transHist,false, session);
    }

    public SFEInstructionDataResponseDTO getInstructionData ( SFEInstructionDataRequestDTO req, GWorkOrders gWorkOrders, List<SnTransHist> transHist,
                                                              boolean isBeforeOperationCompletion, Session session ) throws SQLException {
        return getInstructionData(req, gWorkOrders, transHist, isBeforeOperationCompletion, session, false);
    }

    public SFEInstructionDataResponseDTO getInstructionData ( SFEInstructionDataRequestDTO req, GWorkOrders gWorkOrders, List<SnTransHist> transHist,
                                                              boolean isBeforeOperationCompletion, Session session, boolean isBeforeOpStarted ) throws SQLException {
        SFEInstructionDataResponseDTO response = new SFEInstructionDataResponseDTO();

        List<String> buList = new ArrayList<>();
        buList.add( userInfo.getBusinessUnit() );
        if ( userInfo.getMasterBusinessUnit() != null ) {
            buList.add( userInfo.getMasterBusinessUnit() );
        }
        SnSetupDTO snSetup = session != null ?
                snSetUpDAO.getSnSetup(session, userInfo.getBusinessUnit())
                : snSetUpDAO.getSnSetup(userInfo.getBusinessUnit());

        if ((!isNull(req.isIsFromSFEInstruction()) && req.isIsFromSFEInstruction()) && (!isNull(gWorkOrders) && !isNullorEmpty(gWorkOrders.getPlanApprovalStatus()) && !"APPROVED".equals(gWorkOrders.getPlanApprovalStatus()))) {
            response.setMessage("WORK_ORDER_NOT_APPROVED");
        }
        List<SnSpecInstructions> instructions = new ArrayList<>();
        if ( transHist.size() > 0 && !req.isIgnoreTransHistRelation()) {
            // Work Order, Step Order and Step Order Sub is enough to get Specific Instructions. Hence removing the usage of work order's plan number and plan revision.
            instructions = session != null ?
                    shopFloorDAO.getSpecificInstructionsInstRel(session, transHist.get( 0 ), req.getBusinessUnit() , isNull(gWorkOrders) ? req.getPlanNumber() : null, isNull(gWorkOrders) ? req.getPlanRevision() : null)
                    : shopFloorDAO.getSpecificInstructionsInstRel(transHist.get( 0 ), req.getBusinessUnit() , isNull(gWorkOrders) ? req.getPlanNumber() : null, isNull(gWorkOrders) ? req.getPlanRevision() : null);
        }
        String reqWorkOrder = req.getWorkOrder();
        boolean checkChangeEventNumber = (!isNull(gWorkOrders)) && req.isCheckChangeEventNumber() && req.getChangeEventNumber() != null;
        GWorkOrderOperationSteps opStep = new GWorkOrderOperationSteps();
        if(!isBeforeOpStarted && instructions.isEmpty()) {
            // String.valueOf(null) -> "null"; this causes exception in Long.valueOf("null"); https://docs.oracle.com/javase/8/docs/api/java/lang/String.html#valueOf-java.lang.Object-
            // Objects.toString(value, default) can handle this; https://docs.oracle.com/javase/8/docs/api/java/util/Objects.html#toString-java.lang.Object-
            opStep = workOrderDAO.getGWorkOrderOperationStep(req.getWorkOrder(), req.getOperationCode(),
                    Objects.toString(req.getStepOrder(), null), Objects.toString(req.getSubStepOrder(), null),
                    req.getBusinessUnit(), "");
        }
        if(instructions.isEmpty()  && (checkChangeEventNumber || req.isIgnoreTransHistRelation() || (isBeforeOpStarted ||
                (!isNull(opStep) && ("W".equals(opStep.getOperationStatus()) || "A".equals(opStep.getOperationStatus())))))) {
            if(checkChangeEventNumber) {
                req.setWorkOrder(snSetup.getSubstWorkOrder()); // to handle work order's change event separately, will reset again after the block
            }
            AdditionalParamsToFetchInstruction additionalParams = new AdditionalParamsToFetchInstruction(req);
            instructions = session != null ?
                shopFloorDAO.getSpecificInstructionsByWo(session, req, buList )
                : shopFloorDAO.getSpecificInstructionsByWo( req, buList );
            if(checkChangeEventNumber) {
                instructions.addAll(session != null ?
                        getWorkInstructionUptoChangeEvent(session, gWorkOrders.getWorkOrder(), buList, req.getChangeEventNumber(), additionalParams)
                        : getWorkInstructionUptoChangeEvent(gWorkOrders.getWorkOrder(), buList, req.getChangeEventNumber(), additionalParams));
            }
            if(instructions.isEmpty()){
                instructions = session != null ?
                        shopFloorDAO.getWorkinstructionList(req.getOperationCode(), req.getPartNumber(),
                        req.getPartRevision(), req.getWorkOrder(), req.getStepOrder(), req.getSubStepOrder(), buList,
                        req.getRouteCode(), req.getRouteNumber(), snSetup.getSubstPartNumber(), snSetup.getSubstPartRevSpecInst(),
                        snSetup.getSubstWorkOrder(), session)
                        : shopFloorDAO.getWorkinstructionList(req.getOperationCode(), req.getPartNumber(),
                        req.getPartRevision(), req.getWorkOrder(), req.getStepOrder(), req.getSubStepOrder(), buList,
                        req.getRouteCode(), req.getRouteNumber(), snSetup.getSubstPartNumber(), snSetup.getSubstPartRevSpecInst(),
                        snSetup.getSubstWorkOrder());
                if(checkChangeEventNumber) {
                    // Following the conditions of above function, if any change occurred in above function, please review the below conditions
                    additionalParams.setPartRevisionAndRoute(req);
                    additionalParams.setNaPartNumberAllowed(true);
                    additionalParams.setNaPartRevisionAllowed(true);
                    instructions.addAll(session != null ?
                            getWorkInstructionUptoChangeEvent(session, gWorkOrders.getWorkOrder(), buList, req.getChangeEventNumber(), additionalParams)
                            : getWorkInstructionUptoChangeEvent(gWorkOrders.getWorkOrder(), buList, req.getChangeEventNumber(), additionalParams));
                }
                if(instructions.isEmpty()) {
                    instructions = session != null ?
                            shopFloorDAO.getSpecificInstructionsRoute(req, buList, true, snSetup, session)
                            : shopFloorDAO.getSpecificInstructionsRoute(req, buList, true, snSetup);
                    if(checkChangeEventNumber) {
                        // Following the conditions of above function, if any change occurred in above function, please review the below conditions
                        additionalParams.setAlternateAndRoutingRevision(req);  // TFS-2506375
                        additionalParams.setZeroStepOrderAllowed(true);
                        additionalParams.setNullStepOrderAllowed(true);
                        additionalParams.setZeroStepOrderSubAllowed(true);
                        additionalParams.setNullStepOrderSubAllowed(true);
                        instructions.addAll(session != null ?
                                getWorkInstructionUptoChangeEvent(session, gWorkOrders.getWorkOrder(), buList, req.getChangeEventNumber(), additionalParams)
                                : getWorkInstructionUptoChangeEvent(gWorkOrders.getWorkOrder(), buList, req.getChangeEventNumber(), additionalParams));
                    }
                    if (instructions.isEmpty()) {
                        instructions = session != null ?
                                shopFloorDAO.getSpecificInstructions(req, buList, true, snSetup, session)
                                : shopFloorDAO.getSpecificInstructions(req, buList, true, snSetup);
                        if(checkChangeEventNumber) {
                            // Following the conditions of above function, if any change occurred in above function, please review the below conditions
                            additionalParams.setNaRouteCodeAllowed(true);
                            additionalParams.setNullRouteCodeAllowed(true);
                            instructions.addAll(session != null ?
                                    getWorkInstructionUptoChangeEvent(session, gWorkOrders.getWorkOrder(), buList, req.getChangeEventNumber(), additionalParams)
                                    : getWorkInstructionUptoChangeEvent(gWorkOrders.getWorkOrder(), buList, req.getChangeEventNumber(), additionalParams));
                        }
                    }
                }
            }
        }
        req.setWorkOrder(reqWorkOrder); // returning the original reference

        GOperation operationCode = null;
        if(req.getGOperationHistPk() != null && req.getGOperationHistPk() != 0) {
            operationCode = session != null ? operationDAO.getOperationByHist(req.getGOperationHistPk(), session)
                    : operationDAO.getOperationByHist(req.getGOperationHistPk());
        } else if(req.getOpcodeRevision()!=null) {
            // TODO: should get from operationHistPk of step
            operationCode = session != null ?
                    operationDAO.getOperationCodeForStep(req.getOperationCode(), buList, req.getPlanNumber(), req.getPlanRevision(), req.getOpcodeRevision(), session)
                    : operationDAO.getOperationCodeForStep(req.getOperationCode(), buList, req.getPlanNumber(), req.getPlanRevision(), req.getOpcodeRevision());
        }

        if (!instructions.isEmpty()) {
            instructions = filterSpecInstructions(session, instructions, req, operationCode, gWorkOrders, buList);
        }

        List<SnSpecInstructions> filteredInstructions = new ArrayList<>();

        for (SnSpecInstructions temp : instructions) {
            if (!isNullorEmpty(req.getWorkOrder())
                    && (!isNullorEmpty(temp.getWorkOrder()))
                    && (!req.getWorkOrder().equals(temp.getWorkOrder()))
                    && (!snSetup.getSubstWorkOrder().equals(temp.getWorkOrder()))) {
                continue;
            } else if (!isNullorEmpty(req.getRouteCode())
                    && (!isNullorEmpty(temp.getRouteCode()))
                    && !"N/A".equals(temp.getRouteCode())
                    && (!req.getRouteCode().equals(temp.getRouteCode()))
                    && !temp.getRouteCode().isEmpty()) {
                continue;
            }
            filteredInstructions.add(temp);
        }

        instructions = filteredInstructions;
        if(!isBeforeOperationCompletion) {
            populateInstructionDataForInstructionList(session, instructions, response);
        }
        response.setInstructionsList(instructions); // For internal use only, we are clearing this data in controller as iframe does not need this yet
        
        
        //setting view 0
        if(!isBeforeOperationCompletion) {
            populateInstConcatanetedForInstructionData(response);
        }
        return response;
    }
    
    
    private void populateInstructionDataForInstructionList(Session session, List<SnSpecInstructions> instructions, SFEInstructionDataResponseDTO response) throws SQLException {
        List<Long> nonViewableAttachments = new ArrayList<>();
        for ( SnSpecInstructions temp : instructions ) {

            SFEInstructionDTO inst = new SFEInstructionDTO();
            inst.setAttachmentGrp( temp.getAttachmentGrpViewable() );
            inst.setAttachmentGrpBusinessUnit( temp.getBusinessUnit() );
            inst.setSpecInstSn(temp.getSpecInstSn());
            inst.setSpecInstRev(temp.getSpecInstRev());
            inst.setSnSpecInstructionsPk(temp.getSnSpecInstructionsPk());
            if ( temp.getAttachmentGrpViewable() != 0 ) {
                AttachmentRequestDTO attReq = new AttachmentRequestDTO();
                attReq.setAtRev( 0 );
                attReq.setAtSn( 0 );
                attReq.setAttachmentGrp( temp.getAttachmentGrpViewable() );
                attReq.setBusinessUnit( userInfo.getBusinessUnit() );
                attReq.setModuleType( "SN" );
                attReq.setrStatus( "A" );
                inst.setAttatchment(session != null ? attachmentsService.getAttachment(session, attReq, false ) : attachmentsService.getAttachment( attReq ) );
            }

            if ( temp.getSpecInstMtsn() != null && temp.getSpecInstMtsn() > 0 ) {
                MemoRequestDTO memoReq = new MemoRequestDTO();
                memoReq.setModuleType( "SN" );
                memoReq.setMtsn( temp.getSpecInstMtsn() );
                memoReq.setrStatus( "A" );
                memoReq.setBusinessUnit( userInfo.getBusinessUnit() );
                inst.setMemoText(session != null
                        ? memoService.getMemoText( memoReq, temp.getBusinessUnit(), false, session ).getMemoHtml()
                        : memoService.getMemoText( memoReq, temp.getBusinessUnit(), false ).getMemoHtml());
            }

            if(temp.getAttachmentGrp() != 0) {
                nonViewableAttachments.add(temp.getAttachmentGrp());
            }

            //get custom element data
            //CustomElementGetSaveDataRequestDTO custElementRequest = new CustomElementGetSaveDataRequestDTO();
            CustomElementGetRequestDTO custElementReq = new CustomElementGetRequestDTO(temp.getSnSpecInstructionsPk(), temp.getSpecInstRev(), "SNS", null, 0L, temp.getBusinessUnit());
            CustomElementGetResponseDTO customElementDetails = session != null ? customDataCaptureService.getElementsByCustomRecord(session, custElementReq)
                    : customDataCaptureService.getElementsByCustomRecord(custElementReq);
            if(customElementDetails != null) {
                inst.setCustomElementsData(customElementDetails.getElements());
                inst.setCustomRecordDetail(customElementDetails.getCustomRecordDetail());
            }
            //inst.setCustomElementsData(customDataCaptureService.getSnCustomElementsData(custElementRequest).getCustomElementsData());
            response.setInstructionData( inst );
        }
        response.setNonViewableAttachments(nonViewableAttachments);
    }
    
    private void populateInstConcatanetedForInstructionData(SFEInstructionDataResponseDTO response) {
        //setting view 0
        List<SFEInstructionDTO> instData = response.getInstructionData();
        if(instData.size() > 0){
            SFEInstructionConcatenatedDTO concat = new SFEInstructionConcatenatedDTO();
            for(SFEInstructionDTO data : instData) {
                concat.setAttatchmentGrp(data.getAttachmentGrp());
                if(data.getAttatchment() != null){
                    concat.setVisableAttatchment(data.getAttatchment());
                }
                if ( !isNullorEmpty(data.getMemoText()) ) {
                    if(!isNullorEmpty(concat.getMemoText())){
                        String memo = concat.getMemoText();
                        memo = memo + "<p style=\"margin-bottom:11px;\"><span style=\"font-family:Calibri,sans-serif;color:#000000;font-size:11pt;\">*************************************************</span></p>" + data.getMemoText();
                        concat.setMemoText(memo);
                    }else{
                        concat.setMemoText(data.getMemoText());
                    }
                }
            }
            response.setInstructionConcatenated(concat);
        }
    }

    public CommonBooleanResponseDTO saveRevisionWarningAcknowledgment(SFEInstructionDataRequestDTO req) throws Exception {
        CommonBooleanResponseDTO response = new CommonBooleanResponseDTO();
        SnSpecInstReviewHist snSpecInstReviewHist = new SnSpecInstReviewHist();
        snSpecInstReviewHist.setAcknowledgedBy(req.getOperator());
        snSpecInstReviewHist.setBusinessUnit(req.getBusinessUnit());
        snSpecInstReviewHist.setDateAcknowledged(dateUtils.getCurrentUTCDate());
        snSpecInstReviewHist.setOperationCode(req.getOperationCode());
        snSpecInstReviewHist.setStepOrder(req.getStepOrder());
        snSpecInstReviewHist.setStepOrderSub(req.getSubStepOrder());
        snSpecInstReviewHist.setWorkOrder(req.getWorkOrder());
        response.setResponse(snSpecInstReviewHistDAO.saveOrUpdateSnSpecInstReviewHist(snSpecInstReviewHist));
        return response;
    }

    public CommonBooleanResponseDTO checkEligibilityToShowRevisionChangeWarning(SFEInstructionDataRequestDTO req) {
        CommonBooleanResponseDTO response = new CommonBooleanResponseDTO();
        boolean eligible = false;
        if(req.getPlanRevision() != null && req.getPlanRevision() > 1) {
            List<String> businessUnitList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
            SnSpecInstReviewHist snSpecInstReviewHist = snSpecInstReviewHistDAO.getSnSpecInstReviewHist(req.getWorkOrder(),
                    req.getStepOrder(),
                    req.getSubStepOrder(),
                    req.getOperationCode(),
                    req.getOperator(),
                    req.getBusinessUnit());
            if (snSpecInstReviewHist == null) {
                List<Long> revisionListReviewedByCurrentLogin = shopFloorDAO.getPlanRevisionRelatedToSnTransHistOperatedByLoginId(req);
                if (revisionListReviewedByCurrentLogin != null & !revisionListReviewedByCurrentLogin.isEmpty()) {
                    eligible = true;
                    for (Long revision : revisionListReviewedByCurrentLogin) {
                        if (revision != null && revision >= req.getPlanRevision()){
                            eligible = false;
                            break;
                        }
                    }
                    if(eligible) {
                        List<SnSpecInstructions> snSpecInstructionsList = shopFloorDAO.getSpecificInstructionsForRecordChanged(req.getPlanNumber(),
                                req.getPlanRevision(),
                                businessUnitList,
                                req.getStepOrder(),
                                req.getSubStepOrder(),
                                req.getOperationCode(),
                                req.getPartNumber(),
                                "A");
                        eligible = !snSpecInstructionsList.isEmpty();
                    }
                }
            }
        }
        response.setResponse(eligible);
        return response;
    }

    public SupervisorAuthenticateResponseDTO loginValidate ( SupervisorAuthenticateRequestDTO req ) throws SQLException, Exception {
        //included the AcId loginId
        SupervisorAuthenticateResponseDTO response = new SupervisorAuthenticateResponseDTO();
        AcIds acIds = businessUnitDAO.getAcIds( req.getLoginId() );
        AcIds alias = businessUnitDAO.getLoginAlias( req.getLoginId() );

        if ( !isNull( acIds ) ) {
            completeLoginValidate(acIds, req, response);
        } else if(!isNull(alias)){
            completeLoginValidate(alias, req, response);
        }
        else{
            response.setMessage( "INVALID_LOGIN_PASS" );
        }

        return response;
    }

    private void completeLoginValidate(AcIds acIds, SupervisorAuthenticateRequestDTO req, SupervisorAuthenticateResponseDTO response) throws SQLException, Exception{
        GSetup gSetup = gSetupDAO.getGSetup(TipUtils.TIPWEB_IDENTIFIER);
        if ( gSetup.getLockLoginCount() > 0L && acIds.getFailedLogins() >= gSetup.getLockLoginCount() ) {
            response.setMessage( "CONTACT_SYSTEM_ADMIN" );
            return;
        }

        if ( !"A".equals( acIds.getRStatus() ) || !userService.validate( acIds.getLoginid(), req.getPassword(), acIds ) ) {
            response.setMessage( "INVALID_LOGIN_PASS" );
            businessUnitDAO.setLoginSuccess( acIds.getLoginid(), false );
            return;
        }

        businessUnitDAO.setLoginSuccess( acIds.getLoginid(), true ); // need to update table on successful login
        response.setLoginId(acIds.getLoginid());

        return;
    }

    public SupervisorAuthenticateResponseDTO validateSupervisor ( SupervisorAuthenticateRequestDTO req ) throws SQLException, Exception {
        //included the AcId loginId
        SupervisorAuthenticateResponseDTO response = new SupervisorAuthenticateResponseDTO();
        AcIds acIds = businessUnitDAO.getAcIds( req.getLoginId() );
        AcIds alias = businessUnitDAO.getLoginAlias( req.getLoginId() );

        if ( !isNull( acIds ) ) {
            completeSupervisorValidate(acIds, req, response);
        } else if(!isNull(alias)){
            completeSupervisorValidate(alias, req, response);
        }
        else{
            response.setMessage( "INVALID_LOGIN_PASS" );
        }

        return response;
    }

    public SupervisorAuthenticateResponseDTO validateSupervisorForSamlUsers ( SupervisorAuthenticateRequestDTO req ) throws SQLException, Exception {
        //included the AcId loginId
        SupervisorAuthenticateResponseDTO response = new SupervisorAuthenticateResponseDTO();
        AcIds acIds = businessUnitDAO.getAcIds( req.getLoginId() );
        AcIds alias = businessUnitDAO.getLoginAlias( req.getLoginId() );

        if ( !isNull( acIds ) ) {
            completeSupervisorValidateForSamlUsers(acIds, req, response);
        } else if(!isNull(alias)){
            completeSupervisorValidateForSamlUsers(alias, req, response);
        }
        else{
            response.setMessage( "INVALID_LOGIN_PASS" );
        }

        return response;
    }

    private void completeSupervisorValidate(AcIds acIds, SupervisorAuthenticateRequestDTO req, SupervisorAuthenticateResponseDTO response) throws SQLException, Exception{
        if ( !"A".equals( acIds.getRStatus() ) || !userService.validate( acIds.getLoginid(), req.getPassword(), acIds ) ) {
                response.setMessage( "INVALID_LOGIN_PASS" );
                businessUnitDAO.setLoginSuccess( acIds.getLoginid(), false );
                return;
            }

        GSetup gSetup = gSetupDAO.getGSetup(TipUtils.TIPWEB_IDENTIFIER);
        if ( gSetup.getLockLoginCount() > 0L && acIds.getFailedLogins() >= gSetup.getLockLoginCount() ) {
            response.setMessage( "CONTACT_SYSTEM_ADMIN" );
            return;
        }

        if (!isNullorEmpty(req.getApprovalGroup()) && !validateSuperVisorApprovalGroup(req)) {
            response.setMessage("LOGIN_ID_NOT_ASSOCIATED_WITH_AUTHORIZED_APPROVAL_GROUP");
            return;
        }

        businessUnitDAO.setLoginSuccess( acIds.getLoginid(), true ); // need to update table on successful login


        if(req.getValidateSuperviseOverride()) {
            List<AcSecurityGroupDTO> securityGroups = securityDAO.getSecurityGroups(req.getLoginId(), userInfo.getBusinessUnit());
            AcSecurityGroupDTO consolidatedSecurityGroup = PropertyHelper.consolidateSecurityProperties(securityGroups, AcSecurityGroupDTO.class);

            if (!isNull(consolidatedSecurityGroup)&&"T".equals(consolidatedSecurityGroup.getPerformSkillOverride())) {
                response.setLoginId(acIds.getLoginid());//added for when an alias is set. we need the true loginID for record keeping
            } else {
                response.setMessage("USER_NOT_AUTH_TO_SUPERVISOR_OVERRIDE");
            }
        } else {
            response.setLoginId(acIds.getLoginid());
        }
        return;
    }


    private void completeSupervisorValidateForSamlUsers(AcIds acIds, SupervisorAuthenticateRequestDTO req, SupervisorAuthenticateResponseDTO response) throws SQLException, Exception{
        GSetup gSetup = gSetupDAO.getGSetup(TipUtils.TIPWEB_IDENTIFIER);

        if ( gSetup.getLockLoginCount() > 0L && acIds.getFailedLogins() >= gSetup.getLockLoginCount() ) {
            response.setMessage( "CONTACT_SYSTEM_ADMIN" );
            return;
        }

        if (!isNullorEmpty(req.getApprovalGroup()) && !validateSuperVisorApprovalGroup(req)) {
            response.setMessage("LOGIN_ID_NOT_ASSOCIATED_WITH_AUTHORIZED_APPROVAL_GROUP");
            return;
        }

        businessUnitDAO.setLoginSuccess( acIds.getLoginid(), true ); // need to update table on successful login
        if(req.getValidateSuperviseOverride()) {
            List<AcSecurityGroupDTO> securityGroups = securityDAO.getSecurityGroups(req.getLoginId(), userInfo.getBusinessUnit());
            AcSecurityGroupDTO consolidatedSecurityGroup = PropertyHelper.consolidateSecurityProperties(securityGroups, AcSecurityGroupDTO.class);

            if ("T".equals(consolidatedSecurityGroup.getPerformSkillOverride())) {
                response.setLoginId(acIds.getLoginid());//added for when an alias is set. we need the true loginID for record keeping
            } else {
                response.setMessage("USER_NOT_AUTH_TO_SUPERVISOR_OVERRIDE");
            }
        } else {
            response.setLoginId(acIds.getLoginid());
        }

        return;
    }

    private Boolean validateSuperVisorApprovalGroup(SupervisorAuthenticateRequestDTO req) {
        Boolean approvalGrpValidated = false;
        List<String> securityGrpList = accessService.getSecurityGroupList(req.getLoginId(), req.getBusinessUnit());
        SecGrpRelListRequestDTO secGrpRelListRequestDTO = new SecGrpRelListRequestDTO();
        secGrpRelListRequestDTO.setSecurityGroupList(securityGrpList);
        secGrpRelListRequestDTO.setBusinessUnit(req.getBusinessUnit());
        SecGrpToApprRelListResponseDTO secGrpToApprRelListResponseDTO= securityGroupService.getSecToApprRelList(secGrpRelListRequestDTO);
        List<SecGrpToApprDTO> secGrpToApprDTOList = secGrpToApprRelListResponseDTO.getSecurityGrpToApprRelList();

        for(SecGrpToApprDTO secGrpToApprDTO: secGrpToApprDTOList){
            if(secGrpToApprDTO.getApprovalGroup().equals(req.getApprovalGroup())) {
                approvalGrpValidated = true;
                break;
            }
        }

        return approvalGrpValidated;
    }

    public SFEClockResponseDTO getViewTime ( SFEClockRequestDTO req ) throws Exception {
        SfePwadmin sfePwadmin = securityDAO.getPwadmin( userInfo.getSecurityGroups(), userInfo.getBusinessUnit(), SfePwadmin.class );
        List<SfeClock> sfeClockList = sfeClockDAO.getSfeClock( userInfo.getLoginId(), req.getWorkOrder(), userInfo.getBusinessUnit(), sfePwadmin.getAllowViewAllWorkOrderTime() );
        SFEClockResponseDTO response = new SFEClockResponseDTO();
        response.setSfeClockList( sfeClockList );
        return response;
    }

    public SFEClockAPIResponseDTO getViewTimeForAPI (SFEClockAPIRequestDTO req ) throws Exception {
        SFEClockAPIResponseDTO response = new SFEClockAPIResponseDTO();
        if( req.getStartDate() == null ) {
            response.setMessage( "Starting date is Required" );
        } else if(isNullorEmpty(req.getBusinessUnit()) ) {
            response.setMessage( "Business Unit is Required" );
        }

        if(req.getEndDate() == null) {
            req.setEndDate(dateUtils.getCurrentUTCDate());
        }

        List<SfeClockApiDTO> sfeClockList = sfeClockDAO.getSfeClockApiData(req);
        response.setSfeClockList( sfeClockList );
        return response;
    }

    public SfeMultipleClockOnOffResponseDTO saveDataWhenMultipleClockOnClockOffRecord(SaveMultipleDataClockOnClockOffRequestDTO req) throws Exception {
        SfeMultipleClockOnOffResponseDTO response = new SfeMultipleClockOnOffResponseDTO();
        List<SfeClockOnOffResponseDTO> sfeClockOnOffDataList= new ArrayList<>();
        for( SaveDataClockOnClockOffRequestDTO clockOnClockOffData : req.getMultipleClockOnClockOffDataList()) {
            sfeClockOnOffDataList.add(saveDataWhenClockOnClockOffRecord(clockOnClockOffData));
        }
        response.setSfeClockMultipleOnOffDataList(sfeClockOnOffDataList);
        return response;
    }

    public SfeClockOnOffResponseDTO saveDataWhenClockOnClockOffRecord ( SaveDataClockOnClockOffRequestDTO request ) throws Exception {
        SfeClockOnOffResponseDTO response = new SfeClockOnOffResponseDTO();

        boolean isSuccessWoSteps = false;

        Transaction tx = null;
        Session session = sessionFactory.openSession();

        try {
            tx = session.beginTransaction();
            tx.setTimeout( 1000 );

            SfeClock newClock = request.getSfeClock();
            String loginId = newClock.getLoginid() != null ? newClock.getLoginid() : userInfo.getLoginId();
            String busUnit = newClock.getBusinessUnit() != null ? newClock.getBusinessUnit() : userInfo.getBusinessUnit();
            newClock.setRevisedBy(isNullorEmpty(request.getLoginAuthenticated()) ? userInfo.getLoginId() : request.getLoginAuthenticated());
            SfeClock lastClock = sfeClockDAO.getClockState( loginId, busUnit );
            GBusinessUnit gBusinessUnit = businessUnitDAO.getGBusinessUnit( busUnit, session );
            if ( lastClock != null ) {
                if(gBusinessUnit != null && "T".equals(gBusinessUnit.getAllowClockMultipleOp())) {
                    //Don't prevent multi clock on. Prevent only if clocking on the same wo/operation/step/substep
                    if ( lastClock.getTransactType().equals(newClock.getTransactType()) &&
                            ! isNullorEmpty(lastClock.getWorkOrder()) && lastClock.getWorkOrder().equals(newClock.getWorkOrder()) &&
                            lastClock.getOperationCode().equals(newClock.getOperationCode()) &&
                            lastClock.getStepOrder() == newClock.getStepOrder() &&
                            lastClock.getStepOrderSub() != null && newClock.getStepOrderSub() != null &&
                            lastClock.getStepOrderSub().compareTo(newClock.getStepOrderSub()) == 0
                    ) {
                        if(lastClock.getLoginid().equals(newClock.getLoginid())) {
                            return response;
                        }
                        response.setMessage( lastClock.getTransactType().equals("I") ? "ALREADY_CLOCKED_ON" : "ALREADY_CLOCKED_OFF");
                        return response;
                    }
                } else {
                    if ( lastClock.getTransactType().equals(newClock.getTransactType()) ) {
                        response.setMessage( lastClock.getTransactType().equals("I") ? "ALREADY_CLOCKED_ON" : "ALREADY_CLOCKED_OFF");
                        return response;
                    }
                    if ( lastClock.getTransactType().equals("I") &&
                            ( !lastClock.getOperationCode().equals(newClock.getOperationCode()) ||
                                    (Long.compare(lastClock.getStepOrder(), newClock.getStepOrder()) != 0) ||
                                    (lastClock.getStepOrderSub() != null && newClock.getStepOrderSub() != null
                                            && lastClock.getStepOrderSub().compareTo(newClock.getStepOrderSub()) != 0)
                            ) ) {
                        response.setMessage("CLOCKED_ON_TO_OTHER");
                        return response;
                    }
                }
            }

            AcIdsBum acIdsBum = accessControlDAO.getAcIdsBumByLoginIdAndBusinessUnit(session, loginId, busUnit);
            if(acIdsBum != null) {
                newClock.setWorkShift(acIdsBum.getWorkShift());
            }


            String externalApiError = null;
            if(gBusinessUnit != null && gBusinessUnit.getgBusinessUnitExt() != null
                    && "T".equals(gBusinessUnit.getgBusinessUnitExt().getSendLaborChargingDataExt())) {
                externalApiError = saveInExternalClock(newClock);
            }

            /** TIPQA Logic continues below, if there are no errors*/
            if (StringHelper.isNullorEmpty(externalApiError)) {
                newClock.setClockInOutTime(dateUtils.getCurrentUTCDate());
                sfeClockDAO.saveSfeClockRecord(newClock);
                response.setUpdatedSfeClockData(newClock);
                response.setSuccess(true);
                UpdateWorkOrderOperationStepsRequestDTO stepRec = request.getgWorkOrderStep();
                if ( request.getSfeClock().getTransactType().equals("I") &&
                        stepRec != null &&
                        ("W".equals(stepRec.getOperationStatus()) || "A".equals(stepRec.getOperationStatus()))) {
                    isSuccessWoSteps = startWorkOrderOperation(stepRec, response, session);
                    stepRec.setOperationStatus("S");
                    if ( isSuccessWoSteps ) {
                        response.setClockedOnOperationStatusChanged(isSuccessWoSteps);
                        response.setClockedOnOperationStatus(stepRec.getOperationStatus());
                        response.setClockedOnOperation(request.getSfeClock().getOperationCode());
                    }
                    tx.commit();
                    if ( !isSuccessWoSteps ) {
                        response.setMessage( PropertyUtil.getString("FAILED_TO_START_THE_OPERATION"));
                    }
                }
            } else {
                response.setMessage(externalApiError);
            }
        } catch ( Exception e ) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            if ( tx != null ) {
                tx.rollback();
            }
            throw e;
        } finally {
            session.close();
        }
        return response;
    }

    public GWorkOrderOperationSteps getImmediateOperationStepFromHost(String workOrder, Long stepOrder, Long stepOrderSub, String businessUnit) {
        if (!isNullorEmpty(workOrder) && !isNull(stepOrder) && !isNull(stepOrderSub)) {
            GWorkOrders gWorkOrder = workOrderDAO.getGWorkOrder(workOrder, businessUnit);
            List<GWorkOrderOperationSteps> operationStepsByStepOrder =
                    workOrderDAO.getGWorkOrderOperationStepsByWorkOrderStepOrder(workOrder, stepOrder, businessUnit, gWorkOrder.getAuditTrailRevision());

            GWorkOrderOperationSteps immediateParentStep = null;
            for (GWorkOrderOperationSteps step : operationStepsByStepOrder) {
                if ("T".equals(step.getFromHost())) {
                    immediateParentStep = step;
                }
                if (stepOrderSub == step.getStepOrderSub()) {
                    return immediateParentStep;
                }
            }
        }

        return null;
    }

    public SfeClockOnOffResponseDTO saveMultiClockOffRecords( SaveClockOffRequestDTO request ) throws Exception {
        SfeClockOnOffResponseDTO response = new SfeClockOnOffResponseDTO();
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout( 1000 );
            for(SfeClock sfeClock : request.getSfeClockList()) {
                SfeClock newSfeClock = sfeClockDAO.getClockState(session, sfeClock.getLoginid(), sfeClock.getBusinessUnit(), sfeClock.getWorkOrder(), sfeClock.getOperationCode(), sfeClock.getStepOrder(), sfeClock.getStepOrderSub());
                if(newSfeClock == null) {
                    continue;
                }
                if (newSfeClock != null &&  "O".equals(newSfeClock.getTransactType()) ) {
                    response.setMessage( "ALREADY_CLOCKED_OFF" );
                    return response;
                }

                if (newSfeClock != null) {
                    session.detach(newSfeClock);
                    newSfeClock.setSfeClockPk(0);
                    newSfeClock.setClockSn(0);
                    newSfeClock.setTransactType("O");
                    newSfeClock.setClockInOutTime(dateUtils.getCurrentUTCDate());
                    newSfeClock.setRevisedBy(isNullorEmpty(request.getLoginAuthenticated()) ? userInfo.getLoginId() : request.getLoginAuthenticated());
                }

                String clockBusinessUnit = !isNullorEmpty(sfeClock.getBusinessUnit()) ? sfeClock.getBusinessUnit() : userInfo.getBusinessUnit();
                GBusinessUnit businessUnitObj = businessUnitDAO.getGBusinessUnit(clockBusinessUnit, session);

                String externalApiError = null;
                if(businessUnitObj != null && businessUnitObj.getgBusinessUnitExt() != null
                        && "T".equals(businessUnitObj.getgBusinessUnitExt().getSendLaborChargingDataExt())) {
                    externalApiError = saveInExternalClock(newSfeClock);
                }

                if (StringHelper.isNullorEmpty(externalApiError)) {
                    newSfeClock.setClockInOutTime(dateUtils.getCurrentUTCDate());
                    sfeClockDAO.saveSfeClockRecord(newSfeClock);
                } else {
                    response.setMessage( externalApiError );
                    return response;
                }
            }
            tx.commit();
            response.setSuccess(true);
        } catch ( Exception e ) {
            if ( tx != null ) {
                tx.rollback();
            }
            throw e;
        } finally {
            session.close();
        }
        return response;
    }
    
    public boolean startWorkOrderOperation(UpdateWorkOrderOperationStepsRequestDTO request) throws Exception {
        return startWorkOrderOperation(request, null, null);
    }

    public boolean startWorkOrderOperation(UpdateWorkOrderOperationStepsRequestDTO request, SfeClockOnOffResponseDTO clockResponse,
                                           Session session) throws Exception {
        boolean success = false;
        GWorkOrders wo = new GWorkOrders();
        GWorkOrderOperationSteps opStep = new GWorkOrderOperationSteps();
        boolean workOrderLoaded = false;

        if(request.getOperationStatus().equals("W") || request.getOperationStatus().equals("A")) {
            request.setOperationStatus("S");
            boolean isSuccessWoSteps = workOrderDAO.startOperationStep(request, session);
            if( isSuccessWoSteps ) {
                success = isSuccessWoSteps;
                GWorkOrders record = session == null ?  woStatusDAO.getWorkOrderStatusRecord(request.getWorkOrder(), request.getBusinessUnit())
                        : woStatusDAO.getWorkOrderStatusRecord(request.getWorkOrder(), request.getBusinessUnit(), session);
                if ( !isNull( record ) && record.getWorkOrderStatus().equals( "REL" ) ) {
                    record.setWorkOrderStatus( "WIP" );
                    if (clockResponse == null) {
                        success = woStatusDAO.updateWorkOrderStatusRecord( record );
                    } else {
                        session.update(record);
                        clockResponse.setClockedOnOperationWorkOrder(record.getWorkOrder());
                    }
                }

                workOrderLoaded = true;
                PropertyHelper.copyProperties(record, wo);
                // Load information for sending sfe witness/inspection email
                if (session == null) {
                    opStep = workOrderDAO.getGWorkOrderOperationStep(request.getWorkOrder(), request.getOperationCode(),
                            String.valueOf(request.getStepOrder()), String.valueOf(request.getStepOrderSub()),request.getBusinessUnit(), "");
                    writeEmailRecordsForSfeOpSteps(opStep, false, wo);
                } else {
                    opStep = workOrderDAO.getGWorkOrderOperationStep(request.getWorkOrder(), request.getOperationCode(),
                            String.valueOf(request.getStepOrder()), String.valueOf(request.getStepOrderSub()),request.getBusinessUnit(), "", session);
                    writeEmailRecordsForSfeOpSteps(opStep, false, wo, session);
                }
            }
        } else {
            success = true;
        }
        //need to check for transHist to make sure we are locking operation steps and specific instructions
        List<SnTransHist> transHist = session == null ? shopFloorDAO.getSnIdentHist( request.getPartNumber(), request.getStepOrder(),
                request.getStepOrderSub(), request.getWorkOrder(), request.getBusinessUnit())
                : shopFloorDAO.getSnIdentHist( request.getPartNumber(), request.getStepOrder(),
                    request.getStepOrderSub(), request.getWorkOrder(), request.getBusinessUnit(), session);
        if(transHist == null || transHist.isEmpty() || transHist.size() == 0) {
            if (!workOrderLoaded) {
                if (session == null) {
                    wo = workOrderDAO.getGWorkOrder(request.getWorkOrder(), request.getBusinessUnit());
                    opStep = workOrderDAO.getGWorkOrderOperationStep(request.getWorkOrder(), request.getOperationCode(),
                            String.valueOf(request.getStepOrder()), String.valueOf(request.getStepOrderSub()),
                            request.getBusinessUnit(), "");
                } else {
                    wo = workOrderDAO.getGWorkOrder(session, request.getWorkOrder(), request.getBusinessUnit());
                    opStep = workOrderDAO.getGWorkOrderOperationStep(request.getWorkOrder(), request.getOperationCode(),
                            String.valueOf(request.getStepOrder()), String.valueOf(request.getStepOrderSub()),
                            request.getBusinessUnit(), "", session);
                }
            }
            WoOperationStepCompletionQtyUpdateRequestDTO req = getWoOperationStepCompletionReq(wo, opStep);
            saveSnTransHistRecordForWo(new SnTransHist(), req, "", null, session);
            updateSnTransToSpecificInstructionRelation(req, true, session);
        }
        return success;
    }

    public Pair<Boolean,Set<String>> writeEmailRecordsForSfeOpSteps(GWorkOrderOperationSteps opStep,
                                                                    boolean isOpStepCompleting,
                                                                    GWorkOrders workOrder) throws Exception {
        return writeEmailRecordsForSfeOpSteps(opStep, isOpStepCompleting, workOrder, null);
    }


    public Pair<Boolean,Set<String>> writeEmailRecordsForSfeOpSteps(GWorkOrderOperationSteps opStep,
                                                                    boolean isOpStepCompleting,
                                                                    GWorkOrders workOrder,
                                                                    Session session) throws Exception {
        boolean shouldSendEmail;
        String templateDescription;
        String approvalGrp;
        GOperation operation;
        Pair<Boolean,Set<String>> emailSend = new Pair<>(false, new HashSet<>());
        List<String> businessUnits = session != null ? businessUnitService.getBusinessUnitListWithSession(session, opStep.getBusinessUnit())
                : businessUnitService.getBusinessUnitList(opStep.getBusinessUnit());

        if(opStep.getGOperationHistPk() != null) {
            operation = session != null ? operationDAO.getOperationByHist(opStep.getGOperationHistPk(), session)
                    : operationDAO.getOperationByHist(opStep.getGOperationHistPk());
        } else {
            operation = session != null ?
                    operationDAO.getOperationCodeForStep(opStep.getOperationCode(), businessUnits, opStep.getPlanNumber(),
                            opStep.getPlanRevision(), opStep.getOpcodeRevision(), session)
                    : operationDAO.getOperationCodeForStep(opStep.getOperationCode(), businessUnits, opStep.getPlanNumber(),
                            opStep.getPlanRevision(), opStep.getOpcodeRevision());
        }

        if (isOpStepCompleting) {
            shouldSendEmail = !isNullorEmpty(operation.getInspectApprovalGrp());
            templateDescription = !isNullorEmpty(operation.getActionItemEmailTemplt()) ?
                    operation.getActionItemEmailTemplt() : "Shop Floor Inspection Notification";
            approvalGrp = operation.getInspectApprovalGrp();
            if (shouldSendEmail) {
                dashboardService.increaseCallBoardCount(opStep.getWorkOrder(), operation.getInspectApprovalGrp(),
                        opStep.getBusinessUnit(), opStep.getStepOrder(), opStep.getStepOrderSub(), session);
            }
        } else {
            shouldSendEmail = !isNullorEmpty(operation.getApprovalGroup())
                    && !"N".equals(operation.getReqSfeWitness());
            templateDescription = !isNullorEmpty(operation.getWitnessEmailTemplt()) ?
                    operation.getWitnessEmailTemplt() : "Shop Floor Witness Notification";
            approvalGrp = operation.getApprovalGroup();
        }

        if (!shouldSendEmail) {
            return emailSend;
        }

        if (isNull(workOrder)) {
            workOrder = session != null ? woStatusDAO.getWorkOrderStatusRecord(opStep.getWorkOrder(), opStep.getBusinessUnit(), session)
                    : woStatusDAO.getWorkOrderStatusRecord(opStep.getWorkOrder(), opStep.getBusinessUnit());
        }

        List<ActionItem> actionItemList = session != null ?
                shopFloorDAO.getActionItemList(opStep.getWorkOrder(),
                        opStep.getOperationCode(), opStep.getStepOrder(), opStep.getStepOrderSub(), opStep.getBusinessUnit(), session)
                : shopFloorDAO.getActionItemList(opStep.getWorkOrder(), opStep.getOperationCode(), opStep.getStepOrder(),
                        opStep.getStepOrderSub(), opStep.getBusinessUnit());

        String actionItemNumberStringList = getActionItemNumberStringList(actionItemList);

        SfeWoOpStepNotificationDTO sfeNotificationDTO = new SfeWoOpStepNotificationDTO();
        PropertyHelper.copyProperties(opStep, sfeNotificationDTO);
        sfeNotificationDTO.setApprovalGroup(approvalGrp);
        sfeNotificationDTO.setPartNumber(workOrder.getPartNumber());
        sfeNotificationDTO.setActionItemNumberListString(actionItemNumberStringList);

        String recordType = "Work Order - Operation Code";
        String recordNumber = workOrder.getWorkOrder() + " - " + operation.getOperationCode();

        emailSend = notificationTemplateService.writeEmailRecordForSfeWoOperationSteps(sfeNotificationDTO,
                approvalGrp, templateDescription, operation.getBusinessUnit(), "OPERATION_CODE",
                recordType, recordNumber, false, session);

        return emailSend;
    }

    public String getActionItemNumberStringList(List<ActionItem> actionItemList) {
        List<Object> actionItemNumberList = null;
        if (!isNull(actionItemList) && !actionItemList.isEmpty()) {
            actionItemNumberList = actionItemList.stream().map(ActionItem::getActionItemNumber).collect(Collectors.toList());
        }
        return utilService.getCommaSeparatedStringFromObjectList(actionItemNumberList);
    }

    public SFEClockDTO getClockState ( SFEClockRequestDTO req ) {
        SFEClockDTO response = new SFEClockDTO();
        SfeClock res = new SfeClock();
        if(req.getLoginId() == null ){
            res = sfeClockDAO.getClockState( userInfo.getLoginId(), userInfo.getBusinessUnit() );
        } else if (!isNullorEmpty(req.getOperationCode()) && req.getStepOrder() != null && req.getStepOrderSub() != null) {
            res = sfeClockDAO.getClockState(req.getLoginId(), req.getBusinessUnit(), req.getWorkOrder(), req.getOperationCode(), req.getStepOrder(), req.getStepOrderSub());
        } else {
            res = sfeClockDAO.getClockState(req.getLoginId(), req.getBusinessUnit());
        }
        response.setClock( res );
        return response;
    }

    public SFEClockDTO getMultiClockState ( SFEClockRequestDTO req ) {

        SFEClockDTO response = new SFEClockDTO();
        SfeClock res = sfeClockDAO.getClockState(req.getLoginId(), req.getBusinessUnit());
        response.setClock( res );
        return response;
    }

    public sfePwAdminResponseDTO getPwAdmin ( pwAdminRequestDTO req ) throws Exception {

        SfePwadmin sfePwadmin = securityDAO.getPwadmin( userInfo.getSecurityGroups(), req.getBusinessUnit(), SfePwadmin.class );
        sfePwAdminResponseDTO response = new sfePwAdminResponseDTO();
        response.setSfePwAdmin( sfePwadmin );
        return response;
    }

    public snSetupResponseDTO getSnSetup () throws Exception {
        SnSetupDTO snSetup = snSetUpDAO.getSnSetup(userInfo.getBusinessUnit());
        snSetupResponseDTO response = new snSetupResponseDTO();
        response.setSnSetup(snSetup);
        return response;
    }

    public AssignedSerialNumberForWorkOrderResponseDTO getAssignedSerialNumberForWOByStep ( SerialNumberByStepRequestDTO request ) throws Exception {
        if (request.isFetchByStep() && isNull(request.getMinStepSn())) {
            request.setMinStepSn(shopFloorDAO.getMinStepSn(request.getWorkOrder(), request.getOperationCode(),
                    request.getStepOrder(), request.getStepOrderSub(), request.getBusinessUnit()));
        }
        return getAssignedSerialNumberForWOByStepOrWo(request);
    }

    public AssignedSerialNumberForWorkOrderResponseDTO getAssignedSerialNumberForWO ( WorkOrderRequestDTO request ) throws Exception {
        return getAssignedSerialNumberForWOByStepOrWo(new SerialNumberByStepRequestDTO(request.getWorkOrder(), null,
                request.getBusinessUnit()));
    }

    public AssignedSerialNumberForWorkOrderResponseDTO getAssignedSerialNumberForWOByStepOrWo (SerialNumberByStepRequestDTO request) throws Exception {
        AssignedSerialNumberForWorkOrderResponseDTO response;
        List<String> buList = businessUnitService.getBusinessUnitList( request.getBusinessUnit() );
        response = gSerialAssignDAO.getActuallyAssignedSerialNumberForWO( buList, request.getBusinessUnit(), request.getWorkOrder(), request.getMinStepSn());
        List<AssignedSerialNumberForWorkOrderDTO> assignedSerialNumberList = response.getAssignedSerialNumberList();
        if(!assignedSerialNumberList.isEmpty()) {
            String partNumber = assignedSerialNumberList.get(0).getPartNumber();
            List<String> assignedSerials = assignedSerialNumberList.stream().map(AssignedSerialNumberForWorkOrderDTO::getSerialNum).collect(Collectors.toList());
            //Get serials which are dispositioned to scrap or distroyed
            SerialListResponseDTO serialWithFailedDisposition = serialService.serialDispositionValidation( partNumber, request.getBusinessUnit(), assignedSerials, false );
            for(String serialNuber : serialWithFailedDisposition.getSerialList()) {
                for(AssignedSerialNumberForWorkOrderDTO serialAssignObj : assignedSerialNumberList) {
                    if(serialAssignObj.getSerialNum().equals(serialNuber) ) {
                        serialAssignObj.setIsScrapped(true);
                    }
                }
            }
        }
        return response;
    }

    public SerialAssignGetResponseDTO getGSerialAssignRecord ( SerialAssignGetRequestDTO request ) {
        SerialAssignGetResponseDTO response = new SerialAssignGetResponseDTO();
        GSerialAssign gSerialAssign = gSerialAssignDAO.getGSerialAssignRecord(request.getSerialnum(), request.getPartNumber(), request.getBusinessUnit());
        if (!isNull(gSerialAssign)) {
            response.setSerialAssign(gSerialAssign);
        }
        return response;
    }

    private void serialUids( String bu, List<String> buList, String customer, String partNum, List<GSerialAssignDTO> serials, Session session ) {
        boolean doUid = false;
        GBusinessUnit busUnit = businessUnitDAO.getGBusinessUnit( bu, session );
        if ( "T".equals( busUnit.getGenerateUidSnAssign() ) ) {
            if ( "T".equals( busUnit.getGenUidOnlyUidTraceParts() ) ) {
                GItemMaster part = itemDAO.getItemMaster( partNum, buList, session );
                if ( "T".equals( part.getTraceByUid() ) ) {
                    doUid = true;
                }
            } else {
                doUid = true;
            }
        }
        if ( doUid ) {
            String agency;
            String entId;
            if ( StringUtils.isNotEmpty( customer ) ) {
                GCustomer cust = customerDAO.getCustomerRecord( customer, buList, session );
                agency = cust.getIssuingAgencyCode();
                entId = cust.getEnterpriseIdentifier();
            } else {
                agency = busUnit.getIssuingAgencyCode();
                entId = busUnit.getEnterpriseIdentifier();
            }
            if ( "D".equals( agency ) && StringUtils.isNotEmpty( entId ) ) {
                for ( GSerialAssignDTO item : serials ) {
                    String part = item.getPartNumber();
                    String serial = item.getSerialNum();
                    UidDTO  uids = serialService.buildUid( agency, entId, part, serial );
                    item.setStoredUid( uids.getStoredUid() );
                    item.setRawUid( uids.getRawUid() );
                    item.setConcatenatedUid( uids.getConcatenatedUid() );
                }
            }
        }
    }

    private GSerialAssign getGSerialAssignFromDTO ( GSerialAssignDTO serialAssignDTO ) {
        GSerialAssign gSerialAssign = new GSerialAssign();
        // handle NotNull fields
        BeanUtils.copyProperties( serialAssignDTO, gSerialAssign, PropertyHelper.getNullPropertyNames( serialAssignDTO ) );
        gSerialAssign.setRevision( isNull( serialAssignDTO.getRevision() ) ? 1 : serialAssignDTO.getRevision() );
        gSerialAssign.setLabelPrinted( isNull( serialAssignDTO.getLabelPrinted() ) ? "F" : serialAssignDTO.getLabelPrinted() );
        gSerialAssign.setCustSnMtsn( isNull( serialAssignDTO.getCustSnMtsn() ) ? 0 : serialAssignDTO.getCustSnMtsn() );
        gSerialAssign.setIsCustSnTextRevised( isNull( serialAssignDTO.getIsCustSnTextRevised() ) ? "F" : serialAssignDTO.getIsCustSnTextRevised() );
        gSerialAssign.setCustSnAttachmentGrp( isNull( serialAssignDTO.getCustSnAttachmentGrp() ) ? 0 : serialAssignDTO.getCustSnAttachmentGrp() );
        gSerialAssign.setIsCustSnAttachmentRevised( isNull( serialAssignDTO.getIsCustSnAttachmentRevised() ) ? "F" : serialAssignDTO.getIsCustSnAttachmentRevised() );
        gSerialAssign.setAssetNumber( isNull( serialAssignDTO.getAssetNumber() ) ? 0 : serialAssignDTO.getAssetNumber() );
        return gSerialAssign;
    }

    private GHostSerialAssignments getHostSerialAssignFromSerialAssign ( GSerialAssign asn ) {
        GHostSerialAssignments hostSerialAssign = new GHostSerialAssignments();

        BeanUtils.copyProperties( asn, hostSerialAssign, PropertyHelper.getNullPropertyNames( asn ) );

//        gSerialAssign.setIsCustSnAttachmentRevised( isNull( serialAssignDTO.getIsCustSnAttachmentRevised() ) ? "F" : serialAssignDTO.getIsCustSnAttachmentRevised() );
//        gSerialAssign.setAssetNumber( isNull( serialAssignDTO.getAssetNumber() ) ? 0 : serialAssignDTO.getAssetNumber() );
        return hostSerialAssign;
    }

    private AssignedSerialNumberForWorkOrderResponseDTO assignSerialNumbersToWO ( SnSetupDTO snSetup, SerialAssignRequestDTO request, Session session ) throws Exception {
        AcIdsBum acIdsBum = businessUnitDAO.getAcIdsBum(userInfo.getLoginId(), request.getBusinessUnit());
        List<String> buList = businessUnitService.getBusinessUnitList( request.getBusinessUnit() );
        String assignName = snSetup.getDfltLabelOpCode();

        GWorkOrders wo = workOrderDAO.getGWorkOrder(request.getWorkOrder(), buList);
        List<GWorkOrderOperationSteps> stepList = null;
        if(wo != null) {
            stepList = workOrderDAO.getGWorkOrderOperationSteps(wo.getWorkOrder(), wo.getBusinessUnit(), wo.getAuditTrailRevision(), Arrays.asList("W", "S"), true);
        }

        List<GSerialAssignDTO> aList = request.getSerialAssignments();

        GWorkOrderOperationSteps assignStep = null;
        GWorkOrderOperationSteps nextStep = null;
        if(StringUtils.isNotEmpty(assignName) && stepList != null && !stepList.isEmpty()) {
            // find assign step if it exists
            for(GWorkOrderOperationSteps step : stepList) {
                if(step.getOperationCode().equals(assignName)) {
                    assignStep = step;
                    continue;
                }
                nextStep = step;
                break;
            }
        }

        // step info to variables
        String op = "NOOP FOUND";
        String opCtrlIns = "F";
        String opCtrlMfg = "F";
        String opCtrlOsp = "F";
        long opRev = 1L;
        long stepOrder = 0L;
        long stepOrderSub = 0L;
        String nextOp = "";
        long nextStepOrder = 0L;
        long nextStepOrderSub = 0L;
        long mfgPercentageCmplt = 0L;
        String nextWorkCenter = null;

        if ( assignStep != null ) {
            op = assignStep.getOperationCode();
            opCtrlIns = assignStep.getOpControlInspection();
            opCtrlMfg = assignStep.getOpControlManufacturing();
            opCtrlOsp = assignStep.getOpControlOsp();
            opRev = assignStep.getOpcodeRevision();
            stepOrder = assignStep.getStepOrder();
            stepOrderSub = assignStep.getStepOrderSub();
            mfgPercentageCmplt = assignStep.getMfgPercentageCmplt();
        } else if (!isNullorEmpty(assignName)){
            GOperation operation = operationDAO.getOperation(assignName, buList);
            if (!isNull(operation)) {
                op = operation.getOperationCode();
                opCtrlIns = operation.getOpControlInspection();
                opCtrlMfg = operation.getOpControlManufacturing();
                opCtrlOsp = operation.getOpControlOsp();
                opRev = operation.getRevision();
            } else {
                AssignedSerialNumberForWorkOrderResponseDTO response = new  AssignedSerialNumberForWorkOrderResponseDTO();
                response.setMessage( "VALID_OPERAITON_CODE_REQUIRED");
                return response;
            }
        } else if (isNullorEmpty(assignName)) {
            AssignedSerialNumberForWorkOrderResponseDTO response = new  AssignedSerialNumberForWorkOrderResponseDTO();
            response.setMessage( "VALID_OPERAITON_CODE_REQUIRED");
            return response;
        }

        if ( nextStep != null ) {
            nextOp = nextStep.getOperationCode();
            nextStepOrder = nextStep.getStepOrder();
            nextStepOrderSub = nextStep.getStepOrderSub();
            nextWorkCenter = nextStep.getWorkCenter();
        }

        serialUids(request.getBusinessUnit(), buList, request.getCustomerNumber(), request.getPartNumber(), aList, session);

        GBusinessUnit busUnit = businessUnitDAO.getGBusinessUnit( request.getBusinessUnit(), session );

        for(GSerialAssignDTO dto : aList) {
            // build GSerialAssign
            GSerialAssign asn = getGSerialAssignFromDTO(dto);
            asn.setSerialnum(dto.getSerialNum());
            asn.setLastOperation(op);
            asn.setFromHost(busUnit.getActivateOutSnAssignments());
            snProcDAO.saveGSerialAssign(asn, true, session, userInfo.getLoginId());

            // get/build SN_TRANS_CURR
            long revision = 0;

            SnTransCurr transCurr = snProcDAO.getSnTranCurrRecord( asn.getPartNumber(), asn.getSerialnum(), asn.getBusinessUnit(), session);
            if ( isNull( transCurr ) ) {
                transCurr = new SnTransCurr();
            } else {
                revision = transCurr.getRevision();
            }
            BeanUtils.copyProperties( asn, transCurr, PropertyHelper.getNullPropertyNames( asn ) );
            transCurr.setRevision( revision ); // we do not want the gSerialAssign revision, they're different
            transCurr.setPartRevision( dto.getPartRevision() );
            transCurr.setOpControlInspection( opCtrlIns );
            transCurr.setOpControlManufacturing( opCtrlMfg );
            transCurr.setOpControlOsp( opCtrlOsp );
            transCurr.setDateCodeQuantity( 1L );
            transCurr.setPassFail( "P" );
            transCurr.setLineQty( 0L );
            transCurr.setLastOperation(op);
            transCurr.setOpcodeRevision( opRev );
            transCurr.setAccepted( "F" );
            transCurr.setStepOrder( stepOrder );
            transCurr.setStepOrderSub( stepOrderSub );
            transCurr.setNextOperation( nextOp );
            transCurr.setNextOperationStepOrder( nextStepOrder );
            transCurr.setNextOperationStepOrderSub( nextStepOrderSub );
            transCurr.setNextWorkCenter(nextWorkCenter);
            transCurr = snProcDAO.saveSnTransCurr( transCurr, session, userInfo.getLoginId() );

            // build SN_TRANS_HIST
            SnTransHist snTransHist = new SnTransHist();
            PropertyHelper.copyProperties( transCurr, snTransHist );
            snTransHist.setAttachmentGrp(0L);
            snTransHist.setOperresp(userInfo.getLoginId());
            snTransHist.setWorkShift(acIdsBum.getWorkShift());
            snTransHist.setOperation( transCurr.getLastOperation() );
            snTransHist.setPartRev( transCurr.getPartRevision() );
            snTransHist.setRetestInsp( transCurr.getReworkStep() );
            snTransHist.setDefectPopupSn(0L);
            snTransHist.setMfgPercentageCmplt(mfgPercentageCmplt);
            snProcDAO.saveSnTransHist( snTransHist, session );

            if ( "T".equals( busUnit.getActivateOutSnAssignments()) ) {
                GHostSerialAssignments hostSerialAssign = getHostSerialAssignFromSerialAssign(asn);
                hostSerialAssign.setPrevWorkOrder(transCurr.getPrevWorkOrder());
                hostSerialAssign.setHostOrganization(wo.getHostOrganization());
                hostSerialAssign.setTranstat("R");
                hostSerialAssign.setTransType("A");
                snProcDAO.saveGHostSerialAssignment( hostSerialAssign, session );
            }

            session.flush();
        }

        AssignedSerialNumberForWorkOrderResponseDTO response = gSerialAssignDAO.getAssignedSerialNumberForWO( buList, request.getBusinessUnit(), request.getWorkOrder(), session, false );

        List<AssignedSerialNumberForWorkOrderDTO> tmpList = response.getAssignedSerialNumberList();
        if ( assignStep != null && tmpList != null && !tmpList.isEmpty() ) {
            if ( wo.getOrderQty() != null && wo.getOrderQty().compareTo(BigDecimal.valueOf(tmpList.size())) <= 0 ) {
                // complete the step, if needed.
                if(!"C".equals(assignStep.getOperationStatus())) {

                    assignStep.setOperationStatus("C");
                    assignStep.setWhoModifiedStep(userInfo.getLoginId());
                    assignStep.setDateModifiedStep(dateUtils.getCurrentUTCDate());
                    if(assignStep.getQtyMfg() == null) {
                        assignStep.setQtyMfg(BigDecimal.ZERO);
                    }
                    assignStep.setQtyMfg(BigDecimal.valueOf(tmpList.size()));
                    workOrderOperationStepsDAO.saveOrUpdateWOOperationSteps(assignStep, false, session);
                    SFEToolUsageDTO sfeToolUsage = new SFEToolUsageDTO();
                    BeanUtils.copyProperties(assignStep, sfeToolUsage);
                    sfeToolUsage.setPartNumber(wo.getPartNumber());
                    sfeToolUsage.setOperation(assignStep.getOperationCode());
                    this.saveToolUsageOnOperationStepCompletion(sfeToolUsage);

                    GWorkOrderOperationSteps nextOpStep = checkAndGetOpStepForCallBoardIncrement(assignStep.getWorkOrder(), assignStep.getBusinessUnit(),
                            assignStep.getOperationCode(), assignStep.getStepOrder(),
                            assignStep.getStepOrderSub(), true, session);
                    dashboardService.decreaseCallBoardCount(assignStep.getWorkOrder(), assignStep.getBusinessUnit(),
                            assignStep.getStepOrder(), assignStep.getStepOrderSub(), session);
                    if (!isNull(nextOpStep)) {
                        writeEmailRecordsForSfeOpSteps(nextOpStep, true, null, session);
                }
                }
            } else {
                if(!"S".equals(assignStep.getOperationStatus())) {
                    assignStep.setOperationStatus("S");
                    assignStep.setWhoModifiedStep(userInfo.getLoginId());
                    assignStep.setDateModifiedStep(dateUtils.getCurrentUTCDate());
                    if(assignStep.getQtyMfg() == null) {
                        assignStep.setQtyMfg(BigDecimal.ZERO);
                    }
                    assignStep.setQtyMfg(BigDecimal.valueOf(tmpList.size()));
                    workOrderOperationStepsDAO.saveOrUpdateWOOperationSteps(assignStep, false, session);
                    writeEmailRecordsForSfeOpSteps(assignStep, false, null, session);
                } else if(assignStep.getQtyMfg() == null || assignStep.getQtyMfg().compareTo(BigDecimal.valueOf(tmpList.size())) != 0) {
                    assignStep.setWhoModifiedStep(userInfo.getLoginId());
                    assignStep.setDateModifiedStep(dateUtils.getCurrentUTCDate());
                    if(assignStep.getQtyMfg() == null) {
                        assignStep.setQtyMfg(BigDecimal.ZERO);
                    }
                    assignStep.setQtyMfg(BigDecimal.valueOf(tmpList.size()));
                    workOrderOperationStepsDAO.saveOrUpdateWOOperationSteps(assignStep, false, session);
                }
            }
        }
        if (request.isAutoAssigned()) {
            GItemMaster gItemMaster = itemDAO.getItemMaster(request.getPartNumber(), buList, session);
            List<GSerialAssignDTO> serialList = request.getSerialAssignments();
            GSerialAssignDTO lastDto = null;
            if (!serialList.isEmpty()) {
                lastDto = serialList.get(serialList.size() - 1);
                // 41243 - No need to update last Serial Number used of child record
                if (isNullorEmpty(gItemMaster.getPartFamily()) || gItemMaster.getPartNumber().equals(gItemMaster.getPartFamily())){
                    gItemMaster.setLastSerialNumberUsed(lastDto.getSerialNum());
                    gItemMaster.setDateModified(dateUtils.getCurrentUTCDate());
                    gItemMaster.setWhoModified(userInfo.getLoginId());
                    itemDAO.saveOrUpdateItemMasterWithAudit(gItemMaster, null, session);
                }
                if ("F".equals(gItemMaster.getSerialNumberUniqueness()) && !gItemMaster.getPartNumber().equals(gItemMaster.getPartFamily())) {
                    GItemMaster gItemMasterFamily = itemDAO.getItemMaster(gItemMaster.getPartFamily(), buList, session);
                    if (!isNull(gItemMasterFamily)) {
                        GItemMaster gItemMasterFamilyCopy = new GItemMaster();
                        BeanUtils.copyProperties(gItemMasterFamily, gItemMasterFamilyCopy);
                        gItemMasterFamilyCopy.setLastSerialNumberUsed(lastDto.getSerialNum());
                        gItemMasterFamilyCopy.setDateModified(dateUtils.getCurrentUTCDate());
                        gItemMasterFamilyCopy.setWhoModified(userInfo.getLoginId());
                        itemDAO.saveOrUpdateItemMasterWithAudit(gItemMasterFamilyCopy, null, session);
                    }
                }
            }

            if(lastDto != null && StringUtils.isNotEmpty(lastDto.getCustSerialNumber()) && wo != null && StringUtils.isNotEmpty(wo.getCustomerId())) {
                GCustomerParts cp = customerDAO.getCustomerPartRel(session, wo.getCustomerId(), gItemMaster.getPartNumber(), wo.getBusinessUnit());
                if(cp != null) {
                    if(StringUtils.isEmpty(cp.getPartFamily())) {
                        cp.setLastSerialNumberUsed(lastDto.getCustSerialNumber());
                        session.update(cp);
                    } else {
                        GItemMaster gItemMasterFam = itemDAO.getItemMaster(cp.getPartNumber(), buList, session);
                        gItemMasterFam.setLastSerialNumberUsed(lastDto.getCustSerialNumber());
                        gItemMasterFam.setDateModified(dateUtils.getCurrentUTCDate());
                        gItemMasterFam.setWhoModified(userInfo.getLoginId());
                        itemDAO.saveOrUpdateItemMasterWithAudit(gItemMasterFam, null, session);
                    }
                }
            }
        }
        GetWorkOrderOperationStepsForMassUpdateRequestDTO workOrderUpdateDTO = new GetWorkOrderOperationStepsForMassUpdateRequestDTO();
        workOrderUpdateDTO.setBusinessUnit(wo.getBusinessUnit());
        workOrderUpdateDTO.setWorkOrder(wo.getWorkOrder());
        changeWorkOrderStatusToWIPIfRel(workOrderUpdateDTO);
        return response;
    }

    public AssignedSerialNumberForWorkOrderResponseDTO assignSerialNumbersToWO ( SerialAssignRequestDTO request ) throws Exception {
        AssignedSerialNumberForWorkOrderResponseDTO response = null;

        // check that at least one serial number provided
        if ( request.getSerialAssignments() == null || request.getSerialAssignments().isEmpty() ) {
            response = new AssignedSerialNumberForWorkOrderResponseDTO();
            response.setMessage("SELECT_AT_LEAST_ONE_SN");
            return response;
        }

        Transaction tx = null;
        Session session = sessionFactory.openSession();

        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            SnSetupDTO snSetup = snSetUpDAO.getSnSetup(request.getBusinessUnit());

            // validate
            BaseDTO validateResp = new BaseDTO();
            if ( !request.getUserAcceptedAllWarnings() ) {
                validateResp = snProcDAO.validateSerialNumbersForWO(snSetup, request.getSerialAssignments());
                if (validateResp.getMessageType() == EnumTypes.MESSAGE_TYPE.WARNING) {
                    response = new AssignedSerialNumberForWorkOrderResponseDTO();
                    response.setMessageType(validateResp.getMessageType());
                    response.setMessage(validateResp.getMessage());
                    return response;
                }
            }



            response = assignSerialNumbersToWO( snSetup, request, session );

            tx.commit();

        } catch ( Exception e ) {
            response = new AssignedSerialNumberForWorkOrderResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            if ( tx != null ) {
                tx.rollback();
            }
            throw e;
        } finally {
            session.close();
        }
        return response;
    }

    public SerialAssignResponseDTO autoGenerateSerialNumbers ( SerialAssignRequestDTO request ) throws Exception {
        SerialAssignResponseDTO response = null;

        Transaction tx = null;
        Session session = sessionFactory.openSession();

        try {
            //tx = session.beginTransaction();
            //tx.setTimeout(1000);

            //boolean result = false;

            List<String> buList = businessUnitService.getBusinessUnitList( request.getBusinessUnit() );
            SnSetupDTO snSetup = snSetUpDAO.getSnSetup(request.getBusinessUnit());
            String snUniqueOrSnPn = snSetup.getSnUniqueOrSnPn();

            response = setupAutoGenerateSerialNumbers(buList, snUniqueOrSnPn, request, session);
            //if(serialAssignResponseDTO.getMessageType() == EnumTypes.MESSAGE_TYPE.ERROR) {
            //    response = new AssignedSerialNumberForWorkOrderResponseDTO();
            //    response.setMessageType(serialAssignResponseDTO.getMessageType());
            //    response.setMessage(serialAssignResponseDTO.getMessage());
            //    return response;
            //}
            //
            //List<GSerialAssignDTO> aList = serialAssignResponseDTO.getSerialAssignments();
            //request.setGSerialAssign(aList);

            //response = assignSerialNumbersToWO( snSetup, request, session );

            //tx.commit();

        } catch ( Exception e ) {
            response = new SerialAssignResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            if ( tx != null ) {
                tx.rollback();
            }
            throw e;
        } finally {
            session.close();
        }
        return response;
    }

    public SuccessDTO apiAssignCustSerialNumbers(WorkOrderRequestDTO req) throws Exception {
        SuccessDTO response = new SuccessDTO();

        String busUnit = req.getBusinessUnit();

        GWorkOrders wo = workOrderDAO.getGWorkOrder(req.getWorkOrder(), busUnit);

        if (wo == null) {
            response.setMessage("Work Order not found.");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            return response;
        }

        if ( StringUtils.isEmpty(wo.getPartNumber()) ) {
            response.setMessage("Work Order does not have a part.");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            return response;
        }

        if ( StringUtils.isEmpty(wo.getCustomerId()) ) {
            response.setMessage("Work Order does not have a customer.");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            return response;
        }

        if ( "MULTIPLE".equals(wo.getCustomerId()) ) {
            response.setMessage("Warning: Work Order is associated to multiple customers. Unable to Auto-Assign Customer Serial Numbers");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            return response;
        }

        GCustomerParts gCustParts = customerDAO.getCustomerPartRel(wo.getCustomerId(), wo.getPartNumber(), busUnit);

        if ( gCustParts == null || !"R".equals(gCustParts.getAutoGenSerialNumber()) ) {
            response.setMessage("Remote call not enabled for this customer/part.");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            return response;
        }

        SerialAssignRequestDTO dto = new SerialAssignRequestDTO();
        dto.setBusinessUnit(busUnit);
        dto.setWorkOrder(req.getWorkOrder());
        dto.setCustomerNumber(wo.getCustomerId());
        dto.setPartNumber(wo.getPartNumber());
        dto.setPartRevision(wo.getPartRevision());

        List<GSerialAssign> alist = gSerialAssignDAO.getGSerialAssignRecords(wo.getWorkOrder(), busUnit, null);
        List<GSerialAssignDTO> gsaList = new ArrayList<>();
        for(GSerialAssign gsa : alist) {
            if(StringUtils.isNotEmpty(gsa.getCustSerialNumber())) {
                // if it's already filled in, we don't want to overwrite, but shouldn't happen...
                continue;
            }
            GSerialAssignDTO gsadto = new GSerialAssignDTO();
            PropertyHelper.copyProperties(gsa, gsadto);
            gsadto.setSerialNum(gsa.getSerialnum());
            gsaList.add(gsadto);
        }
        if (gsaList.isEmpty()) {
            response.setMessage("No Serial Numbers found to populate.");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            return response;
        }
        dto.setGSerialAssign(gsaList);

        boolean result = autoAssignCustSerialNumbers(dto, req.getTransactionDate());

        response.setSuccess(result);

        return response;
    }

    public boolean autoAssignCustSerialNumbers(SerialAssignRequestDTO req) throws Exception {
        return autoAssignCustSerialNumbers(req, null);
    }

    @Transactional
    public boolean autoAssignCustSerialNumbers(SerialAssignRequestDTO req, Date transactionDate) throws Exception {
        List<GSerialAssignDTO> slist = req.getSerialAssignments();
        int ssize = slist.size();

        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            // get gCustomerParts
            GCustomerParts custPartRel = customerDAO.getCustomerPartRel(session, req.getCustomerNumber(), req.getPartNumber(), req.getBusinessUnit());

            GItemMaster gItemMasterCust = null;
            SerialNumberRangeRequestDTO custRangeDTO = null;
            SerialNumberRangeResponseDTO custResponse = null;
            boolean custRemoveStarting = false;
            if (custPartRel != null) {
                if ("F".equals(custPartRel.getSerialNumberUniqueness()) || StringUtils.isNotEmpty(custPartRel.getPartFamily())) {
                    List<String> buList = businessUnitService.getBusinessUnitList(session, req.getBusinessUnit());
                    gItemMasterCust = itemDAO.getItemMaster(custPartRel.getPartFamily(), buList, session);
                    if (gItemMasterCust != null) {
                        custRangeDTO = new SerialNumberRangeRequestDTO();
                        custRangeDTO.setCheckDupPnSn("P");
                        custRangeDTO.setModuleType("GCUST");
                        custRangeDTO.setSerialPattern(gItemMasterCust.getPatternNumber());
                        if (StringUtils.isNotEmpty(gItemMasterCust.getLastSerialNumberUsed())) {
                            custRangeDTO.setStartingSerial(gItemMasterCust.getLastSerialNumberUsed());
                            custRemoveStarting = true;
                        } else {
                            custRangeDTO.setStartingSerial(gItemMasterCust.getStartingSerialNumber());
                            custRemoveStarting = false;
                        }
                        custRangeDTO.setSnUniqueOrSnPn("F");
                        custRangeDTO.setPartNumber(req.getPartNumber());
                    }
                } else {
                    custRangeDTO = new SerialNumberRangeRequestDTO();
                    custRangeDTO.setCheckDupPnSn("P");
                    custRangeDTO.setModuleType("GCUST");
                    custRangeDTO.setSerialPattern(custPartRel.getPatternNumber());
                    if (StringUtils.isNotEmpty(custPartRel.getLastSerialNumberUsed())) {
                        custRangeDTO.setStartingSerial(custPartRel.getLastSerialNumberUsed());
                        custRemoveStarting = true;
                    } else {
                        custRangeDTO.setStartingSerial(custPartRel.getStartingSerialNumber());
                        custRemoveStarting = false;
                    }
                    custRangeDTO.setSnUniqueOrSnPn("P");
                    custRangeDTO.setPartNumber(custPartRel.getPartNumber());
                }
                if (custRangeDTO != null) {
                    if (custRemoveStarting) {
                        custRangeDTO.setQuantity(ssize + 1);
                    } else {
                        custRangeDTO.setQuantity(ssize);
                    }
                    custRangeDTO.setBusinessUnit(req.getBusinessUnit());

                    custResponse = serialNumberRangeService.getSerialNumberRange(session, custRangeDTO, false);

                    if (custResponse.getSerialNumbers().size() > 0) {
                        if (custRemoveStarting) {
                            custResponse.getSerialNumbers().remove(0);
                        }
                    } else {
                        custResponse = null;
                    }
                }

                if (custResponse != null && custResponse.getSerialNumbers() != null && !custResponse.getSerialNumbers().isEmpty()) {
                    List<String> newsn = custResponse.getSerialNumbers();
                    int nsize = newsn.size();
                    for (int i = 0; i < ssize && i < nsize; i++) {
                        GSerialAssignDTO dto = slist.get(i);
                        GSerialAssign snasn = gSerialAssignDAO.getGSerialAssignRecord(session, dto.getSerialNum(), dto.getPartNumber(), dto.getBusinessUnit());
                        snasn.setCustSerialNumber(newsn.get(i));
                        snasn.setRevision((snasn.getRevision() + 1));
                        Date now = isNull(transactionDate) ? dateUtils.getCurrentUTCDate() : transactionDate;
                        snasn.setDateModified(now);
                        snasn.setWhoModified(userInfo.getLoginId());
                        gSerialAssignDAO.updateGSerialAssign(session, snasn);
                    }
                    if (gItemMasterCust != null) {
                        gItemMasterCust.setLastSerialNumberUsed(newsn.get(nsize - 1));
                        gItemMasterCust.setDateModified(dateUtils.getCurrentUTCDate());
                        gItemMasterCust.setWhoModified(userInfo.getLoginId());
                        itemDAO.saveOrUpdateItemMasterWithAudit(gItemMasterCust, null, session);
                    } else {
                        custPartRel.setLastSerialNumberUsed(newsn.get(nsize - 1));
                    }
                }

                tx.commit();
            }
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            throw e;
        } finally {
            if (session != null) {
                session.close();
            }
        }
        return true;
    }

    private SerialAssignResponseDTO setupAutoGenerateSerialNumbers( List<String> buList, String snUniqueOrSnPn, SerialAssignRequestDTO request, Session session) throws Exception {
        SerialAssignResponseDTO result = new SerialAssignResponseDTO();
        result.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
        GItemMaster gItemMaster = itemDAO.getItemMaster(request.getPartNumber(), buList, session);

        String serialPattern = "";
        String startingSerial = "";
        String endingSerial = "";
        boolean removeStarting = false;
        boolean custRemoveStarting = false;

        // Validate required data to be able to Auto Assign Serials
        if (isNull(gItemMaster)) {
            result.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        } else if ("F".equals(gItemMaster.getSerialNumberUniqueness()) && !gItemMaster.getPartNumber().equals(gItemMaster.getPartFamily())) {
            gItemMaster = itemDAO.getItemMaster(gItemMaster.getPartFamily(), buList, session);
            if (isNull(gItemMaster)) {
                result.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            }
        }

        if (!isNull(gItemMaster)) {
            GItemMasterExt gItemMasterExt = itemDAO.getItemMasterExt(gItemMaster.getPartNumber(), gItemMaster.getBusinessUnit());
            if(gItemMasterExt != null && "T".equals(gItemMasterExt.getAutoGenSnWorkOrder())) {
                if(request.getLotQuantity().intValue() == 1) {
                    serialPattern = request.getWorkOrder();
                    endingSerial = request.getWorkOrder();
                } else if(request.getLotQuantity().intValue() > 1){
                    serialPattern = request.getWorkOrder() + "-" + gItemMasterExt.getWoSnSuffPattern();
                    startingSerial = request.getWorkOrder() + "-" + serialNumberRangeService.getWoFirstSn(gItemMasterExt.getWoSnSuffPattern());
                }
            } else {
            serialPattern = gItemMaster.getPatternNumber();
            if (!isNullorEmpty(gItemMaster.getLastSerialNumberUsed())) {
                startingSerial = gItemMaster.getLastSerialNumberUsed();
                removeStarting = true;
            } else if (!isNullorEmpty(gItemMaster.getStartingSerialNumber())) {
                startingSerial = gItemMaster.getStartingSerialNumber();
            }
            if (isNullorEmpty(serialPattern) || isNullorEmpty(startingSerial)) {
                result.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            }
        }
        }

        if (result.getMessageType() == EnumTypes.MESSAGE_TYPE.ERROR) {
            result.setMessage("INVALID_SERIAL_CONTROL_FOR_AUTOASSIGN");
            return result;
        } else if (request.getLotQuantity() <= 0) {
            return result;
        }

        // Validation passed, try to build the serial numbers
        GCustomerParts custPartRel = null;
        GWorkOrders wo = workOrderDAO.getGWorkOrder(request.getWorkOrder(), request.getBusinessUnit());
        if (wo != null && StringUtils.isNotEmpty(wo.getCustomerId()) ) {
            custPartRel = customerDAO.getCustomerPartRel(session, wo.getCustomerId(), gItemMaster.getPartNumber(), wo.getBusinessUnit());
            if ( custPartRel == null || !"S".equals(custPartRel.getAutoGenSerialNumber()) || !"T".equals(custPartRel.getAutoAssignSerial()) ) {
                custPartRel = null;
            }
        }
        SerialNumberRangeRequestDTO custRangeDTO = null;
        SerialNumberRangeResponseDTO custResponse = null;
        if (custPartRel != null) {
            if ("F".equals(custPartRel.getSerialNumberUniqueness()) || StringUtils.isNotEmpty(custPartRel.getPartFamily())) {
                GItemMaster gItemMasterCust = itemDAO.getItemMaster(gItemMaster.getPartFamily(), buList, session);
                if(gItemMasterCust != null) {
                    custRangeDTO = new SerialNumberRangeRequestDTO();
                    custRangeDTO.setCheckDupPnSn("P");
                    custRangeDTO.setModuleType("GCUST");
                    custRangeDTO.setSerialPattern(gItemMasterCust.getPatternNumber());
                    if(StringUtils.isNotEmpty(gItemMasterCust.getLastSerialNumberUsed())) {
                        custRangeDTO.setStartingSerial(gItemMasterCust.getLastSerialNumberUsed());
                        custRemoveStarting = true;
                    } else {
                        custRangeDTO.setStartingSerial(gItemMasterCust.getStartingSerialNumber());
                        custRemoveStarting = false;
                    }
                    custRangeDTO.setSnUniqueOrSnPn("F");
                    custRangeDTO.setPartNumber(request.getPartNumber());
                }
            } else {
                custRangeDTO = new SerialNumberRangeRequestDTO();
                custRangeDTO.setCheckDupPnSn("P");
                custRangeDTO.setModuleType("GCUST");
                custRangeDTO.setSerialPattern(custPartRel.getPatternNumber());
                if(StringUtils.isNotEmpty(custPartRel.getLastSerialNumberUsed())) {
                    custRangeDTO.setStartingSerial(custPartRel.getLastSerialNumberUsed());
                    custRemoveStarting = true;
                } else {
                    custRangeDTO.setStartingSerial(custPartRel.getStartingSerialNumber());
                    custRemoveStarting = false;
                }
                custRangeDTO.setSnUniqueOrSnPn("P");
                custRangeDTO.setPartNumber(custPartRel.getPartNumber());
            }
            if(custRangeDTO != null) {
                if (custRemoveStarting) {
                    custRangeDTO.setQuantity(request.getLotQuantity().intValue() + 1);
                } else {
                    custRangeDTO.setQuantity(request.getLotQuantity().intValue());
                }
                custRangeDTO.setBusinessUnit(request.getBusinessUnit());
                custResponse = serialNumberRangeService.getSerialNumberRange(session, custRangeDTO, false);
                if (custResponse.getSerialNumbers().size() > 0) {
                    if (custRemoveStarting ) {
                        custResponse.getSerialNumbers().remove(0);
                    }
                } else {
                    custResponse = null;
                }
            }
        }

        SerialNumberRangeRequestDTO rangeDTO = new SerialNumberRangeRequestDTO();
        rangeDTO.setCheckDupPnSn("P");
        rangeDTO.setModuleType("G");
        rangeDTO.setSerialPattern(serialPattern);
        rangeDTO.setStartingSerial(startingSerial);
        rangeDTO.setSnUniqueOrSnPn(snUniqueOrSnPn);
        rangeDTO.setPartNumber(request.getPartNumber());
        rangeDTO.setBusinessUnit(request.getBusinessUnit());
        rangeDTO.setRemoveStarting(removeStarting);
        rangeDTO.setEndingSerial(endingSerial);
        rangeDTO.setCheckEndingSnOfItemMasterExceeded(true);
        rangeDTO.setEndingSnOfItemMaster(gItemMaster.getEndingSerialNumber());

        if (removeStarting) {
            rangeDTO.setQuantity(request.getLotQuantity().intValue() + 1);
        } else {
            rangeDTO.setQuantity(request.getLotQuantity().intValue());
        }

        SerialNumberRangeResponseDTO response = serialNumberRangeService.getSerialNumberRange(session, rangeDTO, true);
        if ((response.getSerialNumbers() !=null) && response.getSerialNumbers().size() > 0) {

            List<GSerialAssignDTO> serialList = new ArrayList<>();
            //String lastSn = null;

            for (int i = 0; i < response.getSerialNumbers().size(); i++ ) {
                String serialNum = response.getSerialNumbers().get(i);
                String custSerialNum = null;
                if(custResponse != null && custResponse.getSerialNumbers().size() > i) {
                    custSerialNum = custResponse.getSerialNumbers().get(i);
                }
                GSerialAssignDTO gSerialAssignDTO = new GSerialAssignDTO();
                BeanUtils.copyProperties(request, gSerialAssignDTO);
                gSerialAssignDTO.setSerialNum(serialNum);
                gSerialAssignDTO.setCustSerialNumber(custSerialNum);
                serialList.add(gSerialAssignDTO);
                //lastSn = serialNum;
            }
            result.setGSerialAssign(serialList);

            //gItemMaster.setLastSerialNumberUsed(lastSn);
            //itemDAO.updateItemMaster(gItemMaster);
        } else {
            result.setMessage(response.getMessage());
            result.setMessageType(response.getMessageType());
        }

        return result;
    }

    public AssignedSerialNumberForWorkOrderResponseDTO reassignSerialNumbersToWO ( SerialAssignRequestDTO request ) throws Exception {
        AssignedSerialNumberForWorkOrderResponseDTO response = new AssignedSerialNumberForWorkOrderResponseDTO();
        AcIdsBum acIdsBum =  businessUnitDAO.getAcIdsBum(userInfo.getLoginId(), request.getBusinessUnit());
        try {

            List<String> buList = businessUnitService.getBusinessUnitList( request.getBusinessUnit() );

            GWorkOrders wo =  workOrderDAO.getGWorkOrder( request.getWorkOrder(), buList );
            String updateUid = "F";
            if ( wo != null && StringUtils.isNotEmpty( wo.getWorkOrderType() ) ) {
                GWorkOrderType wot =  workOrderDAO.getGWorkOrderType( wo.getWorkOrderType(), buList );
                if ( wot != null ) {
                    updateUid = wot.getUpdateUidOnReassign();
                }
            }

            SnSetup snSetup = snProcDAO.getSnSetup( request.getBusinessUnit() );
            List<String> areExternallyManaged = new ArrayList<>();
            for(GSerialAssignDTO serialAssign : request.getSerialAssignments()) {
                GItemMaster itemMaster = itemDAO.getItemMaster(serialAssign.getPartNumber(), buList);
                if(itemMaster != null && "T".equals(itemMaster.getExternallyManaged())) {
                    boolean inList = false;
                    for(String partNumber : areExternallyManaged) {
                        if(partNumber.equals(serialAssign.getPartNumber())) {
                            inList = true;
                            break;
                        }
                    }
                    if(!inList) {
                        areExternallyManaged.add(serialAssign.getPartNumber());
                    }
                }
            }
            if (areExternallyManaged.size() > 0 && !("T".equals(snSetup.getAllowSuppressExtParts()))) {
                response = new AssignedSerialNumberForWorkOrderResponseDTO();
                response.setMessage("EXTERNALLY_MANAGED_PART_NUMBERS_MAY_NOT_BE_REASSIGNED");
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                response.setMessageData(String.join(", ", areExternallyManaged));
            } else {
                GOperation gOperation = operationDAO.getOperation(snSetup.getDfltReAsgnOpcde(), buList);
                String opCode = "NOOP FOUND";

                if (!isNull(gOperation)) {
                    opCode = gOperation.getOperationCode();
                }

                List<GSerialAssign> gsaList = new ArrayList<>();
                String partNumber = request.getPartNumber();
                String partRevision = "";
                for (GSerialAssignDTO serialAssignment : request.getSerialAssignments()) {
                    partRevision = serialAssignment.getPartRevision();
                    GSerialAssign gSerialAssign = snProcDAO.getGSerialAssignRecord(serialAssignment.getSerialNum(), serialAssignment.getPartNumber(), request.getBusinessUnit());
                    if (!isNull(gSerialAssign)) {
                        if ("T".equals(updateUid) && !partNumber.equals(gSerialAssign.getPartNumber())
                                && org.apache.commons.lang3.StringUtils.isNotEmpty(gSerialAssign.getRawUid())) {
                            UidDTO uDto = new UidDTO();
                            uDto.setStoredUid(gSerialAssign.getStoredUid());
                            uDto.setRawUid(gSerialAssign.getRawUid());
                            uDto.setConcatenatedUid(gSerialAssign.getConcatenatedUid());
                            Map<String, String> uidParts = serialService.deconstructUid(uDto);
                            UidDTO resDto = serialService.buildUid(uidParts.get("agencyCode"), uidParts.get("enterpriseId"), partNumber, uidParts.get("serialNumber"));;
                            gSerialAssign.setStoredUid(resDto.getStoredUid());
                            gSerialAssign.setRawUid(resDto.getRawUid());
                            gSerialAssign.setConcatenatedUid(resDto.getConcatenatedUid());
                        }
                        gSerialAssign.setWorkOrder(request.getWorkOrder());
                        gSerialAssign.setLastOperation(opCode);
                        gSerialAssign.setRevision(gSerialAssign.getRevision() + 1);
                    } else {
                        gSerialAssign = getGSerialAssignFromDTO(serialAssignment);
                        gSerialAssign.setSerialnum(serialAssignment.getSerialNum());
                        gSerialAssign.setWorkOrder(request.getWorkOrder());
                        gSerialAssign.setLastOperation(opCode);
                        gSerialAssign.setRevision(1);
                    }
                    gsaList.add(gSerialAssign);
                }
                boolean result = snProcDAO.reassignSerialNumbersToWO(buList, userInfo.getBusinessUnit(), gsaList, request.getPartNumber(), partRevision, request.getWorkOrder(), gOperation, userInfo.getLoginId(), acIdsBum.getWorkShift());

                if (result) {
                    WorkOrderRequestDTO woRequest = new WorkOrderRequestDTO();
                    woRequest.setWorkOrder(request.getWorkOrder());
                    woRequest.setBusinessUnit(request.getBusinessUnit());
                    response = getAssignedSerialNumberForWO(woRequest);
                }
            }
        } catch ( ParseException e ) {
            response = new AssignedSerialNumberForWorkOrderResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    public AssignedSerialNumberForWorkOrderResponseDTO unassignSerialNumbersFromWO ( SerialAssignRequestDTO request ) throws Exception {
        AssignedSerialNumberForWorkOrderResponseDTO response = new AssignedSerialNumberForWorkOrderResponseDTO();
        try {
            BaseDTO result = snProcDAO.unassignSerialNumbersFromWO(request.getBusinessUnit(), request.getWorkOrder(), request.getPartNumber(), request.getSerialAssignments());

            if (result.getMessageType() == EnumTypes.MESSAGE_TYPE.ERROR) {
                response.setMessageType(result.getMessageType());
                response.setMessage(result.getMessage());
            } else {
                WorkOrderRequestDTO woRequest = new WorkOrderRequestDTO();
                woRequest.setWorkOrder(request.getWorkOrder());
                woRequest.setBusinessUnit(request.getBusinessUnit());
                response = getAssignedSerialNumberForWO(woRequest);
            }

        } catch ( ParseException e ) {
            response = new AssignedSerialNumberForWorkOrderResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    private String buildDateCriteria ( List<String> temp, String col, Integer dcnt, Map<String, Date> dates ) {
        DateFormat df = new SimpleDateFormat( "MM/dd/yyyy" );
        Date one = null;
        Date two = null;
        try {
            if ( temp.get( 0 ) != null ) {
                one = df.parse( temp.get( 0 ) );
            }
        } catch ( ParseException e ) {
            one = null;
        }

        try {
            if ( temp.get( 1 ) != null ) {
                two = df.parse( temp.get( 1 ) );
                two = DateUtils.addDays( two, 1 );
            }
        } catch ( ParseException e ) {
            two = null;
        }

        StringBuilder isb = new StringBuilder( 1024 );

        if ( one != null || two != null ) {
            isb.append( "(" );
            if ( one != null ) {
                dcnt++;
                String vname = "DV" + dcnt.toString();
                isb.append( col );
                isb.append( " >= :" );
                isb.append( vname );
                dates.put( vname, one );
            }
            if ( one != null && two != null ) {
                isb.append( " AND " );
            }
            if ( two != null ) {
                dcnt++;
                String vname = "DV" + dcnt.toString();
                isb.append( col );
                isb.append( " < :" );
                isb.append( vname );
                dates.put( vname, two );
            }
            isb.append( ")" );
        }
        return ( isb.toString() );
    }

    private String likeOrEqual(String field, String value) {
        StringBuilder sb = new StringBuilder(128);
        if(StringUtils.isNotEmpty(value)) {
            sb.append(field);
            if(value.contains("%") || value.contains("_")) {
                sb.append(" LIKE ");
            } else {
                sb.append(" = ");
            }
            sb.append(StringHelper.stringToSQLString(value));
        }
        return sb.toString();
    }

    public SFEWorkOrderListResponseDTO findWorkOrderListWithPagination(SFEFindWorkOrderRequestDTO request) {
        SFEWorkOrderListResponseDTO response = new SFEWorkOrderListResponseDTO();
        boolean activeBySiteCode = userInfo != null && userInfo.isActivateSupplierBySiteCode();

        String bu = userInfo.getBusinessUnit();

        String loginId = userInfo.getLoginId();
        Map<Long, List<SFEWorkOrderDTO>> resultMap = findWorkOrderListWithPagination(bu, request, request.getSupplierSiteCodeMap(), activeBySiteCode, request.getLoadOptions(), request.getExportingData(), loginId);
        List<SFEWorkOrderDTO> resultList = new ArrayList<>();
        Long totalCount = 0L;

        if(!resultMap.isEmpty()) {
            Map.Entry<Long, List<SFEWorkOrderDTO>> entry = resultMap.entrySet().iterator().next();
            totalCount = entry.getKey();
            resultList = entry.getValue();
        }

        response.setList(resultList);
        if(request.getRequireTotalCount() != null) {
            response.setTotalCount(totalCount);
        }
        return response;
    }

    public  Map<Long, List<SFEWorkOrderDTO>> findWorkOrderListWithPagination(String bu, SFEFindWorkOrderRequestDTO request, Map<String, Set<String>> supplierSiteCodeMap, boolean activeBySiteCode, Map<String, String> loadOptions, Boolean exportingData, String loginId) {
        Map<Long, List<SFEWorkOrderDTO>> resultMap = new HashMap<>();
        Integer dcnt = 0;
        Long skipRows = 0L;
        Long takeRows = 0L;
        
        if (loadOptions != null && loadOptions.size() > 0 && !isNull(loadOptions.get("take"))) {
            takeRows = Long.parseLong(loadOptions.get("take"));
        }
        if (loadOptions != null && loadOptions.size() > 0 && !isNull(loadOptions.get("skip"))) {
            skipRows = Long.parseLong(loadOptions.get("skip"));
        }
        
        Long totalCount = 0L;
        String filterString = "";
        String lockString = "";
        
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
            lockString = " WITH (NOLOCK) ";
        }
        
        // Initialize for criteria building
        List<String> criteria = new ArrayList<>();
        List<String> joins = new ArrayList<>();
        Map<String, Date> dates = new HashMap<>();
        
        String str = likeOrEqual("G_WORK_ORDERS.WORK_ORDER", request.getWorkOrder());
        if (!str.isEmpty()) {
            criteria.add(str);
        }

        str = likeOrEqual("G_WORK_ORDERS.PART_NUMBER", request.getPartNumber());
        if (!str.isEmpty()) {
            criteria.add(str);
        }

        if (StringUtils.isNotEmpty(request.getSerialnum())) {
            StringBuilder sb = new StringBuilder(256);
            sb.append("EXISTS (SELECT 'X' FROM G_SERIAL_ASSIGN WHERE ");
            sb.append(likeOrEqual("SERIALNUM", request.getSerialnum()));
            sb.append(" AND WORK_ORDER = G_WORK_ORDERS.WORK_ORDER AND BUSINESS_UNIT = G_WORK_ORDERS.BUSINESS_UNIT ) ");
            criteria.add(sb.toString());
        } else if (request.isRequiresSerial()) {
            StringBuilder sb = new StringBuilder(256);
            sb.append("EXISTS (SELECT 'X' FROM G_SERIAL_ASSIGN WHERE ");
            sb.append("WORK_ORDER = G_WORK_ORDERS.WORK_ORDER AND BUSINESS_UNIT = G_WORK_ORDERS.BUSINESS_UNIT ) ");
            criteria.add(sb.toString());
        }

        str = likeOrEqual("G_WORK_ORDERS.PART_REVISION", request.getPartRevision());
        if (!str.isEmpty()) {
            criteria.add(str);
        }

        if (request.getAdddate() != null) {
            List<String> temp = request.getAdddate();
            str = buildDateCriteria(temp, "G_WORK_ORDERS.ADDDATE", dcnt, dates);
            if (!str.isEmpty()) {
                criteria.add(str);
                dcnt += 2;
            }
        }
        
        if (request.getJobdate() != null) {
            List<String> temp = request.getJobdate();
            str = buildDateCriteria(temp, "G_WORK_ORDERS.JOBDATE", dcnt, dates);
            if (!str.isEmpty()) {
                criteria.add(str);
                dcnt += 2;
            }
        }

        str = likeOrEqual("G_WORK_ORDERS.PROJECT", request.getProject());
        if (!str.isEmpty()) {
            criteria.add(str);
        }

        str = likeOrEqual("G_WORK_ORDERS.CONTRACT", request.getContract());
        if (!str.isEmpty()) {
            criteria.add(str);
        }

        if (StringUtils.isNotEmpty(request.getPriority())) {
            StringBuilder sb = new StringBuilder(256);
            sb.append("EXISTS (SELECT 'X' FROM SFE_PRIORITY WHERE ");
            sb.append(likeOrEqual("PRIORITY", request.getPriority()));
            sb.append(" AND WORK_ORDER = G_WORK_ORDERS.WORK_ORDER AND BUSINESS_UNIT = G_WORK_ORDERS.BUSINESS_UNIT ) ");
            criteria.add(sb.toString());
        }

        if (request.getSchCompleteDate() != null) {
            List<String> temp = request.getSchCompleteDate();
            str = buildDateCriteria(temp, "G_WORK_ORDERS.SCH_COMPLETE_DATE", dcnt, dates);
            if (!str.isEmpty()) {
                criteria.add(str);
                dcnt += 2;
            }
        }

        str = likeOrEqual("G_WORK_ORDERS.WORK_ORDER_TYPE", request.getWorkOrderType());
        if (!str.isEmpty()) {
            criteria.add(str);
        }

        str = likeOrEqual("G_WORK_ORDERS.ACCT_CLASS_CODE", request.getAcctClassCode());
        if (!str.isEmpty()) {
            criteria.add(str);
        }

        if (request.getOrderQty() != null) {
            str = "G_WORK_ORDERS.ORDER_QTY = " + request.getOrderQty().toString();
            criteria.add(str);
        }

        str = likeOrEqual("G_WORK_ORDERS.ROUTE_RELEASED", request.getRouteReleased());
        if (!str.isEmpty()) {
            criteria.add(str);
        }

        str = likeOrEqual("G_WORK_ORDERS.PLANNER", request.getPlanner());
        if (!str.isEmpty()) {
            criteria.add(str);
        }

        str = likeOrEqual("G_WORK_ORDERS.SUBJOB_NUM", request.getSubjobNum());
        if (!str.isEmpty()) {
            criteria.add(str);
        }

        str = likeOrEqual("G_WORK_ORDERS.CUSTOMER_ID", request.getCustomerId());
        if (!str.isEmpty()) {
            criteria.add(str);
        }

        if (request.getWoPriority() != null) {
            str = "G_WORK_ORDERS.WO_PRIORITY = " + request.getWoPriority().toString();
            criteria.add(str);
        }

        if (request.getWoOffset() != null) {
            str = "G_WORK_ORDERS.WO_OFFSET = " + request.getWoOffset().toString();
            criteria.add(str);
        }

        str = likeOrEqual("G_WORK_ORDERS.WORK_SUPERVISOR", request.getWorkSupervisor());
        if (!str.isEmpty()) {
            criteria.add(str);
        }

        str = likeOrEqual("G_WORK_ORDERS.TEMPLATE_ROUTE_CODE_USED", request.getTemplateRouteCodeUsed());
        if (!str.isEmpty()) {
            criteria.add(str);
        }

        if (request.getTemplateRouteRevUsed() != null) {
            str = "G_WORK_ORDERS.TEMPLATE_ROUTE_REV_USED = " + request.getTemplateRouteRevUsed().toString();
            criteria.add(str);
        }

        if(!isNullorEmpty(request.getLotCode())) {
            str = likeOrEqual("G_WORK_ORDERS.LOT_CODE", request.getLotCode());
            criteria.add(str);
        }

        str = likeOrEqual("G_WORK_ORDERS.ROUTE_TYPE", request.getRouteType());
        if (!str.isEmpty()) {
            criteria.add(str);
        }

        if(request.getRouteNumber() != null) {
            criteria.add(" G_WORK_ORDERS.ROUTE_NUMBER = " + request.getRouteNumber() + " ");
        }

        if (request.getPlanNumber() != null) {
            criteria.add(" G_WORK_ORDERS.PLAN_NUMBER = " + request.getPlanNumber() + " ");
        }

        if (request.getPlanRevision() != null) {
            criteria.add(" G_WORK_ORDERS.PLAN_REVISION = " + request.getPlanRevision() + " ");
        }

        str = likeOrEqual("G_WORK_ORDERS.ALTERNATE", request.getAlternate());
        if (!str.isEmpty()) {
            criteria.add(str);
        }

        if (!isListNullOrEmpty(request.getWorkOrderStatus())) {
            List<String> workOrderStatus = request.getWorkOrderStatus();
            StringBuilder sb = new StringBuilder(128);
            sb.append("G_WORK_ORDERS.WORK_ORDER_STATUS IN (");
            for (int i = 0; i < workOrderStatus.size(); ++i) {
                if (i > 0) {
                    sb.append(", ");
                }
                sb.append("'" + workOrderStatus.get(i) + "'");
            }
            sb.append(")");
            criteria.add(sb.toString());
        }

        // Get the customer value (needed for filtering)
        String customer = userInfo.getRestrictCustomer();
        
        // Add sorting if specified in loadOptions
        ArrayList<Pair<String, String>> sortOptions = new ArrayList<>();
        ParameterizedFilter filterCriteria = null;
        if (loadOptions != null && loadOptions.containsKey("sort")) {
            // Use the PaginationUtilDAO to parse the sort options
            sortOptions = paginationUtilDAO.getSortOptions(loadOptions.get("sort"));
        }
        
        // Add filtering if specified in loadOptions
        if (loadOptions != null && loadOptions.containsKey("filter")) {
            // Get the filter options from loadOptions
            String filterOptions = loadOptions.get("filter");
            // Use the WorkOrderFindFromColumns class to map column names to database fields
            Map<String, Map<String,String>> result = com.tiptech.tipqadatamodel.enums.WorkOrderFindFromColumns.toMap();
            // Parse the filter options into SQL using PaginationUtilDAO
            filterOptions = filterOptions.replaceAll("templateRouterCodeUsed", "templateRouteCodeUsed");
            filterCriteria = paginationUtilDAO.getFilterStringWithParameters(filterOptions, result);
            // Replace table references if needed (similar to how partNumberList does it)
          //  filterString = filterString.replaceAll("G_WORK_ORDERS", "WO");
        }

        // Filter out work orders that are already associated (excludingWorkOrders parameter)
        if (request.getExcludingWorkOrders() != null && !request.getExcludingWorkOrders().isEmpty()) {
            String concatenatedWorkOrders = request.getExcludingWorkOrders()
                    .stream()
                    .map(excludingWorkOrder -> "'" + excludingWorkOrder + "'")
                    .collect(Collectors.joining(","));
            StringBuilder sb = new StringBuilder();
            sb.append("G_WORK_ORDERS.WORK_ORDER NOT IN (");
            sb.append(concatenatedWorkOrders);
            sb.append(")");
            criteria.add(sb.toString());
        }

        // Get total count and paginated data
        boolean isSupplierRestricted = !isNull(supplierSiteCodeMap) && supplierSiteCodeMap.keySet().size() > 0;
        Pair<Long, List<SFEWorkOrderDTO>> result = shopFloorDAO.findWorkOrderListWithPagination(
            bu, customer, criteria, joins, dates, 
            skipRows, takeRows, isSupplierRestricted, 
            supplierSiteCodeMap, activeBySiteCode, 
            sortOptions, filterCriteria);
        
        // Process results through export restriction check if needed
        if (result != null && result.getRight() != null) {
            List<SFEWorkOrderDTO> filteredList = new ArrayList<>();
            for (SFEWorkOrderDTO rec : result.getRight()) {
                if (!exportLicenseSvc.exportRestricted(rec.getPartNumber(), "", Boolean.TRUE)) {
                    filteredList.add(rec);
                }
            }
            
            // Put results in the map
            resultMap.put(result.getLeft(), filteredList);
        }
        
        return resultMap;
    }


    public SFEWorkOrderListResponseDTO findWorkOrderList ( SFEFindWorkOrderRequestDTO req ) {

        SFEWorkOrderListResponseDTO response = new SFEWorkOrderListResponseDTO();
        Integer dcnt = 0;

        GSetup gSetup = gSetupDAO.getGSetup(TipUtils.TIPWEB_IDENTIFIER);
        boolean isSupplierRestricted = utilService.isSupplierRestricted();
        boolean activeBySiteCode = userInfo != null && userInfo.isActivateSupplierBySiteCode();
        int maxCnt = (int) gSetup.getMaxRecordCount();

        String customer = userInfo.getRestrictCustomer();
        String bu = userInfo.getBusinessUnit();
        List<String> criteria = new ArrayList<>();
        List<String> joins = new ArrayList<>();
        Map<String, Date> dates = new HashMap<>();
        String lockString = "";
        if(ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)){
            lockString = " WITH (NOLOCK) ";
        }

        String str = likeOrEqual("G_WORK_ORDERS.WORK_ORDER", req.getWorkOrder());
        if (!str.isEmpty()) {
            criteria.add( str );
        }

        str = likeOrEqual("G_WORK_ORDERS.PART_NUMBER", req.getPartNumber());
        if (!str.isEmpty()) {
            criteria.add( str );
        }

        if(StringUtils.isNotEmpty(req.getSerialnum())) {
            StringBuilder sb = new StringBuilder(256);
            sb.append("EXISTS (SELECT 'X' FROM G_SERIAL_ASSIGN WHERE ");
            sb.append(likeOrEqual("SERIALNUM", req.getSerialnum()));
            sb.append(" AND WORK_ORDER = G_WORK_ORDERS.WORK_ORDER AND BUSINESS_UNIT = G_WORK_ORDERS.BUSINESS_UNIT ) ");
            criteria.add(sb.toString());
        }

        str = likeOrEqual("G_WORK_ORDERS.PART_REVISION", req.getPartRevision());
        if (!str.isEmpty()) {
            criteria.add( str );
        }

        if ( req.getAdddate() != null ) {
            List<String> temp = req.getAdddate();
            str = buildDateCriteria( temp, "G_WORK_ORDERS.ADDDATE", dcnt, dates );
            if (!str.isEmpty()) {
                criteria.add( str );
                dcnt += 2;
            }
        }
        if ( req.getJobdate() != null ) {
            List<String> temp = req.getJobdate();
            str = buildDateCriteria( temp, "G_WORK_ORDERS.JOBDATE", dcnt, dates );
            if (!str.isEmpty()) {
                criteria.add( str );
                dcnt += 2;
            }
        }

        str = likeOrEqual("G_WORK_ORDERS.PROJECT", req.getProject());
        if (!str.isEmpty()) {
            criteria.add( str );
        }

        str = likeOrEqual("G_WORK_ORDERS.CONTRACT", req.getContract());
        if (!str.isEmpty()) {
            criteria.add( str );
        }

        if(StringUtils.isNotEmpty(req.getPriority())) {
            StringBuilder sb = new StringBuilder(256);
            sb.append("EXISTS (SELECT 'X' FROM SFE_PRIORITY WHERE ");
            sb.append(likeOrEqual("PRIORITY", req.getPriority()));
            sb.append(" AND WORK_ORDER = G_WORK_ORDERS.WORK_ORDER AND BUSINESS_UNIT = G_WORK_ORDERS.BUSINESS_UNIT ) ");
            criteria.add(sb.toString());
        }

        if ( req.getSchCompleteDate() != null ) {
            List<String> temp = req.getSchCompleteDate();
            str = buildDateCriteria( temp, "G_WORK_ORDERS.SCH_COMPLETE_DATE", dcnt, dates );
            if (!str.isEmpty()) {
                criteria.add( str );
                dcnt += 2;
            }
        }

        str = likeOrEqual("G_WORK_ORDERS.WORK_ORDER_TYPE", req.getWorkOrderType());
        if (!str.isEmpty()) {
            criteria.add( str );
        }

        str = likeOrEqual("G_WORK_ORDERS.ACCT_CLASS_CODE", req.getAcctClassCode());
        if (!str.isEmpty()) {
            criteria.add( str );
        }

        if ( req.getOrderQty() != null ) {
            str = "G_WORK_ORDERS.ORDER_QTY = " + req.getOrderQty().toString();
            criteria.add( str );
        }

        str = likeOrEqual("G_WORK_ORDERS.ROUTE_RELEASED", req.getRouteReleased());
        if (!str.isEmpty()) {
            criteria.add( str );
        }

        if (req.getWorkOrderStatus() != null && !req.getWorkOrderStatus().isEmpty()) {
            List<String> workOrderStatus = req.getWorkOrderStatus();
            StringBuilder sb = new StringBuilder(128);
            sb.append("G_WORK_ORDERS.WORK_ORDER_STATUS IN (");
            for (int i = 0; i < workOrderStatus.size(); ++i) {
                if (i > 0) {
                    sb.append(", ");
                }
                sb.append("'" + workOrderStatus.get(i) + "'");
            }
            sb.append(")");
            criteria.add(sb.toString());
        }

        str = likeOrEqual("G_WORK_ORDERS.PLANNER", req.getPlanner());
        if (!str.isEmpty()) {
            criteria.add( str );
        }

        str = likeOrEqual("G_WORK_ORDERS.SUBJOB_NUM", req.getSubjobNum());
        if (!str.isEmpty()) {
            criteria.add( str );
        }

        str = likeOrEqual("G_WORK_ORDERS.CUSTOMER_ID", req.getCustomerId());
        if (!str.isEmpty()) {
            criteria.add( str );
        }

        if ( req.getWoPriority() != null ) {
            str = "G_WORK_ORDERS.WO_PRIORITY = " + req.getWoPriority().toString();
            criteria.add( str );
        }

        if ( req.getWoOffset() != null ) {
            str = "G_WORK_ORDERS.WO_OFFSET = " + req.getWoOffset().toString();
            criteria.add( str );
        }

        str = likeOrEqual("G_WORK_ORDERS.WORK_SUPERVISOR", req.getWorkSupervisor());
        if (!str.isEmpty()) {
            criteria.add( str );
        }

        str = likeOrEqual("G_WORK_ORDERS.TEMPLATE_ROUTE_CODE_USED", req.getTemplateRouteCodeUsed());
        if (!str.isEmpty()) {
            criteria.add( str );
        }

        if ( req.getTemplateRouteRevUsed() != null ) {
            str = "G_WORK_ORDERS.TEMPLATE_ROUTE_REV_USED = " + req.getTemplateRouteRevUsed().toString();
            criteria.add( str );
        }

        if(!isNullorEmpty(req.getLotCode())) {
            str = likeOrEqual("G_WORK_ORDERS.LOT_CODE" , req.getLotCode()) ;
            criteria.add( str );
        }

        str = likeOrEqual("G_WORK_ORDERS.ROUTE_TYPE", req.getRouteType());
        if (!str.isEmpty()) {
            criteria.add( str );
        }

        if(req.isCheckAlternate()) {
            if (req.getAlternate() != null) {
                criteria.add( " G_WORK_ORDERS.ALTERNATE = "+ StringHelper.stringToSQLString(req.getAlternate()) + " " );
            } else {
                criteria.add( " G_WORK_ORDERS.ALTERNATE IS NULL " );
            }
        }

        if(!isNullorEmpty(req.getRoutingRevision())) {  // TFS-2506375
            criteria.add( " G_WORK_ORDERS.ROUTING_REVISION = "+ StringHelper.stringToSQLString(req.getRoutingRevision()) + " " );  // TFS-2506375
        } else if (req.isCheckMrpRouteRev()) {
            criteria.add( " (G_WORK_ORDERS.ROUTING_REVISION IS NULL OR G_WORK_ORDERS.ROUTING_REVISION = '')" );
        }

        if(req.getRouteNumber() != null) {
            criteria.add( " G_WORK_ORDERS.ROUTE_NUMBER = " + req.getRouteNumber() + " " );
        }

        if ("S".equals(req.getTraceMethod())) {
            str = "EXISTS (SELECT DISTINCT WORK_ORDER FROM G_SERIAL_ASSIGN WHERE WORK_ORDER = G_WORK_ORDERS.WORK_ORDER AND BUSINESS_UNIT = " + StringHelper.stringToSQLString(bu) + " )";
            criteria.add( str );
        }

        if(req.isExcludeWorkOrderOpSteps()) {
            joins.add(" LEFT JOIN G_WORK_ORDER_OPERATION_STEPS GWOOS "+ lockString +" ON G_WORK_ORDERS.WORK_ORDER = GWOOS.WORK_ORDER AND G_WORK_ORDERS.BUSINESS_UNIT = GWOOS.BUSINESS_UNIT ");
            criteria.add(" GWOOS.WORK_ORDER IS NULL ");
        }

        if (req.getExcludingWorkOrders() != null && !req.getExcludingWorkOrders().isEmpty()) {
            String concatenatedWorkOrders = req.getExcludingWorkOrders()
                    .stream()
                    .map(excludingWorkOrder -> "'" + excludingWorkOrder + "'")
                    .collect(Collectors.joining(","));
            StringBuilder sb = new StringBuilder();
            sb.append("G_WORK_ORDERS.WORK_ORDER NOT IN (");
            sb.append(concatenatedWorkOrders);
            sb.append(")");

            criteria.add(sb.toString());
        }

        if(req.getProjectId() != null) {
            criteria.add("G_WORK_ORDERS.PROJECT_ID = '"+req.getProjectId()+"'");
        } else if(req.getParametersNeedToBeChecked() != null && req.getParametersNeedToBeChecked().contains("projectId")) {
            criteria.add("G_WORK_ORDERS.PROJECT_ID IS NULL");
        }

        if(req.getTaskId() != null) {
            criteria.add("G_WORK_ORDERS.TASK_ID = '"+req.getTaskId()+"'");
        } else if(req.getParametersNeedToBeChecked() != null && req.getParametersNeedToBeChecked().contains("taskId")) {
            criteria.add("G_WORK_ORDERS.TASK_ID IS NULL");
        }

        if(!isNullorEmpty(req.getPlanningGroup())) {
            criteria.add("G_WORK_ORDERS.PLANNING_GROUP = " + StringHelper.stringToSQLString(req.getPlanningGroup()) + " ");
        } else if(req.getParametersNeedToBeChecked() != null && req.getParametersNeedToBeChecked().contains("planningGroup")) {
            criteria.add("(G_WORK_ORDERS.PLANNING_GROUP IS NULL OR G_WORK_ORDERS.PLANNING_GROUP = '')");
        }

        if(!isNullorEmpty(req.getWarehouse())) {
            criteria.add("G_WORK_ORDERS.WAREHOUSE = " + StringHelper.stringToSQLString(req.getWarehouse()) + " ");
        } else if(req.getParametersNeedToBeChecked() != null && req.getParametersNeedToBeChecked().contains("warehouse")) {
            criteria.add("(G_WORK_ORDERS.WAREHOUSE IS NULL OR G_WORK_ORDERS.WAREHOUSE = '')");
        }

        if(!isNullorEmpty(req.getHostOrganization())) {
            criteria.add("G_WORK_ORDERS.HOST_ORGANIZATION = " + StringHelper.stringToSQLString(req.getHostOrganization()) + " ");
        } else if(req.getParametersNeedToBeChecked() != null && req.getParametersNeedToBeChecked().contains("hostOrganization")) {
            criteria.add("(G_WORK_ORDERS.HOST_ORGANIZATION IS NULL OR G_WORK_ORDERS.HOST_ORGANIZATION = '')");
        }

        if (req.getPlanNumber() != null) {
            criteria.add("G_WORK_ORDERS.PLAN_NUMBER = '" + req.getPlanNumber() + "'");
        } else if ("WoCopySteps".equals(req.getFromScreen())) {
            criteria.add("G_WORK_ORDERS.PLAN_NUMBER <> 0 ");
        }

        if (req.getPlanRevision() != null) {
            criteria.add("G_WORK_ORDERS.PLAN_REVISION = '" + req.getPlanRevision() + "'");
        }

        List<SFEWorkOrderDTO> temp = shopFloorDAO.findWorkOrderList( bu, customer, criteria, joins, dates, maxCnt , isSupplierRestricted, req.getSupplierSiteCodeMap(), activeBySiteCode);
        if(temp != null && maxCnt > 0 && temp.size() > maxCnt) {
            response.setMessage("RESULT_EXCEEDED_MAX_RECORD_COUNT");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
            temp.remove(maxCnt);
        }
        List<SFEWorkOrderDTO> pass = new ArrayList<>();

        for ( SFEWorkOrderDTO rec : temp ) {
            if ( !exportLicenseSvc.exportRestricted( rec.getPartNumber(), "", Boolean.TRUE ) ) {
                pass.add( rec );
            }
        }

        response.setList( pass );

        return response;
    }

    public MinStepSnResponseDTO getMinStepSn ( MinStepSnRequestDTO request ) {
        MinStepSnResponseDTO response = new MinStepSnResponseDTO();
        GWorkOrderOperationSteps operationSteps = shopFloorDAO.getOperationSteps( request.getStepSn(), request.getBusinessUnit() );
        if( operationSteps != null) {
            long minStepSn = shopFloorDAO.getMinStepSn(operationSteps.getWorkOrder(), operationSteps.getOperationCode(), operationSteps.getStepOrder(), operationSteps.getStepOrderSub(), request.getBusinessUnit());
            response.setStepSn(minStepSn);
        } else {
            response.setMessage("WORK_ORDER_OPERATION_STEPS_NOT_FOUND");
        }
        return response;
    }

    public GWorkOrderOperationSteps getWorkOrderOperationStep ( MinStepSnRequestDTO request ) {
        GWorkOrderOperationSteps operationSteps = shopFloorDAO.getOperationSteps( request.getStepSn(), request.getBusinessUnit() );
        return operationSteps;
    }

    public SFEOperationNotesResponseDTO getOperationNotes ( SFEOperationNotesRequestDTO req ) {
        SFEOperationNotesResponseDTO response = new SFEOperationNotesResponseDTO();
        GWorkOrderOperationSteps operationSteps = shopFloorDAO.getOperationSteps( req.getStepSn(), req.getBusinessUnit() );
        MemoRequestDTO memoReq = new MemoRequestDTO();
        memoReq.setModuleType( "G" );
        memoReq.setMtsn( operationSteps.getStepOrderMtsn() );
        memoReq.setrStatus( "A" );
        memoReq.setBusinessUnit( userInfo.getBusinessUnit() );
        response.setText( memoService.getMemoText( memoReq, req.getBusinessUnit() ).getText() );
        response.setAttachmentGrp(operationSteps.getStepOrderAttachmentGrp());
        return response;
    }

    public SFEOperationNotesResponseDTO updateOperationNotes ( SFEUpdateOperationNotesRequestDTO req ) {

        SFEOperationNotesResponseDTO response = new SFEOperationNotesResponseDTO();
        GWorkOrderOperationSteps operationSteps = shopFloorDAO.getOperationSteps( req.getStepSn(), req.getBusinessUnit() );
        long stepOrderSn = memoService.saveMemo( "G", userInfo.getBusinessUnit(), req.getText(), operationSteps.getStepOrderMtsn() );
        shopFloorDAO.updateOperationStepsStepSN( req.getStepSn(), stepOrderSn, req.getStepOrderAttachmentGrp(), req.getBusinessUnit() );
        SFEOperationNotesRequestDTO ret = new SFEOperationNotesRequestDTO();
        ret.setStepSn( req.getStepSn() );
        ret.setBusinessUnit( req.getBusinessUnit() );
        response = getOperationNotes( ret );

        return response;
    }

    public WoOperationStepCompletionQtyUpdateResponseDTO updateWoOperationStepBasedOnCompletionQty(WoOperationStepCompletionQtyUpdateRequestDTO request) throws SQLException, Exception{
        WoOperationStepCompletionQtyUpdateResponseDTO response = new WoOperationStepCompletionQtyUpdateResponseDTO();
        List<SnAssetCustomData> assetCustomDataList = findSnAssetCustomDataRecordsFromCustomElementDataList(request.getCustomElementsData(), request.getBatchNumber());
        List<SnCustomData> undefinedAssetCustomDataList = findUndefinedAssetCustomDataRecordsFromCustomElementDataList(request.getCustomElementsData(), request.getBatchNumber());
        List<String> userInfoBuList = businessUnitService.getBusinessUnitList(userInfo.getBusinessUnit()); 
        GWorkOrders gWorkOrder = workOrderDAO.getGWorkOrder(request.getWorkOrderOperationStep().getWorkOrder(), userInfoBuList);
        //update the mfg qty and operation status
        this.updateMfgQtyAndStatusForOperationCompletion(request);
        String isStepReversedFromComplete = request.getWorkOrderOperationStep().getIsStepReversedFromComplete();
        boolean isStepReversedEarlier = Objects.equals(isStepReversedFromComplete, "T");
        //Updating route revision is necessary for the case when the work order or the operation steps get updated elsewhere while current user was working on shop floor
        //in that case, the client side will send out backdated route revision which will cause issue
        long latestAuditTrailRevision = gWorkOrder != null ? gWorkOrder.getAuditTrailRevision().longValue() : request.getAuditTrailRevision();
        logger.trace("TCS-2246: Audit Trail Revision sent from ui: " + request.getAuditTrailRevision() + ", latest audit trail revision from api: " + latestAuditTrailRevision);
        logger.trace("TCS-2246: Order quantity of work order: " + gWorkOrder.getOrderQty() + " completion quantity: " + request.getWorkOrderOperationStep().getMfgQty());
        logger.trace("TCS-2246: Intended operation status after completion: " + request.getWorkOrderOperationStep().getOperationStatus());
        logger.trace("TCS-2246: " + request.toString());
        request.setAuditTrailRevision(latestAuditTrailRevision);
        request.getWorkOrderOperationStep().setAuditTrailRevision(latestAuditTrailRevision);
        List<WorkOrderOperationsResponseDTO> operationStepInfoListForTheWo = workOrderDAO.getWorkOrderOperationsItems(request.getWorkOrderOperationStep().getWorkOrder(), request.getWorkOrderOperationStep().getBusinessUnit(), userInfoBuList,
                request.getAuditTrailRevision(), false, 0, "F", null);
        if ("C".equals(request.getWorkOrderOperationStep().getOperationStatus())) {
            WorkOrderOperationsResponseDTO nextOp = operationStepInfoListForTheWo.stream().filter(operationStep -> Arrays.asList("S", "W").contains(operationStep.getOperationStatus())
                    && (!"P".equals(operationStep.getLaunchExternalType())) && (!operationStep.getOperationCode().equals(request.getWorkOrderOperationStep().getOperationCode())
                    || operationStep.getStepOrder() != request.getWorkOrderOperationStep().getStepOrder()
                    || operationStep.getStepOrderSub() != request.getWorkOrderOperationStep().getStepOrderSub())).
                    findFirst().orElse(new WorkOrderOperationsResponseDTO());
            request.setNextWoOperationStep(nextOp);
        }
        if(request.isSerializedWorkOrder()){
            response= serializedWoCompletionUpdate(request, assetCustomDataList, undefinedAssetCustomDataList, isStepReversedEarlier, userInfoBuList, gWorkOrder, operationStepInfoListForTheWo);
        }
        else {//non-serialized WO
            response = nonSNWoCompletionUpdate(request, assetCustomDataList, undefinedAssetCustomDataList, isStepReversedEarlier, userInfoBuList, gWorkOrder, operationStepInfoListForTheWo);
        }
        return response;
    }

    private void updateMfgQtyAndStatusForOperationCompletion(WoOperationStepCompletionQtyUpdateRequestDTO request) {
        long updatedMfgQty = this.getUpdatedMfgQtyForOperationCompletion(request.getCompletionQty(), request.getCurrentWoOperationStep());
        request.getWorkOrderOperationStep().setMfgQty(updatedMfgQty);
        
        // Handle null pointer exception for missing data in new column stepQty added in TWJ-4619
        if (isNull(request.getCurrentWoOperationStep().getStepQty())) {
            request.getCurrentWoOperationStep().setStepQty(request.getCurrentWoOperationStep().getWorkOrderQty());
        }
        String updatedOperationStatus = request.getCurrentWoOperationStep().getStepQty().longValue() <= (updatedMfgQty + request.getScrapQty()) ? "C" : "S";
        request.getWorkOrderOperationStep().setOperationStatus(updatedOperationStatus);
        String opMethod = request.getCurrentWoOperationStep().getLaunchExternalType();
        request.getWorkOrderOperationStep().setLaunchExternalType(opMethod);
        if("C".equals(updatedOperationStatus) && "N".equals(opMethod)) {
            request.getWorkOrderOperationStep().setMfgPercentageCmplt(100L);
        }

    }

    private long getUpdatedMfgQtyForOperationCompletion(long completionQty, WorkOrderOperationsResponseDTO currentOperationStep) {
        GWorkOrderOperationSteps operationStepRecord = shopFloorDAO.getOperationSteps( currentOperationStep.getStepSn(), currentOperationStep.getBusinessUnit() );
        Long mfgQty = (operationStepRecord != null && operationStepRecord.getQtyMfg() != null) ? operationStepRecord.getQtyMfg().longValue()
                : (currentOperationStep.getQtyMfg() != null)  ? currentOperationStep.getQtyMfg().longValue() : 0L;
    
        // Handle null pointer exception for missing data in new column stepQty added in TWJ-4619
        if (isNull(currentOperationStep.getStepQty())) {
            currentOperationStep.setStepQty(currentOperationStep.getWorkOrderQty());
        }
        long updateMfgQty = Math.min((mfgQty.longValue() + completionQty), currentOperationStep.getStepQty().longValue());
        return updateMfgQty;
    }
    
    public WorkOrderCompleteResponse checkValidationForLastOperationStep(GWorkOrders workOrder, long routeRev, String operationStatus, String businessUnit) {
        List<String> userInfoBuList = businessUnitService.getBusinessUnitList(userInfo.getBusinessUnit());
        return checkValidationForLastOperationStep(workOrder, routeRev, operationStatus, businessUnit, userInfoBuList,null);
    }

    public WorkOrderCompleteResponse checkValidationForLastOperationStep(GWorkOrders workOrder, long routeRev, String operationStatus, String businessUnit, List<String> userInfoBuList, 
                                                                         List<WorkOrderOperationsResponseDTO> operationStepInfoListForTheWo) {
        WorkOrderCompleteResponse response = new WorkOrderCompleteResponse();
        response.setCanClose("N");
        response.setChangeOperationStatusToS(false);
        if("C".equals(operationStatus)) {
            Boolean isLastStepToComplete = isLastStep(workOrder.getWorkOrder(), routeRev, userInfoBuList, operationStepInfoListForTheWo);
            if(isLastStepToComplete) {
                WorkOrderCompleteRequest req = new WorkOrderCompleteRequest();
                req.setBusinessUnit(businessUnit);
                req.setOrderNum(workOrder.getWorkOrder());
                try {
                    response = workOrderService.calculateWorkOrderComplete(req, true, workOrder);
                } catch (Exception e) {
                    logger.error("Exception occurred during WO Complete verification", e);
                    response.setCanClose("N");
                }
                if("N".equals(response.getCanClose())) {
                    response.setChangeOperationStatusToS(true);
                }
            }
        }
        return response;
    }

    private boolean isLastStep(String workOrder, long routeRev, List<String> businessUnitList, List<WorkOrderOperationsResponseDTO>  operationList) {
        if(operationList == null) {
            WorkOrderOperationsListResponseDTO operationListFetchResponse = workOrderDAO.getWorkOrderOperationsList(workOrder, userInfo.getBusinessUnit(), businessUnitList, routeRev, false);
            operationList = operationListFetchResponse.getWorkOrderOperationsList();
        }
        int totalIncompleteSteps = 0;
        for(WorkOrderOperationsResponseDTO operation : operationList){
            if(!operation.getOperationStatus().equals("C") && !"P".equals(operation.getLaunchExternalType())){
                totalIncompleteSteps++;
            }
        }
        return totalIncompleteSteps > 1 ? false : true ;
    }

    private WoOperationStepCompletionQtyUpdateResponseDTO serializedWoCompletionUpdate(WoOperationStepCompletionQtyUpdateRequestDTO request, List<SnAssetCustomData> assetCustomDataList, List<SnCustomData> undefinedAssetCustomDataList,
                                                                                       boolean isStepReversedEarlier, List<String> userInfoBuList, GWorkOrders gWorkOrder, 
                                                                                       List<WorkOrderOperationsResponseDTO> operationStepInfoListForTheWo) throws Exception{
        WoOperationStepCompletionQtyUpdateResponseDTO response = new WoOperationStepCompletionQtyUpdateResponseDTO();
        logger.debug("QARBON start serializedWoCompletionUpdate");
        LocalDateTime startTime = LocalDateTime.now();
        WorkOrderCompleteResponse wocvResponse = checkValidationForLastOperationStep(gWorkOrder,
                request.getAuditTrailRevision(),
                request.getWorkOrderOperationStep().getOperationStatus(),
                request.getWorkOrderOperationStep().getBusinessUnit(), userInfoBuList, operationStepInfoListForTheWo);
        LocalDateTime endTime = LocalDateTime.now();
        logger.error("checkValidationForLastOperationStep takes " + ChronoUnit.MILLIS.between(startTime, endTime));
        if(wocvResponse.isChangeOperationStatusToS()) {
//            request.getWorkOrderOperationStep().setOperationStatus("S");
            response.setMessage(String.join("\n", wocvResponse.getResults()));
        } else {
            //TCS-2026 moving both methods to before completion and batch close to prevent from batch to be completed and WO to stay open due to failure.
            Transaction tx = null;
            Session session = sessionFactory.openSession();
            try {
                tx = session.beginTransaction();
                tx.setTimeout(1000);
                long minStepSn = findMinStepSnByStepSn(session, request.getCurrentWoOperationStep().getStepSn(), request.getCurrentWoOperationStep().getBusinessUnit());
                AcIdsBum acIdsBum = businessUnitDAO.getAcIdsBum(session, userInfo.getLoginId(), request.getWorkOrderOperationStep().getBusinessUnit());
                Date now = dateUtils.getCurrentUTCDate();

                SfeBatchRecords batchRecord = null;

                startTime = LocalDateTime.now();
                logger.debug("QARBON start updateMaterialAllocationOnOpcompletion");
                updateMaterialAllocationOnOpcompletion(request, assetCustomDataList, true, session, undefinedAssetCustomDataList);
                logger.debug("QARBON end updateMaterialAllocationOnOpcompletion");
                endTime = LocalDateTime.now();
                logger.error("updateMaterialAllocationOnOpcompletion takes " + ChronoUnit.MILLIS.between(startTime, endTime));
                
                if (request.getBatchNumber() != null) {
                    //complete partial
                    batchRecord = shopFloorDAO.getBatchRecordByBatchNumberAndSnsn(session, request.getBatchNumber(), minStepSn,
                            request.getCurrentWoOperationStep().getBusinessUnit());
                }

                if (!isStepReversedEarlier) {

                    SfeWorkOrderGroups workOrderGroupRecord = getGroupRecordFromOpCompletionRequest(session, minStepSn, request);

                    logger.debug("QARBON start sntransCurrUpdate");

                    long groupNoteMtsn = workOrderGroupRecord != null ? workOrderGroupRecord.getGroupNoteMtsn() : 0;
                    long groupNoteAttachGrp = workOrderGroupRecord != null ? workOrderGroupRecord.getGroupNoteAttachGrp() : 0;
                    startTime = LocalDateTime.now();
                    if(!request.getSerialNumbers().isEmpty()) {
                        List<SnTransCurr> snTransCurrListForSerials = snProcDAO.getSnTranCurrRecordRecordListByPartNumberAndSerialList(request.getWorkOrderOperationStep().getPartNumber(), request.getSerialNumbers(), 
                                request.getWorkOrderOperationStep().getBusinessUnit(), session);
                        List<GSerialAssign> serialAssignList = gSerialAssignDAO.getGSerialAssignRecordsByPnAndSnList(session, request.getSerialNumbers(),
                                request.getWorkOrderOperationStep().getPartNumber(), request.getWorkOrderOperationStep().getBusinessUnit());
                        List<SfeBatchWithSerialRelationDTO> batchWithSerialRelationList = new ArrayList<>();
                        if(serialAssignList != null) {
                            List<Long> serialAssignPkList = serialAssignList.stream().map(GSerialAssign :: getGSerialAssignPk)
                                    .collect(Collectors.toList());
                            batchWithSerialRelationList = shopFloorDAO.getBatchRecordBySerialPkAndSnsn(session, serialAssignPkList, minStepSn, 
                                    request.getWorkOrderOperationStep().getBusinessUnit());
                        }
                        for (int i = 0; i < request.getSerialNumbers().size(); i++) {
                            //            SnTransHist  snTransHistRecord = new SnTransHist();
                            //snProcDAO.saveSnTransCurr also create SnTransHist record so removed below line
                            //            saveSnTransHistRecordForWo(snTransHistRecord, request, serialNumber);
                            
                            String serialNumber = request.getSerialNumbers().get(i);
                            SnTransCurr snTransCurrRecord = snTransCurrListForSerials != null 
                                    ? snTransCurrListForSerials.stream().filter(transCurrRecord -> serialNumber.equals(transCurrRecord.getSerialnum())).findFirst().orElse(null)
                                    : null;
                            
                            GSerialAssign serialAssignRecord = serialAssignList != null 
                                    ? serialAssignList.stream().filter(serialRecord -> serialNumber.equals(serialRecord.getSerialnum())).findFirst().orElse(null)
                                    : null;

                            SfeBatchWithSerialRelationDTO batchWithSpeificSerialRelation = batchWithSerialRelationList.stream().filter(batchWithSerialDto -> 
                                    serialAssignRecord != null && serialAssignRecord.getGSerialAssignPk() == batchWithSerialDto.getgSerialAssignPk())
                                    .findFirst().orElse(null);
                            
                            SfeBatchRecords batchRecordsForTheSpecifiedSerial = null;
                            if(batchWithSpeificSerialRelation != null) {
                                batchRecordsForTheSpecifiedSerial = new SfeBatchRecords();
                                batchRecordsForTheSpecifiedSerial.setSfeBatchRecordsPk(batchWithSpeificSerialRelation.getSfeBatchRecordsPk());
                                batchRecordsForTheSpecifiedSerial.setBatchNumber(batchWithSpeificSerialRelation.getBatchNumber());
                                batchRecordsForTheSpecifiedSerial.setWhoModified(batchWithSpeificSerialRelation.getWhoModified());
                                batchRecordsForTheSpecifiedSerial.setDateModified(batchWithSpeificSerialRelation.getDateModified());
                                batchRecordsForTheSpecifiedSerial.setStatus(batchWithSpeificSerialRelation.getStatus());
                                batchRecordsForTheSpecifiedSerial.setQuantity(new BigDecimal(batchWithSpeificSerialRelation.getQuantity()));
                                batchRecordsForTheSpecifiedSerial.setBusinessUnit(batchWithSpeificSerialRelation.getBusinessUnit());
                                batchRecordsForTheSpecifiedSerial.setSnsn(batchWithSpeificSerialRelation.getSnsn());
                            }
                            
                            transactOnOperationCompletion(session, request, i, acIdsBum, batchRecordsForTheSpecifiedSerial, minStepSn, groupNoteMtsn, groupNoteAttachGrp, snTransCurrRecord, serialAssignRecord);
                        }
                        List<String> listOfOpBatch = request.getCustomElementsData().stream().map(SnCustomData::getBatchNumber).collect(Collectors.toList());
                        if (request.getBatchNumber() != null) {
                            listOfOpBatch.add(request.getBatchNumber());
                        } else {
                            listOfOpBatch = batchWithSerialRelationList.stream().map(SfeBatchWithSerialRelationDTO::getBatchNumber).distinct().collect(Collectors.toList());
                        }
                        updateToolUsageForAssetNumber(request, listOfOpBatch, session);
                    }
                    endTime = LocalDateTime.now();
                    logger.error("sntransCurrUpdate takes " + ChronoUnit.MILLIS.between(startTime, endTime));

                    logger.debug("QARBON end sntransCurrUpdate");

                    startTime = LocalDateTime.now();
                    logger.debug("QARBON start updateSnTransToSpecificInstructionRelation");
                    this.updateSnTransToSpecificInstructionRelation(request, gWorkOrder, userInfoBuList, true, false, false, session);
                    logger.debug("QARBON end updateSnTransToSpecificInstructionRelation");
                    endTime = LocalDateTime.now();
                    logger.error("updateSnTransToSpecificInstructionRelation takes " + ChronoUnit.MILLIS.between(startTime, endTime));
                    //Completion from group management, update group status and revision
                    if (workOrderGroupRecord != null) {
                        updateGroupRecordOnOperationCompletion(session, workOrderGroupRecord, now);
                    }
                }
                logger.debug("QARBON start batch update");
                updateBatchRecordsOnOperationCompletion(session, batchRecord, request, minStepSn, now);
                logger.debug("QARBON end batch update");

                startTime = LocalDateTime.now();
                response = performCompletionUpdates(session, request, response, operationStepInfoListForTheWo, userInfoBuList);
                endTime = LocalDateTime.now();
                logger.error("performCompletionUpdates takes " + ChronoUnit.MILLIS.between(startTime, endTime));
                tx.commit();
                logger.error("TCS-2246: The operation completion has been completed without any exception.");
            } catch(Exception ex) {
                if(tx != null) {
                    tx.rollback();
                }
                logger.error("TCS-2246: An exception occurred while completing the operation");
                logger.error("TCS-2246: Work order: " + request.getWorkOrderOperationStep().getWorkOrder() + ", step order: " + request.getWorkOrderOperationStep().getStepOrder()
                    + ", step order sub: " + request.getWorkOrderOperationStep().getStepOrderSub() + ", record business unit: " + request.getWorkOrderOperationStep().getBusinessUnit());
                throw ex;
            } finally {
                if(session != null) {
                    session.close();
                }
            }
        }
        return response;
    }

    public long findMinStepSnByStepSn(Session session, long stepSn, String businessUnit) {
        long minStepSn = 0;
        GWorkOrderOperationSteps operationSteps = session != null ?  shopFloorDAO.getOperationSteps(session, stepSn, businessUnit)
                : shopFloorDAO.getOperationSteps(stepSn, businessUnit);
        if (operationSteps != null) {
            minStepSn = session != null ?
                shopFloorDAO.getMinStepSn(session, operationSteps.getWorkOrder(), operationSteps.getOperationCode(), operationSteps.getStepOrder(), operationSteps.getStepOrderSub(),businessUnit)
                : shopFloorDAO.getMinStepSn(operationSteps.getWorkOrder(), operationSteps.getOperationCode(), operationSteps.getStepOrder(), operationSteps.getStepOrderSub(),businessUnit) ;
        } else {
            minStepSn = stepSn;
        }
        return minStepSn;
    }

    public void transactOnOperationCompletion(Session session, WoOperationStepCompletionQtyUpdateRequestDTO request, int serialIndex, AcIdsBum acIdsBum, SfeBatchRecords batchRecord,
                                                             long minStepSn, long groupNoteMtsn, long groupNoteAttachGrp, SnTransCurr snTransCurrRecord, GSerialAssign serialRecord) throws Exception {
        String serialNumber = request.getSerialNumbers().get(serialIndex);
        if (!isNull(snTransCurrRecord)) {
            populateSnTransCurRecordOnOpCompletion(snTransCurrRecord, request, acIdsBum);
            String batchNumber = null;
            if (serialRecord != null) {
                if (batchRecord != null) {
                    batchNumber = batchRecord.getBatchNumber();
                }
            }
            SnTransHistParamsFromSfeDTO sfeParams = new SnTransHistParamsFromSfeDTO(batchNumber,
                    groupNoteMtsn, groupNoteAttachGrp);
            sfeParams.setMfgPercentageCmplt(request.getWorkOrderOperationStep().getMfgPercentageCmplt());
            SnTransSnDTO transactionRecord = session != null ?
                    snProcDAO.saveSnTransCurrWithBatch(session, snTransCurrRecord, null, sfeParams)
                    : snProcDAO.saveSnTransCurrWithBatch(snTransCurrRecord, null, sfeParams);

            //Update SnCustomData
            if (transactionRecord.getSnTransHistSn() != null) {
                customDataCaptureService.performOperationCompletionTransaction(request.getCustomElementsData(), transactionRecord.getSnTransHistSn(),
                        userInfo.getLoginId(), dateUtils.getCurrentUTCDate(), serialNumber, batchNumber, session);
            }
        }
    }


    public void populateSnTransCurRecordOnOpCompletion(SnTransCurr snTransCurrRecord, WoOperationStepCompletionQtyUpdateRequestDTO request, AcIdsBum acIdsBum) {
        snTransCurrRecord.setStepOrder(request.getCurrentWoOperationStep().getStepOrder());
        snTransCurrRecord.setStepOrderSub(request.getCurrentWoOperationStep().getStepOrderSub());
        snTransCurrRecord.setNextOperation(request.getNextWoOperationStep().getOperationCode());
        snTransCurrRecord.setNextOperationStepOrder(request.getNextWoOperationStep().getStepOrder());
        snTransCurrRecord.setNextOperationStepOrderSub(request.getNextWoOperationStep().getStepOrderSub());
        snTransCurrRecord.setNextWorkCenter(request.getNextWoOperationStep().getWorkCenter());
        snTransCurrRecord.setLastOperation(request.getCurrentWoOperationStep().getOperationCode());
        snTransCurrRecord.setWhoModified(userInfo.getLoginId());
        snTransCurrRecord.setOpControlInspection(request.getCurrentWoOperationStep().getOpControlInspection());
        snTransCurrRecord.setOpControlManufacturing(request.getCurrentWoOperationStep().getOpControlManufacturing());
        snTransCurrRecord.setOpControlOsp(request.getCurrentWoOperationStep().getOpControlOsp());
        snTransCurrRecord.setDateCodeQuantity(1L);
        snTransCurrRecord.setPartNumber(request.getWorkOrderOperationStep().getPartNumber());
        snTransCurrRecord.setPartRevision(request.getWorkOrderOperationStep().getPartRevision());
        snTransCurrRecord.setWorkOrder(request.getCurrentWoOperationStep().getWorkOrder());
        snTransCurrRecord.setOperresp(userInfo.getLoginId());
        snTransCurrRecord.setWorkShift(acIdsBum.getWorkShift());
        snTransCurrRecord.setOperator(userInfo.getLoginId());
        if(!TipUtils.isNumberNullOrZero(request.getCurrentWoOperationStep().getOpcodeRevision())) {
            snTransCurrRecord.setOpcodeRevision(request.getCurrentWoOperationStep().getOpcodeRevision());
        } else {
            snTransCurrRecord.setOpcodeRevision(1L);
        }
    }

    public void updateBatchRecordsOnOperationCompletion(Session session, SfeBatchRecords batchRecord, WoOperationStepCompletionQtyUpdateRequestDTO request, long minStepSn, Date now) throws Exception {
        if (request.getBatchNumber() != null) {
            //Partial completion, update batch status
            logger.error("TCS-2246: serialized wo, Batch records update starts here on operation completion partial");
            logger.error("TCS-2246: Work order: " + request.getCurrentWoOperationStep().getWorkOrder() + ", step order: " + request.getCurrentWoOperationStep().getStepOrder()
                + ", step order sub: " + request.getCurrentWoOperationStep().getStepOrderSub());
            logger.error("TCS-2246: Batch number: " + batchRecord.getBatchNumber() + ", snsn: " + batchRecord.getSnsn() + ", Batch quantity: " + batchRecord.getQuantity());
            batchRecord.setStatus("C");
            batchRecord.setWhoModified(userInfo.getLoginId());
            batchRecord.setDateModified(now);
            batchRecord.setRevision(batchRecord.getRevision() + 1);
            //Check if SFE Batch Records Hist Exists for the new Revision record
            SfeBatchRecordsHist histRecord = shopFloorDAO.getMaxSfeBatchRecordsHistByRevision(session, batchRecord.getSnsn(), batchRecord.getBusinessUnit(), batchRecord.getBatchNumber());
            if(histRecord != null && histRecord.getRevision() >= batchRecord.getRevision()) {
                batchRecord.setRevision(histRecord.getRevision()+1);
            }
            if(session != null) {
                shopFloorDAO.updateOrSaveSfeBatchRecords(session, batchRecord, false, null, null);
            } else {
                shopFloorDAO.updateOrSaveSfeBatchRecords(batchRecord, false, null, null);
            }
            logger.error("TCS-2246: Batch " + batchRecord.getBatchNumber() + " completed on operation partial completion");
        } else {
            //Complete all, update all batches in that particular step
            List<String> businessUnits = session != null ? businessUnitService.getBusinessUnitList(session, request.getCurrentWoOperationStep().getBusinessUnit())
                    :businessUnitService.getBusinessUnitList( request.getCurrentWoOperationStep().getBusinessUnit()) ;
            List<SfeBatchRecords> batchRecords = session != null ? shopFloorDAO.getBatchRecordsBySnsn(session, minStepSn, businessUnits)
                    :  shopFloorDAO.getBatchRecordsBySnsn(minStepSn, businessUnits);
            logger.error("TCS-2246: serialized wo, Batch records update starts here on operation completion all, it will complete all open batches");
            logger.error("TCS-2246: Work order: " + request.getWorkOrderOperationStep().getWorkOrder() + ", step order: " + request.getWorkOrderOperationStep().getStepOrder()
                    + ", step order sub: " + request.getWorkOrderOperationStep().getStepOrderSub());
            if (batchRecords != null && batchRecords.size() > 0) {
                for (SfeBatchRecords record : batchRecords) {
                    logger.error("TCS-2246: Batch number: " + record.getBatchNumber() + ", snsn: " + record.getSnsn() + ", Batch quantity: " + record.getQuantity());
                    record.setStatus("C");
                    record.setWhoModified(userInfo.getLoginId());
                    record.setDateModified(now);
                    record.setRevision(record.getRevision() + 1);
                    //Check if SFE Batch Records Hist Exists for the new Revision record
                    SfeBatchRecordsHist histRecord = shopFloorDAO.getMaxSfeBatchRecordsHistByRevision(session, record.getSnsn(), record.getBusinessUnit(), record.getBatchNumber());
                    if(histRecord != null && histRecord.getRevision() >= record.getRevision()) {
                        record.setRevision(histRecord.getRevision()+1);
                    }
                    if(session != null) {
                        shopFloorDAO.updateOrSaveSfeBatchRecords(session, record, false, null, null);
                    } else {
                        shopFloorDAO.updateOrSaveSfeBatchRecords(record, false, null, null);
                    }
                    logger.error("TCS-2246: Batch " + record.getBatchNumber() + " completed on operation completion all");
                }
                logger.error("TCS-2246 All batch completed on operation complete all");
            }
        }
    }

    public void updateGroupRecordOnOperationCompletion(Session session, SfeWorkOrderGroups workOrderGroupRecord, Date now) throws Exception {
        workOrderGroupRecord.setRevision(workOrderGroupRecord.getRevision() + 1);
        workOrderGroupRecord.setGroupStatus("C");
        workOrderGroupRecord.setWhoModified(userInfo.getLoginId());
        workOrderGroupRecord.setDateModified(now);
        workOrderGroupRecord.setStopDateTime(now);
        workOrderGroupRecord.setStopLoginId(userInfo.getLoginId());
        List<SfeWorkOrderGroups> groupsToUpdate = new ArrayList<>();
        groupsToUpdate.add(workOrderGroupRecord);
        if(session != null) {
            shopFloorDAO.saveOrUpdateSfeWorkOrderGroupsList(session, groupsToUpdate, false, null, null);
        } else {
            shopFloorDAO.saveOrUpdateSfeWorkOrderGroupsList(groupsToUpdate, false, null, null);
        }
    }

    public SfeWorkOrderGroups getGroupRecordFromOpCompletionRequest(Session session, long minStepSn, WoOperationStepCompletionQtyUpdateRequestDTO request) {
        if (request.getGroupNumber() != null) {
            //Completion from group management, update group status and revision
            return session != null ?
                    shopFloorDAO.getWorkOrderGroupBySnsnAndGroupNumber(session, minStepSn, request.getGroupNumber(),
                    request.getCurrentWoOperationStep().getBusinessUnit(), request.getSerialNumbers().size() == 1 ? request.getSerialNumbers().get(0) : null)
                    : shopFloorDAO.getWorkOrderGroupBySnsnAndGroupNumber(minStepSn, request.getGroupNumber(),
                    request.getCurrentWoOperationStep().getBusinessUnit(), request.getSerialNumbers().size() == 1 ? request.getSerialNumbers().get(0) : null);
        }
        return null;
    }

    public void updateMaterialAllocationOnOpcompletion(WoOperationStepCompletionQtyUpdateRequestDTO request, List<SnAssetCustomData> assetCustomDataList, boolean performMarkCured, Session session, List<SnCustomData> undefinedAssetCustomDataList) {
        List<ImMaterialAllocation> materialAllocationsToBeUpdated = new ArrayList<>();
        boolean markAsCuredPerformed = initiateMateAllocUpdateBasedOnAssocaitedAssetDataSegments(request.getWorkOrderOperationStep().getWorkOrder(),
                request.getWorkOrderOperationStep().getBusinessUnit(), assetCustomDataList, materialAllocationsToBeUpdated, session, undefinedAssetCustomDataList);
        if(!markAsCuredPerformed && performMarkCured) {
            this.markMaterialAllocationAsCured(session, request, materialAllocationsToBeUpdated);
        }
        if(!materialAllocationsToBeUpdated.isEmpty()) {
            if(session != null) {
                shopFloorDAO.saveOrUpdateObjects(session, materialAllocationsToBeUpdated);
            } else {
                shopFloorDAO.saveOrUpdateObjects(materialAllocationsToBeUpdated);
            }
        }
    }

    public SnTransHistReponseDTO getSnTransHistForWoStep(GetGSerialAssignRecordsRequestDTO request) {
    SnTransHistReponseDTO response = new SnTransHistReponseDTO();
        List<SnTransHist> snTransRecords = snProcDAO.getSnTransHistForWoStep(request.getWorkOrder(), request.getBusinessUnit(), request.getOperation(), request.getStepOrder(), request.getSubStepOrder(), request.getControlMfg());
        response.setSnTransHist(snTransRecords);
        return response;
    }

    private WoOperationStepCompletionQtyUpdateResponseDTO nonSNWoCompletionUpdate(WoOperationStepCompletionQtyUpdateRequestDTO request, List<SnAssetCustomData> assetCustomDataList, List<SnCustomData> undefinedAssetCustomDataList,
                                                                                  boolean isStepReversedEarlier, List<String> userInfoBuList, GWorkOrders gWorkOrder, List<WorkOrderOperationsResponseDTO> operationStepInfoListForTheWo) throws SQLException, Exception{
        WoOperationStepCompletionQtyUpdateResponseDTO response = new WoOperationStepCompletionQtyUpdateResponseDTO();
        logger.debug("QARBON start nonWoCompletionUpdate");
        LocalDateTime startTime = LocalDateTime.now();
        WorkOrderCompleteResponse wocvResponse = checkValidationForLastOperationStep(gWorkOrder,
                request.getAuditTrailRevision(),
                request.getWorkOrderOperationStep().getOperationStatus(),
                request.getWorkOrderOperationStep().getBusinessUnit(), userInfoBuList, operationStepInfoListForTheWo);
        LocalDateTime endTime = LocalDateTime.now();
        logger.error("CheckValidationForLastOperation takes " + Duration.between(endTime, startTime).getSeconds());
        if(wocvResponse.isChangeOperationStatusToS()) {
//            request.getWorkOrderOperationStep().setOperationStatus("S");
            response.setMessage(String.join("\n", wocvResponse.getResults()));
        } else {
            Transaction tx = null;
            Session session = sessionFactory.openSession();
            try {
                tx = session.beginTransaction();
                //TCS-2026 moving both methods to before completion and batch close to prevent from batch to be completed and WO to stay open due to failure.

                startTime = LocalDateTime.now();
                logger.debug("QARBON start updateMaterialAllocationOnOpcompletion");
                updateMaterialAllocationOnOpcompletion(request, assetCustomDataList, false, session, undefinedAssetCustomDataList);
                endTime = LocalDateTime.now();
                logger.error("updateMaterialAllocationOnOpcompletion takes " + Duration.between(endTime, startTime).getSeconds());
                logger.debug("QARBON end updateMaterialAllocationOnOpcompletion");
                logger.debug("QARBON end 2026 catch block");
                SnTransHist snTransHistRecord = new SnTransHist();
                Long snTransHistSn = null;
                Date now = dateUtils.getCurrentUTCDate();

                long minStepSn = findMinStepSnByStepSn(session, request.getCurrentWoOperationStep().getStepSn(), request.getCurrentWoOperationStep().getBusinessUnit());
                SfeWorkOrderGroups workOrderGroupRecord = getGroupRecordFromOpCompletionRequest(session, minStepSn, request);

                SnTransHistParamsFromSfeDTO sfeParams = new SnTransHistParamsFromSfeDTO(request.getBatchNumber(),
                        workOrderGroupRecord != null ? workOrderGroupRecord.getGroupNoteMtsn() : 0,
                        workOrderGroupRecord != null ? workOrderGroupRecord.getGroupNoteAttachGrp() : 0);

                logger.debug("QARBON start batch update");
                if (request.getBatchNumber() != null) {
                    logger.error("TCS-2246: non serialized wo: complete partial, batch no: ", request.getBatchNumber());
                    if (!isStepReversedEarlier) {
                        snTransHistSn = saveSnTransHistRecordForWo(snTransHistRecord, request, "", sfeParams, session);
                    }

                    //Update SnCustomData
                    if (snTransHistSn != null || isStepReversedEarlier) {
                        if(!isStepReversedEarlier) {
                            customDataCaptureService.performOperationCompletionTransaction(request.getCustomElementsData(), snTransHistSn, userInfo.getLoginId(),
                                    dateUtils.getCurrentUTCDate(), null, request.getBatchNumber(), session);
                        }

                        updateToolUsageForAssetNumber(request, List.of(request.getBatchNumber()), session);
                        SfeBatchRecords batchRecord = shopFloorDAO.getBatchRecordByBatchNumberAndSnsn(session, request.getBatchNumber(),
                                minStepSn,
                                request.getCurrentWoOperationStep().getBusinessUnit());
                        //Update Batch record
                        logger.error("TCS-2246: non-serialized wo, Batch records update starts here on operation completion partial");
                        logger.error("TCS-2246: Work order: " + request.getCurrentWoOperationStep().getWorkOrder() + ", step order: " + request.getCurrentWoOperationStep().getStepOrder()
                                + ", step order sub: " + request.getCurrentWoOperationStep().getStepOrderSub());
                        logger.error("TCS-2246: Batch number: " + batchRecord.getBatchNumber() + ", snsn: " + batchRecord.getSnsn() + ", Batch quantity: " + batchRecord.getQuantity());
                        batchRecord.setStatus("C");
                        batchRecord.setWhoModified(userInfo.getLoginId());
                        batchRecord.setDateModified(now);
                        batchRecord.setRevision(batchRecord.getRevision() + 1);
                        //Check if SFE Batch Records Hist Exists for the new Revision record
                        SfeBatchRecordsHist histRecord = shopFloorDAO.getMaxSfeBatchRecordsHistByRevision(session, batchRecord.getSnsn(), batchRecord.getBusinessUnit(), batchRecord.getBatchNumber());
                        if(histRecord != null && histRecord.getRevision() >= batchRecord.getRevision()) {
                            batchRecord.setRevision(histRecord.getRevision()+1);
                        }
                        shopFloorDAO.updateOrSaveSfeBatchRecords(session, batchRecord, false, null, null);
                        logger.error("TCS-2246: Batch " + batchRecord.getBatchNumber() + " completed on operation complete partial");
                    }
                } else {
                    if (request.getCustomElementsData() != null && request.getCustomElementsData().size() > 0) {
                        List<String> businessUnitList = businessUnitService.getBusinessUnitList(session, request.getCurrentWoOperationStep().getBusinessUnit());
                        List<SfeBatchRecords> currentOpBatchRecords = shopFloorDAO.getBatchRecordsBySnsn(session, minStepSn,
                                businessUnitList);
                        if (currentOpBatchRecords != null && currentOpBatchRecords.size() > 0) {
                            currentOpBatchRecords = currentOpBatchRecords.stream().filter(record -> "O".equals(record.getStatus())).collect(Collectors.toList());
                            logger.error("TCS-2246: nonserialized wo, Batch records update starts here on operation completion all, it will complete all open batches");
                            logger.error("TCS-2246: Work order: " + request.getWorkOrderOperationStep().getWorkOrder() + ", step order: " + request.getWorkOrderOperationStep().getStepOrder()
                                    + ", step order sub: " + request.getWorkOrderOperationStep().getStepOrderSub());
                            for (SfeBatchRecords batchRecord : currentOpBatchRecords) {
                                //Set batch number when operation completes with "Complete All" button.
                                sfeParams.setBatchNumber(batchRecord.getBatchNumber());
                                snTransHistRecord = new SnTransHist();
                                if (!isStepReversedEarlier) {
                                    snTransHistSn = saveSnTransHistRecordForWo(snTransHistRecord, request, "", sfeParams, session);
                                }
                                //Update SnCustomData
                                if (snTransHistSn != null || isStepReversedEarlier) {
                                    if(!isStepReversedEarlier) {
                                        customDataCaptureService.performOperationCompletionTransaction(request.getCustomElementsData(), snTransHistSn, userInfo.getLoginId(),
                                                dateUtils.getCurrentUTCDate(), null, batchRecord.getBatchNumber(), session);
                                    }

                                    //Update Batch record
                                    logger.error("TCS-2246: Batch number: " + batchRecord.getBatchNumber() + ", snsn: " + batchRecord.getSnsn() + ", Batch quantity: " + batchRecord.getQuantity());
                                    if (request.getCompletionQty() > 0 || isStepReversedEarlier) {
                                        batchRecord.setStatus("C");
                                    }
                                    batchRecord.setWhoModified(userInfo.getLoginId());
                                    batchRecord.setDateModified(now);
                                    batchRecord.setRevision(batchRecord.getRevision() + 1);
                                    //Check if SFE Batch Records Hist Exists for the new Revision record
                                    SfeBatchRecordsHist histRecord = shopFloorDAO.getMaxSfeBatchRecordsHistByRevision(session, batchRecord.getSnsn(), batchRecord.getBusinessUnit(), batchRecord.getBatchNumber());
                                    if(histRecord != null && histRecord.getRevision() >= batchRecord.getRevision()) {
                                        batchRecord.setRevision(histRecord.getRevision()+1);
                                    }
                                    shopFloorDAO.updateOrSaveSfeBatchRecords(session, batchRecord, false, null, null);
                                    logger.error("TCS-2246: Batch " + batchRecord.getBatchNumber() + " completed on operation completion all");
                                }
                            }
                            List<String> listOfOpBatch = currentOpBatchRecords.stream().map(SfeBatchRecords::getBatchNumber).collect(Collectors.toList());
                            updateToolUsageForAssetNumber(request, listOfOpBatch, session);
                            logger.error("TCS-2246 All batch completed on operation complete all");
                        }
                    } else {
                        //There is no data segments
                        if(!isStepReversedEarlier) {
                            snTransHistSn = saveSnTransHistRecordForWo(snTransHistRecord, request, "", null, session);
                        }
                    }
                }

                if (!isStepReversedEarlier) {
                    logger.error("QARBON start updateSnTransToSpecificInstructionRelation");
                    this.updateSnTransToSpecificInstructionRelation(request, gWorkOrder, userInfoBuList, true, false, false, session);
                    logger.error("QARBON end updateSnTransToSpecificInstructionRelation");
                }


                logger.debug("QARBON end batch update");

                if (workOrderGroupRecord != null && !isStepReversedEarlier) {
                    //Completion from group management, update group status and revision
                    updateGroupRecordOnOperationCompletion(session, workOrderGroupRecord, now);
                }
                response = performCompletionUpdates(session, request, response, operationStepInfoListForTheWo, userInfoBuList);
                tx.commit();
                logger.error("TCS-2246: The operation completion has been completed without any exception");
            } catch(Exception ex) {
                if(tx != null) {
                    tx.rollback();
                }
                logger.error("TCS-2246: An exception occurred while completing the operation");
                logger.error("TCS-2246: Work order: " + request.getWorkOrderOperationStep().getWorkOrder() + ", step order: " + request.getWorkOrderOperationStep().getStepOrder()
                        + ", step order sub: " + request.getWorkOrderOperationStep().getStepOrderSub() + ", record business unit: " + request.getWorkOrderOperationStep().getBusinessUnit());
                throw ex;
            } finally {
                if(session != null) {
                    session.close();
                }
            }

        }
        return response;
    }

    public WorkOrderOperationsListResponseDTO performWoOpStepUpdates(WoOperationStepUpdateRequestDTO request) throws Exception{
        boolean success = workOrderDAO.updateMfgPctForWOOpStep(request.getWorkOrderOperationStep(), null);
        if(!success) {
            throw new Exception("OPERATION_STEP_UPDATE_FAILED");
        } else {
            WorkOrderOperationsListResponseDTO response = workOrderService.getWorkOrderOperationsList(request.getWorkOrderOperationRequest());
            return response;
        }
    }

    private WoOperationStepCompletionQtyUpdateResponseDTO performCompletionUpdates(Session session, WoOperationStepCompletionQtyUpdateRequestDTO request, WoOperationStepCompletionQtyUpdateResponseDTO response, List<WorkOrderOperationsResponseDTO> operationList,
                                                                                   List<String> businessUnitList) throws SQLException, Exception{
        logger.debug("QARBON start update mfg qty and status");
        boolean success = workOrderDAO.updateMfgQtyForWOCompletion(request.getWorkOrderOperationStep(), session);
        if(!success) {
            //As operation update failed, we are not gonna proceed with the followings
            //throwing exception to rollback all the operations performed before
            logger.error("TCS-2246: The application could not update the operation step");
            logger.error("TCS-2246: Work order: " + request.getWorkOrderOperationStep().getWorkOrder() + ", step order: " + request.getWorkOrderOperationStep().getStepOrder()
                + ", step order sub: " + request.getWorkOrderOperationStep().getStepOrderSub() + ", business unit: " + request.getWorkOrderOperationStep().getBusinessUnit()
                + ", audit_trail_revision: " + request.getWorkOrderOperationStep().getAuditTrailRevision());
            throw new Exception("OPERATION_STEP_UPDATE_FAILED");
        } else {
            if ("C".equals(request.getWorkOrderOperationStep().getOperationStatus())) {
                SFEToolUsageDTO sfeToolUsageDTO = new SFEToolUsageDTO();
                copyProperties(request.getWorkOrderOperationStep(), sfeToolUsageDTO);
                sfeToolUsageDTO.setOperation(request.getWorkOrderOperationStep().getOperationCode());
                this.saveToolUsageOnOperationStepCompletion(sfeToolUsageDTO);
            }
        }
        
        WorkOrderOperationsResponseDTO requestedStepCorrespondingDto = operationList.stream().filter(operationRecord -> request.getWorkOrderOperationStep().getStepOrder() == operationRecord.getStepOrder() 
                && request.getWorkOrderOperationStep().getStepOrderSub() == operationRecord.getStepOrderSub()).findAny().orElse(null);
        if(requestedStepCorrespondingDto != null) {
            requestedStepCorrespondingDto.setQtyMfg(request.getCurrentWoOperationStep().getQtyMfg());
            requestedStepCorrespondingDto.setOperationStatus(request.getWorkOrderOperationStep().getOperationStatus());
        }
        
        logger.debug("QARBON end update mfg qty and status");
        List<WorkOrderOperationsResponseDTO> operationListForSpecifiedStep = operationList.stream().filter(operationRecord -> request.getWorkOrderOperationStep().getStepOrder() == operationRecord.getStepOrder())
                .collect(Collectors.toList());
        UpdateWorkOrderOperationStepsRequestDTO completedParentOpStep = checkUpdateParentOperation(request.getWorkOrderOperationStep(), session, businessUnitList, operationListForSpecifiedStep);
        boolean isParentOpStepCompleted = !isNullorEmpty(completedParentOpStep.getOperationCode()) && "C".equals(completedParentOpStep.getOperationStatus());
        boolean lastSubStep = isLastSubStepForReqStepOrder(request.getWorkOrderOperationStep().getStepOrder(),
                request.getWorkOrderOperationStep().getStepOrderSub(), operationList);

        boolean allOperationsComplete = true;
        boolean performMrbUpload = true;
        boolean isUsingDeltekInterface = interfaceService.isMrpTypePresent(session, userInfo.getBusinessUnit(), EnumTypes.MRP_TYPE.DELTEK);
        boolean hasIncompleteNonHostOperationForSameStepOrderAsOfReq = false;
        boolean hasIncompleteNonHostOperationForCompletedParentStep = false;
        boolean isCompletedParentStepPerformOutbound = isParentOpStepCompleted && "T".equals(completedParentOpStep.getFromHost());
        List<WorkOrderOperationsResponseDTO> opStepListSegmentForRequstedStepAndSubStepOrder = new ArrayList<>();
        List<WorkOrderOperationsResponseDTO> opStepListSegmentForCompletedParentStep = new ArrayList<>();
        if (isUsingDeltekInterface) {
            opStepListSegmentForRequstedStepAndSubStepOrder = getOpStepsSegmentBasedOnHost(operationList,
                    request.getCurrentWoOperationStep().getStepOrder(), request.getCurrentWoOperationStep().getStepOrderSub());
            hasIncompleteNonHostOperationForSameStepOrderAsOfReq = hasIncompleteNonHostOpStep(opStepListSegmentForRequstedStepAndSubStepOrder);

            if (isCompletedParentStepPerformOutbound) {
                opStepListSegmentForCompletedParentStep = getOpStepsSegmentBasedOnHost(operationList, completedParentOpStep.getStepOrder(), completedParentOpStep.getStepOrderSub());
                hasIncompleteNonHostOperationForCompletedParentStep = hasIncompleteNonHostOpStep(opStepListSegmentForCompletedParentStep);
            }
        }

        UpdateWorkOrderOperationStepsRequestDTO mrpObject = new UpdateWorkOrderOperationStepsRequestDTO();
        for(WorkOrderOperationsResponseDTO operation : operationList){
            boolean isSameStepOrderAsOfRequest = operation.getStepOrder() == request.getCurrentWoOperationStep().getStepOrder();
            boolean isSameSubStepOrderAsOfRequest = operation.getStepOrderSub() == request.getCurrentWoOperationStep().getStepOrderSub();
            boolean isThisStepCompletedParentStep = isCompletedParentStepPerformOutbound
                    && operation.getStepOrder() == completedParentOpStep.getStepOrder()
                    && operation.getStepOrderSub() == completedParentOpStep.getStepOrderSub();
            // Automatically completed ParentStep after completing all child step is not updated in the original operation list
            if (isThisStepCompletedParentStep) {
                operation.setOperationStatus(completedParentOpStep.getOperationStatus());//
                BeanUtils.copyProperties(completedParentOpStep, operation);
            }
            if(!operation.getOperationStatus().equals("C")) {
                if ("Y".equals(operation.getAltOperation()) && operation.getAlternateGrp() == null) {
                    //consider it as complete
                } else if ("Y".equals(operation.getAltOperation()) && operation.getAlternateGrp() != null && this.allSubStepsInAlternateGroupComplete(operation, operationList)) {
                    //consider it as complete
                } else {
                    allOperationsComplete = false;
                    //break;
                }
            }
            if(isSameStepOrderAsOfRequest && isSameSubStepOrderAsOfRequest){
                //if(operation.getQtyMfg() == operation.getWorkOrderQty()){
//                if(operation.getQtyMfg().compareTo(operation.getStepQty()) == 0){
//                    response.setIsStepComplete(true);
//                }else{
//                    response.setIsStepComplete(false);
//                }

                if(request.getWorkOrderOperationStep().getOperationStatus().equals("C")){
                    response.setIsStepComplete(true);
                }else{
                    response.setIsStepComplete(false);
                }

                if (!request.getCurrentWoOperationStep().getOperationStatus().equals(request.getWorkOrderOperationStep().getOperationStatus())) {
                    GWorkOrderOperationSteps opStep = new GWorkOrderOperationSteps();
                     boolean hasNextWoOpStep = !isNull(request.getNextWoOperationStep()) && !isNullorEmpty(request.getNextWoOperationStep().getOperationCode());
                    if ("S".equals(request.getWorkOrderOperationStep().getOperationStatus())) {
                        PropertyHelper.copyProperties(request.getWorkOrderOperationStep(), opStep);
                        writeEmailRecordsForSfeOpSteps(opStep, false, null, session);
                    } else if ("C".equals(request.getWorkOrderOperationStep().getOperationStatus()) && hasNextWoOpStep) {

                        opStep = checkAndGetOpStepForCallBoardIncrement(request.getCurrentWoOperationStep().getWorkOrder(),
                                request.getCurrentWoOperationStep().getBusinessUnit(),
                                request.getCurrentWoOperationStep().getOperationCode(), request.getCurrentWoOperationStep().getStepOrder(),
                                request.getCurrentWoOperationStep().getStepOrderSub(), true, session);
                        dashboardService.decreaseCallBoardCount(request.getCurrentWoOperationStep().getWorkOrder(),
                                request.getCurrentWoOperationStep().getBusinessUnit(), request.getCurrentWoOperationStep().getStepOrder(),
                                request.getCurrentWoOperationStep().getStepOrderSub(), session);
                        if (!isNull(opStep)) {
                            writeEmailRecordsForSfeOpSteps(opStep, true, null, session);
                        }
            }
                }
            }
//            if( ((operation.getOperationCode()).equals(request.getCurrentWoOperationStep().getOperationCode()))
//                    && (operation.getStepOrder() == request.getCurrentWoOperationStep().getStepOrder())
//                    // if operation has sub steps they need to be completed before we send to host
////                    && (operation.getStepOrderSub() != request.getCurrentWoOperationStep().getStepOrderSub())
//                    && !operation.getOperationStatus().equals("C")){
//                performMrbUpload = false;
//            }

            if (checkCommonEligibilityToPerformMrbUpload(operation) && isSameStepOrderAsOfRequest
                    && lastSubStep && !isUsingDeltekInterface && hasSerialsOrNonSerializedWo(request.getSerialNumbers(), request.isSerializedWorkOrder())) {
                setMrpObject(mrpObject, operation, request);
            } else if (isUsingDeltekInterface) {
                if (isThisStepCompletedParentStep) {
                    processToCreateOutboundRecord(session, request, operation, opStepListSegmentForCompletedParentStep,
                            hasIncompleteNonHostOperationForCompletedParentStep);
                } else if (isSameStepOrderAsOfRequest && isSameSubStepOrderAsOfRequest) {
                    processToCreateOutboundRecord(session, request, operation, opStepListSegmentForRequstedStepAndSubStepOrder,
                            hasIncompleteNonHostOperationForSameStepOrderAsOfReq);
                }
            }
//            if(operation.getStepOrder() == request.getCurrentWoOperationStep().getStepOrder() && !operation.getOperationStatus().equals("C")) {
//                performMrbUpload = false;
//            }

        }
        if(success && performMrbUpload) {
            //Do this only for manufacturing operation
            this.doMrbUploadCreate(session, mrpObject, request.getSerialNumbers());
        }
        if(allOperationsComplete){
//            GBusinessUnit businessUnitObj = businessUnitDAO.getGBusinessUnit(request.getWorkOrderOperationStep().getBusinessUnit());
//            if(businessUnitObj.getActivateOutboundMfg().equals("T")){
//                createOutBoudRecordsForShopFloorWO(request);
//            }
//            GWorkOrders record = woStatusDAO.getWorkOrderStatusRecord( request.getWorkOrderOperationStep().getWorkOrder(), request.getWorkOrderOperationStep().getBusinessUnit() );
//            record.setWorkOrderStatus( "CLS" );
//            woStatusDAO.updateWorkOrderStatusRecord( record );
            response.setIsWorkOrderComplete(allOperationsComplete);
        }
        else{
            response.setIsWorkOrderComplete(allOperationsComplete);
        }
        if(!success){
            response.setMessage("NOT_SAVED");
        }
        return response;
    }
    
    public UpdateWorkOrderOperationStepsRequestDTO checkUpdateParentOperation(UpdateWorkOrderOperationStepsRequestDTO request, Session session) throws Exception {
        List<String> businessUnitList = session != null ? businessUnitService.getBusinessUnitList(session, userInfo.getBusinessUnit())
                : businessUnitService.getBusinessUnitList(userInfo.getBusinessUnit());
        List<WorkOrderOperationsResponseDTO> operationList = session != null ? workOrderDAO.getWorkOrderOperationsItems(session, request.getWorkOrder(), userInfo.getBusinessUnit(), businessUnitList,
                request.getAuditTrailRevision(), false, request.getStepOrder(), "F", null)
                : workOrderDAO.getWorkOrderOperationsItems( request.getWorkOrder(), userInfo.getBusinessUnit(), businessUnitList,
                request.getAuditTrailRevision(), false, request.getStepOrder(), "F", null);
        return checkUpdateParentOperation(request, session, businessUnitList, operationList);
    }

    public UpdateWorkOrderOperationStepsRequestDTO checkUpdateParentOperation(UpdateWorkOrderOperationStepsRequestDTO request, Session session, List<String> businessUnitList, 
                                                                              List<WorkOrderOperationsResponseDTO> operationList) throws Exception {
        operationList = getOpStepsSegmentBasedOnLaunchTypeAndHost(operationList, request.getStepOrder(), request.getStepOrderSub());

        boolean stepComplete = true;
        boolean parentOperation = false;
        UpdateWorkOrderOperationStepsRequestDTO parentOperationObject = new UpdateWorkOrderOperationStepsRequestDTO();
        long scrapQty = 0;
        for(WorkOrderOperationsResponseDTO op : operationList) {
            if(!op.getOperationStatus().equals("C") && !op.getLaunchExternalType().equals("P")
                    && !("Y".equals(op.getAltOperation()) && (op.getAlternateGrp() == null || allSubStepsInAlternateGroupComplete(op, operationList)))){
                stepComplete = false;
                scrapQty += op.getQtyScrap().longValue();
            } else if (!op.getOperationStatus().equals("C") && op.getLaunchExternalType().equals("P")) {
                BeanUtils.copyProperties(op, parentOperationObject, new String[]{ "GOperationHistPk" });
                parentOperation = true;
            } else {
                scrapQty += op.getQtyScrap().longValue();
            }
        }
        if(parentOperation ) {
            int idx = operationList.size() - 1;
            WorkOrderOperationsResponseDTO lastToBeProcessedStep = operationList.get(idx);
            boolean canProcessParentStep = true;
            while(request.getStepOrderSub() != lastToBeProcessedStep.getStepOrderSub()) {
                if("C".equals(lastToBeProcessedStep.getOperationStatus()) || lastToBeProcessedStep.getLaunchExternalType().equals("P")
                        || ("Y".equals(lastToBeProcessedStep.getAltOperation()) && (lastToBeProcessedStep.getAlternateGrp() == null || allSubStepsInAlternateGroupComplete(lastToBeProcessedStep, operationList)))) {
                    idx -= 1;
                    lastToBeProcessedStep = operationList.get(idx);
                } else {
                    canProcessParentStep = false;
                    break;
                }
            }
            if(canProcessParentStep) {
                // TWJ-5419 either need to use mfg qty or subtract scrap from wo qty.
                parentOperationObject.setMfgQty(request.getMfgQty());
                parentOperationObject.setDateCodeQuantity(request.getMfgQty());
                if(stepComplete) {
                    startParentOperation(parentOperationObject);
                    parentOperationObject.setOperationStatus("C");
                    GWorkOrderOperationSteps nextOpStep = checkAndGetOpStepForCallBoardIncrement(parentOperationObject.getWorkOrder(),
                            parentOperationObject.getBusinessUnit(),
                            parentOperationObject.getOperationCode(), parentOperationObject.getStepOrder(),
                            parentOperationObject.getStepOrderSub(), true, session);
                    dashboardService.decreaseCallBoardCount(parentOperationObject.getWorkOrder(),
                            parentOperationObject.getBusinessUnit(), parentOperationObject.getStepOrder(),
                            parentOperationObject.getStepOrderSub(), session);
                    if (!isNull(nextOpStep)) {
                        writeEmailRecordsForSfeOpSteps(nextOpStep, true, null, session);
                    }
                } else {
                    startParentOperation(parentOperationObject);
                    parentOperationObject.setOperationStatus("S");

                    GWorkOrderOperationSteps opStep = session != null ? workOrderDAO.getGWorkOrderOperationStep(request.getWorkOrder(), request.getOperationCode(),
                            String.valueOf(request.getStepOrder()), String.valueOf(request.getStepOrderSub()),request.getBusinessUnit(), "", session)
                            : workOrderDAO.getGWorkOrderOperationStep(request.getWorkOrder(), request.getOperationCode(),
                            String.valueOf(request.getStepOrder()), String.valueOf(request.getStepOrderSub()),request.getBusinessUnit(), "");
                    writeEmailRecordsForSfeOpSteps(opStep, false, null, session);
                }
                boolean success = workOrderDAO.updateMfgQtyForWOCompletion(parentOperationObject, session);

                if (success) {
                    if ("C".equals(parentOperationObject.getOperationStatus())) {
                        SFEToolUsageDTO sfeToolUsageDTO = new SFEToolUsageDTO();
                        copyProperties(parentOperationObject, sfeToolUsageDTO);
                        sfeToolUsageDTO.setOperation(parentOperationObject.getOperationCode());
                        this.saveToolUsageOnOperationStepCompletion(sfeToolUsageDTO);
                    }
                }
            }
        }
        return parentOperationObject;
    }

    public WoOperationStepCompletionQtyUpdateResponseDTO performCompletionWorkOrderUpdates(WoOperationStepCompletionQtyUpdateRequestDTO request) throws SQLException, Exception{
        WoOperationStepCompletionQtyUpdateResponseDTO response = new WoOperationStepCompletionQtyUpdateResponseDTO();

        List<String> businessUnitList = businessUnitService.getBusinessUnitList(userInfo.getBusinessUnit());
        WorkOrderOperationsListResponseDTO operationList = workOrderDAO.getWorkOrderOperationsList(request.getWorkOrderOperationStep().getWorkOrder(), userInfo.getBusinessUnit(), businessUnitList, request.getWorkOrderOperationStep().getAuditTrailRevision(), false);
        boolean allOperationsComplete = true;
        for(WorkOrderOperationsResponseDTO operation : operationList.getWorkOrderOperationsList()){
            if(!operation.getOperationStatus().equals("C")){
                if ("Y".equals(operation.getAltOperation()) && operation.getAlternateGrp() == null) {
                    //consider it as complete
                } else if ("Y".equals(operation.getAltOperation()) && operation.getAlternateGrp() != null && this.allSubStepsInAlternateGroupComplete(operation, operationList.getWorkOrderOperationsList())) {
                    //consider it as complete
                } else {
                    allOperationsComplete = false;
                    break;
                }
            }
        }
        if(allOperationsComplete || request.isForceClose()){
            GBusinessUnit businessUnitObj = businessUnitDAO.getGBusinessUnit(request.getWorkOrderOperationStep().getBusinessUnit());
            if(businessUnitObj.getActivateOutboundWoComp().equals("T")){
                createOutBoudRecordsForShopFloorWO(request);
            }
            GWorkOrders record = woStatusDAO.getWorkOrderStatusRecord( request.getWorkOrderOperationStep().getWorkOrder(), request.getWorkOrderOperationStep().getBusinessUnit() );
            record.setWorkOrderStatus( "CMP" );
            dashboardService.decreaseCallBoardCount(record.getWorkOrder(), record.getBusinessUnit());
            woStatusDAO.updateWorkOrderStatusRecord( record );
            response.setIsWorkOrderComplete(allOperationsComplete);
        }
        else{
            response.setIsWorkOrderComplete(allOperationsComplete);
        }
        return response;
    }

    public BaseDTO changeWorkOrderStatusToWIPIfRel(GetWorkOrderOperationStepsForMassUpdateRequestDTO request) throws SQLException, Exception{
        BaseDTO response = new BaseDTO();
        List<String> buList = businessUnitDAO.getBusinessUnitList(request.getBusinessUnit());
        GWorkOrders record = woStatusDAO.getWorkOrderStatusRecord( request.getWorkOrder(), buList);
        if(!isNull(record) && "REL".equals(record.getWorkOrderStatus())) {
            record.setWorkOrderStatus( "WIP" );
            woStatusDAO.updateWorkOrderStatusRecord( record );
        }
        return response;
    }

    public void doMrbUploadCreate(Session session, UpdateWorkOrderOperationStepsRequestDTO request, List<String> serialNums ) throws Exception {
        if (isNull(request)) {
            return;
        }
//        if ("T".equals(ncTypeHist.getActivateOutboundWorkflow())) {
            doMrbUpload(request, serialNums, session);
//        }
    }

    public void doMrbUpload(UpdateWorkOrderOperationStepsRequestDTO request, List<String> serialNums, Session session) throws Exception {
        GBusinessUnit gBusinessUnit = session != null ?
                businessUnitDAO.getGBusinessUnit(request.getBusinessUnit(), session)
                : businessUnitDAO.getGBusinessUnit(request.getBusinessUnit());

        if (isNull(gBusinessUnit)) {
            return;
        }
        String masterBusinessUnit = gBusinessUnit.getParentBu();
        boolean outboundActivated = (gBusinessUnit.getActivateOutboundMfg().equals("T") && !isNullorEmpty(request.getWorkOrder()));
        if (outboundActivated) {
            if(session != null) {
                shopFloorDAO.mrbUpload(session, request, masterBusinessUnit, serialNums, userInfo.getLoginId(), userDAO.getPersonnelId(userInfo.getLoginId()));
            } else {
                shopFloorDAO.mrbUpload(request, masterBusinessUnit, serialNums, userInfo.getLoginId(), userDAO.getPersonnelId(userInfo.getLoginId()));
            }
        }
    }

    private Long saveSnTransHistRecordForWo(SnTransHist snTransHistRecord, WoOperationStepCompletionQtyUpdateRequestDTO request, String serialNumber,
                                            SnTransHistParamsFromSfeDTO sfeParams, Session session) throws Exception{
        snTransHistRecord.setAccepted("F");
        snTransHistRecord.setAttachmentGrp(0L);
        snTransHistRecord.setBusinessUnit(userInfo.getBusinessUnit());
        snTransHistRecord.setComponent(null);
        snTransHistRecord.setCompvend(null);
        snTransHistRecord.setConcatenatedUid(request.getWorkOrderOperationStep().getConcatenatedUID());
        snTransHistRecord.setCustomPopRevision(new Long(0));
        snTransHistRecord.setDateCode(request.getWorkOrderOperationStep().getDateCode());
        snTransHistRecord.setMfgPercentageCmplt(request.getWorkOrderOperationStep().getMfgPercentageCmplt());
        if(!request.isSerializedWorkOrder()){
            snTransHistRecord.setDateCodeQuantity(request.getWorkOrderOperationStep().getDateCodeQuantity());
        }
        else{
            snTransHistRecord.setDateCodeQuantity(1L);
        }
        snTransHistRecord.setDateModified(dateUtils.getCurrentUTCDate());
        snTransHistRecord.setDateUidConfirmed(null);
        snTransHistRecord.setDefectnum("0");
        snTransHistRecord.setDefectPopupSn(0);
        snTransHistRecord.setDefectQty(new Long(0));
        snTransHistRecord.setDesignate(null);
        snTransHistRecord.setDpmCounted("");
        snTransHistRecord.setEssOccuranceNum(new Long(0));
        snTransHistRecord.setEssSessionSn(new Long(0));
        snTransHistRecord.setEssSetNumber(new Long(0));
        snTransHistRecord.setEssSetPosition(new Long(0));
        snTransHistRecord.setEssTestdate(null);
        snTransHistRecord.setFactoryCode(null);
        snTransHistRecord.setFailureGrouping(new Long(0));
        snTransHistRecord.setFailureParent(new Long(0));
        snTransHistRecord.setFailureSn(new Long(0));
        snTransHistRecord.setFromHost("F");
        snTransHistRecord.setHeatCode(request.getWorkOrderOperationStep().getHeatCode());
        snTransHistRecord.setHostLastImportDate(null);
        snTransHistRecord.setHostMrpType(null);
        snTransHistRecord.setHostOrganization(request.getWorkOrderOperationStep().getHostOrganization());
        snTransHistRecord.setInspectPartRevision(null);
        snTransHistRecord.setIsAttachmentRevised("F");
        snTransHistRecord.setIsTextRevised("F");
        snTransHistRecord.setLineQty(new Long(0));
        snTransHistRecord.setLocateCode("");
        snTransHistRecord.setLotCode(request.getWorkOrderOperationStep().getLotCode());
        snTransHistRecord.setNcnumber(null);
        snTransHistRecord.setNcsn(new Long(0));
        snTransHistRecord.setNcLetter(null);
        snTransHistRecord.setNextOperation(request.getNextWoOperationStep().getOperationCode());
        snTransHistRecord.setNextOperationStepOrder(request.getNextWoOperationStep().getStepOrder());
        snTransHistRecord.setNextOperationStepOrderSub(request.getNextWoOperationStep().getStepOrderSub());
        snTransHistRecord.setNextWorkCenter(request.getNextWoOperationStep().getWorkCenter());
        snTransHistRecord.setOpcodeRevision(request.getCurrentWoOperationStep().getOpcodeRevision());
        snTransHistRecord.setOpdatetime(dateUtils.getCurrentUTCDate());
        snTransHistRecord.setOperation(request.getCurrentWoOperationStep().getOperationCode());
        snTransHistRecord.setOperator(userInfo.getLoginId());
        snTransHistRecord.setOperresp(null);
        snTransHistRecord.setOpControlInspection(request.getCurrentWoOperationStep().getOpControlInspection());
        snTransHistRecord.setOpControlManufacturing(request.getCurrentWoOperationStep().getOpControlManufacturing());
        snTransHistRecord.setOpControlOsp(request.getCurrentWoOperationStep().getOpControlOsp());
        if(!isNull(request.getWorkOrderOperationStep().getOverrideAttachmentGrp())){
            snTransHistRecord.setOverrideAttachmentGrp(request.getWorkOrderOperationStep().getOverrideAttachmentGrp());
        }
        if(!isNullorEmpty(request.getWorkOrderOperationStep().getOverrideBy())){
            snTransHistRecord.setOverrideBy(request.getWorkOrderOperationStep().getOverrideBy());
        }
        if(!isNullorEmpty(request.getWorkOrderOperationStep().getOverrideComment())){
            snTransHistRecord.setOverrideMtsn(memoService.saveMemo(session,"G", request.getWorkOrderOperationStep().getBusinessUnit(), request.getWorkOrderOperationStep().getOverrideComment(), 0L));
        }
        snTransHistRecord.setPartNumber(request.getWorkOrderOperationStep().getPartNumber());
        snTransHistRecord.setPartRev(request.getWorkOrderOperationStep().getPartRevision());
        snTransHistRecord.setPrevWorkOrder(null);
        snTransHistRecord.setQueTimeHrs(new Long(0));
        snTransHistRecord.setRawUid(null);
        snTransHistRecord.setRetestInsp("F");
        snTransHistRecord.setRevision(1);
        snTransHistRecord.setReworkStep("F");
        snTransHistRecord.setRStatus("A");
        if(request.isSerializedWorkOrder()){
            snTransHistRecord.setSerialnum(serialNumber);
        }
        snTransHistRecord.setSiteCode("");
        snTransHistRecord.setSnsn(0);
        snTransHistRecord.setSnPopupType(null);
        snTransHistRecord.setStepOrder(request.getCurrentWoOperationStep().getStepOrder());
        snTransHistRecord.setStepOrderSub(request.getCurrentWoOperationStep().getStepOrderSub());
        snTransHistRecord.setStoredUid(request.getWorkOrderOperationStep().getStoredUID());
        snTransHistRecord.setTraceCode(request.getWorkOrderOperationStep().getTraceCode());
        snTransHistRecord.setTransHistMtsn(new Long(0));
        snTransHistRecord.setUidConfirmed("F");
        snTransHistRecord.setWhoModified(userInfo.getLoginId());
        snTransHistRecord.setWhoUidConfirmed(null);
        snTransHistRecord.setWorkCenter(request.getCurrentWoOperationStep().getWorkCenter());
        snTransHistRecord.setWorkOrder(request.getWorkOrderOperationStep().getWorkOrder());
        AcIdsBum acIdsBum = session != null ?
                accessControlDAO.getAcIdsBumByLoginIdAndBusinessUnit(session, userInfo.getLoginId(), request.getWorkOrderOperationStep().getBusinessUnit())
                : accessControlDAO.getAcIdsBumByLoginIdAndBusinessUnit(userInfo.getLoginId(), request.getWorkOrderOperationStep().getBusinessUnit());
        snTransHistRecord.setWorkShift(acIdsBum.getWorkShift());
        if(sfeParams != null) {
            snTransHistRecord.setBatchNumber(sfeParams.getBatchNumber());
            snTransHistRecord.setTransHistMtsn(sfeParams.getGroupNoteMtsn());
            snTransHistRecord.setAttachmentGrp(sfeParams.getGroupNoteAttachGrp());
        }
        if(session != null) {
            return snProcDAO.saveSnTransHist(snTransHistRecord, session);
        } else {
            return snProcDAO.saveSnTransHist(snTransHistRecord);
        }
    }

    public void updateSnTransToSpecificInstructionRelation(WoOperationStepCompletionQtyUpdateRequestDTO request, boolean ignoreTransHistRelation, Session session) throws Exception {
        List<String> buList = session != null
                ? businessUnitService.getBusinessUnitList(session, userInfo.getBusinessUnit() )
                : businessUnitService.getBusinessUnitList( userInfo.getBusinessUnit() );
        GWorkOrders gWorkOrders = session != null ?
                workOrderDAO.getGWorkOrder(session, request.getWorkOrderOperationStep().getWorkOrder(), buList)
                : workOrderDAO.getGWorkOrder(request.getWorkOrderOperationStep().getWorkOrder(), buList);
        updateSnTransToSpecificInstructionRelation(request, gWorkOrders, buList, false, ignoreTransHistRelation, true, session);
    }

    private void updateSnTransToSpecificInstructionRelation(WoOperationStepCompletionQtyUpdateRequestDTO request, GWorkOrders gWorkOrders, List<String> buList,
                                                            boolean isBeforeOperationCompletion, boolean ignoreSnTransHistRelation,
                                                            boolean isBeforeOperationStarted, Session session) throws Exception {
        SFEInstructionDataRequestDTO specInstReqest = new SFEInstructionDataRequestDTO(request.getCurrentWoOperationStep().getOperationCode(), request.getWorkOrderOperationStep().getPartNumber(), request.getWorkOrderOperationStep().getPartRevision(), request.getWorkOrderOperationStep().getWorkOrder(), request.getCurrentWoOperationStep().getStepOrder(), request.getCurrentWoOperationStep().getStepOrderSub(), request.getCurrentWoOperationStep().getBusinessUnit());
        //Get SnTransHist records
        specInstReqest.setBusinessUnit(request.getCurrentWoOperationStep().getBusinessUnit());
        List<SnTransHist> transHist = session != null ?
                shopFloorDAO.getSnIdentHist(session, specInstReqest, buList )
                : shopFloorDAO.getSnIdentHist(specInstReqest, buList);
        transHist = transHist.stream()
                .sorted((p1, p2)->p1.getSnsn() > p2.getSnsn() ? 1 : -1).collect(Collectors.toList());
        logger.trace("fetched sn trans hist " + transHist.size());
        List<SnSpecInstructions> instructions = new ArrayList<>();
        WorkOrderOperationsResponseDTO currentStep = request.getCurrentWoOperationStep();
        specInstReqest = new SFEInstructionDataRequestDTO();
        specInstReqest.setOperationCode(currentStep.getOperationCode());
        specInstReqest.setPartNumber(gWorkOrders.getPartNumber());
        specInstReqest.setPartRevision(gWorkOrders.getPartRevision());
        specInstReqest.setWorkOrder(currentStep.getWorkOrder());
        specInstReqest.setStepOrder(currentStep.getStepOrder());
        specInstReqest.setSubStepOrder(currentStep.getStepOrderSub());
        specInstReqest.setRouteCode(gWorkOrders.getTemplateRouteCodeUsed());
        specInstReqest.setRouteNumber(gWorkOrders.getTemplateRouteNumberUsed());
        specInstReqest.setBusinessUnit(currentStep.getBusinessUnit());
        specInstReqest.setPlanNumber(currentStep.getPlanNumber());
        specInstReqest.setPlanRevision(currentStep.getPlanRevision());
        specInstReqest.setIsFromSFEInstruction(true);
        specInstReqest.setCheckChangeEventNumber(false);
        specInstReqest.setIgnoreTransHistRelation(ignoreSnTransHistRelation);
        specInstReqest.setChangeEventNumber(gWorkOrders.getChangeEventNum());
        specInstReqest.setOpcodeRevision(currentStep.getOpcodeRevision());
        specInstReqest.setGOperationHistPk(currentStep.getGOperationHistPk());
        //Get all current active instructions
        instructions = getInstructionData(specInstReqest, gWorkOrders, transHist, isBeforeOperationCompletion, session, isBeforeOperationStarted).getInstructionsList(); // using the same endpoint of SFE instruction screen
//        instructions = shopFloorDAO.getSpecificInstructionsByWo( specInstReqest, buList );
//        if(instructions.isEmpty()){
//            instructions = shopFloorDAO.getSpecificInstructions( specInstReqest, buList );
//        }

//        if (!instructions.isEmpty() && !Long.valueOf(0L).equals(request.getPlanNumber()) && !Long.valueOf(0L).equals(request.getPlanRevision())) {
//            final List<SnSpecInstructionsExt> instructionsExt = shopFloorDAO.getSpecificInstructionExtByPlan(request.getPlanNumber(), request.getPlanRevision(), buList);
//            instructions = instructions.stream()
//                .filter(inst -> instructionsExt.stream().filter(ext -> ext.getSpecInstSn() == inst.getSpecInstSn() ).findFirst().isPresent())
//                .collect(Collectors.toList());
//        }
//        if (!instructions.isEmpty()) {
//            List<Long> specInstSnList = instructions.stream().map(SnSpecInstructions::getSpecInstSn).collect(Collectors.toList());
//            final List<SnSpecInstructionsExt> instructionsExt = shopFloorDAO.getSpecInstructionExtByInstSnAndPlan(gWorkOrders.getPlanNumber(), gWorkOrders.getPlanRevision(), specInstSnList, buList);
//            instructions = instructions.stream()
//            .filter(inst -> instructionsExt.stream().filter(ext -> (ext.getSpecInstSn() == inst.getSpecInstSn() && ext.getSpecInstRev() == inst.getSpecInstRev())).findFirst().isPresent())
//            .collect(Collectors.toList());
//        }
        //Save SnTransHist to Specific Instruction relation
        for(int i =0; i<instructions.size(); i++){
            for(int j =0; j<transHist.size(); j++){
                SnTransSpecInstRel snTransSpecInstRel = new SnTransSpecInstRel();
                snTransSpecInstRel.setSnsn(transHist.get(j).getSnsn());
                snTransSpecInstRel.setSnrev(transHist.get(j).getRevision());
                snTransSpecInstRel.setBusinessUnit(request.getWorkOrderOperationStep().getBusinessUnit());
                snTransSpecInstRel.setSpecInstSn(instructions.get(i).getSpecInstSn());
                snTransSpecInstRel.setSpecInstRev(instructions.get(i).getSpecInstRev());
                snTransSpecInstRel.setOrgGusinessUnit(instructions.get(i).getBusinessUnit());
                if(session != null) {
                    shopFloorDAO.saveSnTransSpecInst(session, snTransSpecInstRel);
                } else {
                    shopFloorDAO.saveSnTransSpecInst(snTransSpecInstRel);
                }
            }

        }
    }

    private void createOutBoudRecordsForShopFloorWO(WoOperationStepCompletionQtyUpdateRequestDTO request) throws Exception{
        GHostTrans ghostTransRecord =  new GHostTrans();
        ghostTransRecord.setModuleCode("WO");
        ghostTransRecord.setQaOrderNumber(request.getWorkOrderOperationStep().getWorkOrder());
        ghostTransRecord.setQtyAccepted(BigDecimal.ZERO);
        ghostTransRecord.setDateCompleted(dateUtils.getCurrentUTCDate());
        ghostTransRecord.setDateModified(dateUtils.getCurrentUTCDate());
        ghostTransRecord.setInspBy(userInfo.getLoginId());
        ghostTransRecord.setBusinessUnit(request.getWorkOrderOperationStep().getBusinessUnit());
        ghostTransRecord.setPartRevision(request.getWorkOrderOperationStep().getPartRevision());
        ghostTransRecord.setPartNumber(request.getWorkOrderOperationStep().getPartNumber());
        ghostTransRecord.setHostOrganization(request.getWorkOrderOperationStep().getHostOrganization());
        ghostTransRecord.setOperationCode(request.getCurrentWoOperationStep().getOperationCode());
        ghostTransRecord.setStepOrder(request.getCurrentWoOperationStep().getStepOrder());
        ghostTransRecord.setStepOrderSub(request.getCurrentWoOperationStep().getStepOrderSub());
        ghostTransRecord.setOpControlInspection(request.getCurrentWoOperationStep().getOpControlInspection());
        ghostTransRecord.setOpControlManufacturing(request.getCurrentWoOperationStep().getOpControlManufacturing());
        ghostTransRecord.setOpControlOsp(request.getCurrentWoOperationStep().getOpControlOsp());
        if (EnumTypes.MRP_TYPE.TIPQA.getValue().equals(request.getCurrentWoOperationStep().getHostMrpType())) {
            timeZoneConvertService.convertTimeZoneForGHostTrans(ghostTransRecord);
        }
        inspectionDAO.saveGHostTrans(ghostTransRecord);
    }

    private List<SFEToolUsageDTO> removeDuplicateToolFromList(List<SFEToolUsageDTO> toolList ) {
        List<SFEToolUsageDTO> uniqueToolList = new ArrayList<>();
        boolean unique = true;
        for(SFEToolUsageDTO tool: toolList){
            if(uniqueToolList.size() < 1){
                uniqueToolList.add(tool);
                continue;
            }
            for(int i=0; i< uniqueToolList.size(); i++){
                if(!tool.getToolNum().equals(uniqueToolList.get(i).getToolNum())){
                    unique = true;
                }else{
                    unique = false;
                    break;
                }
            }
            if(unique){
                uniqueToolList.add(tool);
            }
        }
        return uniqueToolList;
    }


    public SFEToolUsageResponseDTO getSFEToolUsage(SFEToolUsageRequestDTO request) throws Exception{
        if (isNull(request)){
            throw new IllegalArgumentException(objToString(request, SFEToolUsageRequestDTO.class));
        }
        SFEToolUsageResponseDTO response = new SFEToolUsageResponseDTO();
        response.setSfeToolUsage(sfeToolUsageDAO.getSFEToolUsage(request));

        //Remove duplicate from List
        List<SFEToolUsageDTO> toolList = this.removeDuplicateToolFromList(response.getSfeToolUsage());
        response.setSfeToolUsage(toolList);
        response.setRequiredToolsList(operationDAO.getOpCriteriaReqToolList(request.getOperationCode(), request.getOpcodeRevision(), request.getBusinessUnit()));
        return response;
    }

    public SFEToolUsageResponseDTO getSFEAssetUsageTool(SFEToolUsageRequestDTO request) throws Exception{
        if (isNull(request)){
            throw new IllegalArgumentException(objToString(request, SFEToolUsageRequestDTO.class));
        }
        SFEToolUsageResponseDTO response = new SFEToolUsageResponseDTO();
        response.setSfeToolUsage(sfeToolUsageDAO.getSFEAssetUsageTool(request));

        //Remove duplicate from List
        List<SFEToolUsageDTO> toolList = this.removeDuplicateToolFromList(response.getSfeToolUsage());
        response.setSfeToolUsage(toolList);
        response.setRequiredToolsList(operationDAO.getOpCriteriaReqToolList(request.getOperationCode(), request.getOpcodeRevision(), request.getBusinessUnit()));
        return response;
    }

    public SFEToolUsageSaveResponseDTO saveTool(SFEToolUsageDTO req) throws Exception{
        SFEToolUsageSaveResponseDTO resp = new SFEToolUsageSaveResponseDTO();
        RecordToolUsageRequestDTO recordToolUsageRequestDTO = new RecordToolUsageRequestDTO();

        BeanUtils.copyProperties(req, recordToolUsageRequestDTO);
        GtMaster toolRecord = updateToolUsageSN(recordToolUsageRequestDTO); // updateRelation GT_Master and GtPreventMaintenance
        if(toolRecord != null) {
            req.setToolNumDesc(toolRecord.getToolNumDesc());
            req.setToolFamily(toolRecord.getToolFamily());
        }
        resp.setSfeToolUsageDTO(req);  //return new values to caller.
        return resp;
    }

    public SFEToolUsageSaveResponseDTO saveSfeAssetUsageTool(SFEToolUsageDTO req) throws Exception {
        SFEToolUsageSaveResponseDTO resp = new SFEToolUsageSaveResponseDTO();
        SFEToolUsage sfeToolUsage = new SFEToolUsage();
        BeanUtils.copyProperties(req, sfeToolUsage);
        sfeToolUsage.setOperationCode(req.getOperation());
        sfeToolUsage.setWhoModified(req.getLoginid());
        sfeToolUsage.setDateModified(dateUtils.getCurrentSQLDate());
        sfeToolUsageDAO.saveSFEToolUsage(sfeToolUsage, true);
        GtMaster toolRecord = toolDAO.getGtMaster(req.getToolNum(), req.getBusinessUnit(), null, null);
        if (toolRecord == null && !isNullorEmpty(req.getUserBusinessUnit())) {
            toolRecord = toolDAO.getGtMaster(req.getToolNum(), req.getUserBusinessUnit(), null, null);
        }
        if (toolRecord != null) {
            req.setToolNumDesc(toolRecord.getToolNumDesc());
            req.setToolFamily(toolRecord.getToolFamily());
        }
        resp.setSfeToolUsageDTO(req);  //return new values to caller.
        return resp;
    }

    public void deleteSnTool(SFEToolUsageDTO req) throws Exception{
        List<GtMasterUsage> gtMasterUsageData = sfeToolUsageDAO.getGtMasterUsageData(req);
        sfeToolUsageDAO.deleteTool(gtMasterUsageData);
    }

    public void deleteTool(SFEToolUsageDTO req) throws Exception{
        GtMasterUsage gtMasterUsage = new GtMasterUsage();
        List<GtMasterUsage> gtMasterUsageData = sfeToolUsageDAO.getGtMasterUsageData(req);
        BeanUtils.copyProperties(req, gtMasterUsage);
        sfeToolUsageDAO.deleteTool(gtMasterUsageData);
    }

    public void deleteSFEAssetUsageTool(SFEToolUsageDTO req) throws Exception{
        List<SFEToolUsage> sfeToolUsageList = sfeToolUsageDAO.getSFEToolUsageData(req);
        shopFloorDAO.deleteObjectsUsingPkList(sfeToolUsageList, SFEToolUsage.class, "sfeToolUsagePk");
    }

    public void deleteSnToolList(SnToolUsageListDTO req) throws Exception {
        for (SFEToolUsageDTO sfeToolUsage : req.getSnToolUsageList()) {
            deleteSnTool(sfeToolUsage);
        }
    }

    public GtMaster updateToolUsageSN(RecordToolUsageRequestDTO req, Session session) throws Exception {
        return toolUsageService.update(ToolUpdateType.Tool, req, session);
    }


    public GtMaster updateToolUsageSN(RecordToolUsageRequestDTO req) throws Exception {
        if (isNull(req)) {
            throw new IllegalArgumentException(objToString(req, RecordToolUsageRequestDTO.class));
        }

        req.setModule("SN");
        req.setDateUsed(dateUtils.getCurrentUTCDate());
        Transaction tx = null;
        GtMaster toolRecord = new GtMaster();
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            toolRecord = toolUsageService.update(ToolUpdateType.Tool, req, session);
            tx.commit();
        } catch (Throwable e) {
            if(tx != null) {
                tx.rollback();
            }
            logger.error(e.getMessage());
            throw (e);
        } finally {
            if (session != null) {
                session.close();
            }
        }

        return toolRecord;
    }


    public RouteCodeTemplateAndOpenWOWaitingOperationRoutingRecordListResponseDTO getRouteCodeAndOpenWOWithWaitingRoutingRecords(OpenWOWaitingOperationRoutingRecordAndRouteCodeTemplateRequestDTO request){
        RouteCodeTemplateAndOpenWOWaitingOperationRoutingRecordListResponseDTO response = new RouteCodeTemplateAndOpenWOWaitingOperationRoutingRecordListResponseDTO();
        //If we are updating a Parent Operation we need to check all child routes and work orders which use that operation
        List<String> businessUnitList = businessUnitService.getChildParentBusinessUnitList(request.getBusinessUnit());
        List<OpenWOWaitingOperationRoutingRecordResponseDTO> openWOWaitingOperationRoutingList = workOrderOperationStepsDAO.getOpenWOWithWaitingRoutingRecords(request.getOperationCode(), businessUnitList);
        List<RouteCodeTemplateResponseDTO> routeCodeTemplateResponseList = workOrderOperationStepsDAO.getRoutingCodeTemplateRecordsList(request.getOperationCode(), businessUnitList);
        response.setOpenWOWaitingOperationRoutingList(openWOWaitingOperationRoutingList);
        response.setRouteCodeTemplateList(routeCodeTemplateResponseList);
        return response;
    }

    public RouteCodeTemplateListUpdateDTO updateRouteCodeTemplateList(RouteCodeTemplateListUpdateDTO request) throws SQLException{
        RouteCodeTemplateListUpdateDTO response = new RouteCodeTemplateListUpdateDTO();
        List<String> buList = businessUnitService.getBusinessUnitList(request.getOperationRecord().getBusinessUnit());
        // MUST use getOperationByRev to get the correct revision of the operation code
        GOperation operation = operationDAO.getOperationByRev(
                request.getOperationRecord().getOperationCode(),
                buList,
                request.getOperationRecord().getPlanNumber(),
                request.getOperationRecord().getPlanRevision(),
                request.getOperationRecord().getRevision());

        for(RouteCodeTemplateResponseDTO record : request.getRouteCodeTemplateList()){
            FindFormRouteCodeRequestDTO routeCodeRequest = new FindFormRouteCodeRequestDTO();
            routeCodeRequest.setRouteCode(record.getRouteCode());
            routeCodeRequest.setAuditTrailRevision(record.getAuditTrailRevision());
            routeCodeRequest.setRoutingNumber(record.getRouteNumber());
            routeCodeRequest.setBusinessUnit(record.getBusinessUnit());
            routeCodeRequest.setHostOrganization(record.getHostOrganization());
            if(record.getPlanNumber() != 0){
                routeCodeRequest.setPlanNumber(record.getPlanNumber());
            } else {
                routeCodeRequest.setPlanNumber(0L);
            }
            if(record.getAuditTrailRevision() != 0){
                routeCodeRequest.setAuditTrailRevision(record.getAuditTrailRevision());
            } else {
                routeCodeRequest.setAuditTrailRevision(0L);
            }
            if(record.getPlanRevision() != 0){
                routeCodeRequest.setPlanRevision(record.getPlanRevision());
            } else {
                routeCodeRequest.setPlanRevision(0L);
            }
            List<String> businessUnitList = new ArrayList<>();
            businessUnitList.add(record.getBusinessUnit());
            List<GRouteCode> gRouteCodes = routeCodeDAO.getRouteCodeList(routeCodeRequest, businessUnitList);
            if(gRouteCodes == null || gRouteCodes.isEmpty()) {
                logger.error("Route codes did not exist for the route code request : "+routeCodeRequest);
                continue;
            }
            GRouteCode gRouteCodeOld = gRouteCodes.get(0);
            GRouteCode gRouteCodeNew = new GRouteCode();
            BeanUtils.copyProperties(gRouteCodeOld, gRouteCodeNew);
            gRouteCodeOld.setRStatus("I");
            routeCodeDAO.saveOrUpdateRouteCode(gRouteCodeOld, false);
            gRouteCodeNew.setRStatus("A");
            gRouteCodeNew.setWhoModified(userInfo.getLoginId());
            gRouteCodeNew.setDateModified(dateUtils.getCurrentUTCDate());
            gRouteCodeNew.setAuditTrailRevision(gRouteCodeOld.getAuditTrailRevision() + 1);
            gRouteCodeNew.setGRouteCodePk(0);
            routeCodeDAO.saveOrUpdateRouteCode(gRouteCodeNew, true);


            List<GRouteOperationSteps> gRouteOperationStepsOldList =  workOrderOperationStepsDAO.getGRouteOperationStepsRecord(
                    gRouteCodeOld.getRouteCode(),
                    gRouteCodeOld.getRouteNumber(),
                    gRouteCodeOld.getAuditTrailRevision(),
                    gRouteCodeOld.getBusinessUnit(),
                    gRouteCodeOld.getHostOrganization(),
                    gRouteCodeOld.getPlanNumber(),
                    gRouteCodeOld.getPlanRevision(),
                    gRouteCodeOld.getRoutingRevision(),
                    gRouteCodeOld.getAlternate(),
                    gRouteCodeOld.getRoutingSequenceId());

            for(GRouteOperationSteps gRouteOperationStepsOld: gRouteOperationStepsOldList){
                GRouteOperationSteps gRouteOperationStepsNew = new GRouteOperationSteps();
                BeanUtils.copyProperties(gRouteOperationStepsOld, gRouteOperationStepsNew);
                gRouteOperationStepsNew.setGRouteOperationStepsPk(0);
                gRouteOperationStepsNew.setAuditTrailRevision(gRouteCodeNew.getAuditTrailRevision());
                if((record.getOperationCode() != null && record.getOperationCode().equals(gRouteOperationStepsNew.getOperationCode())) ||
                        (request.getOperationRecord() != null && request.getOperationRecord().getOperationCode() != null && request.getOperationRecord().getOperationCode().equals(gRouteOperationStepsNew.getOperationCode()))) {
                    gRouteOperationStepsNew.setOpControlManufacturing(request.getOperationRecord().getOpControlManufacturing());
                    gRouteOperationStepsNew.setOpControlInspection(request.getOperationRecord().getOpControlInspection());
                    gRouteOperationStepsNew.setOpControlOsp(request.getOperationRecord().getOpControlOsp());
                    gRouteOperationStepsNew.setReworkStep(request.getOperationRecord().getReworkStep());
                    gRouteOperationStepsNew.setLaunchExternalType(request.getOperationRecord().getLaunchExternalType());
                    gRouteOperationStepsNew.setOpcodeRevision(request.getOperationRecord().getRevision());
                    gRouteOperationStepsNew.setGOperationHistPk(operation.getGOperationHistPk());
                }
                /*logger.debug("Old route operation steps is : "+gRouteOperationStepsOld);
                logger.debug("NEW route operation steps is : "+gRouteOperationStepsNew);*/
                gRouteOperationStepsDAO.saveOrUpdateGRouteOperationSteps(gRouteOperationStepsNew, true);
            }
            record.setAuditTrailRevision(gRouteCodeNew.getAuditTrailRevision());
        }
        workOrderOperationStepsDAO.updateGRouteOperationStepsRecordsPerOperation(request);

        List<String> businessUnits = new ArrayList<>();
        //If we are updating a Parent Operation we need to check all child routes and work orders which use that operation
        businessUnits =  businessUnitService.getChildrenOrParentBusinessUnits(request.getOperationRecord().getBusinessUnit());
        List<RouteCodeTemplateResponseDTO> routeCodeTemplateResponseList = workOrderOperationStepsDAO.getRoutingCodeTemplateRecordsList(request.getOperationRecord().getOperationCode(), businessUnits);
        response.setRouteCodeTemplateList(routeCodeTemplateResponseList);
        return response;
    }

    public OpenWOWithWaitingOperationRoutingRecordsUpdateDTO updateOpenWOWithWaitingOperationRoutingRecords(OpenWOWithWaitingOperationRoutingRecordsUpdateDTO request) throws SQLException{
        OpenWOWithWaitingOperationRoutingRecordsUpdateDTO response = new OpenWOWithWaitingOperationRoutingRecordsUpdateDTO();

        // MUST use getOperationByRev to get the correct revision of the operation code
        List<String> buList = businessUnitService.getBusinessUnitList(request.getOperationRecord().getBusinessUnit());
        GOperation operation = operationDAO.getOperationByRev(
                request.getOperationRecord().getOperationCode(),
                buList,
                request.getOperationRecord().getPlanNumber(),
                request.getOperationRecord().getPlanRevision(),
                request.getOperationRecord().getRevision());

        for(OpenWOWaitingOperationRoutingRecordResponseDTO record : request.getOpenWOWaitingOperationRoutingList()){
            GWorkOrders workOrderRecord = workOrderDAO.getGWorkOrder(record.getWorkOrder(), record.getBusinessUnit());
            workOrderDAO.updateWORouteRev(workOrderRecord.getWorkOrder(), workOrderRecord.getAuditTrailRevision(),
                    workOrderRecord.getWorkOrderRevision(), workOrderRecord.getBusinessUnit());
            GWorkOrders gWO = workOrderDAO.getGWorkOrder(record.getWorkOrder(), record.getBusinessUnit());
            workOrderDAO.insertGWorkOrdersAudit(gWO);
            GWorkOrderOperationSteps gWorkOrderOperationStepsOld = workOrderOperationStepsDAO.getWOOperationStepsRecord(record.getWorkOrder(), record.getAuditTrailRevision(), record.getOperationCode(), record.getStepOrder(), record.getStepOrderSub(), record.getBusinessUnit());

            // Inactivate the old step to avoid duplicate key constraint violation
            gWorkOrderOperationStepsOld.setRStatus("I");
            workOrderOperationStepsDAO.saveOrUpdateWOOperationSteps(gWorkOrderOperationStepsOld, false);

            GWorkOrderOperationSteps gWorkOrderOperationStepsNew = new GWorkOrderOperationSteps();
            BeanUtils.copyProperties(gWorkOrderOperationStepsOld, gWorkOrderOperationStepsNew);
            //Operation Record was copying MBU business unit to LBU Operation Step
            BeanUtils.copyProperties(request.getOperationRecord(), gWorkOrderOperationStepsNew, new String[]{ "businessUnit" });
            gWorkOrderOperationStepsNew.setStepSn(0);
            gWorkOrderOperationStepsNew.setAuditTrailRevision(gWorkOrderOperationStepsOld.getAuditTrailRevision() +1);
            gWorkOrderOperationStepsNew.setOpcodeRevision(request.getOperationRecord().getRevision());
            gWorkOrderOperationStepsNew.setRStatus("A");
            gWorkOrderOperationStepsNew.setWhoModifiedStep(userInfo.getLoginId());
            gWorkOrderOperationStepsNew.setDateModifiedStep(dateUtils.getCurrentUTCDate());
            gWorkOrderOperationStepsNew.setMfgPercentageCmplt(0L);

            // Explicitly set GOperationHistPk to link to the updated operation code revision
            if(operation != null && operation.getGOperationHistPk() != null) {
                gWorkOrderOperationStepsNew.setGOperationHistPk(operation.getGOperationHistPk());
            }

            workOrderOperationStepsDAO.saveOrUpdateWOOperationSteps(gWorkOrderOperationStepsNew, true);
            if (isNullorEmpty(request.getOperationRecord().getInspectApprovalGrp()) && manufacturingPlanService.isInspectionOpStep(gWorkOrderOperationStepsNew.getLaunchExternalType())) {
                dashboardService.decreaseCallBoardCount(gWorkOrderOperationStepsNew.getWorkOrder(), gWorkOrderOperationStepsNew.getBusinessUnit(),
                        gWorkOrderOperationStepsNew.getStepOrder(), gWorkOrderOperationStepsNew.getStepOrderSub());
            }
        }
        List<String> businessUnits = new ArrayList<>();
        //If we are updating a Parent Operation we need to check all child routes and work orders which use that operation
        businessUnits =  businessUnitService.getChildrenOrParentBusinessUnits(request.getOperationRecord().getBusinessUnit());
        List<OpenWOWaitingOperationRoutingRecordResponseDTO> openWOWaitingOperationRoutingRecords = workOrderOperationStepsDAO.getOpenWOWithWaitingRoutingRecords(request.getOperationRecord().getOperationCode(), businessUnits);
        response.setOpenWOWaitingOperationRoutingList(openWOWaitingOperationRoutingRecords);
        return response;
    }

    public SnTransactionsResponseDTO getTransactionsHistory(SnTransactionsRequestDTO req){
        SnTransactionsResponseDTO response = new SnTransactionsResponseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        List<SnTransactionsDTO> transactionList = shopFloorDAO.getTransactionsHistory(businessUnitList, req.getBusinessUnit(), req.getPartNumber(), req.getStepOrder(), req.getSubStepOrder(), req.getWorkOrder());
        response.setSnTransHist(transactionList);
        return response;
    }

    public WorkOrderSnOperationsListResponseDTO getOpenSnOperations(WorkOrderSnOperationsListRequestDTO req){
        //need workORder, routeRev, businessUnit, serialNumList, operation, operationStep, operationSubStep
        WorkOrderSnOperationsListResponseDTO response = new WorkOrderSnOperationsListResponseDTO();
        List<String> serialNumList = req.getSerialNumList();

        List<String> businessUnitList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        List<SnTransHist> finishedOperations = gSerialAssignDAO.getMultSnOperationTransHist(serialNumList, req.getWorkOrder(), businessUnitList);
        List<WorkOrderOperationsResponseDTO> allOperations = workOrderDAO.getWorkOrderOperationsList(req.getWorkOrder(), req.getBusinessUnit(), businessUnitList, req.getAuditTrailRevision(), false).getWorkOrderOperationsList();

        List<WorkOrderOperationsResponseDTO> operationsToCheck = new ArrayList<WorkOrderOperationsResponseDTO>();

            //create a list of operations that are before the current operation. all we need to check. do not need to add ones that are completed ("C")
        for(WorkOrderOperationsResponseDTO operation : allOperations){
            if((operation.getStepOrder() < req.getStepOrder() || (operation.getStepOrder() == req.getStepOrder() && operation.getStepOrderSub() < req.getStepOrderSub()))
                 && !operation.getOperationStatus().equals("C")){
                operationsToCheck.add(operation);
            }
        }

        WorkOrderSnOperationsListResponseDTO snCheckDTO = new WorkOrderSnOperationsListResponseDTO();
        WorkOrderSnOperationsListResponseDTO snCompleteDTO = new WorkOrderSnOperationsListResponseDTO();
        WorkOrderSnOperationsListResponseDTO snNotCompleteDTO = new WorkOrderSnOperationsListResponseDTO();

        for(String serialNum : serialNumList){//for each serial number
            WorkOrderSnOperationsDTO checkSnOpList = new WorkOrderSnOperationsDTO();
            checkSnOpList.setSerialNum(serialNum);

            WorkOrderSnOperationsDTO completeSnOpList = new WorkOrderSnOperationsDTO();
            completeSnOpList.setSerialNum(serialNum);

            for(WorkOrderOperationsResponseDTO checkOperation : operationsToCheck){ //go through each operation that needs to be checked
                SnOperationsDTO temp = new SnOperationsDTO();//create operation for checkList
                temp.setIsNeedsOpControlInsp(checkOperation.getOpControlInspection().equals("T"));
                temp.setIsNeedsOpControlMfg(checkOperation.getOpControlManufacturing().equals("T"));
                temp.setOperationCode(checkOperation.getOperationCode());
                temp.setStepOrder(checkOperation.getStepOrder());
                temp.setStepOrderSub(checkOperation.getStepOrderSub());
                checkSnOpList.getOperationList().add(temp);

                for(SnTransHist transaction : finishedOperations){
                    if(transaction.getSerialnum().compareTo(serialNum)== 0 &&
                            transaction.getWorkOrder().compareTo(checkOperation.getWorkOrder()) == 0 &&
                            transaction.getStepOrder() == checkOperation.getStepOrder() &&
                            transaction.getStepOrderSub() == checkOperation.getStepOrderSub() &&
                            transaction.getDefectQty() == 0){
                        //for(SnOperations transactionRecorded)  add check if it was already added to the list, and updateRelation the "control flags"
                        SnOperationsDTO completeTemp = new SnOperationsDTO(); //create operation for complete List
                        completeTemp.setOperationCode(transaction.getOperation());
                        completeTemp.setStepOrder(transaction.getStepOrder());
                        completeTemp.setStepOrderSub(transaction.getStepOrderSub());
                        completeTemp.setOpControlInspection(transaction.getOpControlInspection());
                        completeTemp.setOpControlManufacturing(transaction.getOpControlManufacturing());
                        completeSnOpList.getOperationList().add(completeTemp);
                    }
                }
            }
            snCompleteDTO.getSnOperationList().add(completeSnOpList);
            snCheckDTO.getSnOperationList().add(checkSnOpList);
        }
        String checkSerialNum;
        for(WorkOrderSnOperationsDTO snOpListResponse : snCheckDTO.getSnOperationList()){//for each serial number
            checkSerialNum = snOpListResponse.getSerialNum();
            WorkOrderSnOperationsDTO notCompleteSnOpList = new WorkOrderSnOperationsDTO();
            notCompleteSnOpList.setSerialNum(checkSerialNum);

            for(SnOperationsDTO checkOperation : snOpListResponse.getOperationList()){//for each operation in the checklist
                //each operation has a "isNeedsOpControlInsp" and "isNeedsOpControlMfg"

                for(WorkOrderSnOperationsDTO completeSnOpListResponse : snCompleteDTO.getSnOperationList()){//check the completed list
                    boolean isNotComplete = true;
                    if(completeSnOpListResponse.getSerialNum().compareTo(checkSerialNum) == 0){
                        isNotComplete = true;
                        //check for completed operations that match the current checked operation
                        for(SnOperationsDTO completeOperation : completeSnOpListResponse.getOperationList()){
                            if(checkOperation.getOperationCode().compareTo(completeOperation.getOperationCode()) == 0
                                    && checkOperation.getStepOrder() == completeOperation.getStepOrder()
                                    && checkOperation.getStepOrderSub() == completeOperation.getStepOrderSub()){
                                isNotComplete = false;
                                if(completeOperation.getOpControlInspection().equals("T")){
                                    checkOperation.setOpControlInspection("T");
                                }
                                if(completeOperation.getOpControlManufacturing().equals("T")){
                                    checkOperation.setOpControlManufacturing("T");
                                }
                            }
                        }
                        if(isNotComplete){//if there was no completed operation, add the check Operation to the list
                            boolean onNotCompleteList = false;
                            for(SnOperationsDTO notCompleteOperation : notCompleteSnOpList.getOperationList()){
                                if(checkOperation.getOperationCode().compareTo(notCompleteOperation.getOperationCode()) == 0
                                    && checkOperation.getStepOrder() == notCompleteOperation.getStepOrder()
                                    && checkOperation.getStepOrderSub() == notCompleteOperation.getStepOrderSub()){
                                    onNotCompleteList = true;
                                }
                            }
                            if(!onNotCompleteList){
                                notCompleteSnOpList.getOperationList().add(checkOperation); //because the checkOperations are included by Reference, do not need multiples to change the "Insp and mfg flags" in the list.
                            }
                        }
                    }
                }
            }
            snNotCompleteDTO.getSnOperationList().add(notCompleteSnOpList);
        }
        response = snNotCompleteDTO;
        return response;
    }

    public SFEClockOnValidationsResponseDTO clockOnValidation(SFEClockOnValidationsRequestDTO req){
        SFEClockOnValidationsResponseDTO response = new SFEClockOnValidationsResponseDTO();

        List<String> businessUnitList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());

        List<String> openNcList = new ArrayList<>();
        List<String> ncSerials = nonconformanceListDAO.getNonconformanceSerialList( businessUnitList, req.getWorkOrder(),req.getOperation(), req.getStepOrder(), req.getSubStepOrder(), req.getNextOperation(), req.getNextStepOrder(), req.getNextStepOrderSub() );
        for ( String serial : req.getSerialNumbers() ) {
            if ( ncSerials.contains( serial ) ) {
                openNcList.add( serial );
            }
        }
        response.setOpenNcList(openNcList);

        List<WoOpStepResultDTO> woOpStepRelList = new ArrayList<>();
        GWorkOrders workOrderObj = workOrderDAO.getGWorkOrder(req.getWorkOrder(), businessUnitList);
//        boolean isPriorOperationIncomplete = true;
//        Set<String> compPriorSerial = new HashSet<>();
        List<OperationCodeFailedDTO> failedOpList = new ArrayList<>();
        if(!isNull(workOrderObj)) {
            woOpStepRelList = workOrderDAO.getWorkOrderOpStepRelationWithOperationPlan(req.getWorkOrder(), req.getBusinessUnit(), businessUnitList, workOrderObj.getAuditTrailRevision());
            List<SnTransCurrAudit> getSnTransCurrHistory = shopFloorDAO.getSnTransCurrHistory(req.getBusinessUnit(), req.getSerialNumbers(), req.getWorkOrder());

            WoOpStepResultDTO selectedWorkOrderOperationStep = woOpStepRelList.stream()
                    .filter(operationStep -> operationStep.getOperationCode().equals(req.getOperation()) && operationStep.getStepOrder() == req.getStepOrder() && operationStep.getStepOrderSub() == req.getSubStepOrder())
                    .findFirst()
                    .orElse(null);
            boolean isPreventProcessingIfPriorOperationIncomplete = selectedWorkOrderOperationStep != null && "T".equals(selectedWorkOrderOperationStep.getPreventIfPriorIncomplete());

            for (int i =0; i< woOpStepRelList.size(); i++) {
                //We only care about previous operations
                if(woOpStepRelList.get(i).getOperationCode().equals(req.getOperation()) && woOpStepRelList.get(i).getStepOrder() == req.getStepOrder() && woOpStepRelList.get(i).getStepOrderSub() == req.getSubStepOrder()) {
                    break;
                }
                List<SerialNumberListDTO> serialNumberList = new ArrayList<>();
                //We only need to validate completing serials
                for (int k =0; k< req.getSerialNumbers().size(); k++) {
                    boolean isPriorOperationCompleteForSerial = false;
                    //Use SnTransCurrAudit (not SnTransCurr) because we want to see all operation performed on a serial
                    for (int j =0; j< getSnTransCurrHistory.size(); j++) {
                        //Work Order can have same operation multiple time with different step order and/or sub step order. Hnece compare all three for each serial
                        if(getSnTransCurrHistory.get(j).getSerialnum().equals(req.getSerialNumbers().get(k)) && getSnTransCurrHistory.get(j).getLastOperation().equals(woOpStepRelList.get(i).getOperationCode()) && Objects.equals(getSnTransCurrHistory.get(j).getStepOrder(), woOpStepRelList.get(i).getStepOrder()) && Objects.equals(getSnTransCurrHistory.get(j).getStepOrderSub(), woOpStepRelList.get(i).getStepOrderSub())) {
                            isPriorOperationCompleteForSerial = true;
                        }
                        //If atleast one prior operation is incomplete for a serial then exit
                        if(isPriorOperationCompleteForSerial) {
                            break;
                        }
                    }
                    //Capture the incomplete operation for a serial
                    if(!isPriorOperationCompleteForSerial && isPreventProcessingIfPriorOperationIncomplete && isIncompletePriorStepOrder(woOpStepRelList.get(i), woOpStepRelList)
                            && !isSameAlternateGroup(selectedWorkOrderOperationStep, woOpStepRelList.get(i))) {
                        SerialNumberListDTO serialNumberListDTO = new SerialNumberListDTO(req.getSerialNumbers().get(k));
                        serialNumberList.add(serialNumberListDTO);
//                        compPriorSerial.add(woOpStepRelList.get(i).getOperationCode());
//                        isPriorOperationIncomplete = false;
//                        break;
                    }
                }
                if(!serialNumberList.isEmpty()){
                    WoOpStepResultDTO tempObj = woOpStepRelList.get(i);
                    GOperation gOpCode = operationDAO.getOperationByHist(tempObj.getGOperationHistPk());
                    OperationCodeFailedDTO operationCodeFailedRec = new OperationCodeFailedDTO();
                    operationCodeFailedRec.setOperationCode(woOpStepRelList.get(i).getOperationCode());
                    operationCodeFailedRec.setOperationCodeDesc((gOpCode != null) ? gOpCode.getOperationDesc(): null);
                    operationCodeFailedRec.setStepOrder(woOpStepRelList.get(i).getStepOrder());
                    operationCodeFailedRec.setStepOrderDesc(woOpStepRelList.get(i).getStepOrderDesc());
                    operationCodeFailedRec.setSerialList(serialNumberList);
                    operationCodeFailedRec.setStepOrderSub(woOpStepRelList.get(i).getStepOrderSub());
                    failedOpList.add(operationCodeFailedRec);
                }
                //Since we started from first operation, we can exit right away if we find incomplete operation for any serial number
//                if(!isPriorOperationIncomplete) {
//                    break;
//                }
            }
        }

        List<OperationCodeFailedDTO> filteredFailedOpList = new ArrayList<>();
        for (OperationCodeFailedDTO failOp : failedOpList) {
            WoOpStepResultDTO currentOpStep = null;
            for (WoOpStepResultDTO op : woOpStepRelList) {
                if (op.getStepOrder() == failOp.getStepOrder() && op.getStepOrderSub() == failOp.getStepOrderSub()) {
                    currentOpStep = op;
                    break;
                }
            }
            if (isNull(currentOpStep.getAlternateGrp()) || ("C".equals(currentOpStep.getOperationStatus()) || "S".equals(currentOpStep.getOperationStatus()))) {
                filteredFailedOpList.add(failOp);
                continue;
            }
            boolean similarAlternateGroupAlreadyStartedOrCompleted = false;
            for (WoOpStepResultDTO op : woOpStepRelList) {
                if (isSameAlternateGroup(currentOpStep, op) && ("C".equals(op.getOperationStatus()) || "S".equals(op.getOperationStatus()))) {
                    similarAlternateGroupAlreadyStartedOrCompleted = true;
                    break;
                }
            }
            if (!similarAlternateGroupAlreadyStartedOrCompleted) {
                filteredFailedOpList.add(failOp);
            }
        }
        response.setFailedOpList(filteredFailedOpList);

//        response.setCompPriorSerial(compPriorSerial);
        return response;
    }

    private boolean isSameAlternateGroup(WoOpStepResultDTO woOpStepResult1, WoOpStepResultDTO woOpStepResult2) {
        if(woOpStepResult1 == null || woOpStepResult2 == null) {
            return false;
        }

        return woOpStepResult1.getAlternateGrp() != null && woOpStepResult1.getAlternateGrp().equals(woOpStepResult2.getAlternateGrp()) && woOpStepResult1.getStepOrder() != woOpStepResult2.getStepOrder();
    }

    private Boolean isIncompletePriorStepOrder(WoOpStepResultDTO woOpStep, List<WoOpStepResultDTO> woOpStepRelList) {
        return (!isAlternateGroupComplete(woOpStep, woOpStepRelList) && (!"C".equals(woOpStep.getOperationStatus())
                    && !"P".equals(woOpStep.getLaunchExternalType()))
                        && !("Y".equals(woOpStep.getAltOperation()) && isNull(woOpStep.getAlternateGrp())));
    }

    private boolean isAlternateGroupComplete(WoOpStepResultDTO woOpStep, List<WoOpStepResultDTO> woOpStepRelList) {
        Long alternateGroup = woOpStep.getAlternateGrp();
        if(alternateGroup == null) {
            return false;
        }
        boolean isComplete = false;
        for(WoOpStepResultDTO woOpStepResult : woOpStepRelList) {
            if(alternateGroup.equals(woOpStepResult.getAlternateGrp()) && "C".equals(woOpStepResult.getOperationStatus())
                && woOpStep.getStepOrder() != woOpStepResult.getStepOrder()) {
                isComplete = true;
                break;
            }
        }
        return isComplete;
    }

    //Need to verify that all steps of alternate group is complete (not just one)
    public boolean allSubStepsInAlternateGroupComplete(WorkOrderOperationsResponseDTO woOpStep, List<WorkOrderOperationsResponseDTO> woOpStepRelList) {
        Long alternateGroup = woOpStep.getAlternateGrp();
        if(alternateGroup == null) {
            return false;
        }
        boolean isComplete = false;
        Map<Long, Boolean> stepByCompletionStatus = new HashMap<>();
        for(WorkOrderOperationsResponseDTO woOpStepResult : woOpStepRelList) {
            if(alternateGroup.equals(woOpStepResult.getAlternateGrp()) && woOpStep.getStepOrder() != woOpStepResult.getStepOrder()
                    && stepByCompletionStatus.get(woOpStepResult.getStepOrder()) == null) {
                stepByCompletionStatus.put(woOpStepResult.getStepOrder(), true);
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

    public SerialListResponseDTO getNotWitnessedAssignedSNForOperation(SFEWitnessTransRequestDTO req){
        SerialListResponseDTO response = new SerialListResponseDTO();
        List<String> allNotWitnessed = getNotWitnessedSNForOperation(req).getSerialList();
        List<String> notWitnessedAssignedList = new ArrayList<String>();
        List<String> assignedSerials = req.getSerialNums();
        for(String assigned : assignedSerials){
            boolean notWit = false;
            for(String notWitnessed : allNotWitnessed){
                if(assigned.equals(notWitnessed)){
                 notWit = true;
                 break;
                }
            }
            if(notWit){
                notWitnessedAssignedList.add(assigned);
            }
        }
        response.setSerialList(notWitnessedAssignedList);
        return response;
    }

    public SerialListResponseDTO getNotWitnessedSNForOperation(SFEWitnessTransRequestDTO req){
        SerialListResponseDTO response = new SerialListResponseDTO();
        List<GSerialAssign> workOrderAssignedList = gSerialAssignDAO.getGSerialAssignRecords(req.getWorkOrder(), req.getBusinessUnit());
        List<String> snList = shopFloorDAO.getWitnessedSNForOperation(req.getWorkOrder(), req.getBusinessUnit(), req.getOperationCode(), req.getStepOrder(), req.getStepOrderSub());
        List<String> notWitnessedList = new ArrayList<String>();
        for(GSerialAssign item : workOrderAssignedList){
            boolean notwit = true;
            String itemSn = item.getSerialnum();
            for(String serialNum : snList){
                if(serialNum.equals(itemSn)){
                    notwit = false;
                    break;
                }
            }
            if(notwit){
                notWitnessedList.add(itemSn);
            }
        }
        response.setSerialList(notWitnessedList);
        return response;
    }

    public WitnessCompletionResponseDTO saveSfeWitnessTrans(SFEWitnessTransSaveRequestDTO req) throws Exception{
        long memoSave = memoService.saveMemo("G", req.getBusinessUnit(), req.getWitnessComments(), null);
        req.setWitnessCommentMtsn(memoSave);
        WitnessCompletionResponseDTO response = new WitnessCompletionResponseDTO();
        response.setSuccess(shopFloorDAO.saveWitnessTrans(req));
        changeOperationStatusToStarted(req, response);
        return response;
    }

    public void changeOperationStatusToStarted(SFEWitnessTransSaveRequestDTO request, WitnessCompletionResponseDTO response) throws Exception {
        UpdateWorkOrderOperationStepsRequestDTO stepRec = new UpdateWorkOrderOperationStepsRequestDTO();
        PropertyHelper.copyProperties(request, stepRec);
        response.setOperationStatusChanged(false);
        if ("W".equals(stepRec.getOperationStatus()) || "A".equals(stepRec.getOperationStatus())) {
            boolean isSuccess = startWorkOrderOperation(stepRec);
            if (isSuccess) {
                response.setOperationStatusChanged(isSuccess);
                response.setChangedOperationStatus(stepRec.getOperationStatus());
                // Load information for sending sfe witness/inspection email
                GWorkOrderOperationSteps opStep = workOrderDAO.getGWorkOrderOperationStep(request.getWorkOrder(), request.getOperationCode(),
                        String.valueOf(request.getStepOrder()), String.valueOf(request.getStepOrderSub()),request.getBusinessUnit(), "");
                writeEmailRecordsForSfeOpSteps(opStep, false, null);
            }
        }
    }

    public SFEWitnessTransResponseDTO getWitnessOpTransListForWitnessWithLoginIdDetails(SFEWitnessTransRequestDTO req){
        SFEWitnessTransResponseDTO response = new SFEWitnessTransResponseDTO();
        List<SfeWitnessTrans> hasWitnessedList = shopFloorDAO.getWitnessOpStepTransListWithLoginIdDetails(req.getWorkOrder(), req.getBusinessUnit(), req.getOperationCode(), req.getStepOrder(), req.getStepOrderSub());
        response.setHasWitnessedList(hasWitnessedList);
        return response;
    }

    public SFEWitnessTransResponseDTO getWitnessOpTransListForWitness(SFEWitnessTransRequestDTO req){
        SFEWitnessTransResponseDTO response = new SFEWitnessTransResponseDTO();
        List<SfeWitnessTrans> notWitnessedList = new ArrayList<SfeWitnessTrans>();
        List<SfeWitnessTrans> hasWitnessedList= new ArrayList<SfeWitnessTrans>();
        List<SfeWitnessTrans> fullTransList = shopFloorDAO.getWitnessOpStepTransListForWitness(req.getWorkOrder(), req.getBusinessUnit(), req.getOperationCode(), req.getStepOrder(), req.getStepOrderSub(), req.getSerialNums(), req.getWitnessId());

        //notWitnessed list is for any witness transactions that were cancelled.
        for(SfeWitnessTrans trans : fullTransList){
            if(trans.getRStatus().equals("A")){
                hasWitnessedList.add(trans);
            }else{
                notWitnessedList.add(trans);
            }
        }

        List<SfeWitnessTrans> tempList = new ArrayList<SfeWitnessTrans>();
        boolean hasWitnessed;
        //if there were any "cancelled" witness transactions, but the witness created a current transaction
        //remove from the non-witnessed list.
        for(SfeWitnessTrans nonWit : notWitnessedList){
            hasWitnessed = false;
            for(SfeWitnessTrans hasWit : hasWitnessedList){
                if(nonWit.getSerialNum().equals(hasWit.getSerialNum())){
                    hasWitnessed = true;
                }
            }
            if(!hasWitnessed){
                tempList.add(nonWit);
            }
        }
        notWitnessedList = tempList;

        tempList = new ArrayList<SfeWitnessTrans>();
        //remove duplicate ("I") transactions in the not-witnessed List
        boolean mostCurrent;
        for(SfeWitnessTrans nonTrans : notWitnessedList){
            mostCurrent = true;
            for(SfeWitnessTrans compareTrans : notWitnessedList){
                if(nonTrans.getSerialNum().equals(compareTrans.getSerialNum()) && !nonTrans.getDateWitnessed().after(compareTrans.getDateWitnessed())
                        && !nonTrans.getDateWitnessed().equals(compareTrans.getDateWitnessed())){//if the trans is not later, and the trans is not equal to the compare. set to false
                    mostCurrent = false;
                    break;
                }
            }
            if(mostCurrent){
                tempList.add(nonTrans);
            }
        }

        notWitnessedList = tempList;

        response.setCancelledWitnessedList(notWitnessedList);
        response.setHasWitnessedList(hasWitnessedList);
        return response;
    }
    public SFEWitnessTransResponseDTO getActiveSfeOpWitnessTrans (SFEWitnessTransRequestDTO req){
        SFEWitnessTransResponseDTO response = new SFEWitnessTransResponseDTO();
        List<SfeWitnessTrans> hasWitnessedList = shopFloorDAO.getOpStepWitnessTransList(req.getWorkOrder(), req.getBusinessUnit(), req.getOperationCode(), req.getStepOrder(), req.getStepOrderSub());
        response.setHasWitnessedList(hasWitnessedList);

        return response;
    }
    public SuccessDTO checkOpWitnessedComplete (SFEWitnessTransRequestDTO req){
        SuccessDTO response = new SuccessDTO();
        Long fullQuantity = req.getQuantity();
        Long witnessQuantity = 0L;
        List<SfeWitnessTrans> hasWitnessedList = shopFloorDAO.getOpStepWitnessTransList(req.getWorkOrder(), req.getBusinessUnit(), req.getOperationCode(), req.getStepOrder(), req.getStepOrderSub());
        for(SfeWitnessTrans item : hasWitnessedList){
            witnessQuantity += item.getQuantity().longValue();
        }
        boolean success = (witnessQuantity.compareTo(fullQuantity) >= 0);
        response.setSuccess(success);

        return response;
    }

    public WorkInstructionListResponseDTO getWorkInstructionList(WorkInstructionListRequestDTO req) {
        return getWorkInstructionList(req, new HashSet<>());
    }

    private List<SnSpecInstructions> filterInstructionList(List<SnSpecInstructions> instructionList, Set<String> skipInstructionSnAndBu) {
        List<SnSpecInstructions> filteredList = new ArrayList<>();
        for(SnSpecInstructions inst: instructionList) {
            if(!skipInstructionSnAndBu.contains(WorkOrderService.getInstructionKey(inst))) {
                filteredList.add(inst);
            }
        }
        return filteredList;
    }

    public WorkInstructionListResponseDTO getWorkInstructionList(WorkInstructionListRequestDTO req, Set<String> skipInstructionSnAndBu){
       WorkInstructionListResponseDTO response = new WorkInstructionListResponseDTO();
        SFEInstructionDataRequestDTO instructionReq = new SFEInstructionDataRequestDTO();
        BeanUtils.copyProperties(req, instructionReq);
        instructionReq.setSubStepOrder(req.getStepOrderSub());
        SnSetupDTO snSetup = snSetUpDAO.getSnSetup(userInfo.getBusinessUnit());
       List<String> businessUnitList = businessUnitService.getBusinessUnitList( req.getBusinessUnit() );
       List<SnSpecInstructions> instructionList = shopFloorDAO.getWorkinstructionList(req.getOperationCode(),
               req.getPartNumber(), req.getPartRevision(), req.getWorkOrder(), req.getStepOrder(), req.getStepOrderSub(),
               businessUnitList, req.getRouteCode(), req.getRouteNumber(), snSetup.getSubstPartNumber(),
               snSetup.getSubstPartRevSpecInst(), snSetup.getSubstWorkOrder());
       instructionList = filterInstructionList(instructionList, skipInstructionSnAndBu);
       if(instructionList.isEmpty() || req.isManageByRoute()){
            instructionList = shopFloorDAO.getWorkinstructionListWithWoNA(req.getOperationCode(),
                    req.getPartNumber(), req.getPartRevision(),
                    req.getWorkOrder(), req.getStepOrder(),
                    req.getStepOrderSub(), businessUnitList,
                    req.getRouteCode(), req.getRouteNumber(),
                    snSetup.getSubstPartNumber(), snSetup.getSubstPartRevSpecInst(),
                    snSetup.getSubstWorkOrder());
           instructionList = filterInstructionList(instructionList, skipInstructionSnAndBu);
           if(instructionList.isEmpty() && !req.isManageByRoute()) {
               instructionList = shopFloorDAO.getSpecificInstructions( instructionReq, businessUnitList, snSetup );
               instructionList = filterInstructionList(instructionList, skipInstructionSnAndBu);
           }
       }

        GOperation operationCode = null;

       if (req.getGOperationHistPk() != null && req.getGOperationHistPk() != 0) {
           operationCode = operationDAO.getOperationByHist(req.getGOperationHistPk());
       } else if (req.getOpcodeRevision() != null) {
            // should fetch for operaitonHistPk of step
            operationCode = operationDAO.getOperationCodeForStep(req.getOperationCode(), businessUnitList, req.getPlanNumber(), req.getPlanRevision(), req.getOpcodeRevision());
        }

        if (!instructionList.isEmpty()) {
            GWorkOrders workOrder = workOrderDAO.getGWorkOrder(req.getWorkOrder(), businessUnitList);
            List<SnSpecInstructions> filteredSnSpecInstructions = new ArrayList<>();
            boolean queriedForWorkOrderPlanNumber = false;
            if(workOrder != null && workOrder.getPlanNumber() > 0 && req.getPlanNumber() == 0) {
                filteredSnSpecInstructions = filterSpecInstByPlan(workOrder.getPlanNumber(), workOrder.getPlanRevision(), operationCode, instructionList, businessUnitList);
                queriedForWorkOrderPlanNumber = true;
            }
            if (filteredSnSpecInstructions.isEmpty()) {
                filteredSnSpecInstructions = filterSpecInstByPlan(req.getPlanNumber(), req.getPlanRevision(), operationCode, instructionList, businessUnitList);
            }
            if (!isNull(workOrder) && filteredSnSpecInstructions.isEmpty() && !queriedForWorkOrderPlanNumber) {
                filteredSnSpecInstructions = filterSpecInstByPlan(workOrder.getPlanNumber(), workOrder.getPlanRevision(), operationCode, instructionList, businessUnitList);
            }
            instructionList = filteredSnSpecInstructions;
        }

       response.setSpecInstructionList(instructionList);
       return response;
   }

   public SuccessDTO deleteSpecificInstructionData(DeleteSpecificInstructionRequestDTO req) throws Throwable {
       SuccessDTO response = new SuccessDTO();
       SnSpecInstructions instructions = req.getSpecInstructions();
       long previousSpecInstRev = instructions.getSpecInstRev();
       long previousSpecInstPk = instructions.getSnSpecInstructionsPk();
       instructions.setRStatus("I");
       SaveSpecificInstructionRequestDTO saveReq = new SaveSpecificInstructionRequestDTO();
       saveReq.setSnSpecificInstruction(instructions);
       saveReq.setIsSpecificInstructionDetailUpdated(true);
       saveReq.setIsFromManufacturingPlan(false);
       saveReq.setIsSpecificInstructionCommentUpdated(false);
       SaveSpecificInstructionResponseDTO saveResponse = saveOrUpdateSpecificInstruction(saveReq, req.getTransactionDate());
       SnSpecInstructions specInstruction = saveResponse.getSnSpecificInstruction();
       updateDataSegmentsOnModuleRecordUpdate(specInstruction.getSnSpecInstructionsPk(), specInstruction.getSpecInstRev(),
               "SNS", "specificInstructions", previousSpecInstPk, previousSpecInstRev, req.getTransactionDate());
       return response;
   }

   public CustomElementActivationResponseDTO updateDataSegmentsOnModuleRecordUpdate(long moduleFk, long moduleRev,
                                                                                    String moduleName, String screenName,
                                                                                    long previousModuleFk,
                                                                                    long previousModuleRev, Date transactionDate) throws Throwable {
       CustomElementActivationResponseDTO response = customDataCaptureService.updateRecordsToElementsRelation(prepareRecordsToElementRelUpdateReq(moduleFk, moduleRev, moduleName, screenName, previousModuleFk, previousModuleRev, transactionDate));
       return response;
   }

   public EnableCustomDataCaptureRequestDTO prepareRecordsToElementRelUpdateReq(long moduleFk, long moduleRev,
                                                                                String moduleName, String screenName,
                                                                                long previousModuleFk, long previousModuleRev,
                                                                                Date transactionDate) throws Exception {
       CustomElementGetResponseDTO customElementResponse = getCustomElementsAssociatedToModuleRecord(previousModuleFk, previousModuleRev, moduleName, screenName);
       List<ElementSpecificDataDTO> elementSpecData = new ArrayList<>();
       if(customElementResponse != null && customElementResponse.getElements().size() > 0) {
           elementSpecData = prepareElementSpecData(customElementResponse.getElements());
       }
       EnableCustomDataCaptureRequestDTO updateCustomDataReq = new EnableCustomDataCaptureRequestDTO();
       updateCustomDataReq.setModuleFk(moduleFk);
       updateCustomDataReq.setModuleRev(moduleRev);
       updateCustomDataReq.setModuleName(moduleName);
       updateCustomDataReq.setScreenName(screenName);
       updateCustomDataReq.setEnableDataCapture(true);
       updateCustomDataReq.setLoginId(userInfo.getLoginId());
       updateCustomDataReq.setElementSpecData(elementSpecData);
       updateCustomDataReq.setBusinessUnit(userInfo.getBusinessUnit());
       updateCustomDataReq.setTransactionDate(transactionDate);
       return updateCustomDataReq;
   }

   public List<ElementSpecificDataDTO> prepareElementSpecData(List<CustomElementDTO> elements) throws Exception {
       ObjectMapper mapper = new ObjectMapper();
       List<ElementSpecificDataDTO> elementSpecData = new ArrayList<>();
       for(CustomElementDTO element : elements) {
           ElementSpecificDataDTO elementSpec = new ElementSpecificDataDTO();
           elementSpec.setElementId(element.getElementId());
           elementSpec.setIsRequired(element.getIsRequired());
           if("recordAsset".equals(element.getElementType()) && element.getAttributes() != null) {
               JsonNode attributesJson = mapper.readTree(element.getAttributes());
               if(attributesJson != null) {
                   JsonNode assetInputType = attributesJson.get("assetInputType");
                   EnumTypes.RECORD_ASSET_INPUT_TYPE recAssetInputType = EnumTypes.RECORD_ASSET_INPUT_TYPE.from(assetInputType.asText());
                   if(!recAssetInputType.equals(EnumTypes.RECORD_ASSET_INPUT_TYPE.UNDEFINED)) {
                   JsonNode recordAssetGroupGrid = attributesJson.get("recordAssetGroupsGrid");
                   List<GUiAssetSpecData> assetSpecDataList = new ArrayList<>();
                       for (int i = 0; i < recordAssetGroupGrid.size(); i++) {
                       JsonNode gridRow = recordAssetGroupGrid.get(i);
                       GUiAssetSpecData assetSpecData = new GUiAssetSpecData();
                           assetSpecData.setGroupNo(gridRow.get("groupNo") != null ? gridRow.get("groupNo").asLong() : 0L);
                       assetSpecData.setRowId(gridRow.get("rowId") != null ? gridRow.get("rowId").asLong() : 0L);
                       assetSpecData.setGroupName(gridRow.get("groupName") != null ? gridRow.get("groupName").asText() : "");
                       assetSpecData.setAssetValue(gridRow.get("assetValue") != null ? gridRow.get("assetValue").asText() : null);
                       assetSpecData.setIsRequired(gridRow.get("isRequired") != null ? gridRow.get("isRequired").asText() : "F");
                       assetSpecData.setGUiElementsId(element.getElementId());
                       assetSpecData.setScreenName("specificInstructions");
                       assetSpecDataList.add(assetSpecData);
                   }
                   elementSpec.setRecordAssetGroupsGrid(assetSpecDataList);
               }
           }
           }
           elementSpecData.add(elementSpec);
       }
       return elementSpecData;
   }

   public CustomElementGetResponseDTO getCustomElementsAssociatedToModuleRecord(long moduleFk, long moduleRev, String moduleName, String screenName) throws Exception {
       CustomElementGetRequestDTO cusotmElementGetReq = new CustomElementGetRequestDTO();
       cusotmElementGetReq.setModuleFk(moduleFk);
       cusotmElementGetReq.setModuleRev(moduleRev);
       cusotmElementGetReq.setModuleName(moduleName);
       cusotmElementGetReq.setScreenName(screenName);

       CustomElementGetResponseDTO customElementResponse = customDataCaptureService.getElementsByCustomRecord(cusotmElementGetReq);
       return customElementResponse;
   }



    public GetOpenWorkOrdersResponseDTO getOpenWorkOrdersForWorkInstructionMassUpdate(GetWorkOrderOperationStepsForMassUpdateRequestDTO req) {
        GetOpenWorkOrdersResponseDTO response = new GetOpenWorkOrdersResponseDTO();
        List<String> buList = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        response.setWorkOrderList(workOrderDAO.getOpenWorkOrders(req.getOperationCode(), req.getStepOrder(),
                    req.getStepOrderSub(), buList, req.getBusinessUnit(), req.getPlanNumber(), req.getPlanRevision(), req.isForChangeEventMassUpdate()));
        return response;
    }

    public GetWorkOrderOperationStepsForMassUpdateResponseDTO getWoOpStepRelForWorkInstrcutionMassUpdate(GetWorkOrderOperationStepsForMassUpdateRequestDTO req) {
        GetWorkOrderOperationStepsForMassUpdateResponseDTO response = new GetWorkOrderOperationStepsForMassUpdateResponseDTO();
        List<String> buList = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        if (req.isFromRoutingScreen()) {
            response.setWorkOrderOperationStepList(workOrderDAO.getWoOpStepRelForMassUpdate(req.getWorkOrder(), req.getOperationCode(), req.getStepOrder(),
                    req.getStepOrderSub(), req.getAuditTrailRevision(), buList, req.getBusinessUnit(), true, false));
        } else {
            response.setWorkOrderOperationStepList(workOrderDAO.getWoOpStepRelForMassUpdate(req.getWorkOrder(), req.getOperationCode(), req.getStepOrder(),
                    req.getStepOrderSub(), req.getAuditTrailRevision(), buList, req.getBusinessUnit(), false, req.isForChangeEventMassUpdate()));
        }
        return response;
    }

    public GetRouteOperationStepsForMassUpdateResponseDTO getRouteOpStepRelForWorkInstrcutionMassUpdate(GetRouteOperationStepsForMassUpdateRequestDTO req) {
        GetRouteOperationStepsForMassUpdateResponseDTO response = new GetRouteOperationStepsForMassUpdateResponseDTO();
        List<String> buList = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        response.setRouteOperationStepList(routeCodeDAO.getRouteOperationStepList(req.getRouteCode(),
                req.getAuditTrailRevision(), req.getRouteNumber(), req.getRoutingSequenceId(), req.getBusinessUnit(), buList,
                req.getPlanNumber(), req.getPlanRevision(), req.getRoutingRevision(), req.getAlternate(), req.getLaunchExternalTypeList()));
        return response;
    }

    public GetOpenWorkOrdersResponseDTO getOpenWorkOrdersForRoutingScreenMassUpdate(GetRouteOperationStepsForMassUpdateRequestDTO req) {
        GetOpenWorkOrdersResponseDTO response = new GetOpenWorkOrdersResponseDTO();
        List<String> buList = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        response.setWorkOrderList(workOrderDAO.getOpenWorkOrders(req.getRouteCode(), req.getRouteNumber(), req.getAuditTrailRevision(), buList));
        return response;
    }

    public BaseDTO massUpdateWorkInstructionForRouteCode(MassUpdateWorkInstructionRouteCodeRequestDTO request) throws SQLException {
        BaseDTO response = new BaseDTO();

        List<GRouteCode> routeCodeList = request.getRouteCodeList();
        SnSpecInstructions specificInstruction = request.getSpecificInstruction();
        List<SnSpecInstructions> saveObjectList = new ArrayList<>();
        for (GRouteCode routeCode : routeCodeList) {
            SnSpecInstructions cloneSpecificInstruction = new SnSpecInstructions();
            BeanUtils.copyProperties(specificInstruction, cloneSpecificInstruction);
            cloneSpecificInstruction.setSnSpecInstructionsPk(0L);
            cloneSpecificInstruction.setRouteCode(routeCode.getRouteCode());
            cloneSpecificInstruction.setRouteNumber(routeCode.getRouteNumber());
            ZNextId zNextIdSpecInstSn = workOrderOperationStepsDAO.getNext("SN_SPEC_INSTRUCTIONS", routeCode.getBusinessUnit(), "SPEC_INST_SN");
            cloneSpecificInstruction.setSpecInstSn(zNextIdSpecInstSn.getNextId());
            cloneSpecificInstruction.setSpecInstRev(1L);
            cloneSpecificInstruction.setWhoModified(userInfo.getLoginId());
            cloneSpecificInstruction.setDateModified(dateUtils.getCurrentUTCDate());
            cloneSpecificInstruction.setAlternate(routeCode.getAlternate());
            cloneSpecificInstruction.setRoutingRevision(routeCode.getRoutingRevision());  // TFS-2506375
            saveObjectList.add(cloneSpecificInstruction);
        }
        shopFloorDAO.saveOrUpdateObjects(saveObjectList);
        return response;
    }

    public WorkOrderResponseDTO massUpdateWorkInstructionForWorkOrder(MassUpdateWorkInstructionWorkOrderRequestDTO request) throws Exception {
        WorkOrderResponseDTO response = new WorkOrderResponseDTO();

        List<GWorkOrders> workOrderList = request.getWorkOrderList();
        SnSpecInstructions specificInstruction = request.getSpecificInstruction();
        List<SnSpecInstructions> saveObjectList = new ArrayList<>();
        HashMap <String, List<SnTransSpecInstRel>> SnTransSpecListToUpdate = new HashMap<>();

        String parentWO = request.getChangeEventParentWorkOrder();
        if (!isNullorEmpty(parentWO)) {
            setOrUnsetChangeEventParentWorkOrder(parentWO, workOrderList, request.getBusinessUnit());
            response.setUpdatedWorkOrderList(request.getWorkOrderList());
            return response;
        }

        for (GWorkOrders workOrder : workOrderList) {
            SnSpecInstructions cloneSpecificInstruction = new SnSpecInstructions();
            BeanUtils.copyProperties(specificInstruction, cloneSpecificInstruction);
            cloneSpecificInstruction.setSnSpecInstructionsPk(0L);
            cloneSpecificInstruction.setWorkOrder(workOrder.getWorkOrder());
            ZNextId zNextIdSpecInstSn = workOrderOperationStepsDAO.getNext("SN_SPEC_INSTRUCTIONS", workOrder.getBusinessUnit(), "SPEC_INST_SN");
            cloneSpecificInstruction.setSpecInstSn(zNextIdSpecInstSn.getNextId());
            cloneSpecificInstruction.setSpecInstRev(1L);
            cloneSpecificInstruction.setWhoModified(userInfo.getLoginId());
            cloneSpecificInstruction.setDateModified(dateUtils.getCurrentUTCDate());
            cloneSpecificInstruction.setPartNumber(workOrder.getPartNumber());
            cloneSpecificInstruction.setPartRevision(workOrder.getPartRevision());
            // TODO: Update SnTransHist WR-REDLINE-JMW-0018.11 WR-REDLINE-JMW-0018.12
            GWorkOrderOperationSteps operationStep = workOrderDAO.getGWorkOrderOperationStep(workOrder.getWorkOrder(),
                    specificInstruction.getOperationCode(), Long.toString(specificInstruction.getStepOrder()),
                    Long.toString(specificInstruction.getStepOrderSub()), specificInstruction.getBusinessUnit(), "");

            if (!"W".equals(operationStep.getOperationStatus())) {
                List<SnTransSpecInstRel> snTransSpecInstRelList = shopFloorDAO.getSnTransSpecInstRelForOpStep(workOrder.getWorkOrder(),
                        specificInstruction.getOperationCode(), specificInstruction.getStepOrder(),
                        specificInstruction.getStepOrderSub(), specificInstruction.getBusinessUnit());

                if (!isNull(snTransSpecInstRelList) && !snTransSpecInstRelList.isEmpty()) {
                    SnTransSpecListToUpdate.put(workOrder.getWorkOrder(), snTransSpecInstRelList);
                }
            }

            saveObjectList.add(cloneSpecificInstruction);
        }
        shopFloorDAO.saveOrUpdateSpecificInstructionList(saveObjectList, SnTransSpecListToUpdate);
        return response;
    }

    public GetWorkOrderOperationStepsForMassUpdateResponseDTO massUpdateRoutingForWorkOrder(MassUpdateRoutingWorkOrderRequestDTO request) throws SQLException {
        GetWorkOrderOperationStepsForMassUpdateResponseDTO response = new GetWorkOrderOperationStepsForMassUpdateResponseDTO();
        List<GWorkOrders> workOrderList = request.getWorkOrderList();
        GRouteCode routeCode = request.getRouteCode();
        List<String> buList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        List<Object> saveObjectList = new ArrayList<>();
        RoutingDataRequestDTO stepsRequestDTO = new RoutingDataRequestDTO();
        stepsRequestDTO.setBusinessUnit(userInfo.getBusinessUnit());
        stepsRequestDTO.setRouteCode(routeCode.getRouteCode());
        stepsRequestDTO.setAlternate(routeCode.getAlternate());
        stepsRequestDTO.setRoutingSequenceId(routeCode.getRoutingSequenceId());
        stepsRequestDTO.setAuditTrailRevision(request.getNewRouteCodeRev());
        stepsRequestDTO.setRouteNumber(routeCode.getRouteNumber());
        stepsRequestDTO.setRoutingRevision(routeCode.getRoutingRevision());
        stepsRequestDTO.setrStatus("A");

        RoutingDataRequestDTO oldStepsRequestDTO = new RoutingDataRequestDTO();
        BeanUtils.copyProperties(stepsRequestDTO, oldStepsRequestDTO);
        oldStepsRequestDTO.setrStatus("I");
        oldStepsRequestDTO.setAuditTrailRevision(routeCode.getAuditTrailRevision());

        List<GRouteOperationSteps> routeStepList = routingCodeService.getRoutingData(stepsRequestDTO).getOperationSteps();
        List<GRouteOperationSteps> oldRouteStepList = routingCodeService.getRoutingData(oldStepsRequestDTO).getOperationSteps();

        List<GRouteOperationSteps> deletedRouteStepList = new ArrayList<>();

        for(GRouteOperationSteps oldRouteStep: oldRouteStepList) {
            boolean found = false;
            for(GRouteOperationSteps newStep: routeStepList) {
                if(newStep.getStepOrder() == oldRouteStep.getStepOrder() && newStep.getStepOrderSub()== oldRouteStep.getStepOrderSub() ) {
                    found = true;
                }
            }
            if(!found) {
                deletedRouteStepList.add(oldRouteStep);
            }
        }

        List<WoOpStepResultDTO> responseWoStep = new ArrayList<>();
        for (GWorkOrders workOrder : workOrderList) {

            // Update work order route template revision
            workOrder.setTemplateRouteRevUsed(request.getNewRouteCodeRev());
            workOrder.setAuditTrailRevision(workOrder.getAuditTrailRevision() +1);
            workOrder.setWhoModifiedRouting(userInfo.getLoginId());
            workOrder.setDateModifiedRouting(dateUtils.getCurrentUTCDate());
            saveObjectList.add(workOrder);

            List<WoOpStepResultDTO> woStepList = workOrderDAO.getWorkOrderOpStepRelationWithOperationPlan(workOrder.getWorkOrder(), request.getBusinessUnit(), buList, workOrder.getAuditTrailRevision());
            for (GRouteOperationSteps routeStep : routeStepList) {
                WoOpStepResultDTO woStep = isRouteStepInWorkOrderStepList(routeStep, woStepList);
                if (woStep == null) {
                    GWorkOrderOperationSteps operationStepDb = new GWorkOrderOperationSteps();
                    BeanUtils.copyProperties(routeStep, operationStepDb, "skillLevel", "toolNum", "auditTrailRevision", "stepQty");  // TFS-2434522: Renamed ignore property from "routeRev" to "auditTrailRevision" to match GRouteOperationSteps entity
                    operationStepDb.setWhoModifiedStep(userInfo.getLoginId());
                    operationStepDb.setDateModifiedStep(dateUtils.getCurrentUTCDate());

                    // Not Nullable fields
                    ZNextId zNextIdStepSN = workOrderOperationStepsDAO.getNext("G_WORK_ORDER_OPERATION_STEPS", operationStepDb.getBusinessUnit(), "STEP_SN");
                    operationStepDb.setStepSn(zNextIdStepSN.getNextId());

                    ZNextId zNextIdGroupId = workOrderOperationStepsDAO.getNext("G_WORK_ORDER_OPERATION_STEPS", operationStepDb.getBusinessUnit(), "GROUP_ID");
                    operationStepDb.setGroupId(zNextIdGroupId.getNextId());

                    operationStepDb.setAuditTrailRevision(workOrder.getAuditTrailRevision());
                    operationStepDb.setWorkOrder(workOrder.getWorkOrder());
                    operationStepDb.setRStatus("A");
                    operationStepDb.setGWorkOrderOperStepsPk(0);
                    operationStepDb.setStepOrderMtsn(0);
                    operationStepDb.setStepOrderAttachmentGrp(0);
                    operationStepDb.setOperationStatus("W");
                    operationStepDb.setMfgPercentageCmplt(0L);
                    saveObjectList.add(operationStepDb);

                    WoOpStepResultDTO respStep = new WoOpStepResultDTO();
                    respStep.setWorkOrder(operationStepDb.getWorkOrder());
                    respStep.setStepOrder(operationStepDb.getStepOrder());
                    respStep.setStepOrderSub(operationStepDb.getStepOrderSub());
                    respStep.setAuditTrailRevision(operationStepDb.getAuditTrailRevision());
                    responseWoStep.add(respStep);

                } else if ("W".equals(woStep.getOperationStatus())) {
                    GWorkOrderOperationSteps operationStepDb = workOrderOperationStepsDAO.getWorkOrderOperationStepsByPk(woStep.getGWorkOrderOperStepsPk());
                    BeanUtils.copyProperties(routeStep, operationStepDb, "businessUnit", "skillLevel", "toolNum", "auditTrailRevision", "stepQty");  // TFS-2434522: Renamed ignore property from "routeRev" to "auditTrailRevision" to match GRouteOperationSteps entity
                    if(isNullorEmpty(operationStepDb.getOperationStatus())){
                        operationStepDb.setOperationStatus("W"); // Not nullable field
                    }
                    operationStepDb.setWhoModifiedStep(userInfo.getLoginId());
                    operationStepDb.setDateModifiedStep(dateUtils.getCurrentUTCDate());
                    operationStepDb.setAuditTrailRevision(workOrder.getAuditTrailRevision());
                    saveObjectList.add(operationStepDb);

                    WoOpStepResultDTO respStep = new WoOpStepResultDTO();
                    respStep.setWorkOrder(operationStepDb.getWorkOrder());
                    respStep.setStepOrder(operationStepDb.getStepOrder());
                    respStep.setStepOrderSub(operationStepDb.getStepOrderSub());
                    respStep.setAuditTrailRevision(operationStepDb.getAuditTrailRevision());
                    responseWoStep.add(respStep);
                }
            }
            for (GRouteOperationSteps routeStep : deletedRouteStepList) {
                WoOpStepResultDTO woStep = isRouteStepInWorkOrderStepList(routeStep, woStepList);
                if(woStep != null) {
                    GWorkOrderOperationSteps operationStepDb = workOrderOperationStepsDAO.getWorkOrderOperationStepsByPk(woStep.getGWorkOrderOperStepsPk());
                    operationStepDb.setRStatus("I");
                    saveObjectList.add(operationStepDb);

                    WoOpStepResultDTO respStep = new WoOpStepResultDTO();
                    respStep.setWorkOrder(operationStepDb.getWorkOrder());
                    respStep.setStepOrder(operationStepDb.getStepOrder());
                    respStep.setStepOrderSub(operationStepDb.getStepOrderSub());
                    responseWoStep.add(respStep);
                }
            }
        }
        shopFloorDAO.saveOrUpdateObjects(saveObjectList);

        // Populate custom data summary for all saved operation steps
        for (Object obj : saveObjectList) {
            if (obj instanceof GWorkOrderOperationSteps) {
                populateCustomDataSummaryForOperationStep((GWorkOrderOperationSteps) obj);
            }
        }

        response.setWorkOrderOperationStepList(responseWoStep);
        return response;
    }

    private WoOpStepResultDTO isRouteStepInWorkOrderStepList(GRouteOperationSteps routeStep, List<WoOpStepResultDTO> woSteps) {
        WoOpStepResultDTO result = null;
        for (WoOpStepResultDTO woStep : woSteps) {
            if (woStep.getStepOrder() == routeStep.getStepOrder() && woStep.getStepOrderSub() == routeStep.getStepOrderSub()) {
                result = woStep;
                break;
            }
        }
        return result;
    }

    public SFETraceabilityValidationResponseDTO getTraceabilityValidationResult(SFETraceabilityValidationRequestDTO request) throws Exception
    {
        SFETraceabilityValidationResponseDTO response = new SFETraceabilityValidationResponseDTO();
        TcListRequestDTO tclistRequest = new TcListRequestDTO();
        tclistRequest.setWorkOrder(request.getWorkOrder());
        tclistRequest.setBusinessUnit(request.getBusinessUnit());
        TcConfigListResponseDTO tcConfigListResponse = traceableConfigurationListService.getTcList(tclistRequest);

        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        List<SFETraceabilityMissingDTO> missingItemList = new ArrayList<>();

        for(SnUpperLevelDTO snUpperLevel : tcConfigListResponse.getTcList()) {
            if(request.getSerialNumbers() != null) {
                for (String serialNumber : request.getSerialNumbers()) {
                    if (Objects.equals(snUpperLevel.getUlSerialNumber(), serialNumber)) {
                        SFETraceabilityMissingDTO missingItem = new SFETraceabilityMissingDTO();
                        missingItem.setUlSerialNumber(snUpperLevel.getUlSerialNumber());
                        List<LowerLevelResponseDTO> lowerLevelList = itemDAO.getSnLowerLevel(snUpperLevel.getBusinessUnit(), snUpperLevel.getUlsn(), snUpperLevel.getUlRev(), businessUnits, null);
                        for (LowerLevelResponseDTO item : lowerLevelList) {
                            if (!Objects.equals("Bulk", item.getLlSupplyType()) &&
                                    Objects.equals(item.getStepOrder(), request.getOperationStepOrder()) &&
                                    (isNull(item.getStepOrderSub()) || Objects.equals(item.getStepOrderSub(), request.getOperationStepOrderSub()))) {
                                missingItem.setLlComponentPartNumber(item.getLlPartNumber());

                                missingItem.setMissingSerialNumber(isNullorEmpty(item.getLlSerialNumber()) && Objects.equals(item.getTraceBySerialNumber(), "T"));
                                missingItem.setMissingLotCode(isNullorEmpty(item.getLotCode()) && Objects.equals(item.getTraceByLotCode(), "T"));
                                missingItem.setMissingDateCode(isNullorEmpty(item.getDateCode()) && Objects.equals(item.getTraceByDateCode(), "T"));
                                missingItem.setMissingHeatCode(isNullorEmpty(item.getHeatCode()) && Objects.equals(item.getTraceByHeatCode(), "T"));
                                missingItem.setMissingInventoryNumber(isNullorEmpty(item.getInventoryItemNumber()) && Objects.equals(item.getTraceByInventoryItemNumber(), "T"));

                                if (missingItem.hasMissingComponent()) {
                                    boolean found = false;
                                    for(SFETraceabilityMissingDTO current : missingItemList) {
                                        if(Objects.equals(missingItem.getUlSerialNumber(), current.getUlSerialNumber()) &&
                                                Objects.equals(missingItem.getLlComponentPartNumber(), current.getLlComponentPartNumber())) {
                                            found = true;
                                            current.setMissingSerialNumber(current.isMissingSerialNumber() || missingItem.isMissingSerialNumber());
                                            current.setMissingLotCode(current.isMissingLotCode() || missingItem.isMissingLotCode());
                                            current.setMissingDateCode(current.isMissingDateCode() || missingItem.isMissingDateCode());
                                            current.setMissingHeatCode(current.isMissingHeatCode() || missingItem.isMissingHeatCode());
                                            current.setMissingInventoryNumber(current.isMissingInventoryNumber() || missingItem.isMissingInventoryNumber());
                                        }
                                    }
                                    if(!found) {
                                        missingItemList.add(new SFETraceabilityMissingDTO(missingItem.getUlSerialNumber(),
                                                missingItem.getLlComponentPartNumber(), missingItem.isMissingSerialNumber(),
                                                missingItem.isMissingLotCode(), missingItem.isMissingDateCode(),
                                                missingItem.isMissingHeatCode(), missingItem.isMissingInventoryNumber()
                                        ));
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }

        response.setMissingTraceabilityList(missingItemList);
        return response;
    }

    public TimeLapseOperationDataResponseDTO getTimeLapseOperationData(TimeLapseOperationDataRequestDTO request) throws SQLException{
        TimeLapseOperationDataResponseDTO response = new TimeLapseOperationDataResponseDTO();
        List<OperationTimeLapseData> timeLapseEventRows = customElementDao.getOperationTimeLapseList(request.getgOperationPk(), request.getgUiElementPk(), request.getOpCodeRevision());
        List<TimeLapseOperationDataRowDTO> timeLapseDataRows = new ArrayList<>();
        for(OperationTimeLapseData row : timeLapseEventRows){
            GUiElements element = customElementDao.getUiElementByPk(row.getDataSegmentPk());
            GOperation operation = operationDAO.getOperation(row.getOperationCodeCollectionPk());
            if (element != null && operation != null) {
                if (Objects.equals(element.getElementType(), "datetime")) {
                    response.setCompletionDate(getElementDateValue(request.getWorkOrder(),
                            request.getBusinessUnit(), operation.getOperationCode(),
                            row.getStepOrder(), row.getSubStepOrder(), element.getElementId(), null, request.getScreenName()));
                }

                TimeLapseOperationDataRowDTO timeLapseDataRow = new TimeLapseOperationDataRowDTO();
                timeLapseDataRow.setgUiElementsPk(element.getGUiElementsPk());
                timeLapseDataRow.setSegmentName(element.getLabel());
                timeLapseDataRow.setSegmentType(element.getElementType());
                String elementAttributes = customElementDao.getUiElementAttributesString(element.getGUiElementsPk());
                if (elementAttributes != null) {
                    timeLapseDataRow.setAttributes(elementAttributes);
                }
                timeLapseDataRow.setgOperationPk(operation.getGOperationPk());
                timeLapseDataRow.setOperationCode(operation.getOperationCode());
                timeLapseDataRow.setStepOrder(row.getStepOrder());
                timeLapseDataRow.setSubStepOrder(row.getSubStepOrder());
                if (Objects.equals(element.getElementType(), "datetime")) {
                    response.setDateTimeRow(timeLapseDataRow);
                } else {
                    timeLapseDataRows.add(timeLapseDataRow);
                }
            }
        }

        response.setGridRows(timeLapseDataRows);
        response.setAttribute(customElementDao.getUiElementAttributesString(request.getgUiElementPk()));
        response.setgOperationPk(request.getgOperationPk());
        response.setgUiElementsPk(request.getgUiElementPk());
        return response;
    }

    private Date getElementDateValue(String workOrder, String businessUnit, String operationCode, long stepOrder, long subStepOrder, long elementPk, String batchNumber, String screenName) {
        try{
            long stepSn = shopFloorDAO.getMinStepSn(workOrder, operationCode, stepOrder, subStepOrder, businessUnit);
            SnCustomData customData = customElementDao.getAlreadySnSavedDataForElement(elementPk, stepSn, null, businessUnit, screenName, batchNumber, null);
            return customData != null ? customData.getDateValue() : null;
        } catch (NullPointerException e){
            return null;
        }
    }

    public TimeLapseWarningDataResponseDTO getTimeLapseWarningData(TimeLapseWarningDataRequestDTO request) throws SQLException{
        TimeLapseWarningDataResponseDTO response = new TimeLapseWarningDataResponseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        List<WorkOrderOperationsResponseDTO> operationList = workOrderDAO.getWorkOrderOperationsItems(request.getWorkOrder(), request.getBusinessUnit(), businessUnitList, request.getAuditTrailRevision(), "T".equals(request.getAllowQueryLbu()),  0, "F");
        if (request.getOperationStepPk() != 0) {
            operationList = operationList.stream().filter(op -> op.getGWorkOrderOperStepsPk() == request.getOperationStepPk()).collect(Collectors.toList());
        }
        List<TimeLapseOperationDataForAllBatchesResponseDTO> eventList = Collections.synchronizedList(new ArrayList<>());
        Set<NonCompletableOpStepBatchDTO> nonCompletableTimeLapseOpStepKeys = Collections.synchronizedSet(new HashSet<>());
        //List<NonCompletableOpStepBatchDTO> nonCompletableTimeLapseOpStepKeys = new ArrayList<>();
        List<WorkOrderOperationsResponseDTO> finalOperationList = operationList;
        operationList.parallelStream().forEach(operation -> {
        //for(WorkOrderOperationsResponseDTO operation : operationList){
            GUiCustomRecords customRecord = customElementDao.getMaxVersionedCustomRecord(operation.getGOperationPk(), operation.getOpcodeRevision(), request.getModuleName());
            if (customRecord != null) {
                List<GUiElements> timeLapseElements = customElementDao.getTimeLapseEvents(customRecord.getGUiCustomRecordsPk());
                for (GUiElements element : timeLapseElements) {
                    TimeLapseOperationDataRequestDTO dataRequest = new TimeLapseOperationDataRequestDTO();
                    dataRequest.setBusinessUnit(request.getBusinessUnit());
                    dataRequest.setWorkOrder(request.getWorkOrder());
                    dataRequest.setgOperationPk(operation.getGOperationPk());
                    dataRequest.setgUiElementPk(element.getGUiElementsPk());
                    dataRequest.setOpCodeRevision(operation.getOpcodeRevision());
                    dataRequest.setSnsn(operation.getStepSn());
                    TimeLapseOperationDataForAllBatchesResponseDTO timeLapseEventData = null;
                    try {
                        timeLapseEventData = getTimeLapseOperationDataForAllBatches(dataRequest, true);
                    } catch (SQLException e) {
                        throw new RuntimeException(e);
                    }
                    Boolean eventAdded = false;
                    for (TimeLapseOperationDataResponseDTO timeLapseOperationData: timeLapseEventData.getTimeLapseOperationDataList()) {
                        Date endDate = getElementDateValue(request.getWorkOrder(), request.getBusinessUnit(), operation.getOperationCode(), operation.getStepOrder(), operation.getStepOrderSub(), element.getElementId()
                                , timeLapseOperationData.getBatchNumber(), null);
                        TimeLapseOperationDataRowDTO dateTimeRow = timeLapseOperationData.getDateTimeRow();
                    if(dateTimeRow != null){
                        WorkOrderOperationsResponseDTO dateTimeOperation = finalOperationList.stream()
                                .filter(x -> x.getGOperationPk() == dateTimeRow.getgOperationPk() && x.getStepOrder() == dateTimeRow.getStepOrder() && x.getStepOrderSub() == dateTimeRow.getSubStepOrder())
                                .findFirst()
                                .orElse(null);

                        if (dateTimeOperation != null && !"W".equals(dateTimeOperation.getOperationStatus()) && timeLapseOperationData.getCompletionDate() != null && endDate == null) {
                            response.setShowTimeLapseWarning(true);
                            if (!eventAdded) {
                                eventAdded = true;
                                synchronized (eventList) {
                                    eventList.add(timeLapseEventData);
                                }
                            }
                        }
                        }

                    if(endDate == null) {
                    //if(endDate == null && !nonCompletableTimeLapseOpStepKeys.contains(operation.getGWorkOrderOperStepsPk())) {
                            NonCompletableOpStepBatchDTO nonCompletableOpStepBatchDTO = new NonCompletableOpStepBatchDTO();
                            nonCompletableOpStepBatchDTO.setGworkOrderOperStepsPk(operation.getGWorkOrderOperStepsPk());
                            nonCompletableOpStepBatchDTO.setBatchNumber(timeLapseOperationData.getBatchNumber());
                        synchronized (nonCompletableTimeLapseOpStepKeys) {
                            nonCompletableTimeLapseOpStepKeys.add(nonCompletableOpStepBatchDTO);
                        }
                    }
                }
            }
        }
        });

        response.setTimeLapseEventsData(eventList);
        response.setCurrentDate(utilDAO.getCurrentUTCDate());
        response.setNonCompletableTimeLapseOpStepKeys(nonCompletableTimeLapseOpStepKeys.stream().toList());
        return response;
    }

    private void fillTimeLapseElementData(CustomElementDTO currentElement,  Map<String, OperationCustomElement> customDataSegmentsResponse, SFEWorkOrderDTO workOrderRecord) throws SQLException, IOException {
        SimpleDateFormat sdf = new SimpleDateFormat("MM/dd/yyyy HH:mm:ss");

        // get time Lapse Event Data
        TimeLapseOperationDataRequestDTO timeLapseDataRequest = new TimeLapseOperationDataRequestDTO();
        timeLapseDataRequest.setBusinessUnit(workOrderRecord.getBusinessUnit());
        timeLapseDataRequest.setgOperationPk(workOrderRecord.getGOperationPk());
        timeLapseDataRequest.setWorkOrder(workOrderRecord.getWorkOrder());
        timeLapseDataRequest.setgUiElementPk(currentElement.getGUiElementsPk());
        timeLapseDataRequest.setOpCodeRevision(workOrderRecord.getOpcodeRevision());
        TimeLapseOperationDataResponseDTO timeLapseEventData = getTimeLapseOperationData(timeLapseDataRequest);

        //timeLapse warning Date
        OperationCustomElement timeLapseWarningElement = new OperationCustomElement();
        timeLapseWarningElement.setElementId("timeLapseWarning");

        // get warn minutes from element attributes
        Long warnMinutes = null;
        if (!isNullorEmpty(currentElement.getAttributes())){
            ObjectMapper mapper = new ObjectMapper();
            List<TimeLapseEventAttributesDTO> rows = mapper.readValue(currentElement.getAttributes(), mapper.getTypeFactory().constructCollectionType(List.class, TimeLapseEventAttributesDTO.class));
            rows.sort((x1, x2) -> {
                long diff = x2.getRowId() - x1.getRowId();
                if(diff > 0){
                    return 1;
                }
                else {
                    return -1;
                }
            });

            for(TimeLapseEventAttributesDTO row : rows) {
                if(row.getWarnMinutes() != null) {
                    warnMinutes = row.getWarnMinutes();
                    break;
                }
            }
        }
        Date warnDate = null;
        if (warnMinutes != null && timeLapseEventData.getCompletionDate() != null) {
            long time = timeLapseEventData.getCompletionDate().getTime();
            warnDate = new Date(time + warnMinutes * 60 * 1000);
        }

        timeLapseWarningElement.setElementValue(warnDate != null ? sdf.format(warnDate) : null);
        timeLapseWarningElement.setTimeControlElementId(currentElement.getElementId());
        timeLapseWarningElement.setElementType(currentElement.getElementType());
        timeLapseWarningElement.setDisplayName(currentElement.getLabel());
        customDataSegmentsResponse.put(String.valueOf("timeLapseWarning"), timeLapseWarningElement);

        // Time Lapse Expiration Date
        OperationCustomElement timeLapseExpirationElement = new OperationCustomElement();
        timeLapseExpirationElement.setElementId("timeLapseExpirationDate");

        Long maxDuration = null;
        for (TimeLapseOperationDataRowDTO durationRow : timeLapseEventData.getGridRows()) {
            if (!isNullorEmpty(durationRow.getAttributes())) {
                String jsonString = durationRow.getAttributes();
                ObjectMapper mapper = new ObjectMapper();
                JsonNode actualObj = mapper.readTree(jsonString);
                JsonNode jsonNode1 = actualObj.get("maxDuration");
                Long duration = jsonNode1 != null ? jsonNode1.asLong() : null;
                if(duration != null) {
                    maxDuration = duration;
                    break;
                }
            }
        }

        // Fallback: if maxDuration was not found in the data segment's own ATTRIBUTES
        // (e.g. Oracle where data segments do not store timing config in their ATTRIBUTES column),
        // read it from the timeLapseEvent element's own ATTRIBUTES JSON array — the authoritative
        // source. getUiElementAttributesString uses native SQL and correctly materialises the
        // Oracle CLOB, unlike the Hibernate entity proxy approach used by the loop above.
        if (maxDuration == null) {
            try {
                String eventAttrJson = customElementDao.getUiElementAttributesString(currentElement.getGUiElementsPk());
                if (!isNullorEmpty(eventAttrJson)) {
                    ObjectMapper eventMapper = new ObjectMapper();
                    List<TimeLapseEventAttributesDTO> attrRows = eventMapper.readValue(eventAttrJson,
                            eventMapper.getTypeFactory().constructCollectionType(List.class, TimeLapseEventAttributesDTO.class));
                    for (TimeLapseEventAttributesDTO attrRow : attrRows) {
                        if (attrRow.getMaxDuration() != null) {
                            maxDuration = attrRow.getMaxDuration();
                            break;
                        }
                    }
                }
            } catch (Exception e) {
                logger.warn("Could not read maxDuration from timeLapseEvent attributes for element pk {}: {}",
                        currentElement.getGUiElementsPk(), e.getMessage());
            }
        }

        Date expireDate = null;
        if (maxDuration != null && timeLapseEventData.getCompletionDate() != null) {
            long time = timeLapseEventData.getCompletionDate().getTime();
            expireDate = new Date(time + maxDuration * 60 * 1000);
        }

        timeLapseExpirationElement.setElementValue(expireDate != null ? sdf.format(expireDate) : null);
        timeLapseExpirationElement.setTimeControlElementId(currentElement.getElementId());
        timeLapseExpirationElement.setElementType(currentElement.getElementType());
        timeLapseExpirationElement.setDisplayName(currentElement.getLabel());
        customDataSegmentsResponse.put(String.valueOf("timeLapseExpirationDate"), timeLapseExpirationElement);
    }

    public BaseDTO outboundRecordCreationNonTcm(OutboundRecordCreationNonTcmReqDTO request) throws SQLException, Exception {
        BaseDTO response = new BaseDTO();
        Date today = isNull(request.getTransactionDate()) ? dateUtils.getCurrentUTCDate() : request.getTransactionDate();
        List<OutboundRecordCreationNonTcmDTO> transactionMaterialList = request.getTransactionMaterialList();
        if(transactionMaterialList != null && !transactionMaterialList.isEmpty()) {
            for(OutboundRecordCreationNonTcmDTO material : transactionMaterialList) {
                GHostTrans hostTrans = new GHostTrans();
                hostTrans.setModuleCode("TCM");
                hostTrans.setQaOrderNumber(request.getWorkOrder());
                if("P".equals(request.getTransactionType())
                        && request.getTransactionQuantity() != null
                        && request.getTransactionQuantity().compareTo(BigDecimal.ZERO) > 0) {
                    request.setTransactionQuantity(BigDecimal.ZERO.subtract(request.getTransactionQuantity()));
                } else if("N".equals(request.getTransactionType())
                        && request.getTransactionQuantity() != null
                        && request.getTransactionQuantity().compareTo(BigDecimal.ZERO) < 0) {
                    request.setTransactionQuantity(BigDecimal.ZERO.subtract(request.getTransactionQuantity()));
                }
                hostTrans.setQtyAccepted(request.getTransactionQuantity());
                hostTrans.setStepOrder(request.getStepOrder());
                hostTrans.setHostOrderNumber(request.getTransactionTypeId());
                hostTrans.setLocationAccept(material.getSubinventory());
                hostTrans.setInventoryUom(material.getUnitOfMeasure());
                hostTrans.setPartRevision(material.getPartRevision());
                hostTrans.setWarehouse(material.getWarehouse());
                hostTrans.setPartNumber(material.getPartNumber());
                hostTrans.setDateCompleted(today);
                hostTrans.setTranstat("R");
                hostTrans.setBusinessUnit(material.getBusinessUnit());
                hostTrans.setProjectId(material.getProjectId());
                hostTrans.setTaskId(material.getTaskId());
                hostTrans.setLocatorId(material.getLocatorId());
                hostTrans.setDateModified(today);
                hostTrans.setInvAbbrev(material.getInvAbbr());
                hostTrans.setPersonnelId(!StringHelper.isNullorEmpty(request.getTransactedBy()) ? userDAO.getPersonnelId(request.getTransactedBy()) : userDAO.getPersonnelId(userInfo.getLoginId()));
                hostTrans.setHostOrganization(material.getHostOrganization());
                hostTrans.setInspBy(!StringHelper.isNullorEmpty(request.getTransactedBy()) ? request.getTransactedBy() : userInfo.getLoginId());
                hostTrans.setLineNumber(TipUtils.convertStringToLong(request.getLineNumber()));
                if (EnumTypes.MRP_TYPE.TIPQA.getValue().equals(request.getHostMrpType())) {
                    timeZoneConvertService.convertTimeZoneForGHostTrans(hostTrans);
                }
                long GHostTransPk = inspectionDAO.saveGHostTrans(hostTrans);
                // project requires no gHost trans disp
                GBusinessUnit businessUnitObj = businessUnitDAO.getGBusinessUnit(request.getBusinessUnit());
                if(!isNull(businessUnitObj) && !isNull(businessUnitObj.getgBusinessUnitExt()) && "T".equals(businessUnitObj.getgBusinessUnitExt().getHostMatConsumption())) {
                    GHostTransDisp hostTransDisp = new GHostTransDisp();
                    hostTransDisp.setgHostTransPk(GHostTransPk);
                    hostTransDisp.setTranstat("R");
                    hostTransDisp.setModuleCode("TCM");
                    hostTransDisp.setBusinessUnit(hostTrans.getBusinessUnit());
                    hostTransDisp.setQaOrderNumber(hostTrans.getQaOrderNumber());
                    hostTransDisp.setQuantity(request.getTransactionQuantity());
                    hostTransDisp.setHostTransQty(request.getTransactionQuantity());
                    hostTransDisp.setHostOrderNumber(request.getTransactionTypeId());
                    hostTransDisp.setLotCode(material.getLotNumber());
                    hostTransDisp.setSerialNum(material.getSerialnum());
                    hostTransDisp.setShelfLifeExpire(material.getExpirationDate());
                    if (EnumTypes.MRP_TYPE.TIPQA.getValue().equals(request.getHostMrpType())) {
                        timeZoneConvertService.convertTimeZoneForGHostTransDisp(hostTransDisp);
                    }
                    inspectionDAO.saveGHostTransDisp(hostTransDisp);
                }
            }
        }
        return response;
    }

    public TCMAllocationStatusListResponseDTO getTransactionTypeList(BaseRequestDTO request) {
        TCMAllocationStatusListResponseDTO response = new TCMAllocationStatusListResponseDTO();
        List<TCMAllocationStatusDTO> tcmAllocationStatusDTOList = shopFloorDAO.getAllocRecordsByPreventMaterial(request.getBusinessUnit(), "F");
        List<TCMAllocationStatusReasonCode> allReasonCodes = TCMAllocationStatusDAO.getReasonCodeListByBusinessUnit(request.getBusinessUnit());
        Map<String, List<TCMAllocationStatusReasonCode>> reasonCodesByStatus = allReasonCodes.stream()
                .collect(Collectors.groupingBy(TCMAllocationStatusReasonCode::getAllocationStatus));
        for(var allocationDTORecord: tcmAllocationStatusDTOList) {
            allocationDTORecord.setReasonCodeList(
                    reasonCodesByStatus.getOrDefault(allocationDTORecord.getTitle(), Collections.emptyList()));
        }
        response.setAllocationStatusRecords(tcmAllocationStatusDTOList);
        return response;
    }

    private boolean isSerialNumberFromHost(String serialNumber, String partNumber, String businessUnit) {
        List<GSerialAssign> gSerialAssignRecords = new ArrayList<>();
        List<RiTransact> riTransactList  = new ArrayList<>();
        List<String> relatedBusinessUnits = businessUnitService.getRelatedBusinessUnits(businessUnit);

        boolean isSerialFromHost = false;
        if(!isNullorEmpty(serialNumber)) {
            gSerialAssignRecords = snProcDAO.getGSerialAssignRecordsForPartSerialAndBUCombination(partNumber, serialNumber, relatedBusinessUnits);
            riTransactList = riTransactDAO.getRiTransactList(relatedBusinessUnits, serialNumber, partNumber);
        }

        for(GSerialAssign gSerialAssign : gSerialAssignRecords) {
            if("T".equals(gSerialAssign.getFromHost())) {
                isSerialFromHost = true;
            }
        }

        if(!isSerialFromHost && !riTransactList.isEmpty()) {
            List<String> receivers = riTransactList.stream().map(RiTransact::getReceiverNum)
                    .distinct()
                    .collect(Collectors.toList());
            isSerialFromHost = riRecordDAO.isReceiverFromHost(receivers, businessUnit);
        }
        return isSerialFromHost;
    }

    public SFELowerLevelTransactMaterialGridDataResponseDTO getLowerLevelTransactMaterialGridData(SFELowerLevelTransactMaterialGridDataRequestDTO request) throws Exception {
        SFELowerLevelTransactMaterialGridDataResponseDTO response = new SFELowerLevelTransactMaterialGridDataResponseDTO();
        ImSetup imSetup = tcmInventoryMasterService.getImSetup(request);
        request.setMatlAllocProjectValidate(imSetup.getMatlAllocProjectValidate());
        String commonStockPlanningGroup = interfaceDAO.getCommonStockPlanningGroup(request.getBusinessUnit());
        boolean isSerialFromHost = isSerialNumberFromHost(request.getSerialnum(), request.getPartNumber(), request.getBusinessUnit());
        boolean isUsingDeltekInterface = interfaceService.isMrpTypePresent(null, request.getBusinessUnit(), EnumTypes.MRP_TYPE.DELTEK);
        request.setExcludedLocationCodeList(temperatureControlledMaterialDAO.getExcludedLocationCodeList(
                request.getBusinessUnit(),
                temperatureControlledMaterialDAO.getMaxImSetupRevision(request.getBusinessUnit())));
        List <GSnTransactions> gSnTransactionsList = new ArrayList<>();
        // Bug 2650789: broaden the SN-query gate for Deltek-integrated BUs.
        if(isSerialFromHost || isUsingDeltekInterface) {
            gSnTransactionsList = shopFloorDAO.getSnTransactionRecords(request, commonStockPlanningGroup, isUsingDeltekInterface);
        }
        List <GLotTransactions> gLotTransactionList = shopFloorDAO.getLotTransactionRecords(request, commonStockPlanningGroup, isUsingDeltekInterface);
        List <GWorkOrdersPickList> gWorkOrdersPickLists = shopFloorDAO.getGWorkOrdersPickListRecords(request);

        Map<Long, String> projectMap = getProjectName(request, gSnTransactionsList, gLotTransactionList, gWorkOrdersPickLists);
        Map<Long, String> taskMap = getTaskName(request, gSnTransactionsList, gLotTransactionList, gWorkOrdersPickLists);

        response.setSnTransactMaterialGridDataList(getSnTransactMaterialListGridDataDTO(gSnTransactionsList, projectMap, taskMap));
        response.setgLotTransactMaterialGridDataList(getGLotTransactionsTransactMaterialListGridDataDTO(gLotTransactionList, projectMap, taskMap));
        response.setWoPickListTransactMaterialGridDataList(getWoPickListTransactMaterialGridDataDTO(gWorkOrdersPickLists, projectMap, taskMap));

        return response;
    }

    private Map<Long, String> getProjectName(SFELowerLevelTransactMaterialGridDataRequestDTO request, List <GSnTransactions> gSnTransactionsList, List <GLotTransactions> gLotTransactionList, List <GWorkOrdersPickList> gWorkOrdersPickLists) {
        List<Long> projectIdList = prepareProjectIdListFromSFELowerLevelTransactMaterialGridData(gSnTransactionsList, gLotTransactionList, gWorkOrdersPickLists);
        Map<Long, String> projectMap = getProjectNameMap(request, projectIdList);

        return projectMap;
    }

    private Map<Long, String> getTaskName(SFELowerLevelTransactMaterialGridDataRequestDTO request, List <GSnTransactions> gSnTransactionsList, List <GLotTransactions> gLotTransactionList, List <GWorkOrdersPickList> gWorkOrdersPickLists) {
        List<Long> taskIdList = prepareTaskIdListFromSFELowerLevelTransactMaterialGridData(gSnTransactionsList, gLotTransactionList, gWorkOrdersPickLists);
        Map<Long, String> taskMap = getTaskNameMap(request, taskIdList);

        return taskMap;
    }

    private List<Long> prepareProjectIdListFromSFELowerLevelTransactMaterialGridData(List <GSnTransactions> gSnTransactionsList, List <GLotTransactions> gLotTransactionList, List <GWorkOrdersPickList> gWorkOrdersPickLists) {
        List<Long> projectIdList = new ArrayList<>();
        Set<Long> projectIdSet = new HashSet<Long>();

        for (GSnTransactions snTransactions : gSnTransactionsList) {
            projectIdSet.add(snTransactions.getProjectId());
        }
        for (GLotTransactions gLotTransactions : gLotTransactionList) {
            projectIdSet.add(gLotTransactions.getProjectId());
        }
        for (GWorkOrdersPickList gWorkOrdersPickList : gWorkOrdersPickLists) {
            projectIdSet.add(gWorkOrdersPickList.getProjectId());
        }

        projectIdList.addAll(projectIdSet);
        return projectIdList;
    }

    private List<Long> prepareTaskIdListFromSFELowerLevelTransactMaterialGridData(List <GSnTransactions> gSnTransactionsList, List <GLotTransactions> gLotTransactionList, List <GWorkOrdersPickList> gWorkOrdersPickLists) {
        List<Long> taskIdList = new ArrayList<>();
        Set<Long> taskIdSet = new HashSet<Long>();

        for (GSnTransactions snTransactions : gSnTransactionsList) {
            taskIdSet.add(snTransactions.getTaskId());
        }
        for (GLotTransactions gLotTransactions : gLotTransactionList) {
            taskIdSet.add(gLotTransactions.getTaskId());
        }
        for (GWorkOrdersPickList gWorkOrdersPickList : gWorkOrdersPickLists) {
            taskIdSet.add(gWorkOrdersPickList.getTaskId());
        }

        taskIdList.addAll(taskIdSet);
        return taskIdList;
    }

    private Map<Long, String> getProjectNameMap(SFELowerLevelTransactMaterialGridDataRequestDTO request, List<Long> projectIdList) {
        Map <Long, String> projectMap = new HashMap<Long, String>();
        List<GProject> projectList = gProjectTaskDAO.getProjectList(request.getBusinessUnit(), projectIdList);

        for (GProject project : projectList) {
            if (EnumTypes.MRP_TYPE.DELTEK.getValue().equals(project.getHostMrpType())) {
                projectMap.put(Long.valueOf(project.getgProjectPK()), project.getProject());
            } else {
                projectMap.put(Long.valueOf(project.getHostProjectId()), project.getProject());
            }
        }

        return projectMap;
    }

    private Map<Long, String> getTaskNameMap(SFELowerLevelTransactMaterialGridDataRequestDTO request, List<Long> taskIdList) {
        Map <Long, String> taskMap = new HashMap<Long, String>();
        List<GProjectTask> taskList = gProjectTaskDAO.getTaskList(request.getBusinessUnit(), taskIdList);

        for (GProjectTask task : taskList) {
            taskMap.put(Long.valueOf(task.getTaskId()), task.getTaskName());
        }

        return taskMap;
    }

    private List<SnTransactMaterialGridDataDTO> getSnTransactMaterialListGridDataDTO(List <GSnTransactions> gSnTransactionsList, Map<Long, String> projectMap, Map<Long, String> taskMap){
        List <SnTransactMaterialGridDataDTO> snTransactMaterialGridDataDTOList = new ArrayList<>();

        for (GSnTransactions gSnTransaction : gSnTransactionsList) {
            SnTransactMaterialGridDataDTO snTransactMaterialGridDataDTO = new SnTransactMaterialGridDataDTO();
            BeanUtils.copyProperties(gSnTransaction, snTransactMaterialGridDataDTO);

            if (!isNull(gSnTransaction.getProjectId())) {
                snTransactMaterialGridDataDTO.setProject(projectMap.get(gSnTransaction.getProjectId()));
            }
            if (!isNull(gSnTransaction.getTaskId())) {
                snTransactMaterialGridDataDTO.setTask(taskMap.get(gSnTransaction.getTaskId()));
            }

            snTransactMaterialGridDataDTOList.add(snTransactMaterialGridDataDTO);
        }
        return snTransactMaterialGridDataDTOList;
    }

    private List<GLotTransactMaterialGridDataDTO> getGLotTransactionsTransactMaterialListGridDataDTO(List <GLotTransactions> gLotTransactionList , Map<Long, String> projectMap, Map<Long, String> taskMap){
        List <GLotTransactMaterialGridDataDTO> gLotTransactionsTransactMaterialGridDataDTOList = new ArrayList<>();

        for (GLotTransactions gLotTransaction : gLotTransactionList) {
            GLotTransactMaterialGridDataDTO gLotTransactMaterialGridDataDTO = new GLotTransactMaterialGridDataDTO();
            BeanUtils.copyProperties(gLotTransaction, gLotTransactMaterialGridDataDTO);

            if (!isNull(gLotTransaction.getProjectId())) {
                gLotTransactMaterialGridDataDTO.setProject(projectMap.get(gLotTransaction.getProjectId()));
            }
            if (!isNull(gLotTransaction.getTaskId())) {
                gLotTransactMaterialGridDataDTO.setTask(taskMap.get(gLotTransaction.getTaskId()));
            }

            gLotTransactionsTransactMaterialGridDataDTOList.add(gLotTransactMaterialGridDataDTO);
        }
        return gLotTransactionsTransactMaterialGridDataDTOList;
    }

    private List<WoPickListTransactMaterialGridDataDTO> getWoPickListTransactMaterialGridDataDTO(List <GWorkOrdersPickList> gWorkOrdersPickLists, Map<Long, String> projectMap, Map<Long, String> taskMap){
        List <WoPickListTransactMaterialGridDataDTO> woPickListTransactMaterialGridDataDTOList = new ArrayList<>();

        for (GWorkOrdersPickList gWorkOrdersPickList : gWorkOrdersPickLists) {
            WoPickListTransactMaterialGridDataDTO woPickListTransactMaterialGridDataDTO = new WoPickListTransactMaterialGridDataDTO();
            BeanUtils.copyProperties(gWorkOrdersPickList, woPickListTransactMaterialGridDataDTO);

            if (!isNull(gWorkOrdersPickList.getProjectId())) {
                woPickListTransactMaterialGridDataDTO.setProject(projectMap.get(gWorkOrdersPickList.getProjectId()));
            }
            if (!isNull(gWorkOrdersPickList.getTaskId())) {
                woPickListTransactMaterialGridDataDTO.setTask(taskMap.get(gWorkOrdersPickList.getTaskId()));
            }

            woPickListTransactMaterialGridDataDTOList.add(woPickListTransactMaterialGridDataDTO);
        }
        return woPickListTransactMaterialGridDataDTOList;
    }

    public BaseDTO updateLotTransactionRecord(UpdateLotTransactionRecordRequestDTO request) throws Exception {
        BaseDTO response = new BaseDTO();
        shopFloorDAO.saveOrUpdate(request.getTransactionRecord());
        if(request.isSendEmailNotification()) {
            try {
                initiateTransactionEmailNotification(request, null);
            } catch(Exception e) {
                logger.error(e.getMessage(),e);
            }
        }
        return response;
    }

    public BaseDTO createOrUpdateGWorkOrdersPickList(UpdateGWorkOrdersPickListRequestDTO req) {
        BaseDTO response = new BaseDTO();
        GWorkOrdersPickList gWorkOrdersPickList = new GWorkOrdersPickList();
        BeanUtils.copyProperties(req, gWorkOrdersPickList);
        gWorkOrdersPickList.setComponent(req.getPartNumber());
        gWorkOrdersPickList.setComponentDesc(req.getPartDesc());
        gWorkOrdersPickList.setBatchLotCode(req.getLotNumber());
        gWorkOrdersPickList.setSerialNumber(req.getSerialnum());
        BigDecimal sequenceNo = stgWoPickListDAO.getPickListSequenceNo(req.getWorkOrder(), req.getHostOrganization(), req.getBusinessUnit());
        gWorkOrdersPickList.setPicklistSeqNo(sequenceNo);
        gWorkOrdersPickList.setQtyIssued(req.getIssuedQuantity());
        gWorkOrdersPickList.setQtyRequired(BigDecimal.valueOf(req.getTotalRequiredQuantity()));
        shopFloorDAO.saveOrUpdate(gWorkOrdersPickList);
        return response;
    }

    public BaseDTO updateSnTransactionRecord(UpdateSnTransactionRecordRequestDTO request) throws Exception {
        BaseDTO response = new BaseDTO();
        shopFloorDAO.saveOrUpdate(request.getTransactionRecord());
        if(request.isSendEmailNotification()) {
            try {
                initiateTransactionEmailNotification(null, request);
            } catch(Exception e) {
                logger.error(e.getMessage(),e);
            }
        }
        return response;
    }

    private void initiateTransactionEmailNotification(UpdateLotTransactionRecordRequestDTO lotTransactionDetails,
        UpdateSnTransactionRecordRequestDTO snTransactionDetails) throws Exception {
        String upperLevelWorkOrderPartNumber = "";
        String lowerLevelPartNumber = "";
        String businessUnit = userInfo.getBusinessUnit();
        if(lotTransactionDetails != null) {
            upperLevelWorkOrderPartNumber = lotTransactionDetails.getUpperLevelWorkOrderPartNumber();
            lowerLevelPartNumber = lotTransactionDetails.getLowerLevelPartNumber();
        } else if(snTransactionDetails != null) {
            upperLevelWorkOrderPartNumber = snTransactionDetails.getUpperLevelWorkOrderPartNumber();
            lowerLevelPartNumber = snTransactionDetails.getLowerLevelPartNumber();
        }
        GItemMasterExt itemExt = itemDAO.getItemMasterExt(lowerLevelPartNumber, businessUnit);
        if(itemExt != null && itemExt.getSendBuyerMatOverConsNotif().equals("T")) {
            GItemMaster partDetails = itemDAO.getItemMaster(upperLevelWorkOrderPartNumber,
                    businessUnit);
            if(partDetails != null && partDetails.getPartPlanner() != null) {
                AcIdAssociation acIdAssociation = accessControlDAO.getLoginAssociation(partDetails.getPartPlanner(), "PLANNER");
                AcIds planner = null;
                if(acIdAssociation != null){
                    planner = accessControlDAO.getLoginId(acIdAssociation.getLoginid());
                }
                if(planner != null){
                    List<ImSetup> imSetup = temperatureControlledMaterialDAO.getImSetupRevisionList(businessUnit);
                    if(imSetup != null && imSetup.size() > 0) {
                        String notificationTemplate = imSetup.get(0).getMatlOverConsNotifTemplate();
                        notificationTemplateService.sendEmailNotificationForTransactedComponent(partDetails, notificationTemplate,
                                planner, lotTransactionDetails , snTransactionDetails);
                    }
                } else {
                    throw new Exception("NO_SUCH_LOGINID");
                }
            }
        }
    }

    public WorkInstructionListResponseDTO getWorkinstructionListForWorkOrder(WorkinstructionListForWorkOrderRequestDTO request) {
       WorkInstructionListResponseDTO response = new WorkInstructionListResponseDTO();
       List<String> businessUnitList = businessUnitService.getBusinessUnitList( request.getBusinessUnit() );
       List<SnSpecInstructions> instructionList = shopFloorDAO.getWorkinstructionListForWorkOrder(request.getWorkOrder(), request.getPlanNumber(), request.getPlanRevision(), businessUnitList);
       response.setSpecInstructionList(instructionList);
       return response;
    }
    public SFEClockResponseDTO getClockedInForWOStep(SFEClockedInForWOStepRequestDTO req) throws Exception {
        SFEClockResponseDTO response = new SFEClockResponseDTO();
        List securityGroups = new ArrayList();
        SfePwadmin sfePwAdmin;
        if(req.getLoginId().equals(userInfo.getLoginId())) {
            sfePwAdmin = securityDAO.getPwadmin(userInfo.getSecurityGroups(), req.getBusinessUnit(), SfePwadmin.class);
            securityGroups = userInfo.getSecurityGroups();
        } else {
            List<AcIdSecgrpRel> temp = userDAO.getSecurityGrp(req.getLoginId(), req.getBusinessUnit());
            for(AcIdSecgrpRel user : temp) {
                securityGroups.add(user.getSecurityGroup());
            }
            sfePwAdmin = securityDAO.getPwadmin(securityGroups, req.getBusinessUnit(), SfePwadmin.class);
        }
        GBusinessUnit busUnit = businessUnitDAO.getGBusinessUnit( req.getBusinessUnit() );

        List<SfeClockSubDTO> sfeClockList = new ArrayList<>();
        for(SFEClockOnWOStepOrderStepOrderSub object : req.getWorkOrderStepOrderStepOrderSubList()) {
            if (busUnit != null && "T".equals(busUnit.getAllowClockMultipleOp())) {
                sfeClockList.addAll(sfeClockDAO.getClockedInForWOStep(req.getBusinessUnit(), object.getWorkOrder(), null, null, null, null, sfePwAdmin.getAllowViewAllWorkOrderTime(), req.getLoginId()) );
            } else {
                sfeClockList.addAll(sfeClockDAO.getClockedInForWOStep(req.getBusinessUnit(), object.getWorkOrder(), req.getOperationCode(), object.getStepOrder(), object.getStepOrderSub(), null, sfePwAdmin.getAllowViewAllWorkOrderTime(), req.getLoginId()) );
            }
        }

        if(!sfeClockList.isEmpty()) {
            List<SfeClockSubDTO> sfeClockListResp = new ArrayList<>();
            if(!isNullorEmpty(req.getAllowViewAllWorkOrderTime()) && "T".equals(req.getAllowViewAllWorkOrderTime())) {
                sfeClockListResp.addAll(sfeClockList);
            } else {
                for(SfeClockSubDTO sfeClock : sfeClockList) {
                    if(sfeClock.getLoginid().equals(req.getLoginId())) {
                        sfeClockListResp.add(sfeClock);
                    }
                }
            }
            response.setSfeClockData(sfeClockListResp);
        }

        return response;
    }

    public GetSfeBatchRecordsResponseDTO getSfeBatchRecords (GetSfeBatchRecordsRequestDTO req) throws SQLException, Exception {
        System.out.println("snsn: " + req.getSnsn());
        Transaction tx = null;
        GetSfeBatchRecordsResponseDTO response = new GetSfeBatchRecordsResponseDTO();
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            List<SfeBatchRecordsDTO> batchRecordDtos = new ArrayList();
            List<String> businessUnitList = businessUnitService.getBusinessUnitList(session, req.getBusinessUnit());
            List<SfeBatchRecords> batchRecords = shopFloorDAO.getBatchRecordsBySnsn(session, req.getSnsn(), businessUnitList);
            if (batchRecords == null || batchRecords.size() == 0) {
                GWorkOrderOperationSteps opSteps = shopFloorDAO.getOperationSteps(session, req.getSnsn(), req.getBusinessUnit());
                if (opSteps != null) {
                    GWorkOrders workOrder = workOrderDAO.getGWorkOrder(session, opSteps.getWorkOrder(), opSteps.getBusinessUnit());
                    GWorkOrderOperationSteps opStepsWithMaxRev = workOrderDAO.getGWorkOrderOperationStep(
                            workOrder.getWorkOrder(), opSteps.getOperationCode(), Long.toString(opSteps.getStepOrder()),
                            Long.toString(opSteps.getStepOrderSub()), req.getBusinessUnit(), "", session);

                    // Check for custom elements
                    CustomElementGetResponseDTO customElementDetails = new CustomElementGetResponseDTO();
                    if (req.getModuleFk() != null && req.getModuleRev() != null) {
                        CustomElementGetRequestDTO custElementReq = new CustomElementGetRequestDTO(req.getModuleFk(), req.getModuleRev(), req.getModuleName(), null, 0L, req.getBusinessUnit());
                        customElementDetails = customDataCaptureService.getElementsByCustomRecord(custElementReq);
                    }

                    if (workOrder != null && opStepsWithMaxRev.getStepQty() != null && opStepsWithMaxRev.getStepQty().compareTo(BigDecimal.ONE) <= 0 && customElementDetails.getElements() != null && customElementDetails.getElements().size() > 0) {
                        //For time lapse segment automatic batch creation needs to insert record in op_time_lapse_batch_rel table
                        List<OpTimeLapseBatchRel> opTimeLapseBatchRelList = new ArrayList<>();
                        if(req.getTimeLapseElemInfo() != null) {
                            OpTimeLapseBatchRel toBeAddedOpTimeLapseBatchRel = getOpTimeLapseBatchRelInfoForTimeLapseBatchCreation(req.getTimeLapseElemInfo(), workOrder.getWorkOrder(), req.isWorkOrderSerializable(), req.getBusinessUnit());
                            if(toBeAddedOpTimeLapseBatchRel != null) {
                                opTimeLapseBatchRelList.add(toBeAddedOpTimeLapseBatchRel);
                            }
                        }
                        SfeBatchRecords newBatchRecord = new SfeBatchRecords();
                        newBatchRecord.setBatchNumber("001");
                        newBatchRecord.setStatus("O");
                        newBatchRecord.setBusinessUnit(req.getBusinessUnit()); //TODO: opstep bu
                        newBatchRecord.setQuantity(opStepsWithMaxRev.getStepQty());
                        newBatchRecord.setSnsn(req.getSnsn());
                        newBatchRecord.setWhoModified(userInfo.getLoginId());
                        newBatchRecord.setDateModified(dateUtils.getCurrentUTCDate());
                        newBatchRecord.setRevision(1);
                        SfeBatchRecordsDTO dto = new SfeBatchRecordsDTO();
                        List<SfeBatchToSerialNums> serialNums = new ArrayList();
                        if (req.isWorkOrderSerializable()) {
                            logger.error("1992589 - As per request params work order is serialized");
                            List<GSerialAssign> gSerialAssignList = gSerialAssignDAO.getGSerialAssignRecords(session, workOrder.getWorkOrder(), workOrder.getBusinessUnit());
                            if (gSerialAssignList != null && gSerialAssignList.size() > 0) {
                                logger.error("1992589 - Found Serial Assign records for the Work Order. Now trying to insert Batch record and Batch to Serial Relation record.");
                                SfeBatchToSerialNums batchSerialNumRel = new SfeBatchToSerialNums();
                                batchSerialNumRel.setSfeBatchRecordsPk(newBatchRecord.getSfeBatchRecordsPk());
                                batchSerialNumRel.setgSerialAssignPk(gSerialAssignList.get(0).getGSerialAssignPk());
                                batchSerialNumRel.setWhoModified(userInfo.getLoginId());
                                batchSerialNumRel.setDateModified(dateUtils.getCurrentUTCDate());
                                batchSerialNumRel.setrStatus("A");
                                serialNums.add(batchSerialNumRel);
                                dto.setSerialNumbersAssociatedToBatch(serialNums);
                            }
                        }
                        if (req.getGroupNumber() != null) {
                            logger.error("1992589 - Request params contains Group Number");
                            SfeWorkOrderGroups groupRecord = shopFloorDAO.getWorkOrderGroupBySnsnAndGroupNumber(session, req.getSnsn(), req.getGroupNumber(), req.getBusinessUnit(), req.getSerialNumForGroup());
                            if (groupRecord != null) {
                                logger.error("1992589 - Found Group record. Now trying to insert Batch to Serial Relation record.");
                                groupRecord.setBatchNumber(newBatchRecord.getBatchNumber());
                                groupRecord.setRevision(groupRecord.getRevision() + 1);
                                groupRecord.setDateModified(dateUtils.getCurrentUTCDate());
                                groupRecord.setWhoModified(userInfo.getLoginId());
                                groupRecord.setGroupQuantity(newBatchRecord.getQuantity().longValue());
                                SfeBatchRecordsDTO batchRecordDto = new SfeBatchRecordsDTO();
                                List<SfeBatchRecordsDTO> batchRecordsDTOS = new ArrayList<>();
                                batchRecordDto.setBatchReocord(newBatchRecord);
                                batchRecordDto.setSerialNumbersAssociatedToBatch(serialNums);
                                batchRecordDto.setIsNewBatch(true);
                                List<SfeWorkOrderGroups> groupList = new ArrayList<>();
                                groupList.add(groupRecord);
                                batchRecordsDTOS.add(batchRecordDto);
                                shopFloorDAO.saveOrUpdateSfeWorkOrderGroupsList(session, groupList, false, batchRecordsDTOS
                                        , opTimeLapseBatchRelList != null && opTimeLapseBatchRelList.size() > 0 ? opTimeLapseBatchRelList : null);
                                dto.setBatchReocord(newBatchRecord);
                                dto.setIsNewBatch(true);
                                batchRecordDtos.add(dto);
                                response.setUpdatedGroup(groupRecord);
                            }
                        } else {
                            if ("S".equals(opStepsWithMaxRev.getOperationStatus())) {
                                shopFloorDAO.updateOrSaveSfeBatchRecords(session, newBatchRecord, true, serialNums,
                                        opTimeLapseBatchRelList.isEmpty() ? null : opTimeLapseBatchRelList.get(0));
                            }
                            dto.setBatchReocord(newBatchRecord);
                            dto.setIsNewBatch(true);
                            batchRecordDtos.add(dto);
                        }
                    }
                }
            } else {
                logger.error("1992589 - Existing batch records found.");
                for (SfeBatchRecords batchRecord : batchRecords) {
                    SfeBatchRecordsDTO dto = new SfeBatchRecordsDTO();
                    if (req.isWorkOrderSerializable()) {
                        List<SfeBatchToSerialNums> serialNumsPerBatch = shopFloorDAO.getSerialNumbersListPerBatch(session, batchRecord.getSfeBatchRecordsPk());
                        dto.setSerialNumbersAssociatedToBatch(serialNumsPerBatch);
                    }
                    dto.setBatchReocord(batchRecord);
                    dto.setIsNewBatch(false);
                    batchRecordDtos.add(dto);
                }
            }
            response.setBatchRecods(batchRecordDtos);
            response.setWorkOrderSerializable(req.isWorkOrderSerializable());
            tx.commit();
        } catch (Exception e) {
            logger.error("1992589 - Exception occurred. " + e.getMessage());
            if (tx != null) {
                tx.rollback();
            }
            throw e;
        } finally {
            session.close();
        }
        return response;
    }

    public TimeLapseOperationDataForAllBatchesResponseDTO getTimeLapseOperationDataForAllBatches(TimeLapseOperationDataRequestDTO request, Boolean isFromWarning) throws SQLException{
        TimeLapseOperationDataForAllBatchesResponseDTO response = new TimeLapseOperationDataForAllBatchesResponseDTO();
        List <TimeLapseOperationDataResponseDTO> timeLapseDataListForBatch = new ArrayList<>();
        List <OperationTimeLapseBatchDataDTO> timeLapseEventRows = customElementDao.getOperationTimeLapseBatchList(request.getgOperationPk(), request.getgUiElementPk(), request.getOpCodeRevision(), request.getSnsn(), request.getModulePk());
        if(timeLapseEventRows.isEmpty()  && request.getModulePk() != null) {
            timeLapseEventRows = customElementDao.getOperationTimeLapseBatchList(request.getgOperationPk(), request.getgUiElementPk(), request.getOpCodeRevision(), request.getSnsn(), null);
        }
        List <TimeLapseBatchSelectListRecordDTO> timeLapseBatchSelectList = new ArrayList<>();
        List <TimeLapseOperationDataRowDTO> gridRows = new ArrayList<>();
        if (isFromWarning) {
            timeLapseBatchSelectList = customElementDao.getTimeLapseOperationCollectionBatchListRecords(request.getSnsn(), request.getBusinessUnit(), true);
        }
        for(OperationTimeLapseBatchDataDTO row : timeLapseEventRows){
            GUiElements element = customElementDao.getUiElementByPk(row.getDataSegmentPk());
            GOperation operation = operationDAO.getOperation(row.getOperationCodeCollectionPk());
            if (element != null && operation != null) {
                TimeLapseOperationDataRowDTO timeLapseDataRow = new TimeLapseOperationDataRowDTO();
                timeLapseDataRow.setOperationTimeLapseDataPk(row.getOperationTimeLapseDataPk());
                timeLapseDataRow.setgUiElementsPk(element.getGUiElementsPk());
                timeLapseDataRow.setSegmentName(element.getLabel());
                timeLapseDataRow.setSegmentType(element.getElementType());
                String elementAttributes = customElementDao.getUiElementAttributesString(element.getGUiElementsPk());
                if (elementAttributes != null) {
                    timeLapseDataRow.setAttributes(elementAttributes);
                }
                timeLapseDataRow.setgOperationPk(operation.getGOperationPk());
                timeLapseDataRow.setOperationCode(operation.getOperationCode());
                timeLapseDataRow.setStepOrder(row.getStepOrder());
                timeLapseDataRow.setSubStepOrder(row.getSubStepOrder());
                timeLapseDataRow.setBatchNumber(row.getBatchNumber());
                timeLapseDataRow.setOpCollectionBatchNumber(row.getOpCollectionBatchNumber());

                if (Objects.equals(element.getElementType(), "datetime")) {
                    TimeLapseOperationDataResponseDTO timeLapseOperationData = new TimeLapseOperationDataResponseDTO();
                    if (!isFromWarning && (isNull(timeLapseBatchSelectList) ||  timeLapseBatchSelectList.size() == 0)) {
                        timeLapseBatchSelectList = getTimeLapseBatchSelectList(request.getWorkOrder(),
                            request.getBusinessUnit(), operation.getOperationCode(),
                            row.getStepOrder(), row.getSubStepOrder(), isFromWarning);
                    }
                    if (!isNullorEmpty(row.getOpCollectionBatchNumber())) {
                        timeLapseOperationData.setCompletionDate(getElementDateValue(request.getWorkOrder(),
                                request.getBusinessUnit(), operation.getOperationCode(),
                                row.getStepOrder(), row.getSubStepOrder(), element.getElementId(), row.getOpCollectionBatchNumber(), request.getScreenName()));
                    }
                    timeLapseOperationData.setDateTimeRow(timeLapseDataRow);
                    timeLapseOperationData.setBatchNumber(timeLapseDataRow.getBatchNumber());
                    timeLapseOperationData.setOpCollectionBatchNumber(timeLapseDataRow.getOpCollectionBatchNumber());
                    timeLapseDataListForBatch.add(timeLapseOperationData);
                } else {
                    gridRows.add(timeLapseDataRow);
                }
            }
        }

        response.setAttribute(customElementDao.getUiElementAttributesString(request.getgUiElementPk()));
        response.setgOperationPk(request.getgOperationPk());
        response.setgUiElementsPk(request.getgUiElementPk());
        timeLapseDataListForBatch.forEach((n) -> n.setGridRows(gridRows));
        response.setTimeLapseOperationDataList(timeLapseDataListForBatch);
        response.setTimeLapseBatchSelectList(timeLapseBatchSelectList);
        return response;
    }

    private List<TimeLapseBatchSelectListRecordDTO> getTimeLapseBatchSelectList (String workOrder, String businessUnit, String operationCode, long stepOrder, long subStepOrder, Boolean isFromWarning) {
        try{
            long stepSn = shopFloorDAO.getMinStepSn(workOrder, operationCode, stepOrder, subStepOrder, businessUnit);
            return customElementDao.getTimeLapseOperationCollectionBatchListRecords(stepSn, businessUnit, isFromWarning);
        } catch (NullPointerException e){
            return null;
        }
    }

    public BaseDTO validateRecordAssetInput(RecordAssetNumberValidationRequestDTO request) {
        BaseDTO response = new BaseDTO();
        GtMaster gtMaster = gtMasterDAO.getGtMaster(request.getBusinessUnit(), request.getAssetNumber(), "A");
        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        if(gtMaster == null) {
            response.setMessage("PLEASE_ENTER_A_VALID_ASSET_NUMBER");
            return  response;
        }

        if(("assetNumber".equals(request.getAssetInputType()) || "assetFamily".equals(request.getAssetInputType()))
                && request.getAllowedAssetNumberOrFamily() != null
                && request.getAllowedAssetNumberOrFamily().size() > 0) {

            boolean isInputAssetNumber = ("assetNumber".equals(request.getAssetInputType()));
            boolean isAllowedAssetNumberOrFamily = false;
            if (isInputAssetNumber) {
                isAllowedAssetNumberOrFamily = request.getAllowedAssetNumberOrFamily().contains(gtMaster.getToolNum());
            } else {
                //Should be asset family then
                isAllowedAssetNumberOrFamily = request.getAllowedAssetNumberOrFamily().contains(gtMaster.getToolFamily());
            }

            if(!isAllowedAssetNumberOrFamily) {
                response.setMessage("PLEASE_ENTER_A_VALID_ASSET_NUMBER_FOR_THE_SPECIFIED_GROUP");
                return  response;
            }
        }
        Date currentDate = dateUtils.getCurrentUTCDate();
        boolean hasOverDueCal = gtMaster.getCalDueDate() != null && !currentDate.before(gtMaster.getCalDueDate());
        if (hasOverDueCal) {
            response.setMessage("ASSET_NUMBER_IS_DUE_FOR_CAL_AND_OR_PM_CANNOT_BE_USED");
            return  response;
        }

        List<GtPreventMaintenance> preventMaintenances = gtPreventMaintenanceDAO.getGtPreventMaintenance(gtMaster.getBusinessUnit(), gtMaster.getToolNum(), 0);
        boolean hasOverDuePM = preventMaintenances.stream().anyMatch(x -> x.getPmDueDate() != null && currentDate.after(x.getPmDueDate()));
        if(hasOverDuePM) {
            response.setMessage("ASSET_NUMBER_IS_DUE_FOR_CAL_AND_OR_PM_CANNOT_BE_USED");
            return  response;
        }

        GtStatus gtStatus = toolDAO.getToolStatus(gtMaster.getGtStatusCode(), businessUnits);
        if (gtStatus != null && "T".equals(gtStatus.getPreventModUsage())) {
            String message = PropertyUtil.getString("ASSET_NUMBER_HAS_ASSET_STATUS_THAT_PREVENTS_USE");
            message = message.replace("%1%", gtStatus.getGtStatusCode());
            response.setMessage(message);
            return response;
        }

        List<String> buList = new ArrayList<>();
        buList.add(gtMaster.getBusinessUnit());
        GtType gtType = toolDAO.getGtType(gtMaster.getGtype(), buList);
        if (gtType != null &&  "F".equals(gtType.getAlwRecToolIfCalFail()) && "F".equals(gtMaster.getPassFail())) {
            response.setMessage("ASSET_NUMBER_FAILED_CALIBRATION_INSPECTION_AND_CANNOT_BE_USED");
            return response;
        }

        return response;
    }

    public BaseDTO validateAllRecordAssetElementData(ValidateAllRecordAssetElementDataRequestDTO request) throws Exception {
        BaseDTO response = new BaseDTO();
        Map<String, String> errorMap = new HashMap<>();
        request.getRecordAssets().forEach(element -> {
            String errorMessage = validateRecordAssetInput(element).getMessage();
            if(!Strings.isBlank(errorMessage)) {
                errorMap.putIfAbsent(element.getSubElementId(), errorMessage);
            }
        });

        if(!errorMap.isEmpty()) {
            response.setMessage(new ObjectMapper().writeValueAsString(errorMap));
        }
        return  response;
    }

    public List<SnAssetCustomData> findSnAssetCustomDataRecordsFromCustomElementDataList(List <SnCustomData> customElementsData, String batchNumber) {
        List<SnAssetCustomData> assetCustomDataList = new ArrayList<>();
        customElementsData = customElementsData.stream().filter(record -> (batchNumber == null || batchNumber.equals(record.getBatchNumber()))).collect(Collectors.toList());
        List<Long> customElementPks = customElementsData.stream().map(SnCustomData :: getSnCustomDataPk).collect(Collectors.toList());
        if(!customElementPks.isEmpty()) {
            assetCustomDataList.addAll(shopFloorDAO.getSnAssetCustomDataListBySnCustomPkList(customElementPks));
        }
        return assetCustomDataList;
    }

    public List<SnCustomData> findUndefinedAssetCustomDataRecordsFromCustomElementDataList(List <SnCustomData> customElementsData, String batchNumber) {
        List<SnCustomData> undefinedAssetCustomDataList = new ArrayList<>();
        customElementsData = customElementsData.stream().filter(record -> (batchNumber == null || batchNumber.equals(record.getBatchNumber()))).collect(Collectors.toList());
        List<Long> customElementPks = customElementsData.stream().map(SnCustomData :: getSnCustomDataPk).collect(Collectors.toList());
        if(!customElementPks.isEmpty()) {
            undefinedAssetCustomDataList.addAll(shopFloorDAO.getUndefinedAssetCustomDataListBySnCustomPkList(customElementPks));
        }
        return undefinedAssetCustomDataList;
    }

    public void updateToolUsageForAssetNumber(WoOperationStepCompletionQtyUpdateRequestDTO request, List<String> batchList, Session session) throws Exception {
        for (SnCustomData elementData : request.getCustomElementsData()) {
            if (!batchList.contains(elementData.getBatchNumber())) {
                continue;
            }
            GUiElements element = customElementDao.getGUiElementsByElementPk(elementData.getGUiElementsFk(), session);
            if (element != null && "recordAsset".equals(element.getElementType())) {
                List<SnAssetCustomData> assetCustomData = new ArrayList<>();
                if (elementData.getSnCustomDataPk() > 0) {
                    assetCustomData = shopFloorDAO.getSnAssetCustomDataBySnCustomDataPk(session, elementData.getSnCustomDataPk());
                } else {
                    SnAssetCustomData customData = new SnAssetCustomData();
                    customData.setAssetValue(elementData.getTextValue());
                    assetCustomData.add(customData);
                }
                if(assetCustomData != null && assetCustomData.size() > 0) {
                    if(assetCustomData.size() > 0) {
                        for(SnAssetCustomData custData : assetCustomData) {
                            GtMasterUsage gtMasterUsage = toolDAO.gtMasterUsageForDataSegment(custData.getSnAssetCustomDataPk(), session);
                            RecordToolUsageRequestDTO req = new RecordToolUsageRequestDTO();
                            boolean isToolExists = false;
                            req.setBusinessUnit(elementData.getBusinessUnit());
                            req.setLoginid(userInfo.getLoginId());
                            req.setPartNumber(request.getWorkOrderOperationStep().getPartNumber());
                            req.setWorkOrder(request.getCurrentWoOperationStep().getWorkOrder());
                            req.setOperation(request.getCurrentWoOperationStep().getOperationCode());
                            req.setStepOrder(request.getCurrentWoOperationStep().getStepOrder());
                            req.setStepOrderSub(request.getCurrentWoOperationStep().getStepOrderSub());
                            req.setModuleSn(request.getCurrentWoOperationStep().getStepSn());
                            req.setModule("SFE");
                            if (gtMasterUsage != null ) {
                                if (!gtMasterUsage.getToolNum().equals(custData.getAssetValue())) {
                                    req.setToolNum(gtMasterUsage.getToolNum());
                                    shopFloorDAO.deleteObject(gtMasterUsage, session);
                                    toolUsageService.updateGtMasterAfterDeletingTool(ToolUpdateType.Tool, req, session);
                                } else {
                                    isToolExists = true;
                                }
                            }
                            if (!(isToolExists || custData.getAssetValue() == null || custData.getAssetValue().isEmpty())) {
                                req.setToolNum(custData.getAssetValue());
                                req.setSnAssetCustomDataPk(custData.getSnAssetCustomDataPk());
                                updateToolUsageSN(req, session);
                            }
                        }
                    }
                }
            }
        }
    }


    public boolean initiateMateAllocUpdateBasedOnAssocaitedAssetDataSegments(String workOrder, String businessUnit, List<SnAssetCustomData> assetCustomDataList,
                                                                             List<ImMaterialAllocation> materialAllocationToUpdate, Session session,
                                                                             List<SnCustomData> undefinedAssetCustomDataList) {

        Map<String, Boolean> matAllocUpdateFuncDecisionMap = decideOnMatAllocUpdateBasedOnAssetDataOnOpCompletion(session, assetCustomDataList, businessUnit, undefinedAssetCustomDataList);

        boolean initiateMaterialHandlingLifeFunc = matAllocUpdateFuncDecisionMap.get(EnumTypes.MAT_ALLOC_FUNC_ON_OP_COMPLETION.MAT_HANDLE_LIFE_FUNC.getValue());
        boolean initiateMarkAsCuredFunc = matAllocUpdateFuncDecisionMap.get(EnumTypes.MAT_ALLOC_FUNC_ON_OP_COMPLETION.MARK_AS_CURED_FUNC.getValue());
        boolean needToPeformUpdateOnMatAlloc = initiateMaterialHandlingLifeFunc || initiateMarkAsCuredFunc;

        if(needToPeformUpdateOnMatAlloc) {
            performMatAllocUpdateOnOpCompletion(session, workOrder, businessUnit, initiateMaterialHandlingLifeFunc, initiateMarkAsCuredFunc, materialAllocationToUpdate);
        }
        //if mark as cured function is initiated, that will update all the allocations record as cured
        //therefore the flag will tell calling methods whether all allocation records get updated or not
        return initiateMarkAsCuredFunc;
    }

    public void performMatAllocUpdateOnOpCompletion(Session session, String workOrder, String businessUnit, boolean initiateMaterialHandlingLifeFunc, boolean initiateMarkAsCuredFunc, List<ImMaterialAllocation> materialAllocationToUpdate) {
        List<ImMaterialAllocation> materialAllocations = session != null ?
                tcmInventoryDAO.getMaterialAllocationByWorkOrderMaxLl(session, workOrder, businessUnit)
                : tcmInventoryDAO.getMaterialAllocationByWorkOrderMaxLl(workOrder, businessUnit);
        Date now = dateUtils.getCurrentUTCDate();
        String whoModified = userInfo.getLoginId();
        List<Long> materialAllocationPkList = materialAllocations.stream().map(ImMaterialAllocation::getImMaterialAllocationPk).toList();
        List<MaterialAllocationDTO> materialAllocationDetailList = session != null ? tcmInventoryDAO.getMaterialAllocationsWithDetailByPkList(session,
                materialAllocationPkList)
                : tcmInventoryDAO.getMaterialAllocationsWithDetailByPkList(
                materialAllocationPkList);
        Map<String, GItemMasterExt> inventoryAndBuToGItemMasterExtMap = new HashMap<String, GItemMasterExt>();
        for(ImMaterialAllocation matAllocRecord : materialAllocations) {
            if("T".equals(matAllocRecord.getIsCured())) {
                //if the material is already cured, then do nothing
                continue;
            }

            GItemMasterExt gItemMasterExt = null;

            if(initiateMaterialHandlingLifeFunc || initiateMarkAsCuredFunc) {
                gItemMasterExt = getItemMasterExtAssociatedWithInventory(session, matAllocRecord, inventoryAndBuToGItemMasterExtMap);
            }

            //Grab TCM Transaction
            List<String> businessUnitList = session != null ?
                    businessUnitService.getBusinessUnitList(session, matAllocRecord.getBusinessUnit())
                    : businessUnitService.getBusinessUnitList(matAllocRecord.getBusinessUnit());
            TcmTransaction tcmTransaction = temperatureControlledMaterialDAO.getTcmTransactionRecordByTransactionSn(matAllocRecord.getTransactionSn(), businessUnitList);

            boolean needToUpdate = false;
            if(initiateMaterialHandlingLifeFunc) {
                needToUpdate = performMatHandlingLifeFunc(session, matAllocRecord, now, inventoryAndBuToGItemMasterExtMap);
            }
            if(initiateMarkAsCuredFunc) {
                needToUpdate = performMarkAsCuredFuncBasedOnAssetDataUponOpComp(matAllocRecord, now, whoModified, materialAllocationDetailList, tcmTransaction);
            }

            needToUpdate = calculateRemHandlingLifeMinutesCure(session, matAllocRecord,now, initiateMaterialHandlingLifeFunc, initiateMarkAsCuredFunc,
                    gItemMasterExt, tcmTransaction) | needToUpdate;
            
            if(needToUpdate) {
                matAllocRecord.setDateModified(now);
                matAllocRecord.setWhoModified(whoModified);
                materialAllocationToUpdate.add(matAllocRecord);
                if(!isNull(tcmTransaction)) {
                    if (session != null) {
                        shopFloorDAO.saveOrUpdate(session, tcmTransaction);
                    } else {
                        shopFloorDAO.saveOrUpdate(tcmTransaction);
                    }
                }
            }
        }
    }

    public boolean performMarkAsCuredFuncBasedOnAssetDataUponOpComp(ImMaterialAllocation matAllocRecToUpdate, Date now, String whoModified,
                                                                    List<MaterialAllocationDTO> materialAllocationDetailList, TcmTransaction tcmTransaction) {
        setMaterialAllocCuredFields(matAllocRecToUpdate, now, whoModified, materialAllocationDetailList);
        Date matHandlingLifeExpDate = matAllocRecToUpdate.getMatHandlingExpLifeDate();
        if(matHandlingLifeExpDate != null) {
            matAllocRecToUpdate.setRemStagingLifeMinCure(dateUtils.getDifferenceBetweenDatesInMinutes(now, matHandlingLifeExpDate));
            matAllocRecToUpdate.setMatHandlingExpLifeDate(null);
        }
        if(!isNull(tcmTransaction)) {
            tcmTransaction.setRoomTemperatureExpirationDate(null);
        }
        return true;
    }
    
    public String getKeyCombiningBuListAndInvItemNum(List<String> businessUnitList, String inventoryItemNumber) {
        String key = "";
        key = key + inventoryItemNumber + "#";
        if(businessUnitList != null) {
            for(String bu : businessUnitList) {
                key = key + bu + "#";
            }
        }
        return key;
    }

    public boolean performMatHandlingLifeFunc(Session session, ImMaterialAllocation matAllocRecToUpdate, Date now,  Map<String, GItemMasterExt> inventoryAndBuToGItemMasterExtMap) {
        List<String> businessUnitList = session != null ?
                businessUnitService.getBusinessUnitList(session, matAllocRecToUpdate.getBusinessUnit())
                : businessUnitService.getBusinessUnitList(matAllocRecToUpdate.getBusinessUnit());
        GItemMasterExt itemMasterExtRecord = null;
        String keyForItemMasterExtAgainstBuAndInv = getKeyCombiningBuListAndInvItemNum(businessUnitList, matAllocRecToUpdate.getInventoryItemNumber());
        if(inventoryAndBuToGItemMasterExtMap.get(keyForItemMasterExtAgainstBuAndInv) != null) {
            itemMasterExtRecord = inventoryAndBuToGItemMasterExtMap.get(keyForItemMasterExtAgainstBuAndInv);
        } else {
            itemMasterExtRecord = session != null ?
                    shopFloorDAO.getItemMasterExtAssociatedWithInventory(session, matAllocRecToUpdate.getInventoryItemNumber(), businessUnitList)
                    : shopFloorDAO.getItemMasterExtAssociatedWithInventory(matAllocRecToUpdate.getInventoryItemNumber(), businessUnitList);
            inventoryAndBuToGItemMasterExtMap.put(keyForItemMasterExtAgainstBuAndInv, itemMasterExtRecord);
        }
        if(itemMasterExtRecord != null && itemMasterExtRecord.getMatHandlingLifeMinutes() != null && itemMasterExtRecord.getMatHandlingLifeMinutes() > 0) {
            matAllocRecToUpdate.setMatHandlingExpLifeDate(dateUtils.addOrSubtractMinutes(now, itemMasterExtRecord.getMatHandlingLifeMinutes().intValue()));
            return true;
        }
        return false;
    }

    public GItemMasterExt getItemMasterExtAssociatedWithInventory(Session session, ImMaterialAllocation matAllocRecToUpdate, Map<String, GItemMasterExt> inventoryAndBuToGItemMasterExtMap) {
        List<String> businessUnitList = session != null ?
                businessUnitService.getBusinessUnitList(session, matAllocRecToUpdate.getBusinessUnit())
                : businessUnitService.getBusinessUnitList(matAllocRecToUpdate.getBusinessUnit());
        GItemMasterExt itemMasterExtRecord = null;
        String keyForItemMasterExtAgainstBuAndInv = getKeyCombiningBuListAndInvItemNum(businessUnitList, matAllocRecToUpdate.getInventoryItemNumber());
        if(inventoryAndBuToGItemMasterExtMap.get(keyForItemMasterExtAgainstBuAndInv) != null) {
            itemMasterExtRecord = inventoryAndBuToGItemMasterExtMap.get(keyForItemMasterExtAgainstBuAndInv);
        } else {
            itemMasterExtRecord = session != null ?
                    shopFloorDAO.getItemMasterExtAssociatedWithInventory(session, matAllocRecToUpdate.getInventoryItemNumber(), businessUnitList)
                    : shopFloorDAO.getItemMasterExtAssociatedWithInventory(matAllocRecToUpdate.getInventoryItemNumber(), businessUnitList);
            inventoryAndBuToGItemMasterExtMap.put(keyForItemMasterExtAgainstBuAndInv, itemMasterExtRecord);
        }
        return itemMasterExtRecord;
    }

    public boolean calculateRemHandlingLifeMinutesCure(Session session,ImMaterialAllocation matAllocRecToUpdate, Date now,
                                                       boolean initiateMaterialHandlingLifeFunc, boolean initiateMarkAsCuredFunc, GItemMasterExt itemMasterExt, TcmTransaction tcmTransaction) {

        boolean needToUpdate = false;

        if(initiateMaterialHandlingLifeFunc) {
            if(itemMasterExt != null && itemMasterExt.getMatHandlingLifeMinutes() != null && itemMasterExt.getMatHandlingLifeMinutes() > 0
                    && !isNull(tcmTransaction) && tcmTransaction.getHandlingLifeExpirationDate() != null) {
                matAllocRecToUpdate.setRemHandlingLifeMinCure(dateUtils.getDifferenceBetweenDatesInMinutes(now, tcmTransaction.getHandlingLifeExpirationDate()));
                tcmTransaction.setHandlingLifeExpirationDate(null);
                matAllocRecToUpdate.setHandlingLifeExpirationDate(null);
                needToUpdate = true;
            }
        }
        if(initiateMarkAsCuredFunc) {
            if(itemMasterExt != null && itemMasterExt.getMatHandlingLifeMinutes() != null && itemMasterExt.getMatHandlingLifeMinutes() == 0
                    && !isNull(tcmTransaction) && tcmTransaction.getHandlingLifeExpirationDate() != null) {
                matAllocRecToUpdate.setRemHandlingLifeMinCure(dateUtils.getDifferenceBetweenDatesInMinutes(now, tcmTransaction.getHandlingLifeExpirationDate()));
                tcmTransaction.setHandlingLifeExpirationDate(null);
                matAllocRecToUpdate.setHandlingLifeExpirationDate(null);
                needToUpdate = true;
            }
        }


        return needToUpdate;

    }

    public Map<String, Boolean> decideOnMatAllocUpdateBasedOnAssetDataOnOpCompletion(Session session, List<SnAssetCustomData> assetCustomDataList, String businessUnit, List<SnCustomData> undefinedAssetCustomDataList) {
        Map<String, Boolean> matAllocUpdateFuncDecisionMap = new HashMap<String, Boolean>();
        boolean initiateMaterialHandlingLifeFunc = false;
        boolean initiateMarkAsCuredFunc = false;
        List<SnAssetCustomData> assetCustomDataWithAssetValue = assetCustomDataList.stream().filter(assetCustomData -> !isNullorEmpty(assetCustomData.getAssetValue()))
                .collect(Collectors.toList());
        List<String> assetValues = assetCustomDataWithAssetValue.stream().map(SnAssetCustomData :: getAssetValue).collect(Collectors.toList());
        List<SnCustomData> undefinedAssetCustomDataWithAssetValue = undefinedAssetCustomDataList.stream().filter(undefinedAssetCustomData -> !isNullorEmpty(undefinedAssetCustomData.getTextValue()))
                .collect(Collectors.toList());
        List<String> undefinedAssetValues = undefinedAssetCustomDataWithAssetValue.stream().map(SnCustomData :: getTextValue).collect(Collectors.toList());
        assetValues.addAll(undefinedAssetValues);
        if(!assetValues.isEmpty()) {
            List<GtMaster> gtMasterRecords = session != null ?
                    gtMasterDAO.getGtMasterByToolNumList(session, assetValues, businessUnit)
                    : gtMasterDAO.getGtMasterByToolNumList(assetValues, businessUnit);
            if(gtMasterRecords != null && !gtMasterRecords.isEmpty()) {
                //If any asset record is found with "Recording of this Asset in SFE Initiates Mechanical Handling Life Expiration" parameter checked
                //then material handling life function needs to be initiated
                initiateMaterialHandlingLifeFunc = ( gtMasterRecords.stream().filter(assetRecrod -> "T".equals(assetRecrod.getInitMachHandlExpInSfe()))
                        .findAny().orElse(null) ) != null;
                //If any asset record is found with "Recording of this Asset in SFE will set all Allocated Material to be Cured upon Completion of the Associated Operation"
                // parameter checked then mark as cured function needs to be initiated
                initiateMarkAsCuredFunc = ( gtMasterRecords.stream().filter(assetRecrod -> "T".equals(assetRecrod.getSetAllocMatCureOnOpComp()))
                        .findAny().orElse(null) ) != null;

            }
        }
        matAllocUpdateFuncDecisionMap.put(EnumTypes.MAT_ALLOC_FUNC_ON_OP_COMPLETION.MAT_HANDLE_LIFE_FUNC.getValue(), initiateMaterialHandlingLifeFunc);
        matAllocUpdateFuncDecisionMap.put(EnumTypes.MAT_ALLOC_FUNC_ON_OP_COMPLETION.MARK_AS_CURED_FUNC.getValue(), initiateMarkAsCuredFunc);
        return matAllocUpdateFuncDecisionMap;
    }

    public void markMaterialAllocationAsCured(Session session, WoOperationStepCompletionQtyUpdateRequestDTO request, List<ImMaterialAllocation> matAllocsToBeUpdated) {
        List<ImMaterialAllocation> associatedAllocations = session != null ?
                shopFloorDAO.findMaterialAllocationWithCompletionsSerials(session, request.getWorkOrderOperationStep().getWorkOrder(), request.getWorkOrderOperationStep().getStepOrder(), request.getWorkOrderOperationStep().getStepOrderSub(),
                request.getWorkOrderOperationStep().getBusinessUnit(), request.getSerialNumbers())
                : shopFloorDAO.findMaterialAllocationWithCompletionsSerials(request.getWorkOrderOperationStep().getWorkOrder(), request.getWorkOrderOperationStep().getStepOrder(), request.getWorkOrderOperationStep().getStepOrderSub(),
                request.getWorkOrderOperationStep().getBusinessUnit(), request.getSerialNumbers());
        Date now = dateUtils.getCurrentUTCDate();
        String whoModified = userInfo.getLoginId();
        if(request.getAllocationToCure() != null && request.getAllocationToCure().size() > 0) {
            associatedAllocations.addAll(request.getAllocationToCure());
        }
        List<Long> materialAllocatinPkList = associatedAllocations.stream().map(ImMaterialAllocation::getImMaterialAllocationPk).toList();
        List<MaterialAllocationDTO> materialAllocationDetailList = session != null ? tcmInventoryDAO.getMaterialAllocationsWithDetailByPkList(session,materialAllocatinPkList)
                : tcmInventoryDAO.getMaterialAllocationsWithDetailByPkList(materialAllocatinPkList);
        if(associatedAllocations != null && associatedAllocations.size() > 0) {
            for(ImMaterialAllocation material : associatedAllocations) {
                ImMaterialAllocation matAllocRecordFromUpdateQueue = matAllocsToBeUpdated.stream().filter(matAlloc -> matAlloc.getImMaterialAllocationPk() == material.getImMaterialAllocationPk())
                        .findAny().orElse(null);
                if(matAllocRecordFromUpdateQueue != null) {
                    setMaterialAllocCuredFields(matAllocRecordFromUpdateQueue, now, whoModified, materialAllocationDetailList);
                } else {
                    setMaterialAllocCuredFields(material, now, whoModified, materialAllocationDetailList);
                    matAllocsToBeUpdated.add(material);
                }
            }
        }
    }

    public void setMaterialAllocCuredFields(ImMaterialAllocation materialAllocation, Date now, String whoModified,
                                            List<MaterialAllocationDTO> materialAllocationDetailList) {
        materialAllocation.setIsCured("T");
        materialAllocation.setDateCured(now);
        MaterialAllocationDTO recordDetails = materialAllocationDetailList.stream().filter(item ->
                item.getImMaterialAllocationPk() == materialAllocation.getImMaterialAllocationPk())
                .findAny().orElse(null);
        if (recordDetails != null && recordDetails.getRoomTemperatureExpirationDate() != null) {
            long remRoomMin = com.tiptech.tipqadatamodel.util.DateUtils.getDifferenceBetweenDatesInMinutes(materialAllocation.getDateCured(), recordDetails.getRoomTemperatureExpirationDate());
            materialAllocation.setRemRoomMinAtCure(remRoomMin);
        }
        materialAllocation.setCureLoginId(whoModified);
    }

    public MatAllocCureValidationForWoResponseDTO validateMaterialCureForWorkOrder(WoOperationStepCompletionQtyUpdateRequestDTO request) {
        MatAllocCureValidationForWoResponseDTO response = new MatAllocCureValidationForWoResponseDTO();
        List<ImMaterialAllocation> woMaterialAllocations = tcmInventoryDAO.getNotCuredMaterialAllocationForWorkOrder(request.getWorkOrderOperationStep().getWorkOrder(),
                request.getWorkOrderOperationStep().getBusinessUnit());
        boolean allCured = true;
        if(woMaterialAllocations != null && woMaterialAllocations.size() > 0) {
            List<ImMaterialAllocation> matAllocAssociatedToCurrentOp = shopFloorDAO.findMaterialAllocationWithCompletionsSerials(request.getWorkOrderOperationStep().getWorkOrder(), request.getWorkOrderOperationStep().getStepOrder(), request.getWorkOrderOperationStep().getStepOrderSub(),
                    request.getWorkOrderOperationStep().getBusinessUnit(), request.getSerialNumbers());
            //Remove operation specific allocation from all allocation list
            List<Long> opSpecificAllocPks = matAllocAssociatedToCurrentOp.stream().map(ImMaterialAllocation::getImMaterialAllocationPk).collect(Collectors.toList());
            woMaterialAllocations = woMaterialAllocations.stream().filter(record -> !opSpecificAllocPks.contains(new Long(record.getImMaterialAllocationPk()))).collect(Collectors.toList());
            if(woMaterialAllocations.size() > 0) {
                allCured = false;
            }
        }
        response.setValidationSuccess(allCured);
        response.setNotCuredMatAllocs(woMaterialAllocations);
        return response;
    }

    public GetSfeBatchRecordsByPksResponseDTO getSfeBatchRecordsByPks(GetSfeBatchesByPksRequestDTO request) {
        GetSfeBatchRecordsByPksResponseDTO response = new GetSfeBatchRecordsByPksResponseDTO();
        List<SfeBatchRecords> batchRecords = new ArrayList<>();
        if(request.getBatchRecordPks() != null && request.getBatchRecordPks().size() > 0) {
            batchRecords = shopFloorDAO.getBatchRecordsByPks(request.getBatchRecordPks());
        }
        response.setBatchRecords(batchRecords);
        return response;
    }

    public GetGroupManagementWoListResponseDTO getSfeBatchMangementWoListing(GetGroupManagementWoListRequestDTO request) throws Exception {
        GetGroupManagementWoListResponseDTO response = new GetGroupManagementWoListResponseDTO();
        if(request.getGroupNumber() != null) {
            List<SfeWorkOrderGroups> groupRecords = shopFloorDAO.getGroupListByGroupNumberAndBu(request.getGroupNumber(),
                    request.getBusinessUnit());
            if(groupRecords != null && groupRecords.size() > 0) {
                List<OperationStepBatchDTO> groupListing = new ArrayList<>();
                for(SfeWorkOrderGroups record: groupRecords) {
                    GWorkOrderOperationSteps operationStep  = workOrderDAO.getLatestWorkOrderOperationStepBySnsnAndBu(record.getSnsn(), record.getBusinessUnit());
                    if(operationStep != null) {
                        List<String> buList = businessUnitService.getChildParentBusinessUnitList(userInfo.getBusinessUnit());
                        GWorkOrders workOrderData = workOrderDAO.getActiveWorkOrder(operationStep.getWorkOrder(), buList);
                        if(workOrderData != null) {
                            GItemMaster partDetail = itemDAO.getItemMaster(workOrderData.getPartNumber(), workOrderData.getBusinessUnit());
                            GItemMasterExt partDetailExt = partDetail != null ? itemDAO.getItemMasterExtByPk(partDetail.getGItemMasterPk()) :  null;
                            OperationStepBatchDTO batchDto = new OperationStepBatchDTO();
                            BeanUtils.copyProperties(operationStep, batchDto);
                            batchDto.setWorkOrder(workOrderData.getWorkOrder());
                            batchDto.setPartNumber(workOrderData.getPartNumber());
                            batchDto.setPlanNumber(workOrderData.getPlanNumber());
                            batchDto.setPlanRevision(workOrderData.getPlanRevision());
                            batchDto.setPartDesc(partDetail != null ? partDetail.getPartDesc() : null);
                            batchDto.setPartRevision(partDetail != null ? partDetail.getPartRevision() : null);
                            batchDto.setManufacturingPlanRequired(partDetailExt != null ? partDetailExt.getManufacturingPlanRequired() : null);
                            batchDto.setWorkOrderQty(workOrderData.getOrderQty());
                            batchDto.setRoutingNumber(workOrderData.getTemplateRouteNumberUsed());
                            batchDto.setTemplateRouteCodeUsed(workOrderData.getTemplateRouteCodeUsed());
                            batchDto.setTemplateRouteRevUsed(workOrderData.getTemplateRouteRevUsed());
                            batchDto.setHostOrganization(workOrderData.getHostOrganization());
                            batchDto.setOpenNcCount(workOrderDAO.getOpenNcCountOfAWorkOrderOperationStep(operationStep.getWorkOrder(), operationStep.getOperationCode(),
                                    operationStep.getStepOrder(), operationStep.getStepOrderSub(), operationStep.getBusinessUnit()));
                            batchDto.setClosedNcCount(workOrderDAO.getClosedNcCountOfAWorkOrderOperationStep(operationStep.getWorkOrder(), operationStep.getOperationCode(),
                                    operationStep.getStepOrder(), operationStep.getStepOrderSub(), operationStep.getBusinessUnit()));
                            batchDto.setOpenFailchainNcCount(workOrderDAO.getFailedChainNcCountOfAWorkOrderOperationStep(operationStep.getWorkOrder(), operationStep.getOperationCode(),
                                    operationStep.getStepOrder(), operationStep.getStepOrderSub(), operationStep.getBusinessUnit()));
                            BeanUtils.copyProperties(record, batchDto);
                            if (record.getGroupNoteMtsn() > 0) {
                                MemoRequestDTO memoReq = new MemoRequestDTO();
                                memoReq.setModuleType("SN");
                                memoReq.setMtsn(record.getGroupNoteMtsn());
                                memoReq.setrStatus("A");
                                memoReq.setBusinessUnit(userInfo.getBusinessUnit());
                                batchDto.setGroupNoteText(memoService.getMemoText(memoReq, record.getBusinessUnit()).getMemoHtml());
                            }
                            batchDto.setGworkOrderOperStepsPk(operationStep.getGWorkOrderOperStepsPk());
                            batchDto.setMinStepSn(shopFloorDAO.getMinStepSn(operationStep.getWorkOrder(), operationStep.getOperationCode(), operationStep.getStepOrder(), operationStep.getStepOrderSub(), operationStep.getBusinessUnit()));
                            GOperation operationData = operationDAO.getOperationByRev(operationStep.getOperationCode(), buList, operationStep.getOpcodeRevision());
                            if(operationData != null) {
                                batchDto.setgOperationPk(operationData.getGOperationPk());
                                batchDto.setAllowProcessPreReleaseTcm(operationData.getAllowProcessPreReleaseTcm());
                                batchDto.setPreventIfPriorIncomplete(operationData.getPreventIfPriorIncomplete());
                                batchDto.setReqSfeWitness(operationData.getReqSfeWitness());
                                batchDto.setWarnOfOpenNc(operationData.getWarnOfOpenNc());
                                batchDto.setAllowProWOpennc(operationData.getAllowProWOpennc());
                                batchDto.setMinToolsRequired(operationData.getMinToolsRequired());
                                batchDto.setReqToolUsage(operationData.getReqToolUsage());
                                batchDto.setReworkStep(operationStep.getReworkStep());
                                batchDto.setStepOrderAttachmentGrp(operationStep.getStepOrderAttachmentGrp());
                                batchDto.setGOperationHistPk(operationData.getGOperationHistPk());
                                batchDto.setOpCodeBusinessUnit(operationData.getBusinessUnit());
                            }
                            List<String> businessUnitList = new ArrayList<>();
                            businessUnitList.add(record.getBusinessUnit());
                            List<SfeBatchRecords> batchesCreatedForStep = shopFloorDAO.getBatchRecordsBySnsn(record.getSnsn(), businessUnitList);
                            if(batchesCreatedForStep != null && batchesCreatedForStep.size() > 0) {
                                List<String> batchNumbers = new ArrayList<>();
                                List<Long> consumedSerialPks = new ArrayList<>();
                                BigDecimal totalAssignedQty = BigDecimal.ZERO;
                                for(SfeBatchRecords stepBatch : batchesCreatedForStep) {
                                    List<SfeBatchToSerialNums> serialNumsPerBatch = shopFloorDAO.getSerialNumbersListPerBatch(stepBatch.getSfeBatchRecordsPk());
                                    if(record.getBatchNumber() != null && stepBatch.getBatchNumber().equals(record.getBatchNumber())) {
                                        batchDto.setQuantity(stepBatch.getQuantity().longValue());
                                        String[] propertiesToSkip = {"quantity"};
                                        BeanUtils.copyProperties(stepBatch, batchDto, propertiesToSkip);
                                        batchDto.setBatchRevision(stepBatch.getRevision());
                                        batchDto.setSerialNumbersAssociatedToBatch(serialNumsPerBatch);
                                    }
                                    if(serialNumsPerBatch != null && serialNumsPerBatch.size() > 0) {
                                        consumedSerialPks.addAll(serialNumsPerBatch.stream().map(SfeBatchToSerialNums::getgSerialAssignPk).collect(Collectors.toList()));
                                    }
                                    totalAssignedQty = totalAssignedQty.add(stepBatch.getQuantity());
                                    batchNumbers.add(stepBatch.getBatchNumber());
                                }
                                Collections.sort(batchNumbers);
                                batchDto.setLastCreatedBatchNumber(batchNumbers.get(batchNumbers.size() - 1));
                                BigDecimal availableQty = operationStep.getStepQty().subtract(totalAssignedQty);
                                batchDto.setAvailableQtyForStep(availableQty.longValue());
                                batchDto.setConsumedSerialPks(consumedSerialPks);
                            } else {
                                batchDto.setAvailableQtyForStep(operationStep.getStepQty().longValue());
                                batchDto.setLastCreatedBatchNumber("000");
                            }

                            groupListing.add(batchDto);
                        }
                    }
                }
                response.setGroupListing(groupListing);
            }
        }
        return response;
    }

    public SfeWorkOrderGroupsCreateResponseDTO createSfeWorkOrderGroups(SfeWorkOrderGroupsCreateRequestDTO request) throws Exception {
        SfeWorkOrderGroupsCreateResponseDTO response = new SfeWorkOrderGroupsCreateResponseDTO();
        List<SfeWorkOrderGroups> newWorkOrderGroupList = new ArrayList<>();
        if (!isNull(request.getGroupCreateInfoList()) && !request.getGroupCreateInfoList().isEmpty()) {
            String groupNumber = "";
            Date currentDate = dateUtils.getCurrentUTCDate();
            if(request.getGroupNumber() != null) {
                groupNumber = request.getGroupNumber();
            } else {
                ZNextId nextGroupNumber= workOrderOperationStepsDAO.getNext("SFE_WORK_ORDER_GROUPS", request.getBusinessUnit(),
                        "GROUP_NUMBER");
                String groupNo = String.valueOf(nextGroupNumber.getNextId());
                Calendar cal = Calendar.getInstance();
                cal.setTime(currentDate);
                int month = cal.get(Calendar.MONTH) + 1;
                String monthString = month < 10 ? "0" : "";
                monthString += Integer.toString(month);
                String groupString = "000000000".substring(groupNo.length()) + groupNo;
                groupNumber = monthString + "-" + groupString;
            }
            List<SfeBatchRecordsDTO> batchRecordDtos = new ArrayList<>();
            Map<Long, String> snsnToHighestBatchNumber = new HashMap<>();
            for (SfeGroupCreateDTO groupCreateDTO : request.getGroupCreateInfoList()) {
                SfeWorkOrderGroups workOrderGroup = new SfeWorkOrderGroups();
                workOrderGroup.setGroupNumber(groupNumber);
                workOrderGroup.setRevision(1);
                workOrderGroup.setWhoModified(userInfo.getLoginId());
                workOrderGroup.setDateModified(currentDate);
                workOrderGroup.setGroupStatus("O");
                workOrderGroup.setBusinessUnit(request.getBusinessUnit());
                workOrderGroup.setGroupQuantity(groupCreateDTO.getGroupQuantity());
                workOrderGroup.setSnsn(groupCreateDTO.getMinStepSn());
                workOrderGroup.setSerialNum(groupCreateDTO.getSerialNumber());
                if(groupCreateDTO.getSerialNumber() != null && groupCreateDTO.getgSerialAssignPk() != 0) {
                    //serialized group row, the quantity is 1 and a batch should automatically be created for a single quantity
                    SfeBatchRecordsDTO batchDto = getBatchRecordDtoToAssociateWithGroup(groupCreateDTO, request.getBusinessUnit(), currentDate, snsnToHighestBatchNumber);
                    batchRecordDtos.add(batchDto);
                    if(batchDto.getBatchReocord() != null) {
                        workOrderGroup.setBatchNumber(batchDto.getBatchReocord().getBatchNumber());
                    }
                }
                newWorkOrderGroupList.add(workOrderGroup);
            }
            shopFloorDAO.saveOrUpdateSfeWorkOrderGroupsList(newWorkOrderGroupList, true, batchRecordDtos, null);
        }
        response.setSfeWorkOrderGroupList(newWorkOrderGroupList);
        return response;
    }

    private SfeBatchRecordsDTO getBatchRecordDtoToAssociateWithGroup(SfeGroupCreateDTO groupCreateDTO, String businessUnit, Date currentDate, Map<Long, String> snsnToHighestBatchNumber) {
        SfeBatchRecordsDTO batchDto = new SfeBatchRecordsDTO();
        SfeBatchRecords batchRecord = new SfeBatchRecords();
        SfeBatchToSerialNums batchToSerialNums = new SfeBatchToSerialNums();
        List<SfeBatchToSerialNums> serialNumRelations = new ArrayList<>();
        int lastCreatedBatchNum = 0;
        List<String> businessUnitList = new ArrayList<>();
        businessUnitList.add(businessUnit);
        if(snsnToHighestBatchNumber.get(groupCreateDTO.getMinStepSn()) != null) {
            lastCreatedBatchNum = Integer.parseInt(snsnToHighestBatchNumber.get(groupCreateDTO.getMinStepSn()));
        } else {
            List<SfeBatchRecords> batchesCreatedForStep = shopFloorDAO.getBatchRecordsBySnsn(groupCreateDTO.getMinStepSn(), businessUnitList);
            if(batchesCreatedForStep != null && batchesCreatedForStep.size() > 0) {
                List<String> batchNumbers = new ArrayList<>();
                for(SfeBatchRecords stepBatch : batchesCreatedForStep) {
                    batchNumbers.add(stepBatch.getBatchNumber());
                }
                Collections.sort(batchNumbers);
                lastCreatedBatchNum = Integer.parseInt(batchNumbers.get(batchNumbers.size() - 1));
            }
        }
        String batchNumber = Integer.toString(lastCreatedBatchNum + 1);
        if(batchNumber.length() == 1) {
            batchNumber = "00" + batchNumber;
        } else if(batchNumber.length() == 2) {
            batchNumber = "0" + batchNumber;
        }
        snsnToHighestBatchNumber.put(groupCreateDTO.getMinStepSn(), batchNumber);
        batchRecord.setBatchNumber(batchNumber);
        batchRecord.setRevision(1L);
        batchRecord.setDateModified(currentDate);
        batchRecord.setWhoModified(userInfo.getLoginId());
        batchRecord.setSnsn(groupCreateDTO.getMinStepSn());
        batchRecord.setStatus("O");
        batchRecord.setQuantity(BigDecimal.ONE);
        batchRecord.setBusinessUnit(businessUnit);

        batchToSerialNums.setrStatus("A");
        batchToSerialNums.setgSerialAssignPk(groupCreateDTO.getgSerialAssignPk());
        batchToSerialNums.setDateModified(currentDate);
        batchToSerialNums.setWhoModified(userInfo.getLoginId());
        serialNumRelations.add(batchToSerialNums);

        batchDto.setBatchReocord(batchRecord);
        batchDto.setIsNewBatch(true);
        batchDto.setSerialNumbersAssociatedToBatch(serialNumRelations);
        return batchDto;
    }

    public BaseDTO deleteSfeWorkOrderGroupRow(SfeWorkOrderGroupDeleteRequestDTO request) {
        BaseDTO response = new BaseDTO();
        if(request.getGroupNumber() != null) {
            List<Object> deleteObjects = new ArrayList<>();
            SfeWorkOrderGroups workOrderGroupRecord = shopFloorDAO.getWorkOrderGroupBySnsnAndGroupNumber(request.getSnsn(), request.getGroupNumber(), request.getBusinessUnit(), request.getSerialNum());
            if(workOrderGroupRecord != null) {
                if(workOrderGroupRecord.getBatchNumber() != null) {
                    SfeBatchRecords assoicatedBatch = shopFloorDAO.getBatchRecordBySnsnAndBatchNumber(workOrderGroupRecord.getSnsn(), workOrderGroupRecord.getBatchNumber(), workOrderGroupRecord.getBusinessUnit());
                    if(assoicatedBatch != null) {
                        deleteObjects.add(assoicatedBatch);
                        List<SfeBatchToSerialNums> associatedSerialRel = shopFloorDAO.getSerialNumbersListPerBatch(assoicatedBatch.getSfeBatchRecordsPk());
                        if(associatedSerialRel != null && associatedSerialRel.size() > 0) {
                            deleteObjects.addAll(associatedSerialRel);
                        }
                        List<SfeBatchRecordsHist> batchHistory = shopFloorDAO.getBatchRecordsHistoryByBatchPk(assoicatedBatch.getSfeBatchRecordsPk());
                        if(batchHistory != null && batchHistory.size() > 0) {
                            deleteObjects.addAll(batchHistory);
                        }
                        List<SnCustomData> customDataCollectedForTheBatch = shopFloorDAO.getCustomDataListBySnsnAndBatchNumber(assoicatedBatch.getSnsn(), assoicatedBatch.getBatchNumber(), assoicatedBatch.getBusinessUnit());
                        if(customDataCollectedForTheBatch != null && customDataCollectedForTheBatch.size() > 0) {
                            deleteObjects.addAll(customDataCollectedForTheBatch);
                        }
                    }
                }
                List<SfeWorkOrderGroupsHist> groupRecordHist = shopFloorDAO.getGroupRecordsHistByGroupPk(workOrderGroupRecord.getSfeWorkOrderGroupsPk());
                if(groupRecordHist != null && groupRecordHist.size() > 0) {
                    deleteObjects.addAll(groupRecordHist);
                }
                deleteObjects.add(workOrderGroupRecord);
                shopFloorDAO.deleteObjects(deleteObjects);
            }
        }
        return response;
    }

    @Transactional
    public SfeSetWorkingQuantityResponseDTO createSfeBatchWithRemainingQuanitites(SfeSetWorkingQuantityRequestDTO request) throws Exception {
        SfeSetWorkingQuantityResponseDTO response = new SfeSetWorkingQuantityResponseDTO();
        List<SfeWorkOrderGroups> workOrderGroupList = new ArrayList<>();
        if (!isNullorEmpty(request.getGroupNumber()) && !isNull(request.getBatchCreateInfoList())
                && !request.getBatchCreateInfoList().isEmpty()) {
            workOrderGroupList = shopFloorDAO.getGroupListByGroupNumberAndBu(request.getGroupNumber(), request.getBusinessUnit());
            List<SfeWorkOrderGroups> groupsToUpdate = new ArrayList<>();
            List<SfeBatchRecordsDTO> batchesToSave = new ArrayList<>();
            List<OpTimeLapseBatchRel> timeLapseRelationsToSave = new ArrayList<>();
            for (SfeSetWorkingQuantityBatchCreateInfoDTO batchCreateInfo : request.getBatchCreateInfoList()) {
                long snsn = batchCreateInfo.getMinStepSn();
                long quantity = batchCreateInfo.getRemainingQuantity();
                Date currentDate = dateUtils.getCurrentUTCDate();

                SfeWorkOrderGroups workOrderGroup = workOrderGroupList.stream().filter(record ->
                        record.getSnsn() == snsn).findFirst().orElse(null);
                if (!isNull(workOrderGroup)) {
                    workOrderGroup.setGroupQuantity(workOrderGroup.getGroupQuantity() + quantity);
                    workOrderGroup.setRevision(workOrderGroup.getRevision() + 1);
                    workOrderGroup.setWhoModified(userInfo.getLoginId());
                    workOrderGroup.setDateModified(currentDate);
                    workOrderGroup.setBatchNumber(batchCreateInfo.getNewBatchNumber());
                    groupsToUpdate.add(workOrderGroup);
                }
                SfeBatchRecords sfeBatchRecord = new SfeBatchRecords();
                sfeBatchRecord.setBatchNumber(batchCreateInfo.getNewBatchNumber());
                sfeBatchRecord.setRevision(1);
                sfeBatchRecord.setWhoModified(userInfo.getLoginId());
                sfeBatchRecord.setDateModified(currentDate);
                sfeBatchRecord.setStatus("O");
                sfeBatchRecord.setBusinessUnit(request.getBusinessUnit());
                sfeBatchRecord.setQuantity(BigDecimal.valueOf(batchCreateInfo.getRemainingQuantity()));
                sfeBatchRecord.setSnsn(batchCreateInfo.getMinStepSn());
                SfeBatchRecordsDTO sfeBatchRecordsDTO = new SfeBatchRecordsDTO();
                sfeBatchRecordsDTO.setBatchReocord(sfeBatchRecord);

                if (!isNullorEmpty(batchCreateInfo.getOpCollectionBatchNumber())) {
                    OpTimeLapseBatchRel newTimeLapseBatchRel = new OpTimeLapseBatchRel();
                    newTimeLapseBatchRel.setOperationTimeLapseDataPk(batchCreateInfo.getOperationTimeLapseDataPk());
                    newTimeLapseBatchRel.setBatchNumber(batchCreateInfo.getNewBatchNumber());
                    newTimeLapseBatchRel.setOpCollectionBatchNumber(batchCreateInfo.getOpCollectionBatchNumber());
                    newTimeLapseBatchRel.setSnsn(batchCreateInfo.getMinStepSn());
                    newTimeLapseBatchRel.setrStatus("A");
                    newTimeLapseBatchRel.setWhoModified(userInfo.getLoginId());
                    newTimeLapseBatchRel.setDateModified(dateUtils.getCurrentUTCDate());
                    timeLapseRelationsToSave.add(newTimeLapseBatchRel);
                }

                if(!isNull(batchCreateInfo.getSerialAssignPkList()) && !batchCreateInfo.getSerialAssignPkList().isEmpty()) {
                    List<SfeBatchToSerialNums> batchToSerialToSave = new ArrayList<>();
                    for (Long serialAssignPk : batchCreateInfo.getSerialAssignPkList()) {
                        SfeBatchToSerialNums sfeBatchToSerialNums = new SfeBatchToSerialNums();
                        sfeBatchToSerialNums.setgSerialAssignPk(serialAssignPk);
                        sfeBatchToSerialNums.setrStatus("A");
                        sfeBatchToSerialNums.setWhoModified(userInfo.getLoginId());
                        sfeBatchToSerialNums.setDateModified(currentDate);
                        batchToSerialToSave.add(sfeBatchToSerialNums);
                    }
                    sfeBatchRecordsDTO.setSerialNumbersAssociatedToBatch(batchToSerialToSave);
                }
                batchesToSave.add(sfeBatchRecordsDTO);
            }

            shopFloorDAO.saveOrUpdateSfeWorkOrderGroupsList(groupsToUpdate, false, batchesToSave, timeLapseRelationsToSave);
            response.setSfeBatchRecordsList(batchesToSave);
        }
        response.setSfeWorkOrderGroupList(workOrderGroupList);
        return response;
    }

    public GetOpStepsInfoListForGroupCreationResponseDTO verifyOpAndGetStepsListForGroupCreation(GetOpStepsInfoListForGroupCreationRequestDTO req) throws Exception {
        GetOpStepsInfoListForGroupCreationResponseDTO response = new GetOpStepsInfoListForGroupCreationResponseDTO();
        if(req.getOperationCode() != null) {
            GetOperationRecordResponseDTO opValidationResponse = validateOperationCodeForGroupCreation(req.getOperationCode(), req.getBusinessUnit());
            if (!isNullorEmpty(opValidationResponse.getMessage())) {
                response.setMessage(opValidationResponse.getMessage());
                return response;
            }
            response.setOperationRecord(opValidationResponse.getOperationCodeRecord());

            List<String> businessUnitList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
            List<GWorkOrderOperationSteps> stepsWithSpecificOpCode = workOrderDAO.getOpenWoOpStepsListForASpecificOperationCode(
                    req.getOperationCode(), businessUnitList, req.getWorkOrderList());

            if (CollectionUtils.isNotEmpty(stepsWithSpecificOpCode)) {
                List<OpCodeSpecificSerializedGroupCreateInfoDTO> opStepInfoList = new ArrayList<>();
                logger.debug(String.format("verifyOpAndGetStepsListForGroupCreation: Login = %s, Record Count = %d",
                        userInfo.getLoginId(), stepsWithSpecificOpCode.size()));
                Map<String, Pair<GWorkOrders, List<WorkOrderOperationsResponseDTO>>> woAndOpStepInfoMap = new HashMap<>();
                for(GWorkOrderOperationSteps opStep : stepsWithSpecificOpCode) {
                    OpCodeSpecificSerializedGroupCreateInfoDTO opStepInfo = populateSerializedGroupCreateInfoForOpStep(opStep, woAndOpStepInfoMap);
                    opStepInfoList.add(opStepInfo);
                }
                response.setStepsInfoList(opStepInfoList);
            }
        }
        return response;
    }

    public OpCodeSpecificSerializedGroupCreateInfoDTO populateSerializedGroupCreateInfoForOpStep(GWorkOrderOperationSteps opStep,
            Map<String, Pair<GWorkOrders, List<WorkOrderOperationsResponseDTO>>> woAndOpStepInfoMap) throws Exception {
        OpCodeSpecificSerializedGroupCreateInfoDTO stepSpecificInfo = new OpCodeSpecificSerializedGroupCreateInfoDTO();
        stepSpecificInfo.setWorkOrderOperationStep(opStep);

        //Fetch Serial info
        GetGSerialAssignRecordsRequestDTO serialReq = new GetGSerialAssignRecordsRequestDTO();
        serialReq.setBusinessUnit(opStep.getBusinessUnit());
        serialReq.setControlMfg(opStep.getOpControlManufacturing());
        serialReq.setWorkOrder(opStep.getWorkOrder());
        serialReq.setOperation(opStep.getOperationCode());
        serialReq.setStepOrder(opStep.getStepOrder());
        serialReq.setSubStepOrder(opStep.getStepOrderSub());

        GetGSerialAssignRecordsResponseDTO serialResponse = workOrderService.getGSerialAssignRecords(serialReq);
        if(serialResponse != null) {
            BeanUtils.copyProperties(serialResponse, stepSpecificInfo);
        }

        //Fetch minStepSn for getting batch info
        long minStepSn = shopFloorDAO.getMinStepSn(opStep.getWorkOrder(), opStep.getOperationCode(), opStep.getStepOrder(), opStep.getStepOrderSub(), opStep.getBusinessUnit());
        stepSpecificInfo.setMinStepSn(minStepSn);

        if (CollectionUtils.isNotEmpty(stepSpecificInfo.getgSerialUnassigned())) {
            List<SfeWorkOrderGroups> existingGroupsForSerials = shopFloorDAO.getGroupListBySerials(stepSpecificInfo.getgSerialUnassigned(), opStep.getBusinessUnit(), minStepSn);
            stepSpecificInfo.setExistingGroupsForSerials(existingGroupsForSerials);
        }

        //Fetch all operation steps in the wo
        if (woAndOpStepInfoMap.get(opStep.getWorkOrder()) == null) {
            List<String> businessUnitList = businessUnitService.getBusinessUnitList(userInfo.getBusinessUnit());
            GWorkOrders gWorkOrder = workOrderDAO.getGWorkOrder(opStep.getWorkOrder(), opStep.getBusinessUnit());
            WorkOrderOperationRequestDTO workOrderStepReq = new WorkOrderOperationRequestDTO();
            workOrderStepReq.setWorkOrder(opStep.getWorkOrder());
            workOrderStepReq.setBusinessUnit(opStep.getBusinessUnit());
            if(gWorkOrder.getAuditTrailRevision() != null) {
                workOrderStepReq.setAuditTrailRevision(gWorkOrder.getAuditTrailRevision());
            }
            workOrderStepReq.setAllowQueryLbu(userInfo.getConsolidatedSecurityGroup().getAllowQueryLbuCodeMaint());
            stepSpecificInfo.setWorkOrder(gWorkOrder);
            List<WorkOrderOperationsResponseDTO> resultList = workOrderDAO.getWorkOrderOperationsItems(workOrderStepReq, opStep.getBusinessUnit(), businessUnitList, "F");
            if (CollectionUtils.isNotEmpty(resultList)) {
                stepSpecificInfo.setAllStepsInWo(resultList);
            }
            woAndOpStepInfoMap.put(opStep.getWorkOrder(), new Pair<>(gWorkOrder, resultList));
        } else {
            Pair<GWorkOrders, List<WorkOrderOperationsResponseDTO>> woAndOpStepInfo = woAndOpStepInfoMap.get(opStep.getWorkOrder());
            stepSpecificInfo.setWorkOrder(woAndOpStepInfo.getLeft());
            stepSpecificInfo.setAllStepsInWo(woAndOpStepInfo.getRight());
        }

        return stepSpecificInfo;

    }

  public SfeWorkOrderGroupsCreateResponseDTO saveSfeGroupNotes(SaveSfeGroupNotesRequestDTO request) throws Exception {
        SfeWorkOrderGroupsCreateResponseDTO response = new SfeWorkOrderGroupsCreateResponseDTO();
        if (!isNull(request.getGroupList()) && !request.getGroupList().isEmpty()) {

            long groupNoteMtsn = request.getGroupList().get(0).getGroupNoteMtsn();
            if (!isNullorEmpty(request.getGroupNoteText())) {
                groupNoteMtsn = memoService.saveMemoHtml("SN", request.getGroupList().get(0).getBusinessUnit(),
                        request.getGroupNoteText(), request.getGroupList().get(0).getGroupNoteMtsn());
            }

            for (SfeWorkOrderGroups group : request.getGroupList()) {
                group.setGroupNoteMtsn(groupNoteMtsn);
                group.setRevision(group.getRevision() + 1);
                group.setWhoModified(userInfo.getLoginId());
                group.setDateModified(dateUtils.getCurrentUTCDate());
            }
            shopFloorDAO.saveOrUpdateSfeWorkOrderGroupsList(request.getGroupList(), false);
        }
        response.setSfeWorkOrderGroupList(request.getGroupList());
        return response;
    }


    public GetAllOpenGroupsResponseDTO getAllOpenGroupsByBusinessUnit(BaseRequestDTO req) {
        GetAllOpenGroupsResponseDTO response = new GetAllOpenGroupsResponseDTO();
        List<OperationStepBatchDTO> openGroupRecords = new ArrayList<>();
        List<SfeWorkOrderGroups> woGroups = shopFloorDAO.getAllOpenWoGroupsByBu(req.getBusinessUnit());
        if(woGroups != null && woGroups.size() > 0) {
            List<String> businessUnitList = new ArrayList<>();
            businessUnitList.add(req.getBusinessUnit());
            List<String> businessUnitListWithParentBu = businessUnitService.getBusinessUnitList(req.getBusinessUnit());

            Map<String, GWorkOrders> workOrderFetchd = new HashMap<>();
            Map<String, GItemMaster> partDetailFetched = new HashMap<>();
            Map<Long, GWorkOrderOperationSteps> stepsFetched = new HashMap<>();

            for(SfeWorkOrderGroups woGroup : woGroups) {

                OperationStepBatchDTO singleGroupRecord = new OperationStepBatchDTO();
                GWorkOrderOperationSteps specificStep = null;
                GWorkOrders specificWo = null;
                GItemMaster specificPart = null;

                if(stepsFetched.get(woGroup.getSnsn()) == null) {
                    specificStep  = workOrderDAO.getLatestWorkOrderOperationStepBySnsnAndBu(woGroup.getSnsn(), woGroup.getBusinessUnit());
                    stepsFetched.put(woGroup.getSnsn(), specificStep);
                    if(specificStep != null) {
                        if(workOrderFetchd.get(specificStep.getWorkOrder()) == null) {
                            specificWo = workOrderDAO.getActiveWorkOrder(specificStep.getWorkOrder(), businessUnitList);
                            workOrderFetchd.put(specificWo.getWorkOrder(), specificWo);
                        } else {
                            specificWo = workOrderFetchd.get(specificStep.getWorkOrder());
                        }
                        if(specificWo != null) {
                            if(partDetailFetched.get(specificWo.getPartNumber()) == null && specificWo.getPartNumber() != null) {
                                specificPart = itemDAO.getItemMasterActiveInactive(specificWo.getPartNumber(), businessUnitListWithParentBu);
                                partDetailFetched.put(specificWo.getPartNumber(), specificPart);
                            } else {
                                specificPart = partDetailFetched.get(specificWo.getPartNumber());
                            }
                        }
                    }
                } else {
                    specificStep = stepsFetched.get(woGroup.getSnsn());
                    specificWo = workOrderFetchd.get(specificStep.getWorkOrder());
                    specificPart = partDetailFetched.get(specificWo.getPartNumber());
                }

                if(specificWo != null) {
                    singleGroupRecord.setWorkOrderQty(specificWo.getOrderQty());
                    singleGroupRecord.setWorkOrder(specificWo.getWorkOrder());
                    singleGroupRecord.setPartNumber(specificWo.getPartNumber());
                    singleGroupRecord.setPartDesc(specificPart != null ? specificPart.getPartDesc() : null);
                }
                if(specificStep != null) {
                    BeanUtils.copyProperties(specificStep, singleGroupRecord);
                    GOperation operationData = operationDAO.getOperationByRev(specificStep.getOperationCode(), businessUnitListWithParentBu, specificStep.getOpcodeRevision());
                    singleGroupRecord.setOperationDesc(operationData != null ? operationData.getOperationDesc() : null);
                }
                BeanUtils.copyProperties(woGroup, singleGroupRecord);

                openGroupRecords.add(singleGroupRecord);
            }
        }
        response.setGroupListingRecords(openGroupRecords);
        return response;
    }

    public boolean includeSpecInstWithPlanZeroForCommonOperation(GOperation operationCode) {
        return !isNull(operationCode) && "T".equals(operationCode.getCommonOperation()) && "F".equals(operationCode.getCloneAssociatedSpecInst());
    }


    public boolean decideDisableLogicForReverseFunction(TestInspectListRequestDTO req) {
        return !("S".equals(req.getOperationStatus()) || "C".equals(req.getOperationStatus()));
    }

    public ReverseOpStatusResponseDTO reverseWorkOrderOperation(UpdateWorkOrderOperationStepsRequestDTO req) throws Exception {
        ReverseOpStatusResponseDTO response = new ReverseOpStatusResponseDTO();
        long minStepSn = shopFloorDAO.getMinStepSn(req.getWorkOrder(), req.getOperationCode(), req.getStepOrder(), req.getStepOrderSub(), req.getBusinessUnit());
        Date now = dateUtils.getCurrentUTCDate();

        if ("S".equals(req.getOperationStatus())) {
            //Delete associated data segment batches and transactions
            findAndDeleteAllAssocaitedBatchRecordsAndTransactionsForAStep(req.getWorkOrder(), req.getOperationCode(), req.getStepOrder(), req.getStepOrderSub(), req.getBusinessUnit(), now, minStepSn);
        } else if("C".equals(req.getOperationStatus())) {
            //Update Batch Status
            updateBatchStatusForAStep(minStepSn, req.getBusinessUnit(), now, "O");
        }


        if("Y".equals(req.getAltOperation())) {
            req.setOperationStatus("A");
        } else if ("C".equals(req.getOperationStatus())) {
            req.setOperationStatus("S");
            req.setIsStepReversedFromComplete("T");
        } else {
            req.setOperationStatus("W");
        }

        if ("S".equals(req.getOperationStatus())) {
            workOrderDAO.updateGWorkOrderOperationStep("STATUS_AND_REVERSED_COMPLETE", req, null);
        } else {
            /*Even though the method name states start operation but it actually
            updates the operation status of step according to the request dto */
            workOrderDAO.startOperationStep(req, null);
        }

        response.setReversedOperationStatus(req.getOperationStatus());

        return response;
    }

    public void findAndDeleteAllAssocaitedBatchRecordsAndTransactionsForAStep(String workOrder, String operationCode, long stepOrder,
                                                                              long stepOrderSub, String businessUnit, Date now, long minStepSn) throws Exception {
        List<Object> recordsToBeDeleted = new ArrayList<>();

        //Fetch Batch info
        GetSfeBatchRecordsRequestDTO batchReq = new GetSfeBatchRecordsRequestDTO();
        batchReq.setBusinessUnit(businessUnit);
        batchReq.setSnsn(minStepSn);
        batchReq.setWorkOrderSerializable(true);
        GetSfeBatchRecordsResponseDTO batchResponse = getSfeBatchRecords(batchReq);
        if(batchResponse != null && batchResponse.getBatchRecods() != null && batchResponse.getBatchRecods().size() > 0) {
            for(SfeBatchRecordsDTO batchDto : batchResponse.getBatchRecods()) {
                if(batchDto.getBatchReocord() != null) {
                    List<SfeBatchRecordsHist> batchRecordHist = shopFloorDAO.getBatchRecordsHistoryByBatchPk(batchDto.getBatchReocord().getSfeBatchRecordsPk());
                    recordsToBeDeleted.add(batchDto.getBatchReocord());
                    if(batchRecordHist != null && batchRecordHist.size() > 0) {
                        recordsToBeDeleted.addAll(batchRecordHist);
                    }
                }
                if(batchDto.getSerialNumbersAssociatedToBatch() != null && batchDto.getSerialNumbersAssociatedToBatch().size() > 0) {
                    recordsToBeDeleted.addAll(batchDto.getSerialNumbersAssociatedToBatch());
                }
            }

            List<SnCustDataCalcHist> allSnCustCalcHistData = customElementDao.getSnCustCalcHistDataListBySnsn(minStepSn, businessUnit);
            if(allSnCustCalcHistData != null && allSnCustCalcHistData.size() > 0) {
                recordsToBeDeleted.addAll(allSnCustCalcHistData);
            }

            List<SnCustomData> allSnCustomData = shopFloorDAO.getCustomDataListBySnsn(minStepSn, businessUnit);
            if(allSnCustomData != null && allSnCustomData.size() > 0) {
                recordsToBeDeleted.addAll(allSnCustomData);
            }


            //Clear batch info from group records for the step
            List<SfeWorkOrderGroups> workOrderGroupsForTheStep = shopFloorDAO.getWorkOrderGroupBySnsnAndBu(minStepSn, businessUnit);
            if(workOrderGroupsForTheStep != null && workOrderGroupsForTheStep.size() > 0) {
                for(SfeWorkOrderGroups groupRec : workOrderGroupsForTheStep) {
                    groupRec.setBatchNumber(null);
                    groupRec.setWhoModified(userInfo.getLoginId());
                    groupRec.setRevision(groupRec.getRevision() + 1);
                    groupRec.setDateModified(now);
                }
                shopFloorDAO.saveOrUpdateSfeWorkOrderGroupsList(workOrderGroupsForTheStep, false);
            }
        }
        //Delete 0 qty transaction (inserted to maintain integrity while starting the operation)
        List<SnTransHist> transHistRecords = shopFloorDAO.getSnTransHistListForAOpStep(workOrder, operationCode, stepOrder, stepOrderSub, businessUnit);
        transHistRecords = transHistRecords.stream().filter(record -> record.getDateCodeQuantity().equals(0L)).collect(Collectors.toList());
        if(transHistRecords != null && transHistRecords.size() > 0) {
            recordsToBeDeleted.addAll(transHistRecords);
        }

        if(recordsToBeDeleted.size() > 0) {
            shopFloorDAO.deleteObjects(recordsToBeDeleted);
        }
    }

    private void updateBatchStatusForAStep(long minStepSn, String businessUnit, Date now, String status) throws Exception {
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(businessUnit);
        List<SfeBatchRecords> batchRecordList = shopFloorDAO.getBatchRecordsBySnsn(minStepSn, businessUnitList);

        if(batchRecordList != null && batchRecordList.size() > 0) {
            for(SfeBatchRecords batchRecord : batchRecordList) {
                if(batchRecord != null) {
                    batchRecord.setStatus(status);
                    batchRecord.setWhoModified(userInfo.getLoginId());
                    batchRecord.setDateModified(now);
                    batchRecord.setRevision(batchRecord.getRevision() + 1);

                    SfeBatchRecordsHist histRecord = shopFloorDAO.getMaxSfeBatchRecordsHistByRevision(batchRecord.getSnsn(), batchRecord.getBusinessUnit(), batchRecord.getBatchNumber());
                    if(histRecord != null && histRecord.getRevision() >= batchRecord.getRevision()) {
                        batchRecord.setRevision(histRecord.getRevision()+1);
                    }
                    shopFloorDAO.updateOrSaveSfeBatchRecords(batchRecord, false, null, null);
                }
            }

        }
    }

    private OpTimeLapseBatchRel getOpTimeLapseBatchRelInfoForTimeLapseBatchCreation(TimeLapseOperationDataRequestDTO timeLapseElemInfo, String workOrder, boolean isWorkOrderSerializable, String businessUnit) throws Exception {
        TimeLapseOperationDataForAllBatchesResponseDTO timeLapseGridData = getTimeLapseOperationDataForAllBatches(timeLapseElemInfo, false);
        if(timeLapseGridData != null && timeLapseGridData.getTimeLapseOperationDataList() != null
            && timeLapseGridData.getTimeLapseOperationDataList().size() > 0) {
            TimeLapseOperationDataResponseDTO timeLapseOperationData = timeLapseGridData.getTimeLapseOperationDataList().get(0);

            if(timeLapseOperationData.getDateTimeRow() != null) {
                //Fetch datetime operation row batch information
                TimeLapseOperationDataRowDTO dateTimeRow = timeLapseOperationData.getDateTimeRow();
                GetSfeBatchRecordsRequestDTO dateTimeOpBatchReqDto = new GetSfeBatchRecordsRequestDTO();
                dateTimeOpBatchReqDto.setSnsn(shopFloorDAO.getMinStepSn(workOrder, dateTimeRow.getOperationCode(), dateTimeRow.getStepOrder(), dateTimeRow.getSubStepOrder(), businessUnit));
                dateTimeOpBatchReqDto.setWorkOrderSerializable(isWorkOrderSerializable);
                dateTimeOpBatchReqDto.setBusinessUnit(businessUnit);
                GetSfeBatchRecordsResponseDTO dateTimeRowBatchInfo = getSfeBatchRecords(dateTimeOpBatchReqDto);
                OpTimeLapseBatchRel newTimeLapseBatchRel = new OpTimeLapseBatchRel();
                newTimeLapseBatchRel.setBatchNumber("001");
                newTimeLapseBatchRel.setOperationTimeLapseDataPk(dateTimeRow.getOperationTimeLapseDataPk());
                newTimeLapseBatchRel.setSnsn(timeLapseElemInfo.getSnsn());
                newTimeLapseBatchRel.setrStatus("A");
                newTimeLapseBatchRel.setWhoModified(userInfo.getLoginId());
                newTimeLapseBatchRel.setDateModified(dateUtils.getCurrentUTCDate());
                if(dateTimeRowBatchInfo != null && dateTimeRowBatchInfo.getBatchRecods() != null && dateTimeRowBatchInfo.getBatchRecods().size() > 0) {
                    newTimeLapseBatchRel.setOpCollectionBatchNumber(dateTimeRowBatchInfo.getBatchRecods().get(0).getBatchReocord().getBatchNumber());
                } else {
                    //This block will be effective when no batch is yet created for the dateTimeRow
                    //As the work order is single quantity, the date time step can only have a single batch
                    newTimeLapseBatchRel.setOpCollectionBatchNumber("001");
                }
                return newTimeLapseBatchRel;
            }
        }
        return null;
    }

    public GetSpecInstOperationInfoResponseDTO getSpecInstOperationInfo(GetSpecInstOperationInfoRequestDTO req) {
        GetSpecInstOperationInfoResponseDTO response = new GetSpecInstOperationInfoResponseDTO();
        RoutingOpRequestDTO routingOpReq = new RoutingOpRequestDTO();
        BeanUtils.copyProperties(req, routingOpReq);
        RoutingOpResponseDTO routingOpRes = routingCodeService.getRoutingOpCodes(routingOpReq);
        response.setRoutingOpList(routingOpRes.getOperationList());
        List<String> businessUnitList = new ArrayList<>();
        businessUnitList.add(req.getBusinessUnit());
        GOperation specInstOperation = null;
        if(req.getOperationCode() != null) {
            specInstOperation = operationCodeService.getPlanSpecificOperation(req.getOperationCode(), req.getPlanNumber(), req.getPlanRevision(), businessUnitList);
        }
        response.setSpecInstOperation(specInstOperation);

        return response;
    }

    private void writePdf(String filePath, byte[] pdfData) throws IOException {
        OutputStream pdfOutStream = new FileOutputStream(filePath);
        pdfOutStream.write(pdfData);
        pdfOutStream.close();
    }

    public ReportResponseDTO generateProductIdentFunction(SfeProductIdentRequestDTO req) throws JRException, IOException {
        ReportResponseDTO response = new ReportResponseDTO();
        if("Q".equals(req.getLabelOption())) {
            response = generateProductIdentReport(req, null);
        } else if (req.getSerialNumbers() != null && req.getSerialNumbers().size() == 1) {
            response = generateProductIdentReport(req, req.getSerialNumbers().get(0));
        } else if(req.getSerialNumbers() != null && req.getSerialNumbers().size() > 1 && "M".equals(req.getPdfType())){
            try {
                List<JasperPrint> jasperPrintList = new ArrayList<>();
                for(String sn : req.getSerialNumbers()){
                    jasperPrintList.add(generateProductIdentReportJasperPrint(req, sn));
                }
                String fileName;
                if("C".equals(req.getBarcodeLabelOption())) {
                    fileName = "productInfo";
                } else {
                    fileName = "productInfoMatrix";
                }
                fileName = fileName + "_" + req.getWorkOrder() + ".pdf";
                fileName = reportService.removeSpecialCharacters(fileName);
                reportService.exportToPdf(jasperPrintList, response, fileName);
            } catch (Exception e) {
                throw e;
            }
        } else if (req.getSerialNumbers() != null && req.getSerialNumbers().size() > 1 && "S".equals(req.getPdfType())) {
            try {
                String webAppContextPath = context.getRealPath("");
                String topLevelFolderName = req.getWorkOrder();
                topLevelFolderName = reportService.removeSpecialCharacters(topLevelFolderName);
                String compiledReportFilePath = webAppContextPath + "WEB-INF" + File.separator + "reports" + File.separator + "generatedReports" + File.separator + "workOrderProductInfo";
                String topLevelTempFolderPath = compiledReportFilePath + File.separator + topLevelFolderName;
                File file = new File(topLevelTempFolderPath);
                if (!file.mkdirs()){
                    return response;
                }
                for(String sn : req.getSerialNumbers()){
                    ReportResponseDTO pdfReport = generateProductIdentReport(req, sn);
                    writePdf(topLevelTempFolderPath + File.separator + pdfReport.getFilename(), pdfReport.getAttachment());
                }
                File topLevelDir = new File(topLevelTempFolderPath);
                ZipOutputStream configZip = new ZipOutputStream(new FileOutputStream(topLevelTempFolderPath+".zip"));
                reportService.convertToZipIncludingSubFolders(topLevelDir, configZip, topLevelTempFolderPath);
                configZip.close();
                File zipFile = new File(topLevelTempFolderPath+".zip");
                byte[] zipByteArr = Files.readAllBytes(zipFile.toPath());
                response.setAttachment(zipByteArr);
                response.setFilename(topLevelFolderName+".zip");
                if (topLevelDir.exists()) {
                    FileUtils.forceDelete(topLevelDir);
                    System.out.println("Traceable reports folder structure deleted.");
                }
                if (zipFile.exists()) {
                    FileUtils.forceDelete(zipFile);
                    System.out.println("Traceable reports zip file deleted.");
                }
            } catch (Exception e) {
                throw e;
            }
        }
        return response;
    }

    public ReportResponseDTO generateProductIdentReport(SfeProductIdentRequestDTO req, String serialNumber) throws JRException {

        ReportResponseDTO response = new ReportResponseDTO();
        String fileName;
        if("C".equals(req.getBarcodeLabelOption())) {
            fileName = "productInfo";
        } else {
            fileName = "productInfoMatrix";
        }
        String filename = req.getWorkOrder();
        if(!isNullorEmpty(serialNumber)) {
            filename = fileName + "_" + serialNumber;
        }
        filename = reportService.removeSpecialCharacters(fileName);
        JasperPrint jasperPrint = generateProductIdentReportJasperPrint(req, serialNumber);
        reportService.exportToPdf(jasperPrint, response, filename + ".pdf");

        return response;
    }
    public JasperPrint generateProductIdentReportJasperPrint(SfeProductIdentRequestDTO req, String serialNumber) throws JRException {
        String webAppContextPath = context.getRealPath("");
        String fileName;
        if("C".equals(req.getBarcodeLabelOption())) {
            fileName = "productInfo.jasper";
        } else {
            fileName = "productInfoMatrix.jasper";
        }
        String compiledReportFilePath = webAppContextPath + "WEB-INF" + File.separator + "reports" + File.separator + "sfeProductInfo" + File.separator + fileName;
        List<SfeProductIdentDTO> productIdentList = new ArrayList<>();
        SfeProductIdentDTO productIdent = new SfeProductIdentDTO(req.getWorkOrder(), req.getPartNumber());
        GWorkOrders wo = workOrderDAO.getGWorkOrder(req.getWorkOrder(), req.getBusinessUnit());
        GItemMaster item = itemDAO.getGItemMaster(req.getPartNumber(), req.getBusinessUnit());
        if(!isNullorEmpty(serialNumber)) {
            productIdent.setSerialNum(serialNumber);
        } else {
            productIdent.setSerialNum(wo.getOrderQty().toString());
        }
        productIdent.setPartNumberDesc(item.getPartDesc());
        productIdentList.add(productIdent);
        JRBeanCollectionDataSource prodIdentDataSource = new JRBeanCollectionDataSource(productIdentList);
        Map parameters = new HashMap();
        if(!isNullorEmpty(serialNumber)) {
            parameters.put("option", "Serial Number");
        } else {
            parameters.put("option", "Quantity");
        }

        long start = System.currentTimeMillis();
        JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters, prodIdentDataSource);
        System.out.println("Report filling time : " + (System.currentTimeMillis() - start));
        return jasperPrint;
    }

    /**
     * A list of child work orders is being sent from client to either put them in change event under @parentWorkOrder
     * or remove @parentWorkOrder as parent and cancel change event.
     */
    private void setOrUnsetChangeEventParentWorkOrder(String parentWorkOrder, List<GWorkOrders> childWorkOrderList, String businessUnit) throws Exception {
        Date now = dateUtils.getCurrentUTCDate();
        List<GWorkOrdersAudit> workOrdersAuditList = new ArrayList<>();
        GWorkOrders parentWorkOrderObj = workOrderDAO.getGWorkOrder(parentWorkOrder, businessUnit);
        for (GWorkOrders workOrder : childWorkOrderList) {
            if (workOrder.getChangeEventParentWorkOrder() == null) {
                workOrder.setChangeEventParentWorkOrder(parentWorkOrder);
                workOrder.setChangeEventNum(workOrder.getChangeEventNum() + 1);
                workOrder.setPlanApprovalStatus("NEW");
                workOrder.setHoldStepOrder(parentWorkOrderObj.getHoldStepOrder());
                workOrder.setHoldStepOrderSub(parentWorkOrderObj.getHoldStepOrderSub());
            } else {
                workOrder.setChangeEventParentWorkOrder(null);
                workOrder.setChangeEventNum(workOrder.getChangeEventNum() - 1);
                workOrder.setPlanApprovalStatus("APPROVED");
                workOrder.setHoldStepOrder(null);
                workOrder.setHoldStepOrderSub(null);
            }
            updateChangeCommentsToChildWorkOrder(parentWorkOrderObj, workOrder, businessUnit);
            workOrder.setAuditTrailRevision(workOrder.getAuditTrailRevision() + 1);
            workOrder.setWorkOrderRevision(workOrder.getWorkOrderRevision() + 1);
            workOrder.setWhoModifiedRouting(userInfo.getLoginId());
            workOrder.setDateModifiedRouting(now);
            GWorkOrdersAudit workOrderAudit = new GWorkOrdersAudit();
            PropertyHelper.copyProperties(workOrder, workOrderAudit);
            workOrdersAuditList.add(workOrderAudit);
        }
        workOrderDAO.saveOrUpdateObjects(childWorkOrderList);
        workOrderDAO.saveOrUpdateObjects(workOrdersAuditList);
    }

    private void updateChangeCommentsToChildWorkOrder(GWorkOrders parentWorkOrder, GWorkOrders childWorkOrder, String businessUnit) throws Exception {
        String module = "G";
        Long parentMtsn = parentWorkOrder.getChangeCommentsMtsn();
        Long parentAttachGrp = parentWorkOrder.getAttachGrpChangeComments();
        childWorkOrder.setChangeCommentsMtsn(memosDAO.copyMemo(module, isNull(parentMtsn) ? 0 : parentMtsn, businessUnit, module, businessUnit));
        childWorkOrder.setAttachGrpChangeComments(attachmentsDAO.copyAttachmentGroup(module, isNull(parentAttachGrp) ? 0 : parentAttachGrp,
                businessUnit, module, businessUnit));
    }

    public DataSegmentExportListResponseDTO getDataSegmentExportListing(QueryRequestDTO request) throws Exception{
        DataSegmentExportListResponseDTO response = new DataSegmentExportListResponseDTO();
        QueryOptionsDTO qOptions = queryService.processQuery(request.getQueryType(), request.getConditions());
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(userInfo.getBusinessUnit());
        List<DataSegmentExportDTO> segmentListing = shopFloorDAO.getDataSegmentExportListing(qOptions, userInfo.getBusinessUnit(), businessUnitList);
        for(DataSegmentExportDTO segment : segmentListing) {
           timeZoneConvertService.convertTimeZoneForDataSegmentExport(segment);
        }
        deriveDataSegmentSpecificFieldsFromSegmentListing(segmentListing);
        response.setDataSegmentListing(segmentListing);
        return response;
    }

    private void deriveDataSegmentSpecificFieldsFromSegmentListing(List<DataSegmentExportDTO> segmentListing) throws Exception {
        if(segmentListing.size() > 0) {
            long stepSn;
            for(DataSegmentExportDTO segmentRecord : segmentListing) {
                if("customDataCalculation".equals(segmentRecord.getElementType())) {
                    stepSn = shopFloorDAO.getMinStepSn(segmentRecord.getWorkOrder(), segmentRecord.getOperationCode(), segmentRecord.getStepOrder(), segmentRecord.getStepOrderSub(), segmentRecord.getBusinessUnit());
                    handleCustomDataCalculationSegmentTypeForDataSegmentExport(segmentRecord, stepSn);
                } else if("timeLapseEvent".equals(segmentRecord.getElementType())) {
                    stepSn = shopFloorDAO.getMinStepSn(segmentRecord.getWorkOrder(), segmentRecord.getOperationCode(), segmentRecord.getStepOrder(), segmentRecord.getStepOrderSub(), segmentRecord.getBusinessUnit());
                    handleTimeLapseEventTypeForDataSegmentExport(segmentRecord, stepSn);
                } else if("spcDataEntry".equals(segmentRecord.getElementType())) {
                    handleSpcDataEntryTypeForDataSegmentExport(segmentRecord);
                } else if ("textarea".equals(segmentRecord.getElementType()) || "attachmentbarWithTextarea".equals(segmentRecord.getElementType())) {
                    handleTextAreaTypeForDataSegmentExport(segmentRecord);
                }
            }
        }
    }

    private void handleCustomDataCalculationSegmentTypeForDataSegmentExport(DataSegmentExportDTO segmentRecord, long stepSn) throws Exception {
        GetCustomDataCalcRunTimeDataForSnRequestDTO customDataCalcRunTimeReq = new GetCustomDataCalcRunTimeDataForSnRequestDTO();
        customDataCalcRunTimeReq.setSnsn(stepSn);
        customDataCalcRunTimeReq.setBatchNumber(segmentRecord.getBatchNumber());
        customDataCalcRunTimeReq.setElementId(segmentRecord.getElementId());
        customDataCalcRunTimeReq.setBusinessUnit(segmentRecord.getBusinessUnit());
        GetCustomDataCalcRunTimeDataForSnResponseDTO customDataCalcRes = customDataCaptureService.getCustomDataCalcRunTimeDataForSn(customDataCalcRunTimeReq);
        if(customDataCalcRes.getCustomData() != null) {
            segmentRecord.setCustomDataCalcGrid(customDataCalcRes.getCustomData().getCustomDataCalc());
        }
    }

    private void handleTimeLapseEventTypeForDataSegmentExport(DataSegmentExportDTO segmentRecord, long stepSn) throws Exception {
        TimeLapseOperationDataRequestDTO timeLapseOperationDataReq = new TimeLapseOperationDataRequestDTO();
        timeLapseOperationDataReq.setgOperationPk(segmentRecord.getgOperationPk());
        timeLapseOperationDataReq.setgUiElementPk(segmentRecord.getgUiElementsPk());
        timeLapseOperationDataReq.setOpCodeRevision(segmentRecord.getOpCodeRevision());
        timeLapseOperationDataReq.setSnsn(stepSn);
        timeLapseOperationDataReq.setScreenName(segmentRecord.getScreenName());
        timeLapseOperationDataReq.setBusinessUnit(segmentRecord.getBusinessUnit());
        timeLapseOperationDataReq.setWorkOrder(segmentRecord.getWorkOrder());
        TimeLapseOperationDataForAllBatchesResponseDTO timeLapseOpResponse =  getTimeLapseOperationDataForAllBatches(timeLapseOperationDataReq, false);
        if(timeLapseOpResponse.getTimeLapseOperationDataList().size() > 0) {
            TimeLapseOperationDataResponseDTO timeLapseBatchData = timeLapseOpResponse.getTimeLapseOperationDataList().stream().filter(record -> record.getBatchNumber() != null
                    && segmentRecord.getBatchNumber() != null && segmentRecord.getBatchNumber().equals(record.getBatchNumber())).findAny().orElse(null);
            if(timeLapseBatchData != null) {
                segmentRecord.setTimeLapseDateTimeRowCompletionDate(timeLapseBatchData.getCompletionDate());
            }
        }
    }

    private void handleSpcDataEntryTypeForDataSegmentExport(DataSegmentExportDTO segmentRecord) {
        MemoRequestDTO memoReq = new MemoRequestDTO();
        memoReq.setMtsn(segmentRecord.getTextMtsn());
        memoReq.setModuleType("SN");
        memoReq.setrStatus("A");
        memoReq.setBusinessUnit(segmentRecord.getBusinessUnit());
        MemoResponseDTO memoRes = memoService.getMemoText(memoReq, segmentRecord.getBusinessUnit());
        segmentRecord.setSpcDataEntryText(memoRes.getText());
    }

    private List<SnSpecInstructions> filterSpecInstByPlan(long planNumber, long planRevision, GOperation operationCode, List<SnSpecInstructions> instructionList, List<String> businessUnitList) {
        long filterPlanNumber = planNumber;
        long filterPlanRevision = planRevision;

        boolean includeSpecInstWithPlanZero = includeSpecInstWithPlanZeroForCommonOperation(operationCode);
        if (includeSpecInstWithPlanZero) {
            filterPlanNumber = 0;
            filterPlanRevision = 0;
        }

        List<SnSpecInstructions> filteredSpecificInstructions = new ArrayList<>();
        filterSpecInstBySpecInstSn(filterPlanNumber, filterPlanRevision, filteredSpecificInstructions, instructionList, businessUnitList);

        if (filteredSpecificInstructions.isEmpty() && (planNumber != filterPlanNumber || planRevision != filterPlanRevision)) {
            filterSpecInstBySpecInstSn(planNumber, planRevision, filteredSpecificInstructions, instructionList, businessUnitList);
        }

        return filteredSpecificInstructions;
    }

    private void filterSpecInstBySpecInstSn(long planNumber, long planRevision, List<SnSpecInstructions> filteredSpecificInstructions, List<SnSpecInstructions> instructionList, List<String> businessUnitList) {
        filterSpecInstBySpecInstSn(null, planNumber, planRevision, filteredSpecificInstructions, instructionList, businessUnitList);
    }

    private void filterSpecInstBySpecInstSn(Session session, long planNumber, long planRevision, List<SnSpecInstructions> filteredSpecificInstructions, List<SnSpecInstructions> instructionList, List<String> businessUnitList) {
        final List<SnSpecInstructionsExt> instructionsExtList = session != null ?
                shopFloorDAO.getSpecificInstructionExtByPlan(session, planNumber, planRevision, businessUnitList)
                : shopFloorDAO.getSpecificInstructionExtByPlan(planNumber, planRevision, businessUnitList);
        Set<Long> snSpecExtSet = new HashSet<>();
        for (SnSpecInstructionsExt instExt : instructionsExtList) {
            snSpecExtSet.add(instExt.getSpecInstSn());
        }
        for (SnSpecInstructions specInst : instructionList) {
            if (snSpecExtSet.contains(specInst.getSpecInstSn())) {
                filteredSpecificInstructions.add(specInst);
            }
        }
        for (SnSpecInstructions inst : filteredSpecificInstructions) {
            inst.setPlanNumber(planNumber);
            inst.setPlanRevision(planRevision);
        }
    }

    public BaseDTO overrideDataSegment(DataSegmentOverrideRequestDTO request) {
        BaseDTO resp = new BaseDTO();
        DataSegmentSupOverride dataSegmentSupOverride = new DataSegmentSupOverride();
        BeanUtils.copyProperties(request, dataSegmentSupOverride);
        dataSegmentSupOverride.setDateApproved(dateUtils.getCurrentUTCDate());
        if(!isNullorEmpty(request.getComments())) {
            long mtsn = memoService.saveMemo("G", request.getBusinessUnit(), request.getComments(), new Long(0));
            dataSegmentSupOverride.setOverrideMtsn(mtsn);
        }
        shopFloorDAO.saveObject(dataSegmentSupOverride);
        return resp;
    }

    public DataSegmentOverrideResponseDTO getDataSegmentOverrideList(DataSegmentOverrideRequestDTO request) {
        DataSegmentOverrideResponseDTO respose = new DataSegmentOverrideResponseDTO();
        List<DataSegmentSupOverride> overrideList = shopFloorDAO.getDataSegmentSupOverrideList(request.getBatchPk(), request.getElementId(),
                request.getElementRevision(), request.getBusinessUnit());
        for(DataSegmentSupOverride dataSegmentSupOverride : overrideList) {
            MemoRequestDTO memoDto = new MemoRequestDTO("G", "A", dataSegmentSupOverride.getOverrideMtsn());
            memoDto.setBusinessUnit(dataSegmentSupOverride.getBusinessUnit());
            String comment = memoService.getMemoText(memoDto, dataSegmentSupOverride.getBusinessUnit()).getText();
            dataSegmentSupOverride.setComments(comment);
        }
        respose.setDataSegmentSupOverrideList(overrideList);
        return respose;
    }

    private List<SnSpecInstructions> filterSpecInstructions(Session session, List<SnSpecInstructions> instructions, SFEInstructionDataRequestDTO request,
                                                            GOperation operationCode, GWorkOrders workOrder, List<String> buList) {
        List<SnSpecInstructions> resultList = new ArrayList<>();

        if (!isNull(workOrder) && workOrder.getPlanNumber() > 0L && workOrder.getPlanRevision() > 0L) {
            filterSpecInstBySpecInstSn(session, workOrder.getPlanNumber(), workOrder.getPlanRevision(), resultList, instructions, buList);
        }

        if (resultList.isEmpty()
                && !isNull(request.getChangeEventNumber()) && request.getChangeEventNumber() > 0L
                && !isNullorEmpty(request.getWorkOrder())) {
            resultList = instructions.stream().filter(record -> request.getWorkOrder().equals(record.getWorkOrder())).collect(Collectors.toList());
        }
        if (resultList.isEmpty()) {
            if (!isNull(operationCode) && "T".equals(operationCode.getCommonOperation())) {
                filterSpecInstBySpecInstSn(session,0L, 0L, resultList, instructions, buList);
            } else {
                filterSpecInstBySpecInstSn(session, request.getPlanNumber(), request.getPlanRevision(), resultList, instructions, buList);
            }
        }

        return resultList;
    }

    private void handleTextAreaTypeForDataSegmentExport(DataSegmentExportDTO segmentRecord) {
        MemoRequestDTO memoReq = new MemoRequestDTO();
        memoReq.setMtsn(segmentRecord.getTextMtsn());
        memoReq.setModuleType("SN");
        memoReq.setrStatus("A");
        memoReq.setBusinessUnit(segmentRecord.getBusinessUnit());
        MemoResponseDTO memoRes = memoService.getMemoText(memoReq, segmentRecord.getBusinessUnit());
        segmentRecord.setTextVal(memoRes.getMemoHtml());
    }

    public boolean isEligibleForPerformingReverseFunction(TestInspectListRequestDTO req) throws Throwable {
        if (req.getQtyMfg() != null && req.getQtyMfg().compareTo(BigDecimal.ZERO) > 0) {
            return false;
        }
        // NONCONFORM.STEP_ORDER (field 232) and STEP_ORDER_SUB (field 235) are NUMERIC columns.
        // Emitting "STEP_ORDER_SUB = ''" for a null/blank value makes SQL Server throw
        // "Error converting data type varchar to numeric" while fetching the result set (Oracle
        // treats '' as NULL and is unaffected). Include the numeric step / sub-step predicates ONLY
        // when a value is actually supplied, so a missing step/sub-step matches the operation
        // regardless of it. (Forcing a default of 0 would wrongly exclude associated records whose
        // sub-step is non-zero, returning an empty result.)
        String stepOrder = req.getStepOrder() == null ? "" : req.getStepOrder().trim();
        String stepOrderSub = req.getStepOrderSub() == null ? "" : req.getStepOrderSub().trim();

        //Fetch Associated nonconformance records
        QueryRequestDTO ncQueryReq = new QueryRequestDTO();
        ncQueryReq.setQueryType("NC");
        ncQueryReq.setIgnoreSupplierRestriction(true);
        List<String> ncConditions = new ArrayList<>();
        ncConditions.add("{\"columnValue\":121,\"operationValue\":\"31\",\"criteriaValue\":[\"" + req.getWorkOrder() + "\"]}");
        if (!stepOrder.isEmpty()) {
            ncConditions.add("{\"columnValue\":232,\"operationValue\":\"1\",\"criteriaValue\":[\"" + stepOrder + "\"]}");
        }
        if (!stepOrderSub.isEmpty()) {
            ncConditions.add("{\"columnValue\":235,\"operationValue\":\"1\",\"criteriaValue\":[\"" + stepOrderSub + "\"]}");
        }
        ncConditions.add("{\"columnValue\":218,\"operationValue\":\"1\",\"criteriaValue\":[\"" + req.getOperationCode() + "\"]}");
        String conditions = "{\"relation\":\"AND\",\"conditions\":[" + String.join(",", ncConditions) + "]}";
        ncQueryReq.setConditions(conditions);
        NcSQMListResponseDTO associatedNcRecords = nonconformanceListService.queryListNc(ncQueryReq);

        if(associatedNcRecords != null && associatedNcRecords.getNcList() != null && associatedNcRecords.getNcList().size() > 0) {
            return false;
        }

        //fetch associated ip inspect records
        List<String> busUnits = new ArrayList();
        busUnits.add( userInfo.getBusinessUnit() );
        if ( userInfo.getMasterBusinessUnit() != null ) {
            busUnits.add( userInfo.getMasterBusinessUnit() );
        }
        // The IP-inspect and test/inspect lookups require a numeric step / sub-step; treat a missing
        // value as 0 to avoid NumberFormatException. (This path is only reached when no associated NC
        // was found above.)
        long stepOrderNum = stepOrder.isEmpty() ? 0L : Long.parseLong(stepOrder);
        long stepOrderSubNum = stepOrderSub.isEmpty() ? 0L : Long.parseLong(stepOrderSub);
        List<IPInspectRecord> ipList = inspectionDAO.getIPInspectList( busUnits, req.getWorkOrder(), req.getOperationCode(), stepOrderNum, stepOrderSubNum, "", userInfo.getRestrictCustomer() );

        if(ipList != null && ipList.size() > 0) {
            return false;
        }

        //fetch associated serialized test and inspect records
        List<TestInspectDTO> testInspectList = testInspectListDAO.getTestInspectList(req.getWorkOrder(), req.getOperationCode(), (stepOrder.isEmpty() ? "0" : stepOrder), (stepOrderSub.isEmpty() ? "0" : stepOrderSub), req.getBusinessUnit(), req.getMasterBusinessUnit(), req.getSerials());
        if(testInspectList != null && testInspectList.size() > 0) {
            //Filtering out 0 qty transactions as they were not inserted by any inspection
            testInspectList = testInspectList.stream().filter(record ->
                    record.getDateCodeQuantity() != null && !record.getDateCodeQuantity().equals(0L)).collect(Collectors.toList());
            if(testInspectList.size() > 0) {
                return false;
            }
        }

        return true;
    }

    public GetSfeMultipleOperarionClockWarningDataResponseDTO getSfeMultipleOperarionClockWarningData(SFEClockRequestDTO req) {
        GetSfeMultipleOperarionClockWarningDataResponseDTO response = new GetSfeMultipleOperarionClockWarningDataResponseDTO();
        List<SfeClockSubDTO> sfeMultipleOperationClockWarningData = sfeClockDAO.getSfeMultipleOperationClockWarningData(req.getLoginId(), req.getBusinessUnit(), req.getTransactType());
        response.setSfeClockData(sfeMultipleOperationClockWarningData);
        return response;
    }

    private List<Long> getAtSnListForConcatenatedInstruction(List<Long> attachmentGrpList, String businessUnit) throws SQLException {
        AttachmentRequestDTO attachmentRequestDTO = new AttachmentRequestDTO("SN", "A",
                0L, businessUnit);
        attachmentRequestDTO.setAttachmentGrpList(attachmentGrpList);
        List<AttachmentResponseDTO> attResponse = attachmentsService.getAttachmentList(attachmentRequestDTO);
        if (!isNull(attResponse) && !attResponse.isEmpty()) {
            return attResponse.stream().map(AttachmentResponseDTO::getAtSn).collect(Collectors.toList());
        } else {
            return null;
        }
    }

    public GetCustomElementsFromBothOpAndSpecInstResponseDTO getCustomElementsFromBothOpAndSpecInst(SFEInstructionDataRequestDTO request) throws SQLException {
        GetCustomElementsFromBothOpAndSpecInstResponseDTO response = new GetCustomElementsFromBothOpAndSpecInstResponseDTO();
        List<CustomElementDTO> customElementsFromBothOpAndSpecInst = new ArrayList<>();
        customElementsFromBothOpAndSpecInst.addAll(getCustomElementsFromOperation(request));
        customElementsFromBothOpAndSpecInst.addAll(getCustomElementsFromSpecInst(request));
        response.setCustomElementsFromOpAndSpecInst(customElementsFromBothOpAndSpecInst);
        return response;
    }

    public List<CustomElementDTO> getCustomElementsFromOperation(SFEInstructionDataRequestDTO request) throws SQLException {
        CustomElementGetRequestDTO customElemReq = new CustomElementGetRequestDTO(request.getgOperationPk(), request.getOpcodeRevision(),
                request.getBusinessUnit() , "SN","shopData");
        CustomElementGetResponseDTO customElementResponse = customDataCaptureService.getElementsByCustomRecord(customElemReq);
        if(customElementResponse != null && customElementResponse.getElements() != null) {
            return customElementResponse.getElements();
        } else {
            return new ArrayList<CustomElementDTO>(){};
        }
    }

    public List<CustomElementDTO> getCustomElementsFromSpecInst(SFEInstructionDataRequestDTO request) throws SQLException {
        SFEInstructionDataResponseDTO instructionResponse = getInstructionData(request, null);
        List<CustomElementDTO> customElementsFromSpecInst = new ArrayList<>();
        if(instructionResponse != null && instructionResponse.getInstructionData() != null) {
            for(SFEInstructionDTO instructionDTO : instructionResponse.getInstructionData()) {
                customElementsFromSpecInst.addAll(instructionDTO.getCustomElementsData());
            }
        }
        return customElementsFromSpecInst;
    }

    public ExternalClockDataResponseDTO getExtClockedInDataForCurrentLoggedInUser(ExternalClockedInDataRequestDTO request) throws Exception {
        String loginId;
        SfePwadmin sfePwadmin;
        if (request.getLoginId() == null) {
            loginId = userInfo.getLoginId();
            sfePwadmin = securityDAO.getPwadmin( userInfo.getSecurityGroups(), userInfo.getBusinessUnit(), SfePwadmin.class );
        } else {
            loginId = request.getLoginId();
            // get sec group of passed loginID
            List<AcIdSecgrpRel> temp = userDAO.getSecurityGrp(request.getLoginId(), userInfo.getBusinessUnit());
            List secGroups = new ArrayList();
            for(AcIdSecgrpRel secGroup : temp) {
                secGroups.add(secGroup.getSecurityGroup());
            }
            sfePwadmin = securityDAO.getPwadmin( secGroups, userInfo.getBusinessUnit(), SfePwadmin.class );
        }
        ExternalClockDataResponseDTO response = new ExternalClockDataResponseDTO();
        List<ExternalClockData> externalClockData = sfeClockDAO.getExternalClockedInData(loginId, userInfo.getBusinessUnit(),
                sfePwadmin != null ? sfePwadmin.getAllowViewAllWorkOrderTime() : "F");
        List<SfeClockRetDTO> sfeClockData = sfeClockDAO.getSfeClockDataForCurrentLoggedInUser(loginId, userInfo.getBusinessUnit(),
                sfePwadmin != null ? sfePwadmin.getAllowViewAllWorkOrderTime() : "F");
        response.setExternalClockData(externalClockData);
        response.setSfeClockData(sfeClockData);
        return response;
    }
     public boolean isSetEventOffLine( GBusinessUnit businessUnitObj){
            return businessUnitObj != null && businessUnitObj.getgBusinessUnitExt() != null
                    && "T".equals(businessUnitObj.getgBusinessUnitExt().getSendLaborChargingDataExt())
                    && "F".equals(businessUnitObj.getgBusinessUnitExt().getEnableExternalLink());
     }

    public BaseDTO externalClockInOut(ExternalClockDataRequestDTO request) throws Exception {
        BaseDTO response = new BaseDTO();
        GBusinessUnit businessUnitObj = businessUnitDAO.getGBusinessUnit(request.getBusinessUnit());
        List<Long> current = new ArrayList<>();
        for(ExternalClockData clockIn: request.getExternalClockInDataList()) {
            boolean relatedToStep = "L".equals(clockIn.getTimeChargeType());
            GWorkOrderOperationSteps immediateOperationStepFromHost = null;
            if(relatedToStep) {
                immediateOperationStepFromHost =
                        getImmediateOperationStepFromHost(clockIn.getWorkOrder(), clockIn.getStepOrder(), clockIn.getStepOrderSub(), clockIn.getBusinessUnit());
            }
            if (!relatedToStep || !isNull(immediateOperationStepFromHost)) {
                ExternalClockData alreadyClockedIn = sfeClockDAO.getExternalClockedInData(clockIn.getLoginid(), clockIn.getBusinessUnit(),
                            clockIn.getWorkOrder(), clockIn.getStepOrder(), relatedToStep ? immediateOperationStepFromHost.getStepOrderSub(): null, clockIn.getTimeChargeType());

                if (isNull(alreadyClockedIn)) {
                    String timeZoneId = businessUnitDAO.getBuTimeZone(businessUnitObj);
                    clockIn.setClockedOut("F");
                    if(isSetEventOffLine(businessUnitObj)){
                        clockIn.setEventOffline("T");
                    } else {
                        clockIn.setEventOffline("F");
                    }
                    clockIn.setBuTimeZone(timeZoneId);
                    if(clockIn.getClockInOutTime() == null) {
                        clockIn.setClockInOutTime(dateUtils.getCurrentUTCDate());
                    }
                    clockIn.setrStatus("A");
                    clockIn.setIsLocked("F");
                    if(relatedToStep) {
                        clockIn.setWorkCenter(immediateOperationStepFromHost.getWorkCenter());
                        clockIn.setStepOrderSub(immediateOperationStepFromHost.getStepOrderSub());
                        clockIn.setOperationCode(immediateOperationStepFromHost.getOperationCode());
                    }
                    clockIn.setRevisedBy(isNullorEmpty(request.getLoginAuthenticated()) ? clockIn.getLoginid() : request.getLoginAuthenticated());
                    sfeClockDAO.saveOrUpdate(clockIn);
                    current.add(clockIn.getExternalClockDataPk());
                }
            }
        }
        for (ExternalClockData data : request.getExternalClockOutDataList()) {
            boolean relatedToStep = "L".equals(data.getTimeChargeType());
            GWorkOrderOperationSteps immediateOperationStepFromHost = null;
            if (relatedToStep) {
                immediateOperationStepFromHost = getImmediateOperationStepFromHost(data.getWorkOrder(), data.getStepOrder(), data.getStepOrderSub(), data.getBusinessUnit());
            }

            if(relatedToStep && immediateOperationStepFromHost == null) {
                continue;
            }

            ExternalClockData alreadyClockedInData = sfeClockDAO.getExternalClockedInData(data.getLoginid(), data.getBusinessUnit(),
                    data.getWorkOrder(), data.getStepOrder(), relatedToStep ? immediateOperationStepFromHost.getStepOrderSub(): null, data.getTimeChargeType());

            ExternalClockData clockOut = prepareClockoutExternalClockDataToSave(data, businessUnitObj, false);
            clockOut.setClockInOutTime(dateUtils.getCurrentUTCDate());
            if(relatedToStep) {
                clockOut.setWorkCenter(immediateOperationStepFromHost.getWorkCenter());
                clockOut.setStepOrderSub(immediateOperationStepFromHost.getStepOrderSub());
                clockOut.setOperationCode(immediateOperationStepFromHost.getOperationCode());
            }
            clockOut.setRevisedBy(isNullorEmpty(request.getLoginAuthenticated()) ? clockOut.getLoginid() : request.getLoginAuthenticated());
            sfeClockDAO.saveOrUpdate(clockOut);
            current.add(clockOut.getExternalClockDataPk());
            // Update clocked out
            if(!isNull(alreadyClockedInData)) {
                alreadyClockedInData.setClockedOut("T");
                sfeClockDAO.saveOrUpdate(alreadyClockedInData);
            }
        }
        if (shouldSendClockRecordToExternalApi(businessUnitObj) ) {
            ExternalClockResponseDTO clockResponse = sendDataToExternalAPI(current);
            if(clockResponse.getExternalClockData() != null && !"T".equals(clockResponse.getExternalClockData().getEventOffline())) {
                //Display the error to the user only if Event is not offline. This will also fail clock on/off on the screen
                response.setMessage(clockResponse.getMessage());
            }
        }
        return response;
    }

    /**
     * This function will push the clock data to external API - SFT Integration.
     * List<Long> current - This function sends all previously failed data to external API. However, we only need to show the error related to current clock in/out transaction to the user on screen. This parameter contains the primary key of all current clock in/out transaction
     */
    public ExternalClockResponseDTO sendDataToExternalAPI(List<Long> current,
                                                          ExternalClockSendDataToApiFromCronRequestDTO externalSendDataReqDTO,
                                                          List<AgentLogDTO> logs) throws Exception {
        ExternalClockResponseDTO responseObj = new ExternalClockResponseDTO();
        String errorMsg = "";
        GBusinessUnit buObject = null;
        String maxWaitTimeInProperty = PropertyUtil.getSystemPropertiesValue("MAX_WAITING_TIME_FOR_API_RESPONSE");
        int maxWaitTimeForApiResponse = Integer.parseInt(maxWaitTimeInProperty);

        //Get all clock data in the order they were inserted
        List<ExternalClockData> clockDataList = new ArrayList<>();
        boolean isFromCronSchedule = externalSendDataReqDTO != null && externalSendDataReqDTO.isFromCronSchedule();
        if (isFromCronSchedule) {
            buObject = businessUnitDAO.getGBusinessUnit(externalSendDataReqDTO.getAgentInfo().getBusinessUnit());
            clockDataList = sfeClockDAO.getExternalClockDataOffline(null,
                    externalSendDataReqDTO.getAgentInfo().getBusinessUnit(), true);
        } else {
            buObject = businessUnitDAO.getGBusinessUnit(userInfo.getBusinessUnit());
            clockDataList = sfeClockDAO.getExternalClockDataOffline(userInfo.getLoginId(),
                    userInfo.getBusinessUnit(), false);
        }

        boolean isEventOffline = false;
        for (ExternalClockData data : clockDataList) {
            if (isEventOffline) {
                data.setEventOffline("T");
                sfeClockDAO.saveOrUpdate(data);
                continue;
            }

            //Try to acquire lock on the current record so that the crone job does not process the record again.
            if (sfeClockDAO.setLockOnExternalClockRecord(data.getExternalClockDataPk())) {
                try {
                    //LOGIN API BEGIN
                    //1. Get session token
                    URL loginUrl = new URL(buObject.getgBusinessUnitExt().getSftApiBaseUrl() + "/IHTTPLCE/REST/login"); //https://avionics.demo.kronos.com/IHTTPLCE/REST/login
                    HttpURLConnection authConnection = (HttpURLConnection) loginUrl.openConnection();
                    authConnection.setRequestMethod("POST");
                    authConnection.setRequestProperty("Content-Type", "application/json");
                    authConnection.setRequestProperty("Accept", "application/json");
                    authConnection.setRequestProperty("Api-Key", buObject.getgBusinessUnitExt().getSftApiKey());
                    authConnection.setConnectTimeout(maxWaitTimeForApiResponse * 1000);
                    authConnection.setReadTimeout(maxWaitTimeForApiResponse * 1000);
                    authConnection.setDoOutput(true);

                    String authPayloadJson = utilService.prepareLoginPayloadJsonString(buObject.getgBusinessUnitExt().getSftUsername(), buObject.getgBusinessUnitExt().getSftPassword());
                    //write the payload in outputstream
                    try (OutputStream os = authConnection.getOutputStream()) {
                        byte[] input = authPayloadJson.getBytes("utf-8");
                        os.write(input, 0, input.length);
                    }
                    String sessionToken = null;
                    int loginResponseCode = authConnection.getResponseCode();
                    if (loginResponseCode == 200) {
                        //If we do not get any error then extract the session token from response
                        try (BufferedReader bufferedReader = new BufferedReader(new InputStreamReader(authConnection.getInputStream(), "utf-8"))) {
                            String responseLine = null;
                            StringBuilder response = new StringBuilder();
                            while ((responseLine = bufferedReader.readLine()) != null) {
                                response.append(responseLine.trim());
                            }
                            JsonNode responseJson = JsonHelper.stringToJSON(response.toString());
                            sessionToken = responseJson.get("sessionToken") + "";
                        }
                    } else {
                        //If we get any error then fail
                        InputStream stream = authConnection.getErrorStream();
                        if (stream == null) {
                            stream = authConnection.getInputStream();
                        }
                        String response;
                        try (Scanner scanner = new Scanner(stream)) {
                            scanner.useDelimiter("\\Z");
                            response = scanner.next();
                        }
                        JsonNode responseJson = JsonHelper.stringToJSON(response);
                        ArrayNode errorDetail = (ArrayNode) responseJson.get("errorDetail");
                        String errorMessage = "";
                        if (errorDetail != null) {
                            logger.debug(String.format("7689 - Preparing to display the error message for Clock in action. Response : %s", response.toString()));
                            if (isFromCronSchedule) {
                                agentLog.addNextAgentLog(externalSendDataReqDTO.getAgentInfo(), externalSendDataReqDTO.getLogId(),
                                        EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.WARNING,
                                        "Could not connect using the API credentials, system may be offline.", logs);
                            }
                            //Display error message only for current clock on/in
                            if (current.contains(data.getExternalClockDataPk())) {
                                for (JsonNode error : errorDetail) {
                                    errorMsg += error.get("message") + "\n";
                                    errorMessage += error.get("message") + "\n";
                                }
                                if (errorMessage.length() > 0) {
                                    errorMessage = "Message from SFT:\n" + errorMessage;
                                }
                                logger.error(errorMessage);
                                data.setErrorMsgStr(errorMessage);
                            }
                        }
                    }
                    //LOGIN API ENDS
                    if (sessionToken != null) {
                        //2. Use the session token
                        URL url = new URL(buObject.getgBusinessUnitExt().getSftApiBaseUrl() + "/IHTTPLCE/REST/import?logical_name=TIP_SFE_ACTION_IMPORT&import_name=TIPSFEjson&show_success_details=true");
                        HttpURLConnection con = (HttpURLConnection) url.openConnection();
                        con.setRequestMethod("POST");
                        con.setDoOutput(true);
                        con.setDoInput(true);

                        con.setRequestProperty("Content-Type", "application/json");
                        con.setRequestProperty("Transfer-Encoding", "chunked");
                        con.setRequestProperty("Accept", "application/json");
                        con.setRequestProperty("Api-Key", buObject.getgBusinessUnitExt().getSftApiKey());
                        sessionToken = sessionToken.replace("\"", "");
                        con.setRequestProperty("Authorization", "Bearer " + sessionToken);
                        con.setConnectTimeout(maxWaitTimeForApiResponse * 1000);
                        con.setReadTimeout(maxWaitTimeForApiResponse * 1000);

                        String payloadJsonString = preparePayloadJsonString(data);
                        //write the payload in output stream
                        try (OutputStream os = con.getOutputStream()) {
                            byte[] input = payloadJsonString.getBytes("utf-8");
                            os.write(input, 0, input.length);
                        }

                        int responseCode = con.getResponseCode();
                        if (responseCode == 200) {
                            if (isFromCronSchedule) {
                                agentLog.addNextAgentLog(externalSendDataReqDTO.getAgentInfo(), externalSendDataReqDTO.getLogId(),
                                        EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.WARNING,
                                        "Connection Successful, beginning data sync.", logs);
                            }
                            try (BufferedReader bufferedReader = new BufferedReader(new InputStreamReader(con.getInputStream(), "utf-8"))) {
                                String responseLine = null;
                                StringBuilder response = new StringBuilder();
                                while ((responseLine = bufferedReader.readLine()) != null) {
                                    response.append(responseLine.trim());
                                }
                                logger.trace(String.format("7733 - The external clock data API response is : %s for the request : %s ", response.toString(), payloadJsonString));
                                JsonNode responseJson = JsonHelper.stringToJSON(response.toString());
                                ArrayNode errorDetail = (ArrayNode) responseJson.get("errorDetail");
                                //If there is any error then display it to the user but mark the record as inactive
                                logger.debug(String.format("7737 - Marking the errored record as inactive. Response is : %s for the request : %s ", response.toString(), payloadJsonString));
                                String errorMessage = "";
                                if (errorDetail != null) {
                                    //Display error message only for current clock on/in
                                    logger.debug(String.format("7740 - Preparing to display the error message for Clock in/out action. " +
                                            "Response is : %s for the request : %s ", response.toString(), payloadJsonString));
                                    errorMessage = getErrorMessageFromErrorDetail(errorDetail);
                                    if (current.contains(data.getExternalClockDataPk())) {
                                        errorMsg += errorMessage;
                                        data.setErrorMsgStr(errorMsg);
                                    }
                                    if ("I".equals(data.getTransactType())) {
                                        //If we receive any validation error from API and if the record Transaction Type is "Clock In", immediately mark the record as Clocked Out since we are not going to process this record again.
                                        //This should also prevent this record from showing under "Clocked In" transaction list
                                        data.setClockedOut("T");
                                    }
                                }
                                if (isFromCronSchedule && errorDetail != null) {
                                    agentLog.addNextAgentLog(externalSendDataReqDTO.getAgentInfo(), externalSendDataReqDTO.getLogId(),
                                            EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                                            errorMessage, logs);
                                    data.setrStatus("E");
                                } else {
                                    data.setrStatus("I");
                                }
                                data.setEventOffline("F");
                            }
                            sfeClockDAO.saveOrUpdate(data);
                            if (isFromCronSchedule) {
                                agentLog.addNextAgentLog(externalSendDataReqDTO.getAgentInfo(), externalSendDataReqDTO.getLogId(),
                                        EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                                        "Update External Clock data" +
                                                " LoginId: " + data.getLoginid() +
                                                " Work Order: " + data.getWorkOrder() +
                                                " Step Order: " + data.getStepOrder() + " Sub Step Order: " + data.getStepOrderSub(), logs);
                            }
                        } else {
                            //If we are here that means our request did not reach the server hence mark the record as Event Offline
                            InputStream stream = con.getErrorStream();
                            if (stream == null) {
                                stream = con.getInputStream();
                            }
                            String response;
                            try (Scanner scanner = new Scanner(stream)) {
                                scanner.useDelimiter("\\Z");
                                response = scanner.next();
                            }
                            JsonNode responseJson = JsonHelper.stringToJSON(response);
                            logger.debug(String.format("7769 - External clock data API is offline. HTTP response code received is : %s and The complete response is : %s", responseCode, response));
                            ArrayNode errorDetail = (ArrayNode) responseJson.get("errorDetail");
                            String errorMessage = "";
                            if (errorDetail != null) {
                                //Display error message only for current clock on/in
                                logger.debug(String.format("7774 - Preparing to display the error message for Clock in/out action. " +
                                        "Response is : %s for the request : %s ", response.toString(), payloadJsonString));
                                if (current.contains(data.getExternalClockDataPk())) {
                                    for (JsonNode error : errorDetail) {
                                        errorMsg += error.get("message") + "\n";
                                        errorMessage += error.get("message") + "\n";
                                    }
                                    if (errorMessage.length() > 0) {
                                        errorMessage = "Message from SFT:\n" + errorMessage;
                                    }
                                    logger.error(errorMessage);
                                    data.setErrorMsgStr(errorMessage);
                                }
                            }
                            if (isFromCronSchedule) {
                                agentLog.addNextAgentLog(externalSendDataReqDTO.getAgentInfo(), externalSendDataReqDTO.getLogId(),
                                        EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.WARNING,
                                        "Could not connect using the API credentials, system may be offline.", logs);
                            }
                            data.setEventOffline("T");
                            sfeClockDAO.saveOrUpdate(data);
                            isEventOffline = true;
                        }
                        con.disconnect();
                    } else {
                        //If there is issue in configuration, set eventoffline to T
                        logger.debug("Configuration issue detected in the external API recipient. Setting Event Offline to True");
                        if (isFromCronSchedule) {
                            agentLog.addNextAgentLog(externalSendDataReqDTO.getAgentInfo(), externalSendDataReqDTO.getLogId(),
                                    EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.WARNING,
                                    "Could not connect using the API credentials, system may be offline.", logs);
                        }
                        data.setEventOffline("T");
                        data.setErrorMsgStr("SFT System unresponsive");
                        sfeClockDAO.saveOrUpdate(data);
                        isEventOffline = true;
                    }
                } catch (SocketTimeoutException timeoutException) {
                    processTimeoutFauiler(data, externalSendDataReqDTO, logs);
                    isEventOffline = true;
                } catch (Exception e) {
                    if (current.contains(data.getExternalClockDataPk())) {
                        //Return the error only for current transaction
                        errorMsg = e.getMessage();
                        data.setErrorMsgStr(errorMsg);
                    }
                    logger.error("External Clock API Call Error: " + errorMsg, e);
                    if (isFromCronSchedule) {
                        agentLog.addNextAgentLog(externalSendDataReqDTO.getAgentInfo(), externalSendDataReqDTO.getLogId(),
                                EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                                "Processing External Clock data Failed " + e.getMessage(), logs);
                    }
                    //If we come here than chances are external system is offline
                    data.setEventOffline("T");
                    sfeClockDAO.saveOrUpdate(data);
                } finally {
                    sfeClockDAO.releaseLockOnExternalClockRecord(data.getExternalClockDataPk());
                    if (current.contains(data.getExternalClockDataPk())) {
                        //Return the response only for current transaction
                        responseObj.setExternalClockData(data);
                        if (!StringHelper.isNullorEmpty(errorMsg)) {
                            responseObj.setMessage("External Clock API Call Error: " + errorMsg);
                        }
                    }
                }
            }
        }
        return responseObj;
    }

    /**
     *
     * Create json string which can be sent as payload to the external API
     * @param data
     * @return
     */
    private String preparePayloadJsonString(ExternalClockData data) {
        ObjectMapper mapper = new ObjectMapper();
        ObjectNode payloadJson = mapper.createObjectNode();
        ObjectNode action = mapper.createObjectNode();
        action.put("personNum", data.getLoginid());
        // S = 'Start' and E = 'End'
        if ("I".equals(data.getTransactType())) {
            action.put("eventStage", "S");
        } else {
            action.put("eventStage", "E");
        }
        action.put("eventName", data.getTimeChargeType());

        if ("F".equals(data.getEventOffline())) {
            action.put("isOffline", false);
        } else {
            action.put("isOffline", true);
        }

        SimpleDateFormat df = new SimpleDateFormat("yyyyMMddHHmmss");
        String date = df.format(data.getClockInOutTime());
        /**By looking at -0000 external system will know that this is UTC time*/
        action.put("timestamp", date+"-0000");

        action.put("laborType", data.getLaborType());
        if (!isNull(data.getWorkCenter())) {
            action.put("workCenter", data.getWorkCenter());
        }
        if (!isNull(data.getWorkOrder())) {
            action.put("orderNum", data.getWorkOrder());
        }
        if (!isNull(data.getStepOrder()) && data.getStepOrder() != 0) {
            action.put("operationNum", data.getStepOrder());
        }
        if (!isNull(data.getStepOrderSub()) && data.getStepOrderSub() != 0) {
            action.put("activityNum", data.getStepOrderSub());
        }
        payloadJson.set("action", action);
        logger.debug("Prepared Payload JSON for sending to external API : " + payloadJson.toString());
        return payloadJson.toString();
    }

    /**
     * Save the data in EXTERNAL_CLOCK_DATA and call the external API to push that data
     * @param sfeClock
     * @return returns error message if anything is failed.
     */
    private String saveInExternalClock(SfeClock sfeClock) throws Exception {
        GWorkOrderOperationSteps immediateOperationStepFromHost =
                getImmediateOperationStepFromHost(sfeClock.getWorkOrder(), sfeClock.getStepOrder(), sfeClock.getStepOrderSub(), sfeClock.getBusinessUnit());
        if (!isNull(immediateOperationStepFromHost)) {
        ExternalClockData alreadyClockedIn = sfeClockDAO.getExternalClockedInData(
                sfeClock.getLoginid(),
                sfeClock.getBusinessUnit(),
                sfeClock.getWorkOrder(),
                sfeClock.getStepOrder(),
                    immediateOperationStepFromHost.getStepOrderSub(),
                "L" //this function is being used when clocking on/off in SFE work orders hence charge type will be "Labor" only. Other types are "U"(Lunch), "M"(Misc) and "B"(Break) which are not applicable for this function.
        );
        if (("I".equals(sfeClock.getTransactType()) && !isNull(alreadyClockedIn))
                || ("O".equals(sfeClock.getTransactType()) && !isNull(alreadyClockedIn) && "T".equals(alreadyClockedIn.getClockedOut()))) {
            return null;
        }
        GBusinessUnit businessUnit = businessUnitDAO.getGBusinessUnit(sfeClock.getBusinessUnit());
        ExternalClockData extClock = new ExternalClockData();
        PropertyHelper.copyProperties(sfeClock, extClock);
            extClock.setClockInOutTime(dateUtils.getCurrentUTCDate());
        extClock.setTimeChargeType("L");
        if(isSetEventOffLine(businessUnit)) {
            extClock.setEventOffline("T");
        } else {
            extClock.setEventOffline("F");
        }
        extClock.setClockedOut("F");
        extClock.setrStatus("A");
        extClock.setIsLocked("F");
        extClock.setBuTimeZone(businessUnitDAO.getBuTimeZone(businessUnit));
        extClock.setWorkCenter(immediateOperationStepFromHost.getWorkCenter());
        extClock.setStepOrderSub(immediateOperationStepFromHost.getStepOrderSub());
        extClock.setOperationCode(immediateOperationStepFromHost.getOperationCode());
        if ("O".equals(sfeClock.getTransactType()) && !isNull(alreadyClockedIn)) {
            alreadyClockedIn.setClockedOut("T");
            sfeClockDAO.saveOrUpdate(alreadyClockedIn);
        }
        sfeClockDAO.saveOrUpdate(extClock);

        if (shouldSendClockRecordToExternalApi(businessUnit)) {
            List<Long> current = new ArrayList<>();
            current.add(extClock.getExternalClockDataPk());
            ExternalClockResponseDTO clockResponse = sendDataToExternalAPI(current);
            if (!StringHelper.isNullorEmpty(clockResponse.getMessage()) && clockResponse.getExternalClockData() != null && !"T".equals(clockResponse.getExternalClockData().getEventOffline())) {
                //Display the error to the user only if Event is not offline. This will also fail clock on/off on the screen
                return clockResponse.getMessage();
                }
            }
        }

                return null;
            }


    public boolean shouldSendClockRecordToExternalApi(GBusinessUnit businessUnit) {
        return businessUnit != null && businessUnit.getgBusinessUnitExt() != null
                && "T".equals(businessUnit.getgBusinessUnitExt().getSendLaborChargingDataExt())
                && "T".equals(businessUnit.getgBusinessUnitExt().getEnableExternalLink());
    }

    private void setMrpObject(UpdateWorkOrderOperationStepsRequestDTO mrpObject,
                              WorkOrderOperationsResponseDTO operation, WoOperationStepCompletionQtyUpdateRequestDTO request) {
        setMrpObject(mrpObject, operation, request, false);
    }

    private void setMrpObject(UpdateWorkOrderOperationStepsRequestDTO mrpObject,
                              WorkOrderOperationsResponseDTO operation,
                              WoOperationStepCompletionQtyUpdateRequestDTO request,
                              boolean isUsingDeltekInterface) {
        mrpObject.setWorkOrder(operation.getWorkOrder());
        mrpObject.setOperationCode(operation.getOperationCode());
        mrpObject.setOperationStatus(operation.getOperationStatus());
        mrpObject.setWhoModifiedStep(operation.getWhoModifiedStep());
        mrpObject.setStepOrder(operation.getStepOrder());
        mrpObject.setStepOrderSub(operation.getStepOrderSub());
        mrpObject.setBusinessUnit(operation.getBusinessUnit());
        mrpObject.setAuditTrailRevision(operation.getAuditTrailRevision());
        // Current Deltek interface implementation does not support outbound record creation for partial qty.
        // Hence, When the step completes and outbound record is created, using the full quantity
        if (isUsingDeltekInterface) {
            mrpObject.setMfgQty(operation.getQtyMfg().longValue());
            mrpObject.setDateCodeQuantity(operation.getStepQty().longValue());
        } else {
            mrpObject.setMfgQty(request.getWorkOrderOperationStep().getMfgQty() - request.getCurrentWoOperationStep().getQtyMfg().longValue() );
            mrpObject.setDateCodeQuantity(request.getWorkOrderOperationStep().getDateCodeQuantity());
        }
        mrpObject.setPartNumber(request.getWorkOrderOperationStep().getPartNumber());
        mrpObject.setPartRevision(request.getWorkOrderOperationStep().getPartRevision());
        mrpObject.setHostOrganization(request.getWorkOrderOperationStep().getHostOrganization());
        mrpObject.setStoredUID(request.getWorkOrderOperationStep().getStoredUID());
        mrpObject.setConcatenatedUID(request.getWorkOrderOperationStep().getConcatenatedUID());
        mrpObject.setHeatCode(request.getWorkOrderOperationStep().getHeatCode());
        mrpObject.setDateCode(request.getWorkOrderOperationStep().getDateCode());
        mrpObject.setLotCode(request.getWorkOrderOperationStep().getLotCode());
        mrpObject.setTraceCode(request.getWorkOrderOperationStep().getTraceCode());
        mrpObject.setOverrideBy(request.getWorkOrderOperationStep().getOverrideBy());
        mrpObject.setOverrideComment(request.getWorkOrderOperationStep().getOverrideComment());
        mrpObject.setOverrideAttachmentGrp(request.getWorkOrderOperationStep().getOverrideAttachmentGrp());
    }

    private boolean checkCommonEligibilityToPerformMrbUpload(WorkOrderOperationsResponseDTO operation) {
        return "T".equals(operation.getFromHost()) && ("N".equals(operation.getLaunchExternalType()) || "P".equals(operation.getLaunchExternalType()));
    }

    private boolean hasSerialsOrNonSerializedWo(List<String> serialNumbers, boolean isSerializedWo) {
        return !serialNumbers.isEmpty() || !isSerializedWo;
    }

    // Being called for Deltek Interface processing only
    private void processPerviouslySuppressedStepsToPerformMrbUpload(Session session, WoOperationStepCompletionQtyUpdateRequestDTO request,
                                                                    List <WorkOrderOperationsResponseDTO> operationList) throws Exception {
        for (WorkOrderOperationsResponseDTO operation : operationList) {
            boolean isSameStepOrderAsOfRequest = operation.getStepOrder() == request.getCurrentWoOperationStep().getStepOrder();
            if (checkCommonEligibilityToPerformMrbUpload(operation)
                    && isSameStepOrderAsOfRequest
                    && "C".equals(operation.getOperationStatus()) ) {
                UpdateWorkOrderOperationStepsRequestDTO mrpObject = new UpdateWorkOrderOperationStepsRequestDTO();
                List<String> serialNumbers = new ArrayList<>();
                if (request.isSerializedWorkOrder()) {
                    serialNumbers = getNotEmptyAndDistinctSerialNumbersOfWO(operation.getWorkOrder(), operation.getBusinessUnit(), session);
                }
                if (hasSerialsOrNonSerializedWo(serialNumbers, request.isSerializedWorkOrder())) {
                    setAndCreateOutboundRecord(mrpObject, operation, request, serialNumbers, session);
                }
            }
        }
    }

    public ActionItemSaveUpdateResponseDTO saveOrUpdateActionItem(ActionItemSaveUpdateRequestDTO request) throws Exception {
        ActionItemSaveUpdateResponseDTO response = new ActionItemSaveUpdateResponseDTO();
        ActionItem actionItem = request.getActionItem();
        Date now = dateUtils.getCurrentUTCDate();
        if (actionItem.getActionItemPk() == 0) {
            actionItem.setDateCreated(now);
            actionItem.setAuthor(userInfo.getLoginId());
            actionItem.setBusinessUnit(userInfo.getBusinessUnit());
            actionItem.setActionItemNumber(shopFloorDAO.getNext("ACTION_ITEM", request.getBusinessUnit(), "ACTION_ITEM_NUMBER").getNextId());
            actionItem.setRStatus("A");  // Set R_STATUS to Active for new records
        } else {
            actionItem.setActionItemPk(0);
        }
        actionItem.setDateRevised(now);
        actionItem.setRevisedBy(userInfo.getLoginId());
        actionItem.setRevision(actionItem.getRevision() + 1);
        if ("CLS".equals(actionItem.getStatus())) {
            actionItem.setDateResolved(now);
            actionItem.setResolvedBy(userInfo.getLoginId());
    }
        // updated the MTSN to 0 based on above code of setting action itemPK to 0 every time. This way history of the memo text is saved. Until history if properly figured out this should stay
        if (request.getActionItemUpdated()) {
            actionItem.setActionItemMtsn(memoService.saveMemo("SN", actionItem.getBusinessUnit(), actionItem.getActionItemText(), 0L));
        }
        if (request.getResolutionUpdated()) {
            actionItem.setResolutionMtsn(memoService.saveMemo("SN", actionItem.getBusinessUnit(), actionItem.getResolutionText(), 0L));
        }
        shopFloorDAO.saveOrUpdate(actionItem);
        if (request.getActionItemReassigned()) {
            notificationTemplateService.sendActionItemReassignmentEmail(actionItem);
        }
        response.setActionItem(actionItem);
        return response;
    }

    public ActionItemHistoryResponseDTO getActionItemHistory(ActionItemHistoryRequestDTO request) throws SQLException {
        ActionItemHistoryResponseDTO response = new ActionItemHistoryResponseDTO();
        List<ActionItem> actionItemHistory = shopFloorDAO.getActionItemHistory(request.getActionItemNumber(), request.getBusinessUnit());
        response.setActionItemHistory(actionItemHistory);
        return response;
    }

    public Pair<Boolean, Set<String>> sendSfeOpStepEmail(GWorkOrderOperationSteps gWorkOrderOperationSteps, String newStatus) throws Exception {
        Pair<Boolean,Set<String>> emailSend = new Pair<>(false, new HashSet<>());
        if ("S".equals(newStatus)) {
            writeEmailRecordsForSfeOpSteps(gWorkOrderOperationSteps, false, null);
        } else if ("C".equals(newStatus)) {
            GWorkOrderOperationSteps nextOpStep = checkAndGetOpStepForCallBoardIncrement(gWorkOrderOperationSteps.getWorkOrder(), gWorkOrderOperationSteps.getBusinessUnit(),
                    gWorkOrderOperationSteps.getOperationCode(), gWorkOrderOperationSteps.getStepOrder(),
                    gWorkOrderOperationSteps.getStepOrderSub(), true);
            dashboardService.decreaseCallBoardCount(gWorkOrderOperationSteps.getWorkOrder(),
                    gWorkOrderOperationSteps.getBusinessUnit(), gWorkOrderOperationSteps.getStepOrder(),
                    gWorkOrderOperationSteps.getStepOrderSub());
            if (!isNull(nextOpStep)) {
                writeEmailRecordsForSfeOpSteps(nextOpStep, true, null);
            }
        }
        return emailSend;
    }

    public List<WorkOrderOperationsResponseDTO> getOpStepsSegmentFromOneHostToNextHostStep(List<WorkOrderOperationsResponseDTO> woOpResponseDtoList,
                                                                                                 long stepOrder, long subStepOrder) {
        List<WorkOrderOperationsResponseDTO> operationList = new ArrayList<>();
        int indexOfReqStepInList = getIndexOfRequestedStepAndSubStepOrderInList(woOpResponseDtoList, stepOrder, subStepOrder);

        int startIndex = indexOfReqStepInList;
        int lastIndex = indexOfReqStepInList;
        boolean hasHostStepForThisSubStep = false;
        for (int i = indexOfReqStepInList; i >= 0; i--) {
            WorkOrderOperationsResponseDTO opStep = woOpResponseDtoList.get(i);
            if ("T".equals(opStep.getFromHost())) {
                startIndex = i;
                hasHostStepForThisSubStep = true;
                break;
            }
        }

        if (hasHostStepForThisSubStep) {
            boolean haveNoHostAfterThisSubStep = true;
            for (int i = indexOfReqStepInList + 1; i < woOpResponseDtoList.size(); i++) {
                WorkOrderOperationsResponseDTO opStep = woOpResponseDtoList.get(i);
                lastIndex = i;
                if ("T".equals(opStep.getFromHost())) {
                    haveNoHostAfterThisSubStep = false;
                    break;
                }
            }
            if (haveNoHostAfterThisSubStep) {
                lastIndex = lastIndex + 1;
            }
            operationList = woOpResponseDtoList.subList(startIndex, lastIndex);
        }
        return operationList;
    }

    public List<WorkOrderOperationsResponseDTO> getOpStepsSegmentBasedOnLaunchTypeAndHost(List<WorkOrderOperationsResponseDTO> woOpResponseDtoList,
                                                                                              long stepOrder, long subStepOrder) {
        List<WorkOrderOperationsResponseDTO> operationList = new ArrayList<>();
        int indexOfReqStepInList = getIndexOfRequestedStepAndSubStepOrderInList(woOpResponseDtoList, stepOrder, subStepOrder);

        int startIndex = indexOfReqStepInList;
        int lastIndex = indexOfReqStepInList;
        boolean hasParentStepForThisSubStep = false;
        for (int i = indexOfReqStepInList; i >= 0; i--) {
            WorkOrderOperationsResponseDTO opStep = woOpResponseDtoList.get(i);
            if ("P".equals(opStep.getLaunchExternalType())) {
                startIndex = i;
                hasParentStepForThisSubStep = true;
                break;
            }
            if ("T".equals(opStep.getFromHost())) {
                break;
            }
        }

        if (hasParentStepForThisSubStep) {
            boolean haveNoParentAfterThisSubStep = true;
            for (int i = indexOfReqStepInList + 1; i < woOpResponseDtoList.size(); i++) {
                WorkOrderOperationsResponseDTO opStep = woOpResponseDtoList.get(i);
                lastIndex = i;
                if ("P".equals(opStep.getLaunchExternalType()) || "T".equals(opStep.getFromHost()) ) {
                    haveNoParentAfterThisSubStep = false;
                    break;
                }
            }
            if (haveNoParentAfterThisSubStep) {
                lastIndex = lastIndex + 1;
            }

            operationList = woOpResponseDtoList.subList(startIndex, lastIndex);
        }
        return operationList;
    }

    private int getIndexOfRequestedStepAndSubStepOrderInList(List<WorkOrderOperationsResponseDTO> woOpResponseDtoList,
                                                             long stepOrder, long subStepOrder) {
        return IntStream.range(0, woOpResponseDtoList.size())
                .filter(i -> woOpResponseDtoList.get(i).getStepOrder() == stepOrder && woOpResponseDtoList.get(i).getStepOrderSub() == subStepOrder)
                .findFirst().orElse(-1);
    }

    public boolean isLastSubStepForReqStepOrder(long stepOrder, long subStepOrder, List<WorkOrderOperationsResponseDTO> operationList) {
        List<WorkOrderOperationsResponseDTO> operationListOfSameStepOrderAsOfReq = operationList.stream()
                .filter(item -> item.getStepOrder()== stepOrder)
                .collect(Collectors.toList());
        int lastIndex = operationListOfSameStepOrderAsOfReq.size() - 1;
        return lastIndex < 0 || operationListOfSameStepOrderAsOfReq.size() == 1 || subStepOrder == operationListOfSameStepOrderAsOfReq.get(lastIndex).getStepOrderSub();
    }


    public List<WorkOrderOperationsResponseDTO> getOpStepsSegmentBasedOnHost(List<WorkOrderOperationsResponseDTO> operationList,
                                                                            long stepOrder, long subStepOrder) {
        List<WorkOrderOperationsResponseDTO> opStepListSegmentFromOneHostToNextHostStep = new ArrayList<>();
        for (WorkOrderOperationsResponseDTO item : operationList) {
            if (item.getStepOrder() == stepOrder) {
                WorkOrderOperationsResponseDTO opStep = new WorkOrderOperationsResponseDTO();
                BeanUtils.copyProperties(item, opStep);
                opStepListSegmentFromOneHostToNextHostStep.add(opStep);
            }
        }
        opStepListSegmentFromOneHostToNextHostStep = getOpStepsSegmentFromOneHostToNextHostStep(opStepListSegmentFromOneHostToNextHostStep,
                stepOrder, subStepOrder);
        return opStepListSegmentFromOneHostToNextHostStep;
    }


    public boolean hasIncompleteNonHostOpStep(List<WorkOrderOperationsResponseDTO> opStepList) {
        return opStepList.stream().anyMatch(operation -> "F".equals(operation.getFromHost()) && !"C".equals(operation.getOperationStatus()));
    }

    // Being called for Deltek Interface processing only
    public void processToCreateOutboundRecord(Session session, WoOperationStepCompletionQtyUpdateRequestDTO request,
                                              WorkOrderOperationsResponseDTO operationStep,
                                              List<WorkOrderOperationsResponseDTO> opStepListSegment,
                                              boolean hasIncompleteNonHostOperation) throws Exception {

        UpdateWorkOrderOperationStepsRequestDTO mrpObject = new UpdateWorkOrderOperationStepsRequestDTO();
        if ("C".equals(operationStep.getOperationStatus()) && !hasIncompleteNonHostOperation) {
            if (checkCommonEligibilityToPerformMrbUpload(operationStep)) {
                List<String> serialNumbers = new ArrayList<>();
                if (request.isSerializedWorkOrder()) {
                    serialNumbers = getNotEmptyAndDistinctSerialNumbersOfWO(operationStep.getWorkOrder(), operationStep.getBusinessUnit(), session);
                }
                if (hasSerialsOrNonSerializedWo(serialNumbers, request.isSerializedWorkOrder())) {
                    setAndCreateOutboundRecord(mrpObject, operationStep, request, serialNumbers, session);
                }
            } else if ("F".equals(operationStep.getFromHost())) {
                processPerviouslySuppressedStepsToPerformMrbUpload(session, request, opStepListSegment);
            }
        }
    }

    private List<String> getNotEmptyAndDistinctSerialNumbersOfWO(String workOrder, String businessUnit, Session session) {
        List<GSerialAssign> serialAssignList = session != null
                ? gSerialAssignDAO.getGSerialAssignRecords(session, workOrder, businessUnit)
                : gSerialAssignDAO.getGSerialAssignRecords(workOrder, businessUnit);
        List<String> serialNumbers = serialAssignList.stream()
                .map(GSerialAssign::getSerialnum)
                .filter(serialNum -> !isNullorEmpty(serialNum))
                .distinct().collect(Collectors.toList());
        return serialNumbers;
    }

    // Being called for Deltek Interface processing only
    public void setAndCreateOutboundRecord(UpdateWorkOrderOperationStepsRequestDTO mrpObject,
                                            WorkOrderOperationsResponseDTO opStep,
                                            WoOperationStepCompletionQtyUpdateRequestDTO request,
                                            List<String> serialNumbers, Session session) throws Exception {
        setMrpObject(mrpObject, opStep, request, true);
        doMrbUploadCreate(session, mrpObject, serialNumbers);
    }

    public ExternalClockResponseDTO sendDataToExternalAPI(List<Long> current) throws Exception {
        return sendDataToExternalAPI(current, null, null);
    }

    private String getErrorMessageFromErrorDetail(ArrayNode errorDetail) {
        String errorMessage = "";
        for (JsonNode error : errorDetail) {
            errorMessage += error.get("message") + "\n";
        }
        return errorMessage;
    }

    public ExternalClockData prepareClockoutExternalClockDataToSave(ExternalClockData extClockData, GBusinessUnit buObj, boolean fromCron) {
        ExternalClockData externalClockDataToSave = new ExternalClockData();
        PropertyHelper.copyProperties(extClockData, externalClockDataToSave);
        externalClockDataToSave.setExternalClockDataPk(0);
        if (isSetEventOffLine(buObj)) {
            externalClockDataToSave.setEventOffline("T");
        } else {
            externalClockDataToSave.setEventOffline("F");
        }
        externalClockDataToSave.setTransactType("O");
        if(fromCron) {
            externalClockDataToSave.setrStatus("I");
            externalClockDataToSave.setClockedOut("T");
            externalClockDataToSave.setRevisedBy("system");
        } else {
            externalClockDataToSave.setrStatus("A");
        }
        externalClockDataToSave.setIsLocked("F");
        return externalClockDataToSave;
    }

    private void processTimeoutFauiler(ExternalClockData externalClockData,
                                       ExternalClockSendDataToApiFromCronRequestDTO externalSendDataFromCronReqDTO,
                                       List<AgentLogDTO> logs) throws Exception {
        logger.debug("System did not receive a valid response within the time limit, flagging record as timed out.");
        if (externalSendDataFromCronReqDTO != null) {
            agentLog.addNextAgentLog(externalSendDataFromCronReqDTO.getAgentInfo(), externalSendDataFromCronReqDTO.getLogId(),
                    EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.WARNING,
                    "System did not receive a valid response within the time limit, flagging record as timed out.", logs);
        }
        externalClockData.setEventOffline("T");
        externalClockData.setrStatus("T");
        externalClockData.setErrorMsgStr("Record has exceeded the time out, and will no longer be processed");
        sfeClockDAO.saveOrUpdate(externalClockData);
    }

    public GetOperationRecordResponseDTO validateOperationCodeForGroupCreation(String operationCode, String businessUnit) {
        GetOperationRecordResponseDTO response = new GetOperationRecordResponseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(businessUnit);
        GOperation operationRecord = operationDAO.getOperation(operationCode, businessUnitList);
        response.setOperationCodeRecord(operationRecord);
        response.setSuccess(true);
        if (operationRecord == null || operationRecord.getAllowGroupOpCompletion() == null || !"T".equals(operationRecord.getAllowGroupOpCompletion())) {
            response.setSuccess(false);
            response.setMessage("PLEASE_ENTER_A_VALID_OPERATION_CODE_THAT_ALLOWS_GROUP_OPERATION_COMPLETION");
        }
        return response;
    }

    private boolean checkOpStepInspection(GWorkOrderOperationSteps opStep) {
        return "I".equals(opStep.getLaunchExternalType()) || "S".equals(opStep.getLaunchExternalType());
    }

    public GWorkOrderOperationSteps checkAndGetOpStepForCallBoardIncrement(String workOrder, String businessUnit,
                                                         String operationCode, long stepOrder, long stepOrderSub,
                                                         boolean ignoreAltOperationFilter) {
        return checkAndGetOpStepForCallBoardIncrement(workOrder, businessUnit, operationCode, stepOrder, stepOrderSub,
                ignoreAltOperationFilter, null);
    }

    private GWorkOrderOperationSteps checkAndGetOpStepForCallBoardIncrement(String workOrder, String businessUnit,
                                                                            String operationCode, long stepOrder, long stepOrderSub,
                                                                            boolean ignoreAltOperationFilter, Session session) {
        GWorkOrders gWorkOrders = session != null ? workOrderDAO.getGWorkOrder(session, workOrder, businessUnit) : workOrderDAO.getGWorkOrder(workOrder, businessUnit);
        if (gWorkOrders == null || "CMP".equals(gWorkOrders.getWorkOrderStatus()) || "CLS".equals(gWorkOrders.getWorkOrderStatus())) {
            return null;
        }
        List<GWorkOrderOperationSteps> operationList = session != null ?
                workOrderDAO.getGWorkOrderOperationSteps(session, workOrder, businessUnit, gWorkOrders.getAuditTrailRevision(), ignoreAltOperationFilter)
                : workOrderDAO.getGWorkOrderOperationSteps(workOrder, businessUnit, gWorkOrders.getAuditTrailRevision(), ignoreAltOperationFilter);
        boolean currentStepFound = false;
        boolean incompleteManufacturingStep = false;

        for(GWorkOrderOperationSteps opStep: operationList) {
            if (operationCode.equals(opStep.getOperationCode()) && opStep.getStepOrder() == stepOrder
                    && opStep.getStepOrderSub() == stepOrderSub) {
                currentStepFound = true;
                if (incompleteManufacturingStep) {
                    return null;
                }
                continue;
            } else {
                String opType = opStep.getLaunchExternalType();
                if (("N".equals(opType) || "P".equals(opType)) && !"C".equals(opStep.getOperationStatus())) {
                    incompleteManufacturingStep = true;
                }
            }
            if (checkOpStepInspection(opStep)) {
                if (!currentStepFound) {
                    incompleteManufacturingStep = false;
                } else {
                    return (incompleteManufacturingStep || "C".equals(opStep.getOperationStatus())) ? null : opStep;
                }
            }
        }
        return null;
    }

    public SFEClockStateForMultipleStepResponseDTO getClockStateForMultipleStep(SFEClockStateForMultipleStepRequestDTO req) {
        SFEClockStateForMultipleStepResponseDTO response = new SFEClockStateForMultipleStepResponseDTO();
        List<SFEClockDTO> sfeClockStateList = new ArrayList<>();
        for( SFEClockRequestDTO sfeClockData : req.getSfeClockMultipleStep()) {
            SFEClockDTO clockState = getClockState(sfeClockData);
            sfeClockStateList.add(clockState);
        }
        response.setSfeClockStateForMultipleStepList(sfeClockStateList);
        return response;
    }

    public ReportResponseDTO generateBatchDataLabel(SfeBatchDataLabelRequestDTO request) throws Exception {
        String webAppContextPath = context.getRealPath("");
        String compiledReportFilePath = webAppContextPath + "WEB-INF" + File.separator + "reports" + File.separator
                + "sfeBatchDataLabel" + File.separator + "batchDataLabel.jasper";
        ReportResponseDTO response = fillBatchDataLabel(compiledReportFilePath, request);
        return response;
    }

    public ReportResponseDTO fillBatchDataLabel(String compiledReportFilePath, SfeBatchDataLabelRequestDTO request) throws Exception {
        ReportResponseDTO response = new ReportResponseDTO();
        SfeBatchDataLabel sfeBatchDataLabel = new SfeBatchDataLabel();
        BeanUtils.copyProperties(request, sfeBatchDataLabel);
        sfeBatchDataLabel.setStep(request.getStepOrder());
        sfeBatchDataLabel.setSubStep(request.getStepOrderSub());
        List<LabelValuePairDTO> fieldLabelAndValueList = new ArrayList<>();
        if (request.isForSpecificInstruction()) {
            List<SFEInstructionDTO> sfeInstructions = getInstructionsForBatchDataLevel(request);
            for (SFEInstructionDTO sfeInstruction: sfeInstructions) {
                request.setModuleFk(sfeInstruction.getSnSpecInstructionsPk());
                request.setModuleRev(sfeInstruction.getSpecInstRev());
                fieldLabelAndValueList.addAll(getFieldLabelAndValueListForBatchDataLabel(request, "SNS", "specificInstructions"));
            }
        } else {
            fieldLabelAndValueList.addAll(getFieldLabelAndValueListForBatchDataLabel(request, "SN", "shopData"));
        }
        sfeBatchDataLabel.setFieldLabelAndValueList(fieldLabelAndValueList);

        JRBeanCollectionDataSource sfeBatchDataLabelDataSource = new JRBeanCollectionDataSource(List.of(sfeBatchDataLabel));
        Map<String, Object> parameters = new HashMap<>();
        parameters.put("fromGroupManagement", !isNullorEmpty(request.getGroupNumber()));
        parameters.put("datePrinted", new SimpleDateFormat("MM/dd/yyyy hh:mm:ss a").format(dateUtils.getCurrentBuTimeZoneDate(request.getBusinessUnit())));
        long start = System.currentTimeMillis();
        JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters, sfeBatchDataLabelDataSource);
        System.out.println("Shop Floor Batch Data Level filling time : " + (System.currentTimeMillis() - start));
        reportService.exportToPdf(jasperPrint, response, "Shop Floor Batch Data Level.pdf");
        return response;
    }

    public List<SFEInstructionDTO> getInstructionsForBatchDataLevel(SfeBatchDataLabelRequestDTO request) throws SQLException {
        List<SFEInstructionDTO> response = new ArrayList<>();
        GWorkOrders workOrderRecord = workOrderDAO.getGWorkOrder(request.getWorkOrder(), request.getBusinessUnit());
        GWorkOrderOperationSteps operationStepsRecord = workOrderOperationStepsDAO.getWorkOrderOperationStepsByPk(request.getGworkOrderOperStepsPk());
        if (!isNull(workOrderRecord) && !isNull(operationStepsRecord)) {
            SFEInstructionDataRequestDTO instructionDataRequestDTO = new SFEInstructionDataRequestDTO();
            instructionDataRequestDTO.setOperationCode(operationStepsRecord.getOperationCode());
            instructionDataRequestDTO.setOpcodeRevision(operationStepsRecord.getOpcodeRevision());
            instructionDataRequestDTO.setWorkOrder(operationStepsRecord.getWorkOrder());
            instructionDataRequestDTO.setStepOrder(operationStepsRecord.getStepOrder());
            instructionDataRequestDTO.setSubStepOrder(operationStepsRecord.getStepOrderSub());
            instructionDataRequestDTO.setPlanNumber(operationStepsRecord.getPlanNumber());
            instructionDataRequestDTO.setPlanRevision(operationStepsRecord.getPlanRevision());
            instructionDataRequestDTO.setGOperationHistPk(operationStepsRecord.getGOperationHistPk());
            instructionDataRequestDTO.setPartNumber(workOrderRecord.getPartNumber());
            instructionDataRequestDTO.setPartRevision(workOrderRecord.getPartRevision());
            instructionDataRequestDTO.setRouteCode(workOrderRecord.getTemplateRouteCodeUsed());
            instructionDataRequestDTO.setRouteNumber(workOrderRecord.getTemplateRouteNumberUsed());
            instructionDataRequestDTO.setBusinessUnit(userInfo.getBusinessUnit());
            instructionDataRequestDTO.setIsFromSFEInstruction(true);
            SFEInstructionDataResponseDTO sfeInstructionData = getInstructionData(instructionDataRequestDTO, null);
            if (isNullorEmpty(sfeInstructionData.getMessage())) {
                response = sfeInstructionData.getInstructionData();
            }
        }
        return response;
    }

    public List<LabelValuePairDTO> getFieldLabelAndValueListForBatchDataLabel(SfeBatchDataLabelRequestDTO request, String moduleName, String screenName) throws Exception {
        CustomElementGetRequestDTO customElementGetRequest = new CustomElementGetRequestDTO(request.getModuleFk(),
                request.getModuleRev(), request.getBusinessUnit(), moduleName, screenName);
        CustomElementGetResponseDTO customElementGetResponseDTO = customDataCaptureService.getElementsByCustomRecord(customElementGetRequest);
        List<CustomElementDTO> customElementList =  new ArrayList<>();
        if (!isNull(customElementGetResponseDTO) && !isNull(customElementGetResponseDTO.getElements()) && !customElementGetResponseDTO.getElements().isEmpty()) {
            if (request.isForSpecificInstruction()) {
                customElementList = customElementGetResponseDTO.getElements();
            } else {
                customElementList = customElementGetResponseDTO.getElements().stream().filter(CustomElementDTO::isCanPrint).toList();
            }
        }

        List<Long> elementIdList = customElementList.stream().map(CustomElementDTO::getElementId).toList();
        long minStepSn = shopFloorDAO.getMinStepSn(request.getWorkOrder(), request.getOperationCode(),
                request.getStepOrder(), request.getStepOrderSub(), request.getBusinessUnit());
        CustomElementGetSaveDataRequestDTO customElementGetSaveDataRequestDTO = new CustomElementGetSaveDataRequestDTO(elementIdList,
                minStepSn, request.getBusinessUnit());
        customElementGetSaveDataRequestDTO.setrStatus("A");
        customElementGetSaveDataRequestDTO.setScreenName(screenName);
        CustomElementGetSaveDataResponseDTO customElementDataList = customDataCaptureService.getSnCustomElementsData(customElementGetSaveDataRequestDTO);
        if(!isNull(customElementDataList.getCustomElementsData())) {
            for (SnCustomData snCustomData : customElementDataList.getCustomElementsData()) {
                if (snCustomData.getDateValue() != null) {
                    timeZoneConvertService.convertTimeZoneForSnCustomData(snCustomData);
                }
            }
        }

        List<LabelValuePairDTO> fieldLabelAndValueList = new ArrayList<>();
        for (CustomElementDTO customElement: customElementList) {
            if (!isNull(customElement) && !"P".equals(customElement.getDataCaptureLevel())) {
                SnCustomData customData = null;
                if (!isNull(customElementDataList.getCustomElementsData()) && !customElementDataList.getCustomElementsData().isEmpty()) {
                    customData = customElementDataList.getCustomElementsData().stream().filter(element ->
                            element.getElementId() == customElement.getElementId() &&
                                    request.getBatchNumber().equals(element.getBatchNumber())).findAny().orElse(null);
                }

                DataSegmentTypeReportDTO dataSegment = reportService.getFormattedCustomDataForReport(customElement, 0,
                        null, customData, null, null, null, null);
                if (!isNull(dataSegment.getFieldLabelAndValueList())) {
                    fieldLabelAndValueList.addAll(dataSegment.getFieldLabelAndValueList());
                }

                if (!isNull(dataSegment.getTextboxValueAndAttachmentList())) {
                    for (TextBoxAndAttachmentTypeDTO textValueAndAttachment: dataSegment.getTextboxValueAndAttachmentList()) {
                        List<MemoTextForReportDTO> memoTextListForReport = utilService.getMemoTextForReportDTO(textValueAndAttachment.getTextBoxValue());
                        StringBuilder text = new StringBuilder();
                        for (MemoTextForReportDTO memoTextForReport: memoTextListForReport) {
                            if (!isNull(memoTextForReport) && !isNull(memoTextForReport.getText())) {
                                text.append(memoTextForReport.getText());
                            }
                        };
                        fieldLabelAndValueList.add(new LabelValuePairDTO(textValueAndAttachment.getTextBoxLabel(), text.toString()));
                    };
                }

                if (!isNull(dataSegment.getRadioSelectList())) {
                    for (RadioSelectTypeDTO radioSelect: dataSegment.getRadioSelectList()) {
                        List<RadioOptionsSubReportDTO> selectedOptions = radioSelect.getRadioOptionList().stream()
                                .filter(RadioOptionsSubReportDTO::isRadioOptionCheckedBool).toList();
                        if (selectedOptions.size() < 2) {
                            fieldLabelAndValueList.add(new LabelValuePairDTO(radioSelect.getRadioSelectLabel(),
                                    selectedOptions.size() > 0 ? selectedOptions.get(0).getRadioOptionValue() : ""));
                        }
                    };
                }

                // Bug 2403085: flatten remaining typed lists so all printable data segments appear on the PDF label.
                // The Jasper template (batchDataLabel.jrxml) only consumes fieldLabelAndValueList — anything the
                // dispatcher writes to the other DTO lists would otherwise be silently dropped.
                if (featureFlagService.isEnabled(FeatureFlagKeys.SHOP_DATA_LABEL_MISSING_SEGMENTS_FIX)) {
                    String segmentLabel = customElement.getEffectiveSegmentLabel();

                    if (!isNull(dataSegment.getCustomDataCalList())) {
                        for (CustomDataCalculationTypeDTO cdc: dataSegment.getCustomDataCalList()) {
                            String rowKey = !isNullorEmpty(cdc.getIdentifier()) ? cdc.getIdentifier()
                                    : (!isNullorEmpty(cdc.getValueDesc()) ? cdc.getValueDesc() : "");
                            String rowLabel = isNullorEmpty(rowKey) ? segmentLabel : segmentLabel + " - " + rowKey;
                            fieldLabelAndValueList.add(new LabelValuePairDTO(rowLabel, cdc.getMeasure()));
                        }
                    }

                    if (!isNull(dataSegment.getTimeDurationList())) {
                        for (TimeDurationTypeDTO td: dataSegment.getTimeDurationList()) {
                            String tdLabel = !isNullorEmpty(td.getTimeDurationLabel()) ? td.getTimeDurationLabel() : segmentLabel;
                            fieldLabelAndValueList.add(new LabelValuePairDTO(tdLabel + " - Start Time", td.getStartTime()));
                            fieldLabelAndValueList.add(new LabelValuePairDTO(tdLabel + " - End Time", td.getEndTime()));
                            fieldLabelAndValueList.add(new LabelValuePairDTO(tdLabel + " - Elapsed Time", td.getElapsedTime()));
                        }
                    }

                    if (!isNull(dataSegment.getSpcDataEntryList())) {
                        for (SpcDataEntryTypeDTO spc: dataSegment.getSpcDataEntryList()) {
                            String spcLabel = !isNullorEmpty(spc.getSegmentName()) ? spc.getSegmentName() : segmentLabel;
                            StringBuilder spcValue = new StringBuilder();
                            spcValue.append("Min: ").append(isNullorEmpty(spc.getMinimum()) ? "" : spc.getMinimum());
                            spcValue.append(" | Target: ").append(isNullorEmpty(spc.getTarget()) ? "" : spc.getTarget());
                            spcValue.append(" | Max: ").append(isNullorEmpty(spc.getMaximum()) ? "" : spc.getMaximum());
                            spcValue.append(" | Sample Qty: ").append(isNullorEmpty(spc.getSampleQty()) ? "" : spc.getSampleQty());
                            fieldLabelAndValueList.add(new LabelValuePairDTO(spcLabel, spcValue.toString()));
                        }
                    }

                    if (!isNull(dataSegment.getCheckboxAndSectionHeaderList())) {
                        for (CheckboxAndSectionHeaderTypeDTO cs: dataSegment.getCheckboxAndSectionHeaderList()) {
                            if (cs.isCheckboxTypeSegBool()) {
                                String cbLabel = !isNullorEmpty(cs.getCheckboxLabel()) ? cs.getCheckboxLabel() : segmentLabel;
                                fieldLabelAndValueList.add(new LabelValuePairDTO(cbLabel, cs.isCheckboxCheckedBool() ? "Yes" : "No"));
                            } else if (cs.isSectionHeaderTypeSegBool()) {
                                String shLabel = !isNullorEmpty(cs.getSectionHeaderLabel()) ? cs.getSectionHeaderLabel() : segmentLabel;
                                fieldLabelAndValueList.add(new LabelValuePairDTO(shLabel, ""));
                            }
                        }
                    }

                    if (!isNull(dataSegment.getTimeLapseEventList())) {
                        for (TimeLapseEventTypeDTO tle: dataSegment.getTimeLapseEventList()) {
                            String tleLabel = !isNullorEmpty(tle.getTimeLapseEventLabel()) ? tle.getTimeLapseEventLabel() : segmentLabel;
                            fieldLabelAndValueList.add(new LabelValuePairDTO(tleLabel, tle.getEndTime()));
                        }
                    }
                }
            }
        }

        for (LabelValuePairDTO fieldLabelAndValue: fieldLabelAndValueList) {
            if (isNullorEmpty(fieldLabelAndValue.getFieldValue())) {
                fieldLabelAndValue.setFieldValue("");
            }
        }

        return fieldLabelAndValueList;
    }

    private void startParentOperation(UpdateWorkOrderOperationStepsRequestDTO parentOperationObject) throws Exception {
        if ("W".equals(parentOperationObject.getOperationStatus())) {
            UpdateWorkOrderOperationStepsRequestDTO startParentOpeationReq = new UpdateWorkOrderOperationStepsRequestDTO(parentOperationObject.getWorkOrder(),
                    parentOperationObject.getOperationStatus(), parentOperationObject.getOperationCode(), userInfo.getLoginId(),
                    parentOperationObject.getStepOrder(), parentOperationObject.getStepOrderSub(), parentOperationObject.getAuditTrailRevision(),
                    parentOperationObject.getPartNumber(), parentOperationObject.getAltOperation(), userInfo.getBusinessUnit());
            startWorkOrderOperation(startParentOpeationReq, null, null);
        }
    }

    public WoOperationStepCompletionQtyUpdateRequestDTO getWoOperationStepCompletionReq(GWorkOrders wo,
    GWorkOrderOperationSteps opStep) {
        WoOperationStepCompletionQtyUpdateRequestDTO req = new WoOperationStepCompletionQtyUpdateRequestDTO();
        WorkOrderOperationsResponseDTO currentStep = new WorkOrderOperationsResponseDTO();
        PropertyHelper.copyProperties( opStep, currentStep );
        req.setCurrentWoOperationStep(currentStep);
        List<GWorkOrderOperationSteps> stepList = null;
        if(wo != null) {
            stepList = workOrderDAO.getGWorkOrderOperationSteps(wo.getWorkOrder(), wo.getBusinessUnit(), wo.getAuditTrailRevision(), Arrays.asList("W", "S"), true);
        }
        GWorkOrderOperationSteps nextStep = null;
        if(stepList != null && !stepList.isEmpty()) {
            nextStep = stepList.get(0);
        }
        WorkOrderOperationsResponseDTO nextOpStep = new WorkOrderOperationsResponseDTO();
        if (nextStep != null) {
            PropertyHelper.copyProperties( nextStep, nextOpStep );
        }

        req.setNextWoOperationStep(nextOpStep);
        UpdateWorkOrderOperationStepsRequestDTO workOrderOperationStep = new UpdateWorkOrderOperationStepsRequestDTO();
        PropertyHelper.copyProperties( opStep, workOrderOperationStep );
        req.setWorkOrderOperationStep(workOrderOperationStep);
        req.getWorkOrderOperationStep().setPartNumber(wo.getPartNumber());
        req.getWorkOrderOperationStep().setPartRevision(wo.getPartRevision());
        // need to save transaction to lock data segments and instructions
        req.getWorkOrderOperationStep().setDateCodeQuantity(0L);
        return req;
    }

    public GtMasterUsage getGtMasterUsageFromSFEToolUsage(SFEToolUsage toolUsage) throws Exception {
        GtMasterUsage gtMasterUsage = new GtMasterUsage();
        gtMasterUsage.setPartNumber(toolUsage.getPartNumber());
        gtMasterUsage.setWorkOrder(toolUsage.getWorkOrder());
        gtMasterUsage.setOperation(toolUsage.getOperationCode());
        gtMasterUsage.setStepOrder(toolUsage.getStepOrder());
        gtMasterUsage.setStepOrderSub(toolUsage.getStepOrderSub());
        gtMasterUsage.setBusinessUnit(toolUsage.getBusinessUnit());
        gtMasterUsage.setToolNum(toolUsage.getToolNum());
        gtMasterUsage.setModule(toolUsage.getModule());
        gtMasterUsage.setModuleSn(toolUsage.getModuleSn());
        gtMasterUsage.setLoginid(userInfo.getLoginId());
        gtMasterUsage.setDateUsed(dateUtils.getCurrentSQLDate());
        return gtMasterUsage;
    }


    public void saveToolUsageOnOperationStepCompletion(SFEToolUsageDTO req) throws Exception{
        List<SFEToolUsage> sfeToolUsageList = shopFloorDAO.getSFEToolUSageListForRecord(req);
        if (!isListNullOrEmpty(sfeToolUsageList)) {
            List<GtMasterUsage> gtMasterUsageList = new ArrayList<>();
            for (SFEToolUsage toolUsage: sfeToolUsageList) {
                gtMasterUsageList.add(getGtMasterUsageFromSFEToolUsage(toolUsage));
            }
            toolUsageService.writeNewToolUsageList(ToolUpdateType.Tool, gtMasterUsageList);
        }
    }

    /**
     * Saves all custom data to SN_CUSTOM_DATA_SUMMARY table at the end of the save operation.
     * This method processes all element types except excluded types (sectionHeader, textarea, etc.).
     *
     * @param elementDataList List of custom element data being saved
     * @param businessUnit The business unit
     * @param moduleSn The operation step's minStepSn
     * @param batchNumber The batch number
     * @param workOrder The work order
     * @param operationPk The operation PK (G_OPERATION_PK)
     * @param opCodeRevision The operation code revision
     */
    public void saveCustomDataSummaries(List<SnCustomElementDataDTO> elementDataList, String businessUnit, long moduleSn,
                                         String batchNumber, String workOrder, long operationPk, long opCodeRevision) {
        try {
            for (SnCustomElementDataDTO elementData : elementDataList) {
                // Get element metadata
                GUiElements gUiElement = customElementDao.getUiElementByElementId(elementData.getElementId());
                if (gUiElement == null) {
                    continue; // Skip if element not found
                }

                String elementType = gUiElement.getElementType();

                // Skip element types that should not be saved to summary table
                if ("sectionHeader".equals(elementType) || "textarea".equals(elementType) ||
                    "attachmentbarWithTextarea".equals(elementType) || "spcDataEntry".equals(elementType)) {
                    continue;
                }

                // Only process operation-level elements (DATA_CAPTURE_LEVEL = 'O')
                if (!"O".equals(gUiElement.getDataCaptureLevel())) {
                    continue;
                }

                // Get the saved custom data record
                SnCustomData snCustomData = customElementDao.getAlreadySnSavedDataForElement(
                        elementData.getElementId(), moduleSn, elementData.getSerialNum(),
                        businessUnit, null, batchNumber, elementData.getPieceSequence());

                if (snCustomData == null) {
                    continue; // Skip if custom data not found
                }

                // Process different element types
                if ("timeControlled".equals(elementType)) {
                    // For timeControlled elements, save START_TIME, END_TIME, DURATION, and TIME_DURATION
                    shopFloorDAO.upsertCustomDataSummaryValue(businessUnit, moduleSn, batchNumber,
                            "timeDuration", "Time Duration", gUiElement.getLabel(), "string");

                    if (snCustomData.getStartTime() != null) {
                        Date displayStartTime = dateUtils.convertTimezoneUTCToUser(snCustomData.getStartTime());
                        String startTimeStr = new java.text.SimpleDateFormat("yyyy-MM-dd HH:mm:ss").format(displayStartTime);
                        shopFloorDAO.upsertCustomDataSummaryValue(businessUnit, moduleSn, batchNumber,
                                "startTime", "Start Time", startTimeStr, "datetime");
                    }
                    if (snCustomData.getEndTime() != null) {
                        Date displayEndTime = dateUtils.convertTimezoneUTCToUser(snCustomData.getEndTime());
                        String endTimeStr = new java.text.SimpleDateFormat("yyyy-MM-dd HH:mm:ss").format(displayEndTime);
                        shopFloorDAO.upsertCustomDataSummaryValue(businessUnit, moduleSn, batchNumber,
                                "endTime", "End Time", endTimeStr, "datetime");
                    }

                    // DURATION comes from element's ATTRIBUTES JSON
                    String duration = extractDurationFromAttributes(gUiElement);
                    if (duration != null && !duration.isEmpty()) {
                        shopFloorDAO.upsertCustomDataSummaryValue(businessUnit, moduleSn, batchNumber,
                                "duration", "Duration", duration, "number");
                    }

                } else if ("recordAsset".equals(elementType)) {
                    // For recordAsset elements, check assetInputType
                    String assetInputType = extractAssetInputType(gUiElement);

                    if ("undefined".equals(assetInputType) || assetInputType == null) {
                        // Undefined type: Value is stored in TEXT_VALUE, not in SN_ASSET_CUSTOM_DATA
                        String textValue = snCustomData.getTextValue();
                        shopFloorDAO.upsertCustomDataSummaryValue(businessUnit, moduleSn, batchNumber,
                                String.valueOf(elementData.getElementId()), gUiElement.getLabel(),
                                textValue != null ? textValue : "", "string");
                    } else {
                        // Grouped type (assetNumber/assetFamily): Get values from SN_ASSET_CUSTOM_DATA
                        List<SnAssetCustomData> assetDataList = shopFloorDAO.getSnAssetCustomDataBySnCustomDataPk(snCustomData.getSnCustomDataPk());
                        if (assetDataList != null && !assetDataList.isEmpty()) {
                            Map<Long, String> groupNoToNameMap = extractGroupNoToNameMap(gUiElement);
                            for (SnAssetCustomData assetData : assetDataList) {
                                String groupName = groupNoToNameMap.get(assetData.getGroupNo());
                                if (groupName != null) {
                                    String elementId = elementData.getElementId() + "_" + groupName.replace(" ", "_");
                                    String assetValue = assetData.getAssetValue() != null ? assetData.getAssetValue() : "";
                                    String displayName = gUiElement.getLabel() + " - " + groupName;
                                    shopFloorDAO.upsertCustomDataSummaryValue(businessUnit, moduleSn, batchNumber,
                                            elementId, displayName, assetValue, "string");
                                }
                            }
                        }
                    }

                } else if ("timeLapseEvent".equals(elementType)) {
                    // For timeLapseEvent elements, call specialized method
                    updateTimeLapseEventSummaries(businessUnit, moduleSn, batchNumber, workOrder, operationPk,
                            gUiElement.getGUiElementsPk(), opCodeRevision);

                } else {
                    // For other element types, save single value
                    String elementValue = extractElementValueAsString(snCustomData);
                    String dataType = determineDataType(gUiElement);  // Determine based on element type
                    String displayName = gUiElement.getLabel();

                    shopFloorDAO.upsertCustomDataSummaryValue(businessUnit, moduleSn, batchNumber,
                            String.valueOf(elementData.getElementId()), displayName, elementValue, dataType);
                }
            }
        } catch (Exception e) {
            // Log error but don't throw - summary updates are not critical
            logger.error("Error saving custom data summaries", e);
        }
    }

    /**
     * Extracts the duration value from the element's attributes JSON.
     * For timeControlled elements, duration is stored in attributes.
     *
     * @param gUiElement The UI element
     * @return The duration value as a string, or null if not found
     */
    private String extractDurationFromAttributes(GUiElements gUiElement) {
        try {
            if (gUiElement.getAttributes() != null) {
                String attributesJson = gUiElement.getAttributes().getSubString(1, (int) gUiElement.getAttributes().length());
                ObjectMapper mapper = new ObjectMapper();
                JsonNode jsonNode = mapper.readTree(attributesJson);
                if (jsonNode != null && jsonNode.has("duration")) {
                    return jsonNode.get("duration").asText();
                }
            }
        } catch (Exception e) {
            // Log error but don't throw - return null
            logger.error("Error extracting duration from attributes", e);
        }
        return null;
    }

    /**
     * Extracts the assetInputType from the element's attributes JSON.
     *
     * @param gUiElement The UI element
     * @return The assetInputType value, or "undefined" if not found
     */
    private String extractAssetInputType(GUiElements gUiElement) {
        try {
            if (gUiElement.getAttributes() != null) {
                String attributesJson = gUiElement.getAttributes().getSubString(1, (int) gUiElement.getAttributes().length());
                ObjectMapper mapper = new ObjectMapper();
                JsonNode jsonNode = mapper.readTree(attributesJson);
                if (jsonNode != null && jsonNode.has("assetInputType")) {
                    return jsonNode.get("assetInputType").asText();
                }
            }
        } catch (Exception e) {
            // Log error but don't throw - default to undefined
            logger.error("Error extracting assetInputType", e);
        }
        return "undefined";
    }

    /**
     * Extracts a mapping of groupNo to groupName from the element's attributes JSON.
     *
     * @param gUiElement The UI element
     * @return Map of groupNo to groupName
     */
    private Map<Long, String> extractGroupNoToNameMap(GUiElements gUiElement) {
        Map<Long, String> groupMap = new HashMap<>();
        try {
            if (gUiElement.getAttributes() != null) {
                String attributesJson = gUiElement.getAttributes().getSubString(1, (int) gUiElement.getAttributes().length());
                ObjectMapper mapper = new ObjectMapper();
                JsonNode jsonNode = mapper.readTree(attributesJson);
                if (jsonNode != null && jsonNode.has("recordAssetGroupsGrid")) {
                    JsonNode groupsArray = jsonNode.get("recordAssetGroupsGrid");
                    if (groupsArray.isArray()) {
                        for (JsonNode groupObj : groupsArray) {
                            if (groupObj.has("groupNo") && groupObj.has("groupName")) {
                                long groupNo = groupObj.get("groupNo").asLong();
                                String groupName = groupObj.get("groupName").asText();
                                groupMap.put(groupNo, groupName);
                            }
                        }
                    }
                }
            }
        } catch (Exception e) {
            // Log error but don't throw - return empty map
            logger.error("Error extracting group mappings", e);
        }
        return groupMap;
    }

    /**
     * Updates TIME_LAPSE_WARNING and TIME_LAPSE_EXPIRATION_DATE summary entries
     * when a timeLapseEvent element is saved.
     * Finds the linked dateTime element and uses its value to calculate warning/expiration dates.
     *
     * @param businessUnit The business unit
     * @param snsn The operation step sn
     * @param batchNumber The batch number
     * @param workOrder The work order
     * @param gOperationPk The operation PK (G_OPERATION_PK, not G_OPERATION_HIST_PK)
     * @param gUiElementPk The UI element PK (G_UI_ELEMENTS_PK, not element ID)
     * @param opCodeRevision The operation code revision (passed from parent)
     */
    private void updateTimeLapseEventSummaries(String businessUnit, long snsn, String batchNumber,
                                                String workOrder, long gOperationPk, long gUiElementPk, long opCodeRevision) {
        try {
            // Get the timeLapseEvent element definition
            GUiElements timeLapseElement = customElementDao.getUiElementByPk(gUiElementPk);
            if (timeLapseElement == null || !"timeLapseEvent".equals(timeLapseElement.getElementType())) {
                return;
            }

            // Use the existing ShopFloorService.getTimeLapseOperationData() method
            // This properly handles the datetime element being at a different step than the timeLapseEvent
            TimeLapseOperationDataRequestDTO request = new TimeLapseOperationDataRequestDTO(
                gOperationPk,
                gUiElementPk,
                workOrder,
                opCodeRevision,
                snsn,
                null,
                businessUnit
            );

            TimeLapseOperationDataResponseDTO response;
            try {
                response = getTimeLapseOperationData(request);
            } catch (SQLException e) {
                logger.error("Error calling getTimeLapseOperationData", e);
                return;
            }

            Date completionDate = response.getCompletionDate();
            if (completionDate == null) {
                return; // No completion date value found
            }

            // Extract warnMinutes and maxDuration from timeLapseEvent attributes
            String warnMinutesStr = null;
            String maxDurationStr = null;
            try {
                String attributesJson = customElementDao.getUiElementAttributesString(gUiElementPk);
                if (attributesJson != null) {
                    ObjectMapper mapper = new ObjectMapper();
                    JsonNode jsonArray = mapper.readTree(attributesJson);
                    if (jsonArray != null && jsonArray.isArray()) {
                        // Find the row that matches this timeLapseEvent element ID
                        for (JsonNode row : jsonArray) {
                            if (row.has("elementId")) {
                                long rowElementId = row.get("elementId").asLong();
                                if (rowElementId == gUiElementPk) {
                                    // Found the matching row, extract warnMinutes and maxDuration
                                    if (row.has("warnMinutes") && !row.get("warnMinutes").isNull()) {
                                        warnMinutesStr = row.get("warnMinutes").asText();
                                    }
                                    if (row.has("maxDuration") && !row.get("maxDuration").isNull()) {
                                        maxDurationStr = row.get("maxDuration").asText();
                                    }
                                    break;
                                }
                            }
                        }
                    }
                }
            } catch (Exception e) {
                logger.error("Error parsing timeLapseEvent attributes", e);
                return;
            }

            // Calculate and update TIME_LAPSE_WARNING
            if (warnMinutesStr != null && !warnMinutesStr.trim().isEmpty()) {
                try {
                    int warnMinutes = Integer.parseInt(warnMinutesStr);
                    Calendar cal = Calendar.getInstance();
                    cal.setTime(completionDate);
                    cal.add(Calendar.MINUTE, warnMinutes);
                    Date warningDate = cal.getTime();
                    String warningDateStr = new java.text.SimpleDateFormat("yyyy-MM-dd HH:mm:ss").format(warningDate);
                    shopFloorDAO.upsertCustomDataSummaryValue(businessUnit, snsn, batchNumber,
                            "timeLapseWarning", "Time Lapse Warning", warningDateStr, "datetime");
                } catch (NumberFormatException e) {
                    logger.error("Invalid warnMinutes value: {}", warnMinutesStr);
                }
            }

            // Calculate and update TIME_LAPSE_EXPIRATION_DATE
            if (maxDurationStr != null && !maxDurationStr.trim().isEmpty()) {
                try {
                    int maxDuration = Integer.parseInt(maxDurationStr);
                    Calendar cal = Calendar.getInstance();
                    cal.setTime(completionDate);
                    cal.add(Calendar.MINUTE, maxDuration);
                    Date expirationDate = cal.getTime();
                    String expirationDateStr = new java.text.SimpleDateFormat("yyyy-MM-dd HH:mm:ss").format(expirationDate);
                    shopFloorDAO.upsertCustomDataSummaryValue(businessUnit, snsn, batchNumber,
                            "timeLapseExpirationDate", "Time Lapse Expiration Date", expirationDateStr, "datetime");
                } catch (NumberFormatException e) {
                    logger.error("Invalid maxDuration value: {}", maxDurationStr);
                }
            }
        } catch (Exception e) {
            // Log error but don't throw - timeLapse updates are not critical
            logger.error("Error updating timeLapseEvent summaries", e);
        }
    }

    /**
     * Extracts the element value from SnCustomData and converts it to a string.
     * Checks multiple value fields (textValue, numberValue, dateValue) and returns the first non-null value.
     *
     * @param snCustomData The custom data record
     * @return The element value as a string, or null if all values are null
     */
    private String extractElementValueAsString(SnCustomData snCustomData) {
        // Check textValue
        if (snCustomData.getTextValue() != null) {
            return snCustomData.getTextValue();
        }

        // Check numberValue
        if (snCustomData.getNumberValue() != null) {
            return snCustomData.getNumberValue().toString();
        }

        // Check dateValue
        if (snCustomData.getDateValue() != null) {
            Date dateInUserTz = dateUtils.convertTimezoneUTCToUser(snCustomData.getDateValue());
            return new SimpleDateFormat("MM/dd/yyyy HH:mm:ss").format(dateInUserTz);
        }

        // No value found
        return null;
    }

    /**
     * Determines the data type based on the element type from G_UI_ELEMENTS.
     *
     * @param gUiElement The UI element definition
     * @return The data type (date, datetime, number, string)
     */
    private String determineDataType(GUiElements gUiElement) {
        if (gUiElement == null) {
            return "string"; // Default
        }

        String elementType = gUiElement.getElementType();
        if ("date".equals(elementType)) {
            return "date";
        }
        if ("datetime".equals(elementType)) {
            return "datetime";
        }
        if ("number".equals(elementType) || "customDataCalculation".equals(elementType)) {
            return "number";
        }
        // Default to string for all other types
        return "string";
    }

    /**
     * Saves an operation step and populates its custom data summary.
     * This method orchestrates saving the operation step to the database and
     * creating the necessary custom data summary records.
     *
     * @param gWorkOrderOperationSteps The operation step to save
     * @param isNew Whether this is a new operation step or an update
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
     * Populates placeholder custom data summary records for a given operation step.
     * This method is called when operation steps are created, before data capture occurs.
     * It creates empty records in SN_CUSTOM_DATA_SUMMARY to establish the schema for later data population.
     * Fetches custom elements using CustomDataCaptureService and processes them in Java.
     *
     * @param gWorkOrderOperationSteps The operation step to populate custom data for
     */
    public void populateCustomDataSummaryForOperationStep(GWorkOrderOperationSteps gWorkOrderOperationSteps) {
        Session session = null;
        Transaction transaction = null;
        try {
            session = sessionFactory.openSession();
            transaction = session.beginTransaction();
            String businessUnit = gWorkOrderOperationSteps.getBusinessUnit();

            // Get minStepSn for this operation step
            long minStepSn = shopFloorDAO.getMinStepSn(
                    session,
                    gWorkOrderOperationSteps.getWorkOrder(),
                    gWorkOrderOperationSteps.getOperationCode(),
                    gWorkOrderOperationSteps.getStepOrder(),
                    gWorkOrderOperationSteps.getStepOrderSub(),
                    businessUnit
            );

            // Delete existing custom data summary entries for this minStepSn and businessUnit
            shopFloorDAO.deleteCustomDataSummaryBySnsnAndBusinessUnit(session, minStepSn, businessUnit);

            Long gOperationHistPk = gWorkOrderOperationSteps.getGOperationHistPk();
            if (gOperationHistPk == null) {
                return; // No operation history, skip
            }

            // Query G_OPERATION_HIST to get G_OPERATION_PK and REVISION
            Object[] result = shopFloorDAO.getOperationHistInfo(session, gOperationHistPk);

            if (result == null) {
                return; // No operation history found
            }

            long gOperationPk = ((Number) result[0]).longValue();
            long revision = ((Number) result[1]).longValue();

            // Create request for fetching custom elements
            CustomElementGetRequestDTO request = new CustomElementGetRequestDTO(
                    gOperationPk,
                    revision,
                    "SN",
                    "shopData",
                    businessUnit
            );

            // Fetch custom elements
            CustomElementGetResponseDTO response = customDataCaptureService.getElementsByCustomRecord(session, request);
            if (response == null || response.getElements() == null || response.getElements().isEmpty()) {
                return; // No custom elements configured
            }

            if (response.getCustomRecordDetail() == null ||
                !"T".equals(response.getCustomRecordDetail().getEnableCustomDataCapture())) {
                return; // Custom data capture not enabled, skip database insertions
            }

            ObjectMapper objectMapper = new ObjectMapper();

            // Process each element
            for (CustomElementDTO element : response.getElements()) {
                String elementType = element.getElementType();

                // Only process operation-level elements (DATA_CAPTURE_LEVEL = 'O')
                if (!"O".equals(element.getDataCaptureLevel())) {
                    continue;
                }

                // Skip element types that do not need to be included in the summary save process
                if ("sectionHeader".equals(elementType) || "textarea".equals(elementType) ||
                        "attachmentbarWithTextarea".equals(elementType) || "spcDataEntry".equals(elementType)) {
                    continue;
                }

                // Handle special element types
                if ("timeControlled".equals(elementType)) {
                    insertTimeControlledPlaceholderRecords(session, businessUnit, element, minStepSn);
                } else if ("timeLapseEvent".equals(elementType)) {
                    insertTimeLapseEventPlaceholderRecords(session, businessUnit, minStepSn);
                } else if ("recordAsset".equals(elementType)) {
                    insertRecordAssetPlaceholderRecords(session, businessUnit, element, objectMapper, minStepSn);
                } else if ("customDataCalculation".equals(elementType)) {
                    // CDC is not displayed in SFE list grid — skip placeholder creation
                } else {
                    // Standard element
                    insertStandardElementPlaceholder(session, businessUnit, element, minStepSn);
                }
            }
        } catch (Exception e) {
            logger.error("Error populating custom data summary for operation step", e);
            // Rollback transaction on error
            if (transaction != null) {
                try {
                    transaction.rollback();
                } catch (Exception rollbackEx) {
                    logger.error("Error rolling back transaction", rollbackEx);
                }
            }
            // Don't throw exception - this is not critical for operation step creation
        } finally {
            // Commit transaction if no exceptions occurred
            if (transaction != null && transaction.isActive()) {
                try {
                    transaction.commit();
                } catch (Exception commitEx) {
                    logger.error("Error committing transaction", commitEx);
                }
            }
            if (session != null) {
                session.close();
            }
        }
    }

    private void insertStandardElementPlaceholder(Session session, String businessUnit, CustomElementDTO element, long minStepSn) {
        SnCustomDataSummary record = new SnCustomDataSummary();
        record.setBusinessUnit(businessUnit);
        record.setSnsn(minStepSn);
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
        } else if ("checkbox".equals(elementType)) {
            dataType = "boolean";
        }
        record.setDataType(dataType);

        shopFloorDAO.saveOrUpdateCustomDataSummaryRecord(session, record);
    }

    private void insertTimeControlledPlaceholderRecords(Session session, String businessUnit, CustomElementDTO element, long minStepSn) {
        // TIME_DURATION
        SnCustomDataSummary record1 = new SnCustomDataSummary();
        record1.setBusinessUnit(businessUnit);
        record1.setSnsn(minStepSn);
        record1.setBatchNumber(null);
        record1.setElementId("timeDuration");
        record1.setDisplayName("Time Duration");
        record1.setElementValue(element.getLabel());
        record1.setDataType("string");
        shopFloorDAO.saveOrUpdateCustomDataSummaryRecord(session, record1);

        // START_TIME
        SnCustomDataSummary record2 = new SnCustomDataSummary();
        record2.setBusinessUnit(businessUnit);
        record2.setSnsn(minStepSn);
        record2.setBatchNumber(null);
        record2.setElementId("startTime");
        record2.setDisplayName("Start Time");
        record2.setElementValue("");
        record2.setDataType("string");
        shopFloorDAO.saveOrUpdateCustomDataSummaryRecord(session, record2);

        // END_TIME
        SnCustomDataSummary record3 = new SnCustomDataSummary();
        record3.setBusinessUnit(businessUnit);
        record3.setSnsn(minStepSn);
        record3.setBatchNumber(null);
        record3.setElementId("endTime");
        record3.setDisplayName("End Time");
        record3.setElementValue("");
        record3.setDataType("string");
        shopFloorDAO.saveOrUpdateCustomDataSummaryRecord(session, record3);

        // DURATION - extract from element attributes JSON
        String durationValue = extractDurationFromElementDTO(element);
        SnCustomDataSummary record4 = new SnCustomDataSummary();
        record4.setBusinessUnit(businessUnit);
        record4.setSnsn(minStepSn);
        record4.setBatchNumber(null);
        record4.setElementId("DURATION");
        record4.setDisplayName("Duration");
        record4.setElementValue(durationValue != null ? durationValue : "");
        record4.setDataType("number");
        shopFloorDAO.saveOrUpdateCustomDataSummaryRecord(session, record4);
    }

    /**
     * Extracts the duration value from a timeControlled element's attributes JSON from CustomElementDTO.
     *
     * @param element The custom element DTO
     * @return The duration value as a string, or null if not found
     */
    private String extractDurationFromElementDTO(CustomElementDTO element) {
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
            logger.error("Error extracting duration from element attributes", e);
        }
        return null;
    }

    private void insertTimeLapseEventPlaceholderRecords(Session session, String businessUnit, long minStepSn) {
        // TIME_LAPSE_WARNING
        SnCustomDataSummary record1 = new SnCustomDataSummary();
        record1.setBusinessUnit(businessUnit);
        record1.setSnsn(minStepSn);
        record1.setBatchNumber(null);
        record1.setElementId("timeLapseWarning");
        record1.setDisplayName("Time Lapse Warning");
        record1.setElementValue("");
        record1.setDataType("string");
        shopFloorDAO.saveOrUpdateCustomDataSummaryRecord(session, record1);

        // TIME_LAPSE_EXPIRATION_DATE
        SnCustomDataSummary record2 = new SnCustomDataSummary();
        record2.setBusinessUnit(businessUnit);
        record2.setSnsn(minStepSn);
        record2.setBatchNumber(null);
        record2.setElementId("timeLapseExpirationDate");
        record2.setDisplayName("Time Lapse Expiration Date");
        record2.setElementValue("");
        record2.setDataType("datetime");
        shopFloorDAO.saveOrUpdateCustomDataSummaryRecord(session, record2);
    }

    private void prepopulateRecordAssetColumns(CustomElementDTO element, Map<String, CustomDataFieldDTO> customDataFields) {
        try {
            String attrs = element.getAttributes();
            String assetInputType = "undefined";
            JsonNode groupsNode = null;
            if (attrs != null && !attrs.trim().isEmpty()) {
                JsonNode attrNode = new ObjectMapper().readTree(attrs);
                JsonNode typeNode = attrNode.get("assetInputType");
                assetInputType = typeNode != null ? typeNode.asText() : "undefined";
                groupsNode = attrNode.get("recordAssetGroupsGrid");
            }
            if (("assetNumber".equals(assetInputType) || "assetFamily".equals(assetInputType))
                    && groupsNode != null && groupsNode.isArray()) {
                java.util.Set<String> groupNames = new java.util.LinkedHashSet<>();
                for (JsonNode g : groupsNode) {
                    if (g.get("groupName") != null) groupNames.add(g.get("groupName").asText());
                }
                for (String groupName : groupNames) {
                    String eid = element.getElementId() + "_" + groupName.replace(" ", "_");
                    String dn = element.getLabel();
                    if (!customDataFields.containsKey(eid)) {
                        customDataFields.put(eid, new CustomDataFieldDTO(eid, dn, "string"));
                    }
                }
            } else {
                String eid = String.valueOf(element.getElementId());
                if (!customDataFields.containsKey(eid)) {
                    customDataFields.put(eid, new CustomDataFieldDTO(eid, element.getLabel(), "string"));
                }
            }
        } catch (Exception e) {
            logger.error("Error pre-populating recordAsset column definitions", e);
        }
    }

    private void insertRecordAssetPlaceholderRecords(Session session, String businessUnit, CustomElementDTO element, ObjectMapper objectMapper, long minStepSn) {
        try {
            String attributes = element.getAttributes();
            if (attributes == null || attributes.trim().isEmpty()) {
                // No attributes, insert standard record
                insertRecordAssetUndefinedPlaceholder(session, businessUnit, element, minStepSn);
                return;
            }

            JsonNode attributesNode = objectMapper.readTree(attributes);
            JsonNode assetInputTypeNode = attributesNode.get("assetInputType");
            String assetInputType = (assetInputTypeNode != null) ? assetInputTypeNode.asText() : "undefined";

            if ("undefined".equals(assetInputType) || assetInputTypeNode == null) {
                insertRecordAssetUndefinedPlaceholder(session, businessUnit, element, minStepSn);
            } else if ("assetNumber".equals(assetInputType) || "assetFamily".equals(assetInputType)) {
                insertRecordAssetGroupedPlaceholder(session, businessUnit, element, attributesNode, assetInputType, minStepSn);
            } else {
                insertRecordAssetUndefinedPlaceholder(session, businessUnit, element, minStepSn);
            }
        } catch (Exception e) {
            logger.error("Error processing recordAsset element", e);
        }
    }

    private void insertRecordAssetUndefinedPlaceholder(Session session, String businessUnit, CustomElementDTO element, long minStepSn) {
        SnCustomDataSummary record = new SnCustomDataSummary();
        record.setBusinessUnit(businessUnit);
        record.setSnsn(minStepSn);
        record.setBatchNumber(null);
        record.setElementId(String.valueOf(element.getElementId()));
        record.setDisplayName(element.getLabel());
        record.setElementValue("");
        record.setDataType("string");
        shopFloorDAO.saveOrUpdateCustomDataSummaryRecord(session, record);
    }

    private void insertRecordAssetGroupedPlaceholder(Session session, String businessUnit, CustomElementDTO element,
                                                     JsonNode attributesNode, String assetInputType, long minStepSn) {
        try {
            JsonNode groupsNode = attributesNode.get("recordAssetGroupsGrid");
            if (groupsNode == null || !groupsNode.isArray()) {
                return;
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
            for (String groupName : distinctGroupNames) {
                String elementId = element.getElementId() + "_" + groupName.replace(" ", "_");
                String displayName;
                if ("assetNumber".equals(assetInputType)) {
                    displayName = "Record Asset Number \"" + groupName + "\" When Used";
                } else {
                    displayName = "Record Asset From Asset Family \"" + groupName + "\" When Used";
                }

                SnCustomDataSummary record = new SnCustomDataSummary();
                record.setBusinessUnit(businessUnit);
                record.setSnsn(minStepSn);
                record.setBatchNumber(null);
                record.setElementId(elementId);
                record.setDisplayName(displayName);
                record.setElementValue("");
                record.setDataType("string");
                shopFloorDAO.saveOrUpdateCustomDataSummaryRecord(session, record);
            }
        } catch (Exception e) {
            logger.error("Error processing recordAsset grouped elements", e);
        }
    }
}



