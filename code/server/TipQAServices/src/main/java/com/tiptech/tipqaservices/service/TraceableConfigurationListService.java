// LINT_TAG 228DBA1AA40BACA19E6EB813246AE5C0BBFE65EA7E7ECD77A78979EA8B8FBCE
//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaservices.service;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.dao.CustomElementDAO;
import com.tiptech.tipqadatamodel.dao.GLotTransactionsDAO;
import com.tiptech.tipqadatamodel.dao.GSerialAssignDAO;
import com.tiptech.tipqadatamodel.dao.GSetupDAO;
import com.tiptech.tipqadatamodel.dao.GSnTransactionsDAO;
import com.tiptech.tipqadatamodel.dao.InspectionDAO;
import com.tiptech.tipqadatamodel.dao.InterfaceDAO;
import com.tiptech.tipqadatamodel.dao.ItemDAO;
import com.tiptech.tipqadatamodel.dao.MemosDAO;
import com.tiptech.tipqadatamodel.dao.NcTypeDAO;
import com.tiptech.tipqadatamodel.dao.NonconformanceDAO;
import com.tiptech.tipqadatamodel.dao.OperationDAO;
import com.tiptech.tipqadatamodel.dao.ReceivingDAO;
import com.tiptech.tipqadatamodel.dao.RiRecordDAO;
import com.tiptech.tipqadatamodel.dao.RiTransactDAO;
import com.tiptech.tipqadatamodel.dao.SecurityDAO;
import com.tiptech.tipqadatamodel.dao.SnEventDAO;
import com.tiptech.tipqadatamodel.dao.SnProcDAO;
import com.tiptech.tipqadatamodel.dao.SnSetupDAO;
import com.tiptech.tipqadatamodel.dao.SnUpperLevelDAO;
import com.tiptech.tipqadatamodel.dao.StgWoPickListDAO;
import com.tiptech.tipqadatamodel.dao.TCMAllocationStatusDAO;
import com.tiptech.tipqadatamodel.dao.TCMInventoryStatusDAO;
import com.tiptech.tipqadatamodel.dao.TcmInventoryDAO;
import com.tiptech.tipqadatamodel.dao.TemperatureControlledMaterialDAO;
import com.tiptech.tipqadatamodel.dao.TestInspectListDAO;
import com.tiptech.tipqadatamodel.dao.TraceableConfigurationListDAO;
import com.tiptech.tipqadatamodel.dao.WorkOrderDAO;
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.GItemMaster;
import com.tiptech.tipqadatamodel.domain.GItemMasterExt;
import com.tiptech.tipqadatamodel.domain.GItemMasterIntControl;
import com.tiptech.tipqadatamodel.domain.GLotTransactions;
import com.tiptech.tipqadatamodel.domain.GOperation;
import com.tiptech.tipqadatamodel.domain.GSerialAssign;
import com.tiptech.tipqadatamodel.domain.GSetup;
import com.tiptech.tipqadatamodel.domain.GSkillsToEmp;
import com.tiptech.tipqadatamodel.domain.GSnTransactions;
import com.tiptech.tipqadatamodel.domain.GUiElements;
import com.tiptech.tipqadatamodel.domain.GUiRecordsToElements;
import com.tiptech.tipqadatamodel.domain.GWorkOrderOperationSteps;
import com.tiptech.tipqadatamodel.domain.GWorkOrders;
import com.tiptech.tipqadatamodel.domain.GWorkOrdersPickList;
import com.tiptech.tipqadatamodel.domain.ImMaterialAllocation;
import com.tiptech.tipqadatamodel.domain.Nonconform;
import com.tiptech.tipqadatamodel.domain.RiRecord;
import com.tiptech.tipqadatamodel.domain.RiTransact;
import com.tiptech.tipqadatamodel.domain.SnBomLower;
import com.tiptech.tipqadatamodel.domain.SnBomLowerExt;
import com.tiptech.tipqadatamodel.domain.SnBomUpper;
import com.tiptech.tipqadatamodel.domain.SnLowerLevel;
import com.tiptech.tipqadatamodel.domain.SnLowerLevelExt;
import com.tiptech.tipqadatamodel.domain.SnPwadmin;
import com.tiptech.tipqadatamodel.domain.SnUpperLevel;
import com.tiptech.tipqadatamodel.domain.TCMAllocationStatus;
import com.tiptech.tipqadatamodel.domain.TCMAllocationStatusReasonCode;
import com.tiptech.tipqadatamodel.domain.TCMInventoryStatus;
import com.tiptech.tipqadatamodel.domain.TcmInventory;
import com.tiptech.tipqadatamodel.domain.TcmTransaction;
import com.tiptech.tipqadatamodel.domain.TraceableCustomData;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentLogDTO;
import com.tiptech.tipqadatamodel.dto.AssignedSerialNumberForWorkOrderResponseDTO;
import com.tiptech.tipqadatamodel.dto.AttachmentRequestDTO;
import com.tiptech.tipqadatamodel.dto.AttachmentResponseDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.ConfigHistReportRequestDTO;
import com.tiptech.tipqadatamodel.dto.DataSegmentForReportDTO;
import com.tiptech.tipqadatamodel.dto.DuplicateInventoryForSingleUseItemNumberResultDTO;
import com.tiptech.tipqadatamodel.dto.GLotTransactMaterialGridDataDTO;
import com.tiptech.tipqadatamodel.dto.GetItemMasterQueryResponseObject;
import com.tiptech.tipqadatamodel.dto.IMInventoryTransactionRecordDTO;
import com.tiptech.tipqadatamodel.dto.InterfaceProfileToBuDTO;
import com.tiptech.tipqadatamodel.dto.IpRecMinimalInfoObj;
import com.tiptech.tipqadatamodel.dto.ItemMasterDTO;
import com.tiptech.tipqadatamodel.dto.LowerLevelResponseDTO;
import com.tiptech.tipqadatamodel.dto.LowerLevelResponseWithPickListDTO;
import com.tiptech.tipqadatamodel.dto.NcKeyDataDTO;
import com.tiptech.tipqadatamodel.dto.NcTypeExtDTO;
import com.tiptech.tipqadatamodel.dto.QueryOptionsDTO;
import com.tiptech.tipqadatamodel.dto.QueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.ReceivingInspectionRecordRequestDTO;
import com.tiptech.tipqadatamodel.dto.RiRecMinimalInfoObj;
import com.tiptech.tipqadatamodel.dto.RiTransactDTO;
import com.tiptech.tipqadatamodel.dto.SFELowerLevelTransactMaterialGridDataRequestDTO;
import com.tiptech.tipqadatamodel.dto.SFELowerLevelTransactMaterialGridDataResponseDTO;
import com.tiptech.tipqadatamodel.dto.SerialDTO;
import com.tiptech.tipqadatamodel.dto.SnLogEventSummaryExtraDTO;
import com.tiptech.tipqadatamodel.dto.SnSetupDTO;
import com.tiptech.tipqadatamodel.dto.SnTransactMaterialGridDataDTO;
import com.tiptech.tipqadatamodel.dto.SnUpperLevelDTO;
import com.tiptech.tipqadatamodel.dto.TCMInventoryFindFormQueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.TCMInventoryListFindFormRecordDTO;
import com.tiptech.tipqadatamodel.dto.TCMInventorySaveOrUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.TCMInventorySaveOrUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.TcBOMRequestDTO;
import com.tiptech.tipqadatamodel.dto.TcBOMResponseDTO;
import com.tiptech.tipqadatamodel.dto.TcBOMUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.TcBOMUpperQueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.TcCreateRequestDTO;
import com.tiptech.tipqadatamodel.dto.TcCreateResponseDTO;
import com.tiptech.tipqadatamodel.dto.TcGetLowerRequestDTO;
import com.tiptech.tipqadatamodel.dto.TcmInventoryWorkOrderDataDTO;
import com.tiptech.tipqadatamodel.dto.TraceableConfigurationListDTO;
import com.tiptech.tipqadatamodel.dto.TraceableIndenturedChartView;
import com.tiptech.tipqadatamodel.dto.TraceableIndenturedListRec;
import com.tiptech.tipqadatamodel.dto.TraceableIndenturedListsRequestDTO;
import com.tiptech.tipqadatamodel.dto.TraceableIndenturedTreeView;
import com.tiptech.tipqadatamodel.dto.TraceableIndenturedViewRequestDTO;
import com.tiptech.tipqadatamodel.dto.UpdateLotTransactionRecordRequestDTO;
import com.tiptech.tipqadatamodel.dto.UpdateSnTransactionRecordRequestDTO;
import com.tiptech.tipqadatamodel.dto.UpdateTraceableConfigurationFromNcRequestDTO;
import com.tiptech.tipqadatamodel.dto.UpperLevelConfigListResponseDTO;
import com.tiptech.tipqadatamodel.dto.WorkOrderQueryRequestDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.ListUtils;
import com.tiptech.tipqadatamodel.util.Pair;
import com.tiptech.tipqadatamodel.util.ProjectAccess;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqadatamodel.util.PropertyUtil;
import com.tiptech.tipqadatamodel.util.TipUtils;
import com.tiptech.tipqaservices.dto.CustomElementGetRequestDTO;
import com.tiptech.tipqaservices.dto.CustomElementGetResponseDTO;
import com.tiptech.tipqaservices.dto.DmWhereUsedDTO;
import com.tiptech.tipqaservices.dto.DmWhereUsedRequestDTO;
import com.tiptech.tipqaservices.dto.GetInventoryRecordForTransactionOutResponseDTO;
import com.tiptech.tipqaservices.dto.GetTcBomRecordsRequestDTO;
import com.tiptech.tipqaservices.dto.GetUpperLevelForUpdateFromNcRequestDTO;
import com.tiptech.tipqaservices.dto.ItemMasterRequestDTO;
import com.tiptech.tipqaservices.dto.ItemMasterResponseDTO;
import com.tiptech.tipqaservices.dto.LogEventSummaryDataRequestDTO;
import com.tiptech.tipqaservices.dto.LogEventSummaryDataResponseDTO;
import com.tiptech.tipqaservices.dto.LowerConfigurationDTO;
import com.tiptech.tipqaservices.dto.LowerLevelListResponseDTO;
import com.tiptech.tipqaservices.dto.MemoRequestDTO;
import com.tiptech.tipqaservices.dto.OutboundRecordCreationNonTcmDTO;
import com.tiptech.tipqaservices.dto.OutboundRecordCreationNonTcmReqDTO;
import com.tiptech.tipqaservices.dto.RecordLockStatusDTO;
import com.tiptech.tipqaservices.dto.ReportResponseDTO;
import com.tiptech.tipqaservices.dto.SaveMaterialAllocationDTO;
import com.tiptech.tipqaservices.dto.SnBOMResponse;
import com.tiptech.tipqaservices.dto.SnBOMResponseListDTO;
import com.tiptech.tipqaservices.dto.SnBomLowerRequestDTO;
import com.tiptech.tipqaservices.dto.SnLowerLevelByPnDTO;
import com.tiptech.tipqaservices.dto.SnUpperLevelListRepsonseDTO;
import com.tiptech.tipqaservices.dto.StandaloneTcCreateRequestDTO;
import com.tiptech.tipqaservices.dto.TcApprovePassFailResponseDTO;
import com.tiptech.tipqaservices.dto.TcBOMDrilldownRequestDTO;
import com.tiptech.tipqaservices.dto.TcBOMLowerRequestDTO;
import com.tiptech.tipqaservices.dto.TcBOMLowerResponseDTO;
import com.tiptech.tipqaservices.dto.TcBOMUpperRequestDTO;
import com.tiptech.tipqaservices.dto.TcBOMUpperResponseDTO;
import com.tiptech.tipqaservices.dto.TcCheckUlValidationRequestDTO;
import com.tiptech.tipqaservices.dto.TcCheckUlValidationResponseDTO;
import com.tiptech.tipqaservices.dto.TcCompletionApprovalRecordsRequestDTO;
import com.tiptech.tipqaservices.dto.TcConfigListResponseDTO;
import com.tiptech.tipqaservices.dto.TcFilterItemResponseDTO;
import com.tiptech.tipqaservices.dto.TcFilterRequestDTO;
import com.tiptech.tipqaservices.dto.TcFilterResponseDTO;
import com.tiptech.tipqaservices.dto.TcGetLowerAuditRequestDTO;
import com.tiptech.tipqaservices.dto.TcGetRequestDTO;
import com.tiptech.tipqaservices.dto.TcGetResponseDTO;
import com.tiptech.tipqaservices.dto.TcInventoryUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.TcLatestInventoryShelfLifeDataRequestDTO;
import com.tiptech.tipqaservices.dto.TcLatestInventoryShelfLifeDataResponseDTO;
import com.tiptech.tipqaservices.dto.TcListRequestDTO;
import com.tiptech.tipqaservices.dto.TcLowerLevelListsForMassCompleteRequestDTO;
import com.tiptech.tipqaservices.dto.TcLowerLevelListsForMassCompleteResponseDTO;
import com.tiptech.tipqaservices.dto.TcMassApproveCompleteResponseDTO;
import com.tiptech.tipqaservices.dto.TcMassCompleteRequestDTO;
import com.tiptech.tipqaservices.dto.TcShelfLifeUpdateDataRequestDTO;
import com.tiptech.tipqaservices.dto.TcShelfLifeUpdateDataResponseDTO;
import com.tiptech.tipqaservices.dto.TraceableConfigReportListDTO;
import com.tiptech.tipqaservices.dto.TraceableConfigurationApplyChangesRequestDTO;
import com.tiptech.tipqaservices.dto.TraceableConfigurationApplyChangesResponseDTO;
import com.tiptech.tipqaservices.dto.TraceableConfigurationGetRequestDTO;
import com.tiptech.tipqaservices.dto.TraceableConfigurationGetResponseDTO;
import com.tiptech.tipqaservices.dto.TraceableConfigurationListRequestDTO;
import com.tiptech.tipqaservices.dto.TraceableConfigurationListResponseDTO;
import com.tiptech.tipqaservices.dto.TraceableConfigurationLotCodeRequestDTO;
import com.tiptech.tipqaservices.dto.TraceableConfigurationLotCodeResponseDTO;
import com.tiptech.tipqaservices.dto.TraceableConfigurationLowerLevelAuditTrailRepsonseDTO;
import com.tiptech.tipqaservices.dto.TraceableConfigurationLowerLevelAuditTrailRequestDTO;
import com.tiptech.tipqaservices.dto.TraceableConfigurationPickListRequestDTO;
import com.tiptech.tipqaservices.dto.TraceableConfigurationPickListResponseDTO;
import com.tiptech.tipqaservices.dto.TraceableConfigurationReportRequestDTO;
import com.tiptech.tipqaservices.dto.TraceableConfigurationSetupRequestDTO;
import com.tiptech.tipqaservices.dto.TraceableConfigurationSetupResponseDTO;
import com.tiptech.tipqaservices.dto.TraceableConfigurationUpdateLowerLevelRequestDTO;
import com.tiptech.tipqaservices.dto.TraceableConfigurationUpdateLowerLevelResponseDTO;
import com.tiptech.tipqaservices.dto.TraceableConfigurationUpperLevelAuditTrailRequestDTO;
import com.tiptech.tipqaservices.dto.TraceableIndenturedListsResponseDTO;
import com.tiptech.tipqaservices.dto.TraceableIndenturedViewResponseDTO;
import com.tiptech.tipqaservices.dto.TransactOrReturnMaterialApiRelatedData;
import com.tiptech.tipqaservices.dto.TransactOrReturnMaterialRequestDTO;
import com.tiptech.tipqaservices.dto.UpdateDrillDownOperationsRequestDTO;
import com.tiptech.tipqaservices.dto.UpdateSnUpperLevelRequestDTO;
import com.tiptech.tipqaservices.dto.UpdateSnUpperLevelResponseDTO;
import com.tiptech.tipqaservices.dto.UpdateTcBomRecordsRequestDTO;
import com.tiptech.tipqaservices.dto.UpperLowerPartRevRequestDTO;
import com.tiptech.tipqaservices.dto.UpperLowerPartRevResponseDTO;
import com.tiptech.tipqaservices.dto.ValidateInventoryForSingleUseItemNumberRequestDTO;
import com.tiptech.tipqaservices.dto.ValidateInventoryForSingleUseItemNumberResponseDTO;
import com.tiptech.tipqaservices.dto.ValidateLowerLevelRequestDTO;
import com.tiptech.tipqaservices.dto.traceableConfigurationCompleteRequestDTO;
import com.tiptech.tipqaservices.util.CSVField;
import net.sf.jasperreports.engine.JREmptyDataSource;
import net.sf.jasperreports.engine.JRException;
import net.sf.jasperreports.engine.JasperFillManager;
import net.sf.jasperreports.engine.JasperPrint;
import net.sf.jasperreports.engine.data.JRBeanCollectionDataSource;
import org.apache.commons.beanutils.BeanUtils;
import org.apache.commons.io.FileUtils;
import org.apache.commons.lang3.tuple.ImmutableTriple;
import org.apache.commons.lang3.tuple.Triple;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.apache.maven.shared.utils.StringUtils;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.springframework.beans.factory.BeanCreationException;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import jakarta.servlet.ServletContext;
import java.io.File;
import java.io.FileNotFoundException;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.OutputStream;
import java.lang.reflect.InvocationTargetException;
import java.math.BigDecimal;
import java.math.RoundingMode;
import java.nio.file.Files;
import java.security.InvalidParameterException;
import java.sql.SQLException;
import java.text.DateFormat;
import java.text.SimpleDateFormat;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Collections;
import java.util.Date;
import java.util.HashMap;
import java.util.HashSet;
import java.util.Iterator;
import java.util.List;
import java.util.Map;
import java.util.Map.Entry;
import java.util.Objects;
import java.util.Random;
import java.util.Set;
import java.util.stream.Collectors;
import java.util.zip.ZipOutputStream;

import static com.tiptech.tipqadatamodel.util.PropertyHelper.copyProperties;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import static com.tiptech.tipqaservices.util.DebugUtility.objToString;
import static java.util.Objects.isNull;

@Service(value = "TraceableConfigurationListService")
@Scope("singleton")
public class TraceableConfigurationListService {

    final static Logger logger = LogManager.getLogger(TraceableConfigurationListService.class);

    @Autowired
    private SessionFactory sessionFactory;

    @Autowired
    private BusinessUnitDAO businessUnitDAO;

    @Autowired
    private BusinessUnitService businessUnitService;

    @Autowired
    private DateUtils dateUtils;

    @Autowired
    private ExportLicenseService exportLicenseSvc;

    @Autowired
    private GSerialAssignDAO gSerialAssignDAO;

    @Autowired
    private InspectionDAO inspectionDAO;

    @Autowired
    private ItemDAO itemDAO;

    @Autowired
    private MemosDAO memosDAO;

    // BUG FIX: Maps to track component-specific serial assignment from pick lists
    // This ensures each component gets its correct pre-assigned serial number
    // Key: component identifier, Value: list of assigned serials for that component
    private Map<String, List<String>> componentSerialAssignments = new HashMap<>();
    private Map<String, Integer> componentSerialIndexTracker = new HashMap<>();

    @Autowired
    private MemoService memoService;

    @Autowired
    private StgWoPickListDAO stgWoPickListDAO;

    @Autowired
    private NonconformanceDAO nonconformanceDAO;

    @Autowired
    OperationDAO operationDAO;

    @Autowired
    private QueryService queryService;

    @Autowired
    private ReceivingDAO receivingDAO;

    @Autowired
    private RiRecordDAO riRecordDAO;

    @Autowired
    private RiTransactDAO riTransactDAO;

    @Autowired
    private SecurityDAO securityDAO;

    @Autowired
    private SnSetupDAO snSetUpDAO;

    @Autowired
    private SnUpperLevelDAO snUpperLevelDAO;

    @Autowired
    private TestInspectListDAO testInspectListDAO;

    @Autowired
    private TraceableConfigurationListDAO traceableConfigurationListDAO;

    @Autowired
    private TraceableConfigurationListService traceableConfigurationListService;

    @Autowired
    private UserInfo userInfo;

    @Autowired
    private UserService userService;

    @Autowired
    private WorkOrderDAO workOrderDAO;

    @Autowired
    private NotificationTemplateService notificationTemplateService;

    @Autowired
    private ServletContext context;

    @Autowired
    private ReportService reportService;

    @Autowired
    private CSVFileGenerateService csvFileGenerateService;

    @Autowired
    private NonconformanceReportService nonconformanceReportService;

    @Autowired
    private ReceivingInspectionCodeMaintenanceService receivingInspectionCodeMaintenanceService;

    @Autowired
    private InspectionService inspectionService;

    @Autowired
    private TcmInventoryDAO tcmInventoryDAO;

    @Autowired
    private UtilService utilService;

    @Autowired
    private InterfaceDAO interfaceDAO;

    @Autowired
    private SnProcDAO snProcDAO;

    @Autowired
    private TCMInventoryStatusDAO tcmInventoryStatusDAO;

    @Autowired
    private TemperatureControlledMaterialService temperatureControlledMaterialService;

    @Autowired
    private SnSetupDAO snSetupDAO;

    @Autowired
    private TCMInventoryMasterService tcmInventoryMasterService;

    @Autowired
    private WorkOrderService workOrderService;

    @Autowired
    private TCMAllocationStatusDAO tCMAllocationStatusDAO;

    @Autowired
    private ShopFloorService shopFloorService;

    @Autowired
    private GLotTransactionsDAO gLotTransactionDao;

    @Autowired
    private RecordLockingService recordLockingService;

    @Autowired
    private NcTypeDAO ncTypeDAO;

    @Autowired
    private ItemMasterService itemMasterService;

    @Autowired
    private GSetupDAO gSetupDAO;

    @Autowired
    private CustomElementDAO customElementDAO;

    @Autowired
    private CustomDataCaptureService customDataCaptureService;

    @Autowired
    private SnEventDAO snEventDAO;


    @Autowired
    private CommonCodeMaintService commonCodeMaintService;

    @Autowired
    private TemperatureControlledMaterialDAO temperatureControlledMaterialDAO;

    @Autowired
    private ProjectAccess projectAccess;

    @Autowired
    private AgentLog agentLog;
    
    @Autowired
    private GSnTransactionsDAO gSnTransactionDao;
    
    @Autowired
    private InterfaceService interfaceService;

    @Autowired
    private AttachmentsService attachmentsService;

    @Autowired
    private DMDocumentService dmDocumentService;

    public TraceableConfigurationLotCodeResponseDTO lookupLotCode(TraceableConfigurationLotCodeRequestDTO req) throws Exception {
        TraceableConfigurationLotCodeResponseDTO response = new TraceableConfigurationLotCodeResponseDTO();
        List<String> relatedBusinessUnits = businessUnitService.getRelatedBusinessUnits(req.getBusinessUnit());
        List<String> lotCodes = new ArrayList<>();
        SnSetupDTO snSetup = snSetUpDAO.getSnSetup(req.getBusinessUnit());
        SnUpperLevel snUpperLevel = itemDAO.getSnUpperLevel(relatedBusinessUnits, req.getPartNumber(), req.getSerialNumber(), false);
        if (!isNull(snUpperLevel) && !isNullorEmpty(snUpperLevel.getUlLotCode())) {
            lotCodes.add(snUpperLevel.getUlLotCode());
        }
        if (lotCodes.isEmpty() && "T".equals(snSetup.getUseSnFromRi())) {
            List<RiTransact> riTransactList = riTransactDAO.getRiTransactList(relatedBusinessUnits, req.getSerialNumber(), req.getPartNumber());
            if (!riTransactList.isEmpty()) {
                String lotCode = null;
                Date riTransactDate = null;
                for (RiTransact riTransact : riTransactList) {
                    if (!isNullorEmpty(riTransact.getLotCode()) && (isNull(riTransactDate) || (riTransactDate.compareTo(riTransact.getDateTransact()) < 0))) {
                        lotCode = riTransact.getLotCode();
                        riTransactDate = riTransact.getDateTransact();
                    }
                }
                if (!isNullorEmpty(lotCode)) {
                    lotCodes.add(lotCode);
                }
            }
        }
        response.setLotCodes(lotCodes);
        return response;
    }

    @Transactional
    public BaseDTO updateDrillDownOperations(UpdateDrillDownOperationsRequestDTO req) throws Exception {
        Session session = sessionFactory.getCurrentSession();
        SnSetupDTO snSetup = snSetUpDAO.getSnSetup(req.getBusinessUnit());
        if(!"T".equals(snSetup.getUpdateOpcodeInConfigChain())) {
            return new BaseDTO();
        }
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        List<Triple<String, String, String>> currentList = new ArrayList<>();
        Set<Triple<String, String, String>> prevSet = new HashSet<>();
        SnUpperLevel snUpperLevel = itemDAO.getSnUpperLevel(session, req.getBusinessUnit(), req.getUlsn(), req.getUlRev());
        if(!isNull(snUpperLevel)) {
            List<LowerLevelResponseDTO> lowerLevels
                    = itemDAO.getSnLowerLevel(session, req.getBusinessUnit(), snUpperLevel.getUlsn(), snUpperLevel.getUlRev(), businessUnitList, null);
            for(LowerLevelResponseDTO lowerLevel : lowerLevels) {
                currentList.add(ImmutableTriple.of(lowerLevel.getLlPartNumber(), lowerLevel.getLlSerialNumber(), lowerLevel.getBusinessUnit()));
            }
            Date now = dateUtils.getCurrentUTCDate();
            while (!currentList.isEmpty()) {
                Triple<String, String, String> item = currentList.get(0);
                currentList.remove(item);
                if (!prevSet.contains(item)) {
                    prevSet.add(item);
                    snUpperLevel = itemDAO.getSnUpperLevel(session, List.of(item.getRight()), item.getLeft(), item.getMiddle(), false);
                    if (!isNull(snUpperLevel)) {
                        lowerLevels = itemDAO.getSnLowerLevel(session, req.getBusinessUnit(), snUpperLevel.getUlsn(), snUpperLevel.getUlRev(), businessUnitList, null);
                        SnUpperLevel newSnUpperLevel = new SnUpperLevel();
                        BeanUtils.copyProperties(newSnUpperLevel, snUpperLevel);
                        newSnUpperLevel.setSnUpperLevelPk(0);
                        newSnUpperLevel.setUlRev(snUpperLevel.getUlRev().add(BigDecimal.ONE));
                        snUpperLevel.setRStatus("I");
                        itemDAO.saveSnUpperLevel(snUpperLevel);
                        newSnUpperLevel.setRStatus("A");
                        newSnUpperLevel.setUlOperation(req.getUlOperation());
                        newSnUpperLevel.setDateModified(now);
                        newSnUpperLevel.setWhoModified(userInfo.getLoginId());
                        itemDAO.saveSnUpperLevel(newSnUpperLevel);
                        for (LowerLevelResponseDTO lowerLevel : lowerLevels) {
                            SnLowerLevel snLowerLevel = new SnLowerLevel();
                            BeanUtils.copyProperties(snLowerLevel, lowerLevel);
                            snLowerLevel.setUlRev(snUpperLevel.getUlRev());
                            snLowerLevel.setDateModified(now);
                            snLowerLevel.setWhoModified(userInfo.getLoginId());
                            itemDAO.saveSnLowerLevel(snLowerLevel);
                            currentList.add(ImmutableTriple.of(lowerLevel.getLlPartNumber(), lowerLevel.getLlSerialNumber(), lowerLevel.getBusinessUnit()));
                        }
                    }
                }
            }
        }
        return new BaseDTO();
    }

    public UpdateSnUpperLevelResponseDTO updateSnUpperLevel(UpdateSnUpperLevelRequestDTO requestDTO) throws Exception {

        UpdateSnUpperLevelResponseDTO response = new UpdateSnUpperLevelResponseDTO();

        List<String> buList = businessUnitService.getBusinessUnitList(requestDTO.getBusinessUnit());
        SnSetupDTO snSetup = snSetUpDAO.getSnSetup(requestDTO.getBusinessUnit());

        StandaloneTcCreateRequestDTO validationRequestDTO = new StandaloneTcCreateRequestDTO();
        BeanUtils.copyProperties(validationRequestDTO, requestDTO);
        String errorMessage = validateStandAloneTcCreate(validationRequestDTO, snSetup, buList);
        if(!isNullorEmpty(errorMessage)) {
            response.setMessage(errorMessage);
            return response;
        }

        if(isNullorEmpty(requestDTO.getWorkOrder())) {
            if(!isNull(snSetup.getSubstWorkOrder())) {
                requestDTO.setWorkOrder(snSetup.getSubstWorkOrder());
            } else {
                requestDTO.setWorkOrder("N/A");
            }
        }

        if(requestDTO.getIsUpperLevelCommentsChange()) {
            long mtsn = memoService.saveMemo("SN", requestDTO.getBusinessUnit(), requestDTO.getUpperLevelComments(), requestDTO.getUlConfigMtsn());
            requestDTO.setUlConfigMtsn(mtsn);
        }

        Date now = dateUtils.getCurrentUTCDate();
        SnUpperLevel upperLevel = new SnUpperLevel();
        BeanUtils.copyProperties(upperLevel, requestDTO);
        upperLevel.setDateModified(now);
        upperLevel.setUlRev((upperLevel.getUlRev().add(BigDecimal.ONE)));
        itemDAO.insertSnUpperLevel(upperLevel);

        // get snupperlevel
        SnUpperLevel snUpperLevel = itemDAO.getSnUpperLevel(requestDTO.getBusinessUnit(), requestDTO.getUlsn(), upperLevel.getUlRev());
        // response
        response.setSnUpperLevel(snUpperLevel);
        response.setUpperLevelComments(requestDTO.getUpperLevelComments());

        return response;
    }

    public TraceableConfigurationLowerLevelAuditTrailRepsonseDTO getTraceableConfigurationLowerLevelAuditTrail(TraceableConfigurationLowerLevelAuditTrailRequestDTO request) throws Exception {
        String businessUnit = request.getBusinessUnit();
        long ulsn = request.getUlsn();
        BigDecimal ulRev = request.getUlRev();
        List<String> businessUnitList = null;
        if(!isNullorEmpty(businessUnit)) {
            businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        }

        List<LowerLevelResponseDTO> lowerLevelResponseDTOList = itemDAO.getTraceableConfigurationLowerLevelAuditTrail(businessUnit, ulsn, ulRev, businessUnitList);

        TraceableConfigurationLowerLevelAuditTrailRepsonseDTO response = new TraceableConfigurationLowerLevelAuditTrailRepsonseDTO();
        if(lowerLevelResponseDTOList != null) {
            response.setLowerLevelHistList(lowerLevelResponseDTOList);
        }
        return response;
    }

    public TcConfigListResponseDTO getTraceableConfigurationUpperLevelAuditTrail(TraceableConfigurationUpperLevelAuditTrailRequestDTO request) throws Exception {
        if(isNull(request)) {
            throw new IllegalArgumentException(objToString(request, TraceableConfigurationListRequestDTO.class));
        }
        String businessUnit = request.getBusinessUnit();
        String ulSerialNumber = request.getUlSerialNumber();
        String ulPartNumber = request.getUlPartNumber();
        long ulsn = request.getUlsn() == null ? 0 : request.getUlsn();
        List<String> businessUnits = null;
        if(!isNullorEmpty(businessUnit)) {
            businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        }
        TcConfigListResponseDTO response = new TcConfigListResponseDTO();
        List<SnUpperLevelDTO> tcTempList = traceableConfigurationListDAO.getTraceableConfigurationUpperLevelAuditTrail(businessUnit, businessUnits, ulSerialNumber, ulPartNumber, ulsn);
        response.setTcList(tcTempList);
        return response;
    }

    public TraceableConfigurationListResponseDTO getTraceableConfigurationList(TraceableConfigurationListRequestDTO request) throws Exception {
        if(isNull(request)) {
            throw new IllegalArgumentException(objToString(request, TraceableConfigurationListRequestDTO.class));
        }
        String businessUnit = request.getBusinessUnit();
        String masterBusinessUnit = request.getMasterBusinessUnit();

        String orderNum = request.getOrderNum();
        List<String> serialsList = request.getSerials();
        Boolean isSerialized = request.getIsSerialized();

        //DAO expects null, not empty parameters.
        if("".equals(businessUnit)) {
            businessUnit = null;
        }
        if("".equals(orderNum)) {
            orderNum = null;
        }
        TraceableConfigurationListResponseDTO response = new TraceableConfigurationListResponseDTO();
        if(serialsList == null || serialsList.isEmpty()) {
            String workOrderAsLotCode = traceableConfigurationListDAO.checkWOasLotCode(businessUnit);
            if("F".equals(workOrderAsLotCode)) {
                throw new IllegalStateException("Unsupported : Workorder as Lotcode parameter is turned OFF. Instead it should be ON");
            }
        }
        //Convert serialsList to string format expected by DAO:
        String serials = null;
        StringBuffer serialsBuf = new StringBuffer();
        if(serialsList != null && serialsList.size() > 0) {
            for(int i = 0; i < serialsList.size(); i++) {
                if(i < serialsList.size() - 1) {
                    serialsBuf = serialsBuf.append("'").append(serialsList.get(i)).append("', ");
                } else {
                    serialsBuf = serialsBuf.append("'").append(serialsList.get(i)).append("'");
                }
            }
            serials = serialsBuf.toString();
        }

//        TraceableConfigurationListResponseDTO response = new TraceableConfigurationListResponseDTO();
        List<TraceableConfigurationListDTO> tcTempList = traceableConfigurationListDAO.getTraceableConfigurationList(businessUnit, masterBusinessUnit, orderNum, serials, isSerialized);
        if(tcTempList != null) {
            List<TraceableConfigurationListDTO> tcList = new ArrayList();
            for(TraceableConfigurationListDTO traceableConfigurationItem : tcTempList) {
                if(!exportLicenseSvc.exportRestricted(traceableConfigurationItem.getUlPartNumber(), "", false)) {
                    tcList.add(traceableConfigurationItem);
                }
            }
            response.setTCList(tcList);
        }
        return response;
    }

    public TraceableConfigurationSetupResponseDTO getTraceableConfigurationSetup(TraceableConfigurationSetupRequestDTO reqDTO) throws Exception {
        if(isNull(reqDTO)) {
            throw new IllegalArgumentException(objToString(reqDTO, TraceableConfigurationSetupRequestDTO.class));
        }
        TraceableConfigurationSetupResponseDTO respDTO = new TraceableConfigurationSetupResponseDTO();
        SnSetupDTO snSetup = snSetUpDAO.getSnSetup(reqDTO.getBusinessUnit());
        if(snSetup != null) {
            respDTO.setLockULConfgCmnt(snSetup.getLockUlConfgCmnt());
            respDTO.setSubstWorkOrder(snSetup.getSubstWorkOrder());
            respDTO.setUseDevHistRecsOnly(snSetup.getUseDevHistRecsOnly());  //JPC 5/3/16 ID#32538
            respDTO.setdeviceApprSkillLevel(snSetup.getDeviceApprSkillLevel());//bk 6/16/2016 ID#32839//
            respDTO.setAllowDupLl(snSetup.getAllowDupLl());  //JPC 8/2/16 ID#32909
            respDTO.setEnableConfigUpdate(snSetup.getEnableConfigUpdate());
        }
        List<GSkillsToEmp> gSkillsToEmpList
                = userService.getGSkillsToEmpList(
                        reqDTO.getLoginId(),
                        reqDTO.getBusinessUnit());
        respDTO.setgSkillsToEmpList(gSkillsToEmpList);

        setSecurityFlags(reqDTO, respDTO);
        return respDTO;
    }

    //TODO: convert this to use PropertyHelper.consolidateSecurityProperties
    private void setSecurityFlags(TraceableConfigurationSetupRequestDTO reqDTO,
            TraceableConfigurationSetupResponseDTO respDTO) throws Exception {
        if(isNull(reqDTO)) {
            throw new IllegalArgumentException(objToString(reqDTO, TraceableConfigurationSetupRequestDTO.class));
        }
        if(isNull(respDTO)) {
            throw new IllegalArgumentException(objToString(respDTO, TraceableConfigurationSetupResponseDTO.class));
        }
        if(reqDTO.getSecurityGroups() != null) {
            SnPwadmin snPwadmin = securityDAO.getPwadmin(reqDTO.getSecurityGroups(), reqDTO.getBusinessUnit(), SnPwadmin.class);
            respDTO.setAllowChangeNontraceFields(snPwadmin.getAllowChangeNontraceFields());
            respDTO.setAllowLowerConfigInsert(snPwadmin.getAllowLowerConfigInsert());
            respDTO.setAllowConfigComplete(snPwadmin.getAllowConfigComplete());
            respDTO.setAllowDeviceApprConfig(snPwadmin.getAllowDeviceApprConfig());
            respDTO.setAllowDevhistPriorConfig(snPwadmin.getAllowDevhistPriorConfig());
            respDTO.setLowerConfigDel(snPwadmin.getLowerConfigDel());
            respDTO.setAllowConfigCreate(snPwadmin.getAllowConfigCreate());
            respDTO.setAllowConfigUpdate(snPwadmin.getAllowConfigUpdate());
            respDTO.setAllowConfigComplete(snPwadmin.getAllowConfigComplete());
        } else {
            throw new IllegalArgumentException("Security Group not found in request params");
        }
    }

    public TraceableConfigurationGetResponseDTO getTraceableConfiguration(TraceableConfigurationGetRequestDTO requestDTO) throws IllegalAccessException, InvocationTargetException {
        if(isNull(requestDTO)) {
            throw new IllegalArgumentException(objToString(requestDTO, TraceableConfigurationGetRequestDTO.class));
        }
        TraceableConfigurationGetResponseDTO traceableConfigurationGetResponseDTO = new TraceableConfigurationGetResponseDTO();
        BeanUtils.copyProperties(traceableConfigurationGetResponseDTO, requestDTO);
        SnUpperLevel snUpperLevel = itemDAO.getSnUpperLevel(requestDTO.getBusinessUnit(), requestDTO.getPartNumber(),
                requestDTO.getSerialNumber(), requestDTO.getTraceBySerialNumber(), requestDTO.getWorkOrder(),
                requestDTO.getSubstWorkOrder(), requestDTO.getIsSerialised(), requestDTO.getUlLotCode(), null);

        if(snUpperLevel == null) {
            return traceableConfigurationGetResponseDTO;
        }

        if(snUpperLevel.getUlConfigMtsn() == null) {
            snUpperLevel.setUlConfigMtsn(0L);
        }
        BeanUtils.copyProperties(traceableConfigurationGetResponseDTO, snUpperLevel);
        traceableConfigurationGetResponseDTO.setLowerConfigurationList(loadLowerLevel(traceableConfigurationGetResponseDTO));

        return traceableConfigurationGetResponseDTO;
    }

    public UpperLowerPartRevResponseDTO getConfigurationPartRev(UpperLowerPartRevRequestDTO request) throws IllegalAccessException, InvocationTargetException, Exception {
        UpperLowerPartRevResponseDTO response = new UpperLowerPartRevResponseDTO();
        boolean SnBomUpperHasNA = false;
        SnSetupDTO snSetup = snSetUpDAO.getSnSetup(request.getBusinessUnit());
        List<String> buList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        String substPartRev = snSetup.getSubstPartRev();
        if(isNull(substPartRev)) {
            substPartRev = "N/A";
        }
        //Substitute Value for Part Revision when part revision is not used or is Null
        if(request.getPartRevision() == null) {
            request.setPartRevision(substPartRev);
        }
        String workOrder = !isNullorEmpty(request.getWorkOrder()) ? request.getWorkOrder() : snSetup.getSubstWorkOrder();
        GItemMaster item = itemDAO.getItemMaster(request.getPartNumber(), buList);
        //Check if Work Order is exist; if not then do else
        if(item != null && !"P".equals(item.getItemType())) {

            // Get the SN_BOM_UPPER_LEVEL List
            List<SnBomUpper> bomUpperLevelList;
            if ("T".equals(snSetup.getUseAllRevsWhenUsingBom()) /* && !"N".equals(snSetup.getRevFromBomRecv() */) {
                bomUpperLevelList = itemDAO.getBomUpperLevelList(request.getPartNumber(), workOrder, null, request.getBusinessUnit());
                if(bomUpperLevelList.isEmpty()) {
                    bomUpperLevelList = itemDAO.getBomUpperLevelList(request.getPartNumber(), snSetup.getSubstWorkOrder(), null, request.getBusinessUnit());
                }
                if (bomUpperLevelList.size() > 0) {
                    response.setSnBOMUpperList(bomUpperLevelList);
                    response.setMessage("MULTIPLE_TC_BOM_FOUND");
                } else {
                    response.setMessage("NO_TC_BOM_FOUND");
                    response.setPartRev(request.getPartRevision());
                }
            } else if("R".equals(snSetup.getRevFromBomRecv())) {
                bomUpperLevelList = itemDAO.getBomUpperLevelList(request.getPartNumber(), workOrder, request.getPartRevision(), request.getBusinessUnit());
                if(bomUpperLevelList.isEmpty()) {
                   bomUpperLevelList = itemDAO.getBomUpperLevelList(request.getPartNumber(), snSetup.getSubstWorkOrder(), request.getPartRevision(), request.getBusinessUnit());
                }
                if(bomUpperLevelList.isEmpty()) {
                   bomUpperLevelList = itemDAO.getBomUpperLevelList(request.getPartNumber(), workOrder, substPartRev, request.getBusinessUnit());
                }
                if(bomUpperLevelList.isEmpty()) {
                   bomUpperLevelList = itemDAO.getBomUpperLevelList(request.getPartNumber(), snSetup.getSubstWorkOrder(), substPartRev, request.getBusinessUnit());
                }
//                if(bomUpperLevelList.isEmpty()) {
//                   bomUpperLevelList = itemDAO.getBomUpperLevelList(request.getPartNumber(), workOrder, null, request.getBusinessUnit());
//                }
                //Check if SnBomUpper has N/A Part Rev
                for(SnBomUpper bomUpperLevel : bomUpperLevelList) {
                    if(snSetup.getSubstPartRev().equals(bomUpperLevel.getUlPartRev())) {
                        SnBomUpperHasNA = true;
                    }
                }
                response.setSnBomUpperHasNA(SnBomUpperHasNA);

                for(SnBomUpper bomUpperLevel : bomUpperLevelList) {
                    if(bomUpperLevel.getUlPartRev().equals(request.getPartRevision())) {
                        response.setPartRev(request.getPartRevision());
                    }
                }
                if(response.getPartRev() == null) {
                    if(SnBomUpperHasNA) {
                        response.setPartRev(request.getPartRevision());
                    } else {
                        response.setMessage("NO_TC_BOM_FOUND");
                        response.setPartRev(request.getPartRevision());
                    }
                }
            } else {
                bomUpperLevelList = itemDAO.getBomUpperLevelList(request.getPartNumber(), workOrder, null, request.getBusinessUnit());
                if(bomUpperLevelList.isEmpty()) {
                    bomUpperLevelList = itemDAO.getBomUpperLevelList(request.getPartNumber(), snSetup.getSubstWorkOrder(), null, request.getBusinessUnit());
                }
                // When snSetup.getRevFromBomRecv() = "N" or "T"
//                if(!SnBomUpperHasNA) {
//                   if("T".equals(snSetup.getUseAllRevsWhenUsingBom()) && !"N".equals(snSetup.getRevFromBomRecv()) ) {
                        if(bomUpperLevelList.size() == 1) {
                            if(!substPartRev.equals(bomUpperLevelList.get(0).getUlPartRev())) {
                                response.setPartRev(bomUpperLevelList.get(0).getUlPartRev());
                                response.setMessage("SINGLE_TC_BOM_FOUND");
                            } else {
                                response.setPartRev(substPartRev);
                            }
                        } else if(bomUpperLevelList.size() > 1) {
                            response.setSnBOMUpperList(bomUpperLevelList);
                            response.setMessage("MULTIPLE_TC_BOM_FOUND");

                        } else {
                            response.setPartRev(substPartRev);
                        }
//                    } else {
//                        response.setPartRev(substPartRev);
//                    }
//                } else {
//                    response.setPartRev(substPartRev);
//                }
            }
        } else if(request.getWorkOrder() != null) {
            //If part is phantom
            List<SnUpperLevelDTO> tcTempList = traceableConfigurationListDAO.getTraceableConfigurationList(request.getBusinessUnit(), buList, request.getWorkOrder());
            String phantomPartRev = null;
            for(int i = 0; i < tcTempList.size(); i++) {
                if(phantomPartRev == null) {
                    List<LowerLevelResponseDTO> lowerLevelConfiguration = itemDAO.getSnLowerLevel(tcTempList.get(i).getBusinessUnit(), tcTempList.get(i).getUlsn(), tcTempList.get(i).getUlRev(), buList, null);
                    for(int j = 0; j < lowerLevelConfiguration.size() && phantomPartRev == null; j++) {
                        if(request.getPartNumber().equals(lowerLevelConfiguration.get(j).getLlPartNumber())) {
                            phantomPartRev = lowerLevelConfiguration.get(j).getLlPartRevision();
                        }
                    }
                }
            }
            if(phantomPartRev != null) {
                response.setPartRev(phantomPartRev);
            } else {
                response.setPartRev(substPartRev);
            }
        } else {
            //set Part Rev to N/A when no Work Order or Receiver value is populate.
            response.setPartRev(substPartRev);
            response.setMessage("NO_TC_BOM_FOUND");
        }
        return response;
    }

    public TcBOMUpperResponseDTO getTraceableBOMUpper(TcBOMUpperRequestDTO request) {
        TcBOMUpperResponseDTO response = new TcBOMUpperResponseDTO();
        SnSetupDTO snSetup = snSetupDAO.getSnSetup(request.getBusinessUnit());
        List<SnBomUpper> bomUpperLevelList = itemDAO.getBomUpperLevelList(request.getPartNumber(), request.getWorkOrder(), request.getBusinessUnit());
        if(bomUpperLevelList.isEmpty()) {
            bomUpperLevelList = itemDAO.getBomUpperLevelList(request.getPartNumber(), snSetup.getSubstWorkOrder(), request.getBusinessUnit());
        }
        response.setSnBOMUpperList(bomUpperLevelList);
//        if(isNull(bomUpperLevelList) || bomUpperLevelList.isEmpty()){
//            response.setMessage("UPPER_PN_NOT_FOUND");
//        }

        return response;
    }

    @Transactional
    public TcBOMLowerResponseDTO getTraceableBOMDrilldown(TcBOMDrilldownRequestDTO request) {
        TcBOMLowerResponseDTO response = new TcBOMLowerResponseDTO();
        Session session = sessionFactory.getCurrentSession();
        SnSetupDTO snSetup = snSetUpDAO.getSnSetup(request.getBusinessUnit());
        GWorkOrders workOrder = null;
        if(!isNull(request.getWorkOrder())) {
            workOrder = workOrderDAO.getGWorkOrder(request.getWorkOrder(), request.getBusinessUnit());
        }
        List<SnBomUpper> bomUpperLevelList;
        List<SnBomLower> bomUnfilteredLowerLevelList = new ArrayList<>();
        List<SnBomLower> bomLowerLevelList = new ArrayList<>();
        if (!isNullorEmpty(request.getWorkOrder())) {
            bomUpperLevelList = itemDAO.getBomUpperLevelListSpecific(session, null, null, request.getWorkOrder(), request.getBusinessUnit(), snSetup.getSubstPartNumber(), snSetup.getSubstPartRev());
        } else if (!isNullorEmpty(request.getPartRev())) {
            bomUpperLevelList = itemDAO.getBomUpperLevelListSpecific(session, request.getPartNumber(), request.getPartRev(), null, request.getBusinessUnit(), snSetup.getSubstPartNumber(), snSetup.getSubstPartRev());
        } else {
            bomUpperLevelList = itemDAO.getBomUpperLevelListSpecific(session, request.getPartNumber(), snSetup.getSubstPartRev(), null, request.getBusinessUnit(), snSetup.getSubstPartNumber(), snSetup.getSubstPartRev());
        }
        for (SnBomUpper upper : bomUpperLevelList) {
            getTraceableBOMLowerAtDepth(session, upper.getUlsn(), upper.getUlRev(), request.getBusinessUnit(), bomUnfilteredLowerLevelList, 0, snSetup);
        }
        for (SnBomLower lower : bomUnfilteredLowerLevelList) {
            if((!isNullorEmpty(request.getCompPartNumber()) && request.getCompPartNumber().equals(lower.getLlPartNumber()) && isNullorEmpty(request.getReferenceDesignator())) ||
                    (!isNullorEmpty(request.getReferenceDesignator()) && request.getReferenceDesignator().equals(lower.getLlRefDesignator()) && isNullorEmpty(request.getCompPartNumber())) ||
                    (!isNullorEmpty(request.getCompPartNumber()) && !isNullorEmpty(request.getReferenceDesignator()) && request.getCompPartNumber().equals(lower.getLlPartNumber()) && request.getReferenceDesignator().equals(lower.getLlRefDesignator()))) {
                if (!isNull(workOrder) && "T".equals(snSetup.getUseEffDateToCreateConfig())) {
                    if( "R".equals(snSetup.getWoConfigEffDate())) {
                        if ((isNull(lower.getLlEffectStartDate()) || (lower.getLlEffectStartDate().compareTo(workOrder.getJobdate()) <= 0)) &&
                            (isNull(lower.getLlEffectEndDate()) || ((lower.getLlEffectEndDate().compareTo(workOrder.getJobdate()) >= 0)))) {
                            bomLowerLevelList.add(lower);
                        }
                    } else if("E".equals(snSetup.getWoConfigEffDate())) {
                        if ((isNull(lower.getLlEffectStartDate()) || (lower.getLlEffectStartDate().compareTo(workOrder.getConfigEffDate()) <= 0)) &&
                            (isNull(lower.getLlEffectEndDate()) || ((lower.getLlEffectEndDate().compareTo(workOrder.getConfigEffDate()) >= 0)))) {
                            bomLowerLevelList.add(lower);
                        }
                    } else {
                        bomLowerLevelList.add(lower);
                    }
                } else {
                    bomLowerLevelList.add(lower);
                }
            }
        }
        response.setSnBOMLowerList(bomLowerLevelList);
        return response;
    }

    public boolean getBOMLowerMember(SnBomLower lower, List<SnBomLower> lowers) {
        String llPartNumber = !isNullorEmpty(lower.getLlPartNumber()) ? lower.getLlPartNumber() : "";
        String llPnRev = !isNullorEmpty(lower.getLlPnRev()) ? lower.getLlPnRev() : "";
        String llRefDesignator = !isNullorEmpty(lower.getLlRefDesignator()) ? lower.getLlRefDesignator() : "";
        for(SnBomLower currentLower : lowers) {
            String currentLlPartNumber = !isNullorEmpty(currentLower.getLlPartNumber()) ? currentLower.getLlPartNumber() : "";
            String currentLlPnRev = !isNullorEmpty(currentLower.getLlPnRev()) ? currentLower.getLlPnRev() : "";
            String currentLlRefDesignator = !isNullorEmpty(currentLower.getLlRefDesignator()) ? currentLower.getLlRefDesignator() : "";
            if(llPartNumber.equals(currentLlPartNumber) && llPnRev.equals(currentLlPnRev) && llRefDesignator.equals(currentLlRefDesignator)) {
                return true;
            }
        }
        return false;
    }

    public void getTraceableBOMLowerAtDepth(Session session, long ulsn, BigDecimal ulRev, String businessUnit, List<SnBomLower> bomLowerLevelList, long depth, SnSetupDTO snSetup) {
        List<SnBomLower> lowersOrig = itemDAO.getsnBomLowerList(session, businessUnit, ulsn, ulRev);
        List<SnBomLower> lowers = new ArrayList<>();
        for(SnBomLower lower : lowersOrig) {
            if(!isNullorEmpty(lower.getLlPartNumber()) && !getBOMLowerMember(lower, bomLowerLevelList) && !getBOMLowerMember(lower, lowers)) {
                lowers.add(lower);
            }
        }
        bomLowerLevelList.addAll(lowers);
        if(depth < 4) {
            for(SnBomLower lower : lowers) {
                List<SnBomUpper> uppers = itemDAO.getBomUpperLevelListSpecific(session, lower.getLlPartNumber(), lower.getLlPnRev(), null, businessUnit, snSetup.getSubstPartNumber(), snSetup.getSubstPartRev());
                for(SnBomUpper upper : uppers) {
                    getTraceableBOMLowerAtDepth(session, upper.getUlsn(), upper.getUlRev(), businessUnit, bomLowerLevelList, depth + 1, snSetup);
                }
            }
        }
    }

    public TcBOMLowerResponseDTO getTraceableBOMLower(TcBOMLowerRequestDTO request) {
        TcBOMLowerResponseDTO response = new TcBOMLowerResponseDTO();
        List<SnBomLower> snBomLowerList = itemDAO.getsnBomLower(request.getUlPartNumber(), request.getLlPartNumber(), request.getWorkOrder(), request.getBusinessUnit(), null);
        response.setSnBOMLowerList(snBomLowerList);

        return response;
    }

    public TcCreateResponseDTO createTraceableConfiguration(TcCreateRequestDTO requestDTO) throws IllegalAccessException, InvocationTargetException, SQLException, Exception {
        SnSetupDTO snSetup = snSetupDAO.getSnSetup(requestDTO.getBusinessUnit());
        TcCreateResponseDTO responseDTO = createTraceableConfiguration(requestDTO, false, snSetup.getSubstWorkOrder(), null, null);
        return responseDTO;
    }

    public TcCreateResponseDTO createTraceableConfiguration(TcCreateRequestDTO requestDTO, boolean isFromInterface, String substWO, AgentInfoDTO agentInfo, String hostMrpType) throws IllegalAccessException, InvocationTargetException, SQLException, Exception {
        TcCreateResponseDTO responseDTO = new TcCreateResponseDTO();
        GBusinessUnit gBusinessUnit = businessUnitDAO.getGBusinessUnit(requestDTO.getBusinessUnit());
        List<String> buList = new ArrayList();
        buList.add(requestDTO.getBusinessUnit());
        buList.add(gBusinessUnit.getParentBu());

        List<SnBomLower> bomLowerList = new ArrayList<>();

        SnBomUpper bomUpperLevel = null;
        responseDTO.setAskToContinue(false);
        Date now = dateUtils.getCurrentUTCDate();

        SnSetupDTO snSetup = snSetUpDAO.getSnSetup(requestDTO.getBusinessUnit());
        String workOrder = !isNullorEmpty(requestDTO.getWorkOrder()) ? requestDTO.getWorkOrder() : substWO;

        //Validate Traceable Configuration
        if(!requestDTO.isIsLotCode()){
            boolean isValid = validateTcCreate(requestDTO, responseDTO, snSetup, buList, hostMrpType);
            if(!isValid) {
                return responseDTO;
            }
        }
        List<String> serialNumberList = new ArrayList<>();
        serialNumberList = requestDTO.getSerialNumberList();
        List<SnUpperLevel> snUpperLevelList = new ArrayList<>();
        AssignedSerialNumberForWorkOrderResponseDTO assignedSerials = new AssignedSerialNumberForWorkOrderResponseDTO();
        List<RiTransactDTO> riTransacts = new ArrayList<>();

        if("T".equals(requestDTO.getUseTraceBom())) {

            List<SnBomUpper> bomUpperLevels = itemDAO.getBomUpperLevelList(requestDTO.getPartNumber(), workOrder, requestDTO.getPartRevision(), requestDTO.getBusinessUnit());
            if(!bomUpperLevels.isEmpty()) {
                bomUpperLevel = bomUpperLevels.get(0);
            } else {
                bomUpperLevels = itemDAO.getBomUpperLevelList(requestDTO.getPartNumber(), substWO, requestDTO.getPartRevision(), requestDTO.getBusinessUnit());
                if(!bomUpperLevels.isEmpty()) {
                    bomUpperLevel = bomUpperLevels.get(0);
                } else {
                    bomUpperLevels = itemDAO.getBomUpperLevelList(requestDTO.getPartNumber(), workOrder, snSetup.getSubstPartRev(), requestDTO.getBusinessUnit());
                    if(!bomUpperLevels.isEmpty()) {
                        bomUpperLevel = bomUpperLevels.get(0);
                    } else {
                        bomUpperLevels = itemDAO.getBomUpperLevelList(requestDTO.getPartNumber(), substWO, snSetup.getSubstPartRev(), requestDTO.getBusinessUnit());
                        if (!bomUpperLevels.isEmpty()) {
                            bomUpperLevel = bomUpperLevels.get(0);
//                            bomUpperLevel.setUlPartNumber(requestDTO.getPartRevision());
                        }
                    }
                }
            }

            if (!Objects.isNull(bomUpperLevel)) {
                bomLowerList = itemDAO.getsnBomLowerList(requestDTO.getBusinessUnit(), bomUpperLevel.getUlsn(), bomUpperLevel.getUlRev());
            }

//            if(bomUpperLevels.isEmpty()) {
//                if ("T".equals(snSetup.getUseAllRevsWhenUsingBom()) && (!requestDTO.isSkipBomUpperLevelValidation())) {
//                    // return the responseDTO and ask for continue.
//                    responseDTO.setAskToContinue(true);
//                    responseDTO.setMessage("NO_TRACEABLE_BOM_FOR_PN");
//                    return responseDTO;
//                }
//                else {
//                    bomUpperLevels = itemDAO.getBomUpperLevelList(requestDTO.getPartNumber(), null, requestDTO.getPartRevision(), requestDTO.getBusinessUnit());
//                    if(!bomUpperLevels.isEmpty()) {
//                        bomUpperLevel = bomUpperLevels.get(0);
//                        bomLowerList = itemDAO.getsnBomLowerList(requestDTO.getBusinessUnit(), bomUpperLevel.getUlsn(), bomUpperLevel.getUlRev());
//                    }
//                }
//            }
        }
        if(serialNumberList != null && !serialNumberList.isEmpty()) {
            for(int i = 0; i < serialNumberList.size(); i++) {
                SnUpperLevel snUpperLevel = new SnUpperLevel();
                this.initSnUpperLevel(requestDTO, snUpperLevel, serialNumberList.get(i), substWO);
                snUpperLevel.setDateModified(now);
                snUpperLevel.setWhoModified(requestDTO.getLoginId());
                if(bomUpperLevel != null) {
                    snUpperLevel.setUlBomRev(bomUpperLevel.getUlRev());
                    snUpperLevel.setUlPartRev(bomUpperLevel.getUlPartRev());
                    snUpperLevel.setUlConfigMtsn(bomUpperLevel.getUlBomMtsn());
                    if (bomUpperLevel.getAttachmentGrp() != 0) {
                        snUpperLevel.setAttachmentGrp(attachmentsService.copyAttachments("SN", bomUpperLevel.getBusinessUnit(),
                                bomUpperLevel.getAttachmentGrp(), "SN", snUpperLevel.getBusinessUnit()));
                    }
                } else {
                    snUpperLevel.setUlBomRev(BigDecimal.ZERO);
                    snUpperLevel.setUlPartRev(requestDTO.getPartRevision());
                }

                saveOrUpdateSnUpperAndLowerLevelSesssion(requestDTO, snUpperLevel, snUpperLevelList, bomLowerList, workOrder, buList, isFromInterface, agentInfo);
            }
            assignedSerials = gSerialAssignDAO.getAssignedSerialNumberForWO(buList, requestDTO.getBusinessUnit(), requestDTO.getWorkOrder(), isFromInterface);
        } else {
            // create tc record for non serialize IP or RI
            SnUpperLevel snUpperLevel = new SnUpperLevel();
            snUpperLevel.setWorkOrder(!isNullorEmpty(requestDTO.getWorkOrder()) ? requestDTO.getWorkOrder() : substWO);
            snUpperLevel.setUlPartNumber(requestDTO.getPartNumber());
            snUpperLevel.setUlPartRev(requestDTO.getPartRevision());
            snUpperLevel.setUlReceiverNumber(requestDTO.getReceiverNum());
            snUpperLevel.setUlQuantity(requestDTO.getQuantity());
            snUpperLevel.setUlQuantity(requestDTO.getQuantity());
            snUpperLevel.setUlLotCode(requestDTO.getLotCode());
            snUpperLevel.setUlDateCode(requestDTO.getDateCode());
            snUpperLevel.setUlHeatCode(requestDTO.getHeatCode());
            snUpperLevel.setUlTraceCode(requestDTO.getTraceCode());
            snUpperLevel.setUlOperation(requestDTO.getOperationCode());
            snUpperLevel.setBusinessUnit(requestDTO.getBusinessUnit());
            snUpperLevel.setInventoryItemNumber(requestDTO.getInventoryItemNumber());
            snUpperLevel.setUlRev(new BigDecimal("1.001"));
            snUpperLevel.setRStatus("A");
            snUpperLevel.setAttachmentGrp(0);
            snUpperLevel.setDeviceApproved("F");
            snUpperLevel.setIsConfigComplete("F");
            snUpperLevel.setUidConfirmed("F");
            snUpperLevel.setLineReplaceableUnit("F");
            snUpperLevel.setCustomerReportable("F");

            Long uiConfigMtsn = snUpperLevel.getUlConfigMtsn();

            snUpperLevel.setUlConfigMtsn(memosDAO.updateMemo("SN", requestDTO.getUlComments(), requestDTO.getBusinessUnit(), (uiConfigMtsn != null) ? uiConfigMtsn : 0L));
            snUpperLevel.setDateModified(now);
            snUpperLevel.setWhoModified(requestDTO.getLoginId());
            if (bomUpperLevel != null) {
                snUpperLevel.setUlBomRev(bomUpperLevel.getUlRev());
                snUpperLevel.setUlPartRev(bomUpperLevel.getUlPartRev());
                snUpperLevel.setUlConfigMtsn(bomUpperLevel.getUlBomMtsn());
                if (bomUpperLevel.getAttachmentGrp() != 0) {
                    snUpperLevel.setAttachmentGrp(attachmentsService.copyAttachments("SN", bomUpperLevel.getBusinessUnit(),
                            bomUpperLevel.getAttachmentGrp(), "SN", snUpperLevel.getBusinessUnit()));
                }
            } else {
                snUpperLevel.setUlBomRev(BigDecimal.ZERO);
                snUpperLevel.setUlPartRev(requestDTO.getPartRevision());
            }
            saveOrUpdateSnUpperAndLowerLevelSesssion(requestDTO, snUpperLevel, snUpperLevelList, bomLowerList, workOrder, buList, isFromInterface, agentInfo);
        }

        if(!isNullorEmpty(requestDTO.getReceiverNum())) {
            List<String> singleBuList = new ArrayList();
            singleBuList.add(requestDTO.getBusinessUnit());
            riTransacts = receivingDAO.getRiTransactList(requestDTO.getReceiverNum(), singleBuList);
        }
        List<SerialDTO> assignedTransects = null;
        if(requestDTO.getIpsn() != null) {
            assignedTransects = traceableConfigurationListDAO.getIpTransectList(requestDTO.getBusinessUnit(), requestDTO.getIpsn(), requestDTO.getWorkOrder());
        }
        responseDTO.setAssignedTransectionList(assignedTransects);
        responseDTO.setSnUpperLevelList(snUpperLevelList);
        responseDTO.setAssignedSerialNumberList(assignedSerials.getAssignedSerialNumberList());
        responseDTO.setReceiverSerialNumberList(riTransacts);
        return responseDTO;

    }

    private boolean validateTcCreate(TcCreateRequestDTO requestDTO, TcCreateResponseDTO response, SnSetupDTO snSetup, List<String> buList, String hostMrpType) throws SQLException {
        boolean isSuccessful = true;
        if(isSuccessful && !"O".equals(snSetup.getOperationValidate()) && !requestDTO.isSkipOperationCodeValidation()) {
            GOperation gOperation = operationDAO.getOperation(requestDTO.getOperationCode(), buList);
            if(gOperation == null) {
                response.setMessage("INVALID_OPERATION_CODE");
                isSuccessful = false;
            }
        }
        List<String> serialList = new ArrayList<>(); serialList = requestDTO.getSerialNumberList();
        List<String> invalidSerialList = new ArrayList<>();
        if(serialList != null){
            for(int i = 0; i < serialList.size(); i++) {
                boolean skipValidation = false;
                if(requestDTO.getSerialListToSkipValidation() != null) {
                    for(int j = 0; j < requestDTO.getSerialListToSkipValidation().size(); j++) {
                        if(requestDTO.getSerialListToSkipValidation().get(j).equals(serialList.get(i))) {
                            skipValidation = true;
                        }
                    }
                }
                /*
                !(deltek && isNullorEmpty(serialList.get(i) && lot ase) condition was added under issue 2123456 because for lot traced workorder where there is no serial number, this validation was being performed
                and was preventing the creation of Lot traced traceable configuration. We have added this condition so that if a Lot traced work order is being fetched from costpoint that has no serial number,
                this validation will be skipped.
                 */
                if(isSuccessful && !skipValidation && !"O".equals(snSetup.getCnfgUSnValidate()) && !requestDTO.isSkipSerialPartValidation() && !(EnumTypes.MRP_TYPE.DELTEK.getValue().equals(hostMrpType) && isNullorEmpty(serialList.get(i)) && !isNullorEmpty(requestDTO.getLotCode()))) {
                    boolean isSerialNumberValid = snProcDAO.gSerialAssignExists(serialList.get(i), requestDTO.getPartNumber(), requestDTO.getBusinessUnit(), snSetup.getSnUniqueOrSnPn());
                    if(!isSerialNumberValid) {
                        invalidSerialList.add(serialList.get(i));
                    }
                }
            }
        }
        if(!invalidSerialList.isEmpty()) {
            response.setInvalidSerialList(invalidSerialList);
            response.setMessage("INVALID_SERIAL_NUM");
            isSuccessful = false;
        }
        return isSuccessful;
    }

    private void initSnUpperLevel(TcCreateRequestDTO request, SnUpperLevel snUpperLevel, String serialNumber, String substWO) {
        snUpperLevel.setWorkOrder(!isNullorEmpty(request.getWorkOrder()) ? request.getWorkOrder() : substWO);
        snUpperLevel.setUlPartNumber(request.getPartNumber());
        //snUpperLevel.setWorkOrder(request.getWorkOrder());
        snUpperLevel.setUlPartRev(request.getPartRevision());
        //snUpperLevel.setUlSerialNumber(request.getSerialNumber());
        if("".equals(serialNumber.trim())){
            serialNumber = null;
        }
        snUpperLevel.setUlSerialNumber(serialNumber);
        snUpperLevel.setUlQuantity(request.getQuantity());
        snUpperLevel.setUlReceiverNumber(request.getReceiverNum());
        snUpperLevel.setUlLotCode(request.getLotCode());
        snUpperLevel.setUlDateCode(request.getDateCode());
        snUpperLevel.setUlHeatCode(request.getHeatCode());
        snUpperLevel.setUlTraceCode(request.getTraceCode());
        snUpperLevel.setUlOperation(request.getOperationCode());
        snUpperLevel.setBusinessUnit(request.getBusinessUnit());
        snUpperLevel.setInventoryItemNumber(request.getInventoryItemNumber());
        snUpperLevel.setUlRev(new BigDecimal("1.001"));
        snUpperLevel.setRStatus("A");
        snUpperLevel.setAttachmentGrp(0);
        snUpperLevel.setDeviceApproved("F");
        snUpperLevel.setIsConfigComplete("F");
        snUpperLevel.setUidConfirmed("F");
        snUpperLevel.setLineReplaceableUnit("F");
        snUpperLevel.setCustomerReportable("F");

        Long uiConfigMtsn = snUpperLevel.getUlConfigMtsn();

        snUpperLevel.setUlConfigMtsn(memosDAO.updateMemo("SN",  request.getUlComments(), request.getBusinessUnit(),  (uiConfigMtsn != null)? uiConfigMtsn : 0L ));
//        useTaceableBOM
//        usePickList;
//        loginId;
    }

    @Transactional
    public void saveOrUpdateSnUpperAndLowerLevelSesssion(TcCreateRequestDTO requestDTO, SnUpperLevel snUpperLevel, List<SnUpperLevel> snUpperLevelList,
                                                         List<SnBomLower> bomLowerList, String workOrder, List<String> buList, boolean isFromInterface, AgentInfoDTO agentInfo) throws Exception {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            saveOrUpdateSnUpperAndLowerLevel(session, requestDTO, snUpperLevel, snUpperLevelList, bomLowerList, workOrder, buList, isFromInterface, agentInfo);
            tx.commit();
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            throw e;
        } finally {
            session.close();
        }
    }

    public void saveOrUpdateSnUpperAndLowerLevel(Session session, TcCreateRequestDTO requestDTO, SnUpperLevel snUpperLevel, List<SnUpperLevel> snUpperLevelList,
                                                 List<SnBomLower> bomLowerList, String workOrder, List<String> buList, boolean isFromInterface, AgentInfoDTO agentInfo) throws Exception {

        // BUG FIX: Reset component-specific serial assignment tracking for each TC creation
        // This ensures proper component-to-serial mapping from pick list
        componentSerialAssignments.clear();
        componentSerialIndexTracker.clear();

        boolean success = snUpperLevelDAO.saveOrUpdateSnUpperLevel(session, snUpperLevel);
        DmWhereUsedDTO dmWhereUsedDTO = new DmWhereUsedDTO(snUpperLevel.getAttachmentGrp(), "SN",
                snUpperLevel.getBusinessUnit(), snUpperLevel.getUlPartNumber(), "Upper Level Comments");
        dmDocumentService.updateDmWhereUsedList(new DmWhereUsedRequestDTO(List.of(dmWhereUsedDTO)), session);
        if (success && !requestDTO.isOnlyCreateSNUpper()) {
            //Create SnLowerLevel if BOMLover exist
            if (bomLowerList.size() > 0) {
                SnLowerLevel snLowerLevel = null;
                SnBomLowerExt snBomLowerExt = null;
                List<GItemMasterExt> itemMasterExtList = null;
                GItemMasterExt itemMasterExt = null;
                for (SnBomLower bomLower : bomLowerList) {
                    snLowerLevel = new SnLowerLevel();
                    BeanUtils.copyProperties(snLowerLevel, bomLower);
                    snLowerLevel.setLlsn(0);
                    snLowerLevel.setLlUlsn(snUpperLevel.getUlsn());
                    snLowerLevel.setUlRev(snUpperLevel.getUlRev());
                    snLowerLevel.setLlDesignRevision(bomLower.getLlPnRev());
                    snLowerLevel.setLlPartRevision(null); //TWJ-2031, as per JMW: The Build Revision should be blank when a Traceable Configuration is being initially created.
                    snLowerLevel.setUidConfirmed("F");
                    snLowerLevel.setAllowRevDifference("F");
                    snLowerLevel.setWhoModified(requestDTO.getLoginId());
                    snLowerLevel.setDateModified(dateUtils.getCurrentUTCDate());
                    snLowerLevel.setQaConfirmed("F");
                    if (snLowerLevel.getLlQuantity() != null && snUpperLevel.getUlQuantity() != null) {
                        snLowerLevel.setTotalQuantity(snLowerLevel.getLlQuantity().multiply(snUpperLevel.getUlQuantity()));
                    } else if (snLowerLevel.getLlQuantity() != null) {
                        snLowerLevel.setTotalQuantity(snLowerLevel.getLlQuantity());
                    } else {
                        snLowerLevel.setTotalQuantity(BigDecimal.ZERO);
                    }
                    snLowerLevel.setWorkOrder(null);

                    //TCS-1470 OR TWJ-6751
                    // BUG FIX: Component-specific serial number assignment from pick list
                    if ("T".equals(requestDTO.getUsePickList())) {
                        List<GWorkOrdersPickList> pickList = itemDAO.getPickListValues(session, workOrder, bomLower.getLlPartNumber(), bomLower.getLlComponentBomConfigId(), buList);
                        if (pickList != null && pickList.size() > 0) {

                            // BUG FIX: Quantity validation - mirror interface agent's exact database approach
                            // Only auto-assign serials if issued quantity matches required quantity
                            // This prevents duplication when insufficient serials are available
                            String componentKey = getKeyForPickListComponent(bomLower);

                            // Use the same database query approach as interface agent
                            // Get first pickList item to extract required parameters for database query
                            GWorkOrdersPickList firstPickItem = pickList.get(0);

                            // Interface agent's exact approach: database query for total issued quantity
                            // Pass null for serialNumber to get SUM of all issued quantities for this component
                            BigDecimal totalQtyIssued = stgWoPickListDAO.getTotalQty(
                                null, // null serialNumber to get SUM(QTY_ISSUED) for component
                                firstPickItem.getWorkOrder(),
                                firstPickItem.getComponent(),
                                firstPickItem.getRStatus(),
                                firstPickItem.getBusinessUnit(),
                                false // isDeltekInterface = false for manual creation
                            );

                            BigDecimal totalQtyRequired = firstPickItem.getQtyRequired();

                            logger.info("BUG FIX: Quantity check for component '{}' - issued: {}, required: {}, workOrder: {}, component: {}, rStatus: {}",
                                       componentKey, totalQtyIssued, totalQtyRequired, firstPickItem.getWorkOrder(), firstPickItem.getComponent(), firstPickItem.getRStatus());

                            // Interface agent check: Only assign if issued equals required
                            if (totalQtyIssued != null && totalQtyRequired != null &&
                                totalQtyIssued.compareTo(totalQtyRequired) == 0) {
                                // FIXED: Match component to its specific pre-assigned serial number
                                // This mirrors the interface agent's component-specific matching approach
                                GWorkOrdersPickList selectedPickItem = null;

                                // Get the next available serial for this component
                                Integer currentIndex = componentSerialIndexTracker.getOrDefault(componentKey, 0);

                                // Find pickList item that matches this component
                                for (int i = 0; i < pickList.size(); i++) {
                                    GWorkOrdersPickList pickItem = pickList.get(i);
                                    String pickListKey = isNullorEmpty(pickItem.getLlComponentBomConfigId()) ?
                                                        pickItem.getComponent() : pickItem.getLlComponentBomConfigId();

                                    if (componentKey.equals(pickListKey)) {
                                        // Found a matching component - check if it's the right instance
                                        List<String> assignedSerials = componentSerialAssignments.getOrDefault(componentKey, new ArrayList<>());

                                        if (assignedSerials.size() <= currentIndex && !assignedSerials.contains(pickItem.getSerialNumber())) {
                                            selectedPickItem = pickItem;
                                            assignedSerials.add(pickItem.getSerialNumber());
                                            componentSerialAssignments.put(componentKey, assignedSerials);
                                            componentSerialIndexTracker.put(componentKey, currentIndex + 1);
                                            break;
                                        }
                                    }
                                }

                                // Fallback: if no specific match found, use first available (original logic)
                                if (selectedPickItem == null) {
                                    selectedPickItem = pickList.get(currentIndex % pickList.size());
                                    componentSerialIndexTracker.put(componentKey, currentIndex + 1);
                                    logger.warn("BUG FIX: No specific component match found, using fallback for component key: {}", componentKey);
                                }

                                // Assign values from the correct pick list item
                                snLowerLevel.setHeatCode(selectedPickItem.getHeatCode());
                                snLowerLevel.setDateCode(selectedPickItem.getDateCode());
                                snLowerLevel.setLotCode(selectedPickItem.getBatchLotCode());
                                snLowerLevel.setReceiverNumber(selectedPickItem.getReceiverNumber());
                                snLowerLevel.setLlSerialNumber(selectedPickItem.getSerialNumber());

                                logger.info("BUG FIX: Assigned serial '{}' to component '{}' (part: {}, configId: {})",
                                           selectedPickItem.getSerialNumber(), componentKey, bomLower.getLlPartNumber(), bomLower.getLlComponentBomConfigId());
                            } else {
                                // BUG FIX: Quantity mismatch - don't assign any serials (like interface agent)
                                // This prevents duplication when insufficient serials are picked
                                logger.info("BUG FIX: Quantity mismatch for component '{}' - issued: {}, required: {}. No serial assigned (matching interface agent behavior)",
                                           componentKey, totalQtyIssued, totalQtyRequired);
                                // Leave snLowerLevel serial fields empty for manual selection
                            }
                        }
                    }

                    GItemMaster itemMaster = itemDAO.getItemMaster(snLowerLevel.getLlPartNumber(), buList, session);
                    if (itemMaster != null && isFromInterface && agentInfo != null && EnumTypes.MRP_TYPE.DELTEK.getValue().equals(agentInfo.getMrpType())
                            && itemMaster.getShelfLife() > 0) {
                        snLowerLevel.setTraceByShelfLife("T");
                    }

                    if (bomLower.getAttachmentGrp() != 0) {
                        snLowerLevel.setAttachmentGrp(attachmentsService.copyAttachments("SN", bomLower.getBusinessUnit(),
                                bomLower.getAttachmentGrp(), "SN", snLowerLevel.getBusinessUnit(), session));
                        dmWhereUsedDTO = new DmWhereUsedDTO(snLowerLevel.getAttachmentGrp(), "SN",
                                snLowerLevel.getBusinessUnit(), snLowerLevel.getLlPartNumber(), "Lower Level Comments");
                        dmDocumentService.updateDmWhereUsedList(new DmWhereUsedRequestDTO(List.of(dmWhereUsedDTO)), session);
                    }

                    SnLowerLevelExt snLowerLevelExt = new SnLowerLevelExt();
                    snBomLowerExt = bomLower.getSnBomLowerExt();
                    if (snBomLowerExt != null) {
                        snLowerLevelExt.setTraceByInventoryItemNumber(snBomLowerExt.getTraceByInventoryItemNumber() != null ? snBomLowerExt.getTraceByInventoryItemNumber() : "F");
                        snLowerLevelExt.setCureStepOrder(snBomLowerExt.getCureStepOrder());
                        snLowerLevelExt.setCureSubStepOrder(snBomLowerExt.getCureSubStepOrder());
                    } else {
                        itemMasterExtList = itemDAO.getItemMasterExtList(session, snLowerLevel.getLlPartNumber(), buList);
                        if (itemMasterExtList != null && itemMasterExtList.size() >= 1) {
                            itemMasterExt = itemMasterExtList.get(0); //Expectation is you should get only 1 here.
                            snLowerLevelExt.setTraceByInventoryItemNumber(itemMasterExt.getTraceByInventoryItemNumber() != null ? itemMasterExt.getTraceByInventoryItemNumber() : "F");
                        } else {
                            snLowerLevelExt.setTraceByInventoryItemNumber("F");
                        }
                    }
                    snLowerLevel.setSnLowerLevelExt(snLowerLevelExt);
                    snLowerLevelExt.setSnLowerLevel(snLowerLevel);
                    itemDAO.saveSnLowerLevel(session, snLowerLevel);
                }
            }
            snUpperLevelList.add(snUpperLevel);
        }
    }

    public TraceableConfigurationGetResponseDTO drillUp(TraceableConfigurationGetRequestDTO requestDTO) throws IllegalAccessException, InvocationTargetException {
        if(isNull(requestDTO)) {
            throw new IllegalArgumentException(objToString(requestDTO, TraceableConfigurationGetRequestDTO.class));
        }
        TraceableConfigurationGetResponseDTO traceableConfigurationGetResponseDTO = new TraceableConfigurationGetResponseDTO();
        BeanUtils.copyProperties(traceableConfigurationGetResponseDTO, requestDTO);
        //SnUpperLevel snUpperLevel = itemDAO.getSnUpperLevel(requestDTO.getBusinessUnit(), requestDTO.getPartNumber(), requestDTO.getSerialNumber(), requestDTO.getTraceBySerialNumber(), requestDTO.getWorkOrder(), requestDTO.getSubstWorkOrder());
        SnUpperLevel snUpperLevel = itemDAO.getSnUpperLevelDrillUp(requestDTO.getBusinessUnit(), requestDTO.getPartNumber(), requestDTO.getSerialNumber(), requestDTO.getTraceBySerialNumber(), requestDTO.getWorkOrder(), requestDTO.getSubstWorkOrder(), requestDTO.getUlLotCode());

        if(snUpperLevel == null) {
            return traceableConfigurationGetResponseDTO;
        }

        if(snUpperLevel.getUlConfigMtsn() == null) {
            snUpperLevel.setUlConfigMtsn(0L);
        }
        BeanUtils.copyProperties(traceableConfigurationGetResponseDTO, snUpperLevel);
        traceableConfigurationGetResponseDTO.setLowerConfigurationList(loadLowerLevel(traceableConfigurationGetResponseDTO));

        return traceableConfigurationGetResponseDTO;
    }

    public TcGetResponseDTO drillUp(TcGetLowerRequestDTO requestDTO) throws Exception {
        TcGetResponseDTO response = new TcGetResponseDTO();
        String busUnit = requestDTO.getBusinessUnit();
        if(StringUtils.isEmpty(busUnit)) {
            busUnit = userInfo.getBusinessUnit();
        }
        List<String> businessUnits = null;
        businessUnits = businessUnitService.getBusinessUnitList(busUnit);
        GBusinessUnit gbu = businessUnitDAO.getGBusinessUnit(busUnit);
        SnUpperLevelDTO snUpperLevelDto = null;

        SnUpperLevel snUpperLevel = itemDAO.getSnUpperLevel(requestDTO.getBusinessUnit(), requestDTO.getUlsn(), requestDTO.getUlRev());

        if(snUpperLevel != null) {
            if(snUpperLevel.getUlConfigMtsn() == null) {
                snUpperLevel.setUlConfigMtsn(0L);
            }
            snUpperLevelDto = new SnUpperLevelDTO();
            BeanUtils.copyProperties(snUpperLevelDto, snUpperLevel);
        }

        if(snUpperLevelDto == null) {
            response.setMessage("INVALID_UPPER_LEVEL_CONFIG");
        } else {
            if(snUpperLevelDto.getUlConfigMtsn() == null) {
                snUpperLevelDto.setUlConfigMtsn(0L);
            }
            List<LowerLevelResponseDTO> lowerLevelConfiguration = getLowerLevelConfiguration(snUpperLevelDto, businessUnits, gbu);

            response.setSnUpperLevel(snUpperLevelDto);
            response.setLowerConfigurationList(lowerLevelConfiguration);
        }

        return response;
    }

    private List<LowerConfigurationDTO> loadLowerLevel(TraceableConfigurationGetResponseDTO traceableConfigurationGetResponseDTO) throws IllegalAccessException, InvocationTargetException {
        if(isNull(traceableConfigurationGetResponseDTO)) {
            throw new IllegalArgumentException(objToString(traceableConfigurationGetResponseDTO, TraceableConfigurationGetResponseDTO.class));
        }
        List<String> businessUnits = null;
        if(!isNullorEmpty(traceableConfigurationGetResponseDTO.getBusinessUnit())) {
            businessUnits = businessUnitService.getBusinessUnitList(traceableConfigurationGetResponseDTO.getBusinessUnit());
        }
        List<LowerLevelResponseDTO> lowerLevelResponseDTOList = itemDAO.getSnLowerLevel(traceableConfigurationGetResponseDTO.getBusinessUnit(), traceableConfigurationGetResponseDTO.getUlsn(), traceableConfigurationGetResponseDTO.getUlRev(), businessUnits, null);
        List<LowerConfigurationDTO> lowerConfigurationDTOList = new ArrayList(lowerLevelResponseDTOList.size());
        for(LowerLevelResponseDTO lowerLevelResponseDTO : lowerLevelResponseDTOList) {
            LowerConfigurationDTO lowerConfigurationDTO = new LowerConfigurationDTO();
            BeanUtils.copyProperties(lowerConfigurationDTO, lowerLevelResponseDTO);
            lowerConfigurationDTOList.add(lowerConfigurationDTO);
        }

        return lowerConfigurationDTOList;
    }

    // BUG FIX: Helper method to get component key for pick list matching
    // This mirrors the interface agent's approach for consistent component identification
    private String getKeyForPickListComponent(SnBomLower bomLower) {
        return isNullorEmpty(bomLower.getLlComponentBomConfigId()) ?
               bomLower.getLlPartNumber() :
               bomLower.getLlComponentBomConfigId();
    }

    public TraceableConfigurationPickListResponseDTO getPickListValues(TraceableConfigurationPickListRequestDTO requestDTO) {
        if(isNull(requestDTO)) {
            throw new IllegalArgumentException(objToString(requestDTO, TraceableConfigurationPickListRequestDTO.class));
        }
        TraceableConfigurationPickListResponseDTO responseDTO = new TraceableConfigurationPickListResponseDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(requestDTO.getBusinessUnit());

        List<GWorkOrdersPickList> gWorkOrdersPickListList = itemDAO.getPickListValues(requestDTO.getWorkOrder(), requestDTO.getPartNumber(),
                requestDTO.getComponentBomConfigID(), businessUnits);
        for(GWorkOrdersPickList gWorkOrdersPickList : gWorkOrdersPickListList) {
            if(gWorkOrdersPickList.getSerialNumber() != null) {
                responseDTO.getSerialNumberList().add(gWorkOrdersPickList.getSerialNumber());
            }
            if(gWorkOrdersPickList.getBatchLotCode() != null) {
                responseDTO.getLotCodeList().add(gWorkOrdersPickList.getBatchLotCode());
            }
            if(gWorkOrdersPickList.getHeatCode() != null) {
                responseDTO.getHeatCodeList().add(gWorkOrdersPickList.getHeatCode());
            }
        }
        return responseDTO;
    }

    public TraceableConfigurationApplyChangesResponseDTO configurationApplyChanges(TraceableConfigurationApplyChangesRequestDTO requestDTO) throws SQLException, Exception {
        if(isNull(requestDTO) || isNull(requestDTO.getIsTextRevised()) || isNull(requestDTO.isCompletingConfig()) || isNull(requestDTO.isIsRowDeleted())) {
            throw new IllegalArgumentException(objToString(requestDTO, TraceableConfigurationApplyChangesRequestDTO.class));
        }
        TraceableConfigurationApplyChangesResponseDTO response = new TraceableConfigurationApplyChangesResponseDTO();

        boolean isAttachmentRevised = ("T".equals(requestDTO.getIsAttachmentRevised()));
        boolean hasChanges = requestDTO.getIsTextRevised() || requestDTO.isCompletingConfig() || requestDTO.isIsRowDeleted() || isAttachmentRevised;
        if(requestDTO.getLowerConfigurationList() != null) {
            for(LowerConfigurationDTO lowerConfigurationDTO : requestDTO.getLowerConfigurationList()) {
                if(lowerConfigurationDTO.isIsModified() || lowerConfigurationDTO.isIsInserted() || lowerConfigurationDTO.isIsDeleted()) {
                    hasChanges = true;
                    break;
                }
            }
        }
        if(hasChanges) {
            SnUpperLevel oldSnUpperLevel = itemDAO.getSnUpperLevel(requestDTO.getBusinessUnit(), requestDTO.getUlsn(), requestDTO.getUlRev());
            if(oldSnUpperLevel == null) {
                response.setSuccess("F");
                response.setErrorMessage("No old upper level found.");
                return response;
            }
            if(isNull(requestDTO.getIsTextRevised())) {
                throw new IllegalArgumentException(objToString(requestDTO, TraceableConfigurationApplyChangesRequestDTO.class));
            }
            BigDecimal UlRev = oldSnUpperLevel.getUlRev();
            oldSnUpperLevel.setRStatus(("I"));
            itemDAO.saveSnUpperLevel(oldSnUpperLevel);

            SnUpperLevel newSnUpperLevel = new SnUpperLevel();
            BeanUtils.copyProperties(newSnUpperLevel, oldSnUpperLevel);
            newSnUpperLevel.setRStatus(("A"));

            if(requestDTO.getIsTextRevised()) {
                long mtsn = memosDAO.updateMemo("SN", requestDTO.getConfigText(), requestDTO.getBusinessUnit(), requestDTO.getUlConfigMTSN());
                response.setUlConfigMTSN(mtsn);
                newSnUpperLevel.setUlConfigMtsn(mtsn);
            }

            if(requestDTO.isCompletingConfig()) {
                newSnUpperLevel.setIsConfigComplete("T");
            }

            if(requestDTO.isCompletingConfig()) {
                UlRev = UlRev.add(BigDecimal.ONE);
            } else {
                //            if (requestDTO.getIsTextRevised())
                UlRev = UlRev.add(new BigDecimal("0.001"));
            }

            if(isAttachmentRevised) {
                newSnUpperLevel.setAttachmentGrp(requestDTO.getAttachmentGrp());
            }

            newSnUpperLevel.setUlRev(UlRev);
            newSnUpperLevel.setWhoModified(requestDTO.getLoginId());
            Date now = dateUtils.getCurrentUTCDate();
            newSnUpperLevel.setDateConfirmed(now);
            newSnUpperLevel.setDateModified(now);  //JPC 7/24/16 ID#33126
            newSnUpperLevel.setSnUpperLevelPk(0);  //For insert of new row.
            itemDAO.saveSnUpperLevel(newSnUpperLevel);

            if(requestDTO.getLowerConfigurationList() != null) {
                /**
                 * We are about to save the records. Validate, find and remove
                 * the serial number, lot code and heat code on duplicate
                 * records. This is the last line of defense to avoid saving
                 * duplicate records. TODO : Risk here is a fundamental design
                 * flaw where the list is sorted in the natural order of
                 * insertion and not in any guaranteed order.
                 */
                resetSerialLotAndHeatCodeInformationOnDuplicatePartSerialRecords(requestDTO.getBusinessUnit(), requestDTO.getLowerConfigurationList());

                List<LowerConfigurationDTO> responseConfigList = new ArrayList();
                for(LowerConfigurationDTO lowerConfigurationDTO : requestDTO.getLowerConfigurationList()) {
                    LowerConfigurationDTO responseConfig = new LowerConfigurationDTO();
                    lowerConfigurationDTO.setUlRev(UlRev);
                    lowerConfigurationDTO.setIsModified(true);
                    if(isNull(lowerConfigurationDTO.isIsDeleted()) || isNull(lowerConfigurationDTO.isIsInserted()) || isNull(lowerConfigurationDTO.isIsModified())) {
                        throw new IllegalArgumentException(objToString(lowerConfigurationDTO, LowerConfigurationDTO.class));
                    }
                    if(lowerConfigurationDTO.isIsDeleted()) {
                        memosDAO.deleteMemo("SN", requestDTO.getBusinessUnit(), lowerConfigurationDTO.getLlCustMtsn());
                    } else if(lowerConfigurationDTO.isIsInserted()) {
                        SnLowerLevel newSnLowerLevel = new SnLowerLevel();
                        newSnLowerLevel.setLlOrder(1);
                        newSnLowerLevel.setAttachmentGrp(0);
                        newSnLowerLevel.setTraceByDateCode("F");
                        newSnLowerLevel.setTraceByReceiverNumber("F");
                        newSnLowerLevel.setTraceByTraceCode("F");
                        newSnLowerLevel.setUidConfirmed("F");
                        newSnLowerLevel.setLlComponentRelease("T");
                        newSnLowerLevel.setTraceByUid("F");
                        newSnLowerLevel.setTraceByWorkOrder("F");
                        newSnLowerLevel.setTraceBySerialNumber("F");
                        newSnLowerLevel.setTraceByHeatCode("F");
                        newSnLowerLevel.setTraceByLotCode("F");
                        newSnLowerLevel.setAllowRevDifference("T");
                        newSnLowerLevel.setTraceByShelfLife("F");
                        newSnLowerLevel.setTimeControlledItem("F");
                        newSnLowerLevel.setSoftwareRequired("F");
                        newSnLowerLevel.setItemType("E");
                        newSnLowerLevel.setSoftwareType("N");
                        newSnLowerLevel.setLineReplaceableUnit("F");
                        newSnLowerLevel.setComponentRev(1);
                        newSnLowerLevel.setQaConfirmed("F");
                        newSnLowerLevel.setCustomerReportable("F");
                        org.springframework.beans.BeanUtils.copyProperties(requestDTO, newSnLowerLevel, PropertyHelper.getNullPropertyNames(requestDTO));
                        org.springframework.beans.BeanUtils.copyProperties(lowerConfigurationDTO, newSnLowerLevel, PropertyHelper.getNullPropertyNames(lowerConfigurationDTO));

                        if(isNull(lowerConfigurationDTO.isIsTextRevised())) {
                            throw new IllegalArgumentException(objToString(lowerConfigurationDTO, LowerConfigurationDTO.class));
                        }
                        if(lowerConfigurationDTO.isIsTextRevised()) {
                            newSnLowerLevel.setLlCustMtsn(memosDAO.updateMemo("SN", lowerConfigurationDTO.getLlcustText(), requestDTO.getBusinessUnit(), lowerConfigurationDTO.getLlCustMtsn()));
                        }
                        long llsn = traceableConfigurationListDAO.getLlsn(requestDTO.getBusinessUnit());
                        if (lowerConfigurationDTO.getComponentId() == 0) {
                            long componentId = traceableConfigurationListDAO.getComponentId(requestDTO.getBusinessUnit());
                            newSnLowerLevel.setComponentId(componentId);
                            newSnLowerLevel.setComponentRev(1);
                        } else {
                            newSnLowerLevel.setComponentId(lowerConfigurationDTO.getComponentId());
                            newSnLowerLevel.setComponentRev(lowerConfigurationDTO.getComponentRev());
                        }
                        newSnLowerLevel.setLlsn(llsn);
                        newSnLowerLevel.setDateModified(dateUtils.getCurrentUTCDate());
                        newSnLowerLevel.setLlUlsn(requestDTO.getUlsn());
                        newSnLowerLevel.setSnLowerLevelPk(0);   //Force insert of new row.
                        traceableConfigurationListDAO.saveOrUpdateSnLowerLevel(newSnLowerLevel);
                        BeanUtils.copyProperties(responseConfig, newSnLowerLevel);
                        responseConfigList.add(responseConfig);
                    } else if(lowerConfigurationDTO.isIsModified()) {
                        SnLowerLevel oldSnLowerLevel = traceableConfigurationListDAO.getSnLowerLevel(requestDTO.getBusinessUnit(), lowerConfigurationDTO.getLlsn());
                        SnLowerLevel newSnLowerLevel = new SnLowerLevel();
                        BeanUtils.copyProperties(newSnLowerLevel, oldSnLowerLevel);
                        BeanUtils.copyProperties(newSnLowerLevel, lowerConfigurationDTO);
                        if(isNull(lowerConfigurationDTO.isIsTextRevised())) {
                            throw new IllegalArgumentException(objToString(lowerConfigurationDTO, LowerConfigurationDTO.class));
                        }
                        if(requestDTO.isCompletingConfig()) {
                            newSnLowerLevel.setComponentRev(newSnLowerLevel.getComponentRev() + 1);
                        }
                        if(lowerConfigurationDTO.isIsTextRevised()) {
                            newSnLowerLevel.setLlCustMtsn(memosDAO.updateMemo("SN", lowerConfigurationDTO.getLlcustText(), requestDTO.getBusinessUnit(), lowerConfigurationDTO.getLlCustMtsn()));
                        }
                        newSnLowerLevel.setWhoModified(requestDTO.getLoginId());  //mob 7/15/16 #33126: Added missing assignment.
                        newSnLowerLevel.setDateModified(dateUtils.getCurrentUTCDate());
                        traceableConfigurationListDAO.saveOrUpdateSnLowerLevel(newSnLowerLevel);
                        BeanUtils.copyProperties(responseConfig, newSnLowerLevel);
                        responseConfigList.add(responseConfig);

                        //Insert old revision back into table for history - audit trail.
                        long llsn = traceableConfigurationListDAO.getLlsn(requestDTO.getBusinessUnit());
                        oldSnLowerLevel.setLlsn(llsn);
                        oldSnLowerLevel.setSnLowerLevelPk(0);  //Force insert of new row.
                        traceableConfigurationListDAO.saveOrUpdateSnLowerLevel(oldSnLowerLevel);
                    } else {//Otherwise just add lower config from request to response.
                        responseConfigList.add(lowerConfigurationDTO);
                    }
                }
                response.setLowerConfigurationList(responseConfigList);
            } else {
                response.setLowerConfigurationList(requestDTO.getLowerConfigurationList());  //which is null.
            }
            response.setSuccess("T");
            response.setUlRev(newSnUpperLevel.getUlRev());
            response.setUlConfigMTSN(newSnUpperLevel.getUlConfigMtsn());
            response.setWhoModified(newSnUpperLevel.getWhoModified());
            response.setUlAttachmentGrp(newSnUpperLevel.getAttachmentGrp());
        } else {
            response.setSuccess("T");
            response.setUlRev(requestDTO.getUlRev());
            response.setUlConfigMTSN(requestDTO.getUlConfigMTSN());
            response.setWhoModified(requestDTO.getWhoModified());
            response.setLowerConfigurationList(requestDTO.getLowerConfigurationList());
            response.setUlAttachmentGrp(requestDTO.getAttachmentGrp());
        }
        return response;
    }

    public TraceableConfigurationUpdateLowerLevelResponseDTO updateLowerLevel(TraceableConfigurationUpdateLowerLevelRequestDTO requestDTO)  throws  Exception {
        return updateLowerLevel(requestDTO, null, 0, null);
    }

    public TraceableConfigurationUpdateLowerLevelResponseDTO updateLowerLevel(TraceableConfigurationUpdateLowerLevelRequestDTO requestDTO, AgentInfoDTO agentInfo, long logId, List<AgentLogDTO> logs) throws SQLException, Exception {
        TraceableConfigurationUpdateLowerLevelResponseDTO response = new TraceableConfigurationUpdateLowerLevelResponseDTO();
        SnUpperLevel oldSnUpperLevel = itemDAO.getSnUpperLevel(requestDTO.getBusinessUnit(), requestDTO.getUlsn(), requestDTO.getUlRev());
        List<String> businessUnits = businessUnitService.getBusinessUnitList(oldSnUpperLevel.getBusinessUnit());
        List<LowerLevelResponseDTO> lowerLevelConfigurations = itemDAO.getSnLowerLevel(oldSnUpperLevel.getBusinessUnit(), oldSnUpperLevel.getUlsn(), oldSnUpperLevel.getUlRev(), businessUnits, null);
        List<LowerLevelResponseDTO> deletedLowerLevelConfigurations = new ArrayList<>();
        List<LowerConfigurationDTO> addedLowerLevelConfigurations = new ArrayList<>();
        SnSetupDTO snSetup = snSetUpDAO.getSnSetup(requestDTO.getBusinessUnit());
        Map<String, Boolean> inventoryUpdateOnceMap = new HashMap<>();
        if(oldSnUpperLevel == null) {
            response.setSuccess("F");
            response.setErrorMessage("No old upper level found.");
            return response;
        }
        BigDecimal UlRev = oldSnUpperLevel.getUlRev();
        oldSnUpperLevel.setRStatus(("I"));
        itemDAO.saveSnUpperLevel(oldSnUpperLevel);

        SnUpperLevel newSnUpperLevel = new SnUpperLevel();
        BeanUtils.copyProperties(newSnUpperLevel, oldSnUpperLevel);
        newSnUpperLevel.setRStatus(("A"));

        UlRev = UlRev.add(new BigDecimal("0.001"));

        newSnUpperLevel.setUlRev(UlRev);
        newSnUpperLevel.setWhoModified(requestDTO.getLoginId());
        Date now = isNull(requestDTO.getTransactionDate()) ? dateUtils.getCurrentUTCDate() : requestDTO.getTransactionDate();
        newSnUpperLevel.setDateConfirmed(now);
        newSnUpperLevel.setDateModified(now);  //JPC 7/24/16 ID#33126
        newSnUpperLevel.setSnUpperLevelPk(0);  //For insert of new row.
        List<Long> newLlSnList = requestDTO.getLowerConfigurationList()
                .stream()
                .map(LowerConfigurationDTO::getLlsn)
                .collect(Collectors.toList());

        deletedLowerLevelConfigurations = lowerLevelConfigurations
                .stream()
                .filter(item -> !newLlSnList.contains(item.getLlsn()))
                .collect(Collectors.toList());
        if(requestDTO.getLowerConfigurationList() != null) {
            List<LowerConfigurationDTO> responseConfigList = new ArrayList();
            List<String> workOrderList = new ArrayList<>();
            List<String> inventoryItemList = requestDTO.getLowerConfigurationList().stream().map(item -> item.getInventoryItemNumber())
                    .collect(Collectors.toList());
            workOrderList.add(newSnUpperLevel.getWorkOrder());
            List<Long> ignoreSnLowerLevelPkList = tcmInventoryDAO.getMaterialAllocationList(workOrderList,
                    inventoryItemList, requestDTO.getBusinessUnit())
                    .stream().map(item -> item.getSnLowerLevelPk())
                    .collect(Collectors.toList());
            boolean isOracleInterfaceConfiguredForBU = false;
            List<InterfaceProfileToBuDTO> oracleInterfaceProfileList = interfaceDAO.getInterfaceProfilesByMrpAndBU(EnumTypes.MRP_TYPE.ORACLE, businessUnitService.getBusinessUnitList(requestDTO.getBusinessUnit()));
            if(oracleInterfaceProfileList != null && !oracleInterfaceProfileList.isEmpty()) {
                isOracleInterfaceConfiguredForBU = true;
            }
    
            SaveMaterialAllocationDTO saveMaterialAllocationDTO = new SaveMaterialAllocationDTO();
            copyProperties(requestDTO, saveMaterialAllocationDTO);
            
            for(LowerConfigurationDTO lowerConfigurationDTO : requestDTO.getLowerConfigurationList()) {
                LowerConfigurationDTO responseConfig = new LowerConfigurationDTO();
                lowerConfigurationDTO.setUlRev(UlRev);
                lowerConfigurationDTO.setIsModified(true);
                SnLowerLevel newSnLowerLevel = new SnLowerLevel();

                if(isNull(lowerConfigurationDTO.isIsDeleted()) || isNull(lowerConfigurationDTO.isIsInserted()) || isNull(lowerConfigurationDTO.isIsModified())) {
                    throw new IllegalArgumentException(objToString(lowerConfigurationDTO, LowerConfigurationDTO.class));
                }

                if(isOracleInterfaceConfiguredForBU && !lowerConfigurationDTO.isIsDeleted() && lowerConfigurationDTO.getStepOrder() == null) {
                    GWorkOrders workOrder = workOrderDAO.getGWorkOrder(newSnUpperLevel.getWorkOrder(), requestDTO.getBusinessUnit());
                    if(workOrder != null && EnumTypes.MRP_TYPE.ORACLE.getValue().equals(workOrder.getHostMrpType())) {
                        //We now have a problem where the Oracle outbound records will crash, if there are no Step Order values. Hence throw an error.
                        //TWJ-2239
                        response.setSuccess("F");
                        response.setErrorMessage("PLEASE_ENTER_AN_STEP_ORDER_VALUE_BEFORE_CONTINUING");
                        response.setMessage(response.getErrorMessage());
                        return response;
                    }
                }

                if(lowerConfigurationDTO.isIsDeleted()) {
                    memosDAO.deleteMemo("SN", requestDTO.getBusinessUnit(), lowerConfigurationDTO.getLlCustMtsn());
                }
                else if(lowerConfigurationDTO.isIsInserted()) {
                    newSnLowerLevel = new SnLowerLevel();
                    newSnLowerLevel.setLlOrder(1);
                    newSnLowerLevel.setAttachmentGrp(0);
                    newSnLowerLevel.setTraceByDateCode("F");
                    newSnLowerLevel.setTraceByReceiverNumber("F");
                    newSnLowerLevel.setTraceByTraceCode("F");
                    newSnLowerLevel.setUidConfirmed("F");
                    newSnLowerLevel.setLlComponentRelease("T");
                    newSnLowerLevel.setTraceByUid("F");
                    newSnLowerLevel.setTraceByWorkOrder("F");
                    newSnLowerLevel.setTraceBySerialNumber("F");
                    newSnLowerLevel.setTraceByHeatCode("F");
                    newSnLowerLevel.setTraceByLotCode("F");
                    newSnLowerLevel.setAllowRevDifference("T");
                    newSnLowerLevel.setTraceByShelfLife("F");
                    newSnLowerLevel.setTimeControlledItem("F");
                    newSnLowerLevel.setSoftwareRequired("F");
                    newSnLowerLevel.setItemType("E");
                    newSnLowerLevel.setSoftwareType("N");
                    newSnLowerLevel.setLineReplaceableUnit("F");
                    newSnLowerLevel.setQaConfirmed("F");
                    newSnLowerLevel.setCustomerReportable("F");
                    org.springframework.beans.BeanUtils.copyProperties(requestDTO, newSnLowerLevel, PropertyHelper.getNullPropertyNames(requestDTO));
                    newSnLowerLevel.setIssuedQuantity(null);
                    org.springframework.beans.BeanUtils.copyProperties(lowerConfigurationDTO, newSnLowerLevel, PropertyHelper.getNullPropertyNames(lowerConfigurationDTO));

                    if(isNull(lowerConfigurationDTO.isIsTextRevised())) {
                        throw new IllegalArgumentException(objToString(lowerConfigurationDTO, LowerConfigurationDTO.class));
                    }
                    if(lowerConfigurationDTO.isIsTextRevised()) {
                        newSnLowerLevel.setLlCustMtsn(memosDAO.updateMemo("SN", lowerConfigurationDTO.getLlcustText(), requestDTO.getBusinessUnit(), lowerConfigurationDTO.getLlCustMtsn()));
                    }
                    long llsn = traceableConfigurationListDAO.getLlsn(requestDTO.getBusinessUnit());
                    newSnLowerLevel.setLlsn(llsn);
                    newSnLowerLevel.setWhoModified(requestDTO.getLoginId());
                    newSnLowerLevel.setDateModified(now);
//                    if(newSnLowerLevel.getComponentId() == 0 || !requestDTO.isFromTransactMaterial()) {
                    if(newSnLowerLevel.getComponentId() == 0) {
                        long componentId = traceableConfigurationListDAO.getComponentId(requestDTO.getBusinessUnit());
                        newSnLowerLevel.setComponentRev(1);
                        newSnLowerLevel.setComponentId(componentId);
                    }
                    newSnLowerLevel.setLlUlsn(requestDTO.getUlsn());
                    newSnLowerLevel.setSnLowerLevelPk(0);   //Force insert of new row.
                    SnLowerLevelExt lowerLevelExt = new SnLowerLevelExt();
                    BeanUtils.copyProperties(lowerLevelExt, lowerConfigurationDTO);
                    lowerLevelExt.setSnLowerLevelPk(0);
                    newSnLowerLevel.setSnLowerLevelExt(lowerLevelExt);
                    lowerLevelExt.setSnLowerLevel(newSnLowerLevel);
                    if(isNullorEmpty(lowerLevelExt.getTraceByInventoryItemNumber())) {
                        //GD-II-AG-0010.04
                        //Set F as default when it is null
                        lowerLevelExt.setTraceByInventoryItemNumber("F");
                    }
                    traceableConfigurationListDAO.saveOrUpdateSnLowerLevel(newSnLowerLevel);
                    addedLowerLevelConfigurations.add(lowerConfigurationDTO);
                    BeanUtils.copyProperties(responseConfig, newSnLowerLevel);
                    responseConfigList.add(responseConfig);
                    if(isMaterialAllocationNeededToAdd(newSnLowerLevel)) {
                        String llInventoryNumber = newSnLowerLevel.getSnLowerLevelExt().getInventoryItemNumber();
                        inventoryUpdateOnceMap.putIfAbsent(llInventoryNumber, Boolean.TRUE);
                        BigDecimal issuedQuantity = chooseIssuedQuantityForMaterialAllocation(newSnLowerLevel, null, requestDTO.getIssuedQuantity());
                        saveMaterialAllocationForLowerLevel(ignoreSnLowerLevelPkList, newSnLowerLevel,
                                newSnUpperLevel.getWorkOrder(), requestDTO.getAllocationStatus(),
                                requestDTO.getBusinessUnit(), now, businessUnits, true, null,
                                agentInfo, logId, logs, requestDTO.getReasonCode(), requestDTO.getgLotLocatorId(),
                                issuedQuantity, null, true, true, saveMaterialAllocationDTO);
                        inventoryUpdateOnceMap.put(llInventoryNumber, Boolean.FALSE);
                    }
                } else if(lowerConfigurationDTO.isIsModified()) {
                    SnLowerLevel oldSnLowerLevel = traceableConfigurationListDAO.getSnLowerLevel(requestDTO.getBusinessUnit(), lowerConfigurationDTO.getLlsn());
                    newSnLowerLevel = new SnLowerLevel();
                    BeanUtils.copyProperties(newSnLowerLevel, oldSnLowerLevel);
                    BeanUtils.copyProperties(newSnLowerLevel, lowerConfigurationDTO);
                    if(isNull(lowerConfigurationDTO.isIsTextRevised())) {
                        throw new IllegalArgumentException(objToString(lowerConfigurationDTO, LowerConfigurationDTO.class));
                    }
                    if(lowerConfigurationDTO.isIsTextRevised()) {
                        newSnLowerLevel.setLlCustMtsn(memosDAO.updateMemo("SN", lowerConfigurationDTO.getLlcustText(), requestDTO.getBusinessUnit(), lowerConfigurationDTO.getLlCustMtsn()));
                    }
                    newSnLowerLevel.setWhoModified(requestDTO.getLoginId());  //mob 7/15/16 #33126: Added missing assignment.
                    newSnLowerLevel.setDateModified(now);
                    SnLowerLevelExt lowerLevelExt = new SnLowerLevelExt();
                    if(newSnLowerLevel.getSnLowerLevelExt() != null) {
                        BeanUtils.copyProperties(lowerLevelExt, newSnLowerLevel.getSnLowerLevelExt());
                    } else {
                        lowerLevelExt.setSnLowerLevelPk(0);
                    }
                    BeanUtils.copyProperties(lowerLevelExt, lowerConfigurationDTO);
                    newSnLowerLevel.setSnLowerLevelExt(lowerLevelExt);
                    lowerLevelExt.setSnLowerLevel(newSnLowerLevel);
                    if(isNullorEmpty(lowerLevelExt.getTraceByInventoryItemNumber())) {
                        //GD-II-AG-0010.04
                        //Set F as default when it is null
                        lowerLevelExt.setTraceByInventoryItemNumber("F");
                    }
                    traceableConfigurationListDAO.saveOrUpdateSnLowerLevel(newSnLowerLevel);
                    BeanUtils.copyProperties(responseConfig, newSnLowerLevel);
                    responseConfigList.add(responseConfig);

                    //Insert old revision back into table for history - audit trail.
                    long llsn = traceableConfigurationListDAO.getLlsn(requestDTO.getBusinessUnit());
                    oldSnLowerLevel.setLlsn(llsn);
                    oldSnLowerLevel.setSnLowerLevelPk(0);  //Force insert of new row.
                    if(oldSnLowerLevel.getSnLowerLevelExt() != null) {
                        oldSnLowerLevel.getSnLowerLevelExt().setSnLowerLevelPk(0);
                    }
                    traceableConfigurationListDAO.saveOrUpdateSnLowerLevel(oldSnLowerLevel);
                    oldSnLowerLevel = traceableConfigurationListDAO.getSnLowerLevel(oldSnLowerLevel.getBusinessUnit(),llsn);

                    updateMaterialAllocation(newSnLowerLevel.getSnLowerLevelPk(), oldSnLowerLevel);
                    if (isMaterialAllocationNeededToAdd(oldSnLowerLevel)) {
                        if (!isNull(requestDTO.getIssuedQuantity()) &&
                                (requestDTO.getIssuedQuantity().compareTo(new BigDecimal(0L)) < 0) &&
                                !isNullorEmpty(oldSnLowerLevel.getSnLowerLevelExt().getInventoryItemNumber()) &&
                                isNullorEmpty(newSnLowerLevel.getSnLowerLevelExt().getInventoryItemNumber())) {
                            newSnLowerLevel.getSnLowerLevelExt().setInventoryItemNumber(oldSnLowerLevel.getSnLowerLevelExt().getInventoryItemNumber());
                        }
                    }

                    if(isMaterialAllocationNeededToAdd(newSnLowerLevel) ) {
                        ImMaterialAllocation imMaterialAllocation = tcmInventoryDAO.getMaterialAllocationByLowerLevelPk(oldSnLowerLevel.getSnLowerLevelPk());
                        BigDecimal issuedQuantity = chooseIssuedQuantityForMaterialAllocation(newSnLowerLevel, oldSnLowerLevel, requestDTO.getIssuedQuantity());
                        String llInventoryNumber = newSnLowerLevel.getSnLowerLevelExt().getInventoryItemNumber();
                        inventoryUpdateOnceMap.putIfAbsent(llInventoryNumber, Boolean.TRUE);
                        Boolean hasMaterialAllocationInfoChanged = materialAllocationInfoChanged(newSnLowerLevel, oldSnLowerLevel);
                        saveMaterialAllocationForLowerLevel(ignoreSnLowerLevelPkList, newSnLowerLevel,
                                newSnUpperLevel.getWorkOrder(), requestDTO.getAllocationStatus(),
                                requestDTO.getBusinessUnit(), now, businessUnits, false,
                                (imMaterialAllocation != null && imMaterialAllocation.getTransactionSn() != 0) ? imMaterialAllocation.getTransactionSn() : null,
                                agentInfo, logId, logs, requestDTO.getReasonCode(), requestDTO.getgLotLocatorId(), issuedQuantity,
                                imMaterialAllocation, hasMaterialAllocationInfoChanged, inventoryUpdateOnceMap.get(llInventoryNumber), saveMaterialAllocationDTO);
                        if (hasMaterialAllocationInfoChanged) {
                            inventoryUpdateOnceMap.put(llInventoryNumber, Boolean.FALSE);
                        }
                    }

                }

                // Updataing Lower Level Custom data
                if (!isNull(lowerConfigurationDTO.getCustomElementDataMap())) {
                    for (Map.Entry<Long, TraceableCustomData> entry : lowerConfigurationDTO.getCustomElementDataMap().entrySet()) {
                        TraceableCustomData customData = entry.getValue();
                        customData.setTraceableCustomDataPk(0);
                        customData.setUlRev(newSnLowerLevel.getUlRev());
                        customData.setLlsn(newSnLowerLevel.getLlsn());
                        customData.setUlsn(newSnLowerLevel.getLlUlsn());
                        customData.setWhoModified(requestDTO.getLoginId());
                        customData.setDateModified(now);
                        customData.setBusinessUnit(requestDTO.getBusinessUnit());
                        customElementDAO.saveOrUpdate(customData);
                    }
                }
            }

            // Updataing Upper Level Custom data
            List<TraceableCustomData> upperLevelCustomData = customElementDAO.getTraceableConfigCustomData(
                    newSnUpperLevel.getUlsn(),
                    requestDTO.getUlRev(), // Old UlRev
                    newSnUpperLevel.getBusinessUnit(),
                    null,
                    true
            );
            for (TraceableCustomData customData : upperLevelCustomData) {
                customData.setTraceableCustomDataPk(0);
                customData.setUlRev(newSnUpperLevel.getUlRev());
                customElementDAO.saveOrUpdate(customData);
            }

            itemDAO.saveSnUpperLevel(newSnUpperLevel);
            response.setSuccess("T");
            response.setSnUpperLevel(newSnUpperLevel);
            response.setLowerConfigurationList(responseConfigList);
            if(snSetup.getEnableLowerTraceConfEmail().equals("T") && (addedLowerLevelConfigurations.size() > 0 || deletedLowerLevelConfigurations.size() > 0)) {
                try{
                    notificationTemplateService.sendEmailWhileAddedOrRemovedLowerLevelData(
                            oldSnUpperLevel, deletedLowerLevelConfigurations, addedLowerLevelConfigurations,
                            businessUnits, snSetUpDAO.getSnSetup(requestDTO.getBusinessUnit()));
                }
                catch(Exception e){
                    logger.error("Email sending failed.", e);
                }
            }
        } else {
            response.setSuccess("F");
        }
        return response;
    }

    private BigDecimal chooseIssuedQuantityForMaterialAllocation(SnLowerLevel newSnLowerLevel, SnLowerLevel oldSnLowerLevel, BigDecimal currentTransactionIssuedQuantity) {
        if (isNull(oldSnLowerLevel) || isNull(oldSnLowerLevel.getIssuedQuantity())
                || (!isNull(newSnLowerLevel) && !isNull(newSnLowerLevel.getIssuedQuantity()) && newSnLowerLevel.getIssuedQuantity().compareTo(oldSnLowerLevel.getIssuedQuantity()) == 0)) {
            return newSnLowerLevel.getIssuedQuantity();
        }
        return currentTransactionIssuedQuantity;
    }

    private Boolean materialAllocationInfoChanged(SnLowerLevel newSnLowerLevel, SnLowerLevel oldSnLowerLevel) {
        return (isNull(oldSnLowerLevel) || isNull(oldSnLowerLevel.getIssuedQuantity())
                || (!isNull(newSnLowerLevel) && !isNull(newSnLowerLevel.getIssuedQuantity()) &&
                newSnLowerLevel.getIssuedQuantity().compareTo(oldSnLowerLevel.getIssuedQuantity()) != 0))
                || (!isNull(oldSnLowerLevel.getSnLowerLevelExt()) && !isNull(oldSnLowerLevel.getSnLowerLevelExt().getInventoryItemNumber()) &&
                (!isNull(newSnLowerLevel.getSnLowerLevelExt()) && !isNull(newSnLowerLevel.getSnLowerLevelExt().getInventoryItemNumber()) &&
                !oldSnLowerLevel.getSnLowerLevelExt().getInventoryItemNumber().equals(newSnLowerLevel.getSnLowerLevelExt().getInventoryItemNumber()))
        );
    }

    public boolean isMaterialAllocationNeededToAdd(SnLowerLevel newSnLowerLevel) {
        boolean response = false;

        boolean isTraceByInventoryAndInventoryItemPopulated = false;
        if(newSnLowerLevel.getSnLowerLevelExt() != null) {
            String traceByInventoryItemNumberFlagStr = newSnLowerLevel.getSnLowerLevelExt().getTraceByInventoryItemNumber();

            isTraceByInventoryAndInventoryItemPopulated = !isNullorEmpty(newSnLowerLevel.getSnLowerLevelExt().getInventoryItemNumber()) &&
                    traceByInventoryItemNumberFlagStr != null &&
                    "T".equalsIgnoreCase(traceByInventoryItemNumberFlagStr.trim());
            response = isTraceByInventoryAndInventoryItemPopulated;
        }

        return response;
    }

    public void saveMaterialAllocationForLowerLevel(List<Long> ignoreSnLowerLevelPkList, SnLowerLevel newSnLowerLevel,
                                                     String workOrder, String allocStatus, String businessUnit, Date now, List<String> businessUnitList,
                                                    boolean insertedLower, Long oldTransactionSn, AgentInfoDTO agentInfo,
                                                     long logId, List<AgentLogDTO> logs, String reasonCode) throws Exception {
        saveMaterialAllocationForLowerLevel(ignoreSnLowerLevelPkList, newSnLowerLevel,
                workOrder, allocStatus, businessUnit, now, businessUnitList, insertedLower, oldTransactionSn, agentInfo,
                logId, logs, reasonCode, null, null, null, true, false, null);
    }

    public void saveMaterialAllocationForLowerLevel(List<Long> ignoreSnLowerLevelPkList, SnLowerLevel newSnLowerLevel,
                                                    String workOrder, String allocStatus, String businessUnit, Date now, List<String> businessUnitList,
                                                    boolean insertedLower, Long oldTransactionSn, AgentInfoDTO agentInfo,
                                                    long logId, List<AgentLogDTO> logs, String reasonCode, String locatorId, BigDecimal issuedQuantity,
                                                    ImMaterialAllocation oldMaterialAllocation, Boolean updateSpecificMatAllocationInfoWithNewOne,
                                                    boolean updateInventoryOnce, SaveMaterialAllocationDTO saveMaterialAllocationDTO) throws Exception {
        ImMaterialAllocation imMaterialAllocation = new ImMaterialAllocation();
        imMaterialAllocation.setWorkOrder(workOrder);
        imMaterialAllocation.setInventoryItemNumber(newSnLowerLevel.getSnLowerLevelExt().getInventoryItemNumber());
        imMaterialAllocation.setSnLowerLevelPk(newSnLowerLevel.getSnLowerLevelPk());
        imMaterialAllocation.setBusinessUnit(businessUnit);
        imMaterialAllocation.setImMaterialAllocationPk(0);
        imMaterialAllocation.setShelfLifeExpirationDate(newSnLowerLevel.getSnLowerLevelExt().getShelfLifeExpiration());
        imMaterialAllocation.setShelfLifeWipExpirationDate(newSnLowerLevel.getSnLowerLevelExt().getShelfLifeWipExpiration());
        Date curDate = dateUtils.getCurrentUTCDate();
        TcmInventory inventory = tcmInventoryDAO.getTCMInventoryRecord(businessUnitList, newSnLowerLevel.getLlPartNumber(), imMaterialAllocation.getInventoryItemNumber(), null);
        if(isNull(inventory)) {
            if(!isNull(agentInfo)) {
                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                        "Skipping the material allocation process to lower level record as no matching inventory record found", logs);
            }
            return;
        }
        imMaterialAllocation.setRemainingCoolerMinutes(inventory.getCoolerLifeMinutes());
        TCMInventoryStatus tCMInventoryStatus = temperatureControlledMaterialDAO.getInventoryStatus(inventory.getInventoryStatus(), businessUnitList);

        TcmTransaction transactionRecord = tcmInventoryMasterService.processTransactionOutForMaterialAllocations(inventory, imMaterialAllocation, curDate, insertedLower, oldTransactionSn);
        tcmInventoryDAO.saveOrUpdate(transactionRecord);
        imMaterialAllocation.setTransactionSn(transactionRecord.getTransactionSn());
        if (!isNullorEmpty(locatorId)) {
            imMaterialAllocation.setLocation(locatorId);
        }
        if(!isNull(issuedQuantity)) {
            imMaterialAllocation.setIssuedQuantity(issuedQuantity);
        }

        if (isNull(oldMaterialAllocation) || updateSpecificMatAllocationInfoWithNewOne) {
            try {
                setSpecificMaterialAllocationFields(imMaterialAllocation, allocStatus, businessUnit, now, userInfo.getLoginId());
                if (!isNullorEmpty(reasonCode)) {
                    imMaterialAllocation.setReasonCode(reasonCode);
                }
            } catch (BeanCreationException ex) {
                setSpecificMaterialAllocationFields(imMaterialAllocation, allocStatus, businessUnit, now, EnumTypes.LOG_MESSAGE.SYSTEM.getValue());
                if (!isNullorEmpty(reasonCode)) {
                    imMaterialAllocation.setReasonCode(reasonCode);
                }
            }
        } else {
            setSpecificMaterialAllocationFields(imMaterialAllocation, oldMaterialAllocation.getAllocationStatus(),
                    oldMaterialAllocation.getBusinessUnit(), oldMaterialAllocation.getDateModified() ,oldMaterialAllocation.getWhoModified());
            imMaterialAllocation.setReasonCode(isNullorEmpty(oldMaterialAllocation.getReasonCode()) ? null : oldMaterialAllocation.getReasonCode());
        }
        
        if (!isNull(saveMaterialAllocationDTO) && saveMaterialAllocationDTO.getgLotTransactionsPk() > 0) {
            GLotTransactions gLotTransactions =
                    gLotTransactionDao.getGLotTransactionFromPk(saveMaterialAllocationDTO.getgLotTransactionsPk());
            imMaterialAllocation.setInvAbbr(gLotTransactions.getInvAbbr());
            imMaterialAllocation.setWarehouse(gLotTransactions.getWarehouse());
        }
        
        if (!isNull(saveMaterialAllocationDTO) && saveMaterialAllocationDTO.getgSnTransactionsPk() > 0) {
            GSnTransactions gSnTransactions =
                    gSnTransactionDao.getGSnTransactionFromPk(saveMaterialAllocationDTO.getgSnTransactionsPk());
            imMaterialAllocation.setInvAbbr(gSnTransactions.getInvAbbr());
            imMaterialAllocation.setWarehouse(gSnTransactions.getWarehouse());
        }

        TCMAllocationStatus tcmAllocationStatus = tCMAllocationStatusDAO.getAllocationStatus(imMaterialAllocation.getAllocationStatus(), Arrays.asList(businessUnit));
        imMaterialAllocation.setCustomerCode(newSnLowerLevel.getLlCustCode());

        logger.warn(userInfo.getLoginId() + " from business unit " + userInfo.getBusinessUnit()
                + " is trying to allocate inventory " + inventory.getInventoryItemNumber()
                + " which status is " + tCMInventoryStatus.getStatus());

        tcmInventoryDAO.saveOrUpdate(imMaterialAllocation);
        ignoreSnLowerLevelPkList.add(newSnLowerLevel.getSnLowerLevelPk());
        
        // After Successful Transaction updating Inventory remaining qty once if Interface Profile is CostPoint
        if (updateSpecificMatAllocationInfoWithNewOne && updateInventoryOnce) {
            updateInventoryAfterSuccessfulTransaction(businessUnit, inventory, tcmAllocationStatus, saveMaterialAllocationDTO.getIssuedQuantity());
        }
    }
    
    private void updateInventoryAfterSuccessfulTransaction(String businessUnit, TcmInventory inventory,
                                                           TCMAllocationStatus tcmAllocationStatus,
                                                           BigDecimal issuedQuantity) throws Exception {
        // Skip old inventory record that does not have remaining container quantity
        if (isNull(inventory.getRemainingContainerQty()) || isNull(issuedQuantity)) {
            return;
        }
        
        boolean isUsingDeltekInterface = interfaceService.isMrpTypePresent(null, businessUnit, EnumTypes.MRP_TYPE.DELTEK);
        if (isUsingDeltekInterface && "F".equals(tcmAllocationStatus.getSuppressHostDeAllocation())) {
            inventory.setRemainingContainerQty(inventory.getRemainingContainerQty().subtract(issuedQuantity));
            inventory.setRevision(inventory.getRevision() + 1);
            tcmInventoryDAO.saveOrUpdateInventory(inventory, false);
        }
    }

    public void updateMaterialAllocation(Long oldSnLowerLevelPk, SnLowerLevel snLowerLevel) {
        ImMaterialAllocation imMaterialAllocation = tcmInventoryDAO.getMaterialAllocationByLowerLevelPk(oldSnLowerLevelPk);
        if(imMaterialAllocation != null && !isNull(imMaterialAllocation)) {
            imMaterialAllocation.setSnLowerLevelPk(snLowerLevel.getSnLowerLevelPk());
            imMaterialAllocation.setShelfLifeExpirationDate(snLowerLevel.getSnLowerLevelExt().getShelfLifeExpiration());
            imMaterialAllocation.setShelfLifeWipExpirationDate(snLowerLevel.getSnLowerLevelExt().getShelfLifeWipExpiration());
            tcmInventoryDAO.saveOrUpdate(imMaterialAllocation);
        }
    }

    public void setSpecificMaterialAllocationFields(ImMaterialAllocation imMaterialAllocation, String allocStatus, String businessUnit,
                                                    Date now, String loginId) throws Exception {
        imMaterialAllocation.setAllocationStatus(isNullorEmpty(allocStatus) ? getAllocationStatusForMaterialAllocation(businessUnit) : allocStatus);
        if(isNullorEmpty(imMaterialAllocation.getAllocationStatus())) {
            //Allocation status is a required. Its a fail-safe check to prevent database level exception
            throw new Exception("ALLOCATION_STATUS_NOT_FOUND");
        }
        TCMAllocationStatus tcmAllocationStatus = tCMAllocationStatusDAO.getAllocationStatus(imMaterialAllocation.getAllocationStatus(), Arrays.asList(businessUnit));
        imMaterialAllocation.setTransactionType(tcmAllocationStatus.getTransactionType());
        imMaterialAllocation.setWhoModified(loginId);
        imMaterialAllocation.setDateModified(now);
    }

    public String getAllocationStatusForMaterialAllocation(String businessUnit) {
        String allocationStatus = null;
        TCMAllocationStatus tcmAllocationStatus = tcmInventoryDAO.getTcmAllocationStatus(businessUnit, "T");
        if(tcmAllocationStatus != null) {
            allocationStatus = tcmAllocationStatus.getAllocStatus();
        }
        return allocationStatus;

    }

    private void resetSerialLotAndHeatCodeInformationOnDuplicatePartSerialRecords(String businessUnit, List<LowerConfigurationDTO> lowerConfigDTOList) {
        if(lowerConfigDTOList != null && !lowerConfigDTOList.isEmpty()) {
            Map<String, TCLowerLevelRecordsDuplicateCheckModel> duplicateLowerLevelRecordsCheckModelMap
                    = buildDuplicateLowerLevelRecordsCheckModelMap(businessUnit, lowerConfigDTOList);

            Iterator<Entry<String, TCLowerLevelRecordsDuplicateCheckModel>> duplicateLowerLevelRecordsCheckModelMapIter = duplicateLowerLevelRecordsCheckModelMap.entrySet().iterator();
            Entry<String, TCLowerLevelRecordsDuplicateCheckModel> duplicateLowerLevelRecordsCheckModelMapEntry;
            TCLowerLevelRecordsDuplicateCheckModel dupCheckModel;
            while(duplicateLowerLevelRecordsCheckModelMapIter.hasNext()) {
                duplicateLowerLevelRecordsCheckModelMapEntry = duplicateLowerLevelRecordsCheckModelMapIter.next();
                String llPartNumber = duplicateLowerLevelRecordsCheckModelMapEntry.getKey();
                dupCheckModel = duplicateLowerLevelRecordsCheckModelMapEntry.getValue();

                Iterator<Entry<String, Integer>> numberOfDupRecordsPerSerialPartIter = dupCheckModel.getNoOfDuplicateULLLRecordsAllowedForSerialPartCombination().entrySet().iterator();
                Entry<String, Integer> numberOfDupRecordsPerSerialPartEntry;

                while(numberOfDupRecordsPerSerialPartIter.hasNext()) {
                    numberOfDupRecordsPerSerialPartEntry = numberOfDupRecordsPerSerialPartIter.next();
                    String llSerialNumber = numberOfDupRecordsPerSerialPartEntry.getKey();
                    int numberOfDuplicateRecordsInDB = numberOfDupRecordsPerSerialPartEntry.getValue();
                    int numberOfDuplicateRecordsAllowed = ((dupCheckModel.isItemMasterParameterForAllowingLowerLevelDuplicateRecords())
                            ? (dupCheckModel.getMaximumNumberOfDuplicateRecordsAllowed()) : 1);
                    int numberOfDuplicateRecordsPresent = numberOfDuplicateRecordsInDB;
                    List<LowerConfigurationDTO> lowerLevelConfigList = lowerConfigDTOList;
                    LowerConfigurationDTO lowerLevelConfigRec;
                    for(int i = 0; i < lowerLevelConfigList.size(); i++) {
                        lowerLevelConfigRec = lowerLevelConfigList.get(i);
                        if(llPartNumber.equals(lowerLevelConfigRec.getLlPartNumber())
                                && llSerialNumber != null
                                && llSerialNumber.equals(lowerLevelConfigRec.getLlSerialNumber())) {
                            numberOfDuplicateRecordsPresent++;
                            if(numberOfDuplicateRecordsPresent > numberOfDuplicateRecordsAllowed) {
                                logger.debug("Duplicate LL records observed and resetting the Serial Number, Part Number, Lot Code and Heat Code information on them :" + lowerLevelConfigRec);
                                lowerLevelConfigRec.setLlSerialNumber("");
                                lowerLevelConfigRec.setLlPartNumber("");
                                if(lowerLevelConfigRec.getLotCode() != null) {
                                    lowerLevelConfigRec.setLotCode("");
                                }
                                if(lowerLevelConfigRec.getHeatCode() != null) {
                                    lowerLevelConfigRec.setHeatCode("");
                                }
                            }
                        }
                    }

                }
            }
        }
    }

    private Map<String, TCLowerLevelRecordsDuplicateCheckModel> buildDuplicateLowerLevelRecordsCheckModelMap(String businessUnit, List<LowerConfigurationDTO> lowerConfigDTOList) {
        Map<String, TCLowerLevelRecordsDuplicateCheckModel> duplicateLowerLevelRecordsCheckModelMap = new HashMap<>();
        TCLowerLevelRecordsDuplicateCheckModel duplicateLowerLevelRecordsCheckModel;
        List<String> businessUnits = businessUnitService.getBusinessUnitList(businessUnit);

        if(lowerConfigDTOList != null) {
            for(LowerConfigurationDTO lowerConfigurationDTO : lowerConfigDTOList) {
                duplicateLowerLevelRecordsCheckModel = duplicateLowerLevelRecordsCheckModelMap.get(lowerConfigurationDTO.getLlPartNumber());
                if(duplicateLowerLevelRecordsCheckModel == null) {
                    duplicateLowerLevelRecordsCheckModel = new TCLowerLevelRecordsDuplicateCheckModel(lowerConfigurationDTO.getLlPartNumber());
                    GItemMaster gItemMaster = itemDAO.getItemMaster(lowerConfigurationDTO.getLlPartNumber(), businessUnits);
                    if(gItemMaster != null) {
                        /**
                         * This parameter can only take a value of "P" or "S" or
                         * "F". P indicates - Part / Serial Number, S indicates
                         * - Serial Number Unique and F indicates - Part Family
                         * !("P".equals(gItemMaster.getSerialNumberUniqueness())
                         * || "F".equals(gItemMaster.getPartFamily()))
                         */
                        duplicateLowerLevelRecordsCheckModel.setItemMasterParameterForAllowingLowerLevelDuplicateRecords(("T".equals(gItemMaster.getAllowDupLlForAQty())));
                        duplicateLowerLevelRecordsCheckModel.setMaximumNumberOfDuplicateRecordsAllowed(
                                ((gItemMaster.getAllowDupLlForQty() != null && gItemMaster.getAllowDupLlForQty() > 0)
                                ? Math.toIntExact(gItemMaster.getAllowDupLlForQty())
                                : 1)
                        );
                    }
                    duplicateLowerLevelRecordsCheckModelMap.put(lowerConfigurationDTO.getLlPartNumber(), duplicateLowerLevelRecordsCheckModel);
                }
                if(lowerConfigurationDTO.getLlSerialNumber() != null
                        && (!duplicateLowerLevelRecordsCheckModel.getNoOfDuplicateULLLRecordsAllowedForSerialPartCombination().containsKey(lowerConfigurationDTO.getLlSerialNumber()))) {
                    BigDecimal ulLlDupCount = itemDAO.getUlLlDupCount(lowerConfigurationDTO.getLlSerialNumber(), businessUnit, duplicateLowerLevelRecordsCheckModel.getLlPartNumber(), lowerConfigurationDTO.getLlUlsn());
                    int noOfExistingUpperAndLowerLevelDuplicates = ((ulLlDupCount != null) ? ulLlDupCount.intValue() : 0);
                    duplicateLowerLevelRecordsCheckModel.getNoOfDuplicateULLLRecordsAllowedForSerialPartCombination().put(lowerConfigurationDTO.getLlSerialNumber(), noOfExistingUpperAndLowerLevelDuplicates);
                }
            }
        }
        return duplicateLowerLevelRecordsCheckModelMap;
    }

//    this function is not being used anymore. So commenting out
//    public List<String> getCheckNonconform(ValidateLowerLevelRequestDTO requestDTO, LowerConfigurationDTO lowerRec) throws Exception {
//        SnUpperLevel snUpperLevel = convertLowerConfigToSnUpper(requestDTO, lowerRec);
//        List<String> resultList = deviceApprovalService.checkNonconforms(snUpperLevel, false, null);
//        return resultList;
//    }

    public SnUpperLevel convertLowerConfigToSnUpper(ValidateLowerLevelRequestDTO requestDTO, LowerConfigurationDTO lowerRec) {
        if(isNull(lowerRec)) {
            throw new IllegalArgumentException(objToString(lowerRec, TraceableConfigurationListRequestDTO.class));
        }

        SnUpperLevel snUpperLevel = new SnUpperLevel();
        snUpperLevel.setBusinessUnit(requestDTO.getBusinessUnit());
        snUpperLevel.setUlPartNumber(lowerRec.getLlPartNumber());
        snUpperLevel.setUlSerialNumber(lowerRec.getLlSerialNumber());
        snUpperLevel.setUlsn(lowerRec.getLlUlsn());
        snUpperLevel.setUlLotCode(lowerRec.getLotCode());
        snUpperLevel.setUlHeatCode(lowerRec.getHeatCode());
        snUpperLevel.setDeviceApproved(null);

        return snUpperLevel;
    }

    public TraceableIndenturedViewResponseDTO getTraceableIndenturedView(TraceableIndenturedViewRequestDTO req) throws IllegalAccessException, InvocationTargetException {
        return getTraceableIndenturedView(req, null);
    }

    public TraceableIndenturedViewResponseDTO getTraceableIndenturedView(TraceableIndenturedViewRequestDTO req, SnUpperLevel upperLevel) throws IllegalAccessException, InvocationTargetException {
        TraceableIndenturedViewResponseDTO response = new TraceableIndenturedViewResponseDTO();
        if(upperLevel == null) {
            upperLevel = itemDAO.getSnUpperLevel(req.getBusinessUnit(), req.getUlsn());
        }
        TraceableIndenturedViewResponseDTO tempResponse = traceableConfigurationViews(upperLevel);

        //setting parent record for tree view with parentId of 0(top node)
        List<TraceableIndenturedTreeView> tempTree = tempResponse.getTraceableIndenturedTreeView();
        TraceableIndenturedTreeView parentTree = new TraceableIndenturedTreeView();
        BeanUtils.copyProperties(parentTree, upperLevel);
        parentTree.setKeyId(upperLevel.getUlsn());
        parentTree.setParentId(0L);
        parentTree.setIndenturedData();
        tempTree.add(parentTree);
        String traceableIndenturedTreeViewIntervalControlledItem = null;
        if(!isNullorEmpty(upperLevel.getUlPartNumber())) {
            GItemMaster ulItemMaster = itemDAO.getItemMaster(upperLevel.getUlPartNumber(), upperLevel.getBusinessUnit());
            if(ulItemMaster != null) {
                GItemMasterExt ext = itemDAO.getItemMasterExt(ulItemMaster.getPartNumber(), ulItemMaster.getBusinessUnit());
                parentTree.setTraceBySerialNumber(ulItemMaster.getTraceBySerialNumber());
                parentTree.setTraceByLotCode(ulItemMaster.getTraceByLotCode());
                parentTree.setTraceByDateCode(ulItemMaster.getTraceByDateCode());
                parentTree.setTraceByHeatCode(ulItemMaster.getTraceByHeatCode());
                parentTree.setTraceByReceiverNumber(ulItemMaster.getTraceByReceiverNumber());
                parentTree.setPartDesc(ulItemMaster.getPartDesc());
                if(ext != null) {
                    parentTree.setTraceByInventoryItemNumber(ext.getTraceByInventoryItemNumber());
                    traceableIndenturedTreeViewIntervalControlledItem = ext.getIntervalControlledItem();
                }
            }
        }
        Map<String, List<String>> businessUnitLists = new HashMap<>();
        for(TraceableIndenturedTreeView view : tempTree) {
            if (!isNullorEmpty(view.getPartNumber()) && !isNullorEmpty(view.getSerialNumber())) {
                List<String> businessUnitList;
                if (businessUnitLists.containsKey(view.getBusinessUnit())) {
                    businessUnitList = businessUnitLists.get(view.getBusinessUnit());
                } else {
                    businessUnitList = businessUnitDAO.getBusinessUnitList(view.getBusinessUnit());
                    businessUnitLists.put(view.getBusinessUnit(), businessUnitList);
                }
                List<SnLogEventSummaryExtraDTO> summaries = snEventDAO.getLogEventSummaryFull(
                        view.getPartNumber(), view.getSerialNumber(), view.getBusinessUnit(), businessUnitList, "A");
                if(!summaries.isEmpty()) {
                    copyProperties(summaries.get(0), view,
                            new String[]{ "partNumber", "serialNumber", "businessUnit", "RStatus", "whoModified", "dateModified",
                                            "revision", "partDesc", "traceBySerialNumber", "partPlanner", "commRefNum", "prodGroup" });
                    LogEventSummaryDataRequestDTO logEventSummaryDataRequest = new LogEventSummaryDataRequestDTO();
                    logEventSummaryDataRequest.setPartNumber(view.getPartNumber());
                    logEventSummaryDataRequest.setSerialNumber(view.getSerialNumber());
                    logEventSummaryDataRequest.setBusinessUnit(view.getBusinessUnit());
                    LogEventSummaryDataResponseDTO logEventSummaryDataResponse =
                            commonCodeMaintService.getLogEventSummaryData(logEventSummaryDataRequest);
                    view.setCustomDataSegments(logEventSummaryDataResponse.getCustomDataSegments());
                    view.setgUiElementsList(logEventSummaryDataResponse.getgUiElementsList());
                    view.setRelSegmentList(logEventSummaryDataResponse.getRelSegmentList());
                }

                if (!isNullorEmpty(view.getPartNumber())) {
                    List<GItemMasterIntControl> intervalData = itemDAO.getIntervalControl(view.getPartNumber(), view.getBusinessUnit());
                    GItemMasterIntControl controlTypeHours = intervalData.stream().filter(x -> "Hours".equals(x.getControlType())).findAny().orElse(null);
                    GItemMasterIntControl controlTypeUse = intervalData.stream().filter(x -> "Use".equals(x.getControlType())).findAny().orElse(null);
                    if (!isNull(controlTypeHours)) {
                        view.setHoursInterval(controlTypeHours.getInterval());
                        view.setHoursWarnAt(controlTypeHours.getWarnAt());
                        view.setHoursLifeLimit(controlTypeHours.getLifeLimit());
                        view.setHoursLifeLimitWarnAt(controlTypeHours.getLifeLimitWarnAt());
                        view.setHoursLifeLimited(controlTypeHours.getLifeLimited());
                    }
                    if (!isNull(controlTypeUse)) {
                        view.setUseInterval(controlTypeUse.getInterval());
                        view.setUseWarnAt(controlTypeUse.getWarnAt());
                        view.setUseLifeLimit(controlTypeUse.getLifeLimit());
                        view.setUseLifeLimitWarnAt(controlTypeUse.getLifeLimitWarnAt());
                        view.setUseLifeLimited(controlTypeUse.getLifeLimited());
                    }
                    view.setIntervalControlledItem(traceableIndenturedTreeViewIntervalControlledItem);
                }
            }
        }
        tempResponse.setTraceableIndenturedTreeView(tempTree);

        response = tempResponse;

        return response;
    }

    public TraceableIndenturedViewResponseDTO traceableConfigurationViews(SnUpperLevel req) throws IllegalAccessException, InvocationTargetException {
        return traceableConfigurationViews(req, new HashSet<Long>());
    }

    // Bug 2658766: A cyclic indenture (e.g. a lower level whose part/serial resolves back to its own upper level when
    // the upper-level serial equals the lower-level serial) previously caused infinite recursion -> StackOverflowError
    // on View Indenture / Print. ancestorUlsns tracks the current parent chain so an upper level that is already an
    // ancestor is rendered as a leaf instead of being expanded again. The check is only ever true for self-referential
    // data, so valid (acyclic) indentures are unaffected.
    private TraceableIndenturedViewResponseDTO traceableConfigurationViews(SnUpperLevel req, Set<Long> ancestorUlsns) throws IllegalAccessException, InvocationTargetException {
        TraceableIndenturedViewResponseDTO response = new TraceableIndenturedViewResponseDTO();
        ancestorUlsns.add(req.getUlsn());

        TraceableIndenturedChartView responseChart = new TraceableIndenturedChartView();
        TraceableIndenturedChartView childChart = new TraceableIndenturedChartView();
        List<TraceableIndenturedChartView> chartChildren = new ArrayList<>();
        List<TraceableIndenturedTreeView> responseTree = new ArrayList<>();

        List<String> businessUnits = null;
        GBusinessUnit buObject = new GBusinessUnit();
        if(!isNullorEmpty(req.getBusinessUnit())) {
            businessUnits = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
            buObject = businessUnitDAO.getGBusinessUnit(req.getBusinessUnit());
        }

        SnSetupDTO snSetup = snSetUpDAO.getSnSetup(req.getBusinessUnit());
        List<LowerLevelResponseDTO> lowerList = itemDAO.getSnLowerLevel(req.getBusinessUnit(), req.getUlsn(), req.getUlRev(), businessUnits, null);
        for(LowerLevelResponseDTO lowerList1 : lowerList) {
            TraceableIndenturedChartView tempChart = new TraceableIndenturedChartView();

            TraceableIndenturedTreeView tempTree = new TraceableIndenturedTreeView();

            BeanUtils.copyProperties(tempTree, lowerList1);
            tempTree.setLlInventoryItemNumber(lowerList1.getInventoryItemNumber());
            tempTree.setLlWorkOrder(lowerList1.getWorkOrder());
            tempTree.setParentId(req.getUlsn());
            List<Nonconform> ncList = new ArrayList<>();
            boolean isNcOpen = false;
            boolean isIpOpen = false;
            boolean isRiOpen = false;
            if(StringUtils.isNotEmpty(lowerList1.getLlPartNumber()) || StringUtils.isNotEmpty(lowerList1.getLlSerialNumber()) || StringUtils.isNotEmpty(lowerList1.getLotCode())
                    || StringUtils.isNotEmpty(lowerList1.getHeatCode()) || StringUtils.isNotEmpty(lowerList1.getDateCode()) || StringUtils.isNotEmpty(lowerList1.getReceiverNumber())) {
                //temp till further requirments
                List<Long> ipList = new ArrayList<>();
                List<IpRecMinimalInfoObj> ipRecList = new ArrayList<>();
                List<Long> riList = new ArrayList<>();
                List<RiRecMinimalInfoObj> riRecList = new ArrayList<>();
                List<Long> tiList = new ArrayList<>();
                boolean isTraceabilityAvailable = !isNullorEmpty(lowerList1.getLlPartNumber()) && (!isNullorEmpty(lowerList1.getLlSerialNumber()) || !isNullorEmpty(lowerList1.getLotCode()) || !isNullorEmpty(lowerList1.getHeatCode()) || !isNullorEmpty(lowerList1.getDateCode()));
                if(isTraceabilityAvailable) {
                    ncList = nonconformanceDAO.getNcList(lowerList1.getLlPartNumber(), lowerList1.getLlSerialNumber(), lowerList1.getLotCode(), lowerList1.getHeatCode(), lowerList1.getDateCode(), lowerList1.getBusinessUnit());
                    ipList = itemDAO.getIp(lowerList1.getLlPartNumber(), lowerList1.getLlSerialNumber(), lowerList1.getLotCode(), lowerList1.getHeatCode(), lowerList1.getDateCode(), lowerList1.getBusinessUnit(), lowerList1.getWorkOrder());
                    ipRecList = itemDAO.getIpBasicInfoList(lowerList1.getLlPartNumber(), lowerList1.getLlSerialNumber(), lowerList1.getLotCode(), lowerList1.getHeatCode(), lowerList1.getDateCode(), lowerList1.getBusinessUnit());
                    riRecList = itemDAO.getRiBasicInfoList(lowerList1.getLlPartNumber(), lowerList1.getLlSerialNumber(), lowerList1.getLotCode(), lowerList1.getHeatCode(), lowerList1.getDateCode(), lowerList1.getBusinessUnit());
                    tiList = itemDAO.getTi(lowerList1.getLlPartNumber(), lowerList1.getLlSerialNumber(), lowerList1.getLotCode(), lowerList1.getHeatCode(), lowerList1.getDateCode(), lowerList1.getBusinessUnit(), lowerList1.getWorkOrder());
                }
                if(isTraceabilityAvailable || !isNullorEmpty(lowerList1.getReceiverNumber())) {
                    riList = itemDAO.getRi(lowerList1.getLlPartNumber(), lowerList1.getLlSerialNumber(), lowerList1.getLotCode(), lowerList1.getHeatCode(), lowerList1.getDateCode(), lowerList1.getBusinessUnit(), buObject, lowerList1.getWorkOrder(), lowerList1.getReceiverNumber());
                }
                tempChart.setNcCount(ncList.size());
                tempChart.setClassName("default");
                tempChart.setNcList(ncList);

                if(ncList.size() > 0) {
                    tempChart.setClassName("hasNc");
                    List<TraceableIndenturedChartView> lastChildren = new ArrayList<>();
                    for(Nonconform nc : ncList) {
                        if(!nc.getNcStatus().equals("VD")) {
                            TraceableIndenturedTreeView ncTreeListItem = new TraceableIndenturedTreeView();
                            ncTreeListItem.setSerialNumber("NONCONFORM");
                            ncTreeListItem.setNcsn(nc.getNcsn());
                            ncTreeListItem.setNcnumber(nc.getNcnumber());
                            ncTreeListItem.setNcStatus(nc.getNcStatus());
                            ncTreeListItem.setNcDateCls(nc.getNcDateCls());
                            ncTreeListItem.setResp(nc.getNcWhoResp());
                            ncTreeListItem.setNcDrawNum(nc.getNcDrawNum());
                            ncTreeListItem.setNcDrawRev(nc.getNcDrawRev());
                            ncTreeListItem.setParentId(lowerList1.getLlsn() * -1);
                            //Issue was occurring when tc had same part number with different serial numbers in tree view. Both part/sn combos were in
                            //same nonconformance so using ULSN/NCSN combo for key id was causing dev extreme to only display it once
                            //using random number should work unless nc's can have child items in grid. if they can then new logic will be needed.
                            Random rand = new Random();
                            ncTreeListItem.setKeyId(rand.nextLong());
                            responseTree.add(ncTreeListItem);
                            TraceableIndenturedChartView ncChildChart = new TraceableIndenturedChartView();
                            ncChildChart.setNcCount(ncList.size());
                            ncChildChart.setClassName("CLS".equals(nc.getNcStatus()) ? "isNcButClosed" : "isNcButOpen");
                            if(!isNcOpen){
                                isNcOpen = !"CLS".equals(nc.getNcStatus());
                            }
                            ncChildChart.setNcnumber(nc.getNcnumber());
                            ncChildChart.setNcsn(nc.getNcsn());
                            ncChildChart.setNcStatus(nc.getNcStatus());
                            ncChildChart.setNcWhoResp(nc.getNcWhoResp());
                            ncChildChart.setNcDrawNum(nc.getNcDrawNum());
                            ncChildChart.setNcDrawRev(nc.getNcDrawRev());
                            ncChildChart.setDescription(traceableConfigurationChartStgGen(null, null, null, null, 0, 0, 0, 0, null, null, null, null, null, nc.getNcnumber(), nc.getNcStatus(), nc.getNcWhoResp(), false, false, false, null));
                            lastChildren.add(ncChildChart);
                        }
                    }
                    tempChart.setChildren(lastChildren);
                }
                tempChart.setIpCount(ipList.size());
                tempChart.setIpsnList(ipList);
                tempChart.setIpRecList(ipRecList);
                for(IpRecMinimalInfoObj ipInfo : ipRecList){
                    if(!isIpOpen){
                       isIpOpen = !"C".equals(ipInfo.getIpStatus());
                    }
                    if(isIpOpen){
                        break;
                    }
                }
                tempChart.setRiCount(riList.size());
                tempChart.setRisnList(riList);
                tempChart.setRiRecList(riRecList);
                for(RiRecMinimalInfoObj riInfo : riRecList){
                    if(!isRiOpen){
                       isRiOpen = !"C".equals(riInfo.getRiStatus());
                    }
                    if(isRiOpen){
                        break;
                    }
                }
                tempChart.setTiCount(tiList.size());
                tempChart.setTiList(tiList);
            } else {
                tempChart.setIpCount(0);
                tempChart.setRiCount(0);
                tempChart.setTiCount(0);
            }

            tempChart.setDescription(traceableConfigurationChartStgGen(lowerList1.getLlSerialNumber(), lowerList1.getLlPartNumber(), lowerList1.getPartDesc(), null, tempChart.getNcCount(), tempChart.getIpCount(), tempChart.getRiCount(), tempChart.getTiCount(), null, lowerList1.getLotCode(), lowerList1.getDateCode(), lowerList1.getHeatCode(), lowerList1.getTraceCode(), null, null, null, isNcOpen, isIpOpen, isRiOpen, lowerList1.getInventoryItemNumber()));
            tempChart.setTraceableItem(isTraceableItem(lowerList1));
            SnUpperLevel upperLevel = itemDAO.getSnUpperLevelTraceableConfiguration(lowerList1, snSetup.getSubstWorkOrder());
            if(upperLevel != null && !ancestorUlsns.contains(upperLevel.getUlsn())) {
                TraceableIndenturedViewResponseDTO responseTemp = new TraceableIndenturedViewResponseDTO();

                responseTemp = traceableConfigurationViews(upperLevel, ancestorUlsns);
                childChart = responseTemp.getTraceableIndenturedChartView();
                childChart.setTraceableItem(tempChart.isTraceableItem());
                chartChildren.add(childChart);
                BeanUtils.copyProperties(tempTree, upperLevel);
                tempTree.setKeyId(upperLevel.getUlsn());
                tempTree.setIndenturedData();
                responseTree.add(tempTree);
                responseTree.addAll(responseTemp.getTraceableIndenturedTreeView());

            } else {
                chartChildren.add(tempChart);

                //Dev Extreme required a keyId to keep from matching with upperlevel ulsn turn negative
                tempTree.setKeyId((lowerList1.getLlsn() * -1));
                tempTree.setInventoryItemNumber(null);
                tempTree.setIndenturedData();
                responseTree.add(tempTree);
            }
        }

        boolean isNcOpen = false;
        boolean isIpOpen = false;
        boolean isRiOpen = false;
        boolean isTraceabilityAvailable = !isNullorEmpty(req.getUlPartNumber()) && (!isNullorEmpty(req.getUlSerialNumber()) || !isNullorEmpty(req.getUlLotCode()) || !isNullorEmpty(req.getUlHeatCode()) || !isNullorEmpty(req.getUlDateCode()));
        if(isTraceabilityAvailable) {
            //temp till further requirements
            //List<Long> ncList = itemDAO.getNc(req.getUlPartNumber(), req.getUlSerialNumber(), req.getUlLotCode(), req.getUlHeatCode(), req.getUlDateCode(), req.getBusinessUnit());
            responseChart.setClassName("default");
            List<Nonconform> ncList = nonconformanceDAO.getNcList(req.getUlPartNumber(), req.getUlSerialNumber(), req.getUlLotCode(), req.getUlHeatCode(), req.getUlDateCode(), req.getBusinessUnit());
            responseChart.setNcCount(ncList.size());
            responseChart.setNcList(ncList);
            if(ncList.size() > 0) {
                for(Nonconform nc : ncList) {
                    if(!nc.getNcStatus().equals("VD")) {
                        TraceableIndenturedTreeView ncTreeListItem = new TraceableIndenturedTreeView();
                        ncTreeListItem.setSerialNumber("NONCONFORM");
                        ncTreeListItem.setNcnumber(nc.getNcnumber());
                        ncTreeListItem.setNcStatus(nc.getNcStatus());
                        ncTreeListItem.setNcsn(nc.getNcsn());
                        ncTreeListItem.setNcDateCls(nc.getNcDateCls());
                        ncTreeListItem.setNcDrawNum(nc.getNcDrawNum());
                        ncTreeListItem.setNcDrawRev(nc.getNcDrawRev());
                        ncTreeListItem.setParentId(req.getUlsn());
                        ncTreeListItem.setKeyId(Long.valueOf(req.getUlsn()+""+nc.getNcsn()));
                        responseTree.add(0, ncTreeListItem);
                        TraceableIndenturedChartView ncChildChart = new TraceableIndenturedChartView();
                        ncChildChart.setNcCount(ncList.size());
                        ncChildChart.setClassName("CLS".equals(nc.getNcStatus()) ? "isNcButClosed" : "isNcButOpen");
                        if(!isNcOpen){
                            isNcOpen = !"CLS".equals(nc.getNcStatus());
                        }
                        ncChildChart.setNcnumber(nc.getNcnumber());
                        ncChildChart.setNcsn(nc.getNcsn());
                        ncChildChart.setNcStatus(nc.getNcStatus());
                        ncChildChart.setNcWhoResp(nc.getNcWhoResp());
                        ncChildChart.setNcDrawNum(nc.getNcDrawNum());
                        ncChildChart.setNcDrawRev(nc.getNcDrawRev());
                        ncChildChart.setDescription(traceableConfigurationChartStgGen(null, null, null, null, 0, 0, 0, 0, null, null, null, null, null, nc.getNcnumber(), nc.getNcStatus(), nc.getNcWhoResp(), false, false, false, null));
                        chartChildren.add(ncChildChart);
                    }
                }
                responseChart.setClassName("hasNc");
            }
            List<Long> ipList = itemDAO.getIp(req.getUlPartNumber(), req.getUlSerialNumber(), req.getUlLotCode(), req.getUlHeatCode(), req.getUlDateCode(), req.getBusinessUnit(), req.getWorkOrder());
            responseChart.setIpCount(ipList.size());
            responseChart.setIpsnList(ipList);
            List<IpRecMinimalInfoObj> ipRecList = itemDAO.getIpBasicInfoList(req.getUlPartNumber(), req.getUlSerialNumber(), req.getUlLotCode(), req.getUlHeatCode(), req.getUlDateCode(), req.getBusinessUnit());
            responseChart.setIpRecList(ipRecList);
            for(IpRecMinimalInfoObj ipInfo : ipRecList){
                if(!isIpOpen){
                   isIpOpen = !"C".equals(ipInfo.getIpStatus());
                }
                if(isIpOpen){
                    break;
                }
            }
            List<Long> tiList = itemDAO.getTi(req.getUlPartNumber(), req.getUlSerialNumber(), req.getUlLotCode(), req.getUlHeatCode(), req.getUlDateCode(), req.getBusinessUnit(), req.getWorkOrder());
            responseChart.setTiCount(tiList.size());
            responseChart.setTiList(tiList);
        } else {
            responseChart.setNcCount(0);
            responseChart.setIpCount(0);
            responseChart.setTiCount(0);
        }

        if(isTraceabilityAvailable || !isNullorEmpty(req.getUlReceiverNumber())) {
            List<Long> riList = itemDAO.getRi(req.getUlPartNumber(), req.getUlSerialNumber(), req.getUlLotCode(), req.getUlHeatCode(), req.getUlDateCode(), req.getBusinessUnit(), buObject, req.getWorkOrder(), req.getUlReceiverNumber());
            responseChart.setRiCount(riList.size());
            responseChart.setRisnList(riList);
            List<RiRecMinimalInfoObj> riRecList = itemDAO.getRiBasicInfoList(req.getUlPartNumber(), req.getUlSerialNumber(), req.getUlLotCode(), req.getUlHeatCode(), req.getUlDateCode(), req.getBusinessUnit());
            responseChart.setRiRecList(riRecList);
            for(RiRecMinimalInfoObj riInfo : riRecList){
                if(!isRiOpen){
                    isRiOpen = !"C".equals(riInfo.getRiStatus());
                }
                if(isRiOpen){
                    break;
                }
            }
        } else {
            responseChart.setRiCount(0);
        }

        responseChart.setDescription(traceableConfigurationChartStgGen(req.getUlSerialNumber(), req.getUlPartNumber(), null, req.getUlOperation(), responseChart.getNcCount(), responseChart.getIpCount(), responseChart.getRiCount(), responseChart.getTiCount(), req.getWorkOrder(), req.getUlLotCode(), req.getUlDateCode(), req.getUlHeatCode(), req.getUlTraceCode(), null, null, null, isNcOpen, isIpOpen, isRiOpen, req.getInventoryItemNumber()));
        responseChart.setChildren(chartChildren);

        response.setTraceableIndenturedTreeView(responseTree);

        response.setTraceableIndenturedChartView(responseChart);

        ancestorUlsns.remove(req.getUlsn());
        return response;
    }

    public String traceableConfigurationChartStgGen(String sn, String pn, String partDesc, String op, int nc, int ip, int ri, int ti, String wo, String lotCode, String dateCode, String heatCode, String traceCode, String ncnumber, String ncStatus, String ncWhoResp, boolean isNcOpen, boolean isRiOpen, boolean isIpOpen, String inventoryItemNumber) {
        String response = "";
        if(!isNullorEmpty(sn)) {
            response += ("S/N: " + sn + "</br>");
        }
        if(!isNullorEmpty(pn)) {
            response += ("P/N: " + pn + "</br>");
        }
        if(!isNullorEmpty(lotCode)) {
            response += ("L/C: " + lotCode + "</br>");
        }
        if(!isNullorEmpty(dateCode)) {
            response += ("D/C: " + dateCode + "</br>");
        }
        if(!isNullorEmpty(heatCode)) {
            response += ("H/C: " + heatCode + "</br>");
        }
        if(!isNullorEmpty(traceCode)) {
            response += ("T/C: " + traceCode + "</br>");
        }
        if(!isNullorEmpty(inventoryItemNumber)) {
            response += ("IIN: " + inventoryItemNumber + "</br>");
        }
        if(!isNullorEmpty(partDesc)) {
            response += (partDesc + "</br>");
        }
//        if(op != null){
//            response += ("Operation Code: " + op + "</br>");
//        }

        if(ip > 0) {
            if(isIpOpen){
                    response += ("<span class=\"left-menu-icon ip-icon\">" +
        "                           <img src=\"images/icons/red_icons/ip_inspection_red.png\" style=\"cursor: pointer!important\" title=\"In-Process Inspection\">" +
        "                         </span>");
            }
            else{
                    response += ("<span class=\"left-menu-icon ip-icon\">" +
        "                           <img src=\"images/icons/green_icons/ip_inspection_green.png\" style=\"cursor: pointer!important\" title=\"In-Process Inspection\">" +
        "                         </span>");
            }
        }
        if(ti > 0) {
//            if(isIpOpen){
                    response += ("<span class=\"left-menu-icon ti-icon\">" +
        "                            <img src=\"images/icons/serialized_inspection.png\" title=\"Test Inspection\">" +
        "                        </span>");
//            }
//            else{
//                    response += ("<span class=\"left-menu-icon ti-icon\">" +
//        "                            <img src=\"images/icons/green_icons/serialized_inspection_green.png\" title=\"Test Inspection\">" +
//        "                        </span>");
//            }
        }
        if(ri > 0) {
            if(isRiOpen){
                    response += ("<span class=\"left-menu-icon ri-icon\">" +
        "                            <img src=\"images/icons/red_icons/receiving_inspection_red.png\" style=\"cursor: pointer!important\" title=\"Receiving Inspection\">" +
        "                         </span>");
            }
            else{
                    response += ("<span class=\"left-menu-icon ri-icon\">" +
        "                            <img src=\"images/icons/green_icons/receiving_inspection_green.png\" style=\"cursor: pointer!important\" title=\"Receiving Inspection\">" +
        "                         </span>");
            }
        }
        if(nc > 0) {
            if(isNcOpen){
                     response += ("<span class=\"left-menu-icon nc-icon\">" +
        "                            <img src=\"images/icons/red_icons/nonconformance_red.png\" style=\"cursor: pointer!important\" title=\"Nonconformance\">" +
        "                        </span>");
            }
            else{
                    response += ("<span class=\"left-menu-icon nc-icon\">" +
        "                            <img src=\"images/icons/green_icons/nonconformance_green.png\" style=\"cursor: pointer!important\" title=\"Nonconformance\">" +
        "                        </span>");
            }
        }
//        if(wo != null){
//            response += ("</br>" + "Work Order: " + wo + "</br>");
//        }

        if(!isNullorEmpty(ncnumber)) {
            response += ("Nc Number: " + ncnumber + "</br>");
        }
        if(!isNullorEmpty(ncStatus)) {
            response += ("Status: " + ncStatus + "</br>");
        }
        if(!isNullorEmpty(ncWhoResp)) {
            response += ("Assigned To: " + ncWhoResp + "</br>");
        }

        return response;
    }

    public TraceableIndenturedListsResponseDTO getTraceableIndenturedLists(TraceableIndenturedListsRequestDTO req) throws IllegalAccessException, InvocationTargetException {
        TraceableIndenturedListsResponseDTO response = new TraceableIndenturedListsResponseDTO();

        List<String> businessUnits = null;
        GBusinessUnit buObject = new GBusinessUnit();
        if(!isNullorEmpty(req.getBusinessUnit())) {
            businessUnits = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
            buObject = businessUnitDAO.getGBusinessUnit(req.getBusinessUnit());
        }

        if(req.getUlsn() == 0) {
            boolean isTraceabilityAvailable = StringUtils.isNotEmpty(req.getLlSerialNumber()) || StringUtils.isNotEmpty(req.getLotCode()) || StringUtils.isNotEmpty(req.getHeatCode())
                    || StringUtils.isNotEmpty(req.getDateCode()) || StringUtils.isNotEmpty(req.getWorkOrder());
            if(isTraceabilityAvailable) {
                List<Long> ncList = itemDAO.getNc(req.getLlPartNumber(), req.getLlSerialNumber(), req.getLotCode(), req.getHeatCode(), req.getDateCode(), req.getBusinessUnit(), req.getWorkOrder());
                List<Long> ipList = itemDAO.getIp(req.getLlPartNumber(), req.getLlSerialNumber(), req.getLotCode(), req.getHeatCode(), req.getDateCode(), req.getBusinessUnit(), req.getWorkOrder());
                List<Long> tiList = itemDAO.getTiAllowingOpCodeMethodSOnly(req.getLlPartNumber(), req.getLlSerialNumber(), req.getLotCode(), req.getHeatCode(), req.getDateCode(), req.getBusinessUnit(), req.getWorkOrder());
                if(ncList.size() > 0) {
                    response.setNcList(nonconformanceDAO.getNcListForTraceableConfiguration(ncList, req.getBusinessUnit()));
                }
                if(ipList.size() > 0) {
                    response.setIpList(inspectionDAO.getIPInspectList(businessUnits, ipList));
                }
                if(tiList.size() > 0) {
                    response.setTiList(testInspectListDAO.getTestInspectList(tiList, businessUnits));
                }

                response.setSerialRelation(gSerialAssignDAO.getGSerialAssignRecord(req.getLlSerialNumber(), req.getLlPartNumber(), req.getBusinessUnit()));
            }
            if(isTraceabilityAvailable || StringUtils.isNotEmpty(req.getReceiverNumber())) {
                List<Long> riList = itemDAO.getRi(req.getLlPartNumber(), req.getLlSerialNumber(), req.getLotCode(), req.getHeatCode(), req.getDateCode(), req.getBusinessUnit(), buObject, req.getWorkOrder(), req.getReceiverNumber());
                if(riList.size() > 0) {
                    response.setRiList(riRecordDAO.getSiRecordByRisn(riList, businessUnits));
                }
            }

        } else {
            SnUpperLevel upperLevel = itemDAO.getSnUpperLevel(req.getBusinessUnit(), req.getUlsn());
            TraceableIndenturedListRec indentRecList = getTraceableIndenturedRec(upperLevel);
            if(!isNull(indentRecList.getNcList()) && indentRecList.getNcList().size() > 0) {
                response.setNcList(nonconformanceDAO.getNcListForTraceableConfiguration(indentRecList.getNcList(), req.getBusinessUnit()));
            }
            if(!isNull(indentRecList.getIpList()) && indentRecList.getIpList().size() > 0) {
                response.setIpList(inspectionDAO.getIPInspectList(businessUnits, indentRecList.getIpList()));
            }
            if(!isNull(indentRecList.getRiList()) && indentRecList.getRiList().size() > 0) {
                response.setRiList(riRecordDAO.getSiRecordByRisn(indentRecList.getRiList(), businessUnits));
            }
            if(!isNull(indentRecList.getTiList()) && indentRecList.getTiList().size() > 0) {
                response.setTiList(testInspectListDAO.getTestInspectList(indentRecList.getTiList(), businessUnits));
            }
            GWorkOrders workOrder = workOrderDAO.getGWorkOrder(upperLevel.getWorkOrder(), upperLevel.getBusinessUnit());
            if(workOrder != null) {
                response.setRouterList(workOrderDAO.getWorkOrderOperationsList(upperLevel.getWorkOrder(), upperLevel.getBusinessUnit(), businessUnits, ((workOrder.getAuditTrailRevision() != null) ? workOrder.getAuditTrailRevision() : 0L), true));
            }
            response.setSerialRelation(gSerialAssignDAO.getGSerialAssignRecord(upperLevel.getUlSerialNumber(), upperLevel.getUlPartNumber(), upperLevel.getBusinessUnit()));
        }

        return response;
    }

    public TraceableIndenturedListRec getTraceableIndenturedRec(SnUpperLevel req) throws IllegalAccessException, InvocationTargetException {
        TraceableIndenturedListRec response = new TraceableIndenturedListRec();

        List<Long> nc = new ArrayList<>();
        List<Long> ip = new ArrayList<>();
        List<Long> ri = new ArrayList<>();
        List<Long> ti = new ArrayList<>();

        SnSetupDTO snSetup = null;
        List<String> businessUnits = null;
        GBusinessUnit buObject = new GBusinessUnit();
        if(!isNullorEmpty(req.getBusinessUnit())) {
            businessUnits = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
            buObject = businessUnitDAO.getGBusinessUnit(req.getBusinessUnit());
            snSetup = snSetupDAO.getSnSetup(req.getBusinessUnit());
        }

        List<LowerLevelResponseDTO> lowerList = itemDAO.getSnLowerLevel(req.getBusinessUnit(), req.getUlsn(), req.getUlRev(), businessUnits, null);
        for(LowerLevelResponseDTO lowerList1 : lowerList) {
            boolean isTraceabilityAvailable = StringUtils.isNotEmpty(lowerList1.getLlSerialNumber()) || StringUtils.isNotEmpty(lowerList1.getLotCode()) || StringUtils.isNotEmpty(lowerList1.getHeatCode())
                    || StringUtils.isNotEmpty(lowerList1.getDateCode()) || StringUtils.isNotEmpty(lowerList1.getWorkOrder());
            if(isTraceabilityAvailable) {
                List<Long> ncList = itemDAO.getNc(lowerList1.getLlPartNumber(), lowerList1.getLlSerialNumber(), lowerList1.getLotCode(), lowerList1.getHeatCode(), lowerList1.getDateCode(), lowerList1.getBusinessUnit(), lowerList1.getWorkOrder());
                nc.addAll(ncList);
                List<Long> ipList = itemDAO.getIp(lowerList1.getLlPartNumber(), lowerList1.getLlSerialNumber(), lowerList1.getLotCode(), lowerList1.getHeatCode(), lowerList1.getDateCode(), lowerList1.getBusinessUnit(), lowerList1.getWorkOrder());
                ip.addAll(ipList);
                List<Long> tiList = itemDAO.getTiAllowingOpCodeMethodSOnly(lowerList1.getLlPartNumber(), lowerList1.getLlSerialNumber(), lowerList1.getLotCode(), lowerList1.getHeatCode(), lowerList1.getDateCode(), lowerList1.getBusinessUnit(), lowerList1.getWorkOrder());
                ti.addAll(tiList);
            }
            if(isTraceabilityAvailable || StringUtils.isNotEmpty(lowerList1.getReceiverNumber())) {
                List<Long> riList = itemDAO.getRi(lowerList1.getLlPartNumber(), lowerList1.getLlSerialNumber(), lowerList1.getLotCode(), lowerList1.getHeatCode(), lowerList1.getDateCode(), lowerList1.getBusinessUnit(), buObject, lowerList1.getWorkOrder(), lowerList1.getReceiverNumber());
                ri.addAll(riList);
            }

            SnUpperLevel upperLevel = itemDAO.getSnUpperLevelTraceableConfiguration(lowerList1, isNull(snSetup) ? "N/A" : snSetup.getSubstWorkOrder());
            if(upperLevel != null) {
                TraceableIndenturedListRec temp = new TraceableIndenturedListRec();
                temp = getTraceableIndenturedRec(upperLevel);
                List<Long> ncTemp = temp.getNcList();
                if(ncTemp != null) {
                    nc.addAll(ncTemp);
                }
                List<Long> ipTemp = temp.getIpList();
                if(ipTemp != null) {
                    ip.addAll(ipTemp);
                }
                List<Long> riTemp = temp.getRiList();
                if(riTemp != null) {
                    ri.addAll(riTemp);
                }
                List<Long> tiTemp = temp.getTiList();
                if(tiTemp != null) {
                    ti.addAll(tiTemp);
                }
            }
        }

        boolean isTraceabiltyAvailable = StringUtils.isNotEmpty(req.getUlSerialNumber()) || StringUtils.isNotEmpty(req.getUlLotCode()) || StringUtils.isNotEmpty(req.getUlHeatCode()) || StringUtils.isNotEmpty(req.getUlDateCode());
        if( isTraceabiltyAvailable) {
            List<Long> ncList = itemDAO.getNc(req.getUlPartNumber(), req.getUlSerialNumber(), req.getUlLotCode(), req.getUlHeatCode(), req.getUlDateCode(), req.getBusinessUnit(), req.getWorkOrder());
            nc.addAll(ncList);
            List<Long> ipList = itemDAO.getIp(req.getUlPartNumber(), req.getUlSerialNumber(), req.getUlLotCode(), req.getUlHeatCode(), req.getUlDateCode(), req.getBusinessUnit(), req.getWorkOrder());
            ip.addAll(ipList);
            List<Long> tiList = itemDAO.getTiAllowingOpCodeMethodSOnly(req.getUlPartNumber(), req.getUlSerialNumber(), req.getUlLotCode(), req.getUlHeatCode(), req.getUlDateCode(), req.getBusinessUnit(), req.getWorkOrder());
            ti.addAll(tiList);

            response.setNcList(nc.stream().distinct().collect(Collectors.toList()));
            response.setIpList(ip.stream().distinct().collect(Collectors.toList()));
            response.setTiList(ti.stream().distinct().collect(Collectors.toList()));
        }
        if(isTraceabiltyAvailable || StringUtils.isNotEmpty(req.getUlReceiverNumber())) {
            List<Long> riList = itemDAO.getRi(req.getUlPartNumber(), req.getUlSerialNumber(), req.getUlLotCode(), req.getUlHeatCode(), req.getUlDateCode(), req.getBusinessUnit(), buObject, req.getWorkOrder(), req.getUlReceiverNumber());
            ri.addAll(riList);
            response.setRiList(ri.stream().distinct().collect(Collectors.toList()));
        }

        return response;
    }

    private class TCLowerLevelRecordsDuplicateCheckModel {

        private String llPartNumber;
        private boolean itemMasterParameterForAllowingLowerLevelDuplicateRecords;
        private int maximumNumberOfDuplicateRecordsAllowed;
        private Map<String, Integer> noOfDuplicateULLLRecordsAllowedForSerialPartCombination;

        public TCLowerLevelRecordsDuplicateCheckModel(String partNumber) {
            super();
            this.llPartNumber = partNumber;
            this.maximumNumberOfDuplicateRecordsAllowed = 1;
            this.noOfDuplicateULLLRecordsAllowedForSerialPartCombination = new HashMap<>();
        }

        public String getLlPartNumber() {
            return llPartNumber;
        }

        public void setLlPartNumber(String llPartNumber) {
            this.llPartNumber = llPartNumber;
        }

        public boolean isItemMasterParameterForAllowingLowerLevelDuplicateRecords() {
            return itemMasterParameterForAllowingLowerLevelDuplicateRecords;
        }

        public void setItemMasterParameterForAllowingLowerLevelDuplicateRecords(boolean isItemMasterParameterSetForAllowingLowerLevelDuplicateRecords) {
            this.itemMasterParameterForAllowingLowerLevelDuplicateRecords = isItemMasterParameterSetForAllowingLowerLevelDuplicateRecords;
        }

        public int getMaximumNumberOfDuplicateRecordsAllowed() {
            return maximumNumberOfDuplicateRecordsAllowed;
        }

        public void setMaximumNumberOfDuplicateRecordsAllowed(int maximumNumberOfDuplicateRecordsAllowed) {
            this.maximumNumberOfDuplicateRecordsAllowed = maximumNumberOfDuplicateRecordsAllowed;
        }

        public Map<String, Integer> getNoOfDuplicateULLLRecordsAllowedForSerialPartCombination() {
            return noOfDuplicateULLLRecordsAllowedForSerialPartCombination;
        }

        public void setNoOfDuplicateULLLRecordsAllowedForSerialPartCombination(Map<String, Integer> noOfDuplicateULLLRecordsAllowedForSerialPartCombination) {
            this.noOfDuplicateULLLRecordsAllowedForSerialPartCombination = noOfDuplicateULLLRecordsAllowedForSerialPartCombination;
        }
    }

    public TcConfigListResponseDTO queryTcList(QueryRequestDTO req) throws Throwable {
        TcConfigListResponseDTO response = new TcConfigListResponseDTO();

        QueryOptionsDTO qOptions = queryService.processQuery(req.getQueryType(), req.getConditions());

        List<String> buList = businessUnitService.getBusinessUnitList(userInfo.getBusinessUnit());
        GSetup setup = gSetupDAO.getGSetup(TipUtils.TIPWEB_IDENTIFIER);
        int max = (int) setup.getMaxRecordCount();
        int maxplus = 0;
        if (max > 0) {
            maxplus = max + 1;
        }

        String projectAccessCondition = projectAccess.createProjectSQL("G_WORK_ORDERS.PROJECT", userInfo.getLoginId(), userInfo.getBusinessUnit(), true);

        // no special handling yet.
        List<SnUpperLevelDTO> tcTempList = traceableConfigurationListDAO.queryTraceableConfigurationList(buList.get(0), buList, qOptions, maxplus, projectAccessCondition, req);
        if(tcTempList != null) {
            List<SnUpperLevelDTO> tcList = new ArrayList();
            for(SnUpperLevelDTO traceableConfigurationItem : tcTempList) {
                GItemMasterExt itemMasterExt = itemDAO.getItemMasterExt(traceableConfigurationItem.getUlPartNumber(), traceableConfigurationItem.getBusinessUnit());
                if (itemMasterExt != null) {
                    traceableConfigurationItem.setTraceByInventoryItemNumber(itemMasterExt.getTraceByInventoryItemNumber());
                }
                if(!exportLicenseSvc.exportRestricted(traceableConfigurationItem.getUlPartNumber(), "", true)) {
                    handleSnUpperLevelDTOConfigEffDate(traceableConfigurationItem);
                    tcList.add(traceableConfigurationItem);
                }
            }
            if (!tcList.isEmpty() && max > 0 && tcList.size() > max) {
                response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
                response.setMessage("RESULT_EXCEEDED_MAX_RECORD_COUNT");
                tcList.subList(max, tcList.size()).clear();
            }
            response.setTcList(tcList);
        }

        return response;
    }

    private void handleSnUpperLevelDTOConfigEffDate (SnUpperLevelDTO traceableConfigurationItem) throws Throwable {
        if (!isNull(traceableConfigurationItem.getConfigEffDate()) && utilService.compareWithDefaultDate(traceableConfigurationItem.getConfigEffDate()) < 0) {
                traceableConfigurationItem.setConfigEffDate(null);
        }
    }

    public BaseDTO getValidationResultForUpplerLevel(ConfigHistReportRequestDTO request) throws  Exception{
        List<SnUpperLevel> upperLevelList = itemDAO.getSnUpperLevel(request);
        BaseDTO response = new BaseDTO();
        if(upperLevelList == null || upperLevelList.size() == 0) {
            response.setMessage("UPPER_LEVEL_DATA_NOT_FOUND");
        }
        return response;
    }

    public TcConfigListResponseDTO getTcList(TcListRequestDTO request) throws Exception {
        if(isNull(request)) {
            throw new IllegalArgumentException(objToString(request, TraceableConfigurationListRequestDTO.class));
        }
        String businessUnit = request.getBusinessUnit();
        List<String> businessUnits = null;
        if(!isNullorEmpty(businessUnit)) {
            businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        }

        TcConfigListResponseDTO response = new TcConfigListResponseDTO();

        List<SnUpperLevelDTO> tcTempList = traceableConfigurationListDAO.getTraceableConfigurationList(businessUnit, businessUnits, request.getWorkOrder());
        if(tcTempList != null) {
            List<SnUpperLevelDTO> tcList = new ArrayList();
            for(SnUpperLevelDTO traceableConfigurationItem : tcTempList) {
                GItemMasterExt itemMasterExt = itemDAO.getItemMasterExt(traceableConfigurationItem.getUlPartNumber(), traceableConfigurationItem.getBusinessUnit());
                if (itemMasterExt != null) {
                    traceableConfigurationItem.setTraceByInventoryItemNumber(itemMasterExt.getTraceByInventoryItemNumber());
                }
                if((!exportLicenseSvc.exportRestricted(traceableConfigurationItem.getUlPartNumber(), "", true))) {
                    tcList.add(traceableConfigurationItem);
                }
            }

            response.setTcList(tcList);

            if(response.getTcList() == null || response.getTcList().size() == 0) {
                GItemMaster itemMaster = itemDAO.getItemMasterWithMatchingWorkOrder(request.getWorkOrder(), businessUnits);
                if(!isNull(itemMaster)) {
                    if("T".equals(itemMaster.getConfigurationRequired())) {
                        response.setMessage("TRACEABLE_CONFIGURATION_IS_REQUIRED_NONE_EXIST_FOR_WO");
                    } else {
                        response.setMessage("TRACEABLE_CONFIGURATION_IS_NOT_REQUIRED_NONE_EXIST_FOR_WO");
                    }
                }
            }
        }
        return response;
    }

    public TcGetResponseDTO getTraceableLowerAudit(TcGetLowerAuditRequestDTO req) throws Exception {
        TcGetResponseDTO response = new TcGetResponseDTO();
        String busUnit = req.getBusinessUnit();
        List<String> buList = businessUnitService.getBusinessUnitList(busUnit);

        List<LowerLevelResponseDTO> lowerLevelConfiguration = itemDAO.getSnLowerAudit(busUnit, req.getUlsn(), req.getPartNumber(), buList);
        response.setLowerConfigurationList(lowerLevelConfiguration);

        return response;
    }

    private void processPickList(List<GWorkOrdersPickList> pickList, List<String> serialList, List<String> lotList, List<String> dateList, List<String> heatList) {
        Set<String> serialSet = new HashSet<>();
        Set<String> lotSet = new HashSet<>();
        Set<String> dateSet = new HashSet<>();
        Set<String> heatSet = new HashSet<>();
        for(GWorkOrdersPickList pick : pickList) {
            if(StringUtils.isNotEmpty(pick.getSerialNumber())) {
                serialSet.add(pick.getSerialNumber());
            }
            if(StringUtils.isNotEmpty(pick.getBatchLotCode())) {
                lotSet.add(pick.getBatchLotCode());
            }
            if(StringUtils.isNotEmpty(pick.getDateCode())) {
                dateSet.add(pick.getDateCode());
            }
            if(StringUtils.isNotEmpty(pick.getHeatCode())) {
                heatSet.add(pick.getHeatCode());
            }
        }
        if(serialSet.size() > 0) {
            serialList.addAll(serialSet);
            Collections.sort(serialList);
        }
        if(lotSet.size() > 0) {
            lotList.addAll(lotSet);
            Collections.sort(lotList);
        }
        if(dateSet.size() > 0) {
            dateList.addAll(dateSet);
            Collections.sort(dateList);
        }
        if(heatSet.size() > 0) {
            heatList.addAll(heatSet);
            Collections.sort(heatList);
        }
    }

    public TcGetResponseDTO getTraceableConfiguration(TcGetRequestDTO requestDTO) throws Exception {

        TcGetResponseDTO response = new TcGetResponseDTO();
        String busUnit = requestDTO.getBusinessUnit();
        if(StringUtils.isEmpty(busUnit)) {
            busUnit = userInfo.getBusinessUnit();
        }
        List<String> businessUnits = null;
        businessUnits = businessUnitService.getBusinessUnitList(busUnit);
        GBusinessUnit gbu = businessUnitDAO.getGBusinessUnit(busUnit);
        SnUpperLevelDTO snUpperLevelDto = null;

        if(requestDTO.getPartNumber() != null && requestDTO.getSerialNumber() != null) {
            snUpperLevelDto = traceableConfigurationListDAO.getTraceableConfigurationBySerialNumberAndPartNumber(requestDTO.getSerialNumber(), requestDTO.getPartNumber(), requestDTO.getBusinessUnit(), businessUnits, null);
        } else if(requestDTO.getUlsn() != 0) {
            snUpperLevelDto = traceableConfigurationListDAO.getTraceableConfigurationByUlsn(requestDTO.getUlsn(), requestDTO.getBusinessUnit(), businessUnits, null);
        }

        if(snUpperLevelDto == null) {
            response.setMessage("INVALID_UPPER_LEVEL_CONFIG");
        } else {
            if(snUpperLevelDto.getUlConfigMtsn() == null) {
                snUpperLevelDto.setUlConfigMtsn(0L);
            }
            List<LowerLevelResponseDTO> lowerLevelConfiguration = getLowerLevelConfiguration(snUpperLevelDto, businessUnits, gbu);
            response.setSnUpperLevel(snUpperLevelDto);
            response.setLowerConfigurationList(lowerLevelConfiguration);
        }

        return response;
    }

    public TcFilterResponseDTO filterTraceableConfiguration(TcFilterRequestDTO requestDTO) throws Exception {

        TcFilterResponseDTO response = new TcFilterResponseDTO();
        String busUnit = requestDTO.getBusinessUnit();
        if(StringUtils.isEmpty(busUnit)) {
            busUnit = userInfo.getBusinessUnit();
        }
        List<String> businessUnits = null;
        businessUnits = businessUnitService.getBusinessUnitList(busUnit);
        GBusinessUnit gbu = businessUnitDAO.getGBusinessUnit(busUnit);
        List<TcFilterItemResponseDTO> itemList = new ArrayList<>();

        List<SnUpperLevelDTO> snUpperLevelDtos = traceableConfigurationListDAO.filterTraceableConfigurations(
                requestDTO.getBusinessUnit(),
                requestDTO.getUlLotCode(),
                requestDTO.getUlSerialNumber(),
                requestDTO.getUlHeatCode(),
                requestDTO.getUlDateCode(),
                requestDTO.getWorkOrder(),
                requestDTO.getUlReceiverNumber(),
                requestDTO.getUlTraceCode(),
                requestDTO.getUlPartNumber(),
                businessUnits);
        SnSetupDTO snSetup = snSetupDAO.getSnSetup(requestDTO.getBusinessUnit());
        if(snUpperLevelDtos != null ) {
            snUpperLevelDtos = snUpperLevelDtos
                    .stream()
                    .filter(upperLevel -> ((!"T".equals(upperLevel.getIsConfigComplete()) || !requestDTO.isExcludeCompletedConfigurations())
                            && !(snSetup.getDfltScrapOpCode().equals(upperLevel.getUlOperation()))))
                    .collect(Collectors.toList());
        }

        for(SnUpperLevelDTO snUpperLevelDto : snUpperLevelDtos) {
            if(snUpperLevelDto.getUlConfigMtsn() == null) {
                snUpperLevelDto.setUlConfigMtsn(0L);
            }
            List<LowerLevelResponseDTO> lowerLevelConfiguration = new ArrayList<>();
            if("T".equals(gbu.getUsePickListCreateConfig())) {
                List<LowerLevelResponseWithPickListDTO> lowerLevelResponseWithPickListDTOS = itemDAO.getSnLowerLevelWithPickListItems(snUpperLevelDto.getBusinessUnit(),
                        snUpperLevelDto.getUlsn(), snUpperLevelDto.getUlRev(), businessUnits, requestDTO.getStepOrder());
                lowerLevelConfiguration = prepareLowerLevelListWithPickListItems(lowerLevelResponseWithPickListDTOS);
            } else {
                lowerLevelConfiguration = itemDAO.getSnLowerLevel(snUpperLevelDto.getBusinessUnit(),
                        snUpperLevelDto.getUlsn(), snUpperLevelDto.getUlRev(), businessUnits, requestDTO.getStepOrder());
            }
            if("T".equals(gbu.getUsePickListCreateConfig())) {
                for(LowerLevelResponseDTO llConf : lowerLevelConfiguration) {
                    String workOrder = llConf.getWorkOrder();
                    if(StringUtils.isEmpty(workOrder)) {
                        workOrder = snUpperLevelDto.getWorkOrder();
                    }
                    if(StringUtils.isNotEmpty(workOrder)
                            && StringUtils.isNotEmpty(llConf.getLlPartNumber())
                            && StringUtils.isNotEmpty(llConf.getLlComponentBomConfigId())) {
                        logger.debug("workOrder: " + workOrder);
                        List<GWorkOrdersPickList> pickList = itemDAO.getPickListValues(workOrder, llConf.getLlPartNumber(), llConf.getLlComponentBomConfigId(), businessUnits);
                        if(pickList == null || pickList.isEmpty()) {
                            continue;
                        }

                        List<String> serialList = new ArrayList<>();
                        List<String> lotList = new ArrayList<>();
                        List<String> dateList = new ArrayList<>();
                        List<String> heatList = new ArrayList<>();

                        processPickList(pickList, serialList, lotList, dateList, heatList);

                        llConf.setSerialNumList(serialList);
                        llConf.setLotCodeList(lotList);
                        llConf.setDateCodeList(dateList);
                        llConf.setHeatCodeList(heatList);

                    }
                }
            }
            TcFilterItemResponseDTO item = new TcFilterItemResponseDTO();
            item.setSnUpperLevel(snUpperLevelDto);

            if (requestDTO.getLowerLevelElementIdList() != null) {
                customDataCaptureService.setCustomElementDataInLowerLevelList(
                        snUpperLevelDto.getUlsn(),
                        snUpperLevelDto.getUlRev(),
                        snUpperLevelDto.getBusinessUnit(),
                        requestDTO.getLowerLevelElementIdList(),
                        lowerLevelConfiguration
                );
            }

            item.setLowerConfigurationList(lowerLevelConfiguration);
            itemList.add(item);
        }

        response.setItemList(itemList);

        return response;
    }

    private List<LowerLevelResponseDTO> getLowerLevelConfiguration(SnUpperLevelDTO snUpperLevelDto, List<String> businessUnits, GBusinessUnit gbu) {
        List<LowerLevelResponseDTO> lowerLevelConfiguration = itemDAO.getSnLowerLevel(snUpperLevelDto.getBusinessUnit(), snUpperLevelDto.getUlsn(), snUpperLevelDto.getUlRev(), businessUnits, null);
        if("T".equals(gbu.getUsePickListCreateConfig())) {
            for(LowerLevelResponseDTO llConf : lowerLevelConfiguration) {
                String workOrder = llConf.getWorkOrder();
                if(StringUtils.isEmpty(workOrder)) {
                    workOrder = snUpperLevelDto.getWorkOrder();
                }
                if(StringUtils.isNotEmpty(workOrder)
                        && StringUtils.isNotEmpty(llConf.getLlPartNumber())
                        && StringUtils.isNotEmpty(llConf.getLlComponentBomConfigId())) {
                    logger.debug("workOrder: " + workOrder);
                    List<GWorkOrdersPickList> pickList = itemDAO.getPickListValues(workOrder, llConf.getLlPartNumber(), llConf.getLlComponentBomConfigId(), businessUnits);
                    if(pickList == null || pickList.isEmpty()) {
                        continue;
                    }

                    List<String> serialList = new ArrayList<>();
                    List<String> lotList = new ArrayList<>();
                    List<String> dateList = new ArrayList<>();
                    List<String> heatList = new ArrayList<>();

                    processPickList(pickList, serialList, lotList, dateList, heatList);

                    llConf.setSerialNumList(serialList);
                    llConf.setLotCodeList(lotList);
                    llConf.setDateCodeList(dateList);
                    llConf.setHeatCodeList(heatList);

                }
            }
        }
        return lowerLevelConfiguration;
    }

    public TcCheckUlValidationResponseDTO checkUlValidation(TcCheckUlValidationRequestDTO req) throws Exception{
        TcCheckUlValidationResponseDTO response = new TcCheckUlValidationResponseDTO();
        List<String> records = new ArrayList<>();
        Boolean lowerLevelCompleted = true;

        List<String> businessUnits = null;
        if(!isNullorEmpty(req.getBusinessUnit())) {
            businessUnits = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        }
        SnUpperLevel upperRec = itemDAO.getSnUpperLevel(req.getBusinessUnit(), req.getUlsn());
        if (upperRec == null) {
            throw new Exception(PropertyUtil.getString("RECORD_ALREADY_UPDATED"));
        }
        List<LowerLevelResponseDTO> lowerList = itemDAO.getSnLowerLevel(upperRec.getBusinessUnit(), upperRec.getUlsn(), upperRec.getUlRev(), businessUnits, null);
        setAlterOperationFlag(lowerList, upperRec.getWorkOrder(), upperRec.getBusinessUnit());
        //checking lower level upperlevel and if config is complete
        for(LowerLevelResponseDTO lowerList1 : lowerList) {
            if("Bulk".equals(lowerList1.getLlSupplyType())) {
                continue;
            }
            if(lowerList1.isAlterOperation()){
                continue;
            }
            boolean isSerialized = isNull(lowerList1.getLlSerialNumber()) ? false : true;
            SnUpperLevel upperLevel = itemDAO.getSnUpperLevel(lowerList1.getBusinessUnit(), lowerList1.getLlPartNumber(),
                        lowerList1.getLlSerialNumber(), lowerList1.getTraceBySerialNumber(), lowerList1.getWorkOrder(),
                        null, isSerialized, lowerList1.getLotCode(), lowerList1.getInventoryItemNumber());
            if(upperLevel != null && upperLevel.getIsConfigComplete().equals("F")) {
                lowerLevelCompleted = false;
                records.add(upperLevel.getUlPartNumber());
            }
        }

        response.setLowerLevelCompleted(lowerLevelCompleted);
        response.setRecords(records);
        return response;
    }

    public TcGetResponseDTO traceableConfigurationComplete(traceableConfigurationCompleteRequestDTO req) throws Exception {

        Date now = dateUtils.getCurrentUTCDate();

        SnUpperLevel upperLevel = req.getSnUpperLevel();
        String busUnit = req.getBusinessUnit();
        if(StringUtils.isEmpty(busUnit)) {
            busUnit = userInfo.getBusinessUnit();
        }
        List<String> businessUnits = null;
        businessUnits = businessUnitService.getBusinessUnitList(busUnit);

        //set old UL to inactive
        SnUpperLevelDTO orgUpperLevelDTO = traceableConfigurationListDAO.getTraceableConfigurationByUlsn(upperLevel.getUlsn(), upperLevel.getBusinessUnit(), businessUnits, null);
        SnUpperLevel orgUpperLevel = new SnUpperLevel();
        BeanUtils.copyProperties(orgUpperLevel, orgUpperLevelDTO);
        orgUpperLevel.setRStatus("I");
        itemDAO.updateSnUpperLevel(orgUpperLevel);

        //insert new UL
        upperLevel.setDateModified(now);
        upperLevel.setUlRev(upperLevel.getUlRev().add(BigDecimal.ONE));
        upperLevel.setIsConfigComplete("T");
        itemDAO.insertSnUpperLevel(upperLevel);

        // Upper Level Data Segments
        List<TraceableCustomData> upperLevelCustomData = customElementDAO.getTraceableConfigCustomData(
                orgUpperLevelDTO.getUlsn(),
                orgUpperLevelDTO.getUlRev(),
                orgUpperLevelDTO.getBusinessUnit(),
                null,
                true
        );
        for (TraceableCustomData customData : upperLevelCustomData) {
            customData.setTraceableCustomDataPk(0);
            customData.setUlRev(upperLevel.getUlRev());
            customElementDAO.saveOrUpdate(customData);
        }

        //insert new llRecords
        List<LowerLevelResponseDTO> lowerLevelDTO = itemDAO.getSnLowerLevel(orgUpperLevel.getBusinessUnit(), orgUpperLevel.getUlsn(), orgUpperLevel.getUlRev(), businessUnits, null);
        for(LowerLevelResponseDTO lowerLevel1 : lowerLevelDTO) {
            long llsn = traceableConfigurationListDAO.getLlsn(lowerLevel1.getBusinessUnit());
            SnLowerLevel lowerRecord = new SnLowerLevel();
            SnLowerLevelExt lowerRecordExt = new SnLowerLevelExt();
            BeanUtils.copyProperties(lowerRecord, lowerLevel1);
            BeanUtils.copyProperties(lowerRecordExt, lowerLevel1);
            lowerRecord.setLlsn(llsn);
            lowerRecord.setSnLowerLevelExt(lowerRecordExt);
            lowerRecordExt.setSnLowerLevel(lowerRecord);
            lowerRecord.setUlRev(upperLevel.getUlRev());
            lowerRecord.setSnLowerLevelPk(0);
            lowerRecordExt.setSnLowerLevelPk(0);
            traceableConfigurationListDAO.saveOrUpdateSnLowerLevel(lowerRecord);

            lowerRecord = traceableConfigurationListDAO.getSnLowerLevel(lowerLevel1.getBusinessUnit(), llsn);

            if(traceableConfigurationListService.isMaterialAllocationNeededToAdd(lowerRecord)) {
                String allocationStatus = "";
                ImMaterialAllocation imMaterialAllocation = tcmInventoryDAO.getMaterialAllocationByLowerLevelPk(lowerLevel1.getSnLowerLevelPk());
                if(imMaterialAllocation != null && !isNullorEmpty(imMaterialAllocation.getAllocationStatus())) {
                    allocationStatus = imMaterialAllocation.getAllocationStatus();
                }
                traceableConfigurationListService.saveMaterialAllocationForLowerLevel(new ArrayList<>(), lowerRecord,
                        upperLevel.getWorkOrder(), allocationStatus,
                        lowerLevel1.getBusinessUnit(), dateUtils.getCurrentUTCDate(), businessUnitService.getBusinessUnitList(lowerLevel1.getBusinessUnit()),
                        false,
                        (imMaterialAllocation != null && imMaterialAllocation.getTransactionSn() != 0) ? imMaterialAllocation.getTransactionSn() : null,
                        null,0, null, null);
            }

            // Lower Level Data Segments
            List<TraceableCustomData> lowerLevelCustomData = customElementDAO.getTraceableConfigCustomData(
                    lowerLevel1.getLlUlsn(),
                    lowerLevel1.getUlRev(),
                    lowerLevel1.getBusinessUnit(),
                    null,
                    false
            );
            for (TraceableCustomData customData : lowerLevelCustomData) {
                customData.setTraceableCustomDataPk(0);
                customData.setLlsn(lowerRecord.getLlsn());
                customData.setUlRev(lowerRecord.getUlRev());
                customElementDAO.saveOrUpdate(customData);
            }
        }

        //return new tc
        TcGetRequestDTO getReq = new TcGetRequestDTO();
        getReq.setUlsn(upperLevel.getUlsn());
        getReq.setSerialNumber(upperLevel.getUlSerialNumber());
        getReq.setPartNumber(upperLevel.getUlPartNumber());
        getReq.setBusinessUnit(upperLevel.getBusinessUnit());
        TcGetResponseDTO response = getTraceableConfiguration(getReq);

        return response;
    }

    public SnBOMResponseListDTO getAllLowerLevelSnBOM(SnBomLowerRequestDTO req) {
        SnBOMResponseListDTO response = new SnBOMResponseListDTO();
        SnBOMResponse snUpperBomRecord = new SnBOMResponse();
        List<SnBOMResponse> lowerLevelList = new ArrayList<>();
        SnBomUpper snBomUpper = itemDAO.getUpperBomRecord(req.getBusinessUnit(), req.getUlsn(), req.getUlPartNumber(), req.getUlRev());
        if(!isNull(snBomUpper)) {
            snUpperBomRecord.setPartNumber(snBomUpper.getUlPartNumber());
            snUpperBomRecord.setPartDesc(snBomUpper.getPartDesc());
            snUpperBomRecord.setBusinessUnit(snBomUpper.getBusinessUnit());
            this.getAllLowerPartNumber(snBomUpper, lowerLevelList);
        }
        response.setSnUpperBomRecord(snUpperBomRecord);
        response.setSnLowerBomList(lowerLevelList);
        return response;
    }

    private void getAllLowerPartNumber(SnBomUpper snUpperBom, List<SnBOMResponse> response) {

        if(!isNull(snUpperBom)) {
            List<SnBomLower> snBOmLowerlist = itemDAO.getLowerBomRecords(snUpperBom.getBusinessUnit(), snUpperBom.getUlsn(), snUpperBom.getUlRev());
            for(SnBomLower snBomLower : snBOmLowerlist) {
                SnBOMResponse snBOMRecord = new SnBOMResponse();
                snBOMRecord.setPartNumber(snBomLower.getLlPartNumber());
                snBOMRecord.setPartDesc(snBomLower.getPartDesc());
                snBOMRecord.setBusinessUnit(snBomLower.getBusinessUnit());
                response.add(snBOMRecord);
                SnBomUpper snBomUpper = itemDAO.getUpperBomRecord(snBomLower.getBusinessUnit(), snBomLower.getLlUlsn(), snBomLower.getLlPartNumber(), snBomLower.getUlRev());
                if(!isNull(snBomUpper)) {
                    this.getAllLowerPartNumber(snBomUpper, response);
                }
            }
        }

    }

    public TcBOMUpperResponseDTO getTraceableBOMUpperList(TcBOMUpperQueryRequestDTO req) {
        TcBOMUpperResponseDTO response = new TcBOMUpperResponseDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        int max = 0;
        int maxplus = 0;
        if (req.isAllowMaxRecordsLimit()) {
            GSetup setup = gSetupDAO.getGSetup(TipUtils.TIPWEB_IDENTIFIER);
            max = (int) setup.getMaxRecordCount();
            if (max > 0) {
                maxplus = max + 1;
            }
        }
        List<SnBomUpper> snBomUpperList = itemDAO.getBOMUpperLevelQueryList(req, businessUnits, maxplus);
        if (req.isAllowMaxRecordsLimit() && snBomUpperList != null && max > 0 && snBomUpperList.size() > max) {
            response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
            response.setMessage("RESULT_EXCEEDED_MAX_RECORD_COUNT");
            snBomUpperList.subList(max, snBomUpperList.size()).clear();
        }
        response.setSnBOMUpperList(snBomUpperList);
        return response;
    }

    public TcBOMResponseDTO getTraceableBOM(TcBOMRequestDTO req) throws Exception {
        TcBOMResponseDTO response = new TcBOMResponseDTO();
        try {
            List<String> businessUnits = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
            SnBomUpper upper = itemDAO.getBomUpper(req, businessUnits);
            if (upper != null) {
                GItemMaster upperItem = itemDAO.getItemMaster(upper.getUlPartNumber(), businessUnits);
                if (!isNull(upperItem)) {
                    upper.setPartDesc(upperItem.getPartDesc());
                    upper.setExternallyManaged(upperItem.getExternallyManaged());
                    upper.setPartCriticalityCode(upperItem.getPartCriticalityCode());
                    upper.setItemMasterRStatus(upperItem.getRStatus());
                } else {
                    String rStatus = "I";
                    upper.setItemMasterRStatus(rStatus);
                }
                response.setUpperLevel(upper);
                List<SnBomLower> lower = itemDAO.getBomLower(upper.getUlsn(), upper.getUlRev(), upper.getBusinessUnit());
                for (SnBomLower temp : lower) {
                    GItemMaster item = itemDAO.getItemMaster(temp.getLlPartNumber(), businessUnits);
                    if (item != null) {
                        temp.setPartDesc(item.getPartDesc());
                        temp.setExternallyManaged(item.getExternallyManaged());
                        temp.setPartCriticalityCode(item.getPartCriticalityCode());
                    }

                    if (temp.getSnBomLowerExt() != null) {
                        String[] excludedProperties = {"snBomLowerPk"};
                        copyProperties(temp.getSnBomLowerExt(), temp, excludedProperties);
                    } else {
                        temp.setTraceByInventoryItemNumber("F");
                    }

                    response.addLowerLevels(temp);
                }
            }
        } catch (org.hibernate.NonUniqueResultException ohn) {
            response.setMessage(PropertyUtil.getString("SN_UPPER_BOM_EXISTS"));
        }
        return response;
    }

    public TcBOMResponseDTO updateTraceableBOM(TcBOMUpdateRequestDTO req) throws SQLException, Exception {
        TcBOMResponseDTO response = new TcBOMResponseDTO();
        List<String> buList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        SnSetupDTO snSetup = snSetUpDAO.getSnSetup(req.getBusinessUnit());

        for (SnBomLower temp : req.getLowerList()) {
            if (isNull(temp.getTraceByInventoryItemNumber())) {
                temp.setTraceByInventoryItemNumber("F");
            }
        }

        if(req.isIsNew()) {
            //set defaults
            defaultTcBomCreate(req, snSetup);

            //Validate Traceable Configuration
            boolean isValid = validateTcBomCreate(req, response, snSetup, buList);
            if(!isValid) {
                return response;
            }

            if(req.getCopyUlsn() != null) {
                if (!req.isFromWo()) {
                    boolean checkConfigRequired = checkTcItemConfigurationRequired(req, response, buList);
                    if(!checkConfigRequired) {
                        return response;
                    }
                }

                TcBOMRequestDTO currentBomReq = buildTcBOMRequestDTO(req.getOrignalRecord());
                currentBomReq.setUlsn(req.getCopyUlsn());
                currentBomReq.setBusinessUnit(req.getBusinessUnit());
                TcBOMResponseDTO currentBom = getTraceableBOM(currentBomReq);
                SnBomUpper bomUpperLevel = currentBom.getUpperLevel();
                //copy defaults over
                BeanUtils.copyProperties(bomUpperLevel, req.getUpper());
                if(req.isUlMemoTextEdited()) {
                    bomUpperLevel.setUlBomMtsn(memoService.saveMemoHtml("SN", req.getBusinessUnit(), req.getUlMemoText(), 0L));
                }

                //reset ulRev
                bomUpperLevel.setUlRev(BigDecimal.ONE);

                //set lower level
                List<SnBomLower> bomLowerList = new ArrayList<>();
                for(SnBomLower temp : currentBom.getLowerLevels()) {
                    temp.setUlRev(bomUpperLevel.getUlRev());
                    bomLowerList.add(temp);
                }

                boolean lowerValid = validateTcBomLower(bomLowerList, snSetup, buList);
                if(!lowerValid && !req.isFromWo()) {
                    response.setMessage("INVALID_PART_NUMBER");
                    return response;
                }
                if(bomLowerList.stream().anyMatch(bom -> isNullorEmpty(bom.getLlPartNumber()))) {
                    response.setMessage("PARTNUM_REQUIRED");
                    return response;
                }
                //save
                req.getUpper().setUlsn(itemDAO.updateTraceableBom(bomUpperLevel, bomLowerList, null));

            } else {
                List<SnBomLower> bomLowerList = new ArrayList<>();
                for(SnBomLower temp : req.getLowerList()) {
                    temp.setUlRev(BigDecimal.ONE);
                    bomLowerList.add(temp);
                }

                boolean lowerValid = validateTcBomLower(bomLowerList, snSetup, buList);
                if(!lowerValid) {
                    setPartNumberValidationMessage(response, snSetup);
                    return response;
                }
                if(req.isUlMemoTextEdited()) {
                    req.getUpper().setUlBomMtsn(memoService.saveMemoHtml("SN", req.getBusinessUnit(), req.getUlMemoText(), req.getUpper().getUlBomMtsn()));
                }
                req.getUpper().setUlsn(itemDAO.updateTraceableBom(req.getUpper(), bomLowerList, null));
            }

            if(isNullorEmpty(response.getMessage())) {
                TcBOMRequestDTO getRequest = buildTcBOMRequestDTO(req.getUpper());
                getRequest.setBusinessUnit(userInfo.getBusinessUnit());
                response = getTraceableBOM(getRequest);
            }

        } else if(req.isrStatusToggle()) {
            SnBomUpper upper = getSnBomUpperLevel(req, buList);
            if(upper != null && "A".equals(upper.getRStatus())) {
                req.getUpper().setRStatus("I");
            } else {
                req.getUpper().setRStatus("A");
            }
            itemDAO.updateTraceableBom(null, null, req.getUpper());
        } else {

            boolean checkConfigRequired = checkTcItemConfigurationRequired(req, response, buList);
            if(!checkConfigRequired) {
                return response;
            }

            SnBomUpper bomUpperLevel = req.getUpper();
            List<SnBomLower> bomLowerList = req.getLowerList();
            TcBOMRequestDTO upperOldBomReqCheckDTO = buildTcBOMRequestDTO(bomUpperLevel);
            updateTcBomRecord(bomUpperLevel, bomLowerList, req.isModKeyData());
            upperOldBomReqCheckDTO.setBusinessUnit(req.getBusinessUnit());
            //get old record to turn inactive
            SnBomUpper upperOld = itemDAO.getBomUpper(upperOldBomReqCheckDTO);
            if (upperOld != null) {
                upperOld.setRStatus("I");
            }
            if(req.isUlMemoTextEdited()) {
                bomUpperLevel.setUlBomMtsn(memoService.saveMemoHtml("SN", req.getBusinessUnit(), req.getUlMemoText(), bomUpperLevel.getUlBomMtsn()));
            }
            if(req.isModKeyData()) {
                itemDAO.updateTraceableBom(bomUpperLevel, bomLowerList, upperOld);
            } else {
                boolean lowerValid = validateTcBomLower(bomLowerList, snSetup, buList);
                if(!lowerValid) {
                    setPartNumberValidationMessage(response, snSetup);
                    return response;
                }
                //defered updateConfigFromBom
                itemDAO.updateTraceableBom(bomUpperLevel, bomLowerList, upperOld);
            }

            if(isNullorEmpty(response.getMessage())) {
                TcBOMRequestDTO getRequest = buildTcBOMRequestDTO(req.getUpper());
                getRequest.setBusinessUnit(userInfo.getBusinessUnit());
                response = getTraceableBOM(getRequest);
            }
        }
        return response;
    }

    private void setPartNumberValidationMessage(TcBOMResponseDTO response, SnSetupDTO snSetup) {
        if("V".equals(snSetup.getPnValidate())) {
            response.setMessage("INVALID_PART_NUMBER");
        } else {
            response.setMessage("PARTNUM_REQUIRED");
        }
    }

    public TcBOMRequestDTO buildTcBOMRequestDTO(SnBomUpper snBomUpper) throws Exception {
        TcBOMRequestDTO tcBOMRequestDTO =  new TcBOMRequestDTO();
        BeanUtils.copyProperties(tcBOMRequestDTO, snBomUpper);
        return tcBOMRequestDTO;
    }

    public boolean checkTcItemConfigurationRequired(TcBOMUpdateRequestDTO req, TcBOMResponseDTO response, List<String> buList) {
        boolean isSuccessful = true;
        GItemMaster item = itemDAO.getItemMasterAll(req.getUpper().getUlPartNumber(), null, buList);
        if("F".equals(item.getConfigurationRequired()) && req.getLowerList() != null && req.getLowerList().size() > 0) {
            if(!isNullorEmpty(req.getItemConfigRequired()) && "T".equals(req.getItemConfigRequired())) {
                //updateRelation item master
                item.setConfigurationRequired("T");
                item.setDateModified(dateUtils.getCurrentUTCDate());
                item.setWhoModified(userInfo.getLoginId());
                itemDAO.saveOrUpdateItemMasterWithAudit(item, null);
            } else if(!isNullorEmpty(req.getItemConfigRequired()) && "F".equals(req.getItemConfigRequired())) {
                //return no action needed atm
            } else {
                response.setMessage("UPDATE_ITEM_MASTER_CONFIG_REQUIRED");
                isSuccessful = false;
            }

        }
        return isSuccessful;
    }

    private void updateTcBomRecord(SnBomUpper bomUpperLevel, List<SnBomLower> bomLowerList, Boolean modifyKeyData) throws SQLException, InvalidParameterException, IOException {
        bomUpperLevel.setBomRevision(bomUpperLevel.getBomRevision() + 1);
        bomUpperLevel.setDateModified(dateUtils.getCurrentUTCDate());
        bomUpperLevel.setWhoModified(userInfo.getLoginId());
        //insert memo text updateRelation statement
        if(modifyKeyData) {
            bomUpperLevel.setUlRev((bomUpperLevel.getUlRev().add(BigDecimal.ONE)).setScale(0, RoundingMode.FLOOR));
        } else {
            bomUpperLevel.setUlRev((bomUpperLevel.getUlRev().add(new BigDecimal(".001"))).setScale(3, RoundingMode.FLOOR));
        }
        for(int i = 0; i < bomLowerList.size(); i++) {
            bomLowerList.get(i).setUlRev(bomUpperLevel.getUlRev());
            bomLowerList.get(i).setBusinessUnit(userInfo.getBusinessUnit());
            if(bomLowerList.get(i).isMemoTextEdited()) {
                bomLowerList.get(i).setLlCustMtsn(memoService.saveMemoHtml("SN", bomLowerList.get(i).getBusinessUnit(), bomLowerList.get(i).getMemoText(), bomLowerList.get(i).getLlCustMtsn()));
            }
        }

    }

    private boolean validateTcBomCreate(TcBOMUpdateRequestDTO req, TcBOMResponseDTO response, SnSetupDTO snSetup, List<String> buList) {
        boolean isSuccessful = true;
        if("V".equals(snSetup.getPnValidate()) && !isNullorEmpty(req.getUpper().getUlPartNumber())) {
            GItemMaster item = itemDAO.getItemMaster(req.getUpper().getUlPartNumber(), buList);
            if(item == null) {
                response.setMessage("INVALID_PART_NUMBER");
                isSuccessful = false;
            }
        }
        if("V".equals(snSetup.getWoValidate()) && !isNullorEmpty(req.getUpper().getWorkOrder()) && !snSetup.getSubstWorkOrder().equals(req.getUpper().getWorkOrder())) {
            GWorkOrders workOrder = workOrderDAO.getGWorkOrder(req.getUpper().getWorkOrder(), buList);
            if(workOrder == null) {
                response.setMessage("INVALID_WORK_ORDER");
                isSuccessful = false;
            }
        }
        if(isSuccessful) {
            SnBomUpper upper = itemDAO.getsnBomUpperLevel(req.getUpper().getUlPartNumber(), req.getUpper().getWorkOrder(), req.getUpper().getUlPartRev(), buList);
            if(upper != null) {
                response.setMessage("SN_UPPER_BOM_EXISTS");
                isSuccessful = false;
            }
        }
        return isSuccessful;
    }

    private boolean validateTcBomLower(List<SnBomLower> bomLowerList, SnSetupDTO snSetup, List<String> buList) {
        boolean isSuccessful = true;
        for(int i = 0; i < bomLowerList.size(); i++) {
            if(isNullorEmpty(bomLowerList.get(i).getLlPartNumber())) {
                isSuccessful = false;
                break;
            }
            GItemMaster item = itemDAO.getItemMaster(bomLowerList.get(i).getLlPartNumber(), buList);
            GItemMasterExt itemExt = itemDAO.getItemMasterExt(bomLowerList.get(i).getLlPartNumber(), buList);
            //check part number validations
            if("V".equals(snSetup.getPnValidate()) && item == null) {
                isSuccessful = false;
                break;
            }
            if(bomLowerList.get(i).getLlOrder() == null) {
                bomLowerList.get(i).setLlOrder(BigDecimal.ONE);
            }
            if(!isNullorEmpty(bomLowerList.get(i).getBusinessUnit())) {
                bomLowerList.get(i).setBusinessUnit(userInfo.getBusinessUnit());
            }
            if(isNullorEmpty(bomLowerList.get(i).getLlComponentRelease())) {
                bomLowerList.get(i).setLlComponentRelease("F");
            }

            SnBomLowerExt snBomLowerExt = new SnBomLowerExt();
            snBomLowerExt.setSnBomLowerPk(0);
            String traceByInventoryItemNumber = bomLowerList.get(i).getTraceByInventoryItemNumber();
            if ("true".equals(traceByInventoryItemNumber) || "T".equals(traceByInventoryItemNumber)) {
                snBomLowerExt.setTraceByInventoryItemNumber("T");
            } else {
                snBomLowerExt.setTraceByInventoryItemNumber("F");
            }
            snBomLowerExt.setCureStepOrder(bomLowerList.get(i).getCureStepOrder());
            snBomLowerExt.setCureSubStepOrder(bomLowerList.get(i).getCureSubStepOrder());
            snBomLowerExt.setSnBomLower(bomLowerList.get(i));
            bomLowerList.get(i).setSnBomLowerExt(snBomLowerExt);

           //set defaults
            if(item == null){
                bomLowerList.get(i).setTraceBySerialNumber("F");
                bomLowerList.get(i).setTraceByLotCode("F");
                bomLowerList.get(i).setTraceByDateCode("F");
                bomLowerList.get(i).setTraceByReceiverNumber("F");
                bomLowerList.get(i).setTraceByTraceCode("F");
                bomLowerList.get(i).setTraceByShelfLife("F");
                bomLowerList.get(i).setTraceByUid("F");
                bomLowerList.get(i).setTraceByWorkOrder("F");
                bomLowerList.get(i).setTimeControlledItem("F");
                bomLowerList.get(i).setSoftwareType("N");
                bomLowerList.get(i).setSoftwareRequired("F");
                bomLowerList.get(i).setLineReplaceableUnit("F");
                bomLowerList.get(i).setCustomerReportable("F");
                bomLowerList.get(i).setTraceByHeatCode("F");
                bomLowerList.get(i).setItemType("M");

            } else {
                bomLowerList.get(i).setTraceBySerialNumber(item.getTraceBySerialNumber());
                bomLowerList.get(i).setTraceByLotCode(item.getTraceByLotCode());
                bomLowerList.get(i).setTraceByDateCode(item.getTraceByDateCode());
                bomLowerList.get(i).setTraceByReceiverNumber(item.getTraceByReceiverNumber());
                bomLowerList.get(i).setTraceByTraceCode(item.getTraceByTraceCode());
                bomLowerList.get(i).setTraceByShelfLife(item.getTraceByShelfLife());
                bomLowerList.get(i).setTraceByUid(item.getTraceByUid());
                bomLowerList.get(i).setTraceByWorkOrder(item.getTraceByWorkOrder());
                bomLowerList.get(i).setTimeControlledItem(item.getTimeControlledItem());
                bomLowerList.get(i).setSoftwareType(item.getSoftwareType());
                bomLowerList.get(i).setSoftwareRequired(item.getSoftwareRequired());
                bomLowerList.get(i).setLineReplaceableUnit(item.getLineReplaceableUnit());
                bomLowerList.get(i).setCustomerReportable(item.getCustomerReportable());
                bomLowerList.get(i).setTraceByHeatCode(item.getTraceByHeatCode());
                bomLowerList.get(i).setItemType(item.getItemType());
                if(itemExt!= null) {
                    String traceByInvItemNum = itemExt.getTraceByInventoryItemNumber();
                    if ("true".equals(traceByInvItemNum) || "T".equals(traceByInvItemNum)) {
                        bomLowerList.get(i).getSnBomLowerExt().setTraceByInventoryItemNumber("T");
                    } else {
                        bomLowerList.get(i).getSnBomLowerExt().setTraceByInventoryItemNumber("F");
                    }
                }
            }
        }
        return isSuccessful;
    }

    private void defaultTcBomCreate(TcBOMUpdateRequestDTO req, SnSetupDTO snSetup) throws SQLException {
        //set default upper level if left blank
        if(isNullorEmpty(req.getUpper().getWorkOrder())) {
            req.getUpper().setWorkOrder(snSetup.getSubstWorkOrder());
        }
        if(isNullorEmpty(req.getUpper().getUlPartRev())) {
            req.getUpper().setUlPartRev(snSetup.getSubstPartRev());
        }

        req.getUpper().setDateModified(dateUtils.getCurrentUTCDate());
        req.getUpper().setWhoModified(userInfo.getLoginId());
        req.getUpper().setBusinessUnit(userInfo.getBusinessUnit());
        req.getUpper().setRStatus("A");
        req.getUpper().setUlRev(BigDecimal.ONE);
        req.getUpper().setBomRevision(Long.valueOf(1));
        req.getUpper().setUlsn(0);

        if(!isNullorEmpty(req.getUpper().getCustomerReportable()) && req.getCopyUlsn() == null) {
            req.getUpper().setCustomerReportable("F");
        }

        if(!isNullorEmpty(req.getUpper().getLineReplaceableUnit()) && req.getCopyUlsn() == null) {
            req.getUpper().setLineReplaceableUnit("F");
        }

    }

    public TcBOMUpperResponseDTO getTraceableBOMAuditList(TcBOMRequestDTO req) {
        TcBOMUpperResponseDTO response = new TcBOMUpperResponseDTO();
        response.setSnBOMUpperList(itemDAO.getsnBomUpperLevelHist(req.getUlsn(), req.getBusinessUnit()));
        return response;
    }

    public TcCreateResponseDTO createTraceableStandAloneConfiguration(StandaloneTcCreateRequestDTO requestDTO) throws IllegalAccessException, InvocationTargetException, SQLException, Exception {
        TcCreateResponseDTO responseDTO = new TcCreateResponseDTO();
        List<String> buList = businessUnitService.getBusinessUnitList(requestDTO.getBusinessUnit());
        List<String> singleBuList = new ArrayList<String>();
        singleBuList.add(requestDTO.getBusinessUnit());
//        SnPwadmin snPwadmin = securityDAO.getPwadmin(userInfo.getSecurityGroups(), requestDTO.getBusinessUnit(), SnPwadmin.class);
        List<SnBomLower> bomLowerList = new ArrayList<>();
        List<SnBomUpper> bomUpperLevel = null;
        responseDTO.setAskToContinue(false);
        Date now = dateUtils.getCurrentUTCDate();
        SnSetupDTO snSetup = snSetUpDAO.getSnSetup(requestDTO.getBusinessUnit());
        String workOrder = !isNullorEmpty(requestDTO.getWorkOrder()) ? requestDTO.getWorkOrder() : snSetup.getSubstWorkOrder();
        String substPartRev = !isNullorEmpty(snSetup.getSubstPartRev()) ? snSetup.getSubstPartRev() : "N/A";

        requestDTO.setWorkOrder(workOrder);

        //Validate Traceable Configuration
        String errorMessage = validateStandAloneTcCreate(requestDTO, snSetup, buList);
        if(!isNullorEmpty(errorMessage)) {
            responseDTO.setMessage(errorMessage);
            return responseDTO;
        }

        List<SnUpperLevel> snUpperLevelList = new ArrayList<>();
        //AssignedSerialNumberForWorkOrderResponseDTO assignedSerials = new AssignedSerialNumberForWorkOrderResponseDTO();

        if(/* requestDTO.isIsPnSnCombAccepted() || */ requestDTO.isSkipBomUpperLevelValidation()) {
            bomUpperLevel = itemDAO.getBomUpperLevelList(requestDTO.getUlPartNumber(), workOrder, requestDTO.getTraceBomPartRev(), requestDTO.getBusinessUnit());
            if (bomUpperLevel == null || bomUpperLevel.isEmpty()) {
                bomUpperLevel = itemDAO.getBomUpperLevelList(requestDTO.getUlPartNumber(), snSetup.getSubstWorkOrder(), requestDTO.getTraceBomPartRev(), requestDTO.getBusinessUnit());
            }
            if (bomUpperLevel == null || bomUpperLevel.isEmpty()) {
                bomUpperLevel = itemDAO.getBomUpperLevelList(requestDTO.getUlPartNumber(), workOrder, substPartRev, requestDTO.getBusinessUnit());
            }
            if (bomUpperLevel == null || bomUpperLevel.isEmpty()) {
                bomUpperLevel = itemDAO.getBomUpperLevelList(requestDTO.getUlPartNumber(), snSetup.getSubstWorkOrder(), substPartRev, requestDTO.getBusinessUnit());
            }
            // Bug 2664284: when the user picked a specific BOM from the Multiple BOM Part Revisions
            // modal, narrow to that ULSN so the lower-level fetch and SnUpperLevel population use
            // the chosen BOM instead of an arbitrary get(0). If the selected ULSN no longer matches
            // any row (stale selection, BOM removed between modal display and OK), fall back to
            // the unfiltered list rather than creating an empty MBOM.
            if (bomUpperLevel != null && !bomUpperLevel.isEmpty() && requestDTO.getSelectedBomUlsn() > 0) {
                List<SnBomUpper> filteredBomUpperLevel = bomUpperLevel.stream()
                        .filter(b -> b.getUlsn() == requestDTO.getSelectedBomUlsn())
                        .collect(Collectors.toList());
                if (!filteredBomUpperLevel.isEmpty()) {
                    bomUpperLevel = filteredBomUpperLevel;
                }
            }
            if (bomUpperLevel != null && !bomUpperLevel.isEmpty()) {
                bomLowerList = itemDAO.getsnBomLowerList(requestDTO.getBusinessUnit(), bomUpperLevel.get(0).getUlsn(), bomUpperLevel.get(0).getUlRev());
            }
        } else if("T".equals(requestDTO.getUseTraceBom())) {
            if ("T".equals(snSetup.getUseAllRevsWhenUsingBom()) /* && !"N".equals(snSetup.getRevFromBomRecv() */) {
                bomUpperLevel = itemDAO.getBomUpperLevelList(requestDTO.getUlPartNumber(), workOrder, null, requestDTO.getBusinessUnit());
                if (bomUpperLevel == null || bomUpperLevel.isEmpty()) {
                    bomUpperLevel = itemDAO.getBomUpperLevelList(requestDTO.getUlPartNumber(), snSetup.getSubstWorkOrder(), requestDTO.getBusinessUnit());
                }
                if (bomUpperLevel.size() == 1) {
                    responseDTO.setUlPartRev(bomUpperLevel.get(0).getUlPartRev());
                    responseDTO.setMessage("SINGLE_TC_BOM_FOUND");
                    return responseDTO;
                } else if (bomUpperLevel.size() > 1) {
                    responseDTO.setSnBomUpperList(bomUpperLevel);
                    responseDTO.setMessage("MULTIPLE_TRACEABLE_BOM_EXIST");
                    return responseDTO;
                } else {
                    responseDTO.setMessage("NO_TC_BOM_FOUND");
                    responseDTO.setUlPartRev(requestDTO.getUlPartRevision());
                    return responseDTO;
                }
            } else if(isNullorEmpty(requestDTO.getTraceBomPartRev()) || substPartRev.equals(requestDTO.getTraceBomPartRev())) {
                bomUpperLevel = itemDAO.getBomUpperLevelList(requestDTO.getUlPartNumber(), workOrder, requestDTO.getBusinessUnit());
                if (bomUpperLevel == null || bomUpperLevel.isEmpty()) {
                    bomUpperLevel = itemDAO.getBomUpperLevelList(requestDTO.getUlPartNumber(), snSetup.getSubstWorkOrder(), requestDTO.getBusinessUnit());
                }
                if((bomUpperLevel == null || bomUpperLevel.isEmpty()) && (!requestDTO.isSkipBomUpperLevelValidation())) {//&& ("T".equals(snSetup.getUseAllRevsWhenUsingBom())
                    // return the responseDTO and ask for continue.
                    responseDTO.setAskToContinue(true);
                    responseDTO.setMessage("YES_NO_NO_TRACEABLE_BOM_FOR_PN");
                    return responseDTO;
                } else if(!isNull(bomUpperLevel) && bomUpperLevel.size() == 1) {
                    responseDTO.setUlPartRev(bomUpperLevel.get(0).getUlPartRev());
                    responseDTO.setMessage("SINGLE_TC_BOM_FOUND");
                    return responseDTO;
                } else if(!isNull(bomUpperLevel) && bomUpperLevel.size() > 1) {
                    responseDTO.setMessage("MULTIPLE_TRACEABLE_BOM_EXIST");
                    responseDTO.setSnBomUpperList(bomUpperLevel);
                    responseDTO.setUlPartRev(requestDTO.getTraceBomPartRev());
                    return responseDTO;
                }
            } else {
                bomUpperLevel = itemDAO.getBomUpperLevelList(requestDTO.getUlPartNumber(), workOrder, requestDTO.getTraceBomPartRev(), requestDTO.getBusinessUnit());
                if(bomUpperLevel == null || bomUpperLevel.isEmpty()) {
                    bomUpperLevel = itemDAO.getBomUpperLevelList(requestDTO.getUlPartNumber(), snSetup.getSubstWorkOrder(), requestDTO.getTraceBomPartRev(), requestDTO.getBusinessUnit());
                }
                if (bomUpperLevel == null || bomUpperLevel.isEmpty()) {
                    bomUpperLevel = itemDAO.getBomUpperLevelList(requestDTO.getUlPartNumber(), workOrder, substPartRev, requestDTO.getBusinessUnit());
                }
                if (bomUpperLevel == null || bomUpperLevel.isEmpty()) {
                    bomUpperLevel = itemDAO.getBomUpperLevelList(requestDTO.getUlPartNumber(), snSetup.getSubstWorkOrder(), substPartRev, requestDTO.getBusinessUnit());
                }
                if (bomUpperLevel != null && bomUpperLevel.size() == 1) {
                    responseDTO.setUlPartRev(bomUpperLevel.get(0).getUlPartRev());
                    responseDTO.setMessage("SINGLE_TC_BOM_FOUND");
                    return responseDTO;
                }
                if(bomUpperLevel != null && bomUpperLevel.size() > 1) {
                    responseDTO.setMessage("MULTIPLE_TRACEABLE_BOM_EXIST");
                    responseDTO.setSnBomUpperList(bomUpperLevel);
                    responseDTO.setUlPartRev(requestDTO.getTraceBomPartRev());
                    return responseDTO;
                }
                if(bomUpperLevel == null || bomUpperLevel.isEmpty()) {
                    responseDTO.setAskToContinue(true);
                    responseDTO.setUlPartRev(requestDTO.getTraceBomPartRev());
                    responseDTO.setMessage("YES_NO_NO_TRACEABLE_BOM_FOR_PN");
                    return responseDTO;
                }
                if(bomUpperLevel != null && !bomUpperLevel.isEmpty()) {
                    bomLowerList = itemDAO.getsnBomLowerList(requestDTO.getBusinessUnit(), bomUpperLevel.get(0).getUlsn(), bomUpperLevel.get(0).getUlRev());
                }
//                requestDTO.setUlPartRev(requestDTO.getTraceBomPartRev());
            }

        }
        boolean success = false;
        SnUpperLevel snUpperLevel = new SnUpperLevel();
        if (requestDTO.isReactivating()) {
            SnUpperLevel oldSnUpperLevel = getSnUpperLevelToReactivate(requestDTO);
            if (!isNull(oldSnUpperLevel)) {
                copyProperties(oldSnUpperLevel, snUpperLevel);
                snUpperLevel.setRStatus("A");
            }
        } else if(requestDTO.isCreateConfigurationWithLatestBOM()) {
            SnUpperLevel oldSnUpperLevel = getSnUpperLevelToReactivate(requestDTO);
            if (!isNull(oldSnUpperLevel)) {
                copyProperties(oldSnUpperLevel, snUpperLevel);
                oldSnUpperLevel.setRStatus("I");
                snUpperLevelDAO.saveOrUpdateSnUpperLevel(oldSnUpperLevel);
                snUpperLevel.setRStatus("A");
                snUpperLevel.setSnUpperLevelPk(0);
                snUpperLevel.setUlRev((oldSnUpperLevel.getUlRev().add(BigDecimal.ONE)));
                updateSNUppperLevelWithLatestBom(bomUpperLevel, snUpperLevel);
            }
        } else {
            this.initSnUpperLevelFromStanaloneTC(requestDTO, snUpperLevel, requestDTO.getUlSerialNumber(), snSetup.getSubstWorkOrder());
            updateSNUppperLevelWithLatestBom(bomUpperLevel, snUpperLevel);
        }
        snUpperLevel.setDateModified(now);
        snUpperLevel.setWhoModified(requestDTO.getLoginId());

        success = snUpperLevelDAO.saveOrUpdateSnUpperLevel(snUpperLevel);
        if(success) {
            //Create SnLowerLevel if BOMLower exist -- unless reactivating, if reactivating we are setting upper to active without touching lower level
            // which should already be in place.
            if(bomLowerList.size() > 0 && requestDTO.isReactivating() == false) {
                boolean checkDateRange = false;
                Date woRelDate = null;
                Date woConfigEffDate = null;
                if(snSetup.getUseEffDateToCreateConfig().equals("T") && !isNullorEmpty(requestDTO.getWorkOrder()) && !snSetup.getSubstWorkOrder().equals(requestDTO.getWorkOrder())) {
                    GWorkOrders gWo = workOrderDAO.getGWorkOrder(requestDTO.getWorkOrder(), buList);
                    if(!isNull(gWo)) {
                        woRelDate = gWo.getJobdate();
                        woConfigEffDate = gWo.getConfigEffDate();
                        if(("R".equals(snSetup.getWoConfigEffDate()) && woRelDate != null) || ("E".equals(snSetup.getWoConfigEffDate()) && woConfigEffDate != null)) {
                            checkDateRange = true;
                        }
                    }

                }

                SnLowerLevel snLowerLevel = null;
                SnLowerLevelExt snLowerLevelExt = null;
                for(SnBomLower bomLower : bomLowerList) {
                    if(checkDateRange && this.isInvalidComponenetDateRange(woRelDate, woConfigEffDate, snSetup.getWoConfigEffDate(), bomLower)) { // DDD 3/1/2019 : Was not able to test as did have correct data.
                        continue;                                                                                                                                 //If this function "isInvalidComponenetDateRange" fails contact ddd
                    }
                    snLowerLevel = new SnLowerLevel();
                    snLowerLevelExt = new SnLowerLevelExt();
                    BeanUtils.copyProperties(snLowerLevel, bomLower);
                    // Task 2664289: SnBomLower may carry stale traceBy* flags from an older import.
                    // Refresh them from the current item master so the TC config reflects what the
                    // part is actually flagged for today; leave BOM-derived values if item master
                    // is missing.
                    GItemMaster llItemMaster = itemDAO.getItemMaster(bomLower.getLlPartNumber(), buList);
                    if (!isNull(llItemMaster)) {
                        snLowerLevel.setTraceBySerialNumber(llItemMaster.getTraceBySerialNumber());
                        snLowerLevel.setTraceByLotCode(llItemMaster.getTraceByLotCode());
                        snLowerLevel.setTraceByDateCode(llItemMaster.getTraceByDateCode());
                        snLowerLevel.setTraceByReceiverNumber(llItemMaster.getTraceByReceiverNumber());
                        snLowerLevel.setTraceByHeatCode(llItemMaster.getTraceByHeatCode());
                        snLowerLevel.setTraceByTraceCode(llItemMaster.getTraceByTraceCode());
                        snLowerLevel.setTraceByUid(llItemMaster.getTraceByUid());
                        snLowerLevel.setTraceByWorkOrder(llItemMaster.getTraceByWorkOrder());
                        snLowerLevel.setTraceByShelfLife(llItemMaster.getTraceByShelfLife());
                    }
                    if(!isNull(bomLower.getSnBomLowerExt())) {
                        BeanUtils.copyProperties(snLowerLevelExt, bomLower.getSnBomLowerExt());
                    } else {
                        snLowerLevelExt.setTraceByInventoryItemNumber("F");
                    }
                    snLowerLevel.setLlsn(0);
                    snLowerLevel.setLlUlsn(snUpperLevel.getUlsn());
                    snLowerLevel.setUlRev(snUpperLevel.getUlRev());
                    snLowerLevel.setLlDesignRevision(bomLower.getLlPnRev());
                    snLowerLevel.setLlPartRevision(null); //TWJ-2031, as per JMW: The Build Revision should be blank when a Traceable Configuration is being initially created.
                    snLowerLevel.setUidConfirmed("F");
                    snLowerLevel.setAllowRevDifference("F");
                    snLowerLevel.setWhoModified(requestDTO.getLoginId());
                    snLowerLevel.setDateModified(dateUtils.getCurrentUTCDate());
                    snLowerLevel.setQaConfirmed("F");
                    snLowerLevel.setTotalQuantity(snLowerLevel.getLlQuantity().multiply(snUpperLevel.getUlQuantity()));
                    snLowerLevel.setWorkOrder(null);
                    //TCS-1470 OR TWJ-6751
                    if("T".equals(requestDTO.getUsePickList())) {
                        List<GWorkOrdersPickList> pickList = itemDAO.getPickListValues(workOrder, bomLower.getLlPartNumber(), bomLower.getLlComponentBomConfigId() , buList);
                        if (pickList != null && pickList.size() > 0 ){
                            snLowerLevel.setHeatCode(pickList.get(0).getHeatCode());
                            snLowerLevel.setDateCode(pickList.get(0).getDateCode());
                            snLowerLevel.setLotCode(pickList.get(0).getBatchLotCode());
                            snLowerLevel.setReceiverNumber(pickList.get(0).getReceiverNumber());
                            snLowerLevel.setLlSerialNumber(pickList.get(0).getSerialNumber());
                        }
                    }
                    if (bomLower.getAttachmentGrp() != 0) {
                        snLowerLevel.setAttachmentGrp(attachmentsService.copyAttachments("SN", bomLower.getBusinessUnit(),
                                bomLower.getAttachmentGrp(), "SN", snLowerLevel.getBusinessUnit()));
                        DmWhereUsedDTO dmWhereUsedDTO = new DmWhereUsedDTO(snLowerLevel.getAttachmentGrp(), "SN",
                                snLowerLevel.getBusinessUnit(), snLowerLevel.getLlPartNumber(), "Lower Level Comments");
                        dmDocumentService.updateDmWhereUsedList(new DmWhereUsedRequestDTO(List.of(dmWhereUsedDTO)));
                    }
                    snLowerLevelExt.setSnLowerLevelPk(snLowerLevel.getSnLowerLevelPk());
                    snLowerLevel.setSnLowerLevelExt(snLowerLevelExt);
                    snLowerLevelExt.setSnLowerLevel(snLowerLevel);
                    itemDAO.saveSnLowerLevel(snLowerLevel);
                }
            }
            snUpperLevelList.add(snUpperLevel);
        }
//        assignedSerials = gSerialAssignDAO.getAssignedSerialNumberForWO(buList, requestDTO.getBusinessUnit(), requestDTO.getWorkOrder());

        responseDTO.setSnUpperLevelList(snUpperLevelList);
//        responseDTO.setAssignedSerialNumberList(assignedSerials.getAssignedSerialNumberList());
        return responseDTO;

    }

    private boolean isInvalidComponenetDateRange(Date woRelDate, Date woConfigEffDate, String validationType, SnBomLower bomLower) {
        boolean isInvalid = false;
        if("R".equals(validationType)) {
            if((!isNull(bomLower.getLlComponentReleaseDate()) && bomLower.getLlComponentReleaseDate().after(woRelDate))
                    || (!isNull(bomLower.getLlEffectEndDate()) && woRelDate.after(bomLower.getLlEffectEndDate()))
                    || (!isNull(bomLower.getLlEffectStartDate()) && bomLower.getLlEffectStartDate().after(woRelDate))) {
                isInvalid = true;
            }
        } else if("E".equals(validationType)
                && ((!isNull(bomLower.getLlComponentReleaseDate()) && bomLower.getLlComponentReleaseDate().after(woConfigEffDate))
                || (!isNull(bomLower.getLlEffectEndDate()) && woConfigEffDate.after(bomLower.getLlEffectEndDate()))
                || (!isNull(bomLower.getLlEffectStartDate()) && bomLower.getLlEffectStartDate().after(woConfigEffDate)))) {
            isInvalid = true;
        }
        return isInvalid;
    }

    private SnUpperLevel getSnUpperLevelToReactivate(StandaloneTcCreateRequestDTO requestDTO) {
        List<SnUpperLevel> snUpperList = null;
        if(isNullorEmpty(requestDTO.getUlSerialNumber()) || isNullorEmpty(requestDTO.getUlPartNumber())) {
            snUpperList = snUpperLevelDAO.getSnUpperLevelByTraceability(requestDTO.getWorkOrder(), requestDTO.getUlReceiverNumber(), requestDTO.getUlLotCode(), requestDTO.getUlHeatCode(), requestDTO.getUlDateCode(), requestDTO.getUlTraceCode(), requestDTO.getBusinessUnit(), requestDTO.getUlPartNumber(), requestDTO.getUlSerialNumber());
        } else {
            snUpperList = snUpperLevelDAO.getSnUpperLevelListByPartSerial(requestDTO.getUlPartNumber(), requestDTO.getUlSerialNumber(), requestDTO.getBusinessUnit());
        }
        if (!isNull(snUpperList) && !snUpperList.isEmpty()) {
            return snUpperList.get(0);
        } else {
            return null;
        }
    }

    private String validateStandAloneTcCreate(StandaloneTcCreateRequestDTO requestDTO, SnSetupDTO snSetup, List<String> buList) throws SQLException, JsonProcessingException {
        String errorMessage = "";
        String businessUnit = requestDTO.getBusinessUnit();
        String workOrderAsLotCode = traceableConfigurationListDAO.checkWOasLotCode(requestDTO.getBusinessUnit());
        List<String> businessUnitList = buList;
        if(!requestDTO.isIsPnAccepted() && (snSetup.getPnValidate().equals("V") || snSetup.getPnValidate().equals("L"))) {
            GItemMaster itemMaster = itemDAO.getItemMaster(requestDTO.getUlPartNumber(), businessUnit);
            if(isNull(itemMaster)) {
                if(snSetup.getPnValidate().equals("V")) {
                    errorMessage = "INVALID_TC_PN";
                } else {
                    errorMessage = "YES_NO_TC_PN";
                }
                return errorMessage;
            }
        }

        if(!isNullorEmpty(requestDTO.getWorkOrder()) && (isNull(snSetup.getSubstWorkOrder()) || !snSetup.getSubstWorkOrder().equals(requestDTO.getWorkOrder())) && (snSetup.getWoValidate().equals("V") || snSetup.getWoValidate().equals("L"))) {
            GWorkOrders wo = workOrderDAO.getGWorkOrder(requestDTO.getWorkOrder(), businessUnitList);
            if(!isNull(wo)) {
                if(!wo.getPartNumber().equals(requestDTO.getUlPartNumber())) {
                    errorMessage = "INVALID_WO_PN_COMBINATION";
                    return errorMessage;
                }
            } else {
                errorMessage = "INVALID_WO_VALUE";
                return errorMessage;
            }
        }

        if(!isNullorEmpty(requestDTO.getUlReceiverNumber())) {
            RiRecord riRec = receivingDAO.getRiRecord(businessUnit, 0L, requestDTO.getUlReceiverNumber());
            if(!isNull(riRec) && !riRec.getPartNumber().equals(requestDTO.getUlPartNumber())) {
                errorMessage = "INVALID_RECIVER_PN_COMBINATION";
                return errorMessage;
            } else if(isNull(riRec)) {
                errorMessage = "INVALID_RECIVER_PN_COMBINATION";
                return errorMessage;
            }

        } else {
            if(!requestDTO.isIsLotCodeAccepted() && "F".equals(workOrderAsLotCode) && !requestDTO.isIsLotCodePnCombAccepted() && !isNullorEmpty(requestDTO.getUlLotCode()) && (snSetup.getLotCodeValidate().equals("V") || snSetup.getLotCodeValidate().equals("L"))) {
                List<RiTransact> riTransactList = receivingDAO.getRiTransactListByLotCode(requestDTO.getUlLotCode(), businessUnit);
                if(!riTransactList.isEmpty()) {
                    boolean isPnMatchFound = false;
                    for(int i = 0; i < riTransactList.size() && !isPnMatchFound; i++) {
                        if(requestDTO.getUlPartNumber().equals(riTransactList.get(i).getPartNumber())) {
                            isPnMatchFound = true;
                        }
                    }
                    if(!isPnMatchFound) {
                        if(snSetup.getLotCodeValidate().equals("V")) {
                            errorMessage = "INVALID_RECIVER_PN_LOT_CODE_COMBINATION"; // PREVENT-UM-0010
                        } else {
                            errorMessage = "YES_NO_RECIVER_PN_LOT_CODE_COMBINATION"; // CONFIRM-UM-0006
                        }

                        return errorMessage;
                    }
                } else {
                    if(snSetup.getLotCodeValidate().equals("V")) {
                        errorMessage = "INVALID_RECEIVER_LOT_CODE"; // PREVENT-UM-0009
                    } else {
                        errorMessage = "YES_NO_RECEIVER_LOT_CODE"; // CONFIRM-UM-0005
                    }
                    return errorMessage;
                }
            }

            if(!requestDTO.isIsTraceCodeAccepted() && !requestDTO.isIsTraceCodePnCombAccepted() && !isNullorEmpty(requestDTO.getUlTraceCode()) && (snSetup.getTraceCodeValidate().equals("V") || snSetup.getTraceCodeValidate().equals("L"))) {
                List<RiTransact> riTransactList = receivingDAO.getRiTransactListByTraceCode(requestDTO.getUlTraceCode(), businessUnit);
                if(!riTransactList.isEmpty()) {
                    boolean isPnMatchFound = false;
                    for(int i = 0; i < riTransactList.size() && !isPnMatchFound; i++) {
                        if(requestDTO.getUlPartNumber().equals(riTransactList.get(i).getPartNumber())) {
                            isPnMatchFound = true;
                        }
                    }
                    if(!isPnMatchFound) {
                        if(snSetup.getTraceCodeValidate().equals("V")) {
                            errorMessage = "INVALID_RECIVER_PN_TRACE_CODE_COMBINATION"; //PREVENT-UM-0010
                        } else {
                            errorMessage = "YES_NO_RECIVER_PN_TRACE_CODE_COMBINATION"; //CONFIRM-UM-0006
                        }

                        return errorMessage;
                    }
                } else {
                    if(snSetup.getTraceCodeValidate().equals("V")) {
                        errorMessage = "INVALID_RECEIVER_TRACE_CODE"; //PREVENT-UM-0009
                    } else {
                        errorMessage = "YES_NO_RECEIVER_TRACE_CODE"; //CONFIRM-UM-0005
                    }
                    return errorMessage;
                }
            }

            if(!requestDTO.isIsHeatCodeAccepted() && !requestDTO.isIsHeatCodePnCombAccepted() && !isNullorEmpty(requestDTO.getUlHeatCode()) && (snSetup.getHeatCodeValidate().equals("V") || snSetup.getHeatCodeValidate().equals("L"))) {
                List<RiTransact> riTransactList = receivingDAO.getRiTransactListByHeatCode(requestDTO.getUlHeatCode(), businessUnit);
                if(!riTransactList.isEmpty()) {
                    boolean isPnMatchFound = false;
                    for(int i = 0; i < riTransactList.size() && !isPnMatchFound; i++) {
                        if(requestDTO.getUlPartNumber().equals(riTransactList.get(i).getPartNumber())) {
                            isPnMatchFound = true;
                        }
                    }
                    if(!isPnMatchFound) {
                        if(snSetup.getHeatCodeValidate().equals("V")) {
                            errorMessage = "INVALID_RECIVER_PN_HEAT_CODE_COMBINATION"; //PREVENT-UM-0010
                        } else {
                            errorMessage = "YES_NO_RECIVER_PN_HEAT_CODE_COMBINATION"; //CONFIRM-UM-0006
                        }

                        return errorMessage;
                    }
                } else {
                    if(snSetup.getHeatCodeValidate().equals("V")) {
                        errorMessage = "INVALID_RECEIVER_HEAT_CODE"; //PREVENT-UM-0009
                    } else {
                        errorMessage = "YES_NO_RECEIVER_HEAT_CODE"; //CONFIRM-UM-0005
                    }
                    return errorMessage;
                }
            }

            if(!requestDTO.isIsDateCodeAccepted() && !requestDTO.isIsDateCodePnCombAccepted() && !isNullorEmpty(requestDTO.getUlDateCode()) && (snSetup.getDateCodeValidate().equals("V") || snSetup.getDateCodeValidate().equals("L"))) {
                List<RiTransact> riTransactList = receivingDAO.getRiTransactListByDateCode(requestDTO.getUlDateCode(), businessUnit);
                if(!riTransactList.isEmpty()) {
                    boolean isPnMatchFound = false;
                    for(int i = 0; i < riTransactList.size() && !isPnMatchFound; i++) {
                        if(requestDTO.getUlPartNumber().equals(riTransactList.get(i).getPartNumber())) {
                            isPnMatchFound = true;
                        }
                    }
                    if(!isPnMatchFound) {
                        if(snSetup.getDateCodeValidate().equals("V")) {
                            errorMessage = "INVALID_RECIVER_PN_DATE_CODE_COMBINATION"; //PREVENT-UM-0010
                        } else {
                            errorMessage = "YES_NO_RECIVER_PN_DATE_CODE_COMBINATION"; //CONFIRM-UM-0006
                        }

                        return errorMessage;
                    }
                } else {
                    if(snSetup.getDateCodeValidate().equals("V")) {
                        errorMessage = "INVALID_RECEIVER_DATE_CODE"; //PREVENT-UM-0009
                    } else {
                        errorMessage = "YES_NO_RECEIVER_DATE_CODE"; //CONFIRM-UM-0005
                    }
                    return errorMessage;
                }
            }

        }

        if(!requestDTO.isIsPnSnCombAccepted() && !isNullorEmpty(requestDTO.getUlSerialNumber())
                && (snSetup.getCnfgUSnValidate().equals("V") || snSetup.getCnfgUSnValidate().equals("L"))) {
            boolean isMatchFound = false;
            GSerialAssign gSerialAssign = gSerialAssignDAO.getGSerialAssignRecord(requestDTO.getUlSerialNumber(), requestDTO.getUlPartNumber(), businessUnit);
            if(isNull(gSerialAssign)) {
                if(snSetup.getUseSnFromRi().equals("T")) {
                    List<RiTransact> riTransactList = riTransactDAO.getRiTransactList(List.of(businessUnit), requestDTO.getUlSerialNumber(), requestDTO.getUlPartNumber());
                    if(riTransactList != null && !riTransactList.isEmpty()) {
                        isMatchFound = true;
                    }
                }
            } else {
                isMatchFound = true;
            }
            if(!isMatchFound) {
                if(snSetup.getCnfgUSnValidate().equals("V")) {
                    errorMessage = "INVALID_PN_SN_COMBINATION"; // PREVENT-UM-0016
                } else {
                    errorMessage = "YES_NO_INVALID_PN_SN_COMBINATION"; //CONFIRM-UM-0007
                }
                return errorMessage;
            }
        }

        if(isNullorEmpty(requestDTO.getWorkOrder())) {
            if(!isNull(snSetup.getSubstWorkOrder())) {
                requestDTO.setWorkOrder(snSetup.getSubstWorkOrder());
            } else {
                requestDTO.setWorkOrder("N/A");
            }
        }

        if("T".equals(workOrderAsLotCode) && isNullorEmpty(requestDTO.getUlLotCode())) {
            requestDTO.setUlLotCode(requestDTO.getWorkOrder());
        }

        List<SnUpperLevel> snUpperList = null;
        if(isNullorEmpty(requestDTO.getUlSerialNumber()) || isNullorEmpty(requestDTO.getUlPartNumber())) {
            snUpperList = snUpperLevelDAO.getSnUpperLevelByTraceability(requestDTO.getWorkOrder(), requestDTO.getUlReceiverNumber(), requestDTO.getUlLotCode(), requestDTO.getUlHeatCode(), requestDTO.getUlDateCode(), requestDTO.getUlTraceCode(), businessUnit, requestDTO.getUlPartNumber(), requestDTO.getUlSerialNumber());
            if (requestDTO.getUlsn() > 0) {
                snUpperList = snUpperList.stream()
                        .filter(record -> "A".equals(record.getRStatus()) && record.getUlsn() != requestDTO.getUlsn())
                        .collect(Collectors.toList());
            }
            if(!isNull(snUpperList) && snUpperList.size() > 0) {
                if (requestDTO.getUlsn() == 0) {
                    snUpperList = snUpperList.stream().filter(record -> "A".equals(record.getRStatus())).collect(Collectors.toList());
                    if (!isNull(snUpperList) && snUpperList.size() > 0) {
                        errorMessage = "DUPLICATE_NON_SERIALIZED_TC_RECORD_EXIST"; //PREVENT-UM-0012
                    } else if (!requestDTO.isReactivating() && !requestDTO.isCreateConfigurationWithLatestBOM()) {
                        errorMessage = "TRACEABLE_CONFIGURATION_REACTIVATE_CONFIRM";
                    }
                } else {
                    errorMessage = "DUPLICATE_NON_SERIALIZED_TC_RECORD_EXIST"; //PREVENT-UM-0012
                }
            }
        } else {
            snUpperList = snUpperLevelDAO.getSnUpperLevelListByPartSerial(requestDTO.getUlPartNumber(), requestDTO.getUlSerialNumber(), businessUnit);
            if (requestDTO.getUlsn() > 0) {
                snUpperList = snUpperList.stream()
                        .filter(record -> "A".equals(record.getRStatus()) && record.getUlsn() != requestDTO.getUlsn())
                        .collect(Collectors.toList());
            }
            if(snUpperList != null && snUpperList.size() > 0) {
                if (requestDTO.getUlsn() == 0) {
                    snUpperList = snUpperList.stream().filter(record -> "A".equals(record.getRStatus())).collect(Collectors.toList());
                    if (!isNull(snUpperList) && snUpperList.size() > 0) {
                        errorMessage = "DUPLICATE_SERIALIZED_TC_RECORD_EXIST"; //PREVENT-UM-0012
                    } else if (!requestDTO.isReactivating() && !requestDTO.isCreateConfigurationWithLatestBOM()) {
                        errorMessage = "TRACEABLE_CONFIGURATION_REACTIVATE_CONFIRM";
                    }
                } else {
                    errorMessage = "DUPLICATE_SERIALIZED_TC_RECORD_EXIST"; //PREVENT-UM-0013
                }
            }
        }

        if(isNullorEmpty(requestDTO.getUlPartRevision()) && (snSetup.getRevFromBomRecv().equals("N") || snSetup.getRevFromBomRecv().equals("T"))) {
            requestDTO.setUlPartRevision(snSetup.getSubstPartRev());
        }

        if(!isNullorEmpty(requestDTO.getInventoryItemNumber())) {
            GItemMasterExt itemMasterExt = itemDAO.getItemMasterExt(requestDTO.getUlPartNumber(), requestDTO.getBusinessUnit());
            if (!isNull(itemMasterExt) && "T".equals(itemMasterExt.getTraceByInventoryItemNumber())) {
                TcmInventory inventory = tcmInventoryDAO.getTCMInventory(businessUnitList, requestDTO.getInventoryItemNumber());
                if (isNull(inventory)) {
                    errorMessage = "PLEASE_ENTER_VALID_INVENTORY_ITEM_NUMBER_BEFORE_CONTINUING";
                    return errorMessage;
                }
            }
        }

        return errorMessage;
    }

    private void initSnUpperLevelFromStanaloneTC(StandaloneTcCreateRequestDTO request, SnUpperLevel snUpperLevel, String serialNumber, String substWO) throws InvalidParameterException, IOException {
        snUpperLevel.setWorkOrder(!isNullorEmpty(request.getWorkOrder()) ? request.getWorkOrder() : substWO);
        snUpperLevel.setUlPartNumber(request.getUlPartNumber());
        snUpperLevel.setWorkOrder(request.getWorkOrder());
        snUpperLevel.setUlPartRev(request.getUlPartRevision());
        snUpperLevel.setUlReceiverNumber(request.getUlReceiverNumber());
        snUpperLevel.setUlSerialNumber(serialNumber);
        snUpperLevel.setUlQuantity(request.getQuantity());
        snUpperLevel.setUlLotCode(request.getUlLotCode());
        snUpperLevel.setUlDateCode(request.getUlDateCode());
        snUpperLevel.setUlHeatCode(request.getUlHeatCode());
        snUpperLevel.setUlTraceCode(request.getUlTraceCode());
        snUpperLevel.setUlOperation(request.getUlOperation());
        snUpperLevel.setBusinessUnit(request.getBusinessUnit());
        if (isNull(snUpperLevel.getUlRev())) {
            snUpperLevel.setUlRev(new BigDecimal("1.001"));
        } else {
            snUpperLevel.setUlRev(snUpperLevel.getUlRev().add(BigDecimal.ONE));
        }
        snUpperLevel.setRStatus("A");
        snUpperLevel.setAttachmentGrp(0);
        snUpperLevel.setDeviceApproved("F");
        snUpperLevel.setIsConfigComplete("F");
        snUpperLevel.setUidConfirmed("F");
        snUpperLevel.setLineReplaceableUnit("F");
        snUpperLevel.setCustomerReportable("F");
        snUpperLevel.setUlBomRev(BigDecimal.ZERO);
        snUpperLevel.setUlConfigMtsn(memoService.saveMemo("SN", request.getBusinessUnit(), request.getUpperLevelComments(), snUpperLevel.getUlConfigMtsn()));
        snUpperLevel.setConfigEffDate(request.getConfigEffDate());
        snUpperLevel.setInventoryItemNumber(request.getInventoryItemNumber());
//        useTaceableBOM
//        usePickList;
//        loginId;
    }

    public BaseDTO deleteTraceableConfigRecord(TcGetRequestDTO request) {
        BaseDTO response = new BaseDTO();
        SnUpperLevel snUpperLevel = snUpperLevelDAO.getSnUpperLevel(request.getUlsn(), request.getBusinessUnit());
        snUpperLevel.setRStatus("D");
        boolean isSuccess = snUpperLevelDAO.saveOrUpdateSnUpperLevel(snUpperLevel);
        if(!isSuccess) {
            response.setMessage("RECORD_DELETION_FAILED");
        }
        return response;
    }

    public ReportResponseDTO generateTraceableConfigurationReport(String topLevelFolderPath, TraceableConfigurationReportRequestDTO request, List<Pair<TraceableIndenturedTreeView, String>> printableList) throws JRException, SQLException {
        ReportResponseDTO response = new ReportResponseDTO();
        String webAppContextPath = context.getRealPath("");
//        GBusinessUnit bu = businessUnitDao.getGBusinessUnit(request.getBusinessUnit());
        String compiledReportFilePath = webAppContextPath + "WEB-INF" + File.separator + "reports" + File.separator + "traceableConfigurationReport" + File.separator + "tracebleConfig.jasper";
        if(!ListUtils.isListNullOrEmpty(request.getTraceableIndenturedTreeView()) && request.getUpperLevelRecord() != null) {
            response = this.fillTraceableConfigurationReport(topLevelFolderPath, compiledReportFilePath, request, printableList);
        }
        return response;
    }

    public ReportResponseDTO fillTraceableConfigurationReport(String topLevelFolderPath, String compiledReportFilePath, TraceableConfigurationReportRequestDTO request,
            List<Pair<TraceableIndenturedTreeView, String>> printableList) throws JRException, SQLException {
        ReportResponseDTO reportResponse = new ReportResponseDTO();
        Map parameters = new HashMap();
        List<DataSegmentForReportDTO> upperLevelDataSegmentList = getUpperLevelCustomElementDataForReport(request.getUpperLevelRecord(), request.getUpperLevelCustomElementIds());
        parameters.put("upperLevelDataSegmentList", upperLevelDataSegmentList);
        parameters.put("reportHeader","Traceable Configuration Report");
        parameters.put("serialNumberLeft", request.getUpperLevelRecord().getUlSerialNumber());
        parameters.put("partNumber", request.getUpperLevelRecord().getUlPartNumber());
        parameters.put("lotCode", request.getUpperLevelRecord().getUlLotCode());
        parameters.put("partRev", request.getUpperLevelRecord().getUlPartRev());
        parameters.put("description", request.getUpperLevelRecord().getPartDescription());
        parameters.put("opsCode", request.getUpperLevelRecord().getUlOperation());
        parameters.put("serialNumberRight", request.getUpperLevelRecord().getCustomerSerialNumber());
        parameters.put("approved", request.getUpperLevelRecord().getDeviceApproved().equals("T") ? "Yes" : "No");
        parameters.put("dateRev", request.getUpperLevelRecord().getDateModified()); //Not sure
        parameters.put("inventoryItemNumber", request.getUpperLevelRecord().getInventoryItemNumber());
        List<TraceableConfigReportListDTO> lowerLevelList = new ArrayList();
        for(Pair<TraceableIndenturedTreeView, String> printableItem : printableList) {
            if(printableItem.getLeft().getParentId() != 0 && !isNullorEmpty(printableItem.getRight())) {
                TraceableConfigReportListDTO listRow = new TraceableConfigReportListDTO();
                listRow.setLevel(findLevelForLowerRecord(printableItem.getLeft(), request.getTraceableIndenturedTreeView()));
                listRow.setLlPartNumber(printableItem.getLeft().getLlPartNumber());
                listRow.setLotCode(printableItem.getLeft().getLotCode());
                listRow.setSnNumber(printableItem.getLeft().getLlSerialNumber());
                listRow.setPartNumberDesc(printableItem.getLeft().getPartDesc());
                listRow.setFolderLoc(printableItem.getRight().replace(topLevelFolderPath + File.separator, ""));
                listRow.setInventoryItemNumber(printableItem.getLeft().getLlInventoryItemNumber());
                listRow.setDateCode(printableItem.getLeft().getDateCode());
                listRow.setHeatCode(printableItem.getLeft().getHeatCode());
                listRow.setTraceCode(printableItem.getLeft().getTraceCode());
                lowerLevelList.add(listRow);
            }
        }
        JRBeanCollectionDataSource itemsJRBean = new JRBeanCollectionDataSource(lowerLevelList);
        parameters.put("ItemDataSource",itemsJRBean);
        JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters, new JREmptyDataSource());
        String pdfName = request.getUpperLevelRecord().getUlPartNumber();
        if (!isNullorEmpty(request.getUpperLevelRecord().getUlSerialNumber())) {
            pdfName += "_" + request.getUpperLevelRecord().getUlSerialNumber();
        }
        if (!isNullorEmpty(request.getUpperLevelRecord().getUlLotCode())) {
            pdfName += "_" + request.getUpperLevelRecord().getUlLotCode();
        }
        pdfName += ".pdf";
        pdfName = reportService.removeSpecialCharacters(pdfName);
        reportService.exportToPdf(jasperPrint, reportResponse, pdfName);
        return reportResponse;
    }

    public TraceableIndenturedTreeView findSpecificRecordByKeyIdFromTreeList(Long keyId, List<TraceableIndenturedTreeView> treeList) {
        TraceableIndenturedTreeView returnObject = null;
        if(keyId != null && treeList != null && !treeList.isEmpty()) {
            System.out.println("KeyID: "+keyId + ", treeList --> "+treeList.toString());
            for(TraceableIndenturedTreeView titv : treeList) {
                if(titv.getKeyId().compareTo(keyId) == 0) {
                    returnObject = titv;
                    break;
                }
            }
        }
        return returnObject;
    }


    public ReportResponseDTO traceableConfigurationCsvGenerate(String topLevelFolderPath, TraceableConfigurationReportRequestDTO request,
            List<Pair <TraceableIndenturedTreeView, String>> printableList) throws IOException {
        ReportResponseDTO reportResponse = new ReportResponseDTO();
        List<CSVField> header = getAllHeadersForTraceableConfigurationCSV(request, printableList);
        if(!ListUtils.isListNullOrEmpty(request.getTraceableIndenturedTreeView())) {
            List<Map<String, String>> entries = populateTraceableConfigurationCSVfields(topLevelFolderPath, request, printableList);
            String fileName = request.getUpperLevelRecord().getUlPartNumber();
            if (!isNullorEmpty(request.getUpperLevelRecord().getUlSerialNumber())) {
                fileName += "_" + request.getUpperLevelRecord().getUlSerialNumber();
            }
            if (!isNullorEmpty(request.getUpperLevelRecord().getUlLotCode())) {
                fileName += "_" + request.getUpperLevelRecord().getUlLotCode();
            }
            fileName += ".csv";
            fileName = reportService.removeSpecialCharacters(fileName);
            reportResponse =  csvFileGenerateService.generateCSV(fileName, header, entries);
        }
        return reportResponse;
    }


    public List<CSVField> getAllHeadersForTraceableConfigurationCSV(TraceableConfigurationReportRequestDTO  request, List<Pair <TraceableIndenturedTreeView, String>> printableList) throws IOException {
        List<CSVField> headers = new ArrayList();
        //set csv based on snsetup
        headers = getSnSetupHeadersForTraceableConfigurationCSV(request.getBusinessUnit());
        // if length is 0 no snsetup grid has been saved create default
        if(headers.size() == 0) {
            Map<String, String> textMap = tcDisplayGridText();
            Iterator textMapIterator = textMap.entrySet().iterator();
            while (textMapIterator.hasNext()) {
                Map.Entry mapElement = (Map.Entry)textMapIterator.next();
                headers.add(new CSVField(mapElement.getKey().toString(), mapElement.getValue().toString()));
            }
        }
        if (!ListUtils.isListNullOrEmpty(request.getLowerLevelCustomElementIds())) {
            List<GUiElements> customElements = customElementDAO.getLatestElementsByIds(new HashSet<>(request.getLowerLevelCustomElementIds()));
            for (GUiElements customElement : customElements) {
                headers.add(new CSVField(String.valueOf(customElement.getElementId()), customElement.getLabel()));
            }
        }

        // Check if there are any nonconformance rows in the printableList - if not, remove NC drawing columns
        boolean hasNonconformanceRows = false;
        if (!ListUtils.isListNullOrEmpty(printableList)) {
            for (Pair<TraceableIndenturedTreeView, String> printableItem : printableList) {
                if (printableItem.getLeft() != null && !isNullorEmpty(printableItem.getLeft().getNcnumber())) {
                    hasNonconformanceRows = true;
                    break;
                }
            }
        }

        // Remove NC drawing columns if there are no nonconformance rows
        if (!hasNonconformanceRows) {
            headers.removeIf(header ->
                "ncDrawNum".equals(header.getFieldName()) ||
                "ncDrawRev".equals(header.getFieldName())
            );
        }

        return headers;
    }

    public List<CSVField> getSnSetupHeadersForTraceableConfigurationCSV(String  businessUnit) throws IOException {
        List<CSVField> headers = new ArrayList();
        SnSetupDTO snSetup = snSetupDAO.getSnSetup(businessUnit);
        Map<String, String> textMap = tcDisplayGridText();
        if(!isNull(snSetup) && !isNullorEmpty(snSetup.getTraceReportConfigString())){
            ObjectMapper mapper = new ObjectMapper();
            JsonNode layoutObj = mapper.readTree(snSetup.getTraceReportConfigString());
            JsonNode columnList = !isNull(layoutObj)  ? layoutObj.get("columns") : null;
            if (!isNull(columnList)) {
                headers.addAll(Arrays.asList( new CSVField[columnList.size()-1]));
                for (int i = 0; i < columnList.size(); i++) {
                    JsonNode column = columnList.get(i);
                    if(column.get("visible").asBoolean()) {
                        headers.add(column.get("visibleIndex").intValue(), new CSVField(column.get("dataField").textValue(), textMap.get(column.get("dataField").textValue())));
                    }
                }
            }
        }
        //trimming off extra values (missing or hidden fields)
        headers.removeAll(Collections.singleton(null));
        return headers;
    }

    public Map<String, String> tcDisplayGridText() {
        // needed as dev extreme does not save caption text with state storing
        Map<String, String> entries = new HashMap<>();
        entries.put( "partNumber", "PART_NUMBER");
        entries.put( "serialNumber", "SERIAL_NUMBER");
        entries.put( "partDesc", "PART_DESCRIPTION");
        entries.put( "ncnumber", "NCNUMBER");
        entries.put( "ncStatus", "NC_STATUS");
        entries.put( "dateNcClosed", "DATE_NC_CLOSED");
        entries.put( "ncDrawNum", "NC_DRAWING_NUMBER");
        entries.put( "ncDrawRev", "NC_DRAWING_REVISION");
        entries.put( "externallyManaged", "EXTERNALLY_MANAGED");
        entries.put( "partCriticality", "PART_CRITICALITY_CODE");
        entries.put( "systemVersion", "SYSTEM_VERSION");
        entries.put( "systemRevision", "SYSTEM_REVISION");
        entries.put( "isConfigComplete", "UPPER_LEVEL_CONFIGURATION_COMPLETE");
        entries.put( "deviceApproved", "UPPER_LEVEL_DEVICE_APPROVED");
        entries.put( "workOrder", "UPPER_LEVEL_WORK_ORDER");
        entries.put( "ulReceiverNumber", "UPPER_LEVEL_RECEIVER_NUMBER");
        entries.put( "lineReplaceableUnit", "UPPER_LEVEL_LINE_REPLACEABLE_UNIT");
        entries.put( "customerReportable", "UPPER_LEVEL_CUSTOMER_REPORTABLE");
        entries.put( "ulOperation", "UPPER_LEVEL_OPERATION_CODE");
        entries.put( "ulPartRev", "UPPER_LEVEL_PART_REVISION");
        entries.put( "ulPartPlanner", "PART_PLANNER");
        entries.put( "llDesignRevision", "LOWER_LEVEL_DESIGN_REVISION");
        entries.put( "llPartRevision", "LOWER_LEVEL_BUILD_REVISION");
        entries.put( "llOrder", "LOWER_LEVEL_DISPLAY_ORDER");
        entries.put( "llRefDesignator", "LOWER_LEVEL_REFERENCE_DESIGNATOR");
        entries.put( "receiverNumber", "LOWER_LEVEL_RECEIVER_NUMBER");
        entries.put( "lotCode", "LOWER_LEVEL_LOT_CODE");
        entries.put( "dateCode", "LOWER_LEVEL_DATE_CODE");
        entries.put( "heatCode", "LOWER_LEVEL_HEAT_CODE");
        entries.put( "traceCode", "LOWER_LEVEL_TRACE_CODE,");
        entries.put( "storedUid", "LOWER_LEVEL_STORED_UID");
        entries.put( "concatenatedUid", "LOWER_LEVEL_CONCATENATED_UID");
        entries.put( "rawUid", "LOWER_LEVEL_RAW_UID");
        entries.put( "llCustCode", "LOWER_LEVEL_CUSTOMER_CODE");
        entries.put( "traceBySerialNumber", "TRACE_BY_SERIAL_NUMBER ");
        entries.put( "traceByLotCode", "TRACE_BY_LOT_CODE");
        entries.put( "traceByDateCode", "TRACE_BY_DATE_CODE");
        entries.put( "traceByReceiverNumber", "TRACE_BY_RECEIVER_NUMBER");
        entries.put( "traceByHeatCode", "TRACE_BY_HEAT_CODE");
        entries.put( "traceByTraceCode", "TRACE_BY_TRACE_CODE");
        entries.put( "traceByWorkOrder", "TRACE_BY_WORK_ORDER");
        entries.put( "traceByUid", "TRACE_BY_UID");
        entries.put( "traceByShelfLife", "TRACE_BY_SHELF_LIFE");
        entries.put( "timeControlledItem", "TIME_CONTROLLED_ITEM");
        entries.put( "lifeCycleDuration", "LIFE_CYCLE_DURATION");
        entries.put( "uidConfirmed", "UID_CONFIRMED");
        entries.put( "dateConfirmed", "DATE_UID_CONFIRMED");
        entries.put( "whoConfirmed", "UID_CONFIRMED_BY");
        entries.put( "llQtyType", "QUANTITY_TYPE");
        entries.put( "llComponentFindNumber", "COMPONENT_FIND_NUMBER");
        entries.put( "llComponentType", "COMPONENT_TYPE");
        entries.put( "llMakeBuy", "MAKE_OR_BUY");
        entries.put( "llComponentRelease", "COMPONENT_RELEASED");
        entries.put( "llComponentBomConfigId", "BOM_CONFIGURATION_ID");
        entries.put( "llEffectStartDate", "COMPONENT_EFFECTIVE_START_DATE");
        entries.put( "llEffectEndDate", "COMPONENT_EFFECTIVE_END_DATE");
        entries.put( "llComponentReleaseDate", "COMPONENT_RELEASE_DATE");
        entries.put( "llQuantity", "QUANTITY");
        entries.put( "llComponentLnNumber", "COMPONENT_LINE_NUMBER");
        entries.put( "softwareRequired", "SOFTWARE_REQUIRED");
        entries.put( "softwareType", "SOFTWARE_TYPE");
        entries.put( "softwareCscName", "SOFTWARE_NAME");
        entries.put( "softwareVersion", "SOFTWARE_VERSION");
        entries.put( "itemType", "ITEM_TYPE");
        entries.put( "drawingRev", "LOWER_LEVEL_DRAWING_REVISION");
        entries.put( "drawingNumber", "LOWER_LEVEL_DRAWING_NUMBER");
        entries.put( "whoModified", "REVISED_BY");
        entries.put( "dateModified", "DATE_REVISED");
        entries.put( "qaConfirmed", "CONFIRMED");
        entries.put( "dateQaConfirmed", "DATE_CONFIRMED");
        entries.put( "whoQaConfirmed", "CONFIRMED_BY");
        entries.put( "supplier", "SUPPLIER");
        entries.put( "faiNumber", "FAI_NUMBER");
        entries.put( "llPartPlanner", "PART_PLANNER");
        entries.put( "phantomNextAssembly", "PHANTOM_NEXT_ASSEMBLY");
        entries.put( "ecpNumber", "ECP_NUMBER");
        entries.put( "inventoryItemNumber", "UPPER_LEVEL_INVENTORY_ITEM_NUMBER");
        entries.put( "llInventoryItemNumber", "LOWER_LEVEL_INVENTORY_ITEM_NUMBER");
        entries.put( "llWorkOrder", "LOWER_LEVEL_WORK_ORDER");
        entries.put( "buildComment", "BUILD_COMMENT");
        return entries;
    }

    public List<Map<String, String>> populateTraceableConfigurationCSVfields(String topLevelFolderPath, TraceableConfigurationReportRequestDTO request,
                                                                             List<Pair <TraceableIndenturedTreeView, String>> printableList) {
        List<Map<String, String>> entries = new ArrayList();

        List<TraceableCustomData> customDataList = customElementDAO.getTraceableConfigCustomData(
                request.getUpperLevelRecord().getUlsn(),
                request.getUpperLevelRecord().getUlRev(),
                request.getUpperLevelRecord().getBusinessUnit(),
                request.getLowerLevelCustomElementIds(),
                false
        );
        Map<Long, List<TraceableCustomData>> llsnToCustomData = ListUtils.groupList(customDataList, TraceableCustomData::getLlsn);
        DateFormat df = new SimpleDateFormat("MM/dd/yyyy");

        for(Pair <TraceableIndenturedTreeView, String> printableItem: printableList) {
            Map<String, String> entry = new HashMap();
            if(printableItem.getLeft().getPartNumber() != null) {
                entry.put("partNumber", printableItem.getLeft().getPartNumber());
            }
            if(printableItem.getLeft().getSerialNumber()!= null) {
                entry.put("serialNumber", printableItem.getLeft().getSerialNumber());
            }
            if(printableItem.getLeft().getPartDesc()!= null) {
                entry.put("partDesc", printableItem.getLeft().getPartDesc());
            }
            if(printableItem.getLeft().getNcnumber()!= null) {
                entry.put("ncnumber", printableItem.getLeft().getNcnumber());
            }
            if(printableItem.getLeft().getNcStatus()!= null) {
                entry.put("ncStatus", printableItem.getLeft().getNcStatus());
            }
            if(!isNull(printableItem.getLeft().getNcDateCls())) {
                entry.put("dateNcClosed", df.format(dateUtils.convertTimezoneUTCToUser(printableItem.getLeft().getNcDateCls())));
            }
            if(printableItem.getLeft().getNcDrawNum()!= null) {
                entry.put("ncDrawNum", printableItem.getLeft().getNcDrawNum());
            }
            if(printableItem.getLeft().getNcDrawRev()!= null) {
                entry.put("ncDrawRev", printableItem.getLeft().getNcDrawRev());
            }
            if(printableItem.getLeft().getExternallyManaged()!= null) {
                entry.put("externallyManaged", printableItem.getLeft().getExternallyManaged());
            }
            if(printableItem.getLeft().getPartCriticality()!= null) {
                entry.put("partCriticality", printableItem.getLeft().getPartCriticality());
            }
            if(printableItem.getLeft().getSystemVersion()!= null) {
                entry.put("systemVersion", printableItem.getLeft().getSystemVersion());
            }
            if(printableItem.getLeft().getSystemRevision()!= null) {
                entry.put("systemRevision", printableItem.getLeft().getSystemRevision());
            }
            if(printableItem.getLeft().getIsConfigComplete()!= null) {
                entry.put("isConfigComplete", printableItem.getLeft().getIsConfigComplete());
            }
            if(printableItem.getLeft().getDeviceApproved()!= null) {
                entry.put("deviceApproved", printableItem.getLeft().getDeviceApproved());
            }
            if(printableItem.getLeft().getWorkOrder()!= null) {
                entry.put("workOrder", printableItem.getLeft().getWorkOrder());
            }
            if(printableItem.getLeft().getUlReceiverNumber()!= null) {
                entry.put("ulReceiverNumber", printableItem.getLeft().getUlReceiverNumber());
            }
            if(printableItem.getLeft().getCustomerReportable()!= null) {
                entry.put("customerReportable", printableItem.getLeft().getCustomerReportable());
            }
            if(printableItem.getLeft().getUlOperation()!= null) {
                entry.put("ulOperation", printableItem.getLeft().getUlOperation());
            }
            if(printableItem.getLeft().getUlPartRev()!= null) {
                entry.put("ulPartRev", printableItem.getLeft().getUlPartRev());
            }
            if(printableItem.getLeft().getUlPartPlanner()!= null) {
                entry.put("ulPartPlanner", printableItem.getLeft().getUlPartPlanner());
            }
            if(printableItem.getLeft().getLlDesignRevision()!= null) {
                entry.put("llDesignRevision", printableItem.getLeft().getLlDesignRevision());
            }
            if(printableItem.getLeft().getLlPartRevision()!= null) {
                entry.put("llPartRevision", printableItem.getLeft().getLlPartRevision());
            }
            entry.put("llOrder", String.valueOf(printableItem.getLeft().getLlOrder()));
            if(printableItem.getLeft().getLlRefDesignator()!= null) {
                entry.put("llRefDesignator", printableItem.getLeft().getLlRefDesignator());
            }
            if(printableItem.getLeft().getReceiverNumber()!= null) {
                entry.put("receiverNumber", printableItem.getLeft().getReceiverNumber());
            }
            if(printableItem.getLeft().getLotCode()!= null) {
                entry.put("lotCode", printableItem.getLeft().getLotCode());
            }
            if(printableItem.getLeft().getDateCode()!= null) {
                entry.put("dateCode", printableItem.getLeft().getDateCode());
            }
            if(printableItem.getLeft().getHeatCode()!= null) {
                entry.put("heatCode", printableItem.getLeft().getHeatCode());
            }
            if(printableItem.getLeft().getTraceCode()!= null) {
                entry.put("traceCode", printableItem.getLeft().getTraceCode());
            }
            if(printableItem.getLeft().getStoredUid()!= null) {
                entry.put("storedUid", printableItem.getLeft().getStoredUid());
            }
            if(printableItem.getLeft().getConcatenatedUid()!= null) {
                entry.put("concatenatedUid", printableItem.getLeft().getConcatenatedUid());
            }
            if(printableItem.getLeft().getRawUid()!= null) {
                entry.put("rawUid", printableItem.getLeft().getRawUid());
            }
            if(printableItem.getLeft().getLlCustCode()!= null) {
                entry.put("llCustCode", printableItem.getLeft().getLlCustCode());
            }
            if(printableItem.getLeft().getTraceBySerialNumber()!= null) {
                entry.put("traceBySerialNumber", printableItem.getLeft().getTraceBySerialNumber());
            }
            if(printableItem.getLeft().getTraceByLotCode()!= null) {
                entry.put("traceByLotCode", printableItem.getLeft().getTraceByLotCode());
            }
            if(printableItem.getLeft().getTraceByDateCode()!= null) {
                entry.put("traceByDateCode", printableItem.getLeft().getTraceByDateCode());
            }
            if(printableItem.getLeft().getTraceByReceiverNumber()!= null) {
                entry.put("traceByReceiverNumber", printableItem.getLeft().getTraceByReceiverNumber());
            }
            if(printableItem.getLeft().getTraceByHeatCode()!= null) {
                entry.put("traceByHeatCode", printableItem.getLeft().getTraceByHeatCode());
            }
            if(printableItem.getLeft().getTraceByTraceCode()!= null) {
                entry.put("traceByTraceCode", printableItem.getLeft().getTraceByTraceCode());
            }
            if(printableItem.getLeft().getTraceByWorkOrder()!= null) {
                entry.put("traceByWorkOrder", printableItem.getLeft().getTraceByWorkOrder());
            }
            if(printableItem.getLeft().getTraceByUid()!= null) {
                entry.put("traceByUid", printableItem.getLeft().getTraceByUid());
            }
            if(printableItem.getLeft().getTraceByShelfLife()!= null) {
                entry.put("traceByShelfLife", printableItem.getLeft().getTraceByShelfLife());
            }
            if(printableItem.getLeft().getTimeControlledItem()!= null) {
                entry.put("timeControlledItem", printableItem.getLeft().getTimeControlledItem());
            }
            if(printableItem.getLeft().getLifeCycleDuration()!= null) {
                entry.put("lifeCycleDuration", printableItem.getLeft().getLifeCycleDuration().toString());
            }
            if(printableItem.getLeft().getUidConfirmed()!= null) {
                entry.put("uidConfirmed", printableItem.getLeft().getUidConfirmed());
            }
            if(printableItem.getLeft().getDateConfirmed()!= null) {
                entry.put("dateConfirmed", df.format(printableItem.getLeft().getDateConfirmed()));
            }
            if(printableItem.getLeft().getWhoConfirmed()!= null) {
                entry.put("whoConfirmed", printableItem.getLeft().getWhoConfirmed());
            }
            if(printableItem.getLeft().getLlQtyType()!= null) {
                entry.put("llQtyType", printableItem.getLeft().getLlQtyType());
            }
            if(printableItem.getLeft().getLlComponentFindNumber()!= null) {
                entry.put("llComponentFindNumber", printableItem.getLeft().getLlComponentFindNumber());
            }
            if(printableItem.getLeft().getLlComponentType()!= null) {
                entry.put("llComponentType", printableItem.getLeft().getLlComponentType());
            }
            if(printableItem.getLeft().getLlMakeBuy()!= null) {
                entry.put("llMakeBuy", printableItem.getLeft().getLlMakeBuy());
            }
            if(printableItem.getLeft().getLlComponentRelease()!= null) {
                entry.put("llComponentRelease", printableItem.getLeft().getLlComponentRelease());
            }
            if(printableItem.getLeft().getLlComponentBomConfigId()!= null) {
                entry.put("llComponentBomConfigId", printableItem.getLeft().getLlComponentBomConfigId());
            }
            if(printableItem.getLeft().getLlEffectStartDate()!= null) {
                entry.put("llEffectStartDate", df.format(printableItem.getLeft().getLlEffectStartDate()));
            }
            if(printableItem.getLeft().getLlEffectEndDate()!= null) {
                entry.put("llEffectEndDate", printableItem.getLeft().getLlEffectEndDate().toString());
            }
            if(printableItem.getLeft().getLlComponentReleaseDate()!= null) {
                entry.put("llComponentReleaseDate", df.format(printableItem.getLeft().getLlComponentReleaseDate()));
            }
            if(printableItem.getLeft().getLlQuantity()!= null) {
                entry.put("llQuantity", printableItem.getLeft().getLlQuantity().toString());
            }
            if(printableItem.getLeft().getLlComponentLnNumber()!= null) {
                entry.put("llComponentLnNumber", printableItem.getLeft().getLlComponentLnNumber().toString());
            }
            if(printableItem.getLeft().getSoftwareRequired()!= null) {
                entry.put("softwareRequired", printableItem.getLeft().getSoftwareRequired());
            }
            if(printableItem.getLeft().getSoftwareType()!= null) {
                entry.put("softwareType", printableItem.getLeft().getSoftwareType());
            }
            if(printableItem.getLeft().getSoftwareCscName()!= null) {
                entry.put("softwareCscName", printableItem.getLeft().getSoftwareCscName());
            }
            if(printableItem.getLeft().getSoftwareVersion()!= null) {
                entry.put("softwareVersion", printableItem.getLeft().getSoftwareVersion());
            }
            if(printableItem.getLeft().getItemType()!= null) {
                entry.put("itemType", printableItem.getLeft().getItemType());
            }
            if(printableItem.getLeft().getDrawingRev()!= null) {
                entry.put("drawingRev", printableItem.getLeft().getDrawingRev());
            }
            if(printableItem.getLeft().getDrawingNumber()!= null) {
                entry.put("drawingNumber", printableItem.getLeft().getDrawingNumber());
            }
            if(printableItem.getLeft().getWhoModified()!= null) {
                entry.put("whoModified", printableItem.getLeft().getWhoModified());
            }
            if(printableItem.getLeft().getDateModified()!= null) {
                entry.put("dateModified", df.format(printableItem.getLeft().getDateModified()));
            }
            if(printableItem.getLeft().getQaConfirmed()!= null) {
                entry.put("qaConfirmed", printableItem.getLeft().getQaConfirmed());
            }
            if(printableItem.getLeft().getWhoQaConfirmed()!= null) {
                entry.put("whoQaConfirmed", printableItem.getLeft().getWhoQaConfirmed());
            }
            if(printableItem.getLeft().getSupplier()!= null) {
                entry.put("supplier", printableItem.getLeft().getSupplier());
            }
            if(printableItem.getLeft().getFaiNumber()!= null) {
                entry.put("faiNumber", printableItem.getLeft().getFaiNumber().toString());
            }
            if(printableItem.getLeft().getLlPartPlanner()!= null) {
                entry.put("llPartPlanner", printableItem.getLeft().getLlPartPlanner());
            }
            if(printableItem.getLeft().getPhantomNextAssembly()!= null) {
                entry.put("phantomNextAssembly", printableItem.getLeft().getPhantomNextAssembly());
            }
            if(printableItem.getLeft().getEcpNumber()!= null) {
                entry.put("ecpNumber", printableItem.getLeft().getEcpNumber());
            }
            if(printableItem.getLeft().getInventoryItemNumber()!= null) {
                entry.put("inventoryItemNumber", printableItem.getLeft().getInventoryItemNumber());
            }
            if (printableItem.getLeft().getContainer() != null) {
                entry.put("container", printableItem.getLeft().getContainer());
            }
            if (printableItem.getLeft().getLlInventoryItemNumber() != null) {
                entry.put("llInventoryItemNumber", printableItem.getLeft().getLlInventoryItemNumber());
            }
            if (printableItem.getLeft().getTraceByInventoryItemNumber() != null) {
                entry.put("traceByInventoryItemNumber", printableItem.getLeft().getTraceByInventoryItemNumber());
            }
            if (printableItem.getLeft().getShelfLifeExpiration() != null) {
                entry.put("shelfLifeExpiration", printableItem.getLeft().getShelfLifeExpiration().toString());
            }
            if (printableItem.getLeft().getShelfLifeWipExpiration() != null) {
                entry.put("shelfLifeWipExpiration", printableItem.getLeft().getShelfLifeWipExpiration().toString());
            }
            if (printableItem.getLeft().getCureStepOrder() != null) {
                entry.put("cureStepOrder", printableItem.getLeft().getCureStepOrder().toString());
            }
            if (printableItem.getLeft().getCureSubStepOrder() != null) {
                entry.put("cureSubStepOrder", printableItem.getLeft().getCureSubStepOrder().toString());
            }
            if(printableItem.getLeft().getParentId() != 0) {
                String folderPath = printableItem.getRight();
                if (topLevelFolderPath != null) {
                    folderPath = folderPath.replace(topLevelFolderPath + File.separator, "");
                }
                entry.put("folderLocation", folderPath);
            }
            if (!isNull(llsnToCustomData.get(printableItem.getLeft().getLlsn()))) {
                List<TraceableCustomData> lowerLevelCustomData = llsnToCustomData.get(printableItem.getLeft().getLlsn());
                for (TraceableCustomData customData : lowerLevelCustomData) {
                    Long elementId = customData.getElementId();
                    entry.put(elementId.toString(), getStringFromTraceableCustomData(customData));
                }
            }
            entries.add(entry);
        }
        return entries;
    }

    public ReportResponseDTO traceableConfigurationPrintFunction(TraceableConfigurationReportRequestDTO request) throws Exception, Throwable {
        ReportResponseDTO response = new ReportResponseDTO();
        String webAppContextPath = context.getRealPath("");
        String compiledReportFilePath = webAppContextPath + "WEB-INF" + File.separator + "reports" + File.separator + "generatedReports" + File.separator + "tracebleConfigReports";
        String topLevelFolderName = prepareZipFileNameForTcReport(request.getSelectedIndenturedRecord());
        String strDate = getCurrentLocalDateTimeStamp();
        String topLevelTempFolderPath = compiledReportFilePath + File.separator + topLevelFolderName + "_" + strDate;
        String topLevelFolderPath = topLevelTempFolderPath + File.separator + topLevelFolderName;
        Map<String, Integer> duplicateCount = new HashMap<>();
        List<Pair <TraceableIndenturedTreeView, String>> printableList = new ArrayList();
        boolean directoriesCreated = createDirectories(topLevelFolderPath, request.getSelectedIndenturedRecord(), printableList, request.getTraceableIndenturedTreeView(), duplicateCount);
        try {
            if(directoriesCreated) {
                logger.info("Folder Structure created");
                ReportResponseDTO pdfReport = generateTraceableConfigurationReport(topLevelFolderPath, request, printableList);
                ReportResponseDTO csvReport = traceableConfigurationCsvGenerate(topLevelFolderPath, request, printableList);
                writePdf(topLevelFolderPath + File.separator + pdfReport.getFilename(), pdfReport.getAttachment());
                writeCsv(topLevelFolderPath + File.separator + csvReport.getFilename(), csvReport.getAttachment());

                SnSetupDTO snSetup = snSetUpDAO.getSnSetup(request.getSelectedIndenturedRecord().getBusinessUnit());
                if("T".equals(snSetup.getIncludeWoTravelerInGenealogy()) && request.isIncludeWoTravelerReport()) {
                    includeWoTravelerReportInGenealogyForHeader(request.getSelectedIndenturedRecord(), topLevelFolderPath,
                            request.isIncludeBatchData(), request.isIncludeInstructions(), request.isIncludeTimeCharges(),
                            request.isPrintRelatedAttachments(), request.isPrintRelatedAttachmentsAndLinkedDm());
                }

                populateSubFoldersWithReport(printableList, request);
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
            }
        } catch (Exception e) {
            throw e;
        }
        return response;
    }

    private void deleteEmptyDirectorys(File levelDir) {
        File[] listofFiles = levelDir.listFiles();
        for (int j = 0; j < listofFiles.length; j++) {
            File file = listofFiles[j];
            if(file.isDirectory()) {
                deleteEmptyDirectorys(file);
            }
            if (file.length() == 0) {
                file.delete();
            }
        }
    }

    public Long findLevelForLowerRecord(TraceableIndenturedTreeView currentRecord, List<TraceableIndenturedTreeView> treeList) {
        Long level = new Long(0);
        Long currentParentId = currentRecord.getParentId();
        while(currentRecord != null && currentParentId != 0) {
            level += 1;
            currentRecord = findSpecificRecordByKeyIdFromTreeList(currentParentId, treeList);
            currentParentId = currentRecord.getParentId();
        }
        return level;
    }

    private void populateSubFoldersWithReport(List<Pair <TraceableIndenturedTreeView, String>> printableList, TraceableConfigurationReportRequestDTO request) throws Exception, IOException, Throwable {
        Map<Long, ReportResponseDTO> ncReportMap = new HashMap<>();
        Map<Long, ReportResponseDTO> riReportMap = new HashMap<>();
        Map<Long, ReportResponseDTO> ipReportMap = new HashMap<>();
        Map<String, ReportResponseDTO> travelerReportMap = new HashMap<>();
        Map<Long, List<AttachmentRequestDTO> > ncAttachmentMap = new HashMap<>();
        Map<Long, List<AttachmentRequestDTO> > riAttachmentMap = new HashMap<>();
        Map<Long, List<AttachmentRequestDTO> > ipAttachmentMap = new HashMap<>();
        for(Pair <TraceableIndenturedTreeView, String> printableItem : printableList) {
            String partNumber = printableItem.getLeft().getUlsn() == 0 ? printableItem.getLeft().getLlPartNumber() : printableItem.getLeft().getUlPartNumber();
            String serialNumber = printableItem.getLeft().getUlsn() == 0 ? printableItem.getLeft().getLlSerialNumber() : printableItem.getLeft().getUlSerialNumber();
            String lotCode = printableItem.getLeft().getUlsn() == 0 ? printableItem.getLeft().getLotCode() : printableItem.getLeft().getUlLotCode();
            String heatCode = printableItem.getLeft().getUlsn() == 0 ? printableItem.getLeft().getHeatCode() : printableItem.getLeft().getUlHeatCode();
            String dateCode = printableItem.getLeft().getUlsn() == 0 ? printableItem.getLeft().getDateCode() : printableItem.getLeft().getUlDateCode();
            String receiverNumber = printableItem.getLeft().getUlsn() == 0 ? printableItem.getLeft().getReceiverNumber() : printableItem.getLeft().getUlReceiverNumber();
            String businessUnit = printableItem.getLeft().getBusinessUnit();
            boolean isTraceabilityAvailable = !isNullorEmpty(partNumber) && (!isNullorEmpty(serialNumber) || !isNullorEmpty(lotCode) || !isNullorEmpty(heatCode) || !isNullorEmpty(dateCode));
            if (request.isGenerateNC() && isTraceabilityAvailable) {
                List<Nonconform> ncList = nonconformanceDAO.getNcList(partNumber, serialNumber, lotCode, heatCode, dateCode, businessUnit, true);
                for (Nonconform nc : ncList) {
                    String fileName = nc.getNcPn() + "_" + "NC" + "_" + nc.getNcnumber();
                    fileName = reportService.removeSpecialCharacters(fileName);
                    String filePath = printableItem.getRight() + File.separator + fileName;
                    NcKeyDataDTO ncReq = new NcKeyDataDTO();
                    ncReq.setNcsn(nc.getNcsn());
                    ncReq.setNcType(nc.getNcType());
                    ncReq.setBusinessUnit(request.getBusinessUnit());
                    ncReq.setSerialNum(serialNumber);
                    ncReq.setDateCode(dateCode);
                    ncReq.setHeatCode(heatCode);
                    ncReq.setLotCode(lotCode);
                    if(nonconformanceReportService.skipNcReport(ncReq)){
                        continue;
                    }
                    if(ncReportMap.containsKey(nc.getNcsn())) {
                        ReportResponseDTO reportResponse = ncReportMap.get(nc.getNcsn());
                        List<AttachmentRequestDTO> attachmentRequestList = ncAttachmentMap.get(nc.getNcsn());
                        writePdf(filePath + ".pdf", reportResponse.getAttachment());
                        downloadAttachments(filePath, request.getBusinessUnit(), attachmentRequestList);
                    } else {
                        List<Long> attachmentList = new ArrayList<>();
                        ReportResponseDTO response = nonconformanceReportService.generateNcReport(ncReq, attachmentList);
                        writePdf(filePath + ".pdf", response.getAttachment());
                        List<AttachmentRequestDTO> attachmentRequestList = prepareAttachmentRequestDTO(attachmentList, request.getBusinessUnit(), "NC");
                        downloadAttachments(filePath, request.getBusinessUnit(), attachmentRequestList);
                        ncReportMap.put(nc.getNcsn(), response);
                        ncAttachmentMap.put(nc.getNcsn(), attachmentRequestList);
                    }
                }

            }
            if (request.isGenerateRI() && (isTraceabilityAvailable  || !isNullorEmpty(receiverNumber))) {
                List<RiRecord> riList = itemDAO.getRiRecordsForTraceeableConfigurationReport(receiverNumber, partNumber, serialNumber, lotCode, heatCode, dateCode, businessUnit);
                for (RiRecord ri : riList) {
                    String filePath =  printableItem.getRight() + File.separator + ri.getPartNumber() + "_" + "RI" + "_" + ri.getReceiverNum();
                    if(riReportMap.containsKey(ri.getRisn())) {
                        ReportResponseDTO reportResponse = riReportMap.get(ri.getRisn());
                        List<AttachmentRequestDTO> attachmentRequestList = riAttachmentMap.get(ri.getRisn());
                        writePdf(filePath + ".pdf", reportResponse.getAttachment());
                        downloadAttachments(filePath, request.getBusinessUnit(), attachmentRequestList);
                    } else {
                        List <AttachmentRequestDTO> attachmentList = new ArrayList<>();
                        ReceivingInspectionRecordRequestDTO riReportRequest = new ReceivingInspectionRecordRequestDTO();
                        String webAppContextPath = context.getRealPath("");
                        String riCompiledReportFilePath = webAppContextPath + File.separator+"WEB-INF"+File.separator+"reports"+File.separator+"riReport" + File.separator + "RIReport_1.jasper";
                        riReportRequest.setBusinessUnit(request.getBusinessUnit());
                        List risnList = new ArrayList<>();
                        risnList.add(ri.getRisn());
                        // The previous report had identification, result, purchase details and sql query sections
                        // Stopping other sections from showing
                        riReportRequest.setIncludeInspectionCriteria(true);
                        riReportRequest.setIncludeImageOnHeader(false);
                        riReportRequest.setIncludeToolNumbersList(false);
                        riReportRequest.setPrintRelatedAttachments(false);
                        riReportRequest.setIncludePurchasingDetail(true);
                        riReportRequest.setShowSqlQueryOnReport(true);
                        riReportRequest.setIncludeDetailedMeasurement(false);
                        riReportRequest.setRisnList(risnList);
                        riReportRequest.setReportOption("selectedCurRi");
                        riReportRequest.setRisn(ri.getRisn());
                        ReportResponseDTO response = receivingInspectionCodeMaintenanceService.fillRiReport(riCompiledReportFilePath, riReportRequest, attachmentList);
                        downloadAttachments(filePath, request.getBusinessUnit(), attachmentList);
                        writePdf(filePath + ".pdf", response.getAttachment());
                        riReportMap.put(ri.getRisn(), response);
                        riAttachmentMap.put(ri.getRisn(), attachmentList);
                    }
                }
            }
            if (request.isGenerateIP() && isTraceabilityAvailable) {
                List<Long> ipList = itemDAO.getIp(partNumber, serialNumber, lotCode, heatCode, dateCode, businessUnit);
                for (Long ipsn : ipList) {
                    String filePath = printableItem.getRight()  + File.separator + partNumber + "_" + "IP" + "_" + ipsn;
                    if (ipReportMap.containsKey(ipsn)) {
                        ReportResponseDTO reportResponse = ipReportMap.get(ipsn);
                        List<AttachmentRequestDTO> attachmentRequestList = ipAttachmentMap.get(ipsn);
                        writePdf(filePath + ".pdf", reportResponse.getAttachment());
                        downloadAttachments(filePath, request.getBusinessUnit(), attachmentRequestList);
                    } else {
                        List<Long> attachmentList = new ArrayList<>();
                        ReportResponseDTO response = inspectionService.generateRiReport(ipsn, printableItem.getLeft().getBusinessUnit(), attachmentList);
                        writePdf(filePath + ".pdf", response.getAttachment());
                        List<AttachmentRequestDTO> attachmentRequestList = prepareAttachmentRequestDTO(attachmentList, request.getBusinessUnit(), "IP");
                        downloadAttachments(filePath, request.getBusinessUnit(), attachmentRequestList);
                        ipReportMap.put(ipsn, response);
                        ipAttachmentMap.put(ipsn, attachmentRequestList);
                    }
                }
            }
            SnSetupDTO snSetup = snSetUpDAO.getSnSetup(request.getSelectedIndenturedRecord().getBusinessUnit());
            if("T".equals(snSetup.getIncludeWoTravelerInGenealogy()) && request.isIncludeWoTravelerReport()) {
                includeWoTravelerReportInGenealogy(travelerReportMap, printableItem, partNumber, serialNumber, lotCode,
                        request.isIncludeBatchData(), request.isIncludeInstructions(), request.isIncludeTimeCharges(),
                        request.isPrintRelatedAttachments(), request.isPrintRelatedAttachmentsAndLinkedDm());
            }
        }
    }

    private void includeWoTravelerReportInGenealogyForHeader(TraceableIndenturedTreeView viewIndentureTopRow, String topLevelPath,
                                                             boolean includeBatchData, boolean includeInstructions, boolean includeTimeCharges,
                                                             boolean printRelatedAttachments, boolean printRelatedAttachmentsAndLinkedDm) throws Exception {
        Pair<TraceableIndenturedTreeView, String> printableItem = new Pair<>(viewIndentureTopRow, topLevelPath);
        Map<String, ReportResponseDTO> travelerReportMap = new HashMap<>();
        includeWoTravelerReportInGenealogy(travelerReportMap, printableItem, viewIndentureTopRow.getPartNumber(),
                viewIndentureTopRow.getSerialNumber(), viewIndentureTopRow.getLotCode(), includeBatchData, includeInstructions,
                includeTimeCharges, printRelatedAttachments, printRelatedAttachmentsAndLinkedDm);
    }

    private void includeWoTravelerReportInGenealogy(Map<String, ReportResponseDTO> travelerReportMap,
                                                    Pair<TraceableIndenturedTreeView, String> printableItem,
                                                    String partNumber, String serialNumber, String lotCode,
                                                    boolean includeBatchData, boolean includeInstructions, boolean includeTimeCharges,
                                                    boolean printRelatedAttachments, boolean printRelatedAttachmentsAndLinkedDm) throws Exception {
        String workOrder = getWorkOrderForTravelerReport(printableItem.getLeft().getWorkOrder(),
                lotCode, serialNumber, partNumber, printableItem.getLeft().getBusinessUnit());

        WorkOrderQueryRequestDTO travelerReportRequest = new WorkOrderQueryRequestDTO();
        travelerReportRequest.setWorkOrder(workOrder);
        travelerReportRequest.setBusinessUnit(printableItem.getLeft().getBusinessUnit());
        travelerReportRequest.setIncludeBatchData(includeBatchData);
        travelerReportRequest.setIncludeInstructions(includeInstructions);
        travelerReportRequest.setIncludeTimeCharges(includeTimeCharges);
        travelerReportRequest.setPrintRelatedAttachments(printRelatedAttachments);
        travelerReportRequest.setPrintRelatedAttachmentsAndLinkedDm(printRelatedAttachmentsAndLinkedDm);
        String fileName = workOrder + "_" + "Traveler report";
        fileName = reportService.removeSpecialCharacters(fileName);
        String filePath = printableItem.getRight()  + File.separator + fileName;
        if(travelerReportMap.containsKey(workOrder)){
            filePath += travelerReportMap.get(workOrder).getFilename().endsWith(".zip") ? ".zip" : ".pdf";
            reportService.writeToOutputStream(filePath + ".zip", travelerReportMap.get(workOrder).getAttachment());
        }else if(!isNullorEmpty(workOrder)){
            ReportResponseDTO response = workOrderService.checkForPrintableTravellerReports(travelerReportRequest);
            if(isNullorEmpty(response.getMessage())){
                response = workOrderService.generateWorkOrderTravelerReport(travelerReportRequest);
                filePath += response.getFilename().endsWith(".zip") ? ".zip" : ".pdf";
                reportService.writeToOutputStream(filePath, response.getAttachment());
                travelerReportMap.put(workOrder, response);
            }
        }
    }

    private String getWorkOrderForTravelerReport(String workOrder, String lotCode, String serialNum,
                                                 String partNumber, String businessUnit){
        if(isNullorEmpty(workOrder) && !isNullorEmpty(lotCode)){
            List<String> businessUnitList = businessUnitDAO.getBusinessUnitList(businessUnit);
            List<GWorkOrders> workOrderList = workOrderDAO.getWorkOrders(Arrays.asList(new String[]{lotCode}),
                    "A", businessUnitList);
            if(!isNull(workOrderList) && !workOrderList.isEmpty()){
                workOrder = workOrderList.get(0).getWorkOrder();
            }
        }

        if(isNullorEmpty(workOrder)){
            GSerialAssign gSerialAssign = gSerialAssignDAO.getGSerialAssignRecord(serialNum, partNumber, businessUnit);
            if(!isNull(gSerialAssign)){
                workOrder = gSerialAssign.getWorkOrder();
            }
        }

        return workOrder;
    }

    public LowerLevelListResponseDTO getAllLowerLevelListByPN(GetTcBomRecordsRequestDTO req) {
        LowerLevelListResponseDTO response = new LowerLevelListResponseDTO();
        //Need to Child BU on MBU Item Update
        List<String> buList = businessUnitService.getChildParentBusinessUnitList(req.getBusinessUnit());
        List<Object[]> objList = itemDAO.getAllLowerLevelListByPN(buList, req.getPartNumber());
        List<SnLowerLevelByPnDTO> lowerLevelList = new ArrayList<>();
        for (Object[] obj : objList) {
            int i = 0;
            SnLowerLevelByPnDTO snObj = new SnLowerLevelByPnDTO();
            snObj.setSnLowerLevelpk(((Number) obj[i++]).longValue());
            snObj.setLlUlsn(((Number) obj[i++]).longValue());
            snObj.setLlPartNumber((String) obj[i++]);
            snObj.setLlPartPlanner((String) obj[i++]);
            snObj.setTraceByDateCode((String) obj[i++]);
            snObj.setTraceByHeatCode((String) obj[i++]);
            snObj.setTraceByLotCode((String) obj[i++]);
            snObj.setTraceByReceiverNumber((String) obj[i++]);
            snObj.setTraceBySerialNumber((String) obj[i++]);
            snObj.setTraceByShelfLife((String) obj[i++]);
            snObj.setTraceByTraceCode((String) obj[i++]);
            snObj.setTraceByUid((String) obj[i++]);
            snObj.setTraceByWorkOrder((String) obj[i++]);
            if (obj[i] != null) {
                snObj.setLifeCycleDuration(((Number) obj[i]).longValue());
            }
            ++i;
            snObj.setTimeControlledItem((String) obj[i++]);
            snObj.setSoftwareRequired((String) obj[i++]);
            snObj.setSoftwareType((String) obj[i++]);
            snObj.setItemType((String) obj[i++]);
            snObj.setSnUpperLevelpk(((Number) obj[i++]).longValue());
            snObj.setUlPartNumber((String) obj[i++]);
            snObj.setUlPartPlanner((String) obj[i++]);
            snObj.setUlPartRev((String) obj[i++]);
            snObj.setUlWorkOrder((String) obj[i++]);
            snObj.setTraceByInventoryItemNumber((String) obj[i++]);
            snObj.setBusinessUnit((String) obj[i++]);
            lowerLevelList.add(snObj);
        }
        response.setSnLowerLevelList(lowerLevelList);
        return response;
    }

    public BaseDTO updateTcBomRecordsForItemMasterTcReqChange(UpdateTcBomRecordsRequestDTO req) throws Exception {
        BaseDTO response = new BaseDTO();
        List<Long> lowerLevelPkList = req.getLowerLevelPkList();
        GetItemMasterQueryResponseObject itemMaster = req.getItemMaster();
        SnSetupDTO snSetup = snSetupDAO.getSnSetup(req.getBusinessUnit());

        Date currentDate = dateUtils.getCurrentUTCDate();
        List<SnBomUpper> snUpperLevelList = itemDAO.getSnBomUpperByPk(req.getUpperLevelPkList());
        for (SnBomUpper oldUpperLevel : snUpperLevelList) {
            BigDecimal newUlRev = oldUpperLevel.getUlRev().add(new BigDecimal("0.001"));

            long newBomRevision = oldUpperLevel.getBomRevision() == null ? 0 : oldUpperLevel.getBomRevision();
            if ("T".equals(snSetup.getIncrementBomRevisionTrace())) {
                ++newBomRevision;
            }

            oldUpperLevel.setWhoModified(userInfo.getLoginId());
            oldUpperLevel.setDateModified(currentDate);

            SnBomUpper newUpperLevel = new SnBomUpper();
            BeanUtils.copyProperties(newUpperLevel, oldUpperLevel);

            oldUpperLevel.setRStatus("I");

            newUpperLevel.setSnBomUpperPk(0);
            newUpperLevel.setUlRev(newUlRev);
            newUpperLevel.setBomRevision(newBomRevision);

            List<SnBomLower> snBomLowerForSave = new ArrayList<>();
            List<SnBomLower> snLowerLevelList = itemDAO.getsnBomLowerList(oldUpperLevel.getBusinessUnit(), oldUpperLevel.getUlsn(), oldUpperLevel.getUlRev());
            for (SnBomLower oldLowerLevel : snLowerLevelList) {
                SnBomLower newLowerLevel = new SnBomLower();
                BeanUtils.copyProperties(newLowerLevel, oldLowerLevel);

                newLowerLevel.setUlRev(newUlRev);
                newLowerLevel.setSnBomLowerPk(0);
                if(isNull(newLowerLevel.getSnBomLowerExt())) {
                    newLowerLevel.setSnBomLowerExt(new SnBomLowerExt());
                    newLowerLevel.getSnBomLowerExt().setTraceByInventoryItemNumber("F");
                }
                newLowerLevel.getSnBomLowerExt().setSnBomLower(newLowerLevel);
                newLowerLevel.getSnBomLowerExt().setSnBomLowerPk(0);
                if (lowerLevelPkList.contains(oldLowerLevel.getSnBomLowerPk())) {
                    newLowerLevel.setTraceByDateCode(itemMaster.getTraceByDateCode());
                    newLowerLevel.setTraceByHeatCode(itemMaster.getTraceByHeatCode());
                    newLowerLevel.setTraceByLotCode(itemMaster.getTraceByLotCode());
                    newLowerLevel.setTraceByReceiverNumber(itemMaster.getTraceByReceiverNumber());
                    newLowerLevel.setTraceBySerialNumber(itemMaster.getTraceBySerialNumber());
                    newLowerLevel.setTraceByShelfLife(itemMaster.getTraceByShelfLife());
                    newLowerLevel.setTraceByUid(itemMaster.getTraceByUid());
                    newLowerLevel.setTraceByTraceCode(itemMaster.getTraceByTraceCode());
                    newLowerLevel.setTraceByWorkOrder(itemMaster.getTraceByWorkOrder());
                    newLowerLevel.setTraceByInventoryItemNumber(itemMaster.getTraceByInventoryItemNumber());
                    newLowerLevel.getSnBomLowerExt().setTraceByInventoryItemNumber(itemMaster.getTraceByInventoryItemNumber());
                }
                snBomLowerForSave.add(newLowerLevel);
            }

            itemDAO.updateTraceableBom(newUpperLevel, snBomLowerForSave, oldUpperLevel);
        }

        return response;
    }

    private void writePdf(String filePath, byte[] pdfData) throws FileNotFoundException, IOException {
        try {
            OutputStream pdfOutStream = new FileOutputStream(filePath);
            pdfOutStream.write(pdfData);
            pdfOutStream.close();
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
        }
    }

    private String getCurrentLocalDateTimeStamp() {
        return LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyy-MM-dd HH-mm-ss-SSS"));
    }

    private void writeCsv(String filePath, byte[] csvData) throws FileNotFoundException, IOException {
        OutputStream pdfOutStream = new FileOutputStream(filePath);
        pdfOutStream.write(csvData);
        pdfOutStream.close();
    }

    private String prepareZipFileNameForTcReport(TraceableIndenturedTreeView treeItem) {
        String partNumber;
        String serialNumber;
        String lotCode;
        String inventoryNumber;
        if(treeItem.getUlsn() > 0) {
            partNumber = treeItem.getUlPartNumber();
            serialNumber = treeItem.getUlSerialNumber();
            lotCode = treeItem.getUlLotCode();
            inventoryNumber = treeItem.getInventoryItemNumber();
        } else {
            partNumber = treeItem.getLlPartNumber();
            serialNumber = treeItem.getLlSerialNumber();
            lotCode = treeItem.getLotCode();
            inventoryNumber = treeItem.getLlInventoryItemNumber();
        }
        String folderName = partNumber != null ? partNumber: "";
        String traceability = "";
        if("T".equals(treeItem.getTraceBySerialNumber())) {
            traceability += serialNumber != null ? ("-" + serialNumber) : "";
        }
        if("T".equals(treeItem.getTraceByInventoryItemNumber())) {
            traceability += inventoryNumber != null ? ("-" + inventoryNumber) : "";
        }
        if("F".equals(treeItem.getTraceBySerialNumber())
                && "F".equals(treeItem.getTraceByInventoryItemNumber())
                &&"T".equals(treeItem.getTraceByLotCode())) {
            traceability += lotCode != null ? ("-" + lotCode) : "";
        }
        return reportService.removeSpecialCharacters(folderName + traceability);
    }

    private String prepareFolderName(TraceableIndenturedTreeView treeItem) {
        String folderName = "";
        if (treeItem.getUlsn() > 0) {
            folderName = treeItem.getUlPartNumber() != null ? treeItem.getUlPartNumber() : ""
                    +"_"
                    + treeItem.getUlSerialNumber() != null ? treeItem.getUlSerialNumber() : ""
                    +"_"
                    + treeItem.getUlLotCode() != null ? treeItem.getUlLotCode() : "";
        } else {
            folderName = treeItem.getLlPartNumber() != null ? treeItem.getLlPartNumber() : ""
                    +"_"
                    + treeItem.getLlSerialNumber() != null ? treeItem.getLlSerialNumber() : ""
                    +"_"
                    + treeItem.getLotCode() != null ? treeItem.getLotCode() : "";
        }
        return reportService.removeSpecialCharacters(folderName);
    }

    private boolean createDirectories(String currentPath, TraceableIndenturedTreeView currentItem, List<Pair<TraceableIndenturedTreeView,
            String>> printableItemsList, List<TraceableIndenturedTreeView> treeList, Map<String, Integer>  duplicateFolderCount) {
        File file = new File(currentPath);
        if (!file.mkdirs()){
            return false;
        }
        printableItemsList.add(new Pair<>(currentItem, file.getAbsolutePath()));
        Set<Long> duplicateChild = new HashSet<>();
        for (TraceableIndenturedTreeView treeItem : treeList) {
            if (treeItem.getParentId().equals(currentItem.getKeyId())) {
                if (duplicateChild.contains(treeItem.getKeyId())) {
                    continue;
                } else {
                    duplicateChild.add(treeItem.getKeyId());
                }
                if(treeItem.getNcsn() > 0) {
                    printableItemsList.add(new Pair<>(treeItem, ""));
                } else {
                    String newPath = currentPath + File.separator + prepareFolderName(treeItem);
                    if (duplicateFolderCount.containsKey(newPath)) {
                        duplicateFolderCount.replace(newPath, (int) duplicateFolderCount.get(newPath) + 1);
                        newPath = newPath.concat(" (" + duplicateFolderCount.get(newPath).toString() + ")");
                    } else {
                        duplicateFolderCount.put(newPath, 0);
                    }
                    if (!createDirectories(newPath, treeItem, printableItemsList, treeList, duplicateFolderCount)) {
                        return false;
                    }
                }
            }
        }
        return true;
    }

    private SnBomUpper getSnBomUpperLevel(TcBOMUpdateRequestDTO req, List<String> businessUnits){
        SnBomUpper snBomUpper = new SnBomUpper();
        if(req.getUpper().getSnBomUpperPk() > 0){
            snBomUpper = itemDAO.getSnBomUpperByIdentifier(req.getUpper().getSnBomUpperPk());
        }else {
            snBomUpper = itemDAO.getsnBomUpperLevel(req.getUpper().getUlPartNumber(), req.getUpper().getWorkOrder(), req.getUpper().getUlPartRev(), businessUnits);
        }

        return snBomUpper;
    }

    private boolean isTraceableItem(LowerLevelResponseDTO lowerLevelRecord) {
        return (!isNullorEmpty(lowerLevelRecord.getTraceBySerialNumber()) && "T".equals(lowerLevelRecord.getTraceBySerialNumber()))
                ||  (!isNullorEmpty(lowerLevelRecord.getTraceByLotCode()) && "T".equals(lowerLevelRecord.getTraceByLotCode()))
                ||  (!isNullorEmpty(lowerLevelRecord.getTraceByDateCode()) && "T".equals(lowerLevelRecord.getTraceByDateCode()))
                ||  (!isNullorEmpty(lowerLevelRecord.getTraceByHeatCode()) && "T".equals(lowerLevelRecord.getTraceByHeatCode()))
                ||  (!isNullorEmpty(lowerLevelRecord.getTraceByInventoryItemNumber()) && "T".equals(lowerLevelRecord.getTraceByInventoryItemNumber()))
                ||  (!isNullorEmpty(lowerLevelRecord.getTraceByReceiverNumber()) && "T".equals(lowerLevelRecord.getTraceByReceiverNumber()))
                ||  (!isNullorEmpty(lowerLevelRecord.getTraceByShelfLife()) && "T".equals(lowerLevelRecord.getTraceByShelfLife()))
                ||  (!isNullorEmpty(lowerLevelRecord.getTraceByUid()) && "T".equals(lowerLevelRecord.getTraceByUid()))
                ||  (!isNullorEmpty(lowerLevelRecord.getTraceByWorkOrder()) && "T".equals(lowerLevelRecord.getTraceByWorkOrder()));
    }

    public void downloadAttachments(String filePath, String businessUnit, List <AttachmentRequestDTO> attachmentList) throws Exception{
        try {
            for (AttachmentRequestDTO attachmentGroup : attachmentList) {
                if (attachmentGroup.getAttachmentGrp() == 0) {
                    continue;
                }
                List<AttachmentResponseDTO> attachmentResponseList = receivingInspectionCodeMaintenanceService.getAttachmentListForReport(
                        attachmentGroup.getAttachmentGrp(), businessUnit, attachmentGroup.getModuleType());
                for (AttachmentResponseDTO attachmentResponse : attachmentResponseList) {
                    OutputStream attachmentOutputStream = new FileOutputStream(filePath + "_" + attachmentResponse.getFilename());
                    if (attachmentResponse.getAttachment() != null) {
                        attachmentOutputStream.write(attachmentResponse.getAttachment());
                    }
                    attachmentOutputStream.close();
                }
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
        }
    }

    public List<AttachmentRequestDTO> prepareAttachmentRequestDTO(List<Long> attachmentList, String businessUnit, String moduleType) {
        List<AttachmentRequestDTO> attachmentRequestList = new ArrayList<>();
        for(Long attachmentGroup : attachmentList) {
            AttachmentRequestDTO attachmentRequest = new AttachmentRequestDTO();
            attachmentRequest.setAttachmentGrp(attachmentGroup);
            attachmentRequest.setBusinessUnit(businessUnit);
            attachmentRequest.setrStatus("A");
            attachmentRequest.setModuleType(moduleType);
            attachmentRequestList.add(attachmentRequest);
        }
        return attachmentRequestList;
    }

    public TcShelfLifeUpdateDataResponseDTO getTcShelfLifeUpdateData(TcShelfLifeUpdateDataRequestDTO request) {
        TcShelfLifeUpdateDataResponseDTO response = new TcShelfLifeUpdateDataResponseDTO();
        GItemMaster itemMaster = itemDAO.getItemMaster(request.getPartNumber(), request.getBusinessUnit());
        GItemMasterExt itemMasterExt = itemDAO.getItemMasterExt(request.getPartNumber(), request.getBusinessUnit());
        if (!isNull(itemMaster)) {
            response.setPartNumber(itemMaster.getPartNumber());
            response.setShelfLife(itemMaster.getShelfLife());
        }
        if (!isNull(itemMasterExt)) {
            response.setRoomLifeMinutes(itemMasterExt.getRoomLifeMinutes());
        }
        SnSetupDTO snSetup = snSetupDAO.getSnSetup(request.getBusinessUnit());
        List<String> buList = new ArrayList<>();
        buList.add(request.getBusinessUnit());
        TcmInventory inventory = null;
        if (!isNullorEmpty(request.getWorkOrder()) && !snSetup.getSubstWorkOrder().equals(request.getWorkOrder())) {
            GWorkOrders workOrders = workOrderDAO.getGWorkOrder(request.getWorkOrder(), request.getBusinessUnit());
            inventory = tcmInventoryDAO.getTCMInventoryRecord(buList, workOrders.getPartNumber(),
                    request.getInventoryItemNumber(), null);
        }
        if (isNull(inventory) && !isNullorEmpty(request.getInventoryItemNumber())) {
            inventory = tcmInventoryDAO.getTCMInventory(buList, request.getInventoryItemNumber());
        }
        if (!isNull(inventory)) {
            response.setRemainingRoomMinutes(inventory.getRemainingRoomMinutes());
            response.setInventoryItemNumber(inventory.getInventoryItemNumber());
            response.setTcmInventoryPk(inventory.getTcmInventoryPk());
            response.setToolNum(inventory.getToolNum());
        }
        return response;
    }

    public TcLatestInventoryShelfLifeDataResponseDTO getLatestInventoryShelfLifeData(TcLatestInventoryShelfLifeDataRequestDTO request) {
        TcLatestInventoryShelfLifeDataResponseDTO response = new TcLatestInventoryShelfLifeDataResponseDTO();
        TcmInventory latestInventory = tcmInventoryDAO.getLatestInventoryByUpperLevelWorkOrder(request.getWorkOrderList(),
                request.getBusinessUnit());
        TcmInventory currentInventory = tcmInventoryDAO.getTCMInventory(request.getTcmInventoryPk());
        if ((!isNull(latestInventory) && !isNull(currentInventory)
                && latestInventory.getDateRevised().compareTo(currentInventory.getDateRevised()) > 0) || request.getTcmInventoryPk() == 0) {
            response.setLatestFound(true);
            response.setManufactureDate(latestInventory.getManufactureDate());
            response.setRemainingRoomMinutes(latestInventory.getRemainingRoomMinutes());
            response.setShelfLifeExpirationDate(latestInventory.getShelfLifeExpirationDate());
            response.setToolNum(latestInventory.getToolNum());
            response.setStockRoomLocation(latestInventory.getStockRoomLocation());
        } else {
            response.setLatestFound(false);
        }
        return response;
    }

    public BaseDTO updateInventoryFromTC(TcInventoryUpdateRequestDTO request) throws Exception {
        BaseDTO response = new BaseDTO();
        List<TcmInventory> inventoryList = null;
        if (request.getTcmInventoryPkList().size() > 0) {
            inventoryList = tcmInventoryDAO.getInventoryListByPks(request.getTcmInventoryPkList());
        }
        if (inventoryList != null) {
            for (TcmInventory inventory : inventoryList) {
                inventory.setShelfLifeExpirationDate(request.getShelfLifeExpirationDate());
                inventory.setRemainingRoomMinutes(request.getRemainingRoomMinutes());
                inventory.setManufactureDate(request.getManufactureDate());
                inventory.setToolNum(request.getToolNum());
                inventory.setDateRevised(dateUtils.getCurrentUTCDate());
                inventory.setRevisedBy(userInfo.getLoginId());
                inventory.setRevision(inventory.getRevision() + 1);
                inventory.setStockRoomLocation(request.getStockRoomLocation());
                tcmInventoryDAO.saveOrUpdateInventory(inventory, false);
                //transactionOut
                processTransactionOut(inventory);
            }
        }
        return response;
    }


    private void processTransactionOut(TcmInventory tcmInventory) throws Exception {
        List<String> businessUnitList = businessUnitDAO.getBusinessUnitList(tcmInventory.getBusinessUnit());
        List<TCMInventoryStatus> tcmInventoryStatusList = tcmInventoryStatusDAO.getDefaultForTraceConfigInventoryStatus(businessUnitList);
        if(tcmInventoryStatusList == null || tcmInventoryStatusList.isEmpty()) {
            return;
        }
        TCMInventoryStatus tcmInventoryStatus = null;
        for(TCMInventoryStatus inventoryStatus : tcmInventoryStatusList) {
            if(inventoryStatus.getBusinessUnit().equals(userInfo.getBusinessUnit())) {
                tcmInventoryStatus = inventoryStatus;
                break;
            }
        }
        if(tcmInventoryStatus == null) {
            tcmInventoryStatus = tcmInventoryStatusList.get(0);
        }

        tcmInventory.setInventoryStatus(tcmInventoryStatus.getTitle());
        GetInventoryRecordForTransactionOutResponseDTO request = prepareRequestDTOForTransactionOut(tcmInventory);
        request.setTransactionType("WorkOrder");
        temperatureControlledMaterialService.saveTcmTransactionOutRecord(request);
        tcmInventoryDAO.saveOrUpdateInventory(tcmInventory, false);
    }

    private GetInventoryRecordForTransactionOutResponseDTO prepareRequestDTOForTransactionOut(TcmInventory tcmInventory) throws Exception {
        GetInventoryRecordForTransactionOutResponseDTO requestDTO = new GetInventoryRecordForTransactionOutResponseDTO();
        List<IMInventoryTransactionRecordDTO> imInventoryTransactionRecordDTOList = new ArrayList<>();
        IMInventoryTransactionRecordDTO inventoryTransactionRecordDTO = new IMInventoryTransactionRecordDTO();
        BeanUtils.copyProperties(inventoryTransactionRecordDTO, tcmInventory);
        BeanUtils.copyProperties(requestDTO, tcmInventory);
        imInventoryTransactionRecordDTOList.add(inventoryTransactionRecordDTO);
        requestDTO.setInventoryList(imInventoryTransactionRecordDTOList);
        requestDTO.setLoginId(userInfo.getLoginId());
        return requestDTO;
    }


    public TcGetResponseDTO getTraceableConfiguration(TcGetLowerRequestDTO requestDTO) throws Exception {

        TcGetResponseDTO response = new TcGetResponseDTO();
        String busUnit = requestDTO.getBusinessUnit();
        if(StringUtils.isEmpty(busUnit)) {
            busUnit = userInfo.getBusinessUnit();
        }
        List<String> businessUnits = null;
        businessUnits = businessUnitService.getBusinessUnitList(busUnit);
        GBusinessUnit gbu = businessUnitDAO.getGBusinessUnit(busUnit);
        SnUpperLevelDTO snUpperLevelDto = null;

        // CRITICAL FIX (Phase 7): Check for workOrder + partNumber + serialNumber FIRST (Test/Inspection scenario)
        // This ensures unique config identification when all three parameters are available
        if (requestDTO.getWorkOrder() != null && requestDTO.getPartNumber() != null && requestDTO.getSerialNumber() != null) {
            snUpperLevelDto = traceableConfigurationListDAO.getTraceableConfigurationByTraceability(requestDTO, businessUnits);
        } else if (requestDTO.getPartNumber() != null && requestDTO.getSerialNumber() != null) {
            snUpperLevelDto = traceableConfigurationListDAO.getTraceableConfigurationBySerialNumberAndPartNumber(requestDTO.getSerialNumber(), requestDTO.getPartNumber(), requestDTO.getBusinessUnit(), businessUnits, requestDTO.getrStatus());
        } else if (requestDTO.getInventoryItemNumber() != null && requestDTO.getWorkOrder() != null && requestDTO.getLotCode() != null) {
            snUpperLevelDto = traceableConfigurationListDAO.getTraceableConfigurationByInventoryItemNumberWorkOrderANDLotCode(requestDTO.getWorkOrder(), requestDTO.getInventoryItemNumber(), requestDTO.getLotCode(), requestDTO.getBusinessUnit(), businessUnits, requestDTO.getrStatus());
        } else if (requestDTO.getUlsn() != 0) {
            snUpperLevelDto = traceableConfigurationListDAO.getTraceableConfigurationByUlsn(requestDTO.getUlsn(), busUnit, businessUnits, requestDTO.getrStatus());
        } else if (requestDTO.getReceiverNumber() != null || requestDTO.getIpsn() != null) {
            if (requestDTO.getLotCode() != null || requestDTO.getDateCode() != null || requestDTO.getHeatCode() != null || requestDTO.getTraceCode() != null) {
                snUpperLevelDto = traceableConfigurationListDAO.getTraceableConfigurationByReceiverNumberOrOtherCodes(requestDTO.getReceiverNumber(), requestDTO.getBusinessUnit(), businessUnits,
                        requestDTO.getrStatus(), requestDTO.getLotCode(), requestDTO.getDateCode(), requestDTO.getHeatCode(), requestDTO.getTraceCode(), requestDTO.getWorkOrder());
            } else if (requestDTO.getReceiverNumber() != null) {
                snUpperLevelDto = traceableConfigurationListDAO.getTraceableConfigurationByReceiverNumber(requestDTO.getReceiverNumber(), requestDTO.getBusinessUnit(), businessUnits, requestDTO.getrStatus());
            }
        } else if (requestDTO.getWorkOrder() != null && requestDTO.getPartNumber() !=/**/ null) {
            snUpperLevelDto = traceableConfigurationListDAO.getTraceableConfigurationByWorkOrderAndPartNumber(requestDTO.getWorkOrder(), requestDTO.getPartNumber(), requestDTO.getBusinessUnit(), businessUnits, requestDTO.getrStatus());
        }

        if(snUpperLevelDto == null) {
            response.setMessage("INVALID_UPPER_LEVEL_CONFIG");
        } else {
            if(snUpperLevelDto.getUlConfigMtsn() == null) {
                snUpperLevelDto.setUlConfigMtsn(0L);
            }
            List<LowerLevelResponseDTO> lowerLevelConfiguration = getLowerLevelConfiguration(snUpperLevelDto, businessUnits, gbu);
            if(!isNullorEmpty(snUpperLevelDto.getWorkOrder()) && lowerLevelConfiguration.size() > 0) {
                setAlterOperationFlag(lowerLevelConfiguration, snUpperLevelDto.getWorkOrder(), snUpperLevelDto.getBusinessUnit());
            }
            response.setSnUpperLevel(snUpperLevelDto);
            response.setLowerConfigurationList(lowerLevelConfiguration);
        }

        return response;
    }

    public TcGetResponseDTO getConfigurationForNonTraceableIP(TcGetLowerRequestDTO requestDTO) throws Exception {
        TcGetResponseDTO response = new TcGetResponseDTO();
        String busUnit = requestDTO.getBusinessUnit();
        if(StringUtils.isEmpty(busUnit)) {
            busUnit = userInfo.getBusinessUnit();
        }
        List<String> businessUnits = null;
        businessUnits = businessUnitService.getBusinessUnitList(busUnit);
        SnUpperLevelDTO snUpperLevelDto = null;

        if(requestDTO.getPartNumber() != null && requestDTO.getWorkOrder() != null) {
            snUpperLevelDto = traceableConfigurationListDAO.getTraceableConfigurationByWorkOrderAndPartNumber(requestDTO.getWorkOrder(), requestDTO.getPartNumber(), requestDTO.getBusinessUnit(), businessUnits, null);
        }
        if(snUpperLevelDto == null) {
            response.setMessage("NO_RECORD_FOUND");
        } else {
            if(snUpperLevelDto.getUlConfigMtsn() == null) {
                snUpperLevelDto.setUlConfigMtsn(0L);
            }
            response.setSnUpperLevel(snUpperLevelDto);
        }
        return response;
    }

    public TcGetResponseDTO getConfigurationForNonTraceableRI(TcGetLowerRequestDTO requestDTO) throws Exception {
        TcGetResponseDTO response = new TcGetResponseDTO();
        String busUnit = requestDTO.getBusinessUnit();
        if(StringUtils.isEmpty(busUnit)) {
            busUnit = userInfo.getBusinessUnit();
        }
        List<String> businessUnits = null;
        businessUnits = businessUnitService.getBusinessUnitList(busUnit);
        SnUpperLevelDTO snUpperLevelDto = null;

        if(requestDTO.getReceiverNumber() != null) {
            snUpperLevelDto = traceableConfigurationListDAO.getTraceableConfigurationByReceiverNumber(requestDTO.getReceiverNumber(), requestDTO.getBusinessUnit(), businessUnits, null);
        }
        if(snUpperLevelDto == null) {
            response.setMessage("NO_RECORD_FOUND");
        } else {
            if(snUpperLevelDto.getUlConfigMtsn() == null) {
                snUpperLevelDto.setUlConfigMtsn(0L);
            }
            response.setSnUpperLevel(snUpperLevelDto);
        }
        return response;
    }

    private  boolean isAlterOperation(GWorkOrderOperationSteps opStep){
        return ("A".equals(opStep.getOperationStatus()) && ("Y".equals(opStep.getAltOperation())));
    }

    private void setAlterOperationFlag(List<LowerLevelResponseDTO> lowerLevelConfiguration, String workOrder, String businessUnit) throws Exception {
        List<GWorkOrderOperationSteps> opStepListFromWO = workOrderDAO.getGWorkOrderOperationSteps(workOrder, businessUnit);
        for(LowerLevelResponseDTO lowerLevel : lowerLevelConfiguration) {
            for(GWorkOrderOperationSteps opStep : opStepListFromWO) {
                if(lowerLevel.getStepOrder() != null && opStep.getStepOrder()==lowerLevel.getStepOrder()
                        && (lowerLevel.getStepOrderSub() == null || opStep.getStepOrderSub() == lowerLevel.getStepOrderSub())){
                    lowerLevel.setAlterOperation(isAlterOperation(opStep));
                }
            }
        }
    }

    public TcGetResponseDTO getTcDrillDownData(TcGetLowerRequestDTO request) throws Exception {
        TcGetResponseDTO response = new TcGetResponseDTO();
        String busUnit = request.getBusinessUnit();
        if(StringUtils.isEmpty(busUnit)) {
            busUnit = userInfo.getBusinessUnit();
        }
        List<String> businessUnits = null;
        businessUnits = businessUnitService.getBusinessUnitList(busUnit);
        GBusinessUnit gbu = businessUnitDAO.getGBusinessUnit(busUnit);
        SnUpperLevelDTO snUpperLevelDto = traceableConfigurationListDAO.getTraceableConfigurationByTraceability(request, businessUnits);
        if(snUpperLevelDto == null) {
            response.setMessage("INVALID_UPPER_LEVEL_CONFIG");
        } else {
            if(snUpperLevelDto.getUlConfigMtsn() == null) {
                snUpperLevelDto.setUlConfigMtsn(0L);
            }
            List<LowerLevelResponseDTO> lowerLevelConfiguration = getLowerLevelConfiguration(snUpperLevelDto, businessUnits, gbu);
            response.setSnUpperLevel(snUpperLevelDto);
            response.setLowerConfigurationList(lowerLevelConfiguration);
        }

        return response;
    }

    public ValidateInventoryForSingleUseItemNumberResponseDTO validateLowerTcForSingleUseItemNumber(ValidateInventoryForSingleUseItemNumberRequestDTO request) {
        ValidateInventoryForSingleUseItemNumberResponseDTO response = new ValidateInventoryForSingleUseItemNumberResponseDTO();
        List<String> businessUnitList = businessUnitService.getRelatedBusinessUnits(request.getBusinessUnit());
        GItemMasterExt itemMasterExt = itemDAO.getItemMasterExt(request.getPartNumber(), businessUnitList);
        List<DuplicateInventoryForSingleUseItemNumberResultDTO> duplicateInventoryForMatAllocList = new ArrayList<>();
        if(!isNull(itemMasterExt) && "T".equals(itemMasterExt.getTreatInventoryAsSingleItem())) {
            duplicateInventoryForMatAllocList = traceableConfigurationListDAO.getDuplicateInventoryForLowerTCWarning(businessUnitList,
                                                    request.getInventoryItemNumber(), request.getPartNumber());
        }
        response.setDuplicateInventoryForSingleUseItemNumberList(duplicateInventoryForMatAllocList);

        return response;
    }

    public SnUpperLevelListRepsonseDTO getTcCompletionApprovalRecords(TcCompletionApprovalRecordsRequestDTO request) {
        SnUpperLevelListRepsonseDTO response = new SnUpperLevelListRepsonseDTO();
        response.setSnUpperLevelHistList(traceableConfigurationListDAO.getNonCompletedOrNonApprovedTraceableConfigurationList(request.getUpperLevelTcRequestDtoList()));
        return response;
    }

    public TcMassApproveCompleteResponseDTO massCompleteTc(TcMassCompleteRequestDTO request) throws SQLException {
        TcMassApproveCompleteResponseDTO response = new TcMassApproveCompleteResponseDTO();
        List<TcApprovePassFailResponseDTO> tcApproveList = new ArrayList<>();
        if (!ListUtils.isListNullOrEmpty(request.getUpperLevelListToComplete())) {
            List<Long> ulsnList = request.getUpperLevelListToComplete().stream().map(SnUpperLevel::getUlsn).collect(Collectors.toList());
            List<TraceableCustomData> customDataList = customElementDAO.getUpperAndLowerLevelCustomDataByUlsn(ulsnList, request.getBusinessUnit());
            Map<Long, List<TraceableCustomData>> ulsnToCustomData = ListUtils.groupList(customDataList, TraceableCustomData::getUlsn);
            CustomElementGetRequestDTO customElementGetReq = new  CustomElementGetRequestDTO(1, request.getSnSetupSn(), "SN", "tcDetail", 0, request.getBusinessUnit());
            CustomElementGetResponseDTO customElementGetResp = customDataCaptureService.getElementsByCustomRecord(customElementGetReq);
            Map<Long, GUiRecordsToElements> recordsToElementsMap = ListUtils.listToMap(customElementGetResp.getgUiRecordsToElements(), GUiRecordsToElements::getGUiElementsPk);

            for (SnUpperLevel upperLevel : request.getUpperLevelListToComplete()) {
                try {
                    // Validate Required Custom Element Data
                    boolean validationPassed = true;
                    List<TraceableCustomData> upperLevelCustomData = ulsnToCustomData.getOrDefault(upperLevel.getUlsn(), new ArrayList<>());
                    Map<Long, TraceableCustomData> customDataMap = ListUtils.listToMap(upperLevelCustomData, TraceableCustomData::getElementId);
                    if (request.getCustomElementIds() != null) {
                        for (Long elementId : request.getCustomElementIds()) {
                            TraceableCustomData customData = customDataMap.getOrDefault(elementId, new TraceableCustomData());
                            GUiRecordsToElements recToElem = recordsToElementsMap.get(customData.getElementId());
                            if (!isNull(recToElem) && "T".equals(recToElem.getIsRequired()) && (isNull(customData) ||
                                    (isNullorEmpty(customData.getTextValue()) && isNull(customData.getDateValue()) && isNull(customData.getNumberValue())))) {

                                validationPassed = false;
                                break;
                            }
                        }
                    }
                    if (!validationPassed) {
                        tcApproveList.add(new TcApprovePassFailResponseDTO(upperLevel.getUlsn(), false));
                        continue;
                    }
                    traceableConfigurationCompleteRequestDTO completeRequest = new traceableConfigurationCompleteRequestDTO();
                    completeRequest.setBusinessUnit(request.getBusinessUnit());
                    completeRequest.setSnUpperLevel(upperLevel);
                    TcGetResponseDTO completeResponse = traceableConfigurationComplete(completeRequest);
                    tcApproveList.add(new TcApprovePassFailResponseDTO(upperLevel.getUlsn(),
                            "T".equals(completeResponse.getSnUpperLevel().getIsConfigComplete())));
                } catch (Exception e) {
                    logger.error(e.getMessage(), e);
                    tcApproveList.add(new TcApprovePassFailResponseDTO(upperLevel.getUlsn(), false));
                }
            }
        }
        response.setTcApproveList(tcApproveList);
        return response;
    }

    public TcLowerLevelListsForMassCompleteResponseDTO getLowerLevelListByUlsnList(TcLowerLevelListsForMassCompleteRequestDTO request){
        TcLowerLevelListsForMassCompleteResponseDTO response = new TcLowerLevelListsForMassCompleteResponseDTO();
        List<TcGetResponseDTO> tcDetailListForUpperLevel = new ArrayList<>();
        if (!isNull(request.getUlsnList()) && !request.getUlsnList().isEmpty()) {
            for (Long ulsn : request.getUlsnList()) {
                TcGetLowerRequestDTO lowerRequest = new TcGetLowerRequestDTO();
                lowerRequest.setBusinessUnit(request.getBusinessUnit());
                lowerRequest.setUlsn(ulsn);
                try {
                    tcDetailListForUpperLevel.add(getTraceableConfiguration(lowerRequest));
                } catch (Exception e) {
                    logger.error(e.getMessage(), e);
                }
            }
        }
        response.setTcDetailListForUpperLevel(tcDetailListForUpperLevel);
        return response;
    }

    public UpperLevelConfigListResponseDTO getUpperLevelListForUpdateFromNc(GetUpperLevelForUpdateFromNcRequestDTO request) {
        UpperLevelConfigListResponseDTO response = new UpperLevelConfigListResponseDTO();
        List<SnUpperLevel> snUpperLevelList = new ArrayList<>();
        List<SnUpperLevel> upperLevelsForUpdate = new ArrayList<>();
        List<SnLowerLevel> lowerLevels = new ArrayList<>();
        if (!isNullorEmpty(request.getPartNumber()) && !request.getSerialNumberList().isEmpty()) {
            snUpperLevelList = traceableConfigurationListDAO.getUpperLevelListForUpdateFromNc(request.getSerialNumberList(), request.getPartNumber(), request.getBusinessUnit());
        }
        for (SnUpperLevel upperLevel : snUpperLevelList) {
            lowerLevels = traceableConfigurationListDAO.getLowerLevelForUpdateTcFromNc(upperLevel.getUlsn(), upperLevel.getUlRev(),
                    request.getSubAssySerialNumber(), request.getSubAssyPartNumber(), request.getBusinessUnit());
            if (!lowerLevels.isEmpty()) {
                 upperLevelsForUpdate.add(upperLevel);
            }
        }
        response.setSnUpperLevelList(upperLevelsForUpdate);
        return response;
    }

    public TraceableConfigurationUpdateLowerLevelResponseDTO updateConfigurationFromNc(UpdateTraceableConfigurationFromNcRequestDTO request) throws Exception {
        TraceableConfigurationUpdateLowerLevelResponseDTO response = new TraceableConfigurationUpdateLowerLevelResponseDTO();
        SnUpperLevel snUpperLevel = itemDAO.getSnUpperLevel(request.getBusinessUnit(), request.getUlsn(), request.getUlRev());
        RecordLockStatusDTO upperLevelLockStatus = recordLockingService.getRecordLockStatus(snUpperLevel.getUlsn(), "SN", userInfo.getLoginId(), snUpperLevel.getBusinessUnit(), false);
        if (upperLevelLockStatus.isIsLocked()) {
            response.setMessage("ASSOCIATED_UPPER_LEVEL_TRACEABLE_CONFIGURATION_IS_LOCKED_AND_CANNOT_BE_UPDATED");
        } else {
            recordLockingService.lockRecord(snUpperLevel.getUlsn(), "SN", userInfo.getLoginId(), snUpperLevel.getBusinessUnit(), false);
            TraceableConfigurationUpdateLowerLevelRequestDTO updateConfigRequestDTO = perpareLowerLevelsForUpdateBasedOnUpdateOption(request, snUpperLevel);
            response = updateLowerLevel(updateConfigRequestDTO);
            recordLockingService.unLockRecord(snUpperLevel.getUlsn(), "SN", userInfo.getLoginId(), snUpperLevel.getBusinessUnit());
        }
        return response;
    }

    public TraceableConfigurationUpdateLowerLevelRequestDTO perpareLowerLevelsForUpdateBasedOnUpdateOption(UpdateTraceableConfigurationFromNcRequestDTO request,
                                                                                            SnUpperLevel upperLevel) throws Exception {

        TraceableConfigurationGetResponseDTO lowerLevelGetReqDTO = new TraceableConfigurationGetResponseDTO();
        lowerLevelGetReqDTO.setUlsn(upperLevel.getUlsn());
        lowerLevelGetReqDTO.setUlRev(upperLevel.getUlRev());
        lowerLevelGetReqDTO.setBusinessUnit(upperLevel.getBusinessUnit());
        List<LowerConfigurationDTO> lowerLevelConfigurations = loadLowerLevel(lowerLevelGetReqDTO);
        NcTypeExtDTO ncType = ncTypeDAO.getNcTypeExtDTO(request.getNcType(), request.getNcTypeRev(), request.getNcBusinessUnit());

        TraceableConfigurationUpdateLowerLevelRequestDTO prepareRequestDtoForUpdatingConfig = new TraceableConfigurationUpdateLowerLevelRequestDTO();
        prepareRequestDtoForUpdatingConfig.setUlsn(upperLevel.getUlsn());
        prepareRequestDtoForUpdatingConfig.setUlRev(upperLevel.getUlRev());
        prepareRequestDtoForUpdatingConfig.setBusinessUnit(upperLevel.getBusinessUnit());
        prepareRequestDtoForUpdatingConfig.setLoginId(userInfo.getLoginId());

        List<LowerConfigurationDTO> lowerLevelsForUpdate = new ArrayList<>();
        for (LowerConfigurationDTO lowerLevelConfig : lowerLevelConfigurations) {
            if (request.getSubAssySerialNumber().equals(lowerLevelConfig.getLlSerialNumber())) {
                if ("removeLlSerialNumber".equals(request.getUpdateOption())) {
                    setLowerLevelFieldsForRemoveLLSerial(lowerLevelConfig, ncType.getAllowConfigUpdateWo());
                } else if ("removeAndReplaceLlSerialNumber".equals(request.getUpdateOption())) {
                    setLowerLevelFieldsForRemoveAndReplaceLLSerial(lowerLevelConfig, request.getReplaceSerialNumber(),
                            request.getReplacePartNumber(), request.getBusinessUnit(), ncType.getAllowConfigUpdateWo());
                } else if ("removeAndReplaceLlPartAndSerialNumber".equals(request.getUpdateOption())) {
                    setLowerLevelFieldsForRemoveAndReplaceLLPartAndSerial(lowerLevelConfig, request.getReplaceSerialNumber(),
                            request.getReplacePartNumber(), request.getBusinessUnit(), ncType.getAllowConfigUpdateWo());
                }
            }
            lowerLevelConfig.setIsModified(true);
            lowerLevelsForUpdate.add(lowerLevelConfig);
        }
        prepareRequestDtoForUpdatingConfig.setLowerConfigurationList(lowerLevelsForUpdate);
        return prepareRequestDtoForUpdatingConfig;
    }

    private void setLowerLevelFieldsForRemoveLLSerial(LowerConfigurationDTO lowerLevelConfig, String allowConfigUpdateWo) {
        lowerLevelConfig.setLlSerialNumber(null);
        if ("T".equals(allowConfigUpdateWo) && !isNullorEmpty(lowerLevelConfig.getWorkOrder())) {
            lowerLevelConfig.setWorkOrder(null);
        }
    }

    private void setLowerLevelFieldsForRemoveAndReplaceLLSerial(LowerConfigurationDTO lowerLevelConfig, String replaceSerialNum,
                                                                String replacePartNumber, String businessUnit, String allowConfigUpdateWo) {
        lowerLevelConfig.setLlSerialNumber(replaceSerialNum);
        if ("T".equals(allowConfigUpdateWo) && !isNullorEmpty(lowerLevelConfig.getWorkOrder())) {
            lowerLevelConfig.setWorkOrder(null);
            GSerialAssign gSerialAssign = gSerialAssignDAO.getGSerialAssignRecord(replaceSerialNum, replacePartNumber, businessUnit);
            if (!isNull(gSerialAssign)) {
                lowerLevelConfig.setWorkOrder(gSerialAssign.getWorkOrder());
            }
        }
    }

    private void setLowerLevelFieldsForRemoveAndReplaceLLPartAndSerial(LowerConfigurationDTO lowerLevelConfig, String replaceSerialNum,
                                                                       String replacePartNumber, String businessUnit,
                                                                       String allowConfigUpdateWo) throws Exception {
        lowerLevelConfig.setLlSerialNumber(replaceSerialNum);
        if (!isNullorEmpty(replacePartNumber) && !replacePartNumber.equals(lowerLevelConfig.getLlPartNumber())) {
            lowerLevelConfig.setLlPartNumber(replacePartNumber);
            populateItemMasterAssociatedLowerLevelFields(lowerLevelConfig, replacePartNumber, businessUnit);
        }
        if ("T".equals(allowConfigUpdateWo) && !isNullorEmpty(lowerLevelConfig.getWorkOrder())) {
            lowerLevelConfig.setWorkOrder(null);
            GSerialAssign gSerialAssign = gSerialAssignDAO.getGSerialAssignRecord(replaceSerialNum, replacePartNumber, businessUnit);
            if (!isNull(gSerialAssign)) {
                lowerLevelConfig.setWorkOrder(gSerialAssign.getWorkOrder());
            }
        }
    }

    private void populateItemMasterAssociatedLowerLevelFields(LowerConfigurationDTO lowerLevelConfig, String replacePartNumber, String businessUnit) throws Exception {
        ItemMasterRequestDTO itemMasterRequestDTO = new ItemMasterRequestDTO();
        itemMasterRequestDTO.setPartNumber(replacePartNumber);
        itemMasterRequestDTO.setBusinessUnit(businessUnit);
        ItemMasterResponseDTO itemMasterResponse = itemMasterService.getItemMaster(itemMasterRequestDTO);
        if (!isNull(itemMasterResponse.getItemMaster())) {
            ItemMasterDTO itemMaster = itemMasterResponse.getItemMaster();
            lowerLevelConfig.setTraceByTraceCode(itemMaster.getTraceByTraceCode());
            lowerLevelConfig.setTraceByLotCode(itemMaster.getTraceByLotCode());
            lowerLevelConfig.setTraceByHeatCode(itemMaster.getTraceByHeatCode());
            lowerLevelConfig.setTraceByDateCode(itemMaster.getTraceByDateCode());
            lowerLevelConfig.setTraceByReceiverNumber(itemMaster.getTraceByReceiverNumber());
            lowerLevelConfig.setTraceBySerialNumber(itemMaster.getTraceBySerialNumber());
            lowerLevelConfig.setTraceByWorkOrder(itemMaster.getTraceByWorkOrder());
            lowerLevelConfig.setTraceByShelfLife(itemMaster.getTraceByShelfLife());
            lowerLevelConfig.setTraceByUid(itemMaster.getTraceByUid());
            lowerLevelConfig.setTraceByInventoryItemNumber(itemMaster.getTraceByInventoryItemNumber());
        }
    }

    private List<DataSegmentForReportDTO> getUpperLevelCustomElementDataForReport(SnUpperLevelDTO upperLevel, List<Long> elementIds) throws SQLException {
        List<DataSegmentForReportDTO> upperLevelDataSegmentList = new ArrayList<>();
        List<GUiElements> customElements = customElementDAO.getLatestElementsByIds(new HashSet<>(elementIds));
        Map<Long, GUiElements> elementIdMap = ListUtils.listToMap(customElements, GUiElements::getElementId);
        List<TraceableCustomData> upperLevelCustomData = customElementDAO.getTraceableConfigCustomData(
                upperLevel.getUlsn(),
                upperLevel.getUlRev(),
                upperLevel.getBusinessUnit(),
                elementIds,
                true
        );
        for (TraceableCustomData customData : upperLevelCustomData) {
            DataSegmentForReportDTO dataSegmentForReport = new DataSegmentForReportDTO();
            dataSegmentForReport.setFieldLabel(elementIdMap.get(customData.getElementId()).getLabel());
            dataSegmentForReport.setAttachmentType(false);
            dataSegmentForReport.setFieldValue(getStringFromTraceableCustomData(customData));
            if (customData.getAttachmentGrp() > 0) {
                dataSegmentForReport.setAttachmentNames(reportService.getAttachmentFileNameList(customData.getAttachmentGrp(), customData.getBusinessUnit(), "A", "SN"));
                dataSegmentForReport.setAttachmentType(true);
            }
            upperLevelDataSegmentList.add(dataSegmentForReport);
        }
        return upperLevelDataSegmentList;
    }

    private String getStringFromTraceableCustomData(TraceableCustomData customData) {
        String data = "";
        if (!isNullorEmpty(customData.getTextValue())) {
            data = customData.getTextValue();
        } else if (!isNull(customData.getNumberValue())) {
            data = customData.getNumberValue().toString();
        } else if (!isNull(customData.getDateValue())) {
            data = ReportService.formatDateToString(customData.getDateValue());
        } else if (customData.getTextMtsn() > 0) {
            data = memoService.getMemoText(new MemoRequestDTO("SN", "A", customData.getTextMtsn(), customData.getBusinessUnit()), customData.getBusinessUnit()).getText();
        } else {
            data = "";
        }
        return data;
    }

    private List<LowerLevelResponseDTO>  prepareLowerLevelListWithPickListItems(List<LowerLevelResponseWithPickListDTO>
                                                                                        lowerLevelResponseWithPickList) throws InvocationTargetException, IllegalAccessException {
        List<LowerLevelResponseDTO> lowerLevelResponseList = new ArrayList<>();
        HashMap<Long, Boolean> lowerLevelResponseMap = new HashMap<>();
        for (LowerLevelResponseWithPickListDTO lowerLevelWithPickList: lowerLevelResponseWithPickList) {
            if (!lowerLevelResponseMap.containsKey(Long.valueOf(lowerLevelWithPickList.getLlsn()))) {
                LowerLevelResponseDTO lowerLevel = new LowerLevelResponseDTO();
                BeanUtils.copyProperties(lowerLevel, lowerLevelWithPickList);
                updateTraceItemsFromPickListToLowerLevel(lowerLevelResponseWithPickList, lowerLevel);
                lowerLevelResponseMap.put(lowerLevel.getLlsn(), true);
                lowerLevelResponseList.add(lowerLevel);
            }
        }
        return lowerLevelResponseList;
    }

    private void updateTraceItemsFromPickListToLowerLevel(List<LowerLevelResponseWithPickListDTO> lowerLevelWithPickList,
                                                          LowerLevelResponseDTO lowerLevel) {

        List<String> serialNumberList = lowerLevelWithPickList.stream().filter(row -> row.getLlsn() == lowerLevel.getLlsn()).map(LowerLevelResponseWithPickListDTO::getSerialNum).sorted().toList();
        lowerLevel.setSerialNumList(serialNumberList);

        List<String> heatCodeList = lowerLevelWithPickList.stream().filter(row -> row.getLlsn() == lowerLevel.getLlsn()).map(LowerLevelResponseWithPickListDTO::getPickListHeatCode).sorted().toList();
        lowerLevel.setHeatCodeList(heatCodeList);

        List<String> dateCodeList = lowerLevelWithPickList.stream().filter(row -> row.getLlsn() == lowerLevel.getLlsn()).map(LowerLevelResponseWithPickListDTO::getPickListDateCode).sorted().toList();
        lowerLevel.setDateCodeList(dateCodeList);

        List<String> lotCodes = lowerLevelWithPickList.stream().filter(row -> row.getLlsn() == lowerLevel.getLlsn()).map(LowerLevelResponseWithPickListDTO::getBatchLotCode).sorted().toList();
        lowerLevel.setLotCodeList(lotCodes);

    }

    // Methods used by Transact Material API "/api/tcm/transactOrReturnMaterial" - Starts
    private void deleteBlankLowerLevels(List<LowerLevelResponseDTO> matchingLowerLevels, LowerLevelResponseDTO lowerLevel) {
        LowerLevelResponseDTO blankLowerLevel = matchingLowerLevels.stream().filter(tcLowerLevel ->
                        (tcLowerLevel.getIssuedQuantity() == null || tcLowerLevel.getIssuedQuantity().compareTo(BigDecimal.ZERO) == 0) &&
                                isNullorEmpty(tcLowerLevel.getLotCode()) && isNullorEmpty(tcLowerLevel.getLlSerialNumber()) &&
                                (isNull(lowerLevel) || tcLowerLevel.getSnLowerLevelPk() != lowerLevel.getSnLowerLevelPk()) &&
                                !tcLowerLevel.isIsDeleted())
                    .findFirst().orElse(null);
        if (!isNull(blankLowerLevel)) {
            blankLowerLevel.setIsDeleted(true);
            deleteBlankLowerLevels(matchingLowerLevels, lowerLevel);
        }
    }

    private boolean hasBlankRow(List<LowerLevelResponseDTO> lowerLevels) {
        return lowerLevels.stream().anyMatch(tcLowerLevel ->
                        (tcLowerLevel.getIssuedQuantity() == null || tcLowerLevel.getIssuedQuantity().compareTo(BigDecimal.ZERO) == 0) &&
                                isNullorEmpty(tcLowerLevel.getLotCode()) && isNullorEmpty(tcLowerLevel.getLlSerialNumber()));
    }

    private void updateLowerLevelForNegativeTransactionFromApi(TransactOrReturnMaterialApiRelatedData relatedData) {
        List<LowerLevelResponseDTO> matchingLowerLevels = relatedData.getMatchingLowerLevels();
        final BigDecimal transactionQty = relatedData.getRequestDTO().getLowerLevelIssuedQuantity();
        LowerLevelResponseDTO lowerLevel = matchingLowerLevels.stream()
                .filter(row -> !isNull(row.getIssuedQuantity()) && transactionQty.compareTo(row.getIssuedQuantity()) == 0)
                .findFirst().orElse(null);
        if (!isNull(lowerLevel)) {
            handleLotCodeChanged(lowerLevel, null, relatedData);
            clearLowerLevelTransact(lowerLevel);
            lowerLevel.setIssuedQuantity(BigDecimal.ZERO);
            deleteBlankLowerLevels(matchingLowerLevels, lowerLevel);
        } else {
            lowerLevel = matchingLowerLevels.stream().filter(row -> !isNull(row.getIssuedQuantity()) && row.getIssuedQuantity().compareTo(transactionQty) > 0)
                    .findFirst().orElse(null);
            lowerLevel.setIssuedQuantity(lowerLevel.getIssuedQuantity().subtract(transactionQty));
        }
        lowerLevel.setIsModified(true);
        unconfirmLowerLevel(lowerLevel);
        BigDecimal totalIssuedQty = relatedData.getTotalIssuedQuantity().subtract(transactionQty);
        if (!hasBlankRow(matchingLowerLevels) && totalIssuedQty.compareTo(lowerLevel.getLlQuantity()) < 0) {
            relatedData.getMatchingLowerLevels().add(prepareBlankLowerLevelRowForTransactionFromAPI(lowerLevel));
        }
        if (totalIssuedQty.compareTo(lowerLevel.getLlQuantity()) == 0) {
            deleteBlankLowerLevels(matchingLowerLevels, null);
        }

        if (!isNull(relatedData.getgLotTransactions())) {
            relatedData.getgLotTransactions().setTransactionQuantity(relatedData.getgLotTransactions().getTransactionQuantity().add(transactionQty));
        } else if (!isNull(relatedData.getgSnTransactions())) {
            relatedData.getgSnTransactions().setTransactionQuantity(relatedData.getgSnTransactions().getTransactionQuantity().add(transactionQty));
        }
    }

    private void clearLowerLevelTransact(LowerLevelResponseDTO lowerLevel) {
        lowerLevel.setInventoryItemNumber(null);
        lowerLevel.setContainer(null);
        lowerLevel.setShelfLifeExpiration(null);
        lowerLevel.setShelfLifeWipExpiration(null);
        lowerLevel.setLotCode(null);
        lowerLevel.setLlSerialNumber(null);
    }

    private String updateLowerLevelForPositiveTransactionFromApi(TransactOrReturnMaterialApiRelatedData relatedData) {
        LowerLevelResponseDTO blankLowerLevel = relatedData.getMatchingLowerLevels().stream().filter(tcLowerLevel ->
                (tcLowerLevel.getIssuedQuantity() == null || tcLowerLevel.getIssuedQuantity().compareTo(BigDecimal.ZERO) == 0) &&
                        isNullorEmpty(tcLowerLevel.getLotCode()) && isNullorEmpty(tcLowerLevel.getLlSerialNumber()))
                .findFirst().orElse(null);
        BigDecimal transactionQty = relatedData.getRequestDTO().getLowerLevelIssuedQuantity();
        if (!isNull(blankLowerLevel)) {
            blankLowerLevel.setIssuedQuantity(transactionQty);
            updateLowerLevelTransactFields(blankLowerLevel, relatedData);
        } else if (relatedData.getTotalIssuedQuantity().compareTo(relatedData.getMatchingLowerLevels().get(0).getLlQuantity()) >= 0) {
            LowerLevelResponseDTO newLowerLevel = new LowerLevelResponseDTO();
            copyProperties(relatedData.getMatchingLowerLevels().get(0), newLowerLevel);
            newLowerLevel.setIsModified(false);
            newLowerLevel.setIsInserted(true);
            newLowerLevel.setIssuedQuantity(transactionQty);
            unconfirmLowerLevel(newLowerLevel);
            relatedData.getMatchingLowerLevels().add(newLowerLevel);
        } else {
            if (relatedData.getMatchingLowerLevels().size() == 1) {
                relatedData.getMatchingLowerLevels().get(0).setIssuedQuantity(transactionQty);
                updateLowerLevelTransactFields(relatedData.getMatchingLowerLevels().get(0), relatedData);
            } else {
                return "Multiple Matching lower level record found.";
            }
        }
        BigDecimal totalIssuedQty = relatedData.getTotalIssuedQuantity().add(transactionQty);
        if (totalIssuedQty.compareTo(relatedData.getMatchingLowerLevels().get(0).getLlQuantity()) < 0) {
            relatedData.getMatchingLowerLevels().add(prepareBlankLowerLevelRowForTransactionFromAPI(relatedData.getMatchingLowerLevels().get(0)));
        }
        if(totalIssuedQty.compareTo(relatedData.getMatchingLowerLevels().get(0).getLlQuantity()) == 0) {
            deleteBlankLowerLevels(relatedData.getMatchingLowerLevels(), null);
        }
        if (!isNull(relatedData.getgLotTransactions())) {
            relatedData.getgLotTransactions().setTransactionQuantity(relatedData.getgLotTransactions().
                    getTransactionQuantity().subtract(transactionQty));
        } else if (!isNull(relatedData.getgSnTransactions())) {
            relatedData.getgSnTransactions().setTransactionQuantity(relatedData.getgSnTransactions().getTransactionQuantity().subtract(transactionQty));
        }
        return null;
    }

    private void updateLowerLevelTransactFields(LowerLevelResponseDTO lowerRecord, TransactOrReturnMaterialApiRelatedData relatedData) {
        if (!isNull(relatedData.getTcmInventory())) {
            handleLotCodeChanged(lowerRecord, relatedData.getTcmInventory().getLotCode(), relatedData);
            lowerRecord.setInventoryItemNumber(relatedData.getTcmInventory().getInventoryItemNumber());
            lowerRecord.setContainer(relatedData.getTcmInventory().getContainer());
            lowerRecord.setShelfLifeExpiration(relatedData.getTcmInventory().getShelfLifeExpirationDate());
            lowerRecord.setShelfLifeWipExpiration(relatedData.getTcmInventory().getShelfLifeWipExpirationDate());
            lowerRecord.setLotCode(relatedData.getTcmInventory().getLotCode());
        } else {
            lowerRecord.setContainer(null);
        }
        if (relatedData.transactRecordFound()) {
            String newLotCode = null;
            String newSerial = null;
            if ("P".equals(relatedData.getBusinessUnit().getgBusinessUnitExt().getHostMatConsumption())) {
                newLotCode = isNullorEmpty(relatedData.getRequestDTO().getLotCodeToTransact()) ? lowerRecord.getLotCode() :
                        relatedData.getRequestDTO().getLotCodeToTransact();
                newSerial = isNullorEmpty(relatedData.getRequestDTO().getSerialNumberToTransact()) ? lowerRecord.getLlSerialNumber() :
                        relatedData.getRequestDTO().getSerialNumberToTransact();
            } else {
                newLotCode = isNullorEmpty(relatedData.getTransactLotCode()) ? lowerRecord.getLotCode() :
                        relatedData.getTransactLotCode();
                newSerial = isNullorEmpty(relatedData.getTransactSerialNumber()) ? lowerRecord.getLlSerialNumber() :
                        relatedData.getTransactSerialNumber();
            }
            handleLotCodeChanged(lowerRecord, newLotCode, relatedData);
            handleSerialCodeChanged(lowerRecord, newSerial, relatedData);
            lowerRecord.setLotCode(newLotCode);
            lowerRecord.setLlSerialNumber(newSerial);
            if (isNull(relatedData.getTcmInventory()) && !isNull(relatedData.getTransactExpirationDate())) {
                lowerRecord.setShelfLifeExpiration(relatedData.getTransactExpirationDate());
            }
            if (!isNullorEmpty(relatedData.getTransactPartRevision())) {
                lowerRecord.setLlPartRevision(relatedData.getTransactPartRevision());
            }
        }
        if (!isNullorEmpty(relatedData.getRequestDTO().getSerialNumberToTransact())) {
            handleSerialCodeChanged(lowerRecord, relatedData.getRequestDTO().getSerialNumberToTransact(), relatedData);
            lowerRecord.setLlSerialNumber(relatedData.getRequestDTO().getSerialNumberToTransact());
        }
        lowerRecord.setIsModified(!lowerRecord.isIsInserted());
        unconfirmLowerLevel(lowerRecord);
    }

    private LowerLevelResponseDTO prepareBlankLowerLevelRowForTransactionFromAPI(LowerLevelResponseDTO existingRow) {
        LowerLevelResponseDTO newLowerLevel = new LowerLevelResponseDTO();
        copyProperties(existingRow, newLowerLevel);
        newLowerLevel.setIsModified(false);
        newLowerLevel.setIsInserted(true);
        newLowerLevel.setSnLowerLevelPk(0);
        newLowerLevel.setReceiverNumber(null);
        newLowerLevel.setLlSerialNumber(null);
        newLowerLevel.setIssuedQuantity(null);
        newLowerLevel.setInventoryItemNumber("");
        newLowerLevel.setShelfLifeExpiration(null);
        newLowerLevel.setShelfLifeWipExpiration(null);
        newLowerLevel.setLotCode("");
        newLowerLevel.setDateCode("");
        newLowerLevel.setHeatCode("");
        newLowerLevel.setTraceCode("");
        newLowerLevel.setContainer("");
        unconfirmLowerLevel(newLowerLevel);
        return newLowerLevel;
    }

    private void unconfirmLowerLevel(LowerLevelResponseDTO lowerRecord) {
        lowerRecord.setQaConfirmed("F");
        lowerRecord.setWhoQaConfirmed(null);
        lowerRecord.setDateQaConfirmed(null);
    }

    private List<LowerLevelResponseDTO> findMatchingLowerLevels(List<LowerLevelResponseDTO> lowerLevelConfigurations,
                                                                TransactOrReturnMaterialRequestDTO requestDTO) {
        lowerLevelConfigurations = lowerLevelConfigurations.stream().filter(tcLowerLevel ->
                (tcLowerLevel.getLlPartNumber().equals(requestDTO.getLowerLevelPartNumber()) &&
                (isNullorEmpty(tcLowerLevel.getLlSerialNumber()) || tcLowerLevel.getLlSerialNumber().equals(requestDTO.getLowerLevelSerialNumber())) &&
                (tcLowerLevel.getStepOrder() == null || tcLowerLevel.getStepOrder().equals(requestDTO.getLowerLevelStepOrder())) &&
                (tcLowerLevel.getLlRefDesignator() == null || tcLowerLevel.getLlRefDesignator().equals(requestDTO.getLowerLevelRefDesignator())) &&
                (tcLowerLevel.getLlComponentBomConfigId() == null || tcLowerLevel.getLlComponentBomConfigId().equals(requestDTO.getLlComponentBomConfigId()))))
                .collect(Collectors.toList());
        return lowerLevelConfigurations;
    }

    private String validateTransactMaterialApiRequest(TransactOrReturnMaterialRequestDTO requestDTO) {
        String message = null;
        if (requestDTO.getBusinessUnit() == null) {
            message = "Business Unit is required.";

        }
        if (requestDTO.getTransactionType() == null) {
            message = "Transaction type is required.";

        }
        if (requestDTO.getLowerLevelPartNumber() == null) {
            message = "Lower level Part Number is required.";
        }
        if (requestDTO.getUpperLevelPartNumber() == null) {
            message = "Upper level Part Number is required.";

        }
        if (requestDTO.getUpperLevelWorkOrder() == null) {
            message = "Upper level Work Order is required.";

        }
        if (requestDTO.getLowerLevelIssuedQuantity() == null) {
            message = "Issued Quantity is required.";
        }
        if (requestDTO.getLowerLevelIssuedQuantity().compareTo(BigDecimal.ZERO) < 0) {
            message = "Negative allocation quantity not allowed.";
        }
        if (requestDTO.getLlComponentBomConfigId() == null) {
            message = "Lower Level Component Bom Config Id is required.";
        }
        return message;
    }

    public String validateInventoryItemNumberForTransactMaterialAPI(TcmInventory tcmInventory, String transactionType,
                                                                    boolean byPassTransOutValidation, Date now) throws Throwable {
        if ("I".equals(tcmInventory.getrStatus()) && !"N".equals(transactionType)) {
            return "Only Negative Transaction allowed for Inactive Inventory.";
        }
        TcmInventoryWorkOrderDataDTO allocationCheckReqDto = new TcmInventoryWorkOrderDataDTO();
        allocationCheckReqDto.setWorkOrder(tcmInventory.getWorkOrder());
        allocationCheckReqDto.setBusinessUnit(tcmInventory.getBusinessUnit());
        String allocationCheck = tcmInventoryMasterService.checkWorkOrderAllocationStatus(allocationCheckReqDto).getMessage();
        if (!isNullorEmpty(allocationCheck)) {
            return "One or more allocated material items for this work order have been Transacted to an 'In' state. " +
                    "Additional allocations are not allowed until the Work Order is Transacted Out.";
        }
        if (!byPassTransOutValidation) {
            TCMInventoryFindFormQueryRequestDTO tcmRequest = new TCMInventoryFindFormQueryRequestDTO();
            tcmRequest.setInventoryItemNumber(tcmInventory.getInventoryItemNumber());
            tcmRequest.setPartNumber(tcmInventory.getPartNumber());
            tcmRequest.setBusinessUnit(tcmInventory.getBusinessUnit());
            TCMInventoryListFindFormRecordDTO inventoryWithStatus = tcmInventoryMasterService.queryTcmInventoryListFindForm(tcmRequest).getInventoryList().get(0);
            if (!"OUT".equals(inventoryWithStatus.getStatus())) {
                return "The Inventory Item Number entered is not in an 'OUT' state and cannot be transacted.";
            }
        }
        ValidateInventoryForSingleUseItemNumberRequestDTO validateDuplicateInventoryReq = new ValidateInventoryForSingleUseItemNumberRequestDTO();
        validateDuplicateInventoryReq.setInventoryItemNumber(tcmInventory.getInventoryItemNumber());
        validateDuplicateInventoryReq.setPartNumber(tcmInventory.getPartNumber());
        validateDuplicateInventoryReq.setBusinessUnit(tcmInventory.getBusinessUnit());
        if (!ListUtils.isListNullOrEmpty(validateLowerTcForSingleUseItemNumber(validateDuplicateInventoryReq).getDuplicateInventoryForSingleUseItemNumberList())) {
            return "A duplicate entry exists for the Single Use Inventory Item Number found in Traceable Configuration listed.";
        }
        if (!isNull(tcmInventory.getShelfLifeExpirationDate()) && now.after(tcmInventory.getShelfLifeExpirationDate())) {
            return "Inventory Item Number Shelf Life Days Expiration Date have expired.";
        }
        if (!isNull(tcmInventory.getShelfLifeWipExpirationDate()) && now.after(tcmInventory.getShelfLifeWipExpirationDate())) {
            return "Inventory Item Number Shelf Life WIP Days Expiration Date have expired.";
        }
        return null;
    }

    private String validateSerialNumberForTransactMaterialAPI(TransactOrReturnMaterialRequestDTO requestDTO) throws Exception {
        TraceableConfigurationLotCodeRequestDTO validateSerialReq = new TraceableConfigurationLotCodeRequestDTO();
        validateSerialReq.setBusinessUnit(requestDTO.getBusinessUnit());
        validateSerialReq.setPartNumber(requestDTO.getLowerLevelPartNumber());
        validateSerialReq.setSerialNumber(requestDTO.getSerialNumberToTransact());
        return lookupLotCode(validateSerialReq).getMessage();
    }

    private boolean filterGLotTransaction(GLotTransactions record, TransactOrReturnMaterialRequestDTO requestDTO,
                                          boolean checkLotCode, String lotCode) {
        return (!checkLotCode || (!isNull(lotCode) && lotCode.equals(record.getLotNumber()))) &&
                requestDTO.getLowerLevelPartNumber().equals(record.getPartNumber()) && requestDTO.getBusinessUnit().equals(record.getBusinessUnit()) &&
                (isNull(requestDTO.getWarehouse()) || requestDTO.getWarehouse().equals(record.getWarehouse())) &&
                (isNull(requestDTO.getRow()) || requestDTO.getRow().equals(record.getRow())) &&
                (isNull(requestDTO.getRack()) || requestDTO.getRack().equals(record.getRack())) &&
                (isNull(requestDTO.getBin()) || requestDTO.getBin().equals(record.getBin())) &&
                (isNull(requestDTO.getSubinventory()) || requestDTO.getSubinventory().equals(record.getSubinventory())) &&
                (isNull(requestDTO.getLocatorId()) || requestDTO.getLocatorId().equals(record.getLocatorId())) &&
                (isNull(requestDTO.getLocator()) || requestDTO.getLocator().equals(record.getLocator())) &&
                (isNull(requestDTO.getPlanningGroup()) || requestDTO.getPlanningGroup().equals(record.getPlanningGroup())) &&
                ((isNull(requestDTO.getTaskId()) && isNull(record.getTaskId())) ||
                        (!isNull(requestDTO.getTaskId()) && requestDTO.getTaskId().equals(record.getTaskId())) ||
                        (isNull(requestDTO.getProjectId()) && isNull(record.getProjectId())) ||
                        (!isNull(requestDTO.getProjectId()) && requestDTO.getProjectId().equals(record.getProjectId())));
    }

    private boolean filterGSnTransaction(GSnTransactions record, TransactOrReturnMaterialRequestDTO requestDTO) {
        return ((!isNull(requestDTO.getSerialNumberToTransact()) && requestDTO.getSerialNumberToTransact().equals(record.getLotNumber()))) &&
                requestDTO.getLowerLevelPartNumber().equals(record.getPartNumber()) && requestDTO.getBusinessUnit().equals(record.getBusinessUnit()) &&
                (isNull(requestDTO.getWarehouse()) || requestDTO.getWarehouse().equals(record.getWarehouse())) &&
                (isNull(requestDTO.getRow()) || requestDTO.getRow().equals(record.getRow())) &&
                (isNull(requestDTO.getRack()) || requestDTO.getRack().equals(record.getRack())) &&
                (isNull(requestDTO.getBin()) || requestDTO.getBin().equals(record.getBin())) &&
                (isNull(requestDTO.getSubinventory()) || requestDTO.getSubinventory().equals(record.getSubinventory())) &&
                (isNull(requestDTO.getLocatorId()) || requestDTO.getLocatorId().equals(record.getLocatorId())) &&
                (isNull(requestDTO.getLocator()) || requestDTO.getLocator().equals(record.getLocator())) &&
                (isNull(requestDTO.getPlanningGroup()) || requestDTO.getPlanningGroup().equals(record.getPlanningGroup())) &&
                ((isNull(requestDTO.getTaskId()) && isNull(record.getTaskId())) ||
                        (!isNull(requestDTO.getTaskId()) && requestDTO.getTaskId().equals(record.getTaskId())) ||
                        (isNull(requestDTO.getProjectId()) && isNull(record.getProjectId())) ||
                        (!isNull(requestDTO.getProjectId()) && requestDTO.getProjectId().equals(record.getProjectId())));
    }

    public BaseDTO transactOrReturnMaterial(TransactOrReturnMaterialRequestDTO requestDTO) throws Throwable {
        BaseDTO response = new BaseDTO();
        Date now = isNull(requestDTO.getTransactionDate()) ? dateUtils.getCurrentUTCDate() : requestDTO.getTransactionDate();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(requestDTO.getBusinessUnit());

        GBusinessUnit gbu = businessUnitDAO.getGBusinessUnit(requestDTO.getBusinessUnit());
        TransactOrReturnMaterialApiRelatedData relatedData = new TransactOrReturnMaterialApiRelatedData();

        relatedData.setBusinessUnit(gbu);
        relatedData.setRequestDTO(requestDTO);

        // Checking if Material Transaction is allowed for Business Unit.
        if (!"T".equals(gbu.getMaterialTransaction())) {
            response.setMessage("Material Transaction not allowed for the business unit.");
            return response;
        }

        // Checking if Api Request have all required fields.
        String validationError = validateTransactMaterialApiRequest(requestDTO);
        if (!isNullorEmpty(validationError)) {
            response.setMessage(validationError);
            return response;
        }

        // Get Work Order
        GWorkOrders workOrder = workOrderDAO.getGWorkOrder(requestDTO.getUpperLevelWorkOrder(), requestDTO.getBusinessUnit());
        if(workOrder == null) {
            response.setMessage("Entered Work Order is invalid.");
            return response;
        }
        relatedData.setWorkOrders(workOrder);

        if (requestDTO.getLowerLevelIssuedQuantity() != null) {
            //Set Issued Quantity Decimal places to 4
            requestDTO.setLowerLevelIssuedQuantity(tCMAllocationStatusDAO.getToFixedOrIntegerValue(requestDTO.getLowerLevelIssuedQuantity()));
        }

        //Checking for allocation status in the db
        TCMAllocationStatus allocationStatusObj = tCMAllocationStatusDAO.getAllocationStatus(requestDTO.getTransactionType(), businessUnitList);
        if (allocationStatusObj == null) {
            //Allocation status is a required. Its a fail-safe check to prevent database level exception
            response.setMessage("Enter valid Allocation Status.");
            return response;
        }
        relatedData.setAllocationStatusObj(allocationStatusObj);

        List<TCMAllocationStatusReasonCode> allocationStatusReasonCodeList = tCMAllocationStatusDAO.getReasonCodeList(
                allocationStatusObj.getAllocStatus(), allocationStatusObj.getBusinessUnit());
        allocationStatusObj.setReasonCodeList(allocationStatusReasonCodeList);

        //Get Upper Level
        SnUpperLevel snUpperLevel = itemDAO.getSnUpperLevelForApi(requestDTO.getUpperLevelWorkOrder(), requestDTO.getUpperLevelPartNumber(), requestDTO.getUpperLevelSerialNumber(), requestDTO.getUpperLevelInventoryItemNumber(), requestDTO.getUpperLevelLotCode(), requestDTO.getBusinessUnit());
        if(snUpperLevel == null) {
            response.setMessage("Traceable Configuration upper level record not found.");
            return response;
        }
        relatedData.setUpperLevel(snUpperLevel);

        //Getting Lower Level Records
        List<LowerLevelResponseDTO> lowerLevelConfigurations = itemDAO.getSnLowerLevel(snUpperLevel.getBusinessUnit(), snUpperLevel.getUlsn(), snUpperLevel.getUlRev(), businessUnitList, null);
        if(ListUtils.isListNullOrEmpty(lowerLevelConfigurations)) {
            response.setMessage("Traceable Configuration lower level record not found to update.");
            return response;
        }
        relatedData.setLowerLevelConfigurations(lowerLevelConfigurations);

        // Getting lower levels that matches with the request parameters.
        List<LowerLevelResponseDTO> matchingLowerLevels = findMatchingLowerLevels(lowerLevelConfigurations, requestDTO);
        if(ListUtils.isListNullOrEmpty(matchingLowerLevels)) {
            response.setMessage("No matching lower level record found based on the inputs.");
            return response;
        }
        relatedData.setMatchingLowerLevels(matchingLowerLevels);

        // Getting tcmInventory if exist
        TcmInventory tcmInventory = isNullorEmpty(requestDTO.getLowerLevelInventoryItemNumber()) ?  null :
                tcmInventoryDAO.getTCMInventoryRecord(businessUnitList, requestDTO.getLowerLevelPartNumber(),
                        requestDTO.getLowerLevelInventoryItemNumber(), "A");
        relatedData.setTcmInventory(tcmInventory);
        if (!"P".equals(gbu.getgBusinessUnitExt().getHostMatConsumption())) {
            if ("T".equals(matchingLowerLevels.get(0).getTraceBySerialNumber())) {
                if (isNullorEmpty(requestDTO.getSerialNumberToTransact())) {
                    response.setMessage("A Serial Number is required to transact a traceBySerial record.");
                    return response;
                }
            } else if (!"T".equals((matchingLowerLevels.get(0).getTraceByInventoryItemNumber()))) {
                if (isNullorEmpty(requestDTO.getLotCodeToTransact())) {
                    response.setMessage("A Lot Code is required to transact a traceByLot record.");
                    return response;
                }
            }
        }
        if ("T".equals(matchingLowerLevels.get(0).getTraceBySerialNumber()) && !isNullorEmpty(requestDTO.getSerialNumberToTransact())) {
            String serialValidationFailedMessage = validateSerialNumberForTransactMaterialAPI(requestDTO);
            if (!isNullorEmpty(serialValidationFailedMessage)) {
                response.setMessage(serialValidationFailedMessage);
                return response;
            }
        }
        if ("T".equals(matchingLowerLevels.get(0).getTraceByInventoryItemNumber())) {
            if (tcmInventory == null) {
                response.setMessage("Entered Inventory Number, Part Number combination is invalid.");
                return response;
            } else {
                String inventoryValidationFailedMessage = validateInventoryItemNumberForTransactMaterialAPI(tcmInventory,
                        allocationStatusObj.getTransactionType(), requestDTO.isBypassTransactionStatusNotOut(), now);
                if (!isNullorEmpty(inventoryValidationFailedMessage)) {
                    response.setMessage(inventoryValidationFailedMessage);
                    return response;
                }
            }
        }

        GLotTransactions gLotTransaction = null;
        GSnTransactions gSnTransaction = null;
        if (!"T".equals(matchingLowerLevels.get(0).getSuppressMatAllocToHost())) {
            SFELowerLevelTransactMaterialGridDataResponseDTO transactList = getAvailableTransactionRows(relatedData);
            if (!ListUtils.isListNullOrEmpty(transactList.getgLotTransactMaterialGridDataList())) {
                GLotTransactMaterialGridDataDTO gLotTransactionDto = transactList.getgLotTransactMaterialGridDataList().stream().filter(record ->
                        filterGLotTransaction(record, requestDTO, !"P".equals(gbu.getgBusinessUnitExt().getHostMatConsumption()),
                                "T".equals(matchingLowerLevels.get(0).getTraceByInventoryItemNumber()) ? tcmInventory.getLotCode()
                                    : requestDTO.getLotCodeToTransact())
                ).findFirst().orElse(null);
                if (!isNull(gLotTransactionDto)) {
                    gLotTransaction = new GLotTransactions();
                    copyProperties(gLotTransactionDto, gLotTransaction);
                }
            }
            if (!ListUtils.isListNullOrEmpty(transactList.getSnTransactMaterialGridDataList()) &&
                    !"P".equals(gbu.getgBusinessUnitExt().getHostMatConsumption()) && "T".equals(matchingLowerLevels.get(0).getTraceBySerialNumber())) {
                SnTransactMaterialGridDataDTO gSnTransactionDto = transactList.getSnTransactMaterialGridDataList().stream().filter(record ->
                        filterGSnTransaction(record, requestDTO)
                ).findFirst().orElse(null);
                if (!isNull(gSnTransactionDto)) {
                    gSnTransaction = new GSnTransactions();
                    copyProperties(gSnTransactionDto, gSnTransaction);
                }
            }
            if (isNull(gSnTransaction) && isNull(gLotTransaction)) {
                response.setMessage("G_LOT_TRANSACTION record not found");
                return response;
            }
        }
        relatedData.setgLotTransactions(gLotTransaction);
        relatedData.setgSnTransactions(gSnTransaction);

        BigDecimal totalIssuedQty = matchingLowerLevels.stream()
                .map(row -> isNull(row.getIssuedQuantity()) ? BigDecimal.ZERO : row.getIssuedQuantity())
                .reduce(BigDecimal.ZERO, BigDecimal::add);
        BigDecimal transactionQty = requestDTO.getLowerLevelIssuedQuantity();
        relatedData.setTotalIssuedQuantity(totalIssuedQty);

        if ("N".equals(allocationStatusObj.getTransactionType())) {
            if ("T".equals(allocationStatusObj.getSuppressHostDeAllocation()) && !isValidReasonCode(relatedData)) {
                response.setMessage("Valid Reason code required for transaction type: " + allocationStatusObj.getAllocStatus());
                return response;
            }
            Boolean canDeAllocate = matchingLowerLevels.stream()
                    .anyMatch(row -> !isNull(row.getIssuedQuantity()) && row.getIssuedQuantity().compareTo(transactionQty) >= 0);
            if (!canDeAllocate) {
                response.setMessage("Cannot De-Allocate more Material than has been Issued.");
                return response;
            }
        } else {
            BigDecimal availableQty = relatedData.getTransactQty();
            if (!isNull(availableQty) && availableQty.compareTo(transactionQty) < 0) {
                response.setMessage("Available quantity in lot is less than issued quantity.");
                return response;
            }
            if (transactionQty.add(totalIssuedQty).compareTo(matchingLowerLevels.get(0).getLlQuantity()) >= 0) {
                if ("P".equals(matchingLowerLevels.get(0).getTcmOverConsumptionValid())) {
                    response.setMessage("Total Transacting Quantity is greater than required Quantity. Over consumption not allowed.");
                    return response;
                } else if ("M".equals(matchingLowerLevels.get(0).getTcmOverConsumptionValid()) && !requestDTO.isBypassOverConsumptionValidation()) {
                    response.setMessage("Total Transacting Quantity is greater than required Quantity. Over consumption not allowed.");
                    return response;
                } else if ("M".equals(matchingLowerLevels.get(0).getTcmOverConsumptionValid()) && requestDTO.isBypassOverConsumptionValidation()){
                    relatedData.setSendTransactionEmailNotification(true);
                }

            }
        }

        if (!isNull(tcmInventory)) {
            String updateError = updateTcmInventoryForTransactApi(tcmInventory, now, requestDTO);
            if (!isNullorEmpty(updateError)) {
                response.setMessage(updateError);
                return response;
            }
        }

        if ("N".equals(allocationStatusObj.getTransactionType())) {
            updateLowerLevelForNegativeTransactionFromApi(relatedData);
        } else {
            String updateError = updateLowerLevelForPositiveTransactionFromApi(relatedData);
            if (!isNullorEmpty(updateError)) {
                response.setMessage(updateError);
                return response;
            }
        }

        updateTransaction(relatedData);

        String updateLowerError = updateLowerLevelForTransactionApi(relatedData, now);
        if (!isNullorEmpty(updateLowerError)) {
            response.setMessage(updateLowerError);
            return response;
        }

        if (!"T".equals(matchingLowerLevels.get(0).getSuppressMatAllocToHost()) && relatedData.transactRecordFound()) {
            createOutBoundForTransactApi(relatedData);
        }

        response.setMessage("Transaction has been completed.");
        response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
        return response;
    }

    private String updateLowerLevelForTransactionApi(TransactOrReturnMaterialApiRelatedData relatedData, Date now) throws Exception {
        List<LowerConfigurationDTO> lowerConfigurationDTOList = new ArrayList(relatedData.getLowerLevelConfigurations().size());
        for(LowerLevelResponseDTO lowerLevelResponseDTO : relatedData.getLowerLevelConfigurations()) {
            LowerLevelResponseDTO matchingLowerLevel = relatedData.getMatchingLowerLevels().stream()
                    .filter(row -> row.getSnLowerLevelPk() == lowerLevelResponseDTO.getSnLowerLevelPk())
                    .findFirst().orElse(null);
            LowerConfigurationDTO lowerConfigurationDTO = new LowerConfigurationDTO();
            if (isNull(matchingLowerLevel)) {
                copyProperties(lowerLevelResponseDTO, lowerConfigurationDTO);
                lowerConfigurationDTOList.add(lowerConfigurationDTO);
            } else {
                if (!matchingLowerLevel.isIsDeleted()) {
                    copyProperties(matchingLowerLevel, lowerConfigurationDTO);
                    lowerConfigurationDTOList.add(lowerConfigurationDTO);
                }
            }
        }
        relatedData.getMatchingLowerLevels().stream().filter(row -> row.isIsInserted()).forEach(newRow -> {
            LowerConfigurationDTO lowerConfigurationDTO = new LowerConfigurationDTO();
            copyProperties(newRow, lowerConfigurationDTO);
            lowerConfigurationDTOList.add(lowerConfigurationDTO);
        });
        TraceableConfigurationUpdateLowerLevelRequestDTO tcSaveRequestDTO = new TraceableConfigurationUpdateLowerLevelRequestDTO();
        tcSaveRequestDTO.setAllocationStatus(relatedData.getAllocationStatusObj().getAllocStatus());
        tcSaveRequestDTO.setBusinessUnit(relatedData.getRequestDTO().getBusinessUnit());
        tcSaveRequestDTO.setFromTransactMaterial(true);
        tcSaveRequestDTO.setLoginId(relatedData.getRequestDTO().getTransactedBy());
        tcSaveRequestDTO.setUlRev(relatedData.getUpperLevel().getUlRev());
        tcSaveRequestDTO.setUlsn(relatedData.getUpperLevel().getUlsn());
        tcSaveRequestDTO.setLowerConfigurationList(lowerConfigurationDTOList);
        tcSaveRequestDTO.setTransactionDate(now);
        tcSaveRequestDTO.setIssuedQuantity("N".equals(relatedData.getAllocationStatusObj().getTransactionType()) ?
                relatedData.getRequestDTO().getLowerLevelIssuedQuantity().negate() : relatedData.getRequestDTO().getLowerLevelIssuedQuantity());
        tcSaveRequestDTO.setgLotLocatorId(relatedData.getTransactLocatorId());

        TraceableConfigurationUpdateLowerLevelResponseDTO rcSaveResponse = traceableConfigurationListService.updateLowerLevel(tcSaveRequestDTO);
        return rcSaveResponse.getMessage();
    }

    private void updateTransaction(TransactOrReturnMaterialApiRelatedData relatedData) throws Exception {
        if (!"T".equals(relatedData.getMatchingLowerLevels().get(0).getSuppressMatAllocToHost()) && relatedData.transactRecordFound()) {
            UpdateLotTransactionRecordRequestDTO request = new UpdateLotTransactionRecordRequestDTO();
            request.setBusinessUnit(relatedData.getRequestDTO().getBusinessUnit());
            request.setSendEmailNotification(relatedData.isSendTransactionEmailNotification());
            request.setUpperLevelWorkOrderPartNumber(relatedData.getRequestDTO().getUpperLevelPartNumber());
            request.setTotalRequiredQuantity(relatedData.getRequestDTO().getLowerLevelQuantity().longValue());
            request.setIssuedQuantity(relatedData.getRequestDTO().getLowerLevelIssuedQuantity());
            request.setWorkOrder(relatedData.getRequestDTO().getUpperLevelWorkOrder());
            request.setLowerLevelPartNumber(relatedData.getRequestDTO().getLowerLevelPartNumber());
            if (!isNull(relatedData.getgLotTransactions())) {
                request.setTransactionRecord(relatedData.getgLotTransactions());
                shopFloorService.updateLotTransactionRecord(request);
            } else if (!isNull(relatedData.getgSnTransactions())) {
                UpdateSnTransactionRecordRequestDTO requestForSn = new UpdateSnTransactionRecordRequestDTO();
                copyProperties(request, requestForSn);
                requestForSn.setTransactionRecord(relatedData.getgSnTransactions());
                shopFloorService.updateSnTransactionRecord(requestForSn);
            }
        }
    }

    private void createOutBoundForTransactApi(TransactOrReturnMaterialApiRelatedData relatedData) throws Exception {
        OutboundRecordCreationNonTcmDTO gHostDto = new OutboundRecordCreationNonTcmDTO();
        BeanUtils.copyProperties(gHostDto, isNull(relatedData.getgLotTransactions()) ? relatedData.getgSnTransactions()
                : relatedData.getgLotTransactions());
        List<OutboundRecordCreationNonTcmDTO> transactionMaterialList = new ArrayList<>();
        transactionMaterialList.add(gHostDto);
        OutboundRecordCreationNonTcmReqDTO outboundCreateReq = new OutboundRecordCreationNonTcmReqDTO();
        outboundCreateReq.setBusinessUnit(relatedData.getRequestDTO().getBusinessUnit());
        outboundCreateReq.setWorkOrder(relatedData.getRequestDTO().getUpperLevelWorkOrder());
        outboundCreateReq.setStepOrder(relatedData.getMatchingLowerLevels().get(0).getStepOrder());
        outboundCreateReq.setTransactionMaterialList(transactionMaterialList);
        outboundCreateReq.setTransactionQuantity(relatedData.getRequestDTO().getLowerLevelIssuedQuantity());
        outboundCreateReq.setTransactionType(relatedData.getAllocationStatusObj().getTransactionType());
        outboundCreateReq.setTransactionTypeId(relatedData.getAllocationStatusObj().getHostTransactionTypeId());
        outboundCreateReq.setTransactionDate(relatedData.getRequestDTO().getTransactionDate());
        outboundCreateReq.setLineNumber(relatedData.getMatchingLowerLevels().get(0).getLlComponentBomConfigId());
        outboundCreateReq.setHostMrpType(relatedData.getTransactHostMrpType());
        outboundCreateReq.setTransactedBy(relatedData.getRequestDTO().getTransactedBy());
        shopFloorService.outboundRecordCreationNonTcm(outboundCreateReq);
    }

    private void handleLotCodeChanged(LowerLevelResponseDTO lowerRecord, String newLotCode,
                                      TransactOrReturnMaterialApiRelatedData relatedData) {
        if ("T".equals(lowerRecord.getTraceByLotCode()) &&
                (isNullorEmpty(newLotCode) || newLotCode.equals(lowerRecord.getLotCode()))) {
            clearTraceability(lowerRecord, relatedData);
        }
    }

    private void handleSerialCodeChanged(LowerLevelResponseDTO lowerRecord, String newSerial,
                                      TransactOrReturnMaterialApiRelatedData relatedData) {
        if ("T".equals(lowerRecord.getTraceByLotCode()) && isNullorEmpty(newSerial)) {
            clearTraceability(lowerRecord, relatedData);
        }
    }

    private void clearTraceability(LowerLevelResponseDTO lowerRecord, TransactOrReturnMaterialApiRelatedData relatedData) {
        lowerRecord.setReceiverNumber(null);
        lowerRecord.setDateCode(null);
        lowerRecord.setHeatCode(null);
        lowerRecord.setTraceCode(null);
        if (!"T".equals(lowerRecord.getTraceByInventoryItemNumber())) {
            lowerRecord.setInventoryItemNumber(null);
            lowerRecord.setContainer(null);
            lowerRecord.setShelfLifeExpiration(null);
            lowerRecord.setShelfLifeWipExpiration(null);
        }
        if("T".equals(relatedData.getBusinessUnit().getUsePickListCreateConfig())) {
            if ("T".equals(lowerRecord.getTraceByLotCode()) && !"T".equals(lowerRecord.getTraceBySerialNumber())) {
                lowerRecord.setLotCode(null);
            } else if (!"T".equals(lowerRecord.getTraceByLotCode()) && "T".equals(lowerRecord.getTraceBySerialNumber())) {
                lowerRecord.setLlSerialNumber(null);
            }
        } else if (!"T".equals(lowerRecord.getTraceBySerialNumber())) {
            lowerRecord.setLlSerialNumber(null);
        }
        lowerRecord.setIsModified(true);
    }

    private SFELowerLevelTransactMaterialGridDataResponseDTO getAvailableTransactionRows(TransactOrReturnMaterialApiRelatedData relatedData) throws Exception {
        SFELowerLevelTransactMaterialGridDataRequestDTO request = new SFELowerLevelTransactMaterialGridDataRequestDTO();
        request.setPartNumber(relatedData.getRequestDTO().getLowerLevelPartNumber());
        request.setProjectId(relatedData.getWorkOrders().getProjectId());
        request.setTaskId(relatedData.getWorkOrders().getTaskId());
        request.setWarehouse(relatedData.getWorkOrders().getWarehouse());
        request.setBusinessUnit(relatedData.getRequestDTO().getBusinessUnit());
        request.setLlComponentBomConfigId(relatedData.getRequestDTO().getLlComponentBomConfigId());
        request.setHostOrganization(relatedData.getWorkOrders().getHostOrganization());
        request.setWorkOrder(relatedData.getWorkOrders().getWorkOrder());
        request.setLlCustCode(relatedData.getMatchingLowerLevels().get(0).getLlCustCode());
        request.setCheckCustomerCode("P".equals(relatedData.getBusinessUnit().getgBusinessUnitExt().getHostMatConsumption()));
        return shopFloorService.getLowerLevelTransactMaterialGridData(request);
    }

    private boolean isValidReasonCode(TransactOrReturnMaterialApiRelatedData relatedData) {
        return !isNullorEmpty(relatedData.getRequestDTO().getReasonCode()) &&
                !ListUtils.isListNullOrEmpty(relatedData.getAllocationStatusObj().getReasonCodeList()) &&
                relatedData.getAllocationStatusObj().getReasonCodeList().stream()
                        .anyMatch(code -> code.getReasonCode().equals(relatedData.getRequestDTO().getReasonCode()));
    }

    private String updateTcmInventoryForTransactApi(TcmInventory tcmInventory, Date now,
                                                    TransactOrReturnMaterialRequestDTO requestDTO) throws Throwable {
        if ("F".equals(tcmInventory.getContainerOpened())) {
            //If container is not opened, then open and set ShelfLifeWipExpirationDate
            tcmInventory.setContainerOpened("T");
            tcmInventory.setDateContainerOpened(now);
            if (tcmInventory.getShelfLifeDaysWip() != null && tcmInventory.getShelfLifeDaysWip() > 0L) {
                Date newShelfLifeWipExpirationDate = dateUtils.addDay(tcmInventory.getDateContainerOpened(), tcmInventory.getShelfLifeDaysWip().intValue());
                tcmInventory.setShelfLifeWipExpirationDate(newShelfLifeWipExpirationDate);
            }
        }
        tcmInventory.setDateRevised(now);
        tcmInventory.setReceivedBy(requestDTO.getTransactedBy());
        //tcmInventoryDAO.saveOrUpdateInventory(tcmInventory, false);
        TCMInventorySaveOrUpdateRequestDTO inventorySaveOrUpdateRequestDTO = new TCMInventorySaveOrUpdateRequestDTO();
        inventorySaveOrUpdateRequestDTO.setBusinessUnit(requestDTO.getBusinessUnit());
        inventorySaveOrUpdateRequestDTO.setInventory(tcmInventory);
        inventorySaveOrUpdateRequestDTO.setIsNew(false);
        inventorySaveOrUpdateRequestDTO.setManufactureDateValidationIgnored(true);
        inventorySaveOrUpdateRequestDTO.setReasonCode(requestDTO.getReasonCode());
        TCMInventorySaveOrUpdateResponseDTO inventorySaveResponse = tcmInventoryMasterService.saveOrUpdateInventory(inventorySaveOrUpdateRequestDTO);
        if(!isNullorEmpty(inventorySaveResponse.getMessage())) {
            return inventorySaveResponse.getMessage();
        }
        return null;
    }
    // Methods used by Transact Material API "/api/tcm/transactOrReturnMaterial" - Ends

    public void updateSNUppperLevelWithLatestBom(List<SnBomUpper> bomUpperLevel, SnUpperLevel snUpperLevel) throws SQLException {
        if(bomUpperLevel != null && bomUpperLevel.size() > 0) {
            snUpperLevel.setUlBomRev(bomUpperLevel.get(0).getUlRev());
            snUpperLevel.setUlPartRev(bomUpperLevel.get(0).getUlPartRev());
            snUpperLevel.setUlConfigMtsn(bomUpperLevel.get(0).getUlBomMtsn());
            if (bomUpperLevel.get(0).getAttachmentGrp() != 0) {
                snUpperLevel.setAttachmentGrp(attachmentsService.copyAttachments("SN", bomUpperLevel.get(0).getBusinessUnit(),
                        bomUpperLevel.get(0).getAttachmentGrp(), "SN", snUpperLevel.getBusinessUnit()));
                DmWhereUsedDTO dmWhereUsedDTO = new DmWhereUsedDTO(snUpperLevel.getAttachmentGrp(), "SN",
                        snUpperLevel.getBusinessUnit(), snUpperLevel.getUlPartNumber(), "Upper Level Comments");
                dmDocumentService.updateDmWhereUsedList(new DmWhereUsedRequestDTO(List.of(dmWhereUsedDTO)));
            }
        }
    }
}

