// LINT_TAG 988E4850CF89C77A306F78639EF47C7E9CC2D819E994AF68366D8D3A54E9A650
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.tiptech.tipqadatamodel.dao.AttachmentsDAO;
import com.tiptech.tipqadatamodel.dao.BaseDAO;
import com.tiptech.tipqadatamodel.enums.PostProcessingFieldMapping;
import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.dao.CustomerDAO;
import com.tiptech.tipqadatamodel.dao.GSetupDAO;
import com.tiptech.tipqadatamodel.dao.GtAssetToStockRoomRelDAO;
import com.tiptech.tipqadatamodel.dao.GtCalCriteriaSpecificCalibrationDAO;
import com.tiptech.tipqadatamodel.dao.GtCalRecordDAO;
import com.tiptech.tipqadatamodel.dao.GtCalStdUsedDAO;
import com.tiptech.tipqadatamodel.dao.GtCommCritDAO;
import com.tiptech.tipqadatamodel.dao.GtConsumablesDAO;
import com.tiptech.tipqadatamodel.dao.GtCustTransDAO;
import com.tiptech.tipqadatamodel.dao.GtIntervalResultDAO;
import com.tiptech.tipqadatamodel.dao.GtInventoryDAO;
import com.tiptech.tipqadatamodel.dao.GtLocationDAO;
import com.tiptech.tipqadatamodel.dao.GtMasterDAO;
import com.tiptech.tipqadatamodel.dao.GtPreventMaintenanceDAO;
import com.tiptech.tipqadatamodel.dao.GtProcessDAO;
import com.tiptech.tipqadatamodel.dao.GtProgramToLoginDAO;
import com.tiptech.tipqadatamodel.dao.GtResultToolUsageDAO;
import com.tiptech.tipqadatamodel.dao.GtRrHeaderDAO;
import com.tiptech.tipqadatamodel.dao.GtStatusDAO;
import com.tiptech.tipqadatamodel.dao.GtStdUsedDAO;
import com.tiptech.tipqadatamodel.dao.GtStockRoomDAO;
import com.tiptech.tipqadatamodel.dao.GtToolFamilyDAO;
import com.tiptech.tipqadatamodel.dao.GtToolUseDAO;
import com.tiptech.tipqadatamodel.dao.SFEToolUsageDAO;
import com.tiptech.tipqadatamodel.domain.SFEToolUsage;
import com.tiptech.tipqadatamodel.dao.GtTransUseDAO;
import com.tiptech.tipqadatamodel.dao.GtTransactionsDAO;
import com.tiptech.tipqadatamodel.dao.GtTstStationDAO;
import com.tiptech.tipqadatamodel.dao.GtTypeDOA;
import com.tiptech.tipqadatamodel.dao.GtVendUseDAO;
import com.tiptech.tipqadatamodel.dao.MemosDAO;
import com.tiptech.tipqadatamodel.dao.NonconformanceDAO;
import com.tiptech.tipqadatamodel.dao.SecurityDAO;
import com.tiptech.tipqadatamodel.dao.SupplierDAO;
import com.tiptech.tipqadatamodel.dao.ToolDAO;
import com.tiptech.tipqadatamodel.dao.UtilDAO;
import com.tiptech.tipqadatamodel.dao.LocationDAO;
import com.tiptech.tipqadatamodel.dao.WorkOrderDAO;
import com.tiptech.tipqadatamodel.domain.AcGtAccess;
import com.tiptech.tipqadatamodel.domain.GSetup;
import com.tiptech.tipqadatamodel.domain.GVendor;
import com.tiptech.tipqadatamodel.domain.GWorkOrderOperationSteps;
import com.tiptech.tipqadatamodel.domain.GWorkOrders;
import com.tiptech.tipqadatamodel.domain.GtCalCriteria;
import com.tiptech.tipqadatamodel.domain.GtCalCriteriahst;
import com.tiptech.tipqadatamodel.domain.GtCalRecord;
import com.tiptech.tipqadatamodel.domain.GtCalResult;
import com.tiptech.tipqadatamodel.domain.GtCalStdUsed;
import com.tiptech.tipqadatamodel.domain.GtCommCrit;
import com.tiptech.tipqadatamodel.domain.GtCommToCrit;
import com.tiptech.tipqadatamodel.domain.GtConsumableUse;
import com.tiptech.tipqadatamodel.domain.GtConsumables;
import com.tiptech.tipqadatamodel.domain.GtCritRequiredTools;
import com.tiptech.tipqadatamodel.domain.GtCustTrans;
import com.tiptech.tipqadatamodel.domain.GtIntervalResult;
import com.tiptech.tipqadatamodel.domain.GtInventory;
import com.tiptech.tipqadatamodel.domain.GtInventoryTrans;
import com.tiptech.tipqadatamodel.domain.GtLocation;
import com.tiptech.tipqadatamodel.domain.GtMaster;
import com.tiptech.tipqadatamodel.domain.GtMasterHist;
import com.tiptech.tipqadatamodel.domain.GtMasterUsage;
import com.tiptech.tipqadatamodel.domain.GtNumResult;
import com.tiptech.tipqadatamodel.domain.GtPreventMaintenance;
import com.tiptech.tipqadatamodel.domain.GtPreventMaintenanceHist;
import com.tiptech.tipqadatamodel.domain.GtProgramToLogin;
import com.tiptech.tipqadatamodel.domain.GtResultToolUsage;
import com.tiptech.tipqadatamodel.domain.GtRrDetail;
import com.tiptech.tipqadatamodel.domain.GtRrHeader;
import com.tiptech.tipqadatamodel.domain.GtRrResults;
import com.tiptech.tipqadatamodel.domain.GtStatus;
import com.tiptech.tipqadatamodel.domain.GtStdUsed;
import com.tiptech.tipqadatamodel.domain.GtToolFamily;
import com.tiptech.tipqadatamodel.domain.GtToolUse;
import com.tiptech.tipqadatamodel.domain.GtTransUse;
import com.tiptech.tipqadatamodel.domain.GtTstStation;
import com.tiptech.tipqadatamodel.domain.GtType;
import com.tiptech.tipqadatamodel.domain.GtTypeExt;
import com.tiptech.tipqadatamodel.domain.GtTypeHist;
import com.tiptech.tipqadatamodel.domain.GtVendUse;
import com.tiptech.tipqadatamodel.domain.Nonconform;
import com.tiptech.tipqadatamodel.domain.StgGtCalRecord;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import com.tiptech.tipqadatamodel.domain.GLocationCodes;
import com.tiptech.tipqadatamodel.dto.AttachmentRequestDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.DeleteGtProcessRowRequestDTO;
import com.tiptech.tipqadatamodel.dto.FindFormAssetNumberRequestDTO;
import com.tiptech.tipqadatamodel.dto.FindFormCustomerRequestDTO;
import com.tiptech.tipqadatamodel.dto.FindFormCustomerResponseDTO;
import com.tiptech.tipqadatamodel.dto.GageRRAnalysisObj;
import com.tiptech.tipqadatamodel.dto.GageRRAnalysisQueryResonseDTO;
import com.tiptech.tipqadatamodel.dto.GetAssetStatusListRequestDTO;
import com.tiptech.tipqadatamodel.dto.GetCalRecordRequestDTO;
import com.tiptech.tipqadatamodel.dto.GetCalRecordResponseDTO;
import com.tiptech.tipqadatamodel.dto.GtAllowPairDTO;
import com.tiptech.tipqadatamodel.dto.GtAssetToStockRoomDTO;
import com.tiptech.tipqadatamodel.dto.GtCalCriteriaSpecificCalibrationRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtCalRecordFamilyDTO;
import com.tiptech.tipqadatamodel.dto.GtCalResultInfoObj;
import com.tiptech.tipqadatamodel.dto.GtCommonTransactionInDataDTO;
import com.tiptech.tipqadatamodel.dto.GtConsumablesListResponseDTO;
import com.tiptech.tipqadatamodel.dto.GtConsumablesSaveUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtConsumablesSaveUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.GtCriteriaDTO;
import com.tiptech.tipqadatamodel.dto.GtIntervalResultRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtInventorySaveUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtInventorySaveUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.GtIssuedToUpdateDTO;
import com.tiptech.tipqadatamodel.dto.GtMasterDeleteReactiveDTO;
import com.tiptech.tipqadatamodel.dto.GtMasterRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtPreventMaintenanceRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtPreviewCritRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtPreviewCritResponseDTO;
import com.tiptech.tipqadatamodel.dto.GtProcCalibResultsResponseDTO;
import com.tiptech.tipqadatamodel.dto.GtProcessInitDTO;
import com.tiptech.tipqadatamodel.dto.GtProcessResponseDTO;
import com.tiptech.tipqadatamodel.dto.GtResultToolUsageRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtResultToolUsageResponseDTO;
import com.tiptech.tipqadatamodel.dto.GtRrDetailsResultsDTO;
import com.tiptech.tipqadatamodel.dto.GtStdUsedReportResponseDTO;
import com.tiptech.tipqadatamodel.dto.GtTestStationReportResponseDTO;
import com.tiptech.tipqadatamodel.dto.GtToolFamilyRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtToolUsageDTO;
import com.tiptech.tipqadatamodel.dto.GtToolUsageSaveResponseDTO;
import com.tiptech.tipqadatamodel.dto.GtToolUseRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtTransRecordDTO;
import com.tiptech.tipqadatamodel.dto.GtTransactionInByEmployeeRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtTransactionInFromCustomerDTO;
import com.tiptech.tipqadatamodel.dto.GtTransactionInFromSupplierDTO;
import com.tiptech.tipqadatamodel.dto.GtTransactionInFromTransferDTO;
import com.tiptech.tipqadatamodel.dto.GtTransactionInTransferInDTO;
import com.tiptech.tipqadatamodel.dto.GtTransactionOutCvsDTO;
import com.tiptech.tipqadatamodel.dto.GtTransactionOutCvsListDTO;
import com.tiptech.tipqadatamodel.dto.GtTstStationRequestDTO;
import com.tiptech.tipqadatamodel.dto.PostProcessQuerySpecificDTO;
import com.tiptech.tipqadatamodel.dto.QueryOptionsDTO;
import com.tiptech.tipqadatamodel.dto.QueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.QuerySpecificDTO;
import com.tiptech.tipqadatamodel.dto.SaveUpdateGtProcessRequestDTO;
// RECONCILIATION: Import DTOs for selection validation
import com.tiptech.tipqadatamodel.dto.GtProcessSelectionValidationRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtProcessSelectionValidationResponseDTO;
import com.tiptech.tipqadatamodel.dto.GtProcessItemDTO;
import com.tiptech.tipqadatamodel.dto.StandardToolUsedHistoryResponseDTO;
import com.tiptech.tipqadatamodel.dto.StandardToolUsedResponseList;
import com.tiptech.tipqadatamodel.dto.gtToolCriteriaDTO;
import com.tiptech.tipqadatamodel.dto.gtToolCriteriaSaveDTO;
import com.tiptech.tipqadatamodel.dto.GtAssetUsageListResponseDTO;
import com.tiptech.tipqadatamodel.dto.GtAssetUsageListSaveDeleteRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtResultToolUsageHistResponseDTO;
import com.tiptech.tipqadatamodel.dto.GtResultToolUsageHistRequestDTO;
import com.tiptech.tipqadatamodel.domain.GtResultToolUsageHist;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.EnumTypes.ASSET_TRANSACTION_TYPE;
import com.tiptech.tipqadatamodel.util.ListUtils;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqadatamodel.util.TipUtils;
import com.tiptech.tipqaservices.dto.CheckOutByEmpScreenInfoObj;
import com.tiptech.tipqaservices.dto.CheckOutToCustScreenInfoObj;
import com.tiptech.tipqaservices.dto.CheckOutToSupScreenInfoObj;
import com.tiptech.tipqaservices.dto.CheckOutToolDisplayMessageDTO;
import com.tiptech.tipqaservices.dto.ConsumableTransactionRequestDTO;
import com.tiptech.tipqaservices.dto.ConsumableTransactionResponseDTO;
import com.tiptech.tipqaservices.dto.CopyGtCalCritsRequestDTO;
import com.tiptech.tipqaservices.dto.DateOfExpectedReturnForGtCheckOutRequestDTO;
import com.tiptech.tipqaservices.dto.DateOfExpectedReturnForGtCheckOutResponseDTO;
import com.tiptech.tipqaservices.dto.DmWhereUsedDTO;
import com.tiptech.tipqaservices.dto.DmWhereUsedRequestDTO;
import com.tiptech.tipqaservices.dto.ExistingCriteriaRequestDTO;
import com.tiptech.tipqaservices.dto.ExistingCriteriaResponseDTO;
import com.tiptech.tipqaservices.dto.GageRRAnalysisQueryRequestDTO;
import com.tiptech.tipqaservices.dto.GageRRDetailsRequestDTO;
import com.tiptech.tipqaservices.dto.GageRRDetailsResponseDTO;
import com.tiptech.tipqaservices.dto.GetAssetStatusListResponseDTO;
import com.tiptech.tipqaservices.dto.GetGtToolUseResponseDTO;
import com.tiptech.tipqaservices.dto.GetToolsForLabelRequestDTO;
import com.tiptech.tipqaservices.dto.GetToolsForLabelResponseDTO;
import com.tiptech.tipqaservices.dto.GetTransactionInByEmployeeListRequestDTO;
import com.tiptech.tipqaservices.dto.GetTransactionInByEmployeeListResponseDTO;
import com.tiptech.tipqaservices.dto.GetTransactionInFromCustomerListRequestDTO;
import com.tiptech.tipqaservices.dto.GetTransactionInFromCustomerListResponseDTO;
import com.tiptech.tipqaservices.dto.GetTransactionInFromSupplierListRequestDTO;
import com.tiptech.tipqaservices.dto.GetTransactionInFromSupplierListResponseDTO;
import com.tiptech.tipqaservices.dto.GetTransactionInFromTransferListRequestDTO;
import com.tiptech.tipqaservices.dto.GetTransactionInFromTransferListResponseDTO;
import com.tiptech.tipqaservices.dto.GtAssetTransactionsResponseDTO;
import com.tiptech.tipqaservices.dto.GtCalCSVGenerateRequestDTO;
import com.tiptech.tipqaservices.dto.GtCalCritValidateDTO;
import com.tiptech.tipqaservices.dto.GtCalResultRequestDTO;
import com.tiptech.tipqaservices.dto.GtCalResultResponseDTO;
import com.tiptech.tipqaservices.dto.GtCalibStdToolSaveUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.GtCheckoutPreventValidInfo;
import com.tiptech.tipqaservices.dto.GtConsumablesListRequestDTO;
import com.tiptech.tipqaservices.dto.GtCriteriaReqToolListRequestDTO;
import com.tiptech.tipqaservices.dto.GtCriteriaReqToolListResponseDTO;
import com.tiptech.tipqaservices.dto.GtIntervalResultResponseListDTO;
import com.tiptech.tipqaservices.dto.GtInventoryListRequestDTO;
import com.tiptech.tipqaservices.dto.GtInventoryListResponseDTO;
import com.tiptech.tipqaservices.dto.GtInventoryTransListRequestDTO;
import com.tiptech.tipqaservices.dto.GtInventoryTransListResponseDTO;
import com.tiptech.tipqaservices.dto.GtMasterReportToolsStatusDTO;
import com.tiptech.tipqaservices.dto.GtMasterResponseDTO;
import com.tiptech.tipqaservices.dto.GtPrevMaintSchedulingResponseDTO;
import com.tiptech.tipqaservices.dto.GtProcCalibPmResultsRequestDTO;
import com.tiptech.tipqaservices.dto.GtRRValuesDTO;
import com.tiptech.tipqaservices.dto.GtReverseRequestDTO;
import com.tiptech.tipqaservices.dto.GtStockRoomListResponse;
import com.tiptech.tipqaservices.dto.GtToolFamilyListResponseDTO;
import com.tiptech.tipqaservices.dto.GtTransSaveRequestDTO;
import com.tiptech.tipqaservices.dto.GtTransSaveResponseDTO;
import com.tiptech.tipqaservices.dto.GtTransactionInByEmployeeResponseDTO;
import com.tiptech.tipqaservices.dto.GtTransactionOutByEmployeeResponseDTO;
import com.tiptech.tipqaservices.dto.GtTransactionOutToCustResponseDTO;
import com.tiptech.tipqaservices.dto.GtTransactionOutToSupResponseDTO;
import com.tiptech.tipqaservices.dto.GtTransactionOutToTransResponseDTO;
import com.tiptech.tipqaservices.dto.GtTypeGetRequestDTO;
import com.tiptech.tipqaservices.dto.GtTypeRespDTO;
import com.tiptech.tipqaservices.dto.GtUpdateCaliResultsRequestDTO;
import com.tiptech.tipqaservices.dto.GtUpdateCaliResultsRequestObj;
import com.tiptech.tipqaservices.dto.MemoRequestDTO;
import com.tiptech.tipqaservices.dto.MemoResponseDTO;
import com.tiptech.tipqaservices.dto.ReportResponseDTO;
import com.tiptech.tipqaservices.dto.SaveGtIntervalResultRequestDTO;
import com.tiptech.tipqaservices.dto.SaveGtIssuedToUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.SaveGtIssuedToUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.SaveGtTransactionInByEmployeeRequestDTO;
import com.tiptech.tipqaservices.dto.SaveGtTransactionInFromCustomerRequestDTO;
import com.tiptech.tipqaservices.dto.SaveGtTransactionInFromCustomerResponseDTO;
import com.tiptech.tipqaservices.dto.SaveGtTransactionInFromSupplierRequestDTO;
import com.tiptech.tipqaservices.dto.SaveGtTransactionInFromSupplierResponseDTO;
import com.tiptech.tipqaservices.dto.SaveGtTransactionInTransferInResponseDTO;
import com.tiptech.tipqaservices.dto.SaveGtTransactionOutRequestDTO;
import com.tiptech.tipqaservices.dto.SaveUpdateRecordToolUsagesRequestDTO;
import com.tiptech.tipqaservices.dto.SuccessDTO;
import com.tiptech.tipqaservices.enums.ValidationType;
import com.tiptech.tipqaservices.util.*;
import org.apache.commons.lang3.SerializationUtils;
import org.apache.commons.lang3.StringUtils;
import org.apache.commons.lang3.time.DateFormatUtils;
import org.apache.commons.lang3.time.DateUtils;
import org.apache.commons.lang3.tuple.ImmutablePair;
import org.apache.commons.lang3.tuple.Pair;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.lang.reflect.Method;
import java.math.BigDecimal;
import java.math.MathContext;
import java.math.RoundingMode;
import java.sql.SQLException;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Collections;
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

import static com.tiptech.tipqadatamodel.util.PropertyHelper.copyProperties;
import static com.tiptech.tipqadatamodel.util.PropertyHelper.getNullPropertyNames;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import static java.util.Objects.isNull;

@Service(value = "GageAndToolService")
@Scope("singleton")
public class GageAndToolService {

    final static Logger logger = LogManager.getLogger(GageAndToolService.class);
    long displayNum = 1;
    Set<String> inStati = new HashSet<>();
//    Collections.addAll(inStati, "IE", "IC", "IS", "TI", "NEW");

    final static BigDecimal[] D4 = new BigDecimal[]{ null, null, new BigDecimal("3.268"), new BigDecimal("2.574"), new BigDecimal("2.282"), new BigDecimal("2.114") };
    final static BigDecimal[] A2 = new BigDecimal[]{ null, null, new BigDecimal("1.88"), new BigDecimal("1.023"), new BigDecimal("0.729"), new BigDecimal("0.577") };
    final static BigDecimal[] D2 = new BigDecimal[]{ null, null, new BigDecimal("1.410"), new BigDecimal("1.910"), new BigDecimal("2.240"), new BigDecimal("2.480"), new BigDecimal("2.670"), new BigDecimal("2.830"), new BigDecimal("2.960"), new BigDecimal("3.080"), new BigDecimal("3.180") };
    final static BigDecimal[] D2EV = new BigDecimal[]{ null, null, new BigDecimal("1.128"), new BigDecimal("1.693") };

    final static BigDecimal Five15 = new BigDecimal("5.15");
    final static BigDecimal CENT = new BigDecimal(100);

    @Autowired
    private AttachmentsDAO attachmentsDAO;

    @Autowired
    private SupplierDAO supplierDAO;

    @Autowired
    private ToolDAO toolDAO;

    @Autowired
    private GtStockRoomDAO stockRoomDao;

    @Autowired
    private NextDateInRange nextDateInRange;

    @Autowired
    private GtTransactionsDAO gtTransactionsDAO;

    @Autowired
    private QueryService queryService;

    @Autowired
    private SecurityDAO securityDao;

    @Autowired
    private UserInfo userInfo;

    @Autowired
    private BusinessUnitService businessUnitService;

    @Autowired
    private GtMasterDAO gtMasterDao;

    @Autowired
    private GtTypeDOA gtTypeDao;

    @Autowired
    private GtMasterDAO gtMasterDAO;

    @Autowired
    private GtIntervalResultDAO gtIntervalResultDAO;

    @Autowired
    private GtVendUseDAO gtVendUseDAO;

    @Autowired
    private GtToolUseDAO gtToolUseDAO;

    @Autowired
    private SFEToolUsageDAO sfeToolUsageDAO;

    @Autowired
    private UserService userService;

    @Autowired
    private GtToolFamilyDAO gtToolFamilyDAO;

    @Autowired
    private com.tiptech.tipqadatamodel.util.DateUtils dateUtils;

    @Autowired
    private GtLocationDAO gtLocationdao;

    @Autowired
    private LocationDAO locationDao;

    @Autowired
    private GtCustTransDAO gtCustTransDAO;

    @Autowired
    private GtPreventMaintenanceDAO gtPreventMaintenanceDAO;

    @Autowired
    private GtRrHeaderDAO gtRrHeaderDAO;

    @Autowired
    private GtStatusDAO gtStatusDAO;

    @Autowired
    private GtTransUseDAO gtTransUseDAO;

    @Autowired
    private MemoService memoService;

    @Autowired
    private MemosDAO memosDAO;

    @Autowired
    private SessionFactory sessionFactory;

    @Autowired
    private UtilDAO utilDAO;

    @Autowired
    private ValidationService validationService;

    @Autowired
    private WorkOrderDAO workOrderDAO;

    @Autowired
    private GtProcessDAO gtProcessDAO;

    @Autowired
    private GtCommCritDAO gtCommCritDAO;

    @Autowired
    private GtCalCriteriaSpecificCalibrationDAO gtCalCriteriaSpecificCalibrationDAO;

    @Autowired
    private GtCalStdUsedDAO gstCalStdUsedDAO;

    @Autowired
    private GtStdUsedDAO gtStdUsedDAO;

    @Autowired
    private NonconformanceDAO ncDAO;

    @Autowired
    private GtCalRecordDAO gtCalRecordDAO;

    @Autowired
    private CommonCodeMaintService commonCodeMaintService;

    @Autowired
    private GtResultToolUsageDAO gtResultToolUsageDAO;

    @Autowired
    private AssetManagementService assetManagementService;

    @Autowired
    private GtProgramToLoginDAO gtProgramToLoginDAO;

    @Autowired
    CSVFileGenerateService csvFileGenerateService;

    @Autowired
    private GtTstStationDAO gtTstStationDAO;

    @Autowired
    private AttachmentsService attachmentsService;

    @Autowired
    private NotificationTemplateService notificationTemplateService;

    @Autowired
    private CustomerDAO customerDAO;

    @Autowired
    private GSetupDAO gSetupDAO;

    @Autowired
    private GtConsumablesDAO gtConsumablesDAO;

    @Autowired
    private GtInventoryDAO gtInventoryDAO;

    @Autowired
    private BusinessUnitDAO businessUnitDAO;

    @Autowired
    private GtAssetToStockRoomRelDAO gtAssetToStockRoomRelDAO;

    @Autowired
    private DMDocumentService dmDocumentService;

    @Autowired
    private CodeMaintenanceUtilService codeMaintenanceUtilService;

    @Autowired
    private ReportService reportService;

    private void fillInStati() {
        if (inStati.size() == 0) {
            inStati.add("IE");
            inStati.add("IC");
            inStati.add("IS");
            inStati.add("TI");
            inStati.add("NEW");
        }
    }

    public GtStockRoomListResponse getToolTypeToStockRoomLocation(BaseRequestDTO req) {
        GtStockRoomListResponse response = new GtStockRoomListResponse();
        List<String> buList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        List<String> gtypeList = gtTypeDao.getGtypeList(buList);
        List<AcGtAccess> gtAccess = stockRoomDao.getToolTypeToStockRoomRel(userInfo.getSecurityGroups(), req.getBusinessUnit(), gtypeList, buList);
        response.setGtAccess(gtAccess);
        return response;
    }

    private QuerySpecificDTO handleRelationKeyBasedOnSqlString(QuerySpecificDTO querySpecificDTO, StringBuilder sql, String addedString) {
        String relationKey = querySpecificDTO.getRelation();
        if(!isNullorEmpty(addedString)) {
            relationKey = relationKey.concat(addedString);
        }
        if(relationKey.equals(sql.toString().trim())) {
            querySpecificDTO.setRelation("");
        }
        return querySpecificDTO;
    }

    private void specialHandlingAT(String tableName, QueryOptionsDTO qOptions) throws Throwable {
        int critIdx = -1;
        int specIdx = -1;
        Map<String, List> variables = qOptions.getLists();
        List<String> columns;
        String key;
        Date today = DateUtils.truncate(dateUtils.getCurrentUTCDate(), java.util.Calendar.DAY_OF_MONTH);

        List<String> criteria = qOptions.getCriteria();
        for(String crit : criteria) {
            critIdx++;
            if(!crit.contains("SHAND_")) {
                continue;
            }
            specIdx++;
            QuerySpecificDTO curr = qOptions.getSpecialRequests().get(specIdx);
            StringBuilder sql = new StringBuilder(256);
            if(!curr.isFirst()) {
                sql.append(curr.getRelation());
                sql.append(" ");
            }
            switch(crit) {
                case "SHAND_GTAT.GTYPE":
                case "SHAND_GTAT.IN_DATE":
                case "SHAND_GTAT.IN_EMPLOYEE":
                case "SHAND_GTAT.IN_LOCATION":
                case "SHAND_GTAT.IN_STOCK_ROOM":
                case "SHAND_GTAT.OUT_DATE":
                case "SHAND_GTAT.OUT_EMPLOYEE":
                case "SHAND_GTAT.OUT_LOCATION":
                case "SHAND_GTAT.OUT_STOCK_ROOM":
                case "SHAND_GTAT.TOOL_NUM":
                case "SHAND_GTAT.TOOL_NUM_STATUS":
                    String[] parts = crit.split("[.]");
                    String fieldName = tableName + "." + parts[1];
                    curr = handleRelationKeyBasedOnSqlString(curr, sql, null);
                    sql.append("(");
                    sql.append(queryService.processSpecific(fieldName, qOptions, curr, "SF" + Integer.toString(specIdx), "GT_AT", today));
                    sql.append(")");
                    criteria.set(critIdx, sql.toString());
                    break;
                case "SHAND_GTAT_ALT_LOC_CONT":
                    columns = new ArrayList<>();
                    columns.add(tableName + ".IN_ALTERNATE_LOC_CONTACT");
                    columns.add(tableName + ".OUT_ALTERNATE_LOC_CONTACT");
                    key = "SF" + Integer.toString(specIdx);
                    sql.append("(");
                    queryService.textSpecial(columns, sql, curr, variables, key);
                    sql.append(")");
                    criteria.set(critIdx, sql.toString());
                    break;
                case "SHAND_GTAT_ALT_STK_ROOM_CONT":
                    columns = new ArrayList<>();
                    columns.add(tableName + ".IN_ALTERNATE_GT_LOC_CONTACT");
                    columns.add(tableName + ".OUT_ALTERNATE_GT_LOC_CONTACT");
                    key = "SF" + Integer.toString(specIdx);
                    sql.append("(");
                    queryService.textSpecial(columns, sql, curr, variables, key);
                    sql.append(")");
                    criteria.set(critIdx, sql.toString());
                    break;
                case "SHAND_GTAT_AUTH_DATE":
                    sql.append("(");
                    if("GT_CUST_TRANS".equals(tableName)) {
                        curr = handleRelationKeyBasedOnSqlString(curr, sql, " (");
                        sql.append(queryService.processSpecific("GT_CUST_TRANS.CONTRACT_AUTH_DATE", qOptions, curr, "SF" + Integer.toString(specIdx), "GT_AT", today));
                    } else {
                        sql.append(queryService.queryNOP(curr.getRelation()));
                    }
                    sql.append(")");
                    criteria.set(critIdx, sql.toString());
                    break;
                case "SHAND_GTAT_AUTH_DOC":
                    sql.append("(");
                    if("GT_CUST_TRANS".equals(tableName)) {
                        curr = handleRelationKeyBasedOnSqlString(curr, sql, " (");
                        sql.append(queryService.processSpecific("GT_CUST_TRANS.CONTRACT_AUTH_DOC", qOptions, curr, "SF" + Integer.toString(specIdx), "GT_AT", today));
                    } else {
                        sql.append(queryService.queryNOP(curr.getRelation()));
                    }
                    sql.append(")");
                    criteria.set(critIdx, sql.toString());
                    break;
                case "SHAND_GTAT_CNTRCT_POSTED":
                    sql.append("(");
                    if("GT_CUST_TRANS".equals(tableName)) {
                        curr = handleRelationKeyBasedOnSqlString(curr, sql, " (");
                        sql.append(queryService.processSpecific("GT_CUST_TRANS.CONTRACT_DATE", qOptions, curr, "SF" + Integer.toString(specIdx), "GT_AT", today));
                    } else {
                        sql.append(queryService.queryNOP(curr.getRelation()));
                    }
                    sql.append(")");
                    criteria.set(critIdx, sql.toString());
                    break;
                case "SHAND_GTAT_CONTRACT":
                    sql.append("(");
                    if("GT_TOOL_USE".equals(tableName)) {
                        curr = handleRelationKeyBasedOnSqlString(curr, sql, " (");
                        sql.append(queryService.processSpecific("GT_TOOL_USE.CONTRACT", qOptions, curr, "SF" + Integer.toString(specIdx), "GT_AT", today));
                    } else {
                        sql.append(queryService.queryNOP(curr.getRelation()));
                    }
                    sql.append(")");
                    criteria.set(critIdx, sql.toString());
                    break;
                case "SHAND_GTAT_CUSTOMER":
                    sql.append("(");
                    if("GT_CUST_TRANS".equals(tableName)) {
                        curr = handleRelationKeyBasedOnSqlString(curr, sql, " (");
                        sql.append(queryService.processSpecific("GT_CUST_TRANS.CUSTOMER_NUMBER", qOptions, curr, "SF" + Integer.toString(specIdx), "GT_AT", today));
                    } else {
                        sql.append(queryService.queryNOP(curr.getRelation()));
                    }
                    sql.append(")");
                    criteria.set(critIdx, sql.toString());
                    break;
                case "SHAND_GTAT_DUE_DATE":
                    sql.append("(");
                    if(!"GT_TRANS_USE".equals(tableName)) {
                        curr = handleRelationKeyBasedOnSqlString(curr, sql, " (");
                        sql.append(queryService.processSpecific(tableName + ".DUE_DATE", qOptions, curr, "SF" + Integer.toString(specIdx), "GT_AT", today));
                    } else {
                        sql.append(queryService.queryNOP(curr.getRelation()));
                    }
                    sql.append(")");
                    criteria.set(critIdx, sql.toString());
                    break;
                case "SHAND_GTAT_FACTORY_CODE":
                    sql.append("(");
                    if("GT_TOOL_USE".equals(tableName)) {
                        curr = handleRelationKeyBasedOnSqlString(curr, sql, " (");
                        sql.append(queryService.processSpecific("GT_TOOL_USE.FACTORY_CODE", qOptions, curr, "SF" + Integer.toString(specIdx), "GT_AT", today));
                    } else {
                        sql.append(queryService.queryNOP(curr.getRelation()));
                    }
                    sql.append(")");
                    criteria.set(critIdx, sql.toString());
                    break;
                case "SHAND_GTAT_IO_EMP":
                    columns = new ArrayList<>();
                    columns.add(tableName + ".IN_EMPLOYEE");
                    columns.add(tableName + ".OUT_EMPLOYEE");
                    key = "SF" + Integer.toString(specIdx);
                    sql.append("(");
                    queryService.textSpecial(columns, sql, curr, variables, key);
                    sql.append(")");
                    criteria.set(critIdx, sql.toString());
                    break;
                case "SHAND_GTAT_PROGRAM_CODE":
                    sql.append("(");
                    if("GT_TOOL_USE".equals(tableName)) {
                        curr = handleRelationKeyBasedOnSqlString(curr, sql, " (");
                        sql.append(queryService.processSpecific("GT_TOOL_USE.PROGRAM_CODE", qOptions, curr, "SF" + Integer.toString(specIdx), "GT_AT", today));
                    } else {
                        sql.append(queryService.queryNOP(curr.getRelation()));
                    }
                    sql.append(")");
                    criteria.set(critIdx, sql.toString());
                    break;
                case "SHAND_GTAT_OWNING_CONTRACT":
                    sql.append("(");
                    if("GT_CUST_TRANS".equals(tableName)) {
                        curr = handleRelationKeyBasedOnSqlString(curr, sql, " (");
                        sql.append(queryService.processSpecific("GT_CUST_TRANS.OWNING_CONTRACT", qOptions, curr, "SF" + Integer.toString(specIdx), "GT_AT", today));
                    } else {
                        sql.append(queryService.queryNOP(curr.getRelation()));
                    }
                    sql.append(")");
                    criteria.set(critIdx, sql.toString());
                    break;
                case "SHAND_GTAT_PRI_LOC_CONT":
                    columns = new ArrayList<>();
                    columns.add(tableName + ".IN_PRIMARY_LOC_CONTACT");
                    columns.add(tableName + ".OUT_PRIMARY_LOC_CONTACT");
                    key = "SF" + Integer.toString(specIdx);
                    sql.append("(");
                    queryService.textSpecial(columns, sql, curr, variables, key);
                    sql.append(")");
                    criteria.set(critIdx, sql.toString());
                    break;
                case "SHAND_GTAT_PRI_STK_ROOM_CONT":
                    columns = new ArrayList<>();
                    columns.add(tableName + ".IN_PRIMARY_GT_LOC_CONTACT");
                    columns.add(tableName + ".OUT_PRIMARY_GT_LOC_CONTACT");
                    key = "SF" + Integer.toString(specIdx);
                    sql.append("(");
                    queryService.textSpecial(columns, sql, curr, variables, key);
                    sql.append(")");
                    criteria.set(critIdx, sql.toString());
                    break;
                case "SHAND_GTAT_PROJECT":
                    sql.append("(");
                    if("GT_TOOL_USE".equals(tableName)) {
                        curr = handleRelationKeyBasedOnSqlString(curr, sql, " (");
                        sql.append(queryService.processSpecific("GT_TOOL_USE.PROJECT", qOptions, curr, "SF" + Integer.toString(specIdx), "GT_AT", today));
                    } else {
                        sql.append(queryService.queryNOP(curr.getRelation()));
                    }
                    sql.append(")");
                    criteria.set(critIdx, sql.toString());
                    break;
                case "SHAND_GTAT_RECEIVING_DOCUMENT":
                    sql.append("(");
                    if("GT_CUST_TRANS".equals(tableName)) {
                        curr = handleRelationKeyBasedOnSqlString(curr, sql, " (");
                        sql.append(queryService.processSpecific("GT_CUST_TRANS.RECEIVING_DOCUMENT", qOptions, curr, "SF" + Integer.toString(specIdx), "GT_AT", today));
                    } else {
                        sql.append(queryService.queryNOP(curr.getRelation()));
                    }
                    sql.append(")");
                    criteria.set(critIdx, sql.toString());
                    break;
                case "SHAND_GTAT_SEC_LOC_CONT":
                    columns = new ArrayList<>();
                    columns.add(tableName + ".IN_SECONDARY_LOC_CONTACT");
                    columns.add(tableName + ".OUT_SECONDARY_LOC_CONTACT");
                    key = "SF" + Integer.toString(specIdx);
                    sql.append("(");
                    queryService.textSpecial(columns, sql, curr, variables, key);
                    sql.append(")");
                    criteria.set(critIdx, sql.toString());
                    break;
                case "SHAND_GTAT_SEC_STK_ROOM_CONT":
                    columns = new ArrayList<>();
                    columns.add(tableName + ".IN_SECONDARY_GT_LOC_CONTACT");
                    columns.add(tableName + ".OUT_SECONDARY_GT_LOC_CONTACT");
                    key = "SF" + Integer.toString(specIdx);
                    sql.append("(");
                    queryService.textSpecial(columns, sql, curr, variables, key);
                    sql.append(")");
                    criteria.set(critIdx, sql.toString());
                    break;
                case "SHAND_GTAT_STOCK_ROOM":
                    columns = new ArrayList<>();
                    columns.add(tableName + ".IN_STOCK_ROOM");
                    columns.add(tableName + ".OUT_STOCK_ROOM");
                    key = "SF" + Integer.toString(specIdx);
                    sql.append("(");
                    queryService.textSpecial(columns, sql, curr, variables, key);
                    sql.append(")");
                    criteria.set(critIdx, sql.toString());
                    break;
                case "SHAND_GTAT_SUPPLIER":
                    sql.append("(");
                    if("GT_VEND_USE".equals(tableName)) {
                        curr = handleRelationKeyBasedOnSqlString(curr, sql, " (");
                        sql.append(queryService.processSpecific("GT_VEND_USE.V_NUMBER", qOptions, curr, "SF" + Integer.toString(specIdx), "GT_AT", today));
                    } else {
                        sql.append(queryService.queryNOP(curr.getRelation()));
                    }
                    sql.append(")");
                    criteria.set(critIdx, sql.toString());
                    break;
                case "SHAND_GTAT_PO_NUMBER":
                    sql.append("(");
                    if("GT_VEND_USE".equals(tableName)) {
                        curr = handleRelationKeyBasedOnSqlString(curr, sql, " (");
                        sql.append(queryService.processSpecific("GT_VEND_USE.PO_NUMBER", qOptions, curr, "SF" + Integer.toString(specIdx), "GT_AT", today));
                    } else {
                        sql.append(queryService.queryNOP(curr.getRelation()));
                    }
                    sql.append(")");
                    criteria.set(critIdx, sql.toString());
                    break;
                case "SHAND_GTAT_PO_LINE_NUMBER":
                    sql.append("(");
                    if("GT_VEND_USE".equals(tableName)) {
                        curr = handleRelationKeyBasedOnSqlString(curr, sql, " (");
                        sql.append(queryService.processSpecific("GT_VEND_USE.LINE_NUMBER", qOptions, curr, "SF" + Integer.toString(specIdx), "GT_AT", today));
                    } else {
                        sql.append(queryService.queryNOP(curr.getRelation()));
                    }
                    sql.append(")");
                    criteria.set(critIdx, sql.toString());
                    break;
                case "SHAND_GTAT_PO_RELEASE_NUM":
                    sql.append("(");
                    if("GT_VEND_USE".equals(tableName)) {
                        curr = handleRelationKeyBasedOnSqlString(curr, sql, " (");
                        sql.append(queryService.processSpecific("GT_VEND_USE.RELEASE_NUM", qOptions, curr, "SF" + Integer.toString(specIdx), "GT_AT", today));
                    } else {
                        sql.append(queryService.queryNOP(curr.getRelation()));
                    }
                    sql.append(")");
                    criteria.set(critIdx, sql.toString());
                    break;
                case "SHAND_GTAT_WORK_CENTER":
                    sql.append("(");
                    if("GT_TOOL_USE".equals(tableName)) {
                        curr = handleRelationKeyBasedOnSqlString(curr, sql, " (");
                        sql.append(queryService.processSpecific("GT_TOOL_USE.WORK_CENTER", qOptions, curr, "SF" + Integer.toString(specIdx), "GT_AT", today));
                    } else {
                        sql.append(queryService.queryNOP(curr.getRelation()));
                    }
                    sql.append(")");
                    criteria.set(critIdx, sql.toString());
                    break;
                case "SHAND_GTAT_WORK_ORDER":
                    sql.append("(");
                    if("GT_TOOL_USE".equals(tableName)) {
                        curr = handleRelationKeyBasedOnSqlString(curr, sql, " (");
                        sql.append(queryService.processSpecific("GT_TOOL_USE.WORK_ORDER", qOptions, curr, "SF" + Integer.toString(specIdx), "GT_AT", today));
                    } else {
                        sql.append(queryService.queryNOP(curr.getRelation()));
                    }
                    sql.append(")");
                    criteria.set(critIdx, sql.toString());
                    break;
                case "SHAND_GTAT_WORK_SHIFT":
                    columns = new ArrayList<>();
                    columns.add("ACBUMIN.WORK_SHIFT");
                    columns.add("ACBUMOUT.WORK_SHIFT");
                    key = "SF" + Integer.toString(specIdx);
                    sql.append("(");
                    queryService.textSpecial(columns, sql, curr, variables, key);
                    sql.append(")");
                    criteria.set(critIdx, sql.toString());
                    break;
                case "SHAND_GTAT_INCTRANS":
                    if("AND".equals(curr.getRelation())) {
                        sql.append("(1 = 1)"); // don't cause AND to fail
                    } else {
                        sql.append("(1 <> 1)"); // don't cause OR to succeed
                    }
                    criteria.set(critIdx, sql.toString());
                    break;
                default:
                    logger.error("Unknown special handling request: " + crit);
                    if("AND".equals(curr.getRelation())) {
                        sql.append("(1 = 1)"); // don't cause AND to fail
                    } else {
                        sql.append("(1 <> 1)"); // don't cause OR to succeed
                    }
                    criteria.set(critIdx, sql.toString());
                    break;
            }
        }
    }

    private Map<String, QueryOptionsDTO> splitHandling(QueryOptionsDTO qOptions) throws Throwable {
        int specIdx = -1;
        Set<String> included = new HashSet<>();
        List<String> criteria = qOptions.getCriteria();
        for(String crit : criteria) {
            if(!crit.contains("SHAND_")) {
                continue;
            }
            specIdx++;
            if(!crit.contains("SHAND_GTAT_INCTRANS")) {
                continue;
            }
            QuerySpecificDTO curr = qOptions.getSpecialRequests().get(specIdx);
            included.addAll((List<String>)curr.getValues());
        }
        if(included.isEmpty()) {
            included.add("E");
            included.add("C");
            included.add("S");
            included.add("T");
        }
        Map<String, QueryOptionsDTO> optMap = new HashMap<>();
        String tableName;
        QueryOptionsDTO qOp;
        for(String val : included) {
            switch(val) {
                case "E":
                    tableName = "GT_TOOL_USE";
                    qOp = SerializationUtils.clone(qOptions);
                    specialHandlingAT(tableName, qOp);
                    optMap.put("E", qOp);
                    break;
                case "C":
                    tableName = "GT_CUST_TRANS";
                    qOp = SerializationUtils.clone(qOptions);
                    specialHandlingAT(tableName, qOp);
                    optMap.put("C", qOp);
                    break;
                case "S":
                    tableName = "GT_VEND_USE";
                    qOp = SerializationUtils.clone(qOptions);
                    specialHandlingAT(tableName, qOp);
                    optMap.put("S", qOp);
                    break;
                case "T":
                    tableName = "GT_TRANS_USE";
                    qOp = SerializationUtils.clone(qOptions);
                    specialHandlingAT(tableName, qOp);
                    optMap.put("T", qOp);
                    break;
                default:
                    break;
            }
        }

        return optMap;
    }

//    TODO: Old Code: will be removed after the ticket is resolved
//    public GtAssetTransactionsResponseDTO queryAssetTrans(QueryRequestDTO req) throws Throwable {
//        GtAssetTransactionsResponseDTO response = new GtAssetTransactionsResponseDTO();
//
//        QueryOptionsDTO qOptions = queryService.processQuery(req.getQueryType(), req.getConditions());
//
//        List<GtAllowPairDTO> pairs = securityDao.getGtAllowedPairs(userInfo.getBusinessUnit(), userInfo.getSecurityGroups());
//        StringBuilder sb = new StringBuilder(1024);
//        if(StringUtils.isNotEmpty(req.getType())) {
//            sb.append("AND (GT_MASTER.GTYPE = ").append(StringHelper.stringToSQLString(req.getType())).append(") \n");
//        }
//        if(StringUtils.isNotEmpty(req.getSkippable())) {
//            sb.append("AND (GT_MASTER.STOCK_ROOM = ").append(StringHelper.stringToSQLString(req.getSkippable())).append(") \n");
//        }
//        String temp = buildGtTypeRoomLimits(pairs);
//        sb.append(temp);
//
//        List<String> buList = new ArrayList();
//        buList.add(userInfo.getBusinessUnit());
//        if(userInfo.getMasterBusinessUnit() != null) {
//            buList.add(userInfo.getMasterBusinessUnit());
//        }
//        GSetup setup = gSetupDAO.getGSetup(TipUtils.TIPWEB_IDENTIFIER);
//        int max = (int) setup.getMaxRecordCount();
//        int maxplus = 0;
//        if(max > 0) {
//            maxplus = max + 1;
//        }
//
//        Map<String, QueryOptionsDTO> optMap = splitHandling(qOptions);
//
//        List<GtTransRecordDTO> interim = new ArrayList<>();
//
//        Iterator it = optMap.entrySet().iterator();
//        QueryOptionsDTO qOpt;
//        while(it.hasNext()) {
//            Map.Entry pair = (Map.Entry)it.next();
//            if("C".equals(pair.getKey())) {
//                qOpt = (QueryOptionsDTO)pair.getValue();
//                List<GtTransRecordDTO> tlist = gtTransactionsDAO.queryGtCustTrans(buList, qOpt, sb.toString(), maxplus);
//                interim.addAll(tlist);
//            }
//            if("E".equals(pair.getKey())) {
//                qOpt = (QueryOptionsDTO)pair.getValue();
//
//                //Project access
//                String cond = projectAccess.createProjectSQL("GT_TOOL_USE.PROJECT", userInfo.getLoginId(), userInfo.getBusinessUnit(), true);
//                qOpt.getCriteria().add(cond);
//
//                List<GtTransRecordDTO> tlist = gtTransactionsDAO.queryGtToolUse(buList, qOpt, sb.toString(), maxplus);
//                interim.addAll(tlist);
//            }
//            if("S".equals(pair.getKey())) {
//                qOpt = (QueryOptionsDTO)pair.getValue();
//                List<GtTransRecordDTO> tlist = gtTransactionsDAO.queryGtVendUse(buList, qOpt, sb.toString(), maxplus);
//                interim.addAll(tlist);
//            }
//            if("T".equals(pair.getKey())) {
//                qOpt = (QueryOptionsDTO)pair.getValue();
//                List<GtTransRecordDTO> tlist = gtTransactionsDAO.queryGtTransUse(buList, qOpt, sb.toString(), maxplus);
//                interim.addAll(tlist);
//            }
//        }
//        if (!interim.isEmpty() && max > 0 && interim.size() > max) {
//            response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
//            response.setMessage("RESULT_EXCEEDED_MAX_RECORD_COUNT");
//        }
//        // The query result list now holds data from all transaction tables. This means if a query field is absent on a table,
//        // we get all records that matches the current business unit and other join conditions.
//        // Post processing based on the query field is required in such cases to properly show the query result.
//        List<GtTransRecordDTO> postProcssedResult = postProcessQueryAssetTrans(interim, qOptions);
//        if (max > 0 && postProcssedResult.size() > max) {
//            postProcssedResult.subList(max, postProcssedResult.size()).clear();
//        }
//        response.setRecords(postProcssedResult);
//
//        return response;
//    }

    public GtAssetTransactionsResponseDTO queryAssetTrans(QueryRequestDTO req) throws Throwable {
        GtAssetTransactionsResponseDTO response = new GtAssetTransactionsResponseDTO();

        QueryOptionsDTO qOptions = queryService.processQuery(req.getQueryType(), req.getConditions());

        List<GtAllowPairDTO> pairs = securityDao.getGtAllowedPairs(userInfo.getBusinessUnit(), userInfo.getSecurityGroups());
        StringBuilder sb = new StringBuilder(1024);
        if(StringUtils.isNotEmpty(req.getType())) {
            sb.append("AND (GT_MASTER.GTYPE = ").append(StringHelper.stringToSQLString(req.getType())).append(") \n");
        }
        if(StringUtils.isNotEmpty(req.getSkippable())) {
            sb.append("AND (GT_MASTER.STOCK_ROOM = ").append(StringHelper.stringToSQLString(req.getSkippable())).append(") \n");
        }
        // Filter by specific tool number if provided in loadOptions
        if(req.getLoadOptions() != null && req.getLoadOptions().containsKey("toolNum")) {
            String toolNum = req.getLoadOptions().get("toolNum");
            if(StringUtils.isNotEmpty(toolNum)) {
                sb.append("AND (GT_MASTER.TOOL_NUM = ").append(StringHelper.stringToSQLString(toolNum)).append(") \n");
            }
        }
        String temp = buildGtTypeRoomLimits(pairs);
        sb.append(temp);

        List<String> buList = new ArrayList();

        buList.add(userInfo.getBusinessUnit());
        if(userInfo.getMasterBusinessUnit() != null) {
            buList.add(userInfo.getMasterBusinessUnit());
        }

        com.tiptech.tipqadatamodel.util.Pair<Long, List<GtTransRecordDTO>> postProcssedResult = postProcessQueryAssetTrans(req, qOptions, buList, sb.toString());

        response.setRecords(postProcssedResult.getRight());
        response.setTotalCount(postProcssedResult.getLeft());

        return response;
    }

//    TODO: Old Code: will be removed after the ticket is resolved
//    //Post process GT Asset Transaction Query for query fields not common to all transaction tables.
//    public List<GtTransRecordDTO> postProcessQueryAssetTrans(List<GtTransRecordDTO> preprocessedResults, QueryOptionsDTO qOptions) throws Throwable {
//        int queryCnt = 0;
//        int commonQueryCnt = 0; // Queries on common fields to all transaction tables; so the necessary filtering is already applied.
//        List<GtTransRecordDTO> processedResult = new ArrayList<>();
//        List<QuerySpecificDTO> specialRequests = qOptions.getSpecialRequests();
//        List<PostProcessQuerySpecificDTO> postProcessRequestList = new ArrayList<>();
//        String queryRelation = !isNull(specialRequests) && specialRequests.size() > 0
//                ? specialRequests.get(0).getRelation()
//                : EnumTypes.QUERY_RELATION.AND.getValue();
//
//        for (QuerySpecificDTO queryOption : specialRequests) {
//            PostProcessQuerySpecificDTO postProcessRequest = identifyQueryField(queryOption);
//            if (!isNull(postProcessRequest.getFieldName())) {
//                queryCnt++;
//                postProcessRequestList.add(postProcessRequest);
//            } else {
//                commonQueryCnt++;
//            }
//        }
//
//        if (queryCnt == 0) {
//            processedResult.addAll(preprocessedResults);
//            return preprocessedResults;
//        }
//
//        for (GtTransRecordDTO record : preprocessedResults) {
//            int conditionPassedCnt = 0;
//            for (PostProcessQuerySpecificDTO postProcessRequest : postProcessRequestList) {
//                Field queryField = GtTransRecordDTO.class.getDeclaredField(postProcessRequest.getFieldName());
//                queryField.setAccessible(true);
//                Object queryFieldValue = queryField.get(record);
//                if (queryDAO.postProcessQueryResult(queryField, queryFieldValue, postProcessRequest)) {
//                    conditionPassedCnt++;
//                }
//            }
//            if ((queryRelation.equals(EnumTypes.QUERY_RELATION.AND.getValue()) && conditionPassedCnt == queryCnt)
//                    || (queryRelation.equals(EnumTypes.QUERY_RELATION.OR.getValue()) && (conditionPassedCnt > 0 || commonQueryCnt > 0))) {
//                processedResult.add(record);
//            }
//        }
//
//        return processedResult;
//    }

    // Post process GT Asset Transaction Query for query fields not common to all transaction tables.
    public com.tiptech.tipqadatamodel.util.Pair<Long, List<GtTransRecordDTO>> postProcessQueryAssetTrans(QueryRequestDTO req, QueryOptionsDTO qOptions, List<String> buList, String additionalConditions) throws Throwable {

        boolean isPostCriteriaExist = false;
        List<QuerySpecificDTO> specialRequests = qOptions.getSpecialRequests();
        String queryRelation = !isNull(specialRequests) && specialRequests.size() > 0
                ? specialRequests.get(0).getRelation()
                : EnumTypes.QUERY_RELATION.AND.getValue();

        for (QuerySpecificDTO queryOption : specialRequests) {
            PostProcessQuerySpecificDTO postProcessRequest = identifyQueryField(queryOption);
            if (!isNull(postProcessRequest.getFieldName())) {
                isPostCriteriaExist = true;
                break;
            }
        }

        Map<String, QueryOptionsDTO> optMap = splitHandling(qOptions);
        String executedSql = gtTransactionsDAO.getUnifiedTransactionSql(optMap, additionalConditions);

        if (!isPostCriteriaExist || EnumTypes.QUERY_RELATION.OR.getValue().equals(queryRelation)) {
            com.tiptech.tipqadatamodel.util.Pair<Long, List<GtTransRecordDTO>> preprocessedResults = gtTransactionsDAO.queryAssetTransactionsPaginated(req, executedSql, buList, optMap);
            return preprocessedResults;
        }

        // Create unified query with criteria for post-processing
        String executedPostSql = buildUnifiedQueryWithPostProcessingCriteria(executedSql, specialRequests, qOptions);
        com.tiptech.tipqadatamodel.util.Pair<Long, List<GtTransRecordDTO>> processedResult = gtTransactionsDAO.queryAssetTransactionsPaginated(req, executedPostSql, buList, optMap);
        return processedResult;
    }

    // Identify table specific query field for post processing GT Asset Transaction query. The field name is left null if it is a common query field.
    private PostProcessQuerySpecificDTO identifyQueryField(QuerySpecificDTO queryOption) throws Throwable {
        PostProcessQuerySpecificDTO postProcessRequest = new PostProcessQuerySpecificDTO();
        copyProperties(queryOption, postProcessRequest);

        switch (queryOption.getName()) {
            case "SHAND_GTAT_CUSTOMER":
                postProcessRequest.setFieldName("customerName");
                break;
            case "SHAND_GTAT_OWNING_CONTRACT":
                postProcessRequest.setFieldName("owningContract");
                break;
            case "SHAND_GTAT_AUTH_DOC":
                postProcessRequest.setFieldName("contractAuthDoc");
                break;
            case "SHAND_GTAT_AUTH_DATE":
                postProcessRequest.setFieldName("contractAuthDate");
                break;
            case "SHAND_GTAT_RECEIVING_DOCUMENT":
                postProcessRequest.setFieldName("receivingDocument");
                break;
            case "SHAND_GTAT_DUE_DATE":
                postProcessRequest.setFieldName("dueDate");
                break;
            case "SHAND_GTAT_PROGRAM_CODE":
                postProcessRequest.setFieldName("programCode");
                break;
            case "SHAND_GTAT_CNTRCT_POSTED":
                postProcessRequest.setFieldName("contractDate");
                break;
            case "SHAND_GTAT_WORK_ORDER":
                postProcessRequest.setFieldName("workOrder");
                break;
            case "SHAND_GTAT_PROJECT":
                postProcessRequest.setFieldName("project");
                break;
            case "SHAND_GTAT_FACTORY_CODE":
                postProcessRequest.setFieldName("factoryCode");
                break;
            case "SHAND_GTAT_WORK_CENTER":
                postProcessRequest.setFieldName("workCenter");
                break;
            case "SHAND_GTAT_CONTRACT":
                postProcessRequest.setFieldName("contract");
                break;
            case "SHAND_GTAT_SUPPLIER":
                postProcessRequest.setFieldName("vNumber");
                break;
            case "SHAND_GTAT_PO_NUMBER":
                postProcessRequest.setFieldName("poNumber");
                break;
            case "SHAND_GTAT_PO_LINE_NUMBER":
                postProcessRequest.setFieldName("lineNumber");
                break;
            case "SHAND_GTAT_PO_RELEASE_NUM":
                postProcessRequest.setFieldName("releaseNum");
                break;
            default:
                postProcessRequest.setFieldName(null);
                break;
        }

        return postProcessRequest;
    }

    public String buildGtTypeRoomLimits(List<GtAllowPairDTO> list) {
        if(list == null || list.isEmpty()) {
            return "";
        } else {
            StringBuilder sb = new StringBuilder(1024);
            sb.append("AND ( \n");
            boolean first = true;
            for(GtAllowPairDTO pair : list) {
                if(first) {
                    sb.append("  ");
                    first = false;
                } else {
                    sb.append("  OR ");
                }
                sb.append("(GT_MASTER.GTYPE = ").append(StringHelper.stringToSQLString(pair.getGtype()));
                sb.append(" AND GT_MASTER.STOCK_ROOM = ").append(StringHelper.stringToSQLString(pair.getStockRoom())).append(") \n");
            }
            sb.append(") \n");
            return sb.toString();
        }
    }

    public GtMasterDeleteReactiveDTO deleteReactiveGtMaster(GtMasterDeleteReactiveDTO req) throws Exception {
        GtMasterDeleteReactiveDTO response = new GtMasterDeleteReactiveDTO();
        String rStatus =  req.isIsDeleting() ? "A" : req.isIsReactivating() ? "I" : "A";
        List<String> gtMasterToolNumList = req.getToolNums();
        List<String> failedList = new ArrayList<>();
        for(String toolNum : gtMasterToolNumList) {
            GtMaster gtMaster = gtMasterDao.getGtMaster(req.getBusinessUnit(), toolNum, rStatus);

            if (gtMaster == null) {
                response.setMessage("RECORD_NOT_FOUND");
                failedList.add(toolNum);
            } else {
                if (req.isIsDeleting()) {
                    gtMaster.setRStatus("I");
                } else if (req.isIsReactivating()) {
                    gtMaster.setRStatus("A");
                }
                gtMaster.setWhoModified(userInfo.getLoginId());
                gtMaster.setToolNumRev(gtMaster.getToolNumRev() + 1);
                gtMaster.setDateModified(dateUtils.getCurrentUTCDate());
                gtMaster.setWhoModified(userInfo.getLoginId());
                gtMasterDao.saveOrUpdateGtMaster(gtMaster, false);
                if (req.isIsDeleting()) {
                    if (gtMaster.getGtMasterMtsn() != null && gtMaster.getGtMasterMtsn() > 0L) {
                        memosDAO.deleteMemo("GT", gtMaster.getBusinessUnit(), gtMaster.getGtMasterMtsn());
                    }
                    if (gtMaster.getCatalogMtsn() != null && gtMaster.getCatalogMtsn() > 0L) {
                        memosDAO.deleteMemo("GT", gtMaster.getBusinessUnit(), gtMaster.getCatalogMtsn());
                    }
                    if (gtMaster.getToolLimitationMtsn() != null && gtMaster.getToolLimitationMtsn() > 0L) {
                        memosDAO.deleteMemo("GT", gtMaster.getBusinessUnit(), gtMaster.getToolLimitationMtsn());
                    }
                } else if (req.isIsReactivating()) {
                    if (gtMaster.getGtMasterMtsn() != null && gtMaster.getGtMasterMtsn() > 0L) {
                        memosDAO.activateMemo("GT", gtMaster.getBusinessUnit(), gtMaster.getGtMasterMtsn());
                    }
                    if (gtMaster.getCatalogMtsn() != null && gtMaster.getCatalogMtsn() > 0L) {
                        memosDAO.activateMemo("GT", gtMaster.getBusinessUnit(), gtMaster.getCatalogMtsn());
                    }
                    if (gtMaster.getToolLimitationMtsn() != null && gtMaster.getToolLimitationMtsn() > 0L) {
                        memosDAO.activateMemo("GT", gtMaster.getBusinessUnit(), gtMaster.getToolLimitationMtsn());
                    }
                }
            }
        }
        if(!failedList.isEmpty()) {
            response.setToolNums(failedList);
        }
        return response;
    }

    public GtTypeRespDTO getGtType(GtTypeGetRequestDTO req) {
        GtTypeRespDTO response = new GtTypeRespDTO();
        List<String> buList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        GtType gtType = gtTypeDao.getGtType(req.getGtType(), req.getBusinessUnit(), buList);
        response.setGtType(gtType);
        return response;
    }

    public GtIntervalResultResponseListDTO getGtIntervalResult(GtIntervalResultRequestDTO request){
        GtIntervalResultResponseListDTO response = new GtIntervalResultResponseListDTO();
        response.setIntervalResultList(gtIntervalResultDAO.getGtIntervalResultList(request.getToolNum(), request.getIntervalType(), request.getBusinessUnit()));
        return response;
    }

    @Transactional
    public SuccessDTO saveOrUpdateGtIntervalResult(SaveGtIntervalResultRequestDTO request) throws SQLException {
        SuccessDTO response = new SuccessDTO();

        Session session = sessionFactory.getCurrentSession();

        GtIntervalResult gtIntervalResult = gtIntervalResultDAO.getGtIntervalResult(session, request.getGtIntervalResult().getToolNum(),
                    request.getGtIntervalResult().getIntervalType(),
                    request.getGtIntervalResult().getBusinessUnit(),
                    "A");

        GtIntervalResult gtIntervalResultCpy = new GtIntervalResult();
        if(gtIntervalResult == null){
            gtIntervalResultCpy.setToolNum(request.getGtIntervalResult().getToolNum());
            gtIntervalResultCpy.setIntervalType(request.getGtIntervalResult().getIntervalType());
            gtIntervalResultCpy.setIntervalFrequency(request.getGtIntervalResult().getIntervalFrequency());
            gtIntervalResultCpy.setRevision(1);
        } else{
            gtIntervalResultCpy.setToolNum(gtIntervalResult.getToolNum());
            gtIntervalResultCpy.setIntervalType(gtIntervalResult.getIntervalType());
            gtIntervalResultCpy.setIntervalFrequency(gtIntervalResult.getIntervalFrequency());
            gtIntervalResultCpy.setRevision(gtIntervalResult.getRevision() + 1);

            gtIntervalResult.setRStatus("I");
            session.saveOrUpdate(gtIntervalResult);
        }

        gtIntervalResultCpy.setIntervalsQtyToDate(request.getCurrentInterval());
        gtIntervalResultCpy.setRStatus("A");
        gtIntervalResultCpy.setWhoModified(userInfo.getLoginId());
        Date currentDbDate = utilDAO.getCurrentUTCDate();
        gtIntervalResultCpy.setDateModified(currentDbDate);
        gtIntervalResultCpy.setBusinessUnit(request.getGtIntervalResult().getBusinessUnit());

        // gt_prevent_maintenance
        GtPreventMaintenance pm = gtPreventMaintenanceDAO.getGtPreventMaintenanceWithPk(session, request.getGtPreventMaintenancePk());
        if(!isNull(pm)) {
            if(isNull(gtIntervalResultCpy.getIntervalFrequency())) {
                gtIntervalResultCpy.setIntervalFrequency(pm.getPmIntervalFrequency());
            }
            pm.setIntervalsQtyToDate(request.getCurrentInterval());
            pm.setDateModified(currentDbDate);
            pm.setWhoModified(userInfo.getLoginId());
            if(!isNull(pm.getPmIntervalsDue()) && !isNull(request.getCurrentInterval()) &&
                    (pm.getPmIntervalsDue().compareTo(request.getCurrentInterval()) <= 0)) {
                pm.setPmDueDate(currentDbDate);
                if (!isNull(gtIntervalResultCpy.getIntervalFrequency()) && !request.isFromPreventiveMaintenance()) {
                    BigDecimal current = pm.getPmIntervalsDue();
                    while (current.add(gtIntervalResultCpy.getIntervalFrequency()).compareTo(request.getCurrentInterval()) < 0) {
                        current = current.add(gtIntervalResultCpy.getIntervalFrequency());
                    }
                    pm.setPmLastIntervalCompleted(current);
                    pm.setPmIntervalsDue(current.add(gtIntervalResultCpy.getIntervalFrequency()));
                }
            } else if (isNull(pm.getPmIntervalsDue()) && !request.isFromPreventiveMaintenance()) {
                pm.setPmIntervalsDue(BigDecimal.ZERO);
                pm.setPmLastIntervalCompleted(BigDecimal.ZERO);
            }
            session.saveOrUpdate(pm);
        }

        session.save(gtIntervalResultCpy);

        response.setSuccess(true);

        return response;
    }

    public GtMasterResponseDTO saveOrUpdateGtMaster(GtMasterRequestDTO req) throws Exception {
        GtMasterResponseDTO response = new GtMasterResponseDTO();
        GtMaster gtMaster = null;
        String loginid = (req.isFromInterface() || isNull(userInfo.getLoginId())) ? EnumTypes.LOG_MESSAGE.SYSTEM.getValue() : userInfo.getLoginId();

        List<String> buList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        GtType gtType = gtTypeDao.getGtType(req.getGtype(), req.getBusinessUnit(), buList);
        //List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
         if (req.isIsNew() && !req.getToolNum().equals(getDefaultToolNumber(gtType))) {
              String duplicateMessage = codeMaintenanceUtilService.isDuplicateCodeFound(
                    GtMaster.class,
                    "toolNum",
                    req.getToolNum(),
                    req.getBusinessUnit(),
                    req.isIsNew(),
                    req.isIsReactivating()
            );
         if (duplicateMessage != null) {
                response.setMessage("DUPLICATE_GTMASTER");
                        response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                return response;
            }
        }
        gtMaster = gtMasterDAO.getGtMaster(req.getBusinessUnit(), req.getToolNum());

        if(!req.getToolNum().equals(getDefaultToolNumber(gtType)) && gtMaster != null && req.isIsNew()) {
            response.setMessage("DUPLICATE_GTMASTER");
        } else {
            String resp = validateGtMasterData(req, gtType, req.isUserAcceptedAllWarnings());
            if (!("".equals(resp))) {
                response.setMessage(resp);
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                return response;
            }
            Date now = isNull(req.getTransactionDate()) ? dateUtils.getCurrentUTCDate() :  req.getTransactionDate();
            if(req.isIsNew()) {
                GtMaster newGtMaster = new GtMaster();
                copyProperties(req, newGtMaster);
                this.initializeGtMaster(newGtMaster);
				newGtMaster.setGtStatusCode("NEW");
                newGtMaster.setLastCalDate(null);
                newGtMaster.setWhoModified(loginid);
                newGtMaster.setDateModified(now);
                newGtMaster.setToolNumRev(Long.valueOf(1));
                newGtMaster.setGtStatusCode(isNullorEmpty(newGtMaster.getGtStatusCode())? "NEW" : newGtMaster.getGtStatusCode());
                newGtMaster.setStatusCodeLogin(loginid);
                newGtMaster.setStatusCodeDate(now);
                newGtMaster.setUseAssetStockLocRel("F");

                boolean updateGtType = this.generateToolNumberAndPopulateGtTypeField(newGtMaster, gtType);
                if(isNullorEmpty(newGtMaster.getToolNum())) {
                    response.setMessage("ENTER_ASSET_NUMBER_VALUE");
                    return response;
                }
                if(!isNullorEmpty(newGtMaster.getRecalcCalDue()) && "T".equals(newGtMaster.getRecalcCalDue()) && newGtMaster.getRecalcCalStatusDate() == null) {
                   newGtMaster.setRecalcCalStatusDate(now);
                }
                this.updateMemoText(req, newGtMaster);
                Transaction tx = null;
                Session session = null;
                try {
                    session = sessionFactory.openSession();
                    tx = session.beginTransaction();
                    tx.setTimeout(1000);
                    gtMasterDAO.saveOrUpdateGtMaster(session, newGtMaster, req.isIsNew());
                    if(updateGtType) {
                        GtTypeHist gtTypeHist = gtTypeDao.getGtTypeHistByRevision(session, gtType.getGtype(), gtType.getTypeRev(), gtType.getBusinessUnit());
                        copyProperties(gtType, gtTypeHist);
                        session.update(gtType);
                        session.update(gtTypeHist);
                    }
                    tx.commit();
                } catch (Throwable e) {
                    if(tx != null) {
                        tx.rollback();
                    }
                    logger.error(e.getMessage());
                    throw (e);
                } finally {
                    if(session != null) {
                        session.close();
                    }
                }
                gtMaster = gtMasterDAO.getGtMaster(req.getBusinessUnit(), newGtMaster.getToolNum());
                if(req.getFromCopyWizard() != null && "T".equals(req.getFromCopyWizard()) && req.getSourceToolNum() != null) {
                    GtPreventMaintenanceRequestDTO prevMaintReq = new GtPreventMaintenanceRequestDTO();
                    prevMaintReq.setToolNum(req.getSourceToolNum());
                    prevMaintReq.setBusinessUnit(req.getBusinessUnit());
                    List<String> businessUnits = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
                    List<GtPreventMaintenance> gtPreventMaintenance = gtPreventMaintenanceDAO.getGtPreventMaintenance(businessUnits, prevMaintReq);
                    if(gtPreventMaintenance != null && gtPreventMaintenance.size() > 0) {
                        String[] ignoredProperties = {"gtPreventMaintenancePk", "toolNum", "gtPmSn", "lastPmDate", "pmDueDate", "pmCalUses", "pmTotalNumUses", "intervalsQtyToDate", "pmLastIntervalCompleted"};
                         for(GtPreventMaintenance prevMaint : gtPreventMaintenance) {
                            GtPreventMaintenance newPrevMaint = new GtPreventMaintenance();
                            BeanUtils.copyProperties(prevMaint, newPrevMaint, ignoredProperties);
                            newPrevMaint.setToolNum(req.getToolNum());
                            newPrevMaint.setWhoModified("System");
                            newPrevMaint.setDateModified(now);
                            gtPreventMaintenanceDAO.saveOrUpdateGtPreventMaint(newPrevMaint, true);
                        }
                    }
                }
            } else {
                if(gtMaster == null) {
                    response.setMessage("GT_MASTER_RECORD_NOT_FOUND");
                    return response;
                } else {
//                    Set<String> names = PropertyHelper.getNullPropertyNamesSet(req);
                    Set<String> names = new HashSet<>();
                    names.add("gtMasterPk");
                    names.add("toolNum");
                    names.add("businessUnit");
                    names.add("toolNumRev");
                    String[] propertiesToIgnore = names.toArray(new String[0]);
                    copyProperties(req, gtMaster, propertiesToIgnore);
                    gtMaster.setWhoModified(loginid);
                    gtMaster.setDateModified(now);
                    gtMaster.setToolNumRev(((gtMaster.getToolNumRev() != null) ? (gtMaster.getToolNumRev() + 1L) : 1L));
                    if(gtMaster.getGtStatusCode() != null && !gtMaster.getGtStatusCode().equals(req.getGtStatusCode())) {
                        gtMaster.setStatusCodeLogin(loginid);
                        gtMaster.setStatusCodeDate(now);
                    }
                    this.updateMemoText(req, gtMaster);
                    if(!isNullorEmpty(gtMaster.getRecalcCalDue()) && "T".equals(gtMaster.getRecalcCalDue()) && gtMaster.getRecalcCalStatusDate() == null) {
                        gtMaster.setRecalcCalStatusDate(now);
                    }
                    List<String> outTransactions = Arrays.asList(new String[]{"OE", "OC", "OS"});
                    if (outTransactions.contains(gtMaster.getGtStatusCode())) {
                        gtMaster.setEscCalibLoginid(null);
                        if (!isNull(gtMaster.getCalDueDate()) && !isNull(gtType.getEscOverdueCalib())) {
                            gtMaster.setEscCalibDate(nextDateInRange.calculateNextDate(gtMaster.getCalDueDate(), gtType.getEscOverdueCalib(), gtMaster.getBusinessUnit()));

                        }
                    }
                    gtMasterDAO.saveOrUpdateGtMaster(gtMaster, req.isIsNew());
                    gtMaster = gtMasterDAO.getGtMaster(req.getBusinessUnit(), gtMaster.getToolNum());
                }
            }
        }
        BeanUtils.copyProperties(gtMaster, response);
        return response;
    }


    private void updateMemoText(GtMasterRequestDTO req, GtMaster gtMaster) {
        if(req.isIsCommentUpdated()) {
            long memo = memoService.saveMemo("GT", req.getBusinessUnit(), req.getCommentText(), Long.valueOf(0));
            gtMaster.setGtMasterMtsn(memo);
            gtMaster.setIsTextRevised("T");
        } else {
            gtMaster.setIsTextRevised("F");
        }
        if(req.isIsToolLimitationCommentUpdated()) {
            long memo = memoService.saveMemo("GT", req.getBusinessUnit(), req.getToolLimitationComments(), Long.valueOf(0));
            gtMaster.setToolLimitationMtsn(memo);
        }
        if(req.isIsCatalogUpdated()) {
            long memo = memoService.saveMemo("GT", req.getBusinessUnit(), req.getCatalogText(), Long.valueOf(0));
            gtMaster.setCatalogMtsn(memo);
        }
    }

    private String getPaddedSn(long toolNum) {
        String tool = String.valueOf(toolNum);
        String paddedSn = "00000000".substring(tool.length()) + toolNum;
        return paddedSn;
    }

    private boolean generateToolNumberAndPopulateGtTypeField(GtMaster gtMaster, GtType gtype) {
        boolean isAutoGenerated = false;
        String toolNum = "";
        long currentToolNumberIndex =  gtype.getToolNumIndex();

        if(gtype.getAutoSequenceToolnumbers().equals("T")) {
            toolNum = isNullorEmpty(gtype.getToolNumPrefix())? toolNum : gtype.getToolNumPrefix();
            currentToolNumberIndex = currentToolNumberIndex + 1;
            toolNum = toolNum + getPaddedSn(currentToolNumberIndex);
        }

        if(gtype.getAutoSequenceToolnumbers().equals("T") && gtype.getForceAutoSequenceUse().equals("T")) {
            gtMaster.setToolNum(toolNum);
            gtype.setToolNumIndex(currentToolNumberIndex);
            isAutoGenerated = true;
        } else if(gtype.getAutoSequenceToolnumbers().equals("T") && gtype.getForceAutoSequenceUse().equals("F") && gtMaster.getToolNum().equals(getDefaultToolNumber(gtype))) {
            //Tool Number not changed by user, then auto generate
            gtMaster.setToolNum(toolNum);
            gtype.setToolNumIndex(currentToolNumberIndex);
            isAutoGenerated = true;
        }

        return isAutoGenerated;
    }

    private void initializeGtMaster(GtMaster gtMaster) {
        if(isNullorEmpty(gtMaster.getCalStandard())) {
            gtMaster.setCalStandard("F");
        }
        if(isNullorEmpty(gtMaster.getDelinqNoticeSent())) {
            gtMaster.setDelinqNoticeSent("F");
        }
        if(isNullorEmpty(gtMaster.getCalStatus())) {
            gtMaster.setCalStatus("N");
        }
        if(isNullorEmpty(gtMaster.getUseAsTstStation())) {
            gtMaster.setUseAsTstStation("F");
        }
        if(isNullorEmpty(gtMaster.getRStatus())) {
            gtMaster.setRStatus("A");
        }
        if(isNullorEmpty(gtMaster.getUseAsFreqAdj())) {
            gtMaster.setUseAsFreqAdj("F");
        }
        if(isNullorEmpty(gtMaster.getPmStatus())) {
            gtMaster.setPmStatus("N");
        }
        if(isNullorEmpty(gtMaster.getInvLastAccounted())) {
            gtMaster.setInvLastAccounted("F");
        }
        if(isNullorEmpty(gtMaster.getRecalcCalDue())) {
            gtMaster.setRecalcCalDue("F");
        }
        if(isNullorEmpty(gtMaster.getUidConfirmed())) {
            gtMaster.setUidConfirmed("F");
        }
    }

    private String validateGtMasterData(GtMasterRequestDTO gtMaster, GtType gtType, boolean userAcceptedWarnings) throws Exception {
        ResultAndMessage resultPair;
        Map<String, String> fails = new HashMap();
        String businessUnit = gtMaster.getBusinessUnit();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(businessUnit);

        ValidationType validation = ValidationType.Off;

        validation = ValidationType.Validation; //Must be valid
        resultPair = validationService.validateStockRoom(gtMaster.getStockRoom(), businessUnit, businessUnitList, validation);
        if (addThisFailure(resultPair, validation, userAcceptedWarnings)) {
            fails.put("stockRoom", validation.getText());
        }

        validation = ValidationType.fromString(gtType.getLocValidate());
        resultPair = validationService.validateStockRoomLocation(gtMaster.getLocation(), gtMaster.getStockRoom(), gtMaster.getGtype(), businessUnitList, validation);
        if (addThisFailure(resultPair, validation, userAcceptedWarnings)) {
            fails.put("location", validation.getText());
        }

        //locationCode - we do not need to validate this in GT Master, it should be validated only at Check Out transaction screen
//        validation = ValidationType.fromString(gtType.getIssuedToValidate());
//        resultPair = validationService.validateLocationCode(gtMaster.getLocationCode(), businessUnitList, validation);
//        if (addThisFailure(resultPair, validation, userAcceptedWarnings)) {
//            fails.put("locationCode", validation.getText());
//        }

        //CategoryCode
        validation = ValidationType.fromString(gtType.getCategoryValidate());
        resultPair = validationService.validateCategoryCode(gtMaster.getCategory(), businessUnitList, validation);
        if (addThisFailure(resultPair, validation, userAcceptedWarnings)) {
            fails.put("category", validation.getText());
        }
        //Part number
        validation = ValidationType.fromString(gtType.getPnValidate());
        resultPair = validationService.validatePart(gtMaster.getPartNumber(), businessUnit, validation);
        if (addThisFailure(resultPair, validation, userAcceptedWarnings)) {
            fails.put("partNumber", validation.getText());
        }
        //Manufacturer
        validation = ValidationType.fromString(gtType.getManufacturerValidate());
        resultPair = validationService.validateManufacturer(gtMaster.getManufacturer(), businessUnitList, validation);
        if (addThisFailure(resultPair, validation, userAcceptedWarnings)) {
            fails.put("manufacturer", validation.getText());
        }
        //PO, release num, po line
        validation = ValidationType.fromString(gtType.getPoValidate());
        resultPair = validationService.validatePoNumberLineCombination(gtMaster.getPoNumber(), gtMaster.getLineNumber(), gtMaster.getBusinessUnit(), validation);
        if (addThisFailure(resultPair, validation, userAcceptedWarnings)) {
            fails.put("poNumber", validation.getText());
        }

        //Owning contract
        //Asset Classification
        validation = ValidationType.fromString(gtType.getToolClassValidate());
        resultPair = validationService.validateToolClass(gtMaster.getToolClass(), businessUnitList, validation);
        if (addThisFailure(resultPair, validation, userAcceptedWarnings)) {
            fails.put("toolClass", validation.getText());
        }

        //Federal Supply Code
        validation = ValidationType.fromString(gtType.getFedSupplyCodeValidate());
        resultPair = validationService.validateFedSupplyCode(gtMaster.getFedSupplyCode(), businessUnitList, validation);
        if (addThisFailure(resultPair, validation, userAcceptedWarnings)) {
            fails.put("fedSupplyCode", validation.getText());
        }

        //Federal Supply Classification
        validation = ValidationType.fromString(gtType.getFedSupplyClassValidate());
        resultPair = validationService.validateFedSupplyClass(gtMaster.getFedSupplyClass(), businessUnitList, validation);
        if (addThisFailure(resultPair, validation, userAcceptedWarnings)) {
            fails.put("fedSupplyClass", validation.getText());
        }
//        Procedure Code
        validation = ValidationType.fromString(gtType.getProcedureValidate());
        resultPair = validationService.validateProcedure(gtMaster.getCommRefNum(), businessUnitList, validation);
        if (addThisFailure(resultPair, validation, userAcceptedWarnings)) {
            fails.put("commRefNum", validation.getText());
        }

        //Calibration Supplier
        //Asset Family
        validation = ValidationType.fromString(gtType.getToolFamilyValidate());
        resultPair = validationService.validateToolFamily(gtMaster.getToolFamily(), businessUnitList, validation);
        if (addThisFailure(resultPair, validation, userAcceptedWarnings)) {
            fails.put("toolFamily", validation.getText());
        }

        validation = ValidationType.fromString(gtType.getWarehouseValidate());
        resultPair = validationService.validateWarehouse(gtMaster.getWarehouse(), businessUnitList, validation);
        if (addThisFailure(resultPair, validation, userAcceptedWarnings)) {
            fails.put("warehouse", validation.getText());
        }


        //Without validation parameter
        //Skill Level
        //Customer


//        if(!StringHelper.isNullorEmpty(req.getGtStatusCode())) {
//                GtStatus gtStatus = gtStatusDAO.getAssetStatus(req.getGtStatusCode(), "A", businessUnits);
//                if(gtStatus == null) {
//                    response.setMessage("WRONG TOOL STATUS");
//                }
//            }
//            if(!StringHelper.isNullorEmpty(req.getToolCriticalityCode())) {
//                GtToolCriticality gtToolCriticality = gtToolCriticalityDAO.getAssetCriticalityCode(req.getToolCriticalityCode(), "A", businessUnits);
//                if(gtToolCriticality == null) {
//                    response.setMessage("WRONG TOOL CRITICALITY CODE");
//                }
//
//            }
//            if(!StringHelper.isNullorEmpty(req.getToolClass())) {
//                GtToolClass gtToolClass = gtToolClassDAO.getAssetClassification(req.getToolClass(), "A", businessUnits);
//
//                if(gtToolClass == null) {
//                    response.setMessage("WRONG TOOL CLASSIFICATION CODE");
//                }
//
//            }
//
//            if(!StringHelper.isNullorEmpty(req.getToolLimitationCode())) {
//                GtToolLimitations gtToolLimitations = gtToolLimitationsDAO.getAssetLimitation(req.getToolLimitationCode(), "A", businessUnits);
//                if(gtToolLimitations == null) {
//                    response.setMessage("WRONG TOOL LIMITATION CODE");
//                }
//
//            }
//
//            if(!StringHelper.isNullorEmpty(req.getToolFamily())) {
//                GtToolFamily gtToolFamily = gtToolFamilyDAO.getGtToolFamily(req.getToolFamily(), "A", businessUnits);
//                if(gtToolFamily == null) {
//                    response.setMessage("WRONG TOOL FAMILY");
//                }
//            }
//            if(!StringHelper.isNullorEmpty(req.getGtype())) {
//                GtType gtType = gtTypeDAO.getGtType(req.getGtype(), businessUnits);
//                if(gtType == null) {
//                    response.setMessage("WRONG TOOL TYPE");
//                }
//            }

        String tempMessage = "";
        if (fails.size() > 0) {
            tempMessage = new ObjectMapper().writeValueAsString(fails);
        }
        return tempMessage.trim();
    }

    public boolean addThisFailure(ResultAndMessage resultPair, ValidationType validation, boolean userAcceptedWarnings) {
        boolean fail = (!resultPair.isSuccessful && (validation != ValidationType.Lookup || (validation == ValidationType.Lookup && !userAcceptedWarnings)));
        return fail;
    }

    private Map<String, String> validateTransactionInCommon(GtType gtType, List<String> warningAccepted,
            List<String> businessUnitList, GtCommonTransactionInDataDTO commonData) {
        Map<String, String> fails = new HashMap();
        ResultAndMessage resultPair;
        ValidationType validation;
        validation = ValidationType.fromString(gtType.getLocValidate());
        if (warningAccepted.contains("location") == false) {
            resultPair = validationService.validateStockRoomLocation(commonData.getLocation(), commonData.getStockRoom(),
                    gtType.getGtype(), businessUnitList, validation);
            if (addThisFailure(resultPair, validation, false)) {
                fails.put("location", validation.getText());
            }
        }
        return fails;
    }

    private Map<String, String> validateTransactionOutByEmployee(GtType gtType, List<String> warningAccepted,
        List<String> businessUnitList, CheckOutByEmpScreenInfoObj commonData, String businessUnit, List<String> transactionToolList, String employee) throws SQLException {
        Map<String, String> fails = new HashMap();
        ResultAndMessage resultPair;
        ValidationType validation;

        if (warningAccepted.contains("requestingEmployee") == false) {
            String validationType = "T".equals(gtType.getEmployeeValidateTrans()) ? "V" : gtType.getEmployeeValidate();
            validation = ValidationType.fromString(validationType);
            resultPair = validationService.validateLoginidBum(employee, businessUnit, validation);
            if (addThisFailure(resultPair, validation, false)) {
                fails.put("requestingEmployee", validation.getText());
            }
        }

        if (warningAccepted.contains("locationCode") == false) {
            validation = ValidationType.fromString(gtType.getIssuedToValidate());
            resultPair = validationService.validateLocation(commonData.getLocationCode(), businessUnit, validation, EnumTypes.MODULE_NAME.GT, "F", "");
            if (addThisFailure(resultPair, validation, false)) {
                fails.put("locationCode", validation.getText());
            }
        }

        if (warningAccepted.contains("workOrder") == false) {
            validation = ValidationType.fromString(gtType.getWoValidate());
            resultPair = validationService.validateWorkOrder(commonData.getWorkOrder(), businessUnit, validation);
            if (addThisFailure(resultPair, validation, false)) {
                fails.put("workOrder", validation.getText());
            }
        }

        if (warningAccepted.contains("project") == false) {
            validation = ValidationType.fromString(gtType.getProjectValidate());
            resultPair = validationService.validateProject(commonData.getProject(), businessUnit, validation, "F", "");
            if (addThisFailure(resultPair, validation, false)) {
                fails.put("project", validation.getText());
            }
        }

        if (warningAccepted.contains("contract") == false) {
            validation = ValidationType.fromString(gtType.getContractValidate());
            resultPair = validationService.validateContract(commonData.getContract(), businessUnit, businessUnitList, validation);
            if (addThisFailure(resultPair, validation, false)) {
                fails.put("contract", validation.getText());
            }
        }

        if (warningAccepted.contains("programCode") == false
            && (!isNullorEmpty(commonData.getProject()) || !isNullorEmpty(commonData.getProgramCode()))
            && "T".equals(gtType.getUseProjectToProgram())) {
            validation = ValidationType.Validation;
            resultPair = validationService.validateProgram(commonData.getProgramCode(), businessUnit, validation, "F", "", "T", commonData.getProject());
            if (addThisFailure(resultPair, validation, false)) {
                fails.put("programCode", validation.getText());
            }
        }
        if(warningAccepted.contains("recalculate") == false) {
            List<String> recalcTransactionsList = new ArrayList<>();
            List<String> recalcTransactionsListwithDates = new ArrayList<>();
            for(String transactionTool : transactionToolList){
                GtMaster gtMaster = toolDAO.getGtMaster(transactionTool, businessUnit, null, null);
                GtStatus gtStatusCode = getAssetStatus(gtMaster.getGtStatusCode(), "A", businessUnitList);
                Date currentDbDate = dateUtils.getCurrentUTCDate();
                if("T".equals(gtMaster.getRecalcCalDue()) && "T".equals(gtStatusCode.getRecalcCalDueChkOutEmp())){
                    recalcTransactionsList.add(transactionTool);
                    if (gtMaster.getCalDueDate() != null) {
                        Long numberOfDays = gtMaster.getRecalcCalStatusDate() != null ? dateUtils.differenceInDays(gtMaster.getRecalcCalStatusDate(),currentDbDate) : 0;
                        int numOfDays = numberOfDays.intValue();
                        Date newCalDueDate = numOfDays > 0 ? DateUtils.addDays(gtMaster.getCalDueDate(),numOfDays) : gtMaster.getCalDueDate();
                        SimpleDateFormat dateFormatter = new SimpleDateFormat("MM/dd/yyyy");
                        recalcTransactionsListwithDates.add(transactionTool + "%2%" + dateFormatter.format(newCalDueDate));
                    }
                }
            }
            if(recalcTransactionsList.size() > 0){
                if(recalcTransactionsList.size() == 1) {
                    fails.put("recalculate", recalcTransactionsListwithDates.stream().collect(Collectors.joining(",")));
                } else {
                    fails.put("recalculate", recalcTransactionsList.stream().collect(Collectors.joining(",")));
                }
            }
        }
        return fails;
    }

    private Map<String, String> validateTransactionOutToSupplier(GtType gtType, List<String> warningAccepted, CheckOutToSupScreenInfoObj commonData, String businessUnit, List<String> businessUnitList, List<String> transactionToolList) {
        Map<String, String> fails = new HashMap();
        ResultAndMessage resultPair;
        ValidationType validation;
        if (warningAccepted.contains("supplier") == false && !isNullorEmpty(commonData.getSupplier())) {
            validation = ValidationType.fromString("N");
            resultPair = validationService.validateSupplier(commonData.getSupplier(), businessUnit, validation);
            if (addThisFailure(resultPair, validation, false)) {
                fails.put("supplier", validation.getText());
            }
        }

        if (fails.isEmpty() && "T".equals(gtType.getToolMfgOnly()) && !isNullorEmpty(commonData.getSupplier())) {
            validation = ValidationType.fromString("V");
            resultPair = validationService.validateSupplierByToolManufacturing(commonData.getSupplier(), businessUnit, validation);
            if (addThisFailure(resultPair, validation, false)) {
                fails.put("supplierToolManf", validation.getText());
            }
        }

        if (warningAccepted.contains("supplierAndSiteCode") == false && fails.isEmpty() && !isNullorEmpty(commonData.getSupplier())
                && userInfo.isActivateSupplierBySiteCode()) {
            validation = ValidationType.fromString("V");
            resultPair = validationService.validateSupplierSite(commonData.getSiteCode(), businessUnit, validation, commonData.getSupplier());
            if (addThisFailure(resultPair, validation, false)) {
                fails.put("supplierAndSiteCode", validation.getText());
            }
        }

        if (warningAccepted.contains("supplierAndPoNum") == false && fails.isEmpty() && !isNullorEmpty(commonData.getSupplier())
                && ("V".equals(gtType.getPoValidate()) || "L".equals(gtType.getPoValidate()))) {
            // TODO validate without Sup
            validation = ValidationType.fromString(gtType.getPoValidate());
            resultPair = validationService.validatePoNumberSupplierCombination(commonData.getPoNumber(), commonData.getPoLineNumber(), commonData.getPoReleaseNum(), commonData.getSupplier(), businessUnit, validation);
            if (addThisFailure(resultPair, validation, false)) {
                fails.put("supplierAndPoNum", validation.getText());
            }
        }
        if(warningAccepted.contains("recalculate") == false) {
            List<String> recalcTransactionsList = new ArrayList<>();
            List<String> recalcTransactionsListwithDates = new ArrayList<>();
            for(String transactionTool : transactionToolList){
                GtMaster gtMaster = toolDAO.getGtMaster(transactionTool, businessUnit, null, null);
                GtStatus gtStatusCode = getAssetStatus(gtMaster.getGtStatusCode(), "A", businessUnitList);
                Date currentDbDate = dateUtils.getCurrentUTCDate();
                if("T".equals(gtMaster.getRecalcCalDue()) && "T".equals(gtStatusCode.getRecalcCalDueChkOutSup())){
                    recalcTransactionsList.add(transactionTool);
                    if (gtMaster.getCalDueDate() != null) {
                        Long numberOfDays = gtMaster.getRecalcCalStatusDate() != null ? dateUtils.differenceInDays(gtMaster.getRecalcCalStatusDate(),currentDbDate) : 0;
                        int numOfDays = numberOfDays.intValue();
                        Date newCalDueDate = numOfDays > 0 ? DateUtils.addDays(gtMaster.getCalDueDate(),numOfDays) : gtMaster.getCalDueDate();
                        SimpleDateFormat dateFormatter = new SimpleDateFormat("MM/dd/yyyy");
                        recalcTransactionsListwithDates.add(transactionTool + "%2%" + dateFormatter.format(newCalDueDate));
                    }
                }
            }
            if(recalcTransactionsList.size() > 0){
                if(recalcTransactionsList.size() == 1) {
                    fails.put("recalculate", recalcTransactionsListwithDates.stream().collect(Collectors.joining(",")));
                } else {
                    fails.put("recalculate", recalcTransactionsList.stream().collect(Collectors.joining(",")));
                }
            }
        }
        return fails;
    }

    private Map<String, String> validateTransactionOutToCustomer(GtType gtType, List<String> warningAccepted, CheckOutToCustScreenInfoObj commonData, String businessUnit, List<String> businessUnitList) {
        Map<String, String> fails = new HashMap();
//        GBusinessUnit businessUnitObj = businessUnitDAO.getGBusinessUnit(businessUnit);
        ResultAndMessage resultPair;
        ValidationType validation;
        if (warningAccepted.contains("customer") == false && !isNullorEmpty(commonData.getCustomer())) {
            validation = ValidationType.fromString("N");
            resultPair = validationService.validateCustomer(commonData.getCustomer(), businessUnitList, validation);
            if (addThisFailure(resultPair, validation, false)) {
                fails.put("customer", validation.getText());
            }
        }

        if (warningAccepted.contains("owningContract") == false) {
            validation = ValidationType.fromString(gtType.getContractValidate());
            resultPair = validationService.validateContract(commonData.getContract(), businessUnit, businessUnitList, validation);
            if (addThisFailure(resultPair, validation, false)) {
                fails.put("owningContract", validation.getText());
            }
        }

        return fails;
    }


    private Map<String, String> validateTransactionInFromSupplier(GtType gtType, List<String> warningAccepted,
            List<String> businessUnitList, GtTransactionInFromSupplierDTO itemSepecificData) {
        GtCommonTransactionInDataDTO commonData = new GtCommonTransactionInDataDTO();
        BeanUtils.copyProperties(itemSepecificData, commonData);
        Map<String, String> fails = validateTransactionInCommon(gtType, warningAccepted, businessUnitList, commonData);

        return fails;
    }

    private Map<String, String> validateTransactionInFromCustomer(GtType gtType, List<String> warningAccepted, String businessUnit,
            List<String> businessUnitList, GtTransactionInFromCustomerDTO itemSepecificData) {
        GtCommonTransactionInDataDTO commonData = new GtCommonTransactionInDataDTO();
        BeanUtils.copyProperties(itemSepecificData, commonData);
        Map<String, String> fails = validateTransactionInCommon(gtType, warningAccepted, businessUnitList, commonData);
        ResultAndMessage resultPair;
        ValidationType validation;
        validation = ValidationType.Validation;
        resultPair = validationService.validateCustomer(itemSepecificData.getCustomerNumber(), businessUnitList, validation);
        if (addThisFailure(resultPair, validation, false)) {
            fails.put("customerNumber", validation.getText());
        }
        if (warningAccepted.contains("owningContract") == false) {
            validation = ValidationType.fromString(gtType.getContractValidate());
            resultPair = validationService.validateContract(itemSepecificData.getOwningContract(), businessUnit, businessUnitList, validation);
            if (addThisFailure(resultPair, validation, false)) {
                fails.put("owningContract", validation.getText());
            }
        }

        return fails;
    }

    private Map<String, GtMaster> validateAdvisoryCheckIn(GtType gtType, GtMaster gtMaster) {
        Map<String, GtMaster> advisory = new HashMap();
        if (("T").equals(gtType.getCalDueOnCkIn()) && gtMaster.getCalDueDate() != null && gtMaster.getCalDueDate().before(dateUtils.getCurrentUTCDate())) {
            advisory.put("calDueDate", gtMaster);
        }
        if (("T").equals(gtType.getPmDueOnCkIn())) {
            List<GtPreventMaintenance> resultList =  gtPreventMaintenanceDAO.getGtPreventMaintenance(gtMaster.getBusinessUnit(), gtMaster.getToolNum(), 0);
            List<GtPreventMaintenance> pmList = new ArrayList<>();
            for(GtPreventMaintenance pm : resultList) {
                if(pm.getPmDueDate() != null && pm.getPmDueDate().before(dateUtils.getCurrentUTCDate())) {
                    pmList.add(pm);

                }
            }
            if(pmList.size() > 0) {
                gtMaster.setPmList(pmList);
                advisory.put("pmDueDate", gtMaster);
            }

        }
        return advisory;
    }

    private GtMaster updateTransactionInCommonData(GtMaster gtMaster, Date currentDbDate) throws SQLException {
        if (currentDbDate == null) {
            currentDbDate = dateUtils.getCurrentUTCDate();
        }
        gtMaster.setLastActivityDate(currentDbDate);
        gtMaster.setStatusCodeDate(currentDbDate);
        gtMaster.setStatusCodeLogin(userInfo.getLoginId());
        gtMaster.setDateModified(currentDbDate);
        gtMaster.setWhoConfirmed(userInfo.getLoginId());
        gtMaster.setToolNumRev(gtMaster.getToolNumRev() + 1);
        gtMaster.setDueDate(null);
        return gtMaster;
    }

    public SaveGtTransactionInFromSupplierResponseDTO saveTransactionInFromSupplier(SaveGtTransactionInFromSupplierRequestDTO request) throws SQLException {
        SaveGtTransactionInFromSupplierResponseDTO response = new SaveGtTransactionInFromSupplierResponseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        Map<String, Map<String, String>> failsList = new HashMap();
        Map<String, Map<String, GtMaster> > advisoryList = new HashMap();
        Date currentDbDate = dateUtils.getCurrentUTCDate();
        List<GtTransactionInFromSupplierDTO> transactionList = request.getTransactionList();
        GtType gtType = gtTypeDao.getGtType(request.getGtType(), request.getBusinessUnit(), businessUnitList);
        for (GtTransactionInFromSupplierDTO transaction : transactionList) {
            Map<String, String> fails = validateTransactionInFromSupplier(gtType, request.getWarningAccepted(), businessUnitList,
                    transaction);
            if (!fails.isEmpty()) {
                failsList.put(transaction.getToolNum(), fails);
            }
        }
        if (failsList.isEmpty()) {
            for (int i = 0; i < transactionList.size(); i++) {
                GtTransactionInFromSupplierDTO transaction = transactionList.get(i);
                GtMaster gtMaster = gtMasterDAO.getGtMasterByPk(transaction.getGtMasterPk());
                if ("T".equals(gtMaster.getUseAsTstStation())) {
                    List<GtMaster> stationList = toolDAO.getTestStationTools(gtMaster.getToolNum(), gtMaster.getBusinessUnit(), gtMaster.getGtype(), gtMaster.getStockRoom());
                    GtMaster finalGtMaster = gtMaster;
                    List<GtMaster> stationTools = stationList.stream()
                            .filter( t -> StringUtils.equals(t.getGtStatusCode(), finalGtMaster.getGtStatusCode()))
                            .collect(Collectors.toList());
                    if (stationTools != null && !stationTools.isEmpty()) {
                        int j = 0;
                        for (GtMaster tool : stationTools ) {
                            GtTransactionInFromSupplierDTO dto = new GtTransactionInFromSupplierDTO();
                            GtVendUse tu = gtVendUseDAO.getVendUse(tool.getToolNum(), businessUnitList, "O");
                            dto.setBusinessUnit(tool.getBusinessUnit());
                            dto.setToolNum(tool.getToolNum());
                            dto.setGtMasterPk(tool.getGtMasterPk());
                            dto.setGtVendUsePk(tu.getGtVendUsePk());
                            dto.setCommentInText(transaction.getCommentInText());
                            dto.setCalDueDate(transaction.getCalDueDate());
                            dto.setCalibrationCost(transaction.getCalibrationCost());
                            dto.setCertificateNum(transaction.getCertificateNum());
                            dto.setInDateCompleted(transaction.getInDateCompleted());
                            dto.setSupplierAuthDoc(transaction.getSupplierAuthDoc());
                            dto.setInDate(transaction.getInDate());
                            dto.setSupplierAuthDate(transaction.getSupplierAuthDate());
                            dto.setLocation(transaction.getLocation());
                            j++;
                            //Hi Paul, We are not sure why we are using i+j to insert record in a list.
                            //Here if any child has a child then record will be replaced not added
                            //Actually not sure why we are adding element by this way. That's why not changing anything.
                            //Please have a look.
                            transactionList.add(i+j, dto);
                        }
                    }
                }
                GtVendUse gtVendUse = gtVendUseDAO.getVendUseByPk(transaction.getGtVendUsePk());
                GtLocation gtLocation = gtLocationdao.getStockRoomLocation(transaction.getLocation(), request.getGtType(),
                        request.getStockRoom(), "A", businessUnitList);
                // Update GT Master
                gtMaster = updateTransactionInCommonData(gtMaster, currentDbDate);
                gtMaster.setGtStatusCode("IS");
                gtMaster.setCalDueDate(transaction.getCalDueDate());
                if (transaction.getCalibrationCost() != null) {
                    gtMaster.setCalibrationCost(calculateCalibrationCost(transaction.getCalibrationCost(),gtMaster.getCalibrationCost()));
                }
                gtMaster.setCertificateNum(transaction.getCertificateNum());
                gtMaster.setLastCalDate(transaction.getInDateCompleted());
                gtMaster.setLocation(transaction.getLocation());
                gtMaster.setContractAuthDoc(transaction.getSupplierAuthDoc());
                gtMaster.setContractAuthDate(transaction.getSupplierAuthDate());
                this.clearEscalationInfoOnCheckIn(gtMaster);
                // Update Vend Use
                gtVendUse.setToolNumStatus("I");
                gtVendUse.setGtStatusCode(gtMaster.getGtStatusCode());
                gtVendUse.setInEmployee(request.getEmployee());
                gtVendUse.setInDate(currentDbDate);
                gtVendUse.setInStockRoom(gtMaster.getStockRoom());
                gtVendUse.setInLocation(transaction.getLocation());
                if(gtLocation != null) {
                    gtVendUse.setInPrimaryGtLocContact(gtLocation.getPrimaryGtLocationContact());
                    gtVendUse.setInSecondaryGtLocContact(gtLocation.getSecondaryGtLocationContact());
                    gtVendUse.setInAlternateGtLocContact(gtLocation.getAlternateGtLocationContact());
                }
                // TODO: gtVendUse save memo text
                gtVendUse.setSupplierAuthDoc(transaction.getSupplierAuthDoc());
                gtVendUse.setSupplierAuthDate(transaction.getSupplierAuthDate());
                if(!isNullorEmpty(transaction.getCommentInText())) {
                    gtVendUse.setVendUseMtsn(memoService.saveMemo("GT", gtVendUse.getBusinessUnit(), transaction.getCommentInText(), gtVendUse.getVendUseMtsn()));
                }

                gtMasterDAO.saveOrUpdateTransactionInAndGtMaster(gtVendUse, gtMaster);
                Map<String, GtMaster> advisory = validateAdvisoryCheckIn(gtType, gtMaster);
                if(!advisory.isEmpty()){
                    advisoryList.put(transaction.getToolNum(), advisory);
                }
            }
        }
        response.setFailsList(failsList);
        response.setAdvisoryList(advisoryList);
        return response;
    }

    public SaveGtTransactionInFromCustomerResponseDTO saveTransactionInFromCustomer(SaveGtTransactionInFromCustomerRequestDTO request) throws SQLException {
        SaveGtTransactionInFromCustomerResponseDTO response = new SaveGtTransactionInFromCustomerResponseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        Map<String, Map<String, String>> failsList = new HashMap();
        Map<String, Map<String, GtMaster> > advisoryList = new HashMap();
        Date currentDbDate = dateUtils.getCurrentUTCDate();
        List<GtTransactionInFromCustomerDTO> transactionList = request.getTransactionList();
        GtType gtType = gtTypeDao.getGtType(request.getGtType(), request.getBusinessUnit(), businessUnitList);
        for (GtTransactionInFromCustomerDTO transaction : transactionList) {
            Map<String, String> fails = validateTransactionInFromCustomer(gtType, request.getWarningAccepted(), request.getBusinessUnit(), businessUnitList,
                    transaction);
            if (!fails.isEmpty()) {
                failsList.put(transaction.getToolNum(), fails);
            }
        }
        if (failsList.isEmpty()) {
            for (int i = 0; i < transactionList.size(); i++) {
                GtTransactionInFromCustomerDTO transaction = transactionList.get(i);

                GtMaster gtMaster = gtMasterDAO.getGtMasterByPk(transaction.getGtMasterPk());
                if ("T".equals(gtMaster.getUseAsTstStation())) {
                    List<GtMaster> stationList = toolDAO.getTestStationTools(gtMaster.getToolNum(), gtMaster.getBusinessUnit(), gtMaster.getGtype(), gtMaster.getStockRoom());
                    GtMaster finalGtMaster = gtMaster;
                    List<GtMaster> stationTools = stationList.stream()
                            .filter( t -> StringUtils.equals(t.getGtStatusCode(), finalGtMaster.getGtStatusCode()))
                            .collect(Collectors.toList());
                    if (stationTools != null && !stationTools.isEmpty()) {
                        int j = 0;
                        for (GtMaster tool : stationTools ) {
                            GtTransactionInFromCustomerDTO dto = new GtTransactionInFromCustomerDTO();
                            GtCustTrans tu = gtCustTransDAO.getCustTrans(tool.getToolNum(), businessUnitList, "O");
                            dto.setBusinessUnit(tool.getBusinessUnit());
                            dto.setToolNum(tool.getToolNum());
                            dto.setGtMasterPk(tool.getGtMasterPk());
                            dto.setGtCustTransPk(tu.getGtCustTransPk());
                            dto.setCommentInText(transaction.getCommentInText());
                            dto.setCalDueDate(transaction.getCalDueDate());
                            dto.setCustomerNumber(transaction.getCustomerNumber());
                            dto.setOwningContract(transaction.getOwningContract());
                            dto.setContractAuthDoc(transaction.getContractAuthDoc());
                            dto.setContractAuthDate(transaction.getContractAuthDate());
                            dto.setReceivingDocument(transaction.getReceivingDocument());
                            dto.setInDate(transaction.getInDate());
                            dto.setContractPostDate(transaction.getContractPostDate());
                            dto.setProgramCode(transaction.getProgramCode());
                            dto.setLocation(transaction.getLocation());
                            j++;
                            transactionList.add(i+j, dto);
                        }
                    }
                }

                GtCustTrans gtCustTrans = gtCustTransDAO.getCustTransByPk(transaction.getGtCustTransPk());
                GtLocation gtLocation = gtLocationdao.getStockRoomLocation(transaction.getLocation(), request.getGtType(),
                        request.getStockRoom(), "A", businessUnitList);
                // Update GT Master
                gtMaster = updateTransactionInCommonData(gtMaster, currentDbDate);
                gtMaster.setGtStatusCode("IC");
                gtMaster.setLocation(transaction.getLocation());
                gtMaster.setOwningOrganization(transaction.getCustomerNumber());
                gtMaster.setOwningContract(transaction.getOwningContract());
                gtMaster.setContractAuthDoc(transaction.getContractAuthDoc());
                gtMaster.setContractAuthDate(transaction.getContractAuthDate());
                gtMaster.setContractPostDate(transaction.getContractPostDate());
                this.clearEscalationInfoOnCheckIn(gtMaster);

                // Update Vend Use
                gtCustTrans.setToolNumStatus("I");
                gtCustTrans.setGtStatusCode(gtMaster.getGtStatusCode());
                gtCustTrans.setInEmployee(request.getEmployee());
                gtCustTrans.setInDate(currentDbDate);
                gtCustTrans.setInStockRoom(gtMaster.getStockRoom());
                gtCustTrans.setInLocation(transaction.getLocation());
                if(gtLocation != null) {
                    gtCustTrans.setInPrimaryGtLocContact(gtLocation.getPrimaryGtLocationContact());
                    gtCustTrans.setInSecondaryGtLocContact(gtLocation.getSecondaryGtLocationContact());
                    gtCustTrans.setInAlternateGtLocContact(gtLocation.getAlternateGtLocationContact());
                }
                if(!isNullorEmpty(transaction.getCommentInText())) {
                    gtCustTrans.setCustUseInMtsn(
                            memoService.saveMemo("GT", gtCustTrans.getBusinessUnit(), transaction.getCommentInText(), gtCustTrans.getCustUseInMtsn())
                    );
                }
                gtCustTrans.setCustomerNumber(transaction.getCustomerNumber());
                gtCustTrans.setOwningContract(transaction.getOwningContract());
                gtCustTrans.setReceivingDocument(transaction.getReceivingDocument());
                gtCustTrans.setContractAuthDoc(transaction.getContractAuthDoc());
                gtCustTrans.setContractAuthDate(transaction.getContractAuthDate());
                gtCustTrans.setContractDate(transaction.getContractPostDate());
                gtCustTrans.setProgramCode(transaction.getProgramCode());
                gtMasterDAO.saveOrUpdateTransactionInAndGtMaster(gtCustTrans, gtMaster);
                Map<String, GtMaster> advisory = validateAdvisoryCheckIn(gtType, gtMaster);
                if(!advisory.isEmpty()){
                    advisoryList.put(transaction.getToolNum(), advisory);
                }
            }
        }
        response.setFailsList(failsList);
        response.setAdvisoryList(advisoryList);
        return response;
    }

    public GtTransactionInByEmployeeResponseDTO checkInTransactionInByEmployee(SaveGtTransactionInByEmployeeRequestDTO request) throws Exception{
        GtTransactionInByEmployeeResponseDTO response = new GtTransactionInByEmployeeResponseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        Map<String, Map<String, String> > failsList = new HashMap();
        Map<String, Map<String, GtMaster> > advisoryList = new HashMap();
        Date currentDbDate = dateUtils.getCurrentUTCDate();
        List<GtTransactionInByEmployeeRequestDTO> transactionList = request.getTransactionList();
        GtType gtType = gtTypeDao.getGtType(request.getGtType(), request.getBusinessUnit(), businessUnitList);

        for(GtTransactionInByEmployeeRequestDTO transaction : transactionList){
            GtCommonTransactionInDataDTO commonData = new GtCommonTransactionInDataDTO();
            BeanUtils.copyProperties(transaction, commonData);
            commonData.setStockRoom(request.getStockRoom());
            Map<String, String> fails = validateTransactionInCommon(gtType, request.getWarningAccepted(), businessUnitList, commonData);
            if(!fails.isEmpty()){
                failsList.put(transaction.getToolNum(), fails);
            }
        }

        if(failsList.isEmpty()){
            for (int i = 0; i < transactionList.size(); i++) {
                GtTransactionInByEmployeeRequestDTO transaction = transactionList.get(i);
                GtMaster gtMaster = gtMasterDAO.getGtMasterByPk(transaction.getGtMasterPk());
                if ("T".equals(gtMaster.getUseAsTstStation())) {
                    List<GtMaster> stationList = toolDAO.getTestStationTools(gtMaster.getToolNum(), gtMaster.getBusinessUnit(), gtMaster.getGtype(), gtMaster.getStockRoom());
                    List<GtMaster> stationTools = stationList.stream()
                            .filter( t -> StringUtils.equals(t.getGtStatusCode(), gtMaster.getGtStatusCode()))
                            .collect(Collectors.toList());
                    if (stationTools != null && !stationTools.isEmpty()) {
                        int j = 0;
                        for (GtMaster tool : stationTools ) {
                            GtTransactionInByEmployeeRequestDTO dto = new GtTransactionInByEmployeeRequestDTO();
                            GtToolUse tu = gtToolUseDAO.getGtToolUse(tool.getToolNum(), request.getGtType(), "O", businessUnitList);
                            dto.setBusinessUnit(tool.getBusinessUnit());
                            dto.setToolNum(tool.getToolNum());
                            dto.setGtMasterPk(tool.getGtMasterPk());
                            dto.setGtToolUsePk(tu.getGtToolUsePk());
                            dto.setCommentInText(transaction.getCommentInText());
                            dto.setInEmployee(transaction.getInEmployee());
                            dto.setInDate(transaction.getInDate());
                            dto.setInLocation(transaction.getInLocation());
                            dto.setInStockRoom(transaction.getInStockRoom());
                            dto.setLocation(transaction.getLocation());
                            dto.setWhoModified(transaction.getWhoModified());
                            dto.setToolCriticalityCode(transaction.getToolCriticalityCode());
                            dto.setPriority(transaction.getPriority());
                            j++;
                            transactionList.add(i+j, dto);
                        }
                    }
                }
                GtToolUse gtToolUse = gtToolUseDAO.getGtToolUse(transaction.getGtToolUsePk());
                if(!isNullorEmpty(transaction.getCommentInText())){
                    gtToolUse.setToolUseInMtsn(memoService.saveMemo("GT", gtToolUse.getBusinessUnit(), transaction.getCommentInText(), gtToolUse.getToolUseInMtsn()));
                }
                gtToolUse.setToolNumStatus("I");
                gtToolUse.setInEmployee(transaction.getInEmployee());
                gtToolUse.setInDate(currentDbDate);
                gtToolUse.setInLocation(transaction.getLocation());
                gtToolUse.setInStockRoom(transaction.getInStockRoom());

//                GLocationCodes gLocationCodes = gLocationCodeDAO.getLocationCode(transaction.getLocationCode(), businessUnitList);
//                gtToolUse.setInPrimaryLocContact(gLocationCodes.getPrimaryLocationContact());
//                gtToolUse.setInSecondaryLocContact(gLocationCodes.getSecondaryLocationContact());
//                gtToolUse.setInAlternateLocContact(gLocationCodes.getAlternateLocationContact());

                String locationCodeValue = gtMaster.getLocationCode();
                GLocationCodes locationCode = locationDao.getLocation(locationCodeValue, businessUnitList);
                if(locationCode != null) {
                    gtToolUse.setInPrimaryLocContact(locationCode.getPrimaryLocationContact());
                    gtToolUse.setInSecondaryLocContact(locationCode.getSecondaryLocationContact());
                    gtToolUse.setInAlternateLocContact(locationCode.getAlternateLocationContact());
                }
                GtLocation gtLocation = gtLocationdao.getStockRoomLocation(transaction.getLocation(), request.getGtType(),
                        request.getStockRoom(), "A", businessUnitList);
                if(gtLocation != null) {
                    gtToolUse.setInPrimaryGtLocContact(gtLocation.getPrimaryGtLocationContact());
                    gtToolUse.setInSecondaryGtLocContact(gtLocation.getSecondaryGtLocationContact());
                    gtToolUse.setInAlternateGtLocContact(gtLocation.getAlternateGtLocationContact());
                }
                gtToolUse.setGtStatusCode("IE");
                gtMaster.setStatusCodeLogin(request.getEmployee());
                gtMaster.setToolNumRev(gtMaster.getToolNumRev() + 1);
                gtMaster.setStockRoom(transaction.getInStockRoom());
                gtMaster.setLocation(transaction.getLocation());
                gtMaster.setLastActivityDate(currentDbDate);
                gtMaster.setGtStatusCode("OE".equals(transaction.getGtStatusCode()) ? "IE" : transaction.getGtStatusCode());
                gtMaster.setStatusCodeDate(currentDbDate);
                gtMaster.setDueDate(null);
                gtMaster.setDateModified(currentDbDate);
                gtMaster.setWhoModified(userInfo.getLoginId());
                gtMaster.setToolCriticalityCode(transaction.getToolCriticalityCode());
                gtMaster.setPriority(transaction.getPriority());
                this.clearEscalationInfoOnCheckIn(gtMaster);
                gtMasterDAO.saveOrUpdateTransactionInAndGtMaster(gtToolUse, gtMaster);
                Map<String, GtMaster> advisory = validateAdvisoryCheckIn(gtType, gtMaster);
                if(!advisory.isEmpty()){
                    advisoryList.put(transaction.getToolNum(), advisory);
                }
            }

        }
        response.setFailsList(failsList);
        response.setAdvisoryList(advisoryList);
        return response;

    }

    public void clearEscalationInfoOnCheckIn(GtMaster gtMaster) {
        //Clear Calibration and Transaction escalation info
        gtMaster.setEscTransDate(null);
        gtMaster.setEscTransLoginid(null);
        gtMaster.setEscCalibDate(null);
        gtMaster.setEscCalibLoginid(null);
        //Clear next PM escalation date and loginid for all checked in tools
        List<GtPreventMaintenance> resultList =  gtPreventMaintenanceDAO.getGtPreventMaintenance(gtMaster.getBusinessUnit(), gtMaster.getToolNum(), 0);
        for(GtPreventMaintenance gtPmRecord : resultList) {
            gtPmRecord.setEscPmDate(null);
            gtPmRecord.setEscPmLoginid(null);
            gtPreventMaintenanceDAO.saveOrUpdateGtPreventMaint(gtPmRecord, false);
        }
    }

    public GtTransactionOutByEmployeeResponseDTO checkOutTransactionByEmployee(SaveGtTransactionOutRequestDTO request, String remoteHost) throws Exception{
        GtTransactionOutByEmployeeResponseDTO response = new GtTransactionOutByEmployeeResponseDTO();
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        Date currentDbDate = dateUtils.getCurrentUTCDate();
        List<String> transactionToolList = request.getTransactionToolList();
        GtType gtTypeMain = gtTypeDao.getGtType(request.getGtType(), request.getBusinessUnit(), businessUnitList);
//        AcIdsBum acIdsBum = businessUnitDAO.getAcIdsBum(request.getEmployee(), request.getBusinessUnit());
//        request.setEmpSupervisor(acIdsBum.getSupervisor());
        Map<String, String> fails = validateTransactionOutByEmployee(gtTypeMain, request.getWarningAccepted(), businessUnitList, request.getEmployeeScreenInfo(), request.getBusinessUnit(), transactionToolList, request.getEmployee());

        if(fails.isEmpty() || request.isContinueCheckOut()){
            fillInStati();
            List<GtCheckoutPreventValidInfo> failedToolInfo = new ArrayList<>();
            List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
            List<CheckOutToolDisplayMessageDTO> checkedOutToolMessageList = new ArrayList<>();
            Set<String> addedByTstStation = new HashSet<>();
            for(int i = 0; i < transactionToolList.size(); i++){
                String transactionTool = transactionToolList.get(i);
                // TODO: Validate Tools
                boolean isToolValid = request.isAssetValidationAccepted() || validationService.validateAssetNumberForCheckOut(transactionTool, request.getEmployee(), request.getBusinessUnit(), businessUnits, gtTypeMain, addedByTstStation, failedToolInfo, ASSET_TRANSACTION_TYPE.CHECK_OUT_EMPLOYEE, currentDbDate);
                if(isToolValid){
                    //Insert Tool Usage and Update Gt master
                    GtMaster gtMaster = toolDAO.getGtMaster(transactionTool, request.getBusinessUnit(), null, null);
                    if ("T".equals(gtMaster.getUseAsTstStation())) {
                        List<GtMaster> stationList = toolDAO.getTestStationTools(gtMaster.getToolNum(), gtMaster.getBusinessUnit(), gtMaster.getGtype(), gtMaster.getStockRoom());
                        List<String> stationTools = stationList.stream()
                                .filter( t -> inStati.contains(t.getGtStatusCode()))
                                .map( t -> t.getToolNum())
                                .collect(Collectors.toList());
                        if (stationTools != null && !stationTools.isEmpty()) {
                            int j = 0;
                            for (String tool : stationTools ) {
                                j++;
                                transactionToolList.add(i+j, tool);
                            }
                            addedByTstStation.addAll(stationTools);
                        }
                    }
                    String stockRoom = gtMaster.getStockRoom();

                    GtType gtType = getGtType(gtMaster.getGtype(), businessUnits);
                    Date newDueDate = request.getEmployeeScreenInfo().getDateOfExpectedReturn();
//                    Date newDueDate =  isNull(request.getEmployeeScreenInfo().getDateOfExpectedReturn()) ? assetManagementService.calculateToolDueDate(gtMaster.getBusinessUnit(), gtMaster, gtType) : request.getEmployeeScreenInfo().getDateOfExpectedReturn();
                    this.insertGtToolUsageRecordForCheckOut(request, currentDbDate, newDueDate, stockRoom, gtMaster, ASSET_TRANSACTION_TYPE.CHECK_OUT_EMPLOYEE, gtType, businessUnits);
                    this.updateGtMasterForCheckOut(request, currentDbDate, newDueDate, gtType, gtMaster, businessUnits, ASSET_TRANSACTION_TYPE.CHECK_OUT_EMPLOYEE);
                    if(!isNullorEmpty(gtMaster.getTransOutDisplayMessage())){
                        CheckOutToolDisplayMessageDTO checkedOutToolInfo = new CheckOutToolDisplayMessageDTO(transactionTool, gtMaster.getTransOutDisplayMessage());
                        checkedOutToolMessageList.add(checkedOutToolInfo);
                    }
                }
            }
            response.setCheckedOutToolMessageList(checkedOutToolMessageList);
            response.setFailedToolListForPreventValid(failedToolInfo);
            // Perfomed cause Handheld does this. Need to check req if we need this
//            this.insertGtTransactionAuditRecord(request.getEmployee(), request.getBusinessUnit(), transactionToolList.size(), remoteHost, ASSET_TRANSACTION_TYPE.CHECK_OUT_EMPLOYEE);
        }
        //Added to get rid of looping report messages
        if(!fails.isEmpty() && request.isContinueCheckOut() == false){
            response.setFailsList(fails);
        }
        return response;

    }

    private void insertGtToolUsageRecordForCheckOut( SaveGtTransactionOutRequestDTO request, Date currentDbDate, Date newDueDate, String stockRoom, GtMaster gtMaster, Enum trasnactionType, GtType gtType, List<String> businessUnitList) throws Exception{
        if(ASSET_TRANSACTION_TYPE.CHECK_OUT_EMPLOYEE.equals(trasnactionType)){
            this.insertGtToolUsageForCheckOutByEmp(request, currentDbDate, newDueDate, stockRoom, gtMaster, businessUnitList);
            if (gtType.getCalculateToolUsage() != null && (gtType.getCalculateToolUsage().equals("T") || gtType.getCalculateToolUsage().equals("B"))) {
                this.insertGtMasterAssetUsage(request, gtMaster, "EMPLOYEE");
            }
        }
        else if(ASSET_TRANSACTION_TYPE.CHECK_OUT_SUUPLIER.equals(trasnactionType)){
           this.insertGtVendUsageForCheckOutBySupp(request, currentDbDate, newDueDate, stockRoom, gtMaster);
            if (gtType.getCalculateToolUsage() != null && (gtType.getCalculateToolUsage().equals("T") || gtType.getCalculateToolUsage().equals("B"))) {
                this.insertGtMasterAssetUsage(request, gtMaster, "SUPPLIER");
            }
        }
        else if(ASSET_TRANSACTION_TYPE.CHECK_OUT_CUSTOMER.equals(trasnactionType)){
           this.insertGtCustTransForCheckOutByCust(request, currentDbDate, newDueDate, stockRoom, gtMaster);
            if (gtType.getCalculateToolUsage() != null && (gtType.getCalculateToolUsage().equals("T") || gtType.getCalculateToolUsage().equals("B"))) {
                this.insertGtMasterAssetUsage(request, gtMaster, "CUSTOMER");
            }
        }
        else if(ASSET_TRANSACTION_TYPE.CHECK_OUT_TRANSFER.equals(trasnactionType)){
           this.insertGtTransUseForCheckOutToTransfer(request, currentDbDate, stockRoom, gtMaster);
        }
    }

    private void insertGtMasterAssetUsage(SaveGtTransactionOutRequestDTO request, GtMaster gtMaster, String transactionType) throws Exception, Exception {
        //Creating new GT_MASTER_USAGE
        long gtUsageSn = gtToolUseDAO.getNext("GT_MASTER_USAGE", request.getBusinessUnit(), "GT_USAGE_SN").getNextId();
        GtMasterUsage gtMasterUsage = new GtMasterUsage();
        gtMasterUsage.setGtUsageSn(gtUsageSn);
        gtMasterUsage.setModule("GT");
        gtMasterUsage.setToolNum(gtMaster.getToolNum());
        gtMasterUsage.setDateUsed(dateUtils.getCurrentUTCDate());
        gtMasterUsage.setLoginid(userInfo.getLoginId());
        gtMasterUsage.setBusinessUnit(request.getBusinessUnit());
        if ("EMPLOYEE".equals(transactionType) && request.getEmployeeScreenInfo().getWorkOrder() != null) {
            gtMasterUsage.setWorkOrder(request.getEmployeeScreenInfo().getWorkOrder());
        }
        if ("CUSTOMER".equals(transactionType) && request.getCustomerScreenInfo().getProgramCode() != null) {
            gtMasterUsage.setProgramCode(request.getCustomerScreenInfo().getProgramCode());
        }
        //Saving GT_MASTER_USAGE
        gtToolUseDAO.saveOrUpdateAssetUsageRecord(gtMasterUsage);
    }


    private void insertGtToolUsageForCheckOutByEmp(SaveGtTransactionOutRequestDTO request, Date currentDbDate, Date newDueDate, String stockRoom, GtMaster gtMaster, List<String> businessUnitList) throws Exception {
        GtToolUse gtToolUse = new GtToolUse(); //new GtToolUse();
        //assumes validation has been done otherwise we wouldn't be this far to insert another "O" record
        gtToolUse.setToolNumStatus("O");
        gtToolUse.setOutEmployee(request.getEmployee());
        gtToolUse.setOutDate(request.getEmployeeScreenInfo().getDateTaken() == null ? currentDbDate : request.getEmployeeScreenInfo().getDateTaken());
        gtToolUse.setBusinessUnit(gtMaster.getBusinessUnit());
        gtToolUse.setOutLocation(gtMaster.getLocation());
        gtToolUse.setOutStockRoom(stockRoom);
        gtToolUse.setDueDate(newDueDate);
        gtToolUse.setFactoryCode(request.getEmployeeScreenInfo().getFactoryCode());
        gtToolUse.setWorkCenter(request.getEmployeeScreenInfo().getWorkCenter());
        gtToolUse.setProject(request.getEmployeeScreenInfo().getProject());
        gtToolUse.setContract(request.getEmployeeScreenInfo().getContract());
        gtToolUse.setWorkOrder(request.getEmployeeScreenInfo().getWorkOrder());
        gtToolUse.setProgramCode(request.getEmployeeScreenInfo().getProgramCode());
        gtToolUse.setIssuedToLocation(request.getEmployeeScreenInfo().getLocationCode());
        if(!isNullorEmpty(request.getEmployeeScreenInfo().getCommentsText())){
            gtToolUse.setToolUseOutMtsn(memoService.saveMemo("GT", gtToolUse.getBusinessUnit(), request.getEmployeeScreenInfo().getCommentsText(), gtToolUse.getToolUseInMtsn()));
        }
        else{
            gtToolUse.setToolUseOutMtsn(0L);
        }
        gtToolUse.setGtStatusCode("OE");
        //shouldn't be null ever, but if so let's fail early.
        gtToolUse.setGtype(gtMaster.getGtype());
        gtToolUse.setBusinessUnit(gtMaster.getBusinessUnit());
        gtToolUse.setToolNum(gtMaster.getToolNum());
        //        gtToolUse.setParentToolNum(gtMaster.getp);


        GtLocation gtLocation = gtLocationdao.getStockRoomLocation(gtMaster.getLocation(), request.getGtType(),
                request.getStockRoom(), "A", businessUnitList);
        if(gtLocation != null) {
            gtToolUse.setOutPrimaryGtLocContact(gtLocation.getPrimaryGtLocationContact());
            gtToolUse.setOutSecondaryGtLocContact(gtLocation.getSecondaryGtLocationContact());
            gtToolUse.setOutAlternateGtLocContact(gtLocation.getAlternateGtLocationContact());
        }
        String locationCodeValue = !isNullorEmpty(request.getEmployeeScreenInfo().getLocationCode()) ? request.getEmployeeScreenInfo().getLocationCode() : gtMaster.getLocationCode();
        GLocationCodes locationCode = locationDao.getLocation(locationCodeValue, businessUnitList);
        if(locationCode != null) {
            gtToolUse.setOutPrimaryLocContact(locationCode.getPrimaryLocationContact());
            gtToolUse.setOutSecondaryLocContact(locationCode.getSecondaryLocationContact());
            gtToolUse.setOutAlternateLocContact(locationCode.getAlternateLocationContact());
        }
        toolDAO.saveGtToolUse(gtToolUse);
    }

    private void insertGtVendUsageForCheckOutBySupp(SaveGtTransactionOutRequestDTO request, Date currentDbDate, Date newDueDate, String stockRoom, GtMaster gtMaster) throws Exception, Exception{
        GtVendUse gtVendUse =  new GtVendUse();
        gtVendUse.setVendUseSn(0);
        gtVendUse.setBusinessUnit(gtMaster.getBusinessUnit());
        gtVendUse.setToolNum(gtMaster.getToolNum());
        gtVendUse.setGtype(gtMaster.getGtype());
        gtVendUse.setToolNumStatus("O");
        gtVendUse.setVNumber(request.getSupplierScreenInfo().getSupplier());
        gtVendUse.setPoNumber(request.getSupplierScreenInfo().getPoNumber());
        gtVendUse.setLineNumber(request.getSupplierScreenInfo().getPoLineNumber());
        gtVendUse.setReleaseNum(request.getSupplierScreenInfo().getPoReleaseNum());
        gtVendUse.setOutEmployee(request.getEmployee());
        gtVendUse.setOutDate(request.getSupplierScreenInfo().getDateSent() == null ? currentDbDate : request.getSupplierScreenInfo().getDateSent());
        //            gtVendUse.setOutLocation(gtMaster.getLocation()); Need to ask
        gtVendUse.setOutStockRoom(stockRoom); //Need to ask
        gtVendUse.setDueDate(newDueDate);
        if(!isNullorEmpty(request.getSupplierScreenInfo().getCommentsText())){
            gtVendUse.setVendUseOutMtsn(memoService.saveMemo("GT", gtVendUse.getBusinessUnit(), request.getSupplierScreenInfo().getCommentsText(), gtVendUse.getVendUseMtsn()));
        }
        else{
            gtVendUse.setVendUseOutMtsn(0L);
        }
        gtVendUse.setShipperNumber(request.getSupplierScreenInfo().getShipperNumber());
        gtVendUse.setShipperDate(request.getSupplierScreenInfo().getDateOfShipperDocument());
        //            gtVendUse.setParentToolNum(gtMaster.get);
        gtVendUse.setSiteCode(request.getSupplierScreenInfo().getSiteCode());
        gtVendUse.setGtStatusCode("OS");
        gtVendUseDAO.saveOrUpdateVendUse(gtVendUse, true);
    }

    private void insertGtCustTransForCheckOutByCust(SaveGtTransactionOutRequestDTO request, Date currentDbDate, Date newDueDate, String stockRoom, GtMaster gtMaster) throws Exception, Exception{
        GtCustTrans gtCustTrans =  new GtCustTrans();
        gtCustTrans.setCustUseSn(0);
        gtCustTrans.setCustUseGroup(0);
        gtCustTrans.setBusinessUnit(gtMaster.getBusinessUnit());
        gtCustTrans.setToolNum(gtMaster.getToolNum());
        gtCustTrans.setGtype(gtMaster.getGtype());
        gtCustTrans.setToolNumStatus("O");
        gtCustTrans.setPostUid("F");
        gtCustTrans.setProgramCode(request.getCustomerScreenInfo().getProgramCode());
        gtCustTrans.setOwningContract(request.getCustomerScreenInfo().getContract());
        gtCustTrans.setCustomerNumber(request.getCustomerScreenInfo().getCustomer());
        gtCustTrans.setShipperNumber(request.getCustomerScreenInfo().getShippingDocuments());
        gtCustTrans.setShipperDate(request.getCustomerScreenInfo().getDateOfShipperDocument());
        gtCustTrans.setShipperDd250(request.getCustomerScreenInfo().getPackingSlipMsNumDD250());
        gtCustTrans.setShipperDd1149(request.getCustomerScreenInfo().getPackingSlipMsNumDD1149());
        gtCustTrans.setShipperAuthDoc(request.getCustomerScreenInfo().getShipperAuthDoc());
        gtCustTrans.setShipperAuthDate(request.getCustomerScreenInfo().getShipperAuthDate());
        gtCustTrans.setSendProgramNotification(request.getCustomerScreenInfo().isSendNotifToProgram() ? "T" : "F");
        gtCustTrans.setOutEmployee(request.getEmployee());
        gtCustTrans.setOutDate(request.getCustomerScreenInfo().getDateSent() == null ? currentDbDate : request.getCustomerScreenInfo().getDateSent());
        //            gtVendUse.setOutLocation(gtMaster.getLocation()); Need to ask
        gtCustTrans.setOutStockRoom(stockRoom); //Need to ask
        gtCustTrans.setDueDate(newDueDate);
        if(!isNullorEmpty(request.getCustomerScreenInfo().getCommentsText())){
            gtCustTrans.setCustUseOutMtsn(memoService.saveMemo("GT", gtCustTrans.getBusinessUnit(), request.getCustomerScreenInfo().getCommentsText(), gtCustTrans.getCustUseOutMtsn()));
        }
        else{
            gtCustTrans.setCustUseOutMtsn(0L);
        }
        //            gtCustTrans.setParentToolNum(gtMaster.get);
        gtCustTrans.setGtStatusCode("OC");
        gtCustTransDAO.saveOrUpdateOutTransactions(gtCustTrans, true);
    }

    private void insertGtTransUseForCheckOutToTransfer(SaveGtTransactionOutRequestDTO request, Date currentDbDate, String stockRoom, GtMaster gtMaster) throws Exception, Exception{
        GtTransUse gtTransUse =  new GtTransUse();
        gtTransUse.setTransUseSn(0);
        gtTransUse.setToolUseGroup(0);
        gtTransUse.setBusinessUnit(gtMaster.getBusinessUnit());
        gtTransUse.setToolNum(gtMaster.getToolNum());
        gtTransUse.setGtype(gtMaster.getGtype());
        gtTransUse.setToolNumStatus("O");
        gtTransUse.setOutToolType(gtMaster.getGtype());
        gtTransUse.setOutStockRoom(gtMaster.getStockRoom());
        gtTransUse.setInToolType(request.getTransferScreenInfo().getNewToolType());
        gtTransUse.setInStockRoom(request.getTransferScreenInfo().getNewStockRoom());
        gtTransUse.setOutEmployee(request.getEmployee());
        gtTransUse.setOutDate(currentDbDate);
        //            gtVendUse.setOutLocation(gtMaster.getLocation()); Need to ask
        gtTransUse.setOutStockRoom(stockRoom); //Need to ask
        if(!isNullorEmpty(request.getTransferScreenInfo().getCommentsText())){
            gtTransUse.setTransUseOutMtsn(memoService.saveMemo("GT", gtTransUse.getBusinessUnit(), request.getTransferScreenInfo().getCommentsText(), gtTransUse.getTransUseOutMtsn()));
        }
        else{
            gtTransUse.setTransUseOutMtsn(0L);
        }
        //            gtCustTrans.setParentToolNum(gtMaster.get);
        gtTransUse.setGtStatusCode("TO");
        gtTransUseDAO.saveOrUpdateGtTransUse(gtTransUse, true);
    }

    private void updateGtMasterForCheckOut(SaveGtTransactionOutRequestDTO request, Date currentDbDate, Date newDueDate, GtType gtType, GtMaster gtMaster, List<String> businessUnits, Enum trasnactionType) throws Exception{
        //assumes validation has been done otherwise we wouldn't be this far to insert another "O" record
        Long rev = !isNull(gtMaster.getToolNumRev()) ? gtMaster.getToolNumRev() : 0L;
        boolean reCalcCalibDueDate = "T".equals(gtMaster.getRecalcCalDue());
        GtStatus gtStatusCode = null;
        gtMaster.setToolNumRev(rev + 1L);
        if(trasnactionType.equals(ASSET_TRANSACTION_TYPE.CHECK_OUT_EMPLOYEE)){
            gtStatusCode = getAssetStatus(gtMaster.getGtStatusCode(), "A", businessUnits);
            gtMaster.setGtStatusCode("OE");
            gtMaster.setRecalcCalDue("F");
            gtMaster.setLocationCode(!isNullorEmpty(request.getEmployeeScreenInfo().getLocationCode()) ? request.getEmployeeScreenInfo().getLocationCode() : gtMaster.getLocationCode());
            if(reCalcCalibDueDate && "T".equals(gtStatusCode.getRecalcCalDueChkOutEmp())){
                gtMaster.setCalDueDate(this.reCalculateCalibDueDate(currentDbDate, gtMaster));
            }
            gtMaster.setRecalcCalStatusDate(null);
        }
        else if(trasnactionType.equals(ASSET_TRANSACTION_TYPE.CHECK_OUT_SUUPLIER)){
            if(reCalcCalibDueDate){
                gtStatusCode = getAssetStatus(gtMaster.getGtStatusCode(), "A", businessUnits);
                //gtStatusCode = gtStatusDAO.getAssetStatus("OS", "A", businessUnits);
                if("T".equals(gtStatusCode.getRecalcCalDueChkOutSup())){
                    gtMaster.setCalDueDate(this.reCalculateCalibDueDate(currentDbDate, gtMaster));
                }
            }
            gtMaster.setGtStatusCode("OS");
            gtMaster.setRecalcCalDue("F");
            gtMaster.setRecalcCalStatusDate(null);
        }
        else if(trasnactionType.equals(ASSET_TRANSACTION_TYPE.CHECK_OUT_CUSTOMER)){
            gtMaster.setGtStatusCode("OC");
            gtMaster.setOwningOrganization(!isNullorEmpty(request.getCustomerScreenInfo().getCustomer()) ? request.getCustomerScreenInfo().getCustomer() : gtMaster.getOwningOrganization());
            gtMaster.setOwningContract(!isNullorEmpty(request.getCustomerScreenInfo().getContract()) ? request.getCustomerScreenInfo().getContract() : gtMaster.getOwningContract());
            gtMaster.setContractPostDate(!isNullorEmpty(request.getCustomerScreenInfo().getContract()) ? currentDbDate : gtMaster.getContractPostDate());
        }
        else if(trasnactionType.equals(ASSET_TRANSACTION_TYPE.CHECK_OUT_TRANSFER)){

            if(reCalcCalibDueDate){
                gtStatusCode = getAssetStatus(gtMaster.getGtStatusCode(), "A", businessUnits);
                //gtStatusCode = gtStatusDAO.getAssetStatus("TO", "A", businessUnits);
                if("T".equals(gtStatusCode.getRecalcCalDueTransOut())){
                    gtMaster.setCalDueDate(this.reCalculateCalibDueDate(currentDbDate, gtMaster));
                }
            }
            gtMaster.setGtStatusCode("TO");
            gtMaster.setRecalcCalDue("F");
            gtMaster.setRecalcCalStatusDate(null);
        }
        gtMaster.setStatusCodeDate(currentDbDate);
        gtMaster.setDateModified(currentDbDate);
        gtMaster.setWhoModified(userInfo.getLoginId());
        gtMaster.setStatusCodeLogin(request.getEmployee());
        gtMaster.setDueDate(newDueDate);
        gtMaster.setEscTransDate(null);
        gtMaster.setEscTransLoginid(null);
//        gtMaster.setPriority();
        List<GtPreventMaintenance> gtPreventMaintenance = gtPreventMaintenanceDAO.getGtPreventMaintenance(gtMaster.getBusinessUnit(), gtMaster.getToolNum(), 0);
        if("T".equals(gtType.getCalculateToolUsage()) || "B".equals(gtType.getCalculateToolUsage())){
            // For Calibration
            if( "Uses".equalsIgnoreCase(gtMaster.getFrequencyType())){
                gtMaster.setTotalNumUses(!isNull(gtMaster.getTotalNumUses()) ? gtMaster.getTotalNumUses() +1 : 1);
                gtMaster.setCalUses(!isNull(gtMaster.getCalUses()) ? gtMaster.getCalUses() +1 : 1);
                if(!isNull(gtMaster.getCalUses()) && !isNull(gtMaster.getFrequency()) && Objects.equals(gtMaster.getCalUses(), gtMaster.getFrequency())){
                    gtMaster.setCalDueDate(currentDbDate);
                }
            }
            // For PM
//            List<String> businessUnits = businessUnitService.getBusinessUnitList(gtMaster.getBusinessUnit());
            Date today = dateUtils.getCurrentUTCDate();
            if(gtPreventMaintenance != null && !gtPreventMaintenance.isEmpty()){
                List<GtPreventMaintenance> usesPmList = gtPreventMaintenance.stream().filter(pmRec -> "Uses".equals(pmRec.getPmType())).collect(Collectors.toList());
                if(usesPmList !=null && !usesPmList.isEmpty()){
                    // There can be only one "Uses" record hence 0
                    GtPreventMaintenance gtPreventMaintenanceUse = usesPmList.get(0);
                    if(gtPreventMaintenanceUse.getIntervalsQtyToDate() == null) {
                        gtPreventMaintenanceUse.setIntervalsQtyToDate(BigDecimal.ONE);
                    } else {
                        gtPreventMaintenanceUse.getIntervalsQtyToDate().add(BigDecimal.ONE);
                    }

                    gtPreventMaintenanceUse.setPmTotalNumUses(gtPreventMaintenanceUse.getPmTotalNumUses()  != null ? gtPreventMaintenanceUse.getPmTotalNumUses() + 1L : 1L);
                    gtPreventMaintenanceUse.setPmCalUses(gtPreventMaintenanceUse.getPmCalUses()  != null ? gtPreventMaintenanceUse.getPmCalUses() + 1L : 1L);
                    if (!isNull(gtPreventMaintenanceUse.getPmFrequency()) && !isNull(gtPreventMaintenanceUse.getPmCalUses()) && gtPreventMaintenanceUse.getPmFrequency().equals(gtPreventMaintenanceUse.getPmCalUses())) {
                        gtPreventMaintenanceUse.setPmDueDate(today);
                    }
                    gtPreventMaintenanceDAO.saveOrUpdateGtPreventMaint(gtPreventMaintenanceUse, false);
                }
            }
        }
        gtMaster.setEscCalibLoginid(null);
        Boolean setEscalationDate = shouldSetEscalationDate(request.getSupplierScreenInfo(), request.getBusinessUnit(), trasnactionType);
        if (setEscalationDate) {
            Date escCalibDate = assetManagementService.getEscCalibDate(gtMaster.getBusinessUnit(), gtMaster, gtType);
            if (!isNull(escCalibDate)) {
                gtMaster.setEscCalibDate(escCalibDate);
            }
        }

        if(setEscalationDate) {
            gtMaster.setEscTransDate(assetManagementService.getEscTransectionDate(gtMaster.getBusinessUnit(), gtMaster, gtType));
        }
        if(gtPreventMaintenance != null && !gtPreventMaintenance.isEmpty()) {
            for(GtPreventMaintenance gtPmRecord : gtPreventMaintenance) {
                if(setEscalationDate) {
                    gtPmRecord.setEscPmDate(assetManagementService.getEscPmDate(gtPmRecord.getBusinessUnit(), gtPmRecord, gtType));
                }
                gtPmRecord.setEscPmLoginid(null);
                gtPreventMaintenanceDAO.saveOrUpdateGtPreventMaint(gtPmRecord, false);
            }
        }

        toolDAO.saveGtMaster(gtMaster);
    }

    /**
     * If transaction Type is "Out To Supplier"
     * and
     * "Suppress Escalation Email" parameter of that supplier is checked,
     * then do not set escalation date.
     * Otherwise, set date.
     */
    private Boolean shouldSetEscalationDate(CheckOutToSupScreenInfoObj supplierScreenInfo, String businessUnit, Enum transactionType){
        if(transactionType.equals(ASSET_TRANSACTION_TYPE.CHECK_OUT_SUUPLIER)) {
            GVendor gVendor = supplierDAO.getSupplier(supplierScreenInfo.getSupplier(), businessUnit, userService.getParentBusinessUnit(businessUnit));
            return gVendor.getSuppressEscalationEmail().equalsIgnoreCase("F");
        }
        return true;
    }

    private void sendEmailNotificationForCheckOutToCust(GtMaster gtMaster, GtPreventMaintenance preventMaintenance, SaveGtTransactionOutRequestDTO request, List<String> businessUnits, GtTypeExt gtTypeExt) throws Exception{
        String templateDescription = "";
        if(gtTypeExt == null) {
            templateDescription = "Default GT Program Notification Template";
        } else {
            templateDescription = gtTypeExt.getGtPrgNotifTemplt();
        }

        if(request.getCustomerScreenInfo().isSendNotifToProgram() && !isNullorEmpty(request.getCustomerScreenInfo().getProgramCode()) && !isNullorEmpty(templateDescription)){
           List<GtProgramToLogin> gtProgramToLoginList = gtProgramToLoginDAO.getProgramToLoginList(request.getCustomerScreenInfo().getProgramCode(), businessUnits);
           if(!isNull(gtProgramToLoginList)){
               for(GtProgramToLogin programToLogin: gtProgramToLoginList) {
                   notificationTemplateService.writeEmailRecordForGt(gtMaster, preventMaintenance, templateDescription, request.getCustomerScreenInfo().getCommentsText(),
                           false, programToLogin.getLoginid(), null, request.getCustomerScreenInfo().getCustomer());
                   // sending comments but never used
               }
           }

        }
    }

    public Date reCalculateCalibDueDate(Date currentDB, GtMaster gtMaster){
        Date newCalibDueDate = null;
        long difference1  = gtMaster.getRecalcCalStatusDate() != null ?  dateUtils.differenceInDays(gtMaster.getRecalcCalStatusDate(), currentDB) : 0;
//        Date newBaseDate = dateUtils.addDay(currentDB, (int)difference1);
//        long difference2  = gtMaster.getRecalcCalStatusDate() != null ?  dateUtils.differenceInDays(newBaseDate, gtMaster.getCalDueDate()) : 0;
//        newCalibDueDate = dateUtils.addDay(newBaseDate, (int)difference2);
        newCalibDueDate = dateUtils.addDay(gtMaster.getCalDueDate(), (int)difference1);
        return newCalibDueDate;
    }

//    private void insertGtTransactionAuditRecord(String loginId, String businessUnit, long toolQty, String remoteHost, Enum transactionType) throws UnknownHostException, SQLException{
//        GTransactionAudit gTransactionAuditObj =  new GTransactionAudit();
//        gTransactionAuditObj.setLoginId(loginId);
//        gTransactionAuditObj.setApplicationId(APPLICATION_ID.TIPQA.toString());
//        gTransactionAuditObj.setBusinessUnit(businessUnit);
//        gTransactionAuditObj.setTransactionType(transactionType.toString());
//        gTransactionAuditObj.setTransactionQuantity(toolQty);
//        gTransactionAuditObj.setMachine(remoteHost);
//        gTransactionAuditObj.setServerName(InetAddress.getLocalHost().getHostName());
//        gTransactionAuditDAO.insertIntoGTransactionAudit(gTransactionAuditObj);
//    }

    public GtTransactionOutToSupResponseDTO checkOutTransactionToSupplier(SaveGtTransactionOutRequestDTO request, String remoteHost) throws Exception{
        GtTransactionOutToSupResponseDTO response = new GtTransactionOutToSupResponseDTO();
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        Date currentDbDate = dateUtils.getCurrentUTCDate();
        List<String> transactionToolList = request.getTransactionToolList();
        GtType gtTypeMain = gtTypeDao.getGtType(request.getGtType(), request.getBusinessUnit(), businessUnitList);
        Map<String, String> fails = validateTransactionOutToSupplier(gtTypeMain, request.getWarningAccepted(), request.getSupplierScreenInfo(), request.getBusinessUnit(), businessUnitList, transactionToolList);

        if(fails.isEmpty()){
            fillInStati();
            List<GtCheckoutPreventValidInfo> failedToolInfo = new ArrayList<>();
            List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
            List<CheckOutToolDisplayMessageDTO> checkedOutToolMessageList = new ArrayList<>();
            Set<String> addedByTstStation = new HashSet<>();
            for(int i = 0; i < transactionToolList.size(); i++){
                String transactionTool = transactionToolList.get(i);
                // TODO: Validate Tools
                boolean isToolValid = request.isAssetValidationAccepted() || validationService.validateAssetNumberForCheckOut(transactionTool, request.getEmployee(), request.getBusinessUnit(), businessUnits, gtTypeMain, addedByTstStation, failedToolInfo, ASSET_TRANSACTION_TYPE.CHECK_OUT_SUUPLIER, currentDbDate);
                if(isToolValid){
                    //Insert Tool Usage and Update Gt master
                    GtMaster gtMaster = toolDAO.getGtMaster(transactionTool, request.getBusinessUnit(), null, null);
                    if ("T".equals(gtMaster.getUseAsTstStation())) {
                        List<GtMaster> stationList = toolDAO.getTestStationTools(gtMaster.getToolNum(), gtMaster.getBusinessUnit(), gtMaster.getGtype(), gtMaster.getStockRoom());
                        List<String> stationTools = stationList.stream()
                                .filter( t -> inStati.contains(t.getGtStatusCode()))
                                .map( t -> t.getToolNum()).collect(Collectors.toList());
                        if (stationTools != null && !stationTools.isEmpty()) {
                            int j = 0;
                            for (String tool : stationTools ) {
                                j++;
                                transactionToolList.add(i+j, tool);
                            }
                            addedByTstStation.addAll(stationTools);
                        }
                    }
                    String stockRoom = gtMaster.getStockRoom();

                    GtType gtType = getGtType(gtMaster.getGtype(), businessUnits);
                    Date newDueDate =  isNull(request.getSupplierScreenInfo().getDateOfExpectedReturn()) ? assetManagementService.calculateToolDueDate(gtMaster.getBusinessUnit(), gtMaster, gtType) : request.getSupplierScreenInfo().getDateOfExpectedReturn();
                    this.insertGtToolUsageRecordForCheckOut(request, currentDbDate, newDueDate, stockRoom, gtMaster, ASSET_TRANSACTION_TYPE.CHECK_OUT_SUUPLIER, gtType, businessUnits);
                    this.updateGtMasterForCheckOut(request, currentDbDate, newDueDate, gtType, gtMaster, businessUnits, ASSET_TRANSACTION_TYPE.CHECK_OUT_SUUPLIER);
                    if(!isNullorEmpty(gtMaster.getTransOutDisplayMessage())){
                        CheckOutToolDisplayMessageDTO checkedOutToolInfo = new CheckOutToolDisplayMessageDTO(transactionTool, gtMaster.getTransOutDisplayMessage());
                        checkedOutToolMessageList.add(checkedOutToolInfo);
                    }
                }
            }
            response.setFailedToolListForPreventValid(failedToolInfo);
            // Perfomed cause Handheld does this. Need to check req if we need this
//            this.insertGtTransactionAuditRecord(request.getEmployee(), request.getBusinessUnit(), transactionToolList.size(), remoteHost, ASSET_TRANSACTION_TYPE.CHECK_OUT_SUUPLIER);
        }
        response.setFailsList(fails);
        return response;
    }

    public GtTransactionOutToCustResponseDTO checkOutTransactionToCustomer(SaveGtTransactionOutRequestDTO request, String remoteHost) throws Exception{
        GtTransactionOutToCustResponseDTO response = new GtTransactionOutToCustResponseDTO();
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        Date currentDbDate = dateUtils.getCurrentUTCDate();
        List<String> transactionToolList = request.getTransactionToolList();
        GtType gtTypeMain = gtTypeDao.getGtType(request.getGtType(), request.getBusinessUnit(), businessUnitList);
        Map<String, String> fails = validateTransactionOutToCustomer(gtTypeMain, request.getWarningAccepted(), request.getCustomerScreenInfo(), request.getBusinessUnit(), businessUnitList);
        if(fails.isEmpty()){
            fillInStati();
            List<GtCheckoutPreventValidInfo> failedToolInfo = new ArrayList<>();
            List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
            List<CheckOutToolDisplayMessageDTO> checkedOutToolMessageList = new ArrayList<>();
            Set<String> addedByTstStation = new HashSet<>();
            for(int i = 0; i < transactionToolList.size(); i++){
                String transactionTool = transactionToolList.get(i);
                // TODO: Validate Tools
                boolean isToolValid = request.isAssetValidationAccepted() || validationService.validateAssetNumberForCheckOut(transactionTool, request.getEmployee(), request.getBusinessUnit(), businessUnits, gtTypeMain, addedByTstStation, failedToolInfo, ASSET_TRANSACTION_TYPE.CHECK_OUT_CUSTOMER, currentDbDate);
                if(isToolValid){
                    //Insert Tool Usage and Update Gt master
                    GtMaster gtMaster = toolDAO.getGtMaster(transactionTool, request.getBusinessUnit(), null, null);
                    if ("T".equals(gtMaster.getUseAsTstStation())) {
                        List<GtMaster> stationList = toolDAO.getTestStationTools(gtMaster.getToolNum(), gtMaster.getBusinessUnit(), gtMaster.getGtype(), gtMaster.getStockRoom());
                        List<String> stationTools = stationList.stream()
                                .filter( t -> inStati.contains(t.getGtStatusCode()))
                                .map( t -> t.getToolNum()).collect(Collectors.toList());
                        if (stationTools != null && !stationTools.isEmpty()) {
                            int j = 0;
                            for (String tool : stationTools ) {
                                j++;
                                transactionToolList.add(i+j, tool);
                            }
                            addedByTstStation.addAll(stationTools);
                        }
                    }
                    String stockRoom = gtMaster.getStockRoom();
                    GtType gtType = gtTypeDao.getGtType(gtMaster.getGtype(), request.getBusinessUnit(), businessUnits);
                    Date newDueDate = request.getCustomerScreenInfo().getDateOfExpectedReturn();
                    this.insertGtToolUsageRecordForCheckOut(request, currentDbDate, newDueDate, stockRoom, gtMaster, ASSET_TRANSACTION_TYPE.CHECK_OUT_CUSTOMER, gtType, businessUnits);
                    this.updateGtMasterForCheckOut(request, currentDbDate, newDueDate, gtType, gtMaster, businessUnitList, ASSET_TRANSACTION_TYPE.CHECK_OUT_CUSTOMER);
                    if(!isNullorEmpty(gtMaster.getTransOutDisplayMessage())){
                        CheckOutToolDisplayMessageDTO checkedOutToolInfo = new CheckOutToolDisplayMessageDTO(transactionTool, gtMaster.getTransOutDisplayMessage());
                        checkedOutToolMessageList.add(checkedOutToolInfo);
                    }

                    this.sendEmailNotificationForCheckOutToCust(gtMaster,
                            gtPreventMaintenanceDAO.getGtPreventMaintenanceWithEarliestDueDate(gtMaster.getBusinessUnit(), gtMaster.getToolNum()),
                            request,
                            businessUnits,
                            gtType.getGtTypeExt());
                }
            }
            if(failedToolInfo.isEmpty()){
            }
            response.setFailedToolListForPreventValid(failedToolInfo);
            // Perfomed cause Handheld does this. Need to check req if we need this
//            this.insertGtTransactionAuditRecord(request.getEmployee(), request.getBusinessUnit(), transactionToolList.size(), remoteHost, ASSET_TRANSACTION_TYPE.CHECK_OUT_CUSTOMER);
        }
        response.setFailsList(fails);
        response.setDateSent(request.getCustomerScreenInfo().getDateSent());
        response.setDateOfExpectedReturn(request.getCustomerScreenInfo().getDateOfExpectedReturn());
        return response;
    }

    public GtTransactionOutToTransResponseDTO checkOutTransactionToTransfer(SaveGtTransactionOutRequestDTO request, String remoteHost) throws Exception{
        GtTransactionOutToTransResponseDTO response = new GtTransactionOutToTransResponseDTO();
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        Date currentDbDate = dateUtils.getCurrentUTCDate();
        List<String> transactionToolList = request.getTransactionToolList();
        GtType gtTypeMain = gtTypeDao.getGtType(request.getGtType(), request.getBusinessUnit(), businessUnitList);
        Map<String, String> fails = validateTransactionOutToTransfer(request.getWarningAccepted(), request.getBusinessUnit(), businessUnitList, transactionToolList);
        if (fails.isEmpty() && !transactionToolList.isEmpty()) {
            fillInStati();
            List<GtCheckoutPreventValidInfo> failedToolInfo = new ArrayList<>();
            List<CheckOutToolDisplayMessageDTO> checkedOutToolMessageList = new ArrayList<>();
            List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
            Set<String> addedByTstStation = new HashSet<>();
            for (int i = 0; i < transactionToolList.size(); i++) {
                String transactionTool = transactionToolList.get(i);
                // Validate Tools
                boolean isToolValid = request.isAssetValidationAccepted() || validationService.validateAssetNumberForCheckOut(transactionTool, request.getEmployee(), request.getBusinessUnit(), businessUnits, gtTypeMain, addedByTstStation, failedToolInfo, ASSET_TRANSACTION_TYPE.CHECK_OUT_TRANSFER, currentDbDate);
                if (isToolValid) {
                    //Insert Tool Usage and Update Gt master
                    GtMaster gtMaster = toolDAO.getGtMaster(transactionTool, request.getBusinessUnit(), null, null);
                    if ("T".equals(gtMaster.getUseAsTstStation())) {
                        List<GtMaster> stationList = toolDAO.getTestStationTools(gtMaster.getToolNum(), gtMaster.getBusinessUnit(), gtMaster.getGtype(), gtMaster.getStockRoom());
                        List<String> stationTools = stationList.stream()
                                .filter( t -> inStati.contains(t.getGtStatusCode()))
                                .map( t -> t.getToolNum()).collect(Collectors.toList());
                        if (stationTools != null && !stationTools.isEmpty()) {
                            int j = 0;
                            for (String tool : stationTools ) {
                                j++;
                                transactionToolList.add(i+j, tool);
                            }
                            addedByTstStation.addAll(stationTools);
                        }
                    }
                    String stockRoom = gtMaster.getStockRoom();
                    GtType gtType = getGtType(gtMaster.getGtype(), businessUnits);
                    Date newDueDate = assetManagementService.calculateToolDueDate(gtMaster.getBusinessUnit(), gtMaster, gtType);
                    this.insertGtToolUsageRecordForCheckOut(request, currentDbDate, newDueDate, stockRoom, gtMaster, ASSET_TRANSACTION_TYPE.CHECK_OUT_TRANSFER, gtType, businessUnits);
                    this.updateGtMasterForCheckOut(request, currentDbDate, newDueDate, gtType, gtMaster, businessUnits, ASSET_TRANSACTION_TYPE.CHECK_OUT_TRANSFER);
                    if (!isNullorEmpty(gtMaster.getTransOutDisplayMessage())) {
                        CheckOutToolDisplayMessageDTO checkedOutToolInfo = new CheckOutToolDisplayMessageDTO(transactionTool, gtMaster.getTransOutDisplayMessage());
                        checkedOutToolMessageList.add(checkedOutToolInfo);
                    }
                }
            }
            response.setFailedToolListForPreventValid(failedToolInfo);
            // Perfomed cause Handheld does this. Need to check req if we need this
            //            this.insertGtTransactionAuditRecord(request.getEmployee(), request.getBusinessUnit(), transactionToolList.size(), remoteHost, ASSET_TRANSACTION_TYPE.CHECK_OUT_TRANSFER);
        }
        response.setFailsList(fails);
        return response;
    }

     private Map<String, String> validateTransactionOutToTransfer(List<String> warningAccepted, String businessUnit, List<String> businessUnitList, List<String> transactionToolList) {
        Map<String, String> fails = new HashMap();
        if(warningAccepted.contains("recalculate") == false) {
            List<String> recalcTransactionsList = new ArrayList<>();
            List<String> recalcTransactionsListwithDates = new ArrayList<>();
            for(String transactionTool : transactionToolList){
                GtMaster gtMaster = toolDAO.getGtMaster(transactionTool, businessUnit, null, null);
                GtStatus gtStatusCode = getAssetStatus(gtMaster.getGtStatusCode(), "A", businessUnitList);
                Date currentDbDate = dateUtils.getCurrentUTCDate();
                if("T".equals(gtMaster.getRecalcCalDue()) && "T".equals(gtStatusCode.getRecalcCalDueTransOut())){
                    recalcTransactionsList.add(transactionTool);
                    if (gtMaster.getCalDueDate() != null) {
                        Long numberOfDays = gtMaster.getRecalcCalStatusDate() != null ? dateUtils.differenceInDays(gtMaster.getRecalcCalStatusDate(),currentDbDate) : 0;
                        int numOfDays = numberOfDays.intValue();
                        Date newCalDueDate = numOfDays > 0 ? DateUtils.addDays(gtMaster.getCalDueDate(),numOfDays) : gtMaster.getCalDueDate();
                        SimpleDateFormat dateFormatter = new SimpleDateFormat("MM/dd/yyyy");
                        recalcTransactionsListwithDates.add(transactionTool + "%2%" + dateFormatter.format(newCalDueDate));
                    }
                }
            }
            if(recalcTransactionsList.size() > 0){
                if(recalcTransactionsList.size() == 1) {
                    fails.put("recalculate", recalcTransactionsListwithDates.stream().collect(Collectors.joining(",")));
                } else {
                    fails.put("recalculate", recalcTransactionsList.stream().collect(Collectors.joining(",")));
                }
            }
        }
        return fails;
    }

    public DateOfExpectedReturnForGtCheckOutResponseDTO getDateOfExpectedReturnForCheckOut(DateOfExpectedReturnForGtCheckOutRequestDTO request) throws SQLException{
        DateOfExpectedReturnForGtCheckOutResponseDTO response = new DateOfExpectedReturnForGtCheckOutResponseDTO();
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        GtType gtTypeMain = gtTypeDao.getGtType(request.getGtType(), request.getBusinessUnit(), businessUnitList);
        Date dateOfExpectedReturn = assetManagementService.calculateToolDueDate(gtTypeMain.getBusinessUnit(), null, gtTypeMain);
        response.setDateOfExpectedReturn(dateOfExpectedReturn);
        return response;
    }


    public SaveGtTransactionInTransferInResponseDTO saveGtTransactionInTransferIn(SaveGtTransactionInTransferInRequestDTO request) throws Exception{
        SaveGtTransactionInTransferInResponseDTO response = new SaveGtTransactionInTransferInResponseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        Map<String, Map<String, String> > failsList = new HashMap();
        Map<String, Map<String, GtMaster> > advisoryList = new HashMap();
        Date currentDbDate = dateUtils.getCurrentUTCDate();
        GtType gtType = gtTypeDao.getGtType(request.getGtType(), request.getBusinessUnit(), businessUnitList);
        List<GtTransactionInTransferInDTO> transactionList = request.getTransactionList();
//        GtType gtType = gtTypeDao.getGtType(request.getGtType(), request.getBusinessUnit(), businessUnitList);
        for(GtTransactionInTransferInDTO transaction : transactionList){
            GtCommonTransactionInDataDTO commonData = new GtCommonTransactionInDataDTO();
            BeanUtils.copyProperties(transaction, commonData);
            commonData.setStockRoom(request.getStockRoom());
// Commented Stock room Location validation as per 39118
//            Map<String, String> fails = validateTransactionInCommon(gtType, request.getWarningAccepted(), businessUnitList, commonData);
//            if(!fails.isEmpty()){
//                failsList.put(transaction.getToolNum(), fails);
//            }
        }

        if(failsList.isEmpty()){
            for (int i = 0; i < transactionList.size(); i++) {
                GtTransactionInTransferInDTO transaction = transactionList.get(i);
                GtMaster gtMaster = gtMasterDAO.getGtMasterByPk(transaction.getGtMasterPk());
                if ("T".equals(gtMaster.getUseAsTstStation())) {
                    List<GtMaster> stationList = toolDAO.getTestStationTools(gtMaster.getToolNum(), gtMaster.getBusinessUnit(), gtMaster.getGtype(), gtMaster.getStockRoom());
                    GtMaster finalGtMaster = gtMaster;
                    List<GtMaster> stationTools = stationList.stream()
                            .filter( t -> StringUtils.equals(t.getGtStatusCode(), finalGtMaster.getGtStatusCode()))
                            .collect(Collectors.toList());
                    if (stationTools != null && !stationTools.isEmpty()) {
                        int j = 0;
                        for (GtMaster tool : stationTools ) {
                            GtTransUse tu = gtTransUseDAO.getTransUse(tool.getToolNum(), businessUnitList, "O");
                            if (!isNull(tu)) {
                                GtTransactionInTransferInDTO dto = new GtTransactionInTransferInDTO();
                                dto.setToolNum(tool.getToolNum());
                                dto.setGtMasterPk(tool.getGtMasterPk());
                                dto.setGtTransUsePk(tu.getGtTransUsePk());
                                dto.setCommentInText(transaction.getCommentInText());
                                dto.setCalDueDate(transaction.getCalDueDate());
                                dto.setInDate(transaction.getInDate());
                                dto.setLocation(transaction.getLocation());
                                j++;
                                transactionList.add(i + j, dto);
                            }
                        }
                    }
                }
                GtTransUse gtTransUse = gtTransUseDAO.getGtTransUseByPk(transaction.getGtTransUsePk());
                GtLocation gtLocation = gtLocationdao.getStockRoomLocation(transaction.getLocation(), request.getGtType(),
                        request.getStockRoom(), "A", businessUnitList);
//              TODO:  String outGtType = gtMaster.getGtype(); // for other table's updating

                //Update GT Master
                gtMaster = updateTransactionInCommonData(gtMaster, currentDbDate);
                gtMaster.setGtStatusCode("TI");
                gtMaster.setCalDueDate(transaction.getCalDueDate());
                gtMaster.setGtype(request.getGtType());
                gtMaster.setLocation(transaction.getLocation());
                gtMaster.setToolFamily(request.getGtType());
                gtMaster.setStockRoom(request.getStockRoom());
                this.clearEscalationInfoOnCheckIn(gtMaster);
                //Update Gt Trans Use
                gtTransUse.setToolNumStatus("I");
                gtTransUse.setInEmployee(request.getEmployee());
                gtTransUse.setInDate(currentDbDate);
                if(!isNullorEmpty(transaction.getCommentInText())){
                    gtTransUse.setTransUseInMtsn(memoService.saveMemo("GT", gtTransUse.getBusinessUnit(), transaction.getCommentInText(), gtTransUse.getTransUseInMtsn()));
                }
                gtTransUse.setInLocation(transaction.getLocation());
                if(gtLocation != null) {
                    gtTransUse.setInPrimaryGtLocContact(gtLocation.getPrimaryGtLocationContact());
                    gtTransUse.setInSecondaryGtLocContact(gtLocation.getSecondaryGtLocationContact());
                    gtTransUse.setInAlternateGtLocContact(gtLocation.getAlternateGtLocationContact());
                }
                gtTransUse.setGtStatusCode("TI");

                gtMasterDAO.saveOrUpdateTransactionInAndGtMaster(gtTransUse, gtMaster);
                Map<String, GtMaster> advisory = validateAdvisoryCheckIn(gtType, gtMaster);
                if(!advisory.isEmpty()){
                    advisoryList.put(transaction.getToolNum(), advisory);
                }
            }
        }
        response.setFailsList(failsList);
        response.setAdvisoryList(advisoryList);
        return response;
    }

    public BaseDTO saveOrUpdateRecordToolUsages(SaveUpdateRecordToolUsagesRequestDTO request) throws SQLException {
        BaseDTO response = new BaseDTO();
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        GWorkOrders gWorkOrder = workOrderDAO.getGWorkOrder(request.getWorkOrder(), businessUnitList);
        if(gWorkOrder != null) {
            GWorkOrderOperationSteps gWorkOrderOperationSteps = workOrderDAO.getGWorkOrderOperationStep(request.getWorkOrder(), request.getOperationCode(), Long.toString(request.getStepOrder()), Long.toString(request.getStepOrderSub()), request.getBusinessUnit(), "");
            if(gWorkOrderOperationSteps == null) {
                response.setMessage("INVALID_ROUTING_MESSAGE");
                return response;
            }
            GtMaster oldGtMaster = gtMasterDAO.getGtMaster(request.getBusinessUnit(), request.getToolNum());
            if(oldGtMaster != null) {
                if(gtToolUseDAO.checkGtStatusUsageMode(request.getToolNum(), request.getBusinessUnit(), businessUnitList)) {

                    //Creating new GT_MASTER_USAGE
                    long gtUsageSn = gtToolUseDAO.getNext("GT_MASTER_USAGE", request.getBusinessUnit(), "GT_USAGE_SN").getNextId();
                    GtMasterUsage gtMasterUsage = new GtMasterUsage();
                    gtMasterUsage.setGtUsageSn(gtUsageSn);
                    gtMasterUsage.setModule("GT");
                    gtMasterUsage.setToolNum(request.getToolNum());
                    gtMasterUsage.setDateUsed(dateUtils.getCurrentUTCDate());
                    gtMasterUsage.setLoginid(userInfo.getLoginId());
                    gtMasterUsage.setBusinessUnit(request.getBusinessUnit());
                    gtMasterUsage.setWorkOrder(request.getWorkOrder());
                    gtMasterUsage.setOperation(request.getOperationCode());
                    gtMasterUsage.setStepOrder(request.getStepOrder());
                    gtMasterUsage.setStepOrderSub(request.getStepOrderSub());
                    // Populate matching fields from Work Order
                    gtMasterUsage.setPartNumber(gWorkOrder.getPartNumber());
                    gtMasterUsage.setProject(gWorkOrder.getProject());
                    gtMasterUsage.setFactoryCode(gWorkOrder.getFactoryCode());
                    gtMasterUsage.setContract(gWorkOrder.getContract());
                    gtMasterUsage.setWorkCenter(gWorkOrderOperationSteps.getWorkCenter());
                    gtMasterUsage.setDeptNumber(gWorkOrderOperationSteps.getDeptCode());

                    //Updateing GT_MASTER
                    oldGtMaster.setToolNumRev(oldGtMaster.getToolNumRev() + 1);
                    GtType gtType = gtTypeDao.getGtType(oldGtMaster.getGtype(), oldGtMaster.getBusinessUnit(), businessUnitList);
                    if("Uses".equalsIgnoreCase(oldGtMaster.getFrequencyType()) && gtType != null && ("T".equalsIgnoreCase(gtType.getCalculateToolUsage()) || "B".equalsIgnoreCase(gtType.getCalculateToolUsage()))) {
                        oldGtMaster.setTotalNumUses(oldGtMaster.getTotalNumUses() + 1);
                        oldGtMaster.setCalUses(oldGtMaster.getCalUses() + 1);
                    }
                    oldGtMaster.setDateModified(dateUtils.getCurrentUTCDate());
                    oldGtMaster.setWhoModified(userInfo.getLoginId());

                    //Saving GT_MASTER_USAGE
                    gtToolUseDAO.saveOrUpdateRecordToolUsages(gtMasterUsage, oldGtMaster);

                    // Write to SFE_TOOL_USAGE so GT-recorded asset usage is visible in SFE Asset Usage modal
                    SFEToolUsage sfeToolUsage = new SFEToolUsage();
                    sfeToolUsage.setGtUsageSn(gtUsageSn);
                    sfeToolUsage.setModuleSn(gWorkOrderOperationSteps.getGWorkOrderOperStepsPk());
                    sfeToolUsage.setModule("GT");
                    sfeToolUsage.setToolNum(request.getToolNum());
                    sfeToolUsage.setBusinessUnit(request.getBusinessUnit());
                    sfeToolUsage.setWorkOrder(request.getWorkOrder());
                    sfeToolUsage.setOperationCode(request.getOperationCode());
                    sfeToolUsage.setStepOrder((long) request.getStepOrder());
                    sfeToolUsage.setStepOrderSub((long) request.getStepOrderSub());
                    sfeToolUsage.setPartNumber(gWorkOrder.getPartNumber());
                    sfeToolUsage.setWhoModified(userInfo.getLoginId());
                    sfeToolUsage.setDateModified(dateUtils.getCurrentUTCDate());
                    try {
                        sfeToolUsageDAO.saveSFEToolUsage(sfeToolUsage, false);
                    } catch (Exception e) {
                        logger.error("Failed to write SFE_TOOL_USAGE for gtUsageSn={}: {}", gtUsageSn, e.getMessage(), e);
                        throw new RuntimeException("Failed to save SFE tool usage record", e);
                    }
                } else {
                    response.setMessage("GT_STATUS_USAGE_MODE_PREVENTED");
                }
            } else {
                response.setMessage("PLEASE_ENTER_VALID_TOOL_NUMBER");
            }
        } else {
            response.setMessage("ENTER_VALID_WORK_ORDER");
        }

        return response;
    }

    public Map<String, List<GtAssetToStockRoomDTO>> getAssetToStockRoomLocationList(List<String> toolNumList,
                                                                                    String gtType, String stockRoom,
                                                                                    String businessUnit) {
        Map<String, List<GtAssetToStockRoomDTO>> assetToStockRoomLocationList = new HashMap<>();
        List<String> businessUnitList = businessUnitDAO.getBusinessUnitList(businessUnit);
        for (String toolNum: toolNumList) {
            List<GtAssetToStockRoomDTO> stockRoomLocationList = gtAssetToStockRoomRelDAO.getGtAssetToStockRoomRelationList(
                    toolNum, stockRoom, gtType, businessUnitList);
            assetToStockRoomLocationList.put(toolNum, stockRoomLocationList);
        }
        return assetToStockRoomLocationList;
    }

    public boolean gtRecordExistInStockRoomGtType(String bu, String stockRoom, String gtType, String assetNumber) {
        GtMaster gtMaster = gtMasterDAO.getGtMaster(assetNumber, bu, gtType, stockRoom);
        return !isNull(gtMaster);
    }

    public GetTransactionInFromSupplierListResponseDTO getTransactionInFromSupplierList(GetTransactionInFromSupplierListRequestDTO request) {
        GetTransactionInFromSupplierListResponseDTO response = new GetTransactionInFromSupplierListResponseDTO();
        if(!this.gtRecordExistInStockRoomGtType(request.getBusinessUnit(), request.getStockRoom(), request.getGtype(), request.getToolNumList().get(0))) {
            //* UI always sends 1 Tool Number
            response.setMessageType(EnumTypes.MESSAGE_TYPE.WARNING);
            response.setMessage("PLEASE_ENTER_VALID_ASSET_NUMBER_FOR_THIS_ASSET_TYPE_STOCK_ROOM_COMBINATION");
            return response;
        }

        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        List<GtTransactionInFromSupplierDTO> transactionList = gtMasterDAO.getTransactionInFromSupplierList(
                request.getToolNumList(), request.getBusinessUnit(), businessUnitList,
                request.getGtype(), request.getStockRoom());
        //convert UTC time zone to BU time zone
        String buTimeZone = businessUnitDAO.getBuTimeZone(request.getBusinessUnit());
        List<String> toolNumList = transactionList.stream().map(GtTransactionInFromSupplierDTO::getToolNum)
                .distinct().toList();
        Map<String, List<GtAssetToStockRoomDTO>> assetToStockRoomLocationList = getAssetToStockRoomLocationList(
                toolNumList, request.getGtype(), request.getStockRoom(), request.getBusinessUnit());
        transactionList.forEach(transaction ->
                transaction.setAssetToStockRoomLocationList(assetToStockRoomLocationList.get(transaction.getToolNum())));
        response.setTransactionList(transactionList);
        return response;
    }

    public GetTransactionInByEmployeeListResponseDTO getTransactionInByEmployeeList(GetTransactionInByEmployeeListRequestDTO request){
        GetTransactionInByEmployeeListResponseDTO response = new GetTransactionInByEmployeeListResponseDTO();
        if(!this.gtRecordExistInStockRoomGtType(request.getBusinessUnit(), request.getStockRoom(), request.getGtype(), request.getToolNumList().get(0))) {
            //* UI always sends 1 Tool Number
            response.setMessageType(EnumTypes.MESSAGE_TYPE.WARNING);
            response.setMessage("PLEASE_ENTER_VALID_ASSET_NUMBER_FOR_THIS_ASSET_TYPE_STOCK_ROOM_COMBINATION");
            return response;
        }

        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        List<GtTransactionInByEmployeeRequestDTO> transactionList = gtMasterDAO.getTransactionInByEmployeeList(
                request.getToolNumList(), request.getBusinessUnit(), businessUnitList,
                request.getGtype(), request.getStockRoom());
        //convert UTC time zone to BU time zone
        String buTimeZone = businessUnitDAO.getBuTimeZone(request.getBusinessUnit());
        List<String> toolNumList = transactionList.stream().map(GtTransactionInByEmployeeRequestDTO::getToolNum)
                .distinct().toList();
        Map<String, List<GtAssetToStockRoomDTO>> assetToStockRoomLocationList = getAssetToStockRoomLocationList(
                toolNumList, request.getGtype(), request.getStockRoom(), request.getBusinessUnit());
        transactionList.forEach(transaction ->
                transaction.setAssetToStockRoomLocationList(assetToStockRoomLocationList.get(transaction.getToolNum())));
        response.setTransactionList(transactionList);
        return response;
    }

    public GetTransactionInFromCustomerListResponseDTO getTransactionInFromCustomerList(GetTransactionInFromCustomerListRequestDTO request){
        GetTransactionInFromCustomerListResponseDTO response = new GetTransactionInFromCustomerListResponseDTO();
        if(!this.gtRecordExistInStockRoomGtType(request.getBusinessUnit(), request.getStockRoom(), request.getGtype(), request.getToolNumList().get(0))) {
            //* UI always sends 1 Tool Number
            response.setMessageType(EnumTypes.MESSAGE_TYPE.WARNING);
            response.setMessage("PLEASE_ENTER_VALID_ASSET_NUMBER_FOR_THIS_ASSET_TYPE_STOCK_ROOM_COMBINATION");
            return response;
        }

        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        List<GtTransactionInFromCustomerDTO> transactionList = gtMasterDAO.getTransactionInFromCustomerList(
                request.getToolNumList(), request.getBusinessUnit(), businessUnitList,
                request.getGtype(), request.getStockRoom(), userInfo.getRestrictCustomer());
        List<String> toolNumList = transactionList.stream().map(GtTransactionInFromCustomerDTO::getToolNum)
                .distinct().toList();
        Map<String, List<GtAssetToStockRoomDTO>> assetToStockRoomLocationList = getAssetToStockRoomLocationList(
                toolNumList, request.getGtype(), request.getStockRoom(), request.getBusinessUnit());
        transactionList.forEach(transaction ->
                transaction.setAssetToStockRoomLocationList(assetToStockRoomLocationList.get(transaction.getToolNum())));
        response.setTransactionList(transactionList);
        return response;
    }

    public GetAssetStatusListResponseDTO getAssetStatusList(GetAssetStatusListRequestDTO request) {
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        GetAssetStatusListResponseDTO response = new GetAssetStatusListResponseDTO();
        List<BaseDAO.QueryCondition> conditions = new ArrayList<>();
        if(request.isToolRecording()) {
            conditions.add(new BaseDAO.QueryCondition(BaseDAO.ConditionType.IN, "preventModUsage", "F"));
        }
        response.setStatusList(gtStatusDAO.getAssetStatusList(businessUnitList, "A", conditions));
        return response;
    }

    public GetTransactionInFromTransferListResponseDTO getTransactionInFromTransferList(GetTransactionInFromTransferListRequestDTO request) {
        GetTransactionInFromTransferListResponseDTO response = new GetTransactionInFromTransferListResponseDTO();
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        List<GtTransactionInFromTransferDTO> transactionList = gtMasterDAO.getTransactionInFromTransferList(
                request.getToolNumList(), request.getGtype(), request.getStockRoom(),
                request.getBusinessUnit(), businessUnitList);
        List<String> toolNumList = transactionList.stream().map(GtTransactionInFromTransferDTO::getToolNum)
                .distinct().toList();
        Map<String, List<GtAssetToStockRoomDTO>> assetToStockRoomLocationList = getAssetToStockRoomLocationList(
                toolNumList, request.getGtype(), request.getStockRoom(), request.getBusinessUnit());
        transactionList.forEach(transaction ->
                transaction.setAssetToStockRoomLocationList(assetToStockRoomLocationList.get(transaction.getToolNum())));
        response.setTransactionList(transactionList);
        return response;
    }

    public GageRRAnalysisQueryResonseDTO getGageRRAnalysisQueryResult(GageRRAnalysisQueryRequestDTO request){
        GageRRAnalysisQueryResonseDTO response = null;
        GSetup setup = gSetupDAO.getGSetup(TipUtils.TIPWEB_IDENTIFIER);
        int max = (int) setup.getMaxRecordCount();
        int maxplus = 0;
        if (max > 0) {
            maxplus = max + 1;
        }
        response =  gtRrHeaderDAO.getGageRRAnalysisQueryResult(request.getBusinessUnit(), request.getSession(), request.getCustomer(), request.getPartNumber(), request.getNominal() , request.getTolerancePlus(), request.getToleranceMinus(), request.getGageNumber(), request.getDateStartedFrom(), request.getDateStartedTo(), request.getPerformedBy(), request.getToolFamily(), maxplus);
        if (response != null && response.getGageRRAnalysisList() != null && max > 0 && response.getGageRRAnalysisList().size() > max) {
            response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
            response.setMessage("RESULT_EXCEEDED_MAX_RECORD_COUNT");
            response.getGageRRAnalysisList().subList(max, response.getGageRRAnalysisList().size()).clear();
        }
        return response;
    }

    @Transactional
    public GageRRDetailsResponseDTO getGageRrDetailsResults(GageRRDetailsRequestDTO req){
       GageRRDetailsResponseDTO response = new GageRRDetailsResponseDTO();

       Session session = sessionFactory.getCurrentSession();

       List<GtRrDetail> detList = gtRrHeaderDAO.getRRDetail(session, req.getGtrrsn(), req.getBusinessUnit());

       List<GtRrResults> resList = gtRrHeaderDAO.getRRResults(session, req.getGtrrsn(), req.getBusinessUnit());

       List<GtRrDetailsResultsDTO> details = new ArrayList<>();

       int i = 0;
       int len = resList.size();

       for(GtRrDetail det : detList) {
           GtRrDetailsResultsDTO dto = new GtRrDetailsResultsDTO();
           copyProperties(det, dto);
           List<GtRrResults> t = new ArrayList<>();
           while(i < len && resList.get(i).getSessionSn() == dto.getSessionSn()) {
               t.add(resList.get(i));
               i++;
           }
           dto.setTrial(t);
           details.add(dto);
           session.detach(det);
       }

       response.setDetails(details);

       return response;
    }

    public GetGtToolUseResponseDTO getGtToolUse(GtToolUseRequestDTO request){
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        GetGtToolUseResponseDTO response = new GetGtToolUseResponseDTO();
        response.setGtToolUse(gtToolUseDAO.getGtToolUse(request.getToolNum(), request.getGtype(), request.getToolNumStatus(),
                businessUnitList));
        response.setGtMaster(gtMasterDAO.getGtMaster(request.getBusinessUnit(), request.getToolNum()));
        return response;
    }

    private Map<String, String> validateIssuedToUpdate(GtType gtType, List<String> warningAccepted,
            String businessUnit, GtIssuedToUpdateDTO itemSepecificData){

        Map<String, String> fails = new HashMap<>();
        ResultAndMessage resultPair;
        ValidationType validation;

        if(!warningAccepted.contains("locationCode")){
            validation = ValidationType.fromString(gtType.getIssuedToValidate());
            resultPair = validationService.validateGLocationCode(itemSepecificData.getLocationCode(), businessUnit, validation);
            if(addThisFailure(resultPair, validation, false)){
                fails.put("locationCode", validation.getText());
            }
        }

        if(!warningAccepted.contains("workOrder")){
            validation = ValidationType.fromString(gtType.getWoValidate());
            resultPair = validationService.validateWorkOrder(itemSepecificData.getWorkOrder(), businessUnit, validation);
            if(addThisFailure(resultPair, validation, false)){
                fails.put("workOrder", validation.getText());
            }
        }

//        42094 - Removed work center validation
//        validation = ValidationType.Validation;
//        resultPair = validationService.validateWorkCenter(itemSepecificData.getWorkCenter(), businessUnit, validation);
//        if (addThisFailure(resultPair, validation, false)) {
//            fails.put("workCenter", validation.getText());
//        }

        return fails;
    }

    public SaveGtIssuedToUpdateResponseDTO saveGtIssuedToUpdate(SaveGtIssuedToUpdateRequestDTO request) throws Exception{
        SaveGtIssuedToUpdateResponseDTO response = new SaveGtIssuedToUpdateResponseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        Map<String, Map<String, String> > failsList = new HashMap();
        Date currentDate = dateUtils.getCurrentUTCDate();
        List<GtIssuedToUpdateDTO> transactionList = request.getTransactionList();
        GtType gtType = gtTypeDao.getGtType(request.getGtType(), request.getBusinessUnit(), businessUnitList);

        for(GtIssuedToUpdateDTO transaction : transactionList){
            Map<String, String> fails = validateIssuedToUpdate(gtType, request.getWarningAccepted(), request.getBusinessUnit(),
                    transaction);
            if (!fails.isEmpty()) {
                failsList.put(transaction.getToolNum(), fails);
            }
        }
        if(failsList.isEmpty()){
            for(GtIssuedToUpdateDTO transaction : transactionList){
                GtToolUse gtToolUse = gtToolUseDAO.getGtToolUse(transaction.getGtToolUsePk());
                GtMaster gtMaster = gtMasterDAO.getGtMasterByPk(transaction.getGtMasterPk());
                GtLocation gtLocation = gtLocationdao.getStockRoomLocation(transaction.getLocation(), request.getGtType(),
                            request.getStockRoom(), "A", businessUnitList);
                GtToolUse gtToolUseNew = new GtToolUse();
                BeanUtils.copyProperties(gtToolUse, gtToolUseNew);

                //GT TOOL USE UPDATE
                gtToolUse.setToolNumStatus("I");
                gtToolUse.setInEmployee(request.getEmployee());
                gtToolUse.setInDate(currentDate);
                if(gtLocation != null){
                    gtToolUse.setInPrimaryGtLocContact(gtLocation.getPrimaryGtLocationContact());
                    gtToolUse.setInSecondaryGtLocContact(gtLocation.getSecondaryGtLocationContact());
                    gtToolUse.setInAlternateGtLocContact(gtLocation.getAlternateGtLocationContact());
                }
                gtToolUse.setInLocation(transaction.getLocation());
                gtToolUse.setInStockRoom(request.getStockRoom());
                gtToolUse.setGtStatusCode("IE");

                //GT TOOL USE INSERT
                gtToolUseNew.setGtype(request.getGtType());
                gtToolUseNew.setToolNumStatus("O");
                gtToolUseNew.setOutEmployee(request.getEmployee());
                gtToolUseNew.setOutDate(currentDate);
                gtToolUseNew.setDueDate(currentDate);
                if(!isNullorEmpty(transaction.getCommentsOutText())){
                    gtToolUseNew.setToolUseOutMtsn(memoService.saveMemo("GT", gtToolUse.getBusinessUnit(), transaction.getCommentsOutText(), 0L));
                }
                gtToolUseNew.setWorkOrder(transaction.getWorkOrder());
                gtToolUseNew.setIssuedToLocation(transaction.getLocationCode());
                gtToolUseNew.setToolUseSn(gtToolUseNew.getToolUseSn() + 1);
                gtToolUseNew.setToolUseGroup(gtToolUseNew.getToolUseGroup() + 1);
                gtToolUseNew.setFactoryCode(transaction.getFactoryCode());
                gtToolUseNew.setWorkCenter(transaction.getWorkCenter());
                gtToolUseNew.setProgramCode(transaction.getProgramCode());
                gtToolUseNew.setGtStatusCode("OE");

                //GT Master Update
                gtMaster = updateTransactionInCommonData(gtMaster, currentDate);
                gtMaster.setStockRoom(request.getStockRoom());
                gtMaster.setLocation(transaction.getLocation());
                gtMaster.setGtStatusCode("OE");
                GtMasterHist gtMasterHistOld = new GtMasterHist();
                BeanUtils.copyProperties(gtMaster, gtMasterHistOld);
                gtMasterHistOld.setGtStatusCode("IE");
                gtMaster.setToolNumRev(gtMasterHistOld.getToolNumRev() + 1);
                gtMaster.setLocationCode(transaction.getLocationCode());
                gtToolUseDAO.saveOrUpdateIssuedToUpdate(gtToolUse, gtToolUseNew, gtMaster, gtMasterHistOld);
            }
        }
        response.setFailsList(failsList);
        return response;
    }

    public GtProcCalibResultsResponseDTO getGtCalibrationRecord(GtProcCalibPmResultsRequestDTO request, List<AttachmentRequestDTO> attachmentList, boolean forReport) {
        GtProcCalibResultsResponseDTO response = null;
        List<String> buList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        response =  gtMasterDAO.getGtCalibrationRecord(request.getBusinessUnit(), request.getGtsn(), request.getToolNum());
        if(response.getNcsn() > 0){
            Nonconform ncRecord = ncDAO.getNonconformance(response.getNcsn(), request.getBusinessUnit());
            response.setNcNumber(ncRecord.getNcnumber());
            response.setNcStatus(ncRecord.getNcStatus());
        }
        if(response.getCalRecMtsn() != null && response.getCalRecMtsn() > 0) {
            if(forReport) {
                response.setInspectorRemarksContent(reportService.getPrintableMemoTextDtoFromMtsn(EnumTypes.MODULE_NAME.GT.name(), request.getBusinessUnit(), response.getCalRecMtsn()));
            } else {
                response.setInspectorRemarksText(reportService.getPrintableTextFromMtsn(EnumTypes.MODULE_NAME.GT.name(), request.getBusinessUnit(), response.getCalRecMtsn()));
            }
        }
        if(!isNull(response.getAttachmentGrp()) && response.getAttachmentGrp() > 0 && !isNull(attachmentList)) {
            AttachmentRequestDTO atReq = new AttachmentRequestDTO();
            atReq.setAttachmentGrp(response.getAttachmentGrp());
            atReq.setModuleType("GT");
            attachmentList.add(atReq);
        }
        GtMaster gtMaster =  gtMasterDAO.getGtMaster(request.getBusinessUnit(), request.getToolNum());
        List<GtStatus> assetStatusList = gtStatusDAO.getAssetStatusList(buList, "A", new ArrayList<>());
        response.setStatusList(assetStatusList);
        response.setGtMasterRec(gtMaster);
        return response;
    }

    public StandardToolUsedResponseList getGtStdToolsUsed(GtProcCalibPmResultsRequestDTO request){
        StandardToolUsedResponseList response = null;
        response =  gstCalStdUsedDAO.getGtStdToolUsed(request.getBusinessUnit(), request.getGtsn());
        return response;
    }

    public StandardToolUsedHistoryResponseDTO getGtStdToolsUsedHistoryList(GtProcCalibPmResultsRequestDTO request){
        StandardToolUsedHistoryResponseDTO response = null;
        response =  gstCalStdUsedDAO.getGtStdToolUsedHist(request.getBusinessUnit(), request.getGtsn());
        return response;
    }

    public GtPrevMaintSchedulingResponseDTO getGtPmSchedulingList(GtProcCalibPmResultsRequestDTO request){
        GtPrevMaintSchedulingResponseDTO response = new GtPrevMaintSchedulingResponseDTO();
        List<GtPreventMaintenance> resultList =  gtPreventMaintenanceDAO.getGtPreventMaintenance(request.getBusinessUnit(), request.getToolNum(), request.getGtsn());
        response.setGtPreventMaintenanceList(resultList);
        return response;
    }

    public GtCalibStdToolSaveUpdateRequestDTO saveUpdateDeleteCalibStdTools(GtCalibStdToolSaveUpdateRequestDTO req) throws Exception{
        GtCalibStdToolSaveUpdateRequestDTO response = new GtCalibStdToolSaveUpdateRequestDTO();
        List<GtCalStdUsed> gtCalStdUsedList = req.getStdToolUsedList();
        List<String> errorMessages = this.validateAllStdTools(gtCalStdUsedList, req.getInspType(), false);
        if(!errorMessages.isEmpty()){
            response.setMessage(errorMessages.get(0));
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            return response;
        }
        List<GtCalStdUsed> gtCalStdUsedListFromDb = gstCalStdUsedDAO.getCalStdUsedList(req.getGtsn(), req.getBusinessUnit());
        if(!isNull(gtCalStdUsedListFromDb)){
            gtCalStdUsedListFromDb.forEach((gtCalStdUsedFromDb) -> {
                boolean found = false;
                for(int i = 0; i < gtCalStdUsedList.size() && !found; i++) {
                    found = (gtCalStdUsedList.get(i).getToolNum().equals(gtCalStdUsedFromDb.getToolNum()));
                }
                if (!found) {
                    gstCalStdUsedDAO.deleteGtCalStdUsedRecord(gtCalStdUsedFromDb);
                }
            });
        }
        for(GtCalStdUsed gtCalStdUsed: gtCalStdUsedList){
            GtCalStdUsed gtCalStdUsedUpdate = null;
            GtCalStdUsed fetchedGtCalStdUsed = null;
            boolean found = false;
            for(int i = 0; i < gtCalStdUsedListFromDb.size() && !found; i++) {
                if (gtCalStdUsedListFromDb.get(i).getToolNum().equals(gtCalStdUsed.getToolNum())) {
                    fetchedGtCalStdUsed = gtCalStdUsedListFromDb.get(i);
                    found = true;
                }
            }
             boolean isNew = isNull(fetchedGtCalStdUsed);
            boolean canSave = false;

            GtCalStdUsed updatesGtCalStdUsed = new GtCalStdUsed();
            BeanUtils.copyProperties(gtCalStdUsed, updatesGtCalStdUsed,getNullPropertyNames(gtCalStdUsed));

            if (isNew) {
                canSave = true;
                gtCalStdUsedUpdate = updatesGtCalStdUsed;

            } else {
                String[] excludedProperties = {"dateModified", "gtCalStdUsedPk"};
                canSave = (PropertyHelper.isModified(fetchedGtCalStdUsed, updatesGtCalStdUsed, false, excludedProperties));
                gtCalStdUsedUpdate = fetchedGtCalStdUsed;
            }

            if (!canSave) {
                continue;
            }

            gtCalStdUsedUpdate.setDateModified(dateUtils.getCurrentUTCDate());
            gtCalStdUsedUpdate.setWhoModified(userInfo.getLoginId());

            if (isNew) {
                gtCalStdUsedUpdate.setBusinessUnit(req.getBusinessUnit());
                gstCalStdUsedDAO.updateGtCalStdUsedRecord(gtCalStdUsedUpdate, true);
            } else {
                String[] excludedProperties = {"dateModified", "gtCalStdUsedPk"};
                BeanUtils.copyProperties(updatesGtCalStdUsed, gtCalStdUsedUpdate, excludedProperties);
                gstCalStdUsedDAO.updateGtCalStdUsedRecord(gtCalStdUsedUpdate, false);
            }
        }
        return response;
    }

    private List<String> validateAllStdTools(List<GtCalStdUsed> gtCalStdUsedList, String inspType, boolean fullValidate) throws SQLException{
        List<String> errorMessages = new ArrayList<>();
        String errorMessage = "";
        Date today = dateUtils.getCurrentUTCDate();
        List<GtCalStdUsed> gtCalStdUsedListFromDb = new ArrayList<>();
        if(gtCalStdUsedList != null && !gtCalStdUsedList.isEmpty()) {
            String failureType = "";
            String listOfFailedTools = "";
            HashMap<String, Pair<GtCalStdUsed, GtMaster>> toolMap = new HashMap<>();
            HashMap<String, Pair<GtCalStdUsed, GtMaster>> toolMap1 = new HashMap<>();
            HashMap<String, Pair<GtCalStdUsed, GtMaster>> toolMap2 = new HashMap<>();
            boolean nonStdRecordFound = false;
            gtCalStdUsedListFromDb = gstCalStdUsedDAO.getCalStdUsedList(gtCalStdUsedList.get(0).getGtsn(), gtCalStdUsedList.get(0).getBusinessUnit());
            for(GtCalStdUsed record : gtCalStdUsedList) {
                GtMaster toolRecord = toolDAO.getToolNumber(record.getToolNum(), record.getBusinessUnit());
                boolean isNew = !gtCalStdUsedListFromDb.stream()
                        .anyMatch(item -> item.getToolNum().equals(record.getToolNum()));
                if (isNull(toolRecord)) {
                    if (listOfFailedTools.length() == 0) {
                        listOfFailedTools = listOfFailedTools + record.getToolNum();
                        failureType = "STD_TOOL_INVALID_FAILED=";
                    } else {
                        listOfFailedTools = listOfFailedTools + ", " + record.getToolNum();
                    }
                } else if (isNew && !("T".equals(toolRecord.getCalStandard()))) {
                    nonStdRecordFound = true;
                } else {
                    toolMap.put(toolRecord.getToolNum(), new ImmutablePair<GtCalStdUsed, GtMaster>(record, toolRecord));
                }

            }

            if(!listOfFailedTools.isEmpty()){
                errorMessage = failureType + listOfFailedTools;
                errorMessages.add(errorMessage);
                errorMessage = "";
                failureType = "";
                listOfFailedTools = "";
                if(!fullValidate) {
                    return errorMessages;
                }
            }

            if(nonStdRecordFound){
                errorMessage = "ENTER_STANDARD_ASSET_NUMBER";
                errorMessages.add(errorMessage);
                errorMessage = "";
                failureType = "";
                if(!fullValidate) {
                    return errorMessages;
                }
            }

            for(String tool : toolMap.keySet()){
                Pair<GtCalStdUsed, GtMaster> pair = toolMap.get(tool);
                GtMaster gtMaster = pair.getRight();
                if(EnumTypes.GT_RECORD_TYPE.CALIBRATION.toString().equals(inspType)){
                    if(!isNull(gtMaster.getCalDueDate()) && gtMaster.getCalDueDate().before(today)){
                        if(listOfFailedTools.length() == 0){
                            listOfFailedTools = listOfFailedTools + tool;
                            failureType = "STD_TOOL_DUE_DATE_FAILED=";
                        }
                        else{
                            listOfFailedTools = listOfFailedTools + ", " + tool;
                        }
                    } else {
                        toolMap1.put(tool, pair);
                    }
                }
                else{
                    List<GtPreventMaintenance> resultList =  gtPreventMaintenanceDAO.getGtPreventMaintenance(gtMaster.getBusinessUnit(), tool, 0);
                    boolean failed = false;
                    for(GtPreventMaintenance gtPreventMaintenance : resultList){
                        if(!failed && !isNull(gtPreventMaintenance.getPmDueDate()) && gtPreventMaintenance.getPmDueDate().before(today)){
                            if(listOfFailedTools.length() == 0){
                                listOfFailedTools = listOfFailedTools + tool;
                                failureType = "STD_TOOL_DUE_DATE_FAILED=";
                            }
                            else{
                                listOfFailedTools = listOfFailedTools + ", " + tool;
                            }
                            failed = true;
                        }
                    }
                    if(!failed) {
                        toolMap1.put(tool, pair);
                    }
                }
            }

            for(String tool : toolMap1.keySet()){
                Pair<GtCalStdUsed, GtMaster> pair = toolMap1.get(tool);
                GtMaster gtMaster = pair.getRight();
                if(!isNullorEmpty(gtMaster.getGtStatusCode())){
                    List<String> businessUnits = businessUnitService.getBusinessUnitList(gtMaster.getBusinessUnit());
                    GtStatus gtStatus = gtStatusDAO.getAssetStatus(gtMaster.getGtStatusCode(), "A", businessUnits);
                    if(!isNull(gtStatus) && "T".equals(gtStatus.getPreventModUsage())) {
                        if (listOfFailedTools.length() == 0) {
                            listOfFailedTools = listOfFailedTools + tool;
                            failureType = "STD_TOOL_DUE_DATE_FAILED=";
                        } else {
                            listOfFailedTools = listOfFailedTools + ", " + tool;
                        }
                    } else {
                        toolMap2.put(tool, pair);
                    }
                } else {
                    toolMap2.put(tool, pair);
                }
            }

            if(!listOfFailedTools.isEmpty()){
                errorMessage = failureType + listOfFailedTools;
                errorMessages.add(errorMessage);
                if(!fullValidate) {
                    return errorMessages;
                }
            }

            for(int i = gtCalStdUsedList.size() - 1; i >= 0; i--) {
                if(!toolMap2.containsKey(gtCalStdUsedList.get(i).getToolNum())) {
                    gtCalStdUsedList.remove(i);
                }
            }
        }

        return errorMessages;
    }


    public GtProcCalibResultsResponseDTO updateGtCalibResultRecord(GtUpdateCaliResultsRequestDTO request) throws Exception {
        GtProcCalibResultsResponseDTO response = null;
        List<String> businessUnitList = null;
        businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        GtType gtType = gtTypeDao.getGtType(request.getGtType(), request.getBusinessUnit(), businessUnitList);
        GtMaster gtMaster = gtMasterDAO.getGtMaster(request.getBusinessUnit(), request.getGtCalRecordDTO().getToolNum());
        GtCalRecord gtCalRecord = gtCalRecordDAO.getGtCalRecord(request.getBusinessUnit(), request.getGtCalRecordDTO().getGtsn());
        GtCalRecord gtCalRecordFromReq =  gtCalRecord.clone();
        this.fillDataGtCalRecFromReq(gtCalRecordFromReq, request.getGtCalRecordDTO());
        boolean isLocationUpdated = !TipUtils.stringEqual(gtMaster.getLocationCode(), request.getGtCalRecordDTO().getLocationCode());
//                ( (!isNullorEmpty(gtMaster.getLocationCode())  && isNullorEmpty(request.getGtCalRecordDTO().getLocationCode()))
//                || (!isNullorEmpty(request.getGtCalRecordDTO().getLocationCode())  && isNullorEmpty(gtMaster.getLocationCode()))
//                ||  !gtMaster.getLocationCode().equals(request.getGtCalRecordDTO().getLocationCode()));
        String[] excludedProperties = {"gtCalRecordPk", "remarkText", "isRemarkRevised"};
        boolean canSave = (PropertyHelper.isModified(gtCalRecord, gtCalRecordFromReq, false, excludedProperties) ||
                            ("T".equalsIgnoreCase(request.getGtCalRecordDTO().getIsRemarkRevised())) || isLocationUpdated);

        if(canSave || request.isIsCompleting()){
            String resp = validateGtCalRecordData(gtCalRecordFromReq, request.getBusinessUnit(), gtType, request.isUserAcceptedAllWarnings(), isLocationUpdated, request.getGtCalRecordDTO().getLocationCode(), request.isRequireSupplierValidation());
            if (!("".equals(resp))) {
                response =  new GtProcCalibResultsResponseDTO();
                response.setMessage(resp);
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                return response;
            }
            else{
                if(request.isRequireSupplierValidation()) {
                    resp = validateSupplierByGtParams(gtCalRecordFromReq.getVNumber(), gtType, request.getBusinessUnit());
                }
                if (!isNullorEmpty(resp)) {
                    response =  new GtProcCalibResultsResponseDTO();
                    response.setMessage(resp);
                    response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                    return response;
                }
            }

            if(!isNull(request.getGtCalRecordDTO().getIsRemarkRevised()) && "T".equals(request.getGtCalRecordDTO().getIsRemarkRevised())){
                long instMtsn = memoService.saveMemoHtml("GT", request.getBusinessUnit(), request.getGtCalRecordDTO().getRemarkText(), request.getGtCalRecordDTO().getCalRecMtsn());
                gtCalRecordFromReq.setCalRecordMtsn(instMtsn);
            }
            Date today = dateUtils.getCurrentUTCDate();
            gtCalRecordFromReq.setWhoModified(userInfo.getLoginId());
            gtCalRecordFromReq.setDateModified(today);

            if(isLocationUpdated){
                gtMaster.setLocationCode(request.getGtCalRecordDTO().getLocationCode());
            }

            if(request.isIsCompleting()){
                if(!request.isToolValidWarningAccepted()){
                    List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
                    List<gtToolCriteriaDTO> critList = commonCodeMaintService.transformToolCriteriaResults(businessUnits, request.getGtsn(), false);
                    String toolValidationResp = toolAndCritStatusValidateForCriteria(request.getGtsn(), request.getBusinessUnit(), gtType, critList);
                    response = new GtProcCalibResultsResponseDTO();
                    criteriaResultDescValidate(gtType, critList, response);
                    if(isNullorEmpty(toolValidationResp) && response.isCritResultDescValidFailed()) {
                        toolValidationResp = "CRIT_RESULT_VALID_FAILED";
                    }
                    if (!("".equals(toolValidationResp))) {
                        response.setMessage(toolValidationResp);
                        response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                        return response;
                    }
                }
                gtCalRecordFromReq.setCalComplete("T");
                if(gtCalRecordFromReq.getCompleteDate() == null){
                    gtCalRecordFromReq.setCompleteDate(today);
                }
                if(isNullorEmpty(gtCalRecordFromReq.getEndLoginid())) {
                    gtCalRecordFromReq.setEndLoginid(userInfo.getLoginId());
                }

                gtMaster.setCertificateNum(gtCalRecordFromReq.getCertificateNum());
                gtMaster.setEscCalibLoginid("");
                gtMaster.setPassFail(gtCalRecordFromReq.getCalPassFail());
                gtMaster.setCalibrationCost(calculateCalibrationCost(gtCalRecordFromReq.getCalibrationCost(),gtMaster.getCalibrationCost()));

                if(request.getRecordType().equals(EnumTypes.GT_RECORD_TYPE.CALIBRATION.toString())){
                    Date baseDate = null;
                    if("T".equals(gtType.getCalDueConfig())){
                        baseDate = today;
                    }
                    else if("C".equals(gtType.getCalDueConfig())){
                        baseDate = gtCalRecordFromReq.getCalDueDate();
                    }
                    else if("D".equals(gtType.getCalDueConfig())){
                        baseDate = gtCalRecordFromReq.getCompleteDate();
                    }
                    // DDD 4/8/2019: After to talking to NJP only update excalation and next calibration due date when completing
                    if(!isNullorEmpty(gtType.getCalDueConfig())  && !isNullorEmpty(gtMaster.getFrequencyType()) && !"Uses".equalsIgnoreCase(gtMaster.getFrequencyType()) && !isNull(gtMaster.getFrequency()) && gtMaster.getFrequency() > 0){

                        Date newNextCalDue = null;
                        if(baseDate != null && gtMaster.getFrequencyType() != null){
                            if(gtCalRecordFromReq.getNextCalDate() == null) {
                                if("Days".equalsIgnoreCase(gtMaster.getFrequencyType())){
                                    newNextCalDue = dateUtils.addDay(baseDate, Math.toIntExact(gtMaster.getFrequency()));
                                }
                                else if("Weeks".equalsIgnoreCase(gtMaster.getFrequencyType())){
                                    newNextCalDue = dateUtils.addOrSubtractWeeks(baseDate, Math.toIntExact(gtMaster.getFrequency()));
                                }
                                else if("Months".equalsIgnoreCase(gtMaster.getFrequencyType())){
                                    newNextCalDue = dateUtils.addOrSubtractMonths(baseDate, Math.toIntExact(gtMaster.getFrequency()));
                                    if(gtType.getCalcCalibFreqEndOfMonth().equals("T")){
                                        Date lastDayOfMonth = dateUtils.getLastDateOfMonth(newNextCalDue);
                                        newNextCalDue = lastDayOfMonth;
                                    }
                                }
                                gtCalRecordFromReq.setNextCalDate(newNextCalDue);
                            }
                            gtMaster.setCalDueDate(gtCalRecordFromReq.getNextCalDate());
                        }
                    } else {
                        if(gtCalRecordFromReq.getNextCalDate() != null) {
                            gtMaster.setCalDueDate(gtCalRecordFromReq.getNextCalDate());
                        }
                    }
                    if(gtCalRecordFromReq.getNextCalDate() != null) {
                        List<String> outTransactions = Arrays.asList(new String[]{"OE", "OC", "OS"});   //send Calibration notification for those tools which are in out state
                        if(!isNull(gtType.getEscNotifyCalib()) && outTransactions.contains(gtMaster.getGtStatusCode())){
                            gtMaster.setEscCalibDate(nextDateInRange.calculateNextDate(gtMaster.getCalDueDate(), gtType.getEscNotifyCalib(), gtCalRecordFromReq.getBusinessUnit()));
                        } else if(isNull(gtType.getEscNotifyCalib()) && "T".equals(gtType.getSendWarnDirectToEscid()) && !isNull(gtType.getEscOverdueCalib()) && outTransactions.contains(gtMaster.getGtStatusCode())){
                            gtMaster.setEscCalibDate(nextDateInRange.calculateNextDate(gtMaster.getCalDueDate(), gtType.getEscNotifyCalib(), gtCalRecordFromReq.getBusinessUnit()));
                        } else {
                            gtMaster.setEscCalibDate(null);
                        }
                    }
    //                else if(!isNullorEmpty(gtMaster.getFrequencyType()) && "Uses".equals(gtMaster.getFrequencyType())){
    //                    gtCalRecordFromReq.setNextCalDate(null);
    //                    gtMaster.setCalDueDate(null);
    //                }

                    // DDD: Saw int he database trace hence inplemented following
                    gtMaster.setToolNumRev(gtMaster.getToolNumRev() != null? gtMaster.getToolNumRev() + 1 : 1);
                    if(("T".equals(gtType.getCalculateToolUsage()) || "B".equals(gtType.getCalculateToolUsage())) && "Uses".equalsIgnoreCase(gtMaster.getFrequencyType())) {
                        gtMaster.setTotalNumUses(gtMaster.getTotalNumUses() != null ? gtMaster.getTotalNumUses() + 1 : 1);
                        gtMaster.setCalUses(gtMaster.getCalUses() != null ? gtMaster.getCalUses() + 1 : 1);
                    }

                    gtMaster.setCalStatus("C");
                    gtMaster.setLastCalDate(baseDate);
                    gtMaster.setLastCalBy(gtCalRecordFromReq.getEndLoginid());
                    gtMaster.setDateModified(today);
                    gtMaster.setWhoModified(userInfo.getLoginId());
                    gtMasterDAO.saveOrUpdateGtMaster(gtMaster, false);

                    List<GtCalRecordFamilyDTO> gtCalRecordFamilyList = gtMasterDAO.getGtCalRecordFamilyList(request.getBusinessUnit());
                    for(GtCalRecordFamilyDTO record : gtCalRecordFamilyList){
                        long passQuantity = gtMasterDAO.getPassQuantity(record.getToolNum(), request.getBusinessUnit());
                        long failQuantity = gtMasterDAO.getFailQuantity(record.getToolNum(), request.getBusinessUnit());
                        long frequencyIncrease = 0;
                        long frequencyDecrease = 0;
                        long newFrequency = 0;

                        if( (passQuantity > 0) && (record.getPrcntGoodFreq() != null) && ((passQuantity >= record.getGtGoodCal()) || record.getGtGoodCal() == 0) ){
                            frequencyIncrease = (record.getFrequency() * record.getPrcntGoodFreq() / 100);
                            if(frequencyIncrease == 0){
                                frequencyIncrease = 1;
                            }
                        }
                        if( (failQuantity > 0) && (record.getPrcntBadFreq() != null) && ((failQuantity >= record.getGtBadCal()) || record.getGtBadCal() == 0) ){
                            frequencyDecrease = (record.getFrequency() * record.getPrcntBadFreq() / 100);
                            if(frequencyDecrease == 0){
                                frequencyDecrease = 1;
                            }
                        }
                        if(frequencyIncrease > 0 || frequencyDecrease > 0){
                            newFrequency = record.getFrequency() + frequencyIncrease - frequencyDecrease;

                            if(record.getMaxFreq() > 0 && newFrequency > record.getMaxFreq()){
                                newFrequency = record.getMaxFreq();
                            }
                            if(record.getMinFreq() > 0 && newFrequency < record.getMinFreq()){
                                newFrequency = record.getMinFreq();
                            }
                            GtMaster gtMasterRecord = gtMasterDAO.getGtMaster(request.getBusinessUnit(), record.getToolNum());
                            gtMasterRecord.setFrequency(newFrequency);
                            gtMasterRecord.setOrigFrequency(record.getFrequency());
                            gtMasterRecord.setFreqChangeDate(today);
                            gtMasterRecord.setWhoModified("system");
                            gtMasterRecord.setDateModified(today);
                            gtMasterRecord.setToolNumRev(record.getToolNumRev() != null ? record.getToolNumRev() + 1 : 1);
                            gtMasterDAO.saveOrUpdateGtMaster(gtMasterRecord, false);
                        }
                    }
                    List<GtToolFamily> gtToolFamilyList = gtToolFamilyDAO.getGtToolFamilyList(request.getBusinessUnit(), null);
                    gtToolFamilyList.forEach(item -> item.setGtCronRunDate(today));
                    gtToolFamilyDAO.saveOrUpdateObjects(gtToolFamilyList);
                }
                else{
                    this.handlePMCompletion(gtCalRecordFromReq, gtMaster, request.getGtCalRecordDTO().getGtsn(), request.getGtCalRecordDTO().getToolNum(), today, gtType);
                }
            }
            else{
                if (request.getRecordType().equals(EnumTypes.GT_RECORD_TYPE.CALIBRATION.toString()) && gtMaster.getCalStatus().equals("C")) {
                    gtMaster.setLastCalDate(gtCalRecordFromReq.getCompleteDate());
                    gtMaster.setLastCalBy(gtCalRecordFromReq.getEndLoginid());
                } else if (request.getRecordType().equals(EnumTypes.GT_RECORD_TYPE.PREVENTIVE_MAINTENANCE.toString()) && gtMaster.getPmStatus().equals("C")) {
                    List<GtPreventMaintenance> gtPreventMaintenanceList =  gtPreventMaintenanceDAO.getGtPreventMaintenance(gtCalRecordFromReq.getBusinessUnit(),
                            request.getGtCalRecordDTO().getToolNum(),
                            request.getGtCalRecordDTO().getGtsn());
                    for(GtPreventMaintenance gtPreventMaintenance: gtPreventMaintenanceList) {
                        gtPreventMaintenance.setLastPmDate(gtCalRecordFromReq.getCompleteDate());
                        gtPreventMaintenance.setDateModified(today);
                        gtPreventMaintenance.setWhoModified(userInfo.getLoginId());
                        gtPreventMaintenanceDAO.saveOrUpdateGtPreventMaint(gtPreventMaintenance, false);
                    }
                    gtMaster.setLastPmBy(gtCalRecordFromReq.getEndLoginid());
                }
//              if(isLocationUpdated){
                    gtMaster.setToolNumRev(gtMaster.getToolNumRev() != null? gtMaster.getToolNumRev() + 1 : 1);
                    gtMaster.setDateModified(today);
                    gtMaster.setWhoModified(userInfo.getLoginId());
                    gtMasterDAO.saveOrUpdateGtMaster(gtMaster, false);
//                }
            }


            gtCalRecordDAO.updateGtCalRecord(gtCalRecordFromReq);

            if (request.isIsCompleting()) {
                this.updatePreventiveMaintenanceRecords(request.getGtsn(), request.getBusinessUnit(), gtType);
                this.updateToolsAndInsertIntoGtMasterUsage(request.getGtsn(), request.getBusinessUnit(), request.getRecordType(), gtType.getCalculateToolUsage(), today);
            }

            response = gtMasterDAO.getGtCalibrationRecord(request.getBusinessUnit(), request.getGtCalRecordDTO().getGtsn(), request.getGtCalRecordDTO().getToolNum());
            if(response.getNcsn() > 0){
                Nonconform ncRecord = ncDAO.getNonconformance(response.getNcsn(), request.getBusinessUnit());
                response.setNcNumber(ncRecord.getNcnumber());
                response.setNcStatus(ncRecord.getNcStatus());
            }

            gtMaster =  gtMasterDAO.getGtMaster(request.getBusinessUnit(), request.getGtCalRecordDTO().getToolNum());
            List<String> buList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
            List<GtStatus> assetStatusList = gtStatusDAO.getAssetStatusList(buList, "A", new ArrayList<>());
            response.setStatusList(assetStatusList);
            response.setGtMasterRec(gtMaster);
        }
        else{
            response =  new GtProcCalibResultsResponseDTO();
//            response.setMessage("NO_CHANGES_MADE");
        }

        return response;
    }

    private void updatePreventiveMaintenanceRecords(long gtsn, String businessUnit, GtType gtType) {
        List<String> buList = businessUnitService.getChildrenOrParentBusinessUnits(businessUnit);
        List<GtResultToolUsage> toolUsageList = gtResultToolUsageDAO.getGtResultToolUsageList(gtsn, buList);
        List<String> toolList = new ArrayList<>();
        toolUsageList.forEach(toolUsage -> {
            toolList.add(toolUsage.getToolNum());
        });

        Date today = dateUtils.getCurrentUTCDate();
        if(!toolList.isEmpty()) {
            List<GtPreventMaintenance> pmList = gtPreventMaintenanceDAO.getGtPreventMaintenanceByToolList(businessUnit, toolList);
            for (GtPreventMaintenance record : pmList) {
                if ("Uses".equals(record.getPmType()) && ("I".equals(gtType.getCalculateToolUsage()) || "B".equals(gtType.getCalculateToolUsage()))) {
                    record.setPmCalUses(record.getPmCalUses() != null ? record.getPmCalUses() + 1 : 1);
                    record.setPmTotalNumUses(record.getPmTotalNumUses() != null ? record.getPmTotalNumUses() + 1 : 1);
                    if (!isNull(record.getPmFrequency()) && !isNull(record.getPmCalUses()) && (record.getPmFrequency().equals(record.getPmCalUses()))) {
                        record.setPmDueDate(today);
                    }
                }
                gtPreventMaintenanceDAO.saveOrUpdateGtPreventMaint(record, false);
            }
        }
    }

    private void fillDataGtCalRecFromReq(GtCalRecord gtCalRecordFromReq, GtUpdateCaliResultsRequestObj request){
        gtCalRecordFromReq.setGtsn(request.getGtsn());
        gtCalRecordFromReq.setStartDate(request.getStartDate());
        gtCalRecordFromReq.setCompleteDate(request.getCompleteDate());
        gtCalRecordFromReq.setCalDueDate(request.getCalDueDate());
        gtCalRecordFromReq.setNextCalDate(request.getNextCalDate());
        gtCalRecordFromReq.setEndLoginid(request.getEndLogin());
        gtCalRecordFromReq.setVNumber(request.getSupplier());
        gtCalRecordFromReq.setSiteCode(request.getSiteCode());
        gtCalRecordFromReq.setCalComplete(request.getCalComplete());
        gtCalRecordFromReq.setPmComplete(request.getPmComplete());
        gtCalRecordFromReq.setCertificateNum(request.getCirtificateNumber());
        gtCalRecordFromReq.setCalibrationCost((request.getCalibrationCost() == null ? BigDecimal.ZERO : request.getCalibrationCost()));
        gtCalRecordFromReq.setCalAdjReq(request.getCalibWithAdj());
        gtCalRecordFromReq.setCalPassFail(request.getPassOrFail());
        gtCalRecordFromReq.setAttachmentGrp(request.getAttachmentGrp());
        gtCalRecordFromReq.setStartedBy(request.getStartedBy());
        gtCalRecordFromReq.setNcsn(request.getNcsn());
    }

//    private void handleClibrationDates(GtCalRecord gtCalRecordFromReq, GtMaster gtMaster, GtType gtType, GtUpdateCaliResultsRequestDTO request){
//
//    }

    private String validateGtCalRecordData(GtCalRecord gtCalRecord, String businessUnit, GtType gtType, boolean userAcceptedWarnings,
                          boolean isLocationCodeUpdated, String locationCode, boolean requireSupplierValidation) throws JsonProcessingException{
         ResultAndMessage resultPair;
        Map<String, String> fails = new HashMap();
        if(businessUnit == null) {
           businessUnit = gtCalRecord.getBusinessUnit();
        }

        ValidationType validation = ValidationType.Off;

        if(requireSupplierValidation) {
            validation = ValidationType.fromString(gtType.getSupValidate());
            resultPair = validationService.validateSupplier(gtCalRecord.getVNumber(), gtCalRecord.getBusinessUnit(), validation);
            if (addThisFailure(resultPair, validation, userAcceptedWarnings)) {
                fails.put("supplier", validation.getText());
            }
            if (resultPair.isSuccessful && userInfo.isActivateSupplierBySiteCode()) {
                resultPair = validationService.validateSupplierSite(gtCalRecord.getSiteCode(), gtCalRecord.getBusinessUnit(), validation, gtCalRecord.getVNumber());
                if (addThisFailure(resultPair, validation, userAcceptedWarnings)) {
                    fails.put("siteCode", validation.getText());
                }
            }
        }

        if(isLocationCodeUpdated){
            //mob 3/29/16 #32187: Validate location code, program code, part criticality, and work center
            validation = ValidationType.fromString(gtType.getLocValidate());
            resultPair = validationService.validateLocation(locationCode , businessUnit, validation, EnumTypes.MODULE_NAME.GT, "", "");
            if (addThisFailure(resultPair, validation, userAcceptedWarnings)) {
                fails.put("lcoationCode", validation.getText());
            }
        }

        String tempMessage = "";
        if (fails.size() > 0) {
            tempMessage = new ObjectMapper().writeValueAsString(fails);
        }

        return tempMessage.trim();
    }

    private String validateSupplierByGtParams(String supplier, GtType gtType, String businessUnit){
        String errorString = "";
        if(!isNullorEmpty(supplier)){
            GVendor aRecord = supplierDAO.getSupplier(supplier, businessUnit, userService.getParentBusinessUnit(businessUnit));
            if("T".equals(gtType.getToolMfgOnly()) && (aRecord == null || "F".equals(aRecord.getToolMfgOnly()))){
                errorString = "ENTER_VALID_SUPPLIER_THAT_IS_LIMITED_TO_TOOL_MFG";
            }
        }
        return errorString;
    }

    private void criteriaResultDescValidate(GtType gtType, List<gtToolCriteriaDTO> critListParam, GtProcCalibResultsResponseDTO response) throws Exception{
        List<String>  failedCritCodes = new ArrayList<>();
        if("PM".contains(gtType.getReqResultText()) ){
            for(gtToolCriteriaDTO critRec: critListParam){
                if(isNullorEmpty(critRec.getResultText())){
                    failedCritCodes.add(critRec.getCritCode());
                }
            }
            if(!failedCritCodes.isEmpty()){
                response.setCritResultDescValidFailed(true);
                response.setCritResultDescFailedCriteriaList(failedCritCodes);
            }
        }
    }
    private String toolAndCritStatusValidateForCriteria(long gtsn, String businessUnit, GtType gtType, List<gtToolCriteriaDTO> critListParam) throws SQLException, Exception{
        String errorMsg = "";
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(businessUnit);
        List<gtToolCriteriaDTO> critList = critListParam;
        if(critListParam == null) {
            critList = commonCodeMaintService.transformToolCriteriaResults(businessUnits, gtsn, false);
        }
        List<String>  failedCritCodes = new ArrayList<>();
        if("T".equals(gtType.getStatusRequired())){
            for(gtToolCriteriaDTO critRec: critList){
                if(isNullorEmpty(critRec.getOperationStatus())){
                    failedCritCodes.add(critRec.getCritCode());
                }
            }
            if(!failedCritCodes.isEmpty()){
                errorMsg = "CRIT_STATUS_VALID_FAILED=";
            }
        }
        if(!"N".equals(gtType.getToolNumbersEntered()) && failedCritCodes.isEmpty()){
            List<GtResultToolUsage>  toolUsageList = gtResultToolUsageDAO.getGtResultToolUsageList(gtsn, businessUnits);
            HashMap<String, List<GtResultToolUsage>> toolUsageMap = new HashMap<>();
            if(toolUsageList != null && toolUsageList.size() > 0){
                List<GtResultToolUsage> gtResultValueList = null;
                for(GtResultToolUsage gtResultToolUsageRec : toolUsageList){
                    if(toolUsageMap.containsKey(gtResultToolUsageRec.getCritCode())){
                        gtResultValueList = toolUsageMap.get(gtResultToolUsageRec.getCritCode());
                    }
                    else{
                        gtResultValueList = new ArrayList<>();
                        toolUsageMap.put(gtResultToolUsageRec.getCritCode(), gtResultValueList);
                    }
                    gtResultValueList.add(gtResultToolUsageRec);
                }
            }


            for(gtToolCriteriaDTO critRec: critList){
                if("T".equals(critRec.getToolNumbersRequired()) && !isNull(critRec.getMinimumNumberToolsRequired()) && critRec.getMinimumNumberToolsRequired() > 0 ){
                    if(!toolUsageMap.containsKey(critRec.getCritCode())){
                        failedCritCodes.add(critRec.getCritCode());
                    }
                    else{
                        List<GtResultToolUsage> existingTools = toolUsageMap.get(critRec.getCritCode());
                        if(existingTools.size() < critRec.getMinimumNumberToolsRequired()){
                            failedCritCodes.add(critRec.getCritCode());
                        }
                    }
                }
            }

            if(!failedCritCodes.isEmpty()){
                errorMsg = "TOOL_VALID_FAILED=";
            }

        }

        if(failedCritCodes.size() > 0 && !isNullorEmpty(errorMsg)){
            String listOfFailedCritCode = "";
            for(String critCode: failedCritCodes){
                if(listOfFailedCritCode.length() == 0){
                    listOfFailedCritCode = listOfFailedCritCode + critCode;
                }
                else{
                    listOfFailedCritCode = listOfFailedCritCode + ", " + critCode;
                }
            }
            errorMsg = errorMsg + listOfFailedCritCode;
        }
        return errorMsg;

    }

    private void updateToolsAndInsertIntoGtMasterUsage(long gtsn, String businessUnit, String inspType, String calculateToolUsage, Date today){
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(businessUnit);
        List<GtResultToolUsage>  toolUsageList = gtResultToolUsageDAO.getGtResultToolUsageList(gtsn, businessUnits);
        for(GtResultToolUsage record: toolUsageList){
            GtMaster gtMaster = gtMasterDAO.getGtMaster(businessUnit, record.getToolNum());
            gtMaster.setToolNumRev(gtMaster.getToolNumRev() != null? gtMaster.getToolNumRev() + 1 : null);
            if(inspType.equals(EnumTypes.GT_RECORD_TYPE.CALIBRATION.toString())){
                if(("T".equals(calculateToolUsage) || "B".equals(calculateToolUsage)) && "Uses".equalsIgnoreCase(gtMaster.getFrequencyType())){
                    gtMaster.setTotalNumUses(gtMaster.getTotalNumUses() != null? gtMaster.getTotalNumUses() + 1 : 1);
                    gtMaster.setCalUses(gtMaster.getCalUses() != null? gtMaster.getCalUses() + 1 : 1);
                    if(Objects.equals(gtMaster.getCalUses(), gtMaster.getFrequency())){
                        gtMaster.setCalDueDate(today);
                    }
                }
            }
            else {
                 if(("T".equals(calculateToolUsage) || "B".equals(calculateToolUsage))){
                    List<GtPreventMaintenance> resultList =  gtPreventMaintenanceDAO.getGtPreventMaintenance(gtMaster.getBusinessUnit(), gtMaster.getToolNum(), 0);
                    for(GtPreventMaintenance gtPreventMaintenance : resultList){
                        if(!isNullorEmpty(gtPreventMaintenance.getPmType()) && "Uses".equals(gtPreventMaintenance.getPmType())){
                            gtPreventMaintenance.setIntervalsQtyToDate(gtPreventMaintenance.getIntervalsQtyToDate() != null? gtPreventMaintenance.getIntervalsQtyToDate().add(BigDecimal.ONE) : BigDecimal.ONE);
                            gtPreventMaintenance.setPmTotalNumUses(gtPreventMaintenance.getPmTotalNumUses() != null? gtPreventMaintenance.getPmTotalNumUses() + 1 : 1);
                            gtPreventMaintenance.setPmCalUses(gtPreventMaintenance.getPmCalUses() != null? gtPreventMaintenance.getPmCalUses() + 1 : 1);
//                            Long currentIntvl = ((Number)gtPreventMaintenance.getIntervalsQtyToDate()).longValue();
                            if(Objects.equals(gtPreventMaintenance.getPmFrequency(), gtPreventMaintenance.getPmCalUses())){
                                gtPreventMaintenance.setPmDueDate(today);
                            }
                        }
                    }
                 }
            }
            gtMaster.setLastActivityDate(today);
            gtMaster.setDateModified(today);
            gtMaster.setWhoModified(userInfo.getLoginId());
            gtMasterDAO.saveOrUpdateGtMaster(gtMaster, false);
            GtMasterUsage  gtMasterUsage =  new GtMasterUsage();
            copyProperties(gtMaster, gtMasterUsage);
            gtMasterUsage.setGtMasterUsagePk(0);
            gtMasterUsage.setGtUsageSn(0);
            gtMasterUsage.setModule("GT");
            gtMasterUsage.setModuleSn(gtsn);
            gtMasterUsage.setLoginid(record.getLoginid());
            gtMasterUsage.setCritCode(record.getCritCode());
            if ("I".equals(calculateToolUsage) || "B".equals(calculateToolUsage)) {
                gtMasterUsage.setDateUsed(today);
            }
            gtMasterDAO.saveOrUpdateGtMasterUsage(gtMasterUsage);
        }

    }

    private void handlePMCompletion(GtCalRecord gtCalRecordFromReq, GtMaster gtMaster, long gtsn, String toolNum, Date today, GtType gtType){
        Boolean isCalUsesZero = false;
        List<GtPreventMaintenance> resultList =  gtPreventMaintenanceDAO.getGtPreventMaintenance(gtCalRecordFromReq.getBusinessUnit(), toolNum, gtsn);
        for(GtPreventMaintenance record: resultList){
            record.setCompleteDate(today);
            record.setLastPmDate(gtCalRecordFromReq.getCompleteDate());
            if("Uses".equals(record.getPmType()) || "Interval".equals(record.getPmType())){
                record.setPmDueDate(null);
                if("Uses".equals(record.getPmType())){
                    gtMaster.setCalUses(0L);
                    isCalUsesZero = true;
                }
            }
            else{
                this.calculateNextPmDueDateWhenCompleting(record, gtType, gtCalRecordFromReq.getCompleteDate());
            }
            if (!"Interval".equals(record.getPmType())) {
                record.setPmIntervalsDue(record.getPmIntervalsDue() != null ? (record.getPmIntervalFrequency() != null ? record.getPmIntervalsDue().add(record.getPmIntervalFrequency()) : record.getPmIntervalsDue()) : record.getPmIntervalFrequency() != null ? record.getPmIntervalFrequency() : null);
            }
            record.setPmLastIntervalCompleted(record.getIntervalsQtyToDate() != null ? record.getIntervalsQtyToDate() : null);
            record.setCertificateNum(gtCalRecordFromReq.getCertificateNum());
            record.setPmStatus("C");
            record.setPmComplete("T");
            record.setDateModified(today);
            record.setWhoModified(userInfo.getLoginId());
            record.setEscPmLoginid("");
            List<String> outTransactions = Arrays.asList(new String[]{"OE", "OC", "OS"});   //send Calibration notification for those tools which are in out state
            if(outTransactions.contains(gtMaster.getGtStatusCode())) {
                record.setEscPmDate(assetManagementService.getEscPmDate(record.getBusinessUnit(), record, gtType));
            } else {
                record.setEscPmDate(null);
            }
            gtPreventMaintenanceDAO.saveOrUpdateGtPreventMaint(record, false);
        }

        if(("T".equals(gtType.getCalculateToolUsage()) || "B".equals(gtType.getCalculateToolUsage())) && "Uses".equalsIgnoreCase(gtMaster.getFrequencyType())) {
            gtMaster.setToolNumRev(gtMaster.getToolNumRev() != null ? gtMaster.getToolNumRev() + 1 : 1);
            gtMaster.setTotalNumUses(gtMaster.getTotalNumUses() != null ? gtMaster.getTotalNumUses() + 1 : 1);
            if (!isCalUsesZero) {
                gtMaster.setCalUses(gtMaster.getCalUses() != null ? gtMaster.getCalUses() + 1 : 1);
            }
        }
        gtCalRecordFromReq.setPmComplete("T");
        gtMaster.setPmStatus("C");
        gtMaster.setDateModified(today);
        gtMaster.setLastPmBy(gtCalRecordFromReq.getEndLoginid());
        gtMaster.setWhoModified(userInfo.getLoginId());
        gtMaster.setToolNumRev(gtMaster.getToolNumRev()+1);
        gtMasterDAO.saveOrUpdateGtMaster(gtMaster, false);
    }

    private void calculateNextPmDueDateWhenCompleting(GtPreventMaintenance gtPreventMaintenance, GtType gtType, Date today){
        String pmType = gtPreventMaintenance.getPmType();
        if(!isNullorEmpty(pmType) && !isNullorEmpty(gtType.getCalDueConfig())){
            Date baseDate = null;
            if("T".equals(gtType.getCalDueConfig())){
                baseDate = today;
            }
            else if("C".equals(gtType.getCalDueConfig())){
                baseDate = gtPreventMaintenance.getPmDueDate(); // DDD: As per discussion with NJP use PM_DUE_DATE
            }
            else if("D".equals(gtType.getCalDueConfig())){
                baseDate = gtPreventMaintenance.getLastPmDate();
            }
            if(baseDate != null){
                Date newNextCalDue = null;
                switch(pmType){
                    case "Weekly":
                        newNextCalDue = dateUtils.addOrSubtractWeeks(baseDate, 1);
                        break;
                    case "Monthly":
                        newNextCalDue = dateUtils.addOrSubtractMonths(baseDate, 1);
                        break;
                    case "Quarterly":
                        newNextCalDue = dateUtils.addOrSubtractMonths(baseDate, 3);
                        break;
                    case "Semi-Annual":
                        newNextCalDue = dateUtils.addOrSubtractMonths(baseDate, 6);
                        break;
                    case "Annual":
                        newNextCalDue = dateUtils.addOrSubtractMonths(baseDate, 12);
                        break;
                    default:
                        break;
                }
                gtPreventMaintenance.setPmDueDate(newNextCalDue);
            }
        }
    }

    public GtProcessResponseDTO saveUpdateGtProcess(SaveUpdateGtProcessRequestDTO req) throws Exception {
        GtProcessResponseDTO response = new GtProcessResponseDTO();
        GtMaster gtMaster = gtMasterDAO.getGtMaster(req.getBusinessUnit(), req.getAssetNumber());
        boolean isFromInterface = (req.getProcessInit() != null && req.getProcessInit().isFromInterface());
        List<String> businessUnitList = new ArrayList<>();
        if(isFromInterface){
            // UserInfo not available in agent
            businessUnitList = businessUnitService.getBusinessUnitList(gtMaster.getBusinessUnit());
        }
        else{
            businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(gtMaster.getBusinessUnit());
        }
        logger.info("saveUpdateGtProcess: Get GT Master and BU");
        //generate toolCriteria a num results - on init find criteria else check for newly created
        GtCalRecord calRecord = new GtCalRecord();

        //generate toolCriteria a num results - on init find criteria else check for newly created
        if(req.isIsInit()){
            logger.info("saveUpdateGtProcess: generateGtCalRecord");
            List<GtCalStdUsed> gtCalStdUsedList = this.initGtCalStdUsed(gtMaster.getBusinessUnit(), gtMaster.getToolNum(), isFromInterface);
            String inspType;
            if ("C".equals(req.getProcessInit().getCalType())) {
                inspType = EnumTypes.GT_RECORD_TYPE.CALIBRATION.toString();
            } else if ("P".equals(req.getProcessInit().getCalType()))  {
                inspType = EnumTypes.GT_RECORD_TYPE.PREVENTIVE_MAINTENANCE.toString();
            } else {
                response.setMessage("INVALID_INSPECTION_TYPE");
                return response;
            }
            List<String> errorMessages = this.validateAllStdTools(gtCalStdUsedList, inspType, true);
            if(!errorMessages.isEmpty()){
                response.setWarning(errorMessages);
            }
            calRecord = generateGtCalRecord(gtMaster, req.getProcessInit());
            if(isNull(calRecord)){
                response.setMessage("NO_CRITERIA_ON_FILE");
                return response;
            }
            else{
                for(GtCalStdUsed gtCalStdUsed : gtCalStdUsedList) {
                    gtCalStdUsed.setGtsn(calRecord.getGtsn());
                    gstCalStdUsedDAO.updateGtCalStdUsedRecord(gtCalStdUsed, true);
                }
            }
        } else {
            if(!isNull(req.getToolCriteria())){
                logger.info("saveUpdateGtProcess: generateGtCalRecord");
                //updateToolCriteria(gtMaster, req.getToolCriteria());
                gtToolCriteriaDTO toolCritDTO = updateToolCriteria(gtMaster, req.getToolCriteria());
            	calRecord.setGtsn(toolCritDTO.getGtsn());
                if(!isNullorEmpty(toolCritDTO.getMessage())){
                    response.setMessage(toolCritDTO.getMessage());
                }
            }
        }
        if(!isNull(req.getGtCalRecord()) && req.getGtCalRecord().getGtsn() > 0){
            GtCalRecord reqCal = req.getGtCalRecord();
            reqCal.setDateModified(dateUtils.getCurrentUTCDate());
            reqCal.setWhoModified(isFromInterface ? EnumTypes.LOG_MESSAGE.SYSTEM.getValue() : userInfo.getLoginId());
            logger.info("saveUpdateGtProcess: saveUpdateGtCalRecord start");
            gtCalRecordDAO.saveUpdateGtCalRecord(reqCal);
            logger.info("saveUpdateGtProcess: saveUpdateGtCalRecord end");
            logger.info("saveUpdateGtProcess: gtCalRecord starts : " + reqCal.getGtsn());
            GtCalRecord gtCalRecord = gtCalRecordDAO.getGtCalRecord(reqCal.getBusinessUnit(), reqCal.getGtsn());
            logger.info("saveUpdateGtProcess: getGtCalRecord");
            response.setGtCalRecord(gtCalRecord);
        }

        if(isNullorEmpty(response.getMessage()) && calRecord != null){
            response.setGtCalRecord(calRecord);
            logger.info("saveUpdateGtProcess: transformToolCriteriaResults starts");
            response.setToolCriteria(commonCodeMaintService.transformToolCriteriaResults(businessUnitList, calRecord.getGtsn(), false));
            logger.info("saveUpdateGtProcess: getGtCalRecord ends");
        }

        return response;
    }

    public BaseDTO reverseCalibrationRecord(GtReverseRequestDTO request) throws SQLException, Exception {
        BaseDTO response = new BaseDTO();
        GtMaster gtMaster = gtMasterDAO.getGtMaster(request.getBusinessUnit(), request.getToolNum());
        if (request.getGtRecordNewStatus().equals("W")) {

            Session session = sessionFactory.openSession();
            Transaction tx = session.beginTransaction();
            tx.setTimeout(10000);
            try {
                gtCalRecordDAO.deleteGtCalRecord(session, request.getBusinessUnit(), request.getGtsn());
                gtProcessDAO.deleteGtCalResults(session, request.getBusinessUnit(), request.getGtsn());
                gtProcessDAO.deleteGtCalResultsHist(session, request.getBusinessUnit(), request.getGtsn());
                gstCalStdUsedDAO.deleteGtCalStdUsed(session, request.getBusinessUnit(), request.getGtsn());
                gstCalStdUsedDAO.deleteGtCalStdUsedHist(session, request.getBusinessUnit(), request.getGtsn());
                if (request.getCalType().equals("P")) {
                    List<GtPreventMaintenance> gtPreventiveManit = gtPreventMaintenanceDAO.getGtPreventMaintenance(request.getBusinessUnit(), request.getToolNum(), 0);
                    for (GtPreventMaintenance prevMaintenance : gtPreventiveManit) {
                        if (prevMaintenance.getPmStatus().equals("S")) {
                            prevMaintenance.setPmStatus("N");
                            prevMaintenance.setGtsn(null);
                            session.saveOrUpdate(prevMaintenance);
                            GtPreventMaintenanceHist gtPmHist = new GtPreventMaintenanceHist();
                            copyProperties(prevMaintenance, gtPmHist);
                            session.save(gtPmHist);
                        }
                    }

                }
                gtMaster.setCalStatus("N");
                gtMaster.setDateModified(dateUtils.getCurrentUTCDate());
                gtMaster.setWhoModified(userInfo.getLoginId());
                gtMaster.setToolNumRev(gtMaster.getToolNumRev() + 1);
                gtMasterDAO.saveOrUpdateGtMaster(session, gtMaster, false);
                tx.commit();
                session.close();
            } catch (Exception e) {
                logger.error(e);
                tx.rollback();
                session.close();
                throw e;
            }
        }
        return response;
    }

    private gtToolCriteriaDTO updateToolCriteria(GtMaster gtMaster, List<gtToolCriteriaSaveDTO> toolCriteria) throws Exception{
        gtToolCriteriaDTO response = new gtToolCriteriaDTO();
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(gtMaster.getBusinessUnit());
        //because we save after each criteria is changed we can set this outside the for loop because all the edited measures are going to be the same calResult
        GtCalResult updateCalRecord = new GtCalResult();
        boolean resultTextUpdated = false;
        boolean instTextUpdated = false;

        for(gtToolCriteriaSaveDTO crit : toolCriteria){
            if(crit.isIsNewCriteriaRow()){
                GtCalRecord gtCalRecord = gtCalRecordDAO.getGtCalRecord(gtMaster.getBusinessUnit(), crit.getGtsn());
                List<gtToolCriteriaSaveDTO> saveResponseDTO = new ArrayList<>();
                if(("I").equals(crit.getCritType())) {
                //check if critType exists in process already and validate crit
                GtCommCrit comCrit = gtCommCritDAO.getCommonCalibration(crit.getCritCode(), businessUnitList);
                GtCalResult calResult = gtProcessDAO.getGtCalResult(gtMaster.getBusinessUnit(), crit.getGtsn(), crit.getCritCode());
                if(comCrit != null && calResult == null){
                    List<GtCriteriaDTO> newCritList = new ArrayList<>();
                    GtCriteriaDTO gtCriteriaDTO = new GtCriteriaDTO();
                    copyProperties( comCrit, gtCriteriaDTO );
                        gtCriteriaDTO.setCritType("I");
                        gtCriteriaDTO.setCritCodeOrder(0L);
                    newCritList.add(gtCriteriaDTO);
                        saveResponseDTO = createGtToolCriteria(gtCalRecord, newCritList);
                } else {
                    if(comCrit == null){
                            response.setMessage("ENTER_VALID_COMM_CRIT");
                            return response;
                    }
                    if(calResult != null){
                            response.setMessage("DUPLICATE_CRITERIA_IN_PROCESS");
                            return response;
                    }
                }
                } else if(("X").equals(crit.getCritType())) {
                    List<GtNumResult> gtNumResultList = gtProcessDAO.getGtNumResultListByGtsn(gtCalRecord.getBusinessUnit(), gtCalRecord.getGtsn());
                    long critSn = 0;
                    for (GtNumResult gtNumResult : gtNumResultList) {
                        if (gtNumResult.getCritSn() <= critSn) {
                            critSn = gtNumResult.getCritSn() - 1;
                        }
                    }

                    List<GtCriteriaDTO> newCritList = new ArrayList<>();
                    GtCriteriaDTO gtCriteriaDTO = new GtCriteriaDTO(critSn, crit.getCritCode(), 1L, 0L, 0L, null, 0L, crit.getBusinessUnit(), "X");
                    gtCriteriaDTO.setPreloadQtyType("1");
                    gtCriteriaDTO.setMeasurementType(crit.getMeasurementType());
                    gtCriteriaDTO.setCritDesc(crit.getCritDesc());
                    newCritList.add(gtCriteriaDTO);
                    saveResponseDTO = createGtToolCriteria(gtCalRecord, newCritList);
                }
                GtCalResult newResult = gtProcessDAO.getGtCalResult(saveResponseDTO.get(0).getBusinessUnit(), saveResponseDTO.get(0).getGtsn(), saveResponseDTO.get(0).getCritCode(), saveResponseDTO.get(0).getCritType(), saveResponseDTO.get(0).getCritSn());
                if(newResult != null) {
                    copyProperties( newResult, updateCalRecord );
                }

            } else if (crit.isIsNewMeasurement()) {
                gtToolCriteriaDTO gtCriteriaDTO = new gtToolCriteriaDTO();
                copyProperties( crit, gtCriteriaDTO );
                appendMeasurement ( gtCriteriaDTO, gtMaster.getBusinessUnit(), crit.getGtsn(), !isNullorEmpty(crit.getPiece()) ? Integer.parseInt(crit.getPiece()) : 0, crit.getRowOrder() );
                copyProperties( crit, updateCalRecord );
            } else if (crit.isIsEdited()) {
                //default just updated row
                copyProperties( crit, updateCalRecord );
                if(crit.isIsResultTextRevised()){
                    resultTextUpdated = true;
                }
                if(crit.isIsInstTextRevised()) {
                    instTextUpdated = true;
                }
                GtNumResult gtNumResult = new GtNumResult();
                copyProperties( crit, gtNumResult );
                gtNumResult.setWhoModified(userInfo.getLoginId());
                gtNumResult.setDateModified(dateUtils.getCurrentUTCDate());
                gtProcessDAO.saveGtNumResult( gtNumResult );
            }
        }

        //update calResult and hist
        updateCalRecord.setRevision(updateCalRecord.getRevision()+1);
        updateCalRecord.setRevisionDate(dateUtils.getCurrentUTCDate());
        updateCalRecord.setLoginId(userInfo.getLoginId());
        if(resultTextUpdated){
            updateCalRecord.setCalResultMtsn( memoService.saveMemo("GT", updateCalRecord.getBusinessUnit(), updateCalRecord.getResultText(), updateCalRecord.getCalResultMtsn()) );
        }
        if(instTextUpdated){
            updateCalRecord.setBlankInstMtsn(memoService.saveMemo("GT", updateCalRecord.getBusinessUnit(), updateCalRecord.getInstructionText(), updateCalRecord.getBlankInstMtsn()) );
        }
        if(!isNullorEmpty(updateCalRecord.getCritCode())){
        gtProcessDAO.saveGtCalResult(updateCalRecord);
        insertRecordOnDmWhere(gtMaster, updateCalRecord.getCritCode(), updateCalRecord.getInstAttachmentGrp(),
                updateCalRecord.getGtsn(), "Inserted Criteria Instructions");
        insertRecordOnDmWhere(gtMaster, updateCalRecord.getCritCode(), updateCalRecord.getResultAttachmentGrp(),
                updateCalRecord.getGtsn(), "Result");

        copyProperties( updateCalRecord, response );
        } else {
            response.setMessage("No Edit flag set");
        }


        return response;
    }

    private GtCalRecord generateGtCalRecord(GtMaster gtMaster, GtProcessInitDTO initObject) throws Exception {
        GtCalRecord gtCalRecord = new GtCalRecord();
        String loginId = initObject.isFromInterface() ? EnumTypes.LOG_MESSAGE.SYSTEM.getValue() : userInfo.getLoginId();
        logger.info("saveUpdateGtProcess: CalType: "+initObject.getCalType());
        //pmToolCriteria
        if(("P").equals(initObject.getCalType())){
            //check if nonCompleted GtCalRecord Exists
            logger.info("saveUpdateGtProcess: getGtCalRecordPmNotCompleted");
            gtCalRecord = gtCalRecordDAO.getGtCalRecordPmNotCompleted(gtMaster.getBusinessUnit(), gtMaster.getToolNum());
            if(gtCalRecord == null){
                logger.info("saveUpdateGtProcess: Create GtCalRecord");
                String supplier = "E".equalsIgnoreCase(gtMaster.getCalIntOrExt()) ? gtMaster.getVNumber() : "";
                String siteCode = "E".equalsIgnoreCase(gtMaster.getCalIntOrExt()) ? gtMaster.getSiteCode() : "";
                gtCalRecord = new GtCalRecord(gtMaster.getToolNum(), dateUtils.getCurrentUTCDate(), "F", 0L, gtMaster.getBusinessUnit(), loginId, loginId, dateUtils.getCurrentUTCDate(), initObject.getTemperature(), initObject.getHumidity(), "P", "F", gtMaster.getCommRefNum(), siteCode, supplier);
                //preview criteria
                List<GtCriteriaDTO> calList = initiateGtPmToolCriteria(gtCalRecord, gtMaster, initObject, true);
                if(calList.size() <= 0){
                    gtCalRecord = null;
                    return gtCalRecord;
                }

                gtCalRecord.setGtsn(gtCalRecordDAO.saveUpdateGtCalRecord(gtCalRecord));
                gtMaster.setPmGtsn(gtCalRecord.getGtsn());
                gtMaster.setPmStatus("S");
                gtMaster.setDateModified(dateUtils.getCurrentUTCDate());
                gtMaster.setWhoModified(loginId);
                gtMaster.setToolNumRev(gtMaster.getToolNumRev() + 1);
                gtMasterDAO.saveOrUpdateGtMaster(gtMaster, false);
            }
            logger.info("saveUpdateGtProcess: initiateGtPmToolCriteria starts");
            initiateGtPmToolCriteria(gtCalRecord, gtMaster, initObject, false);
            logger.info("saveUpdateGtProcess: initiateGtPmToolCriteria ends");
        }

        //calibration
        if(("C").equals(initObject.getCalType())){
            logger.info("saveUpdateGtProcess: CalType: "+initObject.getCalType());
            String supplier = "E".equalsIgnoreCase(gtMaster.getCalIntOrExt()) ? gtMaster.getVNumber() : "";
            String siteCode = "E".equalsIgnoreCase(gtMaster.getCalIntOrExt()) ? gtMaster.getSiteCode() : "";
            gtCalRecord = new GtCalRecord(gtMaster.getToolNum(), dateUtils.getCurrentUTCDate(), "F", 0L, gtMaster.getBusinessUnit(), loginId, loginId, dateUtils.getCurrentUTCDate(), initObject.getTemperature(), initObject.getHumidity(), "C", "F", gtMaster.getCommRefNum(), siteCode, supplier);
            gtCalRecord.setCalDueDate(gtMaster.getCalDueDate());
            logger.info("saveUpdateGtProcess: Create GtCalRecord");
            List<GtCriteriaDTO> calList =  initiateGtCalToolCriteria(gtCalRecord, gtMaster, initObject.getToolsType(), true, initObject.isFromInterface());
            if(calList.size() <= 0){
                gtCalRecord = null;
                return gtCalRecord;
            }

            gtCalRecord.setDateModified(dateUtils.getCurrentUTCDate());
            gtCalRecord.setWhoModified(loginId);

            gtCalRecord.setGtsn(gtCalRecordDAO.saveUpdateGtCalRecord(gtCalRecord));
            logger.info("saveUpdateGtProcess: initiateGtCalToolCriteria starts");
            initiateGtCalToolCriteria(gtCalRecord, gtMaster, initObject.getToolsType(), false, initObject.isFromInterface());
            logger.info("saveUpdateGtProcess: initiateGtCalToolCriteria ends");
            //update GtMaster.CalStatus
            gtMaster.setCalStatus("S");
            gtMaster.setDateModified(dateUtils.getCurrentUTCDate());
            gtMaster.setWhoModified(loginId);
            gtMaster.setToolNumRev(gtMaster.getToolNumRev() + 1);
            gtMaster.setCalGtsn(gtCalRecord.getGtsn());
            gtMasterDAO.saveOrUpdateGtMaster(gtMaster, false);
        }

        return gtCalRecord;
    }

    private List<GtCriteriaDTO> initiateGtPmToolCriteria(GtCalRecord gtCalRecord, GtMaster gtMaster, GtProcessInitDTO initObject, boolean isPreviewCrit) throws Exception {
        List<GtCriteriaDTO> criteriaList = new ArrayList<>();
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(gtMaster.getBusinessUnit());
        //get get current list if exists
        List<GtCalResult> gtCalResultList = gtProcessDAO.getGtCalResultList(gtCalRecord.getBusinessUnit(), gtCalRecord.getGtsn());

        //get common criteria list
        List<GtPreventMaintenance> prevMaintenanceList = new ArrayList<>();
        List<String> intervalType = new ArrayList<String>();
        if(initObject.isAnnual()){
            intervalType.add("Annual");
        }
        if(initObject.isInterval()){
            intervalType.add("Interval");
        }
        if(initObject.isMonthly()){
            intervalType.add("Monthly");
        }
        if(initObject.isNewArticle()){
            intervalType.add("New Article");
        }
        if(initObject.isQuarterly()){
            intervalType.add("Quarterly");
        }
        if(initObject.isSemiAnnual()){
            intervalType.add("Semi-Annual");
        }
        if(initObject.isUses() && !isNull(initObject.getPrevMaintenanceList())){
            //add selected Prev Maintenance not all intervals
            prevMaintenanceList.addAll(initObject.getPrevMaintenanceList());
            //intervalType.add("Uses");
        }
        if(initObject.isWeekly()){
            intervalType.add("Weekly");
        }
        prevMaintenanceList.addAll(gtPreventMaintenanceDAO.getGtPreventMaintenance(gtMaster.getBusinessUnit(), gtMaster.getToolNum(), intervalType));
        for(GtPreventMaintenance prevMaintenance : prevMaintenanceList){
            if(!isPreviewCrit){
                //update preventmaintenance pmStatus to started
                prevMaintenance.setPmStatus("S");
                gtProcessDAO.saveOrUpdate(prevMaintenance);
            }
            List<GtCommToCrit> comCritList = gtProcessDAO.getGtComToCritList(businessUnitList, prevMaintenance.getCommRefNum());
            for(GtCommToCrit rel : comCritList) {
                GtCommCrit comm = gtCommCritDAO.getCommonCalibration(rel.getCritCode(), businessUnitList);
                // might need to add check for matching prevMaintenance interval type to comm interval type
                if ((initObject.isNewArticle() && ("T").equals(comm.getAppliesToPmNewArticle()))
                        || (initObject.isAnnual() && ("T").equals(comm.getAppliesToPmAnnual()))
                        || (initObject.isInterval() && ("T").equals(comm.getAppliesToPmIntervals()))
                        || (initObject.isMonthly() && ("T").equals(comm.getAppliesToPmMonthly()))
                        || (initObject.isQuarterly() && ("T").equals(comm.getAppliesToPmQuarterly()))
                        || (initObject.isSemiAnnual() && ("T").equals(comm.getAppliesToPmSemiAnnual()))
                        || (initObject.isUses() && ("T").equals(comm.getAppliesToPmUses()))
                        || (initObject.isWeekly() && ("T").equals(comm.getAppliesToPmWeekly()))) {
                    GtCriteriaDTO gtCriteriaDTO = new GtCriteriaDTO();
                    copyProperties(comm, gtCriteriaDTO);
                    gtCriteriaDTO.setCritType("C");
                    gtCriteriaDTO.setCritCodeOrder(rel.getCritCodeOrder());
                    criteriaList.add(gtCriteriaDTO);
                }
            }
        }

        //get specific criteria list
        GtCalCriteriaSpecificCalibrationRequestDTO specReq = new GtCalCriteriaSpecificCalibrationRequestDTO();
        specReq.setBusinessUnit(gtMaster.getBusinessUnit());
        specReq.setToolNum(gtMaster.getToolNum());
        specReq.setAppliesToPmAnnual(initObject.isAnnual() ? "T" : null);
        specReq.setAppliesToPmIntervals(initObject.isInterval() ? "T" : null);
        specReq.setAppliesToPmMonthly(initObject.isMonthly() ? "T" : null);
        specReq.setAppliesToPmNewArticle(initObject.isNewArticle() ? "T" : null);
        specReq.setAppliesToPmQuarterly(initObject.isQuarterly() ? "T" : null);
        specReq.setAppliesToPmSemiAnnual(initObject.isSemiAnnual() ? "T" : null);
        specReq.setAppliesToPmUses(initObject.isUses() ? "T" : null);
        specReq.setAppliesToPmWeekly(initObject.isWeekly() ? "T" : null);
        specReq.setActive(true);

        List<GtCalCriteria> specCritList = gtCalCriteriaSpecificCalibrationDAO.getSpecificCalibration(businessUnitList, specReq);
        for(GtCalCriteria rel : specCritList) {
            GtCriteriaDTO gtCriteriaDTO = new GtCriteriaDTO();
            copyProperties( rel, gtCriteriaDTO );
            gtCriteriaDTO.setCritType("S");
            gtCriteriaDTO.setCritCodeOrder(rel.getCritCodeOrder());
            criteriaList.add(gtCriteriaDTO);
        }

        //remove duplicates and remove existing criteria or insert default criteria
        if(criteriaList.size() > 0){
            criteriaList = removeDuplicates(criteriaList);
            criteriaList = removeExistingGtCriteria(criteriaList, gtCalResultList);
            if(!isPreviewCrit){
                createGtToolCriteria(gtCalRecord, criteriaList);
            }
        } else {
            if(gtCalResultList.isEmpty()){
                GtCalCriteria dflt = gtCalCriteriaSpecificCalibrationDAO.getGtCalCriteriaDefault(gtMaster.getBusinessUnit());
                GtCriteriaDTO gtCriteriaDTO = new GtCriteriaDTO();
                if(!isNull(dflt)) {
                copyProperties( dflt, gtCriteriaDTO );
                gtCriteriaDTO.setCritType("D");
                gtCriteriaDTO.setCritCodeOrder(0L);
                criteriaList.add(gtCriteriaDTO);
                if(!isPreviewCrit){
                    createGtToolCriteria(gtCalRecord, criteriaList);
                }
            }
        }
        }

        if(!isPreviewCrit){
        //update preventive maintenance to status S
            for(GtPreventMaintenance prevMaintenance : prevMaintenanceList){
                prevMaintenance.setPmStatus("S");
                prevMaintenance.setGtsn(gtCalRecord.getGtsn());
                gtProcessDAO.saveOrUpdate(prevMaintenance);
            }
        }
        //only Needed For Preview criteria
        return criteriaList;

    }

    private List<GtCriteriaDTO> initiateGtCalToolCriteria(GtCalRecord gtCalRecord, GtMaster gtMaster, String toolsType, boolean isPreviewCrit, boolean isFromInterface) throws Exception {
        List<GtCriteriaDTO> criteriaList = new ArrayList<>();
        List<String> businessUnitList = new ArrayList<>();
        if(isFromInterface){
            // UserInfo not available in agent
            businessUnitList = businessUnitService.getBusinessUnitList(gtMaster.getBusinessUnit());
        }
        else{
            businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(gtMaster.getBusinessUnit());
        }
        //get common criteria list
        List<GtCommToCrit> comCritList = gtProcessDAO.getGtComToCritList(businessUnitList, gtMaster.getCommRefNum());
        logger.info("saveUpdateGtProcess: comCritList size: "+ comCritList.size());
        for(GtCommToCrit rel : comCritList) {
            logger.info("saveUpdateGtProcess: CritCode: "+rel.getCritCode());
            GtCommCrit comm = gtCommCritDAO.getCommonCalibration(rel.getCritCode(), businessUnitList);
            if(comm != null && ((("N").equals(toolsType) && ("T").equals(comm.getNewArticle())) || (("I").equals(toolsType) && ("T").equals(comm.getCalArticle())))){
                GtCriteriaDTO gtCriteriaDTO = new GtCriteriaDTO();
                copyProperties( comm, gtCriteriaDTO );
                gtCriteriaDTO.setCritType("C");
                gtCriteriaDTO.setCritCodeOrder(rel.getCritCodeOrder());
                criteriaList.add(gtCriteriaDTO);
            }
        }
        //get specific criteria
        GtCalCriteriaSpecificCalibrationRequestDTO specReq = new GtCalCriteriaSpecificCalibrationRequestDTO();
        specReq.setBusinessUnit(gtMaster.getBusinessUnit());
        specReq.setToolNum(gtMaster.getToolNum());
        specReq.setActive(true);
        List<GtCalCriteria> specCritList = gtCalCriteriaSpecificCalibrationDAO.getSpecificCalibration(businessUnitList, specReq);
        logger.info("saveUpdateGtProcess: specCritList: "+specCritList.size());
        for(GtCalCriteria rel : specCritList) {
            if((("N").equals(toolsType) && ("T").equals(rel.getNewArticle())) || (("I").equals(toolsType) && ("T").equals(rel.getCalArticle()))){
                GtCriteriaDTO gtCriteriaDTO = new GtCriteriaDTO();
                copyProperties( rel, gtCriteriaDTO );
                gtCriteriaDTO.setCritType("S");
                gtCriteriaDTO.setCritCodeOrder(rel.getCritCodeOrder());
                criteriaList.add(gtCriteriaDTO);
            }
        }

        //remove duplicates or insert default criteria
        if(criteriaList.size() > 0){
            criteriaList = removeDuplicates(criteriaList);
        } else {
            logger.info("saveUpdateGtProcess: getGtCalCriteriaDefault starts");
            GtCalCriteria dflt = gtCalCriteriaSpecificCalibrationDAO.getGtCalCriteriaDefault(gtMaster.getBusinessUnit());
            logger.info("saveUpdateGtProcess: getGtCalCriteriaDefault ends");
            if(!isNull(dflt)){
                GtCriteriaDTO gtCriteriaDTO = new GtCriteriaDTO();
                copyProperties( dflt, gtCriteriaDTO );
                gtCriteriaDTO.setCritType("D");
                gtCriteriaDTO.setCritCodeOrder(0L);
                criteriaList.add(gtCriteriaDTO);
            }
        }

        if(!isPreviewCrit){
            logger.info("saveUpdateGtProcess: createGtToolCriteria starts");
            createGtToolCriteria(gtCalRecord, criteriaList);
            logger.info("saveUpdateGtProcess: createGtToolCriteria ends");
        }

        return criteriaList;

    }

    // RECONCILIATION: Validate GT Process selections against current query criteria
    public GtProcessSelectionValidationResponseDTO validateGtProcessSelections(GtProcessSelectionValidationRequestDTO request) throws Exception {
        GtProcessSelectionValidationResponseDTO response = new GtProcessSelectionValidationResponseDTO();
        List<String> validToolNums = new ArrayList<>();
        List<String> invalidToolNums = new ArrayList<>();
        
        try {
            if (request.getToolNums() != null && !request.getToolNums().isEmpty()) {
                // For each toolNum, check if it would appear in current query results
                // We do this by checking if the record exists and matches the current query criteria
                for (String toolNum : request.getToolNums()) {
                    try {
                        // Get the GT process item for this toolNum with current calibration status
                        GtProcessItemDTO item = getGtProcessItemForValidation(request.getBusinessUnit(), toolNum);
                        
                        if (item != null && isItemValidForCurrentQuery(item, request)) {
                            validToolNums.add(toolNum);
                        } else {
                            invalidToolNums.add(toolNum);
                        }
                    } catch (Exception e) {
                        // If we can't retrieve the item, consider it invalid
                        logger.warn("Could not validate toolNum: " + toolNum + ", marking as invalid: " + e.getMessage());
                        invalidToolNums.add(toolNum);
                    }
                }
            }
            
            response.setValidToolNums(validToolNums);
            response.setInvalidToolNums(invalidToolNums);
            
        } catch (Exception e) {
            logger.error("Error validating GT Process selections: " + e.getMessage(), e);
            response.setMessage("Error validating selections: " + e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        
        return response;
    }
    
    // RECONCILIATION: Helper method to check if a GT Process item matches current query criteria
    private boolean isItemValidForCurrentQuery(GtProcessItemDTO item, GtProcessSelectionValidationRequestDTO request) {
        // Determine actual status of the item based on its current state
        String actualStatus = determineActualStatus(item, request.getRadioChoice());
        
        
        // Compare actual status with query status
        if (request.getStatus() != null && !request.getStatus().equals(actualStatus)) {
            return false;
        }
        
        // Check stock room filter
        if (request.getStockRoom() != null && !isNullorEmpty(request.getStockRoom()) && 
            !request.getStockRoom().equals(item.getStockRoom())) {
            return false;
        }
        
        // Check tool type filter  
        if (request.getToolType() != null && !isNullorEmpty(request.getToolType()) && 
            !request.getToolType().equals(item.getGtype())) {
            return false;
        }
        
        // If scheduledAssetsOnly is true, check if this is a scheduled asset
        if (Boolean.TRUE.equals(request.getScheduledAssetsOnly())) {
            // This would need additional logic to determine if it's a scheduled asset
            // For now, assume all items are valid for scheduled assets filter
        }
        
        return true;
    }
    
    // RECONCILIATION: Helper method to determine actual status of a GT Process item
    private String determineActualStatus(GtProcessItemDTO item, String radioChoice) {
        if ("C".equals(radioChoice)) {
            // For Calibration
            if ("T".equals(item.getCalComplete())) {
                return "C"; // Completed
            } else if (item.getGtsn() != null) {
                return "S"; // Started (has gtsn but not completed)
            } else {
                return "W"; // Waiting (no gtsn)
            }
        } else if ("P".equals(radioChoice)) {
            // For Preventive Maintenance
            if ("T".equals(item.getPmComplete())) {
                return "C"; // Completed
            } else if ("S".equals(item.getPmStatus())) {
                return "S"; // Started
            } else {
                return "W"; // Waiting
            }
        }
        
        return null; // Unknown radio choice
    }
    
    // RECONCILIATION: Get current calibration status for a specific tool
    private GtProcessItemDTO getGtProcessItemForValidation(String businessUnit, String toolNum) {
        try {
            // Get basic GT master info first
            GtProcessItemDTO item = gtProcessDAO.getGtProcessItemForReport(businessUnit, toolNum, null);
            if (item == null) {
                return null;
            }
            
            // Get the latest calibration record for this tool to get current CAL_COMPLETE status
            GtCalRecord latestCalRecord = gtCalRecordDAO.getLatestGtCalRecord(businessUnit, toolNum);
            if (latestCalRecord != null) {
                item.setCalComplete(latestCalRecord.getCalComplete());
                item.setGtsn(latestCalRecord.getGtsn());
                System.out.println("Found calibration record for toolNum: " + toolNum + ", calComplete: " + latestCalRecord.getCalComplete() + ", gtsn: " + latestCalRecord.getGtsn());
            } else {
                System.out.println("No calibration record found for toolNum: " + toolNum);
            }
            
            return item;
            
        } catch (Exception e) {
            logger.error("Error getting GT process item for validation, toolNum: " + toolNum + ", error: " + e.getMessage());
            return null;
        }
    }

    private List<gtToolCriteriaSaveDTO> createGtToolCriteria ( GtCalRecord gtCalRecord, List<GtCriteriaDTO> gtCriteriaDTO ) throws Exception {
        List<gtToolCriteriaSaveDTO> response = new ArrayList<>();
        for(GtCriteriaDTO crit : gtCriteriaDTO){
            GtCalResult calResult = new GtCalResult();
            calResult.setGtsn(gtCalRecord.getGtsn());
            calResult.setCritSn(crit.getCritSn());
            calResult.setCritRev(crit.getCritRev());
            calResult.setSkillLevel(crit.getSkillLevel());
            calResult.setCalResultMtsn( 0L );
            calResult.setCritType(crit.getCritType());
            calResult.setCritCodeOrder(crit.getCritCodeOrder());
            calResult.setBusinessUnit(crit.getBusinessUnit());
            calResult.setRevision( 1 );
            calResult.setIsTextRevised( "F" );
            calResult.setCritCode(crit.getCritCode());
            calResult.setInsertedCriteriaSn(crit.getInstMtsn() != null ? crit.getInstMtsn() : 0L);
            calResult.setResultAttachmentGrp(gtCalRecord.getAttachmentGrp());
            calResult.setInstAttachmentGrp(crit.getAttachmentGrp());
            calResult.setCritGroupOrder(0L);
            calResult.setCritDesc(!isNullorEmpty(crit.getCritDesc()) ? crit.getCritDesc() : null);

            if ( !"H".equals( calResult.getCritType() ) ) {
                if (crit.getAttachmentGrp() > 0) {
                    // casing of "Gt" is needed for CriteriaBuilder
                    long newGrp = attachmentsDAO.instantiateAttachments("Gt", calResult.getBusinessUnit(), crit.getAttachmentGrp());
                    calResult.setInstAttachmentGrp(newGrp);
                } else {
                    calResult.setInstAttachmentGrp(0L);
                }
                String srcModule = "DFLT".equals(crit.getCritCode()) && "DFLT".equals(crit.getToolNum()) ? "IP" : "GT";
                calResult.setResultAttachmentGrp(attachmentsService.copyDmTemplates(crit.getAttachmentGrpTemplate(),
                        srcModule, "GT", crit.getBusinessUnit(), calResult.getBusinessUnit()));

                //TIPQA doesn't save hidden criteria
                gtProcessDAO.saveGtCalResult( calResult );

                GtMaster gtMaster = gtMasterDao.getGtMaster(gtCalRecord.getBusinessUnit(), gtCalRecord.getToolNum());
                insertRecordOnDmWhere(gtMaster, calResult.getCritCode(), calResult.getInstAttachmentGrp(),
                        calResult.getGtsn(), "Inserted Criteria Instructions");
                insertRecordOnDmWhere(gtMaster, calResult.getCritCode(), calResult.getResultAttachmentGrp(),
                        calResult.getGtsn(), "Result");

                //TIPQA doesn't save hidden criteria
                gtToolCriteriaDTO toolCriteria = new gtToolCriteriaDTO();
                copyProperties( crit, toolCriteria );
                toolCriteria.setGtsn(gtCalRecord.getGtsn());
                response.addAll( generateRequiredMeasurementRows( toolCriteria, gtCalRecord.getGtsn(), gtCalRecord.getBusinessUnit()) );
            }
        }

        return response;
    }

    private List<gtToolCriteriaSaveDTO> generateRequiredMeasurementRows ( gtToolCriteriaDTO inputCriteriaDTO, long gtsn, String businessUnit ) throws Exception {
        if ( isNull( inputCriteriaDTO ) ) {
            throw new IllegalArgumentException( DebugUtility.objToString( inputCriteriaDTO, gtToolCriteriaDTO.class ) );
        }
        //Loop based on number of samples.
        /*
         1)     “Piece” will start out a 001 and increment, 002, 003, 004, etc. as needed.
         2)     We load the criteria based on the “Preload Data Capture Grid” settings from the Criteria.
         3)     When the criteria Preload Type is 1, do not populate the piece field.
         4)     Because Tools can not have a quantity Minimum row is defaulted to 1.
         */
        long numRows = 1;
        long sampleSize = ( ( inputCriteriaDTO.getSampleSize() == 0 ) ? 1 : inputCriteriaDTO.getSampleSize() );

        List<gtToolCriteriaSaveDTO> critList = new ArrayList();
        gtToolCriteriaDTO dto = new gtToolCriteriaDTO();
        copyProperties( inputCriteriaDTO, dto, getNullPropertyNames( inputCriteriaDTO ) );
        GtNumResult gtNumResult = null;
        // Blank Criteria
        if ( inputCriteriaDTO.getPreloadQtyType() != null ) {
            switch ( inputCriteriaDTO.getPreloadQtyType() ) {
                // Tools do not have quantity so "M" is techiniclly invalid param
                case "M":
//                    numRows = sampleSize;
//                    for ( int i = 1; i <= numRows; i++ ) {
//                        gtNumResult = appendMeasurement( dto, gtsn, i );
//                        critList.add( mergeBackGtNumResult( dto, gtNumResult ) );
//                    }
//                    break;
                case "1":
                    gtNumResult = appendMeasurement( dto, businessUnit, gtsn, 0, displayNum++ );
                    critList.add( mergeBackGtNumResult( dto, gtNumResult ) );
                    break;
                case "S":
                    numRows = (dto.getNumberRowsPerPiece() == null || dto.getNumberRowsPerPiece() == 0) ? 1 : dto.getNumberRowsPerPiece();
                    for ( int i = 1; i <= sampleSize; i++ ) {
                        for ( int j = 1; j <= numRows; j++ ) {
                            gtNumResult = appendMeasurement( dto, businessUnit, gtsn, i, displayNum++ );
                            critList.add( mergeBackGtNumResult( dto, gtNumResult ) );
                        }
                    }
                    break;
                default:
                    break;
            }
        } else if ( inputCriteriaDTO.getCritType().equals( "X" ) ) {
            gtNumResult = appendMeasurement( dto, businessUnit, gtsn, 0, displayNum++ );
            critList.add( mergeBackGtNumResult( dto, gtNumResult ) );
        }
        return critList;
    }

    private GtNumResult appendMeasurement ( gtToolCriteriaDTO dto, String businessUnit, long gtsn, int piece, long displayNum ) throws Exception {
        if ( isNull( dto ) ) {
            throw new IllegalArgumentException( DebugUtility.objToString( dto, gtToolCriteriaDTO.class ) );
        }

        GtNumResult gtNumResult = new GtNumResult();
        gtNumResult.setGtsn( gtsn );
        gtNumResult.setCritCode( dto.getCritCode() );
        gtNumResult.setRStatus( "A" );
        gtNumResult.setCritType( dto.getCritType() );
        gtNumResult.setCritSn( dto.getCritSn() );
        gtNumResult.setBusinessUnit( businessUnit );
        if ( piece > 0 ) {
            gtNumResult.setPiece( String.format( "%03d", piece ) );
        } else {
            gtNumResult.setPiece( "" );
        }
        gtNumResult.setMeasurementType( dto.getMeasurementType() );
        gtNumResult.setDisplayNumber( displayNum );

        gtNumResult.setNumResultSn(gtProcessDAO.saveGtNumResult( gtNumResult ) );

        return gtNumResult;
    }

    private gtToolCriteriaSaveDTO mergeBackGtNumResult ( gtToolCriteriaDTO dto, GtNumResult gtNumResult ) throws Exception {
        if ( isNull( gtNumResult ) ) {
            throw new IllegalArgumentException( DebugUtility.objToString( gtNumResult, GtNumResult.class ) );
        }
        gtToolCriteriaSaveDTO c = new gtToolCriteriaSaveDTO();
        copyProperties( dto, c, getNullPropertyNames( dto ) );
        copyProperties( gtNumResult, c, getNullPropertyNames( gtNumResult ) );
        c.setRowOrder( gtNumResult.getDisplayNumber() );
        return c;
    }

    private List<GtCriteriaDTO> removeExistingGtCriteria ( List<GtCriteriaDTO> newList, List<GtCalResult> existingList ) {
        if ( isNull( newList ) || isNull( existingList ) ) {
            return newList;
        }

        for(Iterator<GtCriteriaDTO> it = newList.iterator(); it.hasNext(); ) {
            GtCriteriaDTO crit = it.next();
            for(Iterator<GtCalResult> it2 = existingList.iterator(); it2.hasNext(); ) {
                GtCalResult exist = it2.next();
                if((crit.getCritCode()).equals(exist.getCritCode())){
                    it.remove();
                }
            }
        }

        return newList;
    }

    private List<GtCriteriaDTO> removeDuplicates ( List<GtCriteriaDTO> duplicateList ) {
        if ( isNull( duplicateList ) ) {
            throw new IllegalArgumentException( DebugUtility.objToString( duplicateList, List.class ) );
        }
        Map<String, GtCriteriaDTO> criteriaMap = new HashMap();
        for ( GtCriteriaDTO inspectionCriteriaDTO : duplicateList ) {
            StringBuilder sb = new StringBuilder( 128 );
            sb.append( inspectionCriteriaDTO.getCritSn() );
            sb.append( "-" );
            sb.append( inspectionCriteriaDTO.getCritCode() );
            sb.append( "-" );
            sb.append( inspectionCriteriaDTO.getBusinessUnit() );
            criteriaMap.put( sb.toString(), inspectionCriteriaDTO );
        }
        List<GtCriteriaDTO> cleanList = new ArrayList( criteriaMap.values() );
        return cleanList;
    }

    private int processRrResults(List<GtRrResults> rrList, String busUnit, long gtrrsn, long session) throws Exception {
        MathContext mc = new MathContext(13, RoundingMode.HALF_UP);

        int totalTest = 0;
        Class<?> rclass = GtRrResults.class;
        int trial = 0;
        for(GtRrResults r : rrList) {

            trial++;
            int cnt = 0;
            BigDecimal total = BigDecimal.ZERO;

            try {
                for(int i = 1; i <= 10; i++) {
                    String name = "getTest" + i;
                    Method gmeth = rclass.getDeclaredMethod(name);
                    gmeth.setAccessible(true);

                    BigDecimal val = (BigDecimal)gmeth.invoke(r);
                    if(val != null) {
                        cnt++;
                        total = total.add(val);
                    }
                }
            } catch (Exception e) {
                logger.error(e);
                throw (e);
            }

            if(cnt > 0) {
                BigDecimal temp = total.divide(new BigDecimal(cnt), mc);
                BigDecimal avg = temp.setScale(6, RoundingMode.HALF_UP);
                r.setXbar(avg);
            } else {
                r.setXbar(null);
            }

            totalTest += cnt;

            r.setGtrrsn(gtrrsn);
            r.setSessionSn(session);
            r.setBusinessUnit(busUnit);
            r.setTrialNumber(trial);
        }

        return totalTest;
    }

    private void processRrDetail(GtRrDetail det, List<GtRrResults> rrList) throws Exception {
        MathContext mc = new MathContext(13, RoundingMode.HALF_UP);

        Class<?> rclass = GtRrResults.class;
        Class<?> dclass = GtRrDetail.class;

        int[] cnt = new int[] {0, 0, 0, 0, 0, 0, 0, 0, 0, 0};
        BigDecimal[] tot = new BigDecimal[] {BigDecimal.ZERO, BigDecimal.ZERO, BigDecimal.ZERO, BigDecimal.ZERO, BigDecimal.ZERO, BigDecimal.ZERO, BigDecimal.ZERO, BigDecimal.ZERO, BigDecimal.ZERO, BigDecimal.ZERO};
        BigDecimal[] max = new BigDecimal[10];
        BigDecimal[] min = new BigDecimal[10];
        int idx;
        BigDecimal val;
        BigDecimal detmax = null;
        BigDecimal detmin = null;

        if(rrList != null && !rrList.isEmpty()) {

            for(int i = 0; i < rrList.size(); i++) {
                GtRrResults r = rrList.get(i);

                for(int y = 1; y <= 10; y++) {
                    val = null;
                    try {
                        String name = "getTest" + y;
                        Method gmeth = rclass.getDeclaredMethod(name);
                        gmeth.setAccessible(true);

                        val = (BigDecimal)gmeth.invoke(r);
                    } catch (Exception e) {
                        logger.error(e.getMessage(), e);
                        throw (e);
                    }
                    idx = y - 1;
                    if(val != null) {
                        cnt[idx]++;
                        tot[idx] = tot[idx].add(val);
                        if(max[idx] == null || max[idx].compareTo(val) < 0) {
                            max[idx] = val;
                        }
                        if(detmax == null || detmax.compareTo(val) < 0) {
                            detmax = val;
                        }
                        if(min[idx] == null || min[idx].compareTo(val) > 0) {
                            min[idx] = val;
                        }
                        if(detmin == null || detmin.compareTo(val) > 0) {
                            detmin = val;
                        }
                    }
                }
            } // end of data gathering
        }
        int ccnt = 0;
        BigDecimal ctot = BigDecimal.ZERO;
        BigDecimal rtot = BigDecimal.ZERO;
        BigDecimal temp;
        BigDecimal avg;
        String name;

        for(int y = 1; y <= 10; y++) {
            try {
                idx = y - 1;
                name = "setAvg" + y;
                Method setAvgMth = dclass.getMethod(name, BigDecimal.class);
                setAvgMth.setAccessible(true);
                name = "setRange" + y;
                Method setRangeMth = dclass.getMethod(name, BigDecimal.class);
                setRangeMth.setAccessible(true);
                if(cnt[idx] > 0) {
                    ccnt++;
                    temp = tot[idx].divide(new BigDecimal(cnt[idx]), mc);
                    avg = temp.setScale(6, RoundingMode.HALF_UP);
                    ctot = ctot.add(avg);
                    setAvgMth.invoke(det, avg);
                    temp = max[idx].subtract(min[idx]);
                    avg = temp.setScale(6, RoundingMode.HALF_UP);
                    rtot = rtot.add(avg);
                    setRangeMth.invoke(det, avg);
                } else {
                    avg = null;
                    setAvgMth.invoke(det, avg);
                    setRangeMth.invoke(det, avg);
                }

            } catch (Exception e) {
                logger.error(e.getMessage(), e);
                throw (e);
            }
        }

        if(ccnt > 0) {
            temp = ctot.divide(new BigDecimal(ccnt), mc);
            avg = temp.setScale(6, RoundingMode.HALF_UP);
            det.setXbar(avg);

            temp = rtot.divide(new BigDecimal(ccnt), mc);
            avg = temp.setScale(6, RoundingMode.HALF_UP);
            det.setRbar(avg);

            det.setMaxTest(detmax);
            det.setMinTest(detmin);
        } else {
            det.setXbar(null);
            det.setRbar(null);
            det.setMaxTest(null);
            det.setMinTest(null);
        }
    }

    private BigDecimal rrAverage(BigDecimal one, BigDecimal two, BigDecimal three) {
        MathContext mc = new MathContext(13, RoundingMode.HALF_UP);
        int cnt = 0;
        BigDecimal tot = BigDecimal.ZERO;
        if(one != null) {
            cnt++;
            tot = tot.add(one, mc);
        }
        if(two != null) {
            cnt++;
            tot = tot.add(two, mc);
        }
        if(three != null) {
            cnt++;
            tot = tot.add(three, mc);
        }

        if(cnt > 0) {
            return tot.divide(new BigDecimal(cnt), mc).setScale(6, RoundingMode.HALF_UP);
        }
        return null;
    }

    @Transactional
    public GtRRValuesDTO saveGtRRValues(GtRRValuesDTO req) throws Exception {
        GtRRValuesDTO response = new GtRRValuesDTO();

        MathContext mc = new MathContext(13, RoundingMode.HALF_UP);

        GageRRAnalysisObj inbh = req.getHeader();

        Session session = sessionFactory.getCurrentSession();

        boolean headerOnly = false;
        boolean newRecord = false;

        if(req.getDetails() == null) {
            headerOnly = true;
        }

        boolean recompTolerance = false;

        GtRrHeader head = null;
        if(inbh.getGtRrHeaderPk() > 0) {
            //update existing header
            head = gtRrHeaderDAO.getGtRrHeader(session, inbh.getGtRrHeaderPk());

            if(head.getTolerancePlus() != null && inbh.getTolerancePlus() != null) {
                if(head.getTolerancePlus().compareTo(inbh.getTolerancePlus()) != 0) {
                    recompTolerance = true;
                } else {
                    recompTolerance = false;
                }
            } else if(inbh.getTolerancePlus() != null) {
                recompTolerance = true;
            } else if(head.getTolerancePlus() != null) {
                recompTolerance = true;
            } else {
                recompTolerance = false;
            }

            if(!recompTolerance) {
                if(head.getToleranceMinus() != null && inbh.getToleranceMinus() != null) {
                    if(head.getToleranceMinus().compareTo(inbh.getToleranceMinus()) != 0) {
                        recompTolerance = true;
                    } else {
                        recompTolerance = false;
                    }
                } else if(inbh.getToleranceMinus() != null) {
                    recompTolerance = true;
                } else if(head.getToleranceMinus() != null) {
                    recompTolerance = true;
                } else {
                    recompTolerance = false;
                }
            }

            copyProperties(inbh, head);

            if(headerOnly) {
                BigDecimal tp = head.getTolerancePlus();
                BigDecimal tm = head.getToleranceMinus();
                BigDecimal tptm;
                if(tp != null && tm != null) {
                    tptm = tp.add(tm, mc).setScale(6, RoundingMode.HALF_UP);
                } else if(tp != null) {
                    tptm = tp.setScale(6, RoundingMode.HALF_UP);
                } else if(tm != null) {
                    tptm = tm.setScale(6, RoundingMode.HALF_UP);
                } else {
                    tptm = null;
                }

                BigDecimal rrpercenttol = null;
                if(head.getRr() != null && tptm != null && (tptm.compareTo(BigDecimal.ZERO) != 0)) {
                    rrpercenttol = (head.getRr().divide(tptm, mc)).multiply(CENT, mc).setScale(6, RoundingMode.HALF_UP);
                }
                head.setRrpercenttol(rrpercenttol);

                BigDecimal partvartol = null;
                if(head.getPartPv() != null && tptm != null && (tptm.compareTo(BigDecimal.ZERO) != 0)) {
                    partvartol = (head.getPartPv().divide(tptm, mc)).multiply(CENT, mc).setScale(6, RoundingMode.HALF_UP);
                }
                head.setPartvartol(partvartol);

                BigDecimal eqptol = null;
                if(head.getRepEv() != null && tptm != null && (tptm.compareTo(BigDecimal.ZERO) != 0)) {
                    eqptol = (head.getRepEv().divide(tptm, mc)).multiply(CENT, mc).setScale(6, RoundingMode.HALF_UP);
                }
                head.setEqptol(eqptol);

                BigDecimal apprtol = null;
                if(head.getRepAv() != null && tptm != null && (tptm.compareTo(BigDecimal.ZERO) != 0)) {
                    apprtol = (head.getRepAv().divide(tptm, mc)).multiply(CENT, mc).setScale(6, RoundingMode.HALF_UP);
                }
                head.setApprtol(apprtol);
            }

        } else {
            //new record set
            newRecord = true;
            head = new GtRrHeader();
            copyProperties(inbh, head);

            ZNextId ni = gtRrHeaderDAO.getNext("GT_RR_HEADER", head.getBusinessUnit(), "GTRRSN");
            head.setGtrrsn(ni.getNextId());
        }

        if(headerOnly) {
            head.setWhoModified(userInfo.getLoginId());
            head.setDateModified(utilDAO.getCurrentUTCDate());
            session.saveOrUpdate(head);

            copyProperties(head, inbh);
            response.setHeader(inbh);

            return response;
        }

        // we have details, do the computations
        GtRrDetail det1 = new GtRrDetail();
        GtRrDetail det2 = new GtRrDetail();
        GtRrDetail det3 = new GtRrDetail();
        GtRrDetail det = null;

        List<GtRrResults> t1 = null;
        List<GtRrResults> t2 = null;
        List<GtRrResults> t3 = null;

        if(req.getDetails().size() == 0 && req.getHeader() != null && req.getHeader().getBusinessUnit() != null) {
            GageRRDetailsRequestDTO gageRRDetailsReq = new GageRRDetailsRequestDTO();
            gageRRDetailsReq.setGtrrsn(req.getHeader().getGtrrsn());
            gageRRDetailsReq.setBusinessUnit(req.getHeader().getBusinessUnit());
            GageRRDetailsResponseDTO gageRRDetailsResponse  = this.getGageRrDetailsResults(gageRRDetailsReq);
            if(gageRRDetailsResponse != null) {
                req.setDetails(gageRRDetailsResponse.getDetails());
            }
        }

        for(GtRrDetailsResultsDTO detail : req.getDetails()) {

            switch((int)detail.getSessionSn()) {
                case 1:
                    det = det1;
                    t1 = detail.getTrial();
                    break;
                case 2:
                    det = det2;
                    t2 = detail.getTrial();
                    break;
                case 3:
                    det = det3;
                    t3 = detail.getTrial();
                    break;
                default:
                    logger.error("unknown index: " + detail.getSessionSn());
                    det = null;
                    break;
            }
            if(det != null) {
                copyProperties(detail, det);
                if(newRecord) {
                    det.setGtrrsn(head.getGtrrsn());
                }
            }
        }

        int sessionOneTotalTest = 0;

        if(t1 != null) {
            sessionOneTotalTest = processRrResults(t1, head.getBusinessUnit(), head.getGtrrsn(), 1);
        }
        if(t2 != null) {
            processRrResults(t2, head.getBusinessUnit(), head.getGtrrsn(), 2);
        }
        if(t3 != null) {
            processRrResults(t3, head.getBusinessUnit(), head.getGtrrsn(), 3);
        }

        processRrDetail(det1, t1);
        processRrDetail(det2, t2);
        processRrDetail(det3, t3);

        BigDecimal tp = head.getTolerancePlus();
        BigDecimal tm = head.getToleranceMinus();
        BigDecimal tptm;
        if(tp != null && tm != null) {
            tptm = tp.add(tm, mc).setScale(6, RoundingMode.HALF_UP);
        } else if(tp != null) {
            tptm = tp.setScale(6, RoundingMode.HALF_UP);
        } else if(tm != null) {
            tptm = tm.setScale(6, RoundingMode.HALF_UP);
        } else {
            tptm = null;
        }

        BigDecimal[] xbarP = new BigDecimal[10];
        xbarP[0] = rrAverage(det1.getAvg1(), det2.getAvg1(), det3.getAvg1());
        xbarP[1] = rrAverage(det1.getAvg2(), det2.getAvg2(), det3.getAvg2());
        xbarP[2] = rrAverage(det1.getAvg3(), det2.getAvg3(), det3.getAvg3());
        xbarP[3] = rrAverage(det1.getAvg4(), det2.getAvg4(), det3.getAvg4());
        xbarP[4] = rrAverage(det1.getAvg5(), det2.getAvg5(), det3.getAvg5());
        xbarP[5] = rrAverage(det1.getAvg6(), det2.getAvg6(), det3.getAvg6());
        xbarP[6] = rrAverage(det1.getAvg7(), det2.getAvg7(), det3.getAvg7());
        xbarP[7] = rrAverage(det1.getAvg8(), det2.getAvg8(), det3.getAvg8());
        xbarP[8] = rrAverage(det1.getAvg9(), det2.getAvg9(), det3.getAvg9());
        xbarP[9] = rrAverage(det1.getAvg10(), det2.getAvg10(), det3.getAvg10());

        BigDecimal maxAvg = null;
        BigDecimal minAvg = null;
        int xbarPcnt = 0;
        BigDecimal xbarPtot = BigDecimal.ZERO;
        for(int i = 0; i < 10; i++) {
            if(xbarP[i] != null) {
                xbarPcnt++;
                xbarPtot = xbarPtot.add(xbarP[i]);
                if(maxAvg == null || xbarP[i].compareTo(maxAvg) > 0) {
                    maxAvg = xbarP[i];
                }
                if(minAvg == null || xbarP[i].compareTo(minAvg) < 0) {
                    minAvg = xbarP[i];
                }
            }
        }

        BigDecimal xbarbar = null;
        if(xbarPcnt > 0) {
            xbarbar = xbarPtot.divide(new BigDecimal(xbarPcnt),mc).setScale(6, RoundingMode.HALF_UP);
        }
        head.setXbarbar(xbarbar);

        BigDecimal rp = null;
        if(maxAvg != null) {
            rp = maxAvg.subtract(minAvg, mc).setScale(6, RoundingMode.HALF_UP);
        }
        head.setRp(rp);

        BigDecimal rbarbar = rrAverage(det1.getRbar(), det2.getRbar(), det3.getRbar());
        head.setRbarbar(rbarbar);

        int detCnt = 0;
        BigDecimal maxXbar = null;
        BigDecimal minXbar = null;

        BigDecimal xBar = det1.getXbar();
        if(xBar != null) {
            detCnt++;
            if(maxXbar == null || xBar.compareTo(maxXbar) > 0) {
                maxXbar = xBar;
            }
            if(minXbar == null || xBar.compareTo(minXbar) < 0) {
                minXbar = xBar;
            }
        }
        xBar = det2.getXbar();
        if(xBar != null) {
            detCnt++;
            if(maxXbar == null || xBar.compareTo(maxXbar) > 0) {
                maxXbar = xBar;
            }
            if(minXbar == null || xBar.compareTo(minXbar) < 0) {
                minXbar = xBar;
            }
        }
        xBar = det3.getXbar();
        if(xBar != null) {
            detCnt++;
            if(maxXbar == null || xBar.compareTo(maxXbar) > 0) {
                maxXbar = xBar;
            }
            if(minXbar == null || xBar.compareTo(minXbar) < 0) {
                minXbar = xBar;
            }
        }
        BigDecimal xdiff = null;
        if(maxXbar != null) {
            xdiff = maxXbar.subtract(minXbar, mc).setScale(6, RoundingMode.HALF_UP);
        }
        head.setXdiff(xdiff);

        BigDecimal d2up = D2[detCnt];
        BigDecimal av1 = null;
        if(xdiff != null && d2up != null) {
            av1 = (xdiff.multiply(Five15).divide(d2up, mc)).pow(2, mc).setScale(6, RoundingMode.HALF_UP);
        }

        BigDecimal rlcl = null;
        BigDecimal rucl = null;
        BigDecimal xlcl = null;
        BigDecimal xucl = null;
        BigDecimal repEv = null;

        BigDecimal d4up = D4[detCnt];

        if(rbarbar != null) {
            BigDecimal d2evup = D2EV[detCnt];
            if(d2evup != null && d2evup.compareTo(BigDecimal.ZERO) != 0) {
                repEv = rbarbar.multiply(Five15).divide(d2evup, mc).setScale(6, RoundingMode.HALF_UP);
            }
            if(d4up != null) {
                if(rbarbar.compareTo(BigDecimal.ZERO) > 0) {
                    rlcl = BigDecimal.ZERO;
                    rucl = rbarbar.multiply(d4up, mc).setScale(6, RoundingMode.HALF_UP);
                } else {
                    rlcl = rbarbar.multiply(d4up, mc).setScale(6, RoundingMode.HALF_UP);
                    rucl = BigDecimal.ZERO;
                }
            }
        }
        BigDecimal a2up = A2[detCnt];
        if(xbarbar != null && rbarbar != null && a2up != null) {
            BigDecimal temp = rbarbar.multiply(a2up, mc);
            xlcl = xbarbar.subtract(temp, mc).setScale(6, RoundingMode.HALF_UP);
            xucl = xbarbar.add(temp, mc).setScale(6, RoundingMode.HALF_UP);
        }

        head.setRlcl(rlcl);
        head.setRucl(rucl);
        head.setXlcl(xlcl);
        head.setXucl(xucl);
        head.setRepEv(repEv);

        BigDecimal av2 = null;
        if(repEv != null && sessionOneTotalTest > 0) {
            av2 = repEv.pow(2).divide(new BigDecimal(sessionOneTotalTest), mc).setScale(6, RoundingMode.HALF_UP);
        }

        BigDecimal repAv = null;
        if(av1 != null && av2 != null) {
            if(av1.compareTo(av2) > 0) {
                BigDecimal t = av1.subtract(av2);
                repAv = new BigDecimal(Math.sqrt(t.doubleValue()), mc).setScale(6, RoundingMode.HALF_UP);
            } else {
                repAv = BigDecimal.ZERO;
            }
        }
        head.setRepAv(repAv);

        BigDecimal rr = null;
        if(repEv != null && repAv != null) {
            BigDecimal t = repEv.pow(2);
            t = t.add(repAv.pow(2));
            rr = new BigDecimal(Math.sqrt(t.doubleValue()), mc).setScale(6, RoundingMode.HALF_UP);
        }
        head.setRr(rr);

        BigDecimal partPv = null;
        int testRowCnt = t1.get(0).getTestCount();
        BigDecimal d2up2 = D2[testRowCnt];
        if(rp != null && d2up2 != null && d2up2.compareTo(BigDecimal.ZERO) != 0) {
            partPv = rp.multiply(Five15).divide(d2up2, mc).setScale(6, RoundingMode.HALF_UP);
        }
        head.setPartPv(partPv);

        BigDecimal totalTv = null;
        if(rr != null && partPv != null) {
            BigDecimal t = rr.pow(2);
            t = t.add(partPv.pow(2));
            totalTv = new BigDecimal(Math.sqrt(t.doubleValue()), mc).setScale(6, RoundingMode.HALF_UP);
        }
        head.setTotalTv(totalTv);

        BigDecimal rrpercent = null;
        if(rr != null && totalTv != null) {
            rrpercent = (rr.divide(totalTv, mc)).multiply(CENT, mc).setScale(6, RoundingMode.HALF_UP);
        }
        head.setRrpercent(rrpercent);

        BigDecimal rrpercenttol = null;
        if(rr != null && tptm != null && (tptm.compareTo(BigDecimal.ZERO) != 0)) {
            rrpercenttol = (rr.divide(tptm, mc)).multiply(CENT, mc).setScale(6, RoundingMode.HALF_UP);
        }
        head.setRrpercenttol(rrpercenttol);

        BigDecimal partvari = null;
        if(partPv != null && totalTv != null) {
            partvari = (partPv.divide(totalTv, mc)).multiply(CENT, mc).setScale(6, RoundingMode.HALF_UP);
        }
        head.setPartvari(partvari);

        BigDecimal partvartol = null;
        if(partPv != null && tptm != null && (tptm.compareTo(BigDecimal.ZERO) != 0)) {
            partvartol = (partPv.divide(tptm, mc)).multiply(CENT, mc).setScale(6, RoundingMode.HALF_UP);
        }
        head.setPartvartol(partvartol);

        BigDecimal eqpvar = null;
        if(repEv != null && totalTv != null) {
            eqpvar = (repEv.divide(totalTv, mc)).multiply(CENT, mc).setScale(6, RoundingMode.HALF_UP);
        }
        head.setEqpvar(eqpvar);

        BigDecimal eqptol = null;
        if(repEv != null && tptm != null && (tptm.compareTo(BigDecimal.ZERO) != 0)) {
            eqptol = (repEv.divide(tptm, mc)).multiply(CENT, mc).setScale(6, RoundingMode.HALF_UP);
        }
        head.setEqptol(eqptol);

        BigDecimal apprvari = null;
        if(repAv != null && totalTv != null) {
            apprvari = (repAv.divide(totalTv, mc)).multiply(CENT, mc).setScale(6, RoundingMode.HALF_UP);
        }
        head.setApprvari(apprvari);

        BigDecimal apprtol = null;
        if(repAv != null && tptm != null && (tptm.compareTo(BigDecimal.ZERO) != 0)) {
            apprtol = (repAv.divide(tptm, mc)).multiply(CENT, mc).setScale(6, RoundingMode.HALF_UP);
        }
        head.setApprtol(apprtol);

        Date now = utilDAO.getCurrentUTCDate();
        head.setWhoModified(userInfo.getLoginId());
        head.setDateModified(now);
        session.saveOrUpdate(head);

        det1.setWhoModified(userInfo.getLoginId());
        det1.setDateModified(now);
        session.saveOrUpdate(det1);

        det2.setWhoModified(userInfo.getLoginId());
        det2.setDateModified(now);
        session.saveOrUpdate(det2);

        det3.setWhoModified(userInfo.getLoginId());
        det3.setDateModified(now);
        session.saveOrUpdate(det3);

        for(GtRrResults res : t1) {
            session.saveOrUpdate(res);
        }
        for(GtRrResults res : t2) {
            session.saveOrUpdate(res);
        }
        for(GtRrResults res : t3) {
            session.saveOrUpdate(res);
        }

        GageRRAnalysisObj outbh = req.getHeader();
        copyProperties(head, outbh);

        response.setHeader(outbh);
        List<GtRrDetailsResultsDTO> outarr = new ArrayList<>();
        response.setDetails(outarr);

        GtRrDetailsResultsDTO odet1 = new GtRrDetailsResultsDTO();
        copyProperties(det1, odet1);
        odet1.setTrial(t1);
        outarr.add(odet1);

        GtRrDetailsResultsDTO odet2 = new GtRrDetailsResultsDTO();
        copyProperties(det2, odet2);
        odet2.setTrial(t2);
        outarr.add(odet2);

        GtRrDetailsResultsDTO odet3 = new GtRrDetailsResultsDTO();
        copyProperties(det3, odet3);
        odet3.setTrial(t3);
        outarr.add(odet3);

        return response;
    }

    public SuccessDTO deleteGtRrRecord(GageRRDetailsRequestDTO req) throws Exception {
        SuccessDTO response = new SuccessDTO();

        boolean result = gtRrHeaderDAO.deleteGtRrRecord(req.getGtrrsn(), req.getBusinessUnit());

        response.setSuccess(result);

        return response;
    }

    public GtProcessResponseDTO gtProcessDeleteCritRow ( DeleteGtProcessRowRequestDTO dto ) throws Exception {
        GtProcessResponseDTO response = new GtProcessResponseDTO();
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(dto.getBusinessUnit());
        if ( isNull( dto ) ) {
            throw new IllegalArgumentException( DebugUtility.objToString( dto, DeleteGtProcessRowRequestDTO.class ) );
        }

        if ( dto.isDeleteCriteria() ) {
            GtCalResult gtCalResult = gtProcessDAO.getGtCalResult( dto.getBusinessUnit(), dto.getGtsn(), dto.getCritCode(), dto.getCritType(), dto.getCritSn() );
            if(gtCalResult != null) {
                gtProcessDAO.deleteObject(gtCalResult);
            }

            List<GtNumResult> gtNumResultList = gtProcessDAO.getGtNumResultList( dto.getBusinessUnit(), dto.getGtsn(), dto.getCritCode(), dto.getCritType(), dto.getCritSn() );
            for ( GtNumResult gtr : gtNumResultList ) {
                gtProcessDAO.deleteObject(gtr);
            }
        } else {
            GtNumResult gtNumResult = gtProcessDAO.getGtNumResult( dto.getBusinessUnit(), dto.getNumResultSn() );
            gtProcessDAO.deleteObject(gtNumResult);
        }

        if(isNullorEmpty(response.getMessage())){
            response.setToolCriteria(commonCodeMaintService.transformToolCriteriaResults(businessUnitList, dto.getGtsn(), false));
        }

        return response;
    }

    public GtMasterResponseDTO getGtMasterRecord(GtMasterRequestDTO req) {
        GtMasterResponseDTO response = new GtMasterResponseDTO();

        GtMaster res = gtMasterDao.getGtMaster(req.getBusinessUnit(), req.getToolNum());

        copyProperties(res, response);

        return response;
    }

    public GtCalResultResponseDTO getGtCalResultList(GtCalResultRequestDTO req) {
        GtCalResultResponseDTO response = new GtCalResultResponseDTO();

        List<GtCalResult> res = gtProcessDAO.getGtCalResultList(req.getBusinessUnit(), req.getGtsn());

        response.setCalResults(res);

        return response;
    }

    public GtResultToolUsageResponseDTO getGtResultToolUsage(GtResultToolUsageRequestDTO req) {
        GtResultToolUsageResponseDTO response = new GtResultToolUsageResponseDTO();
        List<String> buList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        List<GtResultToolUsage>  toolUsageList = gtResultToolUsageDAO.getGtResultToolUsageList(req.getGtsn(), buList);
        response.setGtResultToolUsageList(toolUsageList);
        return response;
    }

    public GtToolUsageSaveResponseDTO saveTool(GtToolUsageDTO req) throws Exception{
        GtToolUsageSaveResponseDTO resp = new GtToolUsageSaveResponseDTO();
        if(!req.isIsDeleting()) {
            GtResultToolUsage gtResultToolUsage = new GtResultToolUsage();
            BeanUtils.copyProperties(req, gtResultToolUsage);
            gtResultToolUsage.setReasonModified("I");
            gtResultToolUsage.setRevision(1L);
            gtResultToolUsage.setDateUsed(dateUtils.getCurrentUTCDate());
            gtResultToolUsage = gtResultToolUsageDAO.saveTool(gtResultToolUsage);
            BeanUtils.copyProperties(gtResultToolUsage, req);   //merge back modified values.
            resp.setGtToolUsage(req); //return new values to caller.
        } else {
            GtResultToolUsage gtResultToolUsage = gtResultToolUsageDAO.getGtResultToolUsage(req.getUsageSn(), req.getBusinessUnit());
            if(gtResultToolUsage != null) {
                gtResultToolUsageDAO.deleteObject(gtResultToolUsage);
            }
        }
        return resp;
    }

    @Transactional
    public GtAssetUsageListResponseDTO saveAssetList(GtAssetUsageListSaveDeleteRequestDTO request) throws Exception {
        GtAssetUsageListResponseDTO response = new GtAssetUsageListResponseDTO();
        Session session = sessionFactory.openSession();
        response.setGtToolUsageDTOList(new ArrayList<>());
        try {
            for (GtResultToolUsage toolUsage : request.getGtResultToolUsageList()) {
                GtToolUsageDTO gtToolUsageDTO = new GtToolUsageDTO();
                toolUsage.setReasonModified("I");
                toolUsage.setRevision(1L);
                toolUsage.setDateUsed(dateUtils.getCurrentUTCDate());
                toolUsage = gtResultToolUsageDAO.saveTool(session, toolUsage);
                org.apache.commons.beanutils.BeanUtils.copyProperties(gtToolUsageDTO, toolUsage);
                response.getGtToolUsageDTOList().add(gtToolUsageDTO);
            }
        } catch (Exception iae) {
            Exception exception = new Exception(iae);
            throw exception;
        } finally {
            session.close();
        }
        return response;
    }

    public void deleteTool(GtResultToolUsage gtResultToolUsage) throws Exception{
        GtResultToolUsageHist gtResultToolUsageHist = new GtResultToolUsageHist();
        org.apache.commons.beanutils.BeanUtils.copyProperties(gtResultToolUsageHist, gtResultToolUsage);
        gtResultToolUsageHist.setReasonModified("D");
        gtResultToolUsageHist.setRevision(gtResultToolUsage.getRevision() + 1L);
        gtResultToolUsageHist.setDateUsed(dateUtils.getCurrentUTCDate());
        gtResultToolUsageDAO.deleteTool(gtResultToolUsage, gtResultToolUsageHist);
    }

    public void deleteToolList(GtAssetUsageListSaveDeleteRequestDTO request) throws Exception {
        for (GtResultToolUsage tool : request.getGtResultToolUsageList()) {
            deleteTool(tool);
        }
    }

    public GtResultToolUsageHistResponseDTO getGtAssteRecordedHistList(GtResultToolUsageHistRequestDTO request){
        GtResultToolUsageHistResponseDTO response = new GtResultToolUsageHistResponseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        List<GtResultToolUsageHist> gtResultToolUsageHistList = gtResultToolUsageDAO.getGtAssteRecordedHistList(request.getGtsn(), businessUnitList);
        response.setGtResultToolUsageHistList(gtResultToolUsageHistList);
        return response;
    }

    public GtPreviewCritResponseDTO getGtPreviewCrit(GtPreviewCritRequestDTO req) throws Exception{
        GtPreviewCritResponseDTO resp = new GtPreviewCritResponseDTO();
        List<GtCriteriaDTO> criteriaList = new ArrayList<>();
        GtCalRecord gtCalRecord = new GtCalRecord();
        GtMaster gtMaster = new GtMaster();
        gtMaster.setBusinessUnit(req.getBusinessUnit());
        gtMaster.setCommRefNum(req.getCommRefNum());
        gtMaster.setToolNum(req.getToolNum());

        GtProcessInitDTO initObject = new GtProcessInitDTO();
        initObject.setToolsType(req.getToolsType());

        if(("P").equals(req.getCalType())){
            //check if nonCompleted GtCalRecord Exists
            gtCalRecord = gtCalRecordDAO.getGtCalRecordPmNotCompleted(gtMaster.getBusinessUnit(), gtMaster.getToolNum());
            if(gtCalRecord == null){
                gtCalRecord = new GtCalRecord(gtMaster.getToolNum(), dateUtils.getCurrentUTCDate(), "F", 0L, gtMaster.getBusinessUnit(), userInfo.getLoginId(), userInfo.getLoginId(), dateUtils.getCurrentUTCDate(), initObject.getTemperature(), initObject.getHumidity(), "P", "F", gtMaster.getCommRefNum(), gtMaster.getSiteCode(), gtMaster.getVNumber());
            }
            criteriaList = initiateGtPmToolCriteria(gtCalRecord, gtMaster, initObject, true);
        }

        //calibration
        if(("C").equals(req.getCalType())){
            gtCalRecord = new GtCalRecord(gtMaster.getToolNum(), dateUtils.getCurrentUTCDate(), "F", 0L, gtMaster.getBusinessUnit(), userInfo.getLoginId(), userInfo.getLoginId(), dateUtils.getCurrentUTCDate(), initObject.getTemperature(), initObject.getHumidity(), "C", "F", gtMaster.getCommRefNum(), gtMaster.getSiteCode(), gtMaster.getVNumber());
            criteriaList = initiateGtCalToolCriteria(gtCalRecord, gtMaster, initObject.getToolsType(), true, false);
        }
        resp.setGtPreviewCriteria(criteriaList);
        return resp;
    }

    public GtToolFamilyListResponseDTO getToolFamilyList(GtToolFamilyRequestDTO req){
        GtToolFamilyListResponseDTO response = new GtToolFamilyListResponseDTO();

        List<String> buList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());

        List<GtToolFamily> flist = gtToolFamilyDAO.getGtToolFamily(buList, req);

        Set<String> sset = flist.stream().map(s -> s.getToolFamily()).collect(Collectors.toSet());

        List<String> slist = new ArrayList<>(sset);
        Collections.sort(slist);

        response.setToolFamilyList(slist);

        return response;
    }

    public GetToolsForLabelResponseDTO getToolForLabelPrinting(GetToolsForLabelRequestDTO req){
        GetToolsForLabelResponseDTO response = new GetToolsForLabelResponseDTO();
        List<GtMaster> gtMasterList = gtMasterDAO.getGtMasterByToolNumList(req.getToolNums(), req.getBusinessUnit());
        response.setToolList(gtMasterList);
        return response;
    }

    public List<gtToolCriteriaDTO> addMeasurementRows(gtToolCriteriaDTO dto, List<String> buList) throws Exception {
        List<GtCalResultInfoObj> critInfoList = new ArrayList<>();
        long gtsn = dto.getGtsn();
        critInfoList.addAll(gtCommCritDAO.getGtCalResultWithCommonCritInfo(buList, gtsn));
        critInfoList.addAll(gtCalCriteriaSpecificCalibrationDAO.getGtCalResultWithSpecCritInfo(buList, gtsn));

        List<gtToolCriteriaDTO> critList = new LinkedList();
        boolean updated = false;

        if(critInfoList.size() > 0){
            for(GtCalResultInfoObj gtCalResultInfoObj : critInfoList){
                if(dto.getCritSn() != gtCalResultInfoObj.getCritSn() || !dto.getCritCode().equals(gtCalResultInfoObj.getCritCode())) {
                    continue;
                }
                long numRows = 1;
                long sampleSize = ( ( gtCalResultInfoObj.getSampleSize() == 0 ) ? 1 : gtCalResultInfoObj.getSampleSize() );

                GtNumResult numRes;
                gtToolCriteriaDTO newNumDTO;
                String[] excludes = {"gtsn", "businessUnit", "critCode", "critSn", "critType"};
                if ( gtCalResultInfoObj.getPreloadQtyType() != null ) {

                    switch ( gtCalResultInfoObj.getPreloadQtyType() ) {
                        case "M":
                            // Tools do not have quantity so "M" is technically invalid param
                        case "1":
                            numRes = insertMeasurement( gtCalResultInfoObj, gtsn, 0, 1 );
                            newNumDTO = new gtToolCriteriaDTO();
                            copyProperties( dto, newNumDTO, getNullPropertyNames( dto ) );
                            copyProperties( numRes, newNumDTO, excludes);
                            critList.add(newNumDTO);
                            updated = true;
                            break;
                        case "S":
                            numRows = (gtCalResultInfoObj.getNumberRowsPerPiece() == null || gtCalResultInfoObj.getNumberRowsPerPiece() == 0) ? 1 : gtCalResultInfoObj.getNumberRowsPerPiece();
                            int order = 0;
                            for ( int i = 1; i <= sampleSize; i++ ) {
                                for ( int j = 1; j <= numRows; j++ ) {
                                    order++;
                                    numRes = insertMeasurement( gtCalResultInfoObj, gtsn, i, order );
                                    newNumDTO = new gtToolCriteriaDTO();
                                    copyProperties( dto, newNumDTO, getNullPropertyNames( dto ) );
                                    copyProperties( numRes, newNumDTO, excludes);
                                    critList.add(newNumDTO);
                                }
                            }
                            updated = true;
                            break;
                        default:
                            break;
                    }
                } else if ( gtCalResultInfoObj.getCritType().equals( "X" ) ) {
                    numRes = insertMeasurement( gtCalResultInfoObj, gtsn, 0, 1 );
                    newNumDTO = new gtToolCriteriaDTO();
                    copyProperties( dto, newNumDTO, getNullPropertyNames( dto ) );
                    copyProperties( numRes, newNumDTO, excludes);
                    critList.add(newNumDTO);
                    updated = true;
                }
                if(updated) {
                    break;
                }
            }
        }
        return critList;
    }

    public void addMeasurmentRowsCauseItDoesnotExist(long gtsn, List<String> businessUnits) throws Exception{
        List<GtCalResultInfoObj> critInfoList = new ArrayList<>();
        critInfoList.addAll(gtCommCritDAO.getGtCalResultWithCommonCritInfo(businessUnits, gtsn));
        critInfoList.addAll(gtCalCriteriaSpecificCalibrationDAO.getGtCalResultWithSpecCritInfo(businessUnits, gtsn));
        if(critInfoList.size() > 0){
            for(GtCalResultInfoObj gtCalResultInfoObj : critInfoList){
                long numRows = 1;
                long sampleSize = ( ( gtCalResultInfoObj.getSampleSize() == 0 ) ? 1 : gtCalResultInfoObj.getSampleSize() );

//                List<gtToolCriteriaSaveDTO> critList = new ArrayList();
//                gtToolCriteriaDTO dto = new gtToolCriteriaDTO();
//                copyProperties( inputCriteriaDTO, dto, getNullPropertyNames( inputCriteriaDTO ) );
                // Blank Criteria
                if ( gtCalResultInfoObj.getPreloadQtyType() != null ) {
                    switch ( gtCalResultInfoObj.getPreloadQtyType() ) {
                        // Tools do not have quantity so "M" is technically invalid param
                        case "M":
        //                    numRows = sampleSize;
        //                    for ( int i = 1; i <= numRows; i++ ) {
        //                        gtNumResult = appendMeasurement( dto, gtsn, i );
        //                        critList.add( mergeBackGtNumResult( dto, gtNumResult ) );
        //                    }
        //                    break;
                        case "1":
                            insertMeasurement( gtCalResultInfoObj, gtsn, 0, displayNum++ );
                            break;
                        case "S":
                            numRows = (gtCalResultInfoObj.getNumberRowsPerPiece() == null || gtCalResultInfoObj.getNumberRowsPerPiece() == 0) ? 1 : gtCalResultInfoObj.getNumberRowsPerPiece();
                            for ( int i = 1; i <= sampleSize; i++ ) {
                                for ( int j = 1; j <= numRows; j++ ) {
                                    insertMeasurement( gtCalResultInfoObj, gtsn, i, displayNum++ );
                                }
                            }
                            break;
                        default:
                            break;
                    }
                } else if ( gtCalResultInfoObj.getCritType().equals( "X" ) ) {
                    insertMeasurement( gtCalResultInfoObj, gtsn, 0, displayNum++ );
                }
            }
        }
    }

    private GtNumResult insertMeasurement ( GtCalResultInfoObj dto, long gtsn, int piece, long displayNum ) throws Exception {
        GtNumResult gtNumResult = new GtNumResult();
        gtNumResult.setGtsn( gtsn );
        gtNumResult.setCritCode( dto.getCritCode() );
        gtNumResult.setRStatus( "A" );
        gtNumResult.setCritType( dto.getCritType() );
        gtNumResult.setCritSn( dto.getCritSn() );
        gtNumResult.setBusinessUnit( dto.getBusinessUnit() );
        if ( piece > 0 ) {
            gtNumResult.setPiece( String.format( "%03d", piece ) );
        } else {
            gtNumResult.setPiece( "" );
        }
        gtNumResult.setMeasurementType( dto.getMeasurementType() );
        gtNumResult.setDisplayNumber( displayNum );

        gtProcessDAO.saveGtNumResult( gtNumResult );

        return gtNumResult;
    }

     public GetCalRecordResponseDTO getCalRecord(GetCalRecordRequestDTO request) throws SQLException{
        GetCalRecordResponseDTO response = new GetCalRecordResponseDTO();
        if(request != null && request.getGtsn() != null && request.getBusinessUnit() != null) {
            GtCalRecord calRec = gtCalRecordDAO.getGtCalRecord(request.getBusinessUnit(), request.getGtsn());
            response.setGtCalRecord(calRec);
        }
        return response;
    }

    private List<GtCalStdUsed> initGtCalStdUsed(String businessUnit, String toolNumber, boolean isFromInterface) throws SQLException{
        List<String> businessUnits = businessUnitService.getBusinessUnitList(businessUnit);
        String loginId = isFromInterface ? EnumTypes.LOG_MESSAGE.SYSTEM.getValue() : userInfo.getLoginId();
        List<GtStdUsed> gtStdUsedList = gtStdUsedDAO.getGtStdUsed(businessUnits, toolNumber);
        List<GtCalStdUsed> gtCalStdUsedList = new ArrayList<>();
        for(GtStdUsed gtStdUsed: gtStdUsedList){
            GtCalStdUsed gtCalStdUsed = new GtCalStdUsed();
            gtCalStdUsed.setAutoLoad("T");
            gtCalStdUsed.setBusinessUnit(gtStdUsed.getBusinessUnit());
            gtCalStdUsed.setWhoModified(loginId);
            gtCalStdUsed.setDateModified(dateUtils.getCurrentUTCDate());
            gtCalStdUsed.setToolNum(gtStdUsed.getStdToolNum());
            gtCalStdUsed.setGtCalStdUsedPk(0);
//            gtCalStdUsed.setGtsn(gtsn);
            gtCalStdUsed.setAppliesToInspection("F");
            gtCalStdUsed.setDateUsed(null);
            gtCalStdUsedList.add(gtCalStdUsed);
        }
        return gtCalStdUsedList;
    }

//    private void insertGtStdUsedToGtCalStdUsed(long gtsn, String businessUnit, String toolNumber, boolean isFromInterface) throws SQLException{
//         List<String> businessUnits = businessUnitService.getBusinessUnitList(businessUnit);
//         String loginId = isFromInterface ? EnumTypes.LOG_MESSAGE.SYSTEM.getValue() : userInfo.getLoginId();
//         List<GtStdUsed> gtStdUsedList = gtStdUsedDAO.getGtStdUsed(businessUnits, toolNumber);
//         for(GtStdUsed gtStdUsed: gtStdUsedList){
//             GtCalStdUsed gtCalStdUsed = new GtCalStdUsed();
//             gtCalStdUsed.setAutoLoad("T");
//             gtCalStdUsed.setBusinessUnit(gtStdUsed.getBusinessUnit());
//             gtCalStdUsed.setWhoModified(loginId);
//             gtCalStdUsed.setDateModified(dateUtils.getCurrentUTCDate());
//             gtCalStdUsed.setToolNum(gtStdUsed.getStdToolNum());
//             gtCalStdUsed.setGtCalStdUsedPk(0);
//             gtCalStdUsed.setGtsn(gtsn);
//             gtCalStdUsed.setAppliesToInspection("F");
//             gtCalStdUsed.setDateUsed(null);
//             gstCalStdUsedDAO.updateGtCalStdUsedRecord(gtCalStdUsed, true);
//         }
//    }

     public ReportResponseDTO csvTransactionOutCsvGenerate(String fileName, GtTransactionOutCvsDTO req){
        ArrayList<CSVField> header = new ArrayList<>();
        header.add(new CSVField("toolNum", "TOOL_NUMBER"));
        header.add(new CSVField("calDueDate", "CAL_DUE_DATE"));
        List<Map<String, String>> entries = new ArrayList<>();
        if(req.getCvsList()!= null) {
            for(GtTransactionOutCvsListDTO cvs : req.getCvsList()) {
                Map<String, String> entry = new HashMap<>();
                if(cvs.getToolNum()!= null) {
                    entry.put("toolNum", cvs.getToolNum());
                }
                if(cvs.getCalDueDate()!= null) {
                    entry.put("calDueDate", cvs.getCalDueDate());
                }
                entries.add(entry);
            }
        }
        return csvFileGenerateService.generateCSV(fileName, header, entries);
     }

    public GtCriteriaReqToolListResponseDTO getGtCriteriaReqToolList(GtCriteriaReqToolListRequestDTO req){
        GtCriteriaReqToolListResponseDTO response = new GtCriteriaReqToolListResponseDTO();
        List<GtCritRequiredTools> results = gtCalRecordDAO.getGtCriteriaReqToolList(req.getCritSn(), req.getCritRev(), req.getCritCode(), req.getBusinessUnit());
        response.setGtCritRequiredTools(results);
        return response;
    }

    public List<GtTestStationReportResponseDTO> getGtTestStationList(String toolNum, String businessUnit){
        List<GtTestStationReportResponseDTO> responseList = new ArrayList<>();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(businessUnit);
        GtTstStationRequestDTO req = new GtTstStationRequestDTO();
        req.setToolNum(toolNum);
        List<GtTstStation> gtTstStation = gtTstStationDAO.getGtTstStation(businessUnits, req);
        for(GtTstStation gtTstStn : gtTstStation) {
            GtMaster gtMaster = null;
            gtMaster = gtMasterDAO.getGtMaster(gtTstStn.getBusinessUnit(), gtTstStn.getSubToolNum(), null);
            GtTestStationReportResponseDTO response = new GtTestStationReportResponseDTO();
            if(gtMaster == null){
                gtMaster = new GtMaster();
            }
            response.setSubToolNum(gtTstStn.getSubToolNum());
            response.setWhoModified(gtTstStn.getWhoModified());
            response.setLocation(gtMaster.getLocation());
            response.setToolNumDesc(gtMaster.getToolNumDesc());
            response.setGtStatusCode(gtMaster.getGtStatusCode());
            response.setManufacturerSn(gtMaster.getManufacturerSn());
            response.setPartNumber(gtMaster.getPartNumber());
            response.setCalDueDate(gtMaster.getCalDueDate());
            response.setGtype(gtMaster.getGtype());
            response.setStockRoom(gtMaster.getStockRoom());
            response.setLocationCode(gtMaster.getLocationCode());
            response.setCustodian(gtMaster.getCustodian());
            response.setOwningOrganization(gtMaster.getOwningOrganization());
            response.setOwningDepartment(gtMaster.getOwningDepartment());
            response.setOwningContract(gtMaster.getOwningContract());
            response.setLocationCmnts(gtMaster.getLocationCmnts());
            response.setModelNum(gtMaster.getModelNum());
            response.setRangeNum(gtMaster.getRangeNum());
            responseList.add(response);
        }
        return responseList;
    }

    public List<GtStdUsedReportResponseDTO> getGtStdToolsUsedList(String toolNum, String businessUnit) {
        List<GtStdUsedReportResponseDTO> responseList = new ArrayList<>();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(businessUnit);
        List<GtStdUsed> gtStdUseds = gtStdUsedDAO.getGtStdUsed(businessUnits, toolNum);
        for(GtStdUsed gtStdUsedRecord : gtStdUseds) {
            GtMaster gtMaster = null;
            gtMaster = gtMasterDAO.getGtMaster(businessUnit, gtStdUsedRecord.getStdToolNum());
            GtStdUsedReportResponseDTO response = new GtStdUsedReportResponseDTO();
            if(gtMaster == null){
                gtMaster = new GtMaster();
            }

            response.setCalDueDate(gtMaster.getCalDueDate());
            response.setCalIntOrExt(gtMaster.getCalIntOrExt());
            response.setCalStandard(gtMaster.getCalStandard());
            response.setCalStatus(gtMaster.getCalStatus());
            response.setCalUses(gtMaster.getCalUses());
            response.setCategory(gtMaster.getCategory());
            response.setCustodian(gtMaster.getCustodian());
            response.setFixedAssetNumber(gtMaster.getFixedAssetNumber());
            response.setGtStatusCode(gtMaster.getGtStatusCode());
            response.setGtype(gtMaster.getGtype());
            response.setLastCalBy(gtMaster.getLastCalBy());
            response.setLastCalDate(gtMaster.getLastCalDate());
            response.setLocation(gtMaster.getLocation());
            response.setLocationCmnts(gtMaster.getLocationCmnts());
            response.setLocationCode(gtMaster.getLocationCode());
            response.setManufacturerSn(gtMaster.getManufacturerSn());
            response.setModelNum(gtMaster.getModelNum());
            response.setOwningContract(gtMaster.getOwningContract());
            response.setOwningDepartment(gtMaster.getOwningDepartment());
            response.setOwningOrganization(gtMaster.getOwningOrganization());
            response.setPartNumber(gtMaster.getPartNumber());
            response.setRangeNum(gtMaster.getRangeNum());
            response.setRecalcCalStatusDate(gtMaster.getRecalcCalStatusDate());
            response.setSkillLevel(gtMaster.getSkillLevel());
            response.setStdToolNum(gtStdUsedRecord.getStdToolNum());
            response.setStockRoom(gtMaster.getStockRoom());
            response.setToolFamily(gtMaster.getToolFamily());
            response.setToolNumDesc(gtMaster.getToolNumDesc());
            response.setTotalNumUses(gtMaster.getTotalNumUses());
            response.setUseAsTstStation(gtMaster.getUseAsTstStation());
            response.setvNumber(gtMaster.getVNumber());
            response.setWhoModified(gtStdUsedRecord.getWhoModified());

            responseList.add(response);
        }
        return responseList;
    }

    public List<GtMasterReportToolsStatusDTO> getGtMasterToolsStatus(GtMaster gtMaster) {

        List<GtMasterReportToolsStatusDTO> toolStatusList = new ArrayList<>();
        GtMasterReportToolsStatusDTO toolStatus = new GtMasterReportToolsStatusDTO();

        toolStatus.setGtStatusCode(gtMaster.getGtStatusCode());
        toolStatus.setDateRevised(gtMaster.getStatusCodeDate());
        toolStatus.setRevisedBy(gtMaster.getStatusCodeLogin());
        toolStatus.setRecalcCalDueTransOut(gtMaster.getRecalcCalDue());
        toolStatus.setLocationCode(gtMaster.getLocationCode());
        toolStatus.setPriority(gtMaster.getPriority());
        toolStatus.setToolCriticalityCode(gtMaster.getToolCriticalityCode());
        toolStatus.setToolLimitationCode(gtMaster.getToolLimitationCode());
        toolStatus.setRecalcCalStatusDate(gtMaster.getRecalcCalStatusDate());
        toolStatus.setDueDate(gtMaster.getDueDate());

        toolStatusList.add(toolStatus);
        return toolStatusList;
    }

    public void updateGtMasterForCalibrationAgent(StgGtCalRecord stgGtCalRecord, String businessUnit, String logIn, Long gtsn){
        GtMaster gtMaster = gtMasterDAO.getGtMaster(businessUnit, stgGtCalRecord.getToolNum());
        gtMaster.setCalDueDate(stgGtCalRecord.getCalDueDate());
        gtMaster.setEscCalibLoginid(null);
        gtMaster.setCertificateNum(stgGtCalRecord.getCertificateNum());
        gtMaster.setLastCalDate(stgGtCalRecord.getDateModified());
        gtMaster.setLastCalBy(isNull(stgGtCalRecord.getEndLoginid()) ? stgGtCalRecord.getEndLoginid() : EnumTypes.LOG_MESSAGE.SYSTEM.getValue());
        gtMaster.setEscCalibDate(stgGtCalRecord.getNextCalDate());
        gtMaster.setToolNumRev(gtMaster.getToolNumRev() + 1);
        gtMaster.setCalGtsn(gtsn);
        if("T".equals(stgGtCalRecord.getCalComplete())){
            gtMaster.setCalStatus("C");
            gtMaster.setCalUses(0L);
            if(stgGtCalRecord.getNextCalDate() != null){
                gtMaster.setCalDueDate(stgGtCalRecord.getNextCalDate());
            }
        }
        else{
            gtMaster.setCalStatus("S");
        }
        gtMasterDAO.saveOrUpdate(gtMaster);
    }

    public BaseDTO createGtCalSpecCritFromCopyWiz(CopyGtCalCritsRequestDTO request) throws Exception {
        BaseDTO response = new BaseDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        validateGtSpecCritList(request, businessUnits);
        for(GtCalCritValidateDTO crit : request.getCriteriaList()) {
            if("T".equals(crit.getValidCrit())) {
                GtCalCriteria criteria = new GtCalCriteria();
                BeanUtils.copyProperties(crit, criteria);
                criteria.setToolNum(request.getToolNum());
                criteria.setCritSn(0L);
                criteria.setGtCalCriteriaPk(0L);
                criteria.setCritRev(1L);
                criteria.setBusinessUnit(request.getBusinessUnit());
                criteria.setWhoModified(userInfo.getLoginId());
                criteria.setCritDate(dateUtils.getCurrentUTCDate());
                if(criteria.getInstMtsn() != null && criteria.getInstMtsn() > 0) {
                    MemoRequestDTO memoReq = new MemoRequestDTO("GT", "A", criteria.getInstMtsn(), criteria.getBusinessUnit());
                    MemoResponseDTO memoRes = memoService.getMemoText(memoReq, criteria.getBusinessUnit(), false);
                    criteria.setInstMtsn(memoService.saveMemo("GT", criteria.getBusinessUnit(), memoRes.getText(), null));
                }

                Long histMtsn = memoService.copyMemoForHistRecord("GT", criteria.getBusinessUnit(),
                        criteria.getInstMtsn() != null ? criteria.getInstMtsn() : 0);
                gtCalCriteriaSpecificCalibrationDAO.saveOrUpdate(criteria, true, null, histMtsn);
            }
        }

        return  response;
    }
    public ExistingCriteriaResponseDTO getExistingCriteriaList(ExistingCriteriaRequestDTO request) {
        ExistingCriteriaResponseDTO responseDTO = new ExistingCriteriaResponseDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        List<GtCalCriteria> toolCriteriaList = gtCalCriteriaSpecificCalibrationDAO.getSpecificCalibrationList(businessUnits, request.getToolNum());
        responseDTO.setCriteriaList(toolCriteriaList);
        return responseDTO;
    }

    public CopyGtCalCritsRequestDTO validateGtSpecCritList(CopyGtCalCritsRequestDTO request) {
        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        return validateGtSpecCritList(request, businessUnits);
    }

    public boolean isValidAssetNumber(CopyGtCalCritsRequestDTO request){
        FindFormAssetNumberRequestDTO reqAsset = new FindFormAssetNumberRequestDTO();
        reqAsset.setToolNum(request.getToolNum());
        reqAsset.setBusinessUnit(request.getBusinessUnit());
        List<GtMaster> gtMastersList = gtMasterDAO.findAssetNumberList(reqAsset, "A" , new ArrayList<>());
        return gtMastersList.size() > 0;
    }
    public CopyGtCalCritsRequestDTO validateGtSpecCritList(CopyGtCalCritsRequestDTO request, List<String> businessUnits) {
        boolean validAssetNumber = isValidAssetNumber(request);
        if(validAssetNumber) {
            List<GtCalCriteriahst> toolCriteriaList = gtCalCriteriaSpecificCalibrationDAO.getSpecificCalibrationHistList(businessUnits, request.getToolNum());
            request.getCriteriaList().forEach(crit -> {
                if (toolCriteriaList.stream().anyMatch(x -> x.getCritCode().equals(crit.getCritCode()))) {
                    crit.setValidCrit("F");
                    request.setMessage("DUPLICATE_RECORD_ENCOUNTERED_CHANGE_CRIT_CODE");
                } else {
                    crit.setValidCrit("T");
                }
            });
        } else {
            request.setMessage("INVALID_TOOL_NUMBER");
        }
        return request;
    }

    public GtTransSaveResponseDTO saveOrUpdateAssetTransaction(GtTransSaveRequestDTO request) throws Exception {
        // Log the incoming request payload for debugging
        logger.info("saveOrUpdateAssetTransaction called with request: businessUnit={}, inCommentsUpdated={}, outCommentsUpdated={}",
            request.getBusinessUnit(), request.isInCommentsUpdated(), request.isOutCommentsUpdated());

        GtTransSaveResponseDTO response = new GtTransSaveResponseDTO();
        GtTransRecordDTO gtTransRecordDTO = request.getGtTransRecordDTO();

        if(!isNull(gtTransRecordDTO)) {
            // Log the transaction record details
            logger.info("GtTransRecordDTO details: toolNum={}, gtStatusCode={}, custodian={}, location={}, workOrder={}, gtToolUsePk={}, gtCustTransPk={}, gtVendUsePk={}",
                gtTransRecordDTO.getToolNum(), gtTransRecordDTO.getGtStatusCode(), gtTransRecordDTO.getCustodian(),
                gtTransRecordDTO.getLocation(), gtTransRecordDTO.getWorkOrder(), gtTransRecordDTO.getGtToolUsePk(),
                gtTransRecordDTO.getGtCustTransPk(), gtTransRecordDTO.getGtVendUsePk());
            String recordType = gtTransRecordDTO.getGtStatusCode().substring(1);
            List<String> buList = businessUnitService.getChildParentBusinessUnitList(request.getBusinessUnit());

            switch (recordType) {
                case "C":
                    GtCustTrans gtCustTrans = gtCustTransDAO.getCustTransByPk(gtTransRecordDTO.getGtCustTransPk());
                    BeanUtils.copyProperties(gtTransRecordDTO, gtCustTrans);
                    // Fix for Bug 2499502: Manually map location field to issuedToLocation (even if null/empty)
                    gtCustTrans.setIssuedToLocation(gtTransRecordDTO.getLocation());
                    logger.info("Customer Transaction (C): Setting location to '{}'", gtTransRecordDTO.getLocation());
                    FindFormCustomerRequestDTO customerRequestDTO = new FindFormCustomerRequestDTO();
                    customerRequestDTO.setCustomerName(gtTransRecordDTO.getCustomerName());
                    List<FindFormCustomerResponseDTO> customers = customerDAO.getCustomerList(customerRequestDTO, buList);
                    if (isNull(customers) || customers.isEmpty()) {
                        response.setMessage("INVALID_CUSTOMER");
                        return response;
                    }
                    gtCustTrans.setCustomerNumber(customers.get(0).getCustomer());
                    if (request.isInCommentsUpdated()) {
                        long mtsn = memoService.saveMemo("GT", request.getBusinessUnit(), request.getInComments(), gtTransRecordDTO.getInMtsn());
                        gtCustTrans.setCustUseInMtsn(mtsn);
                        gtTransRecordDTO.setInMtsn(mtsn);
                    }
                    if (request.isOutCommentsUpdated()) {
                        long mtsn = memoService.saveMemo("GT", request.getBusinessUnit(), request.getOutComments(), gtTransRecordDTO.getOutMtsn());
                        gtCustTrans.setCustUseOutMtsn(mtsn);
                        gtTransRecordDTO.setOutMtsn(mtsn);
                    }
                    gtCustTransDAO.saveOrUpdateOutTransactions(gtCustTrans, false);
                    logger.info("Customer Transaction saved successfully");
                    break;
                case "E":
                    GtToolUse gtToolUse = gtToolUseDAO.getGtToolUse(gtTransRecordDTO.getGtToolUsePk());
                    String validateionErrorMessage = validateAssetRecordChanges(gtTransRecordDTO);
                    if (!isNullorEmpty(validateionErrorMessage)) {
                        response.setMessage(validateionErrorMessage);
                        return response;
                    }
                    BeanUtils.copyProperties(gtTransRecordDTO, gtToolUse);
                    // Fix for Bug 2499502: Manually map location field to issuedToLocation (even if null/empty)
                    gtToolUse.setIssuedToLocation(gtTransRecordDTO.getLocation());
                    logger.info("Employee Transaction (E): Setting location to '{}'", gtTransRecordDTO.getLocation());
                    if (request.isInCommentsUpdated()) {
                        long mtsn = memoService.saveMemo("GT", request.getBusinessUnit(), request.getInComments(), gtTransRecordDTO.getInMtsn());
                        gtToolUse.setToolUseInMtsn(mtsn);
                        gtTransRecordDTO.setInMtsn(mtsn);
                    }
                    if (request.isOutCommentsUpdated()) {
                        long mtsn = memoService.saveMemo("GT", request.getBusinessUnit(), request.getOutComments(), gtTransRecordDTO.getOutMtsn());
                        gtToolUse.setToolUseOutMtsn(mtsn);
                        gtTransRecordDTO.setOutMtsn(mtsn);
                    }
                    gtToolUseDAO.saveOrUpdateInTransactions(gtToolUse, false);
                    logger.info("Employee Transaction saved successfully");
                    break;
                case "S":
                    GtVendUse gtVendUse = gtVendUseDAO.getVendUseByPk(gtTransRecordDTO.getGtVendUsePk());
                    BeanUtils.copyProperties(gtTransRecordDTO, gtVendUse);
                    // Note: GtVendUse does not have issuedToLocation field - location is not applicable for supplier transactions
                    logger.info("Supplier Transaction (S): Processing vendor use record");
                    if (request.isInCommentsUpdated()) {
                        long mtsn = memoService.saveMemo("GT", request.getBusinessUnit(), request.getInComments(), gtTransRecordDTO.getInMtsn());
                        gtVendUse.setVendUseMtsn(mtsn);
                        gtTransRecordDTO.setInMtsn(mtsn);
                    }
                    if (request.isOutCommentsUpdated()) {
                        long mtsn = memoService.saveMemo("GT", request.getBusinessUnit(), request.getOutComments(), gtTransRecordDTO.getOutMtsn());
                        gtVendUse.setVendUseOutMtsn(mtsn);
                        gtTransRecordDTO.setOutMtsn(mtsn);
                    }
                    gtVendUseDAO.saveOrUpdateVendUse(gtVendUse, false);
                    logger.info("Supplier Transaction saved successfully");
                    break;
                default:
                    break;
            }

            // Update GT_MASTER with custodian and location fields to ensure persistence
            updateGtMasterFromTransaction(gtTransRecordDTO);
        }
        response.setGtTransRecord(gtTransRecordDTO);
        logger.info("saveOrUpdateAssetTransaction completed successfully. Response message: {}", response.getMessage());
        return response;
    }

    private void updateGtMasterFromTransaction(GtTransRecordDTO gtTransRecordDTO) {
        // Retrieve the GT_MASTER record
        GtMaster gtMaster = gtMasterDAO.getGtMaster(gtTransRecordDTO.getBusinessUnit(), gtTransRecordDTO.getToolNum());
        if (gtMaster != null) {
            boolean needsUpdate = false;

            // Update custodian - normalize empty string to null, then compare
            String newCustodian = isNullorEmpty(gtTransRecordDTO.getCustodian()) ? null : gtTransRecordDTO.getCustodian();
            String currentCustodian = isNullorEmpty(gtMaster.getCustodian()) ? null : gtMaster.getCustodian();
            if (!Objects.equals(newCustodian, currentCustodian)) {
                gtMaster.setCustodian(newCustodian);
                needsUpdate = true;
            }

            // Update location code - normalize empty string to null, then compare
            String newLocation = isNullorEmpty(gtTransRecordDTO.getLocation()) ? null : gtTransRecordDTO.getLocation();
            String currentLocation = isNullorEmpty(gtMaster.getLocationCode()) ? null : gtMaster.getLocationCode();
            if (!Objects.equals(newLocation, currentLocation)) {
                gtMaster.setLocationCode(newLocation);
                needsUpdate = true;
            }

            // Save the GT_MASTER record if any fields were updated
            if (needsUpdate) {
                gtMaster.setDateModified(dateUtils.getCurrentUTCDate());
                gtMaster.setWhoModified(userInfo.getLoginId());
                gtMaster.setToolNumRev(gtMaster.getToolNumRev() + 1);
                gtMasterDAO.saveOrUpdateGtMaster(gtMaster, false);
            }
        }
    }

    /**
     * Fix for Bug 2499502: Update custodian field in GT_MASTER table
     * The custodian field is stored in GT_MASTER, not in transaction tables
     * This method updates custodian even when it's null/empty to allow clearing the field
     */
    private void updateGtMasterCustodian(String toolNum, String businessUnit, String custodian) {
        logger.info("Attempting to update GT_MASTER custodian: toolNum={}, businessUnit={}, custodian='{}'",
            toolNum, businessUnit, custodian);
        if (!isNullorEmpty(toolNum)) {
            GtMaster gtMaster = gtMasterDAO.getGtMaster(businessUnit, toolNum);
            if (gtMaster != null) {
                String oldCustodian = gtMaster.getCustodian();
                // Set custodian even if null/empty to allow clearing the field
                gtMaster.setCustodian(custodian);
                gtMasterDAO.saveOrUpdate(gtMaster);
                logger.info("GT_MASTER custodian updated successfully: oldValue='{}', newValue='{}'",
                    oldCustodian, custodian);
            } else {
                logger.warn("GT_MASTER not found for toolNum={}, businessUnit={}", toolNum, businessUnit);
            }
        } else {
            logger.warn("Cannot update custodian: toolNum is null or empty");
        }
    }

    private String validateAssetRecordChanges(GtTransRecordDTO gtTransRecordDTO) {
        ResultAndMessage woValidate = validationService.validateWorkOrder(gtTransRecordDTO.getWorkOrder(), gtTransRecordDTO.getBusinessUnit(),
                ValidationType.NullAllow);
        if (!woValidate.isIsSuccessful()) {
            return "INVALID_WO";
        }

        ResultAndMessage projectValidate = validationService.validateProject(gtTransRecordDTO.getProject(), gtTransRecordDTO.getBusinessUnit(),
                ValidationType.NullAllow, null, null);
        if (!projectValidate.isIsSuccessful()) {
            return "INVALID_PROJECT";
        }

        ResultAndMessage factoryValidate = validationService.validateFactory(gtTransRecordDTO.getFactoryCode(), gtTransRecordDTO.getBusinessUnit(),
                ValidationType.NullAllow, EnumTypes.MODULE_NAME.GT);
        if (!factoryValidate.isIsSuccessful()) {
            return "ENTER_VALID_FACTORY_CODE";
        }

        ResultAndMessage workCenterValidate = validationService.validateWorkCenter(gtTransRecordDTO.getWorkCenter(), gtTransRecordDTO.getBusinessUnit(),
                ValidationType.NullAllow);
        if (!workCenterValidate.isIsSuccessful()) {
            return "ENTER_VALID_WORK_CENTER";
        }

        ResultAndMessage locationValidate = validationService.validateLocation(gtTransRecordDTO.getLocation(), gtTransRecordDTO.getBusinessUnit(),
                ValidationType.NullAllow, EnumTypes.MODULE_NAME.GT, null, null);
        if (!locationValidate.isIsSuccessful()) {
            return "ENTER_VALID_LOCATION_CODE";
        }
        return null;
    }

    public GtMasterResponseDTO validateGtMaster(GtMasterRequestDTO req) throws Exception {
        GtMasterResponseDTO response = new GtMasterResponseDTO();
        List<String> buList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        GtType gtType = gtTypeDao.getGtType(req.getGtype(), req.getBusinessUnit(), buList);

        if(!req.getToolNum().equals(getDefaultToolNumber(gtType))) {
            GtMaster gtMaster = gtMasterDAO.getGtMaster(req.getBusinessUnit(), req.getToolNum());

            if(gtMaster != null && req.isIsNew()) {
                response.setMessage("DUPLICATE_GTMASTER");
                return response;
            }
        }

        String resp = validateGtMasterData(req, gtType, req.isUserAcceptedAllWarnings());
        if (!("".equals(resp))) {
            response.setMessage(resp);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    private String getDefaultToolNumber(GtType gtType) {
        String toolNum = "";
        if(gtType.getAutoSequenceToolnumbers().equals("T")) {
            if(!isNullorEmpty(gtType.getToolNumPrefix())) {
                toolNum = gtType.getToolNumPrefix() + "-";
            }

            toolNum += "NEW";
        }

        return toolNum;
    }

    public ReportResponseDTO generateGtCalCsv(String fileName, GtCalCSVGenerateRequestDTO req){
        ArrayList<CSVField> header = new ArrayList<>();
        header.add(new CSVField("toolNum", "TOOL_NUMBER"));
        header.add(new CSVField("toolDesc", "TOOL_DESC"));
        header.add(new CSVField("partNumber", "PART_NUMBER"));
        header.add(new CSVField("calCompleteDate", "CAL_COMPLETE_DATE"));
        header.add(new CSVField("calDueDate", "CAL_DUE_DATE"));
        header.add(new CSVField("passFail", "PASS_FAIL"));
        header.add(new CSVField("certNumber", "CERT_NUMBER"));

        List<Map<String, String>> entries = new ArrayList<>();
        Map<String, String> entry = new HashMap<>();
        if(req.getToolNum() != null) {
            entry.put("toolNum", req.getToolNum());
        }
        if(req.getToolDesc() != null) {
            entry.put("toolDesc", req.getToolDesc());
        }
        if(req.getPartNumber() != null) {
            entry.put("partNumber", req.getPartNumber());
        }
        if(req.getCalCompleteDate() != null) {
            entry.put("calCompleteDate", DateFormatUtils.format(req.getCalCompleteDate(), "MM/dd/yyyy"));
        }
        if(req.getCalDueDate() != null) {
            entry.put("calDueDate", DateFormatUtils.format(req.getCalDueDate(), "MM/dd/yyyy"));
        }
        if(req.getPassFail() != null) {
            entry.put("passFail", req.getPassFail());
        }
        if(req.getCertNumber() != null) {
            entry.put("certNumber", req.getCertNumber());
        }
        entries.add(entry);
        return csvFileGenerateService.generateCSV(fileName, header, entries);
    }

    public GtTypeExt getDefaultGtTypeExt(GtType gtType) {
        GtTypeExt ext = new GtTypeExt();
        ext.setGtype(gtType.getGtype());
        ext.setTypeRev(gtType.getTypeRev());
        ext.setBusinessUnit(gtType.getBusinessUnit());
        ext.setGtTypePk(gtType.getGtTypePk());
        ext.setGtType(gtType);
        return ext;
    }

    public GtConsumablesListResponseDTO getConsumableItemList(GtConsumablesListRequestDTO request) {
        GtConsumablesListResponseDTO response = new GtConsumablesListResponseDTO();
        List<String> businessUnitList = businessUnitService.getChildParentBusinessUnitList(request.getBusinessUnit());
        response.setConsumableItemList(gtConsumablesDAO.getConsumableItemList(
                request.getItemNumber(),
                request.getItemDesc(),
                request.getCategory(),
                request.getManufacturer(),
                request.getCost(),
                request.getrStatus(),
                businessUnitList
        ));
        return response;
    }

    public GtConsumablesSaveUpdateResponseDTO saveOrUpdateConsumableItem(GtConsumablesSaveUpdateRequestDTO request) {
        GtConsumablesSaveUpdateResponseDTO response = new GtConsumablesSaveUpdateResponseDTO();
        List<String> businessUnitList = businessUnitService.getChildParentBusinessUnitList(request.getBusinessUnit());
        GtConsumables consumableItem = request.getConsumableItem();
        GtConsumables previousRecord = gtConsumablesDAO.getConsumableItemByItemNumber(consumableItem.getItemNumber(), businessUnitList);
        if (consumableItem.getGtConsumablesPk() == 0 && !isNull(previousRecord)) {
            response.setMessage("DUPLICATE_CONSUMABLE_ITEM_EXISTS");
            return response;
        }
        consumableItem.setWhoModified(userInfo.getLoginId());
        consumableItem.setBusinessUnit(userInfo.getBusinessUnit());
        consumableItem.setDateModified(dateUtils.getCurrentUTCDate());
        if (isNullorEmpty(consumableItem.getRStatus())) {
            consumableItem.setRStatus("A");
        }
        if (request.isCommentsUpdated()) {
            consumableItem.setCommentsMtsn(memoService.saveMemo("GT", consumableItem.getBusinessUnit(), request.getComments(), consumableItem.getCommentsMtsn()));
        }
        gtConsumablesDAO.saveOrUpdate(consumableItem);
        if (!isNull(previousRecord) && previousRecord.getCost() != consumableItem.getCost()) {
            GtInventory consumableInv = gtInventoryDAO.getConsumableInventoryByItemNumber(consumableItem.getItemNumber(), businessUnitList);
            if (!isNull(consumableInv)) {
                BigDecimal cost = !isNull(consumableItem.getCost()) ? consumableItem.getCost() : BigDecimal.valueOf(0);
                BigDecimal qtyOnHand = !isNull(consumableInv.getQtyOnHand()) ? BigDecimal.valueOf(consumableInv.getQtyOnHand()) : BigDecimal.valueOf(0);
                consumableInv.setExtendedCost(cost.multiply(qtyOnHand));
                gtInventoryDAO.saveOrUpdate(consumableInv);
            }
        }
        response.setConsumableItem(consumableItem);
        return response;
    }

    public GtInventoryListResponseDTO getConsumableInventoryList(GtInventoryListRequestDTO request) {
        GtInventoryListResponseDTO response = new GtInventoryListResponseDTO();
        List<String> businessUnitList = businessUnitService.getChildParentBusinessUnitList(request.getBusinessUnit());
        List<GtInventory> consumableInventoryList = gtInventoryDAO.getConsumableInventoryList(
                request.getItemNumber(),
                request.getLocation(),
                request.getReorder(),
                request.getQtyOnHand(),
                request.getLastActivity(),
                request.getReorderQty(),
                request.getUnitOfMeasure(),
                request.getCost(),
                request.getExtendedCost(),
                request.getrStatus(),
                request.isQtyOnHandGreaterThanZero(),
                businessUnitList
        );
        List<String> itemNumList = consumableInventoryList.stream().map(GtInventory::getItemNumber).collect(Collectors.toList());
        if (!ListUtils.isListNullOrEmpty(itemNumList)) {
            List<GtConsumables> consumableItemList = gtConsumablesDAO.getConsumableItemByItemNumberList(itemNumList, businessUnitList);
            for (GtInventory consumableInv : consumableInventoryList) {
                GtConsumables consumableItem = consumableItemList.stream().
                        filter(x -> x.getItemNumber().equals(consumableInv.getItemNumber())).
                        findFirst().orElse(null);
                if (!isNull(consumableItem)) {
                    consumableInv.setItemDesc(consumableItem.getItemDesc());
                }
            }
        }
        response.setConsumableInventoryList(consumableInventoryList);
        return response;
    }

    public GtInventorySaveUpdateResponseDTO saveOrUpdateConsumableInventory(GtInventorySaveUpdateRequestDTO request) {
        GtInventorySaveUpdateResponseDTO response = new GtInventorySaveUpdateResponseDTO();
        GtInventory consumableInventory = request.getConsumableInventory();
        GtConsumables consumableItem = gtConsumablesDAO.getConsumableItemByItemNumber(
                consumableInventory.getItemNumber(),
                Arrays.asList(request.getBusinessUnit())
        );
        if (isNull(consumableItem)) {
            response.setMessage("PLEASE_ENTER_CONSUMABLE_ITEM_NUM");
            return response;
        }
        if (consumableInventory.getGtInventoryPk() == 0) {
            List<String> businessUnitList = businessUnitService.getChildParentBusinessUnitList(request.getBusinessUnit());
            GtInventory previousRecord = gtInventoryDAO.getConsumableInventoryByItemNumber(consumableInventory.getItemNumber(), businessUnitList);
            if (!isNull(previousRecord)) {
                response.setMessage("DUPLICATE_CONSUMABLE_INV_EXISTS");
                return response;
            }
        }
        consumableInventory.setWhoModified(userInfo.getLoginId());
        consumableInventory.setBusinessUnit(userInfo.getBusinessUnit());
        consumableInventory.setDateModified(dateUtils.getCurrentUTCDate());
        if (isNullorEmpty(consumableInventory.getRStatus())) {
            consumableInventory.setRStatus("A");
        }
        if (request.isCommentsUpdated()) {
            consumableInventory.setCommentsMtsn(memoService.saveMemo("GT", consumableInventory.getBusinessUnit(), request.getComments(), consumableInventory.getCommentsMtsn()));
        }
        gtInventoryDAO.saveOrUpdate(consumableInventory);
        response.setConsumableInventory(consumableInventory);
        return response;
    }

    public GtInventoryTransListResponseDTO getViewConsumableTransactionsList(GtInventoryTransListRequestDTO request) {
        GtInventoryTransListResponseDTO response = new GtInventoryTransListResponseDTO();
        List<String> businessUnitList = businessUnitService.getChildParentBusinessUnitList(request.getBusinessUnit());
        List<GtInventoryTrans> viewConsumableTransactionsList = gtInventoryDAO.getViewConsumableTransactionsList(
                request.getItemNumber(),
                request.getTransDate(),
                request.getTransQty(),
                request.getUnitOfMeasure(),
                request.getTransBy(),
                request.getWorkOrder(),
                request.getCost(),
                request.getExtendedCost(),
                request.getTransStatus(),
                businessUnitList
        );
        response.setViewConsumableTransactionsList(viewConsumableTransactionsList);
        return response;
    }

    public ConsumableTransactionResponseDTO checkOutConsumableTransaction(ConsumableTransactionRequestDTO request) {
        ConsumableTransactionResponseDTO response = new ConsumableTransactionResponseDTO();
        List<String> businessUnitList = businessUnitService.getChildParentBusinessUnitList(request.getBusinessUnit());
        GtType gtType = gtTypeDao.getGtType(request.getGtType(), request.getBusinessUnit(), businessUnitList);
        Map<String, String> fails = validateConsumableTransactionOut(gtType, businessUnitList, request);
        if (fails.isEmpty() || request.isContinueCheckOut()) {
            List<GtInventory> consumableInventoryList = gtInventoryDAO.getConsumableInventoryListByItemNumbers(
                    request.getGtInventoryTransList().stream().map(GtInventoryTrans::getItemNumber).collect(Collectors.toList()),
                    businessUnitList
            );
            Transaction tx = null;
            Session session = sessionFactory.openSession();
            try {
                tx = session.beginTransaction();
                tx.setTimeout(5000);
                for (GtInventoryTrans inventoryTrans : request.getGtInventoryTransList()) {
                    GtConsumableUse consumableUse = new GtConsumableUse();
                    populateDataInConsumableUse(consumableUse, inventoryTrans, "O", request);
                    session.saveOrUpdate(consumableUse);

                    copyProperties(request, inventoryTrans);
                    inventoryTrans.setTransStatus("O");
                    inventoryTrans.setTransBy(request.getLoginId());
                    inventoryTrans.setTransDate(dateUtils.getCurrentUTCDate());
                    inventoryTrans.setCommentsMtsn(consumableUse.getConsumeMtsn());
                    session.saveOrUpdate(inventoryTrans);

                    GtInventory consumableInventory = consumableInventoryList.stream().
                            filter(x -> x.getItemNumber().equals(inventoryTrans.getItemNumber())).
                            findFirst().
                            orElse(null);
                    if (consumableInventory != null) {
                        if(consumableInventory.getQtyOnHand() != null) {
                            consumableInventory.setQtyOnHand(consumableInventory.getQtyOnHand() - inventoryTrans.getTransQty());
                        }
                        consumableInventory.setLastActivity(dateUtils.getCurrentUTCDate());
                        consumableInventory.setWhoModified(userInfo.getLoginId());
                        consumableInventory.setDateModified(dateUtils.getCurrentUTCDate());
                        session.saveOrUpdate(consumableInventory);
                    }
                }
                tx.commit();
            } catch (Throwable e) {
                if (tx != null) {
                    tx.rollback();
                }
                logger.error(e.getMessage());
                throw (e);
            } finally {
                if (session != null) {
                    session.close();
                }
            }
        }
        if (!fails.isEmpty() && !request.isContinueCheckOut()) {
            response.setFails(fails);
        }
        return response;
    }

    private Map<String, String> validateConsumableTransactionOut(GtType gtType, List<String> businessUnitList, ConsumableTransactionRequestDTO request) {
        Map<String, String> fails = new HashMap();
        List<String> warningAccepted = request.getWarningAccepted();
        if (!warningAccepted.contains("location")) {
            ValidationType validation = ValidationType.fromString(gtType.getIssuedToValidate());
            ResultAndMessage resultPair = validationService.validateLocation(request.getLocation(), request.getBusinessUnit(), validation, EnumTypes.MODULE_NAME.GT, "F", "");
            if (addThisFailure(resultPair, validation, false)) {
                fails.put("location", validation.getText());
            }
        }
        if (!warningAccepted.contains("workOrder")) {
            ValidationType validation = ValidationType.fromString(gtType.getWoValidate());
            ResultAndMessage resultPair = validationService.validateWorkOrder(request.getWorkOrder(), request.getBusinessUnit(), validation);
            if (addThisFailure(resultPair, validation, false)) {
                fails.put("workOrder", validation.getText());
            }
        }
        if (!warningAccepted.contains("project")) {
            ValidationType validation = ValidationType.fromString(gtType.getProjectValidate());
            ResultAndMessage resultPair = validationService.validateProject(request.getProject(), request.getBusinessUnit(), validation, "F", "");
            if (addThisFailure(resultPair, validation, false)) {
                fails.put("project", validation.getText());
            }
        }
        if (warningAccepted.contains("contract") == false) {
            ValidationType validation = ValidationType.fromString(gtType.getContractValidate());
            ResultAndMessage resultPair = validationService.validateContract(request.getContract(), request.getBusinessUnit(), businessUnitList, validation);
            if (addThisFailure(resultPair, validation, false)) {
                fails.put("contract", validation.getText());
            }
        }
        return fails;
    }

    public ConsumableTransactionResponseDTO checkInConsumableTransaction(ConsumableTransactionRequestDTO request) {
        ConsumableTransactionResponseDTO response = new ConsumableTransactionResponseDTO();
        List<String> businessUnitList = businessUnitService.getChildParentBusinessUnitList(request.getBusinessUnit());
        List<GtInventory> consumableInventoryList = gtInventoryDAO.getConsumableInventoryListByItemNumbers(
                request.getGtInventoryTransList().stream().map(GtInventoryTrans::getItemNumber).collect(Collectors.toList()),
                businessUnitList
        );
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(5000);
            for (GtInventoryTrans inventoryTrans : request.getGtInventoryTransList()) {
                GtConsumableUse consumableUse = new GtConsumableUse();
                populateDataInConsumableUse(consumableUse, inventoryTrans, "I", request);
                session.saveOrUpdate(consumableUse);

                copyProperties(request, inventoryTrans);
                inventoryTrans.setTransStatus("I");
                inventoryTrans.setTransBy(request.getLoginId());
                inventoryTrans.setTransDate(dateUtils.getCurrentUTCDate());
                inventoryTrans.setCommentsMtsn(consumableUse.getConsumeMtsn());
                session.saveOrUpdate(inventoryTrans);

                GtInventory consumableInventory = consumableInventoryList.stream().
                        filter(x -> x.getItemNumber().equals(inventoryTrans.getItemNumber())).
                        findFirst().
                        orElse(null);
                if (consumableInventory != null) {

                    consumableInventory.setQtyOnHand(consumableInventory.getQtyOnHand() != null ? consumableInventory.getQtyOnHand() + inventoryTrans.getTransQty() : inventoryTrans.getTransQty());
                    consumableInventory.setLastActivity(dateUtils.getCurrentUTCDate());
                    consumableInventory.setWhoModified(userInfo.getLoginId());
                    consumableInventory.setDateModified(dateUtils.getCurrentUTCDate());
                    session.saveOrUpdate(consumableInventory);
                }
            }
            tx.commit();
        } catch (Throwable e) {
            if (tx != null) {
                tx.rollback();
            }
            logger.error(e.getMessage());
            throw (e);
        } finally {
            if (session != null) {
                session.close();
            }
        }
        return response;
    }

    private void populateDataInConsumableUse(GtConsumableUse consumableUse, GtInventoryTrans inventoryTrans, String status, ConsumableTransactionRequestDTO request) {
        copyProperties(inventoryTrans, consumableUse);
        copyProperties(request, consumableUse);
        consumableUse.setConsumableStatus(status);
        if ("O".equals(status)) {
            consumableUse.setOutQty(inventoryTrans.getTransQty());
            consumableUse.setOutEmployee(request.getLoginId());
            consumableUse.setOutDate(dateUtils.getCurrentUTCDate());
        } else {
            consumableUse.setInQty(inventoryTrans.getTransQty());
            consumableUse.setInEmployee(request.getLoginId());
            consumableUse.setInDate(dateUtils.getCurrentUTCDate());
        }
        if (!isNullorEmpty(request.getComments())) {
            consumableUse.setConsumeMtsn(memoService.saveMemo("GT", request.getBusinessUnit(), request.getComments(), 0L));
        }
        ZNextId nextId = gtInventoryDAO.getNext("GT_CONSUMABLE_USE", request.getBusinessUnit(), "CONS_USE_SN");
        consumableUse.setConsUseSn(nextId.getNextId());
    }

    public GtStatus getAssetStatus(String gtStatusCode,String rStatus, List<String> businessUnitList) {
        List<BaseDAO.QueryCondition> conditions = new ArrayList<>();
        conditions.add(new BaseDAO.QueryCondition(BaseDAO.ConditionType.EQ, "gtStatusCode", gtStatusCode));

        GtStatus gtStatus = new GtStatus();
        List<GtStatus> assetStatusList = gtStatusDAO.getAssetStatusList(businessUnitList, rStatus, conditions);

        if (!isNull(assetStatusList) && !assetStatusList.isEmpty()) {
            gtStatus = assetStatusList.get(0);
            if (assetStatusList.size() > 1) {
                for (GtStatus status : assetStatusList) {
                    if (!isNullorEmpty(userInfo.getMasterBusinessUnit()) && userInfo.getMasterBusinessUnit().equals(status.getBusinessUnit())) {
                        gtStatus = status;
                        break;
                    }
                }
            }
        }

        return gtStatus;
    }

    GtType getGtType(String gtype, List<String> businessUnitList) {
        GtType gtType = new GtType();
        List<GtType> gtTypeList = toolDAO.getGtTypeList(gtype, businessUnitList);

        if (!isNull(gtTypeList) && !gtTypeList.isEmpty()) {
            gtType = gtTypeList.get(0);
            if (gtTypeList.size() > 1) {
                for (GtType type : gtTypeList) {
                    if (!isNullorEmpty(userInfo.getMasterBusinessUnit()) && userInfo.getMasterBusinessUnit().equals(type.getBusinessUnit())) {
                        gtType = type;
                        break;
                    }
                }
            }
        }

        return gtType;
    }
    BigDecimal calculateCalibrationCost(BigDecimal extraCalibrationCost, BigDecimal gtMasterCalibrationCost) {
        if (gtMasterCalibrationCost == null) {
            return extraCalibrationCost;
        }
        BigDecimal calibrationCost = gtMasterCalibrationCost.add(extraCalibrationCost);
        if (calibrationCost.compareTo(BigDecimal.valueOf(99999999999.9999)) == 1 ) {
            return gtMasterCalibrationCost;
        } else {
            return calibrationCost;
        }
    }

    private void insertRecordOnDmWhere(GtMaster gtMaster, String critCode, long currAttGrp,
                                       long gtsn, String attachBarName) throws SQLException {
        if(isNull(gtMaster)) {
            return;
        }

        DmWhereUsedRequestDTO dmWhereUsedRequestDTO = new DmWhereUsedRequestDTO();
        List<DmWhereUsedDTO> dmWhereUsedDTOList = new ArrayList<>();
        DmWhereUsedDTO dmWhereUsedDTO = new DmWhereUsedDTO();
        dmWhereUsedDTO.setModuleType("GT");
        dmWhereUsedDTO.setBusinessUnit(gtMaster.getBusinessUnit());
        dmWhereUsedDTO.setAttachmentGrp(currAttGrp);
        dmWhereUsedDTO.setPrevAttachGrp(0L);
        dmWhereUsedDTO.setAttachBarName(attachBarName);
        dmWhereUsedDTO.setSeqSuppNum(String.valueOf(gtsn));
        dmWhereUsedDTO.setPartAssetNum(gtMaster.getToolNum());
        dmWhereUsedDTO.setCritTaskSerial(critCode);
        dmWhereUsedDTOList.add(dmWhereUsedDTO);
        dmWhereUsedRequestDTO.setDmWhereUsedDTOList(dmWhereUsedDTOList);
        dmDocumentService.updateDmWhereUsedList(dmWhereUsedRequestDTO);
    }


    /**
     * Updates a GT Calibration Record with nonconformance information.
     * This is called when an NC is created from GT to ensure the GT record
     * is updated regardless of how the user navigates back.
     *
     * @param gtsn The GT serial number to update
     * @param ncsn The NC sequence number
     * @param businessUnit The business unit
     * @return true if update was successful, false otherwise
     */
    public boolean updateGtCalibrationWithNcInfo(Long gtsn, Long ncsn, String businessUnit) {
        if (gtsn == null || gtsn <= 0) {
            logger.error("Invalid GTSN provided for GT Calibration update");
            return false;
        }

        try {
            GtCalRecord calRecord = gtCalRecordDAO.getGtCalRecord(businessUnit, gtsn);
            if (calRecord != null) {
                calRecord.setNcsn(ncsn);
                gtCalRecordDAO.saveOrUpdate(calRecord);
                return true;
            } else {
                logger.error("GT Calibration record not found for GTSN: " + gtsn);
                return false;
            }
        } catch (Exception e) {
            logger.error("Error updating GT Calibration record with NC info", e);
            return false;
        }
    }

    /**
     * Build unified query with post-processing criteria
     */
    private String buildUnifiedQueryWithPostProcessingCriteria(String executedSql, List<QuerySpecificDTO> specialRequests, QueryOptionsDTO qOptions) {
        StringBuilder executedPostSqlBuilder = new StringBuilder();
        executedPostSqlBuilder.append(executedSql);

        // Generate criteria for post-processing fields using existing queryService logic with UNION aliases
        int specIdx = -1;
        boolean firstPostProcessingCriteria = true;
        Date today = DateUtils.truncate(dateUtils.getCurrentUTCDate(), java.util.Calendar.DAY_OF_MONTH);

        boolean hasAnyCriteria = false;
        for (QuerySpecificDTO queryOption : specialRequests) {
            try {
                PostProcessQuerySpecificDTO postProcessRequest = identifyQueryField(queryOption);
                specIdx++; // Increment for ALL criteria (pre-processing and post-processing)
                if (!isNull(postProcessRequest.getFieldName())) {
                    String generatedCriteria = generateCriteriaForUnifiedQuery(queryOption, qOptions, specIdx, today, firstPostProcessingCriteria);
                    if (!isNull(generatedCriteria)) {
                        if (!hasAnyCriteria) {
                            executedPostSqlBuilder.append(" AND (");
                            hasAnyCriteria = true;
                        }
                        executedPostSqlBuilder.append(generatedCriteria);
                        executedPostSqlBuilder.append("\n");
                        firstPostProcessingCriteria = false;
                    }
                }
            } catch (Throwable e) {
                // Catch exception
            }
        }

        if (hasAnyCriteria) {
            executedPostSqlBuilder.append(")");
        }

        return executedPostSqlBuilder.toString();
    }

    /**
     * Generate criteria for unified query using existing queryService logic with UNION aliases
     */
    private String generateCriteriaForUnifiedQuery(QuerySpecificDTO curr, QueryOptionsDTO qOptions, int specIdx, Date today, boolean isFirstPostProcessingCriteria) throws Throwable {
        StringBuilder sql = new StringBuilder(256);

        PostProcessingFieldMapping mapping = PostProcessingFieldMapping.fromFieldIdentifier(curr.getName());
        if (mapping == null) {
            return null;
        }

        if (!isFirstPostProcessingCriteria) {
            if (!curr.isFirst()) {
                sql.append(curr.getRelation());
                sql.append(" ");
            }
            sql.append("(");
            curr = handleRelationKeyBasedOnSqlString(curr, sql, " (");
        } else {
            sql.append("(");
            curr.setRelation("");
        }

        sql.append(queryService.processSpecific(mapping.getUnionAlias(), qOptions, curr, "SF" + Integer.toString(specIdx), "GT_AT", today));
        sql.append(")");

        return sql.toString();
    }
}
