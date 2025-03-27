// LINT_TAG 8E6991C42361C21A2587DD173F89A971366C3B27139126C3F8446286650B4EC6
package com.tiptech.tipqaservices.service;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.tiptech.tipqadatamodel.dao.AttachmentsDAO;
import com.tiptech.tipqadatamodel.dao.AutoSamplingDAO;
import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.dao.CriteriaDAO;
import com.tiptech.tipqadatamodel.dao.CustomElementDAO;
import com.tiptech.tipqadatamodel.dao.DefectLocationDAO;
import com.tiptech.tipqadatamodel.dao.GAqlSampleDAO;
import com.tiptech.tipqadatamodel.dao.GAutoLevelDAO;
import com.tiptech.tipqadatamodel.dao.GClassCodeDAO;
import com.tiptech.tipqadatamodel.dao.GInspSkillLevelDAO;
import com.tiptech.tipqadatamodel.dao.GPartGroupDAO;
import com.tiptech.tipqadatamodel.dao.GProcessCodesDAO;
import com.tiptech.tipqadatamodel.dao.GSampleLevelsDAO;
import com.tiptech.tipqadatamodel.dao.GSamplePlanDAO;
import com.tiptech.tipqadatamodel.dao.GSerialAssignDAO;
import com.tiptech.tipqadatamodel.dao.GSetupDAO;
import com.tiptech.tipqadatamodel.dao.InspectionDAO;
import com.tiptech.tipqadatamodel.dao.IpSetupDAO;
import com.tiptech.tipqadatamodel.dao.IpSkipLotDAO;
import com.tiptech.tipqadatamodel.dao.IpToolUsageDAO;
import com.tiptech.tipqadatamodel.dao.ItemDAO;
import com.tiptech.tipqadatamodel.dao.MemosDAO;
import com.tiptech.tipqadatamodel.dao.NonconformanceDAO;
import com.tiptech.tipqadatamodel.dao.OperationDAO;
import com.tiptech.tipqadatamodel.dao.ProjectDAO;
import com.tiptech.tipqadatamodel.dao.RiFirstArticleDAO;
import com.tiptech.tipqadatamodel.dao.SecurityDAO;
import com.tiptech.tipqadatamodel.dao.ShopFloorDAO;
import com.tiptech.tipqadatamodel.dao.SnUpperLevelDAO;
import com.tiptech.tipqadatamodel.dao.SpcDAO;
import com.tiptech.tipqadatamodel.dao.TransactionDAO;
import com.tiptech.tipqadatamodel.dao.UserDAO;
import com.tiptech.tipqadatamodel.dao.UtilDAO;
import com.tiptech.tipqadatamodel.dao.WorkOrderDAO;
import com.tiptech.tipqadatamodel.domain.AcIdsBum;
import com.tiptech.tipqadatamodel.domain.GAqlSample;
import com.tiptech.tipqadatamodel.domain.GAutoLevel;
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.GDefectCodes;
import com.tiptech.tipqadatamodel.domain.GHostTrans;
import com.tiptech.tipqadatamodel.domain.GHostTransDisp;
import com.tiptech.tipqadatamodel.domain.GItemMaster;
import com.tiptech.tipqadatamodel.domain.GOperation;
import com.tiptech.tipqadatamodel.domain.GOperationStatus;
import com.tiptech.tipqadatamodel.domain.GPartGroup;
import com.tiptech.tipqadatamodel.domain.GProcessCodes;
import com.tiptech.tipqadatamodel.domain.GProject;
import com.tiptech.tipqadatamodel.domain.GSamplePlans;
import com.tiptech.tipqadatamodel.domain.GSerialAssign;
import com.tiptech.tipqadatamodel.domain.GSetup;
import com.tiptech.tipqadatamodel.domain.GSkillLevelOverride;
import com.tiptech.tipqadatamodel.domain.GSkillsToEmp;
import com.tiptech.tipqadatamodel.domain.GStandardDeviation;
import com.tiptech.tipqadatamodel.domain.GUiCustomRecords;
import com.tiptech.tipqadatamodel.domain.GUiElements;
import com.tiptech.tipqadatamodel.domain.GUiRecordsToElements;
import com.tiptech.tipqadatamodel.domain.GWorkOrderOperationSteps;
import com.tiptech.tipqadatamodel.domain.GWorkOrders;
import com.tiptech.tipqadatamodel.domain.IpCommCrit;
import com.tiptech.tipqadatamodel.domain.IpCommCritHist;
import com.tiptech.tipqadatamodel.domain.IpCritRequiredTools;
import com.tiptech.tipqadatamodel.domain.IpCriteria;
import com.tiptech.tipqadatamodel.domain.IpCriteriaHist;
import com.tiptech.tipqadatamodel.domain.IpFirstReceipt;
import com.tiptech.tipqadatamodel.domain.IpMaster;
import com.tiptech.tipqadatamodel.domain.IpNumCustDataCalcHist;
import com.tiptech.tipqadatamodel.domain.IpNumResult;
import com.tiptech.tipqadatamodel.domain.IpPwadmin;
import com.tiptech.tipqadatamodel.domain.IpRecord;
import com.tiptech.tipqadatamodel.domain.IpRecordAudit;
import com.tiptech.tipqadatamodel.domain.IpRecordToProc;
import com.tiptech.tipqadatamodel.domain.IpResult;
import com.tiptech.tipqadatamodel.domain.IpResultAudit;
import com.tiptech.tipqadatamodel.domain.IpSampLevel;
import com.tiptech.tipqadatamodel.domain.IpSampLevelHist;
import com.tiptech.tipqadatamodel.domain.IpSetup;
import com.tiptech.tipqadatamodel.domain.IpSkipLot;
import com.tiptech.tipqadatamodel.domain.IpTransact;
import com.tiptech.tipqadatamodel.domain.IpType;
import com.tiptech.tipqadatamodel.domain.Nonconform;
import com.tiptech.tipqadatamodel.domain.RiCriteria;
import com.tiptech.tipqadatamodel.domain.RiFirstArticle;
import com.tiptech.tipqadatamodel.domain.SFEToolUsage;
import com.tiptech.tipqadatamodel.domain.SnUpperLevel;
import com.tiptech.tipqadatamodel.domain.SpcCommCrit;
import com.tiptech.tipqadatamodel.domain.SpcCriteria;
import com.tiptech.tipqadatamodel.domain.facade.IpCommCritIntfc;
import com.tiptech.tipqadatamodel.domain.facade.IpCriteriaIntfc;
import com.tiptech.tipqadatamodel.domain.facade.MemoTextIntfc;
import com.tiptech.tipqadatamodel.dto.AcceptedMrbAndWriteWoDTO;
import com.tiptech.tipqadatamodel.dto.AssignedSerialNumberForWorkOrderDTO;
import com.tiptech.tipqadatamodel.dto.AssignedSerialNumberForWorkOrderResponseDTO;
import com.tiptech.tipqadatamodel.dto.AttachmentRequestDTO;
import com.tiptech.tipqadatamodel.dto.AttachmentResponseDTO;
import com.tiptech.tipqadatamodel.dto.AttachmentUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.CriteriaUsageListRequestDTO;
import com.tiptech.tipqadatamodel.dto.CriteriaUsageListResponseDTO;
import com.tiptech.tipqadatamodel.dto.DMAttachmentRequestDTO;
import com.tiptech.tipqadatamodel.dto.ElementSpecificDataDTO;
import com.tiptech.tipqadatamodel.dto.FaiDTO;
import com.tiptech.tipqadatamodel.dto.FindFormNCRequestDTO;
import com.tiptech.tipqadatamodel.dto.GetDefaultCritRequestDTO;
import com.tiptech.tipqadatamodel.dto.GetIpCommonCriteriaHistAuditTrailResponseDTO;
import com.tiptech.tipqadatamodel.dto.GetIpCriteriaHistAuditTrailResponseDTO;
import com.tiptech.tipqadatamodel.dto.IPInspectRecord;
import com.tiptech.tipqadatamodel.dto.IPLotResultSubReportDTO;
import com.tiptech.tipqadatamodel.dto.InspectionCriteriaDTO;
import com.tiptech.tipqadatamodel.dto.IpCommodityCodeToCommonCriteriaResponseListDTO;
import com.tiptech.tipqadatamodel.dto.IpCriteriaSubReportDTO;
import com.tiptech.tipqadatamodel.dto.IpFaiDetaillistRequestDTO;
import com.tiptech.tipqadatamodel.dto.IpFaiReportRequestDTO;
import com.tiptech.tipqadatamodel.dto.IpFirstPassYieldReportRequestDTO;
import com.tiptech.tipqadatamodel.dto.IpGetDefaultCritResponseDTO;
import com.tiptech.tipqadatamodel.dto.IpLotCertificationLetterReportDTO;
import com.tiptech.tipqadatamodel.dto.IpMasterRelationQueryDTO;
import com.tiptech.tipqadatamodel.dto.IpMasterRelationQueryResultDTO;
import com.tiptech.tipqadatamodel.dto.IpMasterRelationValidationDTO;
import com.tiptech.tipqadatamodel.dto.IpMeasurementDetailSubReportDTO;
import com.tiptech.tipqadatamodel.dto.IpNcHistoryRequestDTO;
import com.tiptech.tipqadatamodel.dto.IpProcessToCommonCriteriaListResponseDTO;
import com.tiptech.tipqadatamodel.dto.IpRecordDeleteRequestDTO;
import com.tiptech.tipqadatamodel.dto.IpRecordRequestDTO;
import com.tiptech.tipqadatamodel.dto.IpRecordResponseDTO;
import com.tiptech.tipqadatamodel.dto.IpRecordToProcDTO;
import com.tiptech.tipqadatamodel.dto.IpResultToolUsageDTO;
import com.tiptech.tipqadatamodel.dto.IpSampLevelQueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.IpSampLevelQueryResponseDTO;
import com.tiptech.tipqadatamodel.dto.IpSkipLotAuditTrailRequestDTO;
import com.tiptech.tipqadatamodel.dto.IpSkipLotListRequestDTO;
import com.tiptech.tipqadatamodel.dto.IpSpecificCriteriaRequestDTO;
import com.tiptech.tipqadatamodel.dto.IpToolUsageDTO;
import com.tiptech.tipqadatamodel.dto.IpUpdateDefaultCritRequestDTO;
import com.tiptech.tipqadatamodel.dto.LinkedNcDTO;
import com.tiptech.tipqadatamodel.dto.LinkedNcForLotCertLetterReportDTO;
import com.tiptech.tipqadatamodel.dto.NCLetterDTO;
import com.tiptech.tipqadatamodel.dto.NcKeyDataUpdateDTO;
import com.tiptech.tipqadatamodel.dto.OperationCodeQueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.OperationCodeToCommonCriteriaResponseListDTO;
import com.tiptech.tipqadatamodel.dto.PartGroupToCommonCriteriaListResponseDTO;
import com.tiptech.tipqadatamodel.dto.ProcessCodeIPCriteriaDTO;
import com.tiptech.tipqadatamodel.dto.SFEToolUsageDTO;
import com.tiptech.tipqadatamodel.dto.SerialDTO;
import com.tiptech.tipqadatamodel.dto.SnProcRequestDTO;
import com.tiptech.tipqadatamodel.dto.UpdateWorkOrderOperationStepsRequestDTO;
import com.tiptech.tipqadatamodel.dto.WorkOrderOperationStepDTO;
import com.tiptech.tipqadatamodel.dto.as9102DTO;
import com.tiptech.tipqadatamodel.dto.as9102form1DTO;
import com.tiptech.tipqadatamodel.dto.as9102form2DTO;
import com.tiptech.tipqadatamodel.dto.as9102form3DTO;
import com.tiptech.tipqadatamodel.dto.ipDuplicateDTO;
import com.tiptech.tipqadatamodel.enums.CriteriaType;
import com.tiptech.tipqadatamodel.enums.UpdateKind;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.ListUtils;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqadatamodel.util.PropertyUtil;
import com.tiptech.tipqadatamodel.util.QIFValidator;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.domain.IpInspectionQuantityDelta;
import com.tiptech.tipqaservices.dto.AddCommonCriteriaRequestDTO;
import com.tiptech.tipqaservices.dto.AttachmentCopyRequestDTO;
import com.tiptech.tipqaservices.dto.AutoFillInspectionProcessCodeRequestDTO;
import com.tiptech.tipqaservices.dto.CriteriaDetailDropDownInfoResponseDTO;
import com.tiptech.tipqaservices.dto.CustomElementCreateResponseDTO;
import com.tiptech.tipqaservices.dto.DefectCodeSubsetDTO;
import com.tiptech.tipqaservices.dto.DeleteInspectionRowRequestDTO;
import com.tiptech.tipqaservices.dto.DmWhereUsedDTO;
import com.tiptech.tipqaservices.dto.DmWhereUsedRequestDTO;
import com.tiptech.tipqaservices.dto.EnableCustomDataCaptureRequestDTO;
import com.tiptech.tipqaservices.dto.FaiListDTO;
import com.tiptech.tipqaservices.dto.GProcessCodeByOperationRequestDTO;
import com.tiptech.tipqaservices.dto.GProcessCodeResponseDTO;
import com.tiptech.tipqaservices.dto.GetAQLListRequestDTO;
import com.tiptech.tipqaservices.dto.GetAQLListResponseDTO;
import com.tiptech.tipqaservices.dto.GetCustomDataCalcRunTimeDataRequestDTO;
import com.tiptech.tipqaservices.dto.GetCustomDataCalcRunTimeDataResponseDTO;
import com.tiptech.tipqaservices.dto.GetProcessCodesResponseDTO;
import com.tiptech.tipqaservices.dto.GetWorkOrderOperationStepsForMassUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.IPFaiRecordRequestDTO;
import com.tiptech.tipqaservices.dto.IPInspectDetailRequestDTO;
import com.tiptech.tipqaservices.dto.IPInspectionResponseDTO;
import com.tiptech.tipqaservices.dto.IPInspectionTraceHistListResponseDTO;
import com.tiptech.tipqaservices.dto.IPInspectionTraceHistRequestDTO;
import com.tiptech.tipqaservices.dto.IPInstructionsListRequestDTO;
import com.tiptech.tipqaservices.dto.IPInstructionsListResponseDTO;
import com.tiptech.tipqaservices.dto.IPOfflineInspectDetailRequestDTO;
import com.tiptech.tipqaservices.dto.IPOfflineInspectionListResponseDTO;
import com.tiptech.tipqaservices.dto.IPSetupResponseDTO;
import com.tiptech.tipqaservices.dto.IPWorkOrderSerialListRequestDTO;
import com.tiptech.tipqaservices.dto.InsertCommonCriteriaRequestDTO;
import com.tiptech.tipqaservices.dto.InsertCommonCriteriaResponseDTO;
import com.tiptech.tipqaservices.dto.InspectionListingRequestDTO;
import com.tiptech.tipqaservices.dto.InspectionMemoRequestDTO;
import com.tiptech.tipqaservices.dto.InspectionResponseDTO;
import com.tiptech.tipqaservices.dto.InspectionSaveCritDTO;
import com.tiptech.tipqaservices.dto.IpBlankCritRequestDTO;
import com.tiptech.tipqaservices.dto.IpCheckSkipLotRecordRequestDTO;
import com.tiptech.tipqaservices.dto.IpCommCritWithText;
import com.tiptech.tipqaservices.dto.IpCommonCriteriaBaseRequestDTO;
import com.tiptech.tipqaservices.dto.IpCriteriaBaseRequestDTO;
import com.tiptech.tipqaservices.dto.IpCriteriaDetailDropDownInfoResponseDTO;
import com.tiptech.tipqaservices.dto.IpCriteriaListResponseDTO;
import com.tiptech.tipqaservices.dto.IpCriteriaReqToolListRequestDTO;
import com.tiptech.tipqaservices.dto.IpCriteriaReqToolListResponseDTO;
import com.tiptech.tipqaservices.dto.IpFaiDetaillistResponseDTO;
import com.tiptech.tipqaservices.dto.IpFirstPassYieldReportDTO;
import com.tiptech.tipqaservices.dto.IpModifyKeyDataRequestDTO;
import com.tiptech.tipqaservices.dto.IpNcHistoryResponseDTO;
import com.tiptech.tipqaservices.dto.IpNumCustDataCalcHistDTO;
import com.tiptech.tipqaservices.dto.IpPwAdminResponseDTO;
import com.tiptech.tipqaservices.dto.IpRecordListResponseDTO;
import com.tiptech.tipqaservices.dto.IpRecordsByDpmSnRequestDTO;
import com.tiptech.tipqaservices.dto.IpReverseRequestDTO;
import com.tiptech.tipqaservices.dto.IpSampLevelSaveUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.IpSampleLevelListResponseDTO;
import com.tiptech.tipqaservices.dto.IpSetupDTO;
import com.tiptech.tipqaservices.dto.IpSkipLotAuditTrailResponseDTO;
import com.tiptech.tipqaservices.dto.IpSkipLotListResponseDTO;
import com.tiptech.tipqaservices.dto.IpSkipLotSaveUpdateRequestResponseDTO;
import com.tiptech.tipqaservices.dto.IpSpecificCriteriaResponseDTO;
import com.tiptech.tipqaservices.dto.IpTraceableConfigurationSetupRequestDTO;
import com.tiptech.tipqaservices.dto.IpTraceableConfigurationSetupResponseDTO;
import com.tiptech.tipqaservices.dto.MemoRequestDTO;
import com.tiptech.tipqaservices.dto.MemoResponseDTO;
import com.tiptech.tipqaservices.dto.MilStdCriteriaDTO;
import com.tiptech.tipqaservices.dto.NcTypeRequestDTO;
import com.tiptech.tipqaservices.dto.QIFCriteriaDataDTO;
import com.tiptech.tipqaservices.dto.QIFMeasurementDataDTO;
import com.tiptech.tipqaservices.dto.QIFMeasurementResponseDTO;
import com.tiptech.tipqaservices.dto.QIFStatisticalDataDTO;
import com.tiptech.tipqaservices.dto.QIFTraceabilityDataDTO;
import com.tiptech.tipqaservices.dto.QIFUploadDTO;
import com.tiptech.tipqaservices.dto.RecordLockingResponseDTO;
import com.tiptech.tipqaservices.dto.RecordToolUsageRequestDTO;
import com.tiptech.tipqaservices.dto.ReportResponseDTO;
import com.tiptech.tipqaservices.dto.SaveInspectionRowRequestDTO;
import com.tiptech.tipqaservices.dto.SaveIpCommonCriteriaRequestDTO;
import com.tiptech.tipqaservices.dto.SaveIpCriteriaRequestDTO;
import com.tiptech.tipqaservices.dto.SaveIpMaintenanceRequestDTO;
import com.tiptech.tipqaservices.dto.SaveIpNumCustDataCalcHistRequestDTO;
import com.tiptech.tipqaservices.dto.SaveIpNumCustDataCalcHistResponseDTO;
import com.tiptech.tipqaservices.dto.SaveMultipleIpSpecCritRequestDTO;
import com.tiptech.tipqaservices.dto.SerialListResponseDTO;
import com.tiptech.tipqaservices.dto.SerialMapDTO;
import com.tiptech.tipqaservices.dto.SerialNumberSaveDTO;
import com.tiptech.tipqaservices.dto.SuccessDTO;
import com.tiptech.tipqaservices.dto.UploadIpCriteriaResponseDTO;
import com.tiptech.tipqaservices.dto.ValidationResponse;
import com.tiptech.tipqaservices.dto.helper.AttachmentManager;
import com.tiptech.tipqaservices.dto.helper.DTOHelper;
import com.tiptech.tipqaservices.enums.ValidationType;
import com.tiptech.tipqaservices.service.utils.InspectionUtilService;
import com.tiptech.tipqaservices.util.DebugUtility;
import com.tiptech.tipqaservices.util.ResultAndMessage;
import com.tiptech.tipqaservices.util.TimeZoneConvertService;
import net.sf.jasperreports.engine.JREmptyDataSource;
import net.sf.jasperreports.engine.JasperFillManager;
import net.sf.jasperreports.engine.JasperPrint;
import net.sf.jasperreports.engine.data.JRBeanCollectionDataSource;
import org.apache.commons.beanutils.BeanUtils;
import org.apache.commons.lang3.ArrayUtils;
import org.apache.commons.lang3.tuple.Triple;
import org.apache.logging.log4j.Level;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.apache.maven.shared.utils.StringUtils;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.springframework.beans.BeansException;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.w3c.dom.Document;
import org.xml.sax.InputSource;

import javax.imageio.ImageIO;
import jakarta.servlet.ServletContext;
import javax.xml.parsers.DocumentBuilder;
import javax.xml.parsers.DocumentBuilderFactory;
import java.awt.image.BufferedImage;
import java.io.ByteArrayInputStream;
import java.io.File;
import java.io.IOException;
import java.io.StringReader;
import java.lang.reflect.InvocationTargetException;
import java.math.BigDecimal;
import java.math.RoundingMode;
import java.security.InvalidParameterException;
import java.sql.Clob;
import java.sql.SQLException;
import java.text.ParseException;
import java.text.SimpleDateFormat;
import java.time.DayOfWeek;
import java.time.Instant;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.ZoneId;
import java.time.format.DateTimeFormatter;
import java.time.temporal.TemporalAdjusters;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Calendar;
import java.util.Collections;
import java.util.Comparator;
import java.util.Date;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.Objects;
import java.util.Set;
import java.util.function.Function;
import java.util.stream.Collectors;

import static com.tiptech.tipqadatamodel.util.PropertyHelper.copyProperties;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import static com.tiptech.tipqadatamodel.util.StringHelper.removeTrailingBrTagsFromText;
import static java.util.Objects.isNull;
import static java.util.Objects.nonNull;
import static java.util.stream.Collectors.toMap;

//import com.tiptech.tipqaservices.dto.GetIpCriteriaAuditTrailResponseDTO;

@Service( value = "InspectionService" )
@Scope( "singleton" )
public class InspectionService {

    @Autowired
    private AttachmentsDAO attachmentsDAO;

    @Autowired
    private BusinessUnitDAO businessUnitDAO;

    @Autowired
    private BusinessUnitService businessUnitService;

    @Autowired
    private ProjectDAO projectDAO;

    @Autowired
    private CriteriaDAO criteriaDAO;

    @Autowired
    private DateUtils dateUtils;

    @Autowired
    private ExportLicenseService exportLicenseSvc;

    @Autowired
    private GSerialAssignDAO gSerialAssignDAO;

    @Autowired
    private GSetupDAO gSetupDAO;

    @Autowired
    private InspectionDAO inspectionDAO;

    @Autowired
    private InspectionUtilService inspectionUtilService;

    @Autowired
    private IpToolUsageDAO ipToolUsageDAO;

    @Autowired
    private ItemDAO itemDAO;

    @Autowired
    private NonconformanceDAO nonconformanceDAO;

    @Autowired
    private MemosDAO memosDAO;

    @Autowired
    private MemoService memoService;

    @Autowired
    private RecordLockingService recordLockingService;

    @Autowired
    private SecurityDAO securityDAO;

    @Autowired
    private SnProcService snProcService;

    @Autowired
    private SnUpperLevelDAO snUpperLevelDAO;

    @Autowired
    private ToolUsageService toolUsageService;

    @Autowired
    private TransactionDAO transactionDAO;

    @Autowired
    private UserInfo userInfo;

    @Autowired
    private UserService userService;

    @Autowired
    private ValidationService validationService;

    @Autowired
    private UtilDAO utilDAO;

    @Autowired
    private WorkOrderDAO workOrderDAO;

    @Autowired
    private GClassCodeDAO gClassCodeDAO;

    @Autowired
    private GInspSkillLevelDAO gInspSkillLevelDAO;

    @Autowired
    private GProcessCodesDAO gProcessCodesDAO;

    @Autowired
    private DefectLocationDAO defectLocationDAO;

    @Autowired
    private GSampleLevelsDAO gSampleLevelsDAO;

    @Autowired
    private GSamplePlanDAO gSamplePlanDAO;

    @Autowired
    private GAqlSampleDAO gAqlSampleDAO;

    @Autowired
    private GAutoLevelDAO gAutoLevelDAO;

    @Autowired
    private AttachmentsService attachmentService;

//    @Autowired
//    private HtmlToRtfConverter htmlToRtfConverter;

    @Autowired
    private SpcService spcService;

    @Autowired
    private SpcDAO spcDAO;

    @Autowired
    private SessionFactory sessionFactory;

    @Autowired
    private ReceivingInspectionService receivingInspectionService;

    @Autowired
    private ShopFloorService shopFloorService;

    @Autowired
    private SerialService serialService;

    @Autowired
    private QIFService qifService;

    @Autowired
    private CustomElementDAO customElementDAO;

    @Autowired
    private CustomDataCaptureService customDataCaptureService;

    @Autowired
    private ServletContext context;

    @Autowired
    private ReportService reportService;

    @Autowired
    private NonconformanceService nonconformanceService;

    @Autowired
    private AttachmentsService attachmentsService;

    @Autowired
    private OperationDAO operationDAO;

    @Autowired
    private IpSkipLotDAO ipSkipLotDAO;

    @Autowired
    private IpSetupDAO ipSetupDAO;

    @Autowired
    private GPartGroupDAO gPartGroupDAO;

    @Autowired
    private RiFirstArticleDAO riFirstArticleDAO;

    @Autowired
    private UtilService utilService;

    @Autowired
    private UserDAO userDAO;

    @Autowired
    private TimeZoneConvertService timeZoneConvertService;

    @Autowired
    private DashboardService dashboardService;

    @Autowired
    private ShopFloorDAO shopFloorDAO;

    @Autowired
    private WorkOrderService workOrderService;

    @Autowired
    private DMDocumentService dmDocumentService;

    @Autowired
    private CommonCodeMaintService commonCodeMaintService;

    final static Logger logger = LogManager.getLogger( InspectionService.class );
    long displayNum = 1;

    public IpSetupDTO getIpSetup() throws Exception {
        IpSetup ipSetup = inspectionDAO.getIpSetup( userInfo.getBusinessUnit() );
        IpSetupDTO dto = new IpSetupDTO();
        dto.setIpSetup( ipSetup );
        return dto;
    }

    public IPInspectionResponseDTO getIPInspectDetail ( IPInspectDetailRequestDTO req ) throws Exception {

        IPInspectionResponseDTO response = new IPInspectionResponseDTO();

        List<String> businessUnits = businessUnitService.getBusinessUnitList( userInfo.getBusinessUnit() );

        if(req.getIpRecordPk() == null || req.getIpRecordPk() == 0){
            if (req.getIpsn() == null || req.getIpsn() == 0) {
                logger.error("Both ipRecordPk and ipsn missing");
                response.setMessage("Both ipRecordPk and ipsn missing");
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                return response;
            }
            IpRecord rec = inspectionDAO.getIpRecord( req.getBusinessUnit(), req.getIpsn() );
            req.setIpRecordPk(rec.getIpRecordPk());
        }

        IpPwadmin ipPwadmin = securityDAO.getIpPwadmin( userInfo.getSecurityGroups(), userInfo.getBusinessUnit() );
        if ( ipPwadmin == null ) {
            logger.error( "Could not load IP Pwadmin data. Security groups= " + userInfo.getSecurityGroups().toString() + ". BU = " + userInfo.getBusinessUnit() );
            response.setMessage( "Could not load IP Pwadmin data." );
            response.setMessageType( EnumTypes.MESSAGE_TYPE.ERROR );
            return response;
        }
        response.setIpPwadmin( ipPwadmin );

        IpSetup ipSetup = inspectionDAO.getIpSetup( userInfo.getBusinessUnit() );
        response.setIpSetup( ipSetup );

        IPInspectRecord ipRec = inspectionDAO.getIPInspect( req.getIpRecordPk(), userInfo.getRestrictCustomer(), businessUnits );

        if (!isNull(ipRec.getAuditCommentsMtsn()) && ipRec.getAuditCommentsMtsn() > 0L) {
            MemoRequestDTO memoReq = new MemoRequestDTO("IP", "A", ipRec.getAuditCommentsMtsn());
            ipRec.setComments(memoService.getMemoText(memoReq, ipRec.getBusinessUnit()).getText());
        }

        if ( ipRec == null ) {
            logger.error( "Could not load IP Record data. ip_record_pk = " + req.getIpRecordPk() );
            response.setMessage( "Could not load IP Record data." );
            response.setMessageType( EnumTypes.MESSAGE_TYPE.ERROR );
            return response;
        }
        response.setIpRec( ipRec );

        IpType ipTypeDBObj = inspectionDAO.getIpType(
                ipRec.getTypeCode(),
                ipRec.getTypeRev(),
                ipRec.getBusinessUnit() );
        response.setIpTypeObj( ipTypeDBObj );

        // lock record?
        boolean lockRecord = isNull( req.getLockRecord() ) || req.getLockRecord(); //If opening the IP in read-only mode do not lock.
        boolean canEdit = !"C".equals( ipRec.getInspStatus() ) || ( ipPwadmin != null && "T".equals( ipPwadmin.getEditClosedInsp() ) && "C".equals( ipRec.getInspStatus() ) );
        if ( lockRecord && canEdit ) {
//            boolean isActivateTimeTrac = false;
//            if("T".equals(ipTypeDBObj.getActivateTimeTrac())){
//                isActivateTimeTrac = true;
//            }
//            RecordLockingResponseDTO recordLockingResponseDTO
//                    = recordLockingService.lockRecord(
//                            ipRec.getIpsn(),
//                            "IP",
//                            userInfo.getLoginId(),
//                            ipRec.getBusinessUnit(), isActivateTimeTrac );
//
//            boolean recordLockOk = recordLockingResponseDTO.isSuccess();
//            if ( !recordLockOk ) {
//                response.setMessage( recordLockingResponseDTO.getMessage() );
//                response.setMessageType( EnumTypes.MESSAGE_TYPE.ERROR );
//                return response;
//            }
        }

        // Should I comment this out, as this functionality has been added to createIpRecord()? -tab 9/26/2019
        if ( ipRec.getPartGroup() == null || ipRec.getCommRefNum() == null ) {
            GItemMaster gItemMaster = itemDAO.getItemMaster( ipRec.getPartNumber(), businessUnits );
            if(!isNull(gItemMaster)){
                if ( StringUtils.isEmpty( ipRec.getPartGroup() ) ) {
                    ipRec.setPartGroup( gItemMaster.getPartGroup() );
                }
                if ( StringUtils.isEmpty( ipRec.getCommRefNum() ) ) {
                    ipRec.setCommRefNum( gItemMaster.getCommRefNum() );
                }
            }
        }

        // loading serial numbers
        List<SerialDTO> serialDTOList = getIpTransectList(ipRec.getBusinessUnit(), ipRec.getIpsn(), ipRec.getWorkOrder());
        response.setSerialList( serialDTOList );

        if(serialDTOList.isEmpty()) { //If non serialed
            List<LinkedNcDTO> linkedNcRecords = nonconformanceDAO.getLinkedNcRecords(ipRec.getBusinessUnit(), "IP", ipRec.getIpsn());
            response.setLinkedNcRecords(linkedNcRecords);
        }

        // load existing ip criteria
        List<IpResult> ipResultList = inspectionDAO.getIpResultList( ipRec.getBusinessUnit(), ipRec.getIpsn() );
        response.setSpecificCriteriaDTOList( transformIpResults( ipResultList, ipTypeDBObj, ipRec.getLotQty().longValue(), ipSetup, serialDTOList, ipRec.getIpsn() ) );

        if(response.getSpecificCriteriaDTOList() != null && response.getSpecificCriteriaDTOList().size() > 0) {
            List<IpCritRequiredTools> criteriaRequiredTolsRequestDTO = new ArrayList();
            List<IpCritRequiredTools> critRequiredTools = new ArrayList<>();
            for(InspectionCriteriaDTO item : response.getSpecificCriteriaDTOList()) {
                if(criteriaRequiredTolsRequestDTO.stream().filter(item2 -> item.getCritCode().equals(item2.getCritCode())
                                && item.getCritSN().longValue() == item2.getCritSn()
                                && item.getCritRev().equals(item2.getCritRev())
                                && item.getBusinessUnit().equals(item2.getBusinessUnit()))
                        .collect(Collectors.toList())
                        .size() < 1) {
                    criteriaRequiredTolsRequestDTO.add(new IpCritRequiredTools(item.getCritSN(), item.getCritCode(), item.getCritRev(), item.getBusinessUnit()));
                }
            }

            for(IpCritRequiredTools item : criteriaRequiredTolsRequestDTO) {
                List<IpCritRequiredTools> requiredTools = inspectionDAO.getIpCriteriaReqToolList(item.getCritCode(), item.getCritRev(), item.getCritSn(), item.getBusinessUnit());
                if(requiredTools != null && requiredTools.size() > 0) {
                    critRequiredTools.addAll(requiredTools);
                }
            }
            response.setCritRequiredTools(critRequiredTools);
        }
        List<GSkillsToEmp> gSkillsToEmpList
                = userService.getGSkillsToEmpList(
                userInfo.getLoginId(),
                userInfo.getBusinessUnit() );
        response.setgSkillsToEmpList( gSkillsToEmpList );

        //get relation of process codes
        List<IpRecordToProc> recordToProcess = gProcessCodesDAO.getIpRecordToProcessCode(ipRec.getIpsn());
        List<IpRecordToProcDTO> recordProcessCodes = new ArrayList<>();

        //needed for defect code?!?
        List<String> processCodeStringList = new ArrayList<>();
        for(IpRecordToProc procRec : recordToProcess){
            GProcessCodes tempProcCode = gProcessCodesDAO.getProcessCode(procRec.getProcessCode(), businessUnits, EnumTypes.MODULE_NAME.IP, false);
            IpRecordToProcDTO tempProcessToProc = new IpRecordToProcDTO();
            if(!isNull(tempProcCode)) {
                BeanUtils.copyProperties(tempProcessToProc, tempProcCode);
            }
            tempProcessToProc.setIpRecordToProcPk(procRec.getIpRecordToProcPk());
            tempProcessToProc.setDateModified(procRec.getDateModified());
            tempProcessToProc.setWhoModified(procRec.getWhoModified());
            recordProcessCodes.add(tempProcessToProc);
            //recordProcessCodes.add(gProcessCodesDAO.getProcessCode(procRec.getProcessCode(), businessUnits, EnumTypes.MODULE_NAME.IP, false));

            //needed for defect code?!?
            processCodeStringList.add(procRec.getProcessCode());
        }
        response.setProcessCodeRel(recordProcessCodes);

        List<GDefectCodes> gDefectCodeList
                = inspectionDAO.getDefectCodeList( businessUnits,
                ipTypeDBObj.getUseProcessToDefect(),
                ipTypeDBObj.getUseDefectLocRel(),
                processCodeStringList );  //mob 10/4/2016 #33271

        List<DefectCodeSubsetDTO> defectCodeSubsetDTOList = new ArrayList();
        for ( GDefectCodes dto : gDefectCodeList ) {
            DefectCodeSubsetDTO defectCodeSubsetDTO = new DefectCodeSubsetDTO();
            defectCodeSubsetDTO.setBusinessUnit( dto.getBusinessUnit() );
            defectCodeSubsetDTO.setDefectCode( dto.getDefectCode() );
            defectCodeSubsetDTO.setDefLongDesc( dto.getDefLongDesc() );
            defectCodeSubsetDTOList.add( defectCodeSubsetDTO );
        }
        response.setDefectCodeList( defectCodeSubsetDTOList );

        String allowIpUseCriteriaStatus = userInfo.getConsolidatedSecurityGroup().getAllowIpUseCriteriaStatus();
        List<GOperationStatus> gOperationStatusList
                = inspectionDAO.getGOperationStatus( businessUnits, allowIpUseCriteriaStatus );
        response.setgOperationStatusList( gOperationStatusList );

        //JPC 8/18/16 ID#33332 IP Record Tools.
        List<IpToolUsageDTO> toolUsageList = ipToolUsageDAO.getIpToolUsage( ipRec.getBusinessUnit(), ipRec.getIpsn() );
        response.setIpToolUsageData( toolUsageList );

        GWorkOrders workOrder = workOrderDAO.getGWorkOrder(response.getIpRec().getWorkOrder(), userInfo.getBusinessUnit());
        response.setWorkOrder(workOrder);

        BigDecimal stepQty = BigDecimal.ZERO;
        if (workOrder != null) {
            stepQty = returnWoStepQuantityForIp(workOrder, response.getIpRec());
        }
        response.setStepQty(stepQty);

        calculateStandardDeviationForIP(response.getSpecificCriteriaDTOList());

        return response;
    }

    public void calculateStandardDeviationForIP(List<InspectionCriteriaDTO> criteriaRecords) {
        Map<String , List<InspectionCriteriaDTO>> criteriaRecordMap = new HashMap<>();
        for(InspectionCriteriaDTO record : criteriaRecords){
            if( !isNullorEmpty(record.getMeasurementType()) && record.getMeasurementType().equals("V")){
                String criteriaCode = record.getCritCode();
                if(!criteriaRecordMap.containsKey(criteriaCode)){
                    criteriaRecordMap.put(criteriaCode, new ArrayList<>());
                }
                criteriaRecordMap.get(criteriaCode).add(record);
            }
        }

        for(Map.Entry<String, List<InspectionCriteriaDTO>> entry : criteriaRecordMap.entrySet()){
            List<InspectionCriteriaDTO> separateList = entry.getValue();
            List<BigDecimal> measureValues  = new ArrayList<>();
            BigDecimal sumMeasures = BigDecimal.ZERO;
            for(InspectionCriteriaDTO record: separateList){
                if(!isNull(record.getMeasure())){
                    measureValues.add(new BigDecimal(record.getMeasure().toString()));
                    sumMeasures = sumMeasures.add(record.getMeasure());
                }
            }
            if(!measureValues.isEmpty()){
                BigDecimal standardDeviation = commonCodeMaintService.calculateStdDeviation(measureValues);
                for(InspectionCriteriaDTO record: separateList){
                    if(!isNull(record.getMeasure())) {
                        record.setStddev(standardDeviation);
                        calculateFvalueAndKQualityIndexForIp(record, sumMeasures);
                    }
                }
            }
        }
    }

    public void calculateFvalueAndKQualityIndexForIp(InspectionCriteriaDTO record, BigDecimal sumMeasures){
        if(isNull(record.getStddev())) return;
        BigDecimal sampleMean = sumMeasures.divide(record.getSampleSize(),6, RoundingMode.HALF_UP);
        BigDecimal specMin = record.getSpecMin();
        BigDecimal specMax = record.getSpecMax();
        BigDecimal kQualityIndex = BigDecimal.ZERO;
        BigDecimal fValue = BigDecimal.ZERO;
        BigDecimal stdDev = record.getStddev();

        if (stdDev.compareTo(BigDecimal.ZERO) > 0) {
            String toleranceType = record.getToleranceType();
            BigDecimal minQualityIndex = BigDecimal.ZERO;
            if (specMin != null) {
                minQualityIndex = sampleMean.subtract(specMin).divide(stdDev, 6, RoundingMode.HALF_UP);
            }
            BigDecimal maxQualityIndex = BigDecimal.ZERO;
            if (specMax != null) {
                maxQualityIndex = specMax.subtract(sampleMean).divide(stdDev, 6, RoundingMode.HALF_UP);
            }
            switch ( toleranceType ) {
                case "N":
                    kQualityIndex = minQualityIndex;
                    break;
                case "X":
                    kQualityIndex = maxQualityIndex;
                    break;
                case "M":
                case "B":
                case "U":
                    kQualityIndex = minQualityIndex.min(maxQualityIndex);
                    fValue = stdDev.divide(specMax.subtract(specMin),6, RoundingMode.HALF_UP);
                    break;
                default:
                    break;
            }
        }
        record.setkQualityIndex(kQualityIndex.compareTo(BigDecimal.ZERO) > 0 ? kQualityIndex : BigDecimal.ZERO);
        record.setfValue(fValue.compareTo(BigDecimal.ZERO) > 0 ? fValue : BigDecimal.ZERO);

    }

    public List<SerialDTO> getIpTransectList(String bu, Long ipsn, String workOrder) {
        List<Object[]> ipTransactionListObject = transactionDAO.getTransectionList( bu, ipsn, workOrder );
        List<SerialDTO> serialDTOList = new ArrayList<>();
        for ( Object queryObject[] : ipTransactionListObject ) {
            Nonconform nonconform = null;
            Long childNcsn = ( queryObject[4] != null ) ? ( (BigDecimal) queryObject[4] ).longValue() : null;
            if ( !isNull( childNcsn ) && childNcsn > 0) {
                nonconform = nonconformanceDAO.getNonconformance( childNcsn, (String) queryObject[10] );
            }
            SerialDTO serialDTO = new SerialDTO(queryObject, nonconform);
            serialDTOList.add( serialDTO );
        }
        return serialDTOList;
    }

    public SerialMapDTO getWorkOrderSerialList ( IPWorkOrderSerialListRequestDTO req ) throws Exception {
        SerialMapDTO response = new SerialMapDTO();
        String busUnit = req.getBusinessUnit();
        if ( StringUtils.isEmpty( busUnit ) ) {
            busUnit = userInfo.getBusinessUnit();
        }
        List<String> buList = businessUnitService.getBusinessUnitList( busUnit );
        Set<String> sset = new HashSet();
        List<Long> ipsnList = inspectionDAO.getWorkOrderIpsnList( busUnit, req.getWorkOrder(), req.getOperationCode(), req.getStepOrder(), req.getStepOrderSub());
        if ( ipsnList.size() > 0 ) {
            List<IpTransact> list = transactionDAO.getIpTransactList( busUnit, ipsnList );
            for ( IpTransact t : list ) {
                if(!isNull(t.getSerialNum())){
                    sset.add( t.getSerialNum() );
                }
            }
        }
        List<String> serialList = new ArrayList<>();
        if ( "T".equals( req.getReinspect() )) {
            if(sset.size() > 0){
                serialList.addAll( sset );
                Collections.sort( serialList );
            }
        } else {
            AssignedSerialNumberForWorkOrderResponseDTO dto = gSerialAssignDAO.getAssignedSerialNumberForWO( buList, busUnit, req.getWorkOrder(), false );

            if (req.hasStepInfo()) {
                Long minStepSn = shopFloorDAO.getMinStepSn(req.getWorkOrder(), req.getOperationCode(), req.getStepOrder(),
                        req.getStepOrderSub(), req.getBusinessUnit());
                List<String> serialPkList = gSerialAssignDAO.getSerialListByStep(minStepSn, req.getBusinessUnit());
                if (!ListUtils.isListNullOrEmpty(serialPkList)) {
                    dto.setAssignedSerialNumberList(dto.getAssignedSerialNumberList().stream().filter(serial -> serialPkList.contains(serial.getSerialNum())).collect(Collectors.toList()));
                }
            }

            if ( dto != null && dto.getAssignedSerialNumberList() != null ) {
                for ( AssignedSerialNumberForWorkOrderDTO item : dto.getAssignedSerialNumberList() ) {
                    if ( !sset.contains( item.getSerialNum() ) ) {
                        serialList.add( item.getSerialNum() );
                    }
                }
            }
//            List<String> list = workOrderDAO.getWorkOrderSerialForOp( req.getWorkOrder(), req.getBusinessUnit(), req.getOperationCode(), req.getStepOrder(), req.getStepOrderSub() );

        }
        Map<String, Boolean> serialByScrapStatus = new HashMap<>();
        if(!serialList.isEmpty()) {
            //Get serials which are dispositioned to scrap or distroyed
            SerialListResponseDTO serialWithFailedDisposition = serialService.serialDispositionValidation( req.getPartNumber(), busUnit, serialList, false );
            //Set scrap status for all serials to False
            for(String serialNumberTemp : serialList) {
                serialByScrapStatus.put(serialNumberTemp, Boolean.FALSE);
            }
            //Set the correct scrap status
            for(String serialNuber : serialWithFailedDisposition.getSerialList()) {
                for(String serialNumberTemp : serialList) {
                    if(serialNumberTemp.equals(serialNuber) ) {
                        serialByScrapStatus.put(serialNuber, Boolean.TRUE);
                    }
                }
            }
        }
        response.setSerialList( serialByScrapStatus );
        return response;
    }

    public IPSetupResponseDTO getIPSetup() throws Exception {

        IPSetupResponseDTO response = new IPSetupResponseDTO();

        IpPwadmin ipPwadmin = securityDAO.getIpPwadmin(userInfo.getSecurityGroups(), userInfo.getBusinessUnit());
        if (ipPwadmin == null) {
            logger.error("Could not load IP Pwadmin data. Security groups= "+userInfo.getSecurityGroups().toString() + ". BU = "+userInfo.getBusinessUnit());
            response.setMessage("Could not load IP Pwadmin data.");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            return response;
        }
        response.setIpPwadmin( ipPwadmin );

        IpSetup ipSetup = inspectionDAO.getIpSetup(userInfo.getBusinessUnit());
        response.setIpSetup(ipSetup);

        return response;
    }

    public InspectionResponseDTO getInspectionDTO(InspectionListingRequestDTO inspectionListingRequestDTO) throws Exception, Throwable {
        if (isNull(inspectionListingRequestDTO.getSecurityGroups()) || isNull(inspectionListingRequestDTO.getConsolidatedSecurityGroup())){
            throw new IllegalArgumentException(inspectionListingRequestDTO.toString());
        }

        InspectionResponseDTO inspectionResponseDTO = new InspectionResponseDTO();
        BeanUtils.copyProperties( inspectionResponseDTO, inspectionListingRequestDTO );
        inspectionResponseDTO.setMessage( "" );
        List<String> businessUnits = businessUnitService.getBusinessUnitList( inspectionListingRequestDTO.getBusinessUnit() );

        IpType ipTypeDBObj = null;

        IpPwadmin ipPwadmin = securityDAO.getIpPwadmin( inspectionListingRequestDTO.getSecurityGroups(), inspectionListingRequestDTO.getBusinessUnit() );
        inspectionResponseDTO.setIpPwadmin( ipPwadmin );
        if ( ipPwadmin == null ) {
            logger.error( "Could not load IP Pwadmin data. Security groups= " + inspectionListingRequestDTO.getSecurityGroups().toString() + ". BU = " + inspectionListingRequestDTO.getBusinessUnit() );
            inspectionResponseDTO.setMessage( "Could not load IP Pwadmin data." );
            inspectionResponseDTO.setMessageType( EnumTypes.MESSAGE_TYPE.ERROR );
        }
        IpSetup ipSetup = inspectionDAO.getIpSetup( inspectionListingRequestDTO.getBusinessUnit() );
        inspectionResponseDTO.setIpSetup( ipSetup );

        if ( inspectionListingRequestDTO.getIpsn() == 0 ) {
            ipTypeDBObj = inspectionDAO.retrieveLatestIpTypeRevision(
                    inspectionListingRequestDTO.getIpType(), inspectionListingRequestDTO.getBusinessUnit() );

            performInitialSaveAndUpdateResponse( inspectionResponseDTO, inspectionListingRequestDTO, ipTypeDBObj, ipSetup );
        } else {
            //don't try to lock completed inspection.
            IpRecord ipRecord = inspectionDAO.getIpRecord(
                    inspectionListingRequestDTO.getBusinessUnit(),
                    inspectionListingRequestDTO.getIpsn() );

            ipTypeDBObj = inspectionDAO.getIpType(
                    ipRecord.getTypeCode(),
                    ipRecord.getTypeRev(),
                    ipRecord.getBusinessUnit() );

            String errorMessage = "";

            boolean lockRecord = isNull( inspectionListingRequestDTO.getLockRecord() ) || inspectionListingRequestDTO.getLockRecord(); //If opening the IP in read-only mode do not lock.
            boolean canEdit = !"C".equals( ipRecord.getInspStatus() ) || ( ipPwadmin != null && "T".equals( ipPwadmin.getEditClosedInsp() ) && "C".equals( ipRecord.getInspStatus() ) );
            if ( lockRecord && canEdit ) {
                boolean isActivateTimeTrac = false;
                if("T".equals(ipTypeDBObj.getActivateTimeTrac())){
                    isActivateTimeTrac = true;
                }
                RecordLockingResponseDTO recordLockingResponseDTO
                        = recordLockingService.lockRecord(
                        inspectionListingRequestDTO.getIpsn(),
                        "IP",
                        inspectionListingRequestDTO.getLoginId(),
                        inspectionListingRequestDTO.getBusinessUnit(), isActivateTimeTrac );

                boolean recordLockOk = recordLockingResponseDTO.isSuccess();
                if ( !recordLockOk ) {
                    errorMessage = recordLockingResponseDTO.getMessage();
                    inspectionResponseDTO.setMessageType( EnumTypes.MESSAGE_TYPE.INFO );
                }
            }

            if ( !isNull( errorMessage ) && !"".equals( errorMessage ) ) {
                inspectionResponseDTO.setMessage( inspectionResponseDTO.getMessage() + ". " + errorMessage );
            }
            BeanUtils.copyProperties( inspectionResponseDTO, ipRecord );
            inspectionResponseDTO.setIpType( ipRecord.getIptype() ); //ipRecord iptype is all lower case and doesn't copy.
            //If ipTypeDBObj == null return error.
            inspectionResponseDTO.setIpTypeObj( ipTypeDBObj );

            inspectionResponseDTO = getInspectionRecord( inspectionResponseDTO,
                    inspectionListingRequestDTO,
                    ipTypeDBObj );
        }

        List<GSkillsToEmp> gSkillsToEmpList
                = userService.getGSkillsToEmpList(
                inspectionListingRequestDTO.getLoginId(),
                inspectionListingRequestDTO.getBusinessUnit() );
        inspectionResponseDTO.setgSkillsToEmpList( gSkillsToEmpList );

        List<GDefectCodes> gDefectCodeList
                = inspectionDAO.getDefectCodeList( businessUnits,
                ipTypeDBObj.getUseProcessToDefect(),
                ipTypeDBObj.getUseDefectLocRel(),
                inspectionResponseDTO.getProcessCodeList() );  //mob 10/4/2016 #33271

        List<DefectCodeSubsetDTO> defectCodeSubsetDTOList = new ArrayList();
        for ( GDefectCodes dto : gDefectCodeList ) {
            DefectCodeSubsetDTO defectCodeSubsetDTO = new DefectCodeSubsetDTO();
            defectCodeSubsetDTO.setBusinessUnit( dto.getBusinessUnit() );
            defectCodeSubsetDTO.setDefectCode( dto.getDefectCode() );
            defectCodeSubsetDTO.setDefLongDesc( dto.getDefLongDesc() );
            defectCodeSubsetDTOList.add( defectCodeSubsetDTO );
        }
        inspectionResponseDTO.setDefectCodeList( defectCodeSubsetDTOList );

        String allowIpUseCriteriaStatus = inspectionListingRequestDTO.getConsolidatedSecurityGroup().getAllowIpUseCriteriaStatus();
        List<GOperationStatus> gOperationStatusList
                = inspectionDAO.getGOperationStatus( businessUnits, allowIpUseCriteriaStatus );
        inspectionResponseDTO.setgOperationStatusList( gOperationStatusList );

        //JPC 8/18/16 ID#33332 IP Record Tools.
        List<IpToolUsageDTO> toolUsageList = ipToolUsageDAO.getIpToolUsage( inspectionListingRequestDTO.getBusinessUnit(), inspectionResponseDTO.getIpsn() );
        inspectionResponseDTO.setIpToolUsageData( toolUsageList );

        return inspectionResponseDTO;
    }

    public IpFaiDetaillistResponseDTO findFaiIpRecord ( IPFaiRecordRequestDTO req ) throws Exception {

        String businessUnit = req.getBusinessUnit();
        if ( StringUtils.isEmpty( businessUnit ) ) {
            businessUnit = userInfo.getBusinessUnit();
        }
        GBusinessUnit bu = businessUnitDAO.getGBusinessUnit( businessUnit );
        List<String> buList = new ArrayList<>();
        buList.add( businessUnit );
        if ( "T".equals( bu.getControlInspectionsAtMbu() ) ) {
            String pbu = bu.getParentBu();
            if ( StringUtils.isNotEmpty( pbu ) ) {
                buList.add( pbu );
            }
        }
        // get ip setup
        String ignoreRev = "";
        IpSetup ips = inspectionDAO.getIpSetup( businessUnit );
        if ( ips != null ) {
            ignoreRev = ips.getIgnorePartRev();
        }
        String partRev = "T".equals( ignoreRev ) ? null : req.getPartRevision();

        // get ip type
        IpType ipt = null;
        ipt = inspectionDAO.retrieveLatestIpTypeRevision( req.getTypeCode(), businessUnit );
        String po = "O";
        if ( ipt != null ) {
            po = ipt.getFirstArticleKeyRel();
        }
        String opCode = "O".equals( po ) ? req.getOperationCode() : null;

        // get records
        List<IpFirstReceipt> list = inspectionDAO.getFaiIpRecords( req.getPartNumber(), partRev, opCode, buList );
        if ( list == null ) {
            list = new ArrayList<>();
        }

        IpFaiDetaillistResponseDTO response = new IpFaiDetaillistResponseDTO();
        response.setFaiDetailList( list );

        return response;
    }

    private void addDefaultsInSerialList(List<SerialDTO> list,  IPInspectRecord reqRec, Date now) throws InvocationTargetException, IllegalAccessException {
        for (int i = 0; i < list.size(); i++) {
            SerialDTO t = list.get(i);
            // Set gSerial defaults
            GSerialAssign gserialAssignRec = gSerialAssignDAO.getGSerialAssignRecord(t.getSerialNum(), reqRec.getPartNumber(), reqRec.getBusinessUnit());
            if(!isNull(gserialAssignRec)){
                BeanUtils.copyProperties(t, gserialAssignRec);
            }
            t.setBusinessUnit( reqRec.getBusinessUnit());
            if (t.getQuantity() == null || t.getQuantity() == BigDecimal.ZERO) {
                t.setQuantity(BigDecimal.ONE);
            }
            t.setPartNumber(reqRec.getPartNumber());
            t.setRStatus("A");
            t.setUidConfirmed("F");
            t.setMrpStatus("O");
            t.setWhoResp(userInfo.getLoginId());
            t.setDateTransact(now);
            t.setIpTransactSn(0L);
            t.setDateTransact(dateUtils.getCurrentUTCDate());
        }
    }

    private boolean isSameAlternateGroup(WorkOrderOperationStepDTO woOpStepResult1, WorkOrderOperationStepDTO woOpStepResult2) {
        if(woOpStepResult1 == null || woOpStepResult2 == null) {
            return false;
        }
        return woOpStepResult1.getAlternateGrp() != null && woOpStepResult1.getAlternateGrp().equals(woOpStepResult2.getAlternateGrp()) && woOpStepResult1.getStepOrder() != woOpStepResult2.getStepOrder();
    }

    private Boolean isIncompletePriorStepOrder(WorkOrderOperationStepDTO woOpStep, List<WorkOrderOperationStepDTO> woOpStepRelList) {
        return (!isAlternateGroupComplete(woOpStep, woOpStepRelList) && (!"C".equals(woOpStep.getOperationStatus())
                && !"P".equals(woOpStep.getLaunchExternalType())) && !("Y".equals(woOpStep.getAltOperation()) && isNull(woOpStep.getAlternateGrp())));
    }

    private boolean isAlternateGroupComplete(WorkOrderOperationStepDTO woOpStep, List<WorkOrderOperationStepDTO> woOpStepRelList) {
        Long alternateGroup = woOpStep.getAlternateGrp();
        if(alternateGroup == null) {
            return false;
        }
        boolean isComplete = false;
        for(WorkOrderOperationStepDTO woOpStepResult : woOpStepRelList) {
            if(alternateGroup.equals(woOpStepResult.getAlternateGrp()) && "C".equals(woOpStepResult.getOperationStatus())
                    && woOpStep.getStepOrder() != woOpStepResult.getStepOrder()) {
                isComplete = true;
                break;
            }
        }
        return isComplete;
    }

    public IPInspectionResponseDTO createIpRecord ( IPInspectionResponseDTO req ) throws Exception, Throwable {

        IPInspectionResponseDTO response = new IPInspectionResponseDTO();

        Date now = dateUtils.getCurrentUTCDate();

        if(req.isAutoCreateIp()) {
            //Only applicable for auto creation of IP from external system
            //Need to open existing IP if there is one already
            List<IpRecord> ipRecordList = inspectionDAO.getIpRecord(req.getIpRec().getWorkOrder(), req.getIpRec().getBusinessUnit(),
                    req.getIpRec().getOperationCode(), req.getIpRec().getStepOrder(), req.getIpRec().getStepOrderSub());
            if (!ipRecordList.isEmpty()) {
                Map<Long, IpRecord> ipByIpsn = new HashMap<>();
                List<Long> ipRecordsSn = new ArrayList<>();
                for (IpRecord ip : ipRecordList) {
                    ipRecordsSn.add(ip.getIpsn());
                    ipByIpsn.put(ip.getIpsn(), ip);
                }
                List<String> buList = new ArrayList<>();
                buList.add(req.getIpRec().getBusinessUnit());
                List<IpTransact> ipTransacts = inspectionDAO.getIpTransactionData(buList, ipRecordsSn);
                if(!ipTransacts.isEmpty()) {
                    for (IpTransact ipTransact : ipTransacts) {
                        boolean serialAlreadyAllocated = true;
                        if (req.getSerialList() != null && !req.getSerialList().isEmpty()) {
                            serialAlreadyAllocated = req.getSerialList().stream().anyMatch(serial -> serial.getSerialNum().equals(ipTransact.getSerialNum()));
                        }
                        if (serialAlreadyAllocated && ipByIpsn.get(ipTransact.getIpsn()) != null) {
                            IPInspectRecord ipRecResp = new IPInspectRecord();
                            BeanUtils.copyProperties(ipRecResp, ipByIpsn.get(ipTransact.getIpsn()));
                            response.setIpRec(ipRecResp);
                            response.setAutoCreateIp(req.isAutoCreateIp());
                            response.setMessage("EXISTING_IP_AVAILABLE_TO_OPEN");
                            return response;
                        }
                    }
                }
            }

        }
        IpType ipType = inspectionDAO.getIpType( req.getIpRec().getTypeCode(), req.getIpRec().getTypeRev(), req.getIpRec().getBusinessUnit() );
        IpSetup ipSetup = inspectionDAO.getIpSetup( req.getIpRec().getBusinessUnit() );
        if (!checkValidOperationCode(req.getIpRec(),ipType,ipSetup)) {
            response.setMessage( "WARNING_ENTER_VALID_OPERATION_CODE" );
            return response;
        }

        if(!isNullorEmpty(req.getIpRec().getWorkOrder()) && !isNull(req.getSerialList()) && req.getSerialList().size() > 0){
            ipDuplicateDTO duplicateReinspection = duplicateReinspection( req );
            if ( duplicateReinspection.getDuplicateWarning() != null ) {
                response.setDuplicateWarning( duplicateReinspection );
                response.setMessage( "DUPLICATE_WARNING" );
                return response;
            }
        }

        if (!isNullorEmpty(req.getIpRec().getWorkOrder()) && !isNullorEmpty(req.getIpRec().getPartNumber()) && !isNullorEmpty(req.getIpRec().getOperationCode())) {
            ipDuplicateDTO duplicateIP = checkForDuplicateIP(req);
            if (!isNullorEmpty(duplicateIP.getDuplicateWarning())) {
                response.setDuplicateWarning(duplicateIP);
                response.setMessage("DUPLICATE_WARNING");
                return response;
            }
        }

        IPInspectRecord reqRec = req.getIpRec();
        if ( reqRec.getBusinessUnit() == null ) {
            reqRec.setBusinessUnit( userInfo.getBusinessUnit() );
        }
        List<String> buList = businessUnitService.getBusinessUnitList( reqRec.getBusinessUnit() );
        GWorkOrders gWorkOrders = null;
        if(!isNullorEmpty(req.getIpRec().getWorkOrder())) {
            gWorkOrders = workOrderDAO.getGWorkOrder( reqRec.getWorkOrder(), buList );
        }
        if(gWorkOrders != null && !isNull(req.isIsFromSfe()) && (req.isIsFromSfe() == true)){
            List<WorkOrderOperationStepDTO> opStepList = workOrderDAO.getWorkOrderOperationsList( reqRec.getWorkOrder(), gWorkOrders.getRouteRev(), buList );

            WorkOrderOperationStepDTO selectedWorkOrderOperationStep = opStepList.stream()
                    .filter(operationStep -> operationStep.getOperationCode().equals(reqRec.getOperationCode())
                            && operationStep.getStepOrder().equals(reqRec.getStepOrder())
                            && operationStep.getStepOrderSub().equals(reqRec.getStepOrderSub()))
                    .findFirst()
                    .orElse(null);

            boolean prevMustComplete = false;
            boolean prevComplete = true;
            for ( WorkOrderOperationStepDTO step : opStepList ) {
                if ( step.getOperationCode().equals( reqRec.getOperationCode() ) &&
                        step.getStepOrder().equals( reqRec.getStepOrder() ) &&
                        step.getStepOrderSub().equals( reqRec.getStepOrderSub() ) ) {
                    prevMustComplete = "T".equals( step.getPreventIfPriorIncomplete() );
                    break;
                }
                prevComplete = prevComplete && (isSameAlternateGroup(selectedWorkOrderOperationStep, step) || !isIncompletePriorStepOrder(step, opStepList));
            }
            if ( prevMustComplete && !prevComplete ) {
                response.setMessage( "PREVIOUS_STEPS_MUST_COMPLETE" );
                return response;
            }

            if (!isNull(selectedWorkOrderOperationStep) && checkLotQtyNullOrZero(reqRec)) {
                reqRec.setLotQty(selectedWorkOrderOperationStep.getStepQty());
            }
        }

        if(gWorkOrders != null && checkLotQtyNullOrZero(reqRec)) {
            reqRec.setLotQty(gWorkOrders.getOrderQty());
        }

        IpRecord recordForValidation = new IpRecord();
        copyProperties(reqRec, recordForValidation, new String[] {"attachmentGrp", "ipRecordPk", "ipsn", "revision"});
        String message =  message = validateIpRecord(recordForValidation, ipType, true, req.getUserAcceptedWarnings());
        if (!isNullorEmpty(message)) {
            response.setMessage(message);
            return response;
        }

        if (!req.getIsFromIpMaintainance()) {
            //traceability validation
            String validationType = isNull(ipType.getIpTypeExt()) ? "P" : ipType.getIpTypeExt().getInvokeTraceabilityControlIp();
            if(!"N".equals(validationType) && !req.getUserAcceptedWarnings().contains("TRACEABLE_WARNING")) {
                String ipTraceabilityValidationErrors = validateIpTraceability(req.getSerialList(), req.getIpRec().getPartNumber(),
                        req.getIpRec().getBusinessUnit(), validationType);
                if (!ipTraceabilityValidationErrors.isEmpty()) {
                    response.setMessage("TRACEABLE_WARNING");
                    response.setTraceableWarningMessage(ipTraceabilityValidationErrors);
                    return response;
                }
            }
        }

        // Do Defaults for IpRecord

        if ( reqRec.getAttachmentGrp() == null ) {
            reqRec.setAttachmentGrp( Long.valueOf( 0 ) );
        }

        if ( isNullorEmpty(reqRec.getCheckedOut()) ) {
            reqRec.setCheckedOut( "F" );
        }
        if ( isNullorEmpty(reqRec.getCopiedOffline()) ) {
            reqRec.setCopiedOffline( "F" );
        }
        if ( isNullorEmpty(reqRec.getFromHost()) ) {
            reqRec.setFromHost( "F" );
        }
        if ( isNullorEmpty(reqRec.getInspStatus()) ) {
            reqRec.setInspStatus( "W" );
        } else {
            if ( reqRec.getDateInsp() == null && ("S").equals(reqRec.getInspStatus())) {
                reqRec.setDateInsp( now );
            }
        }
        if ( isNullorEmpty(reqRec.getIsKeyDataModified()) ) {
            reqRec.setIsKeyDataModified( "F" );
        }
        if(!isNullorEmpty(ipType.getCountry())) {
            reqRec.setCountry(ipType.getCountry());
        }

        List<SerialDTO> serialList = req.getSerialList();
        SerialDTO firstTraceableObject = (serialList != null && !serialList.isEmpty()) ? serialList.get(0) : null;

        if ( isNullorEmpty(reqRec.getIsLotControlled()) ) {
            reqRec.setIsLotControlled( "F" );
            if(firstTraceableObject != null && StringUtils.isNotEmpty(firstTraceableObject.getLotCode())) {
                reqRec.setIsLotControlled( "T" );
            }
        }
        if ( isNullorEmpty(reqRec.getIsSerialized()) ) {
            reqRec.setIsSerialized( "F" );
            if(firstTraceableObject != null && StringUtils.isNotEmpty(firstTraceableObject.getSerialNum())) {
                reqRec.setIsSerialized( "T" );
            }
        }
        if ( isNullorEmpty(reqRec.getOperationCode())) {
            reqRec.setOperationCode( ipSetup.getDfltKeyValue() );
        }
        if ( isNullorEmpty(reqRec.getPartNumber())) {
            reqRec.setPartNumber( ipSetup.getDfltKeyValue() );
        }
        if ( isNullorEmpty(reqRec.getProcessCode())) {
            reqRec.setProcessCode( ipSetup.getDfltKeyValue() );
        }
        if ( isNullorEmpty(reqRec.getReinspect()) ) {
            reqRec.setReinspect( "F" );
        }
        if ( reqRec.getRevision() == null ) {
            reqRec.setRevision( Long.valueOf( 0 ) );
        }
        if ( isNullorEmpty(reqRec.getrStatus()) ) {
            reqRec.setrStatus( "A" );
        }
        if ( isNullorEmpty(reqRec.getSerializedFrmHst()) ) {
            reqRec.setSerializedFrmHst( "F" );
        }
        if ( isNullorEmpty(reqRec.getUsedInZ14Samp())) {
            reqRec.setUsedInZ14Samp( "F" );
        }
        if ( isNullorEmpty(reqRec.getUsedIn1916Samp())) {
            reqRec.setUsedIn1916Samp( "F" );
        }
        reqRec.setQtyScrap( BigDecimal.ZERO );

        if ( isNullorEmpty(reqRec.getCustomerNumber()) && !isNull(gWorkOrders)) {
            reqRec.setCustomerNumber( gWorkOrders.getCustomerId() );
        }
        if ( isNullorEmpty(reqRec.getHostOrganization()) && !isNull(gWorkOrders)) {
            reqRec.setHostOrganization( gWorkOrders.getHostOrganization() );
        }

        IpRecord ipRec = new IpRecord();
        String[] ignoreArray = { "ipRecordPk", "ipsn" };

        copyProperties( reqRec, ipRec, ignoreArray );



        if ( ipRec.getPartGroup() == null || ipRec.getCommRefNum() == null ) {
            GItemMaster gItemMaster = itemDAO.getItemMaster( ipRec.getPartNumber(), buList );
            if(!isNull(gItemMaster)){
                if ( StringUtils.isEmpty( ipRec.getPartGroup() ) ) {
                    ipRec.setPartGroup( gItemMaster.getPartGroup() );
                }
                if ( StringUtils.isEmpty( ipRec.getCommRefNum() ) ) {
                    ipRec.setCommRefNum( gItemMaster.getCommRefNum() );
                }
            }
        }

        List<String> procList = req.getProcessCodeList();
        String[] procCodes = new String[0];
        if ( procList != null ) {
            procCodes = procList.toArray( procCodes );
        }


        List<InspectionCriteriaDTO> criteriaDTOList = new ArrayList<>();

        if(isNull(req.getFaiIpsn()) || req.getFaiIpsn() == 0) {
            criteriaDTOList = getCriteria( ipRec, buList, userInfo.getLoginId(), procCodes, ipSetup, ipType );
        } else {
            criteriaDTOList = getFaiIncompleteCriteriaList(req);
        }
        req.setSpecificCriteriaDTOList( criteriaDTOList );
        InspectionResponseDTO response1 = new InspectionResponseDTO();
        response1.setSpecificCriteriaDTOList(criteriaDTOList);
        response1.setBusinessUnit(userInfo.getBusinessUnit());
        response1.setMasterBusinessUnit(userInfo.getMasterBusinessUnit());
        response1.setLoginId(userInfo.getLoginId());
        processDMTemplatesAndUpdateCriteriaDTOList(response1);
        criteriaDTOList = response1.getSpecificCriteriaDTOList();
        req.setSpecificCriteriaDTOList(criteriaDTOList);

        if(!isNull(req.getIsInitiating()) && req.getIsInitiating()) {
            IpMaster ipMaster = inspectionDAO.getIpMasterRecord(ipRec.getPartNumber(), ipRec.getOperationCode(), ipRec.getBusinessUnit());
            if(ipMaster != null) {
                for (InspectionCriteriaDTO inspectionCriteriaDTO: criteriaDTOList) {
                    IpSampLevel sl = inspectionDAO.getIpSampLevel(ipMaster.getIpMasterPk(), inspectionCriteriaDTO.getPlanCode(), inspectionCriteriaDTO.getBusinessUnit());
                    boolean discontinueSampling = sl != null
                            && "T".equals(sl.getDiscontinue())
                            && ("Z14".equals(inspectionCriteriaDTO.getPlanCode())
                            || "1916".equals(inspectionCriteriaDTO.getPlanCode())
                    );
                    if(discontinueSampling) {
                        inspectionCriteriaDTO.setInspectionLevel("%");
                        inspectionCriteriaDTO.setPercentQty(100L);
                        BigDecimal sampleSize = ipRec.getLotQty();
                        inspectionCriteriaDTO.setSampleSize(sampleSize);
                    }
                }
            }
            response = saveIpRecord( req, false );
        }
        else{
            response = saveIpRecord( req, true );
        }

        // removing sfe flag so records will update wo outside sfe. is confusing if ip is created and highlighing and ip is done but wo is never updated
        //if ( !isNull( req.isIsFromSfe() ) && req.isIsFromSfe() == true && !isNull( req.getSerialList() ) && req.getSerialList().size() > 0 ) {
        if ( !isNull( req.getSerialList() ) && req.getSerialList().size() > 0 ) {
            BigDecimal inspectQty = BigDecimal.ZERO;
            BigDecimal scrapQty = BigDecimal.ZERO;
//            for(SerialDTO traceableElement : req.getSerialList()){
//                SnTransHist snTransHist = snProcDAO.getSnTransHist(ipRec.getPartNumber(), traceableElement.getSerialNum(), ipRec.getBusinessUnit(), ipRec.getWorkOrder(), ipRec.getStepOrder(), ipRec.getStepOrderSub());
//                inspectQty = inspectQty.add(new BigDecimal(snTransHist.getLineQty()));
//                snTransHist.setAccepted("F");
//                snProcDAO.changeAcceptanceInSnTransHist(snTransHist);
//            }
//            inspectQty = inspectQty.negate();

            inspectionUtilService.updateWOAndWOOperationStepRecords( ipRec.getWorkOrder(), ipRec.getBusinessUnit(), null, ipRec.getOperationCode(), ( ( ipRec.getStepOrder() != null ) ? Math.toIntExact( ipRec.getStepOrder() ) : 0 ), ( ( ipRec.getStepOrderSub() != null ) ? Math.toIntExact( ipRec.getStepOrderSub() ) : 0 ), true, inspectQty, scrapQty, userInfo.getLoginId(), now );

        }
        GBusinessUnit gBusinessUnit = businessUnitDAO.getGBusinessUnit( ipRec.getBusinessUnit() );
        if ( "T".equals( gBusinessUnit.getActivateOutboundIpInspect() ) && ( "T".equals( gBusinessUnit.getIpCreateOutboundOnInsert() ) ) ) {
            //inserting outbound record
            InspectionResponseDTO inspectionResponseDTO = new InspectionResponseDTO();
            BeanUtils.copyProperties( inspectionResponseDTO, ipRec );
            inspectionResponseDTO.setOrderNum( ipRec.getWorkOrder() );
            inspectionResponseDTO.setOperation( ipRec.getOperationCode() );
            inspectionResponseDTO.setSubStepOrder( ipRec.getStepOrderSub() );
            inspectionResponseDTO.setSerialList(response.getSerialList());
            if (inspectionResponseDTO.getOperation() != null) {
                GOperation operation = null;
                operation = operationDAO.getOperation(inspectionResponseDTO.getOperation(), buList);
                inspectionResponseDTO.setFromHost(operation != null && "T".equals(operation.getOpControlFromHost()) ? "T" : "F" );
            }

            if("T".equals(inspectionResponseDTO.getFromHost())) {
                saveGHostTrans(inspectionResponseDTO, ipRec.getIpsn(), ipRec.getHostOrderNumber(), null);
            }
        }

        if (!isNull(req.getIpSkipLotRecord())) {
            skipIpRecord(req.getIpSkipLotRecord(), response);
        }

        return response;
    }

    private List<InspectionCriteriaDTO> getFaiIncompleteCriteriaList(IPInspectionResponseDTO req) throws Exception {
        List<InspectionCriteriaDTO> criteriaDTOList = new ArrayList<>();
        List<IpResult> resList = inspectionDAO.getFaiIncompleteResultList(req.getIpRec().getBusinessUnit(), req.getFaiIpsn());
        for (IpResult ipResult : resList) {
            InspectionCriteriaDTO criteriaDTO = new InspectionCriteriaDTO();
            if ("D".equals(ipResult.getCritType()) || "S".equals(ipResult.getCritType())) {
                IpCriteriaHist ipCriteriaHist = inspectionDAO.getIpCriteriaHistory(ipResult.getCritSn(), ipResult.getCritRev(), ipResult.getOriginatingBusinessUnit());
                copyProperties(ipCriteriaHist, criteriaDTO);
            } else if (!"X".equals(ipResult.getCritType())) {
                IpCommCritHist ipCommCritHist = inspectionDAO.getIpCommonCriteriaHistory(ipResult.getCritCode(), ipResult.getOriginatingBusinessUnit(), ipResult.getCritRev());
                copyProperties(ipCommCritHist, criteriaDTO);
            }
            copyProperties(ipResult, criteriaDTO, new String[]{"measure", "passQty", "failQty", "faiComplete",
                    "operationStatus", "defectCode", "ncNumber", "ncStatus"});
            criteriaDTO.setInternalCritType("U");
            criteriaDTOList.add(criteriaDTO);
        }
        return criteriaDTOList;
    }
    private String validateIpTraceability(List<SerialDTO> serialList, String partNumber, String businessUnit, String validationType) {
        GItemMaster itemMaster = itemDAO.getItemMaster(partNumber, businessUnit);
        List<String> failedValidation = new ArrayList<>();
        if(itemMaster == null) {
            return "";
        }
        String errorMessage = "M".equals(validationType) ? PropertyUtil.getString("TRACE_MISSING_WARN")
                : PropertyUtil.getString("TRACEABLE_REQUIRED");

        boolean isSerialnumberPopulated = true;
        boolean isDateCodePopulated = true;
        boolean isHeatCodePopulated = true;
        boolean isLotCodePopulate = true;
        if(serialList.isEmpty()) {
            isSerialnumberPopulated = false;
            isDateCodePopulated = false;
            isHeatCodePopulated = false;
            isLotCodePopulate = false;
        } else {
            for(SerialDTO serialDTO : serialList) {
                isSerialnumberPopulated = isSerialnumberPopulated && !isNullorEmpty(serialDTO.getSerialNum());
                isDateCodePopulated = isDateCodePopulated && !isNullorEmpty(serialDTO.getDateCode());
                isHeatCodePopulated = isHeatCodePopulated && !isNullorEmpty(serialDTO.getHeatCode());
                isLotCodePopulate = isLotCodePopulate && !isNullorEmpty(serialDTO.getLotCode());
            }
        }

        if("T".equals(itemMaster.getTraceBySerialNumber()) && !isSerialnumberPopulated) {
            failedValidation.add(PropertyUtil.getString("SERIAL_NUMBER"));
        }

        if("T".equals(itemMaster.getTraceByLotCode()) && !isLotCodePopulate) {
            failedValidation.add(PropertyUtil.getString("LOT_CODE"));
        }

        if("T".equals(itemMaster.getTraceByHeatCode()) && !isHeatCodePopulated) {
            failedValidation.add(PropertyUtil.getString("HEAT_CODE"));
        }

        if("T".equals(itemMaster.getTraceByDateCode()) && !isDateCodePopulated) {
            failedValidation.add(PropertyUtil.getString("DATE_CODE"));
        }
        if(failedValidation.size() == 0) {
            return "";
        }
        String validationErrors = String.join(",", failedValidation);
        return errorMessage.replace("%1%", validationErrors);
    }

    public IPInspectionResponseDTO updateIpRecord ( IPInspectionResponseDTO req ) throws Exception {
        return saveIpRecord( req, false );
    }

    private IPInspectionResponseDTO saveIpRecord ( IPInspectionResponseDTO req, boolean isCreate ) throws Exception {
        IPInspectionResponseDTO response = null;

        IpRecord ipRecord;
        if ( isCreate ) {
            ipRecord = new IpRecord();
        } else {
            ipRecord = inspectionDAO.getIpRecord( req.getIpRec().getBusinessUnit(), req.getIpRec().getIpsn() );
        }

        List<String> ignore = new ArrayList<>();
        ignore.add( "ipRecordPk" );
        ignore.add( "ipsn" );

        String[] ignoreArray = new String[ignore.size()];
        ignoreArray = ignore.toArray( ignoreArray );

        copyProperties( req.getIpRec(), ipRecord, ignoreArray );


        IpType ipType = inspectionDAO.getIpType( ipRecord.getTypeCode(), ipRecord.getTypeRev(), ipRecord.getBusinessUnit() );
        IpSetup ipSetup = inspectionDAO.getIpSetup( ipRecord.getBusinessUnit() );

        String message = "";

        if (!"T".equals(req.getIsFromIpMainSerial())) {
            message = validateIpRecord( ipRecord, ipType, isCreate, req.getUserAcceptedWarnings() );
        }

        if ( message.length() == 0 ) {

            long rev = ipRecord.getRevision() + 1;
            ipRecord.setRevision( rev );

            Date dateModified = dateUtils.getCurrentUTCDate();
            ipRecord.setWhoModified( userInfo.getLoginId() );
            ipRecord.setDateModified( dateModified );
            if(!isNull(req.getIsInitiating()) && req.getIsInitiating()){
                ipRecord.setInspStatus("S");
                ipRecord.setDateInsp(dateUtils.getCurrentUTCDate());
            }

            String comment = req.getIpRec().getComments();
            if (req.getUpdateComment()) {
                Long oldMtsn = ipRecord.getAuditCommentsMtsn();
                if (isNull(oldMtsn)) {
                    oldMtsn = 0L;
                }
                if (oldMtsn > 0L) {
                    MemoRequestDTO oldMemoReq = new MemoRequestDTO("IP", "A", ipRecord.getAuditCommentsMtsn());
                    MemoResponseDTO oldMemoRes = memoService.getMemoText(oldMemoReq, ipRecord.getBusinessUnit());
                    // Update
                    if (!oldMemoRes.getText().equals(comment)) {
                        long mtsn = memoService.saveMemo("IP", ipRecord.getBusinessUnit(), comment, oldMtsn);
                        ipRecord.setAuditCommentsMtsn(mtsn);
                    }
                } else {
                    // Create
                    if (!comment.isEmpty()) {
                        long mtsn = memoService.saveMemo("IP", req.getIpRec().getBusinessUnit(), comment, null);
                        ipRecord.setAuditCommentsMtsn(mtsn);
                    }
                }
            }

            Date now = dateUtils.getCurrentUTCDate();
            List<SerialDTO> list = req.getSerialList();
            if (list == null) {
                list = new ArrayList<>();
            }
            addDefaultsInSerialList(list, req.getIpRec(), now);

            if (!StringHelper.isNullorEmpty(req.getEditClosedComment())) {
                long mtsn = memoService.saveMemo("IP", req.getIpPwadmin().getBusinessUnit(), req.getEditClosedComment(), ipRecord.getEditReversalMtsn());
                ipRecord.setEditReversalMtsn(mtsn);
            }

            if ( isNullorEmpty(ipRecord.getOperationCode())) {
                ipRecord.setOperationCode( ipSetup.getDfltKeyValue() );
            }
            if ( isNullorEmpty(ipRecord.getPartNumber())) {
                ipRecord.setPartNumber( ipSetup.getDfltKeyValue() );
            }

            inspectionDAO.saveIpRecord( ipRecord );
            if (isCreate) {
                inspectionDAO.saveIpRecordToProc( ipRecord, req.getProcessCodeList() );
            } else {
                if (req.getIsFromIpMaintainance()) {
                    List<IpRecordToProc> ipRecordToProcListFromDb = gProcessCodesDAO.getIpRecordToProcessCode(ipRecord.getIpsn());
                    List<String> ipRecordToProcsList = req.getProcessCodeList();
                    List<String> tempList = new ArrayList<>();
                    if(!isNull(ipRecordToProcListFromDb)) {
                        ipRecordToProcListFromDb.forEach((ipRecordToProcFromDb) -> {
                            boolean found = false;
                            for(int i = 0; i < ipRecordToProcsList.size() && !found; i++) {
                                found = ((!isNullorEmpty(ipRecordToProcsList.get(i)) && ipRecordToProcsList.get(i).equals(ipRecordToProcFromDb.getProcessCode())));
                            }
                            if (!found) {
                                try {
                                    gProcessCodesDAO.deleteObject(ipRecordToProcFromDb);
                                } catch (Exception ex) {
                                    java.util.logging.Logger.getLogger(InspectionService.class.getName()).log(java.util.logging.Level.SEVERE, null, ex);
                                }
                            }
                        });

                        for (String ipRecordToProcess : ipRecordToProcsList) {
                            boolean foundFromDB = false;
                            IpRecordToProc fetchedIpRecordToProc = null;
                            for (int k = 0; k < ipRecordToProcListFromDb.size() && !foundFromDB; k++) {
                                if (ipRecordToProcListFromDb.get(k).getProcessCode().equals(ipRecordToProcess)){
                                    fetchedIpRecordToProc = ipRecordToProcListFromDb.get(k);
                                    foundFromDB = true;
                                }
                            }
                            boolean isNew = isNull(fetchedIpRecordToProc);
                            boolean canSave = false;
                            if (isNew) {
                                canSave = true;
                                tempList.add(ipRecordToProcess);
                            }
                            if (!canSave) {
                                continue;
                            }
                            if (isNew) {
                                inspectionDAO.saveIpRecordToProc(ipRecord, tempList);
                            }
                        }
                    }
                }
            }
            if("S".equals(ipRecord.getInspStatus()) && (
                    !isNullorEmpty(ipRecord.getWorkOrder())
            )){
                GetWorkOrderOperationStepsForMassUpdateRequestDTO workOrderUpdateDto = new GetWorkOrderOperationStepsForMassUpdateRequestDTO();
                workOrderUpdateDto.setWorkOrder(ipRecord.getWorkOrder());
                workOrderUpdateDto.setBusinessUnit(ipRecord.getBusinessUnit());
                shopFloorService.changeWorkOrderStatusToWIPIfRel(workOrderUpdateDto);
            }

            //TODO do actual save additional items

            // add ipsn
            for ( int i = 0; i < list.size(); i++ ) {
                SerialDTO t = list.get( i );
                if ( t.getIpsn() == 0 ) {
                    t.setIpsn( ipRecord.getIpsn() );
                }
            }


            if(!isNull(req.getIsInitiating()) && req.getIsInitiating()){
                List<SerialDTO> listTemp = list;
                List<IpTransact> ipTransactListFromDb = transactionDAO.getTransactionList(ipRecord.getBusinessUnit(), ipRecord.getIpsn());
                if(!isNull(ipTransactListFromDb)){
                    ipTransactListFromDb.forEach((ipTransactFromDb) -> {
                        boolean found = false;
                        for(int i = 0; i < listTemp.size() && !found; i++) {
                            found = ((!isNullorEmpty(listTemp.get(i).getSerialNum()) && listTemp.get(i).getSerialNum().equals(ipTransactFromDb.getSerialNum())) ||
                                    (!isNullorEmpty(listTemp.get(i).getDateCode()) && listTemp.get(i).getDateCode().equals(ipTransactFromDb.getDateCode())) ||
                                    (!isNullorEmpty(listTemp.get(i).getHeatCode()) && listTemp.get(i).getHeatCode().equals(ipTransactFromDb.getHeatCode())) ||
                                    (!isNullorEmpty(listTemp.get(i).getLotCode()) && listTemp.get(i).getLotCode().equals(ipTransactFromDb.getLotCode())));
                        }
                        if (!found) {
                            ipTransactFromDb.setRStatus("I");
                            try {
                                transactionDAO.saveIpTransact(ipTransactFromDb);
                            } catch (Exception ex) {
                                java.util.logging.Logger.getLogger(InspectionService.class.getName()).log(java.util.logging.Level.SEVERE, null, ex);
                            }
                        }
                    });
                }
            }

            if (!isCreate) {
                List<IpTransact> oldSerials = transactionDAO.getTransactionList(ipRecord.getBusinessUnit(), ipRecord.getIpsn());
                for (int i = 0; i < oldSerials.size(); i++) {
                    boolean doDelete = true;
                    for (int j = 0; j < list.size(); j++) {
                        String oldSerialNum = oldSerials.get(i).getSerialNum();
                        if ( !isNullorEmpty(oldSerialNum) && oldSerialNum.equals(list.get(j).getSerialNum())) {
                            doDelete = false;
                            list.remove(j);
                            break;
                        }
                    }
                    if (doDelete) {
                        transactionDAO.deleteObject(oldSerials.get(i));
                    }
                }
            }

            for ( int i = 0; i < list.size(); i++ ) {
                SerialDTO t = list.get( i );
                t.setIpsn( ipRecord.getIpsn() );
                if((!isNull(req.getIsInitiating()) && req.getIsInitiating())){
                    if( isNull(transactionDAO.getIpTransactListByIpAndTrace(ipRecord.getBusinessUnit(), ipRecord.getIpsn(), t.getSerialNum(), t.getLotCode(), t.getHeatCode(), t.getDateCode()))){
                        IpTransact ipTransact = new IpTransact();
                        String[] ignoredProperties = {"ipTransactPk"};
                        copyProperties(t , ipTransact, ignoredProperties);
                        transactionDAO.saveIpTransact( ipTransact );
                    }
                }
                else{
                    IpTransact ipTransact = new IpTransact();
                    String[] ignoredProperties = {"ipTransactPk"};
                    copyProperties(t , ipTransact, ignoredProperties);
                    transactionDAO.saveIpTransact( ipTransact );
                }
            }

            //
            // create ip_setup records
            if ( (isCreate && "S".equals(req.getIpRec().getInspStatus())) || (!isNull(req.getIsInitiating()) && req.getIsInitiating())) {
                String[] sList = new String[list.size()];
                for ( int i = 0; i < list.size(); i++ ) {
                    sList[i] = list.get( i ).getSerialNum();
                }
                //


                // create records
                createIPResultRecords( ipRecord, ipSetup, ipType, req.getSpecificCriteriaDTOList(), sList,  req.getProcessCodeList() );

                if ( ipRecord.getIptype() == "F" && ( ipRecord.getIpFirstRecptId() == null || ipRecord.getIpFirstRecptId() == 0 ) ) {
                    // create ip_first_receipt
                    IpFirstReceipt ipFirstReceipt = new IpFirstReceipt();
                    ipFirstReceipt.setBusinessUnit( ipRecord.getBusinessUnit() );
                    ipFirstReceipt.setDateModified( ipRecord.getDateModified() );
                    ipFirstReceipt.setIpsn( ipRecord.getIpsn() );
                    ipFirstReceipt.setOperationCode( ipRecord.getOperationCode() );
                    ipFirstReceipt.setPartNumber( ipRecord.getPartNumber() );
                    ipFirstReceipt.setPartRevision( ipRecord.getPartRevision() );
                    ipFirstReceipt.setWhoModified( userInfo.getLoginId() );

                    ipFirstReceipt.setCustomerApprovalReq( "F" );
                    ipFirstReceipt.setCustomerEngEval( "F" );
                    ipFirstReceipt.setCustomerOversightReq( "F" );
                    ipFirstReceipt.setDesignChange( "F" );
                    ipFirstReceipt.setFaiComplete( "F" );
                    ipFirstReceipt.setFaiScopeAttachGrp( 0L );
                    ipFirstReceipt.setFaiType( "F" );
                    ipFirstReceipt.setFirstDate( ipRecord.getDateModified() );
                    ipFirstReceipt.setIsFaiAttachmentRevised( "F" );
                    ipFirstReceipt.setIsFaiScopeTextRevised( "F" );
                    ipFirstReceipt.setMfgInspMethods( "F" );
                    ipFirstReceipt.setMfgLocation( "F" );
                    ipFirstReceipt.setMfgProcesses( "F" );
                    ipFirstReceipt.setMfgSources( "F" );
                    ipFirstReceipt.setNaturalManMadeEvent( "F" );
                    ipFirstReceipt.setPartType( "D" );
                    ipFirstReceipt.setProductionLapse( "F" );
                    ipFirstReceipt.setRevision( 1L );
                    ipFirstReceipt.setToolingMaterials( "F" );

                    inspectionDAO.saveIpFirstReceipt( ipFirstReceipt );

                    ipRecord.setIpFirstRecptId( ipFirstReceipt.getIpFirstRecptId() );
                    inspectionDAO.resaveIpRecord( ipRecord );

                }
            }

            // get full set to return
            IPInspectDetailRequestDTO newReq = new IPInspectDetailRequestDTO();
            newReq.setIpRecordPk( ipRecord.getIpRecordPk() );
            newReq.setLockRecord( false );

            response = getIPInspectDetail( newReq );

        } else {
            response = new IPInspectionResponseDTO();
            response.setMessage( message );
        }

        return response;
    }

    private void createIPResultRecords ( IpRecord ipRecord, IpSetup ipSetup, IpType ipType, List<InspectionCriteriaDTO> criteriaDTOList, String[] serialNos,List<String> processCodeList ) throws Exception {
        List<InspectionCriteriaDTO> critList = new ArrayList();
        LocalDateTime periodDate = null;
        Date currentDBDate = dateUtils.getCurrentUTCDate();
        LocalDateTime currentDate = LocalDateTime.ofInstant( currentDBDate.toInstant(), ZoneId.systemDefault() );
        BigDecimal quantityCount = new BigDecimal( 0L );
        Boolean isHistorical = null;

        //List<GProcessCodes> gProcessCodeList= new ArrayList<>(); commenting Unused variable causing lint issue
        List<String> businessUnits = businessUnitService.getBusinessUnitList( ipRecord.getBusinessUnit() );
        List<ProcessCodeIPCriteriaDTO> commonCriteriaFromProcess = new ArrayList();
        Map<String, ProcessCodeIPCriteriaDTO> commonCriteriaByProcessCode = new HashMap();

        String[] processCodes = new String[0];
        if ( processCodeList != null && processCodeList.size() > 0) {
            processCodes = processCodeList.toArray( processCodes );
            commonCriteriaFromProcess = inspectionDAO.getProcessCodeIpCritria(processCodes, businessUnits);
            for (int i = 0; i < commonCriteriaFromProcess.size(); i++) {
                commonCriteriaByProcessCode.put(commonCriteriaFromProcess.get(i).getCritCode(), commonCriteriaFromProcess.get(i));
            }
        }

        for ( InspectionCriteriaDTO dto : criteriaDTOList ) {

            IpResult ipResult = new IpResult();
            ipResult = DTOHelper.inspectionCriteriaDTOToIpResult( ipResult, dto );
            ipResult.setIpsn( ipRecord.getIpsn() );
            ipResult.setRevision( 1 );
            ipResult.setLoginId( dto.getLoginID() );
            ipResult.setRevisionDate( null );
            ipResult.setInspectionLevel(dto.getInspectionLevel());
            long oldGrp = dto.getAttachmentGrp();
            if ( oldGrp > 0) {
                // casing of "Ip" required for CriteriaBuilder
                long newGrp = attachmentsDAO.instantiateAttachments("Ip", dto.getBusinessUnit(), oldGrp);
                ipResult.setInstAttachmentGrp(newGrp);
            } else {
                ipResult.setInstAttachmentGrp(0L);
            }
            ipResult.setResultAttachmentGrp( dto.getResultAttachmentGrp() );
            ipResult.setRejectQty( BigDecimal.ZERO );
            ipResult.setFaiComplete( "F" );
            ipResult.setCp( BigDecimal.ZERO );
            ipResult.setCpk( BigDecimal.ZERO );
            ipResult.setMean( BigDecimal.ZERO );
            ipResult.setStddev( BigDecimal.ZERO );
            ipResult.setBlankInstMtsn( 0L );
            ipResult.setIsTextRevised( "F" );
            ipResult.setResultMtsn( 0L );
            if (!isNullorEmpty(dto.getCharDimProperties())) {
                ipResult.setCharDimensionProperties(dto.getCharDimProperties());
            }
            if("R".equals( ipResult.getCritType() ) && commonCriteriaByProcessCode != null && commonCriteriaByProcessCode.get(ipResult.getCritCode()) != null) {
                ipResult.setProcessSpec(commonCriteriaByProcessCode.get(ipResult.getCritCode()).getProcessSpec());
                ipResult.setProcessCategory(commonCriteriaByProcessCode.get(ipResult.getCritCode()).getProcessCategory());
                ipResult.setCustomerApproval(commonCriteriaByProcessCode.get(ipResult.getCritCode()).getCustomerApproval());
                ipResult.setSpecialProcess(commonCriteriaByProcessCode.get(ipResult.getCritCode()).getSpecialProcess());
            }
            if ("S".equals( ipResult.getCritType() ) && dto.getProcessCode() != null) {
                GProcessCodes processCodeDetails = gProcessCodesDAO.getProcessCode(dto.getProcessCode(), businessUnits, EnumTypes.MODULE_NAME.IP, false);
                if (processCodeDetails != null) {
                    ipResult.setProcessSpec(processCodeDetails.getProcessSpec());
                    ipResult.setProcessCategory(processCodeDetails.getProcessCategory());
                    ipResult.setCustomerApproval(processCodeDetails.getCustomerApproval());
                    ipResult.setSpecialProcess(processCodeDetails.getSpecialProcess());
                }
            }
            if ( !"H".equals( ipResult.getCritType() ) ) {
                //TIPQA doesn't save hidden criteria in IP_RESULT
                inspectionDAO.saveIpResult( ipResult );
                insertRecordOnDmWhere(ipRecord, ipResult.getCritCode(), ipResult.getInstAttachmentGrp());

            }
            if ( ( "S".equals( ipResult.getCritType() ) || "H".equals( ipResult.getCritType() ) ) && ( !"N".equals( dto.getPeriodType() ) ) ) {
                Map criteriaMap = getInitialCriteria( ipResult.getCritSn(), ipResult.getBusinessUnit(), ipResult.getCritRev(), ipSetup.getReqCritApproval() );
                isHistorical = (Boolean) criteriaMap.get( "isHistorical" );
                IpCriteriaIntfc ipCriteriaIntfc = null;
                ipCriteriaIntfc = (IpCriteriaIntfc) criteriaMap.get( "ipCriteriaIntfc" );
                if ( ipCriteriaIntfc != null ) {
                    if ( "S".equals( ipCriteriaIntfc.getPeriodType() ) ) {
                        if ( "D".equals( ipCriteriaIntfc.getFrequencyType() ) ) {
                            periodDate = currentDate.plusDays( ipCriteriaIntfc.getFrequency() );
                        } else if ( "W".equals( ipCriteriaIntfc.getFrequencyType() ) ) {
                            periodDate = currentDate.plusWeeks( ipCriteriaIntfc.getFrequency() );
                        } else if ( "M".equals( ipCriteriaIntfc.getFrequencyType() ) ) {
                            periodDate = currentDate.plusMonths( ipCriteriaIntfc.getFrequency() );
                        } else if ( "Y".equals( ipCriteriaIntfc.getFrequencyType() ) ) {
                            periodDate = currentDate.plusYears( ipCriteriaIntfc.getFrequency() );
                        }
                        if ( periodDate != null ) {
                            Instant instant = periodDate.atZone( ZoneId.systemDefault() ).toInstant();
                            ipCriteriaIntfc.setDateNextLoad( Date.from( instant ) );
                        }
                    } else if ( "Q".equals( ipCriteriaIntfc.getPeriodType() ) ) {
                        if ( "P".equals( ipCriteriaIntfc.getQuantityType() ) ) {
                            quantityCount = ipCriteriaIntfc.getQuantityCount().add( ipRecord.getLotQty() );
                            int qtyCompare = quantityCount.compareTo( ipCriteriaIntfc.getQuantity() );
                            if ( qtyCompare >= 0 ) {
                                quantityCount = new BigDecimal( 0L );
                            }
                        } else if ( "L".equals( ipCriteriaIntfc.getQuantityType() ) ) {
                            quantityCount = ipCriteriaIntfc.getQuantityCount().add( new BigDecimal( 1L ) );
                            int qtyCompare = quantityCount.compareTo( ipCriteriaIntfc.getQuantity() );
                            if ( qtyCompare >= 0 ) {
                                quantityCount = new BigDecimal( 0L );
                            }
                        }
                    } else if ( "E".equals( ipCriteriaIntfc.getPeriodType() ) ) {
                        int qtyCompare = ipCriteriaIntfc.getQuantity().compareTo( new BigDecimal( 0L ) );
                        if ( qtyCompare > 0 ) {
                            if ( "P".equals( ipCriteriaIntfc.getQuantityType() ) ) {
                                quantityCount = ipCriteriaIntfc.getQuantityCount().add( ipRecord.getLotQty() );
                            } else if ( "L".equals( ipCriteriaIntfc.getQuantityType() ) ) {
                                quantityCount = ipCriteriaIntfc.getQuantityCount().add( new BigDecimal( 1L ) );
                            }
                        }
                    }
                    ipCriteriaIntfc.setQuantityCount( quantityCount );

                    if ( isHistorical ) {
                        IpCriteriaHist ipCriteriaHist = new IpCriteriaHist();
                        BeanUtils.copyProperties( ipCriteriaHist, ipCriteriaIntfc );
                        inspectionDAO.saveIpCriteriaHist( ipCriteriaHist );
                    } else {
                        IpCriteria ipCriteria = new IpCriteria();
                        BeanUtils.copyProperties( ipCriteria, ipCriteriaIntfc );
                        inspectionDAO.saveIpCriteria( ipCriteria );
                    }
                    BeanUtils.copyProperties( dto, ipCriteriaIntfc );
                }
            }
            //Loop based on number of samples.
            /*  “Piece” will start out a 001 and increment, 002, 003, 004, etc. as needed. If the inspection only has
             one serial number and the ipTypeDBObj value require_serial_measurements is set to 'T' then auto fill the serial number column with the Serial Number
             1)	If w/o is serialized and inspection qty is >1, then all criteria shall load with 1 row per sample size as a minimum.
             2)	If w/o is serialized and inspection qty is >1, then all criteria with a “specified number of rows per piece” will add additional rows in addition to the rows above. (5 piece sample with 2 rows per = 10 rows total)
             3)	If the w/o is non-serialized, then we load the criteria based on the “Preload Data Capture Grid” settings from the Criteria.
             4)     IF the w/o is non-serialized, then when the criteria Preload Type is 1, do not populate the piece field.
             */
            long sampleSize = getSampleSizeRoundedValue(dto);
            List<String> serials = new ArrayList();
            if ( "T".equalsIgnoreCase( ipType.getRequireSerialMeasurements() )
                    && ( serialNos.length == 1
                    || ( ( serialNos.length > 1 ) && ( ipRecord.getLotQty().compareTo( BigDecimal.valueOf( sampleSize ) ) == 0 ) )
                    && !isSerialNumArrEmpty(serialNos)) ) {
                Collections.addAll( serials, serialNos );
                Collections.sort( serials );
            }
            if ( !"H".equals( ipResult.getCritType() ) ) {
                //TIPQA doesn't save hidden criteria in IP_NUM_RESULT
                critList.addAll( generateRequiredMeasurementRows( dto, serials, ipRecord.getIpsn() ) );
            }
        }
    }

    private boolean isSerialNumArrEmpty(String[] serialNumArr) {
        boolean serialNumArrEmpty = true;
        if(serialNumArr != null) {
            for(int i=0; i<serialNumArr.length; i++) {
                if(serialNumArr[i] != null) {
                    serialNumArrEmpty = false;
                    break;
                }
            }
        }
        return serialNumArrEmpty;

    }

    private void performInitialSaveAndUpdateResponse (
            InspectionResponseDTO inspectionResponseDTO,
            InspectionListingRequestDTO inspectionListingRequestDTO,
            IpType ipType, IpSetup ipSetup ) throws Throwable {

        displayNum = 1;

        if ( isNull( inspectionResponseDTO ) ) {
            throw new IllegalArgumentException( DebugUtility.objToString( inspectionResponseDTO, InspectionResponseDTO.class ) );
        }
        if ( isNull( inspectionListingRequestDTO ) || isNull( inspectionListingRequestDTO.getSerials() ) ) {
            throw new IllegalArgumentException( DebugUtility.objToString( inspectionListingRequestDTO, InspectionListingRequestDTO.class ) );
        }
        BigDecimal quantityCount = new BigDecimal( 0L );
        LocalDateTime periodDate = null;
        Date currentDBDate = dateUtils.getCurrentUTCDate();
        LocalDateTime currentDate = LocalDateTime.ofInstant( currentDBDate.toInstant(), ZoneId.systemDefault() );
        Boolean isHistorical = null;

        GBusinessUnit gBusinessUnit = businessUnitDAO.getGBusinessUnit( inspectionResponseDTO.getBusinessUnit() );
        List<String> businessUnits = businessUnitService.getBusinessUnitList( inspectionResponseDTO.getBusinessUnit() );
        //Get GOperation & get its
        createInspectionAndUpdateResponse( inspectionResponseDTO, inspectionListingRequestDTO, ipType, gBusinessUnit );
        //JPC 3/8/16 If no criteria have been generated then skip creation of the inspection.
        if ( !inspectionResponseDTO.getSpecificCriteriaDTOList().isEmpty() ) {
            IpRecord ipRecord = new IpRecord();
            BeanUtils.copyProperties( ipRecord, inspectionResponseDTO );
            ipRecord.setWorkOrder( inspectionResponseDTO.getOrderNum() );
            ipRecord.setStepOrderSub( inspectionResponseDTO.getSubStepOrder() );
            ipRecord.setOperationCode( inspectionResponseDTO.getOperation() == null ? ipSetup.getDfltKeyValue() : inspectionResponseDTO.getOperation() );
            ipRecord.setRStatus( "A" );
            ipRecord.setQtyRejected( BigDecimal.ZERO );
            ipRecord.setQtyScrap( BigDecimal.ZERO );
            ipRecord.setAuditCommentsMtsn( 0L );
            ipRecord.setOrigLotQty( BigDecimal.ZERO );
            ipRecord.setIsTextRevised( "F" );
            ipRecord.setIsAttachmentRevised( "F" );
            ipRecord.setIptype( inspectionResponseDTO.getIpType() );  //should be copied by the bean copier.
            ipRecord.setRevision( 1L );
            ipRecord.setWhoModified( inspectionResponseDTO.getLoginId() );
            ipRecord.setDateModified( dateUtils.getCurrentUTCDate() );
            inspectionDAO.saveIpRecord( ipRecord );

            //mwi 6/14/2016 #32816 - lock the inspection when we create it
            boolean recordLockOk = true;
            String errorMessage = "";
            boolean isActivateTimeTrac = false;
            if("T".equals(ipType.getActivateTimeTrac())){
                isActivateTimeTrac = true;
            }
            RecordLockingResponseDTO recordLockingResponseDTO
                    = recordLockingService.lockRecord(
                    ipRecord.getIpsn(),
                    "IP",
                    inspectionListingRequestDTO.getLoginId(),
                    inspectionListingRequestDTO.getBusinessUnit(), isActivateTimeTrac );

            recordLockOk = recordLockingResponseDTO.isSuccess();
            if ( !recordLockOk ) {
                errorMessage = recordLockingResponseDTO.getMessage();
                inspectionResponseDTO.setMessageType( EnumTypes.MESSAGE_TYPE.INFO );
            }
            inspectionResponseDTO.setMessage( errorMessage );

            inspectionResponseDTO.setIpsn( ipRecord.getIpsn() );  //Update the response with the newly created IPSN.

            IpTransact ipTransact = null;
            if ( inspectionResponseDTO.getSerialList().size() > 0 ) {
                for ( SerialDTO serialDTO : inspectionResponseDTO.getSerialList() ) {
                    serialDTO.setMrpStatus( "O" );

                    ipTransact = new IpTransact();
                    ipTransact.setIpsn( ipRecord.getIpsn() );
                    ipTransact.setBusinessUnit( ipRecord.getBusinessUnit() );
                    ipTransact.setQuantity( new BigDecimal( 1L ) );
                    ipTransact.setPartNumber( ipRecord.getPartNumber() );
                    ipTransact.setSerialNum( serialDTO.getSerialNum() );
                    ipTransact.setDateTransact( dateUtils.getCurrentUTCDate() );
                    ipTransact.setWhoResp( inspectionResponseDTO.getLoginId() );
                    ipTransact.setUidConfirmed( "F" );
                    ipTransact.setRStatus( "A" );
                    ipTransact.setMrpStatus( "O" );
                    ipTransact.setIpTransactSn( 0L );

                    transactionDAO.saveIpTransact( ipTransact );

                    serialDTO.setIpTransactSn( ipTransact.getIpTransactSn() );
                }
            } else {
                if ( "T".equals( gBusinessUnit.getAutoCreateConfiguration() )
                        && "T".equals( gBusinessUnit.getWorkOrderAsLotCode() )
                        && !isNullorEmpty( ipRecord.getPartNumber() ) ) {
                    GItemMaster gItemMaster = itemDAO.getItemMaster( ipRecord.getPartNumber(), businessUnits );
                    if ( "T".equals( gItemMaster.getTraceByLotCode() ) ) {
                        logger.log( Level.DEBUG, "saveIpTransact Lot-Traceable" );
                        String lotCode = ipRecord.getWorkOrder();
                        if ( !isNullorEmpty( lotCode ) ) {
                            ipTransact = new IpTransact();
                            ipTransact.setIpsn( ipRecord.getIpsn() );
                            ipTransact.setBusinessUnit( ipRecord.getBusinessUnit() );
                            ipTransact.setQuantity( ipRecord.getLotQty() );
                            ipTransact.setPartNumber( ipRecord.getPartNumber() );
                            ipTransact.setLotCode( lotCode );
                            ipTransact.setDateTransact( currentDBDate );
                            ipTransact.setWhoResp( inspectionResponseDTO.getLoginId() );
                            ipTransact.setUidConfirmed( "F" );
                            ipTransact.setRStatus( "A" );
                            ipTransact.setMrpStatus( "O" );
                            transactionDAO.saveIpTransact( ipTransact );
                        }
                    }
                }
            }

            inspectionDAO.saveIpRecordToProc( ipRecord, inspectionResponseDTO.getProcessCodeList() );

            List<InspectionCriteriaDTO> critList = new ArrayList();

            for ( InspectionCriteriaDTO dto : inspectionResponseDTO.getSpecificCriteriaDTOList() ) {
                IpResult ipResult = new IpResult();
                ipResult = DTOHelper.inspectionCriteriaDTOToIpResult( ipResult, dto );
                ipResult.setIpsn( ipRecord.getIpsn() );
                ipResult.setRevision( 1 );
                ipResult.setLoginId( dto.getLoginID() );
                ipResult.setRevisionDate( null );
                ipResult.setInstAttachmentGrp( dto.getAttachmentGrp() );
                ipResult.setResultAttachmentGrp( 0L );
                ipResult.setRejectQty( BigDecimal.ZERO );
                ipResult.setFaiComplete( "F" );
                ipResult.setCp( BigDecimal.ZERO );
                ipResult.setCpk( BigDecimal.ZERO );
                ipResult.setMean( BigDecimal.ZERO );
                ipResult.setStddev( BigDecimal.ZERO );
                ipResult.setBlankInstMtsn( 0L );
                ipResult.setIsTextRevised( "F" );
                ipResult.setResultMtsn( 0L );
                if ( !"H".equals( ipResult.getCritType() ) ) {
                    //TIPQA doesn't save hidden criteria in IP_RESULT
                    inspectionDAO.saveIpResult( ipResult );
                    insertRecordOnDmWhere(ipRecord, dto.getCritCode(), dto.getAttachmentGrp());
                }
                if ( ( "S".equals( ipResult.getCritType() ) || "H".equals( ipResult.getCritType() ) ) && ( !"N".equals( dto.getPeriodType() ) ) ) {
                    Map criteriaMap = getInitialCriteria( ipResult.getCritSn(), ipResult.getBusinessUnit(), ipResult.getCritRev(), inspectionResponseDTO.getIpSetup().getReqCritApproval() );
                    isHistorical = (Boolean) criteriaMap.get( "isHistorical" );
                    IpCriteriaIntfc ipCriteriaIntfc = null;
                    ipCriteriaIntfc = (IpCriteriaIntfc) criteriaMap.get( "ipCriteriaIntfc" );
                    if ( ipCriteriaIntfc != null ) {
                        if ( "S".equals( ipCriteriaIntfc.getPeriodType() ) ) {
                            if ( "D".equals( ipCriteriaIntfc.getFrequencyType() ) ) {
                                periodDate = currentDate.plusDays( ipCriteriaIntfc.getFrequency() );
                            } else if ( "W".equals( ipCriteriaIntfc.getFrequencyType() ) ) {
                                periodDate = currentDate.plusWeeks( ipCriteriaIntfc.getFrequency() );
                            } else if ( "M".equals( ipCriteriaIntfc.getFrequencyType() ) ) {
                                periodDate = currentDate.plusMonths( ipCriteriaIntfc.getFrequency() );
                            } else if ( "Y".equals( ipCriteriaIntfc.getFrequencyType() ) ) {
                                periodDate = currentDate.plusYears( ipCriteriaIntfc.getFrequency() );
                            }
                            if ( periodDate != null ) {
                                Instant instant = periodDate.atZone( ZoneId.systemDefault() ).toInstant();
                                ipCriteriaIntfc.setDateNextLoad( Date.from( instant ) );
                            }
                        } else if ( "Q".equals( ipCriteriaIntfc.getPeriodType() ) ) {
                            if ( "P".equals( ipCriteriaIntfc.getQuantityType() ) ) {
                                quantityCount = ipCriteriaIntfc.getQuantityCount().add( ipRecord.getLotQty() );
                                int qtyCompare = quantityCount.compareTo( ipCriteriaIntfc.getQuantity() );
                                if ( qtyCompare >= 0 ) {
                                    quantityCount = new BigDecimal( 0L );
                                }
                            } else if ( "L".equals( ipCriteriaIntfc.getQuantityType() ) ) {
                                quantityCount = ipCriteriaIntfc.getQuantityCount().add( new BigDecimal( 1L ) );
                                int qtyCompare = quantityCount.compareTo( ipCriteriaIntfc.getQuantity() );
                                if ( qtyCompare >= 0 ) {
                                    quantityCount = new BigDecimal( 0L );
                                }
                            }
                        } else if ( "E".equals( ipCriteriaIntfc.getPeriodType() ) ) {
                            int qtyCompare = ipCriteriaIntfc.getQuantity().compareTo( new BigDecimal( 0L ) );
                            if ( qtyCompare > 0 ) {
                                if ( "P".equals( ipCriteriaIntfc.getQuantityType() ) ) {
                                    quantityCount = ipCriteriaIntfc.getQuantityCount().add( ipRecord.getLotQty() );
                                } else if ( "L".equals( ipCriteriaIntfc.getQuantityType() ) ) {
                                    quantityCount = ipCriteriaIntfc.getQuantityCount().add( new BigDecimal( 1L ) );
                                }
                            }
                        }
                        ipCriteriaIntfc.setQuantityCount( quantityCount );

                        if ( isHistorical ) {
                            IpCriteriaHist ipCriteriaHist = new IpCriteriaHist();
                            BeanUtils.copyProperties( ipCriteriaHist, ipCriteriaIntfc );
                            inspectionDAO.saveIpCriteriaHist( ipCriteriaHist );
                        } else {
                            IpCriteria ipCriteria = new IpCriteria();
                            BeanUtils.copyProperties( ipCriteria, ipCriteriaIntfc );
                            inspectionDAO.saveIpCriteria( ipCriteria );
                        }
                        BeanUtils.copyProperties( dto, ipCriteriaIntfc );
                    }
                }
                //Loop based on number of samples.
                /*  “Piece” will start out a 001 and increment, 002, 003, 004, etc. as needed. If the inspection only has
                 one serial number and the ipTypeDBObj value require_serial_measurements is set to 'T' then auto fill the serial number column with the Serial Number
                 1)	If w/o is serialized and inspection qty is >1, then all criteria shall load with 1 row per sample size as a minimum.
                 2)	If w/o is serialized and inspection qty is >1, then all criteria with a “specified number of rows per piece” will add additional rows in addition to the rows above. (5 piece sample with 2 rows per = 10 rows total)
                 3)	If the w/o is non-serialized, then we load the criteria based on the “Preload Data Capture Grid” settings from the Criteria.
                 4)     IF the w/o is non-serialized, then when the criteria Preload Type is 1, do not populate the piece field.
                 */
                long sampleSize = getSampleSizeRoundedValue(dto);
                List<String> serials = new ArrayList();
                if ( "T".equalsIgnoreCase( ipType.getRequireSerialMeasurements() )
                        && ( inspectionListingRequestDTO.getSerials().length == 1
                        || ( ( inspectionListingRequestDTO.getSerials().length > 1 ) && ( ipRecord.getLotQty().compareTo( BigDecimal.valueOf( sampleSize ) ) == 0 ) ) ) ) {
                    Collections.addAll( serials, inspectionListingRequestDTO.getSerials() );
                    Collections.sort( serials );
                }
                if ( !"H".equals( ipResult.getCritType() ) ) {
                    //TIPQA doesn't save hidden criteria in IP_NUM_RESULT
                    critList.addAll( generateRequiredMeasurementRows( dto, serials, inspectionResponseDTO.getIpsn() ) );
                }
            }
            inspectionResponseDTO.setSpecificCriteriaDTOList( critList );

            if ( "T".equals(ipRecord.getFromHost()) && "T".equals( gBusinessUnit.getActivateOutboundIpInspect() ) && ( "T".equals( gBusinessUnit.getIpCreateOutboundOnInsert() ) ) ) {
                saveGHostTrans( inspectionResponseDTO, ipRecord.getIpsn(), ipRecord.getHostOrderNumber(), null );
            }
        }
    }

    private List<InspectionSaveCritDTO> generateRequiredMeasurementRows (
            InspectionCriteriaDTO inputInspectionCriteriaDTO,
            List<String> serialsList, long ipsn ) throws Exception {
        if ( isNull( inputInspectionCriteriaDTO ) ) {
            throw new IllegalArgumentException( DebugUtility.objToString( inputInspectionCriteriaDTO, InspectionCriteriaDTO.class ) );
        }
        //Loop based on number of samples.
        /*  “Piece” will start out a 001 and increment, 002, 003, 004, etc. as needed. If the inspection only has
         one serial number and the ipTypeDBObj value require_serial_measurements is set to 'T' then auto fill the serial number column with the Serial Number
         1)	If w/o is serialized and inspection qty is >1, then all criteria shall load with 1 row per sample size as a minimum.
         2)	If w/o is serialized and inspection qty is >1, then all criteria with a “specified number of rows per piece” will add additional rows in addition to the rows above. (5 piece sample with 2 rows per = 10 rows total)
         3)	If the w/o is non-serialized, then we load the criteria based on the “Preload Data Capture Grid” settings from the Criteria.
         4) IF the w/o is non-serialized, then when the criteria Preload Type is 1, do not populate the piece field.
         */
        long numRows = 1;
        long sampleSize =  getSampleSizeRoundedValue(inputInspectionCriteriaDTO);

        boolean fillSerialNumber = ( ( serialsList != null && serialsList.size() > 0 ) );
        String serialnum = "";

        List<InspectionSaveCritDTO> critList = new ArrayList();
        InspectionCriteriaDTO dto = new InspectionCriteriaDTO();
        copyProperties( inputInspectionCriteriaDTO, dto, PropertyHelper.getNullPropertyNames( inputInspectionCriteriaDTO ) );
        IpNumResult ipNumResult = null;
        // Blank Criteria
        if ( inputInspectionCriteriaDTO.getPreloadQtyType() != null ) {
            switch ( inputInspectionCriteriaDTO.getPreloadQtyType() ) {
                case "1":
                    // 37411 : setting serial num if only one
                    if(serialsList != null && serialsList.size() == 1){
                        serialnum = serialsList.get(0);
                    }
                    ipNumResult = appendMeasurement( dto, serialnum, ipsn, 0, displayNum++ );
                    critList.add( mergeBackIpNumResult( dto, ipNumResult ) );
                    addNewIpNumCustomDataCalc(dto, ipNumResult);
                    break;
                case "M":
                    numRows = sampleSize;
                    for ( int i = 1; i <= numRows; i++ ) {
                        if ( fillSerialNumber ) {
                            if ( ( i - 1 ) >= serialsList.size() ) {
                                serialnum = "";
                            } else {
                                serialnum = serialsList.get( i - 1 );
                            }
                        }
                        ipNumResult = appendMeasurement( dto, serialnum, ipsn, i, displayNum++ );
                        critList.add( mergeBackIpNumResult( dto, ipNumResult ) );
                        addNewIpNumCustomDataCalc(dto, ipNumResult);
                    }
                    break;
                case "S":
                    numRows = dto.getNumberRowsPerPiece() == 0 ? 1 : dto.getNumberRowsPerPiece();
                    for ( int i = 1; i <= sampleSize; i++ ) {
                        if ( fillSerialNumber ) {
                            if ( ( i - 1 ) >= serialsList.size() ) {
                                serialnum = "";
                            } else {
                                serialnum = serialsList.get( i - 1 );
                            }
                        }
                        for ( int j = 1; j <= numRows; j++ ) {
                            ipNumResult = appendMeasurement( dto, serialnum, ipsn, i, displayNum++ );
                            critList.add( mergeBackIpNumResult( dto, ipNumResult ) );
                            addNewIpNumCustomDataCalc(dto, ipNumResult);
                        }
                    }
                    break;
                default:
                    break;
            }
        } else if ( inputInspectionCriteriaDTO.getCritType().equals( "X" ) ) {
            ipNumResult = appendMeasurement( dto, serialnum, ipsn, 0, displayNum++ );
            critList.add( mergeBackIpNumResult( dto, ipNumResult ) );
            addNewIpNumCustomDataCalc(dto, ipNumResult);
        }
        return critList;
    }

    private IpNumResult appendMeasurement ( InspectionCriteriaDTO dto, String serial, long ipsn, int piece, long displayNum ) throws Exception {
        if ( isNull( dto ) ) {
            throw new IllegalArgumentException( DebugUtility.objToString( dto, InspectionCriteriaDTO.class ) );
        }
//        if (isNull(ipNumResult)){
//            throw new IllegalArgumentException(DebugUtility.objToString(ipNumResult, IpNumResult.class));
//        }
        IpNumResult ipNumResult = new IpNumResult();
        ipNumResult.setIpsn( ipsn );
        ipNumResult.setCritCode( dto.getCritCode() );
        ipNumResult.setRStatus( "A" );
        ipNumResult.setCritType( dto.getCritType() );
        ipNumResult.setCritSn( dto.getCritSN() );
        ipNumResult.setBusinessUnit( dto.getBusinessUnit() );
        if ( piece > 0 ) {
            ipNumResult.setPiece( String.format( "%03d", piece ) );
        } else {
            ipNumResult.setPiece( "" );
        }
        ipNumResult.setMeasurementType( "X".equals(dto.getCritType()) ? "A" : dto.getMeasurementType() );
        ipNumResult.setDisplayNumber( displayNum );
        ipNumResult.setDataCollection(dto.getDataCollection());
        ipNumResult.setDateCapture(dto.getDateCapture());

        if ( StringUtils.isNotEmpty(serial) ) {
            ipNumResult.setSerialNum( serial );
        }

        inspectionDAO.saveIpNumResult( ipNumResult );

        return ipNumResult;
    }

    private InspectionSaveCritDTO mergeBackIpNumResult ( InspectionCriteriaDTO dto, IpNumResult ipNumResult ) throws Exception {
        if ( isNull( ipNumResult ) ) {
            throw new IllegalArgumentException( DebugUtility.objToString( ipNumResult, IpNumResult.class ) );
        }
        InspectionSaveCritDTO c = new InspectionSaveCritDTO();
        copyProperties( dto, c, PropertyHelper.getNullPropertyNames( dto ) );
        copyProperties( ipNumResult, c, PropertyHelper.getNullPropertyNames( ipNumResult ) );
        c.setRowOrder( ipNumResult.getDisplayNumber() );
        c.setSerialNumber( ipNumResult.getSerialNum() );
        return c;
    }

    private void saveGHostTrans ( InspectionResponseDTO inspectionResponseDTO, long ipsn, String hostOrderNumber, Date dateCompleted) throws IllegalAccessException, InvocationTargetException, Exception {
        if ( isNull( inspectionResponseDTO ) ) {
            throw new IllegalArgumentException( DebugUtility.objToString( inspectionResponseDTO, InspectionResponseDTO.class ) );
        }
        if (isNullorEmpty(inspectionResponseDTO.getOrderNum())) {
            return;
        }
        GHostTrans gHostTrans = null;
        gHostTrans = new GHostTrans();
        BeanUtils.copyProperties( gHostTrans, inspectionResponseDTO );
        String mrpTypeForTimeZoneConversion = null;
        if (isNullorEmpty(gHostTrans.getHostOrganization()) && !isNullorEmpty(inspectionResponseDTO.getWorkOrder())) {
            GWorkOrders gWorkOrders = workOrderDAO.getGWorkOrder(inspectionResponseDTO.getWorkOrder(), inspectionResponseDTO.getBusinessUnit());
            if (gWorkOrders != null && !isNullorEmpty(gWorkOrders.getHostOrganization())) {
                gHostTrans.setHostOrganization(gWorkOrders.getHostOrganization());
            }
            if (gWorkOrders != null) {
                mrpTypeForTimeZoneConversion = gWorkOrders.getHostMrpType();
            }
        }
        logger.log( Level.DEBUG, "set gHostTrans data" );
        gHostTrans.setTranstat( "R" );
        gHostTrans.setModuleCode( "IP" );
        gHostTrans.setHostOrderNumber(hostOrderNumber);
        gHostTrans.setQaOrderNumber( inspectionResponseDTO.getOrderNum() );
        gHostTrans.setOperationCode( inspectionResponseDTO.getOperation() );
        gHostTrans.setStepOrderSub( inspectionResponseDTO.getSubStepOrder() );
        gHostTrans.setPersonnelId(userDAO.getPersonnelId(userInfo.getLoginId()));
        gHostTrans.setOpControlInspection( "T" );
        gHostTrans.setOpControlManufacturing( "F" );
        gHostTrans.setOpControlOsp( "F" );
//        gHostTrans.setQtyAccepted(new BigDecimal(0L)); Set by copyProperties above.
//        gHostTrans.setQtyMrb(new BigDecimal(0L));  Set by copyProperties above.
        gHostTrans.setQtyRejected( new BigDecimal( 0L ) );
        gHostTrans.setQtyScrap( new BigDecimal( 0L ) );
        gHostTrans.setInspId( ipsn );
        gHostTrans.setDateModified( dateUtils.getCurrentUTCDate() );
        if ( "C".equals( inspectionResponseDTO.getInspStatus() ) ) {
            gHostTrans.setDateCompleted( dateCompleted );
        }
        gHostTrans.setInspBy( inspectionResponseDTO.getInspBy() );
        if (EnumTypes.MRP_TYPE.TIPQA.getValue().equals(mrpTypeForTimeZoneConversion)) {
            timeZoneConvertService.convertTimeZoneForGHostTrans(gHostTrans);
        }
        logger.log( Level.DEBUG, "save gHostTrans data" );
        long gHostTransPk = inspectionDAO.saveGHostTrans( gHostTrans );

        for ( SerialDTO serialDTO : inspectionResponseDTO.getSerialList() ) {
            GHostTransDisp gHostTransDisp = null;
            //gHostTransDisp = inspectionDAO.getGHostTransDisp(gHostTrans.getBusinessUnit(), gHostTrans.getTransId(), serialDTO.getSerialNum());
            //if (gHostTransDisp == null) {
            gHostTransDisp = new GHostTransDisp();
            //}
            logger.log( Level.DEBUG, "set gHostTransDisp data" );
            gHostTransDisp.setTranstat( "R" );
            gHostTransDisp.setModuleCode( "IP" );
            gHostTransDisp.setinspId( ipsn );
            gHostTransDisp.setDisposition( serialDTO.getMrpStatus() );
            gHostTransDisp.setQuantity( new BigDecimal( 1L ) );
            gHostTransDisp.setBusinessUnit( inspectionResponseDTO.getBusinessUnit() );
            gHostTransDisp.setQaOrderNumber( inspectionResponseDTO.getOrderNum() );
            gHostTransDisp.setSerialNum( serialDTO.getSerialNum() );
            gHostTransDisp.setHostOrderNumber( hostOrderNumber );
            gHostTransDisp.setdateModified( dateUtils.getCurrentUTCDate() );
            gHostTransDisp.setgHostTransPk( gHostTransPk );
            if (EnumTypes.MRP_TYPE.TIPQA.getValue().equals(mrpTypeForTimeZoneConversion)) {
                timeZoneConvertService.convertTimeZoneForGHostTransDisp(gHostTransDisp);
            }
            logger.log( Level.DEBUG, "save gHostTransDisp data" );
            inspectionDAO.saveGHostTransDisp( gHostTransDisp );
        }
    }


    private void saveGHostTables (BigDecimal ipRecordQtyAccepted, BigDecimal ipRecordQtyMrb, BigDecimal ipRecordQtyScrap, BigDecimal ipRecordQtyRejected, InspectionResponseDTO inspectionResponseDTO, long ipsn, String hostOrderNumber, Date dateCompleted ) throws IllegalAccessException, InvocationTargetException, Exception {
        if ( isNull( inspectionResponseDTO ) ) {
            throw new IllegalArgumentException( DebugUtility.objToString( inspectionResponseDTO, InspectionResponseDTO.class ) );
        }
        if (isNullorEmpty(inspectionResponseDTO.getOrderNum())) {
            return;
        }
        GHostTrans gHostTrans = null;
        gHostTrans = new GHostTrans();
        BeanUtils.copyProperties( gHostTrans, inspectionResponseDTO );
        String mrpTypeForTimeZoneConversion = null;
        if (isNullorEmpty(gHostTrans.getHostOrganization()) && !isNullorEmpty(inspectionResponseDTO.getWorkOrder())) {
            GWorkOrders gWorkOrders = workOrderDAO.getGWorkOrder(inspectionResponseDTO.getWorkOrder(), inspectionResponseDTO.getBusinessUnit());
            if (gWorkOrders != null && !isNullorEmpty(gWorkOrders.getHostOrganization())) {
                gHostTrans.setHostOrganization(gWorkOrders.getHostOrganization());
            }
            if (gWorkOrders != null) {
                mrpTypeForTimeZoneConversion = gWorkOrders.getHostMrpType();
            }
        }
        logger.log( Level.DEBUG, "set gHostTrans data" );
        gHostTrans.setTranstat( "R" );
        gHostTrans.setModuleCode( "IP" );
        gHostTrans.setHostOrderNumber(hostOrderNumber);
        gHostTrans.setQaOrderNumber( inspectionResponseDTO.getOrderNum() );
        gHostTrans.setOperationCode( inspectionResponseDTO.getOperation() );
        gHostTrans.setStepOrderSub( inspectionResponseDTO.getSubStepOrder() );
        gHostTrans.setPersonnelId(userDAO.getPersonnelId(userInfo.getLoginId()));
        gHostTrans.setOpControlInspection( "T" );
        gHostTrans.setOpControlManufacturing( "F" );
        gHostTrans.setOpControlOsp( "F" );
        gHostTrans.setQtyAccepted(ipRecordQtyAccepted);
        gHostTrans.setQtyMrb(ipRecordQtyMrb);
        gHostTrans.setQtyRejected(ipRecordQtyRejected);
        gHostTrans.setQtyScrap(ipRecordQtyScrap);
        gHostTrans.setInspId( ipsn );
        gHostTrans.setDateModified( dateUtils.getCurrentUTCDate() );
        if ( "C".equals( inspectionResponseDTO.getInspStatus() ) ) {
            gHostTrans.setDateCompleted( dateCompleted );
        }
        gHostTrans.setInspBy( inspectionResponseDTO.getInspBy() );
        if (EnumTypes.MRP_TYPE.TIPQA.getValue().equals(mrpTypeForTimeZoneConversion)) {
            timeZoneConvertService.convertTimeZoneForGHostTrans(gHostTrans);
        }
        logger.log( Level.DEBUG, "save gHostTrans data" );
        long gHostTransPk = inspectionDAO.saveGHostTrans( gHostTrans );

        for ( SerialDTO serialDTO : inspectionResponseDTO.getSerialList() ) {
            GHostTransDisp gHostTransDisp = null;
            //gHostTransDisp = inspectionDAO.getGHostTransDisp(gHostTrans.getBusinessUnit(), gHostTrans.getTransId(), serialDTO.getSerialNum());
            //if (gHostTransDisp == null) {
            gHostTransDisp = new GHostTransDisp();
            //}
            logger.log( Level.DEBUG, "set gHostTransDisp data" );
            gHostTransDisp.setTranstat( "R" );
            gHostTransDisp.setModuleCode( "IP" );
            gHostTransDisp.setinspId( ipsn );
            gHostTransDisp.setDisposition( serialDTO.getMrpStatus() );
            gHostTransDisp.setQuantity( new BigDecimal( 1L ) );
            gHostTransDisp.setBusinessUnit( inspectionResponseDTO.getBusinessUnit() );
            gHostTransDisp.setQaOrderNumber( inspectionResponseDTO.getOrderNum() );
            gHostTransDisp.setSerialNum( serialDTO.getSerialNum() );
            gHostTransDisp.setHostOrderNumber( hostOrderNumber );
            gHostTransDisp.setdateModified( dateUtils.getCurrentUTCDate() );
            gHostTransDisp.setgHostTransPk( gHostTransPk );
            if (EnumTypes.MRP_TYPE.TIPQA.getValue().equals(mrpTypeForTimeZoneConversion)) {
                timeZoneConvertService.convertTimeZoneForGHostTransDisp(gHostTransDisp);
            }
            logger.log( Level.DEBUG, "save gHostTransDisp data" );
            inspectionDAO.saveGHostTransDisp( gHostTransDisp );
        }
    }

    private Map getInitialCriteria ( Long critSn, String businessUnit, Long critRev, String reqCritApprovalIpSetupFlag ) {
        Map resultMap = new HashMap();
        boolean reqCritApproval = ( "T".equals( reqCritApprovalIpSetupFlag ) );
        resultMap.put( "isHistorical", reqCritApproval );
        IpCriteriaIntfc ipCriteriaIntfc = null;
        if ( reqCritApproval ) {
            ipCriteriaIntfc = inspectionDAO.getCriteria( critSn, critRev, businessUnit, true );
        }
        if ( ipCriteriaIntfc == null ) {
            ipCriteriaIntfc = inspectionDAO.getCriteria( critSn, critRev, businessUnit );
        }
        resultMap.put( "ipCriteriaIntfc", ipCriteriaIntfc );
        return resultMap;
    }

    private InspectionResponseDTO getInspectionRecord ( InspectionResponseDTO inspectionResponseDTO, InspectionListingRequestDTO inspectionListingRequestDTO, IpType ipType ) throws Exception {
        if ( isNull( inspectionResponseDTO ) ) {
            throw new IllegalArgumentException( DebugUtility.objToString( inspectionResponseDTO, InspectionResponseDTO.class ) );
        }
        if ( isNull( inspectionListingRequestDTO ) ) {
            throw new IllegalArgumentException( DebugUtility.objToString( inspectionListingRequestDTO, InspectionListingRequestDTO.class ) );
        }
        if ( inspectionResponseDTO.getPartGroup() == null || inspectionResponseDTO.getCommRefNum() == null ) {
            List<String> businessUnits = businessUnitService.getBusinessUnitList( inspectionListingRequestDTO.getBusinessUnit() );
            GItemMaster gItemMaster = itemDAO.getItemMaster( inspectionResponseDTO.getPartNumber(), businessUnits );
            if ( StringUtils.isEmpty( inspectionResponseDTO.getPartGroup() ) ) {
                inspectionResponseDTO.setPartGroup( gItemMaster.getPartGroup() );
            }
            if ( StringUtils.isEmpty( inspectionResponseDTO.getCommRefNum() ) ) {
                inspectionResponseDTO.setCommRefNum( gItemMaster.getCommRefNum() );
            }
            inspectionResponseDTO.setPartDesc( gItemMaster.getPartDesc() );
        }

        // loading serial numbers
        List<IpTransact> ipTransactionList = transactionDAO.getTransactionList( inspectionListingRequestDTO.getBusinessUnit(), inspectionListingRequestDTO.getIpsn() );
        for ( IpTransact ipTransact : ipTransactionList ) {
            SerialDTO serialDTO = new SerialDTO();
            serialDTO.setDateTransact( ipTransact.getDateTransact() );
            serialDTO.setIpTransactSn( ipTransact.getIpTransactSn() );
            serialDTO.setMrpStatus( ipTransact.getMrpStatus() );
            serialDTO.setSerialNum( ipTransact.getSerialNum() );
            serialDTO.setChildNcsn( ipTransact.getChildNcsn() );  //JPC 4/6/16 ID#31949
            inspectionResponseDTO.getSerialList().add( serialDTO );
        }

        // load existing ip criteria
        List<IpResult> ipResultList = inspectionDAO.getIpResultList( inspectionListingRequestDTO.getBusinessUnit(), inspectionListingRequestDTO.getIpsn() );
        inspectionResponseDTO.setSpecificCriteriaDTOList( transformIpResults( ipResultList, ipType, inspectionResponseDTO ) );

        return inspectionResponseDTO;
    }

    private List<InspectionCriteriaDTO> transformIpResults ( List<IpResult> ipResultList, IpType ipType, InspectionResponseDTO inspectionResponseDTO ) throws Exception {
        if ( isNull( inspectionResponseDTO ) ) {
            throw new IllegalArgumentException( DebugUtility.objToString( inspectionResponseDTO, InspectionResponseDTO.class ) );
        }
        return ( transformIpResults( ipResultList, ipType, Long.valueOf( inspectionResponseDTO.getLotQty() ), inspectionResponseDTO.getIpSetup(), inspectionResponseDTO.getSerialList(), inspectionResponseDTO.getIpsn() ) );
    }

    private List<InspectionCriteriaDTO> transformIpResults ( List<IpResult> ipResultList, IpType ipType, Long lotQty, IpSetup ipSetup, List<SerialDTO> serialList, Long ipsn ) throws Exception {
        if ( isNull( ipType ) ) {
            throw new IllegalArgumentException( DebugUtility.objToString( ipType, IpType.class ) );
        }
        List<InspectionCriteriaDTO> inspectionCriteriaDTOList = new ArrayList();

        for ( IpResult ipResult : ipResultList ) {
            InspectionCriteriaDTO inspectionCriteriaDTO = new InspectionCriteriaDTO();
            IpCriteriaIntfc ipCriteria = null;
            IpCommCritIntfc ipCommCrit = null;

            BeanUtils.copyProperties( inspectionCriteriaDTO, ipResult );

            inspectionCriteriaDTO.setPk( ipResult.getIpResultPk() );
            inspectionCriteriaDTO.setInternalCritType(ipResult.getIntCritType());
            inspectionCriteriaDTO.setLoginID( ipResult.getLoginId() );
            inspectionCriteriaDTO.setCritSN( ipResult.getCritSn() );
            inspectionCriteriaDTO.setFaiComplete( ipResult.getFaiComplete() );
            inspectionCriteriaDTO.setDefectLocation( ipResult.getDefectLocation() );

            inspectionCriteriaDTO.setAttachmentGrp( ipResult.getInstAttachmentGrp() );
            inspectionCriteriaDTO.setCharDimProperties(ipResult.getCharDimensionProperties());

            // get firstarticle flag
            ipCriteria = null;
            Boolean usingHist = false;
            ipCriteria = inspectionDAO.getCriteria( ipResult.getCritSn(), ipResult.getCritRev(), ipResult.getOriginatingBusinessUnit() );
            if ( ipCriteria == null ) {
                ipCriteria = inspectionDAO.getCriteria( ipResult.getCritSn(), ipResult.getCritRev(), ipResult.getOriginatingBusinessUnit(), true );
                usingHist = true;
            }
            if ( ipCriteria != null ) {
                inspectionCriteriaDTO.setFirstarticle( ipCriteria.getFirstarticle() );
            } else {
                inspectionCriteriaDTO.setFirstarticle( "F" );
            }

            // load existing ip criteria
            if ( "X".equals( ipResult.getCritType() ) ) {
                inspectionCriteriaDTO.setBlankInstructionsMTSN( ipResult.getBlankInstMtsn() );
                inspectionCriteriaDTO.setMeasurementRequired( false );

                if ( StringUtils.isEmpty( ipResult.getBlankCritDesc() ) ) {
                    inspectionCriteriaDTO.setCritDesc( "INFO" );
                } else {
                    inspectionCriteriaDTO.setBlankCritDesc( ipResult.getBlankCritDesc() );
                    inspectionCriteriaDTO.setCritDesc( ipResult.getBlankCritDesc() );
                }

                if ( ipResult.getBlankInstMtsn() != null && ipResult.getBlankInstMtsn() > 0) {
                    MemoRequestDTO memoRequestDTO = new MemoRequestDTO();
                    memoRequestDTO.setModuleType( "IP" );
                    memoRequestDTO.setrStatus( "A" );

                    memoRequestDTO.setMtsn( inspectionCriteriaDTO.getBlankInstructionsMTSN() );
                    inspectionCriteriaDTO.setBlankInstructions( memoService.getMemoText( memoRequestDTO, inspectionCriteriaDTO.getBusinessUnit(), false ).getMemoHtml() );
                    inspectionCriteriaDTO.setInstructions(inspectionCriteriaDTO.getBlankInstructions());
                }
                //JPC 3/11/16 Inserted blank criteria have no tolernace type and the client receives blank instead of null. In web we will treat it as "T".
                inspectionCriteriaDTO.setToleranceType( "T" );
            } else if ( "S".equals( ipResult.getCritType() ) || "D".equals( ipResult.getCritType() ) ) {
                ipCriteria = null;  //JPC 4/4/16 ID#32281 If criteria approval is enabled then pull criteria info from history.  If a Default criteria, pull from current.
                if ( !"T".equalsIgnoreCase( ipSetup.getReqCritApproval() ) || "D".equals( ipResult.getCritType() ) ) {
                    ipCriteria = inspectionDAO.getCriteria( ipResult.getCritSn(), ipResult.getCritRev(), ipResult.getOriginatingBusinessUnit() );
                    usingHist = false;
                }
                if ( ipCriteria == null ) {
                    ipCriteria = inspectionDAO.getCriteria( ipResult.getCritSn(), ipResult.getCritRev(), ipResult.getOriginatingBusinessUnit(), true );
                    usingHist = true;
                }
                if ( ipCriteria != null ) {
                    inspectionCriteriaDTO.setCritDesc( ipCriteria.getCritDesc() );
                    inspectionCriteriaDTO.setInstructionsMTSN( ipCriteria.getInstMtsn() );
                    inspectionCriteriaDTO.setSpecMin( ipCriteria.getSpecMin() );
                    inspectionCriteriaDTO.setTarget( ipCriteria.getTarget() );
                    inspectionCriteriaDTO.setSpecMax( ipCriteria.getSpecMax() );
                    inspectionCriteriaDTO.setMeasurementRequired( ipCriteria.getMeasurementReq().equals( "T" ) );
                    inspectionCriteriaDTO.setToleranceType( ipCriteria.getToleranceType() );
                    inspectionCriteriaDTO.setMeasurementType( ipCriteria.getMeasurementType() );
                    inspectionCriteriaDTO.setPreloadQtyType( ipCriteria.getPreloadQtyType() );
                    inspectionCriteriaDTO.setNumberRowsPerPiece( ipCriteria.getNumberRowsPerPiece() );
                    inspectionCriteriaDTO.setAttachmentGrpViewable( ipCriteria.getAttachmentGrpViewable() );
                    inspectionCriteriaDTO.setPrvntIfPriorCritIncmp( ipCriteria.getPrvntIfPriorCritIncmp() );
                    inspectionCriteriaDTO.setToolNumbersRequired( ipCriteria.getToolNumbersRequired() );
                    inspectionCriteriaDTO.setMinimumNumberToolsRequired( ipCriteria.getMinimumNumberToolsRequired() );
                    inspectionCriteriaDTO.setMinimumDecimalPrecision( ipCriteria.getMinimumDecimalPrecision() );
                    inspectionCriteriaDTO.setClassification( ipCriteria.getClassification() );
                    inspectionCriteriaDTO.setSpcCritSn( ipCriteria.getSpcCritSn() );
                    //Use sample size from ip_result, don't recalculate.
                    //BigDecimal sampleSize = CalculationHelper.calculateSamplingValues(ipCriteria.getPlanCode(), ipCriteria.getPercentQty(), new Long(lotQty.longValue()));
                    //inspectionCriteriaDTO.setSampleSize(sampleSize.longValue());
                    if ( "S".equals( ipResult.getCritType() ) ) {
                        inspectionCriteriaDTO.setPeriodType( ipCriteria.getPeriodType() );
                    }
                    inspectionCriteriaDTO.setMachineCapable(ipCriteria.getMachineCapable());
                    inspectionCriteriaDTO.setMachineDataDeviceId(ipCriteria.getMachineDataDeviceId());
                    inspectionCriteriaDTO.setMachineDataRetrievalMethod(ipCriteria.getMachineDataRetrievalMethod());
                    inspectionCriteriaDTO.setReferenceLocation(ipCriteria.getReferenceLocation());
                    inspectionCriteriaDTO.setValidateAlphanumVal(ipCriteria.getValidateAlphanumVal());
                    inspectionCriteriaDTO.setAlphaNumericTarget(ipCriteria.getAlphaNumericTarget());
                    inspectionCriteriaDTO.setConfigurationReportable(ipCriteria.getConfigurationReportable());
                    inspectionCriteriaDTO.setMachineDataTestName(ipCriteria.getMachineDataTestName());
                    inspectionCriteriaDTO.setGdtPrimary(ipCriteria.getGdtPrimary());
                    inspectionCriteriaDTO.setGdtDescription(ipCriteria.getGdtDescription());
                    inspectionCriteriaDTO.setPositiveTolerance(ipCriteria.getPositiveTolerance());
                    inspectionCriteriaDTO.setNegativeTolerance(ipCriteria.getNegativeTolerance());
                    inspectionCriteriaDTO.setBilateralTolerance(ipCriteria.getBilateralTolerance());
                    inspectionCriteriaDTO.setUnits2(ipCriteria.getUnits2());
                    inspectionCriteriaDTO.setAccountability(ipCriteria.getAccountability());
                }

            } else {  //Common Criteria.
                ipCommCrit = null;  //JPC 4/4/16 ID#32281 If criteria approval is enabled then pull criteria info from history.
                if ( !"T".equalsIgnoreCase( ipSetup.getReqCritApproval() ) ) {
                    ipCommCrit = inspectionDAO.getCriteria( ipResult.getCritCode(), ipResult.getCritRev(), ipResult.getOriginatingBusinessUnit() );
                    usingHist = false;
                }
                if ( ipCommCrit == null ) {
                    ipCommCrit = inspectionDAO.getCriteria( ipResult.getCritCode(), ipResult.getCritRev(), ipResult.getOriginatingBusinessUnit(), true );
                    usingHist = true;
                }
                if ( ipCommCrit != null ) {
                    inspectionCriteriaDTO.setCritDesc( ipCommCrit.getCritDesc() );
                    inspectionCriteriaDTO.setInstructionsMTSN( ipCommCrit.getInstMtsn() );
                    inspectionCriteriaDTO.setSpecMin( ipCommCrit.getSpecMin() );
                    inspectionCriteriaDTO.setTarget( ipCommCrit.getTarget() );
                    inspectionCriteriaDTO.setSpecMax( ipCommCrit.getSpecMax() );
                    inspectionCriteriaDTO.setMeasurementRequired( ipCommCrit.getMeasurementReq().equals( "T" ) );
                    inspectionCriteriaDTO.setToleranceType( ipCommCrit.getToleranceType() );
                    inspectionCriteriaDTO.setMeasurementType( ipCommCrit.getMeasurementType() );
                    inspectionCriteriaDTO.setPreloadQtyType( ipCommCrit.getPreloadQtyType() );
                    inspectionCriteriaDTO.setNumberRowsPerPiece( ipCommCrit.getNumberRowsPerPiece() );
                    inspectionCriteriaDTO.setAttachmentGrpViewable( ipCommCrit.getAttachmentGrpViewable() );
                    inspectionCriteriaDTO.setPrvntIfPriorCritIncmp( ipCommCrit.getPrvntIfPriorCritIncmp() );
                    inspectionCriteriaDTO.setToolNumbersRequired( ipCommCrit.getToolNumbersRequired() );
                    inspectionCriteriaDTO.setMinimumNumberToolsRequired( ipCommCrit.getMinimumNumberToolsRequired() );
                    inspectionCriteriaDTO.setMinimumDecimalPrecision( ipCommCrit.getMinimumDecimalPrecision() );
                    inspectionCriteriaDTO.setClassification( ipCommCrit.getClassification() );
                    inspectionCriteriaDTO.setSpcCritSn( ipCommCrit.getSpcCritSn() );
                    //Use sample size from ip_result, don't recalculate.
                    //BigDecimal sampleSize = CalculationHelper.calculateSamplingValues(ipCommCrit.getPlanCode(), ipCommCrit.getPercentQty(), new Long(lotQty.longValue()));
                    //inspectionCriteriaDTO.setSampleSize(sampleSize.longValue());
                    inspectionCriteriaDTO.setMachineCapable(ipCommCrit.getMachineCapable());
                    inspectionCriteriaDTO.setMachineDataDeviceId(ipCommCrit.getMachineDataDeviceId());
                    inspectionCriteriaDTO.setMachineDataRetrievalMethod(ipCommCrit.getMachineDataRetrievalMethod());
                    inspectionCriteriaDTO.setReferenceLocation(ipCommCrit.getReferenceLocation());
                    inspectionCriteriaDTO.setMachineDataTestName(ipCommCrit.getMachineDataTestName());
                    inspectionCriteriaDTO.setGdtPrimary(ipCommCrit.getGdtPrimary());
                    inspectionCriteriaDTO.setGdtDescription(ipCommCrit.getGdtDescription());
                    inspectionCriteriaDTO.setPositiveTolerance(ipCommCrit.getPositiveTolerance());
                    inspectionCriteriaDTO.setNegativeTolerance(ipCommCrit.getNegativeTolerance());
                    inspectionCriteriaDTO.setBilateralTolerance(ipCommCrit.getBilateralTolerance());
                    inspectionCriteriaDTO.setUnits2(ipCommCrit.getUnits2());
                    inspectionCriteriaDTO.setAccountability(ipCommCrit.getAccountability());
                }
            }

            if(inspectionCriteriaDTO.getResultMtsn() != null && inspectionCriteriaDTO.getResultMtsn() > 0){
                MemoRequestDTO resultMemoReq = new MemoRequestDTO("IP",null,inspectionCriteriaDTO.getResultMtsn());
                inspectionCriteriaDTO.setResult(memoService.getMemoText(resultMemoReq, inspectionCriteriaDTO.getBusinessUnit()).getText());
            }
            if(inspectionCriteriaDTO.getInstructionsMTSN() != null && inspectionCriteriaDTO.getInstructionsMTSN() > 0){
                MemoRequestDTO resultMemoReq = new MemoRequestDTO("IP",null,inspectionCriteriaDTO.getInstructionsMTSN());
                inspectionCriteriaDTO.setInstructions(memoService.getMemoText(resultMemoReq, inspectionCriteriaDTO.getBusinessUnit(), usingHist).getMemoHtml());
            }
            /**
             * load viewable Attachment, if available
             */
            if (inspectionCriteriaDTO.getAttachmentGrpViewable() > 0) {
                AttachmentRequestDTO attachRequest = new AttachmentRequestDTO();
                attachRequest.setAtRev(0);
                attachRequest.setAtSn(0);
                attachRequest.setAttachmentGrp(inspectionCriteriaDTO.getAttachmentGrpViewable());
                attachRequest.setModuleType("IP");
                attachRequest.setBusinessUnit(inspectionCriteriaDTO.getBusinessUnit());
                attachRequest.setrStatus("A");
                AttachmentResponseDTO attachResponse = attachmentService.getAttachment(attachRequest);
                if (attachResponse != null) {
                    inspectionCriteriaDTO.setAttachment(attachResponse.getAttachment());
                }
            }
            inspectionCriteriaDTOList.add(inspectionCriteriaDTO);
        }
        // remove duplicate entries
        inspectionCriteriaDTOList = removeDuplicates( inspectionCriteriaDTOList );
        //Sort based on sort order.
        inspectionCriteriaDTOList = sortCriteria( inspectionCriteriaDTOList );

        // Add measurements
        List<IpNumResult> ipNumResultList = null;
        if ( ipResultList.size() > 0 ) {
            IpResult firstIpResult = ipResultList.get( 0 );
            ipNumResultList = inspectionDAO.getIpNumResultByIPSN( firstIpResult.getIpsn(), firstIpResult.getBusinessUnit() );
        }
        long rowOrder = 1;
        List<InspectionCriteriaDTO> criteriaAndMeasurementCombinedList = new ArrayList();
        for ( InspectionCriteriaDTO inspectionCriteriaDTO : inspectionCriteriaDTOList ) {
            boolean measurementWasFound = false;
            for ( IpNumResult ipNumResult : ipNumResultList ) {
                if ( !isNull(inspectionCriteriaDTO.getCritCode()) && inspectionCriteriaDTO.getCritCode().equals( ipNumResult.getCritCode() )
                        && inspectionCriteriaDTO.getCritSN().equals( ipNumResult.getCritSn() )
                        && inspectionCriteriaDTO.getCritType().equals( ipNumResult.getCritType() ) ) {
                    measurementWasFound = true;
                    InspectionCriteriaDTO inspectionCriteriaWithMeasurementDTO = new InspectionCriteriaDTO();
                    copyProperties( inspectionCriteriaDTO, inspectionCriteriaWithMeasurementDTO, PropertyHelper.getNullPropertyNames( inspectionCriteriaDTO ) );
                    copyProperties( ipNumResult, inspectionCriteriaWithMeasurementDTO, PropertyHelper.getNullPropertyNames( ipNumResult ) );
                    inspectionCriteriaWithMeasurementDTO.setSerialNumber( ipNumResult.getSerialNum() );

//                    inspectionCriteriaWithMeasurementDTO.setRowOrder(ipNumResult.getDisplayNumber() == null ? rowOrder :ipNumResult.getDisplayNumber());
                    inspectionCriteriaWithMeasurementDTO.setRowOrder( rowOrder++ );
                    inspectionCriteriaWithMeasurementDTO.setIpNumResultPk(ipNumResult.getIpNumResultPk());

                    // Find serialDTO by serialNum (Serialized IP)
                    SerialDTO serialDTO = serialList.stream()
                            .filter(dto -> dto.getSerialNum() != null && dto.getSerialNum().equals(ipNumResult.getSerialNum()))
                            .findAny()
                            .orElseGet(() ->
                                    // If not found by serialNum, find by childNcsn (Non-serialized IP)
                                    serialList.stream()
                                            .filter(dto -> dto.getChildNcsn() != null && dto.getChildNcsn().equals(inspectionCriteriaDTO.getChildNcsn()))
                                            .findAny()
                                            .orElse(null)
                            );

                    if (serialDTO != null) {
                        inspectionCriteriaWithMeasurementDTO.setNcStatus(serialDTO.getChildNcsnStatus());
                        inspectionCriteriaWithMeasurementDTO.setNcNumber(serialDTO.getChildNcNumber());
                    }

                    criteriaAndMeasurementCombinedList.add( inspectionCriteriaWithMeasurementDTO );
                }
            }
            if ( !measurementWasFound ) {
                inspectionCriteriaDTO.setRowOrder( rowOrder++ );
                long sampleSize = getSampleSizeRoundedValue(inspectionCriteriaDTO);
                List<String> serials = new ArrayList();
                if ( "T".equalsIgnoreCase( ipType.getRequireSerialMeasurements() )
                        && ( serialList.size() == 1
                        || ( ( serialList.size() > 1 ) && ( lotQty.compareTo( Long.valueOf( sampleSize ) ) == 0 ) ) ) ) {
                    for ( SerialDTO sn : serialList ) {
                        serials.add( sn.getSerialNum() );
                    }
                }
                Collections.sort( serials );
                List<InspectionSaveCritDTO> inspSaveCritDTO = generateRequiredMeasurementRows( inspectionCriteriaDTO, serials, ipsn );
                if ( inspSaveCritDTO != null && inspSaveCritDTO.size() > 0 ) {
                    criteriaAndMeasurementCombinedList.addAll( inspSaveCritDTO );
                } else {
                    //Nothing was added to the list. Decrement rowOrder back to previous value.
                    rowOrder--;
                }
            }
        }
        return criteriaAndMeasurementCombinedList;
    }

    private List<InspectionCriteriaDTO> getCriteria ( IpRecord ipRec, List<String> buList, String loginId, String[] processCodes, IpSetup ipSetup, IpType ipType ) throws Exception, Throwable {

        int lotQty = ipRec.getLotQty().intValueExact();
        List<IpCriteriaIntfc> ipCriteriaList = inspectionDAO.getSpecificCriteria(
                processCodes,
                lotQty,
                buList,
                ipRec.getPartNumber(),
                ipRec.getOperationCode(),
                ipRec.getCustomerNumber(),
                ipRec.getStepOrder(),
                ipRec.getStepOrderSub(),
                ipRec.getPartRevision(),
                ipRec.getHostOrganization(),
                loginId,
                ipSetup.getReqCritApproval(),
                ipSetup.getCleanDfltKeyValue(),
                ipRec.getIptype() );

        List<InspectionCriteriaDTO> criteriaDTOList = filterSpecificCriteria( ipCriteriaList, lotQty, ipType, buList.get( 0 ), ipRec.getPartNumber(), ipRec.getOperationCode() );

        for ( CriteriaType criteriaType : CriteriaType.values() ) {
            List<IpCommCritIntfc> criteriaFromThisPass = new ArrayList();

            /**
             * TODO - Get Common Criteria method in inspectionDAO can be
             * refactored to send one collection instead of two due to
             * difference in parameters
             */

            if(!"R".equals(criteriaType.name())) {
                criteriaFromThisPass.addAll( inspectionDAO.getCommonCriteria( processCodes, buList, ipRec.getOperationCode(),
                        ipSetup.getReqCritApproval(), criteriaType.name(), ipRec.getCommRefNum(),
                        ipRec.getPartGroup(), true, ipRec.getIptype(), ipRec.getWarehouse() ) );
            }

            criteriaFromThisPass.addAll( inspectionDAO.getCommonCriteria( processCodes, buList, null,
                    ipSetup.getReqCritApproval(), criteriaType.name(), ipRec.getCommRefNum(),
                    ipRec.getPartGroup(), ipRec.getIptype(), ipRec.getWarehouse() ) );

            criteriaDTOList.addAll( loadCommonCriteria( criteriaFromThisPass, criteriaType, lotQty, ipType, buList.get( 0 ), ipRec.getPartNumber(), ipRec.getOperationCode() ) );
        }

        if ( criteriaDTOList.isEmpty() ) {
            if ( isNull( ipType ) ) {
                throw new IllegalArgumentException( DebugUtility.objToString( ipType, IpType.class ) );
            }
            if ( "T".equals( ipType.getUseDefIfnoCrit() ) ) {
                // this will use the MBU if there is one, otherwise the BU
                int idx = buList.size() - 1;
                // for standalone business unit
                if (buList.get(idx) == null || buList.get(idx).isEmpty()) {
                    idx = 0;
                }
                List<IpCriteriaIntfc> defaultCriteriaList = inspectionDAO.getDefaultCriteria( buList.get( idx ), ipRec.getIptype() );
                criteriaDTOList.addAll( loadDefaultCriteria( defaultCriteriaList, lotQty, ipType, buList.get( 0 ), ipRec.getPartNumber(), ipRec.getOperationCode() ) );
            } else {
                //JPC 3/8/16 ID#31948 Send message to view instead of creating inspection.
                StringBuilder message = new StringBuilder();
                if(!isNullorEmpty(ipType.getNoCritCmnt1())) {
                    message.append(ipType.getNoCritCmnt1());
                }
                if(!isNullorEmpty(ipType.getNoCritCmnt2())) {
                    if(message.length() > 0) {
                        message.append( "\n" );
                    }
                    message.append(ipType.getNoCritCmnt2());
                }
                if(!isNullorEmpty(ipType.getNoCritCmnt3())) {
                    if(message.length() > 0) {
                        message.append( "\n" );
                    }
                    message.append(ipType.getNoCritCmnt3());
                }
                if ( message.length() <= 0 ) {
                    message.append( "No Criteria on file.  Please contact your System Administrator." );
                }
                throw new IllegalArgumentException( message.toString() );
            }
        } else {
//            criteriaDTOList = removeDuplicates( criteriaDTOList );
            criteriaDTOList = sortCriteria( criteriaDTOList );
        }

        return criteriaDTOList;
    }

    private InspectionResponseDTO createInspectionAndUpdateResponse (
            InspectionResponseDTO inspectionResponseDTO,
            InspectionListingRequestDTO inspectionListingRequestDTO,
            IpType ipType, GBusinessUnit gBusinessUnit ) throws Exception, Throwable {
        if ( isNull( inspectionResponseDTO ) || isNull( inspectionResponseDTO.getSerialList() ) ) {
            throw new IllegalArgumentException( DebugUtility.objToString( inspectionResponseDTO, InspectionResponseDTO.class ) );
        }
        if ( isNull( inspectionListingRequestDTO ) || isNull( inspectionListingRequestDTO.getSerials() ) ) {
            throw new IllegalArgumentException( DebugUtility.objToString( inspectionListingRequestDTO, InspectionListingRequestDTO.class ) );
        }

        IpSetup ipSetup = inspectionDAO.getIpSetup( inspectionListingRequestDTO.getBusinessUnit() );
        inspectionResponseDTO.setIpSetup( ipSetup );
        List<String> businessUnits = businessUnitService.getBusinessUnitList( inspectionListingRequestDTO.getBusinessUnit() );

        //TODO!!! The following 3 setters can be moved to line 111 before calling performInitialSaveAndUpdateResponse
        inspectionResponseDTO.setIpTypeObj( ipType );
        if ( ipType != null ) {
            inspectionResponseDTO.setTypeCode( ipType.getTypeCode() );
            inspectionResponseDTO.setTypeRev( ipType.getTypeRev() );
        }

        GWorkOrders gWorkOrders = workOrderDAO.getGWorkOrder(
                inspectionListingRequestDTO.getOrderNum(),
                inspectionListingRequestDTO.getBusinessUnit() );

        if ( gWorkOrders == null ) {
            throw new Exception( "This Work Order is invalid : " + inspectionListingRequestDTO.getOrderNum() );
        }

        /**
         * Copying properties and then setting the values to response
         * individually does not make sense. TODO !!
         */
        BeanUtils.copyProperties( inspectionResponseDTO, gWorkOrders );

        inspectionResponseDTO.setOrderNum( gWorkOrders.getWorkOrder() );
        inspectionResponseDTO.setDueDate( gWorkOrders.getSchCompleteDate() );
        inspectionResponseDTO.setOrderDate( gWorkOrders.getJobdate() );
        inspectionResponseDTO.setPartPlanner( gWorkOrders.getPlanner() );
        inspectionResponseDTO.setCustomerNumber( gWorkOrders.getCustomerId() );

        //mob 4/6/16 #32300: We don't want the FactoryCode to be populated from WorkOrder; fallback is ItemMaster
        inspectionResponseDTO.setFactoryCode( inspectionListingRequestDTO.getFactory() );
        //mob 4/6/16 #32300: For warehouse, fallback is WorkOrder
        if ( isNullorEmpty( gWorkOrders.getWarehouse() ) && nonNull( inspectionListingRequestDTO.getWarehouse() ) ) {
            inspectionResponseDTO.setWarehouse( inspectionListingRequestDTO.getWarehouse() );
        }

        Boolean tracebyLot = false;
        GItemMaster gItemMaster = itemDAO.getItemMaster( gWorkOrders.getPartNumber(), businessUnits );

        if ( gItemMaster != null ) {
            tracebyLot = "T".equals( gItemMaster.getTraceByLotCode() );
            inspectionResponseDTO.setPartGroup( gItemMaster.getPartGroup() );
            inspectionResponseDTO.setCommRefNum( gItemMaster.getCommRefNum() );
            inspectionResponseDTO.setPartCriticalityCode( gItemMaster.getPartCriticalityCode() );
            inspectionResponseDTO.setPartDesc( gItemMaster.getPartDesc() );

            //mob 4/6/16 #32300: Added missing assignment; for FactoryCode, fallback is ItemMaster
            if ( isNullorEmpty( inspectionResponseDTO.getFactoryCode() ) && nonNull( gItemMaster.getFactoryCode() ) ) {
                inspectionResponseDTO.setFactoryCode( gItemMaster.getFactoryCode() );
            }
        }
        GOperation operation = null;
        if ( inspectionListingRequestDTO.getOperation() != null) {
            operation = operationDAO.getOperation(inspectionListingRequestDTO.getOperation(), businessUnits);
        }

        if ( "T".equals( ipType.getForceWoSn() ) && "T".equals( gItemMaster.getTraceBySerialNumber() ) && inspectionListingRequestDTO.getSerials().length <= 0 ) {
            logger.error( "The Traceability method for the associated Part Number requires serial numbers to be used. If you continue without selecting one or more serial numbers, you will not be allowed to create an IP Inspection" );
            inspectionResponseDTO.setMessage( "The Traceability method for the associated Part Number requires serial numbers to be used. If you continue without selecting one or more serial numbers, you will not be allowed to create an IP Inspection" );
            inspectionResponseDTO.setMessageType( EnumTypes.MESSAGE_TYPE.INFO );
        } else {

            inspectionResponseDTO.setInspStatus( "S" );
            inspectionResponseDTO.setFromHost(operation != null && !isNullorEmpty(operation.getHostMrpType()) ? "T" : "F" );
            inspectionResponseDTO.setSerializedFrmHst( "F" );
            inspectionResponseDTO.setIsSerialized( "F" );
            inspectionResponseDTO.setIsLotControlled( "F" );
            inspectionResponseDTO.setLotResultMtsn( 0L );

            if ( inspectionListingRequestDTO.getSerials().length > 0 ) {
                inspectionListingRequestDTO.setLotQty( inspectionListingRequestDTO.getSerials().length );
            }
            inspectionResponseDTO.setLotQty( inspectionListingRequestDTO.getLotQty() );
            inspectionResponseDTO.setQtyAccepted( BigDecimal.ZERO );
            inspectionResponseDTO.setQtyMrb( BigDecimal.ZERO );

            if ( inspectionListingRequestDTO.getSerials() != null
                    && inspectionListingRequestDTO.getSerials().length > 0 ) {
                inspectionResponseDTO.setIsSerialized( "T" );
            } else {
                if ( "T".equals( gBusinessUnit.getAutoCreateConfiguration() )
                        && ( "T".equals( gBusinessUnit.getWorkOrderAsLotCode() ) )
                        && ( !isNullorEmpty( gWorkOrders.getWorkOrder() ) )
                        && ( tracebyLot ) ) {
                    inspectionResponseDTO.setIsLotControlled( "T" );
                }
            }

            SerialDTO serialDTO = null;
            for ( String serialNum : inspectionListingRequestDTO.getSerials() ) {
                serialDTO = new SerialDTO();
                BeanUtils.copyProperties( serialDTO, inspectionResponseDTO );
                serialDTO.setSerialNum( serialNum );
                inspectionResponseDTO.getSerialList().add( serialDTO );
            }

            if ( inspectionListingRequestDTO.getProcessCodes() != null ) {
                /**
                 * TODO : This could be a problem since we are adding both the
                 * lists and not treating them as a Set to avoid duplicates.
                 */
                Collections.addAll(
                        inspectionResponseDTO.getProcessCodeList(),
                        inspectionListingRequestDTO.getProcessCodes() );
            }
            inspectionResponseDTO.setInspBy( inspectionListingRequestDTO.getLoginId() );
            inspectionResponseDTO.setStartedBy( inspectionListingRequestDTO.getLoginId() );
            inspectionResponseDTO.setWhoModified( inspectionListingRequestDTO.getLoginId() );
            inspectionResponseDTO.setrStatus( "A" );
            inspectionResponseDTO.setAttachmentGrp( 0L );
            inspectionResponseDTO.setReinspect( "F" );
            inspectionResponseDTO.setUsedInZ14Samp( "F" );
            inspectionResponseDTO.setIsKeyDataModified( "F" );
            inspectionResponseDTO.setCheckedOut( "F" );
            inspectionResponseDTO.setCopiedOffline( "F" );
            inspectionResponseDTO.setMrpStatus( "O" );
            inspectionResponseDTO.setDateInsp( dateUtils.getCurrentUTCDate() );

            Long stepOrder = ( ( inspectionListingRequestDTO.getStepOrder() == null )
                    ? null
                    : Long.valueOf( inspectionListingRequestDTO.getStepOrder() ) );
            Long subStepOrder = ( ( inspectionListingRequestDTO.getSubStepOrder() == null )
                    ? null
                    : Long.valueOf( inspectionListingRequestDTO.getSubStepOrder() ) );

            //JPC 6/16/16 ID#32853 determine the inspection type.
            String inspectionType = inspectionListingRequestDTO.getInspectionType();
            if ( StringUtils.isEmpty( inspectionType ) ) {
                if ( ipType != null ) {
                    logger.debug( "No inspection Type was set on request, so using IP Type default of " + ipType.getDfltNewInspType() );
                    inspectionType = ipType.getDfltNewInspType();
                } else {
                    logger.error( "ipType Object is null, setting Inspection Type to 'L' for criteria load." );
                    inspectionType = "L";
                }
            }
            inspectionType = inspectionType.toUpperCase( Locale.US );
            inspectionResponseDTO.setIpType( inspectionType );

            List<IpCriteriaIntfc> ipCriteriaList = inspectionDAO.getSpecificCriteria(
                    inspectionListingRequestDTO.getProcessCodes(),
                    inspectionResponseDTO.getLotQty(),
                    businessUnits,
                    inspectionResponseDTO.getPartNumber(),
                    inspectionResponseDTO.getOperation(),
                    gWorkOrders.getCustomerId(),
                    stepOrder,
                    subStepOrder,
                    gWorkOrders.getPartRevision(),
                    gWorkOrders.getHostOrganization(),
                    inspectionListingRequestDTO.getLoginId(),
                    ipSetup.getReqCritApproval(),
                    ipSetup.getCleanDfltKeyValue(),
                    inspectionType );

            List<InspectionCriteriaDTO> criteriaDTOList = filterSpecificCriteria( ipCriteriaList, inspectionResponseDTO.getLotQty(), ipType, inspectionListingRequestDTO.getBusinessUnit(),inspectionResponseDTO.getPartNumber(), inspectionResponseDTO.getOperationCode() );

            for ( CriteriaType criteriaType : CriteriaType.values() ) {
                List<IpCommCritIntfc> criteriaFromThisPass = new ArrayList();

                /**
                 * TODO - Get Common Criteria method in inspectionDAO can be
                 * refactored to send one collection instead of two due to
                 * difference in parameters
                 */
                criteriaFromThisPass.addAll( inspectionDAO.getCommonCriteria( inspectionListingRequestDTO.getProcessCodes(), businessUnits, inspectionResponseDTO.getOperation(),
                        ipSetup.getReqCritApproval(), criteriaType.name(), inspectionResponseDTO.getCommRefNum(),
                        inspectionResponseDTO.getPartGroup(), true, inspectionType, inspectionResponseDTO.getWarehouse() ) );

                criteriaFromThisPass.addAll( inspectionDAO.getCommonCriteria( inspectionListingRequestDTO.getProcessCodes(), businessUnits, null,
                        ipSetup.getReqCritApproval(), criteriaType.name(), inspectionResponseDTO.getCommRefNum(),
                        inspectionResponseDTO.getPartGroup(), inspectionType, inspectionResponseDTO.getWarehouse() ) );

                criteriaDTOList.addAll( loadCommonCriteria( criteriaFromThisPass, criteriaType, inspectionResponseDTO.getLotQty(), ipType, inspectionListingRequestDTO.getBusinessUnit(),inspectionResponseDTO.getPartNumber(), inspectionResponseDTO.getOperationCode() ) );
            }

            if ( ( criteriaDTOList.isEmpty() ) ) {
                if ( isNull( ipType ) ) {
                    throw new IllegalArgumentException( DebugUtility.objToString( ipType, IpType.class ) );
                }
                if ( "T".equals( ipType.getUseDefIfnoCrit() ) ) {
                    String businessUnitForCriteria = null;
                    if ( ( inspectionListingRequestDTO.getMasterBusinessUnit() == null ) || ( inspectionListingRequestDTO.getMasterBusinessUnit().trim().length() == 0 ) ) {
                        businessUnitForCriteria = inspectionListingRequestDTO.getBusinessUnit();
                    } else {
                        businessUnitForCriteria = inspectionListingRequestDTO.getMasterBusinessUnit();
                    }
                    List<IpCriteriaIntfc> defaultCriteriaList = inspectionDAO.getDefaultCriteria( businessUnitForCriteria, inspectionType );
                    criteriaDTOList.addAll( loadDefaultCriteria( defaultCriteriaList, inspectionListingRequestDTO.getLotQty(), ipType, inspectionListingRequestDTO.getBusinessUnit(), inspectionResponseDTO.getPartNumber(), inspectionResponseDTO.getOperationCode() ) );
                } else {
                    //JPC 3/8/16 ID#31948 Send message to view instead of creating inspection.
                    StringBuilder message = new StringBuilder();
                    if(!isNullorEmpty(ipType.getNoCritCmnt1())) {
                        message.append(ipType.getNoCritCmnt1());
                    }
                    if(!isNullorEmpty(ipType.getNoCritCmnt2())) {
                        if(message.length() > 0) {
                            message.append( "\n" );
                        }
                        message.append(ipType.getNoCritCmnt2());
                    }
                    if(!isNullorEmpty(ipType.getNoCritCmnt3())) {
                        if(message.length() > 0) {
                            message.append( "\n" );
                        }
                        message.append(ipType.getNoCritCmnt3());
                    }
                    if ( message.length() <= 0 ) {
                        message.append( "No Criteria on file.  Please contact your System Administrator." );
                    }
                    inspectionResponseDTO.setMessage(message.toString());
                    inspectionResponseDTO.setMessageType( EnumTypes.MESSAGE_TYPE.INFO );
                }
            } else {
//                criteriaDTOList = removeDuplicates( criteriaDTOList );
                criteriaDTOList = sortCriteria( criteriaDTOList );
            }

            inspectionResponseDTO.setSpecificCriteriaDTOList( criteriaDTOList );
            processDMTemplatesAndUpdateCriteriaDTOList( inspectionResponseDTO );
        }
        return inspectionResponseDTO;
    }

    private void processDMTemplatesAndUpdateCriteriaDTOList (
            InspectionResponseDTO responseDTO ) throws Exception {
        if ( isNull( responseDTO ) ) {
            throw new IllegalArgumentException( DebugUtility.objToString( responseDTO, InspectionResponseDTO.class ) );
        }
        AttachmentCopyRequestDTO attachmentCopyRequestDTO = null;
        AttachmentRequestDTO copyToRequestDTO = new AttachmentRequestDTO();
        AttachmentRequestDTO copyFromRequestDTO = new AttachmentRequestDTO();
        copyFromRequestDTO.setModuleType( "IP" );
        copyFromRequestDTO.setrStatus( "A" );

        for ( InspectionCriteriaDTO inspectionCriteriaDTO : responseDTO.getSpecificCriteriaDTOList() ) {
            if ( inspectionCriteriaDTO.getAttachmentGrpTemplate() > 0 ) {

                copyFromRequestDTO.setBusinessUnit( inspectionCriteriaDTO.getOriginatingBusinessUnit() );
                copyFromRequestDTO.setAttachmentGrp( inspectionCriteriaDTO.getAttachmentGrpTemplate() );

                attachmentCopyRequestDTO = new AttachmentCopyRequestDTO();
                attachmentCopyRequestDTO.setCopyFromAttachmentDTO( copyFromRequestDTO );

                BeanUtils.copyProperties( copyToRequestDTO, copyFromRequestDTO );
                copyToRequestDTO.setBusinessUnit( responseDTO.getBusinessUnit() );
                attachmentCopyRequestDTO.setCopyToAttachmentDTO( copyToRequestDTO );

                long resultAttachmentGrp
                        = attachmentsService.copyDMTemplatesToModule(
                        attachmentCopyRequestDTO,
                        responseDTO.getMasterBusinessUnit(),
                        responseDTO.getLoginId() );

                if ( resultAttachmentGrp > 0 ) {
                    inspectionCriteriaDTO.setResultAttachmentGrp( resultAttachmentGrp );
                }
            }
        }
    }

    private List<InspectionCriteriaDTO> filterSpecificCriteria ( List<IpCriteriaIntfc> ipCriteriaList, Integer lotQty, IpType ipType, String businessUnit, String partNumber, String operationCode ) throws Exception, Throwable {
        if ( isNull( ipCriteriaList ) ) {
            throw new IllegalArgumentException( DebugUtility.objToString( ipCriteriaList, List.class ) );
        }
        List<InspectionCriteriaDTO> inspectionCriteriaDTOList = new ArrayList( ipCriteriaList.size() );
        for ( IpCriteriaIntfc ipCriteria : ipCriteriaList ) {
            boolean loadThisCrit = true;
            boolean loadCritHidden = false;

            BigDecimal totalQuantity = new BigDecimal( 0L );
            if ( lotQty != null ) {
                totalQuantity = new BigDecimal( lotQty );
            }
            BigDecimal qtyCountPlusOne = new BigDecimal( 0L );
            if ( ipCriteria.getQuantityCount() != null ) {
                totalQuantity = ipCriteria.getQuantityCount().add( new BigDecimal( lotQty ) );
                qtyCountPlusOne = ipCriteria.getQuantityCount().add( new BigDecimal( 1L ) );
            }
            int qtyCompare = 0;
            int totalQtyCompare = 1;
            int qtyPlusOneCompare = 1;
            if ( ipCriteria.getQuantity() != null && ipCriteria.getQuantityCount().intValueExact() != 0 ) {
                qtyCompare = ( ( new BigDecimal( 0L ) ).compareTo( ipCriteria.getQuantity() ) );
                totalQtyCompare = totalQuantity.compareTo( ipCriteria.getQuantity() );
                qtyPlusOneCompare = qtyCountPlusOne.compareTo( ipCriteria.getQuantity() );
            }

            Date currentDBDate = dateUtils.getCurrentUTCDate();
            if ( ( "S".equals( ipCriteria.getPeriodType() ) && ( !isNull( ipCriteria.getDateNextLoad() ) && ipCriteria.getDateNextLoad().after( currentDBDate ) ) ) ) {
                loadThisCrit = false;
            }
            if ( ( "E".equals( ipCriteria.getPeriodType() ) && ( isNull( ipCriteria.getDateExpires() ) || ( !isNull( ipCriteria.getDateExpires() ) && ipCriteria.getDateExpires().before( currentDBDate ) ) ) ) ) {
                loadThisCrit = false;
            }
            if ( ( "E".equals( ipCriteria.getPeriodType() ) && ( qtyCompare == 1 ) && ( "P".equals( ipCriteria.getQuantityType() ) ) && ( totalQtyCompare == 1 ) ) ) {
                loadThisCrit = false;
            }
            if ( ( "E".equals( ipCriteria.getPeriodType() ) && ( "L".equals( ipCriteria.getQuantityType() ) ) && ( qtyPlusOneCompare == 1 ) ) ) {
                loadThisCrit = false;
            }
            if ( ( "Q".equals( ipCriteria.getPeriodType() ) && ( "P".equals( ipCriteria.getQuantityType() ) ) && ( totalQtyCompare <= 0 ) ) ) {
                loadCritHidden = true;
            }
            if ( ( "Q".equals( ipCriteria.getPeriodType() ) && ( "L".equals( ipCriteria.getQuantityType() ) ) && ( qtyPlusOneCompare <= 0 ) ) ) {
                loadCritHidden = true;
            }

            if ( loadThisCrit ) {
                loadSpecificCriteriaDTO( inspectionCriteriaDTOList, ipCriteria, loadCritHidden, ipType, lotQty, businessUnit, partNumber, operationCode );
            }
        }
        return inspectionCriteriaDTOList;
    }

    private List<InspectionCriteriaDTO> loadSpecificCriteriaDTO ( List<InspectionCriteriaDTO> specificCriteriaDTOList, IpCriteriaIntfc ipCriteria, boolean isHidden, IpType ipType, Integer lotQty, String businessUnit, String partNumber, String operationCode ) throws Exception, Throwable {
        if ( isNull( ipCriteria ) ) {
            throw new IllegalArgumentException( DebugUtility.objToString( ipCriteria, IpCriteriaIntfc.class ) );
        }
        IpSetup ipSetup = inspectionDAO.getIpSetup(businessUnit);
        IpMaster ipMaster = inspectionDAO.getIpMasterRecord(partNumber, operationCode, businessUnit);

        if ( isNull( specificCriteriaDTOList ) ) {
            specificCriteriaDTOList = new ArrayList<>();
        }
        InspectionCriteriaDTO inspectionCriteriaDTO = new InspectionCriteriaDTO();
        copyProperties( ipCriteria, inspectionCriteriaDTO, PropertyHelper.getNullPropertyNames( ipCriteria ) );

        inspectionCriteriaDTO.setCritSN( ipCriteria.getCritSn() );

        if ( isHidden ) {
            inspectionCriteriaDTO.setCritType( "H" );
        } else {
            inspectionCriteriaDTO.setCritType( "S" );
        }

        inspectionCriteriaDTO.setOriginatingBusinessUnit( ipCriteria.getBusinessUnit() );
        inspectionCriteriaDTO.setBusinessUnit( businessUnit );  //JPC 4/6/16 ID#31948 Override with the current logged in business unit.
        if ( "Y".equals( ipCriteria.getMeasurementReq() ) ) {
            inspectionCriteriaDTO.setMeasurementRequired( true );
        } else {
            inspectionCriteriaDTO.setMeasurementRequired( false );
        }

        inspectionCriteriaDTO.setCritGroupOrder( ipType.getSpecGrpOrd() );
        inspectionCriteriaDTO.setCritCodeOrder( ipCriteria.getDisplayOrder() );
        inspectionCriteriaDTO.setMinimumDecimalPrecision( ipCriteria.getMinimumDecimalPrecision() );
        inspectionCriteriaDTO.setPassQty( BigDecimal.ZERO );
        inspectionCriteriaDTO.setFailQty( BigDecimal.ZERO );
        inspectionCriteriaDTO.setRevision( 0L );
        inspectionCriteriaDTO.setInternalCritType( "N" );
        inspectionCriteriaDTO.setProcessCode(ipCriteria.getProcessCode());

        String currentLevel = this.getCurrentLevel(null, inspectionCriteriaDTO.getPlanCode(), businessUnit, ipMaster, ipSetup);
        String inspectLevel = this.getInspectionLevel(null, inspectionCriteriaDTO.getPlanCode(), currentLevel, businessUnit, ipCriteria.getInspectionLevel());
        inspectionCriteriaDTO.setInspectionLevel(inspectLevel);

        BigDecimal sampleSize = this.getSampleSizeByCalulation(null, inspectionCriteriaDTO.getPlanCode(), currentLevel, inspectLevel, inspectionCriteriaDTO.getAql(), businessUnit, inspectionCriteriaDTO.getPercentQty(), inspectionCriteriaDTO.getMeasurementType(),new BigDecimal(lotQty));
        inspectionCriteriaDTO.setSampleSize(sampleSize);

        if ("1916".equals(inspectionCriteriaDTO.getPlanCode())  && "V".equals(inspectionCriteriaDTO.getMeasurementType())) {
            GStandardDeviation standardDeviation = this.getStandardDeviation(inspectLevel, businessUnit,new BigDecimal(lotQty));
            if (standardDeviation != null ) {
                if (inspectionCriteriaDTO.getSpecMin() != null || inspectionCriteriaDTO.getSpecMax() != null) {
                    inspectionCriteriaDTO.setkCriterion(standardDeviation.getKvalue());
                }
                if (inspectionCriteriaDTO.getSpecMin() != null && inspectionCriteriaDTO.getSpecMax() != null) {
                    inspectionCriteriaDTO.setfCriterion(standardDeviation.getFvalue());
                }
            }
        }

//        inspectionCriteriaDTO.setSampleSize( CalculationHelper.calculateSamplingValues( ipCriteria.getPlanCode(), ipCriteria.getPercentQty(), lotQty.longValue() ).longValue() );
        inspectionCriteriaDTO.setInstructionsMTSN( ipCriteria.getInstMtsn() );
        inspectionCriteriaDTO.setResultMtsn( 0L );
        inspectionCriteriaDTO.setResultAttachmentGrp( 0L );
        inspectionCriteriaDTO.setCharDimProperties(ipCriteria.getCharDimensionProperties());

        specificCriteriaDTOList.add( inspectionCriteriaDTO );

        return specificCriteriaDTOList;
    }

    private List<InspectionCriteriaDTO> loadCommonCriteria ( List<IpCommCritIntfc> ipCommonCriteriaList, CriteriaType criteriaType, Integer lotQty, IpType ipType, String businessUnit, String partNumber, String operationCode ) throws Exception, Throwable {
        IpSetup ipSetup = inspectionDAO.getIpSetup(businessUnit);
        IpMaster ipMaster = inspectionDAO.getIpMasterRecord(partNumber, operationCode, businessUnit);
        if ( isNull( ipCommonCriteriaList ) ) {
            throw new IllegalArgumentException( DebugUtility.objToString( ipCommonCriteriaList, List.class ) );
        }
        if ( isNull( criteriaType ) ) {
            throw new IllegalArgumentException( DebugUtility.objToString( criteriaType, CriteriaType.class ) );
        }
        List<InspectionCriteriaDTO> inspectionCriteriaDTOList = new ArrayList( ipCommonCriteriaList.size() );
        for ( IpCommCritIntfc ipCommCritIntfc : ipCommonCriteriaList ) {
            InspectionCriteriaDTO inspectionCriteriaDTO = new InspectionCriteriaDTO();

            BeanUtils.copyProperties( inspectionCriteriaDTO, ipCommCritIntfc );

            inspectionCriteriaDTO.setCritSN( 0L );
            inspectionCriteriaDTO.setOriginatingBusinessUnit( ipCommCritIntfc.getBusinessUnit() );
            inspectionCriteriaDTO.setBusinessUnit( businessUnit );  //JPC 4/6/16 ID#31948 Override with the current logged in business unit.
            inspectionCriteriaDTO.setCritType( criteriaType.name() );
            inspectionCriteriaDTO.setMeasurementRequired( ipCommCritIntfc.getMeasurementReq().equals( "Y" ) );
            inspectionCriteriaDTO.setMinimumDecimalPrecision( ipCommCritIntfc.getMinimumDecimalPrecision() );
            inspectionCriteriaDTO.setCritGroupOrder( deriveCritGroupOrder( criteriaType.name(), ipType ) );

            inspectionCriteriaDTO.setCritCodeOrder( ipCommCritIntfc.getCritCodeOrder() == null ? 0 : ipCommCritIntfc.getCritCodeOrder() );

            inspectionCriteriaDTO.setPassQty( BigDecimal.ZERO );
            inspectionCriteriaDTO.setFailQty( BigDecimal.ZERO );
            inspectionCriteriaDTO.setRevision( 0L );

            inspectionCriteriaDTO.setInternalCritType( "N" );

            String currentLevel = this.getCurrentLevel(null, inspectionCriteriaDTO.getPlanCode(), businessUnit, ipMaster, ipSetup);
            String inspectLevel = this.getInspectionLevel(null, inspectionCriteriaDTO.getPlanCode(), currentLevel, businessUnit, ipCommCritIntfc.getInspectionLevel());
//            inspectionCriteriaDTO.set(inspectLevel);

            BigDecimal sampleSize = this.getSampleSizeByCalulation(null, inspectionCriteriaDTO.getPlanCode(), currentLevel, inspectLevel, inspectionCriteriaDTO.getAql(), businessUnit, inspectionCriteriaDTO.getPercentQty(), inspectionCriteriaDTO.getMeasurementType(),new BigDecimal(lotQty));
            inspectionCriteriaDTO.setSampleSize(sampleSize);

            if ("1916".equals(inspectionCriteriaDTO.getPlanCode())  && "V".equals(inspectionCriteriaDTO.getMeasurementType())) {
                GStandardDeviation standardDeviation = this.getStandardDeviation(inspectLevel, businessUnit,new BigDecimal(lotQty));
                if (standardDeviation != null ) {
                    if (inspectionCriteriaDTO.getSpecMin() != null || inspectionCriteriaDTO.getSpecMax() != null) {
                        inspectionCriteriaDTO.setkCriterion(standardDeviation.getKvalue());
                    }
                    if (inspectionCriteriaDTO.getSpecMin() != null && inspectionCriteriaDTO.getSpecMax() != null) {
                        inspectionCriteriaDTO.setfCriterion(standardDeviation.getFvalue());
                    }
                }
            }

            inspectionCriteriaDTO.setInstructionsMTSN( ipCommCritIntfc.getInstMtsn() );
            inspectionCriteriaDTO.setResultMtsn( 0L );
            inspectionCriteriaDTO.setResultAttachmentGrp( 0L );

            inspectionCriteriaDTOList.add( inspectionCriteriaDTO );
        }

        return inspectionCriteriaDTOList;
    }

    private List<InspectionCriteriaDTO> loadDefaultCriteria ( List<IpCriteriaIntfc> ipDefaultCriteriaList, Integer lotQty, IpType ipType, String businessUnit, String partNumber, String operationCode ) throws Exception, Throwable {
        if ( isNull( ipDefaultCriteriaList ) ) {
            throw new IllegalArgumentException( DebugUtility.objToString( ipDefaultCriteriaList, List.class ) );
        }
        if ( isNull( ipType ) ) {
            throw new IllegalArgumentException( DebugUtility.objToString( ipType, IpType.class ) );
        }
        IpSetup ipSetup = inspectionDAO.getIpSetup(businessUnit);
        IpMaster ipMaster = inspectionDAO.getIpMasterRecord(partNumber, operationCode, businessUnit);
        List<InspectionCriteriaDTO> inspectionCriteriaDTOList = new ArrayList( ipDefaultCriteriaList.size() );
        for ( IpCriteriaIntfc ipCriteriaIntfc : ipDefaultCriteriaList ) {
            InspectionCriteriaDTO inspectionCriteriaDTO = new InspectionCriteriaDTO();

            copyProperties( ipCriteriaIntfc, inspectionCriteriaDTO, PropertyHelper.getNullPropertyNames( ipCriteriaIntfc ) );

            inspectionCriteriaDTO.setCritSN( ipCriteriaIntfc.getCritSn() );
            inspectionCriteriaDTO.setOriginatingBusinessUnit( ipCriteriaIntfc.getBusinessUnit() );
            inspectionCriteriaDTO.setBusinessUnit( businessUnit );  //JPC 4/6/16 ID#31948 Override with the current logged in business unit.
            inspectionCriteriaDTO.setCritType( "D" );
            inspectionCriteriaDTO.setMeasurementRequired( ipCriteriaIntfc.getMeasurementReq().equals( "Y" ) );
            inspectionCriteriaDTO.setMinimumDecimalPrecision( ipCriteriaIntfc.getMinimumDecimalPrecision() );
            inspectionCriteriaDTO.setCritGroupOrder( ipType.getSpecGrpOrd() );

            inspectionCriteriaDTO.setPassQty( BigDecimal.ZERO );
            inspectionCriteriaDTO.setFailQty( BigDecimal.ZERO );
            inspectionCriteriaDTO.setRevision( 0L );

            inspectionCriteriaDTO.setInternalCritType( "N" );



            String currentLevel = this.getCurrentLevel(null, inspectionCriteriaDTO.getPlanCode(), businessUnit, ipMaster, ipSetup);
            String inspectLevel = this.getInspectionLevel(null, inspectionCriteriaDTO.getPlanCode(), currentLevel, businessUnit, inspectionCriteriaDTO.getInspectionLevel());
//            inspectionCriteriaDTO.set(inspectLevel);

            BigDecimal sampleSize = this.getSampleSizeByCalulation(null, inspectionCriteriaDTO.getPlanCode(), currentLevel, inspectLevel, inspectionCriteriaDTO.getAql(), businessUnit, inspectionCriteriaDTO.getPercentQty(), inspectionCriteriaDTO.getMeasurementType(),new BigDecimal(lotQty));
            inspectionCriteriaDTO.setSampleSize(sampleSize);

            if ("1916".equals(inspectionCriteriaDTO.getPlanCode())  && "V".equals(inspectionCriteriaDTO.getMeasurementType())) {
                GStandardDeviation standardDeviation = this.getStandardDeviation(inspectLevel, businessUnit,new BigDecimal(lotQty));
                if (standardDeviation != null ) {
                    if (inspectionCriteriaDTO.getSpecMin() != null || inspectionCriteriaDTO.getSpecMax() != null) {
                        inspectionCriteriaDTO.setkCriterion(standardDeviation.getKvalue());
                    }
                    if (inspectionCriteriaDTO.getSpecMin() != null && inspectionCriteriaDTO.getSpecMax() != null) {
                        inspectionCriteriaDTO.setfCriterion(standardDeviation.getFvalue());
                    }
                }
            }

//            inspectionCriteriaDTO.setSampleSize( CalculationHelper.calculateSamplingValues( ipCriteriaIntfc.getPlanCode(), ipCriteriaIntfc.getPercentQty(), lotQty.longValue() ).longValue() );

            inspectionCriteriaDTO.setInstructionsMTSN( ipCriteriaIntfc.getInstMtsn() );
            inspectionCriteriaDTO.setResultMtsn( 0L );
            inspectionCriteriaDTO.setResultAttachmentGrp( 0L );

            inspectionCriteriaDTOList.add( inspectionCriteriaDTO );
        }

        return inspectionCriteriaDTOList;
    }

    private Long deriveCritGroupOrder ( String criteriaType, IpType ipType ) {
        if ( isNull( criteriaType ) ) {
            throw new IllegalArgumentException( DebugUtility.objToString( criteriaType, String.class ) );
        }
        if ( isNull( ipType ) ) {
            throw new IllegalArgumentException( DebugUtility.objToString( ipType, IpType.class ) );
        }
        Long result = null;
        switch ( criteriaType ) {
            case "P":
                result = ipType.getPgrpGrpOrd();
                break;
            case "C":
                result = ipType.getCommGrpOrd();
                break;
            case "R":
                result = ipType.getProcessGrpOrd();
                break;
            case "O":
                result = ipType.getOperationGrpOrd();
                break;
            default:
                //TODO - throw illegal argument exception
                break;
        }
        return result;
    }

    private List<InspectionCriteriaDTO> removeDuplicates ( List<InspectionCriteriaDTO> duplicateList ) {
        if ( isNull( duplicateList ) ) {
            throw new IllegalArgumentException( DebugUtility.objToString( duplicateList, List.class ) );
        }
        Map<String, InspectionCriteriaDTO> criteriaMap = new HashMap();
        for ( InspectionCriteriaDTO inspectionCriteriaDTO : duplicateList ) {
            StringBuilder sb = new StringBuilder( 128 );
            sb.append( inspectionCriteriaDTO.getCritSN() );
            sb.append( "-" );
            sb.append( inspectionCriteriaDTO.getCritCode() );
            sb.append( "-" );
            sb.append( inspectionCriteriaDTO.getBusinessUnit() );
            sb.append( "-" );
            sb.append( inspectionCriteriaDTO.getCritType() );
            criteriaMap.put( sb.toString(), inspectionCriteriaDTO );
        }
        List<InspectionCriteriaDTO> cleanList = new ArrayList( criteriaMap.values() );
        return cleanList;
    }

    private List<InspectionCriteriaDTO> sortCriteria ( List<InspectionCriteriaDTO> criteriaList ) {
        if ( criteriaList != null ) {
            Collections.sort( criteriaList, new CriteriaComparator() );
        }
        return criteriaList;
    }

    public MemoResponseDTO getMemoText ( InspectionMemoRequestDTO inspectionMemoRequestDTO ) {
        if ( isNull( inspectionMemoRequestDTO ) ) {
            throw new IllegalArgumentException( DebugUtility.objToString( inspectionMemoRequestDTO, InspectionMemoRequestDTO.class ) );
        }
        IpCriteriaIntfc ipCriteria = null;
        IpCommCritIntfc ipCommCrit = null;
        MemoResponseDTO memoResponseDTO = null;

        if ( "X".equals( inspectionMemoRequestDTO.getCritType() ) ) {
            memoResponseDTO = memoService.getMemoText( inspectionMemoRequestDTO.getMemoRequestDTO(), inspectionMemoRequestDTO.getBusinessUnit(), false );
        } else {
            boolean useHistory = false;
            if ( "T".equalsIgnoreCase( inspectionMemoRequestDTO.getReqCritApproval() ) && ( !"D".equalsIgnoreCase( inspectionMemoRequestDTO.getCritType() ) ) ) {
                useHistory = true;
            } else {
                if ( "S".equals( inspectionMemoRequestDTO.getCritType() ) || "D".equals( inspectionMemoRequestDTO.getCritType() ) ) {
                    ipCriteria = inspectionDAO.getCriteria( inspectionMemoRequestDTO.getCritSN(), inspectionMemoRequestDTO.getCritRev(), inspectionMemoRequestDTO.getBusinessUnit() );
                } else {
                    ipCommCrit = inspectionDAO.getCriteria( inspectionMemoRequestDTO.getCritCode(), inspectionMemoRequestDTO.getCritRev(), inspectionMemoRequestDTO.getBusinessUnit() );
                }
                if ( ipCriteria == null && ipCommCrit == null ) {
                    useHistory = true;
                } else {
                    useHistory = false;
                }
            }
            memoResponseDTO = memoService.getMemoText( inspectionMemoRequestDTO.getMemoRequestDTO(), inspectionMemoRequestDTO.getBusinessUnit(), useHistory );
        }
        return memoResponseDTO;
    }

    public IPInstructionsListResponseDTO getMemoTextlist ( IPInstructionsListRequestDTO req ) throws Exception {
        if ( isNull( req ) ) {
            throw new IllegalArgumentException( DebugUtility.objToString( req, IPInstructionsListRequestDTO.class ) );
        }
        IPInstructionsListResponseDTO response = new IPInstructionsListResponseDTO();
        response.setInstructions( new ArrayList() );  //Move to DTO's constructor?
        MemoResponseDTO memoResponse = null;
        IPInstructionsListResponseDTO.InstructionsTextResponse listResponse = null;
        for ( InspectionMemoRequestDTO row : req.getInstructions() ) {
            memoResponse = getMemoText( row );
            listResponse = new IPInstructionsListResponseDTO.InstructionsTextResponse();
            BeanUtils.copyProperties( listResponse, row );
            listResponse.setText( memoResponse.getText() );
            listResponse.setMemoHtml( memoResponse.getMemoHtml() );
            response.getInstructions().add( listResponse );
        }
        return response;
    }

    private IpInspectionQuantityDelta calculateInspectionQuantityDelta ( SaveInspectionRowRequestDTO saveInspectionRowRequestDTO, IpRecord ipRecord ) {
        IpInspectionQuantityDelta response = new IpInspectionQuantityDelta();
        if ( !isNull( saveInspectionRowRequestDTO.getQtyAccepted() ) ) {
            BigDecimal qtyAccepted = isNull( ipRecord.getQtyAccepted() ) ? BigDecimal.ZERO : ipRecord.getQtyAccepted();
            response.setQtyAcceptedChange( saveInspectionRowRequestDTO.getQtyAccepted().subtract( qtyAccepted ) );
        }
        if ( !isNull( saveInspectionRowRequestDTO.getQtyMrb() ) ) {
            BigDecimal qtyMrb = isNull( ipRecord.getQtyMrb() ) ? BigDecimal.ZERO : ipRecord.getQtyMrb();
            response.setQtyMrbChange( saveInspectionRowRequestDTO.getQtyMrb().subtract( qtyMrb ) );
        }
        if ( !isNull( saveInspectionRowRequestDTO.getQtyRejected() ) ) {
            BigDecimal qtyRejected = isNull( ipRecord.getQtyRejected() ) ? BigDecimal.ZERO : ipRecord.getQtyRejected();
            response.setQtyRejectedChange( saveInspectionRowRequestDTO.getQtyRejected().subtract( qtyRejected ) );
        }
        logger.debug( "IpInspectionQuantityDelta information is : \n :" + response );
        return response;
    }

    public BaseDTO deleteIpRecord(IpRecordDeleteRequestDTO req) throws Exception {
        BaseDTO response = new BaseDTO();
        IpRecord record = inspectionDAO.getIpRecord(req.getBusinessUnit(), req.getIpsn() );
        if(!isNull(record)) {
            if (("A").equals(record.getRStatus())) {
                record.setRStatus("I");
            } else {
                record.setRStatus("A");
            }
            record.setWhoModified(userInfo.getLoginId());
            record.setDateModified(dateUtils.getCurrentUTCDate());
            record.setRevision(record.getRevision() + 1);
            inspectionDAO.saveIpRecord(record);
            if(("I").equals(record.getRStatus())) {
                spcDAO.deleteSpcSessionList(record.getBusinessUnit(), record.getIpsn(),"IP");
            }
        } else {
            response.setMessage("RECORD_NOT_FOUND");
        }
        return response;
    }


    public SaveInspectionRowRequestDTO saveInspectionRow ( SaveInspectionRowRequestDTO req, boolean isFromInterface ) throws IllegalAccessException, InvocationTargetException, Exception, BeansException {
        if ( isNull(req ) ) {
            throw new IllegalArgumentException( DebugUtility.objToString(req, SaveInspectionRowRequestDTO.class ) );
        }
        SaveInspectionRowRequestDTO response = req;
        List<String> businessUnits = businessUnitService.getBusinessUnitList(req.getBusinessUnit() );
        logger.log(Level.DEBUG, "saveInspectionRow Start. Business Unit=" + req.getBusinessUnit() + " IPSN=" + req.getIpsn() );
        Date currentDBDate = dateUtils.getCurrentUTCDate();

        IpRecord ipRecord = inspectionDAO.getIpRecord(req.getBusinessUnit(), req.getIpsn() );

        if ( ipRecord == null ) {
            logger.debug( "saveInspectionRow, Did not find IP Record." );
            throw new Exception("saveInspectionRow, Did not find IP Record.");
        }

        IpRecord origIpRecord = ipRecord.clone();

        IpType ipType = inspectionDAO.getIpType( ipRecord.getTypeCode(), ipRecord.getTypeRev(), ipRecord.getBusinessUnit() );
        IpSetup ipSetup = inspectionDAO.getIpSetup( ipRecord.getBusinessUnit() );

        boolean isSerializedInspection = ( req.getSerialNumbers() != null && !req.getSerialNumbers().isEmpty() );

        boolean writeWoUpdates = false;
        boolean updateOnlyNcrQtyInOpStep = false;

        if (!StringHelper.isNullorEmpty(req.getEditClosedComment())) {
            long mtsn = memoService.saveMemo("IP", req.getBusinessUnit(), req.getEditClosedComment(), ipRecord.getEditReversalMtsn());
            ipRecord.setEditReversalMtsn(mtsn);
        }

        logger.log(Level.DEBUG, "saveInspectionRow IsCompleting=" + req.isIsCompleting() + " IsSaving=" + req.isIsSaving() );
        if ( req.isIsCompleting() || req.isIsSaving() ) {
            logger.debug( "saveInspectionRow Updating IP Record. IP Revision =>" + ipRecord.getRevision() );

            //Determine which disposition quanties have changed.
            IpInspectionQuantityDelta ipInspectionQuantityDelta = calculateInspectionQuantityDelta(req, ipRecord );

            ipRecord.setBusinessUnit(req.getBusinessUnit() );
            ipRecord.setRevision( ipRecord.getRevision() + 1 );
            ipRecord.setInspStatus(req.getInspStatus() );
            ipRecord.setQtyAccepted(req.getQtyAccepted() );
            ipRecord.setQtyMrb(req.getQtyMrb() );
            //ipRecord.setQtyRejected(req.getQtyRejected() );  //not used at this time. Possibly copy from RI
            ipRecord.setQtyScrap(req.getQtyRejected());
            ipRecord.setWhoModified(req.getWhoModified() );
            ipRecord.setInspBy(req.getInspBy() );
            ipRecord.setDateModified( currentDBDate );
            ipRecord.setAttachmentGrp(req.getInspectorAttachment());
            ipRecord.setDateInsp(req.getDateInsp());
            ipRecord.setCountry(req.getCountry());
            ipRecord.setAdditionalChanges(req.getAdditionalChanges());
            if(req.isRemarksUpdated()){
                ipRecord.setLotResultMtsn(memoService.saveMemo("IP", req.getBusinessUnit(), req.getInspectorRemarks(), ipRecord.getLotResultMtsn()));
            }
            if (req.isIpCompletingFromLinkedNcClosing()) {
                boolean isValidToCompleteIpByLinkedNc = validateIpCompletingWhileClosingLinkedNc(ipRecord, ipType);
                if (!isValidToCompleteIpByLinkedNc) {
                    req.setCompleting(false);
                    req.setSaving(true);
                    updateOnlyNcrQtyInOpStep = true;
                }
            }
            logger.log(Level.DEBUG, "saveInspectionRow setInspStatus IsCompleting=" + req.isIsCompleting() );
            if ( req.isIsCompleting() ) {
                ipRecord.setDateCompleted( currentDBDate );
                ipRecord.setInspStatus( "C" );
                ipRecord.setWhoModified( userInfo.getLoginId() ); //DDD: 1/31/19 was missing
            }

            // if this is completing and fai, then you may need a new ip_first_receipt record
            logger.debug( "saveInspectionRow, FAI, iptype: " + ipRecord.getIptype() + ", firstReceipt: " + ipType.getFirstReceipt() );
            if ( "F".equals( ipRecord.getIptype() ) &&
                    req.isIsCompleting() &&
                    "T".equals( ipType.getFirstReceipt() ) ) {
                // we should be creating fai record?
                FaiDTO fai = new FaiDTO();
                if ( ipRecord.getIpFirstRecptId() != null ) {
                    logger.debug( " ipRecord.getIpFirstRecptId: " + ipRecord.getIpFirstRecptId() );
                    IpFirstReceipt ifr = inspectionDAO.getIpFirstReceipt( ipRecord.getIpFirstRecptId(), null, ipRecord.getBusinessUnit() );
                    copyProperties( ifr, fai );
                }

                logger.debug( "ipRecord.getIpsn: " + ipRecord.getIpsn() );
                if ( StringUtils.isNotEmpty( req.getFaiFaiType() ) &&
                        ipRecord.getIpsn() > 0 ) {
                    fai.setBusinessUnit( ipRecord.getBusinessUnit() );
                    fai.setIpsn( ipRecord.getIpsn() );
                    fai.setPartNumber( ipRecord.getPartNumber() );
                    fai.setPartRevision( ipRecord.getPartRevision() );
                    if ( !"T".equals(ipSetup.getIgnorePartRev() ) ) {
                        fai.setPartRevision( ipRecord.getPartRevision() );
                    }
                    if ( "O".equals(ipType.getFirstArticleKeyRel() ) ) {
                        fai.setOperationCode( ipRecord.getOperationCode() );
                    }
                    //
                    fai.setFaiType( req.getFaiFaiType() );
                    fai.setPartType( req.getFaiPartType() );
                    fai.setFaiComplete( req.getFaiComplete() );
                    fai.setSerialNum( req.getFaiSerialNum());
                    fai.setFaiOrgCode( req.getFaiOrgCode() );
                    fai.setPoNumber( req.getFaiPoNumber() );
                    fai.setReason( req.getFaiReason() );
                    fai.setCompletedBy(req.getInspBy());
                    fai.setDateCompleted(currentDBDate);
                    fai.setFirstDate(currentDBDate);
                    fai.setTypeCode(ipRecord.getTypeCode());
                    fai.setTypeRev(ipRecord.getTypeRev());

                    FaiDTO newFai = saveFirstReceipt( fai );
                    if ( newFai != null && StringUtils.isEmpty( newFai.getMessage() ) ) {
                        ipRecord.setIpFirstRecptId( newFai.getIpFirstRecptId() );
                    } else if ( newFai == null ) {
                        throw new Exception("saveFAI failed.");
                    } else {
                        response.setMessage( newFai.getMessage() );
                        return response;
                    }
                    logger.debug( "ipRecord.getIpFirstRecptId: " + ipRecord.getIpFirstRecptId() );
                }
                // TODO what if we're not coming from call with AS9102?

            }

            inspectionDAO.saveIpRecord( ipRecord );
            logger.debug( "IPRecord saved successfully :" + ipRecord );

            BigDecimal inspectionQtyToAddOrRemove = BigDecimal.ZERO;
            BigDecimal inspectionQtyToScrap = BigDecimal.ZERO;
            BigDecimal acceptedMrbQty = BigDecimal.ZERO;
            BigDecimal ncrQtyToReduce = BigDecimal.ZERO;
            boolean donotExceedWoQty = false;
            if ( isSerializedInspection ) {
                for ( SerialNumberSaveDTO serialNumberSaveDTO : req.getSerialNumbers() ) {
                    //     BigDecimal acceptedQty = new BigDecimal(BigInteger.ZERO);
                    //    BigDecimal tempQtyDifference = (ipRecord.getQtyAccepted().subtract(saveInspectionRowRequestDTO.getQtyAccepted())).abs();
                    //    if(ipRecord.getQtyAccepted().compareTo(saveInspectionRowRequestDTO.getQtyAccepted()) == -1){
                    //        acceptedQty = tempQtyDifference;
                    //    }else if(ipRecord.getQtyAccepted().compareTo(saveInspectionRowRequestDTO.getQtyAccepted()) == 1){
                    //        acceptedQty = BigDecimal.ZERO.subtract(tempQtyDifference);
                    //    }
                    boolean isPassed = ( serialNumberSaveDTO.getMrpStatus().equalsIgnoreCase( "A" ) );
                    if ( serialNumberSaveDTO.getMrpStatus().equalsIgnoreCase( "A" ) || serialNumberSaveDTO.getMrpStatus().equalsIgnoreCase( "S" ) ) {
                        BigDecimal serialQty = !isNull(serialNumberSaveDTO.getQuantity()) ? serialNumberSaveDTO.getQuantity() : BigDecimal.ONE;
                        BigDecimal qty = snProcService.quantityToAddOrRemoveForIp(
                                ipRecord.getWorkOrder(),
                                ipRecord.getOperationCode(),
                                ( ( ipRecord.getStepOrder() != null ) ? ipRecord.getStepOrder() : 0 ),
                                ( ( ipRecord.getStepOrderSub() != null ) ? ipRecord.getStepOrderSub() : 0 ),
                                serialNumberSaveDTO.getSerialNum(),
                                ipRecord.getBusinessUnit(),
                                isPassed );
                        if ( req.getQtyAccepted() == null || !req.getQtyAccepted().equals( BigDecimal.ZERO ) ) {
                            if ( qty.equals( BigDecimal.ONE ) ) {
                                inspectionQtyToAddOrRemove = inspectionQtyToAddOrRemove.add(serialQty);
                            } else if ( qty.equals( ( BigDecimal.ZERO ).subtract( BigDecimal.ONE ) ) ) {
                                inspectionQtyToAddOrRemove = inspectionQtyToAddOrRemove.subtract(serialQty);
                            }
                        }
                        if(!isPassed) { //Don't worry if qty is accepted
                            BigDecimal qtyToScrap = snProcService.quantityToAddOrRemoveAsAcceptedOrScrap(ipRecord.getWorkOrder(),
                                    ipRecord.getOperationCode(),
                                    ( ( ipRecord.getStepOrder() != null ) ? ipRecord.getStepOrder() : 0 ),
                                    ( ( ipRecord.getStepOrderSub() != null ) ? ipRecord.getStepOrderSub() : 0 ),
                                    serialNumberSaveDTO.getSerialNum(),
                                    ipRecord.getBusinessUnit(),
                                    isPassed);
                            if ( qtyToScrap.equals( BigDecimal.ONE ) ) {
                                inspectionQtyToScrap = inspectionQtyToScrap.add(serialQty);
                            } else if ( qtyToScrap.equals( ( BigDecimal.ZERO ).subtract( BigDecimal.ONE ) ) ) {
                                inspectionQtyToScrap = inspectionQtyToScrap.subtract(serialQty);
                            }
                        }
                    }
                }
            } else {
                boolean isPassed = ( req.getQtyAccepted() != null && req.getQtyAccepted().compareTo( BigDecimal.ZERO ) > 0 );
                inspectionQtyToAddOrRemove = snProcService.quantityToAddOrRemoveForNonSerializedIp(
                        ipRecord.getWorkOrder(),
                        ipRecord.getOperationCode(),
                        ( ( ipRecord.getStepOrder() != null ) ? ipRecord.getStepOrder() : 0 ),
                        ( ( ipRecord.getStepOrderSub() != null ) ? ipRecord.getStepOrderSub() : 0 ),
                        ipRecord.getBusinessUnit(),
                        isPassed,
                        ipRecord.getReinspect());
                //TODO: Handle scrap qty for non serialized work order
                if ( req.getQtyAccepted() == null || !req.getQtyAccepted().equals( BigDecimal.ZERO ) ) {
                    if ( inspectionQtyToAddOrRemove.equals( BigDecimal.ONE ) ) {
                        inspectionQtyToAddOrRemove = req.getQtyAccepted();
                    } else if ( inspectionQtyToAddOrRemove.equals( BigDecimal.ZERO ) ) {
                        inspectionQtyToAddOrRemove = BigDecimal.ZERO;
                    } else if ( inspectionQtyToAddOrRemove.equals( ( BigDecimal.ZERO ).subtract( BigDecimal.ONE ) ) ) {
//                         This block is not reachable. If accepted qty is greater than zero then inspectionQtyToAddOrRemove will not be -1,
//                         and if accepted qty is zero then execution will not reach this block
//                        inspectionQtyToAddOrRemove = BigDecimal.ZERO.subtract(req.getQtyAccepted() );
                        inspectionQtyToAddOrRemove = BigDecimal.ZERO;
                    }
                }
                if(req.getQtyRejected() != null) {
                    inspectionQtyToScrap = req.getQtyRejected();
                }
                donotExceedWoQty = true;
            }

            AcceptedMrbAndWriteWoDTO acceptedMrbAndWriteWo =  determineAcceptedMRBQuantity(isSerializedInspection, ipType, req, acceptedMrbQty, writeWoUpdates);
            writeWoUpdates = acceptedMrbAndWriteWo.getWriteWoUpdates();
            acceptedMrbQty = acceptedMrbAndWriteWo.getAcceptedMrbQuantity();

            ncrQtyToReduce = ipInspectionQuantityDelta.getQtyMrbChange().multiply(BigDecimal.valueOf(-1));
            ncrQtyToReduce = (ncrQtyToReduce.compareTo(BigDecimal.ZERO) < 0) ? BigDecimal.ZERO : ncrQtyToReduce;
            if (updateOnlyNcrQtyInOpStep) {
                inspectionQtyToAddOrRemove = BigDecimal.ZERO;
                inspectionQtyToScrap = BigDecimal.ZERO;
                acceptedMrbQty = BigDecimal.ZERO;
                writeWoUpdates = true;
            }

            BigDecimal scrapSerialCount = BigDecimal.ZERO;
            if(isSerializedInspection) {
                IPWorkOrderSerialListRequestDTO serialListRequestDTO = new IPWorkOrderSerialListRequestDTO();
                serialListRequestDTO.setWorkOrder(ipRecord.getWorkOrder());
                serialListRequestDTO.setBusinessUnit(userInfo.getBusinessUnit());
                serialListRequestDTO.setPartNumber(ipRecord.getPartNumber());
                serialListRequestDTO.setOperationCode(ipRecord.getOperationCode());
                serialListRequestDTO.setStepOrder(ipRecord.getStepOrder());
                serialListRequestDTO.setStepOrderSub(ipRecord.getStepOrderSub());
                serialListRequestDTO.setReinspect(ipRecord.getReinspect());
                serialListRequestDTO.setIsFromSFE(req.isFromSFE());
                SerialMapDTO serialMapDTO = getWorkOrderSerialList(serialListRequestDTO);
                if(!isNull(serialMapDTO) && !serialMapDTO.getSerialList().isEmpty()) {
                    for (Map.Entry<String, Boolean> entry : serialMapDTO.getSerialList().entrySet()) {
                        if (entry.getValue()) {
                            scrapSerialCount = scrapSerialCount.add(BigDecimal.ONE);
                        }
                    }
                }
            }

            if ( writeWoUpdates && (!inspectionQtyToAddOrRemove.equals( BigDecimal.ZERO ) || !inspectionQtyToScrap.equals( BigDecimal.ZERO )
                    || !acceptedMrbQty.equals(BigDecimal.ZERO) || !ncrQtyToReduce.equals(BigDecimal.ZERO))) {
                String wocvMsg = inspectionUtilService.updateWOAndWOOperationStepRecords(ipRecord.getWorkOrder(),
                        ipRecord.getBusinessUnit(),
                        ( ( req.getMasterBusinessUnit() != null ) ? req.getMasterBusinessUnit() : "" ),
                        ipRecord.getOperationCode(),
                        ( ( ipRecord.getStepOrder() != null ) ? Math.toIntExact( ipRecord.getStepOrder() ) : 0 ),
                        ( ( ipRecord.getStepOrderSub() != null ) ? Math.toIntExact( ipRecord.getStepOrderSub() ) : 0 ),
                        ( ( !( "T".equals( ipRecord.getReinspect() ) ) ) && ( ipRecord.getQtyAccepted() != null || acceptedMrbQty != null ) ),
                        inspectionQtyToAddOrRemove,
                        inspectionQtyToScrap,
                        req.getWhoModified(),
                        currentDBDate,
                        acceptedMrbQty,
                        ncrQtyToReduce,
                        donotExceedWoQty,
                        isFromInterface,
                        scrapSerialCount); //In Proficy's case, we are sending accepted quantity alone
                response.setWoCloseVerificationMsg(wocvMsg);
                // Reverting the state of IP - if WOCV fails for an SFE Inspection Step
                boolean isFromSFE = true;
                if ( req.isIsCompleting() && !isNullorEmpty(wocvMsg) && isFromSFE) {
                    origIpRecord.setRevision(ipRecord.getRevision() + 1L);
                    origIpRecord.setDateCompleted( null );
                    origIpRecord.setInspStatus( "S" );
                    origIpRecord.setWhoModified( "system");
                    origIpRecord.setDateModified( currentDBDate );
                    inspectionDAO.saveIpRecord( origIpRecord );
                    response.setInspStatus(origIpRecord.getInspStatus());
                    return response;

                } else {
                    //check current operation status
                    if (!isNullorEmpty(ipRecord.getWorkOrder())
                            && !isNullorEmpty(ipRecord.getBusinessUnit())
                            && !isNullorEmpty(ipRecord.getOperationCode())
                            && ipRecord.getStepOrder() != null && ipRecord.getStepOrder() != 0
                            && ipRecord.getStepOrderSub() != null && ipRecord.getStepOrderSub() != 0) {
                        List<GWorkOrderOperationSteps> gWorkOrderOperationStepsList = workOrderDAO.getOrderedGWorkOrderOperationSteps(ipRecord.getWorkOrder(),
                                null, null, null, ipRecord.getBusinessUnit(), req.getMasterBusinessUnit());

                        GWorkOrderOperationSteps gWorkOrderOperationSteps = gWorkOrderOperationStepsList.stream().filter(item ->
                                        item.getOperationCode().equals(ipRecord.getOperationCode()) &&
                                        item.getStepOrder() == ipRecord.getStepOrder() &&
                                        item.getStepOrderSub() == ipRecord.getStepOrderSub())
                                .findFirst().orElse(null);
                        if(gWorkOrderOperationSteps != null && !isNullorEmpty(gWorkOrderOperationSteps.getOperationStatus()) && "C".equals(gWorkOrderOperationSteps.getOperationStatus())) {
                            response.setOperationStepComplete(true);
                        }
                        if (req.isFromSFE() && req.isCompleting()) {
                            boolean allOpStepsCompleted = inspectionUtilService.isAllOpStepsAreCompletedForWO(gWorkOrderOperationStepsList);
                            response.setAllOpStepsCompleted(allOpStepsCompleted);
                        }
                    }

                }
            }
            if("C".equals(ipRecord.getInspStatus())) {
                nonconformanceService.processIPRecordTraceableConfigurationUpdate(ipRecord);
            }

            logger.log( Level.DEBUG, "saveInspectionRow UpdateIpTransact" );
            List<String> buList = new ArrayList<String>();
            buList.add(ipRecord.getBusinessUnit());
            List<IpTransact> oldIpTransactList = inspectionDAO.getIpTransactionData(buList, ipRecord.getIpsn());
            updateIPTransactDuringSave(ipRecord, isSerializedInspection, req, currentDBDate, ipType, isFromInterface);
            logger.log(Level.DEBUG, "saveInspectionRow prepSaveGHostTrans IsCompleting=" + req.isIsCompleting() );
            logger.log(Level.DEBUG, "saveInspectionRow gBusinessUnit BusinessUnit=" + req.getBusinessUnit() );
            GBusinessUnit gBusinessUnit = businessUnitDAO.getGBusinessUnit(req.getBusinessUnit() );
            if ( req.isIsCompleting() ) {
                logger.log( Level.DEBUG, "saveInspectionRow gBusinessUnit ActivateOutboundIpInspect=" + gBusinessUnit.getActivateOutboundIpInspect() + " getIpCreateOutboundOnComplete=" + gBusinessUnit.getIpCreateOutboundOnComplete() );
                if ( "T".equals( gBusinessUnit.getActivateOutboundIpInspect() ) && ( "T".equals( gBusinessUnit.getIpCreateOutboundOnComplete() ) ) ) {
                    saveGHostTransData(req, ipRecord, oldIpTransactList, origIpRecord);
                }
                //Call ToolUsage service to record tool usage on this completed Inspection.
                RecordToolUsageRequestDTO reqtool = new RecordToolUsageRequestDTO();
                reqtool.setModuleSn(req.getIpsn() );
                reqtool.setWhoModified(req.getLoginId() );
                reqtool.setBusinessUnit(req.getBusinessUnit() );
                reqtool.setMasterBusinessUnit(req.getMasterBusinessUnit() );
                reqtool.setWorkOrder( ipRecord.getWorkOrder() );
                reqtool.setPartNumber( ipRecord.getPartNumber() );
                reqtool.setOperation( ipRecord.getOperationCode() );
                reqtool.setFactoryCode( ipRecord.getFactoryCode() );
                reqtool.setLocationCode( ipRecord.getLocation() );
                reqtool.setWorkCenter( ipRecord.getWorkCenter() );
                reqtool.setProgramCode( ipRecord.getProgramCode() );
                reqtool.setProject( ipRecord.getProject() );
                reqtool.setStepOrder( ipRecord.getStepOrder() );
                reqtool.setStepOrderSub( ipRecord.getStepOrderSub() );
                GProject contract = projectDAO.getContractByProject( ipRecord.getProject(), businessUnits );
                if ( !isNull( contract ) ) {
                    reqtool.setContract( contract.getContract() );
                }
                AcIdsBum acIdsBum = businessUnitDAO.getAcIdsBum(req.getLoginId(), req.getBusinessUnit() );
                if ( !isNull( acIdsBum ) ) {
                    reqtool.setDeptNumber( acIdsBum.getDeptNum() );
                }
                toolUsageService.updateToolUsageIP( reqtool );
            } else {  //Save inspection but not completing it.
                logger.log( Level.DEBUG, "saveInspectionRow gBusinessUnit ActivateOutboundIpInspect=" + gBusinessUnit.getActivateOutboundIpInspect() + " getIpCreateOutboundOnUpdate=" + gBusinessUnit.getIpCreateOutboundOnUpdate() );
                if ( "T".equals( gBusinessUnit.getActivateOutboundIpInspect() ) && ( "T".equals( gBusinessUnit.getIpCreateOutboundOnUpdate() ) )
                        && ( ipInspectionQuantityDelta.getQtyAcceptedChange().compareTo( BigDecimal.ZERO ) != 0
                        || ipInspectionQuantityDelta.getQtyMrbChange().compareTo( BigDecimal.ZERO ) != 0
                        || ipInspectionQuantityDelta.getQtyRejectedChange().compareTo( BigDecimal.ZERO ) != 0 ) ) {
                    //Only create G_HOST_TRANS record if a dispostion has changed.
                    saveGHostTransData(req, ipRecord, oldIpTransactList, origIpRecord);
                }
            }
        }

        if ( req.isIsCriteriaRowSaving() ) {
            List<Long> milStdCritieriaPKList = new ArrayList();
            List<MilStdCriteriaDTO> milStdCriteriaList = new ArrayList();
            List<String> failedCritList = new ArrayList();
            for ( InspectionSaveCritDTO inspectionSaveCritDTO : req.getIpCrit() ) {
                Boolean preExistingFailure = false;
                IpResult ipResult = new IpResult();
                if ( !inspectionSaveCritDTO.isIsNewCriteriaRow() ) {
                    ipResult = inspectionDAO.getIpResultByPk(inspectionSaveCritDTO.getPk());
                    preExistingFailure = ipResult.getFailQty() != null && ipResult.getFailQty().compareTo(BigDecimal.ZERO) > 0;
                }

                if ( inspectionSaveCritDTO.isIsTextRevised() && !inspectionSaveCritDTO.isIsBlankInstRevised() ) {
                    long resultMtsn = memoService.saveMemo("IP", req.getBusinessUnit(), inspectionSaveCritDTO.getResult(), inspectionSaveCritDTO.getResultMtsn() );
                    inspectionSaveCritDTO.setResultMtsn( resultMtsn );
                } else {
                    if ( inspectionSaveCritDTO.isIsBlankInstRevised() ) {
                        long blankInstMtsn = memoService.saveMemo("IP", req.getBusinessUnit(), inspectionSaveCritDTO.getBlankInstructions(), inspectionSaveCritDTO.getBlankInstructionsMTSN() );
                        inspectionSaveCritDTO.setBlankInstructionsMTSN( blankInstMtsn );
                    } else {
                        inspectionSaveCritDTO.setResultMtsn( ipResult.getResultMtsn() == null ? 0 : ipResult.getResultMtsn() );  //View does not keep an updated copy of the resultMtsn value.  So overrwite the value from the view.
                    }
                }

                BeanUtils.copyProperties( ipResult, inspectionSaveCritDTO );

                if ( inspectionSaveCritDTO.isIsNewCriteriaRow() ) {
                    ipResult.setRevisionDate( null );
                    ipResult.setSampleSize( BigDecimal.ZERO );
                    ipResult.setRevision( 0L );
                    ipResult.setAql( BigDecimal.ZERO );
                    ipResult.setPlanCode( null );
                    ipResult.setRejectQty( BigDecimal.ZERO );
                    ipResult.setPercentQty( 0L );
                    ipResult.setFaiComplete( "F" );
                    ipResult.setCp( BigDecimal.ZERO );
                    ipResult.setCpk( BigDecimal.ZERO );
                    ipResult.setMean( BigDecimal.ZERO );
                    ipResult.setStddev( BigDecimal.ZERO );
                } else {
                    ipResult.setRevisionDate( currentDBDate );
                }

                if (inspectionSaveCritDTO.isNewBlankCriteria()) {
                    List<IpNumResult> ipNumResultList = inspectionDAO.getIpNumResultByIPSN(req.getIpsn(), req.getBusinessUnit());
                    long critSn = 0;
                    for (IpNumResult ipNumResult1 : ipNumResultList) {
                        if (ipNumResult1.getCritSn() <= critSn) {
                            critSn = ipNumResult1.getCritSn() - 1;
                        }
                    }
                    inspectionSaveCritDTO.setCritSN(critSn);
                }

                ipResult.setBlankInstMtsn( inspectionSaveCritDTO.getBlankInstructionsMTSN() == null ? 0 : inspectionSaveCritDTO.getBlankInstructionsMTSN() );
                ipResult.setCritSn( inspectionSaveCritDTO.getCritSN() );
                ipResult.setIpsn(req.getIpsn() );
                ipResult.setBusinessUnit(req.getBusinessUnit() );
                ipResult.setRevision( ipResult.getRevision() + 1L );
                ipResult.setIntCritType( "N" );
                ipResult.setLoginId(req.getWhoModified() );
                ipResult.setRevisionDate( currentDBDate );
                inspectionSaveCritDTO.setInternalCritType( ipResult.getIntCritType() );
                if ("1916".equals(ipResult.getPlanCode()) && "V".equals(inspectionSaveCritDTO.getMeasurementType())) {
                    if (ipResult.getFailQty().compareTo(BigDecimal.ZERO) > 0) {
                        if (!(failedCritList.size() > 0 && failedCritList.contains(ipResult.getCritCode()))) {
                            failedCritList.add(ipResult.getCritCode());
                        }
                        ipResult.setCritIs100PctRequired("T");
                    } else {
                        ipResult.setCritIs100PctRequired("F");
                    }
                }
                inspectionDAO.saveIpResult( ipResult );
                insertRecordOnDmWhere(ipRecord, ipResult.getCritCode(), ipResult.getInstAttachmentGrp());
                copyProperties(ipResult, inspectionSaveCritDTO);
                inspectionSaveCritDTO.setPk(ipResult.getIpResultPk());

                if ("1916".equals(ipResult.getPlanCode()) && "V".equals(inspectionSaveCritDTO.getMeasurementType())) {
                    BigDecimal passFailTotal = ipResult.getPassQty().add(ipResult.getFailQty());
                    if (ipResult.getSampleSize().compareTo(passFailTotal) <= 0 &&
                            !(milStdCritieriaPKList.size() > 0 && milStdCritieriaPKList.contains(ipResult.getIpResultPk()))) {
                        milStdCritieriaPKList.add(ipResult.getIpResultPk());
                        MilStdCriteriaDTO milStdCriteria = new MilStdCriteriaDTO();
                        milStdCriteria.setCriteriaPk(ipResult.getIpResultPk());
                        milStdCriteria.setSpecMax(inspectionSaveCritDTO.getSpecMax());
                        milStdCriteria.setSpecMin(inspectionSaveCritDTO.getSpecMin());
                        milStdCriteria.setToleranceType(inspectionSaveCritDTO.getToleranceType());
                        milStdCriteria.setPreExistingFailure(preExistingFailure);
                        milStdCriteriaList.add(milStdCriteria);
                    }
                }

                if(!userInfo.isSamlUser()  &&  inspectionSaveCritDTO.isHasBeenOverridden()) {
                    long overrideMtsn = memosDAO.updateMemo("IP", inspectionSaveCritDTO.getOverrideComments(), req.getBusinessUnit(), 0);
                    GSkillLevelOverride skillOverride = new GSkillLevelOverride("IP_RESULT", ipResult.getIpResultPk(), ipResult.getRevision(), overrideMtsn, inspectionSaveCritDTO.getOverrideAttachmentGrp(), inspectionSaveCritDTO.getWhoApprovedOverride(), req.getWhoModified(), currentDBDate, ipResult.getBusinessUnit());
                    inspectionDAO.saveObject(skillOverride);
                }

                if (inspectionSaveCritDTO.isNewBlankCriteria()) {
                    IpNumResult ipNumResult = new IpNumResult();
                    copyProperties(inspectionSaveCritDTO, ipNumResult);

                    ipNumResult.setNumResultSn(0);
                    ipNumResult.setCritSn(inspectionSaveCritDTO.getCritSN());
                    ipNumResult.setDisplayNumber(inspectionSaveCritDTO.getRowOrder());
                    ipNumResult.setIpsn(req.getIpsn());
                    ipNumResult.setSerialNum(inspectionSaveCritDTO.getSerialNumber());
                    ipNumResult.setRStatus("A");
                    ipNumResult.setMeasurementType("A");
                    inspectionDAO.saveIpNumResult(ipNumResult);
                    copyProperties(ipNumResult, inspectionSaveCritDTO);
                    inspectionSaveCritDTO.setNewBlankCriteria(false);
                } else if ( inspectionSaveCritDTO.isIsSuppressedCriteriaClearing() ) {  //JPC 5/3/16 ID#32409 clear all measurement rows for this suppressed criteria
                    List<IpNumResult> ipNumResultList = inspectionDAO.getIpNumResultByCrit( ipResult.getIpsn(), ipResult.getBusinessUnit(), ipResult.getCritCode(), ipResult.getCritSn(), ipResult.getCritType() );
                    for ( IpNumResult ipr : ipNumResultList ) {
                        //JPC 4/12/17 34601 Do not clear serials or piece.  This breaks 32414
//                        ipr.setSerialNum(inspectionSaveCritDTO.getSerialNumber());
//                        ipr.setPiece(inspectionSaveCritDTO.getPiece());
                        ipr.setAttribute( inspectionSaveCritDTO.getAttribute() );
                        ipr.setMeasure( inspectionSaveCritDTO.getMeasure() );
                        ipr.setDataCollection( inspectionSaveCritDTO.getDataCollection() );
                        ipr.setDateCapture( inspectionSaveCritDTO.getDateCapture() );
                        ipr.setWhoModified(req.getWhoModified() );
                        ipr.setDateModified( currentDBDate );
                        inspectionDAO.saveIpNumResult( ipr );
                    }
                } else {
                    IpNumResult ipNumResult;
                    if ( inspectionSaveCritDTO.isIsNewMeasurement() ) {
                        ipNumResult = new IpNumResult();
                    } else {
                        ipNumResult = inspectionDAO.getIpNumResult( inspectionSaveCritDTO.getNumResultSn(), inspectionSaveCritDTO.getBusinessUnit() );
                        if ( ipNumResult == null ) {
                            ipNumResult = new IpNumResult();
                        }
                    }
                    //todo: if serials, attribute, measure, piece change then:
                    ipNumResult.setDateModified( currentDBDate );
                    //Using spring framework's bean util instead of apache. Do not need to ignore null property from source to destination.
                    org.springframework.beans.BeanUtils.copyProperties( inspectionSaveCritDTO, ipNumResult );
                    if ( inspectionSaveCritDTO.isIsNewMeasurement() ) {
                        ipNumResult.setNumResultSn( 0 );
                        ipNumResult.setCritSn( inspectionSaveCritDTO.getCritSN() );
                        ipNumResult.setDisplayNumber( inspectionSaveCritDTO.getRowOrder() );
                        ipNumResult.setIpsn(req.getIpsn() );
                    }
                    ipNumResult.setSerialNum( inspectionSaveCritDTO.getSerialNumber() );
                    ipNumResult.setRStatus( "A" );
                    ipNumResult.setWhoModified(req.getWhoModified() );
                    ipNumResult.setDateModified( currentDBDate );
                    inspectionDAO.saveIpNumResult( ipNumResult );
                    copyProperties(ipNumResult, inspectionSaveCritDTO);
                }
                //updateRelation current operation
                if ( !isNull(req.isIsUpdatingOperation() ) || req.isIsUpdatingOperation() == true ) {
                    ipRecord.setCurrentOperation( inspectionSaveCritDTO.getCritCode() );
                    ipRecord.setCurrentOperDesc( inspectionSaveCritDTO.getCritDesc() );
                    inspectionDAO.saveIpRecord( ipRecord );
                }
            }

            //calculate MilStd 1916 variables
            if (milStdCriteriaList.size() > 0) {
                List<String> criterionFailedCritList = new ArrayList();
                List<String> passedCritList = new ArrayList();

                for (MilStdCriteriaDTO criteriaDTO : milStdCriteriaList) {
                    IpResult milStdIpResult = inspectionDAO.getIpResultByPk(criteriaDTO.getCriteriaPk());
                    List<IpNumResult> milStdNumResultList = inspectionDAO.getIpNumResultByCrit( milStdIpResult.getIpsn(), milStdIpResult.getBusinessUnit(), milStdIpResult.getCritCode(), milStdIpResult.getCritSn(), milStdIpResult.getCritType() );
                    int numMeasurements = 0;
                    BigDecimal sumMeasures = BigDecimal.ZERO;
                    for ( IpNumResult inr : milStdNumResultList ) {
                        if (inr.getMeasure() != null) {
                            numMeasurements++;
                            sumMeasures = sumMeasures.add(inr.getMeasure());
                        }
                    }
                    BigDecimal fXBar = sumMeasures.divide(new BigDecimal(numMeasurements),6, RoundingMode.HALF_UP);
                    BigDecimal sumSquares = BigDecimal.ZERO;
                    for ( IpNumResult inr : milStdNumResultList ) {
                        if (inr.getMeasure() != null) {
                            sumSquares = sumSquares.add(inr.getMeasure().subtract(fXBar).multiply(inr.getMeasure().subtract(fXBar)));
                        }
                    }
                    int numVarianceMeasurements = numMeasurements;
                    if (numVarianceMeasurements > 1) {
                        numVarianceMeasurements--;
                    }
                    BigDecimal stdDev = SpcService.bigSqrt(sumSquares.divide(new BigDecimal(numVarianceMeasurements),6, RoundingMode.HALF_UP)).setScale(6, RoundingMode.HALF_UP);;
                    BigDecimal sampleMean = sumMeasures.divide(milStdIpResult.getSampleSize(),6, RoundingMode.HALF_UP);
                    BigDecimal specMin = criteriaDTO.getSpecMin();
                    BigDecimal specMax = criteriaDTO.getSpecMax();
                    BigDecimal kQualityIndex = BigDecimal.ZERO;
                    BigDecimal fValue = BigDecimal.ZERO;
                    Boolean fValueFailed = false;
                    Boolean kQualityFailed = false;

                    if (stdDev.compareTo(BigDecimal.ZERO) > 0) {
                        String toleranceType = criteriaDTO.getToleranceType();
                        BigDecimal minQualityIndex = BigDecimal.ZERO;
                        if (specMin != null) {
                            minQualityIndex = sampleMean.subtract(specMin).divide(stdDev, 6, RoundingMode.HALF_UP);
                        }
                        BigDecimal maxQualityIndex = BigDecimal.ZERO;
                        if (specMax != null) {
                            maxQualityIndex = specMax.subtract(sampleMean).divide(stdDev, 6, RoundingMode.HALF_UP);
                        }
                        switch ( toleranceType ) {
                            case "N":
                                kQualityIndex = minQualityIndex;
                                kQualityFailed = !isNull(milStdIpResult.getkCriterion()) && milStdIpResult.getkCriterion().compareTo(kQualityIndex) > 0;
                                break;
                            case "X":
                                kQualityIndex = maxQualityIndex;
                                kQualityFailed = !isNull(milStdIpResult.getkCriterion()) && milStdIpResult.getkCriterion().compareTo(kQualityIndex) > 0;
                                break;
                            case "M":
                            case "B":
                            case "U":
                                kQualityIndex = minQualityIndex.min(maxQualityIndex);
                                fValue = stdDev.divide(specMax.subtract(specMin),6, RoundingMode.HALF_UP);
                                fValueFailed = (!isNull(milStdIpResult.getfCriterion()) && milStdIpResult.getfCriterion().compareTo(fValue) < 0);
                                kQualityFailed = (!isNull(milStdIpResult.getkCriterion()) && milStdIpResult.getkCriterion().compareTo(kQualityIndex) > 0);
                                break;
                            default:
                                break;
                        }
                    }
                    milStdIpResult.setStddev(stdDev);
                    milStdIpResult.setkQualityIndex(kQualityIndex.compareTo(BigDecimal.ZERO) > 0 ? kQualityIndex : BigDecimal.ZERO);
                    milStdIpResult.setfValue(fValue.compareTo(BigDecimal.ZERO) > 0 ? fValue : BigDecimal.ZERO);
                    Boolean fullInspReq = milStdIpResult.getFailQty().compareTo(BigDecimal.ZERO) > 0 || kQualityFailed || fValueFailed;
                    milStdIpResult.setCritIs100PctRequired(fullInspReq ? "T" : "F");
                    inspectionDAO.saveIpResult( milStdIpResult );

                    if (kQualityFailed || fValueFailed) {
                        criterionFailedCritList.add(milStdIpResult.getCritCode());
                    }

                    if (milStdIpResult.getFailQty().compareTo(BigDecimal.ZERO) > 0  && !(failedCritList.size() > 0 && failedCritList.contains(milStdIpResult.getCritCode()))) {
                        failedCritList.add(milStdIpResult.getCritCode());
                    }

                    if (!fullInspReq && criteriaDTO.getPreExistingFailure()) {
                        passedCritList.add(milStdIpResult.getCritCode());
                    }

                    for ( InspectionSaveCritDTO inspectionSaveCritDTO : req.getIpCrit() ) {
                        if (inspectionSaveCritDTO.getPk() == criteriaDTO.getCriteriaPk()) {
                            copyProperties(milStdIpResult, inspectionSaveCritDTO);
                        }
                    }
                }
                if (criterionFailedCritList.size() > 0) {
                    req.setCriterionFailedCritList(criterionFailedCritList);
                }
                if (passedCritList.size() > 0) {
                    req.setPassedCritList(passedCritList);
                }
            }

            if (failedCritList.size() > 0) {
                req.setFailedCritList(failedCritList);
            }

            // rjw: WR-II-35481-0100.01 > not sure how we're getting to this state
            //  where you can edit Results without it being started but it's
            //  happening. This should be reviewed for value once the kinks are
            //  worked out of IP
            if ( "W".equals( ipRecord.getInspStatus() ) ) {
                ipRecord.setRevision( ipRecord.getRevision() + 1 );
                ipRecord.setInspStatus( "S" );
                ipRecord.setWhoModified(req.getWhoModified() );
                ipRecord.setDateModified( currentDBDate );
                ipRecord.setStartedBy(req.getLoginId() );
                ipRecord.setDateInsp( dateUtils.getCurrentUTCDate() );
                inspectionDAO.saveIpRecord( ipRecord );
            }
        }

        if ( req.isIsCompleting() || req.isIsSaving() ) {
            logger.debug( "saveInspectionRow Attempting to release the record lock in IP" );
            RecordLockingResponseDTO recordUnlockDTO = recordLockingService.unLockRecord(req.getIpsn(), "IP", req.getWhoModified(), req.getBusinessUnit() );
            if ( !recordUnlockDTO.isSuccess() ) {
                req.setMessage( recordUnlockDTO.getMessage() );
                req.setMessageType( EnumTypes.MESSAGE_TYPE.INFO );
            }
        }
        logger.debug( "saveInspectionRow End." );
        return response;
    }

    private AcceptedMrbAndWriteWoDTO determineAcceptedMRBQuantity(boolean isSerializedInspection, IpType ipType,
                                              SaveInspectionRowRequestDTO req, BigDecimal acceptedMrbQty, boolean writeWoUpdates) {
        AcceptedMrbAndWriteWoDTO acceptedMrbAndWriteWo = new AcceptedMrbAndWriteWoDTO();

        if ( isSerializedInspection ) {
            for ( SerialNumberSaveDTO serialNumberSaveDTO : req.getSerialNumbers() ) {
                boolean isCurrentRecordMrbAccepted = "N".equals( serialNumberSaveDTO.getMrpStatus()) && "F".equals(ipType.getPrvntCmpltOnNcr());
                if ( req.isIsCompleting() && "T".equals( ipType.getCreateSnTransRecord() )
                        && ((!"N".equals( serialNumberSaveDTO.getMrpStatus())) || isCurrentRecordMrbAccepted ) ) {
                    if(isCurrentRecordMrbAccepted) {
                        acceptedMrbQty = acceptedMrbQty.add(BigDecimal.ONE);
                    }
                    writeWoUpdates = true;
                }
            }
        } else {
            if ( req.isIsCompleting() && "T".equals( ipType.getCreateWorkorderTransRecord() ) ) {
                writeWoUpdates = true;
            }
        }
        acceptedMrbAndWriteWo.setAcceptedMrbQuantity(acceptedMrbQty);
        acceptedMrbAndWriteWo.setWriteWoUpdates(writeWoUpdates);
        return acceptedMrbAndWriteWo;
    }

    private void updateIPTransactDuringSave(IpRecord ipRecord, boolean isSerializedInspection,
                                            SaveInspectionRowRequestDTO req, Date currentDBDate, IpType ipType,
                                            boolean isFromInterface) throws Exception {
        if ( isSerializedInspection ) {
            for ( SerialNumberSaveDTO serialNumberSaveDTO : req.getSerialNumbers() ) {
                IpTransact ipTransact = transactionDAO.getIpTransact(req.getBusinessUnit(), serialNumberSaveDTO.getIpTransactSn() );
                if ( ipTransact == null ) {
                    ipTransact = new IpTransact();
                    BeanUtils.copyProperties( ipTransact, ipRecord );
                }
                String[] propertiesToIgnore = PropertyHelper.getNullPropertyNames(serialNumberSaveDTO);
                propertiesToIgnore =  (String[]) ArrayUtils.addAll(PropertyHelper.getNullPropertyNames(serialNumberSaveDTO), new String[]{"mrpStatus", "ipTransactPk"});
                copyProperties(serialNumberSaveDTO, ipTransact, propertiesToIgnore);
                ipTransact.setDateTransact( currentDBDate );

                ipTransact.setHeatCode( serialNumberSaveDTO.getHeatCode() );
                ipTransact.setDateCode( serialNumberSaveDTO.getDateCode() );
                ipTransact.setLotCode( serialNumberSaveDTO.getLotCode() );
                ipTransact.setWhoResp(req.getInspBy() );
                ipTransact.setStoredUid(serialNumberSaveDTO.getStoredUid());
                ipTransact.setRawUid(serialNumberSaveDTO.getRawUid());
                ipTransact.setConcatenatedUid(serialNumberSaveDTO.getConcatenatedUid());
                ipTransact.setUidConfirmed( !isNullorEmpty(serialNumberSaveDTO.getUidConfirmed()) ? serialNumberSaveDTO.getUidConfirmed() : "F");
                ipTransact.setWhoConfirmed(serialNumberSaveDTO.getWhoConfirmed());
                ipTransact.setDateConfirmed(serialNumberSaveDTO.getDateConfirmed());
                //mwi 4/26/2016 #32380 - added check to see if the MRP Status is N.  If it is, we will write the
                //SnTrans record when the NC is completed.
                // WR-II-35481-0098.02 - only create if ipType param enabled
                boolean isCurrentRecordMrbAccepted = "N".equals( serialNumberSaveDTO.getMrpStatus()) && "F".equals(ipType.getPrvntCmpltOnNcr());
                if ( req.isIsCompleting() && "T".equals( ipType.getCreateSnTransRecord() )
                        && ((!"N".equals( serialNumberSaveDTO.getMrpStatus())) || isCurrentRecordMrbAccepted ) ) {
                    logger.log( Level.DEBUG, "saveInspectionRow WriteSnTestInspectRecord" );
                    writeSnTestInspectRecord( ipRecord, ipTransact, isCurrentRecordMrbAccepted, isFromInterface);

                    //writeWoUpdates = true;
                }
                ipTransact.setMrpStatus( serialNumberSaveDTO.getMrpStatus() );
                transactionDAO.saveIpTransact( ipTransact );
            }
        } else {
            // WR-II-35481-0099.1
            if ( req.isIsCompleting() && "T".equals( ipType.getCreateWorkorderTransRecord() ) ) {
                IpTransact ipTransact = transactionDAO.getIpTransactByIpsn(req.getBusinessUnit(), req.getIpsn() );
                if ( ipTransact == null ) {
                    ipTransact = new IpTransact();
                    BeanUtils.copyProperties( ipTransact, ipRecord );
                }

                ipTransact.setDateTransact( currentDBDate );
                ipTransact.setMrpStatus( "A" );
                ipTransact.setWhoResp(req.getInspBy() );
                ipTransact.setUidConfirmed( "F" );
                ipTransact.setQuantity( ipRecord.getLotQty() );
                //should be writing sn record not ip transact record -- piggy backing off serialized write sn record.
                writeSnTestInspectRecord( ipRecord, ipTransact );
                //transactionDAO.saveIpTransact( ipTransact );
                //writeWoUpdates = true;
            }
        }
    }
    @Transactional
    public IpCriteriaListResponseDTO modifyBlankIpCriteria(IpBlankCritRequestDTO req) throws Exception {
        IpCriteriaListResponseDTO response = new IpCriteriaListResponseDTO();
        InspectionSaveCritDTO inspectionSaveCritDTO = req.getInspectionSaveCritDTO();
        Session session = sessionFactory.getCurrentSession();
        IpResult ipResult = inspectionDAO.getIpResultByPk(session, inspectionSaveCritDTO.getPk());
        IpRecord ipRecord = inspectionDAO.getIpRecord(ipResult.getBusinessUnit(), ipResult.getIpsn());
        if(ipResult == null || !"X".equals(ipResult.getCritType())) {
            response.setMessage("NOT_BLANK_CRITERIA");
            return response;
        }

        boolean update = false;
        if(StringUtils.isNotEmpty(req.getBlankCritDesc())) {
            ipResult.setBlankCritDesc(req.getBlankCritDesc());
            update = true;
        }

        if(req.isBlankInstChanged()) {
            long existMtsn = (ipResult.getBlankInstMtsn() != null ? ipResult.getBlankInstMtsn() : 0);
            long mtsn = memosDAO.updateMemo(session, "IP", req.getBlankInstText(), req.getBusinessUnit(), existMtsn);
            ipResult.setBlankInstMtsn(mtsn);
            update = true;
        }

        if(req.getInstAttachmentGrp() != ipResult.getInstAttachmentGrp()) {
            ipResult.setInstAttachmentGrp(req.getInstAttachmentGrp());
            update = true;
        }

        if(update) {
            ipResult.setRevision(ipResult.getRevision() + 1);
            ipResult.setLoginId(userInfo.getLoginId());
            Date now = utilDAO.getCurrentUTCDate();
            ipResult.setRevisionDate(now);
            inspectionDAO.saveIpResult(session, ipResult);
        }
        copyProperties(ipResult, inspectionSaveCritDTO);
        inspectionSaveCritDTO.setCritDesc(inspectionSaveCritDTO.getBlankCritDesc());
        inspectionSaveCritDTO.setBlankInstructionsMTSN(ipResult.getBlankInstMtsn());
        inspectionSaveCritDTO.setAttachmentGrp(ipResult.getInstAttachmentGrp());
        response.setInspectionCriteria(inspectionSaveCritDTO);
        return response;
    }

    // TODO: rjh - this should be refactored to reuse the other 'saveGhostTrans'.
    public void saveGHostTransData ( SaveInspectionRowRequestDTO saveInspectionRowRequestDTO, IpRecord ipRecord, List<IpTransact> oldIpTransactList, IpRecord oldRecord ) throws IllegalAccessException, InvocationTargetException, Exception {
        if (isNull(saveInspectionRowRequestDTO)) {
            throw new IllegalArgumentException(DebugUtility.objToString(saveInspectionRowRequestDTO, SaveInspectionRowRequestDTO.class));
        }
        if (isNull(ipRecord)) {
            throw new IllegalArgumentException(DebugUtility.objToString(ipRecord, IpRecord.class));
        }
        logger.log(Level.DEBUG, "saveGHostTrans");
        InspectionResponseDTO inspectionResponseDTO = new InspectionResponseDTO();
        BeanUtils.copyProperties(inspectionResponseDTO, saveInspectionRowRequestDTO);
        BeanUtils.copyProperties(inspectionResponseDTO, ipRecord);
        inspectionResponseDTO.setOrderNum(ipRecord.getWorkOrder());
        inspectionResponseDTO.setOperation(ipRecord.getOperationCode());
        inspectionResponseDTO.setSubStepOrder(ipRecord.getStepOrderSub());
        GOperation operation = null;
        if (inspectionResponseDTO.getOperation() != null) {
            List<String> businessUnits = businessUnitService.getBusinessUnitList(inspectionResponseDTO.getBusinessUnit());
            operation = operationDAO.getOperation(inspectionResponseDTO.getOperation(), businessUnits);
        }
        inspectionResponseDTO.setFromHost(operation != null && !isNullorEmpty(operation.getHostMrpType()) ? "T" : "F" );

        List<SerialDTO> snList = new ArrayList();
        SerialDTO sn;
        List<IpTransact> ipTransactsList = new ArrayList<>();
        IpTransact iptrans;
        logger.log(Level.DEBUG, "saveGHostTrans getSerialNumbers");


        if (oldIpTransactList == null || oldIpTransactList.isEmpty()) {
            // Non traceable
            BigDecimal ipRecordQtyAccepted = !isNull(ipRecord.getQtyAccepted()) ? ipRecord.getQtyAccepted() : BigDecimal.ZERO;
            BigDecimal ipRecordQtyRejected = !isNull(ipRecord.getQtyRejected()) ? ipRecord.getQtyRejected() : BigDecimal.ZERO;
            BigDecimal ipRecordQtyMrb = !isNull(ipRecord.getQtyMrb()) ? ipRecord.getQtyMrb() : BigDecimal.ZERO;
            BigDecimal ipRecordQtyScrap = !isNull(ipRecord.getQtyScrap()) ? ipRecord.getQtyScrap() : BigDecimal.ZERO;

            //send the difference only
            if (!isNull(oldRecord.getQtyMrb())) {
                ipRecordQtyMrb = ipRecordQtyMrb.subtract(oldRecord.getQtyMrb());
            }
            if (!isNull(oldRecord.getQtyAccepted())) {
                ipRecordQtyAccepted = ipRecordQtyAccepted.subtract(oldRecord.getQtyAccepted());
            }
            if (!isNull(oldRecord.getQtyRejected())) {
                ipRecordQtyRejected = ipRecordQtyRejected.subtract(oldRecord.getQtyRejected());
            }
            if (!isNull(oldRecord.getQtyScrap())) {
                ipRecordQtyScrap = ipRecordQtyScrap.subtract(oldRecord.getQtyScrap());
            }

            //INSERTING IN GHOST_TRANS FOR NON_TRACEABLE RECORD
            if ("T".equals(inspectionResponseDTO.getFromHost()) && !"T".equals(ipRecord.getIsSerialized()) && !"T".equals(ipRecord.getIsLotControlled())) {
                //Insert each disposition into seperate row of G_HOST_TRANS
                if (ipRecordQtyMrb.compareTo(BigDecimal.ZERO) != 0) {
                    saveGHostTables(BigDecimal.ZERO, ipRecordQtyMrb, BigDecimal.ZERO, BigDecimal.ZERO, inspectionResponseDTO, ipRecord.getIpsn(), ipRecord.getHostOrderNumber(), ipRecord.getDateCompleted());
                }

                if (ipRecordQtyAccepted.compareTo(BigDecimal.ZERO) != 0) {
                    saveGHostTables(ipRecordQtyAccepted, BigDecimal.ZERO, BigDecimal.ZERO, BigDecimal.ZERO, inspectionResponseDTO, ipRecord.getIpsn(), ipRecord.getHostOrderNumber(), ipRecord.getDateCompleted());
                }

                if (ipRecordQtyRejected.compareTo(BigDecimal.ZERO) != 0) {
                    saveGHostTables(BigDecimal.ZERO, BigDecimal.ZERO, BigDecimal.ZERO, ipRecordQtyRejected, inspectionResponseDTO, ipRecord.getIpsn(), ipRecord.getHostOrderNumber(), ipRecord.getDateCompleted());
                }

                if (ipRecordQtyScrap.compareTo(BigDecimal.ZERO) != 0) {
                    saveGHostTables(BigDecimal.ZERO, BigDecimal.ZERO, ipRecordQtyScrap, BigDecimal.ZERO, inspectionResponseDTO, ipRecord.getIpsn(), ipRecord.getHostOrderNumber(), ipRecord.getDateCompleted());
                }
            }
//        saveGHostTrans( inspectionResponseDTO, ipRecord.getIpsn(), ipRecord.getHostOrderNumber(), ipRecord.getDateCompleted() )
        } else {
            //Handle LOT, SERIAL, etc...
            for (SerialNumberSaveDTO serialDTO : saveInspectionRowRequestDTO.getSerialNumbers()) {
                sn = new SerialDTO();
                sn.setSerialNum(serialDTO.getSerialNum());
                sn.setMrpStatus(serialDTO.getMrpStatus());
                sn.setIpTransactSn(serialDTO.getIpTransactSn());
                snList.add(sn);

                iptrans = new IpTransact();
                iptrans.setSerialNum(serialDTO.getSerialNum());
                iptrans.setIpTransactPk(serialDTO.getIpTransactPk());
                iptrans.setMrpStatus(serialDTO.getMrpStatus());
                iptrans.setIpTransactSn(serialDTO.getIpTransactSn());
                iptrans.setQuantity(serialDTO.getQuantity());
                ipTransactsList.add(iptrans);
            }
            inspectionResponseDTO.setSerialList(snList);

            if ("T".equals(inspectionResponseDTO.getFromHost())) {
                logger.log(Level.DEBUG, "callsaveGHostTrans");
                Map<String, Map<String, BigDecimal>> hostOrderNumberToQtyMap = mergeIpTransactQuantityByHostOrderNumber(ipTransactsList, oldIpTransactList, ipRecord.getHostOrderNumber());
                for (String hostOrderNumber : hostOrderNumberToQtyMap.keySet()) {
                    Map<String, BigDecimal> dispositionToQtyMap = hostOrderNumberToQtyMap.get(hostOrderNumber);
                    for (String disposition : dispositionToQtyMap.keySet()) {
                        BigDecimal qty = dispositionToQtyMap.get(disposition);
                        //Insert MRB qty first so if there is any negative qty, then we meed to insert qty decrement before inserting qty to increment
                        if ("N".equals(disposition)) {
                            saveGHostTables(BigDecimal.ZERO, qty, BigDecimal.ZERO, BigDecimal.ZERO, inspectionResponseDTO, ipRecord.getIpsn(), ipRecord.getHostOrderNumber(), ipRecord.getDateCompleted());
                        }
                    }

                    for (String disposition : dispositionToQtyMap.keySet()) {
                        BigDecimal qty = dispositionToQtyMap.get(disposition);
                        switch (disposition) {
                            case "A":
                                saveGHostTables(qty, BigDecimal.ZERO, BigDecimal.ZERO, BigDecimal.ZERO, inspectionResponseDTO, ipRecord.getIpsn(), ipRecord.getHostOrderNumber(), ipRecord.getDateCompleted());
                                break;
                            case "S":
                                saveGHostTables(BigDecimal.ZERO, BigDecimal.ZERO, qty, BigDecimal.ZERO, inspectionResponseDTO, ipRecord.getIpsn(), ipRecord.getHostOrderNumber(), ipRecord.getDateCompleted());
                                break;
                            case "R":
                                saveGHostTables(BigDecimal.ZERO, BigDecimal.ZERO, BigDecimal.ZERO, qty, inspectionResponseDTO, ipRecord.getIpsn(), ipRecord.getHostOrderNumber(), ipRecord.getDateCompleted());
                                break;
                            default:
                                break;
                        }
                    }
                }
            }
        }
    }

    private Map< String, Map<String, BigDecimal>> mergeIpTransactQuantityByHostOrderNumber(List<IpTransact> transactList, List<IpTransact> olIpTransactList, String hostOrderNumber) {
        Map<String, Map<String, BigDecimal>> hostOrderNumberToDispositionMap = new HashMap<>();
        Map<Long, IpTransact> olRiTransactByPk = olIpTransactList.stream().collect(toMap(IpTransact::getIpTransactPk, Function.identity()));
        for (IpTransact ipTransact : transactList) {
            BigDecimal qtySn = !isNull(ipTransact.getQuantity()) ? ipTransact.getQuantity() : BigDecimal.ZERO;
            String newDisposition = !isNullorEmpty(ipTransact.getMrpStatus()) ? ipTransact.getMrpStatus() : "";
            String oldDisposition = null;
            if (olRiTransactByPk.get(ipTransact.getIpTransactPk()) != null) {
                oldDisposition = olRiTransactByPk.get(ipTransact.getIpTransactPk()).getMrpStatus();
                oldDisposition = !isNullorEmpty(oldDisposition) ? oldDisposition : "";
            }

            if ((!isNullorEmpty(newDisposition) && !newDisposition.equals(oldDisposition))) {
                oldDisposition = isNullorEmpty(oldDisposition) ? "N" : oldDisposition;
                BigDecimal qtyToDecrement = qtySn.negate();
                addToQtyMap(hostOrderNumberToDispositionMap, oldDisposition, qtyToDecrement, hostOrderNumber);
                addToQtyMap(hostOrderNumberToDispositionMap, ipTransact.getMrpStatus(), qtySn, hostOrderNumber);
            }
        }
        return hostOrderNumberToDispositionMap;
    }

    private void addToQtyMap(Map<String, Map<String, BigDecimal>> ipTransactQtyMap, String mrpStatus, BigDecimal qty, String hostOrderNumber) {
        if(!ipTransactQtyMap.containsKey(hostOrderNumber)) {
            Map<String, BigDecimal> dispositionToQty = new HashMap<>();
            ipTransactQtyMap.put(hostOrderNumber, dispositionToQty);
        }
        Map<String, BigDecimal> dispositionToQty = ipTransactQtyMap.get(hostOrderNumber);
        BigDecimal existingQuantity = BigDecimal.ZERO;
        if(dispositionToQty.containsKey(mrpStatus)) {
            existingQuantity = dispositionToQty.get(mrpStatus);
        }
        qty = existingQuantity.add(qty);
        dispositionToQty.put(mrpStatus, qty);
    }

    @Transactional
    public InsertCommonCriteriaResponseDTO addCommonCriteria( AddCommonCriteriaRequestDTO req ) throws Exception {
        InsertCommonCriteriaResponseDTO response = new InsertCommonCriteriaResponseDTO();

        Session session = sessionFactory.getCurrentSession();

        List<String> buList = businessUnitService.getBusinessUnitList(session, req.getBusinessUnit());

        List<IpCommCrit> commCritList = criteriaDAO.getIpCommonCriteriaList(buList, req.getCritCode(), null, null);

        if(commCritList.isEmpty()) {
            response.setMessage("ENTER_VALID_COMM_CRIT");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            return response;
        }

        IpRecord ipRec = inspectionDAO.getIpRecord(session, req.getBusinessUnit(), req.getIpsn());
        IpSetup ipSetup = inspectionDAO.getIpSetup(req.getBusinessUnit());
        IpType ipType = inspectionDAO.getIpType( ipRec.getTypeCode(), ipRec.getTypeRev(), ipRec.getBusinessUnit() );

        IpCommCrit crit = commCritList.get(0);

        List<IpCritRequiredTools> ipCommomCritRequiredTools = inspectionDAO.getIpCriteriaReqToolList(crit.getCritCode(), crit.getCritRev(), 0, crit.getBusinessUnit());
        if(ipCommomCritRequiredTools.size() > 0){
            response.setCommonCritRequiredTools(ipCommomCritRequiredTools);
        }

        // figure sample size
        IpMaster ipMaster = inspectionDAO.getIpMasterRecord(session, ipRec.getPartNumber(), ipRec.getOperationCode(), ipRec.getBusinessUnit());
        String currentLevel = this.getCurrentLevel(session, crit.getPlanCode(), req.getBusinessUnit(), ipMaster, ipSetup);
        String inspectLevel = this.getInspectionLevel(session, crit.getPlanCode(), currentLevel, req.getBusinessUnit(), crit.getInspectionLevel());
        BigDecimal sampleSize = this.getSampleSizeByCalulation(session, crit.getPlanCode(), currentLevel, inspectLevel, crit.getAql(), req.getBusinessUnit(), crit.getPercentQty(), crit.getMeasurementType(), ipRec.getLotQty());

        BigDecimal kCriterion = BigDecimal.ZERO;
        BigDecimal fCriterion = BigDecimal.ZERO;
        if ("1916".equals(crit.getPlanCode())  && "V".equals(crit.getMeasurementType())) {
            GStandardDeviation standardDeviation = this.getStandardDeviation(inspectLevel, req.getBusinessUnit(), ipRec.getLotQty());
            if (standardDeviation != null ) {
                if (crit.getSpecMin() != null || crit.getSpecMax() != null) {
                    kCriterion = standardDeviation.getKvalue();
                }
                if (crit.getSpecMin() != null && crit.getSpecMax() != null) {
                    fCriterion = standardDeviation.getFvalue();
                }
            }
        }

//        List<IpResult> ipResultList = inspectionDAO.getIpResultList( ipRec.getBusinessUnit(), ipRec.getIpsn() );
//
//        for(IpResult result : ipResultList) {
//            if(result.getCritCode().equals(crit.getCritCode()) && result.getCritSn() == 0L && result.getCritType().equals("I")) {
//                response.setMessage("DUPLICATE_COMMON_CRITERIA");
//                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
//                return response;
//            }
//        }

        IpResult ipResult = new IpResult();
        copyProperties( crit, ipResult );

        ipResult.setRevision( 1L );
        ipResult.setBlankInstMtsn( 0L );
        ipResult.setCritSn( 0L );
        ipResult.setIpsn( ipRec.getIpsn() );
        ipResult.setBusinessUnit( ipRec.getBusinessUnit() );
        ipResult.setOriginatingBusinessUnit(crit.getBusinessUnit());
        ipResult.setIntCritType( "N" );
        ipResult.setCritType( "I" );
        ipResult.setLoginId( crit.getWhoModified() );
        ipResult.setSampleSize(sampleSize);
        ipResult.setRevisionDate( utilDAO.getCurrentUTCDate() );
        long oldGrp = crit.getAttachmentGrp();
        if (oldGrp > 0) {
            // casing of "Ip" required for CriteriaBuilder
            long newGrp = attachmentsDAO.instantiateAttachments("Ip", ipResult.getBusinessUnit(), oldGrp);
            ipResult.setInstAttachmentGrp(newGrp);
        } else {
            ipResult.setInstAttachmentGrp(0L);
        }

        if (!kCriterion.equals(BigDecimal.ZERO)) {
            ipResult.setkCriterion(kCriterion);
        }

        if (!fCriterion.equals(BigDecimal.ZERO)) {
            ipResult.setfCriterion(fCriterion);
        }

        inspectionDAO.saveIpResult( session, ipResult );

        insertRecordOnDmWhere(ipRec, ipResult.getCritCode(), ipResult.getInstAttachmentGrp());

        List<String> serials = new ArrayList();
        if ( "T".equalsIgnoreCase( ipType.getRequireSerialMeasurements() ) && ( req.getSerialNumbers().size() == 1
                || ( ( req.getSerialNumbers().size() > 1 ) && ( ipRec.getLotQty().compareTo( sampleSize ) == 0 ) ))) {
            for ( SerialNumberSaveDTO sn : req.getSerialNumbers() ) {
                serials.add( sn.getSerialNum() );
            }
            Collections.sort( serials );
        }

        InspectionCriteriaDTO dto = new InspectionCriteriaDTO();
        copyProperties(crit, dto);
        dto.setCritSN(0L);
        dto.setPk(ipResult.getIpResultPk());
        dto.setInstructionsMTSN(crit.getInstMtsn());
        dto.setCritType( ipResult.getCritType() );
        dto.setOriginatingBusinessUnit(ipResult.getOriginatingBusinessUnit());
        dto.setfCriterion(ipResult.getfCriterion());
        dto.setkCriterion(ipResult.getkCriterion());
        dto.setMeasurementRequired("T".equals(crit.getMeasurementReq()));

        dto.setSampleSize(sampleSize);

        List<InspectionSaveCritDTO> list = generateRequiredMeasurementRows( dto, serials, ipRec.getIpsn() );
        response.setIpCrit( list );
        return response;
    }

    public InsertCommonCriteriaResponseDTO insertCommonCriteria ( InsertCommonCriteriaRequestDTO insertCommonCriteriaRequestDTO ) throws Exception {
        if ( isNull( insertCommonCriteriaRequestDTO ) || isNull( insertCommonCriteriaRequestDTO.getIpCrit() ) || isNull( insertCommonCriteriaRequestDTO.getLotQty() ) ) {
            throw new IllegalArgumentException( DebugUtility.objToString( insertCommonCriteriaRequestDTO, InsertCommonCriteriaRequestDTO.class ) );
        }

        InspectionSaveCritDTO inspectionSaveCritDTO = insertCommonCriteriaRequestDTO.getIpCrit();
        IpRecord ipRecord = inspectionDAO.getIpRecord(inspectionSaveCritDTO.getBusinessUnit(), insertCommonCriteriaRequestDTO.getIpsn());
        Date currentDBDate = dateUtils.getCurrentUTCDate();

        IpResult ipResult = new IpResult();
        BeanUtils.copyProperties( ipResult, inspectionSaveCritDTO );

        ipResult.setRevisionDate( null );
        ipResult.setRevision( 1L );
        ipResult.setBlankInstMtsn( 0L );
        ipResult.setCritSn( inspectionSaveCritDTO.getCritSN() );
        ipResult.setIpsn( insertCommonCriteriaRequestDTO.getIpsn() );
        ipResult.setBusinessUnit( inspectionSaveCritDTO.getBusinessUnit() );
        ipResult.setIntCritType( "N" );
        ipResult.setLoginId( inspectionSaveCritDTO.getWhoModified() );
        ipResult.setRevisionDate( currentDBDate );
        inspectionSaveCritDTO.setInternalCritType( ipResult.getIntCritType() );

        inspectionDAO.saveIpResult( ipResult );


        //Loop based on number of samples.
        /*  “Piece” will start out a 001 and increment, 002, 003, 004, etc. as needed. If the inspection only has
         one serial number and the ipTypeDBObj value require_serial_measurements is set to 'T' then auto fill the serial number column with the Serial Number
         1)	If w/o is serialized and inspection qty is >1, then all criteria shall load with 1 row per sample size as a minimum.
         2)	If w/o is serialized and inspection qty is >1, then all criteria with a “specified number of rows per piece” will add additional rows in addition to the rows above. (5 piece sample with 2 rows per = 10 rows total)
         3)	If the w/o is non-serialized, then we load the criteria based on the “Preload Data Capture Grid” settings from the Criteria.
         4) IF the w/o is non-serialized, then when the criteria Preload Type is 1, do not populate the piece field.
         */
        long sampleSize = getSampleSizeRoundedValue(inspectionSaveCritDTO);
        List<String> serials = new ArrayList();
        if ( "T".equalsIgnoreCase( insertCommonCriteriaRequestDTO.getRequireSerialMeasurements() ) && ( insertCommonCriteriaRequestDTO.getSerialNumbers().size() == 1
                || ( ( insertCommonCriteriaRequestDTO.getSerialNumbers().size() > 1 ) && ( insertCommonCriteriaRequestDTO.getLotQty().compareTo( BigDecimal.valueOf( sampleSize ) ) == 0 ) ) ) ) {
            for ( SerialNumberSaveDTO sn : insertCommonCriteriaRequestDTO.getSerialNumbers() ) {
                serials.add( sn.getSerialNum() );
            }
            Collections.sort( serials );
        }

        InsertCommonCriteriaResponseDTO insertCommonCriteriaResponseDTO = new InsertCommonCriteriaResponseDTO();
        insertCommonCriteriaResponseDTO.setIpCrit( generateRequiredMeasurementRows( inspectionSaveCritDTO, serials, insertCommonCriteriaRequestDTO.getIpsn() ) );
        return insertCommonCriteriaResponseDTO;
    }

    public void deleteInspectionRow ( DeleteInspectionRowRequestDTO dto ) throws Exception {
        if ( isNull( dto ) ) {
            throw new IllegalArgumentException( DebugUtility.objToString( dto, DeleteInspectionRowRequestDTO.class ) );
        }

        if ( dto.isDeleteCriteria() ) {
            IpResult ipResult = inspectionDAO.getIpResult( dto.getBusinessUnit(), dto.getIpsn(), dto.getCritCode(), dto.getCritSn(), dto.getCritType() );
            List<IpResultAudit> ipResultAuditList = inspectionDAO.getIpResultAudit( dto.getBusinessUnit(), dto.getIpsn(), dto.getCritCode(), dto.getCritRev(), dto.getCritSn(), dto.getCritType() );
            inspectionDAO.deleteIpResult( ipResult, ipResultAuditList );

            List<IpNumResult> ipNumResultList = inspectionDAO.getIpNumResultByCrit( dto.getIpsn(), dto.getBusinessUnit(), dto.getCritCode(), dto.getCritSn(), dto.getCritType() );
            for ( IpNumResult ipr : ipNumResultList ) {
                inspectionDAO.deleteIpNumResult( ipr );
            }
        } else {
            IpNumResult ipNumResult = inspectionDAO.getIpNumResult( dto.getNumResultSn(), dto.getBusinessUnit() );
            inspectionDAO.deleteIpNumResult( ipNumResult );
            //inspectionDAO.deleteIpNumResult(dto.getBusinessUnit(), dto.getNumResultSn());
        }
    }

    public BaseDTO writeSnTestInspectRecord ( IpRecord ipRecord, IpTransact ipTransact) throws Exception {
        return writeSnTestInspectRecord(ipRecord, ipTransact, false, false);
    }

    public BaseDTO writeSnTestInspectRecord ( IpRecord ipRecord, IpTransact ipTransact, boolean mrbQtyHasBeenAccepted, boolean isFromInterface) throws Exception {
        if ( isNull( ipRecord ) || isNull( ipRecord.getQtyAccepted() ) ) {
            throw new IllegalArgumentException( DebugUtility.objToString( ipRecord, IpRecord.class ) );
        }
        if ( isNull( ipTransact ) ) {
            throw new IllegalArgumentException( DebugUtility.objToString( ipTransact, IpTransact.class ) );
        }

        BaseDTO response = null;
        String businessUnit = ipRecord.getBusinessUnit();
        List<String> buList = businessUnitService.getBusinessUnitList(businessUnit);
//        long ncsn = nonconform.getNcsn();

        SnProcRequestDTO snProcRequestDTO = new SnProcRequestDTO();
        boolean isReinspect = ( "T".equals( ipRecord.getReinspect() ) || (ipTransact.getChildNcsn() != null && !mrbQtyHasBeenAccepted) );
        if ( !"".equals( ipTransact.getSerialNum() ) && !isNullorEmpty( ipTransact.getSerialNum() ) ) {
            snProcRequestDTO.getSerialnum().add( ipTransact.getSerialNum() );
            if ( isReinspect ) {
                isReinspect = snProcService.getIsReinspect( ipRecord.getWorkOrder(),
                        ipRecord.getOperationCode(), ipRecord.getStepOrder(),
                        ipRecord.getStepOrderSub(), ipTransact.getSerialNum(),
                        businessUnit );
            }
        }
        snProcRequestDTO.setBusinessUnit( businessUnit );
        snProcRequestDTO.setPartNumber( ipRecord.getPartNumber() );
        snProcRequestDTO.setWorkOrder( ipRecord.getWorkOrder() );
        snProcRequestDTO.setOperationCode( ipRecord.getOperationCode() );
        snProcRequestDTO.setWorkCenter( ipRecord.getWorkCenter() );
        //mwi 4/26/2016 #32380 added check for Child NCSN.  For failed crit rows, we will write the SnTrans record
        //out when the NC is completed at which point the reinspect is True for the SnTrans record.  The IpRecord
        //should not be updated.
        // WR-II-35481-0098.04
        snProcRequestDTO.setReinspect( isReinspect );
        snProcRequestDTO.setStepOrder( ipRecord.getStepOrder() );
        snProcRequestDTO.setStepOrderSub( ipRecord.getStepOrderSub() );
        // since when mrb qty is transforming to accepted qty
        if ( ipRecord.getQtyAccepted().compareTo( BigDecimal.ZERO ) == 1 || mrbQtyHasBeenAccepted) {
            snProcRequestDTO.setAccepted( Boolean.TRUE );
        } else {
            snProcRequestDTO.setAccepted( Boolean.FALSE );
        }

        snProcRequestDTO.setHeatCode( ipTransact.getHeatCode() );
        snProcRequestDTO.setDateCode( ipTransact.getDateCode() );
        snProcRequestDTO.setLotCode( ipTransact.getLotCode() );
        snProcRequestDTO.setNcQtyNc( ipTransact.getQuantity() );
        snProcRequestDTO.setNcsn(ipTransact.getChildNcsn());
        snProcRequestDTO.setDateCodeQuantity( ipTransact.getQuantity() );
        snProcRequestDTO.setOperator( ipTransact.getWhoResp() );
        snProcRequestDTO.setOperationCode( ipRecord.getOperationCode() );
        if ( ipRecord.getOperationCode() != null) {
            GOperation operation = operationDAO.getOperation(ipRecord.getOperationCode(), buList);
            if (operation != null) {
                snProcRequestDTO.setOpControlInspection(operation.getOpControlInspection() != null ? operation.getOpControlInspection() : null);
            }
        }


// TODO: rjw - scenerio not valid at this time for GE iFrame project, eventually
//       this will need to be implemented, if NC's can be created before the IP
//       IP is closed.
//
        if ("N".equals(ipTransact.getMrpStatus())) {
            List<NCLetterDTO> ncLetters = nonconformanceDAO.getNonconformanceLetterInfo(buList, ipTransact.getChildNcsn());
            if (ncLetters != null && ncLetters.size() > 0) {
                for (NCLetterDTO ncLetter : ncLetters) {
//                snProcRequestDTO.setNcnumber(nonconform.getNcnumber());
                    snProcRequestDTO.setNcsn(ipTransact.getChildNcsn());
                    snProcRequestDTO.setNcLetter(ncLetter.getNcLetter());
                    snProcRequestDTO.setDefectCode(ncLetter.getDefectCode());
                    snProcRequestDTO.setDefectQty(ncLetter.getDefectQty());
                    response = snProcService.executeSnProc(snProcRequestDTO,false, isFromInterface);
                }
            }
        } else {
            if ( "S".equals( ipTransact.getMrpStatus() ) ) {
                snProcRequestDTO.setDefectCode( "IPSCRAP" );
            } else {
                snProcRequestDTO.setDefectCode("0");
            }
            response = snProcService.executeSnProc(snProcRequestDTO, false, isFromInterface);
        }

        /*
        Useless until above TODO is completed and code uncommented.
        if (response == null) {
            response = new BaseDTO();
        }
         */
        return response;
    }

    //31945 begin
    public long copyDMTemplatesToIP (
            AttachmentCopyRequestDTO request,
            String masterBusinessUnit,
            String loginID ) throws Exception {
        if ( isNull( request ) ) {
            throw new IllegalArgumentException( DebugUtility.objToString( request, AttachmentCopyRequestDTO.class ) );
        }
        long attachGrp = 0L; //Long.MIN_VALUE;
        try {
            AttachmentRequestDTO attachmentTo = request.getCopyToAttachmentDTO();
            AttachmentUpdateRequestDTO updateRequest = new AttachmentUpdateRequestDTO();
            copyProperties( attachmentTo, updateRequest, PropertyHelper.getNullPropertyNames( attachmentTo ) );
            //updateRequest.setUpdateKind(UpdateKind.MoveGroup);
            /**
             * Moving the existing DM template attachments to a new attachment
             * group in DM_GRP_TO_ATTACH table
             */
            //AttachmentResponseDTO moveGroupResponse = attachmentsDAO.updateAttachment(updateRequest);
            //attachGrp = moveGroupResponse.getAttachmentGrp();

            AttachmentRequestDTO fromCopy = request.getCopyFromAttachmentDTO();
            List<AttachmentResponseDTO> attachmentsFrom = attachmentsDAO.getAttachmentList( fromCopy );
            DMAttachmentRequestDTO dto = null;
            for ( AttachmentResponseDTO attachmentFrom : attachmentsFrom ) {

                dto = new DMAttachmentRequestDTO();
                copyProperties( attachmentFrom, dto, PropertyHelper.getNullPropertyNames( attachmentFrom ) );
                dto.setModuleType( fromCopy.getModuleType() );
                dto.setrStatus( fromCopy.getrStatus() );
                dto.setMasterBusinessUnit( masterBusinessUnit );
                dto.setLoginId( loginID );
                //dto.setDm(attachmentFrom.getDmsn());
                AttachmentResponseDTO attachment = attachmentsDAO.getDMAttachment( dto );
                copyProperties( dto, updateRequest, PropertyHelper.getNullPropertyNames( dto ) );
                updateRequest.setAttachment( attachment.getAttachment() );
                updateRequest.setUpdateKind( UpdateKind.Insert );
                updateRequest.setModuleType( attachmentTo.getModuleType() );

                updateRequest.setAttachmentGrp( 0 );
                updateRequest.setStoreDoc( "F" );
                updateRequest.setDmsn( 0L );
                updateRequest.setStoreFile( "T" );
                updateRequest.setProprietary( "F" );
                updateRequest.setDmsnBusinessUnit( "" );
                updateRequest.setDocRev( "" );
                updateRequest.setDocViewed( "F" );

                AttachmentResponseDTO newInserted = attachmentsDAO.updateAttachment( updateRequest, attachGrp );
                attachGrp = newInserted.getAttachmentGrp();  //First call to updateAttachment will get the new group and we will reuse that group for the next dm template.
            }
        } catch ( Exception ex ) {
            logger.error( "Error occured while copying DM Templates to IP", ex );
            ex.printStackTrace();
            throw ex;
        }

        return attachGrp;
    }
    //31945 ends

    public IpPwAdminResponseDTO getPwAdmin () throws Exception {
        IpPwadmin pwa = securityDAO.getPwadmin( userInfo.getSecurityGroups(), userInfo.getBusinessUnit(), IpPwadmin.class );
        IpPwAdminResponseDTO response = new IpPwAdminResponseDTO();
        response.setIpPwadmin( pwa );
        return response;
    }

    public IpFaiDetaillistResponseDTO getIpFaiDetailList ( IpFaiDetaillistRequestDTO req ) {
        IpFaiDetaillistResponseDTO response = new IpFaiDetaillistResponseDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList( req.getBusinessUnit() );
        //pulling ipRecord to get type. FAI should be pulling from part number and or op code depending on type settings.
        IpRecord ipRecord = inspectionDAO.getIpRecord(req.getBusinessUnit(), req.getIpsn());
        IpType ipType = inspectionDAO.getIpType(ipRecord.getTypeCode(), ipRecord.getTypeRev(), ipRecord.getBusinessUnit());
        List<IpFirstReceipt> faiList = inspectionDAO.getIpFaiDetailList( businessUnits, ipType.getFirstArticleKeyRel(), ipRecord.getPartNumber(), ipRecord.getOperationCode());
        response.setFaiDetailList( faiList );
        return response;
    }

    private void addThisFailure ( Map<String, String[]> fails, ResultAndMessage resultPair, ValidationType validationType, String name, List<String> warningsAccepted ) {

        boolean fail = !resultPair.isSuccessful;

        if ( validationType == ValidationType.Lookup ) {
            fail = fail && !warningsAccepted.contains( name );
        }

        String[] pair = { validationType.getText(), resultPair.getMessage() };

        if ( fail ) {
            fails.put( name, pair );
        }
    }

    public String validateIpRecord ( IpRecord rec, IpType ipType, boolean isCreate, List<String> warningsAccepted ) throws Exception {
        ResultAndMessage resultPair;
        Map<String, String[]> fails = new HashMap();
        String businessUnit = rec.getBusinessUnit();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList( businessUnit );

        ValidationType validationType = ValidationType.Off;

        validationType = ValidationType.fromString( ipType.getWoValidate() );
        resultPair = validationService.validateWorkOrder( rec.getWorkOrder(), businessUnit, validationType );
        addThisFailure( fails, resultPair, validationType, "workOrder", warningsAccepted );

        validationType = ValidationType.fromString( ipType.getPnValidate() );
        resultPair = validationService.validatePart( rec.getPartNumber(), businessUnit, validationType );
        addThisFailure( fails, resultPair, validationType, "partNumber", warningsAccepted );

        validationType = ValidationType.fromString( ipType.getOperationValidate() );
        resultPair = validationService.validateOperation( rec.getOperationCode(), businessUnit, validationType, EnumTypes.MODULE_NAME.IP, "F", rec.getFactoryCode() );
        addThisFailure( fails, resultPair, validationType, "operationCode", warningsAccepted );

        validationType = ValidationType.fromString( ipType.getFactoryValidate() );
        resultPair = validationService.validateFactory( rec.getFactoryCode(), businessUnit, validationType, EnumTypes.MODULE_NAME.IP );
        addThisFailure( fails, resultPair, validationType, "factoryCode", warningsAccepted );

        validationType = ValidationType.fromString( ipType.getLocationValidate() );
        resultPair = validationService.validateLocation( rec.getLocation(), businessUnit, validationType, EnumTypes.MODULE_NAME.IP, "F", rec.getContract() );
        addThisFailure( fails, resultPair, validationType, "location", warningsAccepted );

        validationType = ValidationType.fromString( ipType.getWcValidate() );
        resultPair = validationService.validateWorkCenter( rec.getWorkCenter(), businessUnit, validationType );
        addThisFailure( fails, resultPair, validationType, "workCenter", warningsAccepted );

        validationType = ValidationType.fromString( ipType.getProgramValidate() );
        resultPair = validationService.validateProgram( rec.getProgramCode(), businessUnit, validationType, "F", rec.getContract(), ipType.getUseProjectToProgram(), rec.getProject() );
        addThisFailure( fails, resultPair, validationType, "programCode", warningsAccepted );

        validationType = ValidationType.fromString( ipType.getProjectValidate() );
        resultPair = validationService.validateProject( rec.getProject(), businessUnit, validationType, "F", rec.getProgramCode() );
        addThisFailure( fails, resultPair, validationType, "project", warningsAccepted );

        validationType = ValidationType.fromString( ipType.getContractValidate() );
        resultPair = validationService.validateContract( rec.getContract(), businessUnit, businessUnitList, validationType );
        addThisFailure( fails, resultPair, validationType, "contract", warningsAccepted );

        //
        validationType = ValidationType.fromString( ipType.getWarehouseValidate() );
        resultPair = validationService.validateWarehouse( rec.getWarehouse(), businessUnitList, validationType );
        addThisFailure( fails, resultPair, validationType, "warehouse", warningsAccepted );

        String valType = ipType.getRNmbrValidate();
        switch ( valType ) {
            case "P":
                validationType = ValidationType.Validation;
                break;
            case "M":
                validationType = ValidationType.Lookup;
                break;
            default:
                validationType = ValidationType.Off;
                break;
        }
        resultPair = validationService.validateOpStepAndSubInWO( rec.getWorkOrder(), rec.getOperationCode(), rec.getStepOrder(), rec.getStepOrderSub(), businessUnitList, validationType );
        addThisFailure( fails, resultPair, validationType, "stepOrder", warningsAccepted );

        if ( !isCreate ) {
            validationType = ValidationType.fromString( ipType.getPartgroupValidate() );
            resultPair = validationService.validatePartGroup( rec.getPartGroup(), businessUnitList, validationType );
            addThisFailure( fails, resultPair, validationType, "partGroup", warningsAccepted );

            //These is not needed because user can enter process code only using find form so it will be always valid.
//            validationType = ValidationType.fromString( ipType.getPcValidate() );
//            resultPair = validationService.validateProcessCode( rec.getProcessCode(), businessUnitList, validationType, EnumTypes.MODULE_NAME.IP, false );
//            addThisFailure( fails, resultPair, validationType, "processCode", warningsAccepted );

            validationType = ValidationType.fromString( ipType.getWorkSupervisorValidate() );
            resultPair = validationService.validateWorkSupervisor( rec.getWorkSupervisor(), validationType );
            addThisFailure( fails, resultPair, validationType, "workSupervisor", warningsAccepted );
        }

        //
        if ( !StringUtils.isEmpty( rec.getPartRevision() ) ) {
            valType = ipType.getCheckPartRev();
            if ( "T".equals( valType ) ) {
                validationType = ValidationType.Lookup;
            } else {
                validationType = ValidationType.Off;
            }
            resultPair = validationService.validatePartRev( rec.getPartNumber(), rec.getPartRevision(), businessUnitList, validationType );
            addThisFailure( fails, resultPair, validationType, "partRevision", warningsAccepted );
        }

        String tempMessage = "";
        if ( fails.size() > 0 ) {
            tempMessage = new ObjectMapper().writeValueAsString( fails );
        }

        return tempMessage.trim();
    }

    public IpNcHistoryResponseDTO getIpNcHistory ( IpNcHistoryRequestDTO req ) {
        IpNcHistoryResponseDTO response = new IpNcHistoryResponseDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList( req.getBusinessUnit() );
        List<IpRecord> iprecs = inspectionDAO.getIpResultPerPartNum( businessUnits, req.getPartNumber() );
        response.setIpRecords( iprecs );
        FindFormNCRequestDTO ncFind = new FindFormNCRequestDTO();
        ncFind.setPartNumber( req.getPartNumber() );
        response.setNonconform( nonconformanceDAO.getNonconformanceList( ncFind, businessUnits ) );
        return response;
    }

    public GetProcessCodesResponseDTO getAutoFillingInspectionProcessCodes ( AutoFillInspectionProcessCodeRequestDTO request ) {
        GetProcessCodesResponseDTO response = new GetProcessCodesResponseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList( request.getBusinessUnit() );
        List<GProcessCodes> processCodeList = gProcessCodesDAO.getAutoFillingInspectionProcessCodes( request.getPartNumber(), request.getOperationCode(), businessUnitList );
        response.setProcessCodeList( processCodeList );
        return response;
    }

    public ipDuplicateDTO duplicateReinspection ( IPInspectionResponseDTO req ) {

        ipDuplicateDTO warning = new ipDuplicateDTO();

        IPInspectRecord ipRec = req.getIpRec();
        List<SerialDTO> serialList = req.getSerialList();
        ipRec.setBusinessUnit( userInfo.getBusinessUnit() );
        List<String> businessUnits = businessUnitService.getBusinessUnitList( req.getIpRec().getBusinessUnit() );

        List<IPInspectRecord> ipListDataTemp = inspectionDAO.getIPInspectList( businessUnits, ipRec.getWorkOrder(), ipRec.getOperationCode(), ipRec.getStepOrder(), ipRec.getStepOrderSub(), ipRec.getPartNumber(), userInfo.getRestrictCustomer() );
        List<IPInspectRecord> ipListData = new ArrayList<>();
        for(IPInspectRecord ipRecord : ipListDataTemp) {
            if(!ipRecord.getIpsn().equals(req.getIpRec().getIpsn())) {
                ipListData.add(ipRecord);
            }
        }

        List<IpTransact> transactData = new ArrayList<>();

        if (!ipListData.isEmpty()) {

            GWorkOrders workOrder = workOrderDAO.getGWorkOrder(ipListData.get(0).getWorkOrder(), ipListData.get(0).getBusinessUnit());
            BigDecimal lotQty = BigDecimal.ZERO;
            for (IPInspectRecord ipListData1 : ipListData) {
                if (!"T".equals(ipListData1.getReinspect())) {
                    transactData.addAll(inspectionDAO.getIpTransactionData(businessUnits, Arrays.asList(new Long[]{ipListData1.getIpsn()})));
                    lotQty = lotQty.add(ipListData1.getLotQty());
                }
            }

            BigDecimal stepQty = returnWoStepQuantityForIp(workOrder, ipListData.get(0));

            if (stepQty.compareTo(lotQty.add(ipRec.getLotQty())) < 0 && !"T".equals(ipRec.getReinspect())) {
                warning.setDuplicateWarning("NO_REMAINING_QTY_TO_INSPECT");
            }

            List<String> overlap = new ArrayList<>();

            for (SerialDTO serialList1 : serialList) {
                for (IpTransact transactData1 : transactData) {
                    if (!isNullorEmpty(serialList1.getSerialNum()) && serialList1.getSerialNum().equals(transactData1.getSerialNum())) {
                        overlap.add(serialList1.getSerialNum());
                    }
                }
            }

            //Can not have mixed inspections
            if (ipRec.getReinspect().equals("T") && overlap.size() != serialList.size()) {
                warning.setDuplicateWarning("SINGLE_INSPECT_CAN_NOT_HAVE_ORIG_AND_REINSPECTION");
                warning.setReinspectionWarnData(overlap);
            }

            //Can not inspect already inspected tracable elements
            if (ipRec.getReinspect().equals("F") && overlap.size() > 0) {
                warning.setDuplicateWarning("IP_DUPLICATE_NON_REINSPECT");
                warning.setReinspectionWarnData(overlap);
            }

        }

        return warning;
    }

    public IpSpecificCriteriaResponseDTO getIpSpecificCriteriaQueryResult ( IpSpecificCriteriaRequestDTO request ) {
        IpSpecificCriteriaResponseDTO response = new IpSpecificCriteriaResponseDTO();
        List<String> businessUnits;

        if (request.getQueryLbu()) {
            businessUnits = businessUnitService.getChildParentBusinessUnitList(isNullorEmpty(request.getBusinessUnit()) ? userInfo.getBusinessUnit() : request.getBusinessUnit());
        } else {
            businessUnits = businessUnitService.getBusinessUnitList(isNullorEmpty(request.getBusinessUnit()) ? userInfo.getBusinessUnit() : request.getBusinessUnit());
        }

        GetIpCriteriaHistAuditTrailResponseDTO critList = "I".equals(request.getActiveDeactive())
                                                            ? inspectionDAO.getInactiveSpecificCriteriaList( request, businessUnits )
                                                            : inspectionDAO.getActiveSpecificCriteriaList( request, businessUnits );
															
		Map<String, String> planCodeToMethodMap = getPlanCodeToMethodMap(businessUnits);

        if (!isNull(critList)) {
            if(critList.getIpCriteriaList() != null && !critList.getIpCriteriaList().isEmpty()) {
                critList.getIpCriteriaList().forEach(ipCriteria -> {
					ipCriteria.setIsInstTextRevised("F");
					ipCriteria.setIsReviewTextRevised("F");
					ipCriteria.setMethod(planCodeToMethodMap.getOrDefault(ipCriteria.getPlanCode(), ""));
                    ipCriteria.setrStatus(request.getActiveDeactive());
				});
            }
		}

        response.setIpCriteriaList(critList.getIpCriteriaList());
        response.setIpCriteriaHistList(critList.getIpCriteriaHistList());
        return response;
    }

    private Map<String, String> getPlanCodeToMethodMap( List<String> businessUnitList) {
        List<GSamplePlans> samplePlans = gSamplePlanDAO.getSamplePlanList(businessUnitList, "IP");
        Map<String, String> planCodeToMethodMap = new HashMap<>();
        if(!isNull(samplePlans) && !samplePlans.isEmpty()) {
            samplePlans.forEach(plans -> {
                planCodeToMethodMap.put(plans.getPlanCode(), plans.generateMethod());
            });
        }

        return planCodeToMethodMap;
    }

    private void setMethodInCriteria(IpCriteria ipCriteria) {
        if(!isNull(ipCriteria) && !isNullorEmpty(ipCriteria.getPlanCode())) {
            GSamplePlans samplePlan = gSamplePlanDAO.getSamplePlan(ipCriteria.getBusinessUnit(), ipCriteria.getPlanCode());
            if(!isNull(samplePlan)) {
                ipCriteria.setMethod(samplePlan.generateMethod());
            }
        }
    }

    private int addCriteria ( Object obj, String col, int valcnt, List<String> criteria, Map<String, Object> values ) {
        String prefix = "Q";
        if ( obj == null ) {
            return valcnt;
        }
        if ( obj instanceof java.lang.String ) {
            valcnt++;
            String key = prefix + valcnt;
            String crit;
            if ( ((String) obj).contains( "%") || ((String) obj).contains( "_")) {
                crit = col + " LIKE :" + key;
            } else {
                crit = col + " = :" + key;
            }
            criteria.add( crit );
            values.put( key, obj );
        }
        if ( obj instanceof java.lang.Long ) {
            valcnt++;
            String key = prefix + valcnt;
            String crit = col + " = :" + key;
            criteria.add( crit );
            values.put( key, obj );
        }
        if ( obj instanceof Date ) {
            valcnt++;
            String key = prefix + valcnt;
            valcnt++;
            String key2 = prefix + valcnt;
            Date start = (Date) obj;
            String crit = col + " >= :" + key;
            criteria.add( crit );
            values.put( key, start );

            if (dateUtils.isDateLessThanMaxDate(start)) {
                Date end = dateUtils.addDay( start, 1 );
                crit = col + " < :" + key2;
                criteria.add( crit );
                values.put( key2, end );
            }
        }

        return valcnt;
    }

    public FaiListDTO queryFai ( FaiDTO req ) {
        FaiListDTO response = new FaiListDTO();
        String businessUnit = req.getBusinessUnit();
        if ( StringUtils.isEmpty( businessUnit ) ) {
            businessUnit = userInfo.getBusinessUnit();
        }
        List<String> buList = businessUnitService.getChildrenOrParentBusinessUnits( businessUnit );
        List<String> criteria = new ArrayList<>();
        Map<String, Object> values = new HashMap<>();

        int valcnt = 0;

        valcnt = addCriteria( req.getPartNumber(), "IP_FIRST_RECEIPT.PART_NUMBER", valcnt, criteria, values );
        valcnt = addCriteria( req.getPartRevision(), "IP_FIRST_RECEIPT.PART_REVISION", valcnt, criteria, values );
        valcnt = addCriteria( req.getWorkOrder(), "IP_RECORD.WORK_ORDER", valcnt, criteria, values );
        valcnt = addCriteria( req.getOperationCode(), "IP_FIRST_RECEIPT.OPERATION_CODE", valcnt, criteria, values );
        valcnt = addCriteria( req.getFactoryCode(), "IP_RECORD.FACTORY_CODE", valcnt, criteria, values );
        valcnt = addCriteria( req.getFirstDate(), "IP_FIRST_RECEIPT.FIRST_DATE", valcnt, criteria, values );
        valcnt = addCriteria( req.getPartType(), "IP_FIRST_RECEIPT.PART_TYPE", valcnt, criteria, values );
        valcnt = addCriteria( req.getReviewDate(), "IP_FIRST_RECEIPT.REVIEW_DATE", valcnt, criteria, values );
        valcnt = addCriteria( req.getReviewedBy(), "IP_FIRST_RECEIPT.REVIEWED_BY", valcnt, criteria, values );
        valcnt = addCriteria( req.getFaiType(), "IP_FIRST_RECEIPT.FAI_TYPE", valcnt, criteria, values );
        valcnt = addCriteria( req.getFaiComplete(), "IP_FIRST_RECEIPT.FAI_COMPLETE", valcnt, criteria, values );
        valcnt = addCriteria( req.getHardCopy(), "IP_FIRST_RECEIPT.HARD_COPY", valcnt, criteria, values );
        valcnt = addCriteria( req.getDesignChange(), "IP_FIRST_RECEIPT.DESIGN_CHANGE", valcnt, criteria, values );
        valcnt = addCriteria( req.getConfigEffectiveDate(), "IP_FIRST_RECEIPT.CONFIG_EFFECTIVE_DATE", valcnt, criteria, values );
        valcnt = addCriteria( req.getProductionLapse(), "IP_FIRST_RECEIPT.PRODUCTION_LAPSE", valcnt, criteria, values );
        valcnt = addCriteria( req.getNaturalManMadeEvent(), "IP_FIRST_RECEIPT.NATURAL_MAN_MADE_EVENT", valcnt, criteria, values );
        valcnt = addCriteria( req.getToolingMaterials(), "IP_FIRST_RECEIPT.TOOLING_MATERIALS", valcnt, criteria, values );
        valcnt = addCriteria( req.getFaiOther(), "IP_FIRST_RECEIPT.FAI_OTHER", valcnt, criteria, values );
        valcnt = addCriteria( req.getMfgSources(), "IP_FIRST_RECEIPT.MFG_SOURCES", valcnt, criteria, values );
        valcnt = addCriteria( req.getMfgProcesses(), "IP_FIRST_RECEIPT.MFG_PROCESSES", valcnt, criteria, values );
        valcnt = addCriteria( req.getMfgInspMethods(), "IP_FIRST_RECEIPT.MFG_INSP_METHODS", valcnt, criteria, values );
        valcnt = addCriteria( req.getMfgLocation(), "IP_FIRST_RECEIPT.MFG_LOCATION", valcnt, criteria, values );
        valcnt = addCriteria( req.getCustomerApprovalReq(), "IP_FIRST_RECEIPT.CUSTOMER_APPROVAL_REQ", valcnt, criteria, values );
        valcnt = addCriteria( req.getCustomerEngEval(), "IP_FIRST_RECEIPT.CUSTOMER_ENG_EVAL", valcnt, criteria, values );
        valcnt = addCriteria( req.getCustomerOversightReq(), "IP_FIRST_RECEIPT.CUSTOMER_OVERSIGHT_REQ", valcnt, criteria, values );
        valcnt = addCriteria( req.getFaiOrgCode(), "IP_FIRST_RECEIPT.FAI_ORG_CODE", valcnt, criteria, values );
        valcnt = addCriteria( req.getPoNumber(), "IP_FIRST_RECEIPT.PO_NUMBER", valcnt, criteria, values );
        valcnt = addCriteria( req.getIpsn(), "IP_FIRST_RECEIPT.IPSN", valcnt, criteria, values );
        valcnt = addCriteria( req.getCompletedBy(), "IP_FIRST_RECEIPT.COMPLETED_BY", valcnt, criteria, values );
        valcnt = addCriteria( req.getDateCompleted(), "IP_FIRST_RECEIPT.DATE_COMPLETED", valcnt, criteria, values );

        List<FaiDTO> list = inspectionDAO.queryFai( buList, criteria, values );
        // export restricted?
        List<FaiDTO> res = new ArrayList<>();
        for ( FaiDTO dto : list ) {
            if ( !exportLicenseSvc.exportRestricted( dto.getPartNumber(), "", Boolean.TRUE ) ) {
                res.add( dto );
            }
        }

        response.setFaiList( res );

        return response;
    }

    private String validateFirstReceipt ( IpFirstReceipt rec, List<String> warningsAccepted, IpSetup ipSetup , String typeCode, Long typeRev) throws Exception {
        ResultAndMessage resultPair;
        Map<String, String[]> fails = new HashMap();
        String businessUnit = rec.getBusinessUnit();
        List<String> buList = businessUnitService.getBusinessUnitList( businessUnit );

        ValidationType validationType = ValidationType.Validation;
        String defVal = ipSetup.getDfltKeyValue();

        // validate required
        resultPair = validationService.validatePart( rec.getPartNumber(), businessUnit, validationType );
        addThisFailure( fails, resultPair, validationType, "partNumber", warningsAccepted );

        if ( StringUtils.isEmpty( rec.getFaiType() ) || "X".equals( rec.getFaiType() ) ) {
            resultPair = new ResultAndMessage();
            resultPair.setIsSuccessful( false );
            resultPair.setMessage( "FAITYPE_REQUIRED" );
            addThisFailure( fails, resultPair, validationType, "faiType", warningsAccepted );
        }
        if ( StringUtils.isEmpty( rec.getPartType() ) || "X".equals( rec.getPartType() ) ) {
            resultPair = new ResultAndMessage();
            resultPair.setIsSuccessful( false );
            resultPair.setMessage( "PARTTYPE_REQUIRED" );
            addThisFailure( fails, resultPair, validationType, "partType", warningsAccepted );
        }
        if ( StringUtils.isEmpty( rec.getOperationCode() ) || defVal.equals( rec.getOperationCode() )  ) {
            List<IpType>  list = new ArrayList<>();
            if(!isNullorEmpty(typeCode) && !isNull(typeRev)) {
                list = inspectionDAO.getIpTypes(rec.getBusinessUnit(), typeCode, typeRev);
            } else {
                list = inspectionDAO.getIpTypes(rec.getBusinessUnit());
            }
            // WARNING_ENTER_VALID_OPERATION_CODE
            int cntO = 0;
            int cntP = 0;
            for ( IpType item : list ) {
                if ( "T".equals( item.getFirstReceipt() ) ) {
                    switch ( item.getFirstArticleKeyRel() ) {
                        case "O":
                            cntO++;
                            break;
                        case "P":
                            cntP++;
                            break;
                        default:
                            break;
                    }
                }
            }
            if ( cntP == 0 && cntO > 0 ) {
                resultPair = new ResultAndMessage();
                resultPair.setIsSuccessful( false );
                resultPair.setMessage( "WARNING_ENTER_VALID_OPERATION_CODE" );
                addThisFailure( fails, resultPair, validationType, "operationCode", warningsAccepted );
            }
        }
        if(StringUtils.isEmpty(rec.getPartRevision()) && !"T".equals(ipSetup.getIgnorePartRev())) {
            resultPair = new ResultAndMessage();
            resultPair.setIsSuccessful(false);
            resultPair.setMessage("PARTREV_REQUIRED");
            addThisFailure(fails, resultPair, validationType, "partRevision", warningsAccepted);
        }

        // check for duplicate
        List<IpFirstReceipt> result = inspectionDAO.getFaiIpRecords( rec.getPartNumber(), rec.getPartRevision(), rec.getOperationCode(), buList );
        if ( result != null && result.size() > 0 ) {
            // check if my record
            boolean foundMe = false;
            for ( IpFirstReceipt item : result ) {
                //allowing the creation of FAI if reinspect is true or partial FAI
                if ( item.getIpFirstReceiptPk() == rec.getIpFirstReceiptPk() || "T".equals(item.getForceFiOnNextR()) || "P".equals(item.getFaiType())) {
                    foundMe = true;
                }
            }
            if ( ! foundMe ) {
                resultPair = new ResultAndMessage();
                resultPair.setIsSuccessful( false );
                resultPair.setMessage( "DUPLICATE_FIRST_RECEIPT" );
                addThisFailure( fails, resultPair, validationType, "operationCode", warningsAccepted );
            }
        }

        String tempMessage = "";
        if ( fails.size() > 0 ) {
            tempMessage = new ObjectMapper().writeValueAsString( fails );
        }

        return tempMessage.trim();
    }

    private void updateModified( IpFirstReceipt rec ) throws Exception {
        String loginId = userInfo.getLoginId();
        Date now = dateUtils.getCurrentUTCDate();
        rec.setDateModified( now );
        rec.setWhoModified( loginId );
    }

    private FaiDTO createFirstReceipt(FaiDTO req, IpSetup ipSetup) throws Exception {
        FaiDTO response = new FaiDTO();
        Session session = sessionFactory.openSession();
        Transaction tx = session.beginTransaction();
        tx.setTimeout(10000);
        try {

            List<String> warningsAccepted = new ArrayList<>();
            // set up defaults for not null
            if ( StringUtils.isEmpty( req.getCustomerApprovalReq() ) ) {
                req.setCustomerApprovalReq( "F" );
            }
            if ( StringUtils.isEmpty( req.getCustomerEngEval() ) ) {
                req.setCustomerEngEval( "F" );
            }
            if ( StringUtils.isEmpty( req.getCustomerOversightReq() ) ) {
                req.setCustomerOversightReq( "F" );
            }
            if ( StringUtils.isEmpty( req.getDesignChange() ) ) {
                req.setDesignChange( "F" );
            }
            if ( StringUtils.isEmpty( req.getFaiComplete() ) ) {
                req.setFaiComplete( "F" );
            }
            if ( StringUtils.isEmpty( req.getForceFiOnNextR() ) ) {
                req.setForceFiOnNextR( "F" );
            }
            if ( StringUtils.isEmpty( req.getHardCopy() ) ) {
                req.setHardCopy( "F" );
            }
            if ( StringUtils.isEmpty( req.getIsFaiAttachmentRevised() ) ) {
                req.setIsFaiAttachmentRevised( "F" );
            }
            if ( StringUtils.isEmpty( req.getIsFaiScopeTextRevised() ) ) {
                req.setIsFaiScopeTextRevised( "F" );
            }
            if ( StringUtils.isEmpty( req.getMfgInspMethods() ) ) {
                req.setMfgInspMethods( "F" );
            }
            if ( StringUtils.isEmpty( req.getMfgLocation() ) ) {
                req.setMfgLocation( "F" );
            }
            if ( StringUtils.isEmpty( req.getMfgProcesses() ) ) {
                req.setMfgProcesses( "F" );
            }
            if ( StringUtils.isEmpty( req.getMfgSources() ) ) {
                req.setMfgSources( "F" );
            }
            if ( StringUtils.isEmpty( req.getNaturalManMadeEvent() ) ) {
                req.setNaturalManMadeEvent( "F" );
            }
            if ( StringUtils.isEmpty( req.getOperationCode() ) ) {
                req.setOperationCode( ipSetup.getDfltKeyValue() );
            }
            if ( StringUtils.isEmpty( req.getProductionLapse() ) ) {
                req.setProductionLapse( "F" );
            }
            if ( StringUtils.isEmpty( req.getToolingMaterials() ) ) {
                req.setToolingMaterials( "F" );
            }
            req.setRevision( Long.valueOf( 1 ) );
            if ( StringUtils.isEmpty( req.getFaiType() ) ) {
                req.setFaiType( "X" );
            }
            if ( StringUtils.isEmpty( req.getPartType() ) ) {
                req.setPartType( "X" );
            }
            if ( req.getFaiScopeAttachGrp() == null ) {
                req.setFaiScopeAttachGrp( Long.valueOf( 0 ) );
            }
            if ( req.getIpFirstReceiptPk() == null ) {
                req.setIpFirstReceiptPk( Long.valueOf( 0 ) );
            }
            if ( req.getIpFirstRecptId() == null ) {
                req.setIpFirstRecptId( Long.valueOf( 0 ) );
            }
            if ( StringUtils.isEmpty( req.getBusinessUnit() ) ) {
                req.setBusinessUnit( userInfo.getBusinessUnit() );
            }

            if (!isNullorEmpty(req.getFaiComplete())
                    && "T".equals(req.getFaiComplete())
                    && req.getDateCompleted() == null) {
                req.setDateCompleted(utilDAO.getCurrentUTCDate());
            }

            IpFirstReceipt rec = new IpFirstReceipt();
            copyProperties( req, rec );

            // check for duplicate / required
            String errors = validateFirstReceipt( rec, warningsAccepted, ipSetup , req.getTypeCode(), req.getTypeRev());
            if ( StringUtils.isNotEmpty( errors ) ) {
                response.setMessage( errors );
                return response;
            }

            long mtsn = memoService.saveMemo( "IP", req.getBusinessUnit(), req.getFaiScope(), null );
            rec.setFaiScopeMtsn( mtsn );

            updateModified( rec );

            inspectionDAO.saveIpFirstReceipt ( session, rec );
            Long id = rec.getIpFirstRecptId();

            tx.commit();
            session.close();

            IpFirstReceipt newrec = inspectionDAO.getIpFirstReceipt( id, rec.getRevision(), rec.getBusinessUnit() );
            if ( newrec != null ) {
                copyProperties( newrec, response );
            }

        } catch (Exception e) {
            tx.rollback();
            session.close();
            throw e;
        }

        return response;
    }

    private FaiDTO updateFirstReceipt( FaiDTO req, IpSetup ipSetup) throws Exception {
        FaiDTO response = new FaiDTO();
        Session session = sessionFactory.openSession();
        Transaction tx = session.beginTransaction();
        tx.setTimeout(10000);
        try {
            List<String> warningsAccepted = new ArrayList<>();
            IpFirstReceipt rec = inspectionDAO.getIpFirstReceipt( session, req.getIpFirstReceiptPk() );

            if (!isNullorEmpty(req.getFaiComplete())
                    && "T".equals(req.getFaiComplete())
                    && req.getDateCompleted() == null) {
                req.setDateCompleted(utilDAO.getCurrentUTCDate());
            }

            copyProperties( req, rec );

            // check for duplicate / required
            String errors = validateFirstReceipt( rec, warningsAccepted, ipSetup , req.getTypeCode(), req.getTypeRev());
            if ( StringUtils.isNotEmpty( errors ) ) {
                response.setMessage( errors );
                return response;
            }

            if ( "T".equals( req.getIsFaiScopeTextRevised() ) ) {
                Long reqMtsn = req.getFaiScopeMtsn();
                if ( reqMtsn == null ) {
                    reqMtsn = Long.valueOf( 0L );
                }
                long mtsn = 0;
                if ( reqMtsn > 0 ) {
                    MemoTextIntfc memoTextIntfc = memosDAO.getMemoText(req.getBusinessUnit(), "IP", "A", reqMtsn, false );
                    if ( ! memoTextIntfc.getMemoText().equals( req.getFaiScope() ) ) {
                        mtsn = memoService.saveMemo( "IP", req.getBusinessUnit(), req.getFaiScope(), reqMtsn );
                    } else {
                        mtsn = reqMtsn;
                    }
                } else {
                    mtsn = memoService.saveMemo( "IP", req.getBusinessUnit(), req.getFaiScope(), reqMtsn );
                }
                rec.setFaiScopeMtsn( mtsn );
            }
            // increment revision
            rec.setRevision( rec.getRevision() + 1 );

            updateModified( rec );

            inspectionDAO.saveIpFirstReceipt ( session, rec );

            copyProperties( rec, response );

            response.setWorkOrder( req.getWorkOrder() );
            response.setFactoryCode( req.getFactoryCode() );
            tx.commit();
            session.close();
        } catch (Exception e) {
            tx.rollback();
            session.close();
            throw e;
        }
        return response;
    }

    @Transactional
    public FaiDTO saveFirstReceipt( FaiDTO req ) throws Exception {
        FaiDTO response = null;
        IpSetup ipSetup = inspectionDAO.getIpSetup( req.getBusinessUnit() );
        if(req.getOperationCode() != null && ipSetup.getDfltKeyValue() != req.getOperationCode() && (isNull(req.getIpsn()) || req.getIpsn()==0) ) {
            OperationCodeQueryRequestDTO opReq = new OperationCodeQueryRequestDTO();
            opReq.setOperationCode(req.getOperationCode());
            List<String> businessUnits = new ArrayList() {{
                add(req.getBusinessUnit());
            }};
            List<GOperation> validOperations = operationDAO.getOperationCodes(opReq, businessUnits);
            if(validOperations == null || validOperations.isEmpty()) {
                response = new FaiDTO();
                response.setMessage("PLEASE_ENTER_VALID_OPERATION");
                return response;
            }
        }
        logger.debug( "saveFirstReceipt getIpFirstReceiptPk: " + req.getIpFirstReceiptPk() );

        if (req.getIpsn() != null && (req.getIpsn().compareTo(0L) != 0)
                && (req.getTypeCode() == null || req.getTypeRev() == null || (req.getTypeRev().compareTo(0L) <= 0))) {

            IpRecord ipRec = inspectionDAO.getIpRecord(req.getBusinessUnit(), req.getIpsn());
            req.setTypeCode(ipRec.getTypeCode());
            req.setTypeRev(ipRec.getTypeRev());
        }
        if (req.getIpFirstReceiptPk() == null || req.getIpFirstReceiptPk() == 0) {
            response = createFirstReceipt(req, ipSetup);
        } else {
            response = updateFirstReceipt(req, ipSetup);
        }
        return response;
    }

    public FaiDTO deleteFirstReceipt( FaiDTO req ) {
        FaiDTO response = null;

        Long ipFirstReceiptPk = req.getIpFirstReceiptPk();

        if ( ipFirstReceiptPk == null || ipFirstReceiptPk == 0 ) {
            response = new FaiDTO();
            response.setMessage( "No primary key included. Unable to delete.");
        } else {

            boolean success = inspectionDAO.deleteIpFirstReceipt( ipFirstReceiptPk );

            if ( success ) {
                response = req;
            } else {
                response = new FaiDTO();
            }
        }

        return response;
    }

    public IpCriteriaDetailDropDownInfoResponseDTO getSpecCritDetailDropDownInfo(String appliesToModule){
        IpCriteriaDetailDropDownInfoResponseDTO response = new IpCriteriaDetailDropDownInfoResponseDTO();
        List<String> businessUnitList =  businessUnitService.getBusinessUnitList(userInfo.getBusinessUnit());
        response.setClassCodeList(gClassCodeDAO.getClassCodeList(businessUnitList));
        response.setDefectLocationList(defectLocationDAO.getDefectLocations(appliesToModule, businessUnitList));
        response.setInspectionLevelList(gSampleLevelsDAO.getInspectionLevelList(userInfo.getBusinessUnit(),"",""));
        response.setMethodList(gSamplePlanDAO.getSamplePlanList(businessUnitList, appliesToModule));
        response.setSkillLevelList(gInspSkillLevelDAO.getInspSkillLevelList("", "", "", "", "", appliesToModule,"T", businessUnitList));
        response.setAutoInspectionList(gAutoLevelDAO.getAutoLevelsList(userInfo.getBusinessUnit()));
        return response;
    }

    public GetAQLListResponseDTO getAqlSampleList(GetAQLListRequestDTO request){
        GetAQLListResponseDTO response = new GetAQLListResponseDTO();
        List<String> businessUnitList =  businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        response.setAqlSampleList(gAqlSampleDAO.getAQLListByPlanCode(businessUnitList, request.getPlanCode()));
        return response;
    }

    private String validateIpCriteria( IpCriteria rec, IpSetup ipSetup, boolean isCreate, List<String> warningsAccepted ) throws Exception {
        ResultAndMessage resultPair;
        Map<String, String[]> fails = new HashMap();
        String businessUnit = rec.getBusinessUnit();
        if ( warningsAccepted == null ) {
            warningsAccepted = new ArrayList<>();
        }

        if ( isCreate ) {

            ValidationType validationType = ValidationType.fromString( ipSetup.getPnValidate() );
            resultPair = validationService.validatePart( rec.getPartNumber(), businessUnit, validationType );
            addThisFailure( fails, resultPair, validationType, "partNumber", warningsAccepted );

            validationType = ValidationType.fromString( ipSetup.getOperationValidate() );
            resultPair = validationService.validateOperation( rec.getOperationCode(), businessUnit, validationType, EnumTypes.MODULE_NAME.IP, "F", null );
            addThisFailure( fails, resultPair, validationType, "operationCode", warningsAccepted );

//            These is not needed because user can enter process code only using find form so it will be always valid.
//            validationType = ValidationType.fromString( ipSetup.getPcValidate() );
//            resultPair = validationService.validateProcessCode( rec.getProcessCode(), buList, validationType, EnumTypes.MODULE_NAME.IP, false );
//            addThisFailure( fails, resultPair, validationType, "processCode", warningsAccepted );

        }

        String tempMessage = "";
        if ( fails.size() > 0 ) {
            tempMessage = new ObjectMapper().writeValueAsString( fails );
        }

        return tempMessage.trim();

    }

    private void reactivateIpSpeciicCriteria(SaveIpCriteriaRequestDTO request) throws Exception {
        IpCriteriaHist ipCriteriaHist = inspectionDAO.getIpCriteriaHistory(request.getCritRecord().getCritSn(), request.getBusinessUnit()).get(0);
        IpCriteria ipCriteria = new IpCriteria();

        PropertyHelper.copyProperties( ipCriteriaHist, ipCriteria, PropertyHelper.getNullPropertyNames( ipCriteriaHist ) );
        ipCriteria.setIpCriteriaPk(0);
        ipCriteria.setCritRev(ipCriteria.getCritRev() + 1L);

        Long instMtsnForHist = null;
        Long reviewMtsnForHist = null;

        if(ipCriteria.getInstMtsn() > 0L) {
            MemoRequestDTO memoReq = new MemoRequestDTO("IP", "A", ipCriteria.getInstMtsn(), ipCriteria.getBusinessUnit(), "T");
            String memoText = memoService.getMemoText(memoReq, ipCriteria.getBusinessUnit(), true).getText();

            long instMtsn = this.saveMemoText(memoText, ipCriteria.getBusinessUnit(), 0L);
            instMtsnForHist = this.getMtsnForMemoHist("IP", ipCriteria.getBusinessUnit(), ipCriteria.getInstMtsn());

            ipCriteria.setInstMtsn(instMtsn);
        }

        if(ipCriteria.getReviewCommentsMtsn() > 0) {
            MemoRequestDTO memoReq = new MemoRequestDTO("IP", "A", ipCriteria.getReviewCommentsMtsn(), ipCriteria.getBusinessUnit(), "T");
            String memoText = memoService.getMemoText(memoReq, ipCriteria.getBusinessUnit(), true).getText();

            long reviewMtsn = this.saveMemoText(memoText, ipCriteria.getBusinessUnit(), 0L);
            reviewMtsnForHist = this.getMtsnForMemoHist("IP", ipCriteria.getBusinessUnit(), ipCriteria.getReviewCommentsMtsn());

            ipCriteria.setReviewCommentsMtsn(reviewMtsn);
        }

        inspectionDAO.saveIpCriteriaAndHist(ipCriteria, false, instMtsnForHist, reviewMtsnForHist);
    }

    public SaveIpCriteriaRequestDTO saveIpCriteriaForMaintenanceScreen(SaveIpCriteriaRequestDTO request, boolean fromGenericIntf) throws Exception, Throwable {
        if (request.getIsReactivating()) {
            reactivateIpSpeciicCriteria(request);
            return request;
        }
        List<String> businessUnitList =  businessUnitService.getChildParentBusinessUnitList(request.getBusinessUnit());
        IpSetup ipSetup = inspectionDAO.getIpSetup( request.getBusinessUnit() );
        IpCriteria requestData = request.getCritRecord();
        IpCriteria ipCriteria = null;
        long ipCriteriaPk = 0;
        Date now = isNull(request.getTransactionDate()) ? dateUtils.getCurrentUTCDate() : request.getTransactionDate();
        IpSpecificCriteriaRequestDTO critRequest = new IpSpecificCriteriaRequestDTO();
        critRequest.setCritCode(requestData.getCritCode());
        critRequest.setOperationCode(requestData.getOperationCode());
        critRequest.setPartNumber(requestData.getPartNumber());
        critRequest.setProcessCode(requestData.getProcessCode());
        critRequest.setStepOrder(requestData.getStepOrder());
        critRequest.setStepOrderSub(requestData.getStepOrderSub());
        critRequest.setCustomer(requestData.getCustomerNumber());
        critRequest.setPartRevision(requestData.getPartRevision());
        critRequest.setBusinessUnit(requestData.getBusinessUnit());
        GetIpCriteriaHistAuditTrailResponseDTO critList = null;
        if(request.isIsUpdating()){
            ipCriteria = inspectionDAO.getIpCriteriaByCritSn(requestData.getCritSn(), requestData.getBusinessUnit());
            if(!isNull(ipCriteria)){
                ipCriteriaPk = ipCriteria.getIpCriteriaPk();
                requestData.setCritRev(ipCriteria.getCritRev()+1);
            }
            else{
                request.setMessage("IP_CRIT_NOT_FOUND");
                request.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                return request;
            }
        }
        else if(request.isIsCreating()){
            if(!isNullorEmpty(ipSetup.getDfltKeyValue())){
                String dfltKeyValue = ipSetup.getDfltKeyValue();
                if(isNullorEmpty(critRequest.getPartNumber())){
                    critRequest.setPartNumber(dfltKeyValue);
                }
                if(isNullorEmpty(critRequest.getOperationCode())){
                    critRequest.setOperationCode(dfltKeyValue);
                }
                if(isNullorEmpty(critRequest.getProcessCode())){
                    critRequest.setProcessCode(dfltKeyValue);
                }
                if(isNullorEmpty(critRequest.getCustomer())){
                    critRequest.setCustomer(dfltKeyValue);
                }
                if(dfltKeyValue.equals(requestData.getPartNumber())){
                    requestData.setPartNumber("");
                }
                if(dfltKeyValue.equals(requestData.getOperationCode())){
                    requestData.setOperationCode("");
                }
                if(dfltKeyValue.equals(requestData.getProcessCode())){
                    requestData.setProcessCode("");
                }
                if(dfltKeyValue.equals(requestData.getCustomerNumber())){
                    requestData.setCustomerNumber("");
                }
            }
            critList = inspectionDAO.getSpecificCrit(critRequest, true, businessUnitList);
            if(!isNull(critList.getIpCriteriaHistList()) &&  critList.getIpCriteriaHistList().size() > 0){
                request.setMessage("IP_CRIT_EXIST");
                request.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                return request;
            }
            ipCriteria = new IpCriteria();
        }

        if(ipCriteria != null && isNullorEmpty(request.getMessage())){
            // TODO: Validate the data based on requirements
            org.springframework.beans.BeanUtils.copyProperties(requestData, ipCriteria, PropertyHelper.getNullPropertyNames(request));

            if ( request.isIsCreating() ) {
                // perform validations
                String message = validateIpCriteria( ipCriteria, ipSetup, true, request.getUserAcceptedWarnings() );
                if ( StringUtils.isNotEmpty( message ) ) {
                    request.setMessage( message );
                    return request;
                }
            }
            this.initializeOrUpdateIpCrit(request, ipCriteria, ipSetup);
            if(ipCriteriaPk != 0){
                ipCriteria.setIpCriteriaPk(ipCriteriaPk);
            }

            if(!isNull(ipCriteria.getIsInstTextRevised()) && ipCriteria.getIsInstTextRevised().equals("T")){
                long instMtsn = this.saveMemoText(ipCriteria.getInstText(), ipCriteria.getBusinessUnit(), ipCriteria.getInstMtsn());
                ipCriteria.setInstMtsn(instMtsn);
            }

            if(!isNull(ipCriteria.getIsReviewTextRevised()) && ipCriteria.getIsReviewTextRevised().equals("T")){
                long reviewMtsn = this.saveMemoText(ipCriteria.getReviewText(), ipCriteria.getBusinessUnit(), ipCriteria.getReviewCommentsMtsn());
                ipCriteria.setReviewCommentsMtsn(reviewMtsn);
            }

            Long instMtsnForHist = this.getMtsnForMemoHist("IP", ipCriteria.getBusinessUnit(), ipCriteria.getInstMtsn());
            Long reviewMtsnForHist = this.getMtsnForMemoHist("IP", ipCriteria.getBusinessUnit(), ipCriteria.getReviewCommentsMtsn());

            if("F".equals(ipSetup.getReqCritApproval())){
                ipCriteria.setDateApproved(now);
                ipCriteria.setCritStatus("A");
                ipCriteria.setApprovedBy("system");
                ipCriteria.setIsApprovedByModified("F");
                ipCriteria.setCompletedBy("system");
                ipCriteria.setDateCompleted(now);
            } else if(!isNull(ipCriteria.getIsApprovedByModified()) && ipCriteria.getIsApprovedByModified().equals("T")) {
                ipCriteria.setDateApproved(now);
                ipCriteria.setCritStatus("A");
                if(fromGenericIntf) {
                    ipCriteria.setApprovedBy("system");
                } else {
                    ipCriteria.setApprovedBy(userInfo.getLoginId());

                }
                ipCriteria.setIsApprovedByModified("F");
            } else {
                if("T".equals(ipSetup.getReqNewCritReadyAppr())) {
                    if(!isNull(requestData.getIsCompletedByModified()) && requestData.getIsCompletedByModified().equals("T")) {
                        ipCriteria.setDateCompleted(now);
                        if (ipCriteria.getCompletedBy() == null) {
                            if(fromGenericIntf) {
                                ipCriteria.setCompletedBy("system");
                            } else {
                                ipCriteria.setCompletedBy(userInfo.getLoginId());
                            }
                        }
                        ipCriteria.setCritStatus("W");
                        ipCriteria.setIsCompletedByModified("F");
                    } else {
                        ipCriteria.setDateApproved(null);
                        ipCriteria.setApprovedBy("");
                        ipCriteria.setCritStatus("N");
                        ipCriteria.setCompletedBy(null);
                        ipCriteria.setDateCompleted(null);
                    }
                } else {
                    ipCriteria.setDateApproved(null);
                    ipCriteria.setCritStatus("W");
                    ipCriteria.setApprovedBy(null);
                    ipCriteria.setCompletedBy("system");
                    ipCriteria.setDateCompleted(now);
                }
            }

            if(request.isIsCreating()){
                ipCriteria.setCritRev(1L);
            }

            //add SPC criteria
            if ("A".equals(ipCriteria.getCritStatus())) {
                if (!isNull(ipCriteria.getSpcCritSn()) && "V".equals(ipCriteria.getMeasurementType()) && "T".equals(ipCriteria.getMeasurementReq())) {
                    SpcCriteria spcCriteria;
                    boolean isNew = ipCriteria.getSpcCritSn() == -1;
                    if (isNew) {
                        spcCriteria = new SpcCriteria();
                    } else {
                        spcCriteria = spcDAO.getCriteria(requestData.getBusinessUnit(), ipCriteria.getSpcCritSn());
                        if (isNull(spcCriteria)) {
                            spcCriteria = new SpcCriteria();
                            isNew = true;
                        }
                    }
                    String[] excluded = {"spcCriteriaPk", "critSn", "instMtsn", "attachmentGrp", "critRev"};
                    copyProperties(ipCriteria, spcCriteria, excluded);
                    if (ipCriteria.getCritRev() != null) {
                        spcCriteria.setCritRev(ipCriteria.getCritRev());
                    } else {
                        spcCriteria.setCritRev(1);
                    }
                    ipCriteria.setSpcCritSn(spcService.createIpSpcCriteria(spcCriteria, isNew, request.getTransactionDate()));
                } else if (!isNull(ipCriteria.getSpcCritSn()) && ipCriteria.getSpcCritSn() == -1) {
                    ipCriteria.setSpcCritSn(null);
                }
            }

            ipCriteria.setCritDate(now);
            if(fromGenericIntf || request.isFromQIF()) {
                ipCriteria.setWhoModified("system");
            } else {
                ipCriteria.setWhoModified(userInfo.getLoginId());
            }

            ipCriteria.setAql(utilService.setDefaultAqlIfNull(ipCriteria.getPlanCode(), ipCriteria.getAql(), ipSetup.getAqlDflt()));

            if(request.isIsCreating()){
                if (ipCriteria.getOperationCode() == null) {
                    ipCriteria.setOperationCode("");    //Not nullable column and legacy also supports the same by populating an empty string
                }
                if (ipCriteria.getPartNumber() == null) {
                    ipCriteria.setPartNumber("");    //Not nullable column and legacy also supports the same by populating an empty string
                }
                if (ipCriteria.getProcessCode() == null) {
                    ipCriteria.setProcessCode("");    //Not nullable column and legacy also supports the same by populating an empty string
                }
                inspectionDAO.saveIpCriteriaAndHist(ipCriteria, true, instMtsnForHist, reviewMtsnForHist);
            }
            else if(request.isIsUpdating()){
                /*if(!isNull(ipCriteria.getIsApprovedByModified()) && ipCriteria.getIsApprovedByModified().equals("T")){
                    ipCriteria.setDateApproved(dateUtils.getCurrentUTCDate());
                    ipCriteria.setCritStatus("A");
                    ipCriteria.setIsApprovedByModified("F");
                }
                if(!isNull(ipCriteria.getIsCompletedByModified()) && ipCriteria.getIsCompletedByModified().equals("T")){
                    ipCriteria.setDateCompleted(dateUtils.getCurrentUTCDate());
                    ipCriteria.setCritStatus("W");
                    ipCriteria.setIsCompletedByModified("F");
                }*/
                inspectionDAO.saveIpCriteriaAndHist(ipCriteria, false, instMtsnForHist, reviewMtsnForHist);
            }
            ipCriteria.setIsReviewTextRevised("F");
            ipCriteria.setIsInstTextRevised("F");
            setMethodInCriteria(ipCriteria);

//            String[] excludedProperties = {"ndate", "isInstTextRevised","isVisibleAttachmentRevised","isDmTempAttachmentRevised","instAttachmentRevised","ipCriteriaPk","isPopupRevised"};
//                    canSave = (PropertyHelper.isModified(fetchedNcline, updatesNcline, false, excludedProperties) ||
//                            ("T".equalsIgnoreCase(ncline.getIsTextRevised()))  ||
//                            ("T".equalsIgnoreCase(ncline.getIsAttachmentRevised())) ||
//                            ("T".equalsIgnoreCase(ncline.getIsInvestTextRevised())) ||
//                            ("T".equalsIgnoreCase(ncline.getIsInvestAttachmentRevised())));

            request.setCritRecord(ipCriteria);

            if(request.getCustomElement() != null) {
                CustomElementCreateResponseDTO customElementSaveResponse = customDataCaptureService.createOrUpdateCustomElement(request.getCustomElement());
                EnableCustomDataCaptureRequestDTO customDataCaptureRequestDTO = new EnableCustomDataCaptureRequestDTO();
                customDataCaptureRequestDTO.setEnableDataCapture(false);
                customDataCaptureRequestDTO.setModuleFk(ipCriteria.getIpCriteriaPk());
                customDataCaptureRequestDTO.setModuleRev(ipCriteria.getCritRev());
                customDataCaptureRequestDTO.setModuleName("IPS");
                customDataCaptureRequestDTO.setLoginId(userInfo.getLoginId());
                List<ElementSpecificDataDTO> elementSpecData = new ArrayList<>();
                ElementSpecificDataDTO elementSpec = new ElementSpecificDataDTO();
                elementSpec.setElementId(customElementSaveResponse.getElement().getElementId());
                elementSpec.setIsRequired("T");
                elementSpecData.add(elementSpec);
                customDataCaptureRequestDTO.setElementSpecData(elementSpecData);
                customDataCaptureRequestDTO.setScreenName("ipSpecificCriteriaDetail");
                customDataCaptureRequestDTO.setBusinessUnit(userInfo.getBusinessUnit());
                customDataCaptureService.updateRecordsToElementsRelation(customDataCaptureRequestDTO);
            }
        }

        return request;
    }

    public SaveMultipleIpSpecCritRequestDTO saveMultipleIpSpecCritViaCopyWiz(SaveMultipleIpSpecCritRequestDTO request) throws Exception {
        SaveMultipleIpSpecCritRequestDTO response =  new SaveMultipleIpSpecCritRequestDTO();
        List<IpCriteria> ipCritList = new ArrayList<>();
        IpSetup ipSetup = inspectionDAO.getIpSetup( request.getBusinessUnit() );
        if(request.getIpCritList() != null && !(request.getIpCritList().isEmpty()) && !isNullorEmpty(request.getBusinessUnit())){
            for(IpCriteria ipCritRecord: request.getIpCritList()){
                ipCritRecord.setIpCriteriaPk(0);
                ipCritRecord.setBusinessUnit(request.getBusinessUnit());
                ipCritRecord.setCritRev(new Long(1));
                ipCritRecord.setWhoModified(userInfo.getLoginId());
                ipCritRecord.setCritDate(dateUtils.getCurrentUTCDate());
                ipCritRecord.setIsInstTextRevised("F");
                ipCritRecord.setIsReviewTextRevised("F");
                if ("F".equals(ipSetup.getReqCritApproval())) {
                    ipCritRecord.setDateApproved(dateUtils.getCurrentUTCDate());
                    ipCritRecord.setCritStatus("A");
                    ipCritRecord.setApprovedBy("system");
                    ipCritRecord.setCompletedBy("system");
                    ipCritRecord.setDateCompleted(dateUtils.getCurrentUTCDate());
                } else {
                    ipCritRecord.setDateApproved(null);
                    ipCritRecord.setCritStatus("W");
                    ipCritRecord.setApprovedBy(null);
                    ipCritRecord.setCompletedBy("system");
                    ipCritRecord.setDateCompleted(dateUtils.getCurrentUTCDate());
                }

                if (ipCritRecord.getInstMtsn() != null && ipCritRecord.getInstMtsn() > 0) {
                    MemoRequestDTO memoReq = new MemoRequestDTO("IP", "A", ipCritRecord.getInstMtsn(), ipCritRecord.getBusinessUnit());
                    MemoResponseDTO memoRes = this.memoService.getMemoText(memoReq, ipCritRecord.getBusinessUnit(), false);
                    ipCritRecord.setInstMtsn(this.saveMemoText(memoRes.getText(), ipCritRecord.getBusinessUnit(), null));
                }

                if (ipCritRecord.getReviewCommentsMtsn() != null && ipCritRecord.getReviewCommentsMtsn() > 0) {
                    MemoRequestDTO memoReq = new MemoRequestDTO("IP", "A", ipCritRecord.getReviewCommentsMtsn(), ipCritRecord.getBusinessUnit());
                    MemoResponseDTO memoRes = this.memoService.getMemoText(memoReq, ipCritRecord.getBusinessUnit(), false);
                    ipCritRecord.setReviewCommentsMtsn(this.saveMemoText(memoRes.getText(), ipCritRecord.getBusinessUnit(), null));
                }

                Long instMtsnForHist = this.getMtsnForMemoHist("IP", ipCritRecord.getBusinessUnit(), ipCritRecord.getInstMtsn());
                Long reviewMtsnForHist = this.getMtsnForMemoHist("IP", ipCritRecord.getBusinessUnit(), ipCritRecord.getReviewCommentsMtsn());

                //add SPC criteria
                if (ipCritRecord.getSpcCritSn() != null) {
                    createSpcCriteriaViaCopyWiz(ipCritRecord);
                }

                inspectionDAO.saveIpCriteriaAndHist(ipCritRecord, true, instMtsnForHist, reviewMtsnForHist);
                ipCritList.add(ipCritRecord);
            }
            response.setIpCritList(ipCritList);
        }
        return response;

    }

    public SaveMultipleIpSpecCritRequestDTO validateIpSpecCritList(SaveMultipleIpSpecCritRequestDTO request) throws Exception {
        SaveMultipleIpSpecCritRequestDTO response =  new SaveMultipleIpSpecCritRequestDTO();
        List<IpCriteria> ipCritList = new ArrayList<>();
        boolean duplicateFound = false;
        IpSetup ipSetup = inspectionDAO.getIpSetup( request.getBusinessUnit() );
        if(request.getIpCritList() != null && !(request.getIpCritList().isEmpty()) && !isNullorEmpty(request.getBusinessUnit())){
            for(IpCriteria ipCritRecord: request.getIpCritList()){
                IpSpecificCriteriaRequestDTO critRequest = new IpSpecificCriteriaRequestDTO();
                String message = validateIpCriteria( ipCritRecord, ipSetup, true, request.getUserAcceptedWarnings() );
                if ( StringUtils.isNotEmpty( message ) ) {
                    response.setMessage( message );
                    return response;
                }
                ipCritList.add(ipCritRecord);
                critRequest.setCritCode(ipCritRecord.getCritCode());
                critRequest.setOperationCode(ipCritRecord.getOperationCode());
                critRequest.setPartNumber(ipCritRecord.getPartNumber());
                critRequest.setProcessCode(ipCritRecord.getProcessCode());
                critRequest.setStepOrder(ipCritRecord.getStepOrder());
                critRequest.setStepOrderSub(ipCritRecord.getStepOrderSub());
                critRequest.setCustomer(ipCritRecord.getCustomerNumber());
                critRequest.setPartRevision(ipCritRecord.getPartRevision());
                critRequest.setBusinessUnit(ipCritRecord.getBusinessUnit());
                GetIpCriteriaHistAuditTrailResponseDTO critList = inspectionDAO.getSpecificCrit(critRequest, true, null);
                if(!isNull(critList.getIpCriteriaHistList()) &&  critList.getIpCriteriaHistList().size() > 0){
                    ipCritRecord.setError("T");
                    duplicateFound = true;
                }
                else {
                    ipCritRecord.setError("F");
                }
            }
            if(duplicateFound){
                response.setMessage("IP_CRIT_EXIST");
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            }
            response.setIpCritList(ipCritList);
        }
        return response;

    }

    public CriteriaUsageListResponseDTO getIpCriteriaUsage(CriteriaUsageListRequestDTO request){
        CriteriaUsageListResponseDTO response = null;
        List<String> businessUnitList =  businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        response = inspectionDAO.getIpCriteriaUsage(businessUnitList, request.getCritCode(), request.getCritSn());
        return response;
    }

    public SaveIpCommonCriteriaRequestDTO saveIpCommonCriteriaForMaintenanceScreen(SaveIpCommonCriteriaRequestDTO request) throws Exception, Throwable  {
        if(request.getIsFromApi()) {
            validationService.validateIPCommCritInput(request);
        }
        List<String> businessUnitList =  businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        Date now = isNull(request.getTransactionDate()) ? dateUtils.getCurrentUTCDate() : request.getTransactionDate();
        IpCommCritWithText requestData = request.getCritRecord();
        if(requestData.getInstMtsn() == null){
            requestData.setInstMtsn(0L);
        }
        if(requestData.getReviewCommentsMtsn() == null){
            requestData.setReviewCommentsMtsn(0L);
        }
        IpCommCrit ipCommonCriteria = null;
        long ipCommCritPk = 0;

        if(request.isIsCreating() || request.getIsReactivating()) {
            List<IpCommCrit> ipCommonCriteriaList =
                    criteriaDAO.queryIpCommonCriteriaList(
                            businessUnitList,
                            requestData.getCritCode(),
                            null,
                            null,
                            null,
                            null,
                            null,
                            null,
                            null,
                            null,
                            null,
                            null,
                            null,
                            null,
                            null,
                            null,
                            null,
                            null,
                            false,
                            null);

            if(isNull(ipCommonCriteriaList) || ipCommonCriteriaList.size() == 0) {
                ipCommonCriteria = new IpCommCrit();
            }
            else {
                request.setMessage("DUPLICATE_CRITERIA_RECORD");
                request.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                return request;
            }
        }
        else if(request.isIsUpdating()) {
            List<IpCommCrit> ipCommonCriteriaList =
                    criteriaDAO.queryIpCommonCriteriaList(
                            businessUnitList,
                            requestData.getCritCode(),
                            null,
                            null,
                            null,
                            null,
                            null,
                            null,
                            null,
                            null,
                            null,
                            null,
                            null,
                            null,
                            null,
                            null,
                            null,
                            null,
                            false,
                            null);

            if(!isNull(ipCommonCriteriaList) &&  ipCommonCriteriaList.size() > 0) {
                ipCommonCriteria = ipCommonCriteriaList.get(0);
                ipCommCritPk = ipCommonCriteria.getIpCommCritPk();
                requestData.setCritRev(ipCommonCriteria.getCritRev()+1);
            }

            else {
                request.setMessage("IP_CRIT_NOT_FOUND");
                request.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                return request;
            }
        }

        if(ipCommonCriteria != null && isNullorEmpty(request.getMessage())){
            // TODO: Validate the data based on requirements
            IpCommCrit requestIpCommonCriteria = requestData.convertToIpCommCrit();
            org.springframework.beans.BeanUtils.copyProperties(requestIpCommonCriteria, ipCommonCriteria, PropertyHelper.getNullPropertyNames(request));

            if(ipCommCritPk != 0){
                ipCommonCriteria.setIpCommCritPk(ipCommCritPk);
            }

            if(!isNull(requestData.getIsInstTextRevised()) && requestData.getIsInstTextRevised().equals("T")){
                long instMtsn = this.saveMemoText(requestData.getInstText(), requestData.getBusinessUnit(), requestData.getInstMtsn());
                ipCommonCriteria.setInstMtsn(instMtsn);
                requestData.setIsInstTextRevised("F");
            }

            if(!isNull(requestData.getIsReviewTextRevised()) && requestData.getIsReviewTextRevised().equals("T")){
                long reviewMtsn = this.saveMemoText(requestData.getReviewText(), requestData.getBusinessUnit(), requestData.getReviewCommentsMtsn());
                ipCommonCriteria.setReviewCommentsMtsn(reviewMtsn);
                requestData.setIsReviewTextRevised("F");
            }

            Long instMtsnForHist = this.getMtsnForMemoHist("IP", ipCommonCriteria.getBusinessUnit(), ipCommonCriteria.getInstMtsn());
            Long reviewMtsnForHist = this.getMtsnForMemoHist("IP", ipCommonCriteria.getBusinessUnit(), ipCommonCriteria.getReviewCommentsMtsn());

            IpSetup ipSetup = inspectionDAO.getIpSetup( request.getBusinessUnit() );
            if("F".equals(ipSetup.getReqCritApproval())){
                ipCommonCriteria.setDateApproved(now);
                ipCommonCriteria.setCritStatus("A");
                ipCommonCriteria.setApprovedBy("system");
                requestData.setIsApprovedByModified("F");
                ipCommonCriteria.setCompletedBy("system");
                ipCommonCriteria.setDateCompleted(now);
            } else if(!isNull(requestData.getIsApprovedByModified()) && requestData.getIsApprovedByModified().equals("T")) {
                ipCommonCriteria.setDateApproved(now);
                ipCommonCriteria.setCritStatus("A");
                ipCommonCriteria.setApprovedBy(userInfo.getLoginId());
                requestData.setIsApprovedByModified("F");
            } else {
                if("T".equals(ipSetup.getReqNewCritReadyAppr())) {
                    if(!isNull(requestData.getIsCompletedByModified()) && requestData.getIsCompletedByModified().equals("T")) {
                        ipCommonCriteria.setDateCompleted(now);
                        if (ipCommonCriteria.getCompletedBy() == null) {
                            ipCommonCriteria.setCompletedBy(userInfo.getLoginId());
                        }
                        ipCommonCriteria.setCritStatus("W");
                        requestData.setIsCompletedByModified("F");
                    } else {
                        ipCommonCriteria.setDateApproved(null);
                        ipCommonCriteria.setApprovedBy("");
                        ipCommonCriteria.setCritStatus("N");
                        ipCommonCriteria.setCompletedBy(null);
                        ipCommonCriteria.setDateCompleted(null);
                    }
                } else {
                    ipCommonCriteria.setDateApproved(null);
                    ipCommonCriteria.setCritStatus("W");
                    ipCommonCriteria.setApprovedBy(null);
                    ipCommonCriteria.setCompletedBy("system");
                    ipCommonCriteria.setDateCompleted(now);
                }
            }

            if(request.getIsReactivating()) {
                IpCommCritHist hist = criteriaDAO.getIpCommonCriteriaHistWithMaxRev(request.getBusinessUnit(), request.getCritRecord().getCritCode());
                ipCommonCriteria.setCritRev(hist.getCritRev() + 1L);
            }
            else if (request.isIsCreating()) {
                ipCommonCriteria.setCritRev(1L);
            }

            if("A".equals(ipCommonCriteria.getCritStatus())) {
                //create spc Criteria
                if (!isNull(ipCommonCriteria.getSpcCritSn()) && "V".equals(ipCommonCriteria.getMeasurementType()) && "T".equals(ipCommonCriteria.getMeasurementReq())) {
                    SpcCommCrit spcCriteria = new SpcCommCrit();
                    boolean isNew = ipCommonCriteria.getSpcCritSn() == -1;
                    if (isNew) {
                        spcCriteria = new SpcCommCrit();
                    } else {
                        spcCriteria = spcDAO.getComCriteria(requestData.getBusinessUnit(), ipCommonCriteria.getSpcCritSn());
                        if (isNull(spcCriteria)) {
                            spcCriteria = new SpcCommCrit();
                            isNew = true;
                        }
                    }
                    String[] excluded = {"spcCommCritPk", "critSn", "instMtsn", "attachmentGrp", "critRev"};
                    copyProperties(ipCommonCriteria, spcCriteria, excluded);
                    if (ipCommonCriteria.getCritRev() != null) {
                        spcCriteria.setCritRev(ipCommonCriteria.getCritRev());
                    } else {
                        spcCriteria.setCritRev(1);
                    }
                    ipCommonCriteria.setSpcCritSn(spcService.createIpSpcComCriteria(spcCriteria, isNew));
                } else if (!isNull(ipCommonCriteria.getSpcCritSn()) && ipCommonCriteria.getSpcCritSn() == -1) {
                    ipCommonCriteria.setSpcCritSn(null);
                }
            }

            ipCommonCriteria.setCritDate(now);
            ipCommonCriteria.setWhoModified(userInfo.getLoginId());

            ipCommonCriteria.setAql(utilService.setDefaultAqlIfNull(ipCommonCriteria.getPlanCode(), ipCommonCriteria.getAql(), ipSetup.getAqlDflt()));

            inspectionDAO.saveIpCommonCriteriaAndHist(ipCommonCriteria, request.getRequiredToolsList(), instMtsnForHist, reviewMtsnForHist, request.isIsCreating());

            org.springframework.beans.BeanUtils.copyProperties(ipCommonCriteria, requestData);

            request.setCritRecord(requestData);

            if(request.getCustomElement() != null) {
                CustomElementCreateResponseDTO customElementSaveResponse = customDataCaptureService.createOrUpdateCustomElement(request.getCustomElement());
                EnableCustomDataCaptureRequestDTO customDataCaptureRequestDTO = new EnableCustomDataCaptureRequestDTO();
                customDataCaptureRequestDTO.setEnableDataCapture(false);
                customDataCaptureRequestDTO.setModuleFk(ipCommonCriteria.getIpCommCritPk());
                customDataCaptureRequestDTO.setModuleRev(ipCommonCriteria.getCritRev());
                customDataCaptureRequestDTO.setModuleName("IPC");
                customDataCaptureRequestDTO.setLoginId(userInfo.getLoginId());
                List<ElementSpecificDataDTO> elementSpecData = new ArrayList<>();
                ElementSpecificDataDTO elementSpec = new ElementSpecificDataDTO();
                elementSpec.setElementId(customElementSaveResponse.getElement().getElementId());
                elementSpec.setIsRequired("T");
                elementSpecData.add(elementSpec);
                customDataCaptureRequestDTO.setElementSpecData(elementSpecData);
                customDataCaptureRequestDTO.setScreenName("ipCommonCriteriaDetail");
                customDataCaptureRequestDTO.setBusinessUnit(userInfo.getBusinessUnit());
                customDataCaptureService.updateRecordsToElementsRelation(customDataCaptureRequestDTO);
            }
        }

        return request;
    }

    private void initializeOrUpdateIpCrit(SaveIpCriteriaRequestDTO request, IpCriteria ipCriteria, IpSetup ipSetup) {
        if (request.isIsCreating() && !isNullorEmpty(ipSetup.getDfltKeyValue())) {
            String dfltKeyValue = ipSetup.getDfltKeyValue();
            if (isNullorEmpty(ipCriteria.getPartNumber())) {
                ipCriteria.setPartNumber(dfltKeyValue);
            }
            if (isNullorEmpty(ipCriteria.getOperationCode())) {
                ipCriteria.setOperationCode(dfltKeyValue);
            }
            if (isNullorEmpty(ipCriteria.getProcessCode())) {
                ipCriteria.setProcessCode(dfltKeyValue);
            }
            if (isNullorEmpty(ipCriteria.getCustomerNumber())) {
                ipCriteria.setCustomerNumber(dfltKeyValue);
            }
        }
    }

    private long saveMemoText(String htmlStringMemo, String businessUnit, Long instMtsn) throws InvalidParameterException, IOException{
        String instTextInRtf = isNullorEmpty(htmlStringMemo)? "" : htmlStringMemo; //htmlToRtfConverter.covertHTMLToRTF(htmlStringMemo);
        long tempMtsn;

        if (instMtsn == null) {
            tempMtsn = 0;
        } else {
            tempMtsn = instMtsn;
        }
        //TODO lgh: check to see if memo text is already the same?
        long mtsn = memosDAO.updateMemo("IP", instTextInRtf, businessUnit, tempMtsn);
        return mtsn;
    }


    public GetIpCriteriaHistAuditTrailResponseDTO getIpCriteriaHistory(IpCriteriaBaseRequestDTO request) throws Exception{
        GetIpCriteriaHistAuditTrailResponseDTO response = new GetIpCriteriaHistAuditTrailResponseDTO();
        response.setIpCriteriaHistList(inspectionDAO.getIpCriteriaHistory(request.getCritSn(), request.getBusinessUnit()));
        return response;
    }

    public GetIpCommonCriteriaHistAuditTrailResponseDTO getIpCommonCriteriaHistory(IpCommonCriteriaBaseRequestDTO request) throws Exception{
        GetIpCommonCriteriaHistAuditTrailResponseDTO response = new GetIpCommonCriteriaHistAuditTrailResponseDTO();
        response.setIpCommonCriteriaHistList(inspectionDAO.getIpCommonCriteriaHistoryList(request.getCritCode(), request.getBusinessUnit()));
        return response;
    }

    public void deleteIpCriteria(IpCriteriaBaseRequestDTO request) throws Exception{
        IpCriteria iprecord = inspectionDAO.getIpCriteriaByCritSn(request.getCritSn(), request.getBusinessUnit());
        inspectionDAO.deleteIpCriteria(iprecord);
    }

    public BaseDTO deleteIpCommonCriteria(IpCommonCriteriaBaseRequestDTO request) throws Exception{
        BaseDTO response = new BaseDTO();
        List<String> bu = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        if (canDeleteIpCommonCritList(request.getCritCode(),bu)) {
            IpCommCrit iprecord = inspectionDAO.getIpCommonCriteriaByCritCode(request.getCritCode(), request.getBusinessUnit());
            List<IpCritRequiredTools> ipCritRequiredTools = inspectionDAO.getIpCriteriaReqToolList(iprecord.getCritCode(), iprecord.getCritRev(), 0L, iprecord.getBusinessUnit());
            inspectionDAO.deleteIpCommonCriteria(iprecord, ipCritRequiredTools);
        } else {
            response.setMessage("ACTIVE_RELATION_CRITERIA_DELETE_WARNING");
        }
        return response;
    }

    public IpGetDefaultCritResponseDTO getDefaultCriteria(GetDefaultCritRequestDTO req) {
        IpGetDefaultCritResponseDTO response = new IpGetDefaultCritResponseDTO();
        if("".equals(req.getParentBu())){
            req.setParentBu(req.getBusinessUnit());
        }
        response.setCriteria(inspectionDAO.getIpCriteria(req.getCritSn(), req.getParentBu()));
        return response;
    }

    public CriteriaDetailDropDownInfoResponseDTO getIpCritDetailDropDownInfo(){
        CriteriaDetailDropDownInfoResponseDTO response = new CriteriaDetailDropDownInfoResponseDTO();
        List<String> businessUnitList =  businessUnitService.getBusinessUnitList(userInfo.getBusinessUnit());
        response.setClassCodeList(gClassCodeDAO.getClassCodeList(businessUnitList));
        response.setDefectLocationList(defectLocationDAO.getDefectLocations("IP", businessUnitList));
        response.setInspectionLevelList(gSampleLevelsDAO.getInspectionLevelList(userInfo.getBusinessUnit(),"",""));
        response.setMethodList(gSamplePlanDAO.getSamplePlanList(businessUnitList, "IP"));
        response.setSkillLevelList(gInspSkillLevelDAO.getInspSkillLevelList("", "", "", "", "", "IP","T", businessUnitList));
        return response;
    }

    @Transactional
    public IpGetDefaultCritResponseDTO updateDefaultCriteria(IpUpdateDefaultCritRequestDTO req) throws InvalidParameterException, IOException, SQLException, Exception{
        IpGetDefaultCritResponseDTO response = new IpGetDefaultCritResponseDTO();

        Session session = sessionFactory.getCurrentSession();

        IpCriteria ipCriteria = req.getCritRecord();

        if("".equals(req.getParentBu())){
            req.setParentBu(req.getBusinessUnit());
        }
        IpCriteria criteria = inspectionDAO.getIpCriteria(session, ipCriteria.getCritSn(), req.getParentBu());
        copyProperties( ipCriteria, criteria );

        if(!isNull(ipCriteria.getIsInstTextRevised()) && ipCriteria.getIsInstTextRevised().equals("T")){
            long instMtsn = memosDAO.updateMemo(session, "IP", ipCriteria.getInstText(), ipCriteria.getBusinessUnit(), ipCriteria.getInstMtsn());
            criteria.setInstMtsn(instMtsn);
        }

        criteria.setCritDate(utilDAO.getCurrentUTCDate());
        criteria.setWhoModified(userInfo.getLoginId());
        criteria.setCritRev(criteria.getCritRev() + 1);

        IpSetup ipSetup = inspectionDAO.getIpSetup( req.getBusinessUnit() );

        criteria.setAql(utilService.setDefaultAqlIfNull(criteria.getPlanCode(), criteria.getAql(), ipSetup.getAqlDflt()));

        inspectionDAO.saveIpCriteria(session, criteria);

        IpCriteriaHist histRecord = new IpCriteriaHist();
        copyProperties( criteria, histRecord );

        histRecord.setInstMtsn(this.getMtsnForMemoHist("IP", histRecord.getBusinessUnit(), histRecord.getInstMtsn()));

        session.save(histRecord);

        criteria.setIsInstTextRevised("F");

        response.setCriteria(criteria);

        return response;
    }

    public BaseDTO reverseInspectionRecord(IpReverseRequestDTO request) throws SQLException, Exception{
        BaseDTO response = new BaseDTO();
        IpRecord ipRecord = inspectionDAO.getIpRecord(request.getBusinessUnit(), request.getIpsn());
        if (!StringHelper.isNullorEmpty(request.getReversalComment())) {
            long mtsn = memoService.saveMemo("IP", request.getBusinessUnit(), request.getReversalComment(), ipRecord.getEditReversalMtsn());
            ipRecord.setEditReversalMtsn(mtsn);
        }
        if(request.getIpRecordNewStatus().equals("S")){
            ipRecord.setInspStatus(request.getIpRecordNewStatus());
            ipRecord.setRevision(ipRecord.getRevision() + 1);
            ipRecord.setDateModified(dateUtils.getCurrentUTCDate());
            ipRecord.setWhoModified(userInfo.getLoginId());
            ipRecord.setDateInsp(dateUtils.getCurrentUTCDate());
            ipRecord.setDateCompleted(null);
            inspectionDAO.saveIpRecord(ipRecord);
            if ( ipRecord.getStepOrder() != null && ipRecord.getStepOrderSub() != null ) {
                GWorkOrderOperationSteps gWorkOrderOperationStep = workOrderDAO.getGWorkOrderOperationStep(ipRecord.getWorkOrder(),
                        ipRecord.getOperationCode(), ipRecord.getStepOrder().toString(), ipRecord.getStepOrderSub().toString(), ipRecord.getBusinessUnit(), null);
                if ( !isNull(gWorkOrderOperationStep) && !isNullorEmpty(gWorkOrderOperationStep.getOperationStatus()) && "C".equals(gWorkOrderOperationStep.getOperationStatus()) ) {
                    UpdateWorkOrderOperationStepsRequestDTO gWorkOrderStep = new UpdateWorkOrderOperationStepsRequestDTO();
                    copyProperties(gWorkOrderOperationStep, gWorkOrderStep);
                    shopFloorService.reverseWorkOrderOperation(gWorkOrderStep);
                }
            }
        }
        else if(request.getIpRecordNewStatus().equals("W")){
            ipRecord.setInspStatus(request.getIpRecordNewStatus());
            ipRecord.setLotResultMtsn(new Long(0));
            ipRecord.setAttachmentGrp(0);
            ipRecord.setDateInsp(null);
            ipRecord.setRevision(ipRecord.getRevision() + 1);
            ipRecord.setDateModified(dateUtils.getCurrentUTCDate());
            ipRecord.setWhoModified(userInfo.getLoginId());

            Session session = sessionFactory.openSession();
            Transaction tx = session.beginTransaction();
            tx.setTimeout(10000);
            try {
                ipToolUsageDAO.deleteIpResultUsageTools(session, request.getBusinessUnit(), request.getIpsn());
                ipToolUsageDAO.deleteIpComponentUsageHist(session, request.getBusinessUnit(), request.getIpsn());
                inspectionDAO.deleteIpResults(session, request.getBusinessUnit(), request.getIpsn());
                inspectionDAO.deleteIpResultsAudit(session, request.getBusinessUnit(), request.getIpsn());
                inspectionDAO.deleteIpNumResult(session, request.getBusinessUnit(), request.getIpsn());
                inspectionDAO.deleteIpProcessCodes(session, request.getBusinessUnit(), request.getIpsn());
                if(ipRecord.getSerializedFrmHst().equals("F")){
                    transactionDAO.deleteIpTraceableElements(session, request.getBusinessUnit(), request.getIpsn());
                }
                inspectionDAO.deleteSpcSession(session, request.getBusinessUnit(), request.getIpsn());
                tx.commit();
                session.close();
            } catch (Exception e) {
                tx.rollback();
                session.close();
                throw e;
            }

            inspectionDAO.deleteIpRecordAuditTrail(request.getBusinessUnit(), request.getIpsn());
            inspectionDAO.saveIpRecord(ipRecord);
        }
        return response;
    }

    public IPInspectionResponseDTO ipMaintenanceSave(SaveIpMaintenanceRequestDTO req) throws Exception{
        IPInspectionResponseDTO response = new IPInspectionResponseDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList( userInfo.getBusinessUnit() );
        Date now = dateUtils.getCurrentUTCDate();

        IpRecord ipRec = new IpRecord();
        BeanUtils.copyProperties( ipRec, req.getIpRec() );

        IpRecordAudit ipRecAudit = new IpRecordAudit();
        BeanUtils.copyProperties( ipRecAudit, ipRec );

        //save ip record  ip maintenance has no validations
        inspectionDAO.saveOrUpdate(ipRec);
        //save ip history
        inspectionDAO.saveOrUpdate(ipRecAudit);

        //updateRelation process codes
        for(IpRecordToProcDTO recToProcDTO : req.getProcessCodeRel()){
            IpRecordToProc recToProc = new IpRecordToProc();
            //new or updated row
            if(recToProcDTO.getIpRecordToProcPk() == 0 || recToProcDTO.isModified()){
                GProcessCodes procCode = gProcessCodesDAO.getProcessCode(recToProcDTO.getProcessCode(), businessUnits, EnumTypes.MODULE_NAME.IP, false);
                BeanUtils.copyProperties( recToProc, procCode );
                recToProc.setIpRecordToProcPk(recToProcDTO.getIpRecordToProcPk());
                recToProc.setDateModified(dateUtils.getCurrentUTCDate());
                recToProc.setWhoModified(userInfo.getLoginId());
                inspectionDAO.saveOrUpdate(recToProc);
            }
        }

        //get Org ip transact
        List<IpTransact> orgTransList = inspectionDAO.getIpTransactionData(businessUnits, req.getIpRec().getIpsn());
        List<SerialDTO> newSerialList = new ArrayList<>();

        //check if serial already exists in ipTrans or if new
        for ( SerialDTO tempSerial : req.getSerialList() ) {
            boolean match = false;
            for ( IpTransact orgTemp :  orgTransList ) {
                if(tempSerial.getSerialNum() == orgTemp.getSerialNum()) {
                    //anything still left in this list needs to be deleted
                    orgTransList.remove(orgTemp);
                    match = true;
                }
            }
            if(!match){
                newSerialList.add(tempSerial);
            }

        }

        //delete remain list in org because they no longer exist in current list
        for ( IpTransact orgDel :  orgTransList ) {
            inspectionDAO.deleteObject(orgDel);
        }

        //add new serials to ip trans
        for ( int i = 0; i < newSerialList.size(); i++ ) {
            SerialDTO t = newSerialList.get( i );

            //set gSerial defaults
            GSerialAssign gserialAssignRec = gSerialAssignDAO.getGSerialAssignRecord(t.getSerialNum(), req.getIpRec().getPartNumber(), req.getIpRec().getBusinessUnit());
            if(gserialAssignRec != null){
                BeanUtils.copyProperties( t, gserialAssignRec );
            }

            t.setBusinessUnit( req.getIpRec().getBusinessUnit() );
            if ( t.getQuantity() == null || t.getQuantity() == BigDecimal.ZERO ) {
                t.setQuantity( BigDecimal.ONE );
            }
            t.setPartNumber( req.getIpRec().getPartNumber() );
            t.setRStatus( "A" );
            t.setUidConfirmed( "F" );
            t.setMrpStatus( "O" );
            t.setWhoResp( userInfo.getLoginId() );
            t.setDateTransact( now );
            t.setIpTransactSn( 0L );
            t.setIpsn(req.getIpRec().getIpsn());
            t.setBusinessUnit(req.getIpRec().getBusinessUnit());

            IpTransact ipTrans = new IpTransact();
            BeanUtils.copyProperties( ipTrans, t );
            inspectionDAO.saveOrUpdate(ipTrans);
        }



        if(isNullorEmpty(response.getMessage())){
            IPInspectDetailRequestDTO respRequest = new IPInspectDetailRequestDTO(req.getIpRec().getIpRecordPk(), false, req.getIpRec().getBusinessUnit(), req.getIpRec().getIpsn());
            response = getIPInspectDetail(respRequest);
        }
        return response;
    }

    public  GStandardDeviation getStandardDeviation(String inspectLevel, String businessUnit, BigDecimal lotQty) {
        GStandardDeviation response = new GStandardDeviation();
        String letter = receivingInspectionService.getSampleLetter(null, businessUnit, inspectLevel, lotQty);
        if (letter != null) {
            response = inspectionDAO.getStandardDeviation(letter, inspectLevel, businessUnit);
        }
        return response;
    }

    //Sample Size calculation
    public  BigDecimal getSampleSizeByCalulation(Session session, String planCode, String currentLevel, String inspectLevel, BigDecimal aql, String businessUnit, Long percentQty, String measurementType, BigDecimal lotQty) {
        BigDecimal sampleSize = BigDecimal.ZERO;
        String letter = null;
        //BigDecimal pq;
        GAqlSample gas;
        BigDecimal quotient;

        switch(planCode) {
            case "%":
//                pq = percentQty;
//                sampleSize = lotQty.multiply(percentQty).divide(BigDecimal.valueOf(100), RoundingMode.CEILING);
                /* Calcualte all the values using BigDecimal calculation to avoid exception while saving the value */
                quotient = new BigDecimal(percentQty).divide(new BigDecimal(100), 4, RoundingMode.HALF_UP);
                sampleSize = lotQty.multiply(quotient);
                break;
            case "F":
                sampleSize = new BigDecimal(percentQty);
                break;
            case "AUTO":
                GAutoLevel autoLevel;
                if(session != null) {
                    autoLevel = gAutoLevelDAO.getAutoLevel(session, currentLevel, businessUnit);
                } else {
                    autoLevel = gAutoLevelDAO.getAutoLevel(currentLevel, businessUnit);
                }
                if (autoLevel != null) {
                    switch(autoLevel.getPlanCode()) {
                        case "%":
                            //pq = new BigDecimal(autoLevel.getPercentQty());
//                        sampleSize = lotQty.multiply(pq).divide(BigDecimal.valueOf(100), RoundingMode.CEILING);
                            quotient = new BigDecimal(autoLevel.getPercentQty()).divide(new BigDecimal(100), 4, RoundingMode.HALF_UP);
                            sampleSize = lotQty.multiply(quotient);
                            break;
                        case "F":
                            sampleSize = new BigDecimal(autoLevel.getPercentQty());
                            break;
                        default:
                            sampleSize = BigDecimal.ZERO;
                            break;
                    }
                }
                break;
            case "Z14":
                letter = receivingInspectionService.getSampleLetter(session, businessUnit, inspectLevel, lotQty);
                if(session != null) {
                    gas = gAqlSampleDAO.getGAqlSample(session, businessUnit, aql, currentLevel, letter, null);
                } else {
                    gas = gAqlSampleDAO.getGAqlSample(businessUnit, aql, currentLevel, letter, null);
                }
                sampleSize = (gas != null ? BigDecimal.valueOf(gas.getSampleSize()) : BigDecimal.ZERO);
                break;
            case "1916":
                letter = receivingInspectionService.getSampleLetter(session, businessUnit, inspectLevel, lotQty);
                if(session != null) {
                    gas = gAqlSampleDAO.getGAqlSample(session, businessUnit, null, inspectLevel, letter, measurementType);
                } else {
                    gas = gAqlSampleDAO.getGAqlSample(businessUnit, null, inspectLevel, letter, measurementType);
                }
                sampleSize = (gas != null ? BigDecimal.valueOf(gas.getSampleSize()) : BigDecimal.ZERO);
                break;
            default:
                letter = receivingInspectionService.getSampleLetter(session, businessUnit, inspectLevel, lotQty);
                if(session != null) {
                    gas = gAqlSampleDAO.getGAqlSample(session, businessUnit, aql, planCode, letter, null);
                } else {
                    gas = gAqlSampleDAO.getGAqlSample(businessUnit, aql, planCode, letter, null);
                }
                sampleSize = (gas != null ? BigDecimal.valueOf(gas.getSampleSize()) : BigDecimal.ZERO);
                break;
        }
        if(sampleSize.compareTo(lotQty) > 0) {
            sampleSize = lotQty;
        }
        if(sampleSize.compareTo(BigDecimal.ZERO) < 0) {
            sampleSize = BigDecimal.ZERO;
        }
        return sampleSize;
    }

    private String getCurrentLevel(Session session, String planCode, String busUnit, IpMaster ipMaster, IpSetup ipSetup) {
        String currentLevel = null;
        switch(planCode) {
            case "%":
                return null;
            case "F":
                return null;
            case "AUTO":
                if(ipMaster != null) {
                    IpSampLevel sl = null;
                    if(session != null) {
                        sl = inspectionDAO.getIpSampLevel(session, ipMaster.getIpMasterPk(), planCode, busUnit);
                    } else {
                        sl = inspectionDAO.getIpSampLevel(ipMaster.getIpMasterPk(), planCode, busUnit);
                    }
                    currentLevel = (sl == null ? null : sl.getCurrLevel());
                }
                if(currentLevel == null) {
                    currentLevel = ipSetup.getIpInitAutoLevel();
                }
                break;
            case "Z14":
                if(ipMaster != null) {
                    IpSampLevel sl = null;
                    if(session != null) {
                        sl = inspectionDAO.getIpSampLevel(session, ipMaster.getIpMasterPk(), planCode, busUnit);
                    } else {
                        sl = inspectionDAO.getIpSampLevel(ipMaster.getIpMasterPk(), planCode, busUnit);
                    }
                    currentLevel = (sl == null ? null : sl.getCurrLevel());
                }
                if(currentLevel == null) {
                    currentLevel = ipSetup.getZ14InitSampLvl();
                }
                break;
            case "1916":
                if(ipMaster != null) {
                    IpSampLevel sl = null;
                    if(session != null) {
                        sl = inspectionDAO.getIpSampLevel(session, ipMaster.getIpMasterPk(), planCode, busUnit);
                    } else {
                        sl = inspectionDAO.getIpSampLevel(ipMaster.getIpMasterPk(), planCode, busUnit);
                    }
                    currentLevel = (sl == null ? null : sl.getCurrLevel());
                }
                if(currentLevel == null) {
                    currentLevel = "1916N";
                }
                break;
            default:
                break;
        }

        return currentLevel;
    }

    private String getInspectionLevel(Session session, String planCode, String currentLevel, String businessUnit, String inspectionLevel) {
        String inspectLevel = null;
        switch(planCode) {
            case "%":
                // this continues to F as neither has an inspection level
            case "F":
                break;
            case "AUTO":
                // this continues to Z14, as inspection level is set the same
            case "Z14":
                if(StringUtils.isEmpty(inspectionLevel)) {
                    GAutoLevel autoLevel = null;
                    if(session != null) {
                        autoLevel = gAutoLevelDAO.getAutoLevel(session, currentLevel, businessUnit);
                    } else {
                        autoLevel = gAutoLevelDAO.getAutoLevel(currentLevel, businessUnit);
                    }
                    inspectLevel = (autoLevel == null ? null : autoLevel.getInspectionLevel());
                } else {
                    inspectLevel = inspectionLevel;
                }
                break;
            case "1916":
                if(StringUtils.equals(currentLevel, "1916N")) {
                    inspectLevel = inspectionLevel;
                } else {
                    List<GAutoLevel> milLevels;
                    if(session != null) {
                        milLevels = gAutoLevelDAO.get1916Levels(session, businessUnit);
                    } else {
                        milLevels = gAutoLevelDAO.get1916Levels(businessUnit);
                    }
                    // find index of currentLevel
                    int idx = 0;
                    for(idx = 0; idx < milLevels.size(); idx++) {
                        if(inspectionLevel.equals(milLevels.get(idx).getAutoLevel())) {
                            break;
                        }
                    }
                    if(StringUtils.equals(currentLevel, "1916R")) {
                        idx++;
                    } else {
                        idx--;
                    }
                    inspectLevel = milLevels.get(idx).getPlanCode();

                }

                break;
            default:
                inspectLevel = inspectionLevel;
                break;
        }
        return inspectLevel;
    }

    public IpRecordListResponseDTO getIpRecordsList(IpRecordsByDpmSnRequestDTO request){
        IpRecordListResponseDTO response = new IpRecordListResponseDTO();
        List<IpRecord> ipList = inspectionDAO.getInspectionRecordsByDpmSn(request.getDpmSn(), request.getBusinessUnit());
        response.setIpRecordList(ipList);
        return response;
    }

    public IpTraceableConfigurationSetupResponseDTO getIpTraceableConfigurationSetup(IpTraceableConfigurationSetupRequestDTO request) {
        IpTraceableConfigurationSetupResponseDTO response = new IpTraceableConfigurationSetupResponseDTO();
        response.setSnSetup(inspectionDAO.getIpSnSetup(request.getBusinessUnit()));
        response.setIpModuleSetup(securityDAO.getInProcessInspectionModuleData(request.getSecurityGroup(), request.getBusinessUnit()));
        return response;
    }

    public IPInspectionTraceHistListResponseDTO getTraceHistoryList(IPInspectionTraceHistRequestDTO request){
        IPInspectionTraceHistListResponseDTO response = new IPInspectionTraceHistListResponseDTO();
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        response.setIpTraceHistsList(inspectionDAO.getIpTraceableHistoryList(request.getWorkOrder(), request.getSerialNumber(), request.getPartNumber(), businessUnitList));

        return response;
    }

    public QIFUploadDTO uploadIpInspection(QIFUploadDTO request) throws Exception, Throwable {
        QIFUploadDTO response = new QIFUploadDTO();

        DocumentBuilderFactory dbf = DocumentBuilderFactory.newInstance();
        dbf.setNamespaceAware(true);
        DocumentBuilder db = dbf.newDocumentBuilder();
        Document doc = db.parse(new InputSource(new StringReader(request.getXmlString())));

        String webAppContextPath = context.getRealPath("");
        String schemaPath = webAppContextPath + File.separator + "WEB-INF" + File.separator +
                "QIF" + File.separator + "QIFApplications" + File.separator + "QIFDocument.xsd";
        QIFValidator qifValidator = new QIFValidator();
        Boolean isValidQIFFile = qifValidator.validateQIFFile(doc, schemaPath);

        if (!isValidQIFFile) {
            response.setMessage("INVALID_QIF_INSPECTION_FILE");
            return response;
        }

        doc.getDocumentElement().normalize();

        IPInspectionResponseDTO ipInspection = new IPInspectionResponseDTO();

        GBusinessUnit bu = businessUnitDAO.getGBusinessUnit( request.getBusinessUnit() );
        String ipTypeCode = bu.getIpTypeCodeDefault();
        String inspectionType = "";

        IPInspectRecord ipInspectRecord = new IPInspectRecord();
        IpType ipType = inspectionDAO.retrieveLatestIpTypeRevision(ipTypeCode, request.getBusinessUnit());

        if ( ipType != null) {
            inspectionType = ipType.getDfltNewInspType();
        } else {
            inspectionType = "L";
        }

        GItemMaster qifPartInfo = qifService.getQIFPartInfo(doc);

        ipInspectRecord.setPartNumber(qifPartInfo.getPartNumber());
        ipInspectRecord.setPartRevision(qifPartInfo.getPartRevision());
        ipInspectRecord.setTypeCode(ipTypeCode);
        ipInspectRecord.setTypeRev(ipType.getTypeRev());
        ipInspectRecord.setIptype(inspectionType);
        ipInspectRecord.setInspStatus("S");
        ipInspectRecord.setQtyAccepted( BigDecimal.ZERO );
        ipInspectRecord.setQtyMrb( BigDecimal.ZERO );

        QIFStatisticalDataDTO statisticalData = qifService.getQIFStatisticalData(doc);

        if ( !isNullorEmpty(statisticalData.getInspectionStart())) {
            String inspDate = statisticalData.getInspectionStart();
            inspDate = inspDate.replace("T", " ");
            inspDate = inspDate.replace("Z", "");
            ipInspectRecord.setDateInsp(DateUtils.getDateFromISOString(inspDate));
        }

        if ( !isNullorEmpty(statisticalData.getCustomerNumber())) {
            ipInspectRecord.setCustomerNumber(statisticalData.getCustomerNumber());
        }

        if ( isNullorEmpty(ipInspectRecord.getInspBy()) ) {
            ipInspectRecord.setInspBy(request.getLoginId());
        }

        if ( isNullorEmpty(ipInspectRecord.getStartedBy()) ) {
            ipInspectRecord.setStartedBy(request.getLoginId());
        }

        List<SerialDTO> serialDTOList = qifService.getQIFSerialNumbers(doc);

        ipInspectRecord.setLotQty(BigDecimal.valueOf(serialDTOList.size()));


        ipInspection.setIpRec(ipInspectRecord);
        ipInspection.setSerialList(serialDTOList);

        createIpRecord(ipInspection);

        return response;
    }

    public UploadIpCriteriaResponseDTO uploadIpCriteria(QIFUploadDTO request) throws Exception, Throwable {
        UploadIpCriteriaResponseDTO response = new UploadIpCriteriaResponseDTO();
        List<SaveIpCriteriaRequestDTO> savedCriteriaList = new ArrayList();
        SaveIpCriteriaRequestDTO saveCriteriaResult = new SaveIpCriteriaRequestDTO();

        DocumentBuilderFactory dbf = DocumentBuilderFactory.newInstance();
        dbf.setNamespaceAware(true);
        DocumentBuilder db = dbf.newDocumentBuilder();
        Document doc = db.parse(new InputSource(new StringReader(request.getXmlString())));

        String webAppContextPath = context.getRealPath("");
        String schemaPath = webAppContextPath + File.separator + "WEB-INF" + File.separator +
                "QIF" + File.separator + "QIFApplications" + File.separator + "QIFDocument.xsd";
        QIFValidator qifValidator = new QIFValidator();
        Boolean isValidQIFFile = qifValidator.validateQIFFile(doc, schemaPath);

        if (!isValidQIFFile) {
            response.setMessage("INVALID_QIF_CRITERIA_FILE");
            return response;
        }

        doc.getDocumentElement().normalize();

        Date now = dateUtils.getCurrentUTCDate();

        String unitOfMeasure = null;

        IpSetup ipSetup = inspectionDAO.getIpSetup( request.getBusinessUnit() );

        GItemMaster qifPartInfo = qifService.getQIFPartInfo(doc);

        List<String> businessUnits = businessUnitService.getBusinessUnitList( request.getBusinessUnit() );
        GItemMaster gItemMaster = itemDAO.getItemMaster( qifPartInfo.getPartNumber(), businessUnits );

        if ( gItemMaster != null && !isNullorEmpty(gItemMaster.getUnitOfMeasure()) ) {
            unitOfMeasure = gItemMaster.getUnitOfMeasure();
        }

        QIFTraceabilityDataDTO traceabilityData = qifService.getQIFTraceabilityInfo(doc);

        List<QIFCriteriaDataDTO> criteriaDataList = qifService.getQIFCriteriaData(doc);
        GetIpCriteriaHistAuditTrailResponseDTO critList;

        for ( int i = 0; i < criteriaDataList.size(); i++ ) {
            QIFCriteriaDataDTO criteriaData = criteriaDataList.get( i );

            IpSpecificCriteriaRequestDTO critRequest = new IpSpecificCriteriaRequestDTO();

            critRequest.setCritCode(criteriaData.getCritCode());
            critRequest.setOperationCode(ipSetup.getDfltKeyValue());
            critRequest.setProcessCode(ipSetup.getDfltKeyValue());
            if ( !isNullorEmpty(qifPartInfo.getPartNumber())) {
                critRequest.setPartNumber(qifPartInfo.getPartNumber());
            } else {
                critRequest.setPartNumber(ipSetup.getDfltKeyValue());
            }
            if ( !isNullorEmpty(qifPartInfo.getPartRevision()) && "F".equals(ipSetup.getIgnorePartRev())) {
                critRequest.setPartRevision(qifPartInfo.getPartRevision());
            }
            if ( !isNullorEmpty(traceabilityData.getCustomerNumber())) {
                critRequest.setCustomer(traceabilityData.getCustomerNumber());
            } else {
                critRequest.setCustomer(ipSetup.getDfltKeyValue());
            }
            critRequest.setBusinessUnit(request.getBusinessUnit());

            critList = inspectionDAO.getSpecificCrit(critRequest, true, null);
            if(!isNull(critList.getIpCriteriaHistList()) &&  critList.getIpCriteriaHistList().size() > 0){
                continue;
            }

            SaveIpCriteriaRequestDTO saveIpCriteriaRequest = new SaveIpCriteriaRequestDTO();
            IpCriteria ipCriteria = new IpCriteria();
            ipCriteria.setValidateAlphanumVal("F");
            ipCriteria.setFirstarticle(ipSetup.getDfltFirstarticle());
            ipCriteria.setLotByLot(ipSetup.getDfltLotByLot());
            ipCriteria.setRework(ipSetup.getDfltRework());
            ipCriteria.setEngineering(ipSetup.getDfltEngineering());

            if ( !isNullorEmpty(ipSetup.getSampMthdDflt()) ) {
                ipCriteria.setPlanCode(ipSetup.getSampMthdDflt());
            }

            if ( ipSetup.getAqlDflt() != null) {
                ipCriteria.setAql(ipSetup.getAqlDflt());
            } else {
                ipCriteria.setPercentQty(100L);
            }

            if ( !isNullorEmpty(ipSetup.getDfltClassification()) ) {
                ipCriteria.setClassification(ipSetup.getDfltClassification());
            }

            if ( !isNullorEmpty(ipSetup.getInspLevelDflt()) ) {
                ipCriteria.setInspectionLevel(ipSetup.getInspLevelDflt());
            }

            if ( !isNullorEmpty(qifPartInfo.getPartNumber())) {
                ipCriteria.setPartNumber(qifPartInfo.getPartNumber());
            } else {
                ipCriteria.setPartNumber(ipSetup.getDfltKeyValue());
            }
            if ( !isNullorEmpty(qifPartInfo.getPartRevision()) && "F".equals(ipSetup.getIgnorePartRev())) {
                ipCriteria.setPartRevision(qifPartInfo.getPartRevision());
            }

            ipCriteria.setBusinessUnit(request.getBusinessUnit());

            ipCriteria.setPeriodType("N");
            ipCriteria.setPreloadQtyType("1");
            ipCriteria.setAttachmentGrpViewable(0L);
            ipCriteria.setToolNumbersRequired("F");
            ipCriteria.setAllowAttributeSpecs("F");
            ipCriteria.setRequireRevision("F");
            ipCriteria.setReviewCommentsMtsn(0L);
            ipCriteria.setIsReviewTextRevised("F");
            ipCriteria.setHostMrpType("IMPORT");
            ipCriteria.setHostLastImportDate(now);
            ipCriteria.setPrvntIfPriorCritIncmp("F");
            ipCriteria.setWhoModified("system");
            ipCriteria.setAccountability("C");
            ipCriteria.setCritRev(1L);
            ipCriteria.setCritDate(now);
            ipCriteria.setConfigurationReportable("F");

            if ( !isNullorEmpty(unitOfMeasure)) {
                ipCriteria.setUnits2(unitOfMeasure);
            }

            if ( !isNullorEmpty(traceabilityData.getCustomerNumber())) {
                ipCriteria.setCustomerNumber(traceabilityData.getCustomerNumber());
            } else {
                ipCriteria.setCustomerNumber(ipSetup.getDfltKeyValue());
            }

            ipCriteria.setOperationCode(ipSetup.getDfltKeyValue());
            ipCriteria.setProcessCode(ipSetup.getDfltKeyValue());

            ipCriteria.setCritCode(criteriaData.getCritCode());
            ipCriteria.setMeasurementReq(criteriaData.getMeasurementReq());
            ipCriteria.setMeasurementType(criteriaData.getMeasurementType());
            ipCriteria.setToleranceType(criteriaData.getToleranceType());
            ipCriteria.setIsInstTextRevised(criteriaData.getIsInstTextRevised());

            if ("T".equals(ipCriteria.getIsInstTextRevised())) {
                ipCriteria.setInstText(criteriaData.getInstText());
            }

            if ( !isNullorEmpty(criteriaData.getCritDesc()) ) {
                ipCriteria.setCritDesc(criteriaData.getCritDesc());
            }

            if ( !isNull(criteriaData.getSpecMin()) ) {
                ipCriteria.setSpecMin(criteriaData.getSpecMin());
            }

            if ( !isNull(criteriaData.getSpecMax()) ) {
                ipCriteria.setSpecMax(criteriaData.getSpecMax());
            }

            if ( !isNullorEmpty(criteriaData.getTarget()) ) {
                ipCriteria.setTarget(new BigDecimal(criteriaData.getTarget()));
            }

            if ( !isNullorEmpty(criteriaData.getNegativeTolerance()) ) {
                ipCriteria.setNegativeTolerance(new BigDecimal(criteriaData.getNegativeTolerance()));
            }

            if ( !isNullorEmpty(criteriaData.getPositiveTolerance()) ) {
                ipCriteria.setPositiveTolerance(new BigDecimal(criteriaData.getPositiveTolerance()));
            }

            saveIpCriteriaRequest.setCritRecord(ipCriteria);
            saveIpCriteriaRequest.setBusinessUnit(request.getBusinessUnit());
            saveIpCriteriaRequest.setIsCreating(true);
            saveIpCriteriaRequest.setIsUpdating(false);
            saveIpCriteriaRequest.setFromQIF(true);

            saveCriteriaResult = saveIpCriteriaForMaintenanceScreen(saveIpCriteriaRequest, false);
            savedCriteriaList.add(saveCriteriaResult);
        }
        response.setIpCriteriaList(savedCriteriaList);
        return response;
    }

    public IpCriteriaReqToolListResponseDTO getIpCriteriaReqToolList(IpCriteriaReqToolListRequestDTO request){
        IpCriteriaReqToolListResponseDTO response = new IpCriteriaReqToolListResponseDTO();
        List<IpCritRequiredTools> results = inspectionDAO.getIpCriteriaReqToolList(request.getCritCode(),
                request.getCritRev(), request.getCritSn(), request.getBusinessUnit());
        response.setIpCritRequiredToolsList(results);
        return response;
    }

    public SaveInspectionRowRequestDTO uploadIpCriteriaResults(QIFUploadDTO request) throws Exception, Throwable {
        SaveInspectionRowRequestDTO response = new SaveInspectionRowRequestDTO();

        DocumentBuilderFactory dbf = DocumentBuilderFactory.newInstance();
        dbf.setNamespaceAware(true);
        DocumentBuilder db = dbf.newDocumentBuilder();
        Document doc = db.parse(new InputSource(new StringReader(request.getXmlString())));

        String webAppContextPath = context.getRealPath("");
        String schemaPath = webAppContextPath + File.separator + "WEB-INF" + File.separator +
                "QIF" + File.separator + "QIFApplications" + File.separator + "QIFDocument.xsd";
        QIFValidator qifValidator = new QIFValidator();
        Boolean isValidQIFFile = qifValidator.validateQIFFile(doc, schemaPath);

        if (!isValidQIFFile) {
            response.setMessage("INVALID_QIF_RESULT_FILE");
            return response;
        }

        doc.getDocumentElement().normalize();

        SaveInspectionRowRequestDTO inspectionData = request.getInspectionData();

        List<InspectionSaveCritDTO> inspectionCriteriaList = new ArrayList();

        //Date now = dateUtils.getCurrentUTCDate();

        IpRecord ipRecord = inspectionDAO.getIpRecord(inspectionData.getBusinessUnit(), inspectionData.getIpsn() );

        IpType ipType = inspectionDAO.getIpType( ipRecord.getTypeCode(), ipRecord.getTypeRev(), ipRecord.getBusinessUnit() );

        IpSetup ipSetup = inspectionDAO.getIpSetup( request.getBusinessUnit() );

        QIFMeasurementResponseDTO measurementResponse = qifService.getQIFMeasurementData(doc);

        List<QIFMeasurementDataDTO> measurementDataList = measurementResponse.getMeasurementDataList();
        Map<String, Long> passQuantities = measurementResponse.getPassQuantities();
        Map<String, Long> failQuantities = measurementResponse.getFailQuantities();

        GetIpCriteriaHistAuditTrailResponseDTO critList;

        StringBuilder missingCriteria = new StringBuilder();

        Map<String, IpCriteriaHist> specificCriteriaDataMap = new HashMap();
        IpCriteriaHist specificCriteriaData;
        Long critSn;

        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits( request.getBusinessUnit() );


        for ( int i = 0; i < measurementDataList.size(); i++ ) {
            //first check to make sure all the measurement have matching Specific Criteria
            QIFMeasurementDataDTO measurementData = measurementDataList.get(i);

            IpSpecificCriteriaRequestDTO critRequest = new IpSpecificCriteriaRequestDTO();

            critRequest.setCritCode(measurementData.getCritCode());
            if ( !isNullorEmpty(ipRecord.getOperationCode())) {
                critRequest.setOperationCode(ipRecord.getOperationCode());
            } else {
                critRequest.setOperationCode(ipSetup.getDfltKeyValue());
            }
            if ( !isNullorEmpty(ipRecord.getProcessCode())) {
                critRequest.setProcessCode(ipRecord.getProcessCode());
            } else {
                critRequest.setProcessCode(ipSetup.getDfltKeyValue());
            }
            if ( !isNullorEmpty(ipRecord.getPartNumber())) {
                critRequest.setPartNumber(ipRecord.getPartNumber());
            } else {
                critRequest.setPartNumber(ipSetup.getDfltKeyValue());
            }
            //When adding specific criteria to the system, if Ignore Part Revision is active, the part revision
            //is not populated on the criteria. We need to use the same logic when searching for the criteria.
            //If Ignore Part Revision is active we need to ignore the part revision when searching for the criteria.
            if ( !isNullorEmpty(ipRecord.getPartRevision()) && "F".equals(ipSetup.getIgnorePartRev())) {
                critRequest.setPartRevision(ipRecord.getPartRevision());
            }
            if ( !isNullorEmpty(ipRecord.getCustomerNumber())) {
                critRequest.setCustomer(ipRecord.getCustomerNumber());
            } else {
                critRequest.setCustomer(ipSetup.getDfltKeyValue());
            }
            critRequest.setBusinessUnit(request.getBusinessUnit());

            critList = inspectionDAO.getSpecificCriteriaForImport(critRequest, businessUnits, ipSetup.getDfltKeyValue());

            if(!isNull(critList.getIpCriteriaHistList()) &&  critList.getIpCriteriaHistList().size() > 0){
                if (critList.getIpCriteriaHistList().size() == 1) {
                    specificCriteriaData = critList.getIpCriteriaHistList().get(0);
                    specificCriteriaDataMap.put(measurementData.getCritCode(), specificCriteriaData);
                }
            } else {
                if (missingCriteria.length() == 0) {
                    missingCriteria.append("Unable to Import all Criteria Results. The following Specific Criteria could not be found: ");
                }
                missingCriteria.append("\n");
                missingCriteria.append(measurementData.getCritCode());
            }
        }

        if (missingCriteria.length() > 0) {
            response.setMessage(missingCriteria.toString());
            return response;
        }


        for ( int i = 0; i < measurementDataList.size(); i++ ) {
            //now populate all the data
            QIFMeasurementDataDTO measurementData = measurementDataList.get(i);

            InspectionSaveCritDTO ipCriteriaData = new InspectionSaveCritDTO();

            IpResult ipResult = null;

            critSn = specificCriteriaDataMap.get(measurementData.getCritCode()).getCritSn();
            ipResult = inspectionDAO.getIpResult(request.getBusinessUnit(), ipRecord.getIpsn(), measurementData.getCritCode(), critSn, "S");

            if (ipResult != null) {
                BeanUtils.copyProperties(ipCriteriaData, ipResult);
                ipCriteriaData.setCritSN(ipResult.getCritSn());
                ipCriteriaData.setPk(ipResult.getIpResultPk());
            } else {
                //we need to add the criteria to the inspection
                specificCriteriaData = specificCriteriaDataMap.get(measurementData.getCritCode());
                InsertCommonCriteriaRequestDTO insertCriteriaRequest = new InsertCommonCriteriaRequestDTO();

                insertCriteriaRequest.setIpsn(ipRecord.getIpsn());
                insertCriteriaRequest.setLotQty(ipRecord.getLotQty());
                insertCriteriaRequest.setSerialNumbers(inspectionData.getSerialNumbers());

                BeanUtils.copyProperties(ipCriteriaData, specificCriteriaData);

                IpMaster ipMaster = inspectionDAO.getIpMasterRecord(ipRecord.getPartNumber(), ipRecord.getOperationCode(), ipRecord.getBusinessUnit());
                String currentLevel = this.getCurrentLevel(null, specificCriteriaData.getPlanCode(), request.getBusinessUnit(), ipMaster, ipSetup);
                String inspectLevel = this.getInspectionLevel(null, specificCriteriaData.getPlanCode(), currentLevel, request.getBusinessUnit(), specificCriteriaData.getInspectionLevel());

                BigDecimal sampleSize = this.getSampleSizeByCalulation(null, specificCriteriaData.getPlanCode(), currentLevel, inspectLevel,
                        specificCriteriaData.getAql(), request.getBusinessUnit(), specificCriteriaData.getPercentQty(),
                        specificCriteriaData.getMeasurementType(), ipRecord.getLotQty());
                ipCriteriaData.setSampleSize(sampleSize);

                if ("1916".equals(specificCriteriaData.getPlanCode())  && "V".equals(specificCriteriaData.getMeasurementType())) {
                    GStandardDeviation standardDeviation = this.getStandardDeviation(inspectLevel, request.getBusinessUnit(), ipRecord.getLotQty());
                    if (standardDeviation != null ) {
                        if (specificCriteriaData.getSpecMin() != null || specificCriteriaData.getSpecMax() != null) {
                            ipCriteriaData.setkCriterion(standardDeviation.getKvalue());
                        }
                        if (specificCriteriaData.getSpecMin() != null && specificCriteriaData.getSpecMax() != null) {
                            ipCriteriaData.setfCriterion(standardDeviation.getFvalue());
                        }
                    }
                }

                ipCriteriaData.setOriginatingBusinessUnit(request.getBusinessUnit());
                ipCriteriaData.setCritType("S");
                ipCriteriaData.setCritSN(critSn);
                ipCriteriaData.setResultAttachmentGrp(0L);
                ipCriteriaData.setFaiComplete("F");
                ipCriteriaData.setBusinessUnit(request.getBusinessUnit());
                ipCriteriaData.setRevision(1L);

                insertCriteriaRequest.setIpCrit(ipCriteriaData);

                InsertCommonCriteriaResponseDTO insertedCriteria = this.insertCommonCriteria(insertCriteriaRequest);
                ipCriteriaData.setPk(insertedCriteria.getIpCrit().get(0).getPk());
            }

            if (specificCriteriaDataMap.containsKey(measurementData.getCritCode())){
                ipCriteriaData.setMeasurementType(specificCriteriaDataMap.get(measurementData.getCritCode()).getMeasurementType());
            }

            IpNumResult ipNumResultRequest = new IpNumResult();
            IpNumResult ipNumResultData = new IpNumResult();

            ipNumResultRequest.setIpsn(ipRecord.getIpsn());
            ipNumResultRequest.setCritCode(measurementData.getCritCode());
            ipNumResultRequest.setCritSn(critSn);
            if ( !isNullorEmpty(measurementData.getSerialNumber())) {
                ipNumResultRequest.setSerialNum(measurementData.getSerialNumber());
            }
            if ( !isNullorEmpty(ipCriteriaData.getMeasurementType())) {
                ipNumResultRequest.setMeasurementType(ipCriteriaData.getMeasurementType());
            }
            ipNumResultRequest.setBusinessUnit(request.getBusinessUnit());

            ipNumResultData = inspectionDAO.getIpNumResultForImport(ipNumResultRequest);

            BeanUtils.copyProperties(ipCriteriaData, ipNumResultData);

            ipCriteriaData.setLoginID(request.getLoginId());
            ipCriteriaData.setWhoModified(request.getLoginId());

            if ( !isNullorEmpty(measurementData.getSerialNumber())) {
                ipCriteriaData.setSerialNumber(measurementData.getSerialNumber());
                ipCriteriaData.setPassQty(BigDecimal.valueOf(measurementData.getPassQty()));
                ipCriteriaData.setFailQty(BigDecimal.valueOf(measurementData.getFailQty()));
            } else {
                if (passQuantities != null && passQuantities.containsKey(measurementData.getCritCode())) {
                    ipCriteriaData.setPassQty(BigDecimal.valueOf(passQuantities.get(measurementData.getCritCode())));
                }
                if (failQuantities != null && failQuantities.containsKey(measurementData.getCritCode())) {
                    ipCriteriaData.setFailQty(BigDecimal.valueOf(failQuantities.get(measurementData.getCritCode())));
                }
            }

            if ("PASS".equals(measurementData.getAttribute())) {
                ipCriteriaData.setOperationStatus(ipType.getDfltCritStatusOnPass());
            }

            if ("FAIL".equals(measurementData.getAttribute())) {
                ipCriteriaData.setOperationStatus(ipType.getDfltCritStatusOnFail());
            }

            if ("A".equals(ipCriteriaData.getMeasurementType()) &&
                    ("PASS".equals(measurementData.getAttribute()) ||
                            "FAIL".equals(measurementData.getAttribute()))) {
                ipCriteriaData.setAttribute(measurementData.getAttribute());
            }

            if ("V".equals(ipCriteriaData.getMeasurementType())){
                ipCriteriaData.setMeasure(new BigDecimal(measurementData.getMeasure()));
            }

            inspectionCriteriaList.add(ipCriteriaData);
        }

        inspectionData.setIpCrit(inspectionCriteriaList);

        inspectionData.setIsCriteriaRowSaving(true);

        this.saveInspectionRow(inspectionData, false);

        return response;

    }

    public GetCustomDataCalcRunTimeDataResponseDTO getCustomDataCalcRunTimeData(GetCustomDataCalcRunTimeDataRequestDTO req) throws Exception {
        GetCustomDataCalcRunTimeDataResponseDTO response = new GetCustomDataCalcRunTimeDataResponseDTO();
        IpNumCustDataCalcHist ipNumCustom =  inspectionDAO.getLatestRevisionIpNumCustDataCalcHistByIpNumResultFk(req.getIpNumResultPk());
        if(ipNumCustom != null){
            IpNumCustDataCalcHistDTO responseDto = new IpNumCustDataCalcHistDTO();
            String[] propertiesToIgnore = {"customDataCalc"};
            copyProperties(ipNumCustom,responseDto, propertiesToIgnore);
            Clob clobObject = ipNumCustom.getCustomDataCalc();
            String clobString = clobObject.getSubString(1, (int) clobObject.length());
            responseDto.setCustomDataCalc(clobString);
            response.setCustomData(responseDto);
        } else {
            response.setCustomData(null);
        }
        return response;
    }

    public SaveIpNumCustDataCalcHistResponseDTO saveIpNumCustDataCalcHist(SaveIpNumCustDataCalcHistRequestDTO req) throws Exception {
        SaveIpNumCustDataCalcHistResponseDTO response = new SaveIpNumCustDataCalcHistResponseDTO();
        IpNumCustDataCalcHistDTO ipNumCustomDto = req.getIpNumCustDataCalc();
        IpNumCustDataCalcHist newIpNumCustom = new IpNumCustDataCalcHist();
        String[] propertiesToIgnore = {"customDataCalc","ipNumCustDataCalcHistPk","revision","dateModified","whoModified"};
        copyProperties(ipNumCustomDto, newIpNumCustom, propertiesToIgnore);
        newIpNumCustom.setIpNumCustDataCalcHistPk(0);
        newIpNumCustom.setRevision(ipNumCustomDto.getRevision()+1);
        newIpNumCustom.setWhoModified(userInfo.getLoginId());
        newIpNumCustom.setDateModified(dateUtils.getCurrentUTCDate());
        IpNumCustDataCalcHist responseIpNumCustom = inspectionDAO.saveIpNumCustDataCalcHist(newIpNumCustom,ipNumCustomDto.getCustomDataCalc());
        if(responseIpNumCustom != null) {
            IpNumCustDataCalcHistDTO responseDto = new IpNumCustDataCalcHistDTO();
            String[] propertiesToIgnoreUp = {"customDataCalc"};
            copyProperties(responseIpNumCustom,responseDto,propertiesToIgnoreUp);
            Clob clobObject = responseIpNumCustom.getCustomDataCalc();
            String clobString = clobObject.getSubString(1, (int) clobObject.length());
            responseDto.setCustomDataCalc(clobString);
            response.setIpNumCustDataCalcHist(responseDto);
        } else {
            response = null;
        }
        return response;
    }


    public void addNewIpNumCustomDataCalc(InspectionCriteriaDTO dto, IpNumResult ipNumResult) throws SQLException, Exception {

        long critPk = 0;
        String moduleName = "";
        String screenName = "";
        if(dto.getCritSN() > 0) {
            //This is  a specific criteria
            IpCriteria specificCriteria = inspectionDAO.getIpCriteriaByCritSn(dto.getCritSN(), dto.getBusinessUnit());
            if(specificCriteria != null) {
                critPk = specificCriteria.getIpCriteriaPk();
            }
            moduleName = "IPS";
            screenName = "ipSpecificCriteriaDetail";

        } else {
            //This is a common criteria
            IpCommCrit commonCriteria = inspectionDAO.getIpCommonCriteriaByCritCode(dto.getCritCode(),dto.getBusinessUnit());
            if(commonCriteria != null) {
                critPk = commonCriteria.getIpCommCritPk();
            }
            moduleName = "IPC";
            screenName = "ipCommonCriteriaDetail";
        }

        GUiCustomRecords guiCustomRecord = customElementDAO.getLatestCustomRecord(critPk, moduleName);
        long customRecordPk = (guiCustomRecord != null) ?  guiCustomRecord.getGUiCustomRecordsPk() : 0;
        List<GUiRecordsToElements> recordsToElements = customElementDAO.getElementsByCustomRecord(customRecordPk, screenName);
        if(recordsToElements != null && recordsToElements.size() > 0) {
            List<Object> objectsToSave = new ArrayList();
            for(GUiRecordsToElements record: recordsToElements) {
                long gUiElementId = record.getGUiElementsPk();
                Long gUiElementRev = record.getgUiElementsRevision();
                GUiElements guiElement = customElementDAO.getGUiElementOfSpecificRevision(gUiElementId, gUiElementRev);
                if(guiElement != null && !isNullorEmpty(guiElement.getElementType()) && guiElement.getElementType().equals("customDataCalculation")) {
                    IpNumCustDataCalcHist ipNumCustom = new IpNumCustDataCalcHist();
                    ipNumCustom.setIpNumCustDataCalcHistPk(0);
                    ipNumCustom.setWhoModified(userInfo.getLoginId());
                    ipNumCustom.setDateModified(dateUtils.getCurrentUTCDate());
                    ipNumCustom.setCritFk(critPk);
                    ipNumCustom.setRevision(1);
                    ipNumCustom.setgUiElementsFk(guiElement.getGUiElementsPk());
                    ipNumCustom.setElementId(guiElement.getElementId());
                    ipNumCustom.setBusinessUnit(dto.getBusinessUnit());
                    ipNumCustom.setCustomDataCalc(guiElement.getAttributes());
                    ipNumCustom.setIpNumResultFk(ipNumResult.getIpNumResultPk());
                    ipNumCustom.setModuleName(moduleName);
                    objectsToSave.add(ipNumCustom);
                }
            }
            if(objectsToSave.size() > 0) {
                customElementDAO.saveOrUpdateObjects(objectsToSave);
            }
        }
    }

    public ReportResponseDTO generateRiReport(Long ipsn, String businessUnit, List <Long> attachmentList) throws Exception {
        ReportResponseDTO response = new ReportResponseDTO();
        String webAppContextPath = context.getRealPath("");
        String compiledReportFilePath = webAppContextPath + File.separator+"WEB-INF"+File.separator+"reports"+File.separator+"ipInProcessInspectionReport" + File.separator + "IPInProcessInspectionReport.jasper";
        IPInspectDetailRequestDTO request = new IPInspectDetailRequestDTO();
        request.setIpsn(ipsn);
        request.setBusinessUnit(businessUnit);
        request.setLockRecord(false);
        response = this.fillRiReport(compiledReportFilePath, request, attachmentList);
        return response;
    }

    public ReportResponseDTO fillRiReport(String compiledReportFilePath, IPInspectDetailRequestDTO request, List <Long> attachmentList) throws Exception {
        IPInspectionResponseDTO ipRecordDetail = getIPInspectDetail(request);
//        BigDecimal ipsn = null;
//        String receiverNu=null;
        Map parameters = new HashMap();
        List<IPInspectRecord> ipRecordDataSource = new ArrayList<>();
        if(!isNull(ipRecordDetail)){
            List <String> attachmentFileNames = new ArrayList<>();
            String inspectorRemarks = "";
            List <IpCriteriaSubReportDTO> ipCriteriaSubReportList = new ArrayList<>();
            IPInspectRecord ipRecord = ipRecordDetail.getIpRec();
            ipRecordDataSource.add(ipRecord);
            AttachmentRequestDTO attachmentRequest = new AttachmentRequestDTO();
            attachmentRequest.setAttachmentGrp(ipRecord.getAttachmentGrp());
            attachmentRequest.setModuleType("IP");
            attachmentRequest.setrStatus("A");
            attachmentRequest.setBusinessUnit(ipRecord.getBusinessUnit());
            attachmentList.add(ipRecord.getAttachmentGrp());
            List<AttachmentResponseDTO> attachments= attachmentsDAO.getAttachmentList(attachmentRequest);
            for (AttachmentResponseDTO attachment : attachments) {
                attachmentFileNames.add(attachment.getFilename());
            }
            if (!isNull(ipRecord.getLotResultMtsn())) {
                MemoRequestDTO memoRequest = new MemoRequestDTO();
                memoRequest.setModuleType("IP");
                memoRequest.setMtsn(ipRecord.getLotResultMtsn());
                memoRequest.setrStatus("A");
                memoRequest.setBusinessUnit(ipRecord.getBusinessUnit());
                MemoResponseDTO memoResponseDTO = memoService.getMemoText( memoRequest, ipRecord.getBusinessUnit(), false );
                if (!isNull(memoResponseDTO) && !isNullorEmpty(memoResponseDTO.getText())) {
                    inspectorRemarks = utilService.removeImageTagFromHtml(memoResponseDTO.getText());
                }
            }
            for (InspectionCriteriaDTO ipCriteria : ipRecordDetail.getSpecificCriteriaDTOList()) {
                IpCriteriaSubReportDTO ipCriteriaRecord = new IpCriteriaSubReportDTO();
                BeanUtils.copyProperties( ipCriteriaRecord, ipCriteria );
                attachmentRequest.setAttachmentGrp(ipCriteria.getAttachmentGrp());
                attachmentRequest.setModuleType("IP");
                attachmentRequest.setrStatus("A");
                attachmentRequest.setBusinessUnit(ipRecord.getBusinessUnit());
                attachmentList.add(ipCriteria.getAttachmentGrpViewable());
                attachmentList.add(ipCriteria.getAttachmentGrp());
                attachmentList.add(ipCriteria.getResultAttachmentGrp());
                attachments= attachmentsDAO.getAttachmentList(attachmentRequest);
                List <String> attachmentFileNamesForCriteriaSubReport = new ArrayList<>();
                for (AttachmentResponseDTO attachment : attachments) {
                    attachmentFileNamesForCriteriaSubReport.add(attachment.getFilename());
                }
                ipCriteriaRecord.setAttachmentList(attachmentFileNamesForCriteriaSubReport);
                List<IpNumResult> ipNumResultRecords = inspectionDAO.getIpNumResultByCrit(ipRecord.getIpsn(),
                        ipRecord.getBusinessUnit(), ipCriteria.getCritCode(), ipCriteria.getCritSN(), ipCriteria.getCritType());
                List <IpMeasurementDetailSubReportDTO> measurementDetailDataSource = new ArrayList<>();
                for (IpNumResult ipNumResult : ipNumResultRecords) {
                    IpMeasurementDetailSubReportDTO measurementDetail = new IpMeasurementDetailSubReportDTO();
                    measurementDetail.setCritCode(ipCriteria.getCritCode());
                    measurementDetail.setMeasure(ipNumResult.getMeasure());
                    measurementDetail.setPiece(ipNumResult.getPiece());
                    measurementDetail.setSerialNum(ipNumResult.getSerialNum());
                    measurementDetail.setMin(ipCriteria.getSpecMin());
                    measurementDetail.setMax(ipCriteria.getSpecMax());
                    measurementDetail.setTarget(ipCriteria.getTarget());
                    measurementDetailDataSource.add(measurementDetail);
                }
                ipCriteriaRecord.setIpMeasurementDetailRecords(measurementDetailDataSource);
                ipCriteriaSubReportList.add(ipCriteriaRecord);
            }

            List <IPLotResultSubReportDTO> ipLotResultRecords = new ArrayList<>();
            IPLotResultSubReportDTO ipLotResultrecord = new IPLotResultSubReportDTO();
            ipLotResultrecord.setLotQty(ipRecord.getLotQty());
            ipLotResultrecord.setQtyAccepted(ipRecord.getQtyAccepted());
            ipLotResultrecord.setQtyScrap(ipRecord.getQtyScrap());
            ipLotResultrecord.setQtyMrb(ipRecord.getQtyMrb());
            ipLotResultrecord.setDateCompleted(ipRecord.getDateCompleted());
            ipLotResultrecord.setDateInsp(ipRecord.getDateInsp());
            ipLotResultrecord.setInspBy(ipRecord.getInspBy());
            ipLotResultrecord.setCountry(ipRecord.getCountry());
            ipLotResultrecord.setAdditionalChanges(ipRecord.getAdditionalChanges());
            ipLotResultrecord.setNcList(ipRecordDetail.getLinkedNcRecords());
            ipLotResultRecords.add(ipLotResultrecord);
            JRBeanCollectionDataSource ipCriteriaSubReportDataSource = new JRBeanCollectionDataSource(ipCriteriaSubReportList);
            JRBeanCollectionDataSource ipLotResultSubReportDataSource = new JRBeanCollectionDataSource(ipLotResultRecords);
            JRBeanCollectionDataSource ipTraceabilityDataSource = new JRBeanCollectionDataSource(ipRecordDetail.getSerialList());
            parameters.put("ipInspectionCriteriaRecords", ipCriteriaSubReportDataSource);
            parameters.put("remarks", inspectorRemarks);
            parameters.put("attachmentList", attachmentFileNames);
            parameters.put("ipLotResultData", ipLotResultSubReportDataSource);
            parameters.put("ipTraceabilityRecords", ipTraceabilityDataSource);
        }

        JRBeanCollectionDataSource ipReportDataSource = new JRBeanCollectionDataSource(ipRecordDataSource);
        parameters.put("reportHeader", "In-Process Inspection");

        long start = System.currentTimeMillis();
        JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters, ipReportDataSource);
        System.out.println("Report filling time : "+ (System.currentTimeMillis() - start));
        ReportResponseDTO response = new ReportResponseDTO();
        reportService.exportToPdf(jasperPrint, response, "Receiving Inspection.pdf");

        return response;

    }

    public IPOfflineInspectionListResponseDTO getIpOfflineInspectDetailList(IPOfflineInspectDetailRequestDTO request) {
        IPOfflineInspectionListResponseDTO response = new IPOfflineInspectionListResponseDTO();
        List <IPInspectionResponseDTO>  ipResponseList = new ArrayList<>();
        if (!isNull(request.getIpRecordPkList()) && request.getIpRecordPkList().size() > 0 &&
                !isNull(request.getIpsnList()) && request.getIpsnList().size() > 0){
            for (int i = 0; i < request.getIpsnList().size(); i++){
                IPInspectDetailRequestDTO ipInspectReq = new IPInspectDetailRequestDTO();
                ipInspectReq.setIpsn(request.getIpsnList().get(i));
                ipInspectReq.setIpRecordPk(request.getIpRecordPkList().get(i));
                ipInspectReq.setBusinessUnit(request.getBusinessUnit());
                ipInspectReq.setLockRecord(false);
                try {
                    ipResponseList.add(getIPInspectDetail(ipInspectReq));
                } catch (Exception ex) {
                    java.util.logging.Logger.getLogger(InspectionService.class.getName()).log(java.util.logging.Level.SEVERE, null, ex);
                }
            }
        }
        response.setIpInspectionDetailList(ipResponseList);
        NcTypeRequestDTO ncTypeRequest = new NcTypeRequestDTO();
        ncTypeRequest.setModLinkFrom("IP");
        ncTypeRequest.setBusinessUnit(request.getBusinessUnit());
        ncTypeRequest.setTypeSrClass("");
        try {
            response.setNcTypeList(nonconformanceService.getNcTypesToCreate(ncTypeRequest).getNcTypeList());
        } catch (Exception ex) {
            java.util.logging.Logger.getLogger(InspectionService.class.getName()).log(java.util.logging.Level.SEVERE, null, ex);
        }
        return response;
    }

    private Long getMtsnForMemoHist(String moduleType, String businessUnit, Long mtsn) throws IOException {
        return (mtsn == null || mtsn == 0) ? 0L : this.memoService.copyMemoForHistRecord(moduleType, businessUnit, mtsn);
    }

    @Transactional
    public SuccessDTO ipModifyKeyData(IpModifyKeyDataRequestDTO req) throws Exception {
        SuccessDTO response = new SuccessDTO();

        Session session = sessionFactory.getCurrentSession();

        boolean chg = false;


        for (SerialDTO item : req.getSerialNums()) {
            if (item.getIpTransactPk() <= 0) {
                continue;
            }

            NcKeyDataUpdateDTO ncKeyData = new NcKeyDataUpdateDTO();
            IpTransact t = transactionDAO.getIpTransact(session, item.getIpTransactPk());
            if (t == null) {
                throw new IllegalArgumentException("IpTransact not found");
            }
            if(t.getChildNcsn() != null) {
                ncKeyData.setOldSerialNum(t.getSerialNum());
                ncKeyData.setNewSerialNum(item.getSerialNum());
                ncKeyData.setDateCode(item.getDateCode());
                ncKeyData.setLotCode(item.getLotCode());
                ncKeyData.setHeatCode(item.getHeatCode());
                ncKeyData.setNcsn(t.getChildNcsn());
            }

            if (!Objects.equals(item.getSerialNum(), t.getSerialNum())) {
                t.setSerialNum(item.getSerialNum());
                chg = true;
            }
            if (!Objects.equals(item.getDateCode(), t.getDateCode())) {
                t.setDateCode(item.getDateCode());
                chg = true;
            }
            if (!Objects.equals(item.getHeatCode(), t.getHeatCode())) {
                t.setHeatCode(item.getHeatCode());
                chg = true;
            }
            if (!Objects.equals(item.getLotCode(), t.getLotCode())) {
                t.setLotCode(item.getLotCode());
                chg = true;
            }
            if ( chg ) {
                if(t.getChildNcsn() != null) {
                    inspectionDAO.updateNcKeyData(session, ncKeyData, t.getBusinessUnit());
                }
                t.setWhoResp(userInfo.getLoginId());
                session.flush();
                chg = false;
            }
        }

        response.setSuccess(true);

        return response;
    }

    private ipDuplicateDTO checkForDuplicateIP(IPInspectionResponseDTO req) {
        ipDuplicateDTO warning = new ipDuplicateDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(req.getIpRec().getBusinessUnit());
        List<IPInspectRecord> ipListTemp = inspectionDAO.getIPInspectList(businessUnits, req.getIpRec().getWorkOrder(), req.getIpRec().getOperationCode(), req.getIpRec().getStepOrder(), req.getIpRec().getStepOrderSub(), req.getIpRec().getPartNumber(), null);
        List<IPInspectRecord> ipList = new ArrayList<>();
        for(IPInspectRecord ipRecord : ipListTemp) {
            if(!ipRecord.getIpsn().equals(req.getIpRec().getIpsn())) {
                ipList.add(ipRecord);
            }
        }

        if (ipList.isEmpty()) {
            return warning;
        }

        if(req.getSerialList() == null || req.getSerialList().isEmpty()) {
            boolean open = false;
            GWorkOrders workOrder = workOrderDAO.getGWorkOrder( req.getIpRec().getWorkOrder(), req.getIpRec().getBusinessUnit() );
            BigDecimal availableQty = BigDecimal.ZERO;
            if (workOrder != null) {
                availableQty = returnWoStepQuantityForIp(workOrder, req.getIpRec());
            }

            for (IPInspectRecord exRec : ipList) {
                open |= (!exRec.getInspStatus().equals("C"));
                if("F".equals(exRec.getReinspect())) {
                    availableQty = availableQty.subtract(exRec.getLotQty());
                }
            }
            if (open && req.getIpRec().getLotQty().compareTo(availableQty) < 0 && req.getIpRec().getReinspect().equals("F")) {
                warning.setDuplicateWarning("DUPLICATE_IP_WARNING_MESSAGE");
            }
        } else {
            for(SerialDTO serial : req.getSerialList()) {
                List<IPInspectRecord> ipTranceList = inspectionDAO.getIPInspectList(businessUnits, req.getIpRec().getWorkOrder(), req.getIpRec().getOperationCode(), req.getIpRec().getStepOrder(), req.getIpRec().getStepOrderSub(), req.getIpRec().getPartNumber(), serial.getDateCode(), serial.getLotCode(), serial.getHeatCode());

                boolean open = false;
                for (IPInspectRecord exRec : ipTranceList) {
                    open |= (!exRec.getInspStatus().equals("C"));
                }
                if (open && req.getIpRec().getReinspect().equals("F")) {
                    warning.setDuplicateWarning("DUPLICATE_IP_WARNING_MESSAGE");
                    return warning;
                }
            }
        }
        return warning;
    }

    Long getSampleSizeRoundedValue(InspectionCriteriaDTO dto) {
        BigDecimal sampleSize = dto.getSampleSize();
        if (!"1".equals(dto.getPreloadQtyType())) {
            sampleSize.setScale(0, RoundingMode.CEILING);
        }
        return sampleSize.longValue() == 0 ? 1 : sampleSize.longValue();
    }

    public IpSkipLotListResponseDTO getIpSkipLotList(IpSkipLotListRequestDTO request) {
        IpSkipLotListResponseDTO response = new IpSkipLotListResponseDTO();
        List<String> businessUnitList = businessUnitDAO.getBusinessUnitList(request.getBusinessUnit());
        response.setIpSkipLotList(ipSkipLotDAO.getIpSkipLotList(request, businessUnitList));
        return response;
    }

    public IpSkipLotSaveUpdateRequestResponseDTO saveOrUpdateIpSkipLot(IpSkipLotSaveUpdateRequestResponseDTO request) {
        IpSkipLotSaveUpdateRequestResponseDTO response = new IpSkipLotSaveUpdateRequestResponseDTO();
        IpSkipLot ipSkipLotRecord = request.getIpSkipLotRecord();
        IpSetup ipSetup = ipSetupDAO.getIpSetupObject(request.getBusinessUnit());
        GBusinessUnit bu = businessUnitDAO.getGBusinessUnit(request.getBusinessUnit());

        boolean controlSampleFaSkipInMbuParam = (bu != null && "T".equals(bu.getBuIsMasterBu()) && "T".equals(bu.getControlInspectionsAtMbu()));

        if (controlSampleFaSkipInMbuParam) {
            List<String> businessUnitList = new ArrayList<>();
            businessUnitList.add(bu.getParentBu());

            if (!isNullorEmpty(ipSkipLotRecord.getPartGroup())) {
                List<GPartGroup> partGroupList = gPartGroupDAO.getPartGroupForPartGroupQuery(businessUnitList, ipSkipLotRecord.getPartGroup(), null);
                if (partGroupList != null && !partGroupList.isEmpty()) {
                    response.setMessage("CAN_NOT_CREATE_SKIP_LOT_RECORD_IN_LBU_USING_PART_GROUP_FROM_MBU");
                    return response;
                }
            }

            if (!isNullorEmpty(ipSkipLotRecord.getPartNumber())) {
                GItemMaster itemMaster = itemDAO.getItemMaster(ipSkipLotRecord.getPartNumber(), bu.getParentBu());
                if (itemMaster != null) {
                    response.setMessage("CAN_NOT_CREATE_SKIP_LOT_RECORD_IN_LBU_USING_PART_NUMBER_FROM_MBU");
                    return response;
                }
            }
        }

        IpSkipLot existingRecord = null;

        if (request.isNewRecord()) {
            existingRecord = ipSkipLotDAO.getIpSkipLotRecord(ipSkipLotRecord.getPartGroup(),
                    ipSkipLotRecord.getPartNumber(), !controlSampleFaSkipInMbuParam ? null : ipSkipLotRecord.getOperationCode(), (!controlSampleFaSkipInMbuParam || "T".equals(ipSetup.getIgnorePartRev())) ? null : ipSkipLotRecord.getPartRevision(),
                    "A", request.getBusinessUnit(), false, ipSetup.getDfltKeyValue());
            if (!isNull(existingRecord)) {
                if (!isNullorEmpty(existingRecord.getPartGroup())) {
                    response.setMessage("DUPLICATE_PART_GROUP");
                } else {
                    response.setMessage("DUPLICATE_PART_NUMBER_OPERATION_CODE");
                }
                return response;
            }
            ipSkipLotRecord.setRevision(1);
            if(isNullorEmpty(ipSkipLotRecord.getPartNumber())) {
                ipSkipLotRecord.setPartNumber(ipSetup.getDfltKeyValue());
            }
            if(isNullorEmpty(ipSkipLotRecord.getOperationCode())) {
                ipSkipLotRecord.setOperationCode(ipSetup.getDfltKeyValue());
            }
        } else {
            existingRecord = ipSkipLotDAO.getIpSkipLotRecord(ipSkipLotRecord.getPartGroup(),
                    ipSkipLotRecord.getPartNumber(), ipSkipLotRecord.getOperationCode(), ipSkipLotRecord.getPartRevision(),
                    "A", request.getBusinessUnit(), false, ipSetup.getDfltKeyValue());
            if (isNull(existingRecord)) {
                response.setMessage("IP_SKIP_LOT_NOT_FOUND");
                return response;
            }
            ipSkipLotRecord.setRevision(ipSkipLotRecord.getRevision() + 1);
        }
        ipSkipLotRecord.setWhoModified(userInfo.getLoginId());
        ipSkipLotRecord.setDateModified(dateUtils.getCurrentUTCDate());
        response.setIpSkipLotRecord(saveAndFetchIpSkipLot(request.getIpSkipLotRecord(), request.isNewRecord(), request.getBusinessUnit(), ipSetup));
        return response;
    }

    public IpSkipLotSaveUpdateRequestResponseDTO ipCheckSkipLotRecord(IpCheckSkipLotRecordRequestDTO request) {
        IpSkipLotSaveUpdateRequestResponseDTO response = new IpSkipLotSaveUpdateRequestResponseDTO();
        IpSkipLot ipSkipLotRecord = null;
        List<IpSkipLot> ipSkipLotList = new ArrayList<>();
        IpSetup ipSetup = ipSetupDAO.getIpSetup(request.getBusinessUnit());
        if (!isNullorEmpty(request.getPartNumber())) {
            List<String> businessUnitList = businessUnitDAO.getBusinessUnitList(request.getBusinessUnit());
            ipSkipLotList = ipSkipLotDAO.getIpSkipLotListByPartNumber(request.getPartNumber(), "A", businessUnitList);
        }
        if (!isNullorEmpty(request.getPartNumber()) && !isNullorEmpty(request.getOperationCode()) && !isNullorEmpty(request.getPartRevision())) {
            ipSkipLotRecord = ipSkipLotList.stream().
                    filter(x -> x.getPartNumber().equals(request.getPartNumber()) &&
                            x.getOperationCode().equals(request.getOperationCode()) &&
                            x.getPartRevision() != null &&
                            x.getPartRevision().equals(request.getPartRevision())).
                    findFirst().
                    orElse(null);
        }
        if (isNull(ipSkipLotRecord) && !isNullorEmpty(request.getPartNumber()) && !isNullorEmpty(request.getOperationCode())) {
            ipSkipLotRecord = ipSkipLotList.stream().
                    filter(x -> x.getPartNumber().equals(request.getPartNumber()) &&
                            x.getOperationCode().equals(request.getOperationCode())).
                    findFirst().
                    orElse(null);
        }
        if (isNull(ipSkipLotRecord) && !isNullorEmpty(request.getPartNumber()) && !isNullorEmpty(request.getPartRevision())) {
            ipSkipLotRecord = ipSkipLotList.stream().
                    filter(x -> x.getPartNumber().equals(request.getPartNumber()) &&
                            x.getPartRevision() != null &&
                            x.getPartRevision().equals(request.getPartRevision())).
                    findFirst().
                    orElse(null);
        }
        if (isNull(ipSkipLotRecord) && !isNullorEmpty(request.getPartNumber())) {
            ipSkipLotRecord = ipSkipLotList.stream().
                    filter(x -> x.getPartNumber().equals(request.getPartNumber())).
                    findFirst().
                    orElse(null);
        }
        if (isNull(ipSkipLotRecord) && isNullorEmpty(request.getPartGroup())) {
            GItemMaster itemMaster = itemDAO.getItemMaster(request.getPartNumber(), request.getBusinessUnit());
            if (itemMaster != null && !isNullorEmpty(itemMaster.getPartGroup())) {
                ipSkipLotRecord = ipSkipLotDAO.getIpSkipLotRecord(itemMaster.getPartGroup(),
                        null, null, null, "A",
                        request.getBusinessUnit(), true, ipSetup.getDfltKeyValue());
            }
        }
        if (isNull(ipSkipLotRecord)) {
            return response;
        } else {
            Date currentDate = dateUtils.getCurrentUTCDate();
            if (!isNullorEmpty(ipSkipLotRecord.getPartGroup())) {
                IpSkipLot newIpSkipLot = new IpSkipLot();
                String [] excludeList = {"ipSkipLotPk"};
                copyProperties(ipSkipLotRecord, newIpSkipLot, excludeList);
                newIpSkipLot.setRevision(1);
                newIpSkipLot.setPartGroup(null);
                newIpSkipLot.setPartNumber(request.getPartNumber());
                newIpSkipLot.setPartRevision(request.getPartRevision());
                newIpSkipLot.setOperationCode(request.getOperationCode());
                newIpSkipLot.setWhoModified(userInfo.getLoginId());
                newIpSkipLot.setDateModified(currentDate);
                ipSkipLotRecord = this.saveAndFetchIpSkipLot(newIpSkipLot, true, request.getBusinessUnit(), ipSetup);
            }

            if (ipSkipLotRecord.getQualLotsCompl() < ipSkipLotRecord.getQualLotsReq()) {
                ipSkipLotRecord.setQualLotsCompl(ipSkipLotRecord.getQualLotsCompl() + 1);
                ipSkipLotRecord.setRevision(ipSkipLotRecord.getRevision() + 1);
                ipSkipLotRecord.setWhoModified(userInfo.getLoginId());
                ipSkipLotRecord.setDateModified(currentDate);
                ipSkipLotRecord.setLastInspection(currentDate);
                ipSkipLotDAO.saveOrUpdateIpSkipLot(ipSkipLotRecord, false);
                return response;
            }
            if (ipSkipLotRecord.getLotsSkipped() == ipSkipLotRecord.getCurrentSkipped()) {
                ipSkipLotRecord.setCurrentSkipped(0L);  //reset skip value to 0 so that application can continue skipping after 1 inspection
                ipSkipLotDAO.saveOrUpdateIpSkipLot(ipSkipLotRecord, false);
                return response;
            }

            response.setIpSkipLotRecord(ipSkipLotRecord);
        }
        return response;
    }

    private void skipIpRecord(IpSkipLot ipSkipLot, IPInspectionResponseDTO response) throws Exception {
        Date curDate = dateUtils.getCurrentUTCDate();

        //Updating ip record
        IPInspectRecord createdIp = response.getIpRec();
        IpRecord ipRecord = inspectionDAO.getIpRecord( createdIp.getBusinessUnit(), createdIp.getIpsn() );
        ipRecord.setInspStatus("C");
        ipRecord.setQtyAccepted(ipRecord.getLotQty());
        ipRecord.setDateCompleted( curDate );
        ipRecord.setIptype("S");
        ipRecord.setRevision(ipRecord.getRevision() + 1);
        inspectionDAO.saveIpRecord(ipRecord);
        copyProperties(ipRecord, createdIp);

        //Updating Upper Level When Serial is Scrapped
        nonconformanceService.processIPRecordTraceableConfigurationUpdate(ipRecord);

        //Updating ip skip lot record
        ipSkipLot.setCurrentSkipped(ipSkipLot.getCurrentSkipped() + 1);
        ipSkipLot.setLastSkipDate(curDate);
        ipSkipLot.setLastSkipSn(createdIp.getIpsn());
        ipSkipLot.setRevision(ipSkipLot.getRevision() + 1);
        ipSkipLot.setWhoModified(userInfo.getLoginId());
        ipSkipLot.setDateModified(curDate);
        ipSkipLotDAO.saveOrUpdateIpSkipLot(ipSkipLot, false);

        //inserting outbound record
        InspectionResponseDTO inspectionResponseDTO = new InspectionResponseDTO();
        BeanUtils.copyProperties( inspectionResponseDTO, ipRecord );
        inspectionResponseDTO.setOrderNum( ipRecord.getWorkOrder() );
        inspectionResponseDTO.setOperation( ipRecord.getOperationCode() );
        inspectionResponseDTO.setSubStepOrder( ipRecord.getStepOrderSub() );
        inspectionResponseDTO.setSerialList(response.getSerialList());
        if("T".equals(inspectionResponseDTO.getFromHost())) {
            saveGHostTrans(inspectionResponseDTO, ipRecord.getIpsn(), ipRecord.getHostOrderNumber(), ipRecord.getDateCompleted());
        }
        //inserting ip transact record
        if ( !isNull(response.getSerialList()) && !response.getSerialList().isEmpty() ) {
            for ( SerialDTO serialNumberSaveDTO : response.getSerialList() ) {
                IpTransact ipTransact = transactionDAO.getIpTransact(createdIp.getBusinessUnit(), serialNumberSaveDTO.getIpTransactSn() );
                if ( ipTransact == null ) {
                    ipTransact = new IpTransact();
                    BeanUtils.copyProperties( ipTransact, ipRecord );
                }
                String[] propertiesToIgnore = PropertyHelper.getNullPropertyNames(serialNumberSaveDTO);
                propertiesToIgnore =  (String[]) ArrayUtils.addAll(PropertyHelper.getNullPropertyNames(serialNumberSaveDTO), new String[]{"ipTransactPk"});
                copyProperties(serialNumberSaveDTO, ipTransact, propertiesToIgnore);
                ipTransact.setDateTransact( curDate );
                ipTransact.setWhoResp(createdIp.getInspBy() );
                ipTransact.setUidConfirmed( !isNullorEmpty(serialNumberSaveDTO.getUidConfirmed()) ? serialNumberSaveDTO.getUidConfirmed() : "F");
                transactionDAO.saveIpTransact( ipTransact );
            }
        }

        //updating work order operation step
        if (!isNull(createdIp.getWorkOrder())) {
            GWorkOrders gWorkOrders = workOrderDAO.getGWorkOrder(createdIp.getWorkOrder(), createdIp.getBusinessUnit());
            if(gWorkOrders != null){
                GWorkOrderOperationSteps gWorkOrderOperationSteps = workOrderDAO.getGWorkOrderOperationStep(createdIp.getWorkOrder(),
                        createdIp.getOperationCode(), (createdIp.getStepOrder() != null ? Long.toString(createdIp.getStepOrder()) : "0"),
                        (createdIp.getStepOrderSub() != null ? Long.toString(createdIp.getStepOrderSub()) : "0"), createdIp.getBusinessUnit(), "");
                if(gWorkOrderOperationSteps != null){
                    GWorkOrderOperationSteps opStepForEmailSending = null;
                    boolean isOpStepCompleting = false;

                    if("REL".equals(gWorkOrders.getWorkOrderStatus())){
                        gWorkOrders.setWorkOrderStatus("WIP");
                        if(gWorkOrders.getRouteRev() == null) {
                            gWorkOrders.setRouteRev(0L);
                        }
                        gWorkOrders.setRouteRev(gWorkOrders.getRouteRev() + 1);
                        gWorkOrders.setWorkOrderRevision(gWorkOrders.getWorkOrderRevision()+1L);
                        gWorkOrders.setWhoModifiedRouting(userInfo.getLoginId());
                        gWorkOrders.setDateModifiedRouting(dateUtils.getCurrentUTCDate());
                        workOrderDAO.saveGWorkOrders(gWorkOrders);
                    }
                    gWorkOrderOperationSteps.setDateModifiedStep(curDate);
                    gWorkOrderOperationSteps.setWhoModifiedStep(userInfo.getLoginId());
                    gWorkOrderOperationSteps.setQtyAccepted(createdIp.getLotQty());
                    if (createdIp.getLotQty().compareTo(gWorkOrderOperationSteps.getStepQty()) < 0) {
                        gWorkOrderOperationSteps.setOperationStatus("S");
                        copyProperties(gWorkOrderOperationSteps, opStepForEmailSending);
                    } else {
                        gWorkOrderOperationSteps.setOperationStatus("C");
                        SFEToolUsageDTO sfeToolUsage = new SFEToolUsageDTO();
                        BeanUtils.copyProperties(sfeToolUsage, gWorkOrderOperationSteps);
                        sfeToolUsage.setPartNumber(gWorkOrders.getPartNumber());
                        sfeToolUsage.setOperation(gWorkOrderOperationSteps.getOperationCode());
                        shopFloorService.saveToolUsageOnOperationStepCompletion(sfeToolUsage);
                        isOpStepCompleting = true;
                        opStepForEmailSending = shopFloorService.checkAndGetOpStepForCallBoardIncrement(gWorkOrderOperationSteps.getWorkOrder(),
                                gWorkOrderOperationSteps.getBusinessUnit(),
                                gWorkOrderOperationSteps.getOperationCode(), gWorkOrderOperationSteps.getStepOrder(),
                                gWorkOrderOperationSteps.getStepOrderSub(), true);
                        dashboardService.decreaseCallBoardCount(gWorkOrderOperationSteps.getWorkOrder(),
                                gWorkOrderOperationSteps.getBusinessUnit(), gWorkOrderOperationSteps.getStepOrder(),
                                gWorkOrderOperationSteps.getStepOrderSub());
                    }
                    workOrderDAO.saveGWorkOrderOperationSteps(gWorkOrderOperationSteps, false);
                    if (!isNull(opStepForEmailSending)) {
                        shopFloorService.writeEmailRecordsForSfeOpSteps(opStepForEmailSending, isOpStepCompleting, gWorkOrders);
                    }
                }
            }
        }
    }

    private IpSkipLot saveAndFetchIpSkipLot(IpSkipLot ipSkipLot, boolean isNew, String businessUnit, IpSetup ipSetup) {
        ipSkipLotDAO.saveOrUpdateIpSkipLot(ipSkipLot, isNew);
        return ipSkipLotDAO.getIpSkipLotRecord(ipSkipLot.getPartGroup(),
                ipSkipLot.getPartNumber(), ipSkipLot.getOperationCode(), ipSkipLot.getPartRevision(),
                "A", businessUnit, false, ipSetup.getDfltKeyValue());
    }

    public IpSkipLotAuditTrailResponseDTO getIpSkipLotAuditTrail(IpSkipLotAuditTrailRequestDTO request) {
        IpSkipLotAuditTrailResponseDTO response = new IpSkipLotAuditTrailResponseDTO();
        List<String> businessUnitList = businessUnitService.getChildBusinessUnits(request.getBusinessUnit());
        response.setIpSkipLotAuditTrailList(ipSkipLotDAO.getIpSkipLotAuditTrailList(request, businessUnitList));
        return response;
    }

    private String getCurrentLocalDateTimeStamp() throws SQLException {
        return LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyy-MM-dd HH-mm-ss-SSS"));
    }

    public List<as9102form1DTO> getAs9102Form1Data(as9102DTO rec, List<String> buList) {
        List<SnUpperLevel> snUpperList = snUpperLevelDAO.getSnUpperLevelByTraceability(null, null, null, null, null,
                null, rec.getBusinessUnit(), rec.getPartNumber(), null, "A", null );
        SnUpperLevel snUpper = null;
        List<as9102form1DTO> list = null;
        if (snUpperList != null && !snUpperList.isEmpty()) {
            if (snUpperList.size() == 1) {
                snUpper = snUpperList.get(0);
            } else {
                List<SnUpperLevel> shortList = new ArrayList<>();
                shortList.addAll(snUpperList);
                List<SnUpperLevel> resList = null;
                if (StringUtils.isNotEmpty(rec.getSerialNum())) {
                    resList = shortList.stream().filter( item -> rec.getSerialNum().equals(item.getUlSerialNumber()) ).collect(Collectors.toList());
                    if (resList != null && !resList.isEmpty()) {
                        shortList.clear();
                        shortList.addAll(resList);
                    }
                }
                if (shortList.size() == 1) {
                    snUpper = shortList.get(0);
                }
                resList = null;
                if (snUpper == null && StringUtils.isNotEmpty(rec.getPartRevision())) {
                    resList = shortList.stream().filter( item -> rec.getPartRevision().equals(item.getUlPartRev()) ).collect(
                            Collectors.toList());
                    if (resList != null && !resList.isEmpty()) {
                        shortList.clear();
                        shortList.addAll(resList);
                    }
                }
                if (shortList.size() == 1) {
                    snUpper = shortList.get(0);
                }
                resList = null;
                if (snUpper == null && StringUtils.isNotEmpty(rec.getWorkOrder())) {
                    resList = shortList.stream().filter( item -> rec.getWorkOrder().equals(item.getWorkOrder()) ).collect(
                            Collectors.toList());
                    if (resList != null && !resList.isEmpty()) {
                        shortList.clear();
                        shortList.addAll(resList);
                    }
                }
                if (shortList.size() == 1) {
                    snUpper = shortList.get(0);
                }
                resList = null;
                if (snUpper == null && StringUtils.isNotEmpty(rec.getDrawingNumber())) {
                    resList = shortList.stream().filter( item -> rec.getDrawingNumber().equals(item.getDrawingNumber()) ).collect(
                            Collectors.toList());
                    if (resList != null && !resList.isEmpty()) {
                        shortList.clear();
                        shortList.addAll(resList);
                    }
                }
                if (shortList.size() == 1) {
                    snUpper = shortList.get(0);
                }
                resList = null;
                if (snUpper == null && StringUtils.isNotEmpty(rec.getDrawingRev())) {
                    resList = shortList.stream().filter( item -> rec.getDrawingRev().equals(item.getDrawingRev()) ).collect(
                            Collectors.toList());
                    if (resList != null && !resList.isEmpty()) {
                        shortList.clear();
                        shortList.addAll(resList);
                    }
                }
                if (shortList.size() == 1) {
                    snUpper = shortList.get(0);
                }
                if (snUpper == null) {
                    snUpper = shortList.get(0);
                }
            }

            list = itemDAO.getSnLowerLevelAs9102(snUpper.getBusinessUnit(), snUpper.getUlsn(), snUpper.getUlRev(), buList);
            if (list != null && !list.isEmpty()) { // fixing Lint: Method call on object which may be null
                for(as9102form1DTO listRecord : list) {
                    IpFirstReceipt ipFirstReceiptRecWithSn = inspectionDAO.getIpFirstReceiptForAs9102(listRecord.getPartNumber(), listRecord.getPartRevision(), listRecord.getSerialNum(), true);
                    if(ipFirstReceiptRecWithSn != null) {
                        listRecord.setSn(Long.toString(ipFirstReceiptRecWithSn.getIpsn()));
                    } else {
                        RiFirstArticle riFirstArticleRecWithSn = riFirstArticleDAO.getRiFirstArticleForAs9102(listRecord.getPartNumber(), listRecord.getPartRevision(), listRecord.getSerialNum(), true);
                        if(riFirstArticleRecWithSn != null) {
                            listRecord.setSn(Long.toString(riFirstArticleRecWithSn.getRisn()));
                        } else {
                            IpFirstReceipt ipFirstReceiptRec = inspectionDAO.getIpFirstReceiptForAs9102(listRecord.getPartNumber(), listRecord.getPartRevision(), listRecord.getSerialNum(), false);
                            if(ipFirstReceiptRec != null) {
                                listRecord.setSn(Long.toString(ipFirstReceiptRec.getIpsn()));
                            } else {
                                RiFirstArticle riFirstArticleRec = riFirstArticleDAO.getRiFirstArticleForAs9102(listRecord.getPartNumber(), listRecord.getPartRevision(), listRecord.getSerialNum(), false);
                                if(riFirstArticleRec != null) {
                                    listRecord.setSn(Long.toString(riFirstArticleRec.getRisn()));
                                } else {
                                    listRecord.setSn("");
                                }
                            }
                        }
                    }
                }
            }
//            list.stream().forEach( item -> item.setSn(rec.getSn()));
        }

        if (list == null) {
            list = new ArrayList<>();
        }
        return list;
    }

    private JasperPrint fillAs9102Report(String compiledReportFilePath, boolean printAttach, as9102DTO rec, AttachmentManager attachMgr, List<String> buList) throws Exception {

        long ipsn = Long.valueOf(rec.getSn());
        IpRecord ipRecord = inspectionDAO.getIpRecord(rec.getBusinessUnit(), ipsn);
        IpType ipTypeObj = null;
        if (ipRecord != null) {
            ipTypeObj = inspectionDAO.getIpType(ipRecord.getTypeCode(), ipRecord.getTypeRev(), ipRecord.getBusinessUnit() );
        }

        if (printAttach && ipRecord.getAttachmentGrp() > 0) {
            AttachmentRequestDTO attachReq = new AttachmentRequestDTO("IP", "A", ipRecord.getAttachmentGrp(), ipRecord.getBusinessUnit());
            reportService.getAttachmentList(attachMgr, attachReq, true);
        }

        Map parameters = new HashMap();
        parameters.put("partNumber", rec.getPartNumber());
        parameters.put("partDesc", rec.getPartDesc());
        parameters.put("serialNum", rec.getSerialNum());
        parameters.put("sn", rec.getSn());
        parameters.put("partRevision", rec.getPartRevision());
        parameters.put("drawingNumber", rec.getDrawingNumber());
        parameters.put("drawingRev", rec.getDrawingRev());
        parameters.put("additionalChanges", rec.getAdditionalChanges());
        parameters.put("organizationName", rec.getOrganizationName());
        parameters.put("vNumber", rec.getvNumber());
        parameters.put("poNumber", rec.getPoNumber());
        parameters.put("mfgProcessRef", rec.getMfgProcessRef());
        parameters.put("detailFAI", rec.getDetailFAI());
        parameters.put("assemblyFAI", rec.getAssemblyFAI());
        parameters.put("fullFAI", rec.getFullFAI());
        parameters.put("partialFAI", rec.getPartialFAI());
        parameters.put("reason", rec.getReason());
        parameters.put("completeFAI", rec.getCompleteFAI());
        parameters.put("incompleteFAI", rec.getIncompleteFAI());
        parameters.put("completedBy", rec.getCompletedBy());
        parameters.put("completedByName", rec.getCompletedByName());
        parameters.put("completedByDate", rec.getCompletedByDate());
        parameters.put("reviewedBy", rec.getReviewedBy());
        parameters.put("reviewedByName", rec.getReviewedByName());
        parameters.put("reviewedByDate", rec.getReviewedByDate());
        String faiScopeText = reportService.getTextForReport(rec.getFaiScopeMtsn(), rec.getBusinessUnit(), true, "IP", "A");

        parameters.put("f1Comments", removeTrailingBrTagsFromText(faiScopeText));

        List<as9102form1DTO> form1List = getAs9102Form1Data(rec, buList);
        JRBeanCollectionDataSource form1Source = new JRBeanCollectionDataSource(form1List);
        parameters.put("form1Source", form1Source);

        List<IpResult> ipResultList = inspectionDAO.getIpResultList ( rec.getBusinessUnit(), ipsn );
        List<as9102form2DTO> form2List = new ArrayList<>();
        List<as9102form3DTO> form3List = new ArrayList<>();

        String memoText = "";
        if (ipRecord.getLotResultMtsn() != null && ipRecord.getLotResultMtsn() > 0) {
            MemoRequestDTO memoReq = new MemoRequestDTO("IP", null, ipRecord.getLotResultMtsn(), ipRecord.getBusinessUnit());
            MemoResponseDTO memoDTO = memoService.getMemoText(memoReq, ipRecord.getBusinessUnit());
            memoText = memoDTO.getMemoHtml();
        }
        parameters.put("f2Comments", memoText);

        // for items 11 and 12 in form2
        String functionalTest = null;
        String acceptanceReport = null;

        List<IpResultToolUsageDTO> toolList = inspectionDAO.getIpResultToolUsageList(ipsn, ipRecord.getBusinessUnit());

        for (IpResult res : ipResultList) {
            as9102form2DTO dto = new as9102form2DTO();
            as9102form3DTO dto3 = new as9102form3DTO();

            if (printAttach) {
                if (res.getInstAttachmentGrp() > 0) {
                    AttachmentRequestDTO attachReq = new AttachmentRequestDTO("IP", "A", res.getInstAttachmentGrp(),
                            ipRecord.getBusinessUnit());
                    reportService.getAttachmentList(attachMgr, attachReq, true);
                }
                if (res.getResultAttachmentGrp() > 0) {
                    AttachmentRequestDTO attachReq = new AttachmentRequestDTO("IP", "A", res.getResultAttachmentGrp(),
                            ipRecord.getBusinessUnit());
                    reportService.getAttachmentList(attachMgr, attachReq, true);
                }
            }

            String ncnumber = "";
            if (res.getChildNcsn() != null && res.getChildNcsn() > 0) {
                Nonconform nc = nonconformanceDAO.getNonconformance(res.getChildNcsn(), res.getBusinessUnit());
                if (nc != null) {
                    ncnumber = nc.getNcnumber();
                }
            }
            dto3.setNcnumber(ncnumber);

            if ( "X".equals(res.getCritType()) ) {
                dto.setProcessName(res.getBlankCritDesc());
            } else  if (res.getCritSn() != null && res.getCritSn() > 0) {
                // regular criteria
                IpCriteria crit = inspectionDAO.getIpCriteria(res.getCritSn(), res.getOriginatingBusinessUnit());
                if(!isNull(crit)) {
                    if ("C".equals(crit.getAccountability())) {
                        dto3.setCharNo(crit.getCritCode());
                        dto3.setRefLocation(crit.getReferenceLocation());
                        dto3.setDesignator(crit.getClassification());
                        dto3.setRequirement(crit.getCritDesc());
                        List<String> toolNumList = toolList.stream()
                                .filter(item-> crit.getCritCode().equals(item.getCritCode()) && item.getAssetNum()!=null )
                                .map(item-> item.getAssetDesc()!= null ? String.format("%s %s",item.getAssetNum(),item.getAssetDesc()) : item.getAssetNum())
                                .collect(Collectors.toList());
                        String toolNums = String.join(", ", toolNumList);
                        dto3.setTooling(toolNums);
                    } else if ("P".equals(crit.getAccountability())) {
                        dto.setProcessSpec(res.getProcessSpec());
                        dto.setProcessCategory(res.getProcessCategory());
                        dto.setProcessName(crit.getCritDesc());
                        dto.setCustomerApproval(res.getCustomerApproval());
                    }
                    if ("F".equals(crit.getAccountability())) {
                        String regCritFunctionaltestResult = getCriteriaFaiReportString(ipsn, crit.getCritDesc(), crit.getTarget(), res);
                        if(!isNullorEmpty(functionalTest)) {
                            functionalTest = functionalTest + ", " + regCritFunctionaltestResult;
                        } else {
                            functionalTest = regCritFunctionaltestResult;
                        }
                    }
                    if ("A".equals(crit.getAccountability())) {
                        String regCritAcceptanceReportResult = getCriteriaFaiReportString(ipsn, crit.getCritDesc(), crit.getTarget(), res);
                        if(!isNullorEmpty(acceptanceReport)) {
                            acceptanceReport = acceptanceReport + ", " + regCritAcceptanceReportResult;
                        } else {
                            acceptanceReport = regCritAcceptanceReportResult;
                        }
                    }
                }
            } else {
                // common criteria
                IpCommCrit crit = inspectionDAO.getIpCommonCriteriaByCritCode(res.getCritCode(), res.getOriginatingBusinessUnit());

                if ("C".equals(crit.getAccountability())) {
                    dto3.setCharNo(crit.getCritCode());
                    dto3.setRefLocation(crit.getReferenceLocation());
                    dto3.setDesignator(crit.getClassification());
                    dto3.setRequirement(crit.getCritDesc());
                    List<String> toolNumList = toolList.stream()
                            .filter(item-> crit.getCritCode().equals(item.getCritCode()) && item.getAssetNum()!=null)
                            .map(item-> item.getAssetDesc()!= null ? String.format("%s %s",item.getAssetNum(),item.getAssetDesc()) : item.getAssetNum())
                            .collect(Collectors.toList());
                    String toolNums = String.join(", ", toolNumList);
                    dto3.setTooling(toolNums);
                } else if ("P".equals(crit.getAccountability())) {
                    dto.setProcessSpec(res.getProcessSpec());
                    dto.setProcessCategory(res.getProcessCategory());
                    dto.setProcessName(crit.getCritDesc());
                    dto.setCustomerApproval(res.getCustomerApproval());
                }

                if ("F".equals(crit.getAccountability())) {
                    String regCritFunctionaltestResult = getCriteriaFaiReportString(ipsn, crit.getCritDesc(), crit.getTarget(), res);
                    if(!isNullorEmpty(functionalTest)) {
                        functionalTest = functionalTest + ", " + regCritFunctionaltestResult;
                    } else {
                        functionalTest = regCritFunctionaltestResult;
                    }
                }
                if ("A".equals(crit.getAccountability())) {
                    String regCritAcceptanceReportResult = getCriteriaFaiReportString(ipsn, crit.getCritDesc(), crit.getTarget(), res);
                    if(!isNullorEmpty(acceptanceReport)) {
                        acceptanceReport = acceptanceReport + ", " + regCritAcceptanceReportResult;
                    } else {
                        acceptanceReport = regCritAcceptanceReportResult;
                    }
                }
            }

            if (ipTypeObj != null && "T".equals(ipTypeObj.getActivateFaiRslt())) {
                dto.setCertificate(res.getFaiResultTrace());
                dto3.setResults(res.getFaiResultTrace());
            } else {
                String comment = memoService.getMemoText(new MemoRequestDTO("IP", "A", res.getResultMtsn()), res.getBusinessUnit()).getText();
                comment = StringHelper.filterMemoTextForPdf(comment);
                dto.setCertificate(comment);
                dto3.setResults(comment);
            }

            dto.setSpecialProcess(res.getSpecialProcess());
            if(dto.getProcessName()!=null) {
                form2List.add(dto);
            }
            if(dto3.getCharNo()!=null) {
                form3List.add(dto3);
            }
        }
        parameters.put("functionalTestNum", functionalTest == null ? "" : functionalTest);
        parameters.put("acceptReportNum", acceptanceReport == null ? "" : acceptanceReport);

        JRBeanCollectionDataSource form2Source = new JRBeanCollectionDataSource(form2List);
        parameters.put("form2Source", form2Source);

        JRBeanCollectionDataSource form3Source = new JRBeanCollectionDataSource(form3List);
        parameters.put("form3Source", form3Source);

        JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters,
                new JREmptyDataSource());

        return jasperPrint;
    }

    public String getCriteriaFaiReportString(long ipsn, String critDesc, BigDecimal target, IpResult res) {
        String result = null;
        StringBuilder sb = new StringBuilder();
        List<IpNumResult> numList = inspectionDAO.getIpNumResultByCrit ( ipsn, res.getBusinessUnit(), res.getCritCode(), res.getCritSn(), res.getCritType() );
        if(critDesc != null) {
            sb.append("Description : ").append(critDesc);
        }
        if (target!= null) {
            sb.append(" - Target : ");
            if(target.compareTo(BigDecimal.ZERO) != 0) {
                sb.append(target);
            } else {
                sb.append("0");
            }
        }
        int idx = 0;
        String dataCollection = null;
        while (dataCollection == null && idx < numList.size()) {
            IpNumResult num = numList.get(idx);
            if (StringUtils.isNotBlank(num.getDataCollection())) {
                dataCollection = num.getDataCollection().trim();
            }
            idx += 1;
        }
        if (!isNullorEmpty(dataCollection) ) {
            sb.append(" - Data Collection : ").append(dataCollection);
        }
        result = sb.toString();
        return result;
    }

    public ReportResponseDTO getFirstPassYieldReport(IpFirstPassYieldReportRequestDTO req) throws Exception {
        String webAppContextPath = context.getRealPath("");
        String compiledReportFilePath = webAppContextPath + File.separator + "WEB-INF" + File.separator + "reports" + File.separator + "ipFirstPassYield" + File.separator;
        switch (req.getYieldBy()) {
            case "none":
                compiledReportFilePath = compiledReportFilePath + "ipFirstPassYieldNoYieldGrouping.jasper";
                break;
            case "daily":
            case "weekly":
            case "monthly":
                compiledReportFilePath = compiledReportFilePath + "ipFirstPassYieldYieldGrouping.jasper";
                break;
            default:
                compiledReportFilePath = compiledReportFilePath + "ipFirstPassYieldNoYieldGrouping.jasper";
                break;
        }

        //List<String> buList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());

        SimpleDateFormat sdfShort = new SimpleDateFormat("MM/dd/yyyy");
        SimpleDateFormat sdfLong = new SimpleDateFormat("MMMM dd, yyyy hh:mm:ss a");
        String fromDateStr = "";
        if (req.getDateFrom() != null) {
            fromDateStr = sdfShort.format(req.getDateFrom());
        }
        Date toDate = req.getDateTo();
        String toDateStr = "";
        if (toDate != null) {
            toDateStr = sdfShort.format(req.getDateTo());
            Calendar c = Calendar.getInstance();
            c.setTime(toDate);
            c.add(Calendar.DATE, 1);
            toDate = c.getTime();
        }

        Map params = new HashMap();
        String dateRange = fromDateStr + " to " + toDateStr;
        params.put("dateRange", dateRange);
        String groupBy;
        switch (req.getGroupBy()) {
            case "partNumberOperation":
                groupBy = "Part Number/Operation";
                break;
            case "workCenter":
                groupBy = "Work Center";
                break;
            case "locationCode":
                groupBy = "Location Code";
                break;
            case "factoryCode":
                groupBy = "Factory Code";
                break;
            case "programCode":
                groupBy = "Program Code";
                break;
            case "project":
                groupBy = "Project";
                break;
            default:
                groupBy = "Part Number";
                break;
        }
        String yieldBy;
        switch (req.getYieldBy()) {
            case "daily":
                yieldBy = "Daily";
                break;
            case "monthly":
                yieldBy = "Monthly";
                break;
            case "weekly":
                yieldBy = "Weekly";
                break;
            default:
                yieldBy = "None";
                break;
        }
        params.put("groupBy", groupBy);
        params.put("yieldBy", yieldBy);
        params.put("reportTime", sdfLong.format(new Date()));
        params.put("reportHeader", "First Pass Yield");

        List<IpRecord> ipRecordForReport = inspectionDAO.getIpRecordsWithLinedNcQty(req, toDate);
        List<IpFirstPassYieldReportDTO> ipRecordsList = getDataForFirstPassYieldReport(ipRecordForReport, req);

        JRBeanCollectionDataSource chSource = new JRBeanCollectionDataSource(ipRecordsList);

        long start = System.currentTimeMillis();
        JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, params, chSource);
        System.out.println("Report filling time : " + (System.currentTimeMillis() - start));
        ReportResponseDTO response = new ReportResponseDTO();
        reportService.exportToPdf(jasperPrint, response, "IpFirstPassYieldReport.pdf");
        return response;
    }

    private List<IpFirstPassYieldReportDTO> getDataForFirstPassYieldReport(List<IpRecord> ipRecordForReport, IpFirstPassYieldReportRequestDTO req) throws ParseException {
        List<IpFirstPassYieldReportDTO> ipRecordsList = new ArrayList<>();
        Map<String, List<IpRecord>> ipRecordsByGroup = new HashMap<>();
        //Arrange data by group
        for(IpRecord ipRecord : ipRecordForReport) {
            String groupByFieldValue = null;
            switch (req.getGroupBy()) {
                case "partNumberOperation":
                    groupByFieldValue = ipRecord.getPartNumber()+"/"+ipRecord.getOperationCode();
                    break;
                case "workCenter":
                    groupByFieldValue = ipRecord.getWorkCenter();
                    break;
                case "locationCode":
                    groupByFieldValue = ipRecord.getLocation();
                    break;
                case "factoryCode":
                    groupByFieldValue = ipRecord.getFactoryCode();
                    break;
                case "programCode":
                    groupByFieldValue = ipRecord.getProcessCode();
                    break;
                case "project":
                    groupByFieldValue = ipRecord.getProject();
                    break;
                default:
                    groupByFieldValue = ipRecord.getPartNumber();
                    break;
            }
            if(!isNullorEmpty(groupByFieldValue)) {
                if(ipRecordsByGroup.get(groupByFieldValue) == null) {
                    ipRecordsByGroup.put(groupByFieldValue, new ArrayList<>());
                }
                List<IpRecord> ipRecordsForGroup = ipRecordsByGroup.get(groupByFieldValue);
                ipRecordsForGroup.add(ipRecord);
                ipRecordsByGroup.put(groupByFieldValue, ipRecordsForGroup);
            }
        }
        //Populate Summary Yield Grouping
        if(!"none".equals(req.getYieldBy())) {
            for (Map.Entry<String,List<IpRecord>> entry : ipRecordsByGroup.entrySet()) {
                Map<String, List<IpRecord>> ipRecordsByYieldSummary = new HashMap<>();
                for(IpRecord ipRecord : entry.getValue()) {
                    String dateCompleted = getDateForYieldGrouping(req.getYieldBy(), ipRecord.getDateCompleted(), req.getDateFrom());
                    if(ipRecordsByYieldSummary.get(dateCompleted) == null) {
                        ipRecordsByYieldSummary.put(dateCompleted, new ArrayList<>());
                    }
                    List<IpRecord> ipRecs = ipRecordsByYieldSummary.get(dateCompleted);
                    ipRecs.add(ipRecord);
                    ipRecordsByYieldSummary.put(dateCompleted, ipRecs);
                }
                //Calculate counts for each date completed within a group
                for (Map.Entry<String,List<IpRecord>> entry2 : ipRecordsByYieldSummary.entrySet()) {
                    BigDecimal inspQty  = BigDecimal.ZERO;
                    BigDecimal ncQty  = BigDecimal.ZERO;
                    for(IpRecord ipRecord : entry2.getValue()) {
                        inspQty = inspQty.add(ipRecord.getLotQty() == null ? BigDecimal.ZERO : ipRecord.getLotQty());
                        ncQty = ncQty.add(ipRecord.getQtyMrb() == null ? BigDecimal.ZERO : ipRecord.getQtyMrb());
                    }
                    BigDecimal firstPassAccept = inspQty.subtract(ncQty);
                    BigDecimal firstPassYield = ((inspQty.subtract(ncQty)).divide(inspQty, 4, BigDecimal.ROUND_HALF_UP)).multiply(BigDecimal.valueOf(100L));
                    IpFirstPassYieldReportDTO dto = new IpFirstPassYieldReportDTO(entry.getKey(), inspQty, ncQty, firstPassAccept, firstPassYield, new SimpleDateFormat("MM/dd/yyyy").parse(entry2.getKey()));
                    ipRecordsList.add(dto);
                }
            }
        } else {
            //Create dto by group
            for (Map.Entry<String,List<IpRecord>> entry : ipRecordsByGroup.entrySet()) {
                BigDecimal inspQty  = BigDecimal.ZERO;
                BigDecimal ncQty  = BigDecimal.ZERO;
                for(IpRecord ipRecord : entry.getValue()) {
                    inspQty = inspQty.add(ipRecord.getLotQty() == null ? BigDecimal.ZERO : ipRecord.getLotQty());
                    ncQty = ncQty.add(ipRecord.getQtyMrb() == null ? BigDecimal.ZERO : ipRecord.getQtyMrb());
                }
                BigDecimal firstPassAccept = inspQty.subtract(ncQty);
                BigDecimal firstPassYield = ((inspQty.subtract(ncQty)).divide(inspQty, 4, BigDecimal.ROUND_HALF_UP)).multiply(BigDecimal.valueOf(100L));
                IpFirstPassYieldReportDTO dto = new IpFirstPassYieldReportDTO(entry.getKey(), inspQty, ncQty, firstPassAccept, firstPassYield, null);
                ipRecordsList.add(dto);
            }
        }
        return ipRecordsList;
    }

    public String getDateForYieldGrouping(String yieldBy, Date date, Date fromDate) {
        String responseDate = null;
        SimpleDateFormat formatter = new SimpleDateFormat("MM/dd/yyyy");
        if("weekly".equals(yieldBy)) {  //Use prior sunday
            LocalDate dateComp = date.toInstant().atZone(ZoneId.systemDefault()).toLocalDate();
            LocalDate prevSundayDateLocal = dateComp.with(TemporalAdjusters.previousOrSame( DayOfWeek.SUNDAY ));
            Date prevSundayDate = java.sql.Date.valueOf(prevSundayDateLocal);
            responseDate = formatter.format(prevSundayDate);
        } else if("monthly".equals(yieldBy)) { //Use from day as a first day of the month
            Date tempDate = date;
            tempDate.setDate(fromDate.getDate());
            responseDate =formatter.format(tempDate);
        } else { //daily - use date completed
            responseDate =formatter.format(date);
        }
        return responseDate;
    }

    public ReportResponseDTO getFaiReport(IpFaiReportRequestDTO req) throws Exception {
        GBusinessUnit bu = businessUnitDAO.getGBusinessUnit( req.getBusinessUnit() );
        boolean controlInspectionsAtMbu = "T".equals(bu.getBuIsMasterBu()) && "T".equals(bu.getControlInspectionsAtMbu());
        List<String> buList;
        if ( controlInspectionsAtMbu ) {
            buList = businessUnitService.getChildrenOrParentBusinessUnits( req.getBusinessUnit() );
        } else {
            buList = businessUnitService.getBusinessUnitList( req.getBusinessUnit() );
        }

        String webAppContextPath = context.getRealPath("");
        String compiledReportFilePath = webAppContextPath +"WEB-INF"+File.separator+"reports"+File.separator+"as9102RevC"+File.separator+"as9102RevC.jasper";

        List<as9102DTO> recList =  inspectionDAO.getAs9102InitialData(req, buList, controlInspectionsAtMbu);
        if (recList.isEmpty()) {
            throw new IllegalStateException("AS9102_NOT_FOUND_FOR_SEARCH");
        }

        GSetup gSetup = gSetupDAO.getGSetup("WEB");

        String tempName = webAppContextPath + "WEB-INF" + File.separator + "reports" + File.separator +
                "as9102RevC";
        //File parentFolder = new File(webAppContextPath + "WEB-INF" + File.separator + "reports");
        String strDate = getCurrentLocalDateTimeStamp();
        String zipFileName = "as9102RevCreport";
        String zipName = zipFileName + "_" + strDate;

        List<Triple<String, ReportResponseDTO, AttachmentManager>> reports = new ArrayList<>();

        for (as9102DTO rec : recList) {
            rec.setOrganizationName(gSetup.getOrganizationName());

            AttachmentManager attachMgr = new AttachmentManager();
            JasperPrint jasperPrint = this.fillAs9102Report(compiledReportFilePath, req.isPrintAttach(), rec, attachMgr, buList);
            ReportResponseDTO responsePdf = new ReportResponseDTO();
            reportService.exportToPdfCustomFont(jasperPrint, responsePdf,
                    rec.getName() + "_" + "As9102Report.pdf", "Source Han Sans");
            reports.add(Triple.of(rec.getName(), responsePdf, attachMgr));
        }

        ReportResponseDTO response = reportService.triplesToReportResponse(tempName, zipName, reports);

        return response;
    }

    public IpMasterRelationQueryResultDTO getIpMaster (IpMasterRelationQueryDTO request) {
        IpMasterRelationQueryResultDTO response = new IpMasterRelationQueryResultDTO();
        response.setIpMasterList(inspectionDAO.getIpMasterList(request));
        return response;
    }

    public IpSampleLevelListResponseDTO getIpSampleLevelHistList(IpSampLevelQueryRequestDTO req) throws Exception{
        IpSampleLevelListResponseDTO response = new IpSampleLevelListResponseDTO();
        List<IpSampLevelHist> resultList =  inspectionDAO.getIpSampLevelHistList(req.getIpMasterPk(), req.getBusinessUnit());
        response.setIpSampleLevelHistList(resultList);
        return response;
    }

    public IpSampLevelQueryResponseDTO getIpSampLevel(IpSampLevelQueryRequestDTO request) {
        IpSampLevelQueryResponseDTO response = new IpSampLevelQueryResponseDTO();
        response.setIpSampLevelList(inspectionDAO.getIpSampLevel(request));
        return response;
    }

    public IpSampLevelSaveUpdateRequestDTO saveUpdateIpSampLevel(IpSampLevelSaveUpdateRequestDTO request) throws Exception{
        IpSampLevelSaveUpdateRequestDTO response = new IpSampLevelSaveUpdateRequestDTO();
        long ipMasterPk = 0;
        if(request.getIsCreating()) {
            response = createIpMaster(request);
            ipMasterPk = response.getIpMaster().getIpMasterPk();
        } else {
            ipMasterPk = request.getIpMaster().getIpMasterPk();
        }

        if(!isNullorEmpty(response.getMessage())) {
            return response;
        }

        List<IpSampLevel> ipSampLevels = request.getIpSampLevelList();
        if(!isNull(ipSampLevels) && ipSampLevels.size() > 0) {
            saveOrUpdateIpSampLevels(ipSampLevels, ipMasterPk);
        }
        return response;
    }

    public IpSampLevelSaveUpdateRequestDTO deleteOrReactiveIpMasterRecord(IpSampLevelSaveUpdateRequestDTO request) {
        IpSampLevelSaveUpdateRequestDTO response = new IpSampLevelSaveUpdateRequestDTO();
        if(request.getIsDeleting()) {
            request.getIpMaster().setrStatus("I");
        } else if(request.getIsReactivating()){
            request.getIpMaster().setrStatus("A");
        }
        response = deleteOrReactiveIpMaster(request);
        return response;
    }

    void populateDefaultValues(IpSampLevel ipSampLevel, long ipMasterPk) {
        Date currentDate = dateUtils.getCurrentUTCDate();
        if(ipSampLevel.getIpStartDate() == null) {
            ipSampLevel.setIpStartDate(currentDate);
        }
        if(ipSampLevel.getNcStartDate() == null) {
            ipSampLevel.setNcStartDate(currentDate);
        }
        if(ipSampLevel.getScrStartDate() == null) {
            ipSampLevel.setScrStartDate(currentDate);
        }
        ipSampLevel.setChangeId(userInfo.getLoginId());
        ipSampLevel.setChangeDate(currentDate);
        ipSampLevel.setIpMasterPk(ipMasterPk);
        ipSampLevel.setChangeSource(AutoSamplingDAO.TChangeSource.IP_CHANGE_SRC.getValue());
    }

    public void saveOrUpdateIpSampLevels (List<IpSampLevel> ipSampLevels , long ipMasterPk) {
        for(IpSampLevel ipSampLevel : ipSampLevels) {
            IpSampLevel existingIpSampLevel = inspectionDAO.getIpSampLevel(ipMasterPk, ipSampLevel.getPlanCode(), ipSampLevel.getBusinessUnit());
            if(!isNull(existingIpSampLevel)) {
                long currentRevision = existingIpSampLevel.getCurrLvlRev();
                copyProperties(ipSampLevel, existingIpSampLevel);
                existingIpSampLevel.setCurrLvlRev(currentRevision + 1L);
                ipSampLevel = existingIpSampLevel;
            } else {
                ipSampLevel.setIpMasterPk(ipMasterPk);
                ipSampLevel.setCurrLvlRev(1L);
            }
            populateDefaultValues(ipSampLevel, ipMasterPk);

            inspectionDAO.saveOrUpdate(ipSampLevel);
            IpSampLevelHist ipSampLevelHist = new IpSampLevelHist();
            copyProperties(ipSampLevel, ipSampLevelHist);
            inspectionDAO.saveOrUpdate(ipSampLevelHist);
        }
    }

    private boolean addThisFailure(ResultAndMessage resultPair, ValidationType validation,
                                   boolean userAcceptedWarnings) {
        boolean fail =
                (!resultPair.isSuccessful && (validation != ValidationType.Lookup || (validation == ValidationType.Lookup && !userAcceptedWarnings)));
        return fail;
    }

    private IpSampLevelSaveUpdateRequestDTO deleteOrReactiveIpMaster(IpSampLevelSaveUpdateRequestDTO request) {
        IpSampLevelSaveUpdateRequestDTO response = new IpSampLevelSaveUpdateRequestDTO();
        IpMaster ipMaster = request.getIpMaster();
        inspectionDAO.saveOrUpdate(ipMaster);
        ipMaster = inspectionDAO.getIpMasterRecord(ipMaster.getPartNumber(), ipMaster.getOperationCode(),
                ipMaster.getBusinessUnit());
        response.setIpMaster(ipMaster);
        return response;
    }

    private String getValidationMessageIpMasterRelation (IpMasterRelationValidationDTO req,  boolean userAcceptedWarnings, IpSetup ipSetup) throws Exception{
        ResultAndMessage resultPair;
        List<ValidationResponse> fails = new ArrayList<>();
        ValidationType validation = ValidationType.Off;

        String validMessage = new String();

        validation = ValidationType.fromString(ipSetup.getPnValidate());
        resultPair = validationService.validatePart(req.getPartNumber(), req.getBusinessUnit(), validation);
        if (addThisFailure(resultPair, validation, userAcceptedWarnings)) {
            fails.add(new ValidationResponse("partNumber", validation.getText(), null));
        }

        validation = ValidationType.fromString(ipSetup.getOperationValidate());
        resultPair = validationService.validateOperation(req.getOperationCode(), req.getBusinessUnit(), validation, EnumTypes.MODULE_NAME.IP, null, null);
        if (addThisFailure(resultPair, validation, userAcceptedWarnings)) {
            fails.add(new ValidationResponse("operationCode", validation.getText(), null));
        }

        if(!fails.isEmpty()) {
            validMessage = new ObjectMapper().writeValueAsString(fails);
            return validMessage;
        }

        return validMessage;
    }

    private void populateDefaultValuesForIpMaster(IpMaster ipMaster, IpSetup ipSetup) {
        String defaultValue = ipSetup.getDfltKeyValue();
        if(isNullorEmpty(ipMaster.getOperationCode())) {
            ipMaster.setOperationCode(defaultValue);
        }
        if(isNullorEmpty(ipMaster.getPartNumber())) {
            ipMaster.setPartNumber(defaultValue);
        }
    }

    private IpSampLevelSaveUpdateRequestDTO createIpMaster(IpSampLevelSaveUpdateRequestDTO request) throws Exception{
        IpSampLevelSaveUpdateRequestDTO response = new IpSampLevelSaveUpdateRequestDTO();
        IpMaster ipMaster = request.getIpMaster();

        IpMasterRelationValidationDTO ipMasterRelationValidationDTO =
                new IpMasterRelationValidationDTO(ipMaster.getPartNumber(), ipMaster.getOperationCode(), ipMaster.getBusinessUnit());

        IpSetup ipSetup = ipSetupDAO.getIpSetupObject(ipMaster.getBusinessUnit());
        String failureMessage = getValidationMessageIpMasterRelation(ipMasterRelationValidationDTO, request.getUserAcceptedWarnings(), ipSetup);
        if(!isNullorEmpty(failureMessage)) {
            request.setMessage(failureMessage);
            request.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            request.setIpMaster(ipMaster);
            return request;
        }

        this.populateDefaultValuesForIpMaster(ipMaster, ipSetup);
        IpMaster ipMasterFromDb = inspectionDAO.getIpMasterRecord(ipMaster.getPartNumber(), ipMaster.getOperationCode(),
                ipMaster.getBusinessUnit());
        if(!isNull(ipMasterFromDb)) {
            boolean isActive = ipMasterFromDb.getrStatus().equals("A");
            request.setMessage(isActive ? "ACTIVE_IP_MASTER_EXIST" : "DEACTIVE_IP_MASTER_EXIST");
            request.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            request.setIpMaster(ipMasterFromDb);
            return request;
        }

        inspectionDAO.saveOrUpdate(ipMaster);
        ipMaster = inspectionDAO.getIpMasterRecord(ipMaster.getPartNumber(), ipMaster.getOperationCode(),
                ipMaster.getBusinessUnit());
        response.setIpMaster(ipMaster);
        return response;
    }

    public GProcessCodeResponseDTO getProcessCodeByOperationStep(GProcessCodeByOperationRequestDTO request) {
        GProcessCodeResponseDTO response = new GProcessCodeResponseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        GWorkOrderOperationSteps operationStep = workOrderDAO.getGWorkOrderOperationStep(request.getWorkOrder(),
                request.getOperationCode(), Long.toString(request.getStepOrder()), Long.toString(request.getStepOrderSub()),
                request.getBusinessUnit(), "");
        if (!(isNull(operationStep) || isNullorEmpty(operationStep.getProcessCode()))) {
            response.setProcessCode(gProcessCodesDAO.getProcess(operationStep.getProcessCode(), businessUnitList));
        }
        return response;
    }

    private boolean validateIpCompletingWhileClosingLinkedNc(IpRecord ipRecord, IpType ipType) {
        boolean isValid = true;
        BigDecimal acceptedQty = ipRecord.getQtyAccepted() != null ? ipRecord.getQtyAccepted() : BigDecimal.ZERO;
        BigDecimal scrapQty = ipRecord.getQtyScrap() != null ? ipRecord.getQtyScrap() : BigDecimal.ZERO;
        BigDecimal mrbQty = ipRecord.getQtyMrb() != null ? ipRecord.getQtyMrb() : BigDecimal.ZERO;
        BigDecimal totalAcceptedScrapedMrbQty = acceptedQty.add(scrapQty).add(mrbQty);
        BigDecimal openQty = ipRecord.getLotQty().subtract(totalAcceptedScrapedMrbQty);
        //Mrb Qty > 0 means has open nc quty
        if (openQty.compareTo(BigDecimal.ZERO) > 0 || ("T".equals(ipType.getPrvntCmpltOnNcr()) && mrbQty.compareTo(BigDecimal.ZERO) > 0)) {
            isValid = false;
        }
        return isValid;
    }

    public boolean canDeleteIpCommonCritList(String critCode,List<String> businessUnits) {
        IpCommodityCodeToCommonCriteriaResponseListDTO ipCommodityToCommonCriteriaResp = criteriaDAO.getIpCommodityToCommonCriteriaList(null,businessUnits,critCode, null);
        boolean response = ipCommodityToCommonCriteriaResp.getIpCommodityToCommonCriteriaList().isEmpty() ? true : false;
        if (!response) {
            return response;
        }

        OperationCodeToCommonCriteriaResponseListDTO operationToCommonCriteriaResp = criteriaDAO.getOperationToCommonCriteriaList(null,businessUnits,critCode, null);
        response = operationToCommonCriteriaResp.getCriteriaList().isEmpty() ? true : false;
        if (!response) {
            return response;
        }

        PartGroupToCommonCriteriaListResponseDTO partGroupToCommonCriteriaResp = criteriaDAO.getPartGroupToCommonCriteriaList(null,businessUnits,critCode, null);
        response = partGroupToCommonCriteriaResp.getCriteriaList().isEmpty() ? true : false;
        if (!response) {
            return response;
        }

        IpProcessToCommonCriteriaListResponseDTO ipProcessToCommonCriteriaResp = criteriaDAO.getIpProcessToCommonCriteriaList(null,businessUnits,critCode, null);
        response = ipProcessToCommonCriteriaResp.getCriteriaList().isEmpty() ? true : false;

        return response;
    }
    public boolean checkValidOperationCode(IPInspectRecord req, IpType ipType, IpSetup ipSetup) {
        if ("F".equals(req.getIptype())
                && "T".equals(ipType.getFirstReceipt())
                && (isNullorEmpty(req.getOperationCode()) || req.getOperationCode().equals(ipSetup.getDfltKeyValue()))
                && "O".equals(ipType.getFirstArticleKeyRel())) {
            return false;
        } else {
            return true;
        }
    }

    public IpRecordResponseDTO getIpRecord(IpRecordRequestDTO request) {
        IpRecordResponseDTO response = new IpRecordResponseDTO();
        response.setIpRecord(inspectionDAO.getIpRecord(request.getBusinessUnit(), request.getSequenceNumber()));
        return response;
    }

    public ReportResponseDTO getIpLotCertificationLetterReport(IpRecordRequestDTO request) throws Throwable {
        String webAppContextPath = context.getRealPath("");
        String compiledReportFilePath = webAppContextPath + File.separator
                + "WEB-INF" + File.separator + "reports" + File.separator
                + "ipLotCertificationLetterReport" + File.separator + "ipLotCertificationLetter.jasper";
        ReportResponseDTO response = fillIpLotCertificationLetterReport(compiledReportFilePath, request);
        return response;
    }

    public ReportResponseDTO fillIpLotCertificationLetterReport(String compiledReportFilePath, IpRecordRequestDTO request) throws Throwable {
        ReportResponseDTO response = new ReportResponseDTO();
        IpLotCertificationLetterReportDTO ipLotCertificationLetter = new IpLotCertificationLetterReportDTO();
        IpRecord ipRecord = inspectionDAO.getIpRecord(request.getBusinessUnit(), request.getSequenceNumber());
        if (ipRecord.getLotQty() != null) {
            ipRecord.setLotQty(ipRecord.getLotQty().setScale(4, RoundingMode.HALF_UP));
        }
        if (ipRecord.getQtyAccepted() != null) {
            ipRecord.setQtyAccepted(ipRecord.getQtyAccepted().setScale(4, RoundingMode.HALF_UP));
        }
        if (ipRecord.getQtyMrb() != null) {
            ipRecord.setQtyMrb(ipRecord.getQtyMrb().setScale(4, RoundingMode.HALF_UP));
        }
        if (ipRecord.getQtyScrap() != null) {
            ipRecord.setQtyScrap(ipRecord.getQtyScrap().setScale(4, RoundingMode.HALF_UP));
        }
        IpType ipType = inspectionDAO.getIpType(ipRecord.getTypeCode(), ipRecord.getTypeRev(), ipRecord.getBusinessUnit() );

        fillIdentificationAndResultSectionOfLotCertificationLetterReport(ipLotCertificationLetter, ipRecord, ipType);
        fillTransactionAndCriteriaSectionOfLotCertificationLetterReport(ipLotCertificationLetter, ipRecord, ipType);
        fillAssociatedNcSectionOfLotCertificationLetterReport(ipLotCertificationLetter, ipRecord);

        timeZoneConvertService.convertTimeZoneForIpLotCertificationLetter(ipLotCertificationLetter);
        JRBeanCollectionDataSource lotCertificationLetterReportDataSource = new JRBeanCollectionDataSource(List.of(ipLotCertificationLetter), false);
        Map<String, Object> parameters = new HashMap<>();
        byte[] companyLogoByteArray = userInfo.getReportHeaderImage();
        if (companyLogoByteArray != null) {
            BufferedImage image = ImageIO.read(new ByteArrayInputStream(companyLogoByteArray));
            parameters.put("companyLogo", image);
            parameters.put("showGraphicHeader", true);
        }
        JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters, lotCertificationLetterReportDataSource);
        reportService.exportToPdf(jasperPrint, response, "IP Lot Certification Letter Report.pdf");
        return response;
    }

    private void fillIdentificationAndResultSectionOfLotCertificationLetterReport(IpLotCertificationLetterReportDTO ipLotCertificationLetter,
                                                                         IpRecord ipRecord, IpType ipType) {
        copyProperties(ipRecord, ipLotCertificationLetter);
        if (!isNullorEmpty(ipRecord.getPartNumber())) {
            GItemMaster itemMaster = itemDAO.getItemMaster(ipRecord.getPartNumber(), ipRecord.getBusinessUnit());
            if (!isNull(itemMaster)) {
                ipLotCertificationLetter.setPartDesc(itemMaster.getPartDesc());
            }
        }
        if (!isNull(ipType) && "T".equals(ipType.getUseDefIfnoCrit())) {
            ipLotCertificationLetter.setShowDefaultCritLabel(true);
        }
    }

    private void fillTransactionAndCriteriaSectionOfLotCertificationLetterReport(IpLotCertificationLetterReportDTO ipLotCertificationLetter,
                                                                                 IpRecord ipRecord, IpType ipType) throws Exception {
        IpSetup ipSetup = inspectionDAO.getIpSetup(userInfo.getBusinessUnit());
        List<SerialDTO> serialDTOList = getIpTransectList(ipRecord.getBusinessUnit(), ipRecord.getIpsn(), ipRecord.getWorkOrder());
        ipLotCertificationLetter.setIpTransactionList(serialDTOList);
        serialDTOList.forEach(transaction -> {
            if (transaction.getQuantity() != null) {
               transaction.setQuantity(transaction.getQuantity().setScale(4, RoundingMode.HALF_UP));
            }
        });
        List<SerialDTO> lotControlledTransactionList = serialDTOList.stream().filter(transaction -> !isNullorEmpty(transaction.getLotCode())).toList();
        ipLotCertificationLetter.setIpLotControlledTransactionList(lotControlledTransactionList);
        List<IpResult> ipResultList = inspectionDAO.getIpResultList(ipRecord.getBusinessUnit(), ipRecord.getIpsn());
        List<InspectionCriteriaDTO> criteriaList = transformIpResults(
                ipResultList, ipType, ipRecord.getLotQty().longValue(), ipSetup, serialDTOList, ipRecord.getIpsn());
        criteriaList.forEach(criteria -> {
            if (criteria.getPassQty() != null) {
                criteria.setPassQty(criteria.getPassQty().setScale(4, RoundingMode.HALF_UP));
            }
            if (criteria.getFailQty() != null) {
                criteria.setFailQty(criteria.getFailQty().setScale(4, RoundingMode.HALF_UP));
            }
            if (criteria.getMeasure() != null) {
                criteria.setMeasure(criteria.getMeasure().setScale(4, RoundingMode.HALF_UP));
            }
        });
        populateAndSetMinMaxAvgMeasure(criteriaList);
        ipLotCertificationLetter.setIpSpecificCriteriaList(criteriaList.stream().filter(criteria -> "S".equals(criteria.getCritType()) ||
                "H".equals(criteria.getCritType())).toList());
        ipLotCertificationLetter.setIpCommToCritList(criteriaList.stream().filter(criteria -> "C".equals(criteria.getCritType())).toList());
        ipLotCertificationLetter.setIpPgrpToCritList(criteriaList.stream().filter(criteria -> "P".equals(criteria.getCritType())).toList());
        ipLotCertificationLetter.setIpProcessToCritList(criteriaList.stream().filter(criteria -> "R".equals(criteria.getCritType())).toList());
        ipLotCertificationLetter.setIpOperationToCritList(criteriaList.stream().filter(criteria -> "O".equals(criteria.getCritType())).toList());
        ipLotCertificationLetter.setIpCriteriaList(criteriaList.stream().filter(criteria ->
                !"S".equals(criteria.getCritType()) &&
                !"H".equals(criteria.getCritType()) &&
                !"C".equals(criteria.getCritType()) &&
                !"P".equals(criteria.getCritType()) &&
                !"R".equals(criteria.getCritType()) &&
                !"O".equals(criteria.getCritType())).toList());
    }

    private void fillAssociatedNcSectionOfLotCertificationLetterReport(IpLotCertificationLetterReportDTO ipLotCertificationLetter, IpRecord ipRecord) {
        List <LinkedNcForLotCertLetterReportDTO> linkedNcList = new ArrayList<>();
        List<Nonconform> nonconformList = nonconformanceDAO.getLinkedNcRecordList(ipRecord.getBusinessUnit(), "IP", ipRecord.getIpsn());
        for (Nonconform ncRecord : nonconformList) {
            LinkedNcForLotCertLetterReportDTO linkedNc = new LinkedNcForLotCertLetterReportDTO();
            if (ncRecord.getNcQtyNc() != null) {
                ncRecord.setNcQtyNc(ncRecord.getNcQtyNc().setScale(4, RoundingMode.HALF_UP));
            }
            copyProperties(ncRecord, linkedNc);
            linkedNcList.add(linkedNc);
        }
        ipLotCertificationLetter.setIpAssociatedNcList(linkedNcList);
    }

    private void populateAndSetMinMaxAvgMeasure(List<InspectionCriteriaDTO> ipCriteriaListForReport) {
        for (InspectionCriteriaDTO criteriaForReport : ipCriteriaListForReport) {
            List<InspectionCriteriaDTO> matchedCriteriaList = ipCriteriaListForReport.stream()
                    .filter(item -> item.getCritCode().equals(criteriaForReport.getCritCode())
                            && item.getCritSN().equals(criteriaForReport.getCritSN())
                            && item.getMeasure() != null).toList();

            BigDecimal minMeasure = matchedCriteriaList.stream()
                    .map(InspectionCriteriaDTO::getMeasure)
                    .min(Comparator.naturalOrder())
                    .orElse(BigDecimal.ZERO);

            BigDecimal maxMeasure = matchedCriteriaList.stream()
                    .map(InspectionCriteriaDTO::getMeasure)
                    .max(Comparator.naturalOrder())
                    .orElse(BigDecimal.ZERO);

            BigDecimal totalMeasure = matchedCriteriaList.stream()
                    .map(InspectionCriteriaDTO::getMeasure)
                    .reduce(BigDecimal.ZERO, BigDecimal::add);
            BigDecimal avgMeasure = BigDecimal.ZERO;
            if (!matchedCriteriaList.isEmpty()) {
                avgMeasure = totalMeasure.divide(BigDecimal.valueOf(matchedCriteriaList.size()), 2, RoundingMode.HALF_UP);
            }

            criteriaForReport.setMinMeasure(minMeasure);
            criteriaForReport.setMaxMeasure(maxMeasure);
            criteriaForReport.setAvgMeasure(avgMeasure);
        }
    }

    private void createSpcCriteriaViaCopyWiz(IpCriteria ipCritRecord) {
        SpcCriteria spcCriteria = spcDAO.getCriteria(ipCritRecord.getBusinessUnit(), ipCritRecord.getSpcCritSn());
        if (spcCriteria != null) {
            spcCriteria.setSpcCriteriaPk(0);
            spcCriteria.setCritSn(0);
            spcCriteria.setCritRev(1);
            ipCritRecord.setSpcCritSn(spcService.createIpSpcCriteria(spcCriteria, true, null));
        }
    }

    private boolean checkLotQtyNullOrZero(IPInspectRecord record) {
        return record != null && (record.getLotQty() == null || BigDecimal.ZERO.equals(record.getLotQty()));
    }

    private BigDecimal returnWoStepQuantityForIp(GWorkOrders workOrder, IPInspectRecord ipRecord) {
        if (ipHasStepInfo(ipRecord)) {
            return workOrderService.getWorkOrderStepQty(workOrder, ipRecord.getStepOrder().toString(),
                    ipRecord.getStepOrderSub().toString(), ipRecord.getOperationCode());
        }
        return workOrder.getOrderQty();
    }

    private boolean ipHasStepInfo(IPInspectRecord ipRecord) {
        return !isNull(ipRecord.getWorkOrder()) && !isNull(ipRecord.getOperationCode()) && !isNull(ipRecord.getStepOrder())
                && !isNull(ipRecord.getStepOrderSub());
    }


    private void insertRecordOnDmWhere(IpRecord ipRecord, String critCode, long currAttGrp) throws SQLException {

        DmWhereUsedRequestDTO dmWhereUsedRequestDTO = new DmWhereUsedRequestDTO();
        List<DmWhereUsedDTO> dmWhereUsedDTOList = new ArrayList<>();
        DmWhereUsedDTO dmWhereUsedDTO = new DmWhereUsedDTO();
        dmWhereUsedDTO.setModuleType("IP");
        dmWhereUsedDTO.setBusinessUnit(ipRecord.getBusinessUnit());
        dmWhereUsedDTO.setAttachmentGrp(currAttGrp);
        dmWhereUsedDTO.setPrevAttachGrp(0L);
        dmWhereUsedDTO.setAttachBarName("Inserted Criteria Instructions");
        dmWhereUsedDTO.setSeqSuppNum(String.valueOf(ipRecord.getIpsn()));
        dmWhereUsedDTO.setPartAssetNum(ipRecord.getPartNumber());
        dmWhereUsedDTO.setCritTaskSerial(critCode);
        dmWhereUsedDTOList.add(dmWhereUsedDTO);
        dmWhereUsedRequestDTO.setDmWhereUsedDTOList(dmWhereUsedDTOList);
        dmDocumentService.updateDmWhereUsedList(dmWhereUsedRequestDTO);
    }

    public BaseDTO evaluateFAIRecordReviewedBy (IpFaiReportRequestDTO req) throws Exception {
        BaseDTO response = new BaseDTO();
        response.setMessage("");
        response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);

        GBusinessUnit bu = businessUnitDAO.getGBusinessUnit( req.getBusinessUnit() );
        boolean controlInspectionsAtMbu = "T".equals(bu.getBuIsMasterBu()) && "T".equals(bu.getControlInspectionsAtMbu());
        List<String> buList;
        if ( controlInspectionsAtMbu ) {
            buList = businessUnitService.getChildrenOrParentBusinessUnits( req.getBusinessUnit() );
        } else {
            buList = businessUnitService.getBusinessUnitList( req.getBusinessUnit() );
        }
        List<as9102DTO> recList =  inspectionDAO.getAs9102InitialData(req, buList, controlInspectionsAtMbu);
        if (recList.isEmpty()) {
            response.setMessage("AS9102_NOT_FOUND_FOR_SEARCH");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }

        for (as9102DTO rec : recList) {
            if (isNullorEmpty(rec.getReviewedBy())) {
                response.setMessage("FAI_NOT_REVIEWED_WARNING");
                response.setMessageType(EnumTypes.MESSAGE_TYPE.WARNING);
                break;
            }
        }
        return response;
    }
}
