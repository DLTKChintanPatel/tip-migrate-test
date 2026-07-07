// LINT_TAG FDA99768BEEB9F401F8B8B809E5AD9195F5A65CB97C507BE6E7E487115640B8A

package com.tiptech.tipqaservices.service;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.tiptech.tipqadatamodel.dao.AcIdsDAO;
import com.tiptech.tipqadatamodel.dao.AccessControlDAO;
import com.tiptech.tipqadatamodel.dao.AgingDAO;
import com.tiptech.tipqadatamodel.dao.BaseDAO;
import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.dao.ComplaintHandlingDAO;
import com.tiptech.tipqadatamodel.dao.CorrectiveActionDAO;
import com.tiptech.tipqadatamodel.dao.CustomElementDAO;
import com.tiptech.tipqadatamodel.dao.CustomerDAO;
import com.tiptech.tipqadatamodel.dao.DMDocumentDAO;
import com.tiptech.tipqadatamodel.dao.DefectCodesDAO;
import com.tiptech.tipqadatamodel.dao.DefectLocationDAO;
import com.tiptech.tipqadatamodel.dao.DispositionCodesDAO;
import com.tiptech.tipqadatamodel.dao.FracasIdentifierDAO;
import com.tiptech.tipqadatamodel.dao.GApprovalGroupsDAO;
import com.tiptech.tipqadatamodel.dao.GCaCodeDAO;
import com.tiptech.tipqadatamodel.dao.GCauseCodesDAO;
import com.tiptech.tipqadatamodel.dao.GComplaintCodeDAO;
import com.tiptech.tipqadatamodel.dao.GDllCodesDAO;
import com.tiptech.tipqadatamodel.dao.GProcessCodesDAO;
import com.tiptech.tipqadatamodel.dao.GSerialAssignDAO;
import com.tiptech.tipqadatamodel.dao.GVendorDAO;
import com.tiptech.tipqadatamodel.dao.GtCalRecordDAO;
import com.tiptech.tipqadatamodel.dao.GtPreventMaintenanceDAO;
import com.tiptech.tipqadatamodel.dao.InspectionDAO;
import com.tiptech.tipqadatamodel.dao.ItemDAO;
import com.tiptech.tipqadatamodel.dao.MemosDAO;
import com.tiptech.tipqadatamodel.dao.NcTracePopupDAO;
import com.tiptech.tipqadatamodel.dao.NcTypeDAO;
import com.tiptech.tipqadatamodel.dao.NonconformanceDAO;
import com.tiptech.tipqadatamodel.dao.NonconformanceDispositionManagerDAO;
import com.tiptech.tipqadatamodel.dao.NonconformanceLineDao;
import com.tiptech.tipqadatamodel.dao.NonconformanceListDAO;
import com.tiptech.tipqadatamodel.dao.NonconformanceTaskDAO;
import com.tiptech.tipqadatamodel.dao.PartCriticalityDAO;
import com.tiptech.tipqadatamodel.dao.ProgramDAO;
import com.tiptech.tipqadatamodel.dao.ProjectDAO;
import com.tiptech.tipqadatamodel.dao.ReceivingDAO;
import com.tiptech.tipqadatamodel.dao.RiFirstArticleDAO;
import com.tiptech.tipqadatamodel.dao.RiMasterDAO;
import com.tiptech.tipqadatamodel.dao.RiResultDAO;
import com.tiptech.tipqadatamodel.dao.RiSetupDAO;
import com.tiptech.tipqadatamodel.dao.RiTransactDAO;
import com.tiptech.tipqadatamodel.dao.SecurityDAO;
import com.tiptech.tipqadatamodel.dao.ShopFloorDAO;
import com.tiptech.tipqadatamodel.dao.SnProcDAO;
import com.tiptech.tipqadatamodel.dao.SnSetupDAO;
import com.tiptech.tipqadatamodel.dao.SrSetupDAO;
import com.tiptech.tipqadatamodel.dao.StandardDispDAO;
import com.tiptech.tipqadatamodel.dao.TestInspectListDAO;
import com.tiptech.tipqadatamodel.dao.TransactionDAO;
import com.tiptech.tipqadatamodel.dao.UserDAO;
import com.tiptech.tipqadatamodel.dao.UtilDAO;
import com.tiptech.tipqadatamodel.dao.WorkCenterDAO;
import com.tiptech.tipqadatamodel.dao.WorkOrderDAO;
import com.tiptech.tipqadatamodel.domain.*;
import com.tiptech.tipqadatamodel.dto.AttachmentRequestDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.CorrectiveActionVerifyRequestDTO;
import com.tiptech.tipqadatamodel.dto.CorrectiveActionVerifyResponseDTO;
import com.tiptech.tipqadatamodel.dto.CustomElementDTO;
import com.tiptech.tipqadatamodel.dto.GetNcMultipleReceiverResponseDTO;
import com.tiptech.tipqadatamodel.dto.GetReceiverTracebilityRequestDTO;
import com.tiptech.tipqadatamodel.dto.GetReceiverTracebilityResponseDTO;
import com.tiptech.tipqadatamodel.dto.IPInspectRecord;
import com.tiptech.tipqadatamodel.dto.InspectionCriteriaDTO;
import com.tiptech.tipqadatamodel.dto.NcAssocWorkOrder;
import com.tiptech.tipqadatamodel.dto.NcCaCoLetterRequestDTO;
import com.tiptech.tipqadatamodel.dto.NcCaCoLetterResponseDTO;
import com.tiptech.tipqadatamodel.dto.NcClsLetterRequestDTO;
import com.tiptech.tipqadatamodel.dto.NcClsLetterResponseDTO;
import com.tiptech.tipqadatamodel.dto.NcFailureLevelPopupDTO;
import com.tiptech.tipqadatamodel.dto.NcGenericPop4DTO;
import com.tiptech.tipqadatamodel.dto.NcGenericPop5ReportDTO;
import com.tiptech.tipqadatamodel.dto.NcLineDDTO;
import com.tiptech.tipqadatamodel.dto.NcLineDTO;
import com.tiptech.tipqadatamodel.dto.NcLineDataDTO;
import com.tiptech.tipqadatamodel.dto.NcMutipleReceiversResponseDTO;
import com.tiptech.tipqadatamodel.dto.NcProcessReportTypeListResponseDTO;
import com.tiptech.tipqadatamodel.dto.NcProcessReportTypeRequestDTO;
import com.tiptech.tipqadatamodel.dto.NcProcessReportTypeResponseDTO;
import com.tiptech.tipqadatamodel.dto.NcReverseResponseDTO;
import com.tiptech.tipqadatamodel.dto.NcSerialCreateDTO;
import com.tiptech.tipqadatamodel.dto.NcSerialCreateListResponseDTO;
import com.tiptech.tipqadatamodel.dto.NcSerialDataDTO;
import com.tiptech.tipqadatamodel.dto.NcSerialListRequestDTO;
import com.tiptech.tipqadatamodel.dto.NcSerialListResponseDTO;
import com.tiptech.tipqadatamodel.dto.NcTracePopupDetailInfoDTO;
import com.tiptech.tipqadatamodel.dto.NcTraceableHistObj;
import com.tiptech.tipqadatamodel.dto.NcTraceableHistoryRequestDTO;
import com.tiptech.tipqadatamodel.dto.NcTraceableHistoryResponseDTO;
import com.tiptech.tipqadatamodel.dto.NcTypeExtDTO;
import com.tiptech.tipqadatamodel.dto.NcTypeHistDTO;
import com.tiptech.tipqadatamodel.dto.NcVoidDTO;
import com.tiptech.tipqadatamodel.dto.NcWorkflowHoldSerialsDTO;
import com.tiptech.tipqadatamodel.dto.NcWorkflowHoldStatusRequestDTO;
import com.tiptech.tipqadatamodel.dto.NcWorkflowHoldStatusResponseDTO;
import com.tiptech.tipqadatamodel.dto.NonconformListByWorkorderRequestDTO;
import com.tiptech.tipqadatamodel.dto.NonconformListByWorkorderResponseDTO;
import com.tiptech.tipqadatamodel.dto.NonconformListRequestDTO;
import com.tiptech.tipqadatamodel.dto.PhysicalQtyAndPhysicalQtyLeftDTO;
import com.tiptech.tipqadatamodel.dto.PortalNonconformanceResponseDTO;
import com.tiptech.tipqadatamodel.dto.PortalRequestDTO;
import com.tiptech.tipqadatamodel.dto.ReceiverTracebilityDTO;
import com.tiptech.tipqadatamodel.dto.ResponseDTO;
import com.tiptech.tipqadatamodel.dto.RiTransactDTO;
import com.tiptech.tipqadatamodel.dto.SaveMultipleReceiverForNcRequestDTO;
import com.tiptech.tipqadatamodel.dto.SaveReceiverTracebilityForNcRequestDTO;
import com.tiptech.tipqadatamodel.dto.SecGroupLoginRelDTO;
import com.tiptech.tipqadatamodel.dto.SerialDTO;
import com.tiptech.tipqadatamodel.dto.SnSetupDTO;
import com.tiptech.tipqadatamodel.dto.TaskPlanDataDTO;
import com.tiptech.tipqadatamodel.dto.TipPopupRequestDTO;
import com.tiptech.tipqadatamodel.dto.TipPopupRequestResponseDTO;
import com.tiptech.tipqadatamodel.dto.ncPwAdminResponseDTO;
import com.tiptech.tipqadatamodel.dto.pwAdminRequestDTO;
import com.tiptech.tipqadatamodel.dto.validationAssignToDataResponseDTO;
import com.tiptech.tipqadatamodel.dto.ApprovalGroupSuppRelDTO;
import com.tiptech.tipqadatamodel.dto.ApprovalGroupSuppRelResponseDTO;
import com.tiptech.tipqadatamodel.util.CodeMaintenanceUtilDAO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.ListUtils;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqadatamodel.util.PropertyUtil;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqadatamodel.util.TipUtils;
import com.tiptech.tipqaservices.dto.ApprovalGroupRequestDTO;
import com.tiptech.tipqaservices.dto.ApprovalGroupResponseDTO;
import com.tiptech.tipqaservices.dto.AttachmentCopyRequestDTO;
import com.tiptech.tipqaservices.dto.BaseNonconformanceDTO;
import com.tiptech.tipqaservices.dto.CauseCodeListResponseDTO;
import com.tiptech.tipqaservices.dto.CheckModifyDTO;
import com.tiptech.tipqaservices.dto.CreateMultiNcDTO;
import com.tiptech.tipqaservices.dto.CustomElementGetRequestDTO;
import com.tiptech.tipqaservices.dto.CustomElementGetResponseDTO;
import com.tiptech.tipqaservices.dto.DefectCodeResponseDTO;
import com.tiptech.tipqaservices.dto.DefectDTO;
import com.tiptech.tipqaservices.dto.DefectLocationResponseDTO;
import com.tiptech.tipqaservices.dto.DispositionCodeResponseDTO;
import com.tiptech.tipqaservices.dto.FindFormDispositionResponseDTO;
import com.tiptech.tipqaservices.dto.GDefectCodeFromProcessCodeAndDefLocRequestDTO;
import com.tiptech.tipqaservices.dto.GDefectCodesListDTO;
import com.tiptech.tipqaservices.dto.GetTotalNcQtyForLinkedNCRequestDTO;
import com.tiptech.tipqaservices.dto.GetTotalNcQtyForLinkedNCResponseDTO;
import com.tiptech.tipqaservices.dto.GetLinkedNCCountResponseDTO;
import com.tiptech.tipqaservices.dto.IPInspectDetailRequestDTO;
import com.tiptech.tipqaservices.dto.IPInspectionResponseDTO;
import com.tiptech.tipqaservices.dto.MassReassCommNcCaReesponseDTO;
import com.tiptech.tipqaservices.dto.MassReassCommNcCaRequestObj;
import com.tiptech.tipqaservices.dto.MassReassignCommNcCaRequestDTO;
import com.tiptech.tipqaservices.dto.MemoRequestDTO;
import com.tiptech.tipqaservices.dto.MemoResponseDTO;
import com.tiptech.tipqaservices.dto.NCApprovalCommentsRequestDTO;
import com.tiptech.tipqaservices.dto.NCApprovalCommentsResponseDTO;
import com.tiptech.tipqaservices.dto.NcActionHistoryRequestDTO;
import com.tiptech.tipqaservices.dto.NcActionHistoryResponseDTO;
import com.tiptech.tipqaservices.dto.NcApprovalsListRequestDTO;
import com.tiptech.tipqaservices.dto.NcApprovalsListResponseDTO;
import com.tiptech.tipqaservices.dto.NcAssocWorkOrdersListRequestDTO;
import com.tiptech.tipqaservices.dto.NcAssocWorkOrdersListResponseDTO;
import com.tiptech.tipqaservices.dto.NcBaseDTO;
import com.tiptech.tipqaservices.dto.NcCreateAndUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.NcCreateRequestDTO;
import com.tiptech.tipqaservices.dto.NcCustomDataGetRequestDTO;
import com.tiptech.tipqaservices.dto.NcCustomDataGetResponseDTO;
import com.tiptech.tipqaservices.dto.NcCustomElementDataDTO;
import com.tiptech.tipqaservices.dto.NcHoldOrReleaseRequestDTO;
import com.tiptech.tipqaservices.dto.NcKeyDataGetRequestDTO;
import com.tiptech.tipqaservices.dto.NcKeyDataGetResponseDTO;
import com.tiptech.tipqaservices.dto.NcKeyDataUpdateListRequestDTO;
import com.tiptech.tipqaservices.dto.NcLetterAndLineRequestDTO;
import com.tiptech.tipqaservices.dto.NcLetterRequestDTO;
import com.tiptech.tipqaservices.dto.NcMultipleNcsnRequestDTO;
import com.tiptech.tipqaservices.dto.NcProcessToNextStatusRequestDTO;
import com.tiptech.tipqaservices.dto.NcProcessToNextStatusResponseDTO;
import com.tiptech.tipqaservices.dto.NcReverseRequestDTO;
import com.tiptech.tipqaservices.dto.NcSerialClsListDTO;
import com.tiptech.tipqaservices.dto.NcSerialCreateListDTO;
import com.tiptech.tipqaservices.dto.NcSerialDispListDTO;
import com.tiptech.tipqaservices.dto.NcSerialMasterListResponseDTO;
import com.tiptech.tipqaservices.dto.NcSortApprovalRequestDTO;
import com.tiptech.tipqaservices.dto.NcTaskPlanDTO;
import com.tiptech.tipqaservices.dto.NcTaskPlanTemplatesDTO;
import com.tiptech.tipqaservices.dto.NcTaskPlanUpdateDTO;
import com.tiptech.tipqaservices.dto.NcTypeListResponseDTO;
import com.tiptech.tipqaservices.dto.NcTypeObjectResponseDTO;
import com.tiptech.tipqaservices.dto.NcTypeRecResponseDTO;
import com.tiptech.tipqaservices.dto.NcTypeRequestDTO;
import com.tiptech.tipqaservices.dto.NcTypeResponseDTO;
import com.tiptech.tipqaservices.dto.NcTypeSaveRequestDTO;
import com.tiptech.tipqaservices.dto.NclineCListDTO;
import com.tiptech.tipqaservices.dto.NclineClsListDTO;
import com.tiptech.tipqaservices.dto.NclineDListDTO;
import com.tiptech.tipqaservices.dto.NclineListDTO;
import com.tiptech.tipqaservices.dto.NonconformListResponseDTO;
import com.tiptech.tipqaservices.dto.NonconformanceDTO;
import com.tiptech.tipqaservices.dto.NonconformanceGetRequestDTO;
import com.tiptech.tipqaservices.dto.NonconformanceLinkedCreateRequestDTO;
import com.tiptech.tipqaservices.dto.NonconformanceLinkedMultipleCreateRequestDTO;
import com.tiptech.tipqaservices.dto.ReassignNcRequestDTO;
import com.tiptech.tipqaservices.dto.ReassignNcResponseDTO;
import com.tiptech.tipqaservices.dto.RecordLockingResponseDTO;
import com.tiptech.tipqaservices.dto.ResultDTO;
import com.tiptech.tipqaservices.dto.RiResultSaveRequestDTO;
import com.tiptech.tipqaservices.dto.RiResultSaveResponseDTO;
import com.tiptech.tipqaservices.dto.SaveInspectionRowRequestDTO;
import com.tiptech.tipqaservices.dto.SerialNumberSaveDTO;
import com.tiptech.tipqaservices.dto.SimpleCodeRequestDTO;
import com.tiptech.tipqaservices.dto.SpcNumResultsRegisterRequestDTO;
import com.tiptech.tipqaservices.dto.SpcSessionUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.SpcSessionUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.TraceableElementDTO;
import com.tiptech.tipqaservices.dto.UpdateTraceSplitRequestDTO;
import com.tiptech.tipqaservices.dto.UpdateTraceSplitResponseDTO;
import com.tiptech.tipqaservices.dto.UpdateTraceableQtyRequestDTO;
import com.tiptech.tipqaservices.dto.ValidatePartNumberRequestDTO;
import com.tiptech.tipqaservices.dto.ValidatePartNumberResponseDTO;
import com.tiptech.tipqaservices.dto.ValidateSerialAllotmentResponseDTO;
import com.tiptech.tipqaservices.dto.ValidationReportDTO;
import com.tiptech.tipqaservices.enums.NonconformanceStatus;
import com.tiptech.tipqaservices.enums.ValidationType;
import com.tiptech.tipqaservices.service.utils.InspectionUtilService;
import com.tiptech.tipqaservices.util.CodeMaintenanceUtilService;
import com.tiptech.tipqaservices.util.NcLetterLineNumberComparator;
import com.tiptech.tipqaservices.util.NextDateInRange;
import com.tiptech.tipqaservices.util.ResultAndMessage;
import com.tiptech.tipqaservices.util.TimeZoneConvertService;
import com.tiptech.tipqaservices.util.TipPopupMapUtilService;
import org.apache.commons.lang3.ArrayUtils;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.apache.maven.shared.utils.StringUtils;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.BeanCreationException;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.io.IOException;
import java.lang.reflect.InvocationTargetException;
import java.math.BigDecimal;
import java.math.BigInteger;
import java.math.RoundingMode;
import java.security.InvalidParameterException;
import java.sql.SQLException;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Collections;
import java.util.Comparator;
import java.util.Date;
import java.util.HashMap;
import java.util.HashSet;
import java.util.Iterator;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.Set;
import java.util.function.Function;
import java.util.logging.Level;
import java.util.stream.Collectors;

import static com.tiptech.tipqadatamodel.util.PropertyHelper.copyProperties;
import static com.tiptech.tipqadatamodel.util.PropertyHelper.getNullPropertyNames;
import static com.tiptech.tipqadatamodel.util.StringHelper.booleanToSimpleString;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import static java.util.Objects.isNull;
import static java.util.Objects.nonNull;
import static java.util.stream.Collectors.groupingBy;

@Service(value = "NonconformanceService")
@Scope("singleton")
public class NonconformanceService {

    final static Logger logger = LogManager.getLogger(NonconformanceService.class);

    @Autowired
    private AgingDAO agingDAO;

    @Autowired
    private NonconformanceDAO nonconformanceDAO;

    @Autowired
    private NonconformanceTaskDAO nonconformanceTaskDAO;

    @Autowired
    private NonconformanceListDAO nonconformanceListDAO;

    @Autowired
    private CorrectiveActionDAO correctiveActionDAO;

    @Autowired
    private GApprovalGroupsDAO gApprovalGroupsDAO;

    @Autowired
    private MemosDAO memosDAO;

    @Autowired
    private NcTypeDAO ncTypeDAO;

    @Autowired
    private GVendorDAO gVendorDAO;

    @Autowired
    private GCaCodeDAO gCaCodeDAO;

    @Autowired
    private GProcessCodesDAO gProcessCodesDAO;

    @Autowired
    private GCauseCodesDAO gCauseCodesDAO;

    @Autowired
    private DefectLocationDAO  defectLocationDAO;

    @Autowired
    private DefectCodesDAO  defectCodesDAO;

    @Autowired
    private UserInfo userInfo;

    @Autowired
    private UtilService utilService;

    @Autowired
    private UserService userService;

    @Autowired
    private RecordLockingService recordLockingService;

    @Autowired
    private ValidationService validationService;

    @Autowired
    private DateUtils dateUtils;

    @Autowired
    private BusinessUnitDAO businessUnitDAO;

    @Autowired
    private DispositionCodesDAO dispositionCodesDAO;

    @Autowired
    private MemoService memoService;

    @Autowired
    private WorkOrderDAO workOrderDAO;

    @Autowired
    private AgingService agingService;

    @Autowired
    private ItemDAO itemDAO;

    @Autowired
    private ProjectDAO projectDAO;

    @Autowired
    private TransactionDAO transactionDAO;

    @Autowired
    private InspectionDAO inspectionDAO;

    @Autowired
    private ReceivingDAO receivingDAO;

    @Autowired
    private RiFirstArticleDAO riFirstArticleDAO;

    @Autowired
    private SessionFactory sessionFactory;

    @Autowired
    private SrSetupDAO srSetupDAO;

    @Autowired
    private NextDateInRange nextDateInRange;

    @Autowired
    private UserDAO userDAO;

    @Autowired
    private ExportLicenseService exportLicenseSvc;

    @Autowired
    private LookupService lookupService;

    @Autowired
    private NonconformanceDispositionManagerDAO nonconformanceDispositionManagerDAO;

    @Autowired
    private BusinessUnitService businessUnitService;

    @Autowired
    private FracasIdentifierDAO fracasIdentifierDAO;

    @Autowired
    private PartCriticalityDAO partCriticalityDAO;

    @Autowired
    private RiTransactDAO riTransactDAO;

    @Autowired
    private CustomDataCaptureService customDataCaptureService;

    @Autowired
    private CustomElementDAO customElementDao;

    @Autowired
    InspectionUtilService inspectionUtilService;

    @Autowired
    private SnProcDAO snProcDAO;

    @Autowired
    private InspectionService inspectionService;

    @Autowired
    private CodeMaintenanceUtilDAO codeMaintenanceUtilDAO;

    @Autowired
    private CodeMaintenanceUtilService codeMaintenanceUtilService;

    @Autowired
    private SecurityDAO securityDAO;

    @Autowired
    private NonconformanceLineDao nonconformanceLineDAO;

    @Autowired
    private ProgramDAO programDAO;

    @Autowired
    private WorkCenterDAO workCenterDAO;

    @Autowired
    private NcTracePopupDAO ncTracePopupDAO;

    @Autowired
    private NotificationTemplateService notificationTemplateService;

    @Autowired
    private ReceivingInspectionService receivingInspectionService;

    @Autowired
    private NonconformanceTaskService nonconformanceTaskService;

    @Autowired
    private UtilDAO utilDAO;

    @Autowired
    private AccessControlDAO accessControlDAO;

    @Autowired
    private RiSetupDAO riSetupDAO;

    @Autowired
    private RiMasterDAO riMasterDAO;

    @Autowired
    private TestInspectListDAO testInspectListDAO;

    @Autowired
    private SnProcService snProcService;

    @Autowired
    private WoCloseUtilService woCloseUtilService;

    @Autowired
    private ShopFloorDAO shopFloorDAO;

    @Autowired
    private GSerialAssignDAO gSerialAssignDAO;

    @Autowired
    private DMDocumentDAO dmDocumentDAO;

    @Autowired
    private RiResultDAO riResultDAO;

    @Autowired
    private GtCalRecordDAO gtCalRecordDAO;
    


    @Autowired
    private GtPreventMaintenanceDAO gtPreventMaintenanceDAO;

    @Autowired
    private ComplaintHandlingDAO complaintHandlingDAO;

    @Autowired
    private GComplaintCodeDAO gComplaintCodeDAO;

    @Autowired
    private SnSetupDAO snSetupDAO;

    @Autowired
    private ApprovalGroupService approvalGroupService;

    @Autowired
    private SpcService spcService;
    
    @Autowired
    private WorkOrderService workOrderService;

    @Autowired
    private UiLayoutService uiLayoutService;

    @Autowired
    private CorrectiveActionService correctiveActionService;

    @Autowired
    private AcIdsDAO acIdsDAO;

    @Autowired
    private TipPopupMapUtilService tipPopupMapUtilService;

    @Autowired
    private GDllCodesDAO gDllCodesDao;

    @Autowired
    private TimeZoneConvertService timeZoneConvertService;

    @Autowired
    private CustomerDAO customerDAO;

    @Autowired
    private CommonCodeMaintService commonCodeMaintService;

    @Autowired
    private StandardDispDAO standardDispDAO;

    @Autowired
    private AttachmentsService attachmentsService;

    @Autowired
    private GageAndToolService gageAndToolService;

    @Autowired
    private ReportService reportService;

    //lgh - 12/3/2015: Portal nonconformance request is different than a standard nonconformance request in both the query and returned data.
    // please implement a new service method for standard nonconformances.
    public List<PortalNonconformanceResponseDTO> getPortalNonconformances(PortalRequestDTO aPortalRequest) throws Exception{
        Map<String, List<String>> allowDenyMap = userInfo.getAllowDenyMap();
        List<String> ncTypes = allowDenyMap.get("NCTypesView");
//        return nonconformanceDAO.getPortalNonconformances(aPortalRequest, ncTypes);

        List<Nonconform> results = nonconformanceDAO.getPortalNonconformances(aPortalRequest, ncTypes);
        List<PortalNonconformanceResponseDTO> nonconformanceList = new ArrayList(results.size());
        for (Nonconform nonconformance: results){
            if (!exportLicenseSvc.exportRestricted(nonconformance.getNcPn(), "", true)) {
                PortalNonconformanceResponseDTO response = new PortalNonconformanceResponseDTO();
                response.setSiteCode(nonconformance.getSiteCode());
                response.setBusinessUnit(nonconformance.getBusinessUnit());
                response.setNcNumber(nonconformance.getNcnumber());
                response.setNcStatus(nonconformance.getNcStatus());
                response.setNcPn(nonconformance.getNcPn());
                response.setNcDateCreat(nonconformance.getNcDateCreat());
                response.setNcDateCls(nonconformance.getNcDateCls());
                response.setNcSummary(nonconformance.getNcSummary());
                response.setNcLocation(nonconformance.getNcLocation());
                response.setNcProgramCode(nonconformance.getNcProgramcode());
                nonconformanceList.add(response);
            }
        }
        return nonconformanceList;
    }

    public NonconformanceDTO getNonconformance(NonconformanceGetRequestDTO aRequest) throws Exception {
        NonconformanceDTO ncResponse = new NonconformanceDTO();
        Nonconform nonconformance;
        if ( aRequest.getNcsn() > 0 ) {
            nonconformance = nonconformanceDAO.getNonconformance(aRequest.getNcsn(), aRequest.getBusinessUnit());
        } else {
            nonconformance = nonconformanceDAO.getNonconformance(aRequest.getncnumber(), aRequest.getBusinessUnit());
        }

        if(aRequest.isShouldFetchWorkCenterDescription()) {
            GWorkCenter workCenter = workCenterDAO.getWorkCenter(nonconformance.getWorkCenter(), List.of(nonconformance.getBusinessUnit()));
            if(workCenter != null) {
                nonconformance.setWorkCenterDesc(workCenter.getWcDesc());
            }
        }

        copyProperties(nonconformance, ncResponse, getNullPropertyNames(nonconformance));
        ncResponse.setNcRecord(nonconformance);

        List<NcLineDTO> nclines = getNclineDTOs(ncResponse.getNcsn(), ncResponse.getBusinessUnit());
        List<TraceableElementDTO> traceableElements = getTraceableElements(ncResponse.getNcsn(), ncResponse.getBusinessUnit());
        List<NcSerialCreateDTO> serialCreates = getSerialCreates(ncResponse.getNcsn(), ncResponse.getBusinessUnit());
        traceableElements.forEach(element -> element.setSerialNumberTraceable(!isNullorEmpty(element.getSerialNumber())));
        syncSerials(nclines, traceableElements, serialCreates);

        ncResponse.setStepOrder((nonconformance.getStepOrder() != null) ? nonconformance.getStepOrder().toString() : "");       //Long to string.
        ncResponse.setStepOrderSub((nonconformance.getStepOrderSub() != null) ? nonconformance.getStepOrderSub().toString() : "");
        ncResponse.setHoldStepOrder( ((nonconformance.getHoldStepOrder()!= null) ? nonconformance.getHoldStepOrder() : 0));    //Maybe already assigned by copyProperties.
        ncResponse.setHoldStepOrderSub(((nonconformance.getHoldStepOrderSub() != null) ? nonconformance.getHoldStepOrderSub() : 0));
        ncResponse.setReworkStepOrder((nonconformance.getReworkStepOrder() != null) ? nonconformance.getReworkStepOrder() : 0);
        ncResponse.setReworkStepOrderSub((nonconformance.getReworkStepOrderSub() != null) ? nonconformance.getReworkStepOrderSub() : 0);
        ncResponse.setNcline(nclines);
        ncResponse.setSerialMaster(traceableElements);
        ncResponse.setSerialCreate(serialCreates);

        ncResponse.setLoginId(aRequest.getLoginId());
        ncResponse.setSeralized(("T").equals(nonconformance.getNcSerials()));
        ncResponse.setLotControlled(("T").equals(nonconformance.getNcLotControlled()));

        setupNcType(ncResponse);
        setupNcPwadmin(ncResponse);

        GItemMaster part = getItemMaster(ncResponse.getNcPn(), ncResponse.getBusinessUnit());
        if (nonNull(part)) {
            ncResponse.setNcPnDesc(part.getPartDesc());
            ncResponse.setUnitOfMeasure(part.getUnitOfMeasure()); // WR-II-35481-0155
            ncResponse.setMslLevel(part.getMslLevel()); // WR-II-35481-0154
        } else {
            ncResponse.setNcPnDesc("");
            ncResponse.setUnitOfMeasure("");
            ncResponse.setMslLevel("");
        }

        if (!aRequest.isIsNcViewOnly()) {
            RecordLockingResponseDTO lockResponse = recordLockingService.lockRecord(ncResponse.getNcsn(), "NC", ncResponse.getLoginId(), ncResponse.getBusinessUnit(), false);
            if (!lockResponse.isSuccess()) {
                ncResponse.setRecordAlreadyLocked(true);
                ncResponse.setMessage(lockResponse.getMessage());
                ncResponse.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
            } else {
                ncResponse.setRecordAlreadyLocked(false);
            }
        }

        return ncResponse;
    }

    public GItemMaster getItemMaster(String partNumber, String businessUnit) {
        List<String> businessUnits = businessUnitService.getChildParentBusinessUnitList(businessUnit);
        GItemMaster part = itemDAO.getItemMaster(partNumber, businessUnits);
        return part;
//        String description = "";
//
//        if (nonNull(part)) {
//            description = part.getPartDesc();
//        }
//
//        return description;
    }

    public NcSerialCreateListResponseDTO getNcSerialCreate(NonconformanceGetRequestDTO req) {
        NcSerialCreateListResponseDTO ncSerialCreateListResponse = new NcSerialCreateListResponseDTO();
        List<NcSerialCreateDTO> serialCreates = getSerialCreates(req.getNcsn(), req.getBusinessUnit());
        List<NcSerialMaster> ncSerialMasterList = nonconformanceDAO.getNcSerialMasters(req.getNcsn(), req.getBusinessUnit());

        ncSerialCreateListResponse.setNcSerialMasterList(ncSerialMasterList);
        ncSerialCreateListResponse.setNcSerialCreateList(serialCreates);
        return ncSerialCreateListResponse;
    }

    private List<TraceableElementDTO> getTraceableElements(long ncsn, String businessUnit) {
        List<NcSerialMaster> ncSerialMasters = nonconformanceDAO.getNcSerialMasters(ncsn, businessUnit);
        List<TraceableElementDTO> traceableElements = new ArrayList();

        for (NcSerialMaster master : ncSerialMasters) {
            TraceableElementDTO element = new TraceableElementDTO();
            copyProperties(master, element, getNullPropertyNames(master));
            element.setSerialNumber(master.getSn());
            element.setTransactSn(master.getNcTransactSn());
            element.setSerialNumberTraceable(!isNullorEmpty(element.getSerialNumber()));
            traceableElements.add(element);
        }

        return traceableElements;
    }

    private List<NcSerialCreateDTO> getSerialCreates(long ncsn, String businessUnit) {
        List<NcSerialCreate> ncSerialCreates = nonconformanceDAO.getNcSerialCreates(ncsn, businessUnit);
        List<NcSerialCreateDTO> traceableElements = new ArrayList();

        for (NcSerialCreate master : ncSerialCreates) {
            NcSerialCreateDTO element = new NcSerialCreateDTO();
            copyProperties(master, element, getNullPropertyNames(master));

            traceableElements.add(element);
        }

        return traceableElements;
    }

    private List<NcLineDTO> getNclineDTOs(long ncsn, String businessUnit) {
        List<NcLineDTO> ncLineDTOs = new ArrayList();

        List<Ncline> nclineRecords = nonconformanceDAO.getNclines(ncsn, businessUnit);

        for (Ncline ncline : nclineRecords) {
            NcLineDTO dto = new NcLineDTO();
            copyProperties(ncline, dto, getNullPropertyNames(ncline));

            MemoRequestDTO memoReq = new MemoRequestDTO();
            memoReq.setModuleType("NC");
            memoReq.setMtsn(dto.getNclineMtsn());
            memoReq.setrStatus("A");
            MemoResponseDTO memo = memoService.getMemoText(memoReq, dto.getBusinessUnit());

            dto.setDescription(memo.getText());

            ncLineDTOs.add(dto);
        }

        return ncLineDTOs;
    }

    private List<Ncline> getNclines(long ncsn, String businessUnit) {
        List<Ncline> ncLineDTOs = new ArrayList();

        List<Ncline> nclineRecords = nonconformanceDAO.getNclines(ncsn, businessUnit);

        for (Ncline ncline : nclineRecords) {
            Ncline dto = new Ncline();
            copyProperties(ncline, dto);

//            MemoRequestDTO memoReq = new MemoRequestDTO();
//            memoReq.setModuleType("NC");
//            memoReq.setMtsn(dto.getNclineMtsn());
//            memoReq.setrStatus("A");
//            MemoResponseDTO memo = memoService.getMemoText(memoReq, dto.getBusinessUnit());
//            dto.setDescription(memo.getText());
            ncLineDTOs.add(dto);
        }

        return ncLineDTOs;
    }

    private void syncSerials(List<NcLineDTO> lines, List<TraceableElementDTO> traceableElements, List<NcSerialCreateDTO> serialCreates) {

        Map<Long, String> transactToSerial = new HashMap();

        Map<String, NcLineDTO> letterToLine = new HashMap();

        if (traceableElements != null && traceableElements.size() > 0) {
            traceableElements.forEach((element) -> {
                transactToSerial.put(element.getTransactSn(), element.getSerialNumber());
            });
        }

        if (lines != null && lines.size() > 0) {
            lines.forEach((line) -> {
                line.setSerials(new ArrayList());
                letterToLine.put(line.getNcLetter(), line);
            });
        }

        if (serialCreates != null && serialCreates.size() > 0) {
            serialCreates.forEach((record) -> {
                record.setSerialNumber(transactToSerial.get(record.getNcTransactSn()));
                NcLineDTO line = letterToLine.get(record.getNcLetter());
                if (line != null && line.getSerials() != null) {
                    line.getSerials().add(record.getSerialNumber());
                }
            });
        }
    }

    public NonconformanceDTO createNcFromOtherModule(NonconformanceLinkedCreateRequestDTO aRequest) throws Exception {
        NonconformanceDTO ncResponse = new NonconformanceDTO();
        BeanUtils.copyProperties(aRequest, ncResponse, getNullPropertyNames(aRequest));

    //    NcType ncType =
        setupNcType(ncResponse);

        //JPC todo: Refactor all this into createNonconformance so the ncLine can be created after the lookup of work order to get part number and order qty.
        // this method calls createNonconformance with a param saying created from other module or have it just check the ModLinkFrom.
//        if (isNullorEmpty(aRequest.getNcPn())) {
//            GWorkOrders gWorkOrders = workOrderDAO.getGWorkOrder(aRequest.getWorkOrder(), aRequest.getBusinessUnit());
//            if (gWorkOrders == null) {
//                throw new Exception("Error: This Work Order is invalid: " + aRequest.getWorkOrder());
//            }
//            aRequest.setNcPn(gWorkOrders.getPartNumber());
//            aRequest.setNcPnRev(gWorkOrders.getPartRevision());
//        }

        List<String> hiddentElementInNcDiscrepency = uiLayoutService.getAdminDrawerViewElementsId(ncResponse.getNcType(), ncResponse.getNcTypeRev(), ncResponse.getBusinessUnit(), Arrays.asList("ncDiscrepancy"), "NCDrawerView");

        if(!StringHelper.isNullorEmpty(ncResponse.getModLinkFrom()) && ncResponse.getModLinkFrom().equals("IP") && hiddentElementInNcDiscrepency.contains("ncDesc")) {
            for(DefectDTO defect: aRequest.getDefects()) {
                defect.setRemarks(null);
                defect.setInstructions(null);
                defect.setMeasurementText(null);
            }
        }
        if(isNullorEmpty(ncResponse.getNcSummary())) {
            ncResponse.setNcSummary(getNcSummary(aRequest.getWorkOrder(), aRequest.getOperationCode(), aRequest.getStepOrder(), aRequest.getNcPn()));
        }
        ncResponse.setNcline(getNcLines(aRequest.getDefects(), aRequest.getBusinessUnit(), "", null,
                ncResponse.getNcTypeObject()));
        aRequest.getTraceableElements().forEach(element -> element.setSerialNumberTraceable(!isNullorEmpty(element.getSerialNumber())));
        ncResponse.setSerialMaster(aRequest.getTraceableElements());
        ncResponse.setSerialCreate(getSerialCreateRecords(ncResponse.getNcline(), ncResponse.getSerialMaster())); //TODO lgh: reevaluate
        ncResponse.setLotControlled(false);
        ncResponse.setUpdateWoOperationStep(true);
//        if (ncResponse.getSerialCreate().isEmpty()) {
//        List<TraceableElementDTO> serialMaster = ncResponse.getSerialMaster();
//        for (TraceableElementDTO element : serialMaster ) {
//            if (StringUtils.isNotBlank(element.getLotCode())) {
//                ncResponse.setLotControlled(true);
//            }
//        }
//        for (TraceableElementDTO element : serialMaster ) {
//            if (StringUtils.isNotBlank(element.getSerialNumber())) {
//                ncResponse.setLotControlled(false);
//            }
//        }

//        } else {
//            ncResponse.setLotControlled(false);
//        }

        ncResponse = createNonconformance(ncResponse);

        //Update IP serials and criteria (ip_result) for the new Nonconformance.
        if ("IP".equalsIgnoreCase(aRequest.getModLinkFrom())) {
            //Can this be forked into another thread or some kind of async call?  Don't need to wait for this to finish.
            updateIpForNewNc(ncResponse, aRequest);
        }

        this.saveFlowOverCustomElementData(aRequest.getCustomElementsData(), ncResponse.getNcTypeObject(), ncResponse.getNcsn(), ncResponse.getBusinessUnit(), ncResponse.getWhoModified(), aRequest.getFromModuleName());
        return ncResponse;
    }

    public void updateIpForNewNc(NonconformanceDTO ncRecord, NonconformanceLinkedCreateRequestDTO ipData) throws Exception {
        //Update IP Serials with NCSN  (ip_transact)
        //Update IP Criteria with NCSN  (ip_result)
        for (TraceableElementDTO row: ipData.getTraceableElements()) {
            IpTransact ipTransact = transactionDAO.getIpTransact(ipData.getBusinessUnit(), row.getModLinkTransactSn());
            ipTransact.setChildNcsn(ncRecord.getNcsn());
            transactionDAO.saveIpTransact(ipTransact);
        }
        for (DefectDTO row: ipData.getDefects()) {
            IpResult ipResult = inspectionDAO.getIpResult(ipData.getBusinessUnit(), ipData.getModLinkSn(), row.getCritCode(), row.getCritSN(), row.getCritType());
            ipResult.setChildNcsn(ncRecord.getNcsn());
            inspectionDAO.saveIpResult(ipResult);
        }
    }

    public NonconformanceDTO createNonconformance(NonconformanceDTO aRequest) throws Exception {
        boolean isNew = (aRequest.getNcsn() == 0);

        aRequest.setWhoModified(aRequest.getLoginId());

        GWorkOrders gWorkOrders = null;
        NcTypeExtDTO ncType = setupNcType(aRequest);
        setupNcPwadmin(aRequest);

        //TODO ?? Populate fields that can get data from other sources, for example work orders
        if (isNew) {
            aRequest.setNcStatus("NEW");
            aRequest.setRevision(0);

            gWorkOrders = workOrderDAO.getGWorkOrder(aRequest.getWorkOrder(), aRequest.getBusinessUnit());
            if ((("V").equals(ncType.getWoValidate())) &&  gWorkOrders == null) {
                throw new Exception("Error: This Work Order is invalid: " + aRequest.getWorkOrder());
            }

            if (gWorkOrders != null) {
                if (aRequest.getNcLotQty() == null) {
                    aRequest.setNcLotQty(workOrderService.getWorkOrderStepQty(gWorkOrders, aRequest.getStepOrder(),
                            aRequest.getStepOrderSub(), aRequest.getOperationCode()));
                }

                if (isNullorEmpty(aRequest.getNcPn())) {
                    aRequest.setNcPn(gWorkOrders.getPartNumber());
                    aRequest.setNcPnRev(gWorkOrders.getPartRevision());
                }
            }

            if (isNullorEmpty(aRequest.getNcSummary())) {
                aRequest.setNcSummary(getNcSummary(aRequest.getWorkOrder(), aRequest.getOperationCode(), aRequest.getStepOrder(), aRequest.getNcPn()));
            }

            if (ncType.getAutofillNcdescWithSummary().equals("T")) {
                prependSummaryToNcLineDescription(aRequest.getNcline(), aRequest.getNcSummary());
            }

            if (!isNull(aRequest.getSerialMaster())) {
                List<TraceableElementDTO> serialMaster = aRequest.getSerialMaster();
                for (TraceableElementDTO element : serialMaster ) {
                    if (StringUtils.isNotBlank(element.getLotCode())
                            || StringUtils.isNotBlank(element.getDateCode())
                            || StringUtils.isNotBlank(element.getHeatCode())) {
                        aRequest.setLotControlled(true);
                    }
                    if (StringUtils.isNotBlank(element.getSerialNumber())) {
                        aRequest.setSeralized(true);
                    }
                }
//                aRequest.setSeralized(aRequest.getSerialMaster().size() > 0);
                if (aRequest.isSeralized()) {
                    BigDecimal qty = BigDecimal.ZERO;
                    for(TraceableElementDTO master : aRequest.getSerialMaster()) {
                        qty = qty.add(!isNull(master.getQuantity()) ? master.getQuantity() : BigDecimal.ONE);
                    }
                    aRequest.setNcQtyNc(qty);
                }
            }
        }

        Nonconform nonconformance = constructNonconformRecordFromDTO(aRequest);

        if (isNew) {
            nonconformance.setNcDateCreat(dateUtils.getCurrentUTCDate());
            nonconformance.setNcInspector(aRequest.getLoginId());
            if(isNull(nonconformance.getNcWhoResp())){
                nonconformance.setNcWhoResp(aRequest.getLoginId());
            }
            nonconformance.setOriginatingWorkOrder(aRequest.getWorkOrder());
            nonconformance.setTypeSrClass(aRequest.getNcTypeObject().getTypeSrClass());
            nonconformance.setCheckedStatus("O"); //lgh - 12/17/2015: This is being defaulted to O in udmNcProcess in Delphi. Not sure where and if it is ever changed.
            //Set the HOLD At values to equal the Found at values.
            nonconformance.setHoldOperationCode(nonconformance.getOperationCode());
            nonconformance.setHoldStepOrder(nonconformance.getStepOrder());
            nonconformance.setHoldStepOrderSub(nonconformance.getStepOrderSub());

            if (gWorkOrders != null) {
                if (isNullorEmpty(nonconformance.getWorkSupervisor()) && nonNull(gWorkOrders.getWorkSupervisor())) {
                    nonconformance.setWorkSupervisor(gWorkOrders.getWorkSupervisor());
                }

                if (isNullorEmpty(nonconformance.getNcProject()) && nonNull(gWorkOrders.getProject())) {
                    nonconformance.setNcProject(gWorkOrders.getProject());
                }

                if (isNullorEmpty(nonconformance.getPlanner()) && nonNull(gWorkOrders.getPlanner())) {
                    nonconformance.setPlanner(gWorkOrders.getPlanner());
                }

                if (isNullorEmpty(nonconformance.getFracasIdentifier()) && nonNull(gWorkOrders.getFracasIdentifier())) {
                    nonconformance.setFracasIdentifier(gWorkOrders.getFracasIdentifier());
                }

                if (isNullorEmpty(nonconformance.getProductGroup()) && nonNull(gWorkOrders.getProductGroup())) {
                    nonconformance.setProductGroup(gWorkOrders.getProductGroup());
                }

                if (isNullorEmpty(nonconformance.getProductSubgroup()) && nonNull(gWorkOrders.getProductSubgroup())) {
                    nonconformance.setProductSubgroup(gWorkOrders.getProductSubgroup());
                }

                if ((isNull(nonconformance.getNcPnCost()) || nonconformance.getNcPnCost().equals(BigDecimal.ZERO)) && nonNull(gWorkOrders.getPartStdCost())) {
                    nonconformance.setNcPnCost(gWorkOrders.getPartStdCost());
                }
            }

            List<String> businessUnits = businessUnitService.getChildParentBusinessUnitList(nonconformance.getBusinessUnit());

            GProject contract = projectDAO.getContractByProject(nonconformance.getNcProject(), businessUnits);
            if (nonNull(contract)) {
                if (isNullorEmpty(nonconformance.getNcPriority()) && nonNull(contract.getPriorityRating())) {
                    nonconformance.setNcPriority(contract.getPriorityRating());
                }

                if (isNullorEmpty(nonconformance.getNcContract()) && nonNull(contract.getContract())) {
                    nonconformance.setNcContract(contract.getContract());
                }
            }

            List<GProgramProjectRel> records = projectDAO.getProgramProjectRel(nonconformance.getNcProject(), businessUnits);
            if(nonNull(records) && records.size() == 1 && isNullorEmpty(nonconformance.getNcProgramcode())
                    && nonNull(records.get(0).getProgramCode())) {
                nonconformance.setNcProgramcode(records.get(0).getProgramCode());
            }

            GItemMaster part = itemDAO.getItemMaster(nonconformance.getNcPn(), businessUnits);
            if (nonNull(part)) {
                aRequest.setNcPnDesc(part.getPartDesc());

                if (isNullorEmpty(nonconformance.getProductGroup()) && nonNull(part.getProdGroup())) {
                    nonconformance.setProductGroup(part.getProdGroup());
                }

                if (isNullorEmpty(nonconformance.getProductSubgroup()) && nonNull(part.getProductSubgroup())) {
                    nonconformance.setProductSubgroup(part.getProductSubgroup());
                }

                if ((isNull(nonconformance.getNcPnCost()) || nonconformance.getNcPnCost().equals(BigDecimal.ZERO)) && nonNull(part.getPartStdCost())) {
                    nonconformance.setNcPnCost(part.getPartStdCost());
                }

                if (isNullorEmpty(nonconformance.getNcPnRev()) && nonNull(part.getPartRevision())) {
                    nonconformance.setNcPnRev(part.getPartRevision());
                }

                if (isNullorEmpty(nonconformance.getNcCommodity()) && nonNull(part.getCommRefNum())) {
                    nonconformance.setNcCommodity(part.getCommRefNum());
                }

                if (isNullorEmpty(nonconformance.getNcModelNumber()) && nonNull(part.getModelNumber())) {
                    nonconformance.setNcModelNumber(part.getModelNumber());
                }

                if (isNullorEmpty(nonconformance.getNcPartCriticality()) && nonNull(part.getPartCriticalityCode())) {
                    nonconformance.setNcPartCriticality(part.getPartCriticalityCode());
                }

                if (isNullorEmpty(nonconformance.getNcDrawNum()) && nonNull(part.getDrawingNumber())) {
                    nonconformance.setNcDrawNum(part.getDrawingNumber());
                }

                if (isNullorEmpty(nonconformance.getPartFamily()) && nonNull(part.getPartFamily())) {
                    nonconformance.setPartFamily(part.getPartFamily());
                }

                if (isNullorEmpty(nonconformance.getNcBuyer()) && nonNull(part.getPartBuyer())) {
                    nonconformance.setNcBuyer(part.getPartBuyer());
                }

                if (isNullorEmpty(nonconformance.getPlanner()) && nonNull(part.getPartPlanner())) {
                    nonconformance.setPlanner(part.getPartPlanner());
                }

                if (isNullorEmpty(nonconformance.getNcFactoryCode()) && nonNull(part.getFactoryCode())
                        && !aRequest.isPreventPopulatingFactoryCodeFromPartNumber()) { // For a Mod Link NC with IP populated, if Factory Code is blank, do not pull factory code from Item Master
                    nonconformance.setNcFactoryCode(part.getFactoryCode());
                }

                if("T".equals(ncType.getUseSerialFromSn()) && "T".equals(ncType.getForceSerialUse())
                        && !isNull(aRequest.getSerialMaster()) && (aRequest.getSerialMaster().size() <= 0) && "T".equals(part.getTraceBySerialNumber())) {
                    logger.error("Serial Numbers are forced and none associated");
                    aRequest.setMessage("Serial Numbers are forced and none associated");
                    aRequest.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
                    return aRequest;
                }

            }
            //mob 3/31/16 #32187: Added validation //pkk moved outside of part validation
            String resp = validateNonconformanceData(nonconformance, aRequest.getBusinessUnit(), aRequest.getNcTypeObject(), aRequest.isUserAcceptedAllWarnings(), false, aRequest.isFromNCCopyModal());
            if(!"".equals(resp)) {
                aRequest.setMessage(resp);
                return aRequest;
        }

            if(aRequest.isValidateOnly()) {
                return new NonconformanceDTO();
            }
        }

        if(isNew) {
            nonconformanceDAO.saveNonconformance(nonconformance);
            // updateRelation  with ncsn
            long ncsn = nonconformance.getNcsn();
            aRequest.setNcsn(ncsn);
            aRequest.setNcnumber(nonconformance.getNcnumber());
//            List<NcLineDTO> lines = aRequest.getNcline();
//            if(lines != null) {
//                for(int i = 0; i < lines.size(); i++) {
//                    NcLineDTO line = lines.get(i);
//                    line.setNcsn(ncsn);
//                }
//            }
        } else {
            nonconformanceDAO.updateNonconformance(nonconformance);
        }

        //if(!isNull(aRequest.getIsFromSFE()) && aRequest.getIsFromSFE() && isNew && !isNull(aRequest.getSerialMaster()) && (aRequest.getSerialMaster().size() > 0) && !isNull(aRequest.getIsIPReinspect()) && aRequest.getIsIPReinspect()){
        // opening up outside sfe. confusing to user if row is red because nc exists but op steps are not getting updated
        if(isNew) {
            BigDecimal inspectQty = null;
            if (!isNull(aRequest.getSerialMaster()) && (aRequest.getSerialMaster().size() > 0)) {
                inspectQty = BigDecimal.ZERO;
                for(TraceableElementDTO traceableElement : aRequest.getSerialMaster()){
                    SnTransHist snTransHist = snProcDAO.getSnTransHist(nonconformance.getNcPn(), traceableElement.getSerialNumber(), nonconformance.getBusinessUnit(), nonconformance.getWorkOrder(), nonconformance.getStepOrder(), nonconformance.getStepOrderSub());
                    if (snTransHist != null) {
                        inspectQty = inspectQty.add(new BigDecimal(snTransHist.getLineQty()));
                        snTransHist.setAccepted("F");
                        snProcDAO.changeAcceptanceInSnTransHist(snTransHist);
                    }
                }
                inspectQty = inspectQty.negate();
                aRequest.setUpdateWoOperationStep(true);
            }

            long stepOrder = (nonconformance.getStepOrder() != null) ? nonconformance.getStepOrder().longValue() : 0L;
            long stepOrderSub = (nonconformance.getStepOrderSub() != null) ? nonconformance.getStepOrderSub().longValue() : 0L;

            BigDecimal qtyNcr = BigDecimal.ZERO;
            if("T".equals(nonconformance.getNcSerials())) {
                //NCR qty updates for Serialized NC
                List<NcSerialMaster> ncSerialMasterBeforeUpdates = nonconformanceDAO.getNcSerialMasters(nonconformance.getNcsn(), nonconformance.getBusinessUnit());
                BigDecimal ncQtyToNcr = this.getNcrQtyToUpdate(aRequest.getSerialMaster(), nonconformance, isNew, !isNew, ncSerialMasterBeforeUpdates);
                qtyNcr = ncQtyToNcr;
            } else {
                //NCR qty updates for Nonserialized NC
                qtyNcr = nonconformance.getNcQtyNc();
                qtyNcr = getNcrQtyForNonserialNC(nonconformance, nonconformance.getOperationCode(), stepOrder, stepOrderSub, qtyNcr);
            }

            Date currentDBDate = dateUtils.getCurrentUTCDate();
            if(!isNullorEmpty(nonconformance.getOperationCode()) && nonconformance.getStepOrder() != null
                    && nonconformance.getStepOrderSub() != null && aRequest.isUpdateWoOperationStep()) {
                inspectionUtilService.updateWOAndWOOperationStepRecordsForNC(
                        nonconformance.getWorkOrder(),
                        nonconformance.getBusinessUnit(),
                        nonconformance.getOperationCode(),
                        nonconformance.getStepOrder().longValue(),
                        nonconformance.getStepOrderSub().longValue(),
                        inspectQty,
                        null,
                        qtyNcr,
                        userInfo.getLoginId(),
                        currentDBDate,
                        false);
            }
        }
        agingService.saveAgingInfo("NC", nonconformance.getNcsn(), "-", nonconformance.getNcStatus(),
                            nonconformance.getNcWhoResp(), nonconformance.getNcDeptResp(), nonconformance.getNcRev(),
                            null, userInfo.getLoginId(), nonconformance.getBusinessUnit());

//        createNcEmail(nonconformance, null, null, null, "");
        if (!isNew && "T".equals(ncType.getUseEmailForNc()) ) {
            notificationTemplateService.writeEmailRecordForNc(nonconformance, ncType.getNotiTempltAssigned(), "", false, "", "", false, false, false, null, null);
        }

//        aRequest.setNcsn(nonconformance.getNcsn());
//        aRequest.setNcnumber(nonconformance.getNcnumber());
//        aRequest.setHoldOperationCode(nonconformance.getHoldOperationCode());
//        aRequest.setHoldStepOrder(nonconformance.getHoldStepOrder());
//        aRequest.setHoldStepOrderSub(nonconformance.getHoldStepOrderSub());
//        aRequest.setNcDateCreat(nonconformance.getNcDateCreat());
        copyProperties(nonconformance, aRequest, getNullPropertyNames(nonconformance));

        saveNcLines(aRequest.getNcline(), aRequest.getNcsn(), aRequest.getLoginId(), aRequest.getBusinessUnit());
        saveTraceableElements(aRequest.getNcline(), aRequest.getSerialMaster(), aRequest.getSerialCreate(), aRequest.getNcsn(), aRequest.getBusinessUnit());

        doMrbUploadCreate(nonconformance);

        if (!aRequest.isDoNotLockRecord()) {
            RecordLockingResponseDTO lockResponse = recordLockingService.lockRecord(aRequest.getNcsn(), "NC", aRequest.getLoginId(), aRequest.getBusinessUnit(), false);
            if (!lockResponse.isSuccess()) {
                aRequest.setMessage(lockResponse.getMessage());
                aRequest.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
            }
        }

        return aRequest;
    }

    public CreateMultiNcDTO createMultiNonconform(CreateMultiNcDTO req) {
        CreateMultiNcDTO response = new CreateMultiNcDTO();
        List<NonconformanceDTO> good = new ArrayList<>();
        response.setNcList(good);

        List<NonconformanceDTO> ncList = req.getNcList();
        if ( ncList != null ) {
            for ( NonconformanceDTO dto : ncList ) {
                try {
                    dto.setDoNotLockRecord(true);
                    NonconformanceDTO res = createNonconformance(dto);
                    good.add(res);
                } catch (Throwable e) {
                    e.printStackTrace();
                }
            }
        }
        return response;
    }

    public NonconformanceDTO updateNonconformance(NonconformanceDTO aRequest, String subscriptionNotificationType) throws Exception {
        if (aRequest.getNcsn() == 0) {
            return createNonconformance(aRequest);
        }

        setupNcType(aRequest);
        setupNcPwadmin(aRequest);

        //mob 3/31/16 #32187: Moved the validation to createNonconformance.
        //if (!validateNonconformanceData(aRequest, aRequest.getNcTypeObject())) {
        //    return aRequest;
        //}
        Nonconform updates = constructNonconformRecordFromDTO(aRequest);
        updates.setWhoModified(aRequest.getLoginId());  //mob 4/2/16 #32258

        long revision = updateNonconformance(updates, subscriptionNotificationType, PropertyHelper.getAllPropertyNames(aRequest));

        if (revision > -1) {
            aRequest.setRevision(revision);
        }

        saveNcLines(aRequest.getNcline(), aRequest.getNcsn(), aRequest.getLoginId(), aRequest.getBusinessUnit(), aRequest);
        saveTraceableElements(aRequest.getNcline(), aRequest.getSerialMaster(), aRequest.getSerialCreate(), aRequest.getNcsn(), aRequest.getBusinessUnit());

        GItemMaster part = getItemMaster(aRequest.getNcPn(), aRequest.getBusinessUnit());
        if (nonNull(part)) {
            aRequest.setNcPnDesc(part.getPartDesc());
            aRequest.setUnitOfMeasure(part.getUnitOfMeasure()); // WR-II-35481-0155
            aRequest.setMslLevel(part.getMslLevel()); // WR-II-35481-0154
        } else {
            aRequest.setNcPnDesc("");
            aRequest.setUnitOfMeasure("");
            aRequest.setMslLevel("");
        }

        return aRequest;
    }

    public NcKeyDataGetResponseDTO getNcKeyData(NcKeyDataGetRequestDTO req) {
        List<String> businessUnitList = businessUnitService.getChildParentBusinessUnitList(req.getBusinessUnit());
        NcKeyDataGetResponseDTO response = new NcKeyDataGetResponseDTO();
        response.setKeyData(nonconformanceDAO.getNcKeyData(req.getNcsn(), businessUnitList));
        return response;
    }

    public NcSerialListResponseDTO getNcSerialList(NcSerialListRequestDTO req) {
        NcSerialListResponseDTO response = new NcSerialListResponseDTO();
        if( !isNull(req.getSerialList()) && req.getSerialList().size() !=0 ){
            List<NcSerialList> ncList = nonconformanceDAO.getNcSerialList(req.getBusinessUnit(),req.getPartNumber(), req.getSerialList());
            response.setSerialList(ncList);
        }
        return response;
    }

    public BaseDTO updateNcKeyData(NcKeyDataUpdateListRequestDTO req) {
        List<String> businessUnitList = businessUnitService.getChildParentBusinessUnitList(req.getBusinessUnit());
        return nonconformanceDAO.updateNcKeyData(req.getUpdates(), businessUnitList, userInfo.getLoginId());
    }

    private long updateNonconformance(Nonconform updates, String subscriptionNotificationType, String... updateProperties) throws Exception {
        long revision = -1;

        Nonconform fetched = nonconformanceDAO.getNonconformance(updates.getNcsn(), updates.getBusinessUnit());
        updates.setRevision(fetched.getRevision()); //lgh: trust the database over what was passed in. Set before we compare values.

        if (PropertyHelper.isModified(fetched, updates, true, updateProperties)) {
            revision = fetched.getRevision() + 1; //lgh: trust the database over what was passed in.
            updates.setNonconformPk(fetched.getNonconformPk());

            String previousResp = fetched.getNcWhoResp();
            String previousStatus = fetched.getNcStatus();
            String[] ignorePropertiesArr = getNullPropertyNames(updates);
            //mob 4/5/16 #32246: Exclude ncDateCreat during updateRelation; it doesn't need to be updated and causes data loss.
            if (fetched.getRevision() > 0) {
                ignorePropertiesArr = (String[])ArrayUtils.addAll(getNullPropertyNames(updates), new String[]{"ncDateCreat"});
            }

            BeanUtils.copyProperties(updates, fetched, ignorePropertiesArr);

            fetched.setRevision(revision);

            nonconformanceDAO.updateNonconformance(fetched);

            if (!previousStatus.equals(fetched.getNcStatus()) || !previousResp.equals(fetched.getNcWhoResp())) {
                agingService.saveAgingInfo("NC", fetched.getNcsn(), previousStatus, fetched.getNcStatus(),
                                        fetched.getNcWhoResp(), fetched.getNcDeptResp(), fetched.getNcRev(),
                                        null, userInfo.getLoginId(), fetched.getBusinessUnit());
            }

            if (!"CLS".equals(fetched.getNcStatus()) && !previousResp.equals(fetched.getNcWhoResp())) {
                NcTypeHistDTO ncType = ncTypeDAO.getNcTypeHistForBu(fetched.getNcType(), fetched.getNcTypeRev().longValue(), fetched.getBusinessUnit());
//                createNcEmail(fetched, null, previousStatus, subscriptionNotificationType, "");
                GBusinessUnit gBusinessUnit = businessUnitDAO.getGBusinessUnit(updates.getBusinessUnit());
                if((ncType.getUseEmailForNc() == null || ncType.getUseEmailForNc().isEmpty()) && gBusinessUnit != null) {
                    ncType.setUseEmailForNc(gBusinessUnit.getUseEmailForNc());
                }
                if ( "T".equals(ncType.getUseEmailForNc()) ) {
                    String notiDesc = "";
                    switch( subscriptionNotificationType ) {
                        case "REASSIGN":
                            notiDesc = ncType.getNotiTempltReassigned();
                            break;
                        default:
                            break;
                    }
                    notificationTemplateService.writeEmailRecordForNc(fetched, notiDesc, "", false, "", "", false, false, false, null, null);
                }
            }
        }

        return revision;
    }

    private NonconformanceStatus getNextConfiguredStatus(NcTypeExtDTO anNcType, NcTypeHistDTO ncTypeHistObj, NonconformanceStatus currentStatus, NcPwadmin ncPwadmin) {
        //TODO get status order from NC_STATUS table. Using standard order for now. Also hard coded, have to check NC_TYPE for allowed next status.
        NonconformanceStatus result = currentStatus;
        boolean isStatusFound = false;

        while (!isStatusFound) {
            if("T".equals(ncTypeHistObj.getMoveCcaToCls()) && currentStatus != NonconformanceStatus.WCL) {
                if (result == NonconformanceStatus.WCA) {
                    result = NonconformanceStatus.WCL;
                } else if (result ==  NonconformanceStatus.WA) {
                    result = NonconformanceStatus.WCA;
                } else {
                    result = result.getNext();
                    if (result == NonconformanceStatus.WCA) {
                        result = result.getNext();
                    }
                }
            } else {
                result = result.getNext();
            }
            isStatusFound = statusIsConfigured(anNcType, ncTypeHistObj, result, ncPwadmin);
        }
        return result;
    }

    private Boolean statusIsConfigured(NcTypeExtDTO anNcType, NcTypeHistDTO ncTypeHist, NonconformanceStatus aStatus, NcPwadmin ncPwadmin) {
        Boolean isStatusFound;

        switch (aStatus) {
            case SPR:
                if(anNcType != null){
                    isStatusFound = "T".equals(anNcType.getActivateSpr());
                }else{
                    isStatusFound = "T".equals(ncTypeHist.getActivateSpr());
                }
                break;
            case WCA:
                if(anNcType != null){
                    isStatusFound = "T".equals(anNcType.getActivateNca());
                }else{
                    isStatusFound = "T".equals(ncTypeHist.getActivateNca());
                }
                break;
            case WPD:
                if(anNcType != null){
                    isStatusFound = "T".equals(anNcType.getActivatePre());
                }else{
                    isStatusFound = "T".equals(ncTypeHist.getActivatePre());
                }
                break;
            case WD:
                if(anNcType != null){
                    isStatusFound = "T".equals(anNcType.getActivateDis());
                }else{
                    isStatusFound = "T".equals(ncTypeHist.getActivateDis());
                }
                break;
            case WA:
                if(anNcType != null){
                    isStatusFound = "T".equals(anNcType.getActivateApp());
                }else{
                    isStatusFound = "T".equals(ncTypeHist.getActivateApp());
                }
                break;
            case WCL:
                if(anNcType != null){
                    isStatusFound = "T".equals(anNcType.getActivateCls());
                }else{
                    isStatusFound = "T".equals(ncTypeHist.getActivateCls());
                }
                break;
            case CLS:
                isStatusFound = true; //based on JPC's comments"T".equals(anNcType.getActivateCls()); //??
                break;
            default:
                isStatusFound = false;
                break;
        }

        return isStatusFound;
    }

    // rjw 4/30/18 - Unused? NC is using the processToNextNcState method
    public NonconformanceDTO processToNextStatus(NonconformanceDTO aRequest) throws Exception {
        NonconformanceDTO responseDTO = new NonconformanceDTO();
        BeanUtils.copyProperties(aRequest, responseDTO);

        Nonconform nonconformance = constructNonconformRecordFromDTO(aRequest);

        NonconformanceStatus originalStatus = NonconformanceStatus.valueOf(nonconformance.getNcStatus().toUpperCase());
        NonconformanceStatus finalStatus = getNextConfiguredStatus(responseDTO.getNcTypeObject(), null, originalStatus, null);
        NonconformanceStatus tempStatus = originalStatus;

        do {
            tempStatus = tempStatus.getNext();
            switch (tempStatus) {
                case SPR:
                    nonconformance = processToSPR(nonconformance);
                    break;
                case WCA:
                    nonconformance = processToWaitingCorrectiveAction(nonconformance);
                    break;
                case WPD:
                    nonconformance = processToWaitingPreDisposition(nonconformance);
                    break;
                case WD:
                    nonconformance = processToWaitingDisposition(nonconformance, responseDTO);
                    break;
                case WA:
                    nonconformance = processToWaitingApproval(nonconformance);
                    break;
                case WCL:
                    nonconformance = processToWaitingClose(nonconformance, responseDTO);
                    break;
                case CLS:
                    nonconformance = processToClosed(nonconformance);
                    break;
                default:
                    aRequest.setMessage("Could not process to next status!");
                    return aRequest;
            }
        } while (!tempStatus.equals(finalStatus));

        if (updateNonconformance(nonconformance, "PROCESS", PropertyHelper.getAllPropertyNames(aRequest)) > -1) {
            if (NonconformanceStatus.NEW.equals(originalStatus)) { // rjw 4/30/18: WR-II-35481-0169.07
                doMrbUploadHold(nonconformance);   //JPC 12/27/15
            }
            BeanUtils.copyProperties(nonconformance, responseDTO);
        } else {
            responseDTO.setMessage("Could not updateRelation to next status.");
        }

        return responseDTO;
    }

    private Nonconform processToSPR(Nonconform aNonconformance) throws Exception {
        aNonconformance.setNcStatus("SPR");

        //TODO all other tasks to get to SPR
        return aNonconformance;
    }

    private Nonconform processToWaitingCorrectiveAction(Nonconform aNonconformance) throws Exception {
        aNonconformance.setNcStatus("WCA");
        aNonconformance.setNcDateCca(dateUtils.getCurrentUTCDate());

        //TODO all other tasks to get to WCA
        return aNonconformance;
    }

    private Nonconform processToWaitingPreDisposition(Nonconform aNonconformance) throws Exception {
        aNonconformance.setNcStatus("WPD");
        aNonconformance.setNcDatePre(dateUtils.getCurrentUTCDate());

        //TODO all other tasks to get to WPD
        return aNonconformance;
    }

    private Nonconform processToWaitingDisposition(Nonconform aNonconformance, NonconformanceDTO responseDTO) throws Exception {
        aNonconformance.setNcStatus("WD");

        NcTypeExtDTO ncType = setupNcType(responseDTO);

        if ("T".equals(ncType.getActivateDispositionManager())) {
            List<NcLineDTO> nclines = responseDTO.getNcline();

            for (NcLineDTO ncline: nclines) {
                Long ncsn = aNonconformance.getNcsn();
                String ncLetter = ncline.getNcLetter();
                String ncLine = ncline.getNcLetter();
                String businessUnit = aNonconformance.getBusinessUnit();
                String actionComplete = "F";
                String inspectionComplete = "F";
                Long revision = 0L;
                Long attachmentGrpActionNeeded = 0L;
                Long attachmentGrpActionTaken = 0L;
                String whoModified = aNonconformance.getWhoModified();
                nonconformanceDispositionManagerDAO.insertDispositionManager(ncsn, ncLetter, ncLine, businessUnit, actionComplete, inspectionComplete, revision, attachmentGrpActionNeeded, attachmentGrpActionTaken, whoModified, null, null, null);
            }
        }

        return aNonconformance;
    }

    private Nonconform processToWaitingApproval(Nonconform aNonconformance) throws Exception {
        aNonconformance.setNcStatus("WA");

        //TODO all other tasks to get to WA
        return aNonconformance;
    }

    private Nonconform processToWaitingClose(Nonconform aNonconformance, NonconformanceDTO responseDTO) throws Exception {
        aNonconformance.setNcStatus("WCL");

        NcTypeExtDTO ncType = setupNcType(responseDTO);

        if ("T".equals(ncType.getActivateDispositionManager())) {
            List<NcDispManager> dispositionManager = nonconformanceDispositionManagerDAO.getDispositionManager(aNonconformance.getNcsn(), aNonconformance.getBusinessUnit());

            for (NcDispManager dispManager: dispositionManager) {
                long ncsn = dispManager.getNcsn();
                String ncLetter = dispManager.getNcLetter();
                long lineNumber = dispManager.getLineNumber();
                String businessUnit = aNonconformance.getBusinessUnit();
                String whoModified = aNonconformance.getWhoModified();
                long ncLetterOrd = nonconformanceDispositionManagerDAO.getNcLetterOrd(ncsn, ncLetter, lineNumber, businessUnit);

                nonconformanceDispositionManagerDAO.insertNcLineCls(ncsn, ncLetter, lineNumber, businessUnit, whoModified, ncLetterOrd);
            }
        }

        return aNonconformance;
    }

    private Nonconform processToClosed(Nonconform aNonconformance) throws Exception {
        aNonconformance.setNcStatus("CLS");

        //TODO all other tasks to get to CLS such as updating NCLINE_CLS table
        return aNonconformance;
    }

    public void doMrbUploadCreate(Nonconform aNonconformance) throws Exception {
        NcTypeHist ncTypeHist = ncTypeDAO.getNcTypeHist(aNonconformance.getNcType(), aNonconformance.getNcTypeRev(), aNonconformance.getBusinessUnit());
        if (isNull(ncTypeHist)) {
            return;
        }

        if ("T".equals(ncTypeHist.getActivateOutboundWorkflow())) {
            doMrbUpload(aNonconformance, "N", "F");
        }
    }

    public void doMrbUpdloadCreate(Nonconform aNonconformance) throws Exception {
        doMrbUpload(aNonconformance, "N", "F");
    }

    public void doMrbUploadClose(Nonconform aNonconformance) throws Exception {
        doMrbUpload(aNonconformance, "C", "C");
    }

    // WR-II-35481-0169.07 : Place the Hold At ("H") when processing from "NEW" to next status
    public void doMrbUploadHold(Nonconform aNonconformance) throws Exception {
        NcTypeHist ncTypeHist = ncTypeDAO.getNcTypeHist(aNonconformance.getNcType(), aNonconformance.getNcTypeRev(), aNonconformance.getBusinessUnit());
        if (isNull(ncTypeHist)) {
            return;
        }

        if (ncTypeHist.getEnableNcHold().equals("T")){
            nonconformanceDAO.mrbUpload(aNonconformance, "H", "");   //NO MBU needed for this status of WD.
        }
    }

    // WR-II-35481-0169.16 : Write the Repair ("R") when processing from "WD" to next status
    public void doMrbUploadRepair(Nonconform aNonconformance) throws Exception {
        NcTypeHist ncTypeHist = ncTypeDAO.getNcTypeHist(aNonconformance.getNcType(), aNonconformance.getNcTypeRev(), aNonconformance.getBusinessUnit());
        if (isNull(ncTypeHist)) {
            return;
        }

        if (ncTypeHist.getActivateOutboundWorkflow().equals("T")){
            nonconformanceDAO.mrbUpload(aNonconformance, "R", "");   //NO MBU needed for this status of WD.
        }
    }

    public void doMrbUpload(Nonconform aNonconformance, String outboundType, String holdStatus) throws Exception {
        GBusinessUnit gBusinessUnit = businessUnitDAO.getGBusinessUnit(aNonconformance.getBusinessUnit());

        if (isNull(gBusinessUnit)) {
            return;
        }

        boolean outboundActivated = (gBusinessUnit.getActivateOutboundNc().equals("T") && !isNullorEmpty(aNonconformance.getWorkOrder()));
        String outboundNcType = gBusinessUnit.getNcTransType();
        String masterBusinessUnit = gBusinessUnit.getParentBu();
        if (outboundActivated && (outboundNcType.equals(outboundType) || "B".equals(outboundNcType))) { //lgh 12/15/2015: "B" indicates both at create and close.

            nonconformanceDAO.mrbUpload(aNonconformance, holdStatus, masterBusinessUnit,outboundType);
        }
    }

    private NcTypeExtDTO setupNcType(NonconformanceDTO aRequest) {
        NcTypeExtDTO ncType = aRequest.getNcTypeObject();

        if (isNull(ncType)) {
            logger.debug("Nonconformance Request for Setting UP NC type is : " + aRequest);
            ncType = ncTypeDAO.getNcTypeExtDTO(aRequest.getNcType(), aRequest.getNcTypeRev(), aRequest.getBusinessUnit());
            aRequest.setNcTypeObject(ncType);
            aRequest.setNcTypeRev(ncType.getTypeRev());
        }

        return ncType;
    }

    private NcTypeExtDTO setupNcType(String typeCode, long typeRev, String busUnit) {
        NcTypeExtDTO ncType = ncTypeDAO.getNcTypeExtDTO(typeCode, typeRev, busUnit);
        return ncType;
    }

    private NcPwadmin setupNcPwadmin(NonconformanceDTO aRequest) throws Exception {
        NcPwadmin ncPwadmin = aRequest.getNcPwadminObject();

        if (isNull(ncPwadmin)) {
            List<NcPwadmin> ncPwadmins = nonconformanceDAO.getNcPwadmins(aRequest.getLoginId(), aRequest.getBusinessUnit());

            ncPwadmin = PropertyHelper.consolidateSecurityProperties(ncPwadmins, NcPwadmin.class);
            aRequest.setNcPwadminObject(ncPwadmin);
        }

        return ncPwadmin;
    }

    private Nonconform constructNonconformRecordFromDTO(NonconformanceDTO aRequest) throws Exception {
        Nonconform nonconformance = new Nonconform();

        BeanUtils.copyProperties(aRequest, nonconformance, getNullPropertyNames(aRequest));

        nonconformance.setNcSerials(booleanToSimpleString(aRequest.isSeralized()));

        nonconformance.setDateModified(dateUtils.getCurrentUTCDate());
        nonconformance.setStepOrder(aRequest.getStepOrder() != null ? Long.valueOf(aRequest.getStepOrder()) : null);  //String to long.
        nonconformance.setStepOrderSub(aRequest.getStepOrderSub() != null ? Long.valueOf(aRequest.getStepOrderSub()) : null);

        nonconformance.setRevision(aRequest.getRevision() + 1);
        aRequest.setRevision(nonconformance.getRevision());

        if (isNullorEmpty(aRequest.getModLinkFrom())) {
            nonconformance.setOriginatingWorkOrder(aRequest.getWorkOrder());
        }

        BigDecimal cost = BigDecimal.valueOf(0);

        if(aRequest.getNcPnCost() != null && aRequest.getNcQtyNc() != null) {
            cost = aRequest.getNcPnCost().multiply(aRequest.getNcQtyNc());
        }
        nonconformance.setPartExtendedCost(cost);

        nonconformance.setNcLotControlled(booleanToSimpleString(aRequest.isLotControlled()));
        if(aRequest.getNcPo() != null && StringUtils.isNotEmpty(aRequest.getNcPo())){
            nonconformance.setNcPo(aRequest.getNcPo());
        }

        if(aRequest.getReleaseNum() != null){
            nonconformance.setReleaseNum(aRequest.getReleaseNum());
        }

        if(aRequest.getSiteCode() != null && StringUtils.isNotEmpty(aRequest.getSiteCode())){
            nonconformance.setSiteCode(aRequest.getSiteCode());
        }
        //lgh: make sure nullable fields have default values, since we aren't passing these up from the client yet. Maybe do this before BeanUtils.copyPoperties?
        nonconformance.setNcRev("A");
        nonconformance.setEditSerials("T");
        nonconformance.setModLinkBroken("F");
        nonconformance.setPopupComplete("T".equals(nonconformance.getPopupComplete()) ? "T" : "F");
        nonconformance.setAttachGrpAppr(0);
        nonconformance.setIsIdentPopupRevised("F");
        nonconformance.setIsApprovalTextRevised("F");
        nonconformance.setIsApprovalAttachmentRevised("F");
        nonconformance.setIsKeyDataModified("F");
        nonconformance.setTaskPlanComplete("F");
        nonconformance.setAssocWorkOrderAdded("F");
        nonconformance.setAssocReceiverAdded("F");

        return nonconformance;
    }

    private boolean addThisFailure(ResultAndMessage resultPair, ValidationType validation, boolean userAcceptedWarnings) {
//        boolean fail = !resultPair.isSuccessful;
//        fail = fail && (validation != ValidationType.Lookup);
//        fail = fail && (validation == ValidationType.Lookup && !userAcceptedWarnings);
//        fail = (validation != ValidationType.Lookup || (validation == ValidationType.Lookup && !userAcceptedWarnings));
        boolean fail = (!resultPair.isSuccessful && (validation != ValidationType.Lookup || (validation == ValidationType.Lookup && !userAcceptedWarnings)));
        return fail;
    }

    private String validateNonconformanceData(Nonconform aNonconformance, String businessUnit, NcTypeExtDTO aType, boolean userAcceptedWarnings, boolean fromInterface) throws Exception {
            return validateNonconformanceData( aNonconformance,  businessUnit,  aType,  userAcceptedWarnings,  fromInterface, false);
    }

    private String validateNonconformanceData(Nonconform aNonconformance, String businessUnit, NcTypeExtDTO aType, boolean userAcceptedWarnings, boolean fromInterface, boolean fromNCCopyModal) throws Exception {

        ResultAndMessage resultPair;
        Map<String, String> fails = new HashMap();
        if(businessUnit == null) {
           businessUnit = aNonconformance.getBusinessUnit();
        }
        List<String> businessUnitList;
        if(fromInterface) {
            businessUnitList = businessUnitService.getBusinessUnitList(businessUnit);
        } else {
            businessUnitList = businessUnitService.getChildParentBusinessUnitList(businessUnit);
        }

        // rjw - Much was incorrect here, some major rewrite in addition to adding
        //  additional validations as part of WR-II requirements.
        //
        //  We shouldn't be returning a static message as it won't be translated
        //  correctly on client.  We want to return a key/value pair for each failure,
        //  and let the client construct the warning message according to it's needs.
        //
        //  Validation warnings that the user has already accepted can be ignored, however
        //  an error is always an error.
        //
        //  Some fields can be locked. In theory we should not do validation on those
        //  as the user can't edit them. However this would be a case of a bad setup
        //  for NC Type, and should be corrected there not worked around in code
        ValidationType validation = ValidationType.Off;

        validation = ValidationType.fromString(aType.getWoValidate());
        resultPair = validationService.validateWorkOrder(aNonconformance.getWorkOrder(), businessUnit, validation);
        if (addThisFailure(resultPair, validation, userAcceptedWarnings)) {
            fails.put("workOrder", validation.getText());
        }

        validation = ValidationType.fromString(aType.getrNmbrValidate());
        resultPair = validationService.validateReceiver(aNonconformance.getNcRecNum(), businessUnit, validation);
        if (addThisFailure(resultPair, validation, userAcceptedWarnings)) {
            fails.put("ncRecNum", validation.getText());
        }

        validation = ValidationType.fromString(aType.getPnValidate());
        resultPair = validationService.validatePart(aNonconformance.getNcPn(), businessUnit, validation);
        if (addThisFailure(resultPair, validation, userAcceptedWarnings)) {
            fails.put("ncPn", validation.getText());
        }

        validation = ValidationType.fromString(aType.getFactryCdValidate());
        resultPair = validationService.validateFactory(aNonconformance.getNcFactoryCode(), businessUnit, validation, EnumTypes.MODULE_NAME.NC);
        if (addThisFailure(resultPair, validation, userAcceptedWarnings)) {
            fails.put("ncFactoryCode", validation.getText());
        }

        validation = ValidationType.fromString(aType.getOperValidate());
        resultPair = validationService.validateOperation(aNonconformance.getOperationCode(), businessUnit, validation, EnumTypes.MODULE_NAME.NC, aType.getUseFactoryToOperation(), aNonconformance.getNcFactoryCode());
        if (addThisFailure(resultPair, validation, userAcceptedWarnings)) {
            fails.put("operationCode", validation.getText());
        }

        //mob 3/29/16 #32187: Validate location code, program code, part criticality, and work center
        validation = ValidationType.fromString(aType.getLocationValidate());
        resultPair = validationService.validateLocation(aNonconformance.getNcLocation(), businessUnit, validation, EnumTypes.MODULE_NAME.NC, aType.getUseContractToLocation(), aNonconformance.getNcContract());
        if (addThisFailure(resultPair, validation, userAcceptedWarnings)) {
            fails.put("ncLocation", validation.getText());
        }

        validation = ValidationType.fromString(aType.getProgramValidate());
//        resultPair = validationService.validateProgram(aNonconformance.getNcProgramcode(), businessUnit, validation);
        resultPair = validationService.validateProgram(aNonconformance.getNcProgramcode(), aNonconformance.getBusinessUnit(), validation, aType.getUseContractToProgram(), aNonconformance.getNcContract(), aType.getUseProjectToProgram(), aNonconformance.getNcProject());
        if (addThisFailure(resultPair, validation, userAcceptedWarnings)) {
            fails.put("ncProgramcode", validation.getText());
        }

        validation = ValidationType.fromString(aType.getPartCriticalityValidate());
        resultPair = validationService.validatePartCriticality(aNonconformance.getNcPartCriticality(), businessUnit, validation);
        if (addThisFailure(resultPair, validation, userAcceptedWarnings)) {
            fails.put("ncPartCriticality", validation.getText());
        }

        validation = ValidationType.fromString(aType.getWcValidate());
        resultPair = validationService.validateWorkCenter(aNonconformance.getWorkCenter(), businessUnit, validation);
        if (addThisFailure(resultPair, validation, userAcceptedWarnings)) {
            fails.put("workCenter", validation.getText());
        }

        validation = ValidationType.fromString(aType.getContractValidate());
        resultPair = validationService.validateContract(aNonconformance.getNcContract(), businessUnit, businessUnitList, validation);
        if (addThisFailure(resultPair, validation, userAcceptedWarnings)) {
            fails.put("ncContract", validation.getText());
        }

        validation = ValidationType.fromString(aType.getMfgValidate());
        resultPair = validationService.validateManufacturer(aNonconformance.getManufacturer(), businessUnitList, validation);
        if (addThisFailure(resultPair, validation, userAcceptedWarnings)) {
            fails.put("manufacturer", validation.getText());
        }

        validation = ValidationType.fromString(aType.getCustomerNumberValidate());
        resultPair = validationService.validateCustomer(aNonconformance.getCustomerNumber(), businessUnitList, validation);
        if (addThisFailure(resultPair, validation, userAcceptedWarnings)) {
            fails.put("customerNumber", validation.getText());
        }

        validation = ValidationType.fromString(aType.getCustomerNameValidate());
        resultPair = validationService.validateCustomerName(aNonconformance.getCustomerNumber(), aNonconformance.getCustomerName(), businessUnitList, validation);
        if (addThisFailure(resultPair, validation, userAcceptedWarnings)) {
            fails.put("customerName", validation.getText());
        }

        if (!fromNCCopyModal) {
            validation = ValidationType.fromString(aType.getWorkSupervisorValidate());
            resultPair = validationService.validateLoginidBum(aNonconformance.getWorkSupervisor(), businessUnit, validation);
            if (addThisFailure(resultPair, validation, userAcceptedWarnings)) {
                fails.put("workSupervisor", validation.getText());
            }
        }

        validation = ValidationType.fromString(aType.getProcessValidate());
        resultPair = validationService.validateProcessCode(aNonconformance.getProcessCode(), businessUnitList, validation, EnumTypes.MODULE_NAME.NC, true);
        if (addThisFailure(resultPair, validation, userAcceptedWarnings)) {
            fails.put("processCode", validation.getText());
        }

        // A part family is really a part number, but we need a part family message instead.
        if (!fromNCCopyModal) {
            validation = ValidationType.fromString(aType.getPartFamilyValidate());
            resultPair = validationService.validatePart(aNonconformance.getPartFamily(), businessUnit, validation);
            if (addThisFailure(resultPair, validation, userAcceptedWarnings)) {
                fails.put("partFamily", validation.getText());
            }
        }
        if (!fromNCCopyModal) {
            validation = ValidationType.fromString(aType.getGageValidate());
            resultPair = validationService.validateToolNumber(aNonconformance.getNcToolNum(), businessUnit, validation);
            if (addThisFailure(resultPair, validation, userAcceptedWarnings)) {
                fails.put("ncToolNum", validation.getText());
            }
        }

        validation = ValidationType.fromString(aType.getBinLocationValidate());
        resultPair = validationService.validateBinLocationCode(aNonconformance.getBinLocationCode(), aNonconformance.getNcLocation(), businessUnitList, validation);
        if (addThisFailure(resultPair, validation, userAcceptedWarnings)) {
            fails.put("binLocationCode", validation.getText());
        }

        validation = ValidationType.fromString(aType.getPoNumberValidate());
        resultPair = validationService.validatePO(aNonconformance.getNcPo(), aNonconformance.getNcLn(), aNonconformance.getReleaseNum(), businessUnit, "T", validation, fromInterface);
        if (addThisFailure(resultPair, validation, userAcceptedWarnings)) {
            fails.put("ncPo", validation.getText());
        }

        validation = ValidationType.fromString(aType.getProjectValidate());
        resultPair = validationService.validateProject(aNonconformance.getNcProject(), aNonconformance.getBusinessUnit(), validation, aType.getUseProgramToProject(), aNonconformance.getNcProgramcode());
        if (addThisFailure(resultPair, validation, userAcceptedWarnings)) {
            fails.put("ncProject", validation.getText());
        }

        // rjw 4/26/2018: WR-II-35481-0122.04
        //  Per discussion w/Jim on clarifying the requirements for Site Code:
        //  SiteCode "D" controls hiding the field, SiteCode Lock controls locking it, but Supplier Validate
        //  controls N,L,V,O if <businessUnit>.activateSupplierBySiteCode == 'T'.
        //  Otherwise if <businessUnit>.activateSupplierBySiteCode == 'F' then
        //  don't validate because siteCodevalidate can only be O or D
        validation = ValidationType.fromString(aType.getSnValidate());
        resultPair = validationService.validateSupplier(aNonconformance.getNcSupplier(), aNonconformance.getBusinessUnit(), validation);
        if (addThisFailure(resultPair, validation, userAcceptedWarnings)) {
            fails.put("ncSupplier", validation.getText());
        }
        // If previous check for Supplier is valid, check siteCode using Supplier validation
        //  If SiteCodeValidate = "D", SupplierValidate = "V", and ActivateBySiteCode = "T"
        //  we want validation to fail if it's not valid. This is a case of bad setup
        //  in NC Type.
        if (resultPair.isSuccessful && (fromInterface || userInfo.isActivateSupplierBySiteCode())) {
            resultPair = validationService.validateSupplierSite(aNonconformance.getSiteCode(), aNonconformance.getBusinessUnit(), validation, aNonconformance.getNcSupplier());
            if (addThisFailure(resultPair, validation, userAcceptedWarnings)) {
                fails.put("siteCode", validation.getText());
            }
        }

        // This shouldn't occur here, it should have been caught from client
        //  call to validateNcRcvrWoPn. But this acts as a last sanity check
        //  to ensure we don't save invalid data.
        if (!isRcvrWoPnMatching(aNonconformance)) {
            switch (aType.getForceMatchingPart()) {
                case "M":
                    if (!userAcceptedWarnings) {
                        fails.put("ncRcvrWoPn", "L");
                    }
                    break;
                case "P":
                    fails.put("ncRcvrWoPn", "V");
                    break;
                default:  // do nothing
                    break;
            }
        }
        if (!fromNCCopyModal) {
            validation = ValidationType.fromString(aType.getOwnerValidate());
            resultPair = validationService.validateLoginidBum(aNonconformance.getOwner(), aNonconformance.getBusinessUnit(), validation);
            if (addThisFailure(resultPair, validation, userAcceptedWarnings)) {
                fails.put("owner", validation.getText());
            }
        }

        if (!fromNCCopyModal) {
            validation = ValidationType.fromString(aType.getValidateFracasIdentifier());
            resultPair = validationService.validateFracasIdentifier(aNonconformance.getFracasIdentifier(), businessUnitList, validation);
            if (addThisFailure(resultPair, validation, userAcceptedWarnings)) {
                fails.put("fracasIdentifier", validation.getText());
            }
        }

        validation = ValidationType.fromString(aType.getGtCommRefValidate());
        resultPair = validationService.validateProcedure(aNonconformance.getGtCommRefNum(), businessUnitList, validation);
        if (addThisFailure(resultPair, validation, userAcceptedWarnings)) {
            fails.put("gtCommRefNum", validation.getText());
        }

        String tempMessage = "";
        if (fails.size() > 0) {
            tempMessage = new ObjectMapper().writeValueAsString(fails);
        }

        return tempMessage.trim();
    }

    private boolean isNcRcvrWoPnValid(Nonconform aNonconformance, NcType aType) throws Exception {
        boolean response = true;

        if ("V".equals(aType.getrNmbrValidate()) && "V".equals(aType.getWoValidate())) {
            RiRecord receiver = receivingDAO.getRiRecord(aNonconformance.getBusinessUnit(), 0L, aNonconformance.getNcRecNum());
            GWorkOrders wo = workOrderDAO.getGWorkOrder(aNonconformance.getWorkOrder(), aNonconformance.getBusinessUnit());
            if (!isNull(receiver) && !isNull(wo) && !receiver.getPartNumber().equals(wo.getPartNumber())) {
                response = false;
            }
        }
        return response;
    }

    private boolean isRcvrWoPnMatching(Nonconform aNonconformance) throws Exception {
        boolean response = true;
        RiRecord receiver = receivingDAO.getRiRecord(aNonconformance.getBusinessUnit(), 0L, aNonconformance.getNcRecNum());
        GWorkOrders wo = workOrderDAO.getGWorkOrder(aNonconformance.getWorkOrder(), aNonconformance.getBusinessUnit());
        if (!isNull(receiver) && !isNull(wo) && !receiver.getPartNumber().equals(wo.getPartNumber())) {
            response = false;
        }
        return response;
    }

    public BaseDTO validateNcWorkFlow(BaseNonconformanceDTO request) throws Exception {
        BaseDTO response = new BaseDTO();
        Boolean valid = true;
        String field = "";
        GWorkOrders gWorkOrders = (GWorkOrders) workOrderDAO.getGWorkOrder(request.getWorkOrder(), request.getBusinessUnit());
        List<GWorkOrderOperationSteps> gWorkOrderOperationStepsList = new ArrayList<>();
        if (!isNull(gWorkOrders)) {
            Long auditTrailRevision = gWorkOrders.getAuditTrailRevision();
            gWorkOrderOperationStepsList = workOrderDAO.getGWorkOrderOperationStepsWithoutFilteringAltOperation(request.getWorkOrder(),
                    request.getBusinessUnit(), auditTrailRevision);
        }
        if (!isNull(gWorkOrderOperationStepsList) && !gWorkOrderOperationStepsList.isEmpty()){
            if (!isNullorEmpty(request.getHoldOperationCode())) {
                valid = false;
                field = "holdOperationCode";
                for(GWorkOrderOperationSteps opStep : gWorkOrderOperationStepsList) {
                    if(request.getHoldOperationCode().toUpperCase().equals(opStep.getOperationCode())
                            && request.getHoldStepOrder().equals(opStep.getStepOrder())
                            && request.getHoldStepOrderSub().equals(opStep.getStepOrderSub())) {
                        valid = true;
                        break;
                    }
                }
            }

            if (valid && !isNullorEmpty(request.getReworkOperationCode())) {
                valid = false;
                field = "reworkOperationCode";
                for(GWorkOrderOperationSteps opStep : gWorkOrderOperationStepsList) {
                    if(request.getReworkOperationCode().toUpperCase().equals(opStep.getOperationCode())
                            && request.getReworkStepOrder().equals(opStep.getStepOrder())
                            && request.getReworkStepOrderSub().equals(opStep.getStepOrderSub())) {
                        valid = true;
                        break;
                    }
                }
            }
        } else {
            valid = false;
            field = !isNullorEmpty(request.getHoldOperationCode()) ? "holdOperationCode" : "reworkOperationCode";
        }

        if (!valid) {
            response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
            response.setMessage(field);
        }

        return response;
    }

    public BaseDTO validateNcRcvrWoPn(NcCreateAndUpdateRequestDTO aRequest) throws Exception {
        BaseDTO response = new BaseDTO();
        if (!isNull(aRequest.getNonconformance())) {
            Nonconform nonconformance = aRequest.getNonconformance();
            NcType ncType = ncTypeDAO.getNcType(nonconformance.getNcType(), nonconformance.getNcTypeRev(), aRequest.getBusinessUnit());
            if (!isNcRcvrWoPnValid(nonconformance, ncType)) {
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            }
        }

        return response;
    }

    private void saveTraceableElements(List<NcLineDTO> nclines, List<TraceableElementDTO> elements, List<NcSerialCreateDTO> createRecords, long ncsn, String businessUnit) throws Exception {
        Map<String, TraceableElementDTO> serialMasters = new HashMap();
        Map<String, NcSerialCreateDTO> serialCreates = new HashMap();

        if ( elements == null ) {
            elements = new ArrayList<>();
        }
        if ( createRecords == null ) {
            createRecords = new ArrayList<>();
        }

        for (TraceableElementDTO element: elements) {
            boolean isNew = false;
            NcSerialMaster serialRecord = null;
            if (element.getTransactSn() != 0) {
                serialRecord = nonconformanceDAO.getNcSerialMaster(element.getTransactSn(), element.getBusinessUnit());
            }

            if (isNull(serialRecord)) {
                serialRecord = new NcSerialMaster();
                isNew = true;
            }
            serialRecord.setBusinessUnit(element.getBusinessUnit());
            serialRecord.setNcsn(ncsn);
            serialRecord.setModLinkFrom(element.getModLinkFrom());
            serialRecord.setModLinkTransactSn(element.getModLinkTransactSn());
            serialRecord.setSn(element.getSerialNumber());
            serialRecord.setLotCode(element.getLotCode());
            serialRecord.setDateCode(element.getDateCode());
            serialRecord.setHeatCode(element.getHeatCode());
            serialRecord.setTraceCode(element.getTraceCode());
            serialRecord.setQuantity(element.getQuantity());

            if (isNew) {
                nonconformanceDAO.saveNcSerialMaster(serialRecord);
            } else {
                nonconformanceDAO.updateNcSerialMaster(serialRecord);
            }

            BeanUtils.copyProperties(serialRecord, element, getNullPropertyNames(serialRecord));
            element.setTransactSn(serialRecord.getNcTransactSn());
        }

        elements.forEach((element) -> {
            serialMasters.put(element.getSerialNumber(), element);
        });

        createRecords.forEach((record) -> {
            serialCreates.put(record.getSerialNumber() + "^" + record.getNcLetter(), record);
        });

        for (NcLineDTO ncline: nclines) {
            for (String sn: ncline.getSerials()) {
                boolean isNew = false;
                TraceableElementDTO element = serialMasters.get(sn);
                if(element != null) {
                    NcSerialCreate record = nonconformanceDAO.getNcSerialCreate(ncsn, ncline.getNcLetter(), element.getTransactSn(), element.getBusinessUnit());

                    if (isNull(record)) {
                        record = new NcSerialCreate();
                        isNew = true;
                    }

                    NcSerialCreateDTO createDTO = serialCreates.get(sn + "^" + ncline.getNcLetter());
                    record.setBusinessUnit(element.getBusinessUnit());
                    record.setNcsn(ncsn);
                    record.setNcTransactSn(element.getTransactSn());
                    record.setQuantity(element.getQuantity());
                    record.setNcLetter(ncline.getNcLetter());

                    if (isNew) {
                        nonconformanceDAO.saveNcSerialCreate(record);
                    } else {
                        nonconformanceDAO.updateNcSerialCreate(record);
                    }

                    BeanUtils.copyProperties(record, createDTO, getNullPropertyNames(record));
                    serialCreates.put(createDTO.getSerialNumber() + "^" + createDTO.getNcLetter(), createDTO); //add to map so we don't accidentally delete below
                }
            }
            if (ncline.getSerials().isEmpty()) {
                saveNcSerialCreateForNonSerialized(ncsn, ncline.getNcLetter(), elements);
            }
        }

        //serial_create deletes
        List<NcSerialCreate> existingSerialCreates = nonconformanceDAO.getNcSerialCreates(ncsn, businessUnit);

        for (NcSerialCreate record : existingSerialCreates) {
            NcSerialCreateDTO createDTO = null;
            NcSerialMaster master = nonconformanceDAO.getNcSerialMaster(record.getNcTransactSn(), businessUnit);

            if (nonNull(master)) {
                createDTO = serialCreates.get(master.getSn() + "^" + record.getNcLetter());

                //since the record is not in our serialCreates map from the client, but is in the database, delete it.
                if (isNull(createDTO)) {
                    nonconformanceDAO.deleteNcSerialCreate(record);
                }
            }
        }
    }

    private void saveNcSerialCreateForNonSerialized(long ncsn, String ncLetter, List<TraceableElementDTO> elements) throws InvocationTargetException, IllegalAccessException {
        for (TraceableElementDTO element : elements) {
            if (isNullorEmpty(element.getSerialNumber())) {
                boolean isNew = false;
                NcSerialCreate record = nonconformanceDAO.getNcSerialCreate(ncsn, ncLetter, element.getTransactSn(), element.getBusinessUnit());
                if (isNull(record)) {
                    record = new NcSerialCreate();
                    isNew = true;
                }
                record.setBusinessUnit(element.getBusinessUnit());
                record.setNcsn(ncsn);
                record.setNcTransactSn(element.getTransactSn());
                record.setQuantity(element.getQuantity());
                record.setNcLetter(ncLetter);
                if (isNew) {
                    nonconformanceDAO.saveNcSerialCreate(record);
                } else {
                    nonconformanceDAO.updateNcSerialCreate(record);
                }
                NcSerialDisp dispRecord = nonconformanceDAO.getNcSerialDisp(ncsn, ncLetter, element.getTransactSn(), element.getBusinessUnit());
                if (isNull(dispRecord)) {
                    dispRecord = new NcSerialDisp();
                    dispRecord.setBusinessUnit(element.getBusinessUnit());
                    dispRecord.setNcsn(ncsn);
                    dispRecord.setNcTransactSn(element.getTransactSn());
                    dispRecord.setQuantity(element.getQuantity());
                    dispRecord.setNcLetter(ncLetter);
                    dispRecord.setLineNumber(1);
                    nonconformanceDAO.saveNcSerialDisp(dispRecord);
                }
            }
        }
    }

    private List<NcLineDTO> saveNcLines(List<NcLineDTO> dtos, long aNcsn, String loginId, String businessUnit) throws Exception {
        return saveNcLines(dtos, aNcsn, loginId, businessUnit, null);
    }
     private List<NcLineDTO> saveNcLines(List<NcLineDTO> dtos, long aNcsn, String loginId, String businessUnit, NonconformanceDTO nonconfromanceDTO) throws Exception {
        //JPC 4/5/16 ID#32239 Check for deleted NC Lines
        //Get list of all NC Lines
        //Loop though and compare with dtos.
        //Any nclines not in dtos will get deleted.
        List<Ncline> ncLines = nonconformanceDAO.getNclines(aNcsn, businessUnit);
        ncLines.forEach((ncl) -> {
            boolean found = false;
            for(int i = 0; i < dtos.size() && !found; i++) {
                found = dtos.get(i).getNcLetter().equals(ncl.getNcLetter());
            }
            if (!found) {
                nonconformanceDAO.deleteNcLetter(ncl);
            }
        });

        List<Ncline> newlyAddedNcLineList = new ArrayList<>();

        for (NcLineDTO dto: dtos) {
            Ncline ncline = null;
            Ncline fetchedNcline = null;
            dto.setNcsn(aNcsn);
            //Ncline fetchedNcline = nonconformanceDAO.getNcline(aNcsn, dto.getNcLetter(), dto.getBusinessUnit());
            boolean found = false;
            for(int i = 0; i < ncLines.size() && !found; i++) {
                if (ncLines.get(i).getNcLetter().equals(dto.getNcLetter())) {
                    fetchedNcline = ncLines.get(i);
                    found = true;
                }
            }

            boolean isNew = isNull(fetchedNcline);
            boolean canSave = false;

            Ncline updatesNcline = new Ncline();
            BeanUtils.copyProperties(dto, updatesNcline, getNullPropertyNames(dto));

            updatesNcline.setLineQty(dto.getLineQty());   //dto.getDefectQty()

            //lgh: for a new record, set the defaults since we aren't passing them in yet.
            updatesNcline.setPopupComplete("F");
            updatesNcline.setIsPopupRevised("F");
            updatesNcline.setIsAttachmentRevised("F");
            updatesNcline.setDetailTaskPlanReq("F");
            updatesNcline.setIsLetterDeleted("F");
            updatesNcline.setAttachmentGrpInvestigation(0);
            updatesNcline.setIsInvestAttachmentRevised("F");
            updatesNcline.setIsInvestTextRevised("F");
            updatesNcline.setInvestigationMtsn(0L);
            updatesNcline.setLoginid(loginId);  //mob 4/2/16 #32258

            String[] excludedProperties = {"nclinePk", "popupComplete", "isPopupRevised", "isAttachmentRevised",
                                            "detailTaskPlanReq", "isLetterDeleted", "attachmentGrpInvestigation",
                                            "isInvestAttachmentRevised", "isInvestTextRevised", "investigationMtsn",
                                            "revision", "ndate"};

            if (isNew) {
                canSave = true;
                ncline = updatesNcline;
            } else {
                updatesNcline.setRevision(fetchedNcline.getRevision());
                canSave = PropertyHelper.isModified(fetchedNcline, updatesNcline, true, PropertyHelper.getAllPropertyNames(dto)) || ("T".equalsIgnoreCase(dto.getIsTextRevised()));
                ncline = fetchedNcline;
            }

            if (!canSave) {
                continue;
            }

            long newMtsn = memosDAO.updateMemo("NC", dto.getDescription(), dto.getBusinessUnit(), 0L);
            ncline.setNclineMtsn(newMtsn);

            ncline.setNdate(dateUtils.getCurrentUTCDate());

            if (isNew) {
                ncline.setRevision(1);
                nonconformanceDAO.saveNcLine(ncline, dto.getDescription(), "");
                newlyAddedNcLineList.add(ncline);
            } else {
                excludedProperties = (String[]) ArrayUtils.addAll(excludedProperties, getNullPropertyNames(updatesNcline));
                BeanUtils.copyProperties(updatesNcline, ncline, excludedProperties);
                ncline.setRevision(ncline.getRevision() + 1);
                nonconformanceDAO.updateNcLine(ncline, dto.getDescription(), "");
            }

            BeanUtils.copyProperties(ncline, dto, getNullPropertyNames(ncline));
        }

        //Create corrresponding NCLineC while new letter being added using disposition manager on disposition tab
        if(nonconfromanceDTO != null && "WD".equals(nonconfromanceDTO.getNcStatus()) && newlyAddedNcLineList.size() > 0) {
            createNcLineCFromNcLineWhileAddingLetterFromDisposition(newlyAddedNcLineList, nonconfromanceDTO);
        }

        return dtos;
    }

    public void createNcLineCFromNcLineWhileAddingLetterFromDisposition(List<Ncline> ncLineList, NonconformanceDTO nonconformanceDTO) throws Exception {
        List<String> businessUnitList = businessUnitService.getChildParentBusinessUnitList(nonconformanceDTO.getBusinessUnit());
        NcTypeHistDTO ncTypeHistObj = ncTypeDAO.getNcTypeHistRecord(nonconformanceDTO.getNcType(), nonconformanceDTO.getNcTypeRev().longValue(), businessUnitList);
        List<GCauseCodes> ncCauseCodes = gCauseCodesDAO.getCauseCodesForNc(businessUnitList, ncTypeHistObj.getTypeCode(), ncTypeHistObj.getUseCcToTypeRel());
        insertIntoNclineCFromNcline(ncLineList, ncCauseCodes, ncTypeHistObj);
    }

    private String getNcSummary(String workOrder, String operationCode, String stepOrder, String partNumber) {
        return "W/O: " + workOrder
                + "  Operation Code: " + operationCode
                + "  Operation: " + stepOrder
                + "  Part Number: " + partNumber;
    }

    private void prependSummaryToNcLineDescription(List<NcLineDTO> ncLineDTOs, String aSummary) {
        String tempDescription;
        String nl = System.lineSeparator();

        for (NcLineDTO line : ncLineDTOs) {
            tempDescription = "";

            if (line.getNcLetter().equals("A") && !isNullorEmpty(aSummary)) {
                tempDescription = aSummary + nl + nl;
            }

            tempDescription += line.getDescription();

            line.setDescription(tempDescription);
        }

    }

    //mwi 6/6/2016 #31965 - added currentLineLetter and currentLines
    private List<NcLineDTO> getNcLines(List<DefectDTO> defects, String aBusinessUnit, String currentLineLetter, List<NcLineDTO> currentLines, NcTypeExtDTO ncTypeObject) throws Exception {
        List<NcLineDTO> nclines = new ArrayList();
        //mwi 6/6/2016 #31965 - if we have existing NC lines, use them as the nclines array
        if(!isNull(currentLines)){
            nclines = currentLines;
        }
        String ncLetter = "";
        //mwi 6/6/2016 #31965 - if we have existing NC lines, set the ncLetter equal to the existing NC line letter
        if(!isNullorEmpty(currentLineLetter)){
            ncLetter = currentLineLetter;
        }
        String nl = System.lineSeparator();
        String tempDescription;

        for (DefectDTO defect: defects) {
            NcLineDTO ncline = new NcLineDTO();
            tempDescription = "";
            ncLetter = StringHelper.IncRevLetter(ncLetter);

            ncline.setDefectCode(defect.getDefectCode());

            if (!isNullorEmpty(defect.getInstructions())) {
                tempDescription += defect.getInstructions() + nl + nl;
            }

            if (!isNullorEmpty(defect.getRemarks())) {
                tempDescription += defect.getRemarks() + nl + nl;
            }

            if (!isNullorEmpty(defect.getMeasurementText())) {
                tempDescription += defect.getMeasurementText();
            }

            ncline.setDescription(tempDescription);
            ncline.setLoginid(defect.getLoginId());
            ncline.setBusinessUnit(aBusinessUnit);
            ncline.setNcLetter(ncLetter);
            ncline.setDefectQty(defect.getFailQty());
            if (defect.getSerials().size() > 0) {
                ncline.setLineQty(BigDecimal.valueOf(defect.getSerials().size()));
            } else {
                ncline.setLineQty(defect.getFailQty());
            }
            ncline.setSerials(defect.getSerials());
            ncline.setDefectLocation(defect.getDefectLocation());
            ncline.setModLinkFrom(defect.getModLinkFrom());
            ncline.setModLinkSn(defect.getModLinkSn());
            if(!isNullorEmpty(ncTypeObject.getForceCcPre())) {
                ncline.setCauseCode(ncTypeObject.getForceCcPre());
            }
            if(!isNullorEmpty(ncTypeObject.getForceDisPre())) {
                ncline.setDisposition(ncTypeObject.getForceDisPre());
            }
            if(!isNullorEmpty(ncTypeObject.getForceProcessPre())) {
                ncline.setProcessCode(ncTypeObject.getForceProcessPre());
            }
            ncline.setAttachmentGrp(defect.getAttachmentGrp());
            if (isNullorEmpty(ncline.getDescription()) && ncline.getAttachmentGrp() == 0 && !isNullorEmpty(ncTypeObject.getDiscrepancyDesc())) {
                handleDefaultDiscrepancyDesc(ncline, ncTypeObject.getDiscrepancyDesc());
            }

            nclines.add(ncline);
        }

        return nclines;
    }

    private void handleDefaultDiscrepancyDesc(NcLineDTO ncLineDTO, String discrepancyDesc) throws Exception {
        List<String> businessUnits = businessUnitService.getBusinessUnitList(ncLineDTO.getBusinessUnit());
        List<GStandardDisp> standardDispList = standardDispDAO.getStandardDispositionList(businessUnits, "A", discrepancyDesc);
        if (standardDispList.isEmpty()) {
            return;
        }
        GStandardDisp disposition = standardDispList.get(0);
        MemoRequestDTO memoRequestDTO = new MemoRequestDTO("NC", "A",
                disposition.getStandDispMtsn(), disposition.getBusinessUnit());
        ncLineDTO.setDescription(memoService.getMemoText(memoRequestDTO, disposition.getBusinessUnit()).getText());
        if (disposition.getAttachmentGrp() == 0 && disposition.getAttachmentGrpTemplate() == 0) {
            return;
        }
        AttachmentRequestDTO copyFromAttachmentDTO = new AttachmentRequestDTO("NC", "A",
                disposition.getAttachmentGrp(), disposition.getBusinessUnit(), disposition.getAttachmentGrpTemplate());
        AttachmentRequestDTO copyToAttachmentDTO = new AttachmentRequestDTO("NC", "A",
                0, ncLineDTO.getBusinessUnit());
        AttachmentCopyRequestDTO copyAttachmentsDTO = new AttachmentCopyRequestDTO(copyFromAttachmentDTO, copyToAttachmentDTO);
        ncLineDTO.setAttachmentGrp(attachmentsService.copyAttachments(copyAttachmentsDTO));
    }

    private List<NcSerialCreateDTO> getSerialCreateRecords(List<NcLineDTO> nclines, List<TraceableElementDTO> elements) throws Exception {
        List<NcSerialCreateDTO> createRecords = new ArrayList();
        Map<String, TraceableElementDTO> serials = new HashMap();

        elements.forEach((element) -> {
            if ( StringUtils.isNotBlank(element.getSerialNumber())) {
                serials.put(element.getSerialNumber(), element);
            }
        });

        if (!serials.isEmpty()) {

            nclines.forEach((ncline) -> {
                ncline.getSerials().forEach((sn) -> {
                    NcSerialCreateDTO record = new NcSerialCreateDTO();
                    TraceableElementDTO element = serials.get(sn);
                    if(element != null) {
                        record.setBusinessUnit(element.getBusinessUnit());
                        record.setSerialNumber(sn);
                        record.setLotCode(element.getLotCode());
                        record.setQuantity(element.getQuantity());

                        //lgh: probably don't have these yet, but just in case.
                        record.setNcTransactSn(element.getTransactSn());
                        record.setNcLetter(ncline.getNcLetter());

                        createRecords.add(record);
                    }
                });
            });

        } else {
            nclines.forEach((ncline) -> {
                for(TraceableElementDTO element : elements) {
                    NcSerialCreateDTO record = new NcSerialCreateDTO();
                    record.setBusinessUnit(element.getBusinessUnit());
                    record.setSerialNumber(null);
                    record.setLotCode(element.getLotCode());
                    record.setQuantity(element.getQuantity());

                    //lgh: probably don't have these yet, but just in case.
                    record.setNcTransactSn(element.getTransactSn());
                    record.setNcLetter(ncline.getNcLetter());

                    createRecords.add(record);
                }
            });
        }

        return createRecords;
    }

    public NcTypeRecResponseDTO getNcType(NcTypeRequestDTO aRequest) {
        NcTypeRecResponseDTO response = new NcTypeRecResponseDTO();
        NcTypeExtDTO ncType = ncTypeDAO.getNcTypeExtDTO(aRequest.getTypeCode(), aRequest.getTypeRev(), aRequest.getBusinessUnit());
        response.setNcType(ncType);
        return response;
    }

    public NcTypeListResponseDTO getNcTypeListForBU(NcTypeRequestDTO request){
        NcTypeListResponseDTO response = new NcTypeListResponseDTO();
        List<String> buList = new ArrayList<>();
        buList.add(request.getBusinessUnit());
        List<NcTypeExtDTO> ncTypeList = ncTypeDAO.getNcTypeList(buList);
        GBusinessUnit gBusinessUnit = businessUnitDAO.getGBusinessUnit(request.getBusinessUnit());
        List<String> editAllowedTypeList = null;
        if(utilService.isSupplierRestricted()) {
            editAllowedTypeList = utilService.getViewAllowedTypeList("NCTypesEdit");
            if(isNull(editAllowedTypeList) || editAllowedTypeList.isEmpty()) {
                response.setNcTypeList(new ArrayList<>());
                return response;
        }
        }
        if(ncTypeList != null) {
            for(NcTypeExtDTO ncType: ncTypeList) {
                if(ncType.getUseEmailForNc() == null) {
                    ncType.setUseEmailForNc(gBusinessUnit.getUseEmailForNc());
                }
            }
        }
        response.setNcTypeList(ncTypeDAO.getNcTypeList(buList, editAllowedTypeList));
        return response;
    }

    public NcTypeObjectResponseDTO getLastNcTypeHist(NcTypeRequestDTO request){
        NcTypeObjectResponseDTO response = new NcTypeObjectResponseDTO();
        NcTypeHistDTO ncTypeHist = ncTypeDAO.getLatestNcTypeHistForBu(request.getTypeCode(), request.getBusinessUnit());
        NcTypeExtDTO ncTypeDto = new NcTypeExtDTO();
        copyProperties(ncTypeHist, ncTypeDto);
        response.setNcType(ncTypeDto);
        return response;
    }

    @Transactional
    public NcTypeObjectResponseDTO saveOrUpdateNcType(NcTypeSaveRequestDTO request)throws Exception{
        NcTypeObjectResponseDTO response = new NcTypeObjectResponseDTO();

        Session session = sessionFactory.getCurrentSession();

        if(request.isNewNcType() && !request.isHistoryRecord() && !request.isUseHistory()){
            NcType dbNcType = ncTypeDAO.getNcType(session, request.getNcType().getTypeCode(), 0, request.getNcType().getBusinessUnit());
            if(!isNull(dbNcType)){
                response.setMessage("NC_TYPE_EXIST");
            } else {
                NcTypeHistDTO ncTypehist = ncTypeDAO.getLatestNcTypeHistForBu(session, request.getNcType().getTypeCode(), request.getNcType().getBusinessUnit());
                if(!isNull(ncTypehist)){
                    response.setMessage("NC_TYPE_HIST_EXIST");
                    response.setNcTypeHist(ncTypehist);
                }
            }
        } else if(request.isUseHistory()) {
            NcTypeHistDTO ncTypehist = ncTypeDAO.getLatestNcTypeHistForBu(session, request.getNcType().getTypeCode(), request.getNcType().getBusinessUnit());
            copyProperties(ncTypehist, request.getNcType(), getNullPropertyNames(ncTypehist));
        }

        if ("T".equals(request.getNcType().getActivateDispositionManager())) {
            String dispositionCode = request.getNcType().getDfltDispMngDispCode();
            if (isNullorEmpty(dispositionCode)) {
                response.setMessage("PLEASE_ENTER_VALID_DISPOSITION");
            } else {
                List<String> businessUnits = businessUnitService.getChildParentBusinessUnitList(request.getNcType().getBusinessUnit());
                GBusinessUnit bu = businessUnitDAO.getGBusinessUnit(request.getNcType().getBusinessUnit());
                List<String> securityGroups = userInfo.getSecurityGroups();
                List<GDispCodes> validDispositionCodes = dispositionCodesDAO.getAllDispositionCodesForNc(businessUnits, bu.getBusinessUnit(), request.getNcType().getTypeCode(), request.getNcType().getUseDisToTypRel(), securityGroups);
                boolean isDispCodeValid = false;
                for (GDispCodes dispCode : validDispositionCodes) {
                    if (dispositionCode.equals(dispCode.getDisCode())) {
                        isDispCodeValid = true;
                        break;
                    }
                }
                if (!isDispCodeValid) {
                    response.setMessage("PLEASE_ENTER_VALID_DISPOSITION");
                }
            }
        }

        if(isNullorEmpty(response.getMessage())){
            if("T".equals(request.getNcType().getIsCommentRevised())){
                long newMtsn = memosDAO.updateMemo(session, "NC", request.getNcType().getCommentText(), request.getNcType().getBusinessUnit(), 0L);
                request.getNcType().setCommentsMtsn(newMtsn);
                //request.getNcType().setCommentsMtsn(memoService.saveMemoHtml("NC", request.getNcType().getBusinessUnit(), request.getNcType().getCommentText(), 0L));
            }
            request.getNcType().setWhoModified(userInfo.getLoginId());
            GBusinessUnit gBusinessUnit = businessUnitDAO.getGBusinessUnit(request.getNcType().getBusinessUnit());

            if(request.getNcType().getUseEmailForNc() == null) {
                request.getNcType().setUseEmailForNc(gBusinessUnit.getUseEmailForNc());
            }
            NcTypeExtDTO savedNcType = ncTypeDAO.saveOrUpdateNcType(session, request.getNcType(), request.isNewNcType());
            response.setNcType(savedNcType);
        }
        return response;
    }

    public GDefectCodesListDTO getDefectCodesNc(SimpleCodeRequestDTO req) {
        GDefectCodesListDTO response = new GDefectCodesListDTO();

        List<String> buList = businessUnitService.getChildParentBusinessUnitList(req.getBusinessUnit());
        List<GDefectCodes> defectCodes = defectCodesDAO.getDefectCodesForNc(buList, req.getTypeCode(), req.getUseRelation());
        response.setDefectCodeList(defectCodes);

        return response;
    }

    public List<DefectCodeResponseDTO> getNcDefectCodes(SimpleCodeRequestDTO aRequest) {
       List<DefectCodeResponseDTO> response = new ArrayList();

       List<String> businessUnits = businessUnitService.getChildParentBusinessUnitList(aRequest.getBusinessUnit());

       List<GDefectCodes> defectCodes = defectCodesDAO.getDefectCodes("NC", businessUnits);

       for (GDefectCodes defectCode: defectCodes) {
           DefectCodeResponseDTO dto = new DefectCodeResponseDTO();
           BeanUtils.copyProperties(defectCode, dto, getNullPropertyNames(defectCode));
           response.add(dto);
       }

       return response;
    }

    public List<DispositionCodeResponseDTO> getNcDispositionCodes(SimpleCodeRequestDTO aRequest) {
       List<DispositionCodeResponseDTO> response = new ArrayList();

       List<String> businessUnits = businessUnitService.getChildParentBusinessUnitList(aRequest.getBusinessUnit());

       List<GDispCodes> dispositionCodes = dispositionCodesDAO.getDispositionCodes(businessUnits, aRequest.getUseRelation(), aRequest.getTypeCode());

       for (GDispCodes dispositionCode: dispositionCodes) {
           DispositionCodeResponseDTO dto = new DispositionCodeResponseDTO();
           BeanUtils.copyProperties(dispositionCode, dto, getNullPropertyNames(dispositionCode));
           if (StringUtils.isEmpty(dto.getDisLongDesc())) {
               dto.setDisLongDesc(dto.getDisCode());
           }
           response.add(dto);
       }

       return response;
    }

    public List<DefectLocationResponseDTO> getNcDefectLocations(SimpleCodeRequestDTO aRequest) {
        List<DefectLocationResponseDTO> response = new ArrayList();

        List<String> businessUnits = businessUnitService.getChildParentBusinessUnitList(aRequest.getBusinessUnit());

        List<GDefectLocation> defectLocations = defectLocationDAO.getDefectLocations("NC", businessUnits);

        for (GDefectLocation defectLocation: defectLocations) {
           DefectLocationResponseDTO dto = new DefectLocationResponseDTO();
           BeanUtils.copyProperties(defectLocation, dto, getNullPropertyNames(defectLocation));
           response.add(dto);
        }

       return response;
    }

    //mwi 6/6/2016 #31965 - created method
    public boolean reverseNonconformance(NonconformanceGetRequestDTO params) throws Exception {
        String businessUnit = params.getBusinessUnit();
        String ncNumber = params.getncnumber();
        //mwi 6/6/2016 #31965 - get the current nonconformance and updateRelation the values to for moving it back to status NEW
        Nonconform fetched = nonconformanceDAO.getNonconformance(ncNumber, businessUnit);

        String previousStatus = fetched.getNcStatus();

        String newNcRev = StringHelper.IncRevLetter(fetched.getNcRev());

        fetched.setNcStatus("NEW");
        fetched.setNcRev(newNcRev);
        fetched.setNcWhoResp(userInfo.getLoginId());
        fetched.setNcDeptResp(userDAO.getDeptForUser(businessUnit, userInfo.getLoginId()));
        fetched.setReworkOperationCode(null);
        fetched.setReworkStepOrder(null);
        fetched.setReworkStepOrderSub(null);
        fetched.setHoldOperationCode(fetched.getOperationCode());
        fetched.setHoldStepOrder(fetched.getStepOrder());
        fetched.setHoldStepOrderSub(fetched.getStepOrderSub());
        fetched.setNcDateCls(null);
        fetched.setNcDateAppr(null);
        fetched.setNcDateDis(null);
        fetched.setNcDateCca(null);
        fetched.setNcDatePre(null);

        nonconformanceDAO.updateNonconformance(fetched);
        //mwi 6/6/2016 #31965 - write out the G_HOST_TRANS records
        doMrbUploadHold(fetched);
        //mwi 6/6/2016 #31965 - updateRelation the NC Aging data
        agingService.saveAgingInfo("NC", fetched.getNcsn(), previousStatus, fetched.getNcStatus(),
                                fetched.getNcWhoResp(), fetched.getNcDeptResp(), fetched.getNcRev(),
                                null, userInfo.getLoginId(), fetched.getBusinessUnit());

        NcTypeHistDTO ncType = ncTypeDAO.getNcTypeHistForBu(fetched.getNcType(), fetched.getNcTypeRev(), fetched.getBusinessUnit());
        //mwi 6/6/2016 #31965 - updateRelation the NC Escalation data
        setNCEscalationInfo(null, ncType, fetched);

        return true;
    }

    //mwi 6/6/2016 #31965 - created method
    public boolean appendToNonconformance(NonconformanceLinkedCreateRequestDTO params) throws Exception {
        String businessUnit = params.getBusinessUnit();
        String ncNumber = params.getNcnumber();
        NonconformanceDTO ncResponse = new NonconformanceDTO();

        //mwi 6/6/2016 #31965 - get the current nonconformance, current NC Line data, and the highest line letter on the NC
        Nonconform fetched = nonconformanceDAO.getNonconformance(ncNumber, businessUnit);
        NcTypeExtDTO ncTypeObject = ncTypeDAO.getNcTypeExtDTO(fetched.getNcType(), fetched.getNcTypeRev(), businessUnit);
        List<NcLineDTO> nclines = getNclineDTOs(fetched.getNcsn(), fetched.getBusinessUnit());
        String currentLineLetter = nonconformanceDAO.getCurrentLineLetter(fetched.getNcsn(), fetched.getBusinessUnit());
        ncResponse.setNcline(getNcLines(params.getDefects(), businessUnit, currentLineLetter, nclines, ncTypeObject));
        //mwi 6/6/2016 #31965 - create and save the NC Line data
        saveNcLines(ncResponse.getNcline(), fetched.getNcsn(), userInfo.getLoginId(), businessUnit);

        if("T".equals(fetched.getNcSerials())){
            //mwi 6/6/2016 #31965 - save new serial numbers and updateRelation the NC Qty for serialized records
            saveTraceableElements(params.getTraceableElements(), fetched.getNcsn());
            BigDecimal ncQty = nonconformanceDAO.getNcSerialMasterQty(fetched.getNcsn(), businessUnit);
            fetched.setNcQtyNc(ncQty);
            nonconformanceDAO.updateNonconformance(fetched);
        }

        //mwi 6/6/2016 #31965 - updateRelation the IP Transact and IP Result data - for serialized records
        ncResponse.setNcsn(fetched.getNcsn());
        updateIpForNewNc(ncResponse, params);

        return true;
    }

    //mwi 6/6/2016 #31965 - created method
    private void saveTraceableElements(List<TraceableElementDTO> elements, long ncsn) throws Exception {
        for (TraceableElementDTO element: elements) {
            NcSerialMaster serialRecord = nonconformanceDAO.getNcSerialMaster(ncsn, element.getSerialNumber(), element.getBusinessUnit());

            if (isNull(serialRecord)) {
                serialRecord = new NcSerialMaster();
                serialRecord.setBusinessUnit(element.getBusinessUnit());
                serialRecord.setNcsn(ncsn);
                serialRecord.setModLinkFrom(element.getModLinkFrom());
                serialRecord.setModLinkTransactSn(element.getModLinkTransactSn());
                serialRecord.setDateCode(element.getDateCode());
                serialRecord.setHeatCode(element.getHeatCode());
                serialRecord.setLotCode(element.getLotCode());
                serialRecord.setTraceCode(element.getTraceCode());
                serialRecord.setSn(element.getSerialNumber());
                serialRecord.setQuantity(element.getQuantity());

                nonconformanceDAO.saveNcSerialMaster(serialRecord);
            }
            element.setTransactSn(serialRecord.getNcTransactSn());
        }
    }

    //jpc 6/6/2016 #31965 - new method
    public void setNCEscalationInfo(Session session, NcTypeHistDTO ncType, Nonconform nonconform) throws SQLException {
        nonconform.setLastEscLoginid("");
        nonconform.setEscsn(null);

        Integer escDelay = null;

        NonconformanceStatus currStatus = NonconformanceStatus.valueOf(nonconform.getNcStatus().toUpperCase());

        switch (currStatus) {
            case NEW:
                if (ncType.getEscNotifyNew() != null && ncType.getEscNotifyNew() > 0) {
                    escDelay = ncType.getEscNotifyNew();
                }
                break;
            case SPR:
                if (ncType.getEscNotifySpr() != null && ncType.getEscNotifySpr()> 0) {
                    escDelay = ncType.getEscNotifySpr();
                }
                break;
            case WCA:
                if (ncType.getEscNotifyWca() != null && ncType.getEscNotifyWca()> 0) {
                    escDelay = ncType.getEscNotifyWca();
                }
                break;
            case WPD:
                if (ncType.getEscNotifyWpd() != null && ncType.getEscNotifyWpd()> 0) {
                    escDelay = ncType.getEscNotifyWpd();
                }
                break;
            case WD:
                if (ncType.getEscNotifyWd() != null && ncType.getEscNotifyWd()> 0) {
                    escDelay = ncType.getEscNotifyWd();
                }
                break;
            case WA:
                if (ncType.getEscNotifyWa() != null && ncType.getEscNotifyWa()> 0) {
                    escDelay = ncType.getEscNotifyWa();
                }
                break;
            case WCL:
                if (ncType.getEscNotifyWcl() != null && ncType.getEscNotifyWcl()> 0) {
                    escDelay = ncType.getEscNotifyWcl();
                }
                break;
            default:
                escDelay = 0;
                break;
        }

        if (escDelay != null) {
            Date escDate = dateUtils.getCurrentUTCDate();
            nonconform.setNextEscDate(nextDateInRange.calculateNextDate(escDate, escDelay, nonconform.getBusinessUnit()));
        } else {
            nonconform.setNextEscDate(null);
        }
    }

    public List<NcTypeResponseDTO> getAvailableNcTypes(NcTypeRequestDTO request) throws Exception{
        Map<String, List<String>> allowDenyMap = userInfo.getAllowDenyMap();
        List<String> ncTypes = allowDenyMap.get("NCTypesCreate");

        List<NcTypeResponseDTO> response = new ArrayList();
        String businessUnit = request.getBusinessUnit();
        Long ncQty = request.getNcQty();
        //DAO expects null, not empty strings.
        if ("".equals(businessUnit)) {
            businessUnit = null;
        }

        List<NcType> results = ncTypeDAO.getAvailableNcTypes(businessUnit, ncQty, ncTypes);

        for (NcType ncTypeCode: results) {
            NcTypeResponseDTO dto = new NcTypeResponseDTO();
            dto.setNcTypeCode(ncTypeCode.getTypeCode());
            dto.setNcTypeDesc(ncTypeCode.getTypeDesc());
            response.add(dto);
        }

        return response;
    }

    public NcCreateAndUpdateRequestDTO createOrUpdateNc(NcCreateAndUpdateRequestDTO req, boolean isFromInterface) throws IllegalAccessException, InvocationTargetException, SQLException, Exception{
        Nonconform request = req.getNonconformance();
        Date currentDate = isNull(req.getTransactionDate()) ? dateUtils.getCurrentUTCDate() : req.getTransactionDate();
//        if(!isNullorEmpty(request.getNcType()) && !isNullorEmpty(request.getNcSupplier())){
        if(!isNullorEmpty(request.getNcType())){
            Nonconform ncRecord = null;
            String previousResp ="";
            String previousStatus ="";
            long ncPkTemp = 0;
            BigDecimal previousNcQtyNc = BigDecimal.ZERO;
            String wasNcNonserial = null;

            if(req.isIsNcCreating()){
                ncRecord = new Nonconform();
            } else if(req.isIsNcUpdating()){
                ncRecord = nonconformanceDAO.getNonconformance(req.getNcsn(),req.getBusinessUnit());
                if(ncRecord == null){
                    req.setMessage(PropertyUtil.getString("NONCONFORMANCE_NOT_FOUND"));
                    req.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                    return req;
                }else{
                    wasNcNonserial = ncRecord.getNcSerials();
                    previousResp = ncRecord.getNcWhoResp();
                    previousStatus = ncRecord.getNcStatus();
                    ncPkTemp = ncRecord.getNonconformPk();
                    previousNcQtyNc = ncRecord.getNcQtyNc();
                    request.setRevision(ncRecord.getRevision()+1);
                }
            }
            if(ncRecord != null){
                NcTypeExtDTO ncType;
                if (req.isIsNcCreating() || req.isIsNcTypeModified()) {
                    ncType = ncTypeDAO.getNcTypeExtDTO(request.getNcType(), 0, request.getBusinessUnit());
                } else {
                    ncType = ncTypeDAO.getNcTypeExtDTO(request.getNcType(), ncRecord.getNcTypeRev(), request.getBusinessUnit());
                }

                String resp = validateNonconformanceData(request, req.getBusinessUnit(), ncType, req.getUserAcceptedAllWarnings(), req.isFromInterface());
                if (!("".equals(resp))) {
                    req.setMessage(resp);
                    req.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                    return req;
                }

                BeanUtils.copyProperties(request, ncRecord, getNullPropertyNames(request));
                ncRecord.setNcDateCreat(request.getNcDateCreat());
                ncRecord.setDueDate(request.getDueDate());

                keepValidNullValuesOnNcUpdate(request,ncRecord);

                //For Changed NC Type
                if(req.isIsNcTypeModified() && req.getNonconformance().getNcStatus() != null){
                    //Check Nc Status and updateRelation it
                    if("SPR".equals(req.getNonconformance().getNcStatus()) && "F".equals(ncType.getActivateSpr())){
                        req.getNonconformance().setNcStatus("NEW");
                    }
                    if("WPD".equals(req.getNonconformance().getNcStatus()) && "F".equals(ncType.getActivatePre())){
                        req.getNonconformance().setNcStatus("NEW");
                    }
                    //Set next escalation date
                    if(ncType.getEscNotifyNew() != null){
                        ncRecord.setNextEscDate(nextDateInRange.calculateNextDate( currentDate, ncType.getEscNotifyNew(), req.getBusinessUnit()));
                        ncRecord.setLastEscLoginid("");
                    } else {
                        ncRecord.setNextEscDate(null);
                        ncRecord.setLastEscLoginid("");
                    }
                    //Update Nc_Rev
                    String newNcRev = StringHelper.IncRevLetter(req.getNonconformance().getNcRev());
                    req.getNonconformance().setNcRev(newNcRev);
                    ncRecord.setNcRev(newNcRev);
                }

                this.initializeOrUpdateNc(req, ncRecord, ncType);

                if(ncPkTemp != 0){
                    ncRecord.setNonconformPk(ncPkTemp);
                }
                List<NcSerialMaster> ncSerialMasterBeforeUpdates = new ArrayList<>();
                if(req.isIsNcCreating()){
//                    if("T".equals(ncType.getUseSerialFromSn()) && "T".equals(ncType.getForceSerialUse()) && !isNull(aRequest.getSerialMaster()) && (aRequest.getSerialMaster().size() <= 0)){
//                        if("T".equals(part.getTraceBySerialNumber())){
//                            logger.error("Serial Numbers are forced and none associated");
//                            aRequest.setMessage("Serial Numbers are forced and none associated");
//                            aRequest.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
//                            return aRequest;
//                        }
//                    }

                    //force failure chain set parents child nc
                    if(!isNullorEmpty(ncRecord.getModLinkFrom()) && ncRecord.getModLinkFrom().equals(EnumTypes.MODULE_NAME.NC.toString()) && req.isIsNcCreating()){
                        saveNcFailChain(ncRecord, req.isFromInterface());
                    }

                    if (request.getNcDateCreat() != null) {
                        ncRecord.setNcDateCreat(request.getNcDateCreat());
                    } else {
                        Date now = currentDate;
                        String buTimeZoneInfo = businessUnitDAO.getBuTimeZone(request.getBusinessUnit());
                        now = dateUtils.convertToBuTimeZone(now, buTimeZoneInfo);
                        ncRecord.setNcDateCreat(DateUtils.truncate(now));
                    }
                    if(ncType.getEscNotifyNew() != null){
                        ncRecord.setNextEscDate(nextDateInRange.calculateNextDate( currentDate, ncType.getEscNotifyNew(), req.getBusinessUnit()));
                        ncRecord.setLastEscLoginid("");
                    } else {
                        ncRecord.setNextEscDate(null);
                        ncRecord.setLastEscLoginid("");
                    }

                    if(req.isIsPaCommentsUpdating()){
                        long mtsn = memoService.saveMemo("NC", request.getBusinessUnit(), req.getPaComments(), 0L);
                        ncRecord.setPhysAccountMtsn(mtsn);
                        req.getNonconformance().setPhysAccountMtsn(mtsn);
                    }

                    long newNcsn = nonconformanceDAO.saveNonconformance(ncRecord);
                    req.setNonconformance(nonconformanceDAO.getNonconformance(newNcsn, req.getBusinessUnit()));
                    doMrbUploadCreate(ncRecord); // rjw 4/30/18: WR-II-35481-0169.04

                    //Update child ncsn for parent
                    if(!isNullorEmpty(ncRecord.getModLinkFrom()) && ncRecord.getModLinkFrom().equals(EnumTypes.MODULE_NAME.NC.toString()) && req.isIsNcCreating()){
                        saveNcFailChainNcsn(ncRecord, newNcsn, req.getParentLineNumber(), req.getParentNcLetter());
                    }

                    saveNcSerialMaster(req.getSerialMaster(), ncRecord.getNcsn(), req.getBusinessUnit(), true);
                    createNcFromAnyModule(req,ncRecord);

                    if(req.isHasFlowOverData()) {
                        this.saveFlowOverCustomElementData(req.getCustomElementsData(), ncType, ncRecord.getNcsn(), ncRecord.getBusinessUnit(), ncRecord.getWhoModified(), req.getFromModuleName(), req.getTransactionDate());
                    }

                    //Save childNcsn in ncLine/ncLineD items on creation of child NC
                    if(req.isCreateFromDiscrepancy()){
                        Ncline ncLine = nonconformanceDAO.getNcline(req.getParentNcsn(), req.getParentNcLetter(), req.getBusinessUnit());
                        Ncline updatesNcline = new Ncline();
                        setDeafultNclineFields(updatesNcline);
                        if(!isNull(ncLine)) {
                            BeanUtils.copyProperties(ncLine, updatesNcline, getNullPropertyNames(ncLine));
                            if(!isNull(req.getParentNcLineItem())) {
                                BeanUtils.copyProperties(req.getParentNcLineItem(), updatesNcline, getNullPropertyNames(req.getParentNcLineItem()));
                            }
                            updatesNcline.setChildDocNcsn(newNcsn);
                            if (!isNullorEmpty(request.getNcPn())) {
                                updatesNcline.setDispPn(request.getNcPn());
                            }
                            updatesNcline.setRevision(ncLine.getRevision() + 1);
                            nonconformanceDAO.updateNcLine(updatesNcline, updatesNcline.getNcDesc(), updatesNcline.getNcInvestigation());
                        } else if(!isNull(req.getParentNcLineItem())) {
                            BeanUtils.copyProperties(req.getParentNcLineItem(), updatesNcline, getNullPropertyNames(req.getParentNcLineItem()));
                            updatesNcline.setNdate(dateUtils.getCurrentUTCDate());
                            updatesNcline.setLoginid(req.getLoginId());
                            updatesNcline.setBusinessUnit(req.getBusinessUnit());
                            if(!isNullorEmpty(updatesNcline.getReferenceDesignator())){
                                updatesNcline.setReferenceDesignator(updatesNcline.getReferenceDesignator().toUpperCase());
                            }
                            updatesNcline.setChildDocNcsn(newNcsn);
                            if (!isNullorEmpty(request.getNcPn())) {
                                updatesNcline.setDispPn(request.getNcPn());
                            }
                            updatesNcline.setRevision(1);
                            nonconformanceDAO.saveNcLine(updatesNcline, updatesNcline.getNcDesc(), updatesNcline.getNcInvestigation());
                        }
                    }else if(req.isCreateFromDisposition()){
                        NclineD oldNclineD = nonconformanceDAO.getNclineD(req.getParentNcsn(), req.getBusinessUnit(), req.getParentNcLetter(), req.getParentLineNumber());
                        NclineD updatesNclineD = new NclineD();
                        if(oldNclineD != null) {
                            BeanUtils.copyProperties(oldNclineD, updatesNclineD, getNullPropertyNames(oldNclineD));
                            if(!isNull(req.getParentNcLineD())) {
                                String[] excludedProperties = {"ndate", "nclineDPk", "loginid"};
                                BeanUtils.copyProperties(req.getParentNcLineD(), updatesNclineD, ArrayUtils.addAll(getNullPropertyNames(req.getParentNcLineD()), excludedProperties));
                            }
                            updatesNclineD.setChildDocNcsn(newNcsn);
                            if (!isNullorEmpty(request.getNcPn())) {
                                updatesNclineD.setDispPn(request.getNcPn());
                            }
                            updatesNclineD.setRevision(updatesNclineD.getRevision() + 1);
                            if(!isNullorEmpty(updatesNclineD.getReferenceDesignator())){
                                updatesNclineD.setReferenceDesignator(updatesNclineD.getReferenceDesignator().toUpperCase());
                            }
                            updateNclineDMemoText(updatesNclineD);
                            nonconformanceDAO.updateNcLineD(updatesNclineD);
                        } else if(!isNull(req.getParentNcLineD())) {
                            BeanUtils.copyProperties(req.getParentNcLineD(), updatesNclineD, getNullPropertyNames(req.getParentNcLineD()));
                            updatesNclineD.setNdate(dateUtils.getCurrentUTCDate());
                            updatesNclineD.setLoginid(req.getLoginId());
                            updatesNclineD.setRevision(1);
                            updatesNclineD.setBusinessUnit(req.getBusinessUnit());
                            updateNclineDMemoText(updatesNclineD);
                            updatesNclineD.setChildDocNcsn(newNcsn);
                            if(!isNullorEmpty(updatesNclineD.getReferenceDesignator())){
                                updatesNclineD.setReferenceDesignator(updatesNclineD.getReferenceDesignator().toUpperCase());
                            }
                            // Validate and populate required fields before saving
                            validateAndPopulateNcLineDRequiredFields(updatesNclineD, newNcsn, req.getParentNcLetter(), req.getParentLineNumber(), req.getBusinessUnit());
                            nonconformanceDAO.saveNcLineD(updatesNclineD);
                        }
                    }

					//create outboud record
                    doMrbUpdloadCreate(ncRecord);
                    agingService.saveAgingInfo("NC", ncRecord.getNcsn(), "-", ncRecord.getNcStatus(),
                            ncRecord.getNcWhoResp(), ncRecord.getNcDeptResp(), ncRecord.getNcRev(),
                            null, ((!req.isFromInterface() && userInfo != null && userInfo.getLoginId() != null) ? userInfo.getLoginId() : req.getLoginId()),
                            ((!req.isFromInterface() && userInfo != null && userInfo.getBusinessUnit() != null)? userInfo.getBusinessUnit() : req.getBusinessUnit()), req.getTransactionDate());

                } else if(req.isIsNcUpdating()) {
                    if(req.isIsPaCommentsUpdating()){
                        long mtsn = memoService.saveMemo("NC", request.getBusinessUnit(), req.getPaComments(), 0L);
                        ncRecord.setPhysAccountMtsn(mtsn);
                    }
                    //physical accountability checked in/out/released updating. setting exact server time.
                    if(req.getPaDateCheckedStatus() != null){
                        String checkedStatus = req.getPaDateCheckedStatus();
                        GBusinessUnit buSettings = businessUnitDAO.getGBusinessUnit(req.getBusinessUnit());
                        if(checkedStatus.compareTo("I") == 0){
                            if ("T".equals(buSettings.getClearDatesOnChkinoutModify())) {
                                ncRecord.setDateCheckedOut(null);
                                ncRecord.setCheckedOutBy(null);
                            }
                            ncRecord.setDateReleased(null);
                            ncRecord.setReleasedBy(null);
                        } else if(checkedStatus.compareTo("O") == 0) {
                            if ("T".equals(buSettings.getClearDatesOnChkinoutModify())) {
                                ncRecord.setDateCheckedIn(null);
                                ncRecord.setCheckedInBy(null);
                            }
                            ncRecord.setDateReleased(null);
                            ncRecord.setReleasedBy(null);
                        }
//                        else if(checkedStatus.compareTo("R") == 0) {
//                            ncRecord.setDateCheckedOut(null);
//                            ncRecord.setCheckedOutBy(null);
//                            ncRecord.setDateCheckedIn(null);
//                            ncRecord.setCheckedInBy(null);
//                        }
                    }

                    //NC Hold or Rel Status Updated
                    if(req.isIsNcHoldOrRelUpdating()){
                        NcHoldRel ncHoldRel = nonconformanceDAO.getHoldRelNc(req.getNcsn(), req.getBusinessUnit());
                        if(ncHoldRel != null){
                            if("T".equals(ncHoldRel.getIsOnHold())){
                                ncRecord.setNextEscDate(null);
                                ncRecord.setLastEscLoginid("");
                            }else{
                                //Set next escalation date
                                if(ncType.getEscNotifyNew() != null){
                                    ncRecord.setNextEscDate(nextDateInRange.calculateNextDate( currentDate, ncType.getEscNotifyNew(), req.getBusinessUnit()));
                                    ncRecord.setLastEscLoginid("");
                                } else {
                                    ncRecord.setNextEscDate(null);
                                    ncRecord.setLastEscLoginid("");
                                }
                            }
                        }
                    }

                    nonconformanceDAO.updateNonconformance(ncRecord);
                    ncSerialMasterBeforeUpdates = nonconformanceDAO.getNcSerialMasters(ncRecord.getNcsn(), ncRecord.getBusinessUnit());

                    saveNcSerialMaster(req.getSerialMaster(), ncRecord.getNcsn(), req.getBusinessUnit(), false);
                    if (!previousStatus.equals(ncRecord.getNcStatus()) || !previousResp.equals(ncRecord.getNcWhoResp())) {
                        agingService.saveAgingInfo("NC", ncRecord.getNcsn(), previousStatus, ncRecord.getNcStatus(),
                            ncRecord.getNcWhoResp(), ncRecord.getNcDeptResp(), ncRecord.getNcRev(),
                            null, req.isFromInterface() ? req.getLoginId() : userInfo.getLoginId(), ncRecord.getBusinessUnit(), req.getTransactionDate());
                    }

                }

                // rjw 5/24/18: WR-II-35481-0176.07 & 08
                String modLinkFrom = (!isNullorEmpty(ncRecord.getModLinkFrom())) ? ncRecord.getModLinkFrom() : "";
                String operationCode = (!isNullorEmpty(ncRecord.getOperationCode())) ? ncRecord.getOperationCode() : "";
                long stepOrder = (ncRecord.getStepOrder() != null) ? ncRecord.getStepOrder().longValue() : 0L;
                long stepOrderSub = (ncRecord.getStepOrderSub() != null) ? ncRecord.getStepOrderSub().longValue() : 0L;

                BigDecimal qtyNcr = BigDecimal.ZERO;
                if("T".equals(ncRecord.getNcSerials())) {
                    //NCR qty updates for Serialized NC
                    BigDecimal ncQtyToNcr = this.getNcrQtyToUpdate(req.getSerialMaster(), ncRecord, req.isIsNcCreating(), req.isIsNcUpdating(), ncSerialMasterBeforeUpdates);
                    qtyNcr = ncQtyToNcr;
                    if(wasNcNonserial != null && "F".equals(wasNcNonserial)) {
                        //When non serialized NC changed to serialized NC
                        qtyNcr = qtyNcr.subtract(previousNcQtyNc);
                    }
                } else {
                    //NCR qty updates for Nonserialized NC
                    BigDecimal ncQtyToNcr = ncRecord.getNcQtyNc();
                    qtyNcr = ncQtyToNcr.subtract(previousNcQtyNc);
                    qtyNcr = getNcrQtyForNonserialNC(ncRecord, operationCode, stepOrder, stepOrderSub, qtyNcr);
                }

                if (
                        (modLinkFrom.equals(EnumTypes.MODULE_NAME.SFE.toString()) || modLinkFrom.equals(EnumTypes.MODULE_NAME.SN.toString()) || modLinkFrom.equals(EnumTypes.MODULE_NAME.IP.toString())) &&
                                !qtyNcr.equals(BigDecimal.ZERO) && !isNullorEmpty(ncRecord.getWorkOrder()) && !("".equals(operationCode)) && stepOrder > 0 && stepOrderSub > 0 ) {
                    Date currentDBDate = currentDate;
                    inspectionUtilService.updateWOAndWOOperationStepRecordsForNC(
                        ncRecord.getWorkOrder(),
                        ncRecord.getBusinessUnit(),
                        operationCode,
                        stepOrder,
                        stepOrderSub,
                        null,
                        null,
                        qtyNcr,
                        req.isFromInterface() ? req.getLoginId() : userInfo.getLoginId(),
                        currentDBDate,
                        isFromInterface);
                }

                //Update GT record with NC
                if(modLinkFrom.equals(EnumTypes.MODULE_NAME.GT.toString())){
                    // Update the GT calibration record with NC information
                    if (ncRecord.getModLinkSn() != null && ncRecord.getModLinkSn() > 0) {
                        gageAndToolService.updateGtCalibrationWithNcInfo(ncRecord.getModLinkSn(),
                                 ncRecord.getNcsn(),
                                ncRecord.getBusinessUnit());
                        logger.info("Auto-updated GT Calibration record " + ncRecord.getModLinkSn() +
                                " with NC: " + ncRecord.getNcnumber() + " during NC creation");
                    } else {
                        logger.error("Cannot update GT calibration record: Invalid modLinkSn (GTSN) in NC record");
                    }
                }

                req.setNonconformance(ncRecord);

                if(req.isIsNcCreating()) {
                    //Lock custom element revisions
                    CustomElementGetRequestDTO customElementRequest = new CustomElementGetRequestDTO();
                    customElementRequest.setModuleFk(ncType.getNcTypePk());
                    customElementRequest.setModuleRev(ncType.getTypeRev());
                    customElementRequest.setModuleName("NC");
                    //Get all elements regardless of screen name
                    CustomElementGetResponseDTO customElementsForForOtherScreen = customDataCaptureService.getElementsByCustomRecord(customElementRequest);
                    if(!customElementsForForOtherScreen.getElements().isEmpty()) {
                        for(int i=0; i<customElementsForForOtherScreen.getElements().size(); i++){
                            GUiElementsRevisions elementRev = new GUiElementsRevisions("NC", ncRecord.getNcsn(), customElementsForForOtherScreen.getElements().get(i).getElementId(), customElementsForForOtherScreen.getElements().get(i).getGUiElementsPk(), customElementsForForOtherScreen.getElements().get(i).getRevision(), ncRecord.getBusinessUnit());
                            customElementDao.saveOrUpdateElementRevision(elementRev);
                        }
                    }
                }
            }
        }else{
            req.setMessage(PropertyUtil.getString("NC_TYPE_CAN_NOT_BE_LEFT_BLANK"));
            req.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }

        return req;
    }

    private void keepValidNullValuesOnNcUpdate(Nonconform request, Nonconform ncRecord){
        //These particular fields are intentionally cleared by user. Therefore, keeping it as null while updating NC.
        if(request.getNcLn() == null){
            ncRecord.setNcLn(null);
        }
        if(request.getReleaseNum() == null){
            ncRecord.setReleaseNum(null);
        }
        if(request.getNcSupplier() == null){
            ncRecord.setNcSupplier(null);
        }
        if(request.getNcPn() == null){
            ncRecord.setNcPn(null);
        }

    }

    private void saveFlowOverCustomElementData(List<NcCustomElementDataDTO> customElementData, NcTypeExtDTO ncType, long ncsn, String businessUnit, String whoModified, String moduleName) throws Exception {
         saveFlowOverCustomElementData( customElementData,  ncType,  ncsn,  businessUnit,  whoModified,  moduleName, null);
    }

    private void saveFlowOverCustomElementData(List<NcCustomElementDataDTO> customElementData, NcTypeExtDTO ncType, long ncsn, String businessUnit, String whoModified, String moduleName, Date transactionDate) throws Exception {
        // save custom elements
        CustomElementGetRequestDTO customElementRequest = new CustomElementGetRequestDTO();
        customElementRequest.setModuleFk(ncType.getNcTypePk());
        customElementRequest.setModuleRev(ncType.getTypeRev());
        customElementRequest.setModuleName("NC");
        customElementRequest.setModuleSn(ncsn);
        customElementRequest.setScreenName("ncIdentification");
        customElementRequest.setBusinessUnit(businessUnit);

        CustomElementGetResponseDTO customElementsForNcIdentification = customDataCaptureService.getElementsByCustomRecord(customElementRequest);
        List<NcCustomElementDataDTO> saveCustomElementsData = new ArrayList<>();

        if (customElementData != null && !customElementData.isEmpty() && customElementsForNcIdentification.getElements() != null && !customElementsForNcIdentification.getElements().isEmpty()) {
            for (int i = 0; i < customElementData.size(); i++) {
                for (int j = 0; j < customElementsForNcIdentification.getElements().size(); j++) {
                    if (customElementData.get(i).getElementId() == customElementsForNcIdentification.getElements().get(j).getElementId()) {
                        if (customElementData.get(i).getTextMtsn() != 0) {
                            String memoText = memoService.getMemoText(new MemoRequestDTO(moduleName, "A", customElementData.get(i).getTextMtsn() ), businessUnit).getText();
                            customElementData.get(i).setMemoText(memoText);
                            customElementData.get(i).setIsMemoTextChanged(true);
                        }
                        saveCustomElementsData.add(customElementData.get(i));
                    }
                }
            }
            customDataCaptureService.saveNcCustomElementData(saveCustomElementsData, whoModified, ncsn, null, 0, "ncIdentification", businessUnit, transactionDate);
        }
    }

    private BigDecimal getNcrQtyForNonserialNC(Nonconform ncRecord, String operationCode, long stepOrder, long stepOrderSub, BigDecimal qtyNcr) {
        GWorkOrders gWorkOrders = workOrderDAO.getGWorkOrder(ncRecord.getWorkOrder(), ncRecord.getBusinessUnit());
        if(gWorkOrders != null) {
            GWorkOrderOperationSteps gWorkOrderOperationSteps = workOrderDAO.getGWorkOrderOperationStep(gWorkOrders.getWorkOrder(),
                    operationCode, Long.toString(stepOrder),
                    Long.toString(stepOrderSub),
                    ncRecord.getBusinessUnit(), "");

            if(gWorkOrderOperationSteps != null) {
                BigDecimal operationStepsNcrQty = gWorkOrderOperationSteps.getQtyNcr() != null ? gWorkOrderOperationSteps.getQtyNcr() : BigDecimal.ZERO;
                BigDecimal orderQty = gWorkOrderOperationSteps.getStepQty() != null ? gWorkOrderOperationSteps.getStepQty() : BigDecimal.ZERO;
                if (operationStepsNcrQty.add(qtyNcr).compareTo(orderQty) > 0) {
                    qtyNcr = (orderQty).subtract(operationStepsNcrQty);
                }
            }
        }
        return qtyNcr;
    }

    private BigDecimal getScrapQtyToUpdate(Nonconform ncRecord, String operationCode, long stepOrder, long stepOrderSub, BigDecimal scrapQty) {
        GWorkOrders gWorkOrders = workOrderDAO.getGWorkOrder(ncRecord.getWorkOrder(), ncRecord.getBusinessUnit());
        if(gWorkOrders != null) {
            GWorkOrderOperationSteps gWorkOrderOperationSteps = workOrderDAO.getGWorkOrderOperationStep(gWorkOrders.getWorkOrder(),
                    operationCode, Long.toString(stepOrder),
                    Long.toString(stepOrderSub),
                    ncRecord.getBusinessUnit(), "");

            if(gWorkOrderOperationSteps != null) {
                BigDecimal operationStepsScrapQty = gWorkOrderOperationSteps.getQtyScrap() != null ? gWorkOrderOperationSteps.getQtyScrap() : BigDecimal.ZERO;
                BigDecimal orderQty = gWorkOrderOperationSteps.getStepQty() != null ? gWorkOrderOperationSteps.getStepQty() : BigDecimal.ZERO;
                if (operationStepsScrapQty.add(scrapQty).compareTo(orderQty) > 0) {
                    scrapQty = (orderQty).subtract(operationStepsScrapQty);
                }
            }
        }
        return scrapQty;
    }

    private void saveNcFailChainNcsn(Nonconform ncRecord, long newNcsn, long ncline, String ncletter) {
        //get parent document
        Nonconform parentNc = nonconformanceDAO.getNonconformance(ncRecord.getNcReferenceDoc(), ncRecord.getBusinessUnit());
        if (parentNc != null) {
            NclineD nclineD =nonconformanceDAO.getNclineD(parentNc.getNcsn(), parentNc.getBusinessUnit(), ncletter, ncline);
            if(nclineD != null) {
                nclineD.setChildDocNcsn(newNcsn);
                nonconformanceDAO.saveOrUpdate(nclineD);
            }
        }
    }

    private void saveNcFailChain(Nonconform ncRecord, boolean fromInterface) {
        //get parent document
        Nonconform parentNc = nonconformanceDAO.getNonconformance(ncRecord.getNcReferenceDoc(), ncRecord.getBusinessUnit());
        if (parentNc != null) {
            if(isNull(parentNc.getNcFailChainLvl())) {
                parentNc.setNcFailChainLvl(1L);
                ncRecord.setNcFailChainLvl(2L);
            } else {
                ncRecord.setNcFailChainLvl(parentNc.getNcFailChainLvl() + 1L);
            }
            if (isNullorEmpty(ncRecord.getNcFailChain())) {
                ZNextId nextId = nonconformanceDAO.getNext("NONCONFORM", ncRecord.getBusinessUnit(), "NC_FAIL_CHAIN");

                ncRecord.setNcFailChain(String.format("%07d", nextId.getNextId()));
                parentNc.setNcFailChain(ncRecord.getNcFailChain());
            }
            nonconformanceDAO.saveOrUpdate(parentNc);
        }
    }

    private BigDecimal getNcrQtyToUpdate(List<TraceableElementDTO> serialMaster, Nonconform ncRecord, boolean isCreating, boolean isUpdating, List<NcSerialMaster> ncSerialMasterBeforeSave) {
        Long ncrQtyToUpdate = 0L;
        if (serialMaster != null) {
            List<String> serials = serialMaster.stream().map(serialR -> serialR.getSerialNumber()).collect(Collectors.toList());
            if (isCreating && !isUpdating) {
                Long serialWithOpenNc = this.getSerialWithOpenNc(serials, ncRecord);
                Long serialWithoutOpenNc = serials.size() - serialWithOpenNc;
                ncrQtyToUpdate = ncrQtyToUpdate + serialWithoutOpenNc;
            }

            //Handle Adding on NC update
            List<String> addedSerials = new ArrayList<>();
            if (!serialMaster.isEmpty() && !isCreating && isUpdating) {
                for (TraceableElementDTO element : serialMaster) {
                    if (!isNull(element.getSerialNumber()) || !isNull(element.getDateCode()) || !isNull(element.getHeatCode()) || !isNull(element.getLotCode())) {
                        boolean isNew = false;
                        NcSerialMaster serialRecord = nonconformanceDAO.getNcSerialMaster(element.getTransactSn(), element.getBusinessUnit());
                        if (isNull(serialRecord) || element.getTransactSn() == 0) {
                            isNew = true;
                        }
                        if (isNew) {
                            addedSerials.add(element.getSerialNumber());
                        }
                    }
                }
                Long addedSerialWithOpenNc = this.getSerialWithOpenNc(addedSerials, ncRecord);
                Long addedSerialWithoutOpenNc = addedSerials.size() - addedSerialWithOpenNc;
                if (addedSerialWithoutOpenNc != 0) {
                    ncrQtyToUpdate = ncrQtyToUpdate + addedSerialWithoutOpenNc;
                }
            }

            //Handle deleting serial on NC update
            List<String> deletedSerials = new ArrayList<>();
            if (!isCreating && isUpdating) {
                boolean serialIsExits = false;

                for (NcSerialMaster ncSerialMaster : ncSerialMasterBeforeSave) {
                    if (serialMaster != null && !serialMaster.isEmpty()) {
                        for (int i = 0; i < serialMaster.size(); i++) {
                            if (serialMaster.get(i).getTransactSn() == ncSerialMaster.getNcTransactSn() || addedSerials.contains(ncSerialMaster.getSn())) {
                                serialIsExits = true;
                                break;
                            } else {
                                serialIsExits = false;
                            }
                        }
                        if (!serialIsExits) {
                            deletedSerials.add(ncSerialMaster.getSn());
                        }
                    } else {
                        //All serials have been deleted
                        deletedSerials.add(ncSerialMaster.getSn());
                    }
                }
                Long deletedSerialWithOpenNc = this.getSerialWithOpenNc(deletedSerials, ncRecord);
                Long deletedSerialWithoutOpenNc = deletedSerials.size() - deletedSerialWithOpenNc;
                if (deletedSerialWithoutOpenNc != 0) {
                    ncrQtyToUpdate = ncrQtyToUpdate - deletedSerialWithoutOpenNc;
                }
            }
        }
        return new BigDecimal(ncrQtyToUpdate);
    }

    private Long getSerialWithOpenNc(List<String> serials, Nonconform ncRecord) {
        //Get NC_SERIAL_MASTER rows for serial
        Long serialWithOpenNc = Long.valueOf(0);
        if(!serials.isEmpty()) {
            List<String> serialForQuery = new ArrayList<>();
            List<NcSerialMaster> serialMarsterRecords = new ArrayList<>();
            for (String serial : serials) {
                serialForQuery.add(serial);
                // Query cannot handle more than 1000 parameters
                if (serialForQuery.size() == 900) {
                    List<NcSerialMaster> res = nonconformanceDAO.getNcPerSerials(serialForQuery, ncRecord.getBusinessUnit());
                    if (res != null) {
                        serialMarsterRecords.addAll(res);
                    }
                    serialForQuery.clear();
                }
            }
            if (!serialForQuery.isEmpty()) {
                List<NcSerialMaster> res = nonconformanceDAO.getNcPerSerials(serialForQuery, ncRecord.getBusinessUnit());
                if (res != null) {
                    serialMarsterRecords.addAll(res);
                }
            }
            //Get NCs by serial
            Map<String, List<Long>> ncsBySerial = new HashMap<>();
            for(int i = 0 ; i<serialMarsterRecords.size(); i++) {
                if(!serialMarsterRecords.get(i).getNcsn().equals(ncRecord.getNcsn()) ) {    //Ignor the current NC
                    String sn = serialMarsterRecords.get(i).getSn();
                    if(ncsBySerial.get(sn) == null) {
                        List newNcList = new ArrayList<>();
                        newNcList.add(serialMarsterRecords.get(i).getNcsn());
                        ncsBySerial.put(sn, newNcList);
                    } else {
                        List ncs = ncsBySerial.get(sn);
                        ncs.add(serialMarsterRecords.get(i).getNcsn());
                        ncsBySerial.put(sn, ncs);
                    }
                }
            }

            Set<Long> allNcsSet = new HashSet<>();
            for(Map.Entry<String, List<Long>> entry : ncsBySerial.entrySet()) {
                allNcsSet.addAll(entry.getValue());
            }
            List<Long> allNcsList = new ArrayList<>(allNcsSet);

            List<Nonconform> ncRecordObjects = new ArrayList<>();
            if(!allNcsSet.isEmpty()) {
                ncRecordObjects = nonconformanceDAO.getNonconformList(allNcsList, ncRecord.getBusinessUnit());
            }
            for(Iterator<Nonconform> iterator = ncRecordObjects.iterator(); iterator.hasNext(); ){
                Nonconform nc = iterator.next();
                if(isNullorEmpty(nc.getOperationCode()) ||
                        nc.getStepOrder() == null ||
                        nc.getStepOrderSub() == null ||
                        !nc.getOperationCode().equals(ncRecord.getOperationCode()) ||
                        !nc.getStepOrder().equals(ncRecord.getStepOrder()) ||
                        !nc.getStepOrderSub().equals(ncRecord.getStepOrderSub())){  //Worry about only current opreation step record, ignore all other NCs
                    iterator.remove();
                }
            }
            if(!ncRecordObjects.isEmpty()) {
                Map<Long, Boolean> openNcByNcsn = new HashMap<>();
                for(int i =0; i < ncRecordObjects.size(); i++) {
                    boolean isOpenNc = !ncRecordObjects.get(i).getNcStatus().equals("CLS") && !ncRecordObjects.get(i).getNcStatus().equals("VD");
                    if(openNcByNcsn.get(ncRecordObjects.get(i).getNcsn()) == null) {
                        openNcByNcsn.put(ncRecordObjects.get(i).getNcsn(), isOpenNc);
                    }
                }
                //For each NCs check the status
                Map<String, Boolean> serialByOpenNcs = new HashMap<>();
                for(Map.Entry<String, List<Long>> entry : ncsBySerial.entrySet()) {
                    if(serialByOpenNcs.get(entry.getKey()) == null) {
                        serialByOpenNcs.put(entry.getKey(), Boolean.FALSE);
                    }
                    boolean hasOpenNc = false;
                    for (int i =0; i < entry.getValue().size(); i++) {
                        if(openNcByNcsn.get(entry.getValue().get(i)) != null && openNcByNcsn.get(entry.getValue().get(i))) {
                            hasOpenNc = true;
                            break;
                        }
                    }
                    if(hasOpenNc) {
                        serialByOpenNcs.put(entry.getKey(), Boolean.TRUE);
                    } else {
                        serialByOpenNcs.put(entry.getKey(), Boolean.FALSE);
                    }
                }
                //If status closed then consider incrementing NCR
                //Else don't increment NCR
                for(Map.Entry<String, Boolean> entry : serialByOpenNcs.entrySet()) {
                    if(entry.getValue()) {
                        serialWithOpenNc++;
                    }
                }
       	    }
        }
        return serialWithOpenNc;
    }



    public NcHoldOrReleaseRequestDTO holdOrReleaseNc(NcHoldOrReleaseRequestDTO req) throws InvocationTargetException, SQLException, Exception{
        NcHoldRel request = req.getNcHoldRel();
        //save Nc Hold Or Rel data
        nonconformanceDAO.saveUpdateNcHoldRel(request);
        return req;
    }

    public NcReverseResponseDTO reverseNc(NcReverseRequestDTO req) throws Exception {
        return reverseNc(req, null);
    }

    public NcReverseResponseDTO reverseNc(NcReverseRequestDTO req, Session session) throws Exception {
        NcReverseResponseDTO response = new NcReverseResponseDTO();
        String newNcStatus = req.getNewNcStatus();
        String businessUnit = req.getBusinessUnit();
        List<String> businessUnitList = businessUnitService.getChildParentBusinessUnitList(req.getBusinessUnit());
        Nonconform fetched = nonconformanceDAO.getNonconformance(req.getNcsn(), businessUnit);
        if(fetched == null) {
            response.setMessage("NONCONFORMANCE_NOT_FOUND");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            return response;
        }

        NcTypeHistDTO ncType = ncTypeDAO.getNcTypeHistForBu(fetched.getNcType(), fetched.getNcTypeRev(), businessUnit);

        String previousStatus = fetched.getNcStatus();
        String newNcRev = StringHelper.IncRevLetter(fetched.getNcRev());
        fetched.setNcStatus(newNcStatus);
        fetched.setNcRev(newNcRev);
        BigDecimal partExtendedCost = BigDecimal.ZERO;
        if (fetched.getNcPnCost() != null && fetched.getNcQtyNc() != null) {
            partExtendedCost = fetched.getNcPnCost().multiply(fetched.getNcQtyNc());
        }
        fetched.setPartExtendedCost(partExtendedCost);
        String whoResp = null;



        if(req.getNewNcStatus().equals("WA")) {

            NcProcessToNextStatusRequestDTO ncReverse = new NcProcessToNextStatusRequestDTO();
            ncReverse.setNcsn(req.getNcsn());
            ncReverse.setBusinessUnit(req.getBusinessUnit());
            ncReverse.setNcWhoResp(req.getNcWhoResp());
            ncReverse.setGroupId(req.getGroupId());
            ncReverse.setIsCreateApprovalGroup(req.isIsCreateApprovalGroup());
            ncReverse.setLoginId(userInfo.getLoginId());
            ncReverse.setLocateCode(req.getLocateCode());
            ncReverse.setIsInternalUser(req.getIsInternalUser());

            getNcApprovalWhileReversingToWA(fetched, response, ncReverse, businessUnitList);
            if(response.getCreateApprovalGroup() != null &&  response.getCreateApprovalGroup()) {
                return response;
            }
        }

        switch(req.getNewNcStatus()) {
            case "SPR":
                whoResp = getConditionalAssignTo(fetched, ncType.getAutoAssignAuthorSpr(),
                            ncType.getAutoAssignBuyerSpr(), ncType.getAutoAssignPlannerSpr(),
                            ncType.getDfltSupvr());
                break;
            case "WCA":
                whoResp = getConditionalAssignTo(fetched, ncType.getAutoAssignAuthorWca(),
                            ncType.getAutoAssignBuyerWca(), ncType.getAutoAssignPlannerWca(),
                            ncType.getDfltApprGrpWca());
                break;
            case "WPD":
                whoResp = getConditionalAssignTo(fetched, ncType.getAutoAssignAuthorWpd(),
                            ncType.getAutoAssignBuyerWpd(), ncType.getAutoAssignPlannerWpd(),
                            ncType.getDfltApprGrpWpd());
                break;
            case "WD":
                whoResp = getConditionalAssignTo(fetched, ncType.getAutoAssignAuthorWd(),
                            ncType.getAutoAssignBuyerWd(), ncType.getAutoAssignPlannerWd(),
                            ncType.getDfltApprGrpWd());
                break;
            case "WA":
                whoResp = getConditionalAssignTo(fetched, ncType.getAutoAssignAuthorWd(),
                            ncType.getAutoAssignBuyerWd(), ncType.getAutoAssignPlannerWd(),
                            "");
            case "WCL":
                if("T".equals(ncType.getAutoAssignTaskplanWcl())){
                    whoResp = getNextTaskPlanAssignTo(fetched, businessUnitList);
                }

                if (isNullorEmpty(whoResp)) {
                    whoResp = getConditionalAssignTo(fetched, ncType.getAutoAssignAuthorWcl(),
                            ncType.getAutoAssignBuyerWcl(), ncType.getAutoAssignPlannerWcl(),
                            ncType.getDfltApprGrpWcl());
                }
                break;
            default:
                whoResp = userInfo.getLoginId();
                break;
        }
        if(!whoResp.equals(whoResp.toLowerCase()) && isNullorEmpty(req.getForceReassignTo())) {
            ApprovalGroupResponseDTO approvalReassignResp = getApprovalGroupData(new ApprovalGroupRequestDTO(whoResp, "NC", businessUnit));
            if(!isNullorEmpty(approvalReassignResp.getMessage())) {
                response.setMessage(approvalReassignResp.getMessage());
                return response;
            } else if(approvalReassignResp.getLoginIdList() != null && approvalReassignResp.getLoginIdList().size() > 1) {
                response.setLoginIdList(approvalReassignResp.getLoginIdList());
                return response;
            } else if(approvalReassignResp.getLoginIdList() != null && approvalReassignResp.getLoginIdList().size() == 1) {
                whoResp = approvalReassignResp.getLoginIdList().get(0).getLoginid();
            }
        } else if (!isNullorEmpty(req.getForceReassignTo())) {
            whoResp = req.getForceReassignTo();
        }
        if(isNullorEmpty(whoResp) || whoResp.trim().length() == 0) {
            whoResp = userInfo.getLoginId();
        }
        if(!isNullorEmpty(req.getNcWhoResp())) {
            whoResp = req.getNcWhoResp();
            if ((isNullorEmpty(fetched.getNcWhoResp()) || !fetched.getNcWhoResp().equals(whoResp)) &&
                    req.isMassReversing()) {
                String comments = req.getComments().concat("<br>");
                comments = comments.concat(PropertyUtil.getString("REASSIGNED_VIA_MASS_REVERSE"));
                req.setComments(comments);
            }
        }
        if(!"WA".equals(req.getNewNcStatus()) || !isNullorEmpty(req.getNcWhoResp())) {
            fetched.setNcWhoResp(whoResp);
        }

        fetched.setNcDeptResp(userDAO.getDeptForUser(businessUnit, whoResp));
        if("WCL".equals(newNcStatus) || "WA".equals(newNcStatus) || "WD".equals(newNcStatus) || "WCA".equals(newNcStatus) || "NEW".equals(newNcStatus)) {
            fetched.setNcDateCls(null);
        }
        if( "WA".equals(newNcStatus) || "WD".equals(newNcStatus) || ("WCA".equals(newNcStatus) && !"T".equals(ncType.getMoveCcaToCls())) || "NEW".equals(newNcStatus)) {
            fetched.setNcDateAppr(null);
        }
        if("WD".equals(newNcStatus) || ("WCA".equals(newNcStatus) && !"T".equals(ncType.getMoveCcaToCls())) || "NEW".equals(newNcStatus)) {
            fetched.setNcDateDis(null);
        }
        if("WCA".equals(newNcStatus) || "NEW".equals(newNcStatus)) {
            fetched.setNcDateCca(null);
        }
        if(("WCA".equals(newNcStatus) && !"T".equals(ncType.getMoveCcaToCls())) || "NEW".equals(newNcStatus)) {
            fetched.setNcDatePre(null);
        }

        //mwi 6/6/2016 #31965 - updateRelation the NC Escalation data
        setNCEscalationInfo(null, ncType, fetched);

        // Update NC Workflow
        if (req.isClearNcWorkflow()) {
            fetched.setReworkOperationCode(null);
            fetched.setReworkStepOrder(null);
            fetched.setReworkStepOrderSub(null);
            fetched.setHoldOperationCode(req.getOperationCode());
            fetched.setHoldStepOrder(req.getStepOrder());
            fetched.setHoldStepOrderSub(req.getStepOrderSub());
        }

        if (!isNull(session)) {
            nonconformanceDAO.writeNonconformance(session, fetched, false);
        } else {
            nonconformanceDAO.updateNonconformance(fetched);
        }
        //mwi 6/6/2016 #31965 - write out the G_HOST_TRANS records
        doMrbUploadHold(fetched);
        //mwi 6/6/2016 #31965 - updateRelation the NC Aging data
        agingService.saveAgingInfo("NC", fetched.getNcsn(), previousStatus, fetched.getNcStatus(),
                                fetched.getNcWhoResp(), fetched.getNcDeptResp(), fetched.getNcRev(),
                                req.getComments(), userInfo.getLoginId(), fetched.getBusinessUnit());
        GBusinessUnit gBusinessUnit = businessUnitDAO.getGBusinessUnit(fetched.getBusinessUnit());
        if((ncType.getUseEmailForNc() == null || ncType.getUseEmailForNc().isEmpty()) && gBusinessUnit != null) {
            ncType.setUseEmailForNc(gBusinessUnit.getUseEmailForNc());
        }
        if ( "T".equals(ncType.getUseEmailForNc()) ) {
            notificationTemplateService.writeEmailRecordForNc(fetched, "", req.getComments(), false, "", "", true, false, false, null, null);
//        createNcEmail(fetched, req.getComments(), previousStatus, "REVERSE", "");
        }

        return response;
    }

    public void getNcApprovalWhileReversingToWA(Nonconform nonconformObj, NcReverseResponseDTO response, NcProcessToNextStatusRequestDTO req, List<String>businessUnitList) throws Exception {

        NcProcessToNextStatusResponseDTO ncReverseToNextStatus = new NcProcessToNextStatusResponseDTO();
        NcTypeHistDTO ncTypeHistObj = ncTypeDAO.getNcTypeHistRecord(nonconformObj.getNcType(), nonconformObj.getNcTypeRev().longValue(), businessUnitList);
        AcIdsBum acIdsBumObj = businessUnitDAO.getAcIdsBum(req.getLoginId(), req.getBusinessUnit());
        List<GCauseCodes> ncCauseCodes = gCauseCodesDAO.getCauseCodesForNc(businessUnitList, ncTypeHistObj.getTypeCode(), ncTypeHistObj.getUseCcToTypeRel());

        ncReverseToNextStatus = checkForApprovalGrp(nonconformObj, acIdsBumObj, ncReverseToNextStatus, ncTypeHistObj, req, true);
        if (validateTaskPlan(nonconformObj, ncTypeHistObj, ncReverseToNextStatus, req) && (ncReverseToNextStatus.getApprovalGroups() != null || req.isIsCreateApprovalGroup() ||
                (!isNullorEmpty(req.getNcWhoResp()) && !isNullorEmpty(req.getApprGroup())) ||
                ncReverseToNextStatus.getConditionalGroupReqsMet())) {
             processNcToWA(nonconformObj, acIdsBumObj, ncReverseToNextStatus, ncTypeHistObj, ncReverseToNextStatus.getApprovalGroups(), req, ncCauseCodes, false);
        }

        response.setConditionalGroupReqsMet(ncReverseToNextStatus.getConditionalGroupReqsMet());
        response.setCreateApprovalGroup(ncReverseToNextStatus.getIsCreateApprovalGroup());
        response.setApprovalGroups(ncReverseToNextStatus.getApprovalGroups());


    }

     public void createNcFromAnyModule(NcCreateAndUpdateRequestDTO req ,Nonconform ncRecord) throws Exception{

            NclineListDTO nclineReqDTO = new NclineListDTO();
            nclineReqDTO.setBusinessUnit(req.getBusinessUnit());
            nclineReqDTO.setNcLineList(req.getNcLineList());
            nclineReqDTO.setNcsn(ncRecord.getNcsn());
            nclineReqDTO.setLoginId(req.getLoginId());
            nclineReqDTO.setFromInterface(req.isFromInterface());
            saveDiscrepancyForNc(nclineReqDTO);
            List<NcSerialMaster> ncSerialMasterList = nonconformanceDAO.getNcSerialMasters(ncRecord.getNcsn(), req.getBusinessUnit());
            if(ncSerialMasterList.size() > 0 && !isNull(req.getSerialCreate())) {
                NcSerialCreateListDTO ncSerialCreateListDTOReq = new NcSerialCreateListDTO();
                List ncCreateList = new ArrayList();
                for(NcCreateRequestDTO tempObj: req.getSerialCreate()){
                    NcSerialCreateDTO ncSerialCreateReq = new NcSerialCreateDTO();
                    ncSerialCreateReq.setNcsn(ncRecord.getNcsn());
                    ncSerialCreateReq.setNcLetter(tempObj.getNcLetter());
                    ncSerialCreateReq.setBusinessUnit(tempObj.getBusinessUnit());
                    for (NcSerialMaster master : ncSerialMasterList) {
                            if(tempObj.getSerialNumber().equals(master.getSn())){
                            ncSerialCreateReq.setNcTransactSn(master.getNcTransactSn());
                        }
                    }
                    ncSerialCreateReq.setQuantity(BigDecimal.ONE);
                    ncCreateList.add(ncSerialCreateReq);
                }
                    ncSerialCreateListDTOReq.setNcSerailCreateList(ncCreateList);
                    saveNcSerialCreatePerLetterPerTracebility(ncSerialCreateListDTOReq);
                //Update IP serials and criteria (ip_result) for the new Nonconformance.
                //Can this be forked into another thread or some kind of async call?  Don't need to wait for this to finish.
            }
            if(req.isCreateFromSi()){
                updateSiForNewNc(ncRecord, req);
            }

    }

    public void updateSiForNewNc(Nonconform ncRecord, NcCreateAndUpdateRequestDTO siData) throws Exception {
        //Update RI Serials with NCSN  (ri_transact)
        //Update RI Criteria with NCSN  (ri_Src_result)
        for (TraceableElementDTO row: siData.getSerialMaster()) {
            if(!isNull(row.getSerialNumber())){
                RiTransact riTransact = transactionDAO.getRiTransactbySerial(siData.getBusinessUnit(), row.getSerialNumber(), row.getReceiverNum());
                riTransact.setRiNcsn(ncRecord.getNcsn());
                riTransact.setRevision(riTransact.getRevision()+1);
                transactionDAO.saveSiTransact(riTransact);
            }
        }
        for (DefectDTO row: siData.getDefects()) {
            RiSrcResult riSrcResult = receivingDAO.getRiSrcResult(siData.getBusinessUnit(), row.getModLinkSn(), row.getCritCode(), row.getCritSN(), row.getCritType());
            riSrcResult.setChildNcsn(ncRecord.getNcsn());
            receivingDAO.saveRiSrcResult(riSrcResult);
        }
    }

    private void initializeOrUpdateNc(NcCreateAndUpdateRequestDTO request, Nonconform ncRecord, NcTypeExtDTO ncType) throws SQLException {
        Nonconform req = request.getNonconformance();
        if(request.isIsNcCreating()){
            ncRecord.setNcStatus("NEW");
            ncRecord.setNcSerials(booleanToSimpleString(request.isIsSerialized()));
            ncRecord.setNcDateCreat(dateUtils.getCurrentUTCDate());
            ncRecord.setRevision(0);
            BigDecimal cost = !isNull(req.getPartExtendedCost()) ? req.getPartExtendedCost() : BigDecimal.valueOf(0);
            ncRecord.setPartExtendedCost(cost);
            ncRecord.setNcLotControlled(booleanToSimpleString(request.isIsLotControlled()));
            ncRecord.setNcTypeRev(ncType.getTypeRev());

            //Set next escalation date
            if(ncType.getEscNotifyNew() != null && ncType.getEscNotifyNew() > 0){
                ncRecord.setNextEscDate(nextDateInRange.calculateNextDate(dateUtils.getCurrentUTCDate(), ncType.getEscNotifyNew(), req.getBusinessUnit()));
                ncRecord.setLastEscLoginid("");
            } else {
                ncRecord.setNextEscDate(null);
                ncRecord.setLastEscLoginid("");
            }
            //Default Values
            ncRecord.setNcRev("A");
            ncRecord.setEditSerials("T");
            ncRecord.setModLinkBroken("F");
            ncRecord.setPopupComplete("T".equals(req.getPopupComplete()) ? "T" : "F");
            ncRecord.setAttachGrpAppr(0);
            ncRecord.setIsIdentPopupRevised("F");
            ncRecord.setIsApprovalAttachmentRevised("F");
            ncRecord.setIsKeyDataModified("F");
            ncRecord.setTaskPlanComplete("F");
            ncRecord.setAssocWorkOrderAdded("F");
            ncRecord.setAssocReceiverAdded("F");
            ncRecord.setNcInspector(request.getLoginId());
            ncRecord.setNcWhoResp(request.getLoginId());
            ncRecord.setTypeSrClass(ncType.getTypeSrClass());
            ncRecord.setCheckedStatus("o");
            ncRecord.setIsApprovalTextRevised("F");
            ncRecord.setRevision(ncRecord.getRevision() + 1);
            ncRecord.setNcProject(request.getNonconformance().getNcProject());
            ncRecord.setNcCommodity(request.getNonconformance().getNcCommodity());
            ncRecord.setNcContract(request.getNonconformance().getNcContract());
            ncRecord.setStepOrder(request.getNonconformance().getStepOrder());
            ncRecord.setStepOrderSub(request.getNonconformance().getStepOrderSub());
            ncRecord.setMslLevel(request.getNonconformance().getMslLevel());
            ncRecord.setOperationCode(request.getNonconformance().getOperationCode());
            if("T".equals(ncType.getEnableNcHold())) {
                ncRecord.setHoldOperationCode(ncRecord.getOperationCode());
                ncRecord.setHoldStepOrder(ncRecord.getStepOrder());
                ncRecord.setHoldStepOrderSub(ncRecord.getStepOrderSub());
            }
        }
            //TODO Set ca date required (due date) based on default response days parameter of CA Type.// need to discuss more about the parameter for the workdays count....
            ncRecord.setWhoModified(request.getLoginId());
            ncRecord.setDateModified(dateUtils.getCurrentUTCDate());
            if(!request.isFromInterface()) {
                ncRecord.setNcDeptResp(userInfo.getDeptResp());
            }
            ncRecord.setNcSerials(booleanToSimpleString(request.isIsSerialized()));
            ncRecord.setNcLotControlled(booleanToSimpleString(request.isIsLotControlled()));
    }

    public CheckModifyDTO checkModifyNcline(NcLetterRequestDTO req) throws SQLException {
        CheckModifyDTO response = new CheckModifyDTO();
        boolean found = false;
        NclineC nclineCaCo = nonconformanceDAO.getNclineCaCo(req.getNcsn(), req.getBusinessUnit(), req.getNcLetter());
        if(nclineCaCo != null && (nclineCaCo.getIsLetterDeleted() == null || "F".equals(nclineCaCo.getIsLetterDeleted()))) {
            found = true;
        } else {
            List<NclineD> nclinesD = nonconformanceDAO.getNclinesD(req.getNcsn(), req.getBusinessUnit());
            for(NclineD nclineD : nclinesD) {
                if(nclineD.getNcLetter().equals(req.getNcLetter())
                        && (nclineD.getIsLetterDeleted() == null || "F".equals(nclineD.getIsLetterDeleted()))) {
                    found = true;
                    break;
                }
            }
            if(!found) {
                List<NclineCls> nclinesCls = nonconformanceDAO.getNclinesCls(req.getNcsn(), req.getBusinessUnit());
                for(NclineCls nclineCls : nclinesCls) {
                    if(nclineCls.getNcLetter().equals(req.getNcLetter())
                            && (nclineCls.getIsLetterDeleted() == null || "F".equals(nclineCls.getIsLetterDeleted()))) {
                        found = true;
                        break;
                    }
                }
            }
        }
        response.setModifiable(!found);
        return response;
    }

    public CheckModifyDTO checkModifyNclineOnlyC(NcLetterRequestDTO req) throws SQLException {
        CheckModifyDTO response = new CheckModifyDTO();
        boolean found = false;
        NclineC nclineCaCo = nonconformanceDAO.getNclineCaCo(req.getNcsn(), req.getBusinessUnit(), req.getNcLetter());
        if(nclineCaCo != null && (nclineCaCo.getIsLetterDeleted() == null || "F".equals(nclineCaCo.getIsLetterDeleted()))) {
            found = true;
        }
        response.setModifiable(!found);
        return response;
    }

    public CheckModifyDTO checkModifyNclineC(NcLetterRequestDTO req) throws SQLException {
        CheckModifyDTO response = new CheckModifyDTO();
        boolean found = false;
        List<NclineD> nclinesD = nonconformanceDAO.getNclinesD(req.getNcsn(), req.getBusinessUnit());
        for (NclineD nclineD : nclinesD) {
            if(nclineD.getNcLetter().equals(req.getNcLetter())
                    && (nclineD.getIsLetterDeleted() == null || "F".equals(nclineD.getIsLetterDeleted()))) {
                found = true;
                break;
            }
        }
        if (!found) {
            List<NclineCls> nclinesCls = nonconformanceDAO.getNclinesCls(req.getNcsn(), req.getBusinessUnit());
            for (NclineCls nclineCls : nclinesCls) {
                if(nclineCls.getNcLetter().equals(req.getNcLetter())
                        && (nclineCls.getIsLetterDeleted() == null || "F".equals(nclineCls.getIsLetterDeleted()))) {
                    found = true;
                    break;
                }
            }
        }
        response.setModifiable(!found);
        return response;
    }

    public CheckModifyDTO checkModifyNclineD(NcLetterAndLineRequestDTO req) throws SQLException {
        CheckModifyDTO response = new CheckModifyDTO();
        boolean found = false;
        boolean allowDelete = true;
        List <NcSerialCls> ncSerialCls = nonconformanceDAO.getNcSerialClsListByLetterLine(req.getNcsn(), req.getNcLetter(), req.getLineNumber(), req.getBusinessUnit());
        if (ncSerialCls.size()>0) {
            allowDelete = false;
        }
        List<NclineCls> nclinesCls = nonconformanceDAO.getNclinesCls(req.getNcsn(), req.getBusinessUnit());
        for (NclineCls nclineCls : nclinesCls) {
            if(nclineCls.getNcLetter().equals(req.getNcLetter())
                    && nclineCls.getLineNumber() == req.getLineNumber()
                    && (nclineCls.getIsLetterDeleted() == null || "F".equals(nclineCls.getIsLetterDeleted()))) {
                found = true;
                break;
            }
        }
        response.setModifiable(!found);
        response.setAllowDelete(allowDelete);
        return response;
    }

    public NonconformanceDTO getNcRecord(NonconformanceGetRequestDTO aRequest) throws Exception {
        NonconformanceDTO ncResponse = new NonconformanceDTO();
        List<String> businessUnits = businessUnitService.getChildParentBusinessUnitList(aRequest.getBusinessUnit());
        GBusinessUnit bu = businessUnitDAO.getGBusinessUnit(aRequest.getBusinessUnit());

        Nonconform nonconformance = null;
        if (aRequest.getncnumber() != null) {
            nonconformance = nonconformanceDAO.getNonconformance(aRequest.getncnumber(), aRequest.getBusinessUnit());
        } else if (aRequest.getNcsn() > 0) {
            nonconformance = nonconformanceDAO.getNonconformanceNative(aRequest.getNcsn(), aRequest.getBusinessUnit(), userInfo.getLoginId());
        }
        if (nonconformance != null) {
            BeanUtils.copyProperties(nonconformance, ncResponse, getNullPropertyNames(nonconformance));

            aRequest.setNcType(nonconformance.getNcType());
            aRequest.setNcTypeRev(nonconformance.getNcTypeRev());

            List<Ncline> nclines = nonconformanceDAO.getNclines(ncResponse.getNcsn(), ncResponse.getBusinessUnit());
            List<NclineC> nclinesCaCo = nonconformanceDAO.getNclinesCaCo(ncResponse.getNcsn(), ncResponse.getBusinessUnit());
            List<NclineD> nclinesD = nonconformanceDAO.getNclinesD(ncResponse.getNcsn(), ncResponse.getBusinessUnit());
            List<NcLineDDTO> viewLetterList = nonconformanceDAO.getNclinesViewLetterList(ncResponse.getNcsn(), ncResponse.getBusinessUnit(), businessUnits);
            nclinesD.forEach((ncLineD) -> {
                ncLineD.setLetterAndLine(ncLineD.getNcLetter() + String.valueOf(ncLineD.getLineNumber()));
            });
            List<NclineCls> nclinesCls = nonconformanceDAO.getNclinesCls(ncResponse.getNcsn(), ncResponse.getBusinessUnit());
            if (nclinesD != null && nclinesCls != null && !nclinesCls.isEmpty() && !nclinesD.isEmpty() && (nclinesCls.size() == nclinesD.size())) {
                for (int i = 0; i < nclinesD.size(); i++) {
                    nclinesCls.get(i).setLineQty(nclinesD.get(i).getLineQty());
                }
            }
            nclinesCls.forEach((ncLineCls) -> {
                ncLineCls.setLetterAndLine(ncLineCls.getNcLetter() + String.valueOf(ncLineCls.getLineNumber()));
            });
    //        List<TraceableElementDTO> traceableElements = getTraceableElements(ncResponse.getNcsn(), ncResponse.getBusinessUnit());
    //        List<NcSerialCreateDTO> serialCreates = getSerialCreates(ncResponse.getNcsn(), ncResponse.getBusinessUnit());
    //
    //        syncSerials(nclines, traceableElements, serialCreates);

            ncResponse.setNclines(nclines);
            ncResponse.setNclinesCaCo(nclinesCaCo);
            ncResponse.setNclinesD(nclinesD);
            ncResponse.setViewLetterList(viewLetterList);
            ncResponse.setNclinesCls(nclinesCls);
    //        ncResponse.setSerialMaster(traceableElements);
    //        ncResponse.setSerialCreate(serialCreates);

            // BEGIN COPIED
            List<NcLineDTO> nclineDTOs = getNclineDTOs(ncResponse.getNcsn(), ncResponse.getBusinessUnit());
            List<TraceableElementDTO> traceableElements = getTraceableElements(ncResponse.getNcsn(), ncResponse.getBusinessUnit());
            List<NcSerialCreateDTO> serialCreates = getSerialCreates(ncResponse.getNcsn(), ncResponse.getBusinessUnit());
            traceableElements.forEach(element -> element.setSerialNumberTraceable(!isNullorEmpty(element.getSerialNumber())));
            syncSerials(nclineDTOs, traceableElements, serialCreates);

            ncResponse.setNcline(nclineDTOs);
            ncResponse.setSerialMaster(traceableElements);
            ncResponse.setSerialCreate(serialCreates);

            // END COPIED
            ncResponse.setLoginId(aRequest.getLoginId());
            ncResponse.setSeralized(("T").equals(nonconformance.getNcSerials()));
            ncResponse.setLotControlled(("T").equals(nonconformance.getNcLotControlled()));
        }
        ncResponse.setLoginId(aRequest.getLoginId());
        ncResponse.setBusinessUnit(aRequest.getBusinessUnit());

        NcTypeExtDTO ncType = setupNcType(aRequest.getNcType(), (
                (aRequest.getNcTypeRev() != null) ? aRequest.getNcTypeRev() : 0L), aRequest.getBusinessUnit());
        ncResponse.setNcTypeObject(ncType);
        ncResponse.setNcType(ncType.getTypeCode());
        ncResponse.setNcTypeRev(ncType.getTypeRev());

        setupNcPwadmin(ncResponse);
        List<GDefectCodes> ncDefectCodes = null;

        List<GProcessCodes> ncProcessCodes = gProcessCodesDAO.getProcessCodesForNc(businessUnits);
        List<GCauseCodes> ncCauseCodes = gCauseCodesDAO.getCauseCodesForNc(businessUnits, ncType.getTypeCode(), ncType.getUseCcToTypeRel());
        if("T".equals(ncType.getUseDefToTypRel())){
            ncDefectCodes = defectCodesDAO.getDefectCodesForNc(businessUnits, ncType.getTypeCode(), "T");
        } else if( !"T".equals(ncType.getUseDefectLocRel()) && !"T".equals(ncType.getUseProcessToDefect()) ) {
            ncDefectCodes = defectCodesDAO.getDefectCodesForNc(businessUnits, ncType.getTypeCode(), "F");
        }
        List<GDefectLocation> ncDefectLocations =  defectLocationDAO.getDefectLocations("NC", businessUnits);
        List<NcTaskCode> ncTaskCodeList = nonconformanceTaskDAO.getNcTaskCodes(businessUnits);
        List<String> securityGroups = aRequest.getSecurityGroups();
        if ( securityGroups == null || securityGroups.isEmpty() ) {
            securityGroups = userInfo.getSecurityGroups();
        }
        List<GDispCodes> ncPreDispoCodes =  dispositionCodesDAO.getAllDispositionCodesForNc(businessUnits, bu.getBusinessUnit(), ncType.getTypeCode(), ncType.getUseDisToTypRel(), securityGroups);
        List<String> subtierSuppliers = new ArrayList<>();
        String siteCode ="";

        if (!isNull(nonconformance)) {
            if (!isNullorEmpty(nonconformance.getNcRecNum())) {
                RiRecord receiver = receivingDAO.getRiRecord(nonconformance.getBusinessUnit(),0L,nonconformance.getNcRecNum());
                if (!isNull(receiver)) {
                    subtierSuppliers = receivingDAO.getRiSubTierAssociationList(receiver.getRiRecordPk(),receiver.getBusinessUnit())
                            .stream().map(RiSubTierAssociation:: getSubTierNumber ).collect(Collectors.toList());
                }
            }
            if (ListUtils.isListNullOrEmpty(subtierSuppliers)) {
                if (userInfo.isActivateSupplierBySiteCode()) {
                    siteCode = nonconformance.getSiteCode();
                } else {
                    siteCode = null;
                }
                subtierSuppliers = gVendorDAO.getSubtierSuppliers(nonconformance.getNcSupplier(), siteCode, bu.getBusinessUnit());
            }
            if(!isNullorEmpty(aRequest.getSupplierNumber())) {
                GVendor gVendor = gVendorDAO.getActiveGVendor(aRequest.getSupplierNumber(), bu.getBusinessUnit());
                if (!isNull(gVendor)) {
                    nonconformance.setSupplierName(gVendor.getVName());
                }
            }
            if(!isNullorEmpty(nonconformance.getCustomerNumber())) {
                List<String> businessUnitList = businessUnitService.getBusinessUnitList(nonconformance.getBusinessUnit());
                GCustomer gCustomer = customerDAO.getCustomerRecord(nonconformance.getCustomerNumber(), businessUnitList);
                if(!isNull(gCustomer)) {
                    nonconformance.setCustomerName(gCustomer.getCustomerName());
                }
            }
        }

        List<GCaCode> ncCaCodes = gCaCodeDAO.getCaCodeForNc(businessUnits);

        List<GFracasIdentifier> fracasIdentifierList = fracasIdentifierDAO.getAcitveOrDeactiveFracasIdentifier(businessUnits, "A");
        List<GPartCriticality> partCriticalityList = partCriticalityDAO.getPartCriticalityList(businessUnits);

        // get NcHoldRel result
        NcHoldRel ncHoldRel = nonconformanceDAO.getHoldRelNc(aRequest.getNcsn(), aRequest.getBusinessUnit());

        //
        List<NcMultipleReceivers> receiverList = nonconformanceDAO.getNcMultipleReceiversList(aRequest.getNcsn(), aRequest.getBusinessUnit());
        List<NcMultipleWorkOrders> workOrderList = nonconformanceDAO.getNcMultipleWorkOrdersList(aRequest.getNcsn(), aRequest.getBusinessUnit());

        ncResponse.setNcHoldRel(ncHoldRel);
        ncResponse.setProcessCodes(ncProcessCodes);
        ncResponse.setNcCauseCodes(ncCauseCodes);
        ncResponse.setNcDefectCodes(ncDefectCodes);
        ncResponse.setNcDefectLocation(ncDefectLocations);
        ncResponse.setNcPreDispCodes(ncPreDispoCodes);
        ncResponse.setSubtierSuppliers(subtierSuppliers);
        ncResponse.setNcCaCodes(ncCaCodes);
        ncResponse.setNcTaskCodeList(ncTaskCodeList);
        ncResponse.setGFracasIdentifierList(fracasIdentifierList);
        ncResponse.setGPartCriticalityList(partCriticalityList);
        ncResponse.setReceiverList(receiverList);
        ncResponse.setWorkOrderList(workOrderList);

        ncCaCodes = gCaCodeDAO.getGCaCodes(businessUnits, "ncTrace", null);
        ncCauseCodes = gCauseCodesDAO.getGCauseCodes(businessUnits, null);
        ncDefectCodes = defectCodesDAO.getGDefectCodes(businessUnits, "appliesToNc", null);
        ncPreDispoCodes =  dispositionCodesDAO.getGDispCodes(businessUnits, null);
        ncProcessCodes = gProcessCodesDAO.getGProcessCodes(businessUnits, "appliesToNcCreate", null);
        partCriticalityList = partCriticalityDAO.getGPartCriticalities(businessUnits, null);

        ncResponse.setAllNcCaCodes(ncCaCodes);
        ncResponse.setAllNcCauseCodes(ncCauseCodes);
        ncResponse.setAllNcDefectCodes(ncDefectCodes);
        ncResponse.setAllNcDispCodes(ncPreDispoCodes);
        ncResponse.setAllNcProcessCodes(ncProcessCodes);
        ncResponse.setAllPartCriticalities(partCriticalityList);

        if ( nonconformance != null ) {
            GItemMaster part = getItemMaster(ncResponse.getNcPn(), ncResponse.getBusinessUnit());
            if (nonNull(part)) {
                nonconformance.setNcPnDesc(part.getPartDesc());
                nonconformance.setUnitOfMeasure(part.getUnitOfMeasure()); // WR-II-35481-0155
                nonconformance.setMslLevel(part.getMslLevel()); // WR-II-35481-0154
            } else {
                nonconformance.setNcPnDesc("");
                nonconformance.setUnitOfMeasure("");
                nonconformance.setMslLevel("");
            }

            if (!isNullorEmpty(nonconformance.getWorkCenter())) {
                GWorkCenter wcRec = workCenterDAO.getWorkCenter(nonconformance.getWorkCenter(), businessUnits);
                if (nonNull(wcRec)) {
                    nonconformance.setWorkCenterDesc(wcRec.getWcDesc());
                }
            }

            if(!isNullorEmpty(nonconformance.getNcProject())) {
                //In case of project find form, user can find project from both current and parent business unit
                GProject gProject = projectDAO.getProject(nonconformance.getNcProject(),
                        businessUnitService.getBusinessUnitList(nonconformance.getBusinessUnit()));
                if(gProject != null) {
                    nonconformance.setNcProjectDesc(gProject.getProjectDesc());
                }
            }

            nonconformance.setPhysicalAccountability("T".equals(ncType.getPhysicalAccountability()));

            if (workOrderService.nonconformHasStepInfo(nonconformance)) {
                GWorkOrderOperationSteps opStep = workOrderDAO.getGWorkOrderOperationStep(nonconformance.getWorkOrder(),
                        nonconformance.getOperationCode(), nonconformance.getStepOrder().toString(), nonconformance.getStepOrderSub().toString(),
                        nonconformance.getBusinessUnit(), nonconformance.getBusinessUnit());

                if(opStep != null) {
                    ncResponse.setStepQty(opStep.getStepQty());
                }

            }
            nonconformance.setAssignedToName(getLoginIdOrApprovalGroupDescription(nonconformance.getNcWhoResp(), nonconformance.getBusinessUnit()));
        }

        ncResponse.setNcRecord(nonconformance);
        //Lock the record only if user is viewing on screen. Do not need to lock the record if user is in list screen
//        if(!aRequest.isIsNcViewOnly()){
//            RecordLockingResponseDTO lockResponse = recordLockingService.lockRecord(nonconformance.getNcsn(), "NC", aRequest.getLoginId(), nonconformance.getBusinessUnit(), false);
//            if (!lockResponse.isSuccess()) {
//                ncResponse.setRecordAlreadyLocked(true);
//                ncResponse.setMessage(lockResponse.getMessage());
//                ncResponse.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
//            }else{
//                ncResponse.setRecordAlreadyLocked(false);
//            }
//        }

        return ncResponse;
    }

    public NonconformListResponseDTO getNcRecordList(NonconformanceGetRequestDTO aRequest) throws Exception {
        NonconformListResponseDTO ncResponse = new NonconformListResponseDTO();

        ncResponse.setNcList(nonconformanceDAO.getNonconformanceList(aRequest.getWorkOrder(), aRequest.getOperationCode(), aRequest.getStepOrder(),
                                                                                        aRequest.getStepOrderSub(), aRequest.getBusinessUnit()));

        return ncResponse;
    }

     public NcClsLetterResponseDTO getNcClsLetter(NcClsLetterRequestDTO req) {
        NcClsLetterResponseDTO response = new NcClsLetterResponseDTO();
        NclineCls nclineCls = nonconformanceDAO.getNclineClsByLetterA(req.getNcsn(),req.getBusinessUnit(),req.getNcLetter(),req.getLineNumber());
        response.setNclineCls(nclineCls);
        return response;
    }

    public CauseCodeListResponseDTO getCauseCodeByNcType(SimpleCodeRequestDTO request) {
        CauseCodeListResponseDTO response = new CauseCodeListResponseDTO();
        List<String> businessUnitList = businessUnitService.getChildParentBusinessUnitList(request.getBusinessUnit());
        List<GCauseCodes> ncCauseCodes = gCauseCodesDAO.getCauseCodesForNc(businessUnitList, request.getTypeCode(), request.getUseRelation());
        response.setCauseRecordList(ncCauseCodes);
        return response;
    }

    public FindFormDispositionResponseDTO getDispositionCodeByNcType(SimpleCodeRequestDTO request) {
        FindFormDispositionResponseDTO response = new FindFormDispositionResponseDTO();
        List<String> businessUnitList = businessUnitService.getChildParentBusinessUnitList(request.getBusinessUnit());
        List<GDispCodes> ncDispCodes = dispositionCodesDAO.getDispositionCodes(businessUnitList, request.getUseRelation(), request.getTypeCode());
        response.setDispositionCodeList(ncDispCodes);
        return response;
    }

    public GDefectCodesListDTO getDefectCodesBasedOnProcCodeForNc(GDefectCodeFromProcessCodeAndDefLocRequestDTO req){
        GDefectCodesListDTO response = new GDefectCodesListDTO();
        List<String> businessUnitList = businessUnitService.getChildParentBusinessUnitList(req.getBusinessUnit());
        List<GDefectCodes> ncDefectCodes = defectCodesDAO.getDefectCodesBasedOnProcCodeForNc(businessUnitList, req.getProcessCode());
        response.setDefectCodeList(ncDefectCodes);
        return response;
    }

    public GDefectCodesListDTO getDefectCodeBasedOnDefLocationForNc(GDefectCodeFromProcessCodeAndDefLocRequestDTO req){
        GDefectCodesListDTO response = new GDefectCodesListDTO();
        List<String> businessUnitList = businessUnitService.getChildParentBusinessUnitList(req.getBusinessUnit());
        List<GDefectCodes> ncDefectCodes = defectCodesDAO.getDefectCodesBasedOnDefLocForNc(businessUnitList, req.getDefectLocation());
        response.setDefectCodeList(ncDefectCodes);
        return response;
    }

    public GDefectCodesListDTO getDefectCodeBasedOnFactoryForNc(GDefectCodeFromProcessCodeAndDefLocRequestDTO req){
        GDefectCodesListDTO response = new GDefectCodesListDTO();
        List<String> buList = businessUnitService.getChildParentBusinessUnitList(req.getBusinessUnit());
        List<GDefectCodes> ncDefectCodes = defectCodesDAO.getDefectCodesBasedOnFactoryForNc(buList, req.getFactoryCode());
        response.setDefectCodeList(ncDefectCodes);
        return response;
    }

    public NcTypeListResponseDTO getNcTypesToCreate(NcTypeRequestDTO request)throws Exception {
        NcTypeListResponseDTO response = new NcTypeListResponseDTO();
        try {
            List<String> businessUnitList = businessUnitService.getChildParentBusinessUnitList(request.getBusinessUnit());
            List<String> ncTypesToCreate = securityDAO.getUserNCTypesCreate(request.getBusinessUnit(), businessUnitList, userInfo.getSecurityGroups());
            //Update the allow deny map in userInfo
            Map<String, List<String>> allowDenyMap = userInfo.getAllowDenyMap();
            allowDenyMap.put("NCTypesCreate", ncTypesToCreate);
            List<String> viewAllowedNCTypes = null;
            if(utilService.isSupplierRestricted()) {
                viewAllowedNCTypes = utilService.getViewAllowedTypeList("NCTypesView");
            }
            String modLinkFrom = request.getModLinkFrom();
            if (userInfo.isSupplierLogin()) {
                modLinkFrom = "PS";
            }
            // only call if list not empty
            List<NcTypeExtDTO> ncTypeList;
            if (!ncTypesToCreate.isEmpty()) {
                ncTypeList = ncTypeDAO.getNcTypesToCreate(ncTypesToCreate, Arrays.asList(userInfo.getBusinessUnit()), modLinkFrom, request.getTypeSrClass(), viewAllowedNCTypes, request.getTypeCode());
            } else {
                ncTypeList = new ArrayList<>();
            }
            response.setNcTypeList(ncTypeList);
        } catch (Exception ex) {
            logger.error("Exception occured while getting NC Types for Creation ", ex);
            response.setMessage(ex.getMessage());
        }
        return response;
    }

    public NcActionHistoryResponseDTO getNcActionHistoryList(NcBaseDTO request) throws Exception{
        NcActionHistoryResponseDTO response = new NcActionHistoryResponseDTO();
        try {
            List<NcAging> actionHistoryList = nonconformanceDAO.getNcActionHistory(request.getNcsn(), request.getBusinessUnit());
            response.setNcActionHistoryList(actionHistoryList);
        } catch (Exception ex) {
            logger.error("Exception occured while getting NC Types for Creation ", ex);
            response.setMessage(ex.getMessage());
        }
        return response;
    }

    public UpdateTraceSplitResponseDTO updateNcSerialMasterForSplitTrace(UpdateTraceSplitRequestDTO request) throws IllegalAccessException, InvocationTargetException{
        UpdateTraceSplitResponseDTO response = new UpdateTraceSplitResponseDTO();
        TraceableElementDTO recordToBeUpdated = request.getExistingTraceRow();
        TraceableElementDTO recordTobeInserted = request.getNewTraceRow();

        NcSerialMaster ncSerialMasterToUpdate = nonconformanceDAO.getNcSerialMaster(recordToBeUpdated.getTransactSn(), request.getBusinessUnit());
        ncSerialMasterToUpdate.setQuantity(recordToBeUpdated.getQuantity());

        NcSerialMaster ncSerialMasterToInsert = new NcSerialMaster();
        ncSerialMasterToInsert.setBusinessUnit(request.getBusinessUnit());
        ncSerialMasterToInsert.setNcsn(request.getNcsn());
        ncSerialMasterToInsert.setModLinkFrom(ncSerialMasterToUpdate.getModLinkFrom());
        ncSerialMasterToInsert.setModLinkTransactSn(ncSerialMasterToUpdate.getModLinkTransactSn());
        ncSerialMasterToInsert.setSn(recordTobeInserted.getSerialNumber());
        ncSerialMasterToInsert.setDateCode(recordTobeInserted.getDateCode());
        ncSerialMasterToInsert.setLotCode(recordTobeInserted.getLotCode());
        ncSerialMasterToInsert.setHeatCode(recordTobeInserted.getHeatCode());
        ncSerialMasterToInsert.setQuantity(recordTobeInserted.getQuantity());

        nonconformanceDAO.updateNcSerialMaster(ncSerialMasterToUpdate);
        nonconformanceDAO.saveNcSerialMaster(ncSerialMasterToInsert);

        this.performInsertIntoNcSerialCreate(ncSerialMasterToUpdate, ncSerialMasterToInsert, request.getNcLetter());
        List<TraceableElementDTO> traceableElements = getTraceableElements(request.getNcsn(), request.getBusinessUnit());
        response.setSerialMaster(traceableElements);
        return response;
    }

    private void performInsertIntoNcSerialCreate(NcSerialMaster ncSerialMasterToUpdate, NcSerialMaster ncSerialMasterToInsert, String ncLetter) throws IllegalAccessException, InvocationTargetException{
        NcSerialCreate ncSerialCreateToUpdate = nonconformanceDAO.getNcSerialCreateByLetter(ncSerialMasterToUpdate.getNcsn(), ncLetter, ncSerialMasterToUpdate.getBusinessUnit(), ncSerialMasterToUpdate.getNcTransactSn());
        ncSerialCreateToUpdate.setQuantity(ncSerialMasterToUpdate.getQuantity());

        NcSerialCreate ncSerialCreateToInsert = new NcSerialCreate();
        ncSerialCreateToInsert.setNcsn(ncSerialMasterToUpdate.getNcsn());
        ncSerialCreateToInsert.setNcLetter(ncLetter);
        ncSerialCreateToInsert.setBusinessUnit(ncSerialMasterToUpdate.getBusinessUnit());
        ncSerialCreateToInsert.setNcTransactSn(ncSerialMasterToInsert.getNcTransactSn());
        ncSerialCreateToInsert.setQuantity(ncSerialMasterToInsert.getQuantity());
        ncSerialCreateToInsert.setNcSerialCreatePk(0);

        nonconformanceDAO.updateNcSerialCreate(ncSerialCreateToUpdate);
        nonconformanceDAO.saveNcSerialCreate(ncSerialCreateToInsert);

    }

    private void saveNcSerialMaster(List<TraceableElementDTO> elements, long ncsn, String businessUnit, boolean isNewNc) throws Exception {
        if(elements != null) {
            List<NcSerialMaster> ncSerialMasters = nonconformanceDAO.getNcSerialMasters(ncsn, businessUnit);
            if(ncSerialMasters != null) {
                for (NcSerialMaster ncSerialMaster : ncSerialMasters) {
                    boolean serialIsExits = false;
                    for (int i = 0; i < elements.size(); i++) {
                        if (elements.get(i).getTransactSn() == ncSerialMaster.getNcTransactSn()) {
                            serialIsExits = true;
                            break;
                        }
                    }
                    //If serial is not exits then delete from Master table before Update
                    if (!serialIsExits) {
                        nonconformanceDAO.deleteNcSerialMaster(ncSerialMaster);
                    }
                }
            }

            Map<Long, NcSerialMaster> ncSerialObjects = new HashMap<>();
            List<NcSerialMaster> ncSerials = nonconformanceDAO.getNcSerialMaster(businessUnit);
            for (NcSerialMaster item : ncSerials) {
                ncSerialObjects.put(item.getNcTransactSn(), item);
            }

            List<NcSerialMaster> saveList = new ArrayList<>();
            List<NcSerialMaster> saveOrUpdateList = new ArrayList<>();
            for (TraceableElementDTO element: elements) {
                if(!isNull(element.getSerialNumber()) || !isNull(element.getDateCode()) || !isNull(element.getHeatCode()) || !isNull(element.getLotCode())){
                    boolean isNew = false;
                    NcSerialMaster serialRecord = null;

                    if (element.getTransactSn() != 0) {
                        serialRecord = ncSerialObjects.get(element.getTransactSn());
                    }

                    if (isNull(serialRecord)) {
                        serialRecord = new NcSerialMaster();
                        isNew = true;
                    }
                    serialRecord.setBusinessUnit(element.getBusinessUnit());
                    serialRecord.setNcsn(ncsn);
                    serialRecord.setModLinkFrom(element.getModLinkFrom());
                    serialRecord.setModLinkTransactSn(element.getModLinkTransactSn());
                    serialRecord.setSn(element.getSerialNumber());
                    serialRecord.setDateCode(element.getDateCode());
                    serialRecord.setLotCode(element.getLotCode());
                    serialRecord.setHeatCode(element.getHeatCode());
                    serialRecord.setQuantity(element.getQuantity());

                    if (isNew) {
                        saveList.add(serialRecord);
                    } else {
                        saveOrUpdateList.add(serialRecord);
                    }
                }
            }

            // TWJ-1739
            // We are getting the zNextId here by incrementing with amount of new Serials.
            // This is being done to speed up the create process when the serial quanity is very large.
            ZNextId transactNext = nonconformanceDAO.getNext("NC_SERIAL_MASTER", businessUnit, "NC_TRANSACT_SN", saveList.size());
            long zId = transactNext.getNextId();
            for (NcSerialMaster serial : saveList) {
                serial.setNcTransactSn(zId);
                zId--;
            }
            saveOrUpdateList.addAll(saveList);
            nonconformanceDAO.saveOrUpdateObjects(saveOrUpdateList);

           if(isNewNc) {
               List<Long> modLinkTransactSns = new ArrayList<>();
               for(NcSerialMaster serial: saveOrUpdateList) {
                   if(serial != null && serial.getModLinkFrom() != null && serial.getModLinkFrom().equals("IP")) {
                       modLinkTransactSns.add(serial.getModLinkTransactSn());
                   }
               }
               List<IpTransact> ipTransacts = transactionDAO.getIpTransactList(businessUnit, modLinkTransactSns);
               for(IpTransact ipTransact : ipTransacts) {
                   ipTransact.setChildNcsn(ncsn);
               }
               transactionDAO.saveOrUpdateObjects(ipTransacts);
           }


        }
    }

//    private void saveNcSerialCreate(List<Ncline> nclines, List<NcSerialMaster> elements, List<NcSerialCreateDTO> createRecords, long ncsn, String businessUnit) throws IllegalAccessException, InvocationTargetException{
//        Map<String, NcSerialMaster> serialMasters = new HashMap();
//        Map<String, NcSerialCreateDTO> serialCreates = new HashMap();
//
//        elements.forEach((element) -> {
//            serialMasters.put(element.getNcTransactSn()+"^"+element.getBusinessUnit(), element);
//        });
//
//        createRecords.forEach((record) -> {
//            serialCreates.put(record.getNcTransactSn() + "^" + record.getNcLetter(), record);
//        });
//
//        for (Ncline ncline: nclines) {
//            for (NcSerialCreateDTO ncCreateFromNcline: ncline.getNcSerialCreateFromNcline()) {
//                boolean isNew = false;
//                NcSerialMaster element = serialMasters.get(ncCreateFromNcline.getNcTransactSn()+"^"+ncCreateFromNcline.getBusinessUnit());
//                NcSerialCreate record = nonconformanceDAO.getNcSerialCreate(ncsn, ncline.getNcLetter(), element.getNcTransactSn(), element.getBusinessUnit());
//
//                if (isNull(record)) {
//                    record = new NcSerialCreate();
//                    isNew = true;
//                }
//
//                NcSerialCreateDTO createDTO = serialCreates.get(ncCreateFromNcline.getNcTransactSn() + "^" + ncline.getNcLetter());
//                record.setBusinessUnit(element.getBusinessUnit());
//                record.setNcsn(ncsn);
//                record.setNcTransactSn(element.getNcTransactSn());
//                record.setQuantity(element.getQuantity());
//                record.setNcLetter(ncline.getNcLetter());
//
//                if (isNew) {
//                    nonconformanceDAO.saveNcSerialCreate(record);
//                } else {
//                    nonconformanceDAO.updateNcSerialCreate(record);
//                }
//
//                BeanUtils.copyProperties(record, createDTO, getNullPropertyNames(record));
//                serialCreates.put(createDTO.getNcTransactSn() + "^" + createDTO.getNcLetter(), createDTO); //add to map so we don't accidentally delete below
//            }
//        }
//
//        //serial_create deletes
//        List<NcSerialCreate> existingSerialCreates = nonconformanceDAO.getNcSerialCreates(ncsn, businessUnit);
//
//        for (NcSerialCreate record : existingSerialCreates) {
//            NcSerialCreateDTO createDTO = null;
//            NcSerialMaster master = nonconformanceDAO.getNcSerialMaster(record.getNcTransactSn(), businessUnit);
//
//            if (nonNull(master)) {
//                createDTO = serialCreates.get(master.getSn() + "^" + record.getNcLetter());
//
//                //since the record is not in our serialCreates map from the client, but is in the database, delete it.
//                if (isNull(createDTO)) {
//                    nonconformanceDAO.deleteNcSerialCreate(record);
//                }
//            }
//        }
//    }
    public NcSerialMasterListResponseDTO getNcSerialMasterList(NcBaseDTO req) throws Exception{
        NcSerialMasterListResponseDTO response = new NcSerialMasterListResponseDTO();
        List<NcSerialMaster> ncSerialMasterList = nonconformanceDAO.getNcSerialMasters(req.getNcsn(), req.getBusinessUnit());
        response.setNcSerialMasterList(ncSerialMasterList);
        return response;
    }

    public BaseDTO saveNcSerialCreatePerLetterPerTracebility(NcSerialCreateListDTO req) throws IllegalAccessException, InvocationTargetException{
        List<NcSerialCreate> saveOrUpdateList = new ArrayList<>();
        for(NcSerialCreateDTO tempObj: req.getNcSerailCreateList()){
            NcSerialCreate record = nonconformanceDAO.getNcSerialCreate(tempObj.getNcsn(), tempObj.getNcLetter(), tempObj.getNcTransactSn(), tempObj.getBusinessUnit());
            if (isNull(record)) {
                record = new NcSerialCreate();
            }
            record.setBusinessUnit(tempObj.getBusinessUnit());
            record.setNcLetter(tempObj.getNcLetter());
            record.setNcsn(tempObj.getNcsn());
            record.setNcTransactSn(tempObj.getNcTransactSn());
            record.setQuantity(tempObj.getQuantity());
            saveOrUpdateList.add(record);
        }
        nonconformanceDAO.saveOrUpdateObjects(saveOrUpdateList);

        BaseDTO response = new BaseDTO();
        return response;
    }

    public BaseDTO saveNcSerialDispPerLetterPerTracebility(NcSerialDispListDTO req) throws IllegalAccessException, InvocationTargetException{
        BaseDTO response = new BaseDTO();
        if (req.getNcSerialDispList().isEmpty()) {
            return response;
        }

        Long ncsn = req.getNcSerialDispList().get(0).getNcsn();
        String businessUnit = req.getNcSerialDispList().get(0).getBusinessUnit();
        String letter = req.getNcSerialDispList().get(0).getNcLetter();
        List<Long> ncTransSnList = new ArrayList<>();
        Map<Long, NcSerialDisp> ncSerialDispMap = new HashMap<>();

        for (NcSerialDisp ncSerialDisp : req.getNcSerialDispList()) {
            ncTransSnList.add(ncSerialDisp.getNcTransactSn());
            if (ncTransSnList.size() == 900) {
                List<NcSerialDisp> ncSerialDispList = nonconformanceDAO.getNcSerialDispList(ncsn, letter, ncTransSnList, businessUnit);
                for (NcSerialDisp item : ncSerialDispList) {
                    ncSerialDispMap.put(item.getNcTransactSn(), item);
                }
                ncTransSnList.clear();
            }
        }

        if (!ncTransSnList.isEmpty()) {
            List<NcSerialDisp> ncSerialDispList = nonconformanceDAO.getNcSerialDispList(ncsn, letter, ncTransSnList, businessUnit);
            for (NcSerialDisp item : ncSerialDispList) {
                ncSerialDispMap.put(item.getNcTransactSn(), item);
            }
            ncTransSnList.clear();
        }

        List<NcSerialDisp> saveOrUpdateNcSerialDisp = new ArrayList<>();
        for (NcSerialDisp tempObj: req.getNcSerialDispList()) {
            NcSerialDisp record = ncSerialDispMap.get(tempObj.getNcTransactSn());
            if (isNull(record)) {
                record = new NcSerialDisp();
            }
            record.setBusinessUnit(tempObj.getBusinessUnit());
            record.setNcLetter(tempObj.getNcLetter());
            record.setNcsn(tempObj.getNcsn());
            record.setNcTransactSn(tempObj.getNcTransactSn());
            record.setQuantity(tempObj.getQuantity());
            record.setLineNumber(tempObj.getLineNumber());
            saveOrUpdateNcSerialDisp.add(record);
        }
        nonconformanceDAO.saveOrUpdateObjects(saveOrUpdateNcSerialDisp);
        return response;
    }

    public BaseDTO saveNcSerialClsPerLetterPerTracebility(NcSerialClsListDTO req) throws IllegalAccessException, InvocationTargetException{
        for(NcSerialCls tempObj: req.getNcSerialClsList()){
            NcSerialCls record = nonconformanceDAO.getNcSerialCls(tempObj.getNcsn(), tempObj.getNcLetter(), tempObj.getNcTransactSn(), tempObj.getBusinessUnit());
            boolean isNew = false;
            if (isNull(record)) {
                record = new NcSerialCls();
                isNew = true;
            }
            record.setBusinessUnit(tempObj.getBusinessUnit());
            record.setNcLetter(tempObj.getNcLetter());
            record.setNcsn(tempObj.getNcsn());
            record.setNcTransactSn(tempObj.getNcTransactSn());
            record.setQuantity(tempObj.getQuantity());
            record.setLineNumber(tempObj.getLineNumber());
            if(isNew){
                nonconformanceDAO.saveNcSerialCls(record);
            }else{
                nonconformanceDAO.updateNcSerialCls(record);
            }
        }

        BaseDTO response = new BaseDTO();
        return response;
    }

    public BaseDTO deleteNcSerialCreatePerLetterPerTracebility(NcSerialCreateListDTO req){
        BaseDTO response = new BaseDTO();
        for(NcSerialCreateDTO tempObj : req.getNcSerailCreateList()){
            NcSerialCreate record = nonconformanceDAO.getNcSerialCreate(tempObj.getNcsn(), tempObj.getNcLetter(), tempObj.getNcTransactSn(), tempObj.getBusinessUnit());
            nonconformanceDAO.deleteNcSerialCreate(record);
        }
        return response;
    }

    public BaseDTO deleteNcSerialDispPerLetterPerTracebility(NcSerialDispListDTO req){
        BaseDTO response = new BaseDTO();
        for(NcSerialDisp tempObj : req.getNcSerialDispList()){
            NcSerialDisp record = nonconformanceDAO.getNcSerialDisp(tempObj.getNcsn(), tempObj.getNcLetter(), tempObj.getNcTransactSn(), tempObj.getBusinessUnit());
            nonconformanceDAO.deleteNcSerialDisp(record);
        }
        return response;
    }

    public BaseDTO deleteNcSerialClsPerLetterPerTracebility(NcSerialClsListDTO req){
        BaseDTO response = new BaseDTO();
        for(NcSerialCls tempObj : req.getNcSerialClsList()){
            NcSerialCls record = nonconformanceDAO.getNcSerialCls(tempObj.getNcsn(), tempObj.getNcLetter(), tempObj.getNcTransactSn(), tempObj.getBusinessUnit());
            nonconformanceDAO.deleteNcSerialCls(record);
        }
        return response;
    }

    public NcSerialMasterListResponseDTO getNcSerialMasterFromNcSerialCreate(NcSerialCreateDTO req){
        NcSerialMasterListResponseDTO response = new NcSerialMasterListResponseDTO();
        List<NcSerialMaster> ncSerialMasterList  = nonconformanceDAO.getNcSerialMasterFromNcSerialCreate(req.getNcsn(), req.getNcLetter(), req.getBusinessUnit(), true);
        List<NcSerialMaster> ncSerialMasterListForUnassigned = nonconformanceDAO.getNcSerialMasterFromNcSerialCreate(req.getNcsn(), req.getNcLetter(), req.getBusinessUnit(), false);
        List<NcSerialDisp>  ncSerialDispList = nonconformanceDAO.getNcSerialDispListByLetter(req.getNcsn(), req.getNcLetter(), req.getBusinessUnit());
        response.setNcSerialMasterList(ncSerialMasterList);
        response.setNcSerialMasterForUnassigned(ncSerialMasterListForUnassigned);
        response.setNcSerialDispList(ncSerialDispList);
        return response;
    }

    public NcSerialMasterListResponseDTO getNcSerialMasterFromNcSerialDisp(NcSerialCreateDTO req){
        NcSerialMasterListResponseDTO response = new NcSerialMasterListResponseDTO();
        List<NcSerialMaster> ncSerialMasterList  = nonconformanceDAO.getNcSerialCreateFromNcSerialDisp(req.getNcsn(), req.getNcLetter(), req.getBusinessUnit(), true, req.getLineNumber());
        List<NcSerialMaster> ncSerialMasterListForUnassigned = nonconformanceDAO.getNcSerialCreateFromNcSerialDisp(req.getNcsn(), req.getNcLetter(), req.getBusinessUnit(), false, req.getLineNumber());
        List<NcSerialCls> ncSerialClsList  = nonconformanceDAO.getNcSerialClsListByLetterLine(req.getNcsn(), req.getNcLetter(), req.getLineNumber(), req.getBusinessUnit());
        response.setNcSerialMasterList(ncSerialMasterList);
        response.setNcSerialMasterForUnassigned(ncSerialMasterListForUnassigned);
        response.setNcSerialClsList(ncSerialClsList);
        return response;
    }

    public NcSerialMasterListResponseDTO getNcSerialMasterFromNcSerialCls(NcSerialCreateDTO req){
        NcSerialMasterListResponseDTO response = new NcSerialMasterListResponseDTO();
        List<NcSerialMaster> ncSerialMasterList  = nonconformanceDAO.getNcSerialCreateFromNcSerialCls(req.getNcsn(), req.getNcLetter(), req.getBusinessUnit(), true, req.getLineNumber());
        List<NcSerialMaster> ncSerialMasterListForUnassigned = nonconformanceDAO.getNcSerialCreateFromNcSerialCls(req.getNcsn(), req.getNcLetter(), req.getBusinessUnit(), false, req.getLineNumber());
        response.setNcSerialMasterList(ncSerialMasterList);
        response.setNcSerialMasterForUnassigned(ncSerialMasterListForUnassigned);
        return response;
    }

    public NclineListDTO saveDiscrepancyForNc(NclineListDTO req) throws Exception{
        NclineListDTO response = new NclineListDTO();
        Nonconform ncRecord = nonconformanceDAO.getNonconformance(req.getNcsn(), req.getBusinessUnit());
        NcTypeExtDTO ncType = ncTypeDAO.getNcTypeExtDTO(ncRecord.getNcType(), ncRecord.getNcTypeRev(), req.getBusinessUnit());
        List<String> businessUnits = businessUnitService.getChildParentBusinessUnitList(req.getBusinessUnit());
        //Do not create child NC at status WPD
//        Nonconform ncRecord = nonconformanceDAO.getNonconformance(req.getNcsn(), req.getBusinessUnit());
//        NcType ncType = ncTypeDAO.getNcType(ncRecord.getNcType(), ncRecord.getNcTypeRev(), req.getBusinessUnit());
//        Force to create child NC
        if(("F".equals(ncType.getActivateDis())) && !isNull(req.getNcLineList())){
            for(Ncline ncLine : req.getNcLineList()){
                GDispCodes gDispositionCode = dispositionCodesDAO.getDisposition(ncLine.getDisposition(), businessUnits);
                if(!isNull(gDispositionCode) && "T".equals(gDispositionCode.getForceFailChain()) &&
                        (null != ncLine.getChildDocNcsn() && ncLine.getChildDocNcsn() == 0)){
                    List<NcPwadmin> ncPwadmins = nonconformanceDAO.getNcPwadmins(req.getLoginId(), req.getBusinessUnit());
                    NcPwadmin ncPwadmin = PropertyHelper.consolidateSecurityProperties(ncPwadmins, NcPwadmin.class);
                    if("F".equals(ncPwadmin.getAllowDocumentCreation())){
                        response.setMessage("SELECTED_DISP_CODE_NC_CREATION_BUT_NOT_AUTH_TO_CREATE_NC");
                    }else{
                        response.setMessage("FORCE_TO_CREATE_CHILD_NC");
                    }
                    return response;
                }
            }
        }
        List<Ncline> nclineListResponse = new ArrayList<>();
        List<Ncline> nclineList = req.getNcLineList();
        List<Ncline> nclineListFromDb = nonconformanceDAO.getNclines(req.getNcsn(), req.getBusinessUnit());
        // BUG 2744655: Defense-in-depth. Deletion is driven by "letter present in DB but absent from the
        // request". An empty/null incoming list is never a legitimate save (letters are deleted individually
        // by omitting a single letter, not by sending nothing); it only occurs when the client sends stale,
        // uninitialized state. Refuse to mass-delete every NCLINE/NCLINE_C in that case and return the
        // existing lines unchanged, so no data is silently lost.
        if((isNull(nclineList) || nclineList.isEmpty()) && !isNull(nclineListFromDb) && !nclineListFromDb.isEmpty()){
            response.setNcLineC(nonconformanceDAO.getNclinesCaCo(req.getNcsn(), req.getBusinessUnit()));
            response.setNcLineList(nclineListFromDb);
            return response;
        }
        if(!isNull(nclineListFromDb)){
            nclineListFromDb.forEach((nclineFromDb) -> {
                boolean found = false;
                for(int i = 0; i < nclineList.size() && !found; i++) {
                    found = nclineList.get(i).getNcLetter().equals(nclineFromDb.getNcLetter());
                }
                if (!found) {
                    nonconformanceDAO.deleteNcLetter(nclineFromDb);
                    nclineFromDb.setDeleteTaskPlans(true);
                    try {
                        this.deleteTaskIfNotRequiredInNcLine(nclineFromDb);
                        NclineC nclineCaCo = nonconformanceDAO.getNclineCaCo(nclineFromDb.getNcsn(), nclineFromDb.getBusinessUnit(), nclineFromDb.getNcLetter());
                        if(!isNull(nclineCaCo)){
                            nonconformanceDAO.deleteObject(nclineCaCo);
                        }
                    } catch (Exception ex) {
                        java.util.logging.Logger.getLogger(NonconformanceService.class.getName()).log(Level.SEVERE, null, ex);
                    }
                }
            });
        }
        if(nclineList != null){
            for(Ncline ncline: nclineList){
                Ncline nclineUpdate = null;
                Ncline fetchedNcline = null;
                ncline.setNcsn(req.getNcsn());
                //Ncline fetchedNcline = nonconformanceDAO.getNcline(aNcsn, dto.getNcLetter(), dto.getBusinessUnit());
                boolean found = false;
                for(int i = 0; i < nclineListFromDb.size() && !found; i++) {
                    if (nclineListFromDb.get(i).getNcLetter().equals(ncline.getNcLetter())) {
                        fetchedNcline = nclineListFromDb.get(i);
                        found = true;
                    }
                }

                boolean isNew = isNull(fetchedNcline);
                boolean canSave = false;

                Ncline updatesNcline = new Ncline();
                BeanUtils.copyProperties(ncline, updatesNcline,getNullPropertyNames(ncline));

                if (isNew) {
                    canSave = true;
                    nclineUpdate = updatesNcline;
                    //SET DEFAULT PEOPERTIES
                    setDeafultNclineFields(nclineUpdate);
                } else {
                    updatesNcline.setRevision(fetchedNcline.getRevision());
                    String[] excludedProperties = {"ndate", "ncDesc","isAttachmentRevised","isInvestAttachmentRevised","isInvestTextRevised","isTextRevised","nclinePk","isPopupRevised","popupComplete","attachmentGrpInvestigation","ncInvestigation", "isLetterUpdating"};
                    canSave = (PropertyHelper.isModified(fetchedNcline, updatesNcline, false, excludedProperties)
                            || ("T".equalsIgnoreCase(ncline.getIsTextRevised()))
                            || ("T".equalsIgnoreCase(ncline.getIsAttachmentRevised()))
                            || ("T".equalsIgnoreCase(ncline.getIsInvestTextRevised()))
                            || ("T".equalsIgnoreCase(ncline.getIsInvestAttachmentRevised()))
                            || (ncline.getWcaCommentsEdited() != null && ncline.getWcaCommentsEdited())
                            || ("T".equals(ncline.getIsLetterUpdating())));
                    nclineUpdate = fetchedNcline;
                }
                if (!canSave) {
                    nclineListResponse.add(nclineUpdate);
                }
                if (!canSave) {
                    continue;
                }

                nclineUpdate.setNdate(dateUtils.getCurrentUTCDate());
                nclineUpdate.setLoginid(req.getLoginId());

                //need to delete task plans if disposition changed
                if(!isNew && req.isOverWriteTaskPlan() && !isNullorEmpty(updatesNcline.getDisposition()) && !updatesNcline.getDisposition().equals(fetchedNcline.getDisposition())) {
                    this.deleteTaskIfNotRequiredInNcLine(nclineUpdate);
                }
                if (isNew) {
                    nclineUpdate.setRevision(1);
                    nclineUpdate.setBusinessUnit(req.getBusinessUnit());
                    if(!isNullorEmpty(nclineUpdate.getReferenceDesignator())){
                        nclineUpdate.setReferenceDesignator(nclineUpdate.getReferenceDesignator().toUpperCase());
                    }

                    List<String> hiddentElementInNcDiscrepency = uiLayoutService.getAdminDrawerViewElementsId(ncType.getTypeCode(), ncType.getTypeRev(), ncRecord.getBusinessUnit(), Arrays.asList("ncDiscrepancy"), "NCDrawerView");

                    if(hiddentElementInNcDiscrepency.contains("ncDesc") && !StringHelper.isNullorEmpty(ncRecord.getModLinkFrom()) && ncRecord.getModLinkFrom().equals("RI")) {
                        nclineUpdate.setNcDesc(null);
                    }

                    nonconformanceDAO.saveNcLine(nclineUpdate, nclineUpdate.getNcDesc(), nclineUpdate.getNcInvestigation());
                } else {
    //                Ncline nclineTemp = nonconformanceDAO.getNcline(updatesNcline.getNcsn(), updatesNcline.getNcLetter(), updatesNcline.getBusinessUnit());
                    String[] excludedProperties = {"nclinePk"};
    //                updatesNcline.setNdate(dateUtils.getCurrentUTCDate());
    //                updatesNcline.setLoginid(req.getLoginId());
    //                updatesNcline.setNclinePk(nclineUpdate.getNclinePk());
                    BeanUtils.copyProperties(updatesNcline, nclineUpdate, excludedProperties);
                    nclineUpdate.setRevision(nclineUpdate.getRevision() + 1);
                    nclineUpdate.setNdate(dateUtils.getCurrentUTCDate());
                    nclineUpdate.setLoginid(req.getLoginId());
                    if(!isNullorEmpty(nclineUpdate.getReferenceDesignator())){
                        nclineUpdate.setReferenceDesignator(nclineUpdate.getReferenceDesignator().toUpperCase());
                    }
                    nonconformanceDAO.updateNcLine(nclineUpdate, nclineUpdate.getNcDesc(), nclineUpdate.getNcInvestigation());
                }

                nclineUpdate.setIsLetterUpdating("F");
                nclineListResponse.add(nclineUpdate);

                if(ncline.getWcaCommentsEdited() != null && ncline.getWcaCommentsEdited()){
                //check if nclineCls exists
                 NclineC nclineCaCo = nonconformanceDAO.getNclineCaCo(ncline.getNcsn(), ncline.getBusinessUnit(), ncline.getNcLetter());
                if(isNull(nclineCaCo)){
                    nclineCaCo = new NclineC();
                    setFildsInNclineC(nclineCaCo, ncline , "", req.isFromInterface());
                    nclineCaCo.setCauseDescription(ncline.getCauseCommentText());
                    nclineCaCo.setCorrectiveActionDescription(ncline.getCaCommentText());
                    nclineCaCo.setIsCaTextRevised("T");
                    nclineCaCo.setIsCauseTextRevised("T");
                    this.updateNclineCMemoText(nclineCaCo);
                    nclineCaCo.setIsCauseTextRevised("F");
                    nclineCaCo.setIsCaTextRevised("F");
                    nclineCaCo.setAttachGrpCa(ncline.getAttachGrpCa());
                    nclineCaCo.setAttachGrpCause(ncline.getAttachGrpCause());
                    nonconformanceDAO.saveNcLineCaCo(nclineCaCo);
                } else {
                    nclineCaCo.setRevision(nclineCaCo.getRevision() + 1);
                    nclineCaCo.setCauseDescription(ncline.getCauseCommentText());
                    nclineCaCo.setCorrectiveActionDescription(ncline.getCaCommentText());
                    nclineCaCo.setIsCaTextRevised("T");
                    nclineCaCo.setIsCauseTextRevised("T");
                    this.updateNclineCMemoText(nclineCaCo);
                    nclineCaCo.setIsCaTextRevised("F");
                    nclineCaCo.setIsCauseTextRevised("F");
                    nclineCaCo.setAttachGrpCa(ncline.getAttachGrpCa());
                    nclineCaCo.setAttachGrpCause(ncline.getAttachGrpCause());
                    nonconformanceDAO.saveOrUpdate(nclineCaCo);
                }
            }
                //Delete the task plan if user choose to not to use task planning for the letter
                this.deleteTaskIfNotRequiredInNcLine(nclineUpdate);
                if(!isNullorEmpty(nclineUpdate.getDisposition()) && "T".equals(nclineUpdate.getDetailTaskPlanReq())){
                    checkAutoFillPreDisposition(nclineUpdate, ncType, ncRecord, req.getLoginId());
                }
            }
        }


        response.setNcLineC(nonconformanceDAO.getNclinesCaCo(req.getNcsn(), req.getBusinessUnit()));
        response.setNcLineList(nclineListResponse);
        return response;
    }

    public NcCaCoLetterResponseDTO getNcCaCoLetter(NcCaCoLetterRequestDTO req) {
        NcCaCoLetterResponseDTO response = new NcCaCoLetterResponseDTO();
        NclineC nclineCaCo = nonconformanceDAO.getNclineCaCo(req.getNcsn(), req.getBusinessUnit(), req.getNcLetter());
        response.setNclineC(nclineCaCo);
        return response;
    }

    private void setDeafultNclineFields(Ncline nclineUpdate){
        if(isNull(nclineUpdate.getAttachmentGrp())){
            nclineUpdate.setAttachmentGrp(0);
        }
        nclineUpdate.setPopupComplete("F");
        nclineUpdate.setIsPopupRevised("F");
        if(isNullorEmpty(nclineUpdate.getDetailTaskPlanReq())){
            nclineUpdate.setDetailTaskPlanReq("F");
        }
        nclineUpdate.setIsLetterDeleted("F");
        nclineUpdate.setAttachmentGrpInvestigation(isNull(nclineUpdate.getAttachmentGrpInvestigation()) ? 0 : nclineUpdate.getAttachmentGrpInvestigation());
        nclineUpdate.setInvestigationMtsn(isNull(nclineUpdate.getInvestigationMtsn()) ? 0L : nclineUpdate.getInvestigationMtsn());
        nclineUpdate.setIsAttachmentRevised(isNull(nclineUpdate.getIsAttachmentRevised()) ? "F" : nclineUpdate.getIsAttachmentRevised());
        nclineUpdate.setIsInvestAttachmentRevised(isNull(nclineUpdate.getIsInvestAttachmentRevised()) ? "F" : nclineUpdate.getIsInvestAttachmentRevised());
     }

     public ValidatePartNumberResponseDTO validatePartNumber(ValidatePartNumberRequestDTO req){
         ValidatePartNumberResponseDTO response = new ValidatePartNumberResponseDTO();
         List<String> businessUnits = businessUnitService.getChildParentBusinessUnitList(req.getBusinessUnit());

         GItemMaster record = itemDAO.getItemMaster(req.getPartNumber(), businessUnits);
         if(isNull(record)){
             response.setMessage("INVALID_PART_NUM");
             response.setIsValidPartNumber(Boolean.FALSE);

        } else {
             response.setIsValidPartNumber(Boolean.TRUE);
             response.setgItemMaster(record);
         }
         return response;
     }

     public ValidateSerialAllotmentResponseDTO validateSerialAllotment(NcBaseDTO req){
        ValidateSerialAllotmentResponseDTO res = new ValidateSerialAllotmentResponseDTO();
        List<NcSerialMaster> ncSerialMasterList = nonconformanceDAO.getNcSerialMasters(req.getNcsn(), req.getBusinessUnit());
        List<String> totalSerialList = new ArrayList<>();
        for(NcSerialMaster obj : ncSerialMasterList){
            totalSerialList.add(obj.getSn());
        }
        List<NcSerialMaster> ncSerailAssignedList = nonconformanceDAO.getNcSerialMasterFromNcSerialCreate(req.getNcsn(), null, req.getBusinessUnit(), true);
        Set<String> set = new HashSet<String>();
        for(NcSerialMaster obj: ncSerailAssignedList){
            if (!isNullorEmpty(obj.getSn())) {
                set.add("serialNumber-" + obj.getSn());
            } else if (!isNullorEmpty(obj.getLotCode())) {
                set.add("lotCode-" + obj.getLotCode());
            } else if (!isNullorEmpty(obj.getDateCode())) {
                set.add("dateCode-" + obj.getDateCode());
            } else if (!isNullorEmpty(obj.getHeatCode())) {
                set.add("heatCode-" + obj.getHeatCode());
            } else if (!isNullorEmpty(obj.getTraceCode())) {
                set.add("traceCode-" + obj.getTraceCode());
            }
        }
        int unassignedNumbers = 0;
        res.setUnassignedSerialNums(0);
        if(totalSerialList.size() > set.size()){
             unassignedNumbers = totalSerialList.size() - set.size();
             res.setUnassignedSerialNums(unassignedNumbers);
             res.setAvaliableSerialNums(totalSerialList.size());
             res.setMessage("Unassigned serial numbers found");
        }
        return res;
    }

    public String checkCaNumberNeeded(Nonconform nonconformObj, NcTypeHistDTO ncTypeHistObj, List<String> businessUnitList) {
        String ncStatus = nonconformObj.getNcStatus().toUpperCase();

        if("T".equals(ncTypeHistObj.getEnablePartCostEvaluation())
                && ncStatus.equals(ncTypeHistObj.getRequireScrapCaAtStatus())
                && !isNull(nonconformObj.getNcPnCost())
                && !isNull(ncTypeHistObj.getPartCost())) {
            boolean needsCa = false;
            List<Ncline> ncLines = nonconformanceDAO.getNclines(nonconformObj.getNcsn(), nonconformObj.getBusinessUnit());
            for (Ncline line : ncLines) {
                if(isNullorEmpty(line.getCanumber())) {
                    if ("WD".equals(ncStatus) || "WA".equals(ncStatus) || "WCL".equals(ncStatus) || ("WCA".equals(ncStatus) && "T".equals(ncTypeHistObj.getMoveCcaToCls()))) {
                        List<NcLineDataDTO> ncLinesD = nonconformanceLineDAO.getOrderedNCLineDispositionsByLetter(nonconformObj.getNcsn(), line.getNcLetter(), nonconformObj.getBusinessUnit());
                        for (NcLineDataDTO lineD : ncLinesD) {
                            GDispCodes disp = dispositionCodesDAO.getDisposition(lineD.getDisposition(), businessUnitList);
                            if (!isNull(disp) && ("S").equals(disp.getMrpDisCode())) {
                                if ("PP".equals(ncTypeHistObj.getPieceCostUsed())) {
                                    if (nonconformObj.getNcPnCost().compareTo(ncTypeHistObj.getPartCost()) >= 0) {
                                        needsCa = true;
                                        break;
                                    }
                                } else if ("TP".equals(ncTypeHistObj.getPieceCostUsed()) && nonconformObj.getNcPnCost().multiply(lineD.getLineQty()).compareTo(ncTypeHistObj.getPartCost()) >= 0) {
                                    needsCa = true;
                                    break;
                                }
                            }
                        }
                        if(needsCa) {
                            break;
                        }
                    } else {
                        GDispCodes disp = dispositionCodesDAO.getDisposition(line.getDisposition(), businessUnitList);
                        if (!isNull(disp) && ("S").equals(disp.getMrpDisCode())) {
                            if ("PP".equals(ncTypeHistObj.getPieceCostUsed())) {
                                if (nonconformObj.getNcPnCost().compareTo(ncTypeHistObj.getPartCost()) >= 0) {
                                    needsCa = true;
                                    break;
                                }
                            } else if ("TP".equals(ncTypeHistObj.getPieceCostUsed()) && nonconformObj.getNcPnCost().multiply(line.getLineQty()).compareTo(ncTypeHistObj.getPartCost()) >= 0) {
                                needsCa = true;
                                break;
                            }
                        }
                    }
                }
            }
            if(needsCa) {
                StringBuilder sb = new StringBuilder();
                sb.append(PropertyUtil.getString("THE_VALUE_OF_A_PART_BEING_SCRAPPED_EXCEEDS").replace("%1%", ncTypeHistObj.getPartCost().setScale(2, RoundingMode.HALF_EVEN).toString()));
                sb.append("\n\n");
                sb.append(PropertyUtil.getString("A_CORRECTIVE_ACTION_DOCUMENT_IS_REQUIRED_BEFORE_PROCESSING_OF_THIS_NONCONFORMANCE_CAN_CONTINUE"));
                return sb.toString();
            }
        }
        return null;
    }

    public boolean validateTaskPlan(Nonconform aNonconformance, NcTypeHistDTO ncTypeHistObj, NcProcessToNextStatusResponseDTO response, NcProcessToNextStatusRequestDTO req) {
        if (!hasTaskPlan(aNonconformance, ncTypeHistObj)) {
            response.setMessage("NO_TASKPLAN_ASSOCIATED");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
            return false;
        } else if (!isNullorEmpty(response.getMessage()) || req.isOnlyValidating()) {
            return false;
        }
        return true;
    }

    public NcProcessToNextStatusResponseDTO processToNextNcState(NcProcessToNextStatusRequestDTO req, boolean isFromInterface) throws Exception {
        NcProcessToNextStatusResponseDTO response = new NcProcessToNextStatusResponseDTO();
//        NonconformanceDTO responseDTO = new NonconformanceDTO();
//        BeanUtils.copyProperties(aRequest, responseDTO);
        Nonconform nonconformObj = nonconformanceDAO.getNonconformance(req.getNcsn(), req.getBusinessUnit());

        if(!isNullorEmpty(req.getNcWhoResp())){
            if ((isNullorEmpty(nonconformObj.getNcWhoResp()) || !nonconformObj.getNcWhoResp().equals(req.getNcWhoResp())) &&
                    req.isMassProcessing()) {
                String histText = req.getActionHistText().concat("<br>");
                histText = histText.concat(PropertyUtil.getString("REASSIGNED_VIA_MASS_PROCESS"));
                req.setActionHistText(histText);
            }
            nonconformObj.setNcWhoResp(req.getNcWhoResp());
        }

        List<NcPwadmin> ncPwadmins = nonconformanceDAO.getNcPwadmins(req.getLoginId(), req.getBusinessUnit());
        NcPwadmin ncPwadmin = PropertyHelper.consolidateSecurityProperties(ncPwadmins, NcPwadmin.class);
        if(ncPwadmin == null && req.isFromInterface()) {
            ncPwadmin = new NcPwadmin();
        }
        List<String> businessUnitList;
        if (req.isFromInterface()) {
            businessUnitList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());

        } else {
            businessUnitList = businessUnitService.getChildParentBusinessUnitList(req.getBusinessUnit());
        }
        NcTypeHistDTO ncTypeHistObj = ncTypeDAO.getNcTypeHistRecord(nonconformObj.getNcType(), nonconformObj.getNcTypeRev().longValue(), businessUnitList);
        AcIdsBum acIdsBumObj = businessUnitDAO.getAcIdsBum(req.getLoginId(), req.getBusinessUnit());
        List<GCauseCodes> ncCauseCodes = gCauseCodesDAO.getCauseCodesForNc(businessUnitList, ncTypeHistObj.getTypeCode(), ncTypeHistObj.getUseCcToTypeRel());

        NonconformanceStatus originalStatus = NonconformanceStatus.valueOf(nonconformObj.getNcStatus().toUpperCase());

        String popupValidationMessage = this.validatePopupBeforeProcess(originalStatus, ncTypeHistObj, req.getNcsn(), req.getBusinessUnit());
        if(!isNullorEmpty(popupValidationMessage)) {
            response.setMessage(popupValidationMessage);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            return response;
        }

        String caMessage = checkCaNumberNeeded(nonconformObj, ncTypeHistObj, businessUnitList);

        if(!isNullorEmpty(caMessage)) {
            response.setMessage(caMessage);
            return response;
        }

        if (NonconformanceStatus.CLS.equals(originalStatus)) {
            this.performClosingRitualsForLinkedRecords(req, nonconformObj, response, businessUnitList, isFromInterface);
            return response; // always return if status is closed
        }
        if("WPD".equals(originalStatus.toString()) && !this.isPopup75valid(nonconformObj, response, ncTypeHistObj)){
            return response;
        }
        BaseDTO validDispCode = new BaseDTO();
        NonconformanceStatus finalStatus;
        if(req.isAutoClose()) {
            finalStatus = NonconformanceStatus.valueOf("CLS");
        } else {
            finalStatus = getNextConfiguredStatus(null, ncTypeHistObj, originalStatus, ncPwadmin);
        }

        if (finalStatus == NonconformanceStatus.WA) {
            NcProcessToNextStatusResponseDTO approvalGroupCheck = new NcProcessToNextStatusResponseDTO();
            approvalGroupCheck = checkForApprovalGrp(nonconformObj, acIdsBumObj, approvalGroupCheck, ncTypeHistObj, req, false);
            if (ncTypeHistObj.getBypassStatusWa().equals("T") &&
                    (isNull(approvalGroupCheck.getApprovalGroups()) ||
                            (approvalGroupCheck.getApprovalGroups() != null && approvalGroupCheck.getApprovalGroups().isEmpty()))) {
                finalStatus = getNextConfiguredStatus(null, ncTypeHistObj, finalStatus, ncPwadmin);
            }
        }

        BaseDTO validateResponsibleUserDTO = validateResponsibleUser(req, nonconformObj, ncTypeHistObj);
        if (!isNullorEmpty(validateResponsibleUserDTO.getMessage())) {
            setMessage(response, validateResponsibleUserDTO);
            if (!response.getMessageType().equals(EnumTypes.MESSAGE_TYPE.WARNING)) {
                return response;
            }
        }

        String subassyAppliesTo = ncTypeHistObj.getValidateOnSubassyAppliesTo();
        boolean isDispositionStage = "WD".equals(nonconformObj.getNcStatus());
        boolean skipDispPnValidation = ("D".equals(subassyAppliesTo) && !isDispositionStage)
                                    || ("C".equals(subassyAppliesTo) && isDispositionStage);
        if (!skipDispPnValidation) {
            BaseDTO validateDispPnDTO = validateDispPn(req, nonconformObj, ncTypeHistObj.getDispPnValidate());
            if (!isNullorEmpty(validateDispPnDTO.getMessage())) {
                setMessage(response, validateDispPnDTO);
                if (!response.getMessageType().equals(EnumTypes.MESSAGE_TYPE.WARNING)) {
                    return response;
                }
            }
        }
        List<Ncline> nclines = nonconformanceDAO.getNclines(req.getNcsn(), req.getBusinessUnit());

        int ncLetterCnt = nclines.stream()
                .filter(ncLine -> ncLine.getNcLetter().length() == 1).toList().size();
        if (!req.isAlreadyCheckedPopupData() && checkPopupDataNeeded(ncTypeHistObj, originalStatus, nonconformObj.getNcsn(), req.getBusinessUnit(), ncLetterCnt)) {
            response.setMessage("THE_ASSOCIATED_POPUP_IS_NOT_COMPLETE_WITH_ALL_REQUIRED_DATA_ENTRIES");
            return response;
        }

        BaseDTO validateDeptRespDTO = validateDepartmentResponsibleNotDefault(nonconformObj.getNcsn(), req.getBusinessUnit(), ncTypeHistObj, originalStatus);
        if (!isNullorEmpty(validateDeptRespDTO.getMessage())) {
            setMessage(response, validateDeptRespDTO);
            return response;
        }

        boolean doSave= true;
        switch (finalStatus) {
            case SPR:
                nonconformObj = processNcToSPR(nonconformObj, acIdsBumObj, response, ncTypeHistObj, req, ncPwadmin);
                break;
            case WCA:
                nonconformObj = processNcToWCA(nonconformObj, acIdsBumObj, response, ncTypeHistObj, ncCauseCodes, req);
                if (isNullorEmpty(response.getMessage()) && !req.isOnlyValidating()) {
                    this.resetRiMasterRelSkipLot(ncCauseCodes, nonconformObj, originalStatus.toString(), req.isFromInterface());
                }
                break;
            case WPD:
                nonconformObj = processNcToWPD(nonconformObj, acIdsBumObj, response, ncTypeHistObj, req);
                break;
            case WD:
                nonconformObj = processNcToWD(nonconformObj, acIdsBumObj, response, ncTypeHistObj, ncCauseCodes, req);
                break;
            case WA:
                //do not allow lose if disposition codes prevent it.
                if (req.getUserAcceptedAllWarnings() == false) {
                    validDispCode = getNcValidateDispositionCodes(
                            nonconformObj.getNcsn(),
                            nonconformObj.getBusinessUnit(),
                            req.isFromInterface(),
                            finalStatus);
                }
                if(!isNullorEmpty(validDispCode.getMessage())){
                    setMessage(response, validDispCode);
                    doSave = false;
                } else {
                    if (!validateTaskPlan(nonconformObj, ncTypeHistObj, response, req)) {
                        doSave = false;
                    } else {
                        response = checkForApprovalGrp(nonconformObj, acIdsBumObj, response, ncTypeHistObj, req, true);
                        if (response.getApprovalGroups() != null || req.isIsCreateApprovalGroup() ||
                                (!isNullorEmpty(req.getNcWhoResp()) && !isNullorEmpty(req.getApprGroup())) ||
                                response.getConditionalGroupReqsMet()) {
                            nonconformObj = processNcToWA(nonconformObj, acIdsBumObj, response, ncTypeHistObj, response.getApprovalGroups(), req, ncCauseCodes, true);
                        } else {
                            doSave = false;
                        }
                    }
                }
                break;
            case WCL:
                //do not allow lose if disposition codes prevent it.
                if (req.getUserAcceptedAllWarnings() == false) {
                    validDispCode = getNcValidateDispositionCodes(
                            nonconformObj.getNcsn(),
                            nonconformObj.getBusinessUnit(),
                            req.isFromInterface(),
                            finalStatus);
                }

                if(!isNullorEmpty(validDispCode.getMessage())){
                    setMessage(response, validDispCode);
                    doSave = false;
                } else {
                    nonconformObj = processNcToWCL(nonconformObj, acIdsBumObj, response, ncTypeHistObj, ncCauseCodes, req);
                    if (isNullorEmpty(response.getMessage()) && !req.isOnlyValidating()) {
                        this.resetRiMasterRelSkipLot(ncCauseCodes, nonconformObj, originalStatus.toString(), req.isFromInterface());
                    }

                    String newWhoResp = "";
                    List<String> businessUnits  = businessUnitService.getChildParentBusinessUnitList(nonconformObj.getBusinessUnit());
                    List<TaskPlanDataDTO> taskplanList = nonconformanceTaskDAO.getTaskPlanDataForSQM(businessUnits, nonconformObj.getNcsn() , null, null, null);
                    taskplanList.sort(Comparator.comparing(TaskPlanDataDTO::getTaskSequence).thenComparing(TaskPlanDataDTO::getNcLetter).thenComparing(TaskPlanDataDTO::getLineNumber));

                    for (TaskPlanDataDTO taskPlanData : taskplanList) {
                        NcTaskPlanDTO ncTaskPlanDTO = new NcTaskPlanDTO();
                        BeanUtils.copyProperties(taskPlanData, ncTaskPlanDTO);

                        if (!nonconformanceTaskService.isTaskPlanCompleted(ncTaskPlanDTO)) {
                            newWhoResp = taskPlanData.getAssignTo();
                            break;
                        }
                    }

                    if(!isNullorEmpty(newWhoResp)) {
                        nonconformObj.setNcWhoResp(newWhoResp);
                    }
                }
                break;
            case CLS:
                if(!isFromInterface) {
                    Map<String, List<String>> allowDenyMap = userInfo.getAllowDenyMap();
                    boolean userHasCloseAccess = allowDenyMap.get("NCTypesClose").contains(nonconformObj.getNcType());
                    if (!userHasCloseAccess) {
                        response.setMessage("PROCESSING_NC_TYPE_TO_CLOSE_STATUS_NOT_ALLOWED");
                        response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                        return response;
                    }
                }
                boolean prevent = false;
                boolean warning = false;

                for(int i=0; i < nclines.size(); i++) {
                    if(!isNullorEmpty(nclines.get(i).getCauseCode())) {
                        GCauseCodes gCauseCode = gCauseCodesDAO.getCauseCode(nclines.get(i).getCauseCode(), businessUnitList);
                        if(gCauseCode != null) {
                            if("P".equals(gCauseCode.getPreventClosureIfUsed())) {
                                prevent = true;
                                break;
                            } else if("M".equals(gCauseCode.getPreventClosureIfUsed())) {
                                warning = true;
                                break;
                            }
                        }
                    }
                }
                if(!prevent && !warning) {
                    List<NclineC> nclineCList = nonconformanceDAO.getNclinesCaCo(req.getNcsn(), req.getBusinessUnit());
                    for(int i=0; i < nclineCList.size(); i++) {
                        if(!isNullorEmpty(nclineCList.get(i).getCaCode())) {
                            GCauseCodes gCauseCode = gCauseCodesDAO.getCauseCode(nclineCList.get(i).getCaCode(), businessUnitList);
                            if(gCauseCode != null) {
                                if("P".equals(gCauseCode.getPreventClosureIfUsed())) {
                                    prevent = true;
                                    break;
                                } else if("M".equals(gCauseCode.getPreventClosureIfUsed())) {
                                    warning = true;
                                    break;
                                }
                            }
                        }
                    }
                }
                if(!prevent && !warning) {
                    List<NclineD> nclineDList = nonconformanceDAO.getNclinesD(req.getNcsn(), req.getBusinessUnit());
                    for(int i=0; i < nclineDList.size(); i++) {
                        if(!isNullorEmpty(nclineDList.get(i).getCauseCode())) {
                            GCauseCodes gCauseCode = gCauseCodesDAO.getCauseCode(nclineDList.get(i).getCauseCode(), businessUnitList);
                            if(gCauseCode != null) {
                                if("P".equals(gCauseCode.getPreventClosureIfUsed())) {
                                    prevent = true;
                                    break;
                                } else if("M".equals(gCauseCode.getPreventClosureIfUsed())) {
                                    warning = true;
                                    break;
                                }
                            }
                        }
                    }
                }

                if(prevent) {
                    response.setMessage("PREVENT_CLOSING_NC_FROM_ONE_OF_THE_CAUSE_CODES");
                    response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                    return response;
                } else if(warning && !req.getUserAcceptedAllWarnings()) {
                    setMessage(response, new BaseDTO("CAUSE_CODE_PREVENT_NC_CLOSING_WARNING", EnumTypes.MESSAGE_TYPE.WARNING));
                }

                //do not allow lose if disposition codes prevent it.
                if (req.getUserAcceptedAllWarnings() == false) {
                    validDispCode = getNcValidateDispositionCodes(
                            nonconformObj.getNcsn(),
                            nonconformObj.getBusinessUnit(),
                            req.isFromInterface(),
                            finalStatus);
                }
                if (!isNullorEmpty(validDispCode.getMessage())) {
                    setMessage(response, validDispCode);
                } else {
                    nonconformObj = processNcToCLS(nonconformObj, acIdsBumObj, response, ncTypeHistObj, req, ncCauseCodes, isFromInterface);
                    if (isNullorEmpty(response.getMessage()) && !req.isOnlyValidating()) {
                        this.resetRiMasterRelSkipLot(ncCauseCodes, nonconformObj, originalStatus.toString(), req.isFromInterface());
                    }
                }
                break;
            default:
                doSave = false;
                response.setMessage("Could not process to next status!");
                return response;
        }

        if (NonconformanceStatus.NEW.equals(originalStatus) && ncTypeHistObj.getEnableNcHold().equals("T")) { // rjw 4/30/18: WR-II-35481-0169.07
            nonconformObj.setHoldOperationCode(nonconformObj.getOperationCode());
            nonconformObj.setHoldStepOrder(nonconformObj.getStepOrder());
            nonconformObj.setHoldStepOrderSub(nonconformObj.getStepOrderSub());
        }

        if (isNullorEmpty(response.getMessage()) && doSave && !req.isOnlyValidating()) {
            String agingMemo = isNullorEmpty(req.getActionHistText()) ? "" :req.getActionHistText();
            if (req.isMassProcessing() && !nonconformObj.getNcWhoResp().equals(req.getNcWhoResp())) {
                agingMemo = agingMemo.concat("<br>");
                agingMemo = agingMemo.concat(PropertyUtil.getString("REASSIGNED_VIA_MASS_PROCESS"));
            }
            if (req.isAutoClose()) {
                if (!isNullorEmpty(agingMemo)) {
                    agingMemo = agingMemo.concat("<br>");
                }
                agingMemo = agingMemo.concat(PropertyUtil.getString("THIS_NONCONFORMANCE_WILL_BE_AUTOMATICALLY_CLOSED"));
            }
            Nonconform nonconformRes = updateNc(nonconformObj , agingMemo, true, "PROCESS", "", true, req.isFromInterface(), true);

            nonconformRes.setPhysicalAccountability("T".equals(ncTypeHistObj.getPhysicalAccountability()));

            if (NonconformanceStatus.NEW.equals(originalStatus)) { // rjw 4/30/18: WR-II-35481-0169.07
                doMrbUploadHold(nonconformRes);   //JPC 12/27/15
            }

            if (NonconformanceStatus.WD.equals(originalStatus)) { // rjw 4/30/18: WR-II-35481-0169.16
                doMrbUploadRepair(nonconformRes);
            }

            if (NonconformanceStatus.CLS.equals(finalStatus)) { // rjw 4/30/18: WR-II-35481-0169.16
                doMrbUploadClose(nonconformRes);
                processTraceableConfigurationUpdate(nonconformRes);
                req.setUserAcceptedAllWarnings(false); // Should always be false so validations always happen for the first time. Then it will always perform validation on line 3782 and will never reach here
                this.performClosingRitualsForLinkedRecords(req, nonconformRes, response, businessUnitList, isFromInterface);
                if ("T".equals(ncTypeHistObj.getNotifyAuthorWhenCls())) {
                    notificationTemplateService.writeEmailRecordForNc(
                            nonconformRes,
                            ncTypeHistObj.getNotiTempltReassigned(),
                            "Notifying you that the Nonconformance record has been closed.",
                            false, nonconformRes.getOwner(),
                            "",
                            false,
                            true,
                            false,
                            null,
                            null);
                }
                sentEmailForPreDispPopup13(nonconformRes, "CLS");
            }

            if (NonconformanceStatus.WPD.equals(finalStatus)) {
                sentEmailForPreDispPopup13(nonconformRes, "WPD");
            }

            if (NonconformanceStatus.SPR.equals(finalStatus)) {
                sentEmailForPreDispPopup13(nonconformRes, "SPR");
            }

            if (NonconformanceStatus.WD.equals(finalStatus)) {
                sentEmailForPreDispPopup13(nonconformRes, "WD");
            }

            if (NonconformanceStatus.WCA.equals(finalStatus)) {
                sentEmailForPreDispPopup13(nonconformRes, "WCA");
            }

            if (NonconformanceStatus.WCL.equals(finalStatus)) {
                sentEmailForPreDispPopup13(nonconformRes, "WCL");
                List<String> buList = new ArrayList<>();
                buList.add(nonconformRes.getBusinessUnit());
                List<TaskPlanDataDTO> TaskPlansFromDbList = nonconformanceTaskDAO.getTaskPlanDataForSQM(buList, nonconformRes.getNcsn(), null, null, null);
                List<NcTaskPlanDTO> ncTaskPlansFromDb = new ArrayList<>();
                for(TaskPlanDataDTO taskPlanDataDTO : TaskPlansFromDbList) {
                    NcTaskPlanDTO ncTaskPlanDTO = new NcTaskPlanDTO();
                    BeanUtils.copyProperties(taskPlanDataDTO, ncTaskPlanDTO);
                    ncTaskPlansFromDb.add(ncTaskPlanDTO);
                }
                initiateAssigneeEmailNotification(ncTaskPlansFromDb, nonconformRes, ncTypeHistObj);
            }
            nonconformRes.setAssignedToName(getLoginIdOrApprovalGroupDescription(nonconformRes.getNcWhoResp(), req.getBusinessUnit()));
            response.setNcRecord(nonconformRes);
        }
        return response;
    }


    private void sentEmailForPreDispPopup13(Nonconform nonconform, String statusCode) {
        List<NclineD> nclineDList = nonconformanceDAO.getNclinesD(nonconform.getNcsn(), nonconform.getBusinessUnit());

        List<Ncline> nclineList = null;
        if(isNull(nclineDList) || nclineDList.isEmpty()){
            nclineList = nonconformanceDAO.getNclines(nonconform.getNcsn(), nonconform.getBusinessUnit());
        }

        List<GDllCodes> departmentResponsibleCodes = commonCodeMaintService.getDepartmentResponsibleValuesForNcPreDispPopup13(61L, nonconform.getBusinessUnit());

        Map<String, String> depertmentResponsibleActiveLoginIdMap = new HashMap<>();

        for(GDllCodes gDllCodes : departmentResponsibleCodes){
            depertmentResponsibleActiveLoginIdMap.put(gDllCodes.getCodeId(), gDllCodes.getLoginid());
        }

        Map<String, String>loginIdContentsMap = new HashMap<>();

        long popupId = EnumTypes.TIP_POPUPS_TYPES.NC_PREDISP_POPUP_13.getValue();

        List<?> linesToProcess = (nclineList != null) ? nclineList : nclineDList;

        for (Object lineObj : linesToProcess) {
            String businessUnitValue;
            String ncLetterValue;
            long ncSnValue;
            String lineItemText;

            if (lineObj instanceof Ncline ncline) {
                businessUnitValue = ncline.getBusinessUnit();
                ncLetterValue = ncline.getNcLetter();
                ncSnValue = ncline.getNcsn();
                lineItemText = ncline.getNcLetter();
            } else {
                NclineD nclineD = (NclineD) lineObj;
                businessUnitValue = nclineD.getBusinessUnit();
                ncLetterValue = nclineD.getNcLetter();
                ncSnValue = nclineD.getNcsn();
                lineItemText = nclineD.getNcLetter() + nclineD.getLineNumber();
            }

            TipPopupRequestDTO tipPopupRequestDTO = new TipPopupRequestDTO();
            tipPopupRequestDTO.setBusinessUnit(businessUnitValue);
            tipPopupRequestDTO.setLetter(ncLetterValue);
            tipPopupRequestDTO.setPopupId(popupId);
            tipPopupRequestDTO.setrStatus("A");
            tipPopupRequestDTO.setModuleName("NC");
            tipPopupRequestDTO.setModuleSn(ncSnValue);
            TipPopupRequestResponseDTO popupRequestResponseDTO = commonCodeMaintService.getTipPopupData(tipPopupRequestDTO);

            if(!isNull(popupRequestResponseDTO) && !isNull(popupRequestResponseDTO.getNcGenericPop13List()) && !popupRequestResponseDTO.getNcGenericPop13List().isEmpty() ){
                if(!isNullorEmpty(popupRequestResponseDTO.getNcGenericPop13List().get(0).getDepartmentResp())){

                    String departmentResponsible = popupRequestResponseDTO.getNcGenericPop13List().get(0).getDepartmentResp();
                    String emailSent = popupRequestResponseDTO.getNcGenericPop13List().get(0).getEmailSent();
                    String LoginId = depertmentResponsibleActiveLoginIdMap.get(departmentResponsible);
                    if(!isNullorEmpty(LoginId) && !isNull(emailSent) && "F".equals(emailSent)){
                        String contents = "";
                        contents += "NC document "+nonconform.getNcnumber()+"<br>";
                        contents += "Part Number "+( isNull(nonconform.getNcPn()) ? "" : nonconform.getNcPn() )+"<br>";
                        contents += "Quantity NC "+nonconform.getNcQtyNc()+"<br>";
                        contents += "at Status " + statusCode + " <br>";
                        contents += "in Business Unit "+nonconform.getBusinessUnit()+"<br>";
                        contents += "NC Line Item: "+lineItemText+" <br>";
                        contents += "Department Believed Responsible: "+popupRequestResponseDTO.getNcGenericPop13List().get(0).getDepartmentResp()+" was charged with a nonconformance responsibility.<br>";
                        contents += "Last Action: "+ dateUtils.convertDateToString(nonconform.getDateModified(), "M/d/yyyy h:mm:ss a") +"<br><br>";

                        if(loginIdContentsMap.containsKey(LoginId)){
                            contents = loginIdContentsMap.get(LoginId) + contents;
                        }
                        loginIdContentsMap.put(LoginId, contents);
                        popupRequestResponseDTO.setPopupId(popupId);
                        popupRequestResponseDTO.getNcGenericPop13List().get(0).setEmailSent("T");
                        popupRequestResponseDTO.getNcGenericPop13List().get(0).setDateEmailSent(new Date());
                        commonCodeMaintService.saveTipPopupData(popupRequestResponseDTO);
                    }
                }
            }
        }

        loginIdContentsMap.forEach((loginId, contents) -> {
            GNotificationTemplate notificationTemplate = new GNotificationTemplate();
            notificationTemplate.setSubject("TIPQA Alert: NC Department Responsible Identified");
            notificationTemplate.setContent(contents);
            notificationTemplate.setContentText(contents);
            try {
                notificationTemplateService.writeEmailRecordForNc(
                        nonconform,
                        null,
                        null,
                        false,
                        loginId,
                        "",
                        false,
                        true,
                        false,
                        null,
                        notificationTemplate);
            } catch (Exception e) {
                throw new RuntimeException(e);
            }
        });

    }

    private BaseDTO validateDepartmentResponsibleNotDefault(long ncsn, String businessUnit, NcTypeHistDTO ncTypeHistObj, NonconformanceStatus originalStatus) {
        BaseDTO validationResult = new BaseDTO();
        try {
            if (!isPopup13Required(ncTypeHistObj, originalStatus)) {
                return validationResult;
            }
            List<NclineD> nclineDList = nonconformanceDAO.getNclinesD(ncsn, businessUnit);
            List<Ncline> nclineList = null;
            if(isNull(nclineDList) || nclineDList.isEmpty()){
                nclineList = nonconformanceDAO.getNclines(ncsn, businessUnit);
            }
            long popupId = EnumTypes.TIP_POPUPS_TYPES.NC_PREDISP_POPUP_13.getValue();
            List<?> linesToProcess = (nclineList != null) ? nclineList : nclineDList;
            for (Object lineObj : linesToProcess) {
                String businessUnitValue;
                String ncLetterValue;
                long ncSnValue;
                if (lineObj instanceof Ncline ncline) {
                    businessUnitValue = ncline.getBusinessUnit();
                    ncLetterValue = ncline.getNcLetter();
                    ncSnValue = ncline.getNcsn();
                } else {
                    NclineD nclineD = (NclineD) lineObj;
                    businessUnitValue = nclineD.getBusinessUnit();
                    ncLetterValue = nclineD.getNcLetter();
                    ncSnValue = nclineD.getNcsn();
                }

                TipPopupRequestDTO tipPopupRequestDTO = new TipPopupRequestDTO();
                tipPopupRequestDTO.setBusinessUnit(businessUnitValue);
                tipPopupRequestDTO.setLetter(ncLetterValue);
                tipPopupRequestDTO.setPopupId(popupId);
                tipPopupRequestDTO.setrStatus("A");
                tipPopupRequestDTO.setModuleName("NC");
                tipPopupRequestDTO.setModuleSn(ncSnValue);

                TipPopupRequestResponseDTO popupData = commonCodeMaintService.getTipPopupData(tipPopupRequestDTO);

                if (!isNull(popupData) && !isNull(popupData.getNcGenericPop13List()) && !popupData.getNcGenericPop13List().isEmpty()) {
                    String departmentResp = popupData.getNcGenericPop13List().get(0).getDepartmentResp();
                    if ("00 DEPT".equals(departmentResp)) {
                        validationResult.setMessage("DEPT_RESP_00_DEPT_WARNING");
                        validationResult.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                        return validationResult;
                    }
                }
            }
        } catch (Exception e) {
            logger.error("Error validating Department Responsible for NC {}", ncsn, e);
        }
        return validationResult;
    }

    private boolean isPopup13Required(NcTypeHistDTO ncTypeHistObj, NonconformanceStatus status) {
        if (ncTypeHistObj == null || status == null) {
            return false;
        }

        return switch (status) {
            case NEW, SPR -> "T".equals(ncTypeHistObj.getFrcCmpltNewPop());
            case WPD -> "T".equals(ncTypeHistObj.getFrcCmpltPrePop());
            case WD, WCL, CLS -> "T".equals(ncTypeHistObj.getFrcCmpltDisPop());
            case WCA -> "T".equals(ncTypeHistObj.getFrcCmpltDisPop()) || "T".equals(ncTypeHistObj.getFrcCmpltCaPop());
            default -> false;
        };
    }

    public void setMessage(BaseDTO response, BaseDTO newResponse) {
        String message = newResponse.getMessage();
        if (!isNullorEmpty(response.getMessage()) && newResponse.getMessageType().equals(EnumTypes.MESSAGE_TYPE.WARNING)) {
            message = response.getMessage().concat("%split%").concat(message);
        }
        response.setMessage(message);
        response.setMessageType(newResponse.getMessageType());
    }

    private void initiateAssigneeEmailNotification(List<NcTaskPlanDTO> ncTaskPlansFromDb, Nonconform nonconformRes, NcTypeHistDTO ncTypeHistObj) {
        if ("T".equals(ncTypeHistObj.getSendTaskEmailApproved())) {
            ncTaskPlansFromDb.sort(Comparator.comparing(NcTaskPlanDTO::getTaskSequence).thenComparing(NcTaskPlanDTO::getTaskCode));
            ncTaskPlansFromDb.stream().filter(ncTaskPlan -> !isNullorEmpty(ncTaskPlan.getAssignTo()))
                    .collect(groupingBy(NcTaskPlanDTO::getAssignTo)).forEach((assignTo, ncTaskPlanGroup) -> {
                List<String> taskCodeList = new ArrayList<>();
                for (NcTaskPlanDTO ncTaskPlan : ncTaskPlanGroup) {
                    taskCodeList.add(ncTaskPlan.getTaskCode());
                }
                notificationTemplateService.sendSingleTaskPlanEmailForNc(nonconformRes, ncTypeHistObj.getNotiTempltApproved(), assignTo, taskCodeList);
            });
        }
    }

    public void performClosingRitualsForLinkedRecords(NcProcessToNextStatusRequestDTO req, Nonconform ncRec, NcProcessToNextStatusResponseDTO response, List<String> businessUnitList, boolean isFromInterface) throws Exception{
        //Close ip if ModLink is ip
        NcTypeHistDTO ncTypeObj = ncTypeDAO.getNcTypeHistForBu(ncRec.getNcType(), ncRec.getNcTypeRev(), ncRec.getBusinessUnit());
        // Bug 1980050: (.17REL) Suppress NC Disposition Updates Back to Mod Linked Module does not work - If suppress is set to true then we should not update mod link record.
        // Bug 1922694: (18-Release) According to Jim's fededback  'Suppress NC Disposition Updates Back to Mod Linked Module' should only impact RI module.
            if (("IP").equals(ncRec.getModLinkFrom())) {
                String canCompleteIP = doIpModLinkClose(ncRec, isFromInterface, response);
                response.setMessage(canCompleteIP);
            } else if (("RI").equals(ncRec.getModLinkFrom()) && !"T".equals(ncTypeObj.getSuppressMrpDispUpdates())) {
                String canCompleteRI = doRiModLinkClose(ncRec, businessUnitList, req.getUserAcceptedAllWarnings());
                response.setMessage(canCompleteRI);
            } else if (("SN").equals(ncRec.getModLinkFrom())) {
                String canCompleteSn = doSnModLinkClose(ncRec, businessUnitList, isFromInterface);
                response.setMessage(canCompleteSn);
            }
    }

    private void resetRiMasterRelSkipLot(List<GCauseCodes> ncCauseCodes, Nonconform ncRec, String oldStatus, boolean fromInterface) throws Exception{
        RiSetup riSetup = riSetupDAO.getSiConfig(ncRec.getBusinessUnit());
        if(!isNull(riSetup) && !isNullorEmpty(ncRec.getNcSupplier()) && !isNullorEmpty(ncRec.getNcPn()) && "T".equals(riSetup.getSkipLotMrb()) && ("WCA".equals(ncRec.getNcStatus()) || "WCL".equals(ncRec.getNcStatus()) || "CLS".equals(ncRec.getNcStatus()))){
            HashMap<String, GCauseCodes> causeCodeMap = new HashMap<>();
            for(GCauseCodes gCauseCodes : ncCauseCodes){
                if(isNull(causeCodeMap.get(gCauseCodes.getCauseCode()))){
                    causeCodeMap.put(gCauseCodes.getCauseCode(), gCauseCodes);
                }
            }
            GBusinessUnit gBusinessUnit = businessUnitDAO.getGBusinessUnit(ncRec.getBusinessUnit());
            List<Ncline> nclineList = null;
            String partNumber = ncRec.getNcPn();
            String supplier = ncRec.getNcSupplier();
            String partRevision = ncRec.getNcPnRev();
            String siteCode = ncRec.getSiteCode();
            String partFamily = isNullorEmpty(ncRec.getPartFamily()) ? riSetup.getDfltKeyRelVal(): ncRec.getPartFamily();
            if("T".equals(riSetup.getIgnorePartRev()) || isNullorEmpty(partRevision)) {
                partRevision = riSetup.getSubstPartRev();
            }
            if(!"T".equals(gBusinessUnit.getActivateSupplierBySiteCode())) {
                siteCode = gBusinessUnit.getDefaultSiteCode();
            }
            String buForRiMaster;
            if("T".equals(gBusinessUnit.getControlInspectionsAtMbu()) && gBusinessUnit.getParentBu() != null) {
                buForRiMaster = gBusinessUnit.getParentBu();
            } else {
                buForRiMaster = gBusinessUnit.getBusinessUnit();
            }
            RiMaster riMaster = riMasterDAO.getRiMasterForSkipLot( partNumber,  supplier,  partRevision,  siteCode,  partFamily, buForRiMaster, gBusinessUnit.getActivateSupplierBySiteCode());
            if(!isNull(riMaster)){
                String loginId = !fromInterface ? userInfo.getLoginId() : EnumTypes.LOG_MESSAGE.SYSTEM.getValue();
                if("WCA".equals(ncRec.getNcStatus())){
                    nclineList = nonconformanceDAO.getNclines(ncRec.getNcsn(), ncRec.getBusinessUnit());
                    for(Ncline ncline: nclineList){
                        if(!isNullorEmpty(ncline.getCauseCode())){
                            GCauseCodes gCauseCodes = causeCodeMap.get(ncline.getCauseCode());
                            if(!isNull(gCauseCodes) && "T".equals(gCauseCodes.getResetSkipLot()) && "T".equals(gCauseCodes.getUpdateSkipLotWca())){
                                riMaster.setLotsSkipped(0L);
                                riMaster.setQualLotsCompl(0L);
                                riMasterDAO.saveRiMaster(riMaster, loginId);
                                break;
                            }
                        }
                    }
                }
                else if("WCL".equals(ncRec.getNcStatus()) || "CLS".equals(ncRec.getNcStatus())){
                    switch (oldStatus) {
                        case "WD":
                        case "WA":
                        case "WCL":
                            List<NclineD> nclineDList = nonconformanceDAO.getNclinesD(ncRec.getNcsn(), ncRec.getBusinessUnit());
                            for(NclineD nclineD: nclineDList){
                                if(!isNullorEmpty(nclineD.getCauseCode())){
                                    GCauseCodes gCauseCodes = causeCodeMap.get(nclineD.getCauseCode());
                                    if(!isNull(gCauseCodes) && "T".equals(gCauseCodes.getResetSkipLot()) &&  "WCL".equals(ncRec.getNcStatus()) ? "T".equals(gCauseCodes.getUpdateSkipLotWcl()) : "T".equals(gCauseCodes.getUpdateSkipLotCls())){
                                        riMaster.setLotsSkipped(0L);
                                        riMaster.setQualLotsCompl(0L);
                                        riMasterDAO.saveRiMaster(riMaster, loginId);
                                        break;
                                    }
                                }
                            }   break;
                        case "WCA":
                            List<NclineC> nclineCList = nonconformanceDAO.getNclinesCaCo(ncRec.getNcsn(), ncRec.getBusinessUnit());
                            for(NclineC nclineC: nclineCList){
                                if(!isNullorEmpty(nclineC.getCaCode())){
                                    GCauseCodes gCauseCodes = causeCodeMap.get(nclineC.getCaCode());
                                    if(!isNull(gCauseCodes) && "T".equals(gCauseCodes.getResetSkipLot()) &&  "WCL".equals(ncRec.getNcStatus()) ? "T".equals(gCauseCodes.getUpdateSkipLotWcl()) : "T".equals(gCauseCodes.getUpdateSkipLotCls())){
                                        riMaster.setLotsSkipped(0L);
                                        riMaster.setQualLotsCompl(0L);
                                        riMasterDAO.saveRiMaster(riMaster, loginId);
                                        break;
                                    }
                                }
                            }   break;
                        default:
                            nclineList = nonconformanceDAO.getNclines(ncRec.getNcsn(), ncRec.getBusinessUnit());
                            for(Ncline ncline: nclineList){
                                if(!isNullorEmpty(ncline.getCauseCode())){
                                    GCauseCodes gCauseCodes = causeCodeMap.get(ncline.getCauseCode());
                                    if(!isNull(gCauseCodes) && "T".equals(gCauseCodes.getResetSkipLot()) && "WCL".equals(ncRec.getNcStatus()) ? "T".equals(gCauseCodes.getUpdateSkipLotWcl()) : "T".equals(gCauseCodes.getUpdateSkipLotCls())){
                                        riMaster.setLotsSkipped(0L);
                                        riMaster.setQualLotsCompl(0L);
                                        riMasterDAO.saveRiMaster(riMaster, loginId);
                                        break;
                                    }
                                }
                            }
                            break;
                    }
                }
            }
        }
    }

    private boolean isPopup75valid(Nonconform ncRecord, NcProcessToNextStatusResponseDTO response, NcTypeHistDTO ncTypeHistObj){
        boolean isValid = true;
        if(ncTypeHistObj.getTypePrePopup() == 75 && "T".equals(ncTypeHistObj.getFrcCmpltPrePop())){
            List<NcTracePopupDetailInfoDTO> popUp75PnList = ncTracePopupDAO.getNcTracePopupDetailInfo(ncRecord.getBusinessUnit(), ncRecord.getNcsn());
            if(isNull(popUp75PnList) || popUp75PnList.isEmpty()){
                isValid = false;
                response.setMessage("THE_PRE_DISPOSITION_POP_UP_MUST_BE_COMPLETED_BEFORE_PROCESSING_PAST_WPD");
            }
        }
        return isValid;
    }

    public Nonconform updateNc(Session session, Nonconform updates, String agingMemo, boolean updateEscalation, String subscriptionNotificationType, String ccLoginId, boolean doNotification, boolean isProcessing) throws Exception {
        Nonconform fetched = nonconformanceDAO.getNonconformance(session, updates.getNcsn(), updates.getBusinessUnit());
        updates.setRevision(fetched.getRevision()); //lgh: trust the database over what was passed in. Set before we compare values.

        long revision = fetched.getRevision() + 1; //lgh: trust the database over what was passed in.
        updates.setNonconformPk(fetched.getNonconformPk());

        String previousResp = fetched.getNcWhoResp();
        String previousStatus = fetched.getNcStatus();
        String[] ignorePropertiesArr = getNullPropertyNames(updates);
        //mob 4/5/16 #32246: Exclude ncDateCreat during updateRelation; it doesn't need to be updated and causes data loss.
        if (fetched.getRevision() > 0) {
            ignorePropertiesArr = (String[])ArrayUtils.addAll(getNullPropertyNames(updates), new String[]{"ncDateCreat","ncDateCca","ncDateAppr","ncDateCls","ncDateDis"});
        }

        BeanUtils.copyProperties(updates, fetched, ignorePropertiesArr);

        fetched.setNcDeptResp(updates.getNcDeptResp()); // to set null when updates's nc dept resp is null.
        fetched.setRevision(revision);
        fetched.setDateModified(utilDAO.getCurrentUTCDate());
        fetched.setWhoModified(userInfo.getLoginId());
        if (updateEscalation) {
            if (updates.getNextEscDate() == null) {
                fetched.setNextEscDate(null);
            }
            if (isNullorEmpty(updates.getLastEscLoginid())) {
                fetched.setLastEscLoginid("");
            }
        }

        nonconformanceDAO.writeNonconformance(session, fetched, false);

        if (!previousStatus.equals(fetched.getNcStatus()) || !previousResp.equals(fetched.getNcWhoResp())) {
            agingService.saveAgingInfo(session, "NC", fetched.getNcsn(), previousStatus, fetched.getNcStatus(),
                                    fetched.getNcWhoResp(), fetched.getNcDeptResp(), fetched.getNcRev(),
                                    agingMemo, userInfo.getLoginId(), fetched.getBusinessUnit());
        }

        if (doNotification) {
            NcTypeHistDTO ncTypeObj = ncTypeDAO.getNcTypeHistForBu(session, fetched.getNcType(), fetched.getNcTypeRev(), fetched.getBusinessUnit());
            GBusinessUnit gBusinessUnit = businessUnitDAO.getGBusinessUnit(updates.getBusinessUnit());
            if((ncTypeObj.getUseEmailForNc() == null || ncTypeObj.getUseEmailForNc().isEmpty()) && gBusinessUnit != null) {
                ncTypeObj.setUseEmailForNc(gBusinessUnit.getUseEmailForNc());
            }
            if("T".equals(ncTypeObj.getUseEmailForNc())) {
                String notificationDesc = "";
                switch( subscriptionNotificationType ) {
                    case "REASSIGN":
                    case "PROCESS":
                        notificationDesc = ncTypeObj.getNotiTempltReassigned();
                        break;
                    default:
                        break;
                }

                notificationTemplateService.writeEmailRecordForNc(session, fetched, notificationDesc, "", false, "", ccLoginId, isProcessing, false, false, null);
            }
        }
        return fetched;
    }

    public Nonconform updateNc(Nonconform updates, String agingMemo, boolean updateEscalation, String subscriptionNotificationType,
                               String ccLoginId, boolean doNotification, boolean isProcessing) throws Exception {
        return  updateNc(updates, agingMemo, updateEscalation, subscriptionNotificationType, ccLoginId, doNotification, false, isProcessing);
    }

    public Nonconform updateNc(Nonconform updates, String agingMemo, boolean updateEscalation, String subscriptionNotificationType,
                   String ccLoginId, boolean doNotification, boolean fromInterface, boolean isProcessing) throws Exception {

        Nonconform fetched = nonconformanceDAO.getNonconformance(updates.getNcsn(), updates.getBusinessUnit());
        updates.setRevision(fetched.getRevision()); //lgh: trust the database over what was passed in. Set before we compare values.

        long revision = fetched.getRevision() + 1; //lgh: trust the database over what was passed in.
        updates.setNonconformPk(fetched.getNonconformPk());
        String loginId = fromInterface ? EnumTypes.LOG_MESSAGE.SYSTEM.getValue() : userInfo.getLoginId();
        String previousResp = fetched.getNcWhoResp();
        String previousStatus = fetched.getNcStatus();
        String[] ignorePropertiesArr = getNullPropertyNames(updates);
        //mob 4/5/16 #32246: Exclude ncDateCreat during updateRelation; it doesn't need to be updated and causes data loss.
        if (fetched.getRevision() > 0) {
            ignorePropertiesArr = (String[])ArrayUtils.addAll(getNullPropertyNames(updates), new String[]{"ncDateCreat"});
        }

        BeanUtils.copyProperties(updates, fetched, ignorePropertiesArr);

        fetched.setRevision(revision);
        fetched.setDateModified(dateUtils.getCurrentUTCDate());
        fetched.setWhoModified(loginId);
        if (updateEscalation) {
            if (updates.getNextEscDate() == null) {
                fetched.setNextEscDate(null);
            }
            if (isNullorEmpty(updates.getLastEscLoginid())) {
                fetched.setLastEscLoginid("");
            }
        }

        if(TipUtils.isApprovalGroup(fetched.getNcWhoResp())) {
            fetched.setNcDeptResp(null); // approval groups don't have a dept num.
        } else {
            AcIdsBum acIdsBum = accessControlDAO.getAcIdsBumByLoginIdAndBusinessUnit(fetched.getNcWhoResp(), fetched.getBusinessUnit());
            String ncDeptResp = (acIdsBum != null) ? acIdsBum.getDeptNum() : null;
            fetched.setNcDeptResp(ncDeptResp);
        }

        nonconformanceDAO.updateNonconformance(fetched);

        if (!previousStatus.equals(fetched.getNcStatus()) || !previousResp.equals(fetched.getNcWhoResp())) {
            agingService.saveAgingInfo("NC", fetched.getNcsn(), previousStatus, fetched.getNcStatus(),
                                    fetched.getNcWhoResp(), fetched.getNcDeptResp(), fetched.getNcRev(),
                                    agingMemo, loginId, fetched.getBusinessUnit());
        }

        if (doNotification) {
            NcTypeHistDTO ncTypeObj = ncTypeDAO.getNcTypeHistForBu(fetched.getNcType(), fetched.getNcTypeRev(), fetched.getBusinessUnit());
            GBusinessUnit gBusinessUnit = businessUnitDAO.getGBusinessUnit(updates.getBusinessUnit());
            if((ncTypeObj.getUseEmailForNc() == null || ncTypeObj.getUseEmailForNc().isEmpty()) && gBusinessUnit != null) {
                ncTypeObj.setUseEmailForNc(gBusinessUnit.getUseEmailForNc());
            }
            if("T".equals(ncTypeObj.getUseEmailForNc())) {
                String notificationDesc = "";
                switch( subscriptionNotificationType ) {
                    case "REASSIGN":
                    case "PROCESS":
                        notificationDesc = ncTypeObj.getNotiTempltReassigned();
                        break;
                    default:
                        break;
                }

                notificationTemplateService.writeEmailRecordForNc(fetched, notificationDesc, "", false, "", ccLoginId, isProcessing, false, false, null, null);
            }
        }
        return fetched;
    }

    private Nonconform processNcToSPR(Nonconform aNonconformance, AcIdsBum acIdsBumObj, NcProcessToNextStatusResponseDTO response, NcTypeHistDTO ncTypeHistObj, NcProcessToNextStatusRequestDTO request, NcPwadmin ncPwadmin) throws Exception {
        //TODO all other tasks to get to SPR
        if (!validateTaskPlan(aNonconformance, ncTypeHistObj, response, request)) {
            return aNonconformance;
        }

        aNonconformance.setNcStatus("SPR");

        if (!request.isWhoRespChangedFromMassReassModal()) {
            String autoAssignTo = getConditionalAssignTo(aNonconformance, ncTypeHistObj.getAutoAssignAuthorSpr(),
                    ncTypeHistObj.getAutoAssignBuyerSpr(), ncTypeHistObj.getAutoAssignPlannerSpr(), ncTypeHistObj.getDfltSupvr());

            if (!isNullorEmpty(autoAssignTo)) {
                aNonconformance.setNcWhoResp(request.getNcWhoResp());
            } else if ("T".equals(ncPwadmin.getSprvsrApprReq())) {
                aNonconformance.setNcWhoResp(acIdsBumObj.getSupervisor());
            }
        }

        //Set next escalation date
        if(ncTypeHistObj.getEscNotifySpr()!= null){
            aNonconformance.setNextEscDate(nextDateInRange.calculateNextDate(dateUtils.getCurrentUTCDate(), ncTypeHistObj.getEscNotifySpr(), aNonconformance.getBusinessUnit()));
            aNonconformance.setLastEscLoginid("");
        } else {
            aNonconformance.setNextEscDate(null);
            aNonconformance.setLastEscLoginid("");
        }
        return aNonconformance;
    }


    private Nonconform processNcToWCA(Nonconform aNonconformance, AcIdsBum acIdsBumObj, NcProcessToNextStatusResponseDTO response,
                                      NcTypeHistDTO ncTypeHistObj, List<GCauseCodes> ncCauseCodes, NcProcessToNextStatusRequestDTO req) throws Exception {
        if (!validateTaskPlan(aNonconformance, ncTypeHistObj, response, req)) {
            return aNonconformance;
        }

        List<Ncline> nclineList = nonconformanceDAO.getNclines(aNonconformance.getNcsn(), aNonconformance.getBusinessUnit());
        if(nclineList == null || nclineList.isEmpty()){
            response.setMessage("Nclines Detail Type 1 do not exist for Nonconformance: "+aNonconformance.getNcnumber());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            return aNonconformance;
        } else if (!isNullorEmpty(response.getMessage()) || req.isOnlyValidating()) {
            return aNonconformance;
        } else {
           insertIntoNclineCFromNcline(nclineList, ncCauseCodes, ncTypeHistObj);
        }

        aNonconformance.setNcStatus("WCA");
        //Set next escalation date
        if(ncTypeHistObj.getEscNotifyWca()!= null){
            aNonconformance.setNextEscDate(nextDateInRange.calculateNextDate(dateUtils.getCurrentUTCDate(), ncTypeHistObj.getEscNotifyWca(), aNonconformance.getBusinessUnit()));
            aNonconformance.setLastEscLoginid("");
        } else {
            aNonconformance.setNextEscDate(null);
            aNonconformance.setLastEscLoginid("");
        }
        if("T".equals(ncTypeHistObj.getMoveCcaToCls())){
            Date dbDate = dateUtils.getCurrentUTCDate();
            if(isNull(aNonconformance.getNcDatePre())){
                aNonconformance.setNcDatePre(dbDate);
            }
            if(isNull(aNonconformance.getNcDateDis())){
                aNonconformance.setNcDateDis(dbDate);
            }
            if(isNull(aNonconformance.getNcDateAppr())){
                aNonconformance.setNcDateAppr(dbDate);
            }
        }
        //aNonconformance.setNcWhoResp(acIdsBumObj.getSupervisor());
        return aNonconformance;
    }

    private Nonconform processNcToWPD(Nonconform aNonconformance, AcIdsBum acIdsBumObj, NcProcessToNextStatusResponseDTO response,
                                      NcTypeHistDTO ncTypeHistObj, NcProcessToNextStatusRequestDTO req) throws Exception {
        if (!validateTaskPlan(aNonconformance, ncTypeHistObj, response, req)) {
            return aNonconformance;
        }

        aNonconformance.setNcStatus("WPD");
        //aNonconformance.setNcWhoResp(acIdsBumObj.getSupervisor());
        //Set next escalation date
        if(ncTypeHistObj.getEscNotifyWpd()!= null){
            aNonconformance.setNextEscDate(nextDateInRange.calculateNextDate(dateUtils.getCurrentUTCDate(), ncTypeHistObj.getEscNotifyWpd(), aNonconformance.getBusinessUnit()));
            aNonconformance.setLastEscLoginid("");
        } else {
            aNonconformance.setNextEscDate(null);
            aNonconformance.setLastEscLoginid("");
        }
        if(isNull(aNonconformance.getNcDateCca()) && !"T".equals(ncTypeHistObj.getMoveCcaToCls())){
            aNonconformance.setNcDateCca(dateUtils.getCurrentUTCDate());
        }
        return aNonconformance;
    }

    private void autoPopulateNCLINE_DFromNCLINE_C(Nonconform ncRec, NcTypeHistDTO ncTypeHist) throws Exception {
        if (!"F".equals(ncTypeHist.getEditCauseOnDispTab())) {
            return;
        }
        List<NclineC> nclineCList = nonconformanceDAO.getNclinesCaCo(ncRec.getNcsn(), ncRec.getBusinessUnit());
        List<NclineD> nclineDList = nonconformanceDAO.getNclinesD(ncRec.getNcsn(), ncRec.getBusinessUnit());
        for (NclineC nclineC : nclineCList) {
            if (!isNullorEmpty(nclineC.getCaCode())) {
                String letterCauseCode = nclineC.getCaCode();
                String letter = nclineC.getNcLetter();
                for (NclineD nclineD : nclineDList) {
                    if (letter.equals(nclineD.getNcLetter()) && 
                        !letterCauseCode.equals(nclineD.getCauseCode())) {
                        nclineD.setCauseCode(letterCauseCode);
                        nclineD.setLoginid(userInfo.getLoginId());
                        nclineD.setNdate(dateUtils.getCurrentUTCDate());
                        nonconformanceDAO.saveNcLineD(nclineD);
                    }
                }
            }
        }
    }

    private Nonconform processNcToWD(Nonconform aNonconformance, AcIdsBum acIdsBumObj, NcProcessToNextStatusResponseDTO response,
                                     NcTypeHistDTO ncTypeHistObj, List<GCauseCodes> ncCauseCodes, NcProcessToNextStatusRequestDTO req) throws Exception {
        if (!validateTaskPlan(aNonconformance, ncTypeHistObj, response, req)) {
            return aNonconformance;
        }

        List<NclineC> nclineCList = nonconformanceDAO.getNclinesCaCo(aNonconformance.getNcsn(), aNonconformance.getBusinessUnit());
        if ("F".equals(ncTypeHistObj.getMoveCcaToCls()) && (nclineCList == null || nclineCList.isEmpty())) {
            List<Ncline> nclineList = nonconformanceDAO.getNclines(aNonconformance.getNcsn(), aNonconformance.getBusinessUnit());
            insertIntoNclineCFromNcline(nclineList, ncCauseCodes, ncTypeHistObj);
            nclineCList = nonconformanceDAO.getNclinesCaCo(aNonconformance.getNcsn(), aNonconformance.getBusinessUnit());
        }

        if ("T".equals(ncTypeHistObj.getActivateDispositionManager())) {
            for (NclineC nclineC : nclineCList) {
                Long ncsn = aNonconformance.getNcsn();
                String ncLetter = nclineC.getNcLetter();
                String ncLine = nclineC.getNcLetter();
                String businessUnit = aNonconformance.getBusinessUnit();
                String actionComplete = "F";
                String inspectionComplete = "F";
                Long revision = 0L;
                Long attachmentGrpActionNeeded = 0L;
                Long attachmentGrpActionTaken = 0L;
                String whoModified = aNonconformance.getWhoModified();
                nonconformanceDispositionManagerDAO.insertDispositionManager(ncsn, ncLetter, ncLine, businessUnit, actionComplete, inspectionComplete, revision, attachmentGrpActionNeeded, attachmentGrpActionTaken, whoModified, null, null, null);
            }
        }

        aNonconformance.setNcStatus("WD");
//        aNonconformance.setNcWhoResp(acIdsBumObj.getSupervisor());
        //Set next escalation date
        if(ncTypeHistObj.getEscNotifyWd()!= null){
            aNonconformance.setNextEscDate(nextDateInRange.calculateNextDate(dateUtils.getCurrentUTCDate(), ncTypeHistObj.getEscNotifyWd(), aNonconformance.getBusinessUnit()));
            aNonconformance.setLastEscLoginid("");
        } else {
            aNonconformance.setNextEscDate(null);
            aNonconformance.setLastEscLoginid("");
        }
        Date dbDate = dateUtils.getCurrentUTCDate();
        if(isNull(aNonconformance.getNcDateCca()) && !"T".equals(ncTypeHistObj.getMoveCcaToCls())){
            aNonconformance.setNcDateCca(dbDate);
        }
        if(isNull(aNonconformance.getNcDatePre())){
            aNonconformance.setNcDatePre(dbDate);
        }

        if (!req.isOnlyValidating() && isNullorEmpty(response.getMessage())) {
            autoPopulateNCLINE_DFromNCLINE_C(aNonconformance, ncTypeHistObj);
        }

        return aNonconformance;
    }

    private NcProcessToNextStatusResponseDTO checkForApprovalGrp(Nonconform aNonconformance, AcIdsBum acIdsBumObj, NcProcessToNextStatusResponseDTO response,
                                                                 NcTypeHistDTO ncTypeHistObj, NcProcessToNextStatusRequestDTO req, Boolean excludeConditionalGroups) throws Exception {
        if(isNull(acIdsBumObj) || isNull(response)) {
            throw new IllegalArgumentException("Acids or the response DTO is null or empty");
        }
        NcProcessToNextStatusResponseDTO ncProcessToNextStatusResponseDTO = new NcProcessToNextStatusResponseDTO();
        List<String> businessUnitList;
        if(req.isFromInterface()) {
            businessUnitList = businessUnitService.getBusinessUnitList(aNonconformance.getBusinessUnit());
        } else {
            businessUnitList = businessUnitService.getChildParentBusinessUnitList(aNonconformance.getBusinessUnit());
        }
        List<String> dispositionList = new ArrayList<>();
        //we only want to take pre-disposition code into account only if WD status is not active for the nc type used
        //change made from if(aNonconformance.getNcStatus().equals("WD")) to if("T".equals(ncTypeHistObj.getActivateDis()))
        //change made for TFS-2382134
        if("T".equals(ncTypeHistObj.getActivateDis())){
            List<NclineD> nclineDList = nonconformanceDAO.getNclinesD(aNonconformance.getNcsn(), aNonconformance.getBusinessUnit());
            if(!isNull(nclineDList) && !nclineDList.isEmpty()){
                for(NclineD nclineD: nclineDList){
                    if(!isNullorEmpty(nclineD.getDisposition())){
                        dispositionList.add(nclineD.getDisposition());
                    }
                }
            }
        } else {
            List<Ncline> nclinesList = nonconformanceDAO.getNclines(aNonconformance.getNcsn(), aNonconformance.getBusinessUnit());
            if(!isNull(nclinesList) && !nclinesList.isEmpty()){
                for(Ncline ncline: nclinesList){
                    if(!isNullorEmpty(ncline.getDisposition())){
                        dispositionList.add(ncline.getDisposition());
                    }
                }
            }
        }
        List<NcApprovals> approvalGroups = null;
        Boolean conditionalGroupReqsMet = false;
        if(!isNull(dispositionList) && !dispositionList.isEmpty()){
            approvalGroups = nonconformanceDAO.getNcApprovalGroups(businessUnitList, aNonconformance.getNcType(), dispositionList, req.getLocateCode(),
                    req.isEnableApprovalByLocateCode(), excludeConditionalGroups);
            if(aNonconformance.getPartExtendedCost() != null && !(aNonconformance.getPartExtendedCost().compareTo(BigDecimal.ZERO) == 0) && excludeConditionalGroups) {
                conditionalGroupReqsMet = nonconformanceDAO.checkForConditionalGroups(businessUnitList, aNonconformance.getNcType(), dispositionList, req.getLocateCode(),
                        req.isEnableApprovalByLocateCode(), aNonconformance.getPartExtendedCost());
            }
        }

        if(ncTypeHistObj.getBypassStatusWa().equals("F") && ((isNull(approvalGroups)|| approvalGroups.isEmpty()) && !conditionalGroupReqsMet) && !req.isIsCreateApprovalGroup()){
              ncProcessToNextStatusResponseDTO.setIsCreateApprovalGroup(true);
        }else{
            ncProcessToNextStatusResponseDTO.setApprovalGroups(approvalGroups);
        }
        ncProcessToNextStatusResponseDTO.setConditionalGroupReqsMet(conditionalGroupReqsMet);
       return ncProcessToNextStatusResponseDTO;
    }

    boolean validateExtendedCostRelation(BigDecimal partExtCost, BigDecimal maxExtCost, BigDecimal minExtCost){
        if(maxExtCost != null && minExtCost != null && ((partExtCost.compareTo(maxExtCost) == -1) || (partExtCost.compareTo(maxExtCost) == 0))
                && ((partExtCost.compareTo(minExtCost) == 1) || (partExtCost.compareTo(minExtCost) == 0))) {
            return true;
        } else if(maxExtCost != null && minExtCost == null && ((partExtCost.compareTo(maxExtCost) == -1) || (partExtCost.compareTo(maxExtCost) == 0))) {
            return true;
        } else if(minExtCost != null && maxExtCost == null && ((partExtCost.compareTo(minExtCost) == 1) || (partExtCost.compareTo(minExtCost) == 0))) {
            return true;
        }
        return false;
    }

    void addAdditionalApprovals(Nonconform aNonconformance, Set<String>approvalsWithoutDuplicates, List<String> businessUnitList,
                                AcIdsBum acIdsBumObj, NcProcessToNextStatusResponseDTO response, NcTypeHistDTO ncTypeHistObj,
                                NcProcessToNextStatusRequestDTO req) throws Exception {
        NcProcessToNextStatusResponseDTO approvalResponse = checkForApprovalGrp(aNonconformance, acIdsBumObj, response, ncTypeHistObj, req, false);
        List<NcApprovals> approvalGroupsList = approvalResponse.getApprovalGroups();
        if(approvalGroupsList != null) {
            for (NcApprovals approvalGroups : approvalGroupsList) {
                if (!approvalsWithoutDuplicates.contains(approvalGroups.getApprovalGroup()) &&
                        validateExtendedCostRelation(aNonconformance.getPartExtendedCost(),
                                approvalGroups.getMaximumExtendedCost(), approvalGroups.getMinimumExtendedCost())) {
                    NcAppr ncAppr = new NcAppr();
                    ncAppr.setNcsn(aNonconformance.getNcsn());
                    ncAppr.setPresp(approvalGroups.getApprovalGroup());
                    if (approvalGroups.getDisposition() != null) {
                        GDispCodes gDispositionCode = dispositionCodesDAO.getActiveDisposition(approvalGroups.getDisposition(), businessUnitList);
                        ncAppr.setMarkNoNaAppr(gDispositionCode.getMarkNoNaAppr());
                    }
                    ncAppr.setRevision(aNonconformance.getNcRev());
                    ncAppr.setBusinessUnit(aNonconformance.getBusinessUnit());
                    ncAppr.setAsmntOrder(approvalGroups.getAsmntOrder());
                    nonconformanceDAO.saveNcAppr(ncAppr);
                    approvalsWithoutDuplicates.add(approvalGroups.getApprovalGroup());
                }
            }
        }
    }

    private Nonconform processNcToWA(Nonconform aNonconformance, AcIdsBum acIdsBumObj, NcProcessToNextStatusResponseDTO response, NcTypeHistDTO ncTypeHistObj, List<NcApprovals> approvalGroups, NcProcessToNextStatusRequestDTO req, List<GCauseCodes> ncCauseCodes, Boolean isProcessing) throws Exception {
        if (ncTypeHistObj.getBypassStatusWa().equals("T") && (isNull(approvalGroups) || approvalGroups.isEmpty()) && isProcessing) {
            processNcToWCL(aNonconformance, acIdsBumObj, response, ncTypeHistObj, ncCauseCodes, req);
            return aNonconformance;
        }

        aNonconformance.setNcStatus("WA");
        Date dbDate = dateUtils.getCurrentUTCDate();
        if(isNull(aNonconformance.getNcDateCca()) && !"T".equals(ncTypeHistObj.getMoveCcaToCls())){
            aNonconformance.setNcDateCca(dbDate);
        }
        if(isNull(aNonconformance.getNcDatePre())){
            aNonconformance.setNcDatePre(dbDate);
        }
        if(isNull(aNonconformance.getNcDateDis())){
            aNonconformance.setNcDateDis(dbDate);
        }
        List<String> businessUnitList;
        if(req.isFromInterface()) {
            businessUnitList = businessUnitService.getBusinessUnitList(aNonconformance.getBusinessUnit());
        } else {
            businessUnitList = businessUnitService.getChildParentBusinessUnitList(aNonconformance.getBusinessUnit());
        }
        if ((!isNull(approvalGroups) && !approvalGroups.isEmpty()) || !isNullorEmpty(req.getNcWhoResp())) {
            boolean found = false;
            long lastAsmntOrder = 1;
            if(!isNullorEmpty(req.getNcWhoResp()) && !isNullorEmpty(req.getApprGroup())) {
                reassignNc(null, aNonconformance, aNonconformance.getBusinessUnit(), ncTypeHistObj, req.getNcWhoResp(), null, isProcessing);
                found = true;

            }
            boolean initialGroupWasAdded = false;
            if(!isNullorEmpty(req.getNcWhoResp()) && !isNullorEmpty(req.getGroupId())){
                Boolean markNoNaAppr = nonconformanceDAO.getMarkNoNaAppr(null, aNonconformance.getNcsn(),
                        aNonconformance.getBusinessUnit(), businessUnitList);
                NcAppr ncAppr = new NcAppr();
                ncAppr.setNcsn(aNonconformance.getNcsn());
                ncAppr.setPresp(req.getGroupId());
                ncAppr.setRevision(aNonconformance.getNcRev());
                ncAppr.setBusinessUnit(aNonconformance.getBusinessUnit());
                ncAppr.setMarkNoNaAppr(markNoNaAppr ? "T" : "F");
                nonconformanceDAO.saveNcAppr(ncAppr);
                initialGroupWasAdded = true;
                //ncApprList.put(req.getGroupId(),ncAppr);
            }
            if (!isNull(approvalGroups)) {
                Set<String> approvalsWithoutDuplicates = new HashSet<>();
                for (int i = 0; i < approvalGroups.size(); i++) {
                    if(!approvalsWithoutDuplicates.contains(approvalGroups.get(i).getApprovalGroup())) {
                        GBusinessUnit gBusinessUnit = businessUnitDAO.getGBusinessUnit(aNonconformance.getBusinessUnit());
                        if((ncTypeHistObj.getUseEmailForNc() == null || ncTypeHistObj.getUseEmailForNc().isEmpty()) && gBusinessUnit != null) {
                            ncTypeHistObj.setUseEmailForNc(gBusinessUnit.getUseEmailForNc());
                        }
                        //Reassign to fist approval group in list
                        if (!found && isNullorEmpty(req.getNcWhoResp())) {
                            reassignNc(null, aNonconformance, aNonconformance.getBusinessUnit(), ncTypeHistObj, approvalGroups.get(i).getApprovalGroup(), null, true);
                            found = true;
                        }
                        if ( i != 0 && ncTypeHistObj.getActivateParallelEmails().equals("T") && "T".equals(ncTypeHistObj.getUseEmailForNc())) {
                            notificationTemplateService.writeEmailRecordForNc(aNonconformance, ncTypeHistObj.getNotiTempltReassigned(), null, false, approvalGroups.get(i).getApprovalGroup(), "", false, true, true, null, null);
                        }
                        NcAppr ncAppr = new NcAppr();
                        ncAppr.setNcsn(aNonconformance.getNcsn());
                        ncAppr.setPresp(approvalGroups.get(i).getApprovalGroup());
                        if (approvalGroups.get(i).getDisposition() != null) {
                            GDispCodes gDispositionCode = dispositionCodesDAO.getActiveDisposition(approvalGroups.get(i).getDisposition(), businessUnitList);
                            ncAppr.setMarkNoNaAppr(gDispositionCode.getMarkNoNaAppr());
                        }
                        ncAppr.setRevision(aNonconformance.getNcRev());
                        ncAppr.setBusinessUnit(aNonconformance.getBusinessUnit());
                        ncAppr.setAsmntOrder(approvalGroups.get(i).getAsmntOrder());
                        if(!isNull(approvalGroups.get(i).getAsmntOrder()) && approvalGroups.get(i).getAsmntOrder() > lastAsmntOrder){
                            lastAsmntOrder = approvalGroups.get(i).getAsmntOrder();
                        }
                        nonconformanceDAO.saveNcAppr(ncAppr);
                        approvalsWithoutDuplicates.add(approvalGroups.get(i).getApprovalGroup());
                    }
                }
                if(aNonconformance.getPartExtendedCost() != null && !(aNonconformance.getPartExtendedCost().compareTo(BigDecimal.ZERO) == 0)) {
                    if(initialGroupWasAdded) {
                        approvalsWithoutDuplicates.add(req.getGroupId());
                    }
                    addAdditionalApprovals(aNonconformance,approvalsWithoutDuplicates, businessUnitList, acIdsBumObj, response, ncTypeHistObj, req);
                }

            }
        } else {
            Set<String> approvalsWithoutDuplicates = new HashSet<>();
            if (isNull(approvalGroups) || approvalGroups.isEmpty()) {
                NcAppr ncAppr = new NcAppr();
                ncAppr.setNcsn(req.getNcsn());
                if (req.isIsCreateApprovalGroup()) {
                    ncAppr.setPresp(req.getGroupId());
                    approvalsWithoutDuplicates.add(req.getGroupId());
                } else {
                    ncAppr.setPresp(aNonconformance.getNcInspector());
                    approvalsWithoutDuplicates.add(aNonconformance.getNcInspector());
                }
                ncAppr.setRevision(aNonconformance.getNcRev());
                ncAppr.setBusinessUnit(aNonconformance.getBusinessUnit());
                ncAppr.setAsmntOrder(0L);
                nonconformanceDAO.saveNcAppr(ncAppr);
            }
            if(aNonconformance.getPartExtendedCost() != null && !(aNonconformance.getPartExtendedCost().compareTo(BigDecimal.ZERO) == 0)) {
                addAdditionalApprovals(aNonconformance,approvalsWithoutDuplicates, businessUnitList, acIdsBumObj, response, ncTypeHistObj, req);
            }
            if (!req.isWhoRespChangedFromMassReassModal()) {
                String autoAssignTo = getConditionalAssignTo(aNonconformance, ncTypeHistObj.getAutoAssignAuthorWa(), ncTypeHistObj.getAutoAssignBuyerWa(), ncTypeHistObj.getAutoAssignPlannerWa(), "");
                if (!isNullorEmpty(autoAssignTo)) {
                    //reasign to auto assign loginId
                    reassignNc(null, aNonconformance, aNonconformance.getBusinessUnit(), ncTypeHistObj, autoAssignTo, null, true);
                } else {
                    //If no auto assign is enabled then reassign NC to first row of approval list
                    if (req.isIsCreateApprovalGroup()) {
                        reassignNc(null, aNonconformance, aNonconformance.getBusinessUnit(), ncTypeHistObj, req.getNcWhoResp(), null, isProcessing);
                    } else {
                        reassignNc(null, aNonconformance, aNonconformance.getBusinessUnit(), ncTypeHistObj, aNonconformance.getNcInspector(), null, isProcessing);
                    }
                }
            }

        }
        if(ncTypeHistObj.getEscNotifyWa()!= null){
            aNonconformance.setNextEscDate(nextDateInRange.calculateNextDate(dateUtils.getCurrentUTCDate(), ncTypeHistObj.getEscNotifyWa(), aNonconformance.getBusinessUnit()));
            aNonconformance.setLastEscLoginid("");
        } else {
            aNonconformance.setNextEscDate(null);
            aNonconformance.setLastEscLoginid("");
        }
        return aNonconformance;

    }

    private Nonconform processNcToWCL(Nonconform aNonconformance, AcIdsBum acIdsBumObj, NcProcessToNextStatusResponseDTO response,
                                      NcTypeHistDTO ncTypeHistObj, List<GCauseCodes> ncCauseCodes, NcProcessToNextStatusRequestDTO req) throws SQLException, IllegalAccessException, InvocationTargetException{
        if (!validateTaskPlan(aNonconformance, ncTypeHistObj, response, req)) {
            return aNonconformance;
        } else {
            insertDataInIntermediateStatses(aNonconformance, false, ncCauseCodes, ncTypeHistObj);
        }

        List<NclineD> nclineDList = nonconformanceDAO.getNclinesD(aNonconformance.getNcsn(), aNonconformance.getBusinessUnit());
        if(nclineDList == null || nclineDList.isEmpty()){
            response.setMessage("NCLINE_D_IS_EMPTY");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
            return aNonconformance;
        } else if (!isNullorEmpty(response.getMessage()) || req.isOnlyValidating()) {
            return aNonconformance;
        }

        // Insert serial numbers if paramter is active
        if(ncTypeHistObj.getAutoAllocateSnAtWcl().equals("T")){
            BigDecimal physicalQtyLeft = aNonconformance.getNcQtyNc();
            List<NcSerialDisp> ncSerialDispList = nonconformanceDAO.getNcSerialDispList(aNonconformance.getNcsn(), aNonconformance.getBusinessUnit());
            NcLetterLineNumberComparator lineNumberComparator = new NcLetterLineNumberComparator();
            Comparator<NcSerialDisp> comparator = (NcSerialDisp x, NcSerialDisp y) -> lineNumberComparator.compare(x.getNcLetter(), x.getLineNumber(), y.getNcLetter(), y.getLineNumber());
            Collections.sort(ncSerialDispList, comparator);
            List<Long> usedSerials = new ArrayList<>();

            List<NcSerialCls> saveOrUpdateList = new ArrayList<>();
            List<NcSerialCls> ncSerialClsList = nonconformanceDAO.getNcSerialClsList(aNonconformance.getNcsn(), aNonconformance.getBusinessUnit());
            for (NcSerialDisp ncSerialDisp: ncSerialDispList) {
                if(!usedSerials.contains(ncSerialDisp.getNcTransactSn())) {
                    NcSerialCls record = null;
                    if (ncSerialClsList != null) {
                        for (NcSerialCls x : ncSerialClsList) {
                            if (x.getNcsn() == ncSerialDisp.getNcsn()
                                    && x.getNcLetter().equals(ncSerialDisp.getNcLetter())
                                    && x.getNcTransactSn() == ncSerialDisp.getNcTransactSn()
                                    && x.getBusinessUnit().equals(ncSerialDisp.getBusinessUnit())
                                    && x.getLineNumber() == ncSerialDisp.getLineNumber()) {
                                record = x;
                                break;
                            }

                        }
                    }
                    if(record == null) {
                        record = new NcSerialCls();
                    }
                    BigDecimal physicalQty;
                    if (ncSerialDisp.getQuantity().compareTo(physicalQtyLeft) < 0) {
                        physicalQty = ncSerialDisp.getQuantity();
                        physicalQtyLeft = physicalQtyLeft.subtract(ncSerialDisp.getQuantity());
                    } else {
                        physicalQty = physicalQtyLeft;
                        physicalQtyLeft = BigDecimal.ZERO;
                    }
                    if (physicalQty.compareTo(BigDecimal.ZERO) > 0) {
                        record.setBusinessUnit(ncSerialDisp.getBusinessUnit());
                        record.setLineNumber(ncSerialDisp.getLineNumber());
                        record.setNcLetter(ncSerialDisp.getNcLetter());
                        record.setNcTransactSn(ncSerialDisp.getNcTransactSn());
                        record.setNcsn(ncSerialDisp.getNcsn());
                        record.setQuantity(physicalQty);
                        saveOrUpdateList.add(record);
                    }
                    usedSerials.add(record.getNcTransactSn());
                }
            }
            nonconformanceDAO.saveOrUpdateObjects(saveOrUpdateList);
        }
        aNonconformance.setNcStatus("WCL");
        Date dbDate = dateUtils.getCurrentUTCDate();
        if(isNull(aNonconformance.getNcDateCca())){
            aNonconformance.setNcDateCca(dbDate);
        }
        if(isNull(aNonconformance.getNcDatePre())){
            aNonconformance.setNcDatePre(dbDate);
        }
        if(isNull(aNonconformance.getNcDateDis())){
            aNonconformance.setNcDateDis(dbDate);
        }
        if(isNull(aNonconformance.getNcDateAppr())){
            aNonconformance.setNcDateAppr(dbDate);
        }
        //Set next escalation date
        if(ncTypeHistObj.getEscNotifyWcl()!= null){
            aNonconformance.setNextEscDate(nextDateInRange.calculateNextDate(dateUtils.getCurrentUTCDate(), ncTypeHistObj.getEscNotifyWcl(), aNonconformance.getBusinessUnit()));
            aNonconformance.setLastEscLoginid("");
        } else {
            aNonconformance.setNextEscDate(null);
            aNonconformance.setLastEscLoginid("");
        }
        //aNonconformance.setNcWhoResp(acIdsBumObj.getSupervisor());
        return aNonconformance;
    }

    /*
    private boolean isAssignedForTask(Nonconform nonconformance, NcTypeHistDTO ncTypeHistObj) {
        if("T".equals(ncTypeHistObj.getAutoAssignTaskplanWcl())) {
            String response = "";
            List<NcTaskPlan> ncTaskPlansFromDb = nonconformanceTaskDAO.getNcTaskPlansFromDb(nonconformance.getBusinessUnit(), nonconformance.getNcsn(), null, null);
            for (NcTaskPlan taskPlanData : ncTaskPlansFromDb){
                if (isNull(taskPlanData.getDateCompleted()) && isNull(taskPlanData.getDateInspected()) && !isNull(taskPlanData.getAssignTo()) ){
                    response = taskPlanData.getAssignTo();
                    break;
                }
            }
            if(response.equals(nonconformance.getNcWhoResp())) {
                return true;
            } else {
                return false;
            }
        } else {
            return false;
        }
    }*/

    public void processRIRecordTraceableConfigurationUpdate(RiRecord riRecord) throws Exception {
        processRIRecordTraceableConfigurationUpdate(riRecord, null);
    }

    public void processRIRecordTraceableConfigurationUpdate(RiRecord riRecord, Session session) throws Exception{
        SnSetupDTO snSetup = snSetupDAO.getSnSetup(riRecord.getBusinessUnit());
        if(isNullorEmpty(snSetup.getDfltScrapOpCode())) {
            return;
        }
        if(isNull(session)){
            session = sessionFactory.getCurrentSession();
        }
        List<RiTransact> riTransacts = riTransactDAO.getRiTransactByReceiver(riRecord.getBusinessUnit(), riRecord.getReceiverNum(), session);
        Set<String> serialNumberListForConfigUpdate = new HashSet<>();
        Set<String> alreadyScrappedSerialNumberList = alreadyScrappedInLinkedNc(riRecord.getRisn(), "RI", riRecord.getBusinessUnit(), session);

        for(RiTransact riTransact : riTransacts) {
            if(!"S".equals(riTransact.getAction()) || isNullorEmpty(riTransact.getBeginningSn())
                    || alreadyScrappedSerialNumberList.contains(riTransact.getBeginningSn())) {
                continue;
            }
            serialNumberListForConfigUpdate.add(riTransact.getBeginningSn());
        }
        populateUpperLevelRecordWithScrapOperation(riRecord.getPartNumber(),
                serialNumberListForConfigUpdate, riRecord.getBusinessUnit(), snSetup.getDfltScrapOpCode(), session);
    }

    public void processIPRecordTraceableConfigurationUpdate(IpRecord ipInspection) throws Exception{
        Session session = null;
        try {
            session = sessionFactory.openSession();
            SnSetupDTO snSetup = snSetupDAO.getSnSetup(session, ipInspection.getBusinessUnit());
            if (isNullorEmpty(snSetup.getDfltScrapOpCode())) {
                return;
            }
            Set<String> serialNumberListForConfigUpdate = new HashSet<>();
            List<String> businessUnitList = new ArrayList<>(Arrays.asList(ipInspection.getBusinessUnit()));
            List<Long> ipsnList = new ArrayList<>();
            ipsnList.add(ipInspection.getIpsn());
            List<IpTransact> ipTransacts = inspectionDAO.getIpTransactionData(businessUnitList, ipsnList, session);
            Set<String> alreadyScrappedSerialNumberList = alreadyScrappedInLinkedNc(ipInspection.getIpsn(), "IP", ipInspection.getBusinessUnit(), session);
            for (IpTransact ipTransact : ipTransacts) {
                if (!"S".equals(ipTransact.getMrpStatus()) || isNullorEmpty(ipTransact.getSerialNum())
                        || alreadyScrappedSerialNumberList.contains(ipTransact.getSerialNum())) {
                    continue;
                }
                serialNumberListForConfigUpdate.add(ipTransact.getSerialNum());
            }
            populateUpperLevelRecordWithScrapOperation(ipInspection.getPartNumber(),
                    serialNumberListForConfigUpdate, ipInspection.getBusinessUnit(), snSetup.getDfltScrapOpCode(), session);
        } finally {
            if(session != null) {
                session.close();
            }
        }
    }

    public Set<String> alreadyScrappedInLinkedNc(long modLinkSn, String modLinkFrom, String businessUnit) throws Exception {
        Session session = sessionFactory.getCurrentSession();
        return alreadyScrappedInLinkedNc(modLinkSn, modLinkFrom, businessUnit, session);
    }

    public Set<String> alreadyScrappedInLinkedNc(long modLinkSn, String modLinkFrom, String businessUnit, Session session) throws Exception {
        Set<String> scrappedSerialOfNonconformRecord = new HashSet<>();
        List<Nonconform> nonconformList = nonconformanceDAO.getLinkedNcRecordListIgnoringStatus(businessUnit, modLinkFrom, modLinkSn, session);
        for(Nonconform nonconform : nonconformList) {
            scrappedSerialOfNonconformRecord.addAll(getScrappedSerialNumberList(nonconform, session));
        }
        return scrappedSerialOfNonconformRecord;
    }

    public void populateUpperLevelRecordWithScrapOperation(String partNumber, Set<String> serialNumbers, String businessUnit, String dfltScrapOpCode) throws Exception {
        populateUpperLevelRecordWithScrapOperation(partNumber, serialNumbers, businessUnit, dfltScrapOpCode, sessionFactory.getCurrentSession());
    }

    public void populateUpperLevelRecordWithScrapOperation(String partNumber, Set<String> serialNumbers, String businessUnit, String dfltScrapOpCode, Session session) throws Exception {

        for(String serialNumber : serialNumbers) {
            if(isNullorEmpty(serialNumber)) {
                continue;
            }
            List<SnUpperLevel> snUpperLevels= nonconformanceDAO.getUpperLevelDataByPnSnCombination(partNumber, serialNumber, businessUnit, session);
            for(SnUpperLevel snUpperLevel: snUpperLevels) {
                updateSnUpperLevelWithScrapOperation(snUpperLevel, dfltScrapOpCode);
            }
        }
    }

    public void updateSnUpperLevelWithScrapOperation(SnUpperLevel snUpperLevel, String scrapOperation) throws Exception{
        snUpperLevel.setUlOperation(scrapOperation);
        snUpperLevel.setUlRev(snUpperLevel.getUlRev().add(new BigDecimal("0.001")));
        snUpperLevel.setDateModified(dateUtils.getCurrentUTCDate());
        snUpperLevel.setWhoModified(utilService.getCurrentLoginId());
        itemDAO.saveSnUpperLevel(snUpperLevel);
    }

    public Set<String> getScrappedSerialNumberList(Nonconform nonconformance) throws Exception{
        return getScrappedSerialNumberList(nonconformance, sessionFactory.getCurrentSession());
    }

    public Set<String> getScrappedSerialNumberList(Nonconform nonconformance, Session session) throws Exception{
        List<Ncline> ncLines = nonconformanceDAO.getNclines(session, nonconformance.getNcsn(), nonconformance.getBusinessUnit());
        Set<String> serialNumberListForConfigUpdate = new HashSet<>();
        List<String> businessUnitList = new ArrayList<> (Arrays.asList(nonconformance.getBusinessUnit()));
        for(Ncline ncLine : ncLines) {
            GDispCodes disposition = dispositionCodesDAO.getDisposition(ncLine.getDisposition(), businessUnitList, session);
            if( disposition != null && "S".equals(disposition.getMrpDisCode())) {
                List<String> serialList = nonconformanceDAO.getSerialNumberListOfNCDataByLetter(nonconformance.getNcsn(),
                        ncLine.getNcLetter(), nonconformance.getBusinessUnit(), session);
                if(serialList != null) {
                    serialNumberListForConfigUpdate.addAll(serialList);
                }
            }
        }
        return serialNumberListForConfigUpdate;
    }

    public void processTraceableConfigurationUpdate(Nonconform nonconformance) throws Exception {
        Session session = null;
        try {
            session = sessionFactory.openSession();
            SnSetupDTO snSetup = snSetupDAO.getSnSetup(session, nonconformance.getBusinessUnit());

            if (isNullorEmpty(snSetup.getDfltScrapOpCode())) {
                return;
            }

            Set<String> serialNumberListForConfigUpdate = getScrappedSerialNumberList(nonconformance, session);
            populateUpperLevelRecordWithScrapOperation(nonconformance.getNcPn(),
                    serialNumberListForConfigUpdate, nonconformance.getBusinessUnit(), snSetup.getDfltScrapOpCode(), session);
        } finally {
            if(session != null) {
                session.close();
            }
        }
    }

    private Nonconform processNcToCLS(Nonconform aNonconformance, AcIdsBum acIdsBumObj, NcProcessToNextStatusResponseDTO response, NcTypeHistDTO ncTypeHistObj, NcProcessToNextStatusRequestDTO req, List<GCauseCodes> ncCauseCodes, boolean isFromInterface) throws Exception {
        // rjw 5/2/18: Changes here need to be reviewed for changes also in
        //  nonconformanceTaskService.performActionBasedOnSetup
        if (!validateTaskPlan(aNonconformance, ncTypeHistObj, response, req)) {
            return aNonconformance;
        } else if (!isTaskPlansCompleted(aNonconformance, req.isFromInterface())) {
            response.setMessage("TASKPLAN_INCOMPLETE_WARN");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
            return aNonconformance;
        }

        boolean clsOpen = isPventClsWOpenCaOk(aNonconformance, ncTypeHistObj);
        boolean phyAcct = isPhysicalAccountabilityOk(aNonconformance, ncTypeHistObj);
        if (!clsOpen) {
            response.setMessage("CLOSE_CA");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
            return aNonconformance;
        } else if (!phyAcct && !req.getUserAcceptedAllWarnings() && wasPhysicalAccountabilityCheckedIn(aNonconformance)) {
            if (ncTypeHistObj.getPrevCloseNotCheckedIn().equals("P")) {
                response.setMessage("PHYSICAL_ACCOUNTABILITY_PREVENT");
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            } else {
                setMessage(response, new BaseDTO("PHYSICAL_ACCOUNTABILITY_WARN", EnumTypes.MESSAGE_TYPE.WARNING));
            }
            return aNonconformance;
        } else if (!isNullorEmpty(response.getMessage()) || req.isOnlyValidating()) {
            return aNonconformance;
        }

        insertDataInIntermediateStatses(aNonconformance, true, ncCauseCodes, ncTypeHistObj);
        //ip closure will update operation steps. having both update was causing over allocation issues.
        if (!"IP".equals(aNonconformance.getModLinkFrom()) ||
                ("IP".equals(aNonconformance.getModLinkFrom()) &&
                        aNonconformance.getNcLotControlled() != null &&
                        "T".equals(aNonconformance.getNcLotControlled()) &&
                        (aNonconformance.getNcSerials()==null || "F".equals(aNonconformance.getNcSerials())))) {
            this.updateGWorkOrderOperationsSteps(aNonconformance, isFromInterface);
        }
        aNonconformance.setNcStatus("CLS");
        aNonconformance.setNextEscDate(null);
        aNonconformance.setLastEscLoginid("");
        Date dbDate = dateUtils.getCurrentUTCDate();
        aNonconformance.setNcDateCls(dbDate);
        if (isNull(aNonconformance.getNcDateCca())) {
            aNonconformance.setNcDateCca(dbDate);
        }
        if (isNull(aNonconformance.getNcDatePre())) {
            aNonconformance.setNcDatePre(dbDate);
        }
        if (isNull(aNonconformance.getNcDateDis())) {
            aNonconformance.setNcDateDis(dbDate);
        }
        if (isNull(aNonconformance.getNcDateAppr())) {
            aNonconformance.setNcDateAppr(dbDate);
        }
        return aNonconformance;
    }

    private BigDecimal getScrappedQtyForNonserializedNc(Nonconform ncRecord, List<String> businessUnitList) {
        BigDecimal scrapQty = BigDecimal.ZERO;
        List<NclineCls> nclineClsList = nonconformanceDAO.getNclinesCls(ncRecord.getNcsn(), ncRecord.getBusinessUnit());
        for(NclineCls nclineCls : nclineClsList) {
            NclineD nclineD = nonconformanceDAO.getNclineD(nclineCls.getNcsn(), nclineCls.getBusinessUnit(),
                    nclineCls.getNcLetter(), nclineCls.getLineNumber());
            if(nclineD != null) {
                GDispCodes disp = dispositionCodesDAO.getDisposition(nclineD.getDisposition(), businessUnitList);
                if(disp != null && (("S").equals(disp.getMrpDisCode()) || ("D").equals(disp.getMrpDisCode()))) {
                    scrapQty = scrapQty.add(nclineCls.getPhysicalQty());
                }
            }
        }
        String operationCode = (!isNullorEmpty(ncRecord.getOperationCode())) ? ncRecord.getOperationCode() : "";
        long stepOrder = (ncRecord.getStepOrder() != null) ? ncRecord.getStepOrder().longValue() : 0L;
        long stepOrderSub = (ncRecord.getStepOrderSub() != null) ? ncRecord.getStepOrderSub().longValue() : 0L;
        scrapQty = getScrapQtyToUpdate(ncRecord, operationCode, stepOrder, stepOrderSub, scrapQty);
        return scrapQty;
    }

    private void updateGWorkOrderOperationsSteps(Nonconform ncRecord, boolean isFromInterface) throws SQLException, Exception{
        //Increment scrap quantity if NC dispositioned to scrap
        //Descrement the NCR qty once NC dispositioned to scrap
        List<String> businessUnitList = new ArrayList<>();
        try{
            userInfo.getLoginId();//Testing if accessing userInfo throws exception, if it does than the function was called by interface
            businessUnitList = businessUnitService.getChildParentBusinessUnitList(ncRecord.getBusinessUnit());
        }catch(BeanCreationException e){
            businessUnitList = businessUnitService.getBusinessUnitList(ncRecord.getBusinessUnit());
        }

        List<NcLineDataDTO> ncLines = nonconformanceLineDAO.getOrderedNCLineDispositions(ncRecord.getNcsn(), ncRecord.getBusinessUnit());
        BigDecimal scrapQty = BigDecimal.ZERO;
        BigDecimal qtyNcr = BigDecimal.ZERO;
        List<NcSerialDisp> ncSerialDispList = nonconformanceDAO.getNcSerialDispList(ncRecord.getNcsn(), ncRecord.getBusinessUnit());
        Set<Long> destroyedSerials = new HashSet<>();
        List<Long> mrbTransactSn = new ArrayList<>();
        for(NcLineDataDTO line : ncLines){
            GDispCodes disp = dispositionCodesDAO.getDisposition(line.getDisposition(), businessUnitList);
            if(disp != null && (("S").equals(disp.getMrpDisCode()) || ("D").equals(disp.getMrpDisCode()))){ //Scrap/Destroyed in test
                for(NcSerialDisp ncSerialDisp : ncSerialDispList){
                    if(ncSerialDisp.getNcLetter().equals(line.getNcLetter()) && ncSerialDisp.getLineNumber() == line.getLineNumber()) {
                        destroyedSerials.add(ncSerialDisp.getNcTransactSn());
                    }
                }
            } else if(disp != null && ("M").equals(disp.getMrpDisCode())) {
                //MRB
                for(NcSerialDisp ncSerialDisp : ncSerialDispList){
                    if(ncSerialDisp.getNcLetter().equals(line.getNcLetter()) && ncSerialDisp.getLineNumber() == line.getLineNumber()) {
                        mrbTransactSn.add(ncSerialDisp.getNcTransactSn());
                    }
                }
            }
        }
        if(("F").equals(ncRecord.getNcSerials())) {
            scrapQty = scrapQty.add(getScrappedQtyForNonserializedNc(ncRecord, businessUnitList));
        } else {
            scrapQty = scrapQty.add(BigDecimal.valueOf( destroyedSerials.size() ));
        }

        // Move variable declarations here so they're available for NCR quantity calculation
        String modLinkFrom = (!isNullorEmpty(ncRecord.getModLinkFrom())) ? ncRecord.getModLinkFrom() : "";
        String operationCode = (!isNullorEmpty(ncRecord.getOperationCode())) ? ncRecord.getOperationCode() : "";
        long stepOrder = (ncRecord.getStepOrder() != null) ? ncRecord.getStepOrder() : 0L;
        long stepOrderSub = (ncRecord.getStepOrderSub() != null) ? ncRecord.getStepOrderSub() : 0L;

        List<NcSerialMaster> serialMaster = nonconformanceDAO.getNcSerialMasters(ncRecord.getNcsn(), ncRecord.getBusinessUnit());
        if("T".equals(ncRecord.getNcSerials())) {
            List<NcSerialMaster> mrbSerialMaster = nonconformanceDAO.getSerialByTransactSn(ncRecord.getNcsn(), ncRecord.getBusinessUnit(), mrbTransactSn);
            //Serial
            List<String> serials = serialMaster.stream().map(serialR -> serialR.getSn()).collect(Collectors.toList());
            if(!mrbSerialMaster.isEmpty() && serials != null && !serials.isEmpty()) {
                Map<String, NcSerialMaster> mrbSerialMasterBySerial = mrbSerialMaster.stream().collect(Collectors.toMap(NcSerialMaster::getSn, Function.identity()));
                for(Iterator<String> iterator = serials.iterator(); iterator.hasNext(); ){
                    String serialNum = iterator.next();
                    if(mrbSerialMasterBySerial.get(serialNum) != null) {
                        iterator.remove();
                    }
                }
            }
            List<String> destroyedSerialSnList = new ArrayList<>();
            for(NcSerialMaster serial: serialMaster) {
                if(destroyedSerials.contains(serial.getNcTransactSn())) {
                    destroyedSerialSnList.add(serial.getSn());
                }
            }
            if(serials != null && !serials.isEmpty()) {
                Long serialWithOpenNc = this.getSerialWithOpenNc(serials, ncRecord);
                Long ncrToDecrement = serials.size() - serialWithOpenNc;
                qtyNcr = BigDecimal.valueOf(ncrToDecrement * (-1));
            }
            if(!destroyedSerialSnList.isEmpty()) {
                scrapQty = scrapQty.subtract(new BigDecimal(this.getSerialWithOpenNc(destroyedSerialSnList, ncRecord)));
            }
        } else {
            //Lot controlled or nonserial
            qtyNcr = qtyNcr.subtract(ncRecord.getNcQtyNc());
        }

        if (("".equals(modLinkFrom) || modLinkFrom.equals(EnumTypes.MODULE_NAME.SFE.toString()) || modLinkFrom.equals(EnumTypes.MODULE_NAME.IP.toString())) //Splitting code for better visibility
                && ((!scrapQty.equals(BigDecimal.ZERO)) || (!qtyNcr.equals(BigDecimal.ZERO))) // previously it was just checking scrapQty. But as we also updating qtyNcr, so if any of them not Zero then proceed
                && !isNullorEmpty(ncRecord.getWorkOrder()) && !("".equals(operationCode)) && stepOrder > 0 && stepOrderSub > 0 ) {
            Date currentDBDate = dateUtils.getCurrentUTCDate();
            inspectionUtilService.updateWOAndWOOperationStepRecordsForNC(
                ncRecord.getWorkOrder(),
                ncRecord.getBusinessUnit(),
                operationCode,
                stepOrder,
                stepOrderSub,
                null,
                scrapQty,
                qtyNcr,
                userInfo.getLoginId(),
                currentDBDate,
                isFromInterface);
        }
    }

    public boolean isPventClsWOpenCaOk(Nonconform aNonconformance, NcTypeHistDTO ncTypeHistObj) {
        return (ncTypeHistObj.getPventClsWOpnCa().equals("F") || (ncTypeHistObj.getPventClsWOpnCa().equals("T") && isCaClosed(aNonconformance)));
    }

    public boolean isPhysicalAccountabilityOk(Nonconform aNonconformance, NcTypeHistDTO ncTypeHistObj) {
        return (
                !ncTypeHistObj.getPhysicalAccountability().equals("T") ||
                ncTypeHistObj.getPrevCloseNotCheckedIn().equals("N") ||
                (!ncTypeHistObj.getPrevCloseNotCheckedIn().equals("N") && (aNonconformance.getCheckedStatus().equals("R"))));
    }

    private boolean wasPhysicalAccountabilityCheckedIn(Nonconform aNonconformance) {
        List<NonconformHist> hist = nonconformanceDAO.getNcHistByPhyAccountabilityStatus(aNonconformance.getNcnumber(), aNonconformance.getBusinessUnit(), "I");

        return hist.size() > 0;
    }

    public boolean isCaClosed(Nonconform ncRecord){
        boolean isClosed = true;

        List<Ncline> ncLineList = nonconformanceDAO.getNclines(ncRecord.getNcsn(), ncRecord.getBusinessUnit());
        for(Ncline ncline: ncLineList){
            if(!isNullorEmpty(ncline.getCanumber())){
                isClosed = false;
                Correct caRecord = correctiveActionDAO.getCaRecordByCaNumber(ncRecord.getBusinessUnit(), ncline.getCanumber());
                if(caRecord.getCaStatus().equals("CLS") || caRecord.getCaStatus().equals("VD")){
                    isClosed = true;
                } else {
                    return isClosed;
                }
            }
        }
        return isClosed;
    }

    private void setFildsInNclineC(NclineC nclineCObj, Ncline nclineObj, String gCauseCodeDesc, boolean fromInterface) throws SQLException{
        nclineCObj.setNcsn(nclineObj.getNcsn());
        nclineCObj.setNcLetter(nclineObj.getNcLetter());
        nclineCObj.setAttachGrpCause(0);
        nclineCObj.setAttachGrpCa(0);
        nclineCObj.setCauseMtsn(Long.valueOf(0));
        nclineCObj.setCorrectMtsn(Long.valueOf(0));
        nclineCObj.setBusinessUnit(nclineObj.getBusinessUnit());
        nclineCObj.setRevision(1);
        if(!isNull(nclineObj.getCauseCode())){
            nclineCObj.setCaCode(nclineObj.getCauseCode());
            if(!isNullorEmpty(gCauseCodeDesc)){
                nclineCObj.setCauseMtsn(memoService.saveMemo("NC", nclineCObj.getBusinessUnit(), gCauseCodeDesc, 0L));
            }
        }
        nclineCObj.setNdate(dateUtils.getCurrentUTCDate());
        nclineCObj.setLoginid(fromInterface ? nclineObj.getLoginid() : userInfo.getLoginId());
        if(isNullorEmpty(nclineCObj.getPopupComplete())){
            nclineCObj.setPopupComplete("F");
        }
        if(isNullorEmpty(nclineCObj.getIsPopupRevised())){
            nclineCObj.setIsPopupRevised("F");
        }
        if(isNullorEmpty(nclineCObj.getIsCauseAttachmentRevised())){
            nclineCObj.setIsCauseAttachmentRevised("F");
        }
        if(isNullorEmpty(nclineCObj.getIsCaAttachmentRevised())){
            nclineCObj.setIsCaAttachmentRevised("F");
        }
        if(isNullorEmpty(nclineCObj.getIsLetterDeleted())){
            nclineCObj.setIsLetterDeleted("F");
        }
    }

    private void insertIntoNclineDFromNcline(NclineD nclineDObj, Ncline nclineObj) throws SQLException{
        nclineDObj.setNcsn(nclineObj.getNcsn());
        nclineDObj.setNcLetter(nclineObj.getNcLetter());
        nclineDObj.setNcLetterOrd(Long.valueOf(0));
        nclineDObj.setAttachmentGrp(0);
        nclineDObj.setAttachmentGrpInvestigation(0);
        nclineDObj.setBusinessUnit(nclineObj.getBusinessUnit());
        nclineDObj.setRevision(1);
        nclineDObj.setCauseCode(nclineObj.getCauseCode());
        nclineDObj.setDisposition(nclineObj.getDisposition());
        nclineDObj.setDetailTaskPlanReq(nclineObj.getDetailTaskPlanReq());
        nclineDObj.setDispPn(nclineObj.getDispPn());
        nclineDObj.setDispMtsn(Long.valueOf(0));
        nclineDObj.setDispPnSn(nclineObj.getDispPnSn());
        nclineDObj.setDresp(null);
        nclineDObj.setInvestigationMtsn(Long.valueOf(0));
        nclineDObj.setIsAttachmentRevised("F");
        nclineDObj.setIsInvestAttachmentRevised("F");
        nclineDObj.setIsInvestTextRevised("F");
        nclineDObj.setIsLetterDeleted("F");
        nclineDObj.setIsPopupRevised("F");
        nclineDObj.setIsTextRevised("F");
        nclineDObj.setLineNumber(1);
        nclineDObj.setLineQty(nclineObj.getLineQty());
        try {
        nclineDObj.setLoginid(userInfo.getLoginId());
        } catch (BeanCreationException e) {
            nclineDObj.setLoginid(EnumTypes.LOG_MESSAGE.SYSTEM.getValue());
        }
        nclineDObj.setNdate(dateUtils.getCurrentUTCDate());
        nclineDObj.setPopupComplete("F");
        nclineDObj.setReferenceDesignator(nclineObj.getReferenceDesignator());
        nclineDObj.setRouteCode(null);

    }

    public void insertDataInIntermediateStatses(Nonconform aNonconformance, Boolean insertNcSerialClsIfBlank, List<GCauseCodes> ncCauseCodes, NcTypeHistDTO ncTypeHistObj) throws SQLException, IllegalAccessException, InvocationTargetException{
        List<Ncline> nclineList = nonconformanceDAO.getNclines(aNonconformance.getNcsn(), aNonconformance.getBusinessUnit());
        List<NclineC> nclineCList = nonconformanceDAO.getNclinesCaCo(aNonconformance.getNcsn(), aNonconformance.getBusinessUnit());
        if(nclineCList == null || nclineCList.isEmpty()){
            insertIntoNclineCFromNcline(nclineList, ncCauseCodes, ncTypeHistObj);
        }
        boolean isNclineModifiedByReverse = false;
        List<NclineD> nclineDList = nonconformanceDAO.getNclinesD(aNonconformance.getNcsn(), aNonconformance.getBusinessUnit());
        if(nclineDList == null || nclineDList.isEmpty()){
            for(Ncline ncline: nclineList){
                saveNclineDFromNcline(ncline, nclineDList);
            }
            //Insert into NcSerialCreate
            List<NcSerialCreate> ncSerialCreateList = nonconformanceDAO.getNcSerialCreates(aNonconformance.getNcsn(), aNonconformance.getBusinessUnit());
            for(NcSerialCreate tempObj: ncSerialCreateList){
                NcLetterAndLineRequestDTO req = new NcLetterAndLineRequestDTO();
                req.setNcsn(tempObj.getNcsn());
                req.setBusinessUnit(tempObj.getBusinessUnit());
                req.setNcLetter(tempObj.getNcLetter());
                req.setLineNumber(1);
                if (checkModifyNclineD(req).isModifiable()) {
                    NcSerialDisp record = new NcSerialDisp();
                    record.setBusinessUnit(tempObj.getBusinessUnit());
                    record.setNcLetter(tempObj.getNcLetter());
                    record.setNcsn(tempObj.getNcsn());
                    record.setNcTransactSn(tempObj.getNcTransactSn());
                    record.setQuantity(tempObj.getQuantity());
                    record.setLineNumber(1);    //Alsways 1 if WD status is not enabled
                    nonconformanceDAO.saveNcSerialDisp(record);
                }
            }
        } else {
            for(Ncline ncline: nclineList) {
                List<NclineD> letterSpecificNclineDList = nclineDList.stream().filter(nclineD -> nclineD.getNcLetter().equals(ncline.getNcLetter())).collect(Collectors.toList());
                if (letterSpecificNclineDList.isEmpty()) {
                    isNclineModifiedByReverse = true;
                    //insert into NcLineD
                    saveNclineDFromNcline(ncline, nclineDList);
                } else if (letterSpecificNclineDList.size() == 1 && !isEqualLineQtyOfNclineAndNclineD(letterSpecificNclineDList.get(0), ncline.getLineQty())) {
                    //update NcLineD
                    isNclineModifiedByReverse = true;
                    NclineD previousNclineD = letterSpecificNclineDList.get(0);
                    NclineD nclineD = new NclineD();
                    BeanUtils.copyProperties(previousNclineD, nclineD);
                    nclineD.setLineQty(ncline.getLineQty());
                    nclineD.setRevision(previousNclineD.getRevision() + 1);
                    nclineD.setLoginid(userInfo.getLoginId());
                    nclineD.setNdate(dateUtils.getCurrentUTCDate());
                    nonconformanceDAO.saveNcLineD(nclineD);
                    NclineD lineDObj = nclineDList.stream().filter(element -> element.getNclineDPk() == previousNclineD.getNclineDPk())
                            .findFirst().orElse(null);
                    int index = nclineDList.indexOf(lineDObj);
                    if (index > -1) {
                        nclineDList.set(index, nclineD);
                    }
                }
            }
        }

        List<NclineCls> nclineClsList = nonconformanceDAO.getNclinesCls(aNonconformance.getNcsn(), aNonconformance.getBusinessUnit());
        boolean isNonSerialized = "F".equals(aNonconformance.getNcSerials()) && "F".equals(aNonconformance.getNcLotControlled());
        if(nclineClsList == null || nclineClsList.isEmpty()){
            insertIntoNclineClsFromNclineD(nclineDList, insertNcSerialClsIfBlank, aNonconformance.getNcQtyNc(), isNonSerialized);
        } else {
            BigDecimal physicalQtyLeft = aNonconformance.getNcQtyNc();
            for (NclineD nclineD: nclineDList){
                NclineCls nclineCls = nonconformanceDAO.getNclineClsByLetterA(nclineD.getNcsn(),nclineD.getBusinessUnit(),nclineD.getNcLetter(),nclineD.getLineNumber());
                BigDecimal physicalQty = BigDecimal.ZERO;
                if (isNclineModifiedByReverse) {
                    PhysicalQtyAndPhysicalQtyLeftDTO physicalQtyAndPhysicalQtyLeftDTO = getPhysicalQuantityForNclineCls(physicalQtyLeft,
                            nclineD, nclineDList.size(), isNonSerialized, insertNcSerialClsIfBlank);
                    physicalQty = physicalQtyAndPhysicalQtyLeftDTO.getPhysicalQty();
                    physicalQtyLeft = physicalQtyAndPhysicalQtyLeftDTO.getPhysicalQtyLeft();
                }

                if(isNull(nclineCls)){
                    nclineCls = new NclineCls();
                    setFildsInNclineCls(nclineCls, nclineD, physicalQty);
                    nclineCls.setClsCommentsText(nclineD.getClosureComments());
                    nclineCls.setIsTextRevised("T");
                    this.updateNclineClsMemoText(nclineCls);
                    nclineCls.setIsTextRevised("F");
                    nclineCls.setAttachmentGrp(nclineD.getClsAttachmentGrp());
                    nonconformanceDAO.saveNcLineCls(nclineCls);
                } else if(isNclineModifiedByReverse && !physicalQty.equals(nclineCls.getPhysicalQty())) {
                    NclineCls newNclineCls = new NclineCls();
                    BeanUtils.copyProperties(nclineCls, newNclineCls);
                    newNclineCls.setPhysicalQty(physicalQty);
                    newNclineCls.setRevision(nclineCls.getRevision() + 1);
                    newNclineCls.setLoginid(userInfo.getLoginId());
                    newNclineCls.setNdate(dateUtils.getCurrentUTCDate());
                    nonconformanceDAO.saveNcLineCls(newNclineCls);
                }
            }
        }
    }

    private void insertIntoNclineCFromNcline(List<Ncline> nclineList, List<GCauseCodes> ncCauseCodes, NcTypeHistDTO ncTypeHistObj) throws SQLException, IllegalAccessException, InvocationTargetException{
        HashMap<String, String> causeCodeMap = new HashMap<>();
        if("T".equals(ncTypeHistObj.getNcShowCcDesc())){
            for(GCauseCodes gCauseCodes : ncCauseCodes){
                if(isNull(causeCodeMap.get(gCauseCodes.getCauseCode()))){
                    causeCodeMap.put(gCauseCodes.getCauseCode(), gCauseCodes.getCauseLongDesc());
                }
            }
        }
        for(Ncline ncline: nclineList){
            NcLetterRequestDTO req = new NcLetterRequestDTO();
            req.setNcsn(ncline.getNcsn());
            req.setBusinessUnit(ncline.getBusinessUnit());
            req.setNcLetter(ncline.getNcLetter());
            if(checkModifyNclineOnlyC(req).isModifiable()) {
                NclineC nclineCTemp = new NclineC();
                String gCauseCodesDesc = "";
                if(!isNullorEmpty(ncline.getCauseCode()) && "T".equals(ncTypeHistObj.getNcShowCcDesc())){
                  gCauseCodesDesc = causeCodeMap.get(ncline.getCauseCode());
                }
                setFildsInNclineC(nclineCTemp, ncline, gCauseCodesDesc, false);
                nonconformanceDAO.saveNcLineCaCo(nclineCTemp);
            }
        }
    }

    private void insertIntoNclineClsFromNclineD(List<NclineD> nclineDList, boolean insertNcSerialCls, BigDecimal totalPhysicalQty, boolean isNonSerializedNc) throws SQLException, IllegalAccessException, InvocationTargetException{
        boolean hasDisposition = false;
        long ncsn = 0;
        String businessUnit = null;
        BigDecimal physicalQtyLeft = totalPhysicalQty;
        for(NclineD nclineD: nclineDList){
            NcLetterAndLineRequestDTO req = new NcLetterAndLineRequestDTO();
            req.setNcsn(nclineD.getNcsn());
            req.setBusinessUnit(nclineD.getBusinessUnit());
            req.setNcLetter(nclineD.getNcLetter());
            req.setLineNumber(nclineD.getLineNumber());
            BigDecimal physicalQty;
            //If NC is non serialized
            //Has multiple letter
            //WCL is not skipped
            PhysicalQtyAndPhysicalQtyLeftDTO physicalQtyAndPhysicalQtyLeftDTO = getPhysicalQuantityForNclineCls(physicalQtyLeft,
                    nclineD, nclineDList.size(), isNonSerializedNc, insertNcSerialCls);
            physicalQty = physicalQtyAndPhysicalQtyLeftDTO.getPhysicalQty();
            physicalQtyLeft = physicalQtyAndPhysicalQtyLeftDTO.getPhysicalQtyLeft();

            if(checkModifyNclineD(req).isModifiable()) {
                NclineCls nclineCls = new NclineCls();
                setFildsInNclineCls(nclineCls, nclineD, physicalQty);
                nonconformanceDAO.saveNcLineCls(nclineCls);
                hasDisposition = true;
                ncsn = nclineD.getNcsn();
                businessUnit = nclineD.getBusinessUnit();
            }
        }
        //Insert into NcSerialCls
        physicalQtyLeft = totalPhysicalQty;
        if (hasDisposition && insertNcSerialCls) {
            List<NcSerialDisp> ncSerialDispList = nonconformanceDAO.getNcSerialDispList(ncsn, businessUnit);
            NcLetterLineNumberComparator lineNumberComparator = new NcLetterLineNumberComparator();
            Comparator<NcSerialDisp> comparator = (NcSerialDisp x, NcSerialDisp y) -> lineNumberComparator.compare(x.getNcLetter(), x.getLineNumber(), y.getNcLetter(), y.getLineNumber());
            Collections.sort(ncSerialDispList, comparator);
            for (NcSerialDisp ncSerialDisp : ncSerialDispList) {
                NcLetterAndLineRequestDTO req = new NcLetterAndLineRequestDTO();
                req.setNcsn(ncSerialDisp.getNcsn());
                req.setBusinessUnit(ncSerialDisp.getBusinessUnit());
                req.setNcLetter(ncSerialDisp.getNcLetter());
                req.setLineNumber(ncSerialDisp.getLineNumber());
                BigDecimal physicalQty;
                if (ncSerialDisp.getQuantity().compareTo(physicalQtyLeft) < 0) {
                    physicalQty = ncSerialDisp.getQuantity();
                    physicalQtyLeft = physicalQtyLeft.subtract(ncSerialDisp.getQuantity());
                } else {
                    physicalQty = physicalQtyLeft;
                    physicalQtyLeft = BigDecimal.ZERO;
                }
                if (physicalQty.compareTo(BigDecimal.ZERO) > 0) {
                    NcSerialCls record = new NcSerialCls();
                    record.setBusinessUnit(ncSerialDisp.getBusinessUnit());
                    record.setLineNumber(ncSerialDisp.getLineNumber());
                    record.setNcLetter(ncSerialDisp.getNcLetter());
                    record.setNcTransactSn(ncSerialDisp.getNcTransactSn());
                    record.setNcsn(ncSerialDisp.getNcsn());
                    record.setQuantity(physicalQty);
                    nonconformanceDAO.saveNcSerialCls(record);
                }
            }
        }
    }

    private void setFildsInNclineCls(NclineCls nclineClsObj, NclineD nclineDObj, BigDecimal physicalQty) throws SQLException{
        nclineClsObj.setNcsn(nclineDObj.getNcsn());
        nclineClsObj.setNcLetter(nclineDObj.getNcLetter());
        nclineClsObj.setNcLetterOrd(nclineDObj.getNcLetterOrd());
        nclineClsObj.setLineQty(nclineDObj.getLineQty());
        nclineClsObj.setPhysicalQty(physicalQty);
        nclineClsObj.setAttachmentGrp(0);
        nclineClsObj.setCloseMtsn(Long.valueOf(0));
        nclineClsObj.setIsAttachmentRevised("F");
        nclineClsObj.setIsTextRevised("F");
        nclineClsObj.setBusinessUnit(nclineDObj.getBusinessUnit());
        nclineClsObj.setLineNumber(nclineDObj.getLineNumber());
        nclineClsObj.setRevision(1);
        nclineClsObj.setNdate(dateUtils.getCurrentUTCDate());
        try{
        nclineClsObj.setLoginid(userInfo.getLoginId());
        }catch(BeanCreationException e){
            nclineClsObj.setLoginid(EnumTypes.LOG_MESSAGE.SYSTEM.getValue());
        }
        if(isNullorEmpty(nclineClsObj.getPopupComplete())){
            nclineClsObj.setPopupComplete("F");
        }
        if(isNullorEmpty(nclineClsObj.getPopupLnComplete())){
            nclineClsObj.setPopupLnComplete("F");
        }
        if(isNullorEmpty(nclineClsObj.getIsPopupRevised())){
            nclineClsObj.setIsPopupRevised("F");
        }
        if(isNullorEmpty(nclineClsObj.getIsLetterDeleted())){
            nclineClsObj.setIsLetterDeleted("F");
        }
    }

    public NclineCListDTO saveCaCoForNc(NclineCListDTO req) throws Exception{
        NclineCListDTO response = new NclineCListDTO();
        List<NclineC> nclineCListResponse = new ArrayList<>();
        List<NclineC> nclineCList = req.getNcLineCList();
        List<NclineC> nclineCListFromDb = nonconformanceDAO.getNclinesCaCo(req.getNcsn(), req.getBusinessUnit());
        for(NclineC nclineC: nclineCList){
            NclineC nclineCUpdate = null;
            NclineC fetchedNclineC = null;
            nclineC.setNcsn(req.getNcsn());
            boolean found = false;
            for(int i = 0; i < nclineCListFromDb.size() && !found; i++) {
                if (nclineCListFromDb.get(i).getNcLetter().equals(nclineC.getNcLetter())) {
                    fetchedNclineC = nclineCListFromDb.get(i);
                    found = true;
                }
            }

            boolean canSave = false;
            NclineC updatesNclineC = new NclineC();
            BeanUtils.copyProperties(nclineC, updatesNclineC,getNullPropertyNames(nclineC));

            updatesNclineC.setRevision(fetchedNclineC.getRevision());
            String[] excludedProperties = {"ndate", "causeDescription", "correctiveActionDescription", "isCauseAttachmentRevised", "isCaAttachmentRevised", "isCauseTextRevised", "isCaTextRevised", "nclineCPk", "isPopupRevised","popupComplete", "isLetterUpdating"};
            canSave = (PropertyHelper.isModified(fetchedNclineC, updatesNclineC, false, excludedProperties)
                    || ("T".equalsIgnoreCase(nclineC.getIsCauseTextRevised()))
                    || ("T".equalsIgnoreCase(nclineC.getIsCaTextRevised()))
                    || ("T".equalsIgnoreCase(nclineC.getIsCaAttachmentRevised()))
                    || ("T".equalsIgnoreCase(nclineC.getIsCauseAttachmentRevised()))
                    || ("T".equalsIgnoreCase(nclineC.getIsLetterUpdating())));
            nclineCUpdate = fetchedNclineC;
            if (!canSave) {
                nclineCListResponse.add(nclineCUpdate);
            }
            if (!canSave) {
                continue;
            }
            nclineCUpdate.setNdate(dateUtils.getCurrentUTCDate());
            nclineCUpdate.setLoginid(req.getLoginId());
            String[] excludedProperties_ = {"ndate", "nclinePk", "loginid"};
            BeanUtils.copyProperties(updatesNclineC, nclineCUpdate, excludedProperties_);
            nclineCUpdate.setRevision(nclineCUpdate.getRevision() + 1);
            updateNclineCMemoText(nclineCUpdate);
            nonconformanceDAO.updateNcLineCaCo(nclineCUpdate);
            nclineCUpdate.setIsLetterUpdating("F");
            nclineCListResponse.add(nclineCUpdate);
        }
        response.setNcLineCList(nclineCListResponse);
        return response;
    }

    public NclineDListDTO creationOfChildNcNeeded(NclineDListDTO req) throws Exception {
        NclineDListDTO response = new NclineDListDTO();
        Nonconform ncRecord = nonconformanceDAO.getNonconformance(req.getNcsn(), req.getBusinessUnit());
        NcTypeExtDTO ncType = ncTypeDAO.getNcTypeExtDTO(ncRecord.getNcType(), ncRecord.getNcTypeRev(), req.getBusinessUnit());
        List<String> businessUnitList = businessUnitService.getChildParentBusinessUnitList(ncRecord.getBusinessUnit());
        if(req.getNcLineDList().size() == 0){
            return response;
        }
        List<NclineD> nclineDListFromDb = nonconformanceDAO.getNclinesD(req.getNcsn(), req.getBusinessUnit());
        boolean isNew = true;
        NclineD nclineD =  req.getNcLineDList().get(0);
        NclineD fetchedNclineD = null;
        for (int i = 0; i < nclineDListFromDb.size(); i++) {
            if (nclineDListFromDb.get(i).getNcLetter().equals(nclineD.getNcLetter()) && (nclineDListFromDb.get(i).getLineNumber() == nclineD.getLineNumber())) {
                isNew = false;
                fetchedNclineD = nclineDListFromDb.get(i);
                break;
            }
        }

        NclineD updatesNclineD = new NclineD();
        NclineD  nclineDUpdate = null;
        BeanUtils.copyProperties(nclineD, updatesNclineD,getNullPropertyNames(nclineD));
        if(isNew) {
            nclineDUpdate = updatesNclineD;
        }
        if(((isNew && !isNullorEmpty(nclineDUpdate.getDisposition())) || (!isNew && !isNullorEmpty(updatesNclineD.getDisposition())
                && !updatesNclineD.getDisposition().equals(fetchedNclineD.getDisposition()))) && "WD".equals(ncRecord.getNcStatus())
                && "T".equals(ncType.getActivateDis())) {
            GDispCodes gDispositionCode = dispositionCodesDAO.getActiveDisposition(updatesNclineD.getDisposition(), businessUnitList);
            if (gDispositionCode != null && "T".equals(gDispositionCode.getForceFailChain()) && (null != updatesNclineD.getChildDocNcsn() && updatesNclineD.getChildDocNcsn() == 0)) {
                List<NcPwadmin> ncPwadmins = nonconformanceDAO.getNcPwadmins(req.getLoginId(), req.getBusinessUnit());
                NcPwadmin ncPwadmin = PropertyHelper.consolidateSecurityProperties(ncPwadmins, NcPwadmin.class);
                if (!"F".equals(ncPwadmin.getAllowDocumentCreation())) {
                    NcBaseDTO param = new NcBaseDTO();
                    NcTaskPlanTemplatesDTO res = null;
                    param.setBusinessUnit(nclineD.getBusinessUnit());
                    param.setDisposition(nclineD.getDisposition());
                    param.setNcType(ncRecord.getNcType());
                    if (req != null && req.validate()) {
                        res = nonconformanceTaskService.getTaskPlanTemplate(param);
                    }
                    if (!(res.getTaskPlanTemplates() != null && res.getTaskPlanTemplates().size() > 1 && res.isTypeTemplateRel()
                            && !isNullorEmpty(nclineD.getDisposition()) && "T".equals(nclineD.getDetailTaskPlanReq()))) {
                        response.setMessage("FORCE_TO_CREATE_CHILD_NC");
                    }
                }
            }
        }

        return response;
    }

    public NclineListDTO creationOfChildNcNeededForDiscrepancy(NclineListDTO req) throws Exception {
        NclineListDTO response = new NclineListDTO();
        Nonconform ncRecord = nonconformanceDAO.getNonconformance(req.getNcsn(), req.getBusinessUnit());
        NcTypeExtDTO ncType = ncTypeDAO.getNcTypeExtDTO(ncRecord.getNcType(), ncRecord.getNcTypeRev(), req.getBusinessUnit());
        List<String> businessUnitList = businessUnitService.getChildParentBusinessUnitList(ncRecord.getBusinessUnit());
        if(req.getNcLineList().size() == 0){
            return response;
        }
        List<Ncline> nclineListFromDb = nonconformanceDAO.getNclines(req.getNcsn(), req.getBusinessUnit());
        boolean isNew = true;
        Ncline ncline =  req.getNcLineList().get(0);
        Ncline fetchedNcline = null;
        for (int i = 0; i < nclineListFromDb.size(); i++) {
            if ( nclineListFromDb.get(i).getNcLetter().equals(ncline.getNcLetter()) ) {
                isNew = false;
                fetchedNcline = nclineListFromDb.get(i);
                break;
            }
        }

        Ncline updatesNcline = new Ncline();
        Ncline  nclineUpdate = null;
        BeanUtils.copyProperties(ncline, updatesNcline,getNullPropertyNames(ncline));
        if(isNew) {
            nclineUpdate = updatesNcline;
        }
        if(((isNew && !isNullorEmpty(nclineUpdate.getDisposition())) || (!isNew && !isNullorEmpty(updatesNcline.getDisposition())
                && !updatesNcline.getDisposition().equals(fetchedNcline.getDisposition()))) && "F".equals(ncType.getActivateDis()))
                {
            GDispCodes gDispositionCode = dispositionCodesDAO.getActiveDisposition(updatesNcline.getDisposition(), businessUnitList);
            if (gDispositionCode != null && "T".equals(gDispositionCode.getForceFailChain()) && (null != updatesNcline.getChildDocNcsn() && updatesNcline.getChildDocNcsn() == 0) && "F".equals(ncType.getActivateDis())) {
                List<NcPwadmin> ncPwadmins = nonconformanceDAO.getNcPwadmins(req.getLoginId(), req.getBusinessUnit());
                NcPwadmin ncPwadmin = PropertyHelper.consolidateSecurityProperties(ncPwadmins, NcPwadmin.class);
                if ("T".equals(ncPwadmin.getAllowDocumentCreation())) {
                    NcBaseDTO param = new NcBaseDTO();
                    NcTaskPlanTemplatesDTO res = null;
                    param.setBusinessUnit(ncline.getBusinessUnit());
                    param.setDisposition(ncline.getDisposition());
                    param.setNcType(ncRecord.getNcType());
                    if (req != null && req.validate()) {
                        res = nonconformanceTaskService.getTaskPlanTemplate(param);
                    }
                    if (!(res.getTaskPlanTemplates() != null && res.getTaskPlanTemplates().size() > 1 && res.isTypeTemplateRel()
                            && !isNullorEmpty(ncline.getDisposition()) && "T".equals(ncline.getDetailTaskPlanReq()))) {
                        response.setMessage("FORCE_TO_CREATE_CHILD_NC");
                    }
                }
            }
        }

        return response;
    }

    public NclineDListDTO saveNclineDForNc(NclineDListDTO req) throws Exception{
        NclineDListDTO response = new NclineDListDTO();
        Nonconform ncRecord = nonconformanceDAO.getNonconformance(req.getNcsn(), req.getBusinessUnit());
        NcTypeExtDTO ncType = ncTypeDAO.getNcTypeExtDTO(ncRecord.getNcType(), ncRecord.getNcTypeRev(), req.getBusinessUnit());
        List<String> businessUnitList;
        if (req.isFromInterface()) {
            businessUnitList = businessUnitService.getBusinessUnitList(ncRecord.getBusinessUnit());
        } else {
            businessUnitList = businessUnitService.getChildParentBusinessUnitList(ncRecord.getBusinessUnit());
        }
        List<NclineD> nclineDListResponse = new ArrayList<>();
        List<NclineD> nclineDList = req.getNcLineDList();
        List<NclineD> nclineDListFromDb = nonconformanceDAO.getNclinesD(req.getNcsn(), req.getBusinessUnit());
        if(!isNull(nclineDListFromDb)){
            nclineDListFromDb.forEach((nclineDFromDb) -> {
                boolean found = false;
                for(int i = 0; i < nclineDList.size() && !found; i++) {
                    found = (nclineDList.get(i).getNcLetter().equals(nclineDFromDb.getNcLetter()) && (nclineDList.get(i).getLineNumber() == (nclineDFromDb.getLineNumber())));
                }
                if (!found) {
                    nonconformanceDAO.deleteNcLetterFromNclineD(nclineDFromDb);
                    nclineDFromDb.setDeleteTaskPlans(true);
                    try {
                        this.deleteTaskIfNotRequiredInNcLineD(nclineDFromDb);
                        NclineCls nclineCls = nonconformanceDAO.getNclineClsByLetterA(nclineDFromDb.getNcsn(),nclineDFromDb.getBusinessUnit(),nclineDFromDb.getNcLetter(),nclineDFromDb.getLineNumber());
                        if(!isNull(nclineCls)){
                            nonconformanceDAO.deleteObject(nclineCls);
                            nonconformanceDAO.deleteNcLetterFromNclineCls(nclineCls);
                        }
                    } catch (Exception ex) {
                        java.util.logging.Logger.getLogger(NonconformanceService.class.getName()).log(Level.SEVERE, null, ex);
                    }
                }
            });
        }
        for(NclineD nclineD: nclineDList){
            NclineD nclineDUpdate = null;
            NclineD fetchedNclineD = null;
            nclineD.setNcsn(req.getNcsn());
            boolean found = false;
            for(int i = 0; i < nclineDListFromDb.size() && !found; i++) {
                if (nclineDListFromDb.get(i).getNcLetter().equals(nclineD.getNcLetter()) && (nclineDListFromDb.get(i).getLineNumber() == nclineD.getLineNumber())) {
                    fetchedNclineD = nclineDListFromDb.get(i);
                    found = true;
                }
            }
            boolean isNew = isNull(fetchedNclineD);
            boolean canSave = false;

            NclineD updatesNclineD = new NclineD();
            BeanUtils.copyProperties(nclineD, updatesNclineD,getNullPropertyNames(nclineD));

            if (isNew) {
                canSave = true;
                nclineDUpdate = updatesNclineD;
                //SET DEFAULT PEOPERTIES
//                setDeafultNclineFields(nclineUpdate);
            } else {
                updatesNclineD.setRevision(fetchedNclineD.getRevision());
                String[] excludedProperties = {"ndate", "dispDescription", "letterAndLine","isInvestAttachmentRevised", "isAttachmentRevised", "isTextRevised", "isInvestTextRevised", "nclineDPk", "isPopupRevised", "ncInvestigation", "isLetterUpdating"};
                canSave = (PropertyHelper.isModified(fetchedNclineD, updatesNclineD, false, excludedProperties)
                        || ("T".equalsIgnoreCase(nclineD.getIsTextRevised()))
                        || ("T".equalsIgnoreCase(nclineD.getIsAttachmentRevised()))
                        || ("T".equalsIgnoreCase(nclineD.getIsInvestTextRevised()))
                        || ("T".equalsIgnoreCase(nclineD.getIsInvestAttachmentRevised()))
                        || (nclineD.getClosureCommentsEdited() != null && nclineD.getClosureCommentsEdited())
                        || ("T".equals(nclineD.getIsLetterUpdating())));
                nclineDUpdate = fetchedNclineD;
            }
            if (!canSave) {
                nclineDListResponse.add(nclineDUpdate);
            }
            if (!canSave) {
                continue;
            }

            nclineDUpdate.setNdate(dateUtils.getCurrentUTCDate());
            nclineDUpdate.setLoginid(req.getLoginId());
            //Force to create child NC (only if disposition code is changed)
            if(((isNew && !isNullorEmpty(nclineDUpdate.getDisposition())) || (!isNew && !isNullorEmpty(updatesNclineD.getDisposition()) && !updatesNclineD.getDisposition().equals(fetchedNclineD.getDisposition()))) && "WD".equals(ncRecord.getNcStatus()) && "T".equals(ncType.getActivateDis())){
                    GDispCodes gDispositionCode = dispositionCodesDAO.getActiveDisposition(updatesNclineD.getDisposition(), businessUnitList);
                    if(gDispositionCode != null && "T".equals(gDispositionCode.getForceFailChain()) && (null != updatesNclineD.getChildDocNcsn() && updatesNclineD.getChildDocNcsn() == 0)){
                        List<NcPwadmin> ncPwadmins = nonconformanceDAO.getNcPwadmins(req.getLoginId(), req.getBusinessUnit());
                        NcPwadmin ncPwadmin = PropertyHelper.consolidateSecurityProperties(ncPwadmins, NcPwadmin.class);
                        if("F".equals(ncPwadmin.getAllowDocumentCreation())){
                            response.setMessage("SELECTED_DISP_CODE_NC_CREATION_BUT_NOT_AUTH_TO_CREATE_NC");
                        }else{
                            response.setMessage("FORCE_TO_CREATE_CHILD_NC");
                        }
    //                    return response;
                    }
                }

            //need to delete task plans if disposition changed
            if(!isNew && req.isOverWriteTaskPlan() && !isNullorEmpty(updatesNclineD.getDisposition()) && !updatesNclineD.getDisposition().equals(fetchedNclineD.getDisposition())) {
                this.deleteTasksIfDispositionChange(nclineDUpdate);
            }

            if (isNew) {
                nclineDUpdate.setRevision(1);
                nclineDUpdate.setBusinessUnit(req.getBusinessUnit());
                updateNclineDMemoText(nclineDUpdate);
                if(!isNullorEmpty(nclineDUpdate.getReferenceDesignator())){
                    nclineDUpdate.setReferenceDesignator(nclineDUpdate.getReferenceDesignator().toUpperCase());
                }
                // Validate and populate required fields before saving
                validateAndPopulateNcLineDRequiredFields(nclineDUpdate, nclineD.getNcsn(), nclineD.getNcLetter(), nclineD.getLineNumber(), req.getBusinessUnit());
                nonconformanceDAO.saveNcLineD(nclineDUpdate);
            } else {
                String[] excludedProperties = {"ndate", "nclineDPk", "loginid"};
                BeanUtils.copyProperties(updatesNclineD, nclineDUpdate, excludedProperties);
                nclineDUpdate.setRevision(nclineDUpdate.getRevision() + 1);
                if(!isNullorEmpty(nclineDUpdate.getReferenceDesignator())){
                    nclineDUpdate.setReferenceDesignator(nclineDUpdate.getReferenceDesignator().toUpperCase());
                }
                updateNclineDMemoText(nclineDUpdate);
                nonconformanceDAO.updateNcLineD(nclineDUpdate);
            }
            nclineDUpdate.setIsLetterUpdating("F");
            nclineDListResponse.add(nclineDUpdate);

            if(nclineD.getClosureCommentsEdited() != null && nclineD.getClosureCommentsEdited()){
                //check if nclineCls exists
                NclineCls nclineCls = nonconformanceDAO.getNclineClsByLetterA(nclineD.getNcsn(),nclineD.getBusinessUnit(),nclineD.getNcLetter(),nclineD.getLineNumber());
                if(isNull(nclineCls)){
                    nclineCls = new NclineCls();
                    setFildsInNclineCls(nclineCls, nclineD, BigDecimal.ZERO);
//                    nclineCls.setNcsn(nclineD.getNcsn());
//                    nclineCls.setNcLetter(nclineD.getNcLetter());
//                    nclineCls.setBusinessUnit(nclineD.getBusinessUnit());
//                    nclineCls.setRevision(1);
//                    setDefaultValuesNclineCls(nclineCls);
                    nclineCls.setClsCommentsText(nclineD.getClosureComments());
                    nclineCls.setIsTextRevised("T");
                    this.updateNclineClsMemoText(nclineCls);
                    nclineCls.setIsTextRevised("F");
                    nclineCls.setAttachmentGrp(nclineD.getClsAttachmentGrp());
                    nonconformanceDAO.saveNcLineCls(nclineCls);
                } else {
                    nclineCls.setRevision(nclineCls.getRevision() + 1);
                    nclineCls.setClsCommentsText(nclineD.getClosureComments());
                    nclineCls.setIsTextRevised("T");
                    this.updateNclineClsMemoText(nclineCls);
                    nclineCls.setIsTextRevised("F");
                    nclineCls.setAttachmentGrp(nclineD.getClsAttachmentGrp());
                    nonconformanceDAO.saveOrUpdate(nclineCls);
                }
            }


            //Delete the task plan if user choose to not to use task planning for the letter
            this.deleteTaskIfNotRequiredInNcLineD(nclineDUpdate);
            this.updateNcCostPopupQty(nclineDUpdate.getNcsn(), nclineDUpdate.getNcLetter(), nclineDUpdate.getLineNumber(), nclineDUpdate.getBusinessUnit(), ncType.getTypeDisPopup(), nclineDUpdate.getDisposition(), nclineDUpdate.getLineQty());
            if(!isNullorEmpty(nclineDUpdate.getDisposition()) && "T".equals(nclineDUpdate.getDetailTaskPlanReq())){
                checkAutoFillDisposition(nclineDUpdate, ncType, ncRecord, req.getLoginId());
            }

        }
        for(NclineD nclineD :nclineDListResponse){
            nclineD.setLetterAndLine(nclineD.getNcLetter()+String.valueOf(nclineD.getLineNumber()));
        }

        List<NclineCls> nclinesCls = nonconformanceDAO.getNclinesCls(req.getNcsn(), req.getBusinessUnit());
        nclinesCls.forEach((ncLineCls) -> {
            ncLineCls.setLetterAndLine(ncLineCls.getNcLetter() + String.valueOf(ncLineCls.getLineNumber()));
        });

        // For updated Line/Letter details
        List<NcLineDDTO> viewLetterList = nonconformanceDAO.getNclinesViewLetterList(req.getNcsn(), req.getBusinessUnit(), businessUnitList);

        response.setViewLetterList(viewLetterList);
        response.setNcLineCls(nclinesCls);
        response.setNcLineDList(nclineDListResponse);
        return response;
    }

    private void updateNcCostPopupQty(long ncsn, String ncLetter, long lineNumber, String businessUnit, Long typeDisPopup, String disposition, BigDecimal lineQty) {
        if(typeDisPopup != null && typeDisPopup == 67) {
            NcCostPopup ncCostPopupData = ncTracePopupDAO.getNcCostPopupData(ncsn,ncLetter, lineNumber, businessUnit);
            if(!isNull(ncCostPopupData)){
                if(isNullorEmpty(disposition)) {
                    ncCostPopupData.setScrapRejectTotalUnits(BigDecimal.ZERO);
                } else {
                    List<String> businessUnitList = businessUnitService.getChildParentBusinessUnitList(businessUnit);
                    GDispCodes gDispositionCode = dispositionCodesDAO.getActiveDisposition(disposition, businessUnitList);
                    if(gDispositionCode != null && ("S".equals(gDispositionCode.getMrpDisCode()) || "R".equals(gDispositionCode.getMrpDisCode()))) {
                        ncCostPopupData.setScrapRejectTotalUnits(lineQty);
                    } else {
                        ncCostPopupData.setScrapRejectTotalUnits(BigDecimal.ZERO);
                    }
                    ncCostPopupData.setScrapRejectDisp(disposition);
                }
                if(ncCostPopupData.getScrapRejectUnitCost() != null && ncCostPopupData.getScrapRejectTotalUnits() != null) {
                    BigDecimal totalCost = ncCostPopupData.getScrapRejectUnitCost().multiply(ncCostPopupData.getScrapRejectTotalUnits());
                    ncCostPopupData.setScrapRejectTotalCost(totalCost.setScale(2, RoundingMode.HALF_UP));
                }
                ncTracePopupDAO.saveOrUpdate(ncCostPopupData);
            }
        }
    }

    private void deleteTaskIfNotRequiredInNcLineD(NclineD nclineDUpdate) throws Exception{
        if(nclineDUpdate.isDeleteTaskPlans()) {
            List<String> letters = new ArrayList<>();
            letters.add(nclineDUpdate.getNcLetter());
            long[] lineNumbers = { nclineDUpdate.getLineNumber() };
            List<NcTaskPlan> ncTaskPlansFromDb = nonconformanceTaskDAO.getNcTaskPlansFromDb(nclineDUpdate.getBusinessUnit(), nclineDUpdate.getNcsn(), letters, lineNumbers);
            for(NcTaskPlan taskToDelete : ncTaskPlansFromDb) {
                nonconformanceTaskDAO.deleteNcTaskPlan(taskToDelete);
            }
            nclineDUpdate.setDeleteTaskPlans(false);
        }
    }

    private void deleteTaskIfNotRequiredInNcLine(Ncline nclineUpdate) throws Exception{
        if(nclineUpdate.isDeleteTaskPlans()) {
            List<String> letters = new ArrayList<>();
            letters.add(nclineUpdate.getNcLetter());
            long[] lineNumbers = { 1 };
            List<NcTaskPlan> ncTaskPlansFromDb = nonconformanceTaskDAO.getNcTaskPlansFromDb(nclineUpdate.getBusinessUnit(), nclineUpdate.getNcsn(), letters, lineNumbers);
            for(NcTaskPlan taskToDelete : ncTaskPlansFromDb) {
                nonconformanceTaskDAO.deleteNcTaskPlan(taskToDelete);
            }
            nclineUpdate.setDeleteTaskPlans(false);
        }
    }

    private void deleteTasksIfDispositionChange(NclineD nclineDUpdate) throws Exception {
        List<String> letters = new ArrayList<>();
        letters.add(nclineDUpdate.getNcLetter());
        long[] lineNumbers = { nclineDUpdate.getLineNumber() };
        List<NcTaskPlan> ncTaskPlansFromDb = nonconformanceTaskDAO.getNcTaskPlansFromDb(nclineDUpdate.getBusinessUnit(), nclineDUpdate.getNcsn(), letters, lineNumbers);
        for(NcTaskPlan taskToDelete : ncTaskPlansFromDb) {
            nonconformanceTaskDAO.deleteNcTaskPlan(taskToDelete);
        }
    }


    private void checkAutoFillDisposition(NclineD nclineD, NcTypeExtDTO ncType, Nonconform ncRecord, String loginId) throws Exception{
         List<NcTypeTaskPlanTemplate> ncTaskPlanTemplateList = nonconformanceTaskDAO.getTaskPlanTemplate(ncRecord.getNcType(), nclineD.getDisposition(), ncRecord.getBusinessUnit());
         if(ncTaskPlanTemplateList.size() == 1 ){
             //if Single task plan template auto assign
             List<String> letterList = new ArrayList<>();
             long[] lineNumbers = new long[2];
             if("T".equals(ncType.getConsolidateTaskPlan())){
                 // leave them both blank
//                List<String> letterList = new ArrayList<>(); == null
//                long[] lineNumbers = new long[2]; == null
             } else if ("T".equals(ncType.getApplyTaskPlanToEntireNc())) {
                 letterList.add(nclineD.getNcLetter());
                 letterList.add("A");
                 lineNumbers[0] = nclineD.getLineNumber();
                 lineNumbers[1] = 1L;
             } else {
                 letterList.add(nclineD.getNcLetter());
                 lineNumbers[0] = nclineD.getLineNumber();
             }
             int sequenceNumber = 1;
             //create task plan list to save
             List<NcTaskPlanDTO> ncTaskPlans = new ArrayList<>();
             List<NcTaskPlan> ncTaskPlansFromDb = nonconformanceTaskDAO.getNcTaskPlansFromDb(ncRecord.getBusinessUnit(), ncRecord.getNcsn(), letterList, lineNumbers);
             if(ncTaskPlansFromDb.size() == 0){
                 // no task plan currently exists add task plan
                 NcTaskPlanUpdateDTO taskRequest = new NcTaskPlanUpdateDTO(ncRecord.getBusinessUnit(), ncRecord.getNcsn(), loginId, letterList, lineNumbers);
                 List<NcTaskPlanTemplateUpper> ncTaskPlanTemplateUpperList = nonconformanceTaskDAO.getTaskPlanTemplateUpper(ncTaskPlanTemplateList.get(0).getTemplateName(),ncTaskPlanTemplateList.get(0).getBusinessUnit());
                 if(ncTaskPlanTemplateUpperList.size() > 0){
                     List<NcTaskPlanTemplateLower> taskPlanLowerList = nonconformanceTaskDAO.getTaskPlanTemplateLower(ncTaskPlanTemplateUpperList.get(0).getTemplateUlsn(),ncTaskPlanTemplateUpperList.get(0).getBusinessUnit());
                     for(NcTaskPlanTemplateLower temp : taskPlanLowerList){

                        MemoResponseDTO taskPlanText =  memoService.getMemoText(new MemoRequestDTO("NC", "A", temp.getTaskPlanMtsn(), nclineD.getBusinessUnit()), nclineD.getBusinessUnit());

                         NcTaskPlanDTO task = new NcTaskPlanDTO(0, taskPlanText.getMemoHtml(), temp.getTaskPlanType(), 0L,
                                0L, ncRecord.getNcsn(), nclineD.getNcLetter(), nclineD.getLineNumber(), nclineD.getBusinessUnit(), temp.getTaskCode(),
                                temp.getTaskDesc(), temp.getTaskPlanMtsn(), temp.getAttachGrpTaskPlan(), isNullorEmpty(taskPlanText.getMemoHtml()) ? "F" : "T" , "F",
                                "F", 1L, loginId, 1L, 0L, 0L,
                                (long) sequenceNumber, 0L, 0L, "F", temp.getSkillLevel(), temp.getAssignTo());
                        ncTaskPlans.add(task);
                        sequenceNumber++;
                     }
                     if(ncTaskPlans.size() > 0){
                         //save task plan using ncTask plan service
                        taskRequest.setNcTaskPlans(ncTaskPlans);
                        nonconformanceTaskService.insertOrUpdateNcTaskPlan(taskRequest);
                     }

                 }

             }
         }
    }

    public NclineClsListDTO saveNclinesClsForNc(NclineClsListDTO req) throws Exception{
        NclineClsListDTO response = new NclineClsListDTO();
        List<NclineCls> nclineClsListResponse = new ArrayList<>();
        List<NclineCls> nclineClsList = req.getNcLineClsList();
        List<NclineCls> nclineClsListFromDb = nonconformanceDAO.getNclinesCls(req.getNcsn(), req.getBusinessUnit());
        for(NclineCls nclineCls: nclineClsList){
            NclineCls nclineClsUpdate = null;
            NclineCls fetchedNclineCls = null;
            nclineCls.setNcsn(req.getNcsn());
            boolean found = false;
            for(int i = 0; i < nclineClsListFromDb.size() && !found; i++) {
                if (nclineClsListFromDb.get(i).getNcLetter().equals(nclineCls.getNcLetter()) && (nclineClsListFromDb.get(i).getLineNumber() == nclineCls.getLineNumber())) {
                    fetchedNclineCls = nclineClsListFromDb.get(i);
                    found = true;
                }
            }

            boolean canSave = false;
            NclineCls updatesNclineCls = new NclineCls();
            BeanUtils.copyProperties(nclineCls, updatesNclineCls,getNullPropertyNames(nclineCls));
            if(fetchedNclineCls != null) {
                updatesNclineCls.setRevision(fetchedNclineCls.getRevision());
                String[] excludedProperties = {"ndate", "clsCommentsText", "isAttachmentRevised", "isTextRevised", "nclineClsPk", "isPopupRevised", "popupLnComplete", "letterAndLine", "lineQty", "isLetterUpdating"};
                canSave = (PropertyHelper.isModified(fetchedNclineCls, updatesNclineCls, false, excludedProperties)
                        || ("T".equalsIgnoreCase(nclineCls.getIsTextRevised()))
                        || ("T".equalsIgnoreCase(nclineCls.getIsAttachmentRevised()))
                        || ("T".equalsIgnoreCase(nclineCls.getIsLetterUpdating())));
                nclineClsUpdate = fetchedNclineCls;
            } else {
                canSave = true;
                updatesNclineCls.setRevision(0);
                nclineClsUpdate = updatesNclineCls;
            }
            if (!canSave) {
                nclineClsListResponse.add(nclineClsUpdate);
            }
            if (!canSave) {
                continue;
            }
            nclineClsUpdate.setNdate(dateUtils.getCurrentUTCDate());
            nclineClsUpdate.setLoginid(req.getLoginId());
            String[] excludedProperties_ = {"ndate", "loginid"};
            BeanUtils.copyProperties(updatesNclineCls, nclineClsUpdate, excludedProperties_);
            nclineClsUpdate.setRevision(nclineClsUpdate.getRevision() + 1);
            updateNclineClsMemoText(nclineClsUpdate);
            nonconformanceDAO.updateNcLineCls(nclineClsUpdate);
            nclineClsUpdate.setIsLetterUpdating("F");
            nclineClsListResponse.add(nclineClsUpdate);
        }
        for(NclineCls nclineCls :nclineClsListResponse){
            nclineCls.setLetterAndLine(nclineCls.getNcLetter()+String.valueOf(nclineCls.getLineNumber()));
        }
        response.setNcLineClsList(nclineClsListResponse);

        return response;
    }

    private void updateNclineCMemoText(NclineC nclineC) {
        if(nclineC.getIsCauseTextRevised().equalsIgnoreCase("T")){
            nclineC.setCauseMtsn(memoService.saveMemo("NC", nclineC.getBusinessUnit(), nclineC.getCauseDescription(), 0L));
        }
        if(nclineC.getIsCaTextRevised().equalsIgnoreCase("T")){
            nclineC.setCorrectMtsn(memoService.saveMemo("NC", nclineC.getBusinessUnit(), nclineC.getCorrectiveActionDescription(), 0L));
        }
    }

    private void updateNclineDMemoText(NclineD nclineD) {
        if(("T".equalsIgnoreCase(nclineD.getIsTextRevised()))){
            nclineD.setDispMtsn(memoService.saveMemo("NC", nclineD.getBusinessUnit(), nclineD.getDispDescription(), 0L));
        }
        if(("T".equalsIgnoreCase(nclineD.getIsInvestTextRevised()))){
            nclineD.setInvestigationMtsn(memoService.saveMemo("NC", nclineD.getBusinessUnit(), nclineD.getNcInvestigation(), 0L));
        }

    }

    private void updateNclineClsMemoText(NclineCls nclineCls) {
        if(nclineCls.getIsTextRevised().equalsIgnoreCase("T")){
            nclineCls.setCloseMtsn(memoService.saveMemo("NC", nclineCls.getBusinessUnit(), nclineCls.getClsCommentsText(), 0L));
        }
    }

    private void reassign(Session session, Nonconform nonconformance, String assignTo, NcTypeHistDTO ncTypeObj ) throws Exception {
        if (StringUtils.isNotEmpty(assignTo)) {
            nonconformance.setNcWhoResp(assignTo);
            if(TipUtils.isApprovalGroup(assignTo)) {
                nonconformance.setNcDeptResp(null); // approval groups don't have a dept num.
            } else {
                AcIdsBum acIdsBum = accessControlDAO.getAcIdsBumByLoginIdAndBusinessUnit(assignTo, nonconformance.getBusinessUnit());
                String ncDeptResp = (acIdsBum != null) ? acIdsBum.getDeptNum() : null;
                nonconformance.setNcDeptResp(ncDeptResp);
        }
        }

        if("T".equals(ncTypeObj.getResetEscIfReassign())){
            setNCEscalationInfo(session, ncTypeObj, nonconformance);
        } else {
            if(StringUtils.isNotEmpty(assignTo)) {
                nonconformance.setLastEscLoginid(assignTo);
            }
        }
    }

    @Transactional
    public ReassignNcResponseDTO reassignNonconformance(ReassignNcRequestDTO req) throws Exception{
        Session session = sessionFactory.getCurrentSession();
        ReassignNcResponseDTO response = new ReassignNcResponseDTO();
        Nonconform ncRecord = nonconformanceDAO.getNonconformance(session, req.getNcsn(), req.getBusinessUnit());
        if(ncRecord != null) {
            session.detach(ncRecord);
        }
        NcTypeHistDTO ncTypeObj = ncTypeDAO.getNcTypeHistForBu(session, ncRecord.getNcType(), ncRecord.getNcTypeRev(), ncRecord.getBusinessUnit());
        if( StringUtils.isBlank(req.getNewNcWhoResp()) ) {
            GVendor gVendor = gVendorDAO.getGVendor(session, req.getSupplierNumber(), req.getBusinessUnit());
            SrSetup srSetup = srSetupDAO.getActiveCategory(session, gVendor.getSrCategory(), req.getBusinessUnit());
            reassign(session, ncRecord, srSetup.getDefaultInternalContact1(), ncTypeObj);
        } else{
            reassign(session, ncRecord, req.getNewNcWhoResp(), ncTypeObj);
        }

        updateNc(session, ncRecord, req.getReassignComntText(), true, "REASSIGN", req.getCcLoginId(), false, false);
        Nonconform nonconform = nonconformanceDAO.getNonconformance(session, req.getNcsn(), req.getBusinessUnit());
        nonconform.setAssignedToName(getLoginIdOrApprovalGroupDescription(nonconform.getNcWhoResp(), req.getBusinessUnit()));
        response.setNcRecord(nonconform);
        GBusinessUnit gBusinessUnit = businessUnitDAO.getGBusinessUnit(nonconform.getBusinessUnit(), session);
        if(ncTypeObj.getUseEmailForNc() == null || ncTypeObj.getUseEmailForNc().isEmpty()) {
            ncTypeObj.setUseEmailForNc(gBusinessUnit.getUseEmailForNc());
        }
        GBusinessUnit businessUnitRecord = businessUnitDAO.getGBusinessUnit(userInfo.getBusinessUnit());
        if("T".equals(ncTypeObj.getUseEmailForNc()) && "T".equals(businessUnitRecord.getgBusinessUnitExt().getEnableEmailAgent())) {
            notificationTemplateService.writeEmailRecordForNc(session, nonconform, ncTypeObj.getNotiTempltReassigned(), req.getReassignComntText(), false, null, req.getCcLoginId(), false, false, false, null);
        }
        return response;

    }

    public String getLoginIdOrApprovalGroupDescription(String assignedTo, String businessUnit){
        String assignedToName;
        if (assignedTo.equals(assignedTo.toLowerCase())) {
            assignedToName = acIdsDAO.getLoginIdFullNameById(assignedTo);
        } else {
            List<String> buList = businessUnitService.getBusinessUnitList(businessUnit);
            GApprGroups gApprGroups = gApprovalGroupsDAO.getGApprovalGroups(buList, assignedTo);
            if ( gApprGroups == null ) {
                assignedToName = "";
            } else {
                assignedToName = gApprGroups.getGroupName();
            }
        }
        return assignedToName;
    }

    public validationAssignToDataResponseDTO validateLoginId(String loginId) throws Exception{
        validationAssignToDataResponseDTO response = new validationAssignToDataResponseDTO();
        if(!isNull(loginId)) {
            String bu = userInfo.getBusinessUnit();
            if ((loginId.equals(loginId.toLowerCase()))) {
                AcIdsBum acIdsBum = businessUnitDAO.getAcIdsBum(loginId, bu);
                AcIds acIds = businessUnitDAO.getAcIds(loginId);
//                acIds.setCommentsText(null);    //JSON serialization fails if Comments Text not null
                response.setId(acIds);
                if (isNull(acIdsBum) || !acIds.getRStatus().equals("A")) {
                    response.setMessage("INVALID_LOGINID");
                } else {
                    acIds.setCommentsText(null);
                }
            } else {
                response.setMessage("INVALID_LOGINID");
            }
        }
        return response;
    }


    public validationAssignToDataResponseDTO validateAssignToData(String loginId) throws Exception{
        return validateAssignToData(loginId, "", "");
    }

    public validationAssignToDataResponseDTO validateAssignToData(String loginId, String supplier, String siteCode) throws Exception{
        validationAssignToDataResponseDTO response = new validationAssignToDataResponseDTO();
        if(!isNull(loginId)){
            String bu = userInfo.getBusinessUnit();
            if((loginId.equals(loginId.toLowerCase()))){
                AcIdsBum acIdsBum = businessUnitDAO.getAcIdsBum(loginId, bu);
                AcIds acIds = businessUnitDAO.getAcIds(loginId);
//                acIds.setCommentsText(null);    //JSON serialization fails if Comments Text not null
                response.setId(acIds);
                if( isNull(acIdsBum) || !acIds.getRStatus().equals("A") ) {
                    response.setMessage("INVALID_LOGINID");
                }
                else{
                    acIds.setCommentsText(null);
                }
            } else if((loginId.equals(loginId.toUpperCase()))) {
                List<String> buList = businessUnitService.getChildParentBusinessUnitList(bu);
                GApprGroups gApprGroupsRecord = gApprovalGroupsDAO.getGApprovalGroups(buList, loginId);
                response.setAppGroup(gApprGroupsRecord);
                if( isNull(gApprGroupsRecord) || !gApprGroupsRecord.getRStatus().equals("A") ){
                    response.setMessage("INVALID_APPR_GROUP");
                }
                else if (!isNullorEmpty(supplier)) {
                    ApprovalGroupSuppRelResponseDTO supplierAccessResponse = approvalGroupService.getApprGroupSuppAccessGridData(bu,gApprGroupsRecord.getApprovalGroup());
                    List<ApprovalGroupSuppRelDTO>  supplierAccessList = !isNull(supplierAccessResponse) ? supplierAccessResponse.getApprovalGroupSupplierAccessList()
                            : new ArrayList<>();
                    if (!isNull(supplierAccessList) && !supplierAccessList.isEmpty()) {
                        boolean isMatched = false;
                        String apprSiteCode = "";
                        for (ApprovalGroupSuppRelDTO supplierAccess : supplierAccessList) {
                            apprSiteCode = "";
                            if (!isNull(supplierAccess.getSiteCode())){
                                apprSiteCode = supplierAccess.getSiteCode();
                            }
                            if ((supplierAccess.getSupplierNumber().equals(supplier) && apprSiteCode.equals(siteCode))) {
                                isMatched = true;
                            }
                        }
                        if (!isMatched) {
                            response.setMessage("APPROVAL_GRP_RELATED_RELATED_TO_DIFF_SUPPLIER_AND_SITECODE");
                        }
                    }
                }
            } else {
                response.setMessage("INVALID_MIXED");
            }
        }
        return response;
    }

    public void reassignNc(Session session, Nonconform nonconformance, String businessUnit, NcTypeHistDTO ncTypeObj, String assignedTo, String reassignComment, boolean isProcessing) throws Exception{
        if(isNullorEmpty(assignedTo)){
//            nonconformance.setNcWhoResp("njp");
//            nonconformance.setNcDeptResp("1");
        }else{
            nonconformance.setNcWhoResp(assignedTo);
        }
//        Date dateToday = dateUtils.getCurrentUTCDate();
//        nonconformance.setLastEscLoginid("");
        if("T".equals(ncTypeObj.getResetEscIfReassign())){
            setNCEscalationInfo(session, ncTypeObj, nonconformance);
        } else {
            if(!isNullorEmpty(assignedTo)) {
                nonconformance.setLastEscLoginid(assignedTo);
            }
        }
        GBusinessUnit gBusinessUnit = businessUnitDAO.getGBusinessUnit(nonconformance.getBusinessUnit());
        if((ncTypeObj.getUseEmailForNc() == null || ncTypeObj.getUseEmailForNc().isEmpty()) && gBusinessUnit != null) {
            ncTypeObj.setUseEmailForNc(gBusinessUnit.getUseEmailForNc());
        }
        if ( "T".equals(ncTypeObj.getUseEmailForNc()) ) {
            if (session == null) {
                notificationTemplateService.writeEmailRecordForNc(nonconformance, ncTypeObj.getNotiTempltReassigned(), reassignComment, false, "", "", isProcessing, false, false, null, null);
            } else {
                notificationTemplateService.writeEmailRecordForNc(session, nonconformance, ncTypeObj.getNotiTempltReassigned(), reassignComment, false, "", "", isProcessing, false, false, null);
            }
        }
    }

    public boolean shouldValidateNcTaskPlanReqForCurrentSatus(Nonconform nonconformance, NcTypeHistDTO ncTypeHistObj) {
        if (nonconformance.getNcStatus().equals("NEW") && !ncTypeHistObj.getActivateSpr().equals("T") && !ncTypeHistObj.getActivatePre().equals("T") && !ncTypeHistObj.getActivateDis().equals("T")) {
            return true;
        } else if(nonconformance.getNcStatus().equals("SPR") && !ncTypeHistObj.getActivatePre().equals("T") && !ncTypeHistObj.getActivateDis().equals("T")) {
            return true;
        } else if (nonconformance.getNcStatus().equals("WPD") && !ncTypeHistObj.getActivateDis().equals("T")) {
            return true;
        } else {
            return false;
        }
    }

    public boolean hasTaskPlan(Nonconform nonconformance, NcTypeHistDTO ncTypeHistObj){
        Set letterWithTaskPlan = nonconformanceTaskDAO.getLetterAndLineByTaskPlan(nonconformance.getBusinessUnit(), nonconformance.getNcsn());
//        NcTypeHist ncTypeHist = ncTypeDAO.getNcTypeHist(nonconformance.getNcType(), nonconformance.getNcTypeRev(), nonconformance.getBusinessUnit());
        if(shouldValidateNcTaskPlanReqForCurrentSatus(nonconformance, ncTypeHistObj)){
            List<Ncline> nclineList = nonconformanceDAO.getNclines(nonconformance.getNcsn(), nonconformance.getBusinessUnit());
            if(ncTypeHistObj.getApplyTaskPlanToEntireNc().equals("T")){
                if("T".equals(nclineList.get(0).getDetailTaskPlanReq()) && !letterWithTaskPlan.contains(nclineList.get(0).getNcLetter()+"1")){
                     return false;
                } else if("F".equals(nclineList.get(0).getDetailTaskPlanReq())) {
                   for(int i=0; i<nclineList.size(); i++){
                        if("T".equals(nclineList.get(i).getDetailTaskPlanReq()) && !letterWithTaskPlan.contains(nclineList.get(i).getNcLetter()+"1")){
                            return false;
                        }
                    }
                }

            }else{
                for(int i=0; i<nclineList.size(); i++){
                    if("T".equals(nclineList.get(i).getDetailTaskPlanReq()) && !letterWithTaskPlan.contains(nclineList.get(i).getNcLetter()+"1")){
                        return false;
                    }
                }
            }

        } else if(nonconformance.getNcStatus().equals("WD")) {
            List<NclineD> nclineDList = nonconformanceDAO.getNclinesD(nonconformance.getNcsn(), nonconformance.getBusinessUnit());
            if(ncTypeHistObj.getApplyTaskPlanToEntireNc().equals("T")){
                if("T".equals(nclineDList.get(0).getDetailTaskPlanReq()) && !letterWithTaskPlan.contains(nclineDList.get(0).getNcLetter()+"1")){
                     return false;
                } else if("F".equals(nclineDList.get(0).getDetailTaskPlanReq())) {
                   for(int i=0; i<nclineDList.size(); i++){
                        if("T".equals(nclineDList.get(i).getDetailTaskPlanReq()) && !letterWithTaskPlan.contains(nclineDList.get(i).getNcLetter()+"1")){
                            return false;
                        }
                    }
                }
            }else{
                for(int i=0; i<nclineDList.size(); i++){
                    if("T".equals(nclineDList.get(i).getDetailTaskPlanReq()) && !letterWithTaskPlan.contains(nclineDList.get(i).getNcLetter()+String.valueOf(nclineDList.get(i).getLineNumber()))){
                        return false;
                    }
                }
            }
        }
        return true;
    }

    public boolean isTaskPlansCompleted(Nonconform nonconformance, boolean fromInterface) throws Exception{
        List<String> businessUnits;
        if(fromInterface) {
            businessUnits = businessUnitService.getBusinessUnitList(nonconformance.getBusinessUnit());
        } else {
            businessUnits  = businessUnitService.getChildParentBusinessUnitList(nonconformance.getBusinessUnit());
        }
        List<TaskPlanDataDTO> taskplanList = nonconformanceTaskDAO.getTaskPlanDataForSQM(businessUnits, nonconformance.getNcsn() , null, null, null);
        for(TaskPlanDataDTO taskPlanData : taskplanList){
            if(taskPlanData.getTaskPlanType().equalsIgnoreCase("B") && (isNull(taskPlanData.getDateCompleted()) || isNull(taskPlanData.getDateInspected()))){
                return false;
            } else if(taskPlanData.getTaskPlanType().equalsIgnoreCase("T") && !("T".equalsIgnoreCase(taskPlanData.getTaskComplete()))) {
                return false;
            } else if(taskPlanData.getTaskPlanType().equalsIgnoreCase("I") && !("T".equalsIgnoreCase(taskPlanData.getInspectComplete()))) {
                return false;
            }
        }
        return true;
    }

    public ApprovalGroupResponseDTO getApprovalGroupData(ApprovalGroupRequestDTO req){
        ApprovalGroupResponseDTO response = new ApprovalGroupResponseDTO();
        List<GApprGroupsToLoginRel> respList = new ArrayList<>();
        List<String> buList = businessUnitService.getChildParentBusinessUnitList(req.getBusinessUnit());
        if(!isNullorEmpty(req.getApprovalGroup())){
            GApprGroups gApprGroupsRecord = gApprovalGroupsDAO.getGApprovalGroups(buList, req.getApprovalGroup());
            if(!isNull(gApprGroupsRecord)){
                if(gApprGroupsRecord.getForceLoginidUse().equals("T")){
//                    List<GApprGroupsToLoginRel> recordList = gApprGroupsToLoginRelDAO.getGApprGroupsToLoginRelRecords(req.getApprovalGroup(), buList, "NC");
                    List<GSecToApprGrp> gSecToApprList = securityDAO.getSecGrpAssociatedToApprovalGrp(req.getApprovalGroup(), req.getBusinessUnit());
                    if (gSecToApprList != null && !gSecToApprList.isEmpty()) {
                        List<String> uniqueLoginIdList = new ArrayList<String>();
                        for (GSecToApprGrp rel : gSecToApprList) {
                            List<SecGroupLoginRelDTO> loginIdList = securityDAO.getSecGrpToLoginIdList(rel.getSecurityGroup(), req.getBusinessUnit());
                            if(!isNull(loginIdList) && !loginIdList.isEmpty()){
                                for(SecGroupLoginRelDTO secToLoginId : loginIdList){
                                    if(!uniqueLoginIdList.contains(secToLoginId.getLoginId())){
                                        uniqueLoginIdList.add(secToLoginId.getLoginId());
                                        GApprGroupsToLoginRel rec = new GApprGroupsToLoginRel();
                                        rec.setFirstName(secToLoginId.getFirstName());
                                        rec.setLastName(secToLoginId.getLastName());
                                        rec.setLoginid(secToLoginId.getLoginId());
                                        rec.setBusinessUnit(req.getBusinessUnit());
                                        rec.setApprovalGroup(req.getApprovalGroup());
                                        respList.add(rec);
                                    }
                                }
                            }
                        }
                        if(isNull(respList) || respList.isEmpty()){
                            response.setMessage("LOGINS_NOT_CONFIGURED_FOR_APPROVAL_GROUP");
                            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                        }
                        else{
                            response.setLoginIdList(respList);
                        }
                    } else {
                        response.setMessage("LOGINS_NOT_CONFIGURED_FOR_APPROVAL_GROUP");
                        response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                    }
                }
                response.setApprovalGroup(gApprGroupsRecord.getApprovalGroup());
            }
        }

        return response;

    }

    public NcCreateAndUpdateRequestDTO createNcForViaCreateForm(NcCreateAndUpdateRequestDTO req) throws IllegalAccessException, InvocationTargetException, SQLException, Exception{
        Nonconform request = req.getNonconformance();
        NcType ncType = ncTypeDAO.getNcType("PD", 0, req.getBusinessUnit());
        request.setNcTypeRev(ncType.getTypeRev());
        if(!isNullorEmpty(request.getNcType())){
            Nonconform ncRecord = null;
            long ncPkTemp = 0;
            if(req.isIsNcUpdating()){
                ncRecord = nonconformanceDAO.getNonconformance(req.getNcsn(),req.getBusinessUnit());
                if(ncRecord == null){
                    req.setMessage(PropertyUtil.getString("NONCONFORMANCE_NOT_FOUND"));
                    req.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                    return req;
                }else{
                    ncPkTemp = ncRecord.getNonconformPk();
                    request.setRevision(ncRecord.getRevision()+1);
                }
            }else if(req.isIsNcCreating()){
                ncRecord = new Nonconform();
            }
            if(isNullorEmpty(req.getMessage())){
                BeanUtils.copyProperties(request, ncRecord, getNullPropertyNames(request));
                this.initializeOrUpdateNcViaForm(req, ncRecord);
                if(ncPkTemp != 0){
                    ncRecord.setNonconformPk(ncPkTemp);
                }
                if(req.isIsNcCreating()){
                    ncRecord.setNcDateCreat(dateUtils.getCurrentUTCDate());
                    nonconformanceDAO.saveNonconformance(ncRecord);
                    Nonconform ncRecordFromDB = nonconformanceDAO.getNonconformance(ncRecord.getNcsn(), ncRecord.getBusinessUnit());
                    NclineListDTO nclineReqDTO = new NclineListDTO();
                    nclineReqDTO.setBusinessUnit(ncRecordFromDB.getBusinessUnit());
                    nclineReqDTO.setNcLineList(req.getNcLineList());
                    nclineReqDTO.setNcsn(ncRecordFromDB.getNcsn());
                    nclineReqDTO.setLoginId(req.getLoginId());
                    saveDiscrepancyForNcViaForm(nclineReqDTO);
//                    saveNcSerialMaster(req.getSerialMaster(), ncRecord.getNcsn());
                    agingService.saveAgingInfo("NC", ncRecord.getNcsn(), "-", ncRecord.getNcStatus(),
                            ncRecord.getNcWhoResp(), ncRecord.getNcDeptResp(), ncRecord.getNcRev(),
                            null, userInfo.getLoginId(), userInfo.getBusinessUnit());
                } else if(req.isIsNcUpdating()) {
                    nonconformanceDAO.updateNonconformance(ncRecord);
//                    if (!previousStatus.equals(ncRecord.getNcStatus()) || !previousResp.equals(ncRecord.getNcWhoResp())) {
//                        agingService.saveAgingInfo("NC", ncRecord.getNcsn(), previousStatus, ncRecord.getNcStatus(),
//                            ncRecord.getNcWhoResp(), ncRecord.getNcDeptResp(), ncRecord.getNcRev(),
//                            null, userInfo.getLoginId(), ncRecord.getBusinessUnit());
//                    }
                }
                req.setNonconformance(ncRecord);
            }
        }else{
            req.setMessage(PropertyUtil.getString("NC_TYPE_CAN_NOT_BE_LEFT_BLANK"));
            req.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }

        return req;
    }

    private void initializeOrUpdateNcViaForm(NcCreateAndUpdateRequestDTO request, Nonconform ncRecord) throws SQLException{
        Nonconform req = request.getNonconformance();
        NcTypeExtDTO ncType = ncTypeDAO.getNcTypeExtDTO(req.getNcType(), req.getNcTypeRev(), request.getBusinessUnit());
        if(request.isIsNcCreating()){
            ncRecord.setNcStatus("NEW");
            ncRecord.setNcSerials(booleanToSimpleString(request.isIsSerialized()));
            ncRecord.setNcDateCreat(dateUtils.getCurrentUTCDate());
            ncRecord.setRevision(0);
            BigDecimal cost =BigDecimal.valueOf(0);
            ncRecord.setPartExtendedCost(cost);
            ncRecord.setNcLotControlled(booleanToSimpleString(request.isIsLotControlled()));

            //Set next escalation date
            if(ncType.getEscNotifyNew() != null && ncType.getEscNotifyNew() > 0){
                ncRecord.setNextEscDate(nextDateInRange.calculateNextDate(dateUtils.getCurrentUTCDate(), ncType.getEscNotifyNew(), req.getBusinessUnit()));
                ncRecord.setLastEscLoginid("");
            } else {
                ncRecord.setNextEscDate(null);
                ncRecord.setLastEscLoginid("");
            }
            //Default Values
            ncRecord.setNcRev("A");
            ncRecord.setEditSerials("T");
            ncRecord.setModLinkBroken("F");
            ncRecord.setPopupComplete("T".equals(req.getPopupComplete()) ? "T" : "F");
            ncRecord.setAttachGrpAppr(0);
            ncRecord.setIsIdentPopupRevised("F");
            ncRecord.setIsApprovalAttachmentRevised("F");
            ncRecord.setIsKeyDataModified("F");
            ncRecord.setTaskPlanComplete("F");
            ncRecord.setAssocWorkOrderAdded("F");
            ncRecord.setAssocReceiverAdded("F");
            ncRecord.setNcInspector(req.getNcInspector());
            ncRecord.setNcWhoResp(req.getNcInspector());
            ncRecord.setTypeSrClass(ncType.getTypeSrClass());
            ncRecord.setCheckedStatus("o");
            ncRecord.setIsApprovalTextRevised("F");
            ncRecord.setRevision(ncRecord.getRevision() + 1);
        }
        //TODO Set ca date required (due date) based on default response days parameter of CA Type.// need to discuss more about the parameter for the workdays count....
        ncRecord.setWhoModified(req.getNcInspector());
        ncRecord.setDateModified(dateUtils.getCurrentUTCDate());
        ncRecord.setNcDeptResp(userInfo.getDeptResp());
        ncRecord.setReworkOperationCode(ncRecord.getReworkOperationCode().toUpperCase());
        ncRecord.setHoldOperationCode(ncRecord.getHoldOperationCode().toUpperCase());
    }

    public NclineListDTO saveDiscrepancyForNcViaForm(NclineListDTO req) throws Exception{
        NclineListDTO response = new NclineListDTO();
        List<Ncline> nclineListResponse = new ArrayList<>();
        List<Ncline> nclineList = req.getNcLineList();
        List<Ncline> nclineListFromDb = nonconformanceDAO.getNclines(req.getNcsn(), req.getBusinessUnit());
        // BUG 2744655: Defense-in-depth. Never mass-delete every NCLINE when the incoming list is
        // empty/null (stale, uninitialized client state); return the existing lines unchanged instead.
        if((isNull(nclineList) || nclineList.isEmpty()) && !isNull(nclineListFromDb) && !nclineListFromDb.isEmpty()){
            response.setNcLineList(nclineListFromDb);
            return response;
        }
        if(!isNull(nclineListFromDb)){
            nclineListFromDb.forEach((nclineFromDb) -> {
                boolean found = false;
                for(int i = 0; i < nclineList.size() && !found; i++) {
                    found = nclineList.get(i).getNcLetter().equals(nclineFromDb.getNcLetter());
                }
                if (!found) {
                    nonconformanceDAO.deleteNcLetter(nclineFromDb);
                }
            });
        }

        for(Ncline ncline: nclineList){
            Ncline nclineUpdate = null;
            Ncline fetchedNcline = null;
            ncline.setNcsn(req.getNcsn());
            //Ncline fetchedNcline = nonconformanceDAO.getNcline(aNcsn, dto.getNcLetter(), dto.getBusinessUnit());
            boolean found = false;
            for(int i = 0; i < nclineListFromDb.size() && !found; i++) {
                if (nclineListFromDb.get(i).getNcLetter().equals(ncline.getNcLetter())) {
                    fetchedNcline = nclineListFromDb.get(i);
                    found = true;
                }
            }

            boolean isNew = isNull(fetchedNcline);
            boolean canSave = false;

            Ncline updatesNcline = new Ncline();
            BeanUtils.copyProperties(ncline, updatesNcline,getNullPropertyNames(ncline));

            if (isNew) {
                canSave = true;
                nclineUpdate = updatesNcline;
                //SET DEFAULT PEOPERTIES
                setDeafultNclineFields(nclineUpdate);
            } else {
                updatesNcline.setRevision(fetchedNcline.getRevision());
                String[] excludedProperties = {"ndate", "ncDesc","isAttachmentRevised","isInvestAttachmentRevised","isInvestTextRevised","isTextRevised","nclinePk","isPopupRevised","popupComplete","attachmentGrpInvestigation"};
                canSave = (PropertyHelper.isModified(fetchedNcline, updatesNcline, false, excludedProperties)
                        || ("T".equalsIgnoreCase(ncline.getIsTextRevised()))
                        || ("T".equalsIgnoreCase(ncline.getIsAttachmentRevised())));
                nclineUpdate = fetchedNcline;
            }
            if (!canSave) {
                nclineListResponse.add(nclineUpdate);
            }
            if (!canSave) {
                continue;
            }

            nclineUpdate.setNdate(dateUtils.getCurrentUTCDate());
            nclineUpdate.setLoginid(req.getLoginId());
            if (isNew) {
                nclineUpdate.setRevision(1);
                nclineUpdate.setBusinessUnit(req.getBusinessUnit());
                if(!isNullorEmpty(nclineUpdate.getReferenceDesignator())){
                    nclineUpdate.setReferenceDesignator(nclineUpdate.getReferenceDesignator().toUpperCase());
                }
                nonconformanceDAO.saveNcLine(nclineUpdate, nclineUpdate.getNcDesc(), "");
            } else {
//                Ncline nclineTemp = nonconformanceDAO.getNcline(updatesNcline.getNcsn(), updatesNcline.getNcLetter(), updatesNcline.getBusinessUnit());
                String[] excludedProperties = {"ndate", "nclinePk"};
//                updatesNcline.setNdate(dateUtils.getCurrentUTCDate());
//                updatesNcline.setLoginid(req.getLoginId());
//                updatesNcline.setNclinePk(nclineUpdate.getNclinePk());
                BeanUtils.copyProperties(updatesNcline, nclineUpdate, excludedProperties);
                nclineUpdate.setRevision(nclineUpdate.getRevision() + 1);
                if(!isNullorEmpty(nclineUpdate.getReferenceDesignator())){
                    nclineUpdate.setReferenceDesignator(nclineUpdate.getReferenceDesignator().toUpperCase());
                }
                nonconformanceDAO.updateNcLine(nclineUpdate, nclineUpdate.getNcDesc(), "");
            }
            nclineListResponse.add(nclineUpdate);
        }
        response.setNcLineList(nclineListResponse);
        return response;
    }

    public NcApprovalsListResponseDTO getNcApprovalsList(NcApprovalsListRequestDTO request) throws Exception{
        NcApprovalsListResponseDTO response = new NcApprovalsListResponseDTO();
        List<NcAppr> approvalGroups = nonconformanceDAO.getNcApprovals(request.getNcsn(), request.getBusinessUnit());
        response.setApprovalsResponseDTO(approvalGroups);
        return response;
    }

    public NcProcessToNextStatusResponseDTO createNewNcApproval(NcProcessToNextStatusRequestDTO req) throws Exception{
        Nonconform nonconform = nonconformanceDAO.getNonconformance(req.getNcsn(), req.getBusinessUnit());
        List<String> businessUnitList = businessUnitService.getChildParentBusinessUnitList(nonconform.getBusinessUnit());
        NcProcessToNextStatusResponseDTO response = new NcProcessToNextStatusResponseDTO();
        List<NcAppr> approvalList = nonconformanceDAO.getNcApprovals(req.getNcsn(), req.getBusinessUnit());
        boolean isUpdate = false;
        if(isNullorEmpty(req.getGroupId())){
            response.setMessage("SELECT_LOGINID_OR_APPROVAL_GRP");
            return response;
        }
        if(req.isIsCreateApprovalGroup()) {
            for(NcAppr ncApproval : approvalList){
                    if (ncApproval.getPresp().equals(req.getGroupId()) && ncApproval.getRevision().equals(nonconform.getNcRev())) {
                    response.setMessage("DUPLICATE_LOGINID_APPROVAL_GRP");
                    return response;
                }
            }
        }
        if((!isNullorEmpty(nonconform.getNcProgramcode()) || !isNullorEmpty(nonconform.getNcProject())) && !"N/A".equals(req.getApprovalStatus())){
            List<String> allowedLogins = new ArrayList<>();
            boolean hasProgram = false;
            boolean hasProject = false;
            if(!isNullorEmpty(nonconform.getNcProgramcode())){
                GProgramCode programCode = programDAO.getProgramRecord(nonconform.getNcProgramcode(), businessUnitList);
                if(programCode != null && "T".equals(programCode.getUseProgramMrbAppr())){
                    List<NcProgramToLogin> programLogins = nonconformanceDAO.getProgramToNCRRelation(businessUnitList, nonconform.getNcProgramcode());
                    for(NcProgramToLogin rel : programLogins){
                        hasProgram = true;
                        allowedLogins.add(rel.getLoginid());
                    }
                }
            }
            if(!isNullorEmpty(nonconform.getNcProject())){
                GBusinessUnit busUnit = businessUnitDAO.getGBusinessUnit( nonconform.getBusinessUnit() );
                GProject projectCode = projectDAO.getProject(nonconform.getNcProject(), businessUnitService.getBusinessUnitList( nonconform.getBusinessUnit() ));
                if(projectCode != null && !isNullorEmpty(projectCode.getProject())) {
                    List<String> projectLogins = nonconformanceDAO.getProjectToNCRRelation(nonconform.getNcProject(), userInfo.getLoginId(), busUnit);
                    if (projectLogins.size() > 0) {
                        hasProject = true;
                        allowedLogins.addAll(projectLogins);
                    }
                }
//                GContract project = contractDAO.getProject(nonconform.getNcProject(), businessUnitList);
//                if(project != null && "T".equals(project.getUseProjMrbAppr())){
//                   List<NcProLog> projectLogins = nonconformanceDAO.getProjectToNCRRelation(businessUnitList, nonconform.getNcProject());
//                   for(NcProLog rel : projectLogins){
//                       hasProject = true;
//                       allowedLogins.add(rel.getLoginid());
//                   }
//                }
            }
            //only allowed to approve if login is part of this list, if list does not exist ignore
            if(allowedLogins.size()>0 && !allowedLogins.contains(req.getNcWhoResp()) && hasProgram && hasProject) {
                response.setMessage("USER_NOT_ASSIGNED_TO_PROGRAM_PROJECT_APPR_REL");
                return response;
            } else if (allowedLogins.size()>0 && !allowedLogins.contains(req.getNcWhoResp()) && hasProgram) {
                response.setMessage("USER_NOT_ASSIGNED_TO_PROGRAM_APPR_REL");
                return response;
            } else if (allowedLogins.size()>0 && !allowedLogins.contains(req.getNcWhoResp()) && hasProject) {
                response.setMessage("USER_NOT_ASSIGNED_TO_PROJECT_APPR_REL");
                return response;
            }
        }

        NcAppr ncAppr = new NcAppr();
        ncAppr.setNcsn(req.getNcsn());
        ncAppr.setPresp(req.getGroupId());
        ncAppr.setRevision(isNullorEmpty(req.getRevision())? nonconform.getNcRev() : req.getRevision());
        if(req.getApprovalStatus()!= null){
            ncAppr.setDatetimeAppr(dateUtils.getCurrentUTCDate());
            ncAppr.setApprovedby(req.getNcWhoResp());
            isUpdate = true;
        }
        ncAppr.setApprovalStatus(req.getApprovalStatus());
        ncAppr.setNcApprPk(req.getNcApprPk());
        ncAppr.setBusinessUnit(nonconform.getBusinessUnit());
        ncAppr.setAsmntOrder(req.getAsmntOrder());
        ncAppr.setMarkNoNaAppr(req.getMarkNoNaAppr());

        if(!isNullorEmpty(req.getApprRejectReason())){
            ncAppr.setApprRejectReason(req.getApprRejectReason());
        }
        if(!isNullorEmpty(req.getApprRejectComment())){
            Long commentMtsn = memoService.saveMemo("NC", req.getBusinessUnit(), req.getApprRejectComment(), 0L);
            ncAppr.setApprRejectCommentMtsn(commentMtsn);
        }
        System.out.println("Tst");

        Boolean markNoNaAppr = false;
        if(req.isIsCreateApprovalGroup()){
            markNoNaAppr = nonconformanceDAO.getMarkNoNaAppr(null, req.getNcsn(), req.getBusinessUnit(), businessUnitList);
            ncAppr.setMarkNoNaAppr(markNoNaAppr ? "T" : "F");
            nonconformanceDAO.saveNcAppr(ncAppr);
        }

        if(isUpdate){
            assignToNextApproval(req, nonconform, ncAppr);
            if (isNullorEmpty(req.getApprGroup())) {
                List<String> buList = businessUnitService.getChildParentBusinessUnitList(req.getBusinessUnit());
                GApprGroups gApprGroupsRecord = gApprovalGroupsDAO.getGApprovalGroups(buList, nonconform.getNcWhoResp());
                if (gApprGroupsRecord != null && gApprGroupsRecord.getForceLoginidUse().equals("T")) {
                    response.setMessage("CHECK_APPROVAL_FORCE_APPROVAL");
                    response.setMessageType(EnumTypes.MESSAGE_TYPE.WARNING);
                    response.setNcRecord(nonconform);
                    return response;
                }
                nonconformanceDAO.saveNcAppr(ncAppr);
                //nonconform.setNcWhoResp(req.getApprGroup());
                this.updateNc(nonconform, "", true, "REASSIGN", "", true, false);
            }else if(!isNullorEmpty(req.getApprGroup())) {
                nonconformanceDAO.saveNcAppr(ncAppr);
                nonconform.setNcWhoResp(req.getApprGroup());
                this.updateNc(nonconform, "", true, "REASSIGN", "", true, true);
            }
        }

        if(!isNullorEmpty(req.getApprovalStatus()) && ncAppr.getApprovalStatus().equals("REJ") && isNullorEmpty(response.getMessage())){
            NcAppr ncApprNew = new NcAppr();
            ncApprNew.setNcsn(req.getNcsn());
            ncApprNew.setPresp(req.getGroupId());
            ncApprNew.setRevision(isNullorEmpty(req.getRevision())? nonconform.getNcRev() : req.getRevision());
            ncApprNew.setBusinessUnit(nonconform.getBusinessUnit());
            ncApprNew.setAsmntOrder(req.getAsmntOrder());
            markNoNaAppr = nonconformanceDAO.getMarkNoNaAppr(null, req.getNcsn(), req.getBusinessUnit(), businessUnitList);
            ncApprNew.setMarkNoNaAppr(markNoNaAppr ? "T" : "F");
            nonconformanceDAO.saveOrUpdate(ncApprNew);
        }
        if (nonconform != null) {
            nonconform.setAssignedToName(getLoginIdOrApprovalGroupDescription(nonconform.getNcWhoResp(), req.getBusinessUnit()));
        }
        response.setNcRecord(nonconform);
        response.setIsCreateApprovalGroup(Boolean.TRUE);
        return response;
    }

    public NCApprovalCommentsResponseDTO saveUpdateApprovalComments (NCApprovalCommentsRequestDTO req) throws Exception {
        NCApprovalCommentsResponseDTO response = new NCApprovalCommentsResponseDTO();
        Nonconform ncRecord = null;
        ncRecord = nonconformanceDAO.getNonconformance(req.getNcsn(), req.getBusinessUnit());
        BeanUtils.copyProperties(req.getNcRecord(),ncRecord);
        if(req.getApprovalMtsn() == null){
            Integer zero = 0;
            long mtsn = zero.longValue();
            req.setApprovalMtsn(mtsn);
        }
        ncRecord.setApprovalMtsn(memoService.saveMemo("NC", req.getBusinessUnit(), req.getApprovalDescription(), 0L));
        ncRecord.setDateModified(dateUtils.getCurrentUTCDate());
        ncRecord.setWhoModified(userInfo.getLoginId());
        nonconformanceDAO.updateNonconformance(ncRecord);
        response.setNcRecord(ncRecord);
        return response;
    }

    public BaseDTO sortApprovals (NcSortApprovalRequestDTO req) throws Exception {
        BaseDTO response = new BaseDTO();
        List<NcAppr> ncApprovalsList = req.getNcApprList();
        for(NcAppr ncApprRecord : ncApprovalsList){
            nonconformanceDAO.saveNcAppr(ncApprRecord);
        }
        return response;
    }

    private void assignToNextApproval(NcProcessToNextStatusRequestDTO request, Nonconform ncRecord, NcAppr appr) throws Exception {
        List<NcAppr> approvalGroups = nonconformanceDAO.getNcApprovals(request.getNcsn(), request.getBusinessUnit());
        NcTypeHistDTO ncTypeObj = ncTypeDAO.getNcTypeHistRecord(ncRecord.getNcType(), ncRecord.getNcTypeRev(), businessUnitService.getBusinessUnitList(ncRecord.getBusinessUnit()));
        for(NcAppr apprList : approvalGroups){
            if(apprList.getDatetimeAppr() == null && apprList.getRevision().equals(ncRecord.getNcRev()) && (appr.getNcApprPk() != apprList.getNcApprPk() || "REJ".equals(request.getApprovalStatus()))){
                //reassignNc(null, ncRecord, request.getBusinessUnit(), ncTypeObj, apprList.getPresp(), null, false);
                if(!isNull(ncTypeObj) && "T".equals(ncTypeObj.getResetEscIfReassign())){
                    setNCEscalationInfo(null, ncTypeObj, ncRecord);
                } else {
                    ncRecord.setLastEscLoginid(apprList.getPresp());
                }
                ncRecord.setNcWhoResp(apprList.getPresp());
                break;
            }
        }
    }

    public ApprovalGroupResponseDTO getNextStatusAssignTo(NcProcessToNextStatusRequestDTO req) throws Exception{
        ApprovalGroupResponseDTO response = new ApprovalGroupResponseDTO();
        Nonconform nonconformObj = nonconformanceDAO.getNonconformance(req.getNcsn(), req.getBusinessUnit());

        List<NcPwadmin> ncPwadmins = nonconformanceDAO.getNcPwadmins(req.getLoginId(), req.getBusinessUnit());
        NcPwadmin ncPwadmin = PropertyHelper.consolidateSecurityProperties(ncPwadmins, NcPwadmin.class);
        List<String> businessUnitList = businessUnitService.getChildParentBusinessUnitList(req.getBusinessUnit());
        NcTypeHistDTO ncTypeHistObj = ncTypeDAO.getNcTypeHistRecord(nonconformObj.getNcType(), nonconformObj.getNcTypeRev().longValue(), businessUnitList);

        String caMessage = checkCaNumberNeeded(nonconformObj, ncTypeHistObj, businessUnitList);

        if(!isNullorEmpty(caMessage)) {
            response.setMessage(caMessage);
            return response;
        }

        NonconformanceStatus originalStatus = NonconformanceStatus.valueOf(nonconformObj.getNcStatus().toUpperCase());
        NonconformanceStatus finalStatus = getNextConfiguredStatus(null, ncTypeHistObj, originalStatus, ncPwadmin);

        NcProcessToNextStatusResponseDTO approvalGroupCheck = new NcProcessToNextStatusResponseDTO();
        AcIdsBum acIdsBumObj = businessUnitDAO.getAcIdsBum(req.getLoginId(), req.getBusinessUnit());

        if(finalStatus == NonconformanceStatus.WA){
            approvalGroupCheck = checkForApprovalGrp(nonconformObj, acIdsBumObj, approvalGroupCheck, ncTypeHistObj, req, false);
            if(ncTypeHistObj.getBypassStatusWa().equals("T") &&
                (isNull(approvalGroupCheck.getApprovalGroups()) ||
                    (approvalGroupCheck.getApprovalGroups() != null && approvalGroupCheck.getApprovalGroups().isEmpty()))) {

                finalStatus = getNextConfiguredStatus(null, ncTypeHistObj, finalStatus, ncPwadmin);
            }
        }

        String approvalGroup = "";
        switch (finalStatus) {
            case SPR:
                approvalGroup = getConditionalAssignTo(nonconformObj, ncTypeHistObj.getAutoAssignAuthorSpr(),
                            ncTypeHistObj.getAutoAssignBuyerSpr(), ncTypeHistObj.getAutoAssignPlannerSpr(),
                            ncTypeHistObj.getDfltSupvr());
                break;
            case WCA:
                approvalGroup = getConditionalAssignTo(nonconformObj, ncTypeHistObj.getAutoAssignAuthorWca(),
                            ncTypeHistObj.getAutoAssignBuyerWca(), ncTypeHistObj.getAutoAssignPlannerWca(),
                            ncTypeHistObj.getDfltApprGrpWca());
                break;
            case WPD:
                approvalGroup = getConditionalAssignTo(nonconformObj, ncTypeHistObj.getAutoAssignAuthorWpd(),
                            ncTypeHistObj.getAutoAssignBuyerWpd(), ncTypeHistObj.getAutoAssignPlannerWpd(),
                            ncTypeHistObj.getDfltApprGrpWpd());
                break;
            case WD:
                approvalGroup = getConditionalAssignTo(nonconformObj, ncTypeHistObj.getAutoAssignAuthorWd(),
                            ncTypeHistObj.getAutoAssignBuyerWd(), ncTypeHistObj.getAutoAssignPlannerWd(),
                            ncTypeHistObj.getDfltApprGrpWd());
                break;
            case WA:
                approvalGroup = getConditionalAssignTo(nonconformObj, ncTypeHistObj.getAutoAssignAuthorWa(),
                            ncTypeHistObj.getAutoAssignBuyerWa(), ncTypeHistObj.getAutoAssignPlannerWa(),
                            "");
                            if (isNullorEmpty(approvalGroup)) {
                               approvalGroup = "";
                               if(approvalGroupCheck != null
                                       && approvalGroupCheck.getApprovalGroups() != null
                                       && approvalGroupCheck.getApprovalGroups().size() > 0) {
                                   approvalGroup = approvalGroupCheck.getApprovalGroups().get(0).getApprovalGroup();
                               }
                            }
                break;
            case WCL:
                if("T".equals(ncTypeHistObj.getAutoAssignTaskplanWcl())){
                    approvalGroup = getNextTaskPlanAssignTo(nonconformObj, businessUnitList);
                }

                if (isNullorEmpty(approvalGroup)) {
                    approvalGroup = getConditionalAssignTo(nonconformObj, ncTypeHistObj.getAutoAssignAuthorWcl(),
                            ncTypeHistObj.getAutoAssignBuyerWcl(), ncTypeHistObj.getAutoAssignPlannerWcl(),
                            ncTypeHistObj.getDfltApprGrpWcl());
                }
                break;
            default:
                approvalGroup = "";
        }

        response.setApprovalGroup(approvalGroup);

        return response;
    }

    public ncPwAdminResponseDTO getPwAdmin(pwAdminRequestDTO req) throws Exception{

        List<NcPwadmin> ncPwadmins = nonconformanceDAO.getNcPwadmins(req.getLoginId(), req.getBusinessUnit());
        NcPwadmin ncPwadmin = new NcPwadmin();
        ncPwadmin = PropertyHelper.consolidateSecurityProperties(ncPwadmins, NcPwadmin.class);
        ncPwAdminResponseDTO response = new ncPwAdminResponseDTO();
        response.setNcPwAdmin(ncPwadmin);
        return response;
    }

    public String getConditionalAssignTo(Nonconform nonconformObj, String assignAuthor, String assignBuyer, String assignPlanner, String dfltSupvr) {
        String response = "";

        if("T".equals(assignAuthor) && !isNullorEmpty(nonconformObj.getNcInspector())) {
            response = nonconformObj.getNcInspector();
        } else if ("T".equals(assignBuyer) && !isNullorEmpty(nonconformObj.getNcBuyer())) {
            AcIdAssociation acIdAssociation = accessControlDAO.getLoginAssociation(nonconformObj.getNcBuyer(), "BUYER");
            if (acIdAssociation != null) {
                response = acIdAssociation.getLoginid();
            }
        } else if ("T".equals(assignPlanner) && !isNullorEmpty(nonconformObj.getPlanner())) {
            AcIdAssociation acIdAssociation = accessControlDAO.getLoginAssociation(nonconformObj.getPlanner(), "PLANNER");
            if (acIdAssociation != null) {
                response = acIdAssociation.getLoginid();
            }
        } else if (!isNullorEmpty(dfltSupvr)){
            response = dfltSupvr;
        }

        return response;
    }

    public String getNextTaskPlanAssignTo(Nonconform nonconformance, List<String> businessUnits) throws Exception{
        String response = "";
        List<TaskPlanDataDTO> taskplanList = nonconformanceTaskDAO.getTaskPlanDataForSQM(businessUnits, nonconformance.getNcsn(), null, null, null);

        for (TaskPlanDataDTO taskPlanData : taskplanList){
            if (isNull(taskPlanData.getDateCompleted()) && isNull(taskPlanData.getDateInspected()) && !isNull(taskPlanData.getAssignTo()) ){
                response = taskPlanData.getAssignTo();
                break;
            }
        }
        return response;
    }

     public GetNcMultipleReceiverResponseDTO saveNcMultipleReceivers(SaveMultipleReceiverForNcRequestDTO req) throws Exception{
        BigDecimal qtyToAdd = new BigDecimal(BigInteger.ZERO);
        BigDecimal qtyToDeduct = new BigDecimal(BigInteger.ZERO);
        BigDecimal lotQtyToAdd = new BigDecimal(BigInteger.ZERO);
        BigDecimal lotQtyToDeduct = new BigDecimal(BigInteger.ZERO);
        GetNcMultipleReceiverResponseDTO response = new GetNcMultipleReceiverResponseDTO();
        List<NcMutipleReceiversResponseDTO> ncMutipleReceiversListResponse = new ArrayList<>();
        List<NcMultipleReceivers> ncMutipleReceiverList = req.getNcMultipleReceiverList();
        List<NcMultipleReceivers> ncMutipleReceiverListFromDb = nonconformanceDAO.getNcMultipleReceivers(req.getNcsn(), req.getBusinessUnit());
        if(!isNull(ncMutipleReceiverListFromDb)){
           for(NcMultipleReceivers ncMultipleReceiversFromDb :  ncMutipleReceiverListFromDb){
                boolean found = false;
                for(int i = 0; i < ncMutipleReceiverList.size() && !found; i++) {
                    found = ncMutipleReceiverList.get(i).getReceiverNum().equals(ncMultipleReceiversFromDb.getReceiverNum());
                }
                if (!found) {
                    /*if(!isNull(ncMultipleReceiversFromDb.getAddedReceiverQty())){
                        qtyToDeduct = qtyToDeduct.add(ncMultipleReceiversFromDb.getAddedReceiverQty());
                    }*/
                    qtyToDeduct = deleteReceiverRelatedTracebilityFromNcSerialMasterAndNcSerialCreate(req.getBusinessUnit(), ncMultipleReceiversFromDb.getReceiverNum(), req.getNcsn(), qtyToDeduct);
                    if(BigDecimal.ZERO.equals(qtyToDeduct)) {
                        if(!isNull(ncMultipleReceiversFromDb.getAddedReceiverQty())) {
                            qtyToDeduct = qtyToDeduct.add(ncMultipleReceiversFromDb.getAddedReceiverQty());
                        }
                    }
                    if(!isNull(ncMultipleReceiversFromDb.getLotQty())) {
                        lotQtyToDeduct = lotQtyToDeduct.add(ncMultipleReceiversFromDb.getLotQty());
                    }
                    nonconformanceDAO.deleteNcMutipleReceiversRecord(ncMultipleReceiversFromDb);
                }
            }
        }

        for(NcMultipleReceivers ncMultipleReceivers: ncMutipleReceiverList){
            NcMultipleReceivers ncMultipleReceiversUpdate = null;
            NcMultipleReceivers fetchedNcMultipleReceivers = null;
            ncMultipleReceivers.setNcsn(req.getNcsn());

            boolean found = false;
            for(int i = 0; i < ncMutipleReceiverListFromDb.size() && !found; i++) {
                if (ncMutipleReceiverListFromDb.get(i).getReceiverNum().equals(ncMultipleReceivers.getReceiverNum())) {
                    fetchedNcMultipleReceivers = ncMutipleReceiverListFromDb.get(i);
                    found = true;
                }
            }

            boolean isNew = isNull(fetchedNcMultipleReceivers);
            boolean canSave = false;

            NcMultipleReceivers updatesNcMultipleReceivers = new NcMultipleReceivers();
            BeanUtils.copyProperties(ncMultipleReceivers, updatesNcMultipleReceivers,getNullPropertyNames(ncMultipleReceivers));

            if (isNew) {
                canSave = true;
                ncMultipleReceiversUpdate = updatesNcMultipleReceivers;
            } else {
                String[] excludedProperties = {};
                canSave = (PropertyHelper.isModified(fetchedNcMultipleReceivers, updatesNcMultipleReceivers, false, excludedProperties));
                ncMultipleReceiversUpdate = fetchedNcMultipleReceivers;
            }
//            if (!canSave) {
//                ncMutipleReceiversListResponse.add(ncMultipleReceiversUpdate);
//            }
            if (!canSave) {
                continue;
            }

            if (isNew) {
                nonconformanceDAO.writeNcMutipleReceiverRecord(ncMultipleReceiversUpdate, true);
                if(!isNull(ncMultipleReceiversUpdate.getAddedReceiverQty())){
                    qtyToAdd = qtyToAdd.add(ncMultipleReceiversUpdate.getAddedReceiverQty());
                }
                if(!isNull(ncMultipleReceiversUpdate.getLotQty())){
                    lotQtyToAdd = lotQtyToAdd.add(ncMultipleReceiversUpdate.getLotQty());
                }
            } else {
//                Ncline nclineTemp = nonconformanceDAO.getNcline(updatesNcline.getNcsn(), updatesNcline.getNcLetter(), updatesNcline.getBusinessUnit());
                String[] excludedProperties = {"ncMutipleReceiversPk"};
                BeanUtils.copyProperties(updatesNcMultipleReceivers, ncMultipleReceiversUpdate, excludedProperties);
                 nonconformanceDAO.writeNcMutipleReceiverRecord(ncMultipleReceiversUpdate, false);
            }
//            ncMutipleReceiversListResponse.add(ncMultipleReceiversUpdate);
        }
        Nonconform ncRecord = updateNcData(qtyToAdd, qtyToDeduct, lotQtyToAdd, lotQtyToDeduct, req.getNcsn(), req.getBusinessUnit(), req.getNcRecord());
        response.setNcRecord(ncRecord);

        ncMutipleReceiversListResponse = nonconformanceDAO.getNcMultipleAssociatedReceivers(req.getNcsn(), req.getBusinessUnit());
        response.setNcMutipleReceiversList(ncMutipleReceiversListResponse);
        return response;
    }

    private BigDecimal deleteReceiverRelatedTracebilityFromNcSerialMasterAndNcSerialCreate(String businessUnit, String receiverNum, long ncsn, BigDecimal qtyToDeduct) throws IllegalAccessException, InvocationTargetException{
        List<RiTransact> riTransactList =  riTransactDAO.getRiTransactByReceiver(businessUnit,receiverNum);
        List<Ncline> ncLines = nonconformanceDAO.getNclines(ncsn, businessUnit);
        if(!isNull(riTransactList) && !riTransactList.isEmpty()){
            for(RiTransact riTransact:riTransactList){
                NcSerialMaster ncSerialMaster = nonconformanceDAO.getNcSerialMasterByModLinkTransactSn(riTransact.getRiTransactSn(), businessUnit, ncsn);
                if(!isNull(ncSerialMaster)){
                    qtyToDeduct = qtyToDeduct.add(ncSerialMaster.getQuantity());
                    if(!isNull(ncLines) && !ncLines.isEmpty()){
                        for(Ncline ncline: ncLines){
                            if (ncline != null && ncline.getLineQty() != null && ((ncline.getLineQty().compareTo(BigDecimal.ZERO)) > 0)) {
                                NcSerialCreate ncSerialCreate = nonconformanceDAO.getNcSerialCreate(ncsn, ncline.getNcLetter(), ncSerialMaster.getNcTransactSn(), businessUnit);
                                if (!isNull(ncSerialCreate)) {
                                    ncline.setDefectQty(ncline.getDefectQty().subtract(ncSerialCreate.getQuantity()));
                                    ncline.setLineQty(ncline.getLineQty().subtract(ncSerialCreate.getQuantity()));
                                    ncline.setRevision(ncline.getRevision() + 1);
                                    ncline.setLoginid(userInfo.getLoginId());
                                    ncline.setNdate(dateUtils.getCurrentUTCDate());
                                    nonconformanceDAO.updateNcLine(ncline, "", "");
                                    nonconformanceDAO.deleteNcSerialCreate(ncSerialCreate);
                                }
                            }
                        }
                        List<NclineD> ncLinesD = nonconformanceDAO.getNclinesD(ncsn, businessUnit);
                        if(!isNull(ncLinesD) && !ncLinesD.isEmpty()){
                            for(NclineD nclineD: ncLinesD) {
                                if (nclineD != null && nclineD.getLineQty() != null &&
                                        !(nclineD.getIsLetterDeleted().equals("T")) &&
                                        ((nclineD.getLineQty().compareTo(BigDecimal.ZERO)) > 0)) {
                                    NcSerialDisp ncSerialDisp = nonconformanceDAO.getNcSerialDisp(ncsn, nclineD.getNcLetter(), ncSerialMaster.getNcTransactSn(), businessUnit);
                                    if (!isNull(ncSerialDisp)) {
                                        nclineD.setLineQty(nclineD.getLineQty().subtract(ncSerialDisp.getQuantity()));
                                        nclineD.setRevision(nclineD.getRevision() + 1);
                                        nclineD.setLoginid(userInfo.getLoginId());
                                        nclineD.setNdate(dateUtils.getCurrentUTCDate());
                                        nonconformanceDAO.updateNcLineD(nclineD);
                                        nonconformanceDAO.deleteNcSerialDisp(ncSerialDisp);
                                    }
                                }
                            }

                            List<NclineCls> ncLinesCls = nonconformanceDAO.getNclinesCls(ncsn, businessUnit);
                            if(!isNull(ncLinesCls) && !ncLinesCls.isEmpty()) {
                                for (NclineCls nclineCls : ncLinesCls) {
                                    if (nclineCls != null && nclineCls.getLineQty() != null &&
                                            !(nclineCls.getIsLetterDeleted().equals("T")) &&
                                            ((nclineCls.getLineQty().compareTo(BigDecimal.ZERO)) > 0)) {
                                        NcSerialCls ncSerialCls = nonconformanceDAO.getNcSerialCls(ncsn, nclineCls.getNcLetter(), ncSerialMaster.getNcTransactSn(), businessUnit);
                                        if (!isNull(ncSerialCls)) {
                                            nclineCls.setLineQty(nclineCls.getLineQty().subtract(ncSerialCls.getQuantity()));
                                            nclineCls.setRevision(nclineCls.getRevision() + 1);
                                            nclineCls.setLoginid(userInfo.getLoginId());
                                            nclineCls.setNdate(dateUtils.getCurrentUTCDate());
                                            nonconformanceDAO.updateNcLineCls(nclineCls);
                                            nonconformanceDAO.deleteNcSerialCls(ncSerialCls);
                                        }
                                    }
                                }
                            }

                        }
                    }
                    nonconformanceDAO.deleteNcSerialMaster(ncSerialMaster);
                }
            }
        }
        return qtyToDeduct;
    }

     private Nonconform updateNcData(BigDecimal qtyToAdd, BigDecimal qtyToDeduct, BigDecimal lotQtyToAdd, BigDecimal lotQtyToDeduct, long ncsn, String businessUnit, Nonconform potentiallyUpdatedNcRecord) throws SQLException, IllegalAccessException, InvocationTargetException{
        Nonconform ncRecord = nonconformanceDAO.getNonconformance(ncsn, businessUnit);
        String[] excludedProperties = {"ncPnDesc", "binLocationCode","unitOfMeasure","mslLevel","ncDateCreat","ncDatePre","ncDateCls","ncDateCca","ncDateDis","ncDateAppr","dueDate","dateModified"};
        Boolean isModified = (PropertyHelper.isModified(ncRecord, potentiallyUpdatedNcRecord, false, excludedProperties));
        if(((qtyToAdd.compareTo(BigDecimal.ZERO) > 0) || (qtyToDeduct.compareTo(BigDecimal.ZERO) > 0)) || isModified){
            String[] excludedPropertiesFromCopy = {"ncPnDesc", "binLocationCode","unitOfMeasure","mslLevel","ncDateCreat","ncDatePre","ncDateCls","ncDateCca","ncDateDis","ncDateAppr","dueDate","dateModified","nonconformPk"};
            BeanUtils.copyProperties(potentiallyUpdatedNcRecord, ncRecord, excludedPropertiesFromCopy);
            ncRecord.setWhoModified(userInfo.getLoginId());
            ncRecord.setDateModified(dateUtils.getCurrentUTCDate());
            ncRecord.setRevision(ncRecord.getRevision() + 1);
            ncRecord.setNcQtyNc(ncRecord.getNcQtyNc().add(qtyToAdd));
            ncRecord.setNcQtyNc(ncRecord.getNcQtyNc().subtract(qtyToDeduct));
            ncRecord.setNcQtyInsp(ncRecord.getNcQtyInsp() != null ? ncRecord.getNcQtyInsp().add(qtyToAdd) : qtyToAdd);
            ncRecord.setNcQtyInsp(ncRecord.getNcQtyInsp().subtract(qtyToDeduct));
            ncRecord.setNcLotQty(ncRecord.getNcLotQty().add(lotQtyToAdd));
            ncRecord.setNcLotQty(ncRecord.getNcLotQty().subtract(lotQtyToDeduct));
            nonconformanceDAO.updateNonconformance(ncRecord);
         }
         return ncRecord;
     }

    public GetNcMultipleReceiverResponseDTO getNcMultipleReceivers(SaveMultipleReceiverForNcRequestDTO req) throws Exception{
        GetNcMultipleReceiverResponseDTO response = new GetNcMultipleReceiverResponseDTO();
        List<NcMutipleReceiversResponseDTO> ncMutipleReceiversListResponse = new ArrayList<>();
        ncMutipleReceiversListResponse = nonconformanceDAO.getNcMultipleAssociatedReceivers(req.getNcsn(), req.getBusinessUnit());
        response.setNcMutipleReceiversList(ncMutipleReceiversListResponse);
        return response;
    }

    public GetNcMultipleReceiverResponseDTO saveReceiverTracebilityToNcSerialMasterAndNcSerialCreate(SaveReceiverTracebilityForNcRequestDTO request) throws Exception {
        List<TraceableElementDTO> elements = new ArrayList<>();
        BigDecimal qtyToAdd = new BigDecimal(BigInteger.ZERO);
        for (ReceiverTracebilityDTO receiverTracebility : request.getReceiverTraceabilityList()) {
            TraceableElementDTO tracebleRecord = new TraceableElementDTO();
            tracebleRecord.setBusinessUnit(receiverTracebility.getBusinessUnit());
            tracebleRecord.setDateCode(receiverTracebility.getDateCode());
            tracebleRecord.setHeatCode(receiverTracebility.getHeatCode());
            tracebleRecord.setLotCode(receiverTracebility.getLotCode());
            tracebleRecord.setQuantity(receiverTracebility.getQty());
            tracebleRecord.setTraceCode(receiverTracebility.getTraceCode());
            tracebleRecord.setModLinkTransactSn(receiverTracebility.getModLinkTrasactSn());
            tracebleRecord.setModLinkFrom(request.getModLinkFrom());
            tracebleRecord.setSerialNumber(receiverTracebility.getSerialNumber());
            if (!request.isIsAutoAllocate()) {
                qtyToAdd = qtyToAdd.add(tracebleRecord.getQuantity());
            }
            elements.add(tracebleRecord);
        }

        saveTraceableElements(elements, request.getNcsn());

        if (request.isIsAutoAllocate()) {
            for (NcMultipleReceivers ncMultipleReceiver : request.getNcMultipleReceiverList()) {
                if(ncMultipleReceiver.getNcMultipleReceiversPk() == 0) {
                    //Add quantity only for new row
                    qtyToAdd = qtyToAdd.add(ncMultipleReceiver.getLotQty());
                    ncMultipleReceiver.setAddedReceiverQty(ncMultipleReceiver.getLotQty());
                }
            }
        }

        // Use the lot qty of the newly added associated receiver sent directly in the request
        BigDecimal lotQtyToAdd = (request.getNewAssociatedReceiverLotQty() != null) ? request.getNewAssociatedReceiverLotQty() : BigDecimal.ZERO;

        SaveMultipleReceiverForNcRequestDTO saveReceivers = new SaveMultipleReceiverForNcRequestDTO();
        saveReceivers.setNcMultipleReceiverList(request.getNcMultipleReceiverList());
        saveReceivers.setNcsn(request.getNcsn());
        saveReceivers.setBusinessUnit(request.getBusinessUnit());
        saveReceivers.setNcRecord(request.getNcRecord());
        GetNcMultipleReceiverResponseDTO response = saveNcMultipleReceivers(saveReceivers);

        response.setNcRecord(updateNcData(qtyToAdd, BigDecimal.ZERO, lotQtyToAdd, BigDecimal.ZERO, saveReceivers.getNcsn(), saveReceivers.getBusinessUnit(), request.getNcRecord()));

        if (request.isIsAutoAllocate()) {
            List<Ncline> ncLines = nonconformanceDAO.getNclines(request.getNcsn(), request.getBusinessUnit());
            if (!isNull(ncLines) && !ncLines.isEmpty()) {
                for (Ncline ncLine : ncLines) {
                    addNCSerialCreateAndUpdateNcLineRecords(ncLine, request.getBusinessUnit(), elements);
                    addNCSerialDispAndUpdateNcLineDRecords(request.getNcsn(), request.getBusinessUnit(), ncLine.getNcLetter(), elements);
                }
            }
        } else {
            if (!isNull(request.getSelectedNcLetterLines()) && !request.getSelectedNcLetterLines().isEmpty()) {
                for (String ncLetter : request.getSelectedNcLetterLines()) {
                    Ncline ncLine = nonconformanceDAO.getNcline(request.getNcsn(), ncLetter, request.getBusinessUnit());
                    addNCSerialCreateAndUpdateNcLineRecords(ncLine, request.getBusinessUnit(), elements);
                    addNCSerialDispAndUpdateNcLineDRecords(request.getNcsn(), request.getBusinessUnit(), ncLine.getNcLetter(), elements);
                }
            }
        }
        return response;
    }

    private void addNCSerialCreateAndUpdateNcLineRecords(Ncline ncLine, String businessUnit, List<TraceableElementDTO> elements) throws Exception { //NOPMD
        BigDecimal lineQtyToAdd = new BigDecimal(BigInteger.ZERO);
        for (TraceableElementDTO element : elements) {
            NcSerialCreate existing = nonconformanceDAO.getNcSerialCreate(ncLine.getNcsn(), ncLine.getNcLetter(), element.getTransactSn(), ncLine.getBusinessUnit());
            if (existing != null) {
                existing.setQuantity(element.getQuantity());
                nonconformanceDAO.updateNcSerialCreate(existing);
            } else {
                NcSerialCreate ncSerialCreate = new NcSerialCreate();
                ncSerialCreate.setBusinessUnit(ncLine.getBusinessUnit());
                ncSerialCreate.setNcLetter(ncLine.getNcLetter());
                ncSerialCreate.setNcTransactSn(element.getTransactSn());
                ncSerialCreate.setNcsn(ncLine.getNcsn());
                ncSerialCreate.setQuantity(element.getQuantity());
                nonconformanceDAO.saveNcSerialCreate(ncSerialCreate);
                lineQtyToAdd = lineQtyToAdd.add(element.getQuantity());
            }
        }
        if (lineQtyToAdd.compareTo(BigDecimal.ZERO) > 0) {
            ncLine.setLineQty(ncLine.getLineQty().add(lineQtyToAdd));
            ncLine.setDefectQty(ncLine.getDefectQty().add(lineQtyToAdd));
            ncLine.setRevision(ncLine.getRevision() + 1);
            ncLine.setLoginid(userInfo.getLoginId());
            ncLine.setNdate(dateUtils.getCurrentUTCDate());
            nonconformanceDAO.updateNcLine(ncLine, "", "");
        }
    }

    private void addNCSerialDispAndUpdateNcLineDRecords(long ncsn, String businessUnit, String ncLetter, List<TraceableElementDTO> elements) throws Exception {

        /** Addressing NC Serial Disp Updates **/
        List<NclineD> ncLinesD = nonconformanceDAO.getNclinesD(null, ncsn, businessUnit, ncLetter);
        if(ncLinesD != null && ncLinesD.size() > 0) {
            for(NclineD ncLineD : ncLinesD) {
                if(("T".equals(ncLineD.getIsLetterDeleted()))|| (ncLineD.getLineQty().compareTo(BigDecimal.ZERO) <= 0)) {
                    continue;
                }
                BigDecimal lineQtyToAdd = BigDecimal.ZERO;
                for(TraceableElementDTO element : elements) {
                    NcSerialDisp existing = nonconformanceDAO.getNcSerialDisp(sessionFactory.getCurrentSession(), ncsn, ncLineD.getNcLetter(), element.getTransactSn(), ncLineD.getBusinessUnit(), ncLineD.getLineNumber());
                    if (existing != null) {
                        existing.setQuantity(element.getQuantity());
                        nonconformanceDAO.updateNcSerialDisp(existing);
                    } else {
                        NcSerialDisp ncSerialDisp = new NcSerialDisp();
                        ncSerialDisp.setBusinessUnit(ncLineD.getBusinessUnit());
                        ncSerialDisp.setNcLetter(ncLineD.getNcLetter());
                        ncSerialDisp.setLineNumber(ncLineD.getLineNumber());
                        ncSerialDisp.setNcTransactSn(element.getTransactSn());
                        ncSerialDisp.setNcsn(ncsn);
                        ncSerialDisp.setQuantity(element.getQuantity());
                        nonconformanceDAO.saveNcSerialDisp(ncSerialDisp);
                        lineQtyToAdd = lineQtyToAdd.add(element.getQuantity());
                    }
                }
                if (lineQtyToAdd.compareTo(BigDecimal.ZERO) > 0) {
                    ncLineD.setLineQty(ncLineD.getLineQty().add(lineQtyToAdd));
                    ncLineD.setRevision(ncLineD.getRevision() + 1);
                    ncLineD.setLoginid(userInfo.getLoginId());
                    ncLineD.setNdate(dateUtils.getCurrentUTCDate());
                    nonconformanceDAO.updateNcLineD(ncLineD);
                }
            }
        }
    }

    public GetNcMultipleReceiverResponseDTO autoAllocateReceiverTracebility(GetReceiverTracebilityRequestDTO request) throws Exception {
        GetNcMultipleReceiverResponseDTO response = new GetNcMultipleReceiverResponseDTO();
        List<NcMutipleReceiversResponseDTO> ncMutipleReceiversListResponse = new ArrayList<>();
        GetReceiverTracebilityResponseDTO tracebilityData = lookupService.getReceiverTracebility(request);
        SaveReceiverTracebilityForNcRequestDTO saveTracebilityRequest = new SaveReceiverTracebilityForNcRequestDTO();
        saveTracebilityRequest.setIsAutoAllocate(true);
        saveTracebilityRequest.setNcMultipleReceiverList(request.getNcMultipleReceiverList());
        saveTracebilityRequest.setReceiverTraceabilityList(tracebilityData.getReceiverTraceabilityList());
        saveTracebilityRequest.setNcsn(request.getNcsn());
        saveTracebilityRequest.setModLinkFrom(request.getModLinkFrom());
        saveTracebilityRequest.setBusinessUnit(request.getBusinessUnit());
        saveTracebilityRequest.setNcRecord(request.getNcRecord());
        saveTracebilityRequest.setNewAssociatedReceiverLotQty(request.getNewAssociatedReceiverLotQty());
        saveReceiverTracebilityToNcSerialMasterAndNcSerialCreate(saveTracebilityRequest);
        ncMutipleReceiversListResponse = nonconformanceDAO.getNcMultipleAssociatedReceivers(request.getNcsn(), request.getBusinessUnit());
        response.setNcMutipleReceiversList(ncMutipleReceiversListResponse);
        return response;
    }

    public ResponseDTO updatePhysicalAccountability(NcMultipleNcsnRequestDTO req) throws Exception{
        ResponseDTO response = new ResponseDTO();
        String checkedStatus = "";
        GBusinessUnit buSettings = businessUnitDAO.getGBusinessUnit(req.getBusinessUnit());
        Date checkedDate = dateUtils.getCurrentUTCDate();
        for (Long ncsn : req.getNcsn()) {
            Nonconform record = nonconformanceDAO.getNonconformance(ncsn, req.getBusinessUnit());
            checkedStatus = req.getCheckedStatus().toUpperCase();
            record.setCheckedStatus(checkedStatus);
            MemoResponseDTO prevMemo = new MemoResponseDTO();
            if(record.getPhysAccountMtsn() != null) {
                prevMemo = memoService.getMemoText(new MemoRequestDTO("NC", "A", record.getPhysAccountMtsn(), req.getBusinessUnit()), req.getBusinessUnit());
            }
            String updatedMemo = "";
            if(!isNullorEmpty(req.getComments())) {
                updatedMemo = req.getComments();
            }
            if(!isNullorEmpty(prevMemo.getText())){
                updatedMemo = updatedMemo + "\n ******************** \n" + prevMemo.getText();
            }
            long mtsn = memoService.saveMemo("NC", req.getBusinessUnit(), updatedMemo, record.getPhysAccountMtsn());
            record.setPhysAccountMtsn(mtsn);
            switch (checkedStatus) {
                case "O":
                    if ("T".equals(buSettings.getClearDatesOnChkinoutModify())) {
                        record.setCheckedInBy(null);
                        record.setDateCheckedIn(null);
                    }
                    record.setCheckedOutBy(req.getLoginId());
                    record.setDateCheckedOut(checkedDate);
                    record.setNcLocation(req.getLocationCode());
                    break;
                case "I":
                    record.setCheckedInBy(req.getLoginId());
                    record.setDateCheckedIn(checkedDate);
                    record.setNcLocation(req.getLocationCode());
                    if ("T".equals(buSettings.getClearDatesOnChkinoutModify())) {
                        record.setCheckedOutBy(null);
                        record.setDateCheckedOut(null);
                    }
                    break;
                case "R":
                    record.setCheckedInBy(null);
                    record.setDateCheckedIn(null);
                    record.setCheckedOutBy(null);
                    record.setDateCheckedOut(null);
                    record.setReleasedBy(req.getLoginId());
                    record.setDateReleased(checkedDate);
                    record.setNcLocation(req.getLocationCode());
                    break;
                case "U":
                    record.setCheckedStatus("O");
                    record.setReleasedBy(null);
                    record.setDateReleased(null);
                    record.setCheckedOutBy(req.getLoginId());
                    record.setDateCheckedOut(checkedDate);
                    record.setNcLocation(req.getLocationCode());
                    break;
                default:
                    continue;
            }
            nonconformanceDAO.updateNonconformance(record);
            response.setData(true);
        }
        return response;
    }

    public NcAssocWorkOrdersListResponseDTO getAssociatedWorkOrders(NcBaseDTO aRequest) throws Exception {
        NcAssocWorkOrdersListResponseDTO response = new NcAssocWorkOrdersListResponseDTO();
        if (!isNull(aRequest.getNcsn())) {
            response.setNcsn(aRequest.getNcsn());
            response.setBusinessUnit(aRequest.getBusinessUnit());
            String parentBusinessUnit = userService.getParentBusinessUnit(aRequest.getBusinessUnit());
            List<NcAssocWorkOrder> multipleWo = nonconformanceDAO.getAssociatedWorkOrders(aRequest.getNcsn(), aRequest.getBusinessUnit(), parentBusinessUnit);
            response.setWorkOrderList(multipleWo);
        }

        return response;
    }

    private Boolean containsWorkOrder(List<NcAssocWorkOrder> elementList, String workOrder) {
        Boolean response = false;
        for (NcAssocWorkOrder element: elementList) {
            if (workOrder.equals(element.getWorkOrder())) {
                response = true;
            }
        }
        return response;
    }

    public NcAssocWorkOrdersListResponseDTO updateAssociatedWorkOrders(NcAssocWorkOrdersListRequestDTO aRequest) throws Exception {
        NcAssocWorkOrdersListResponseDTO response = new NcAssocWorkOrdersListResponseDTO();

        long ncsn = aRequest.getNcsn();
        String businessUnit = aRequest.getBusinessUnit();
        String parentBusinessUnit = userService.getParentBusinessUnit(businessUnit);
        List<NcAssocWorkOrder> multipleWo = nonconformanceDAO.getAssociatedWorkOrders(ncsn, businessUnit, parentBusinessUnit);

        List<NcMultipleWorkOrders> deletionList = new ArrayList();
        List<NcMultipleWorkOrders> insertionList = new ArrayList();
        List<NcMultipleWorkOrders> updateList = new ArrayList();
        BigDecimal addedWoQty = BigDecimal.ZERO;
        BigDecimal deleteWoQty = BigDecimal.ZERO;
        BigDecimal totalOrderQty = BigDecimal.ZERO;

        // rjw: Original design was to batch the insert/delete's and perform all
        //  at once. Complexity comes in from the serial # updateRelation/deletes. So
        //  to make it work the same as the multiple RI it now does each updateRelation
        //  or delete when user performs the action on client. Left the framework
        //  in place to handle batching as we'll likely want to do that in the
        //  future with both WO & RI.
        // if there are rows in existing list that aren't in new list, remove them
        for (NcAssocWorkOrder element: multipleWo) {
            if (!containsWorkOrder(aRequest.getWorkOrderList(), element.getWorkOrder())) {
                NcMultipleWorkOrders workOrder = new NcMultipleWorkOrders(ncsn, element.getWorkOrder(), businessUnit, element.getAddedWoQty());
                deletionList.add(workOrder);
                deleteWoQty = deleteWoQty.add(element.getAddedWoQty());
                totalOrderQty = totalOrderQty.add(element.getOrderQty());
            }
        }

        // if there are rows in new list that aren't in existing list, add them
//        aRequest.getWorkOrderList().forEach((element) -> {
        for (NcAssocWorkOrder element: aRequest.getWorkOrderList()) {
            if (!containsWorkOrder(multipleWo, element.getWorkOrder())) {
                NcMultipleWorkOrders workOrder = new NcMultipleWorkOrders(ncsn, element.getWorkOrder(), businessUnit, element.getAddedWoQty());
                insertionList.add(workOrder);
                addedWoQty = addedWoQty.add(element.getAddedWoQty());
                totalOrderQty = totalOrderQty.add(element.getOrderQty());
            }
        };

        // NEW: Handle quantity UPDATES for work orders that exist in both lists but with different qty
        for (NcAssocWorkOrder requestWo : aRequest.getWorkOrderList()) {
            for (NcAssocWorkOrder dbWo : multipleWo) {
                if (requestWo.getWorkOrder().equals(dbWo.getWorkOrder())) {
                    // Work order exists in both lists - check if quantity changed
                    if (requestWo.getAddedWoQty() != null && dbWo.getAddedWoQty() != null
                            && requestWo.getAddedWoQty().compareTo(dbWo.getAddedWoQty()) != 0) {
                        NcMultipleWorkOrders workOrder = new NcMultipleWorkOrders(ncsn, requestWo.getWorkOrder(), businessUnit, requestWo.getAddedWoQty());
                        updateList.add(workOrder);

                        // Calculate the difference for NC qty adjustment
                        BigDecimal qtyDiff = requestWo.getAddedWoQty().subtract(dbWo.getAddedWoQty());
                        if (qtyDiff.compareTo(BigDecimal.ZERO) > 0) {
                            addedWoQty = addedWoQty.add(qtyDiff);
                        } else {
                            deleteWoQty = deleteWoQty.add(qtyDiff.abs());
                        }
                    }
                    break;
                }
            }
        }

        if (deletionList.size() > 0 || insertionList.size() > 0 || updateList.size() > 0) {
            try {
                // Process updates using direct SQL UPDATE instead of delete+insert
                if (updateList.size() > 0) {
                    for (NcMultipleWorkOrders wo : updateList) {
                        nonconformanceDAO.updateNcMultipleWorkOrderQty(wo.getNcsn(), wo.getWorkOrder(), wo.getBusinessUnit(), wo.getAddedWoQty());
                    }
                }

                // Process deletions and insertions
                if (deletionList.size() > 0 || insertionList.size() > 0) {
                    nonconformanceDAO.updateNcMultipleWorkOrders(deletionList, insertionList);
                }
            } catch (Exception ex) {
               logger.error("Exception occured in updateAssociatedWorkOrders ", ex);
               response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
               response.setMessage(ex.getMessage());
           }
        }

        // Now remove related serial numbers if they exist
        if (deletionList.size() > 0) {
            if (aRequest.isIsSerialized()) {
                List<NcSerialMaster> serialMasters = new ArrayList();
                for (NcMultipleWorkOrders workOrder: deletionList) {
                    List<NcSerialMaster> serialMasterList =  nonconformanceDAO.getNcSerialMasterByWorkOrder(workOrder.getWorkOrder(), businessUnit, ncsn);
                    serialMasters.addAll(serialMasterList);
                }
                nonconformanceDAO.deleteNcSerialMasterCascading(ncsn, userInfo.getLoginId(), businessUnit, serialMasters, totalOrderQty);
            } else {
                Nonconform nonconform = nonconformanceDAO.getNonconformance(ncsn, businessUnit);

                // BUG FIX: Lot Qty should subtract totalOrderQty (work order lot quantities), NOT deleteWoQty (NC quantities)
                BigDecimal newCount = nonconform.getNcLotQty().subtract(totalOrderQty);
                nonconform.setNcLotQty(newCount);
                if(!isNull(nonconform.getNcQtyInsp())){
                    newCount = nonconform.getNcQtyInsp().subtract(totalOrderQty);
                    nonconform.setNcQtyInsp(newCount);
                }
                // For deletions, ncQtyNc is set directly (not added/subtracted)
                nonconform.setNcQtyNc(aRequest.getNcQtyToAddOrRemove());

                nonconformanceDAO.updateNonconformance(nonconform);
            }
        }

        if (insertionList.size() > 0) {
            if (aRequest.isIsSerialized()) {
                if (!isNull(aRequest.getTraceabilityList()) && aRequest.getTraceabilityList().size() > 0) {
                    List<NcSerialMaster> serialMasterList = new ArrayList();
                    for(String item: aRequest.getTraceabilityList()){
                        NcSerialMaster serialMaster = new NcSerialMaster();
                        serialMaster.setNcsn(ncsn);
                        serialMaster.setBusinessUnit(businessUnit);
                        serialMaster.setQuantity(BigDecimal.ONE);
                        serialMaster.setSn(item);
                        serialMasterList.add(serialMaster);
                    }
                    nonconformanceDAO.insertNcSerialMasterCascading(ncsn, businessUnit, userInfo.getLoginId(), serialMasterList, aRequest.getSelectedNcLetterLines(), totalOrderQty, aRequest.getWorkOrder());
                }
            } else {
                Nonconform nonconform = nonconformanceDAO.getNonconformance(ncsn, businessUnit);

                // BUG FIX: Lot Qty should add totalOrderQty (work order lot quantities), NOT addedWoQty (NC quantities)
                BigDecimal newCount = nonconform.getNcLotQty().add(totalOrderQty);
                nonconform.setNcLotQty(newCount);
                if(!isNull(nonconform.getNcQtyInsp())){
                    newCount = nonconform.getNcQtyInsp().add(totalOrderQty);
                    nonconform.setNcQtyInsp(newCount);
                }
                // NC Qty adds the ncQtyToAddOrRemove value
                BigDecimal newNcCount = nonconform.getNcQtyNc().add(aRequest.getNcQtyToAddOrRemove());
                nonconform.setNcQtyNc(newNcCount);

                nonconform.setWorkOrder(aRequest.getWorkOrder());
                nonconformanceDAO.updateNonconformance(nonconform);
            }
        }

        NcBaseDTO ncBase = new NcBaseDTO();
        ncBase.setNcsn(aRequest.getNcsn());
        ncBase.setBusinessUnit(aRequest.getBusinessUnit());
        response = getAssociatedWorkOrders(ncBase);

        return response;
    }

    public GetTotalNcQtyForLinkedNCResponseDTO getNonconformanceQtyTotalForLinkedNC(GetTotalNcQtyForLinkedNCRequestDTO request){
        GetTotalNcQtyForLinkedNCResponseDTO response = new GetTotalNcQtyForLinkedNCResponseDTO();
        BigDecimal totalNcQty = nonconformanceDAO.getNonconformanceQtyTotalForLinkedNC(request.getBusinessUnit(), request.getModLinkFrom(), request.getModLinkSN());
        response.setTotalNcQty(totalNcQty);
        return response;
    }

    public GetLinkedNCCountResponseDTO getTotalLinkedNC(GetTotalNcQtyForLinkedNCRequestDTO request){
        GetLinkedNCCountResponseDTO response = new GetLinkedNCCountResponseDTO();
        Long openLinkedNcCount = nonconformanceDAO.getTotalLinkedNC(request.getBusinessUnit(), request.getModLinkFrom(), request.getModLinkSN());
        response.setLinkedNcCount(openLinkedNcCount);
        return response;
    }

    public NonconformListByWorkorderResponseDTO getNonconformListByWorkorder(NonconformListByWorkorderRequestDTO req) {
        NonconformListByWorkorderResponseDTO response = new NonconformListByWorkorderResponseDTO();
        List<String> businessUnits = businessUnitService.getChildParentBusinessUnitList(req.getBusinessUnit());
        List<Nonconform> ncList = nonconformanceDAO.getNonconformListByWorkorder(businessUnits, req.getWorkOrder(), req.getNcPartNumber(), req.getStepOrder());
        response.setNcList(ncList);
        return response;
    }

    public NonconformListResponseDTO getNonconformList(NonconformListRequestDTO req){
        NonconformListResponseDTO response = new NonconformListResponseDTO();
        List<String> businessUnits = businessUnitService.getChildParentBusinessUnitList(req.getBusinessUnit());
        GItemMaster part = getItemMaster(req.getPartNumber(), req.getBusinessUnit());
        String partNumber = !isNull(part) && "P".equals(part.getSerialNumberUniqueness()) ? part.getPartNumber() : null;
        List<NcSerialList> serialMasterList = nonconformanceDAO.getNcSerialList(businessUnits, partNumber, req.getSerialList());
        List<Long> ncsnList = new ArrayList<>();
        for (NcSerialList serialMasterList1 : serialMasterList) {
            ncsnList.add(serialMasterList1.getNcsn());
        }
        if(ncsnList.size() > 0){
            response.setNcList(nonconformanceDAO.getNonconformList(ncsnList, req.getBusinessUnit()));
            response.setSerialMasterList(serialMasterList);
        }

        return response;
    }

    public NcProcessReportTypeListResponseDTO getNcProcessReportTypeList(BaseRequestDTO req){
        NcProcessReportTypeListResponseDTO response = new NcProcessReportTypeListResponseDTO();
        List<String> businessUnits;
        if(req.getQueryLbu()) {
            businessUnits = businessUnitService.getChildParentBusinessUnitList(req.getBusinessUnit());
        } else {
            businessUnits = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        }
        response.setProcessReportList(nonconformanceDAO.getNcProcessReportTypeList(businessUnits));
        return response;
    }

    public NcProcessReportTypeResponseDTO saveUpdateNcProcessReportType(NcProcessReportTypeRequestDTO req) throws InvalidParameterException, IOException, Exception{
        NcProcessReportTypeResponseDTO response = new NcProcessReportTypeResponseDTO();
        List<String> businessUnits = businessUnitService.getChildParentBusinessUnitList(req.getBusinessUnit());
        List<NcProcessReport> processReportList = nonconformanceDAO.getNcProcessReportTypeList(req.getProcessRecord().getNcRptType(), businessUnits);

        if(req.isDelete()){
            List<NcTypeRptTypeRel> typeRel = nonconformanceDAO.getNcProcessReportTypeRel(req.getProcessRecord().getNcRptType(), businessUnits);
            if(typeRel.size() > 0){
                response.setMessage("NC_REPORT_USED_IN_TYPE");
                List<String> ncTypeList = new ArrayList<>();
                for(NcTypeRptTypeRel temp: typeRel){
                    ncTypeList.add(temp.getNcType());
                }
                response.setTypeList(ncTypeList);
            } else {
                nonconformanceDAO.deleteNcProcessReportType(req.getProcessRecord());
            }
            return response;
        }

        if(!processReportList.isEmpty() && req.isIsNew()){
            response.setMessage("DUPLICATE_NC_PROCESS_REPORT_TYPE");
            return response;
        }

        if(req.isClosingEdited()){
            req.getProcessRecord().setCloseMtsn(memoService.saveMemoHtml("NC", req.getProcessRecord().getBusinessUnit(), req.getClosingMemo(), 0L));
        }

        if(req.isFooterEdited()){
            req.getProcessRecord().setPageFooterMtsn(memoService.saveMemoHtml("NC", req.getProcessRecord().getBusinessUnit(), req.getFooterMemo(), 0L));
        }

        if(req.isHeaderEdited()){
            req.getProcessRecord().setPageHeaderMtsn(memoService.saveMemoHtml("NC", req.getProcessRecord().getBusinessUnit(), req.getHeaderMemo(), 0L));
        }

        if(req.isIntroductionEdited()){
            req.getProcessRecord().setIntroMtsn(memoService.saveMemoHtml("NC", req.getProcessRecord().getBusinessUnit(), req.getIntroductionMemo(), 0L));
        }

        nonconformanceDAO.updateSaveNcProcessReportType(req.getProcessRecord(), req.isIsNew());
        response.setProcessRecord(nonconformanceDAO.getNcProcessReportType(req.getProcessRecord().getNcRptType(), businessUnits));
        return response;
    }

    private boolean checkIfNcSerialMatchWithIpTransact(NcSerialDataDTO ncSerial, SerialDTO ipSerial) {
        return (ncSerial.getSn() != null && ncSerial.getSn().equals(ipSerial.getSerialNum())) ||
                (ncSerial.getSn() == null
                        && (ncSerial.getLotCode() != null || ncSerial.getDateCode() != null || ncSerial.getHeatCode() != null)
                        && (!isNull(ncSerial.getModLinkTransactSn()) && !isNull(ipSerial.getIpTransactSn()) && ncSerial.getModLinkTransactSn().equals(ipSerial.getIpTransactSn()))
                        && (ncSerial.getLotCode() == null || ncSerial.getLotCode().equals(ipSerial.getLotCode()))
                        && (ncSerial.getDateCode() == null || ncSerial.getDateCode().equals(ipSerial.getDateCode()))
                        && (ncSerial.getHeatCode() == null || ncSerial.getHeatCode().equals(ipSerial.getHeatCode()))
                );
    }

    private boolean checkIfNcSerialMatchWithSnTransCurr(NcSerialDataDTO ncSerial, SnTransCurr snTransCurr) {
        // Check if serial number matches
        if (ncSerial.getSn() != null && ncSerial.getSn().equals(snTransCurr.getSerialnum())) {
            return true;
        }

        // For non-serialized parts, check lot code, date code, and heat code
        if (ncSerial.getSn() == null && 
            (ncSerial.getLotCode() != null || ncSerial.getDateCode() != null || ncSerial.getHeatCode() != null)) {

            boolean lotCodeMatches = (ncSerial.getLotCode() == null || ncSerial.getLotCode().equals(snTransCurr.getLotCode()));
            boolean dateCodeMatches = (ncSerial.getDateCode() == null || ncSerial.getDateCode().equals(snTransCurr.getDateCode()));
            boolean heatCodeMatches = (ncSerial.getHeatCode() == null || ncSerial.getHeatCode().equals(snTransCurr.getHeatCode()));

            return lotCodeMatches && dateCodeMatches && heatCodeMatches;
        }

        return false;
    }

    private String doIpModLinkClose(Nonconform nonconformRec, boolean isFromInterface, NcProcessToNextStatusResponseDTO res) throws Exception{
        String response = new String();
        List<String> buList = businessUnitService.getBusinessUnitList(nonconformRec.getBusinessUnit());
        IPInspectDetailRequestDTO ipRequest = new IPInspectDetailRequestDTO(false, nonconformRec.getBusinessUnit(), nonconformRec.getModLinkSn());
        IPInspectionResponseDTO ipResponse = inspectionService.getIPInspectDetail(ipRequest);
        //using two differnt serialDTO's for request and response makes no sense so have to convert here.
        List<SerialNumberSaveDTO> serialList = new ArrayList<>();
//        for(SerialDTO serial: ipResponse.getSerialList()){
//            SerialNumberSaveDTO temp = new SerialNumberSaveDTO(serial.getSerialNum(), serial.getMrpStatus(), serial.getIpTransactSn());
//
//            serialList.add(temp);
//        }

        List<NcSerialDataDTO> ncSerialClsList = nonconformanceLineDAO.getOrderedNCSerialClosures(nonconformRec.getNcsn(), nonconformRec.getBusinessUnit());
//        for(NcSerialDataDTO serial: ncSerialClsList){
//            NcLineDataDTO lineD = nonconformanceLineDAO.getOrderedNCLineDispByLineLetter(nonconformRec.getNcsn(), serial.getNcLetter(), serial.getLineNumber(), serial.getBusinessUnit(), buList);
//            for(SerialDTO ipSerial: ipResponse.getSerialList()){
//                if(checkIfNcSerialMatchWithIpTransact(serial, ipSerial)) {
//                    SerialNumberSaveDTO temp = new SerialNumberSaveDTO(serial.getSn(), lineD.getMrpDisCode());
//                    temp.setLotCode(serial.getLotCode());
//                    temp.setDateCode(serial.getDateCode());
//                    temp.setHeatCode(serial.getHeatCode());
//                    temp.setQuantity(serial.getQuantity());
//                    temp.setIpTransactSn(ipSerial.getIpTransactSn());
//                    serialList.add(temp);
//                } else {
//                    SerialNumberSaveDTO temp = new SerialNumberSaveDTO(ipSerial.getSerialNum(),
//                            ipSerial.getMrpStatus(), ipSerial.getIpTransactSn(), ipSerial.getLotCode(),
//                            ipSerial.getHeatCode(), ipSerial.getDateCode());
//                    serialList.add(temp);
//                }
//            }
//        }

        // Create a map to store serials for each closure letter
        Map<String, List<SerialDTO>> closureLetterSerialsMap = new HashMap<>();

        serialList = doIpModLinkTraceableClose(nonconformRec, ipResponse, buList, closureLetterSerialsMap);

        //update quantitys
        BigDecimal ncrQty = ipResponse.getIpRec().getQtyMrb();
        //need to update per disposition code
        List<NclineCls> ncClsList = nonconformanceLineDAO.getOrderedNCLineClosures(nonconformRec.getNcsn(), nonconformRec.getBusinessUnit());
        //List<NcLineDataDTO> nclineDList = nonconformanceLineDAO.getOrderedNCLineDispositions(nonconformRec.getNcsn(), nonconformRec.getBusinessUnit());
        for(NclineCls tempLine : ncClsList) {
            String tempLineKey = tempLine.getNcLetter() + "_" + tempLine.getLineNumber();
            if(!isNull(tempLine.getPhysicalQty()) && tempLine.getPhysicalQty().compareTo(BigDecimal.ZERO) > 0) {
                NcLineDataDTO lineD = nonconformanceLineDAO.getOrderedNCLineDispByLineLetter(nonconformRec.getNcsn(), tempLine.getNcLetter(), tempLine.getLineNumber(), tempLine.getBusinessUnit(), buList);
                if(lineD != null && ncrQty != null && ncrQty.compareTo(BigDecimal.ZERO) > 0){
                    BigDecimal lineQty = closureLetterSerialsMap.getOrDefault(tempLineKey, List.of())
                        .stream().map(SerialDTO::getQuantity).reduce(BigDecimal.ZERO, BigDecimal::add);
                    switch( lineD.getMrpDisCode() ) {
                        case "A": //Accept
                            if(!serialList.isEmpty()) {
                                ipResponse.getIpRec().setQtyAccepted(ipResponse.getIpRec().getQtyAccepted() != null ? ipResponse.getIpRec().getQtyAccepted().add(lineQty) : lineQty);
                                ncrQty = ncrQty.subtract(lineQty);
                            } else {
                                ipResponse.getIpRec().setQtyAccepted(ipResponse.getIpRec().getQtyAccepted() != null ? ipResponse.getIpRec().getQtyAccepted().add(tempLine.getPhysicalQty()) : tempLine.getPhysicalQty());
                            ncrQty = ncrQty.subtract(tempLine.getPhysicalQty());
                            }
                            break;
                        case "D": //Destroyed
                            break;
                        case "M": //NCR - Do nothing becase we want ncrQty to not change
                            break;
                        case "P": //Prevent - Not possible to close a nc with prevented qty
                            break;
                        case "R": //RTV
                            break;
                        case "S": //Scrap
                            if(!serialList.isEmpty()) {
                                ipResponse.getIpRec().setQtyScrap(ipResponse.getIpRec().getQtyScrap() != null ? ipResponse.getIpRec().getQtyScrap().add(lineQty) : lineQty);
                                ncrQty = ncrQty.subtract(lineQty);
                            } else {
                                ipResponse.getIpRec().setQtyScrap(ipResponse.getIpRec().getQtyScrap() != null ? ipResponse.getIpRec().getQtyScrap().add(tempLine.getPhysicalQty()) : tempLine.getPhysicalQty());
                            ncrQty = ncrQty.subtract(tempLine.getPhysicalQty());
                            }
                            break;
                        case "T": //Temporary
                            break;
                        default:
                            break;
        }
                }
            }
        }

        // Only add additional NC serials under specific conditions:
        // NC record's modLinkSn != IP record AND Op Code + Step Order + Step Order Sub != IP record
        boolean shouldAddAdditionalSerials = false;

        // Check if NC was moved from original operation step
        if (nonconformRec.getModLinkSn() != null && ipResponse.getIpRec() != null && 
            ipResponse.getSerialList() != null && !ipResponse.getSerialList().isEmpty() &&
            ncSerialClsList != null && !ncSerialClsList.isEmpty()) {
            // Get the original operation step info from the NC record
            String ncOperationCode = nonconformRec.getHoldOperationCode();
            Long ncStepOrder = nonconformRec.getHoldStepOrder();
            Long ncStepOrderSub = nonconformRec.getHoldStepOrderSub();

            // Get the current IP record operation step info
            String ipOperationCode = ipResponse.getIpRec().getOperationCode();
            Long ipStepOrder = ipResponse.getIpRec().getStepOrder();
            Long ipStepOrderSub = ipResponse.getIpRec().getStepOrderSub();

            // Condition: Check if NC operation step is different from IP operation step
            if (ncOperationCode != null && ncStepOrder != null && ncStepOrderSub != null) {
                if (!ncOperationCode.equals(ipOperationCode) || !ncStepOrder.equals(ipStepOrder) || !ncStepOrderSub.equals(ipStepOrderSub)) {
                    shouldAddAdditionalSerials = true;
                }
            }
        }

        // Only add additional NC serials if conditions are met
        if (shouldAddAdditionalSerials) {
            for (NcSerialDataDTO ncSerial : ncSerialClsList) {
                boolean foundInIpSerials = false;

                // Check if this NC serial is already included via IP serials
                for (SerialDTO ipSerial : ipResponse.getSerialList()) {
                    if (checkIfNcSerialMatchWithIpTransact(ncSerial, ipSerial)) {
                        foundInIpSerials = true;
                        break;
                    }
                }

                // If not found in IP serials, add it to serialList
                if (!foundInIpSerials) {
                    NcLineDataDTO lineD = nonconformanceLineDAO.getOrderedNCLineDispByLineLetter(nonconformRec.getNcsn(), ncSerial.getNcLetter(), ncSerial.getLineNumber(), nonconformRec.getBusinessUnit(), buList);

                    // Use the constructor with 3 parameters and set additional properties manually
                    long ipTransactSn = ncSerial.getModLinkTransactSn() != null ? ncSerial.getModLinkTransactSn() : 0L;
                    SerialNumberSaveDTO temp = new SerialNumberSaveDTO(ncSerial.getSn(),
                            lineD.getMrpDisCode(), ipTransactSn);
                    temp.setLotCode(ncSerial.getLotCode());
                    temp.setHeatCode(ncSerial.getHeatCode());
                    temp.setDateCode(ncSerial.getDateCode());
                    temp.setQuantity(ncSerial.getQuantity());

                    serialList.add(temp);
                }
            }
        }

        ipResponse.getIpRec().setQtyMrb(ncrQty);

        IpRecord ipRecord = inspectionDAO.getIpRecord(nonconformRec.getBusinessUnit(), ipResponse.getIpRec().getIpsn() );
        IpType ipType = inspectionDAO.getIpType( ipRecord.getTypeCode(), ipRecord.getTypeRev(), ipRecord.getBusinessUnit() );
        boolean isCompleteInspection = true, updatingIp = false;
        if ("F".equals(ipRecord.getIptype()) && "T".equals(ipType.getFirstReceipt()) && "A".equals(ipType.getFaiProcessType())) {
            isCompleteInspection = false;
            updatingIp = true;
        }

        SaveInspectionRowRequestDTO inspectionRequest = new SaveInspectionRowRequestDTO(ipResponse.getIpRec().getIpsn(),
                isCompleteInspection,
                ipResponse.getIpRec().getInspStatus(),
                ipResponse.getIpRec().getQtyAccepted(),
                ipResponse.getIpRec().getQtyScrap(),
                ipResponse.getIpRec().getQtyMrb(),
                ipResponse.getIpRec().getHostOrderNumber(),
                serialList,
                ipResponse.getIpRec().getInspBy(),
                false,
                ipResponse.getIpRec().getAttachmentGrp(),
                ipResponse.getIpRec().getDateInsp(),
                ipResponse.getIpRec().getCountry(),
                ipResponse.getIpRec().getAdditionalChanges(),
                updatingIp
                );
        inspectionRequest.setBusinessUnit(nonconformRec.getBusinessUnit());
        inspectionRequest.setIpCompletingFromLinkedNcClosing(true);
        inspectionRequest.setNcsn(nonconformRec.getNcsn());
        SaveInspectionRowRequestDTO inspectionResponse = inspectionService.saveInspectionRow(inspectionRequest, isFromInterface);
        if(inspectionRequest.isIsCompleting()) {
            createSpcSessionAfterCompletingIpFromNc(ipResponse);
        }
        boolean isSerializedInspection = ( inspectionRequest.getSerialNumbers() != null && !inspectionRequest.getSerialNumbers().isEmpty() );
        if (isSerializedInspection && inspectionRequest.isIsCompleting()) {
            ipRecord = inspectionDAO.getIpRecord(inspectionRequest.getBusinessUnit(), inspectionRequest.getIpsn() );
            if ("T".equals(ipType.getCreateSnTransRecord())) {
                for ( SerialNumberSaveDTO serialNumberSaveDTO : inspectionRequest.getSerialNumbers() ) {
                    // Skip processing if ipTransactSn is null or 0L
                    if (serialNumberSaveDTO.getIpTransactSn() == 0L) {
                        continue;
                    }
                    IpTransact ipTransact = transactionDAO.getIpTransact(inspectionRequest.getBusinessUnit(), serialNumberSaveDTO.getIpTransactSn() );
                    SnTransHist snTransHist = snProcDAO.getRecentSNTransactionFromHistSerialized(ipRecord.getWorkOrder(), ipRecord.getOperationCode(), ipRecord.getStepOrder(),
                            ipRecord.getStepOrderSub(), ipTransact.getSerialNum(), ipRecord.getBusinessUnit());
                    if (snTransHist != null) {
                        snTransHist.setRetestInsp("T");
                        if("S".equals(serialNumberSaveDTO.getMrpStatus())) {
                            snTransHist.setDefectnum("IPSCRAP");
                        } else {
                            snTransHist.setDefectnum("0");
                        }
                        snTransHist.setDefectQty(0L);
                        snTransHist.setNcsn(0L);
                        snTransHist.setNcLetter(null);
                        snProcService.writeSnTestInspectRecord(snTransHist, isFromInterface);
                    }
                }
            }
        }

        if(!isNullorEmpty(inspectionResponse.getMessage())){
            response = "IP_MOD_LINK_CAN_NOT_BE_COMPLETED";
        }else if(!inspectionRequest.isIsCompleting()){
            response = "COMPLETE_LINKED_FAI_FROM_IP";
        }else if(inspectionResponse.isOperationStepComplete()){
            response = "OPERATION_COMPLETED";
        }
        return response;
    }

    private List<SerialNumberSaveDTO> doIpModLinkTraceableClose(Nonconform nonconformRec, IPInspectionResponseDTO ipResponse, List<String> buList, Map<String, List<SerialDTO>> closureLetterSerialsMap) {
        closureLetterSerialsMap.clear();

        List<SerialNumberSaveDTO> serialList = new ArrayList<>();
        for (SerialDTO ipSerial : ipResponse.getSerialList()) {
            BigDecimal remainingQty = ipSerial.getQuantity() != null ? ipSerial.getQuantity() : BigDecimal.ZERO;
            long ipTransactSn = ipSerial.getIpTransactSn() != null ? ipSerial.getIpTransactSn() : 0L;
            List<NcSerialDataDTO> ncLineClsList = nonconformanceLineDAO.getNCSerialClosuresByModLink(
                    nonconformRec.getNcsn(), "IP", ipTransactSn,
                    nonconformRec.getBusinessUnit(), buList);
            if (ncLineClsList != null && !ncLineClsList.isEmpty()) {
                boolean firstTrans = true;
                for (NcSerialDataDTO ncLine : ncLineClsList) {
                    if (remainingQty.compareTo(BigDecimal.ZERO) < 1) {
                        continue;
                    }
                    BigDecimal ncLineQty = ncLine.getQuantity() != null ? ncLine.getQuantity() : BigDecimal.ZERO;
                    SerialNumberSaveDTO temp = new SerialNumberSaveDTO(
                            ipSerial.getSerialNum(),
                            ncLine.getMrpDisCode(),
                            firstTrans ? ipTransactSn : 0L,
                            ipSerial.getLotCode(), ipSerial.getHeatCode(), ipSerial.getDateCode(),
                            firstTrans ? ipSerial.getIpTransactPk() : 0L);
                    temp.setQuantity(ncLineQty);
                    temp.setChildNcsn(ipSerial.getChildNcsn());
                    String key = ncLine.getNcLetter() + "_" + ncLine.getLineNumber();
                    SerialDTO mapEntry = new SerialDTO();
                    mapEntry.setQuantity(ncLineQty);
                    closureLetterSerialsMap.computeIfAbsent(key, k -> new ArrayList<>()).add(mapEntry);
                    remainingQty = remainingQty.subtract(ncLineQty);
                    firstTrans = false;
                    serialList.add(temp);
                }
            }
        }
        for (SerialDTO ipSerial : ipResponse.getSerialList()) {
            long ipTransactSn = ipSerial.getIpTransactSn() != null ? ipSerial.getIpTransactSn() : 0L;
            boolean alreadyInList = serialList.stream()
                    .anyMatch(s -> ipSerial.getIpTransactPk() != 0L && ipSerial.getIpTransactPk() == s.getIpTransactPk());
            if (!alreadyInList) {
                SerialNumberSaveDTO temp = new SerialNumberSaveDTO(
                        ipSerial.getSerialNum(),
                        ipSerial.getMrpStatus(), ipTransactSn, ipSerial.getLotCode(),
                        ipSerial.getHeatCode(), ipSerial.getDateCode(), ipSerial.getIpTransactPk());
                temp.setQuantity(ipSerial.getQuantity());
                temp.setChildNcsn(ipSerial.getChildNcsn());
                serialList.add(temp);
            }
        }
        return serialList;
    }

    private void createSpcSessionAfterCompletingIpFromNc(IPInspectionResponseDTO ipResponse) {
        List<InspectionCriteriaDTO> critList = ipResponse.getSpecificCriteriaDTOList();
        IPInspectRecord ipRecord = ipResponse.getIpRec();
        HashMap<Long, ArrayList<BigDecimal>> spcCritSnMap = new HashMap<>();
        HashMap<Long, Long> sessionMap= new HashMap<>();
        SpcSession spcSession = new SpcSession(ipRecord.getWorkOrder(), ipRecord.getOperationCode()
        ,ipRecord.getPartNumber(), ipRecord.getPartRevision(), "FROMIP", ipRecord.getBusinessUnit(), "IP", ipRecord.getWorkCenter(), ipRecord.getIpsn());

        SpcSessionUpdateRequestDTO spcReq = new SpcSessionUpdateRequestDTO();
        spcReq.setSpcSession(spcSession);
        spcReq.setBusinessUnit(ipRecord.getBusinessUnit());
        spcReq.setIsNew(true);
        critList.forEach(crit -> {
            if(crit.getSpcCritSn() != null && crit.getMeasure() != null && Double.compare(crit.getMeasure().doubleValue(), 0.0) != 0) {
                if(!spcCritSnMap.containsKey(crit.getSpcCritSn())) {
                    SpcSessionUpdateResponseDTO res = spcService.updateSaveSession(spcReq);
                    if(res.getSpcSession() != null) {
                        sessionMap.put(crit.getSpcCritSn(), res.getSpcSession().getSessionSn());
                    }
                    spcCritSnMap.put(crit.getSpcCritSn(), new ArrayList<>(Arrays.asList(crit.getMeasure())));
                } else {
                    spcCritSnMap.get(crit.getSpcCritSn()).add(crit.getMeasure());
                }
            }
        });

        for (Long key : spcCritSnMap.keySet()) {
            SpcNumResultsRegisterRequestDTO req = new SpcNumResultsRegisterRequestDTO();
            req.setCritSn(key);
            req.setSessionSn(sessionMap.get(key));
            req.setMeasures(spcCritSnMap.get(key));
            req.setBusinessUnit(ipRecord.getBusinessUnit());
            spcService.registerNumResults(req);
        }
    }
    
    private String doRiModLinkClose(Nonconform nonconformRec, List<String> businessUnitList, boolean userAcceptedAllWarnings) throws Exception {

        String response = new String();
        RiRecord riRecord = receivingDAO.getRiRecord(nonconformRec.getBusinessUnit(), nonconformRec.getModLinkSn(), null);
        RiSetup riSetup = riSetupDAO.getSiConfig(nonconformRec.getBusinessUnit());
        RiFirstArticle faInsp = riFirstArticleDAO.getRiFirstArticle(nonconformRec.getModLinkSn(), nonconformRec.getBusinessUnit());
        List<RiTransact> riTransact = receivingDAO.getRiTransactList(riRecord.getReceiverNum(), riRecord.getBusinessUnit());
        //update Ri Record Quantitys
        if(riRecord != null) {
            BigDecimal ncrQty = riRecord.getQtyMrb();
            //need to update per disposition code
            List<NclineCls> ncClsList = nonconformanceLineDAO.getOrderedNCLineClosures(nonconformRec.getNcsn(), nonconformRec.getBusinessUnit());
            //List<NcLineDataDTO> nclineDList = nonconformanceLineDAO.getOrderedNCLineDispositions(nonconformRec.getNcsn(), nonconformRec.getBusinessUnit());
            for(NclineCls tempLine : ncClsList) {
                if(!isNull(tempLine.getPhysicalQty()) && tempLine.getPhysicalQty().compareTo(BigDecimal.ZERO) > 0) {
                    NcLineDataDTO lineD = nonconformanceLineDAO.getOrderedNCLineDispByLineLetter(nonconformRec.getNcsn(), tempLine.getNcLetter(), tempLine.getLineNumber(), tempLine.getBusinessUnit(), businessUnitList);
                    if(lineD != null && ncrQty != null && ncrQty.compareTo(BigDecimal.ZERO) > 0){
                       switch( lineD.getMrpDisCode() ) {
                            case "A": //Accept
                                riRecord.setQtyAccepted(riRecord.getQtyAccepted() != null ? riRecord.getQtyAccepted().add(tempLine.getPhysicalQty()):tempLine.getPhysicalQty());
                                ncrQty = ncrQty.subtract(tempLine.getPhysicalQty());
                                break;
                            case "D": //Destroyed
                                riRecord.setQtyDestroyed(riRecord.getQtyDestroyed() != null ? riRecord.getQtyDestroyed().add(tempLine.getPhysicalQty()):tempLine.getPhysicalQty());
                                ncrQty = ncrQty.subtract(tempLine.getPhysicalQty());
                                break;
                            case "M": //NCR - Do nothing becase we want ncrQty to not change
                                break;
                            case "P": //Prevent - Not possible to close a nc with prevented qty
                                break;
                            case "R": //RTV
                                riRecord.setQtyRejected(riRecord.getQtyRejected() != null ? riRecord.getQtyRejected().add(tempLine.getPhysicalQty()):tempLine.getPhysicalQty());
                                ncrQty = ncrQty.subtract(tempLine.getPhysicalQty());
                                break;
                            case "S": //Scrap
                                riRecord.setQtyScrap(riRecord.getQtyScrap() != null ? riRecord.getQtyScrap().add(tempLine.getPhysicalQty()):tempLine.getPhysicalQty());
                                ncrQty = ncrQty.subtract(tempLine.getPhysicalQty());
                                break;
                            case "T": //Temporary
                                riRecord.setQtyStocked(riRecord.getQtyStocked() != null ? riRecord.getQtyStocked().add(tempLine.getPhysicalQty()): tempLine.getPhysicalQty());
                                ncrQty = ncrQty.subtract(tempLine.getPhysicalQty());
                                break;
                            default:
                                break;
                        }
                    }
                }
            }

            riRecord.setQtyMrb(ncrQty);
        }
        if(riTransact != null && riTransact.size() > 0){
            riTransact = doRiModLinkTraceableClose(nonconformRec, riRecord, businessUnitList);
        }
        RiResultSaveRequestDTO riRequest = new RiResultSaveRequestDTO();
        riRequest.setRisn(nonconformRec.getModLinkSn());
        riRequest.setBusinessUnit(nonconformRec.getBusinessUnit());
        // updated what closes ri
        boolean isCompleteInspection = true;
        if ("T".equals(riSetup.getFirstReceipt()) && "F".equals(riRecord.getIitype())) {
            isCompleteInspection = false;
        }
        if(isCompleteInspection && riRecord.getQtyOpen() != null && riRecord.getQtyMrb() != null && riRecord.getQtyOpen().compareTo(BigDecimal.ZERO) == 0 && riRecord.getQtyMrb().compareTo(BigDecimal.ZERO) == 0) {
            riRequest.setCompleteInspection(true);
        } else {
            riRequest.setCompleteInspection(false);
        }
        riRequest.setRiRecord(riRecord);
        riRequest.setRiFirstArticle(faInsp);
        riRequest.setUserAcceptedWarnings(new ArrayList<>());
        riRequest.setTransactList(riTransact);
        riRequest.setUpdatedQtyFromNc(true);
        riRequest.setUserAcceptedAllWarnings(userAcceptedAllWarnings);
        riRequest.setIsFromNC(true);
        RiResultSaveResponseDTO saveRiResult = new RiResultSaveResponseDTO();
        try {
            saveRiResult = receivingInspectionService.saveRiResult(riRequest);
        } catch (Throwable ex) {
            java.util.logging.Logger.getLogger(NonconformanceService.class.getName()).log(Level.SEVERE, null, ex);
            throw new Exception(ex);
        }
        if(!isNullorEmpty(saveRiResult.getMessage())){
            response = saveRiResult.getMessage();
        } else if(!isCompleteInspection){
            response = "COMPLETE_LINKED_FAI_FROM_RI";
        }
        return response;
    }

    public List<RiTransact> doRiModLinkTraceableClose(Nonconform nonconformRec, RiRecord riRecord, List<String> businessUnitList){
        List<RiTransact> riTransactList = new ArrayList<>();
        List<RiTransact> riTransactOriginalList = receivingDAO.getRiTransactList(riRecord.getReceiverNum(), riRecord.getBusinessUnit());
        boolean serialNum = false;
        List<NcSerialDataDTO> ncSerialClsList = nonconformanceLineDAO.getOrderedNCSerialClosures(nonconformRec.getNcsn(), nonconformRec.getBusinessUnit());
        for(NcSerialDataDTO serialCls : ncSerialClsList) {
            //Serialized
            if(!isNullorEmpty(serialCls.getSn()) && !isNullorEmpty(serialCls.getSn().trim())){
                serialNum = true;
                RiTransact transact = receivingDAO.getRiTransactBySerial(riRecord.getReceiverNum(), serialCls.getSn(), riRecord.getBusinessUnit());
                if(!isNull(transact) && !isNullorEmpty(transact.getAction())){
                    NcLineDataDTO lineD = nonconformanceLineDAO.getOrderedNCLineDispByLineLetter(nonconformRec.getNcsn(), serialCls.getNcLetter(), serialCls.getLineNumber(), serialCls.getBusinessUnit(), businessUnitList);
                    if(!isNull(lineD)){
                        transact.setAction(lineD.getMrpDisCode());
                        riTransactList.add(transact);
                    }
                }
            }
        }
        if(!serialNum){
            //lot controlled
            RiSetup riSetup = riSetupDAO.getSiConfig(riRecord.getBusinessUnit());
            List<String> buList = new ArrayList<>();
            buList.add(riRecord.getBusinessUnit());
            GProgramCode program = programDAO.getProgram(riRecord.getProgramCode(), buList);
            boolean proceed = "T".equals(riSetup.getAllowAutoGenTraceCode());
            if(!isNull(program) && !"T".equals(program.getUseAutogenTraceInRi())) {
                proceed = false;
            }
            List<RiTransactDTO> oldList = null;
            long latestLongTraceCode = 1;
            if(proceed && "L".equals(riSetup.getTraceCodeMethod())) {
                oldList = receivingDAO.getOldRiTransactList(riRecord.getReceiverNum(), buList);
                latestLongTraceCode = receivingInspectionService.getLatestLongTraceCode(riRecord.getReceiverNum(), riRecord.getBusinessUnit(), oldList);
            }

            for( RiTransact riTrans : riTransactOriginalList) {
                //get full closure traceable list
                BigDecimal remainingQty = riTrans.getQtySn();

                List<NcSerialDataDTO> ncLineClsList = nonconformanceLineDAO.getNCSerialClosuresByModLink(nonconformRec.getNcsn(), "RI", riTrans.getRiTransactSn(), nonconformRec.getBusinessUnit(), businessUnitList);
                if(ncLineClsList != null && ncLineClsList.size() > 0){
                    boolean firstTrans = true;
                    for(NcSerialDataDTO ncLine : ncLineClsList) {
                        RiTransact trans = new RiTransact();
                        BeanUtils.copyProperties(riTrans, trans);
                        trans.setAction(ncLine.getMrpDisCode());
                        trans.setQtySn(ncLine.getQuantity());
                        if(remainingQty.compareTo(BigDecimal.ZERO) < 1) {
                            continue;
                        }
                        // Make new rows if qty was split in nc
                        if(!firstTrans){
                            trans.setRiTransactPk(0L);
                            trans.setRiTransactSn(0L);
                            if(proceed) {
                                if ("L".equals(riSetup.getTraceCodeMethod())) {
                                    List<String> businessUnits = new ArrayList<>();
                                    businessUnits.add(riRecord.getBusinessUnit());
                                    trans.setTraceCode(receivingInspectionService.generateLongTraceCode(riRecord.getReceiverNum(), riRecord.getBusinessUnit(), latestLongTraceCode));
                                    latestLongTraceCode = (latestLongTraceCode + 1) % (10 * 10 * 10); // wrap around three decimal digits
                                } else {
                                    Long latestShortTraceCode = receivingInspectionService.parseShortTraceCode(riSetup.getLastShortValueUsed());
                                    if(isNull(latestShortTraceCode)) {
                                        latestShortTraceCode = 0L;
                                    }
                                    latestShortTraceCode = (latestShortTraceCode + 1) % (26 * 26 * 26 * 26 * 26); // wrap around five base-26 (A-Z) digits
                                    trans.setTraceCode(receivingInspectionService.generateShortTraceCode(latestShortTraceCode));
                                    riSetup.setLastShortValueUsed(receivingInspectionService.generateShortTraceCode(latestShortTraceCode));
                                    riSetupDAO.saveOrUpdate(riSetup);
                                }
                            }
                        }
                        remainingQty = remainingQty.subtract(ncLine.getQuantity());
                        firstTrans = false;
                        riTransactList.add(trans);
                    }

                }
            }
        }
        for(RiTransact riTrans: riTransactOriginalList) {
            RiTransact riTransInNewList = riTransactList.stream()
                    .filter(riTransSingle -> riTrans.getRiTransactPk() == (riTransSingle.getRiTransactPk()))
                    .findAny()
                    .orElse(null);
            if (isNull(riTransInNewList)) {
                riTransactList.add(riTrans);
            }
        }
        return riTransactList;
    }

    public ResultDTO voidNonconformance(NcVoidDTO req) throws Exception {
        ResultDTO response = new ResultDTO();

        RecordLockingResponseDTO lock = recordLockingService.lockRecord(req.getNcsn(), "NC", userInfo.getLoginId(), req.getBusinessUnit(), false);
        if(!lock.isSuccess()) {
            response.setSuccess(false);
            response.setMessage(lock.getMessage());
            return response;
        }

        List<NcAging> actionList = nonconformanceDAO.getNcActionHistory(req.getNcsn(), req.getBusinessUnit());

        Date now = dateUtils.getCurrentUTCDate();
        long delay = 0L;
        Date prevDate = null;
        if(actionList != null && actionList.size() > 0) {
            NcAging last = actionList.get(0);
            prevDate = last.getActionDate();
            delay = agingService.calcAgingDelay(prevDate, now, req.getBusinessUnit());
        }

        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            //TODO Update nonconform
            Nonconform nc = nonconformanceDAO.getNonconformance(req.getNcsn(), req.getBusinessUnit());
            nc.setNcStatus("VD");
            nc.setWhoModified(userInfo.getLoginId());
            nc.setDateModified(now);

            //modLink closing rituals
            performVoidRitualsForLinkedRecords(nc, session);
            if(nc.getModLinkSn() != null) {
                nc.setModLinkSn(0L);
                nc.setModLinkFrom(null);
            }
            nonconformanceDAO.updateNonconformance(nc);

            // save memo text if present
            long mtsn = memosDAO.updateMemo("NC", req.getVoidComment(), req.getBusinessUnit(), 0L);

            // create new aging record.
            agingDAO.saveAgingInfo("NC", req.getNcsn(), nc.getNcStatus(), "VD", nc.getNcWhoResp(),
                    nc.getNcDeptResp(), nc.getNcRev(), userInfo.getLoginId(), req.getBusinessUnit(),
                    now, prevDate, mtsn, delay, req.getAttachmentGrp(), session);

            tx.commit();
            response.setSuccess(true);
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
            if(lock.isSuccess()) {
                recordLockingService.unLockRecord(req.getNcsn(), "NC", userInfo.getLoginId(), req.getBusinessUnit());
            }
        }
        return response;
    }

    public NcTypeListResponseDTO getNcTypeListForChildrenAndParentBU(NcTypeRequestDTO req) {
        NcTypeListResponseDTO response = new NcTypeListResponseDTO();
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        response.setNcTypeList(ncTypeDAO.getNcTypeList(businessUnitList));
        return response;
    }

    public BaseDTO getNcValidateDispositionCodes(long ncsn, String businessUnit, boolean fromInterface, NonconformanceStatus nextStatus) {
        BaseDTO response = new BaseDTO();
        List<String> businessUnitList;
        if(fromInterface) {
            businessUnitList = businessUnitService.getBusinessUnitList(businessUnit);
        } else {
            businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(businessUnit);
        }

        Nonconform nonconform = nonconformanceDAO.getNonconformance(ncsn, businessUnit);
        List<NcLineDataDTO> ncLines = nonconformanceLineDAO.getOrderedNCLineDispositions(ncsn, businessUnit);
        for(NcLineDataDTO line : ncLines) {
            GDispCodes disp = dispositionCodesDAO.getDisposition(line.getDisposition(), businessUnitList);
            if(disp != null && ("P").equals(disp.getMrpDisCode())) {
                if(("WD").equals(nonconform.getNcStatus())){
                    response.setMessage("DISPOSITION_PREVENT_CLOSURE_ON_WD");
                    response.setMessageType(EnumTypes.MESSAGE_TYPE.WARNING);
                } else if(("WCL").equals(nonconform.getNcStatus())) {
                    response.setMessage("DISPOSITION_PREVENT_CLOSURE_ON_WCL");
                }
            } else if(disp != null && ("T").equals(disp.getMrpDisCode())){
                switch(NonconformanceStatus.valueOf(nonconform.getNcStatus())) {
                    case NEW:
                    case SPR:
                    case WCA:
                    case WPD:
                    case CLS:
                    case VD :
                        //do nothing.
                        break;
                    case WD :
                    case WA :
                    case WCL:
                    default:
                        response.setMessage("TEMPORARY_DIS_CODE_USED");
                        break;
                }
            }
            if(response.getMessage() != null && response.getMessage().length() > 0) {
                break;
            }
        }
        return response;
    }

    public BaseDTO validateResponsibleUser(NcProcessToNextStatusRequestDTO req, Nonconform nonconform, NcTypeHistDTO ncType) {
        BaseDTO validateResponsibleUser = new BaseDTO();
        if (("NEW".equals(nonconform.getNcStatus()) || "SPR".equals(nonconform.getNcStatus()) ||
                "WPD".equals(nonconform.getNcStatus())) && !req.getUserAcceptedAllWarnings()) {
            validateResponsibleUser = getNcValidateResponsibleUser(
                    nonconform.getNcsn(),
                    nonconform.getBusinessUnit(),
                    ncType.getValidateResponsibleUser());
        }
        return validateResponsibleUser;
    }

    public BaseDTO getNcValidateResponsibleUser(long ncsn, String businessUnit, String validateRespnsibleUser) {
        BaseDTO response = new BaseDTO();

        List<Ncline> ncLines = nonconformanceLineDAO.getOrderedNCLineDiscrepancy(ncsn, businessUnit);
        AcIdsBum loginId = new AcIdsBum();
        for(Ncline line : ncLines) {
            if (line.getResponsibleUser() != null) {
                loginId = accessControlDAO.getAcIdsBumByLoginIdAndBusinessUnit(line.getResponsibleUser(), businessUnit);
            }

            if ("N".equals(validateRespnsibleUser) && line.getResponsibleUser() != null && loginId == null) {
                response.setMessage("RESPONSIBLE_USER_REQUIRED");
            } else if ("V".equals(validateRespnsibleUser) && (line.getResponsibleUser() == null || loginId == null)) {
                response.setMessage("RESPONSIBLE_USER_REQUIRED");
            } else if ("L".equals(validateRespnsibleUser) && line.getResponsibleUser() != null && loginId == null) {
                response.setMessage("RESPONSIBLE_USER_INVALID");
                response.setMessageType(EnumTypes.MESSAGE_TYPE.WARNING);
            }

            if(response.getMessage() != null && response.getMessage().length() > 0) {
                break;
            }
        }
        return response;
    }

    public BaseDTO updateNcTraceQty(UpdateTraceableQtyRequestDTO request){
        BaseDTO response = new BaseDTO();
        List<TraceableElementDTO> traceGridData = request.getTraceGridDataToSave();
        traceGridData.forEach((TraceableElementDTO traceRec) ->{
            if("NC_DESC".equals(request.getScreenName())){
                try {
                    NcSerialCreate ncSerialCreate = nonconformanceDAO.getNcSerialCreate(request.getNcsn(), request.getNcLetter(), traceRec.getTransactSn(), request.getBusinessUnit());
                    ncSerialCreate.setQuantity(traceRec.getQuantity());
                    nonconformanceDAO.updateNcSerialCreate(ncSerialCreate);
                } catch (IllegalAccessException | InvocationTargetException ex) {
                    java.util.logging.Logger.getLogger(NonconformanceService.class.getName()).log(Level.SEVERE, null, ex);
                    response.setMessage(ex.getMessage());
                }
            }
            else if("NC_DISP".equals(request.getScreenName())){
                try {
                    NcSerialDisp ncSerialDisp = nonconformanceDAO.getNcSerialDisp(request.getNcsn(), request.getNcLetter(), traceRec.getTransactSn(), request.getBusinessUnit());
                    ncSerialDisp.setQuantity(traceRec.getQuantity());
                    nonconformanceDAO.updateNcSerialDisp(ncSerialDisp);
                } catch (IllegalAccessException | InvocationTargetException ex) {
                    java.util.logging.Logger.getLogger(NonconformanceService.class.getName()).log(Level.SEVERE, null, ex);
                    response.setMessage(ex.getMessage());
                }
            }
        });
        return response;
    }

    public void performMassReassCommForNc(MassReassignCommNcCaRequestDTO request, MassReassCommNcCaReesponseDTO response) throws Exception{
        GBusinessUnit gBu = businessUnitDAO.getGBusinessUnit(request.getBusinessUnit());
        List<MassReassCommNcCaRequestObj> recsToBeUpdated = request.getRecordsToBeUpdated();
        List<NonconformanceDTO> updatedNcList = new ArrayList<>();
         for(MassReassCommNcCaRequestObj ncRecInfo : recsToBeUpdated) {
             Nonconform ncRecord = nonconformanceDAO.getNonconformance(ncRecInfo.getNcNumber(), ncRecInfo.getBusinessUnit());
             NcTypeHistDTO ncTypeObj = ncTypeDAO.getNcTypeHistForBu(ncRecord.getNcType(), ncRecord.getNcTypeRev(), ncRecord.getBusinessUnit());
             boolean isNcWhoRespChanged = (isNullorEmpty(ncRecord.getNcWhoResp()) && !isNullorEmpty(ncRecInfo.getNcWhoResp())) ||
                                        (!isNullorEmpty(ncRecord.getNcWhoResp()) && !isNullorEmpty(ncRecInfo.getNcWhoResp()) &&
                                        !ncRecord.getNcWhoResp().equals(ncRecInfo.getNcWhoResp()));
             ncRecInfo.setNcWhoRespChanged(isNcWhoRespChanged);
             List<ValidationReportDTO> validationReportList = new ArrayList<>();
             if (request.isMassProcessing()) {
                validationReportList = validateNcProcessingData(ncRecord, ncTypeObj, ncRecInfo.isUserAcceptedAllWarnings());
                if (!isPreventTypeWarning(validationReportList)) {
                    NcProcessToNextStatusRequestDTO ncProcessReq = getNcProcessToNextStatusRequestDTO(request, ncRecInfo, ncRecord, ncTypeObj);
                    if (!validationReportList.isEmpty()) {
                        ncProcessReq.setOnlyValidating(true);
                    }
                    List<ValidationReportDTO> processValidationReport;
                    if (isNcWhoRespChanged || ncRecord.getNcStatus().equals("WCL")) {
                        processValidationReport = processToNextStatus(ncProcessReq, ncRecord);
                    } else {
                        processValidationReport = setNextAssigneeAndProcess(ncProcessReq, ncRecord);
                    }
                    if (isPreventTypeWarning(processValidationReport)) {
                        validationReportList = processValidationReport;
                    } else {
                        validationReportList.addAll(processValidationReport);
                    }
                }
            } else if (request.isMassReversing()) {
                 NcReverseRequestDTO ncReverseRequestDTO = getNcReverseRequestDTO(request, ncRecInfo);
                 NcReverseResponseDTO ncReverseResponseDTO = reverseNc(ncReverseRequestDTO);
                 if (!isNullorEmpty(ncReverseResponseDTO.getMessage())) {
                     validationReportList.add(new ValidationReportDTO(ncRecord.getNcnumber(), ncReverseResponseDTO.getMessage(), false));
                 }
            } else if (isNcWhoRespChanged) {
                reassignNc(null, ncRecord, ncRecord.getBusinessUnit(), ncTypeObj, ncRecInfo.getNcWhoResp(), "", false);
                updateNc(ncRecord, request.getActionHistText(), true, "REASSIGN", "", false, false);
            }
            else {
                if (!isNullorEmpty(request.getActionHistText())) {
                    agingService.saveAgingInfo("NC", ncRecord.getNcsn(), ncRecord.getNcStatus(), ncRecord.getNcStatus(),
                        ncRecord.getNcWhoResp(), ncRecord.getNcDeptResp(), ncRecord.getNcRev(),
                        request.getActionHistText(), userInfo.getLoginId(), ncRecord.getBusinessUnit());
                }
            }
            if (validationReportList.isEmpty()) {
                if (!isNullorEmpty(request.getModuleDescText())) {
                    List<Ncline> ncLines = nonconformanceDAO.getNclines(ncRecInfo.getNcsn(), ncRecInfo.getBusinessUnit());
                    if (!isNull(ncLines) && !ncLines.isEmpty()) {
                        Ncline ncLine = ncLines.get(0);
                        String newText = request.getModuleDescText();
                        String tagStart = "";
                        String tagEnd = "";
                        if ("I".equals(request.getTagType())) {
                            if (!isNullorEmpty(gBu.getInsertTagStart())) {
                                tagStart = gBu.getInsertTagStart();
                            }
                            if (!isNullorEmpty(gBu.getInsertTagEnd())) {
                                tagEnd = gBu.getInsertTagEnd();
                            }
                        } else if ("U".equals(request.getTagType())) {
                            if (!isNullorEmpty(gBu.getUpdateTagStart())) {
                                tagStart = gBu.getUpdateTagStart();
                            }
                            if (!isNullorEmpty(gBu.getUpdateTagEnd())) {
                                tagEnd = gBu.getUpdateTagEnd();
                            }
                        }
                        newText = tagStart.concat(newText).concat(tagEnd);
                        String existingMemoText = "";
                        if (!isNull(ncLine.getNclineMtsn()) && ncLine.getNclineMtsn() > 0) {
                            MemoRequestDTO memoReq = new MemoRequestDTO();
                            memoReq.setBusinessUnit(ncLine.getBusinessUnit());
                            memoReq.setModuleType("NC");
                            memoReq.setMtsn(ncLine.getNclineMtsn());
                            memoReq.setrStatus("A");
                            MemoResponseDTO memoRes = memoService.getMemoText(memoReq, ncLine.getBusinessUnit());
                            existingMemoText = !isNull(memoRes) ? memoRes.getText() : "";
                            existingMemoText = existingMemoText.concat("\n \n");
                        }
                        existingMemoText = existingMemoText.concat(newText);
                        ncLine.setNclineMtsn(memoService.saveMemo("NC", ncLine.getBusinessUnit(), existingMemoText, 0L));
                        nonconformanceDAO.updateNcLine(ncLine);
                    }
                }
                NonconformanceGetRequestDTO requestDTO = new NonconformanceGetRequestDTO();
                requestDTO.setncnumber(ncRecord.getNcnumber());
                requestDTO.setNcsn(ncRecord.getNcsn());
                requestDTO.setBusinessUnit(ncRecord.getBusinessUnit());
                requestDTO.setLoginId(userInfo.getLoginId());
                updatedNcList.add(getNcRecord(requestDTO));
                recordLockingService.unLockRecord(ncRecord.getNcsn(), "NC", userInfo.getLoginId(), ncRecord.getBusinessUnit());
            } else {
                response.addToValidationReportList(validationReportList);
            }
        }
        response.setUpdatedNcList(updatedNcList);
    }

    public List<ValidationReportDTO> validateNcProcessingData(Nonconform ncRecord, NcTypeHistDTO ncType,
                                                              boolean userAcceptedAllWarnings) throws Exception {
        return switch (ncRecord.getNcStatus()) {
            case "NEW" -> validateNcInNewStatus(ncRecord, ncType, userAcceptedAllWarnings);
            case "WCL" -> validateNcInWCLStatus(ncRecord, ncType, userAcceptedAllWarnings);
            default -> List.of(new ValidationReportDTO(ncRecord.getNcnumber(), "CAN_NOT_MASS_PROCESS_NC", false));
        };
    }

    public List<ValidationReportDTO> validateNcInNewStatus(Nonconform ncRecord, NcTypeHistDTO ncType,
                                                           boolean userAcceptedAllWarnings) throws Exception {
        List<ValidationReportDTO> validationReportList = validateNclinesData(ncRecord, ncType, userAcceptedAllWarnings);
        if (isPreventTypeWarning(validationReportList)) {
            return validationReportList;
        }

        List<ValidationReportDTO> qtyValidationReport = validateQty(ncRecord);
        if (isPreventTypeWarning(qtyValidationReport)) {
            return qtyValidationReport;
        }

        if (!isNull(ncRecord.getPartExtendedCost()) && !isNull(ncType.getAutoCloseBelowExtendedCost()) &&
                ncRecord.getPartExtendedCost().compareTo(ncType.getAutoCloseBelowExtendedCost()) < 0) {
            validationReportList.add(new ValidationReportDTO(ncRecord.getNcnumber(),
                    "THIS_NONCONFORMANCE_WILL_BE_AUTOMATICALLY_CLOSED", true));
        }
        return validationReportList;
    }

    public List<ValidationReportDTO> validateNclinesData(Nonconform ncRecord, NcTypeHistDTO ncType,
                                                         boolean userAcceptedAllWarnings) throws Exception {
        List<ValidationReportDTO> validationReportList = new ArrayList<>();
        List<NcPwadmin> ncPwadmins = nonconformanceDAO.getNcPwadmins(userInfo.getLoginId(), userInfo.getBusinessUnit());
        NcPwadmin ncPwadmin = PropertyHelper.consolidateSecurityProperties(ncPwadmins, NcPwadmin.class);
        boolean investigationVisible = !isNull(ncPwadmin) && !isNull(ncPwadmin.getAllowEditInvestigation()) &&
                (ncPwadmin.getAllowEditInvestigation().equals("1") || ncPwadmin.getAllowEditInvestigation().equals("2"));
        List<Ncline> nclines = nonconformanceDAO.getNclines(ncRecord.getNcsn(), ncRecord.getBusinessUnit());
        String message = "";
        for (Ncline ncline: nclines) {
            if (ncType.getFillCcNew().equals("T") && isNullorEmpty(ncline.getCauseCode())) {
                message = "CAUSE_CODE_REQUIRED";
            } else if (ncType.getFillDefNew().equals("T") && isNullorEmpty(ncline.getDefectCode())) {
                message = "DEFECT_CODE_REQUIRED";
            } else if (ncType.getFillDisNew().equals("T") && isNullorEmpty(ncline.getDisposition())) {
                message = "PREDISPOSITION_REQUIRED";
            } else if (ncType.getFillPcNew().equals("T") && isNullorEmpty(ncline.getProcessCode())) {
                message = "PROCESS_CODE_REQUIRED";
            } else if (ncType.getFillDefLocNew().equals("T") && isNullorEmpty(ncline.getDefectLocation())) {
                message = "DEFECT_LOC_REQUIRED";
            } else if (ncType.getDispPnValidate().equals("V") && isNullorEmpty(ncline.getDispPn())) {
                message = "NC_PART_NUMBER_REQUIRED";
            } else if (ncType.getForceReferenceDesig().equals("T") && isNullorEmpty(ncline.getReferenceDesignator())) {
                message = "REFERENCE_DESIGNATOR_REQUIRED";
            } else if (isNull(ncline.getLineQty()) || ncline.getLineQty().compareTo(BigDecimal.ZERO) <= 0) {
                message = "QUANTITY_REQUIRED";
            } else if (ncType.getForceDefectQty().equals("T") &&
                    (isNull(ncline.getDefectQty()) || ncline.getDefectQty().compareTo(BigDecimal.ZERO) <= 0)) {
                message = "DEFECT_QTY_REQUIRED";
            } else if (ncType.getForceDefectQty().equals("T") && ncline.getDefectQty().compareTo(ncline.getLineQty()) < 0) {
                message = "DEFECT_QTY_MUST_BE_MORE_EQUAL_TO_LINE";
            } else if (ncType.getMustEnterNonconformDesc().equals("P") &&
                    (isNull(ncline.getNclineMtsn()) || ncline.getNclineMtsn() == 0)) {
                message = "NC_DISC_DESC_NOT_ENTERED";
            } else if (investigationVisible && ncType.getMustEnterInvestigation().equals("P") &&
                    (isNull(ncline.getInvestigationMtsn()) || ncline.getInvestigationMtsn() == 0)) {
                message = "NC_INVEST_REQUIRED";
            }
            if (!isNullorEmpty(message)) {
                message = PropertyUtil.getString(message).concat(": ").concat(ncline.getNcLetter());
                return List.of(new ValidationReportDTO(ncRecord.getNcnumber(), message, false));
            }

            List<ValidationReportDTO> customDataValidationReport = validateNcCustomData(ncRecord, ncType,
                    "ncDiscrepancy", ncline.getNcLetter());
            if (isPreventTypeWarning(customDataValidationReport)) {
                return customDataValidationReport;
            }

            if (ncType.getAllowCaAssociation().equals("T") && !isNullorEmpty(ncline.getCanumber())) {
                CorrectiveActionVerifyRequestDTO requestDTO = new CorrectiveActionVerifyRequestDTO();
                requestDTO.setCaNumber(ncline.getCanumber());
                requestDTO.setBusinessUnit(userInfo.getBusinessUnit());
                requestDTO.setNcTypeToLimitTo(ncType.getUseTypeToCaTypeRel().equals("T") ? ncType.getTypeCode() : null);
                CorrectiveActionVerifyResponseDTO responseDTO = correctiveActionService.verifyCorrectiveAction(requestDTO);
                if (!responseDTO.getFound()) {
                    message = PropertyUtil.getString("CA_NUMBER_NOT_FOUND").concat(": ").concat(ncline.getNcLetter());
                    return List.of((new ValidationReportDTO(ncRecord.getNcnumber(), message, false)));
                } else if (ncType.getUseTypeToCaTypeRel().equals("T") && !responseDTO.getInNcTypeToCaTypeRelation()) {
                    message = PropertyUtil.getString("CA_TYPE_FOR_CA_NUMBER_NOT_IN_REL").concat(": ").concat(ncline.getNcLetter());
                    return List.of((new ValidationReportDTO(ncRecord.getNcnumber(), message, false)));
                }
            }

            if (ncType.getMustEnterNonconformDesc().equals("M") && !userAcceptedAllWarnings &&
                    (isNull(ncline.getNclineMtsn()) || ncline.getNclineMtsn() == 0)) {
                message = PropertyUtil.getString("NC_DESC_NOT_ENTERED").replace("%1%", ncline.getNcLetter());
                validationReportList.add(new ValidationReportDTO(ncRecord.getNcnumber(), message, true));
            }

            if (investigationVisible && ncType.getMustEnterInvestigation().equals("M") && !userAcceptedAllWarnings &&
                    (isNull(ncline.getInvestigationMtsn()) || ncline.getInvestigationMtsn() == 0)) {
                message = PropertyUtil.getString("NC_INVEST_NOT_ENTERED").replace("%1%", ncline.getNcLetter());
                validationReportList.add(new ValidationReportDTO(ncRecord.getNcnumber(), message, true));
            }
        }
        return validationReportList;
    }

    public List<ValidationReportDTO> validateNcCustomData(Nonconform ncRecord, NcTypeHistDTO ncType, String screenName, String letter) throws SQLException {
        CustomElementGetResponseDTO customElementList = customDataCaptureService.getElementsByCustomRecord(
                new CustomElementGetRequestDTO(ncType.getNcTypePk(), ncType.getTypeRev(), "NC",
                        screenName, ncRecord.getNcsn(), ncRecord.getBusinessUnit()));
        if(!isNull(customElementList.getElements()) && !customElementList.getElements().isEmpty()) {
            List<Long> elementIdList = customElementList.getElements().stream().map(CustomElementDTO::getElementId)
                    .collect(Collectors.toList());
            NcCustomDataGetRequestDTO ncCustomDataGetRequestDTO = new NcCustomDataGetRequestDTO();
            ncCustomDataGetRequestDTO.setElementId(elementIdList);
            ncCustomDataGetRequestDTO.setBusinessUnit(ncRecord.getBusinessUnit());
            ncCustomDataGetRequestDTO.setNcsn(ncRecord.getNcsn());
            ncCustomDataGetRequestDTO.setScreenName(screenName);
            ncCustomDataGetRequestDTO.setNcLetter(letter);
            NcCustomDataGetResponseDTO ncCustomDataResponse = customDataCaptureService.getNcCustomElementsData(ncCustomDataGetRequestDTO);
            if (!isNull(ncCustomDataResponse.getCustomElementsData()) && !ncCustomDataResponse.getCustomElementsData().isEmpty()) {
                for (CustomElementDTO customElement : customElementList.getElements()) {
                    NcCustomData customElementData = ncCustomDataResponse.getCustomElementsData().stream().
                            filter(element -> element.getElementId() == customElement.getElementId()).findFirst().orElse(null);
                    if (!isNull(customElementData) && !isNull(customElement.getIsRequired()) &&
                            customElement.getIsRequired().equals("T")) {
                        String message = "";
                        switch (customElement.getElementType()) {
                            case "input":
                            case "dropdown":
                            case "radiogroup":
                            case "receiverInterface":
                                if (isNullorEmpty(customElementData.getTextValue())) {
                                    message = "ENTER_VALID_VARIABLE";
                                }
                                break;
                            case "checkbox":
                                if (!customElementData.getTextValue().equals("T")) {
                                    message = "ENTER_VALID_VARIABLE";
                                }
                                break;
                            case "textarea":
                            case "attachmentbarWithTextarea":
                                if (customElementData.getTextMtsn() == 0) {
                                    message = "ENTER_VALID_VARIABLE";
                                }
                                break;
                            case "number":
                                if (isNull(customElementData.getNumberValue())) {
                                    message = "ENTER_VALID_QUANTITY";
                                }
                                break;
                            case "date":
                            case "datetime":
                            case "datetimewithstamp":
                                if (isNull(customElementData.getDateValue())) {
                                    message = "ENTER_VALID_VARIABLE";
                                }
                                break;
                            case "timeControlled":
                                if (isNull(customElementData.getElapsedTime())) {
                                    message = "ENTER_VALID_VARIABLE";
                                }
                                break;
                            default:
                                break;
                        }
                        if (!isNullorEmpty(message)) {
                            message = PropertyUtil.getString(message).replace("%1%", customElement.getLabel());
                            return List.of(new ValidationReportDTO(ncRecord.getNcnumber(), message, false));
                        }
                    }
                }
            }
        }
        return new ArrayList<>();
    }

    public List<ValidationReportDTO> validateQty(Nonconform ncRecord) {
        List<Ncline> nclines = nonconformanceDAO.getNclines(ncRecord.getNcsn(), ncRecord.getBusinessUnit());
        if (!ncRecord.getNcSerials().equals("T")) {
            BigDecimal nclinesQtyTotal = BigDecimal.ZERO;
            for (Ncline ncLine: nclines) {
                nclinesQtyTotal = nclinesQtyTotal.add(ncLine.getLineQty());
            }
            if (nclinesQtyTotal.compareTo(ncRecord.getNcQtyNc()) < 0) {
                return List.of(new ValidationReportDTO(ncRecord.getNcnumber(), "QTY_DO_NOT_MATCH", false));
            }
        } else {
            NcBaseDTO request = new NcBaseDTO();
            request.setNcsn(ncRecord.getNcsn());
            request.setBusinessUnit(userInfo.getBusinessUnit());
            ValidateSerialAllotmentResponseDTO response = validateSerialAllotment(request);
            String message = response.getMessage();
            if (!isNullorEmpty(message)) {
                message = PropertyUtil.getString("SERIAL_NUMBER_AVAILABLE_AND_NOT_ALLOCATED");
                message = message.replace("%1%", Integer.toString(response.getAvaliableSerialNums()));
                message = message.replace("%2%", Integer.toString(response.getUnassignedSerialNums()));
                return List.of(new ValidationReportDTO(ncRecord.getNcnumber(), message, false));
            }
        }
        return new ArrayList<>();
    }

    public List<ValidationReportDTO> validateNcInWCLStatus(Nonconform ncRecord, NcTypeHistDTO ncType,
                                                           boolean userAcceptedAllWarnings) throws Exception {
        List<ValidationReportDTO> validationReportList = new ArrayList<>();
        List<NclineCls> nclines = nonconformanceDAO.getNclinesCls(ncRecord.getNcsn(), ncRecord.getBusinessUnit());
        BigDecimal physicalQty = BigDecimal.ZERO;

        for (NclineCls ncline: nclines) {
            physicalQty = physicalQty.add(ncline.getPhysicalQty());
            ncline.setLetterAndLine(ncline.getNcLetter() + ncline.getLineNumber());

            if (ncType.getFrcCmpltClsPop().equals("T") && ncline.getPopupComplete().equals("F")) {
                return List.of(new ValidationReportDTO(ncRecord.getNcnumber(), "POPUP_IS_INCOMPLETE", false));
            } else if (ncType.getMustEnterClosureComment().equals("P") &&
                    (isNull(ncline.getCloseMtsn()) || ncline.getCloseMtsn() == 0)) {
                String message = PropertyUtil.getString("CLS_COMMENTS_REQ").concat(": ").concat(ncline.getLetterAndLine());
                return List.of(new ValidationReportDTO(ncRecord.getNcnumber(), message, false));
            } else if (ncType.getMustEnterClosureComment().equals("M") && !userAcceptedAllWarnings &&
                    (isNull(ncline.getCloseMtsn()) || ncline.getCloseMtsn() == 0)) {
                String message = PropertyUtil.getString("CLS_COMMENTS_EMPTY_WARN").concat(": ").concat(ncline.getLetterAndLine());
                validationReportList.add(new ValidationReportDTO(ncRecord.getNcnumber(), message, true));
            }

            List<ValidationReportDTO> customDataValidationReport = validateNcCustomData(ncRecord, ncType,
                    "ncClosure", ncline.getNcLetter());
            if (isPreventTypeWarning(customDataValidationReport)) {
                return customDataValidationReport;
            }
        }

        if (physicalQty.compareTo(ncRecord.getNcQtyNc()) != 0) {
            return List.of(new ValidationReportDTO(ncRecord.getNcnumber(), "PHYSICAL_QTY_EQUALS_NC_QTY", false));
        }
        return validationReportList;
    }

    public boolean isPreventTypeWarning(List<ValidationReportDTO> validationReportList) {
        return !validationReportList.isEmpty() && !validationReportList.get(0).isTakeConfirmation();
    }

    public NcProcessToNextStatusRequestDTO getNcProcessToNextStatusRequestDTO(MassReassignCommNcCaRequestDTO massReassignCommReq,
                                                                               MassReassCommNcCaRequestObj ncRecInfo,
                                                                               Nonconform ncRecord, NcTypeHistDTO ncType) {
        NcProcessToNextStatusRequestDTO req = new NcProcessToNextStatusRequestDTO();
        req.setNcsn(ncRecord.getNcsn());
        req.setBusinessUnit(userInfo.getBusinessUnit());
        req.setEnableApprovalByLocateCode(ncType.getEnableApprovalRelation().equals("T"));
        req.setLocateCode(ncRecord.getNcLocation());
        req.setLoginId(userInfo.getLoginId());
        req.setNcWhoResp(ncRecInfo.getNcWhoResp());
        req.setUserAcceptedAllWarnings(ncRecInfo.isUserAcceptedAllWarnings());
        req.setAutoClose(ncRecInfo.isAutoClose());
        req.setMassProcessing(true);
        req.setWhoRespChangedFromMassReassModal(ncRecInfo.isNcWhoRespChanged());
        String histText = massReassignCommReq.getActionHistText();
        if (!isNullorEmpty(histText)) {
            histText = histText.concat("<br>");
        }
        histText = histText.concat(PropertyUtil.getString("PROCESSED_VIA_MASS_PROCESS"));
        req.setActionHistText(histText);
        return req;
    }

    public List<ValidationReportDTO> setNextAssigneeAndProcess(NcProcessToNextStatusRequestDTO ncProcessReq, Nonconform ncRecord) throws Exception {
        ApprovalGroupResponseDTO response = getNextStatusAssignTo(ncProcessReq);
        String message = response.getMessage();
        if (!isNullorEmpty(message)) {
            return List.of(new ValidationReportDTO(ncRecord.getNcnumber(), message, false));
        } else if (!isNull(response.getApprovalGroup()) && !response.getApprovalGroup().isEmpty()) {
            String nextStatusAssignee = response.getApprovalGroup();
            if (nextStatusAssignee.equals(nextStatusAssignee.toLowerCase())) {
                ncProcessReq.setNcWhoResp(nextStatusAssignee);
                return processToNextStatus(ncProcessReq, ncRecord);
            } else {
                response = getApprovalGroupData(new ApprovalGroupRequestDTO(nextStatusAssignee, "NC", userInfo.getBusinessUnit()));
                message = response.getMessage();
                if (!isNullorEmpty(message)) {
                    return List.of(new ValidationReportDTO(ncRecord.getNcnumber(), message, false));
                } else if (!isNull(response.getLoginIdList()) && !response.getLoginIdList().isEmpty()) {
                    return List.of(new ValidationReportDTO(ncRecord.getNcnumber(), "CAN_NOT_MASS_PROCESS_NC", false));
                } else {
                    ncProcessReq.setNcWhoResp(response.getApprovalGroup());
                    return processToNextStatus(ncProcessReq, ncRecord);
                }
            }
        } else {
            return processToNextStatus(ncProcessReq, ncRecord);
        }
    }

    public List<ValidationReportDTO> processToNextStatus(NcProcessToNextStatusRequestDTO ncProcessReq, Nonconform ncRecord) throws Exception {
        List<ValidationReportDTO> validationReportList = new ArrayList<>();
        NcProcessToNextStatusResponseDTO response = processToNextNcState(ncProcessReq, false);
        if (!isNull(response.getIsCreateApprovalGroup()) && response.getIsCreateApprovalGroup()) {
            return List.of(new ValidationReportDTO(ncRecord.getNcnumber(), "CAN_NOT_MASS_PROCESS_NC", false));
        }
        String message = response.getMessage();
        if (!isNullorEmpty(message)) {
            if (response.getMessageType().equals(EnumTypes.MESSAGE_TYPE.WARNING)) {
                String[] messages = response.getMessage().split("%split%");
                for (String msg : messages) {
                    validationReportList.add(new ValidationReportDTO(ncRecord.getNcnumber(), msg, true));
                }
            } else {
                return List.of(new ValidationReportDTO(ncRecord.getNcnumber(), message, false));
            }
        }
        return validationReportList;
    }

    private NcReverseRequestDTO getNcReverseRequestDTO(MassReassignCommNcCaRequestDTO massReassignCommReq,
                                                       MassReassCommNcCaRequestObj ncRecInfo) {
        NcReverseRequestDTO req = new NcReverseRequestDTO();
        req.setNcsn(ncRecInfo.getNcsn());
        req.setBusinessUnit(ncRecInfo.getBusinessUnit());
        req.setLoginId(userInfo.getLoginId());
        req.setNewNcStatus("NEW");
        req.setComments(massReassignCommReq.getActionHistText());
        req.setNcWhoResp(ncRecInfo.getNcWhoResp());
        req.setMassReversing(true);
        String histText = massReassignCommReq.getActionHistText();
        if (!isNullorEmpty(histText)) {
            histText = histText.concat("\n\n");
        }
        histText = histText.concat(PropertyUtil.getString("PROCESSED_VIA_MASS_REVERSE"));
        req.setComments(histText);
        return req;
    }

    public CreateMultiNcDTO createMultipleNcFromOtherModule(NonconformanceLinkedMultipleCreateRequestDTO aRequest) throws Exception {
        CreateMultiNcDTO response = new CreateMultiNcDTO();
        List<NonconformanceDTO> ncList = new ArrayList<>();
        if (!isNull(aRequest.getNonconformanceDtoList()) &&  aRequest.getNonconformanceDtoList().size() > 0) {
            for (NonconformanceLinkedCreateRequestDTO req :  aRequest.getNonconformanceDtoList()) {
                ncList.add(createNcFromOtherModule(req));
            }
        }
        response.setNcList(ncList);
        return response;
    }

    public NcTraceableHistoryResponseDTO getTraceableHistory(NcTraceableHistoryRequestDTO req) {
        NcTraceableHistoryResponseDTO response = new NcTraceableHistoryResponseDTO();
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        List<NcTraceableHistObj> traceList = new ArrayList<>();
        traceList = nonconformanceDAO.getTraceableHistoryList(req.getBusinessUnit(), businessUnitList, req.getPartNumber(), req.getSn(), req.getLotCode(), req.getDateCode(), req.getHeatCode(), req.getTraceCode());
        for(NcTraceableHistObj trace : traceList) {
            Nonconform nc = nonconformanceDAO.getNonconformance(trace.getNcsn(), req.getBusinessUnit());
            if(!isNull(nc)){
                String[] excludeProperties = { "heatCode" };
                copyProperties(nc, trace, excludeProperties);
            }
        }
        response.setTraceList(traceList);
        return response;
    }

    public String doSnModLinkClose(Nonconform ncRec, List<String> businessUnitList, boolean isFromInterface) throws Exception {
        String response = new String();

        BigDecimal ncrQty = BigDecimal.ZERO;
        BigDecimal accQty = BigDecimal.ZERO;
        BigDecimal scrapQty = BigDecimal.ZERO;
        //need to update per disposition code
        List<NclineCls> ncClsList = nonconformanceLineDAO.getOrderedNCLineClosures(ncRec.getNcsn(), ncRec.getBusinessUnit());
        List<NcSerialDataDTO> ncSerialClsList = nonconformanceLineDAO.getOrderedNCSerialClosures(ncRec.getNcsn(), ncRec.getBusinessUnit());

        // Get SnTransCurr records for this NC using workOrder, businessUnit and ncsn
        List<SnTransCurr> snTransCurrList = snProcDAO.getSNTransCurrRecordsForNC(ncRec.getWorkOrder(), ncRec.getBusinessUnit(), ncRec.getNcsn());
        // Bug 2706514: regression from Bug 2416591 (commit 3ed72e786bd6). When no sn_trans_curr
        // rows are linked to this NC, closureLetterSerialsMap stays empty and the per-serial
        // gating below skips accQty/scrapQty/ncrQty updates -> Op Step never marked Completed
        // and Accepted Qty stays 0 (typical SFE Test/Inspection -> Create NC -> Process to Close).
        // Fail open in that case to restore pre-2416591 unconditional update; keep the gating
        // intact when sn_trans_curr links DO exist (the "NC moved between S-type/N-type op" case
        // that 2416591 was protecting).
        boolean noSnTransCurrLinks = (snTransCurrList == null || snTransCurrList.isEmpty());

        // Create a map to store serials for each closure letter (only for S-type operation steps)
        Map<String, List<String>> closureLetterSerialsMap = new HashMap<>();

        // Create a list to store newly added serials that don't match with any SnTransCurr record
        List<String> newlyAddedSerials = new ArrayList<>();

        // Populate closureLetterSerialsMap using nested loop system
        if (ncSerialClsList != null && !ncSerialClsList.isEmpty() && snTransCurrList != null && !snTransCurrList.isEmpty()) {
            // Outer loop: iterate through NC serial closures
            for (NcSerialDataDTO serial : ncSerialClsList) {
                boolean foundMatch = false;
                // Inner loop: iterate through SnTransCurr records
                for (SnTransCurr snTransCurr : snTransCurrList) {
                    // Check if both serials match (now passing individual objects)
                    if (checkIfNcSerialMatchWithSnTransCurr(serial, snTransCurr)) {
                        // Create the key for the map using NC letter and line number
                        String key = serial.getNcLetter() + "_" + serial.getLineNumber();
                        // Add to map - only including serials that match with specific SnTransCurr records
                        closureLetterSerialsMap.computeIfAbsent(key, k -> new ArrayList<>()).add(serial.getSn());
                        foundMatch = true;
                        break; // Exit inner loop once match is found
                    }
                }
                // Only add to newlyAddedSerials if no match was found with any SnTransCurr record
                if (!foundMatch && !newlyAddedSerials.contains(serial.getSn())) {
                    newlyAddedSerials.add(serial.getSn());
                }
            }
        }

        for(NclineCls tempLine : ncClsList) {
            String tempLineKey = tempLine.getNcLetter() + "_" + tempLine.getLineNumber();
            if(!isNull(tempLine.getPhysicalQty()) && tempLine.getPhysicalQty().compareTo(BigDecimal.ZERO) > 0) {
                NcLineDataDTO lineD = nonconformanceLineDAO.getOrderedNCLineDispByLineLetter(ncRec.getNcsn(), tempLine.getNcLetter(), tempLine.getLineNumber(), tempLine.getBusinessUnit(), businessUnitList);
                if(lineD != null){
                    List<NcSerialMaster> serialList = nonconformanceDAO.getNcSerialMasterFromCls(lineD.getNcsn(),lineD.getNcLetter(), lineD.getLineNumber(), ncRec.getBusinessUnit());
                    switch( lineD.getMrpDisCode() ) {
                        case "A": //Accept
                            if(serialList != null && serialList.size() > 0) {
                                for (NcSerialMaster serialRec : serialList) {
                                    //check for other open NC's
                                    List<Nonconform> openNcList = nonconformanceDAO.getRemainingOpenNcPerSerial(ncRec.getNcsn(), serialRec.getSn(), ncRec.getBusinessUnit());
                                    if(openNcList == null || openNcList.size() == 0) {
                                        SnTransHist snHist = testInspectListDAO.getTestInspect(serialRec.getNcsn(), serialRec.getSn(), serialRec.getDateCode(), serialRec.getHeatCode(), serialRec.getLotCode(), businessUnitList);
                                        if (snHist != null) {
                                            snHist.setAccepted("T");
                                            snHist.setRetestInsp("T");
                                            snHist.setDefectQty(0L);
                                            snProcService.writeSnTestInspectRecord(snHist, isFromInterface);
                                        }
                                        if (noSnTransCurrLinks ||
                                            (closureLetterSerialsMap.containsKey(tempLineKey) &&
                                             closureLetterSerialsMap.get(tempLineKey).contains(serialRec.getSn()))) {
                                            ncrQty = ncrQty.subtract(BigDecimal.ONE);
                                            accQty = accQty.add(BigDecimal.ONE);
                                        }
                                    }
                                }
                            } else {
                                SnTransHist snTransHist = snProcDAO.getRecentSNTransactionFromHistNonSerialized(
                                        ncRec.getWorkOrder(),
                                        ncRec.getOperationCode(),
                                        ncRec.getStepOrder(),
                                        ncRec.getStepOrderSub(),
                                        ncRec.getBusinessUnit());

                                if (!isNull(snTransHist)) {
                                    snTransHist.setAccepted("T");
                                    snTransHist.setRetestInsp("T");
                                    snTransHist.setDefectQty(0L);
                                    snProcService.writeSnTestInspectRecord(snTransHist, isFromInterface);
                                }

                                ncrQty = ncrQty.subtract(lineD.getLineQty());
                                accQty = accQty.add(lineD.getLineQty());
                            }
                            break;
                        case "D": //Destroyed
                            break;
                        case "M": //NCR - Do nothing because we want ncrQty to not change
                            break;
                        case "P": //Prevent - Not possible to close a nc with prevented qty
                            break;
                        case "R": //RTV
                            break;
                        case "S": //Scrap
                            if(serialList != null && serialList.size() > 0) {
                                for (NcSerialMaster serialRec : serialList) {
                                    //check for other open NC's
                                    List<Nonconform> openNcList = nonconformanceDAO.getRemainingOpenNcPerSerial(ncRec.getNcsn(), serialRec.getSn(), ncRec.getBusinessUnit());
                                    if(openNcList == null || openNcList.size() == 0) {
                                        if (noSnTransCurrLinks ||
                                            (closureLetterSerialsMap.containsKey(tempLineKey) &&
                                             closureLetterSerialsMap.get(tempLineKey).contains(serialRec.getSn()))) {
                                            ncrQty = ncrQty.subtract(BigDecimal.ONE);
                                            scrapQty = scrapQty.add(BigDecimal.ONE);
                                        }
                                    }
                                }
                            } else {
                                ncrQty = ncrQty.subtract(lineD.getLineQty());
                                scrapQty = scrapQty.add(lineD.getLineQty());
                            }
                            break;
                        case "T": //Temporary
                            break;
                        default:
                            break;
                    }
                }
            }
        }

        // update w/o using method that accepts separated serial counts
        String woUpdateOperationCode;
        long woUpdateStepOrder;
        long woUpdateStepOrderSub;
        if (snTransCurrList != null && !snTransCurrList.isEmpty()) {
            woUpdateOperationCode = snTransCurrList.get(0).getLastOperation();
            woUpdateStepOrder     = snTransCurrList.get(0).getStepOrder();
            woUpdateStepOrderSub  = snTransCurrList.get(0).getStepOrderSub();
        } else {
            // Fall back to the NC's own operation/step when no SnTransCurr rows are linked to this NC.
            woUpdateOperationCode = ncRec.getOperationCode();
            woUpdateStepOrder     = ncRec.getStepOrder()    != null ? ncRec.getStepOrder()    : 0L;
            woUpdateStepOrderSub  = ncRec.getStepOrderSub() != null ? ncRec.getStepOrderSub() : 0L;
        }
        woCloseUtilService.updateWOAndWOOperationStepRecordsWithSeparatedCounts(ncRec.getWorkOrder(), ncRec.getBusinessUnit(),
                "", woUpdateOperationCode, woUpdateStepOrder,
                woUpdateStepOrderSub, true, accQty, scrapQty, ncrQty, utilService.getCurrentLoginId(),
                dateUtils.getCurrentUTCDate(), isFromInterface, false, ncRec.getNcsn(), newlyAddedSerials.size());

        return response;
    }

    private void updateGWorkOrderOperationsStepsForVoidedNc(Nonconform ncRec) throws Exception {
        if (ncRec.getWorkOrder() != null) {
            GWorkOrders gWorkOrders = workOrderDAO.getGWorkOrder(ncRec.getWorkOrder(), ncRec.getBusinessUnit());
            if (gWorkOrders != null) {
                GWorkOrderOperationSteps gWorkOrderOperationSteps = workOrderDAO.getGWorkOrderOperationStep(ncRec.getWorkOrder(), ncRec.getOperationCode(), (ncRec.getStepOrder() != null) ? (Long.toString(ncRec.getStepOrder())) : "0", (ncRec.getStepOrderSub() != null) ? (Long.toString(ncRec.getStepOrderSub())) : "0", ncRec.getBusinessUnit(), "");
                if (gWorkOrderOperationSteps != null) {
                    if ("T".equals(ncRec.getNcSerials())) {
                        Long ncrQtyToDelete = 0L;
                        List<NcSerialMaster> serialMaster = nonconformanceDAO.getNcSerialMasters(ncRec.getNcsn(), ncRec.getBusinessUnit());
                        List<String> serials = serialMaster.stream().map(serialR -> serialR.getSn()).collect(Collectors.toList());
                        Long serialWithOpenNc = this.getSerialWithOpenNc(serials, ncRec);
                        Long serialWithoutOpenNc = serials.size() - serialWithOpenNc;
                        ncrQtyToDelete = ncrQtyToDelete + serialWithoutOpenNc;

                        if (ncrQtyToDelete > 0) {
                            gWorkOrderOperationSteps.setQtyNcr(gWorkOrderOperationSteps.getQtyNcr().subtract(BigDecimal.valueOf(ncrQtyToDelete)));
                            workOrderDAO.saveGWorkOrderOperationSteps(gWorkOrderOperationSteps, false);
                        }
                    } else {
                        BigDecimal operationStepsNcrQty = gWorkOrderOperationSteps.getQtyNcr() != null ? gWorkOrderOperationSteps.getQtyNcr() : BigDecimal.ZERO;
                        BigDecimal qtyRemaining = BigDecimal.ZERO;
                        BigDecimal qtyToSubstract = BigDecimal.ZERO;
                        List<Nonconform> ncList = nonconformanceListDAO.getNonconformList(gWorkOrderOperationSteps.getBusinessUnit(), gWorkOrderOperationSteps.getWorkOrder(), gWorkOrderOperationSteps.getOperationCode(), gWorkOrderOperationSteps.getStepOrder(), gWorkOrderOperationSteps.getStepOrderSub());
                        long totalNcQtyCount = 0L;
                        BigDecimal qtyNcr = ncRec.getNcQtyNc();
                        for (Nonconform nc : ncList) {
                            if (!"VD".equals(nc.getNcStatus())) {
                                totalNcQtyCount = totalNcQtyCount + nc.getNcQtyNc().longValue();
                            }
                        }
                        qtyRemaining = (BigDecimal.valueOf(totalNcQtyCount)).subtract(qtyNcr);

                        if (qtyRemaining.compareTo(operationStepsNcrQty) == 0 || qtyRemaining.compareTo(operationStepsNcrQty) < 0) {
                            qtyToSubstract = operationStepsNcrQty.subtract(qtyRemaining);
                            gWorkOrderOperationSteps.setQtyNcr(gWorkOrderOperationSteps.getQtyNcr().subtract(qtyToSubstract));
                            workOrderDAO.saveGWorkOrderOperationSteps(gWorkOrderOperationSteps, false);
                        }
                    }
                }
            }
        }
    }

    private void performVoidRitualsForLinkedRecords(Nonconform ncRec, Session session) throws Exception{
        if(!isNullorEmpty(ncRec.getModLinkFrom())) {
            switch (ncRec.getModLinkFrom()) {
                case "SN":
                    doSnModLinkVoid(ncRec, session);
                    break;
                case "IP":
                    //Find all IP_RESULT record where NC exist and clear them
                    List<IpResult> ipResults = inspectionDAO.getIpResultPerNcsn(session, ncRec.getNcsn(), ncRec.getBusinessUnit());
                    for(IpResult result : ipResults) {
                        result.setChildNcsn(null);
                        result.setRevision(result.getRevision() + 1l);
                        inspectionDAO.saveIpResult(session, result);
                    }
                    //inspectionDAO.clearNcsnInIpResult(session, ncRec.getNcsn(), ncRec.getBusinessUnit());
                    //Find all IP_TRANSACT record where NC exist and clear them
                    inspectionDAO.clearNcsnInIpTransact(session, ncRec.getNcsn(), ncRec.getBusinessUnit());
                    // update ncrQty in G_WORK_ORDER_OPERATION_STEPS
                    updateGWorkOrderOperationsStepsForVoidedNc(ncRec);

                    break;
                case "RI":
                    //Find all Ri_TRANSACT record where NC exist and clear them
                    receivingDAO.clearNcsnInRiTransact(session, ncRec.getNcsn(), ncRec.getBusinessUnit());
                    //Find all RI_RESULT where CHILD_NCSN = Voided NC and clean them
                    //receivingDAO.clearNcsnInRiResult(session, ncRec.getNcsn(), ncRec.getBusinessUnit());
                    List<RiResult> riResults = receivingDAO.getRiResultPerNcsn(session, ncRec.getNcsn(), ncRec.getBusinessUnit());
                    for(RiResult result : riResults) {
                        result.setChildNcsn(null);
                        riResultDAO.saveRiResult(session, result);
                    }
                    break;
                case "DM":
                    //Clear DM Document
                    List<DmDocument> documentList = dmDocumentDAO.getDmDocumentPerNcsnList(session, ncRec.getNcsn(), ncRec.getBusinessUnit());
                    for(DmDocument doc : documentList) {
                        doc.setNcsn(null);
                        doc.setRevision(doc.getRevision() + 1l);
                        dmDocumentDAO.saveDmDocument(doc, session);
                    }
                    //Clear DM Release
                    dmDocumentDAO.clearNcsnDmRelease(session, ncRec.getNcsn(), ncRec.getBusinessUnit());
                    break;
                case "CH":
                    List<ChSerialEvaluation> serialEvalList = complaintHandlingDAO.getChSerialEvaluationPerNcsn(session, ncRec.getNcsn(), ncRec.getBusinessUnit());
                    for(ChSerialEvaluation serialEval : serialEvalList) {
                        serialEval.setNcsn(null);
                        complaintHandlingDAO.saveOrUpdate(session, serialEval);
                    }
                    List<ChEvaluation> chEvalList = complaintHandlingDAO.getChEvaluationsPerNcsn(session, ncRec.getNcsn(), ncRec.getBusinessUnit());
                    for(ChEvaluation eval : chEvalList) {
                        //get std record
                        ChEvaluationStd evalStd = complaintHandlingDAO.getChEvaluationStd(session, eval.getChsn(), eval.getChLetter(), eval.getBusinessUnit());
                        if(!isNull(evalStd)) {
                            long rev = eval.getRevision() + 1l;
                            eval.setRevision(rev);
                            eval.setNcsn(null);
                            evalStd.setRevision(rev);
                            complaintHandlingDAO.updateChEvaluation(eval, evalStd, null);
                        }
                    }
                    break;
                case "GT":
                    List<GtPreventMaintenance> gtPreventMaintenances = gtPreventMaintenanceDAO.getGtPreventMaintenancePerNcsn(session, ncRec.getNcsn(), ncRec.getBusinessUnit());
                    for(GtPreventMaintenance prevent : gtPreventMaintenances) {
                        prevent.setNcsn(null);
                        gtPreventMaintenanceDAO.saveOrUpdateGtPreventMaint(prevent, false);
                    }
                    // currently do not have history for cal record ticket is TWJ-4495. This is currently a gap.
                    List<GtCalRecord> calRecords = gtCalRecordDAO.getGtCalRecordListPerNcsn(session, ncRec.getNcsn(), ncRec.getBusinessUnit());
                    for(GtCalRecord cal : calRecords) {
                        cal.setNcsn(null);
                        gtCalRecordDAO.saveUpdateGtCalRecord(cal);
                    }
                    break;
                case "NC":
                    List<NclineD> nclineDList = nonconformanceLineDAO.getNclineDPerChildNcsn(session, ncRec.getNcsn(), ncRec.getBusinessUnit());
                    for(NclineD ncline : nclineDList) {
                        ncline.setChildDocNcsn(null);
                        nonconformanceDAO.writeNcLineD(ncline);
                    }
                    break;
                case "SFE":
                    // update ncrQty in G_WORK_ORDER_OPERATION_STEPS:
                    updateGWorkOrderOperationsStepsForVoidedNc(ncRec);
                    break;
                default:
                    //dont care to go hear
                    break;
            }
        }
    }

    private void doSnModLinkVoid(Nonconform ncRec, Session session) throws Exception {
        BigDecimal ncrQty = BigDecimal.ZERO;
        BigDecimal accQty = BigDecimal.ZERO;
        BigDecimal scrapQty = BigDecimal.ZERO;
        //need to update per disposition code
        List<NclineCls> ncClsList = nonconformanceLineDAO.getOrderedNCLineClosures(ncRec.getNcsn(), ncRec.getBusinessUnit());
        List<String> buList = businessUnitService.getBusinessUnitList(ncRec.getBusinessUnit());
        for(NclineCls tempLine : ncClsList) {
            if(!isNull(tempLine.getPhysicalQty()) && tempLine.getPhysicalQty().compareTo(BigDecimal.ZERO) > 0) {
                NcLineDataDTO lineD = nonconformanceLineDAO.getOrderedNCLineDispByLineLetter(ncRec.getNcsn(), tempLine.getNcLetter(), tempLine.getLineNumber(), tempLine.getBusinessUnit(), buList);
                if(lineD != null){
                    List<NcSerialMaster> serialList = nonconformanceDAO.getNcSerialMasterFromCls(lineD.getNcsn(),lineD.getNcLetter(), lineD.getLineNumber(), ncRec.getBusinessUnit());
                    switch( lineD.getMrpDisCode() ) {
                        case "A": //Accept
                            if(serialList != null && serialList.size() > 0) {
                                for (NcSerialMaster serialRec : serialList) {
                                    //check for other open NC's
                                    List<Nonconform> openNcList = nonconformanceDAO.getRemainingOpenNcPerSerial(ncRec.getNcsn(), serialRec.getSn(), ncRec.getBusinessUnit());
                                    if(openNcList == null || openNcList.size() == 0) {
                                        ncrQty = ncrQty.add(BigDecimal.ONE);
                                        accQty = accQty.subtract(BigDecimal.ONE);
                                    }
                                }
                            } else {
                                ncrQty = ncrQty.add(lineD.getLineQty());
                                accQty = accQty.subtract(lineD.getLineQty());
                            }
                            break;
                        case "D": //Destroyed
                            break;
                        case "M": //NCR - Do nothing because we want ncrQty to not change
                            break;
                        case "P": //Prevent - Not possible to close a nc with prevented qty
                            break;
                        case "R": //RTV
                            break;
                        case "S": //Scrap
                            if(serialList != null && serialList.size() > 0) {
                                for (NcSerialMaster serialRec : serialList) {
                                    //check for other open NC's
                                    List<Nonconform> openNcList = nonconformanceDAO.getRemainingOpenNcPerSerial(ncRec.getNcsn(), serialRec.getSn(), ncRec.getBusinessUnit());
                                    if(openNcList == null || openNcList.size() == 0) {
                                        ncrQty = ncrQty.add(BigDecimal.ONE);
                                        scrapQty = scrapQty.subtract(BigDecimal.ONE);
                                    }
                                }
                            } else {
                                ncrQty = ncrQty.add(lineD.getLineQty());
                                scrapQty = scrapQty.subtract(lineD.getLineQty());
                            }
                            break;
                        case "T": //Temporary
                            break;
                        default:
                            break;
                    }
                }
            }
        }

        // update w/o
        woCloseUtilService.updateWOAndWOOperationStepRecords(ncRec.getWorkOrder(), ncRec.getBusinessUnit(), "", ncRec.getOperationCode(),
                ncRec.getStepOrder().intValue(), ncRec.getStepOrderSub().intValue(), true, accQty, scrapQty, ncrQty, userInfo.getLoginId(), dateUtils.getCurrentUTCDate(), false, true );

        /**
         * Clear the NC information the SNTrans Curr and SN Trans Hist records.
         * Since SN Trans Hist records rev would be bumped up during the update, update the relevant
         * SN Spec Inst Rel records as well.
         */
        List<SnTransCurr> snTransCurrList = snProcDAO.getSNTransCurrRecordsForNC(ncRec.getWorkOrder(), ncRec.getBusinessUnit(), ncRec.getNcsn());
        for(SnTransCurr snTransCurrToUpdate : snTransCurrList) {
            snTransCurrToUpdate.setNcsn(0L);
            snTransCurrToUpdate.setNcnumber(null);
            snTransCurrToUpdate.setNcLetter(null);
            snProcDAO.saveSnTransCurr(snTransCurrToUpdate, session, userInfo.getLoginId());
        }
        List<SnTransHist> snTransHistList = snProcDAO.getSNTransHistRecordsForNC(ncRec.getWorkOrder(), ncRec.getOperationCode(), ncRec.getStepOrder(), ncRec.getStepOrderSub(), ncRec.getBusinessUnit(), ncRec.getNcsn());
        for(SnTransHist snTransHistToUpdate : snTransHistList) {
            snTransHistToUpdate.setNcsn(0L);
            snTransHistToUpdate.setNcnumber(null);
            snTransHistToUpdate.setNcLetter(null);
            snTransHistToUpdate.setWhoModified(userInfo.getLoginId());
            List<SnTransSpecInstRel> snTransSpecInstRelList = snProcDAO.getSnTransSpecInstRelForSnTransHist(snTransHistToUpdate);
            snProcDAO.updateSnTransHist(snTransHistToUpdate, session, userInfo.getLoginId());
            snProcDAO.updateSnTransSpecInstRelRevisions(snTransSpecInstRelList, snTransHistToUpdate.getRevision(), session);
        }
    }

    public NcWorkflowHoldStatusResponseDTO checkSerialsForNcHoldStatusWorkflow(NcWorkflowHoldStatusRequestDTO request) {
        NcWorkflowHoldStatusResponseDTO response = new NcWorkflowHoldStatusResponseDTO();

        List<String> businessUnitList = businessUnitService.getChildParentBusinessUnitList(request.getBusinessUnit());
        long stepSn = 0;
        if (hasStepInfo(request.getWorkOrder(), request.getOperationCode(), request.getStepOrder(), request.getStepOrderSub())) {
            stepSn = shopFloorDAO.getMinStepSn(request.getWorkOrder(), request.getOperationCode(),
                request.getStepOrder(), request.getStepOrderSub(), request.getBusinessUnit());
        }

        if ("SFE".equals(request.getModuleType())) {

            GWorkOrderOperationSteps workOrderOpStep = shopFloorDAO.getOperationSteps(stepSn, request.getBusinessUnit());
            if(request.getSerialList() == null || request.getSerialList().isEmpty()
                    || isNull(workOrderOpStep) || "C".equals(workOrderOpStep.getOperationStatus())) {
                return response;
            }
        }

        List<GSerialAssign> allSerials = gSerialAssignDAO.getSerialNumbersByStep(stepSn, request.getBusinessUnit());
        List<String> allSerialsStrings = allSerials.stream().map(x -> x.getSerialnum()).collect(Collectors.toList());

        //TCS-2001 Need to check serial number uniqueness on part number when checking for hold serials.
        String partNumber = null;
        GItemMaster itemMaster = itemDAO.getItemMasterWithMatchingWorkOrder(request.getWorkOrder(), businessUnitList);
        if(itemMaster != null && "P".equals(itemMaster.getSerialNumberUniqueness())){
            partNumber = itemMaster.getPartNumber();
        }

        List<NcWorkflowHoldSerialsDTO> serialList = nonconformanceDAO.getNcWorkFlowHoldSerials(request.getOperationCode(), request.getStepOrder(),
                request.getStepOrderSub(), allSerialsStrings, Arrays.asList("VD", "CLS"), businessUnitList, request.getModuleType(), partNumber);

        if (serialList.isEmpty()) {
            return response;
        }

        boolean showWarning = serialList.stream().map(x -> x.getSerialNumber()).anyMatch(x -> request.getSerialList().contains(x));
        if (showWarning == false) {
            return response;
        }

        List<NcWorkflowHoldSerialsDTO> filteredSerialList = getFilteredSerialList(request, serialList);

        for (String serial : allSerialsStrings) {
            NcWorkflowHoldSerialsDTO dto = filteredSerialList.stream().filter(x -> x.getSerialNumber().equals(serial)).findFirst().orElse(null);
            if (isNull(dto)) {
                dto = new NcWorkflowHoldSerialsDTO();
                dto.setSerialNumber(serial);
                filteredSerialList.add(dto);
            }
        }

        response.setSerialList(filteredSerialList);
        return response;
    }

    public NcWorkflowHoldStatusResponseDTO checkSerialsForNcHoldStatus (NcWorkflowHoldStatusRequestDTO request) {
        NcWorkflowHoldStatusResponseDTO response = new NcWorkflowHoldStatusResponseDTO();
        List<NcWorkflowHoldSerialsDTO> serialList = nonconformanceDAO.getNcWorkFlowHoldSerials(request.getNcsnList(), request.getBusinessUnit());
        List<NcWorkflowHoldSerialsDTO> filteredSerialList = getFilteredSerialList(request, serialList);
        response.setSerialList(filteredSerialList);
        return response;
    }

    private List<NcWorkflowHoldSerialsDTO> getFilteredSerialList(NcWorkflowHoldStatusRequestDTO request, List<NcWorkflowHoldSerialsDTO> serialList) {
        List<NcWorkflowHoldSerialsDTO> filteredSerialList = new ArrayList<>();

        for (NcWorkflowHoldSerialsDTO serial : serialList) {
            if (!isNull(request.getStepOrder()) && !isNull(request.getStepOrderSub())) {
                int stepCmp;
                int reworkStepCmp;
                int stepSubCmp;
                int reworkStepSubCmp;
                if (Arrays.asList("WCA", "WCL").contains(serial.getNcStatus())) {
                    reworkStepCmp = request.getStepOrder().compareTo(serial.getReworkStepOrder());
                    reworkStepSubCmp = request.getStepOrderSub().compareTo(serial.getReworkStepOrderSub());
                    stepCmp = request.getStepOrder().compareTo(serial.getHoldStepOrder());
                    stepSubCmp = request.getStepOrderSub().compareTo(serial.getHoldStepOrderSub());
                    if (((reworkStepCmp == 1 && serial.getReworkStepOrder() > 0)
                            || (reworkStepCmp == 0 && reworkStepSubCmp >= 0 && serial.getReworkStepOrderSub() > 0)) ||
                            ("WCA".equals(serial.getNcStatus()) && ((stepCmp == 1 && serial.getHoldStepOrder() > 0)
                            || (stepCmp == 0 && stepSubCmp >= 0 && serial.getHoldStepOrderSub() > 0)))) {
                        serial.setHold(true);
                        serial.setReworkFailed(true);
                    }
                } else {
                    stepCmp = request.getStepOrder().compareTo(serial.getHoldStepOrder());
                    stepSubCmp = request.getStepOrderSub().compareTo(serial.getHoldStepOrderSub());
                    if ((stepCmp == 1 && serial.getHoldStepOrder() > 0)
                            || (stepCmp == 0 && stepSubCmp >= 0 && serial.getHoldStepOrderSub() > 0)) {
                        serial.setHold(true);
                        serial.setHoldFailed(true);
                    }
                }
            }
            filteredSerialList.add(serial);
        }
        return filteredSerialList;
    }

    public NcActionHistoryResponseDTO updateActionHistory(NcActionHistoryRequestDTO request) {
        NcActionHistoryResponseDTO response = new NcActionHistoryResponseDTO();
        NcAging ncAging = request.getNcAging();
        ncAging.setAgingMtsn(memosDAO.updateMemo(
                "NC",
                request.getActionHistoryComments(),
                request.getBusinessUnit(),
                ncAging.getAgingMtsn()));

        nonconformanceDAO.saveOrUpdate(ncAging);
        response.setNcAging(ncAging);
        return response;
    }

    public void saveNclineDFromNcline(Ncline ncline, List<NclineD> nclineDList) throws SQLException, InvocationTargetException, IllegalAccessException {
        NcLetterRequestDTO req = new NcLetterRequestDTO();
        req.setNcsn(ncline.getNcsn());
        req.setBusinessUnit(ncline.getBusinessUnit());
        req.setNcLetter(ncline.getNcLetter());
        if (checkModifyNclineC(req).isModifiable()) {
            NclineD nclineD = new NclineD();
            insertIntoNclineDFromNcline(nclineD, ncline);
            NclineC nclineC = nonconformanceDAO.getNclineCaCo(ncline.getNcsn(), ncline.getBusinessUnit(), ncline.getNcLetter());
            if (nclineC != null && !isNullorEmpty(nclineC.getCaCode())) {
                nclineD.setCauseCode(nclineC.getCaCode());
            }
            nonconformanceDAO.saveNcLineD(nclineD);
            nclineDList.add(nclineD);
        }
    }

    private boolean isEqualLineQtyOfNclineAndNclineD(NclineD nclineD, BigDecimal lineQtyOfNcline) {
        return nclineD.getLineQty().equals(lineQtyOfNcline);
    }

    public PhysicalQtyAndPhysicalQtyLeftDTO getPhysicalQuantityForNclineCls(BigDecimal physicalQtyLeft, NclineD nclineD,
                                                                            int numberOfNclineD, boolean isNonSerializedNc, boolean insertNcSerialCls) {
        BigDecimal physicalQty;
        if(isNonSerializedNc && numberOfNclineD > 1 && !insertNcSerialCls) {
            physicalQty = BigDecimal.ZERO;  //Then set physical qty to ZERO, then let user to enter the value
        } else {
            if(nclineD.getLineQty().compareTo(physicalQtyLeft) < 0) {
                physicalQty = nclineD.getLineQty();
                physicalQtyLeft = physicalQtyLeft.subtract(nclineD.getLineQty());
            } else {
                physicalQty = physicalQtyLeft;
                physicalQtyLeft = BigDecimal.ZERO;
            }
        }
        return new PhysicalQtyAndPhysicalQtyLeftDTO(physicalQty, physicalQtyLeft);
    }
    private void checkAutoFillPreDisposition(Ncline ncline, NcTypeExtDTO ncType, Nonconform ncRecord, String loginId) throws Exception{
        List<NcTypeTaskPlanTemplate> ncTaskPlanTemplateList = nonconformanceTaskDAO.getTaskPlanTemplate(ncRecord.getNcType(), ncline.getDisposition(), ncRecord.getBusinessUnit());
        if(ncTaskPlanTemplateList.size() == 1 ){
            //if Single task plan template auto assign
            List<String> letterList = new ArrayList<>();
            long[] lineNumbers = new long[2];
            if("T".equals(ncType.getConsolidateTaskPlan())){
                // leave them both blank
            } else if ("T".equals(ncType.getApplyTaskPlanToEntireNc())) {
                letterList.add(ncline.getNcLetter());
                letterList.add("A");
                lineNumbers[0] = 1L;
            } else {
                letterList.add(ncline.getNcLetter());
                lineNumbers[0] = 1L;
            }
            int sequenceNumber = 1;
            //create task plan list to save
            List<NcTaskPlanDTO> ncTaskPlans = new ArrayList<>();
            List<NcTaskPlan> ncTaskPlansFromDb = nonconformanceTaskDAO.getNcTaskPlansFromDb(ncRecord.getBusinessUnit(), ncRecord.getNcsn(), letterList, lineNumbers);
            if(ncTaskPlansFromDb.size() == 0){
                // no task plan currently exists add task plan
                NcTaskPlanUpdateDTO taskRequest = new NcTaskPlanUpdateDTO(ncRecord.getBusinessUnit(), ncRecord.getNcsn(), loginId, letterList, lineNumbers);
                List<NcTaskPlanTemplateUpper> ncTaskPlanTemplateUpperList = nonconformanceTaskDAO.getTaskPlanTemplateUpper(ncTaskPlanTemplateList.get(0).getTemplateName(),ncTaskPlanTemplateList.get(0).getBusinessUnit());
                if(ncTaskPlanTemplateUpperList.size() > 0){
                    List<NcTaskPlanTemplateLower> taskPlanLowerList = nonconformanceTaskDAO.getTaskPlanTemplateLower(ncTaskPlanTemplateUpperList.get(0).getTemplateUlsn(),ncTaskPlanTemplateUpperList.get(0).getBusinessUnit());
                    for(NcTaskPlanTemplateLower temp : taskPlanLowerList){

                        MemoResponseDTO taskPlanText =  memoService.getMemoText(new MemoRequestDTO("NC", "A", temp.getTaskPlanMtsn(), ncline.getBusinessUnit()), ncline.getBusinessUnit());

                        NcTaskPlanDTO task = new NcTaskPlanDTO(0, taskPlanText.getMemoHtml(), temp.getTaskPlanType(), 0L,
                                0L, ncRecord.getNcsn(), ncline.getNcLetter(), 1L, ncline.getBusinessUnit(), temp.getTaskCode(),
                                temp.getTaskDesc(), temp.getTaskPlanMtsn(), temp.getAttachGrpTaskPlan(), isNullorEmpty(taskPlanText.getMemoHtml()) ? "F" : "T" , "F",
                                "F", 1L, loginId, 1L, 0L, 0L,
                                (long) sequenceNumber, 0L, 0L, "F", temp.getSkillLevel(), temp.getAssignTo());
                        ncTaskPlans.add(task);
                        sequenceNumber++;
                    }
                    if(ncTaskPlans.size() > 0){
                        //save task plan using ncTask plan service
                        taskRequest.setNcTaskPlans(ncTaskPlans);
                        nonconformanceTaskService.insertOrUpdateNcTaskPlan(taskRequest);
                    }

                }

            }
        }
    }

    private boolean hasStepInfo(String workOrder, String operationCode, Long stepOrder, Long stepOrderSub) {
        return !isNullorEmpty(workOrder) && !isNullorEmpty(operationCode) && !isNull(stepOrder) && !isNull(stepOrderSub);
    }

    public BaseDTO validateDispPn(NcProcessToNextStatusRequestDTO req, Nonconform nonconform, String dispPnValidate) {
        BaseDTO response = new BaseDTO();
        if ("NEW".equals(nonconform.getNcStatus()) || "SPR".equals(nonconform.getNcStatus()) ||
                "WPD".equals(nonconform.getNcStatus()) || "WD".equals(nonconform.getNcStatus())) {
            ValidationType validation = ValidationType.fromString(dispPnValidate);
            if ("WD".equals(nonconform.getNcStatus())) {
                // At Disposition stage, validate dispPn from NCLINE_D (disposition records)
                List<NclineD> ncLinesD = nonconformanceDAO.getNclinesD(nonconform.getNcsn(), nonconform.getBusinessUnit());
                for (NclineD lineD : ncLinesD) {
                    ResultAndMessage resultPair = validationService.validatePart(lineD.getDispPn(), nonconform.getBusinessUnit(), validation);
                    if (addThisFailure(resultPair, validation, req.getUserAcceptedAllWarnings())) {
                        if (dispPnValidate.equals("L")) {
                            response.setMessage("SUBASSY_COMPONENT_PART_NUMBER_WARN");
                            response.setMessageType(EnumTypes.MESSAGE_TYPE.WARNING);
                        } else {
                            response.setMessage("SUBASSY_COMPONENT_PART_NUMBER_INVALID");
                        }
                        break;
                    }
                }
            } else {
                // At Create/Pre-Disposition/Supervisor stage, validate dispPn from NCLINE (discrepancy records)
                List<Ncline> ncLines = nonconformanceLineDAO.getOrderedNCLineDiscrepancy(nonconform.getNcsn(), nonconform.getBusinessUnit());
                for (Ncline line : ncLines) {
                    ResultAndMessage resultPair = validationService.validatePart(line.getDispPn(), nonconform.getBusinessUnit(), validation);
                    if (addThisFailure(resultPair, validation, req.getUserAcceptedAllWarnings())) {
                        if (dispPnValidate.equals("L")) {
                            response.setMessage("SUBASSY_COMPONENT_PART_NUMBER_WARN");
                            response.setMessageType(EnumTypes.MESSAGE_TYPE.WARNING);
                        } else {
                            response.setMessage("SUBASSY_COMPONENT_PART_NUMBER_INVALID");
                        }
                        break;
                    }
                }
            }
        }
        return response;
    }

    public boolean checkPopupDataNeeded(NcTypeHistDTO ncTypeObj, NonconformanceStatus originalStatus, long moduleSn, String businessUnit,
                                        int ncLineCnt) {
        boolean popUpDataNeededToCheck = false;
        switch (originalStatus) {
            case NEW:
                popUpDataNeededToCheck = "T".equals(ncTypeObj.getFrcCmpltPrePop()) ? true : false;
                break;
            case WCA:
                popUpDataNeededToCheck = "T".equals(ncTypeObj.getFrcCmpltCaPop()) ? true : false;
                break;
            case WD:
                popUpDataNeededToCheck = "T".equals(ncTypeObj.getFrcCmpltDisPop()) ? true : false;
                break;
            case WCL:
                popUpDataNeededToCheck = "T".equals(ncTypeObj.getFrcCmpltClsPop()) ? true : false;
                break;
        }
        if (popUpDataNeededToCheck) {
            return !checkAllDataPopulatedForPopup(moduleSn, businessUnit, ncLineCnt);
        } else {
            return false;
        }
    }

    public boolean checkAllDataPopulatedForPopup(long moduleSn, String businessUnit, int ncLineCnt) {
        List<NC5WhyPopup> popUpData = codeMaintenanceUtilDAO.get5WhyPopupData(moduleSn, NC5WhyPopup.class, businessUnit, "ncsn");
        List<Long> allMtsns = popUpData.
                stream().map(rec -> rec.getWhy1Mtsn()).collect(Collectors.toList());
        allMtsns.addAll(popUpData.
                stream().map(rec -> rec.getWhy2Mtsn()).collect(Collectors.toList()));
        allMtsns.addAll(popUpData.
                stream().map(rec -> rec.getWhy3Mtsn()).collect(Collectors.toList()));
        allMtsns.addAll(popUpData.
                stream().map(rec -> rec.getWhy4Mtsn()).collect(Collectors.toList()));
        allMtsns.addAll(popUpData.
                stream().map(rec -> rec.getWhy5Mtsn()).collect(Collectors.toList()));
        if (allMtsns.size() < ncLineCnt * 5) {
            return false;
        }
        return !codeMaintenanceUtilService.checkAnyMemoNullOrEmpty(allMtsns, businessUnit, "NC");
    }

    public TipPopupRequestResponseDTO getNcCaPopupData(TipPopupRequestDTO request) {
        List<NcCaPopup> ncCaPopupList = codeMaintenanceUtilDAO.getTipPopupData(NcCaPopup.class,
                tipPopupMapUtilService.getCommonNcPopupDataFetchMap(request),
                "ncsn", request.getModuleSn());
        TipPopupRequestResponseDTO response = new TipPopupRequestResponseDTO();
        if (ListUtils.isListNullOrEmpty(ncCaPopupList) && !request.isFromReport()) {
            NcCaPopup ncCaPopup = new NcCaPopup();
            ncCaPopup.setNcLetter(request.getLetter());
            ncCaPopup.setBusinessUnit(request.getBusinessUnit());
            ncCaPopup.setRStatus("A");
            ncCaPopup.setNcsn(request.getModuleSn());
            ncCaPopup.setCaReq("F");
            ncCaPopupList.add(ncCaPopup);
        } else if (ListUtils.isListNullOrEmpty(ncCaPopupList)) {
            NcCaPopup ncCaPopup = new NcCaPopup();
            ncCaPopup.setNcLetter(request.getLetter());
            ncCaPopupList.add(ncCaPopup);
        }
        response.setNcCaPopupList(ncCaPopupList);
        return response;
    }

    public BaseDTO saveNcCaPopupData(TipPopupRequestResponseDTO request) {
        codeMaintenanceUtilDAO.saveOrUpdateObjects(request.getNcCaPopupList());
        return new BaseDTO();
    }

    public TipPopupRequestResponseDTO getNcPopupData(TipPopupRequestDTO request) {
        List<NcPopup> ncPopupList = codeMaintenanceUtilDAO.getTipPopupData(NcPopup.class,
                tipPopupMapUtilService.getCommonNcPopupDataFetchMap(request),
                "ncsn", request.getModuleSn());
        TipPopupRequestResponseDTO response = new TipPopupRequestResponseDTO();
        String history = null;
        if (!ListUtils.isListNullOrEmpty(ncPopupList)) {
            for (NcPopup ncPopup : ncPopupList) {
                if (isNullorEmpty(ncPopup.getHistory())) {
                    if (isNullorEmpty(history)) {
                        history = calculateNcPopupHistory(request.getModuleSn(), request.getBusinessUnit());
                    }
                    ncPopup.setHistory(history);
                }
            }
        } else {
            NcPopup ncPopup = new NcPopup();
            ncPopup.setNcLetter(request.getLetter());
            ncPopup.setBusinessUnit(request.getBusinessUnit());
            ncPopup.setRStatus("A");
            ncPopup.setNcsn(request.getModuleSn());

            if (!request.isFromReport()) {
                ncPopup.setUnitNmbr("F");
                ncPopup.setSerialNmbr("F");
                ncPopup.setCostPlus("F");
                ncPopup.setExpire("F");
                ncPopup.setInspComp("F");
                ncPopup.setHistory(calculateNcPopupHistory(request.getModuleSn(), request.getBusinessUnit()));
                ncPopupList.add(ncPopup);
            } else if (request.isFromReport()) {
                ncPopupList.add(new NcPopup());
            }
        }

        response.setNcPopupList(ncPopupList);
        return response;
    }

    private NcGenericPop5ReportDTO createNcGenericPop5ReportDTO(NcGenericPop5 ncGenericPop5) {
        NcGenericPop5ReportDTO ncGenericPop5ReportDTO = new NcGenericPop5ReportDTO();
        String[] dllProperties = {"faultCorrected", "activity", "temperature", "testType"};
        String[] ignoreProperties = (String[])ArrayUtils.addAll(getNullPropertyNames(ncGenericPop5), dllProperties);
        BeanUtils.copyProperties(ncGenericPop5, ncGenericPop5ReportDTO);

        GDllCodes activityCode = gDllCodesDao.getGDllCodesByCodeId(userInfo.getBusinessUnit(),
                    EnumTypes.G_DLL_CODE_TYPE_SN.NC_CLOSURE_POPUP_4_ACTIVITY_CODE.getValue(), ncGenericPop5ReportDTO.getActivity());
        GDllCodes faultCorrectedCode = gDllCodesDao.getGDllCodesByCodeId(userInfo.getBusinessUnit(),
                EnumTypes.G_DLL_CODE_TYPE_SN.NC_CLOSURE_POPUP_4_FAULT_CORRECTED_CODE.getValue(), ncGenericPop5ReportDTO.getFaultCorrected());
        GDllCodes temperatureCode = gDllCodesDao.getGDllCodesByCodeId(userInfo.getBusinessUnit(),
                EnumTypes.G_DLL_CODE_TYPE_SN.NC_CLOSURE_POPUP_4_TEMPERATURE_CODE.getValue(), ncGenericPop5ReportDTO.getTemperature());
        GDllCodes testTypecode = gDllCodesDao.getGDllCodesByCodeId(userInfo.getBusinessUnit(),
                EnumTypes.G_DLL_CODE_TYPE_SN.NC_CLOSURE_POPUP_4_TEST_TYPE_CODE.getValue(), ncGenericPop5ReportDTO.getTestType());

        if(!isNull(activityCode) && !isNullorEmpty(activityCode.getCodeId())) {
            ncGenericPop5ReportDTO.setActivity(StringUtils.concatenate(activityCode.getCodeId(), " ", activityCode.getCodeDesc()));
        }
        if(!isNull(faultCorrectedCode) && !isNullorEmpty(faultCorrectedCode.getCodeId())) {
            ncGenericPop5ReportDTO.setFaultCorrected(StringUtils.concatenate(faultCorrectedCode.getCodeId(), " ", faultCorrectedCode.getCodeDesc()));
        }
        if(!isNull(temperatureCode) && !isNullorEmpty(temperatureCode.getCodeId())) {
            ncGenericPop5ReportDTO.setTemperature(StringUtils.concatenate(temperatureCode.getCodeId(), " ", temperatureCode.getCodeDesc()));
        }
        if(!isNull(testTypecode) && !isNullorEmpty(testTypecode.getCodeId())) {
            ncGenericPop5ReportDTO.setTestType(StringUtils.concatenate(testTypecode.getCodeId(), " ", testTypecode.getCodeDesc()));
        }

        return ncGenericPop5ReportDTO;
    }

    public List<NcGenericPop5ReportDTO> getNcGenericPopup5DataForReport(TipPopupRequestDTO request) {
        List<NcGenericPop5> popupList = this.getNcGenericPopup5Data((request)).getNcGenericPop5List();
        List<NcGenericPop5ReportDTO> ncGenericPop5ReportDTOList = new ArrayList<>();

        popupList.forEach(popup -> {
            ncGenericPop5ReportDTOList.add(createNcGenericPop5ReportDTO(popup));
        });

        return ncGenericPop5ReportDTOList;
    }

    public TipPopupRequestResponseDTO getNcGenericPopup5Data(TipPopupRequestDTO request) {
        List<NcGenericPop5> popupList = codeMaintenanceUtilDAO.getTipPopupData(NcGenericPop5.class,
                tipPopupMapUtilService.getCommonNcPopupDataFetchMap(request),
                "ncsn", request.getModuleSn());
        TipPopupRequestResponseDTO response = new TipPopupRequestResponseDTO();

        if (ListUtils.isListNullOrEmpty(popupList)) {
            NcGenericPop5 popup = setNcGenericPop5DefaultValues(request.isFromReport(), request.getLetter(), request.getLineNumber(), request.getBusinessUnit(), request.getModuleSn());

            if (!request.isFromReport()) {
                response.setContainsDefault(true);
            }
            popupList.add(popup);
        }

        response.setNcGenericPop5List(popupList);
        return response;
    }

    private NcGenericPop5 setNcGenericPop5DefaultValues(boolean isFromReport, String ncLetter, Long ncLine, String businessUnit, long moduleSn) {
        NcGenericPop5 popup = new NcGenericPop5();
        popup.setNcLetter(ncLetter);
        popup.setBusinessUnit(businessUnit);
        popup.setNcsn(moduleSn);
        if (ncLine != null) {
            popup.setLineNumber(ncLine);
        }

        if (!isFromReport) {
            popup.setMtlReqFlag("F");
            popup.setMtlIssueInd("F");
            populateDefaultCodesForNcClosurePop4(popup);
        }

        return popup;
    }

    private void populateDefaultCodesForNcClosurePop4(NcGenericPop5 popup) {
        List<Long> codeTypeSnList = Arrays.asList(
                EnumTypes.G_DLL_CODE_TYPE_SN.NC_CLOSURE_POPUP_4_ACTIVITY_CODE.getValue(),
                EnumTypes.G_DLL_CODE_TYPE_SN.NC_CLOSURE_POPUP_4_TEMPERATURE_CODE.getValue(),
                EnumTypes.G_DLL_CODE_TYPE_SN.NC_CLOSURE_POPUP_4_FAULT_CORRECTED_CODE.getValue(),
                EnumTypes.G_DLL_CODE_TYPE_SN.NC_CLOSURE_POPUP_4_TEST_TYPE_CODE.getValue()
        );
        List<GDllCodes> gDllCodes = gDllCodesDao.getDefaultGDllCodesByCodeTypeSn(codeTypeSnList, userInfo.getBusinessUnit());

        for(Long codeTypeSn: codeTypeSnList) {
            String dllCode = gDllCodes.stream()
                    .filter(gDllCode -> codeTypeSn.equals(gDllCode.getCodetypeSn()))
                    .map(GDllCodes::getCodeId)
                    .findAny().orElse(null);
            if(!isNullorEmpty(dllCode)) {
                if (codeTypeSn.equals(EnumTypes.G_DLL_CODE_TYPE_SN.NC_CLOSURE_POPUP_4_ACTIVITY_CODE.getValue())) {
                    popup.setActivity(dllCode);
                } else if (codeTypeSn.equals(EnumTypes.G_DLL_CODE_TYPE_SN.NC_CLOSURE_POPUP_4_TEMPERATURE_CODE.getValue())) {
                    popup.setTemperature(dllCode);
                } else if (codeTypeSn.equals(EnumTypes.G_DLL_CODE_TYPE_SN.NC_CLOSURE_POPUP_4_FAULT_CORRECTED_CODE.getValue())) {
                    popup.setFaultCorrected(dllCode);
                } else if (codeTypeSn.equals(EnumTypes.G_DLL_CODE_TYPE_SN.NC_CLOSURE_POPUP_4_TEST_TYPE_CODE.getValue())) {
                    popup.setTestType(dllCode);
                }
            }
        }
    }

    private String calculateNcPopupHistory(long moduleSn, String businessUnit) {
        Nonconform ncRecord = nonconformanceDAO.getNonconformance(moduleSn, businessUnit);
        NcTypeExtDTO ncType = ncTypeDAO.getNcTypeExtDTO(ncRecord.getNcType(), ncRecord.getNcTypeRev(), ncRecord.getBusinessUnit());
        if (ncType.getHistoryDuration() > 0L && !isNullorEmpty(ncRecord.getNcPn())) {
            return nonconformanceDAO.getNcCountCreatedBeforeDate(ncType.getHistoryDuration(), ncRecord.getNcPn(), businessUnit,
                    ncRecord.getNcsn());
        }
        return "0";
    }

    public BaseDTO saveNcPopupData(TipPopupRequestResponseDTO request) {
        codeMaintenanceUtilDAO.saveOrUpdateObjects(request.getNcPopupList());
        return new BaseDTO();
    }

    public BaseDTO saveNcGenericPop5Data(TipPopupRequestResponseDTO request) {
        codeMaintenanceUtilDAO.saveOrUpdateObjects(request.getNcGenericPop5List());
        return new BaseDTO();
    }

   public TipPopupRequestResponseDTO getNcDisPopupData(TipPopupRequestDTO request){
        List<NcDisPopup> ncDisPopupList = codeMaintenanceUtilDAO.getTipPopupData(NcDisPopup.class,
                tipPopupMapUtilService.getCommonNcPopupDataFetchMap(request),
                "ncsn", request.getModuleSn());
        TipPopupRequestResponseDTO response = new TipPopupRequestResponseDTO();
        if (ListUtils.isListNullOrEmpty(ncDisPopupList) && !request.isFromReport()) {
            NcDisPopup ncDisPopup = new NcDisPopup();
            ncDisPopup.setNcLetter(request.getLetter());
            ncDisPopup.setBusinessUnit(request.getBusinessUnit());
            ncDisPopup.setRStatus("A");
            ncDisPopup.setNcsn(request.getModuleSn());
            ncDisPopup.setWOReq("F");
            ncDisPopup.setToolOrderReq("F");
            ncDisPopup.setSketchReq("F");
            ncDisPopup.setDesChgReq("F");
            ncDisPopup.setLineNumber(request.getLineNumber());
            ncDisPopup.setLetterAndLine(request.getLetter() + request.getLineNumber());
            if (request.getPopupId() == 16) {
                ncDisPopup.setMajorMinor("MINOR");
            }
            ncDisPopupList.add(ncDisPopup);
        }
        ncDisPopupList.stream().map(item -> {
            item.setLetterAndLine(item.getNcLetter() + item.getLineNumber());
            return item;
        }).collect(Collectors.toList());
        response.setNcDisPopupList(ncDisPopupList);
        return response;
    }

    public BaseDTO saveNcDisPopupData(TipPopupRequestResponseDTO request) {
        List<NcDisPopup> ncDisPopupList = request.getNcDisPopupList();
        for(NcDisPopup ncDisPopup: ncDisPopupList) {
            ncDisPopup.setDateModified(dateUtils.getCurrentUTCDate());
            ncDisPopup.setWhoModified(userInfo.getLoginId());
            codeMaintenanceUtilDAO.saveOrUpdate(ncDisPopup);
        }
        return new BaseDTO();
    }

    public TipPopupRequestResponseDTO getNcCustInterfacePopupData(TipPopupRequestDTO request){
        List<NcCustInterfacePopup> ncCustInterfacePopupList = codeMaintenanceUtilDAO.getTipPopupData(NcCustInterfacePopup.class,
                tipPopupMapUtilService.getCommonNcPopupDataFetchMap(request),
                "ncsn", request.getModuleSn());
        TipPopupRequestResponseDTO response = new TipPopupRequestResponseDTO();
        boolean isDefaultSet = false;
        if (ListUtils.isListNullOrEmpty(ncCustInterfacePopupList)  && !request.isFromReport()) {
            isDefaultSet = true;
            NcCustInterfacePopup ncCustInterfacePopup = new NcCustInterfacePopup();
            setDefaultValForNcCustInterfacePopup(ncCustInterfacePopup, request);
            ncCustInterfacePopupList.add(ncCustInterfacePopup);
        }
        response.setNcCustInterfacePopupList(ncCustInterfacePopupList);
        response.setContainsDefault(isDefaultSet);
        return response;
    }

    private void setDefaultValForNcCustInterfacePopup(NcCustInterfacePopup ncCustInterfacePopup,TipPopupRequestDTO request) {
        ncCustInterfacePopup.setBusinessUnit(request.getBusinessUnit());
        ncCustInterfacePopup.setNcLetter(request.getLetter());
        ncCustInterfacePopup.setNcsn(request.getModuleSn());
        ncCustInterfacePopup.setLineNumber(request.getLineNumber() != null ? request.getLineNumber() : 1);
        ncCustInterfacePopup.setCustIntReqAffected("N/A");
        ncCustInterfacePopup.setFieldObservable("N/A");
        ncCustInterfacePopup.setContractMaterial("N/A");
        ncCustInterfacePopup.setFractureCritical("N/A");
        ncCustInterfacePopup.setWindSweftSurfaceMaterial("N/A");
        ncCustInterfacePopup.setCoordination("N/A");
        ncCustInterfacePopup.setAfunction("N/A");
        ncCustInterfacePopup.setLife("N/A");
        ncCustInterfacePopup.setSafety("N/A");
        ncCustInterfacePopup.setInterfac("N/A");
        populateDefaultCodesForNcCustInterfacePopup( ncCustInterfacePopup);
    }

    private void populateDefaultCodesForNcCustInterfacePopup(NcCustInterfacePopup ncCustInterfacePopup) {
        List<Long> codeTypeSnList = Arrays.asList(
                EnumTypes.G_DLL_CODE_TYPE_SN.NC_CUST_INTERFACE_POPUP_END_CATEGORY.getValue(),
                EnumTypes.G_DLL_CODE_TYPE_SN.NC_CUST_INTERFACE_POPUP_CLASS_CODE.getValue(),
                EnumTypes.G_DLL_CODE_TYPE_SN.NC_CUST_INTERFACE_POPUP_DEFECT_CLASS_CODE.getValue()
        );
        List<GDllCodes> gDllCodesForNcConclusion = gDllCodesDao.getDefaultGDllCodesByCodeTypeSn(codeTypeSnList, userInfo.getBusinessUnit());
        if(ListUtils.isListNullOrEmpty(gDllCodesForNcConclusion)) {
            return;
        }

        for(Long codeTypeSn: codeTypeSnList) {
            String dllCode = gDllCodesForNcConclusion.stream()
                    .filter(gDllCode -> codeTypeSn.equals(gDllCode.getCodetypeSn()))
                    .map(GDllCodes::getCodeId)
                    .findAny().orElse(null);
            if(!isNullorEmpty(dllCode)) {
                if (codeTypeSn.equals(EnumTypes.G_DLL_CODE_TYPE_SN.NC_CUST_INTERFACE_POPUP_END_CATEGORY.getValue())) {
                    ncCustInterfacePopup.setEndCategory(dllCode);
                } else if (codeTypeSn.equals(EnumTypes.G_DLL_CODE_TYPE_SN.NC_CUST_INTERFACE_POPUP_CLASS_CODE.getValue())) {
                    ncCustInterfacePopup.setClassCode(dllCode);
                } else if (codeTypeSn.equals(EnumTypes.G_DLL_CODE_TYPE_SN.NC_CUST_INTERFACE_POPUP_DEFECT_CLASS_CODE.getValue())) {
                    ncCustInterfacePopup.setDefectClassCode(dllCode);
                }
            }
        }
    }

    public BaseDTO saveNcCustInterfacePopupData(TipPopupRequestResponseDTO request) {
        for(NcCustInterfacePopup ncCustInterfacePopup: request.getNcCustInterfacePopupList()) {
            ncCustInterfacePopup.setWhoModified(userInfo.getLoginId());
            ncCustInterfacePopup.setDateModified(dateUtils.getCurrentUTCDate());
        }
        codeMaintenanceUtilDAO.saveOrUpdateObjects(request.getNcCustInterfacePopupList());
        return new BaseDTO();
    }

    public TipPopupRequestResponseDTO getNcMarineLocationPopupData(TipPopupRequestDTO request){
        List<NcMarineLocationPopup> ncMarineLocationPopupList = codeMaintenanceUtilDAO.getTipPopupData(NcMarineLocationPopup.class,
                tipPopupMapUtilService.getCommonNcPopupDataFetchMap(request),
                "ncsn", request.getModuleSn());
        TipPopupRequestResponseDTO response = new TipPopupRequestResponseDTO();
        if (ListUtils.isListNullOrEmpty(ncMarineLocationPopupList)) {
            NcMarineLocationPopup ncMarineLocationPopup = new NcMarineLocationPopup();
            setDefaultValForMarineLocationPop(ncMarineLocationPopup,request);
            ncMarineLocationPopupList.add(ncMarineLocationPopup);
        }
        pupulateMarineLocationComment(ncMarineLocationPopupList);
        response.setNcMarineLocationPopupList(ncMarineLocationPopupList);
        return response;
    }
    public void setDefaultValForMarineLocationPop(NcMarineLocationPopup ncMarineLocationPopup, TipPopupRequestDTO request) {
        ncMarineLocationPopup.setNcLetter(request.getLetter());
        ncMarineLocationPopup.setBusinessUnit(request.getBusinessUnit());
        if (!request.isFromReport()) {
            ncMarineLocationPopup.setNcsn(request.getModuleSn());
            ncMarineLocationPopup.setLineNumber(request.getLineNumber() != null ? request.getLineNumber() : 1);
            ncMarineLocationPopup.setAftForwardFrame("N");
            ncMarineLocationPopup.setPortCentStarbFrame("N");
            ncMarineLocationPopup.setAboveBelowDeckLevel("N");
            ncMarineLocationPopup.setWhoModified(userInfo.getLoginId());
            ncMarineLocationPopup.setDateModified(dateUtils.getCurrentUTCDate());
        }
    }

    public void pupulateMarineLocationComment( List<NcMarineLocationPopup> ncMarineLocationPopupList) {
        for (NcMarineLocationPopup ncMarineLocationPopup :ncMarineLocationPopupList) {
            if (ncMarineLocationPopup.getLocationCommentMtsn() != null && ncMarineLocationPopup.getLocationCommentMtsn() > 0) {
                MemoRequestDTO memoRequestDTO = new MemoRequestDTO("NC", "A", ncMarineLocationPopup.getLocationCommentMtsn(), ncMarineLocationPopup.getBusinessUnit());
                ncMarineLocationPopup.setCommentsText(memoService.getMemoText(memoRequestDTO, ncMarineLocationPopup.getBusinessUnit()).getText());
            }
        }
    }

    public BaseDTO saveNcMarineLocationPopupData(TipPopupRequestResponseDTO request) {
        List<NcMarineLocationPopup> ncMarineLocationPopupList = new ArrayList<>();
        ncMarineLocationPopupList = request.getNcMarineLocationPopupList();
        for (NcMarineLocationPopup ncMarineLocationPopup: ncMarineLocationPopupList) {
            ncMarineLocationPopup.setLocationCommentMtsn((memoService.saveMemo(request.getModuleType(), ncMarineLocationPopup.getBusinessUnit(), ncMarineLocationPopup.getCommentsText(), 0L)));
        }
        codeMaintenanceUtilDAO.saveOrUpdateObjects(request.getNcMarineLocationPopupList());
        return new BaseDTO();
    }

    public TipPopupRequestResponseDTO getNcConclusionPopupData(TipPopupRequestDTO request) {
        TipPopupRequestResponseDTO response = new TipPopupRequestResponseDTO();
        if(!isNull(request.getFromAuditTrail()) && request.getFromAuditTrail()) {
            Map<String, BaseDAO.OrderType> orderList = new HashMap<>();
            orderList.put("revision", BaseDAO.OrderType.ORDER_BY_ASC);
            orderList.put("ncLetter", BaseDAO.OrderType.ORDER_BY_ASC);
            List<NcConclusionPopupHist> ncConclusionPopupHistList = codeMaintenanceUtilDAO.getTipPopupData(
                    NcConclusionPopupHist.class,
                    tipPopupMapUtilService.getCommonNcPopupDataFetchMap(request),
                    "ncsn",
                    request.getModuleSn(),
                    orderList
            );
            if(!ListUtils.isListNullOrEmpty(ncConclusionPopupHistList)){
                List<NcConclusionPopup> ncConclusionPopupList = new ArrayList<>();
                for(NcConclusionPopupHist ncConclusionPopupHist: ncConclusionPopupHistList){
                    NcConclusionPopup ncConclusionPopup = new NcConclusionPopup();
                    copyProperties(ncConclusionPopupHist, ncConclusionPopup);
                    ncConclusionPopupList.add(ncConclusionPopup);
                }
                response.setNcConclusionPopupList(ncConclusionPopupList);
            }
        } else {
            List<NcConclusionPopup> ncConclusionPopupList = codeMaintenanceUtilDAO.getTipPopupData(
                    NcConclusionPopup.class,
                    tipPopupMapUtilService.getCommonNcPopupDataFetchMap(request),
                    "ncsn",
                    request.getModuleSn()
            );
            boolean isDefaultSet = false;
            if(ListUtils.isListNullOrEmpty(ncConclusionPopupList)){
                if(request.isFromReport()) {
                    return response;
                }
                NcConclusionPopup ncConclusionPopup = new NcConclusionPopup();
                ncConclusionPopup.setNcsn(request.getModuleSn());
                ncConclusionPopup.setNcLetter(request.getLetter());
                ncConclusionPopup.setBusinessUnit(request.getBusinessUnit());
                long line = isNull(request.getLineNumber()) ? 1 : request.getLineNumber();
                ncConclusionPopup.setLineNumber(line);
                isDefaultSet = this.populateDefaultCodesForNcConclusionPopup(ncConclusionPopup);
                ncConclusionPopup.setAttachmentGrp(0); // we are not using this property, but it is required in DB
                ncConclusionPopupList = List.of(ncConclusionPopup);
            }
            response.setNcConclusionPopupList(ncConclusionPopupList);
            response.setContainsDefault(isDefaultSet);
        }

        return response;
    }

    private boolean populateDefaultCodesForNcConclusionPopup(NcConclusionPopup ncConclusionPopup) {
        List<Long> codeTypeSnList = Arrays.asList(
                EnumTypes.G_DLL_CODE_TYPE_SN.NC_CONCLUSION_POPUP_METHOD_CODE.getValue(),
                EnumTypes.G_DLL_CODE_TYPE_SN.NC_CONCLUSION_POPUP_RESULT_CODE.getValue(),
                EnumTypes.G_DLL_CODE_TYPE_SN.NC_CONCLUSION_POPUP_CONCLUSION_CODE.getValue(),
                EnumTypes.G_DLL_CODE_TYPE_SN.NC_CONCLUSION_POPUP_REMEDIAL_ACTION_CODE.getValue()
        );
        List<GDllCodes> gDllCodesForNcConclusion = gDllCodesDao.getDefaultGDllCodesByCodeTypeSn(codeTypeSnList, userInfo.getBusinessUnit());
        if(ListUtils.isListNullOrEmpty(gDllCodesForNcConclusion)) {
            return false;
        }

        for(Long codeTypeSn: codeTypeSnList) {
            String dllCode = gDllCodesForNcConclusion.stream()
                    .filter(gDllCode -> codeTypeSn.equals(gDllCode.getCodetypeSn()))
                    .map(GDllCodes::getCodeId)
                    .findAny().orElse(null);
            if(!isNullorEmpty(dllCode)) {
                if (codeTypeSn.equals(EnumTypes.G_DLL_CODE_TYPE_SN.NC_CONCLUSION_POPUP_METHOD_CODE.getValue())) {
                    ncConclusionPopup.setMethodCode(dllCode);
                } else if (codeTypeSn.equals(EnumTypes.G_DLL_CODE_TYPE_SN.NC_CONCLUSION_POPUP_RESULT_CODE.getValue())) {
                    ncConclusionPopup.setResultCode(dllCode);
                } else if (codeTypeSn.equals(EnumTypes.G_DLL_CODE_TYPE_SN.NC_CONCLUSION_POPUP_CONCLUSION_CODE.getValue())) {
                    ncConclusionPopup.setConclusionCode(dllCode);
                } else if (codeTypeSn.equals(EnumTypes.G_DLL_CODE_TYPE_SN.NC_CONCLUSION_POPUP_REMEDIAL_ACTION_CODE.getValue())) {
                    ncConclusionPopup.setRemedialActionCode(dllCode);
                }
            }
        }
        return true;
    }

    public TipPopupRequestResponseDTO getNcPredispPopup13Data(TipPopupRequestDTO requestDTO){
        TipPopupRequestResponseDTO responseDTO = new TipPopupRequestResponseDTO();
        if(!isNull(requestDTO.getFromAuditTrail()) && requestDTO.getFromAuditTrail()) {
            Map<String, BaseDAO.OrderType> orderList = new HashMap<>();
            orderList.put("revision", BaseDAO.OrderType.ORDER_BY_ASC);
            orderList.put("ncLetter", BaseDAO.OrderType.ORDER_BY_ASC);
            List<NcGenericPop13Hist> ncGenericPop13HistList = codeMaintenanceUtilDAO.getTipPopupData(
                    NcGenericPop13Hist.class,
                    tipPopupMapUtilService.getCommonNcPopupDataFetchMap(requestDTO),
                    "ncsn",
                    requestDTO.getModuleSn(),
                    orderList
            );
            if(!ListUtils.isListNullOrEmpty(ncGenericPop13HistList)){
                List<NcGenericPop13> ncGenericPop13List = new ArrayList<>();
                for(NcGenericPop13Hist ncGenericPop13Hist: ncGenericPop13HistList){
                    NcGenericPop13 ncGenericPop13 = new NcGenericPop13();
                    copyProperties(ncGenericPop13Hist, ncGenericPop13);
                    ncGenericPop13List.add(ncGenericPop13);
                }
                responseDTO.setNcGenericPop13List(ncGenericPop13List);
            }
        }else{
            List<NcGenericPop13> ncGenericPop13List = codeMaintenanceUtilDAO.getTipPopupData(
                    NcGenericPop13.class,
                    tipPopupMapUtilService.getCommonNcPopupDataFetchMap(requestDTO),
                    "ncsn",
                    requestDTO.getModuleSn()
            );
            boolean isDefaultSet = false;
            if(ListUtils.isListNullOrEmpty(ncGenericPop13List)){
                if(requestDTO.isFromReport()) {
                    return responseDTO;
                }
                NcGenericPop13 ncGenericPop13 = new NcGenericPop13();
                ncGenericPop13.setNcsn(requestDTO.getModuleSn());
                ncGenericPop13.setBusinessUnit(requestDTO.getBusinessUnit());
                ncGenericPop13.setNcLetter(requestDTO.getLetter());
                /*
                long line = isNull(requestDTO.getLineNumber()) ? 1 : requestDTO.getLineNumber();
                ncGenericPop13.setLineNumber(line);
                 */
                ncGenericPop13.setComsec("F");
                ncGenericPop13.setCustFurnishedNc("F");
                ncGenericPop13.setEmailSent("F");
                ncGenericPop13.setGfeDd250("F");
                ncGenericPop13.setGfeDd1149("F");
                ncGenericPop13.setRevision(0);
                isDefaultSet = true;
                ncGenericPop13List = List.of(ncGenericPop13);
                populateDefaultValsForNcPredispPopup13(ncGenericPop13List, responseDTO, isDefaultSet);
            }
            responseDTO.setNcGenericPop13List(ncGenericPop13List);
        }
        return responseDTO;
    }

    /**
     * This method is responsible for saving NC PREDISPOSITION POPUP (13) data. <br>
     *
     * If user reverse the NC record from CLS and update "Department Believed Responsible," <br>
     * then the "Email Sent" checkbox is set to "F".<br>
     *  <a href="https://tfs.deltek.com/tfs/Deltek/TIP/_workitems/edit/2158036#2173086">Requirement link</a>
     *
     * <hr>
     * @param request the {@link TipPopupRequestResponseDTO} containing the NC popup data to be saved.
     * @return a {@link BaseDTO} object indicating the result of the operation.
     */

    public BaseDTO saveNcPreDisp13PopupData(TipPopupRequestResponseDTO request){
        List<NcGenericPop13> ncGenericPop13List = request.getNcGenericPop13List();

        NcGenericPop13 baseNcGenericPop13 = ncGenericPop13List.get(0);

        TipPopupRequestDTO tipPopupRequestDTO = new TipPopupRequestDTO();

        tipPopupRequestDTO.setPopupId(request.getPopupId());
        tipPopupRequestDTO.setModuleSn(baseNcGenericPop13.getNcsn());
        tipPopupRequestDTO.setLetter(baseNcGenericPop13.getNcLetter());
        tipPopupRequestDTO.setBusinessUnit(baseNcGenericPop13.getBusinessUnit());
        tipPopupRequestDTO.setModuleName("NC");
        tipPopupRequestDTO.setrStatus("A");

        List<NcGenericPop13> previousNcGenericPop13List = commonCodeMaintService.getTipPopupData(tipPopupRequestDTO).getNcGenericPop13List();

        for(NcGenericPop13 ncGenericPop13: ncGenericPop13List) {
            NcGenericPop13Hist ncGenericPop13Hist = new NcGenericPop13Hist();
            ncGenericPop13.setRevision(this.getNextRevisionForNcGenericPop13(ncGenericPop13));
            ncGenericPop13.setDateModified(dateUtils.getCurrentUTCDate());
            ncGenericPop13.setWhoModified(userInfo.getLoginId());

            if( "T".equals(ncGenericPop13.getEmailSent()) && !isNull(previousNcGenericPop13List) && !previousNcGenericPop13List.isEmpty()){
                NcGenericPop13 OldNcGenericPop13 = previousNcGenericPop13List.stream()
                        .filter( obj -> obj.getNcGenericPop13Pk() == ncGenericPop13.getNcGenericPop13Pk() )
                        .findFirst()
                        .orElse(null);
                if(!isNull(OldNcGenericPop13) && !ncGenericPop13.getDepartmentResp().equals( OldNcGenericPop13.getDepartmentResp() )){
                    ncGenericPop13.setEmailSent("F");
                }
            }

            codeMaintenanceUtilDAO.saveOrUpdate(ncGenericPop13);
            copyProperties(ncGenericPop13, ncGenericPop13Hist);
            codeMaintenanceUtilDAO.saveOrUpdate(ncGenericPop13Hist);
        }
        return new BaseDTO();
    }

    private long getNextRevisionForNcGenericPop13(NcGenericPop13 ncGenericPop13){
        if(!isNull(ncGenericPop13.getRevision())) {
            return ncGenericPop13.getRevision()+1; // when we have saved some data for the letter and line
        }
        TipPopupRequestResponseDTO otherLines = this.getNcPredispPopup13Data(new TipPopupRequestDTO(
                EnumTypes.TIP_POPUPS_TYPES.NC_PREDISP_POPUP_13.getValue(),
                ncGenericPop13.getNcsn(),
                ncGenericPop13.getNcLetter(),
                true,
                ncGenericPop13.getBusinessUnit()
        ));
        if(!ListUtils.isListNullOrEmpty(otherLines.getNcGenericPop13List())) {
            NcGenericPop13 lastLine = otherLines.getNcGenericPop13List().get(otherLines.getNcGenericPop13List().size() - 1);
            return lastLine.getRevision() + 1; // when we have saved some data for the same letter
        }
        return 1; // when we are creating a new line
    }

    public BaseDTO saveNcConclusionPopupData(TipPopupRequestResponseDTO request) {
        List<NcConclusionPopup> ncConclusionPopupList = request.getNcConclusionPopupList();
        for(NcConclusionPopup ncConclusionPopup: ncConclusionPopupList) {
            NcConclusionPopupHist ncConclusionPopupHist = new NcConclusionPopupHist();
            ncConclusionPopup.setRevision(this.getNextRevisionForNcConclusionPopup(ncConclusionPopup));
            ncConclusionPopup.setDateModified(dateUtils.getCurrentUTCDate());
            ncConclusionPopup.setWhoModified(userInfo.getLoginId());
            if(!isNullorEmpty(ncConclusionPopup.getIsCommentsRevised()) && ncConclusionPopup.getIsCommentsRevised().equalsIgnoreCase("T")){
                ncConclusionPopup.setCommentsMtsn(memoService.saveMemo(request.getModuleType(), ncConclusionPopup.getBusinessUnit(), ncConclusionPopup.getCommentsText(), 0L));
            }
            codeMaintenanceUtilDAO.saveOrUpdateWithHist(ncConclusionPopup, ncConclusionPopupHist);
        }
        return new BaseDTO();
    }

    private long getNextRevisionForNcConclusionPopup(NcConclusionPopup popupObj) {
        if(!isNull(popupObj.getRevision())) {
            return popupObj.getRevision()+1; // when we have saved some data for the letter and line
        }
        TipPopupRequestResponseDTO otherLines = this.getNcConclusionPopupData(new TipPopupRequestDTO(
                EnumTypes.TIP_POPUPS_TYPES.NC_CONCLUSION_POPUP.getValue(),
                popupObj.getNcsn(),
                popupObj.getNcLetter(),
                true,
                popupObj.getBusinessUnit()
        ));
        if(ListUtils.isListNullOrEmpty(otherLines.getNcConclusionPopupList())) {
            return 1; // when we are creating a new revision for a letter and no lines exist yet
        }
        // when we are creating new revision for a line, and other lines exist for the letter
        return otherLines.getNcConclusionPopupList().stream().mapToLong(NcConclusionPopup::getRevision).max().orElse(0) + 1;
    }

    public TipPopupRequestResponseDTO getNcPresipPopup7Data(TipPopupRequestDTO request) {
        List<NcGenericPop8> ncPredispPopup7List = codeMaintenanceUtilDAO.getTipPopupData(NcGenericPop8.class,
                tipPopupMapUtilService.getCommonNcPopupDataFetchMap(request),
                "ncsn", request.getModuleSn());
        TipPopupRequestResponseDTO response = new TipPopupRequestResponseDTO();
        if (ListUtils.isListNullOrEmpty(ncPredispPopup7List) && !request.isFromReport()) {
            NcGenericPop8 ncPredispPopup7 = new NcGenericPop8();
            ncPredispPopup7.setNcLetter(request.getLetter());
            ncPredispPopup7.setBusinessUnit(request.getBusinessUnit());
            ncPredispPopup7.setNcsn(request.getModuleSn());
            ncPredispPopup7List.add(ncPredispPopup7);
        }
        populateDfltValsForNcPredispPopup7(ncPredispPopup7List, response);
        response.setNcPredispPopup7List(ncPredispPopup7List);
        return response;
    }

    public BaseDTO saveNcPresipPopup7Data(TipPopupRequestResponseDTO request) {
        codeMaintenanceUtilDAO.saveOrUpdateObjects(request.getNcPredispPopup7List());
        return new BaseDTO();
    }

    private void populateDefaultValsForNcPredispPopup13(List<NcGenericPop13> ncGenericPop13List, TipPopupRequestResponseDTO response, boolean containsDefault){
        List<GDllCodes> gDllCodesForNcPreDisp13 = gDllCodesDao.getDefaultGDllCodesByCodeTypeSn(Arrays.asList(
                EnumTypes.G_DLL_CODE_TYPE_SN.NC_PREDISP_POPUP_13_ESCAPE_TYPE.getValue(),
                EnumTypes.G_DLL_CODE_TYPE_SN.NC_PREDISP_POPUP_13_DEPERTMENT_RESPONSIBLE.getValue()
        ), userInfo.getBusinessUnit());

        String escapeType = gDllCodesForNcPreDisp13.stream().filter(gDllCode ->
                gDllCode.getCodetypeSn() == 32).map(gDllCode -> gDllCode.getCodeId()).findAny().orElse(null);

        String departmentResp = gDllCodesForNcPreDisp13.stream().filter(gDllCode ->
                gDllCode.getCodetypeSn() == 33).map(gDllCode -> gDllCode.getCodeId()).findAny().orElse(null);

        for(NcGenericPop13 ncGenericPop13 : ncGenericPop13List){
            if(isNullorEmpty(ncGenericPop13.getEscapeType())){
                ncGenericPop13.setEscapeType(escapeType);
                containsDefault = true;
            }
            if(isNullorEmpty(ncGenericPop13.getDepartmentResp())){
                ncGenericPop13.setDepartmentResp(departmentResp);
                containsDefault = true;
            }
        }
        response.setContainsDefault(containsDefault);
    }

    private void populateDfltValsForNcPredispPopup7(List<NcGenericPop8> ncPredispPopup7List, TipPopupRequestResponseDTO response) {
        List<GDllCodes> gDllCodesForNcPredisp7 = gDllCodesDao.getDefaultGDllCodesByCodeTypeSn(Arrays.asList(EnumTypes.G_DLL_CODE_TYPE_SN.NC_PREDISP_OBSER_CODE.getValue(),
                EnumTypes.G_DLL_CODE_TYPE_SN.NC_PREDISP_ESCAPE_TYPE.getValue(), EnumTypes.G_DLL_CODE_TYPE_SN.NC_PREDISP_INSP_TYPE.getValue()), userInfo.getBusinessUnit());
        String inspectionType = gDllCodesForNcPredisp7.stream().filter(gDllCode ->
                gDllCode.getCodetypeSn() == 9).map(gDllCode -> gDllCode.getCodeId()).findAny().orElse(null);
        String escapeType = gDllCodesForNcPredisp7.stream().filter(gDllCode ->
                gDllCode.getCodetypeSn() == 10).map(gDllCode -> gDllCode.getCodeId()).findAny().orElse(null);
        String observationCode = gDllCodesForNcPredisp7.stream().filter(gDllCode ->
                gDllCode.getCodetypeSn() == 15).map(gDllCode -> gDllCode.getCodeId()).findAny().orElse(null);
        boolean containsDefault = false;
        for (NcGenericPop8 ncPredispPop7: ncPredispPopup7List) {
            if (isNullorEmpty(ncPredispPop7.getInspectionType())) {
                ncPredispPop7.setInspectionType(inspectionType);
                containsDefault = true;
            }
            if (isNullorEmpty(ncPredispPop7.getEscapeType())) {
                ncPredispPop7.setEscapeType(escapeType);
                containsDefault = true;
            }
            if (isNullorEmpty(ncPredispPop7.getObservationCode())) {
                ncPredispPop7.setObservationCode(observationCode);
                containsDefault = true;
            }
         }
        response.setContainsDefault(containsDefault);
    }

    private String validatePopupBeforeProcess(NonconformanceStatus currentStatus, NcTypeHistDTO ncTypeHist, long ncSn, String businessUnit) {
        String validationMessage = null;
        switch (currentStatus) {
            case WCA:
                if(!isNull(ncTypeHist.getTypeCaPopup()) && "T".equalsIgnoreCase(ncTypeHist.getFrcCmpltCaPop())) {
                    validationMessage = this.validateCauseCaPopupBeforeProcess(ncSn, businessUnit, ncTypeHist.getTypeCaPopup());
                }
                break;
            case WD:
                if(!isNull(ncTypeHist.getTypeDisPopup()) && "T".equalsIgnoreCase(ncTypeHist.getFrcCmpltDisPop())) {
                    validationMessage = this.validateDispositionPopupBeforeProcess(ncSn, businessUnit, ncTypeHist.getTypeDisPopup());
                }
                break;
            case WCL:
                if(!isNull(ncTypeHist.getTypeClsPopup()) && "T".equalsIgnoreCase(ncTypeHist.getFrcCmpltClsPop())) {
                    validationMessage = this.validateClosurePopupBeforeProcess(ncSn, businessUnit, ncTypeHist.getTypeClsPopup());
                }
                break;
            default:
                break;
        }

        return validationMessage;
    }

    private String validateCauseCaPopupBeforeProcess(long ncSn, String businessUnit, long popupId) {
        List<NclineC> ccaLines = nonconformanceDAO.getNclinesCaCo(ncSn, businessUnit);
        Set<String> popupCodeFieldSet = new HashSet<>();
        Set<String> letterSet = new HashSet<>();

        for(NclineC line: ccaLines) {
            Set<String> emptyFieldSet = new HashSet<>();

            if(popupId == EnumTypes.TIP_POPUPS_TYPES.NC_CONCLUSION_POPUP.getValue()) {
                emptyFieldSet = this.validateNcConclusionPopup(businessUnit, ncSn, line.getNcLetter(), 0);
            }

            if(!emptyFieldSet.isEmpty()) {
                popupCodeFieldSet.addAll(emptyFieldSet); // 0 means no line
                letterSet.add(line.getNcLetter());
            }
        }

        return this.prepareMessageForMissingPopupData(popupCodeFieldSet, letterSet);
    }

    private String validateDispositionPopupBeforeProcess(long ncSn, String businessUnit, long popupId) {
        List<NclineD> dispositionLines = nonconformanceDAO.getNclinesD(ncSn, businessUnit);
        Set<String> popupCodeFieldSet = new HashSet<>();
        Set<String> letterSet = new HashSet<>();

        for(NclineD line: dispositionLines) {
            Set<String> emptyFieldSet = new HashSet<>();

            if(popupId == EnumTypes.TIP_POPUPS_TYPES.NC_CONCLUSION_POPUP.getValue()) {
                emptyFieldSet = this.validateNcConclusionPopup(businessUnit, ncSn, line.getNcLetter(), line.getLineNumber());
            }

            if(!emptyFieldSet.isEmpty()) {
                popupCodeFieldSet.addAll(emptyFieldSet);
                letterSet.add(line.getNcLetter() + line.getLineNumber());
            }
        }

        return this.prepareMessageForMissingPopupData(popupCodeFieldSet, letterSet);
    }

    private String validateClosurePopupBeforeProcess(long ncSn, String businessUnit, long popupId) {
        List<NclineCls> closureLines = nonconformanceDAO.getNclinesCls(ncSn, businessUnit);
        Set<String> popupCodeFieldSet = new HashSet<>();
        Set<String> letterSet = new HashSet<>();

        for(NclineCls line: closureLines) {
            Set<String> emptyFieldSet = new HashSet<>();

            if(popupId == EnumTypes.TIP_POPUPS_TYPES.NC_CONCLUSION_POPUP.getValue()) {
                emptyFieldSet = this.validateNcConclusionPopup(businessUnit, ncSn, line.getNcLetter(), line.getLineNumber());
            }

            if(!emptyFieldSet.isEmpty()) {
                popupCodeFieldSet.addAll(emptyFieldSet);
                letterSet.add(line.getNcLetter() + line.getLineNumber());
            }
        }

        return this.prepareMessageForMissingPopupData(popupCodeFieldSet, letterSet);
    }

    private String prepareMessageForMissingPopupData(Set<String> popupCodeFieldSet, Set<String> letterSet) {
        String validationMessage = null;
        if(!popupCodeFieldSet.isEmpty() && !letterSet.isEmpty()) {
            validationMessage = PropertyUtil.getString("NO_CODE_POPULATED_FOR_POPUP_FOR_LETTER");
            validationMessage = validationMessage.replace("%1%", String.join(", ", popupCodeFieldSet));
            validationMessage = validationMessage.replace("%2%", String.join(", ", letterSet));
        }
        return validationMessage;
    }

    private Set<String> validateNcConclusionPopup(String businessUnit, long ncSn, String letter, long line) {
        Set<String> popupCodeFieldSet = new HashSet<>();
        TipPopupRequestResponseDTO responseDTO = this.getNcConclusionPopupData(
                new TipPopupRequestDTO(EnumTypes.TIP_POPUPS_TYPES.NC_CONCLUSION_POPUP.getValue(), ncSn, letter, true, line, businessUnit)
        );
        if(!ListUtils.isListNullOrEmpty(responseDTO.getNcConclusionPopupList())) {
            List<NcConclusionPopup> ncConclusionPopupList = responseDTO.getNcConclusionPopupList();
            if(isNullorEmpty(ncConclusionPopupList.get(0).getMethodCode())) {
                popupCodeFieldSet.add(PropertyUtil.getString("METHOD_CODE"));
            }
            if(isNullorEmpty(ncConclusionPopupList.get(0).getResultCode())) {
                popupCodeFieldSet.add(PropertyUtil.getString("RESULT_CODE"));
            }
            if(isNullorEmpty(ncConclusionPopupList.get(0).getConclusionCode())) {
                popupCodeFieldSet.add(PropertyUtil.getString("CONCLUSION_CODE"));
            }
            if(isNullorEmpty(ncConclusionPopupList.get(0).getRemedialActionCode())) {
                popupCodeFieldSet.add(PropertyUtil.getString("REMEDIAL_ACTION_CODE"));
            }
        } else {
            popupCodeFieldSet.add(PropertyUtil.getString("METHOD_CODE"));
            popupCodeFieldSet.add(PropertyUtil.getString("RESULT_CODE"));
            popupCodeFieldSet.add(PropertyUtil.getString("CONCLUSION_CODE"));
            popupCodeFieldSet.add(PropertyUtil.getString("REMEDIAL_ACTION_CODE"));
        }
        return popupCodeFieldSet;
    }

    public TipPopupRequestResponseDTO getNcGenericPop6Data(TipPopupRequestDTO request){
        request.setLineNumber(Long.valueOf(0));
        List<NcGenericPop6> ncGenericPop6List = codeMaintenanceUtilDAO.getTipPopupData(NcGenericPop6.class,
                tipPopupMapUtilService.getCommonNcPopupDataFetchMap(request),
                "ncsn", request.getModuleSn());
        TipPopupRequestResponseDTO response = new TipPopupRequestResponseDTO();
        if (ListUtils.isListNullOrEmpty(ncGenericPop6List) && !request.isFromReport()) {
            NcGenericPop6 ncGenericPop6 = new NcGenericPop6();
            ncGenericPop6.setNcLetter(request.getLetter());
            ncGenericPop6.setBusinessUnit(request.getBusinessUnit());
            ncGenericPop6.setNcsn(request.getModuleSn());
            if(!isNull(request.getLineNumber())) {
                ncGenericPop6.setLineNumber(request.getLineNumber());
            }
            ncGenericPop6List.add(ncGenericPop6);
        }

        for(NcGenericPop6 ncGenericPop6: ncGenericPop6List) {
            MemoRequestDTO memoReq = new MemoRequestDTO();
            MemoResponseDTO memo;

            if(!isNull(ncGenericPop6.getCharasticMtsn())){
                memoReq = new MemoRequestDTO();
                memoReq.setModuleType("NC");
                memoReq.setMtsn(ncGenericPop6.getCharasticMtsn());
                memoReq.setrStatus("A");
                memo = memoService.getMemoText(memoReq, ncGenericPop6.getBusinessUnit());
                ncGenericPop6.setCharasticText(memo.getText());
            }

            if(!isNull(ncGenericPop6.getExtentMtsn())) {
                memoReq.setModuleType("NC");
                memoReq.setMtsn(ncGenericPop6.getExtentMtsn());
                memoReq.setrStatus("A");
                memo = memoService.getMemoText(memoReq, ncGenericPop6.getBusinessUnit());
                ncGenericPop6.setExtentText(memo.getText());
            }
        }

        response.setNcGenericPop6List(ncGenericPop6List);
        return response;
    }

    public BaseDTO saveNcGenericPop6Data(TipPopupRequestResponseDTO request) {
        List<NcGenericPop6> ncGenericPop6List = request.getNcGenericPop6List();
        for(NcGenericPop6 ncGenericPop6: ncGenericPop6List) {
            ncGenericPop6.setLineNumber(0);
            ncGenericPop6.setCharasticMtsn(memoService.saveMemo(request.getModuleType(), ncGenericPop6.getBusinessUnit(), ncGenericPop6.getCharasticText(), 0L));
            ncGenericPop6.setExtentMtsn(memoService.saveMemo(request.getModuleType(), ncGenericPop6.getBusinessUnit(), ncGenericPop6.getExtentText(), 0L));
        }
        codeMaintenanceUtilDAO.saveOrUpdateObjects(ncGenericPop6List);
        return new BaseDTO();
    }

    public TipPopupRequestResponseDTO getNcConcProdPermitPopupData(TipPopupRequestDTO requestDTO) {
        List<NcClsPopup> ncClsPopupList = codeMaintenanceUtilDAO.getTipPopupData(NcClsPopup.class,
                tipPopupMapUtilService.getCommonNcPopupDataFetchMap(requestDTO),
                "ncsn", requestDTO.getModuleSn());
        for (NcClsPopup ncClsPopup: ncClsPopupList) {
            ncClsPopup.setNcLetterAndLineNumber(ncClsPopup.getNcLetter() + ncClsPopup.getLineNumber());
        }
        TipPopupRequestResponseDTO response = new TipPopupRequestResponseDTO();
        if (ListUtils.isListNullOrEmpty(ncClsPopupList) && !requestDTO.isFromReport()) {
            NcClsPopup ncClsPopup = new NcClsPopup();
            ncClsPopup.setNcLetter(requestDTO.getLetter());
            ncClsPopup.setBusinessUnit(requestDTO.getBusinessUnit());
            ncClsPopup.setNcsn(requestDTO.getModuleSn());
            ncClsPopup.setrStatus("A");
            ncClsPopupList.add(ncClsPopup);
        }
        response.setNcConcProdPemitPopupList(ncClsPopupList);
        return response;
    }

    public BaseDTO saveNcConcProdPermitPopupData(TipPopupRequestResponseDTO request) {
        for (NcClsPopup ncClsPopup: request.getNcConcProdPemitPopupList()) {
            ncClsPopup.setCloseOut("F");
            ncClsPopup.setSerialized("F");
            ncClsPopup.setReloadTables("F");
        }
        codeMaintenanceUtilDAO.saveOrUpdateObjects(request.getNcConcProdPemitPopupList());
        return new BaseDTO();
    }



    public TipPopupRequestResponseDTO getNcPurchasingPopupData(TipPopupRequestDTO request){
        List<NcPdPopup> ncPdPopupList = codeMaintenanceUtilDAO.getTipPopupData(NcPdPopup.class,
                tipPopupMapUtilService.getCommonNcPopupDataFetchMap(request),
                "ncsn", request.getModuleSn());
        TipPopupRequestResponseDTO response = new TipPopupRequestResponseDTO();
        if(ListUtils.isListNullOrEmpty(ncPdPopupList) && !request.isFromReport()){
            NcPdPopup ncPdPopup = new NcPdPopup();
            ncPdPopup.setNcLetter(request.getLetter());
            ncPdPopup.setLineNumber( 1L );
            ncPdPopup.setBusinessUnit(request.getBusinessUnit());
            ncPdPopup.setRStatus("A");
            ncPdPopup.setNcsn(request.getModuleSn());
            ncPdPopupList.add(ncPdPopup);
        }
        ncPdPopupList.stream().map(ncPdPopup -> {
            ncPdPopup.setLetterAndLine(ncPdPopup.getNcLetter()+ncPdPopup.getLineNumber());
            return ncPdPopup;
        }).collect(Collectors.toList());
        response.setNcPdPopupList(ncPdPopupList);
        return response;
    }

    public BaseDTO saveNcPurchasingPopupData(TipPopupRequestResponseDTO request) {
        codeMaintenanceUtilDAO.saveOrUpdateObjects(request.getNcPdPopupList());
        return new BaseDTO();
    }
    private void populateDfltValsForNcGenericPopup1(List<NcGenericPop1> ncGenericPopup1List, TipPopupRequestResponseDTO response) {
        List<GDllCodes> gDllCodesForNcGenericPopup1 = gDllCodesDao.getDefaultGDllCodesByCodeTypeSn(Arrays.asList(EnumTypes.G_DLL_CODE_TYPE_SN.NC_GEN_POP_1_ENV.getValue(),
                EnumTypes.G_DLL_CODE_TYPE_SN.NC_GEN_POP_1_SYMPTOM.getValue()), userInfo.getBusinessUnit());
        String environment = gDllCodesForNcGenericPopup1.stream().filter(gDllCode ->
                gDllCode.getCodetypeSn() == 1).map(gDllCode -> gDllCode.getCodeId()).findAny().orElse(null);
        String symptom = gDllCodesForNcGenericPopup1.stream().filter(gDllCode ->
                gDllCode.getCodetypeSn() == 2).map(gDllCode -> gDllCode.getCodeId()).findAny().orElse(null);
        boolean containsDefault = false;
        for (NcGenericPop1 ncGenericPop1: ncGenericPopup1List) {
            if (isNullorEmpty(ncGenericPop1.getEnvCode())) {
                ncGenericPop1.setEnvCode(environment);
                containsDefault = true;
            }
            if (isNullorEmpty(ncGenericPop1.getSymptomCode())) {
                ncGenericPop1.setSymptomCode(symptom);
                containsDefault = true;
            }
        }
        response.setContainsDefault(containsDefault);
    }

    public TipPopupRequestResponseDTO getNcGenPopup1Data(TipPopupRequestDTO request) {
        List<NcGenericPop1> ncGenericPopup1List = codeMaintenanceUtilDAO.getTipPopupData(NcGenericPop1.class,
                tipPopupMapUtilService.getCommonNcPopupDataFetchMap(request),
                "ncsn", request.getModuleSn());
        TipPopupRequestResponseDTO response = new TipPopupRequestResponseDTO();
        if (ListUtils.isListNullOrEmpty(ncGenericPopup1List) && !request.isFromReport()) {
            NcGenericPop1 ncGenericPopup1 = new NcGenericPop1();
            ncGenericPopup1.setNcLetter(request.getLetter());
            ncGenericPopup1.setBusinessUnit(request.getBusinessUnit());
            ncGenericPopup1.setNcsn(request.getModuleSn());
            ncGenericPopup1List.add(ncGenericPopup1);
            populateDfltValsForNcGenericPopup1(ncGenericPopup1List, response);
        } else if (ListUtils.isListNullOrEmpty(ncGenericPopup1List)) {
            NcGenericPop1 ncGenericPopup1 = new NcGenericPop1();
            ncGenericPopup1List.add(ncGenericPopup1);
            response.setNcGenericPopup1List(ncGenericPopup1List);
            return response;
        }
        response.setNcGenericPopup1List(ncGenericPopup1List);
        return response;
    }

    public BaseDTO saveNcGenPopup1Data(TipPopupRequestResponseDTO request) {
        codeMaintenanceUtilDAO.saveOrUpdateObjects(request.getNcGenericPopup1List());
        return new BaseDTO();
    }

    public TipPopupRequestResponseDTO getNcGenericPop10Data(TipPopupRequestDTO requestDTO) {
        List<NcGenericPop10> ncGenericPop10List = codeMaintenanceUtilDAO.getTipPopupData(NcGenericPop10.class,
                tipPopupMapUtilService.getCommonNcPopupDataFetchMap(requestDTO),
                "ncsn", requestDTO.getModuleSn());
        TipPopupRequestResponseDTO response = new TipPopupRequestResponseDTO();
        filterNcGenericPop10Data(requestDTO,ncGenericPop10List);

        if (ListUtils.isListNullOrEmpty(ncGenericPop10List)) {
            if(!requestDTO.isFromReport()) {
                NcGenericPop10 ncGenericPop10 = new NcGenericPop10();
                ncGenericPop10.setBusinessUnit(requestDTO.getBusinessUnit());
                ncGenericPop10.setNcsn(requestDTO.getModuleSn());
                ncGenericPop10List.add(ncGenericPop10);
            } else if(requestDTO.isFromReport()) {
                long lineNumber = !isNull(requestDTO.getLineNumber()) ? requestDTO.getLineNumber() : 0L;
                NcGenericPop10 ncGenericPop10 = new NcGenericPop10();
                ncGenericPop10.setNcLetter(requestDTO.getLetter());
                ncGenericPop10.setLineNumber(lineNumber);
                ncGenericPop10.setNcLetterAndLineNumber(requestDTO.getLetter() + " " + (lineNumber));
                ncGenericPop10List.add(ncGenericPop10);
            }
        }
        for (NcGenericPop10 ncGenericPop10 : ncGenericPop10List) {
            ncGenericPop10.setNcLetterAndLineNumber(ncGenericPop10.getNcLetter() + ncGenericPop10.getLineNumber());
        }
        populateDfltValsForNcGenericPopup10(ncGenericPop10List, response);
        response.setNcGenericPop10List(ncGenericPop10List);
        return response;
    }

    public BaseDTO saveNcGenericPop10Data(TipPopupRequestResponseDTO request) {
        codeMaintenanceUtilDAO.saveOrUpdateObjects(request.getNcGenericPop10List());
        return new BaseDTO();
    }

    void filterNcGenericPop10Data(TipPopupRequestDTO requestDTO, List<NcGenericPop10> ncGenericPop10List) {
        if(requestDTO.getPopupId() == EnumTypes.TIP_POPUPS_TYPES.NC_PREDISP_POPUP_9.getValue()) {
            filterForNcPredispositionPop9Data(requestDTO, ncGenericPop10List);
        }
    }

    void filterForNcPredispositionPop9Data(TipPopupRequestDTO requestDTO, List<NcGenericPop10> ncGenericPop10List) {
       if (ncGenericPop10List.size() > 1) {
           for (Iterator<NcGenericPop10> iterator = ncGenericPop10List.iterator(); iterator.hasNext(); ) {
               NcGenericPop10 ncGenericPop10 = iterator.next();
               if (!isNull(requestDTO.getLineNumber()) && ncGenericPop10.getLineNumber() != requestDTO.getLineNumber()) {
                   iterator.remove();
               }
           }
       } else if(ncGenericPop10List.size() == 1 && (ncGenericPop10List.get(0).getLineNumber() != 0 || requestDTO.isFromReport()) && !isNull(requestDTO.getLineNumber()) && ncGenericPop10List.get(0).getLineNumber() != requestDTO.getLineNumber()) {
           ncGenericPop10List.clear();
       }
    }

    public TipPopupRequestResponseDTO getNcClsPopup1Data(TipPopupRequestDTO request) {
        List<NcClsPopup> ncClsPopup1List = codeMaintenanceUtilDAO.getTipPopupData(NcClsPopup.class,
                tipPopupMapUtilService.getCommonNcPopupDataFetchMap(request),
                "ncsn", request.getModuleSn());
        TipPopupRequestResponseDTO response = new TipPopupRequestResponseDTO();
        String lineLetterNum = request.getLetter() + request.getLineNumber();
        if (ListUtils.isListNullOrEmpty(ncClsPopup1List) && !request.isFromReport()) {
            NcClsPopup ncClsPopup1 = new NcClsPopup();
            ncClsPopup1.setNcLetter(request.getLetter());
            ncClsPopup1.setLineNumber(request.getLineNumber());
            ncClsPopup1.setNcLetterAndLineNumber(lineLetterNum);
            ncClsPopup1.setBusinessUnit(request.getBusinessUnit());
            ncClsPopup1.setNcsn(request.getModuleSn());
            ncClsPopup1List.add(ncClsPopup1);
        } else if (ListUtils.isListNullOrEmpty(ncClsPopup1List)) {
            NcClsPopup ncClsPopup1 = new NcClsPopup();
            ncClsPopup1.setNcLetter(request.getLetter());
            ncClsPopup1.setLineNumber(request.getLineNumber());
            ncClsPopup1.setNcLetterAndLineNumber(lineLetterNum);
            ncClsPopup1List.add(ncClsPopup1);
            response.setNcClsPopup1List(ncClsPopup1List);
            return response;
        } else {
            for (NcClsPopup ncClsPopup: ncClsPopup1List) {
                ncClsPopup.setNcLetterAndLineNumber(lineLetterNum);
            }
        }
        response.setNcClsPopup1List(ncClsPopup1List);
        return response;
    }

    public BaseDTO saveNcClsPopup1Data(TipPopupRequestResponseDTO request) {
        for (NcClsPopup ncClsPopup: request.getNcClsPopup1List()) {
            ncClsPopup.setrStatus("A");
            if (isNullorEmpty(ncClsPopup.getSerialized())) {
                ncClsPopup.setSerialized("F");
            }
            if (isNullorEmpty(ncClsPopup.getReloadTables())) {
                ncClsPopup.setReloadTables("F");
            }
            if (isNullorEmpty(ncClsPopup.getCloseOut())) {
                ncClsPopup.setCloseOut("F");
            }
        }
        codeMaintenanceUtilDAO.saveOrUpdateObjects(request.getNcClsPopup1List());
        return new BaseDTO();
    }

    public TipPopupRequestResponseDTO getNcCustInterfacePopup2Data(TipPopupRequestDTO request) {
        List<NcCustInterfacePopup2> ncCustInterfacePopup2List = codeMaintenanceUtilDAO.getTipPopupData(
                NcCustInterfacePopup2.class,
                tipPopupMapUtilService.getCommonNcPopupDataFetchMap(request),
                "ncsn",
                request.getModuleSn());
        TipPopupRequestResponseDTO response = new TipPopupRequestResponseDTO();
        boolean isDefaultSet = false;

        if (ListUtils.isListNullOrEmpty(ncCustInterfacePopup2List)) {
            if (request.isFromReport()) {
                return response;
            } else {
                NcCustInterfacePopup2 ncCustInterfacePopup2 = new NcCustInterfacePopup2();
                ncCustInterfacePopup2.setNcLetter(request.getLetter());
                ncCustInterfacePopup2.setLineNumber(request.getLineNumber());
                ncCustInterfacePopup2.setBusinessUnit(request.getBusinessUnit());
                ncCustInterfacePopup2.setNcsn(request.getModuleSn());
                isDefaultSet = this.populateDefaultCodesForCaConclusionPopup(ncCustInterfacePopup2);
                ncCustInterfacePopup2List.add(ncCustInterfacePopup2);
            }
        }

        ncCustInterfacePopup2List.forEach(item -> item.setLetterAndLine(item.getNcLetter() + item.getLineNumber()));
        response.setNcCustInterfacePopup2List(ncCustInterfacePopup2List);
        response.setContainsDefault(isDefaultSet);
        return response;
    }

    public BaseDTO saveNcCustInterfacePopup2Data(TipPopupRequestResponseDTO request) {
        if(!ListUtils.isListNullOrEmpty(request.getNcCustInterfacePopup2List())) {
            for (NcCustInterfacePopup2 ncCustInterfacePopup : request.getNcCustInterfacePopup2List()) {
                ncCustInterfacePopup.setRevision(ncCustInterfacePopup.getRevision() + 1);
                ncCustInterfacePopup.setDateModified(dateUtils.getCurrentUTCDate());
                ncCustInterfacePopup.setWhoModified(userInfo.getLoginId());
            }
            codeMaintenanceUtilDAO.saveOrUpdateObjects(request.getNcCustInterfacePopup2List());
        }
        return new BaseDTO();
    }

    private boolean populateDefaultCodesForCaConclusionPopup(NcCustInterfacePopup2 ncCustInterfacePopup2) {
        List<Long> codeTypeSnList = Arrays.asList(
                EnumTypes.G_DLL_CODE_TYPE_SN.NC_CUSTOMER_INTERFACE_POPUP_2_END_CATEGORY.getValue(),
                EnumTypes.G_DLL_CODE_TYPE_SN.NC_CUSTOMER_INTERFACE_POPUP_2_CLASS_CODE.getValue(),
                EnumTypes.G_DLL_CODE_TYPE_SN.NC_CUSTOMER_INTERFACE_POPUP_2_CLIFS_CODE.getValue()
        );
        List<GDllCodes> gDllCodesForNcCustInterfacePopup2 = gDllCodesDao.getDefaultGDllCodesByCodeTypeSn(codeTypeSnList, userInfo.getBusinessUnit());
        if(ListUtils.isListNullOrEmpty(gDllCodesForNcCustInterfacePopup2)) {
            return false;
        }

        for(Long codeTypeSn: codeTypeSnList) {
            String dllCode = gDllCodesForNcCustInterfacePopup2.stream()
                    .filter(gDllCode -> codeTypeSn.equals(gDllCode.getCodetypeSn()))
                    .map(GDllCodes::getCodeId)
                    .findAny().orElse(null);
            if(!isNullorEmpty(dllCode)) {
                if (codeTypeSn.equals(EnumTypes.G_DLL_CODE_TYPE_SN.NC_CUSTOMER_INTERFACE_POPUP_2_END_CATEGORY.getValue())) {
                    ncCustInterfacePopup2.setEndCategory(dllCode);
                } else if (codeTypeSn.equals(EnumTypes.G_DLL_CODE_TYPE_SN.NC_CUSTOMER_INTERFACE_POPUP_2_CLASS_CODE.getValue())) {
                    ncCustInterfacePopup2.setClassCode(dllCode);
                } else if (codeTypeSn.equals(EnumTypes.G_DLL_CODE_TYPE_SN.NC_CUSTOMER_INTERFACE_POPUP_2_CLIFS_CODE.getValue())) {
                    ncCustInterfacePopup2.setClifscode(dllCode);
                }
            }
        }
        return true;
    }

    public TipPopupRequestResponseDTO getNcWorkCenterPopupData(TipPopupRequestDTO request){
        List<NcWorkCenterPopup> ncWorkCenterPopupList = codeMaintenanceUtilDAO.getTipPopupData(NcWorkCenterPopup.class,
                tipPopupMapUtilService.getCommonNcPopupDataFetchMap(request),
                "ncsn", request.getModuleSn());
        TipPopupRequestResponseDTO response = new TipPopupRequestResponseDTO();
        if (ListUtils.isListNullOrEmpty(ncWorkCenterPopupList) && !request.isFromReport()) {
            NcWorkCenterPopup ncWorkCenterPopup = new NcWorkCenterPopup();
            ncWorkCenterPopup.setNcLetter(request.getLetter());
            ncWorkCenterPopup.setBusinessUnit(request.getBusinessUnit());
            ncWorkCenterPopup.setNcsn(request.getModuleSn());
            ncWorkCenterPopupList.add(ncWorkCenterPopup);
        }
        response.setNcWorkCenterPopupList(ncWorkCenterPopupList);
        return response;
    }

    public BaseDTO saveNcWorkCenterPopupData(TipPopupRequestResponseDTO request) {
        codeMaintenanceUtilDAO.saveOrUpdateObjects(request.getNcWorkCenterPopupList());
        return new BaseDTO();
    }

    public TipPopupRequestResponseDTO getNcGenericPopup7Data(TipPopupRequestDTO request) {
        List<NcGenericPop7> ncGenericPopup7List = codeMaintenanceUtilDAO.getTipPopupData(NcGenericPop7.class,
                tipPopupMapUtilService.getCommonNcPopupDataFetchMap(request),
                "ncsn", request.getModuleSn());
        TipPopupRequestResponseDTO response = new TipPopupRequestResponseDTO();

        NcGenericPop7 ncGenericPopup7 = new NcGenericPop7();
        ncGenericPopup7.setNcLetter(request.getLetter());
        ncGenericPopup7.setLineNumber(request.getLineNumber());
        ncGenericPopup7.setLineLetter(request.getLetter() + request.getLineNumber());
        if (ListUtils.isListNullOrEmpty(ncGenericPopup7List) && !request.isFromReport()) {
            ncGenericPopup7.setBusinessUnit(request.getBusinessUnit());
            ncGenericPopup7.setNcsn(request.getModuleSn());
            ncGenericPopup7List.add(ncGenericPopup7);
            response.setContainsDefault(populateDefaultCodesForNcDispositionPopup7(ncGenericPopup7));
        } else if(ListUtils.isListNullOrEmpty(ncGenericPopup7List)) {
            ncGenericPopup7List.add(ncGenericPopup7);
            response.setContainsDefault(populateDefaultCodesForNcDispositionPopup7(ncGenericPopup7));
        } else if(!ListUtils.isListNullOrEmpty(ncGenericPopup7List)) {
            ncGenericPopup7List.get(0).setLineLetter(ncGenericPopup7List.get(0).getNcLetter() + ncGenericPopup7List.get(0).getLineNumber());
            response.setContainsDefault(false);
        }

        ncGenericPopup7List.get(0).setSupplierPoList(
            nonconformanceDAO.getSupplierPOList(nonconformanceDAO.getNcPartNumber(request.getModuleSn(), request.getBusinessUnit()))
        );


        response.setNcGenericPop7List(ncGenericPopup7List);
        return response;
    }

    private boolean populateDefaultCodesForNcDispositionPopup7(NcGenericPop7 ncGenericPop7) {
        List<Long> codeTypeSnList = Arrays.asList(
                EnumTypes.G_DLL_CODE_TYPE_SN.NC_DISP_POPUP_7_SITE_CODE.getValue(),
                EnumTypes.G_DLL_CODE_TYPE_SN.NC_DISP_POPUP_7_INSPECTION_CODE.getValue()
        );
        List<GDllCodes> gDllCodesForNcDispositionPopup7 = gDllCodesDao.getDefaultGDllCodesByCodeTypeSn(codeTypeSnList, userInfo.getBusinessUnit());
        if(ListUtils.isListNullOrEmpty(gDllCodesForNcDispositionPopup7)) {
            return false;
        }

        for(Long codeTypeSn: codeTypeSnList) {
            String dllCode = gDllCodesForNcDispositionPopup7.stream()
                    .filter(gDllCode -> codeTypeSn.equals(gDllCode.getCodetypeSn()))
                    .map(GDllCodes::getCodeId)
                    .findAny().orElse(null);
            if(!isNullorEmpty(dllCode)) {
                if (codeTypeSn.equals(EnumTypes.G_DLL_CODE_TYPE_SN.NC_DISP_POPUP_7_SITE_CODE.getValue())) {
                    ncGenericPop7.setSiteCode(dllCode);
                } else if (codeTypeSn.equals(EnumTypes.G_DLL_CODE_TYPE_SN.NC_DISP_POPUP_7_INSPECTION_CODE.getValue())) {
                    ncGenericPop7.setInspectionCode(dllCode);
                }
            }
        }
        return true;
    }

    public BaseDTO saveNcGenericPopup7Data(TipPopupRequestResponseDTO request) {
        if(isNull(request.getNcGenericPop7List().get(0).getSketchReq())) {
            request.getNcGenericPop7List().get(0).setSketchReq("F");
        }
        if(isNull(request.getNcGenericPop7List().get(0).getDesChgReq())) {
            request.getNcGenericPop7List().get(0).setDesChgReq("F");
        }
        if(isNull(request.getNcGenericPop7List().get(0).getWoReq())) {
            request.getNcGenericPop7List().get(0).setWoReq("F");
        }
        codeMaintenanceUtilDAO.saveOrUpdateObjects(request.getNcGenericPop7List());
        return new BaseDTO();
    }

    public TipPopupRequestResponseDTO getNcFailureLevelPopupData (TipPopupRequestDTO requestDTO) {
        TipPopupRequestResponseDTO response = new TipPopupRequestResponseDTO();
        List<NcFailureLevelPopup> ncFailureLevelPopupList = new ArrayList<>();
        List<NcFailureLevelPopupDTO> ncFailureLevelPopupDTOList =  new ArrayList<>();

        if (!requestDTO.isFromReport() && requestDTO.getFromAuditTrail()) {
            ncFailureLevelPopupList = this.getNcFailureLevelPopupHistList(requestDTO);
        } else {
            ncFailureLevelPopupList = this.getNcFailureLevelPopupLatestRevision(requestDTO);
        }

        for (NcFailureLevelPopup ncFailureLevelPopup: ncFailureLevelPopupList) {
            NcFailureLevelPopupDTO ncFailureLevelPopupDTO = new NcFailureLevelPopupDTO();
            BeanUtils.copyProperties(ncFailureLevelPopup, ncFailureLevelPopupDTO);

            ncFailureLevelPopupDTO.setLetterAndLine(requestDTO.getLetter() + (requestDTO.getLineNumber() != null? requestDTO.getLineNumber().toString(): "0") );
            this.setCommentsAndCodesDesc(ncFailureLevelPopupDTO, requestDTO);

            if(requestDTO.isFromReport()) {
                Date dateModified = dateUtils.convertToBuTimeZone(ncFailureLevelPopup.getDateModified(), timeZoneConvertService.getBusinessUnitTimeZoneID());
                ncFailureLevelPopupDTO.setDateRevisedStringForReport(new SimpleDateFormat("MM/dd/yyyy hh:mm:ss aa").format(dateModified));
            }

            ncFailureLevelPopupDTOList.add(ncFailureLevelPopupDTO);
        }

        if (ListUtils.isListNullOrEmpty(ncFailureLevelPopupDTOList) && !requestDTO.isFromReport()) {
            NcFailureLevelPopupDTO ncFailureLevelPopupDTO = this.setDefaultValuesForFailureLevelPopup(requestDTO);
            this.setCommentsAndCodesDesc(ncFailureLevelPopupDTO, requestDTO);
            ncFailureLevelPopupDTOList.add(ncFailureLevelPopupDTO);
        } else if(!ListUtils.isListNullOrEmpty(ncFailureLevelPopupDTOList) && !requestDTO.isFromReport() && !requestDTO.getFromAuditTrail()) {
            String validationMessage = validateNcFailureLevelPopupData(ncFailureLevelPopupDTOList.get(0), requestDTO.getModuleName());
            if(!isNullorEmpty(validationMessage)) {
                response.setMessage(validationMessage);
                response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
            }
        }

        response.setNcFailureLevelPopupDTOList(ncFailureLevelPopupDTOList);
        return response;
    }

    public List<NcFailureLevelPopup> getNcFailureLevelPopupLatestRevision (TipPopupRequestDTO requestDTO) {
        List<NcFailureLevelPopup> ncFailureLevelPopupList = codeMaintenanceUtilDAO.getTipPopupData(NcFailureLevelPopup.class,
                tipPopupMapUtilService.getCommonNcPopupDataFetchMap(requestDTO),
                "ncsn", requestDTO.getModuleSn());

        if (ListUtils.isListNullOrEmpty(ncFailureLevelPopupList)) {
            if(!isNull(requestDTO.getLineNumber()) && requestDTO.getLineNumber() > 0) {
                Long lineNumber = requestDTO.getLineNumber();
                requestDTO.setLineNumber(0L);
                ncFailureLevelPopupList = codeMaintenanceUtilDAO.getTipPopupData(NcFailureLevelPopup.class,
                        tipPopupMapUtilService.getCommonNcPopupDataFetchMap(requestDTO),
                        "ncsn", requestDTO.getModuleSn());

                requestDTO.setLineNumber(lineNumber);
                ncFailureLevelPopupList.forEach(data -> {
                    data.setLineNumber(lineNumber);
                    data.setRevision(0L);
                    data.setNcFailureLevelPopupPk(0);
                });
            }
        }

        return ncFailureLevelPopupList;
    }

    public List<NcFailureLevelPopup> getNcFailureLevelPopupHistList (TipPopupRequestDTO requestDTO) {
        Map<String, BaseDAO.OrderType> orderList = new HashMap<>();
        orderList.put("revision", BaseDAO.OrderType.ORDER_BY_ASC);
        orderList.put("ncLetter", BaseDAO.OrderType.ORDER_BY_ASC);

        List<NcFailureLevelPopupHist> ncFailureLevelPopupHistList =  codeMaintenanceUtilDAO.getTipPopupData(NcFailureLevelPopupHist.class,
                tipPopupMapUtilService.getCommonNcPopupDataFetchMap(requestDTO),
                "ncsn", requestDTO.getModuleSn(), orderList);

        List<NcFailureLevelPopup> ncFailureLevelPopupList = ncFailureLevelPopupHistList.stream().map(hist -> {
            NcFailureLevelPopup popup = new NcFailureLevelPopup();
            BeanUtils.copyProperties(hist, popup);
            return popup;
        }).collect(Collectors.toList());

        return ncFailureLevelPopupList;
    }

    private NcFailureLevelPopupDTO setDefaultValuesForFailureLevelPopup (TipPopupRequestDTO requestDTO) {
        NcFailureLevelPopupDTO ncFailureLevelPopupDTO = new NcFailureLevelPopupDTO();

        ncFailureLevelPopupDTO.setNcLetter(requestDTO.getLetter());
        ncFailureLevelPopupDTO.setLineNumber(requestDTO.getLineNumber() != null? requestDTO.getLineNumber(): 0);
        ncFailureLevelPopupDTO.setLetterAndLine(requestDTO.getLetter() + ncFailureLevelPopupDTO.getLineNumber());
        ncFailureLevelPopupDTO.setBusinessUnit(requestDTO.getBusinessUnit());
        ncFailureLevelPopupDTO.setNcsn(requestDTO.getModuleSn());
        ncFailureLevelPopupDTO.setCompLvlFaultCorrected("O");
        ncFailureLevelPopupDTO.setAddCommentsMtsn(0);
        ncFailureLevelPopupDTO.setCompLvlFailureMtsn(0);
        ncFailureLevelPopupDTO.setSubLvlFailureMtsn(0);

        return ncFailureLevelPopupDTO;
    }

    private void setCommentsAndCodesDesc (NcFailureLevelPopupDTO ncFailureLevelPopupDTO, TipPopupRequestDTO requestDTO) {
        if (!requestDTO.isFromReport()) {
            if (!isNullorEmpty(ncFailureLevelPopupDTO.getSubLvlDefectCode())) {
                GDefectCodes defectCodes = defectCodesDAO.getDefectCode(ncFailureLevelPopupDTO.getSubLvlDefectCode(), requestDTO.getBusinessUnit());
                ncFailureLevelPopupDTO.setSubLvlDefectCodeDesc(defectCodes.getDefLongDesc());
            }
            if (!isNullorEmpty(ncFailureLevelPopupDTO.getSubLvlCauseCode())) {
                GCauseCodes causeCodes = gCauseCodesDAO.getCauseCode(ncFailureLevelPopupDTO.getSubLvlCauseCode(), Arrays.asList(requestDTO.getBusinessUnit()));
                ncFailureLevelPopupDTO.setSubLvlCauseCodeDesc(causeCodes.getCauseLongDesc());
            }
            if (!isNullorEmpty(ncFailureLevelPopupDTO.getCompLvlDefectCode())) {
                GDefectCodes defectCodes = defectCodesDAO.getDefectCode(ncFailureLevelPopupDTO.getCompLvlDefectCode(), requestDTO.getBusinessUnit());
                ncFailureLevelPopupDTO.setCompLvlDefectCodeDesc(defectCodes.getDefLongDesc());
            }
            if (ncFailureLevelPopupDTO.getSubLvlFailureMtsn() > 0) {
                String memoText = memoService.getMemoText(new MemoRequestDTO(requestDTO.getModuleName(), "A", ncFailureLevelPopupDTO.getSubLvlFailureMtsn() ),
                        ncFailureLevelPopupDTO.getBusinessUnit()).getText();
                ncFailureLevelPopupDTO.setSubLvlFailureDesc(memoText);
            }
            if (ncFailureLevelPopupDTO.getCompLvlFailureMtsn() > 0) {
                String memoText = memoService.getMemoText(new MemoRequestDTO(requestDTO.getModuleName(), "A", ncFailureLevelPopupDTO.getCompLvlFailureMtsn() ),
                        ncFailureLevelPopupDTO.getBusinessUnit()).getText();
                ncFailureLevelPopupDTO.setCompLvlFailureDesc(memoText);
            }
            if (ncFailureLevelPopupDTO.getAddCommentsMtsn() > 0) {
                String memoText = memoService.getMemoText(new MemoRequestDTO(requestDTO.getModuleName(), "A", ncFailureLevelPopupDTO.getAddCommentsMtsn() ),
                        ncFailureLevelPopupDTO.getBusinessUnit()).getText();
                ncFailureLevelPopupDTO.setAdditionalCommentText(memoText);
            }

            if (!requestDTO.getFromAuditTrail()) {
                ncFailureLevelPopupDTO.setAddCommentsRevised("F");
                ncFailureLevelPopupDTO.setCompLvlFailureRevised("F");
                ncFailureLevelPopupDTO.setSubLvlFailureRevised("F");

                Ncline ncline = nonconformanceDAO.getNcline(ncFailureLevelPopupDTO.getNcsn(), ncFailureLevelPopupDTO.getNcLetter(), ncFailureLevelPopupDTO.getBusinessUnit());
                if (ncline != null && ncline.getNclineMtsn() != null && ncline.getNclineMtsn() > 0) {
                    String memoText = memoService.getMemoText(new MemoRequestDTO(requestDTO.getModuleName(), "A", ncline.getNclineMtsn()),
                            ncFailureLevelPopupDTO.getBusinessUnit()).getText();
                    ncFailureLevelPopupDTO.setUnitLevelFailureComment(memoText);
                }
            }
        }

        switch(ncFailureLevelPopupDTO.getCompLvlFaultCorrected()) {
            case "O":
                ncFailureLevelPopupDTO.setCompLvlfaultCorrectedDesc("(Unknown)");
                break;
            case "Y":
                ncFailureLevelPopupDTO.setCompLvlfaultCorrectedDesc("(Yes)");
                break;
            case "N":
                ncFailureLevelPopupDTO.setCompLvlfaultCorrectedDesc("(No)");
                break;
            default:
                break;
        }
    }


    public BaseDTO saveNcFailureLevelPopupData (TipPopupRequestResponseDTO request) {
        List<NcFailureLevelPopupDTO> ncFailureLevelPopupDTOList = request.getNcFailureLevelPopupDTOList();

        for (NcFailureLevelPopupDTO ncFailureLevelPopupDTO : ncFailureLevelPopupDTOList) {
            NcFailureLevelPopup ncFailureLevelPopup = new NcFailureLevelPopup();
            this.saveNcFailureLevelPopupComments(ncFailureLevelPopupDTO, request.getModuleType());
            BeanUtils.copyProperties(ncFailureLevelPopupDTO, ncFailureLevelPopup);

            //validate NC Failure Level Popup Data
            String validationMessage = validateNcFailureLevelPopupData(ncFailureLevelPopup, request.getModuleType());
            if(!isNullorEmpty(validationMessage)){
                BaseDTO baseDTO = new BaseDTO();
                baseDTO.setMessage(validationMessage);
                return baseDTO;
            }

            ncFailureLevelPopup.setRevision(ncFailureLevelPopupDTO.getRevision() + 1);
            ncFailureLevelPopup.setWhoModified(userInfo.getLoginId());
            ncFailureLevelPopup.setDateModified(dateUtils.getCurrentUTCDate());

            codeMaintenanceUtilDAO.saveOrUpdateWithHist(ncFailureLevelPopup, new NcFailureLevelPopupHist());
        }

        return new BaseDTO();
    }

    private void saveNcFailureLevelPopupComments (NcFailureLevelPopupDTO ncFailureLevelPopupDTO, String moduleType) {
        if(!isNullorEmpty(ncFailureLevelPopupDTO.getAddCommentsRevised()) && ncFailureLevelPopupDTO.getAddCommentsRevised().equalsIgnoreCase("T")) {
            long newMtsn = memoService.saveMemo(moduleType, ncFailureLevelPopupDTO.getBusinessUnit(), ncFailureLevelPopupDTO.getAdditionalCommentText(), 0L);
            ncFailureLevelPopupDTO.setAddCommentsMtsn(newMtsn);
        }

        if(!isNullorEmpty(ncFailureLevelPopupDTO.getCompLvlFailureRevised()) && ncFailureLevelPopupDTO.getCompLvlFailureRevised().equalsIgnoreCase("T")) {
            long newMtsn = memoService.saveMemo(moduleType, ncFailureLevelPopupDTO.getBusinessUnit(), ncFailureLevelPopupDTO.getCompLvlFailureDesc(), 0L);
            ncFailureLevelPopupDTO.setCompLvlFailureMtsn(newMtsn);
        }

        if(!isNullorEmpty(ncFailureLevelPopupDTO.getSubLvlFailureRevised()) && ncFailureLevelPopupDTO.getSubLvlFailureRevised().equalsIgnoreCase("T")) {
            long newMtsn = memoService.saveMemo(moduleType, ncFailureLevelPopupDTO.getBusinessUnit(), ncFailureLevelPopupDTO.getSubLvlFailureDesc(), 0L);
            ncFailureLevelPopupDTO.setSubLvlFailureMtsn(newMtsn);
        }
    }

    private String validateNcFailureLevelPopupData(NcFailureLevelPopup ncFailureLevelPopup, String moduleType) {
        List<String> businessUnits = businessUnitService.getBusinessUnitList(ncFailureLevelPopup.getBusinessUnit());
        String validationMessage = PropertyUtil.getString("SUB_ASSEMBLY_LEVEL_FAILURE_VALIDATION_MESSAGE");
        if(!isNullorEmpty(ncFailureLevelPopup.getSubLvlDefectCode())) {
            GDefectCodes gDefectCodes = defectCodesDAO.getDefectCode(moduleType, ncFailureLevelPopup.getSubLvlDefectCode(), businessUnits);
            if(isNull(gDefectCodes) || !"A".equals(gDefectCodes.getRStatus())) {
                validationMessage = validationMessage.replace("%1%", PropertyUtil.getString("DEFECT_CODE"));
                return validationMessage;
            }
        }
        if (!isNullorEmpty(ncFailureLevelPopup.getSubLvlCauseCode())){
            GCauseCodes causeCode = gCauseCodesDAO.getCauseCode(ncFailureLevelPopup.getSubLvlCauseCode(), businessUnits);
            if(isNull(causeCode) || !"A".equals(causeCode.getRStatus())) {
                validationMessage = validationMessage.replace("%1%", PropertyUtil.getString("CAUSE_CODE"));
                return validationMessage;
            }
        }
        if (!isNullorEmpty(ncFailureLevelPopup.getSubLvlPartNumber())){
            GItemMaster itemMaster = itemDAO.getItemMaster(ncFailureLevelPopup.getSubLvlPartNumber(), businessUnits);
            if(isNull(itemMaster) || !"A".equals(itemMaster.getRStatus())) {
                validationMessage = validationMessage.replace("%1%", PropertyUtil.getString("PART_NUMBER"));
                return validationMessage;
            }
        }
        validationMessage = PropertyUtil.getString("COMPONENT_LEVEL_FAILURE_VALIDATION_MESSAGE");
        if (!isNullorEmpty(ncFailureLevelPopup.getCompLvlDefectCode())){
            GDefectCodes gDefectCodes = defectCodesDAO.getDefectCode(moduleType, ncFailureLevelPopup.getCompLvlDefectCode(), businessUnits);
            if(isNull(gDefectCodes) || !"A".equals(gDefectCodes.getRStatus())) {
                validationMessage = validationMessage.replace("%1%", PropertyUtil.getString("DEFECT_CODE"));
                return validationMessage;
            }
        }
        if (!isNullorEmpty(ncFailureLevelPopup.getCompLvlPartNumber())){
            GItemMaster itemMaster = itemDAO.getItemMaster(ncFailureLevelPopup.getCompLvlPartNumber(), businessUnits);
            if(isNull(itemMaster) || !"A".equals(itemMaster.getRStatus())) {
                validationMessage = validationMessage.replace("%1%", PropertyUtil.getString("PART_NUMBER"));
                return validationMessage;
            }
        }
        return null;
    }

    public NcSerialMasterListResponseDTO getNcSerialDispListWithLetterLine(NcSerialCreateListDTO req){
        NcSerialMasterListResponseDTO response = new NcSerialMasterListResponseDTO();
        long ncsn = req.getNcSerailCreateList().get(0).getNcsn();
        String businessUnit = req.getNcSerailCreateList().get(0).getBusinessUnit();
        List <Long> ncTransactSnList = new ArrayList<>();

        for(NcSerialCreateDTO ncSerial: req.getNcSerailCreateList()) {
            ncTransactSnList.add(ncSerial.getNcTransactSn());
        }

        List<NcSerialDisp> ncSerialDispList = nonconformanceDAO.getNcSerialDispListByNcTransactSn(ncsn, ncTransactSnList, businessUnit);

        response.setNcSerialDispList(ncSerialDispList);
        return response;
    }

    private void populateDfltValsForNcGenericPopup10(List<NcGenericPop10> ncGenericPopup10List, TipPopupRequestResponseDTO response) {
        List<GDllCodes> gDllCodesForNcGenericPopup10 = gDllCodesDao.getDefaultGDllCodesByCodeTypeSn(
                Arrays.asList(EnumTypes.G_DLL_CODE_TYPE_SN.NC_PREDISP_POPUP_9_POST_MORTEM_ANALYSIS_CODE.getValue()),
                userInfo.getBusinessUnit());
        String postMortemAnalysisCode = !ListUtils.isListNullOrEmpty(gDllCodesForNcGenericPopup10)
                ? gDllCodesForNcGenericPopup10.get(0).getCodeId() : null;
        boolean containsDefault = false;
        for (NcGenericPop10 ncGenericPop10: ncGenericPopup10List) {
            if (isNullorEmpty(ncGenericPop10.getPostMortemCode())) {
                ncGenericPop10.setPostMortemCode(postMortemAnalysisCode);
                containsDefault = true;
            }
        }
        response.setContainsDefault(containsDefault);
    }

    /**
     * Validates and populates default values for not-null fields in NclineD before saving.
     * This method ensures all required fields are populated to prevent database constraint violations.
     *
     * @param nclineD The NclineD object to validate and populate
     * @param ncsn The NC serial number 
     * @param ncLetter The NC letter
     * @param lineNumber The line number
     * @param businessUnit The business unit
     */
    private void validateAndPopulateNcLineDRequiredFields(NclineD nclineD, Long ncsn, String ncLetter, Long lineNumber, String businessUnit) {
        // Populate required fields that might be null
        if ( isNull(nclineD.getNcsn())) {
            nclineD.setNcsn(ncsn);
        }
        
        if (isNullorEmpty(nclineD.getNcLetter())) {
            nclineD.setNcLetter(ncLetter);
        }
        
        if ( isNull(nclineD.getLineNumber())) {
            nclineD.setLineNumber(lineNumber);
        }
        
        if (isNullorEmpty(nclineD.getBusinessUnit())) {
            nclineD.setBusinessUnit(businessUnit);
        }
        
        // Set default values for boolean-like flags if not populated
        if (isNullorEmpty(nclineD.getPopupComplete())) {
            nclineD.setPopupComplete("F");
        }
        
        if (isNull(nclineD.getAttachmentGrp())) {
            nclineD.setAttachmentGrp(0L);
        }
        
        if (isNull(nclineD.getRevision())) {
            nclineD.setRevision(1L);
        }
        
        if (isNullorEmpty(nclineD.getIsTextRevised())) {
            nclineD.setIsTextRevised("F");
        }
        
        if (isNullorEmpty(nclineD.getIsPopupRevised())) {
            nclineD.setIsPopupRevised("F");
        }
        
        if (isNullorEmpty(nclineD.getIsAttachmentRevised())) {
            nclineD.setIsAttachmentRevised("F");
        }
        
        if (isNullorEmpty(nclineD.getDetailTaskPlanReq())) {
            nclineD.setDetailTaskPlanReq("F");
        }
        
        if (isNullorEmpty(nclineD.getIsLetterDeleted())) {
            nclineD.setIsLetterDeleted("F");
        }
        
        if (isNull(nclineD.getAttachmentGrpInvestigation())) {
            nclineD.setAttachmentGrpInvestigation(0L);
        }
        
        if (isNullorEmpty(nclineD.getIsInvestTextRevised())) {
            nclineD.setIsInvestTextRevised("F");
        }
        
        if (isNullorEmpty(nclineD.getIsInvestAttachmentRevised())) {
            nclineD.setIsInvestAttachmentRevised("F");
        }
    }

    public TipPopupRequestResponseDTO getNcDeviceHistoryPopupData(TipPopupRequestDTO request) {
        TipPopupRequestResponseDTO response = new TipPopupRequestResponseDTO();
        List<NcDeviceHistoryPopup> ncDeviceHistoryPopupList;
        
        if(!isNull(request.getFromAuditTrail()) && request.getFromAuditTrail()) {
            Map<String, BaseDAO.OrderType> orderList = new HashMap<>();
            orderList.put("revision", BaseDAO.OrderType.ORDER_BY_DESC);
            List<NcDeviceHistoryPopupHist> ncDeviceHistoryPopupHistList = codeMaintenanceUtilDAO.getTipPopupData(
                    NcDeviceHistoryPopupHist.class,
                    tipPopupMapUtilService.getCommonNcPopupDataFetchMap(request),
                    "ncsn",
                    request.getModuleSn(),
                    orderList);
            if(!ListUtils.isListNullOrEmpty(ncDeviceHistoryPopupHistList)){
                ncDeviceHistoryPopupList = new ArrayList<>();
                for(NcDeviceHistoryPopupHist ncDeviceHistoryPopupHist: ncDeviceHistoryPopupHistList){
                    NcDeviceHistoryPopup ncDeviceHistoryPopup = new NcDeviceHistoryPopup();
                    copyProperties(ncDeviceHistoryPopupHist, ncDeviceHistoryPopup);
                    ncDeviceHistoryPopupList.add(ncDeviceHistoryPopup);
                }
                populateNcDeviceHistoryPopupComments(ncDeviceHistoryPopupList);
                populateComplaintCodeAndDesc(ncDeviceHistoryPopupList);
                response.setNcDeviceHistoryPopupList(ncDeviceHistoryPopupList);
            }
            return response;
        }
        
        ncDeviceHistoryPopupList = codeMaintenanceUtilDAO.getTipPopupData(NcDeviceHistoryPopup.class,
                tipPopupMapUtilService.getCommonNcPopupDataFetchMap(request),
                "ncsn", request.getModuleSn());
        if (ListUtils.isListNullOrEmpty(ncDeviceHistoryPopupList)) {
            NcDeviceHistoryPopup ncDeviceHistoryPopup = new NcDeviceHistoryPopup();
            if (!request.isFromReport()) {
                ncDeviceHistoryPopup.setNcLetter(request.getLetter());
                ncDeviceHistoryPopup.setBusinessUnit(request.getBusinessUnit());
                ncDeviceHistoryPopup.setNcsn(request.getModuleSn());
            }
            ncDeviceHistoryPopupList = new ArrayList<>();
            ncDeviceHistoryPopupList.add(ncDeviceHistoryPopup);
        } else if (request.isFromReport()) {
            for (NcDeviceHistoryPopup ncDeviceHistoryPopup : ncDeviceHistoryPopupList) {
                if (!isNull(ncDeviceHistoryPopup.getCommentsMtsn()) && ncDeviceHistoryPopup.getCommentsMtsn() > 0) {
                    ncDeviceHistoryPopup.setCommentsContent(reportService.getPrintableMemoTextDtoFromMtsn("NC", ncDeviceHistoryPopup.getBusinessUnit(), ncDeviceHistoryPopup.getCommentsMtsn()));
                }
            }
        }
        populateNcDeviceHistoryPopupComments(ncDeviceHistoryPopupList);
        populateComplaintCodeAndDesc(ncDeviceHistoryPopupList);
        response.setNcDeviceHistoryPopupList(ncDeviceHistoryPopupList);
        return response;
    }

    private void populateNcDeviceHistoryPopupComments(List<NcDeviceHistoryPopup> ncDeviceHistoryPopupList) {
        for (NcDeviceHistoryPopup ncDeviceHistoryPopup : ncDeviceHistoryPopupList) {
            if (!isNull(ncDeviceHistoryPopup.getCommentsMtsn()) && ncDeviceHistoryPopup.getCommentsMtsn() > 0) {
                MemoRequestDTO memoRequestDTO = new MemoRequestDTO("NC", "A", ncDeviceHistoryPopup.getCommentsMtsn(), ncDeviceHistoryPopup.getBusinessUnit());
                ncDeviceHistoryPopup.setCommentsText(memoService.getMemoText(memoRequestDTO, ncDeviceHistoryPopup.getBusinessUnit()).getText());
            }
        }
    }

    private void populateComplaintCodeAndDesc(List<NcDeviceHistoryPopup> ncDeviceHistoryPopupList) {
        for (NcDeviceHistoryPopup ncDeviceHistoryPopup : ncDeviceHistoryPopupList) {
            Nonconform nonconform = nonconformanceDAO.getNonconformance(ncDeviceHistoryPopup.getNcsn(), ncDeviceHistoryPopup.getBusinessUnit());
            
            if (nonconform != null && "CH".equals(nonconform.getModLinkFrom())) {
                List<ChComplaint> complaints = complaintHandlingDAO.getChComplaints(nonconform.getModLinkSn(), ncDeviceHistoryPopup.getBusinessUnit());
                ChComplaint complaint = complaints.stream()
                        .filter(c -> "A".equals(c.getChLetter()))
                        .findFirst().orElse(null);
                
                if (!isNull(complaint) && !isNullorEmpty(complaint.getComplaintCode())) {
                    List<String> businessUnits = Arrays.asList(ncDeviceHistoryPopup.getBusinessUnit());
                    GComplaintCode complaintCodeObj = gComplaintCodeDAO.getComplaintCode(complaint.getComplaintCode(), businessUnits);
                    
                    ncDeviceHistoryPopup.setComplaintCode(complaint.getComplaintCode());
                    ncDeviceHistoryPopup.setComplaintDesc(complaintCodeObj != null ? complaintCodeObj.getComplaintDesc() : null);
                }
            }
        }
    }

    public BaseDTO saveNcDeviceHistoryPopupData(TipPopupRequestResponseDTO request) {
        List<NcDeviceHistoryPopup> ncDeviceHistoryPopupList = request.getNcDeviceHistoryPopupList();

        for (NcDeviceHistoryPopup ncDeviceHistoryPopup : ncDeviceHistoryPopupList) {
            if (!isNullorEmpty(ncDeviceHistoryPopup.getInvestAssignedTo())) {
                ResultAndMessage loginIdValidation = validationService.validateLoginidBum(ncDeviceHistoryPopup.getInvestAssignedTo(), ncDeviceHistoryPopup.getBusinessUnit(), ValidationType.NullAllow);
                if (!loginIdValidation.isSuccessful) {
                    BaseDTO errorResponse = new BaseDTO();
                    errorResponse.setMessage("ENTER_VALID_VARIABLE:ASSIGNED_TO");
                    return errorResponse;
                }
            }
            NcDeviceHistoryPopupHist ncDeviceHistoryPopupHist = new NcDeviceHistoryPopupHist();
            ncDeviceHistoryPopup.setRevision(this.getNextRevisionForNcDeviceHistoryPopup(ncDeviceHistoryPopup));
            ncDeviceHistoryPopup.setDateModified(dateUtils.getCurrentUTCDate());
            ncDeviceHistoryPopup.setWhoModified(userInfo.getLoginId());
            
            if("T".equalsIgnoreCase(ncDeviceHistoryPopup.getIsCommentsRevised())){
                ncDeviceHistoryPopup.setCommentsMtsn(memoService.saveMemo(request.getModuleType(), ncDeviceHistoryPopup.getBusinessUnit(), ncDeviceHistoryPopup.getCommentsText(), 0L));
            }

            codeMaintenanceUtilDAO.saveOrUpdate(ncDeviceHistoryPopup);
            copyProperties(ncDeviceHistoryPopup, ncDeviceHistoryPopupHist);
            codeMaintenanceUtilDAO.saveOrUpdate(ncDeviceHistoryPopupHist);
        }
        return new BaseDTO();
    }

    private long getNextRevisionForNcDeviceHistoryPopup(NcDeviceHistoryPopup popupObj) {
        if(popupObj.getRevision() > 0) {
            return popupObj.getRevision() + 1; // when we have saved some data for the letter and line
        }
        List<NcDeviceHistoryPopup> otherLines = codeMaintenanceUtilDAO.getTipPopupData(
                NcDeviceHistoryPopup.class,
                Map.of("ncsn", popupObj.getNcsn(), "businessUnit", popupObj.getBusinessUnit()),
                "ncsn",
                popupObj.getNcsn()
        );
        if(ListUtils.isListNullOrEmpty(otherLines)) {
            return 1; // when we are creating a new revision for a letter and no lines exist yet
        }
        // when we are creating new revision for a line, and other lines exist for the letter
        return otherLines.stream().mapToLong(NcDeviceHistoryPopup::getRevision).max().orElse(0) + 1;
    }

    public TipPopupRequestResponseDTO getNcGenericPop4Data(TipPopupRequestDTO request) {
        TipPopupRequestResponseDTO response = new TipPopupRequestResponseDTO();
        List<NcGenericPop4DTO> ncGenericPop4List = new ArrayList<>();
        
        try {
            // Step 1: Get NONCONFORM using NCSN and BU using existing DAO method
            Long ncsn = request.getModuleSn();
            String businessUnit = request.getBusinessUnit();
            
            Nonconform nonconform = nonconformanceDAO.getNonconformance(ncsn, businessUnit);
            if (isNull(nonconform)) {
                return createEmptyResponse(request);
            }
            
            String status = nonconform.getNcStatus();
            
            // Step 2: Get all line, letter and defect codes from NCLINE table
            List<Ncline> nclineList = nonconformanceDAO.getNclines(ncsn, businessUnit);
            if (ListUtils.isListNullOrEmpty(nclineList)) {
                return createEmptyResponse(request);
            }
            
            // Step 3: Get all NC_GENERIC_POP1 records using NCSN
            Map<String, Object> commonNcPopupDataFetchMap = tipPopupMapUtilService.getCommonNcPopupDataFetchMap(request);
            if (commonNcPopupDataFetchMap.containsKey("lineNumber")) {
                Object value = commonNcPopupDataFetchMap.remove("lineNumber"); // remove old key
                commonNcPopupDataFetchMap.put("ncLine", value);            // insert with new key
            }
            List<NcGenericPop1> allNcGenericPop1List = codeMaintenanceUtilDAO.getTipPopupData(NcGenericPop1.class,
                    commonNcPopupDataFetchMap,
                    "ncsn", ncsn);
            
            // Step 4: Process based on data availability in NCLINE_D
            // First check if there's data in NCLINE_D, if yes use disposition/closure logic, otherwise use other logic
            ncGenericPop4List = processNcGenericPop4Data(ncsn, businessUnit, allNcGenericPop1List, nclineList, request);
            
            // Handle empty results
            if (ListUtils.isListNullOrEmpty(ncGenericPop4List)) {
                return createEmptyResponse(request);
            }
            
        } catch (Exception e) {
            logger.error("Error in getNcGenericPop4Data: ", e);
            response.setMessage(PropertyUtil.getString("ERROR_ENCOUNTERED"));
        }

        response.setNcGenericPop4List(ncGenericPop4List);
        return response;
    }
    
    private TipPopupRequestResponseDTO createEmptyResponse(TipPopupRequestDTO request) {
        TipPopupRequestResponseDTO response = new TipPopupRequestResponseDTO();
        List<NcGenericPop4DTO> ncGenericPop4List = new ArrayList<>();
        
        if (!request.isFromReport()) {
            NcGenericPop4DTO dto = new NcGenericPop4DTO();
            dto.setNcLetter(request.getLetter());
            dto.setBusinessUnit(request.getBusinessUnit());
            dto.setNcsn(request.getModuleSn());
            ncGenericPop4List.add(dto);
        } else {
            NcGenericPop4DTO dto = new NcGenericPop4DTO();
            ncGenericPop4List.add(dto);
        }
        
        response.setNcGenericPop4List(ncGenericPop4List);
        return response;
    }
    
    private List<NcGenericPop4DTO> processNcGenericPop4Data(Long ncsn, String businessUnit,
                                                   List<NcGenericPop1> allNcGenericPop1List, 
                                                   List<Ncline> nclineList, TipPopupRequestDTO request) {
        List<NcGenericPop4DTO> result = new ArrayList<>();
        
        // Step 1: First check if there's data in NCLINE_D table
        List<NclineD> nclineDList = nonconformanceDAO.getNclinesD(ncsn, businessUnit);
        
        if (!ListUtils.isListNullOrEmpty(nclineDList)) {
            // NCLINE_D has data - use disposition/closure logic (match letter + line)
            // For report generation, filter by request letter if specified
            if (request.isFromReport() && !isNullorEmpty(request.getLetter())) {
                nclineDList = nclineDList.stream()
                        .filter(nclineD -> request.getLetter().equals(nclineD.getNcLetter()))
                        .collect(Collectors.toList());
            }
            
            boolean isRecordShowingFirstTime = false;
            for (NclineD nclineD : nclineDList) {
                // Get defect code from NCLINE table by matching letter
                String defectCode = nclineList.stream()
                        .filter(ncline -> nclineD.getNcLetter().equals(ncline.getNcLetter()))
                        .findFirst()
                        .map(Ncline::getDefectCode)
                        .orElse(null);
                
                // Find matching NC_GENERIC_POP1 records by ncsn, letter and line
                NcGenericPop4DTO dto = new NcGenericPop4DTO();
                Optional<NcGenericPop1> foundPop1 = allNcGenericPop1List.stream()
                        .filter(pop1 -> nclineD.getNcLetter().equals(pop1.getNcLetter()) &&
                                ((pop1.getNcLine() == 0 && nclineD.getLineNumber() == 1) ||
                                 (nclineD.getLineNumber() == pop1.getNcLine())))
                        .findFirst();

                boolean foundExistingRecord = foundPop1.isPresent();
                if (foundExistingRecord) {
                    copyProperties(foundPop1.get(), dto);
                }
                
                // For reports, only add if we found existing NC_GENERIC_POP1 record
                if (request.isFromReport() && !foundExistingRecord) {
                    continue; // Skip this record for reports if no existing NC_GENERIC_POP1 found
                }
                
                if (dto.getNcLine() == 0) {
                    isRecordShowingFirstTime = true;
                }
                dto.setNcsn(ncsn);
                dto.setBusinessUnit(nclineD.getBusinessUnit());
                dto.setNcLetter(nclineD.getNcLetter());
                dto.setNcLine(nclineD.getLineNumber());
                dto.setCauseCode(nclineD.getCauseCode()); // Cause code from NCLINE_D
                dto.setDefectCode(defectCode);
                result.add(dto);
            }
            
            // Only save new records for UI, not for reports
            if (!request.isFromReport() && (isRecordShowingFirstTime || allNcGenericPop1List.isEmpty())) {
                for (NcGenericPop4DTO ncGenericPop4DTO : result) {
                    // Convert NcGenericPop4DTO back to NcGenericPop1 for saving
                    NcGenericPop1 ncGenericPop1 = new NcGenericPop1();
                    copyProperties(ncGenericPop4DTO, ncGenericPop1);
                    codeMaintenanceUtilDAO.saveOrUpdate(ncGenericPop1);
                    ncGenericPop4DTO.setNcGenericPop1Pk(ncGenericPop1.getNcGenericPop1Pk());
                }
            }
            
        } else {
            // NCLINE_D is empty - use other tabs logic (match letter only, set line = 0)
            // For report generation, filter by request letter if specified
            List<Ncline> filteredNclineList = nclineList;
            if (request.isFromReport() && !isNullorEmpty(request.getLetter())) {
                filteredNclineList = nclineList.stream()
                        .filter(ncline -> request.getLetter().equals(ncline.getNcLetter()))
                        .toList();
            }
            
            for (Ncline ncline : filteredNclineList) {
                String causeCode = getCauseCodeByTab(request.getTabName(), ncsn, businessUnit, ncline.getNcLetter());
                // Find matching NC_GENERIC_POP1 records by ncsn and letter only
                NcGenericPop4DTO dto = new NcGenericPop4DTO();
                Optional<NcGenericPop1> foundPop1 = allNcGenericPop1List.stream()
                        .filter(pop1 -> ncline.getNcLetter().equals(pop1.getNcLetter()))
                        .findFirst();

                boolean foundExistingRecord = foundPop1.isPresent();
                if (foundExistingRecord) {
                    copyProperties(foundPop1.get(), dto);
                }
                
                // For reports, only add if we found existing NC_GENERIC_POP1 record
                if (request.isFromReport() && !foundExistingRecord) {
                    continue; // Skip this record for reports if no existing NC_GENERIC_POP1 found
                }
                
                dto.setNcsn(ncsn);
                dto.setBusinessUnit(ncline.getBusinessUnit());
                dto.setNcLetter(ncline.getNcLetter());
                dto.setNcLine(0L); // Set line to 0 when looping on NCLINE
                dto.setDefectCode(ncline.getDefectCode());
                dto.setCauseCode(causeCode);
                result.add(dto);
            }
        }

        return result;
    }

    
    private String getCauseCodeByTab(String tabName, Long ncsn, String businessUnit, String ncLetter) {
        if ("Identification".equalsIgnoreCase(tabName) || "PreDisposition".equalsIgnoreCase(tabName)|| "Discrepancy".equalsIgnoreCase(tabName)) {
            // Get cause code from NCLINE table for Identification/PreDisposition tabs
            Ncline ncline = nonconformanceDAO.getNcline(ncsn, ncLetter, businessUnit);
            return ncline != null ? ncline.getCauseCode() : null;

        } else if ("Disposition".equalsIgnoreCase(tabName) || "Closure".equalsIgnoreCase(tabName)) {
            // Get cause code from NCLINE_D table for Disposition/Closure tabs
            List<NclineD> nclineDList = nonconformanceDAO.getNclinesD(ncsn, businessUnit);
            return nclineDList.stream()
                    .filter(nclineD -> ncLetter.equals(nclineD.getNcLetter()))
                    .findFirst()
                    .map(NclineD::getCauseCode)
                    .orElse(null);

        } else if ("CauseCorrectiveAction".equalsIgnoreCase(tabName)) {
            // Get cause code from NCLINE_C table for Cause/Corrective Action tab
            List<NclineC> nclineCList = nonconformanceDAO.getNclinesCaCo(ncsn, businessUnit);
            return nclineCList.stream()
                    .filter(nclineC -> ncLetter.equals(nclineC.getNcLetter()))
                    .findFirst()
                    .map(NclineC::getCaCode) // CA_CODE field
                    .orElse(null);
        }
        return null;
    }

    public BaseDTO saveNcGenericPop4Data(TipPopupRequestResponseDTO request) {
        /// Application uses NC_GENERIC_POP1 table for NC Generic Popup 4
        List<NcGenericPop4DTO> ncGenericPop4List = request.getNcGenericPop4List();

        for (NcGenericPop4DTO ncGenericPop4DTO : ncGenericPop4List) {
            // Convert NcGenericPop4DTO back to NcGenericPop1 for saving
            NcGenericPop1 ncGenericPop1 = new NcGenericPop1();
            copyProperties(ncGenericPop4DTO, ncGenericPop1);
            codeMaintenanceUtilDAO.saveOrUpdate(ncGenericPop1);
        }
        return new BaseDTO();
    }
}
