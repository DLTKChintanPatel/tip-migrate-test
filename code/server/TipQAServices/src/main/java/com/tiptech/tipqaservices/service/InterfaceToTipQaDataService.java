// LINT_TAG 46BA0D37B369810F84A6924C213A93D0D6ECBFBC739DEA315C4C6D8454E88516
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.tiptech.tipqadatamodel.dao.*;
import com.tiptech.tipqadatamodel.domain.AcIdAssociation;
import com.tiptech.tipqadatamodel.domain.AcIdSecgrpRel;
import com.tiptech.tipqadatamodel.domain.AcIds;
import com.tiptech.tipqadatamodel.domain.AcIdsAudit;
import com.tiptech.tipqadatamodel.domain.AcIdsBum;
import com.tiptech.tipqadatamodel.domain.AcIdsBumAudit;
import com.tiptech.tipqadatamodel.domain.AcSecurityGroup;
import com.tiptech.tipqadatamodel.domain.DeltekToQAOptions;
import com.tiptech.tipqadatamodel.domain.GAgentOverwriteSettings;
import com.tiptech.tipqadatamodel.domain.GAltItem;
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.GClauseCode;
import com.tiptech.tipqadatamodel.domain.GCommCode;
import com.tiptech.tipqadatamodel.domain.GCustomer;
import com.tiptech.tipqadatamodel.domain.GCustomerSiteContacts;
import com.tiptech.tipqadatamodel.domain.GCustomerSites;
import com.tiptech.tipqadatamodel.domain.GDepartments;
import com.tiptech.tipqadatamodel.domain.GHostTrans;
import com.tiptech.tipqadatamodel.domain.GHostTransDeliver;
import com.tiptech.tipqadatamodel.domain.GHostTransDisp;
import com.tiptech.tipqadatamodel.domain.GHostVendorStatus;
import com.tiptech.tipqadatamodel.domain.GItemMaster;
import com.tiptech.tipqadatamodel.domain.GItemMasterExt;
import com.tiptech.tipqadatamodel.domain.GLocationCodes;
import com.tiptech.tipqadatamodel.domain.GLotTransactions;
import com.tiptech.tipqadatamodel.domain.GOperation;
import com.tiptech.tipqadatamodel.domain.GOperationExt;
import com.tiptech.tipqadatamodel.domain.GProject;
import com.tiptech.tipqadatamodel.domain.GProjectTask;
import com.tiptech.tipqadatamodel.domain.GRepairOrders;
import com.tiptech.tipqadatamodel.domain.GRouteCode;
import com.tiptech.tipqadatamodel.domain.GRouteOperationSteps;
import com.tiptech.tipqadatamodel.domain.GSecToApprGrp;
import com.tiptech.tipqadatamodel.domain.GSnTransactions;
import com.tiptech.tipqadatamodel.domain.GVendor;
import com.tiptech.tipqadatamodel.domain.GVendorReportSetup;
import com.tiptech.tipqadatamodel.domain.GVendorSites;
import com.tiptech.tipqadatamodel.domain.GVendorSurvey;
import com.tiptech.tipqadatamodel.domain.GWarehouse;
import com.tiptech.tipqadatamodel.domain.GWarehouseToItemRel;
import com.tiptech.tipqadatamodel.domain.GWorkCenter;
import com.tiptech.tipqadatamodel.domain.GWorkOrderOperationSteps;
import com.tiptech.tipqadatamodel.domain.GWorkOrders;
import com.tiptech.tipqadatamodel.domain.GWorkOrdersPickList;
import com.tiptech.tipqadatamodel.domain.GtCalRecord;
import com.tiptech.tipqadatamodel.domain.GtCalResult;
import com.tiptech.tipqadatamodel.domain.GtCalResultHist;
import com.tiptech.tipqadatamodel.domain.GtCalStdUsed;
import com.tiptech.tipqadatamodel.domain.GtCalStdUsedHist;
import com.tiptech.tipqadatamodel.domain.GtCategory;
import com.tiptech.tipqadatamodel.domain.GtCommCode;
import com.tiptech.tipqadatamodel.domain.GtLocation;
import com.tiptech.tipqadatamodel.domain.GtMaster;
import com.tiptech.tipqadatamodel.domain.GtTstStation;
import com.tiptech.tipqadatamodel.domain.GtType;
import com.tiptech.tipqadatamodel.domain.HostToQAOptions;
import com.tiptech.tipqadatamodel.domain.Identifiable;
import com.tiptech.tipqadatamodel.domain.ImCustomData;
import com.tiptech.tipqadatamodel.domain.IpCriteria;
import com.tiptech.tipqadatamodel.domain.NcType;
import com.tiptech.tipqadatamodel.domain.Ncline;
import com.tiptech.tipqadatamodel.domain.NclineC;
import com.tiptech.tipqadatamodel.domain.NclineCls;
import com.tiptech.tipqadatamodel.domain.NclineD;
import com.tiptech.tipqadatamodel.domain.Nonconform;
import com.tiptech.tipqadatamodel.domain.OracleToQAOptions;
import com.tiptech.tipqadatamodel.domain.RiCriteria;
import com.tiptech.tipqadatamodel.domain.RiPoDistributions;
import com.tiptech.tipqadatamodel.domain.RiPoLineItem;
import com.tiptech.tipqadatamodel.domain.RiPoLineItemClause;
import com.tiptech.tipqadatamodel.domain.RiPoLineShipment;
import com.tiptech.tipqadatamodel.domain.RiPriority;
import com.tiptech.tipqadatamodel.domain.RiRecord;
import com.tiptech.tipqadatamodel.domain.RiSerial;
import com.tiptech.tipqadatamodel.domain.RiSetup;
import com.tiptech.tipqadatamodel.domain.RiTransact;
import com.tiptech.tipqadatamodel.domain.SAPOptions;
import com.tiptech.tipqadatamodel.domain.STGInventoryTransaction;
import com.tiptech.tipqadatamodel.domain.SnBomLower;
import com.tiptech.tipqadatamodel.domain.SnBomLowerExt;
import com.tiptech.tipqadatamodel.domain.SnBomUpper;
import com.tiptech.tipqadatamodel.domain.SnLowerLevel;
import com.tiptech.tipqadatamodel.domain.SnLowerLevelExt;
import com.tiptech.tipqadatamodel.domain.SnSetup;
import com.tiptech.tipqadatamodel.domain.SnUpperLevel;
import com.tiptech.tipqadatamodel.domain.SrCommodityStatus;
import com.tiptech.tipqadatamodel.domain.SrPartNumberStatus;
import com.tiptech.tipqadatamodel.domain.SrQicRanks;
import com.tiptech.tipqadatamodel.domain.SrQicWeights;
import com.tiptech.tipqadatamodel.domain.SrReceiver;
import com.tiptech.tipqadatamodel.domain.SrStatChange;
import com.tiptech.tipqadatamodel.domain.SrValidStatus;
import com.tiptech.tipqadatamodel.domain.SrVendorType;
import com.tiptech.tipqadatamodel.domain.StgAltItem;
import com.tiptech.tipqadatamodel.domain.StgAsl;
import com.tiptech.tipqadatamodel.domain.StgAslStatus;
import com.tiptech.tipqadatamodel.domain.StgBase;
import com.tiptech.tipqadatamodel.domain.StgBomLower;
import com.tiptech.tipqadatamodel.domain.StgBomUpper;
import com.tiptech.tipqadatamodel.domain.StgClauseCode;
import com.tiptech.tipqadatamodel.domain.StgCommCode;
import com.tiptech.tipqadatamodel.domain.StgCommon;
import com.tiptech.tipqadatamodel.domain.StgCustomer;
import com.tiptech.tipqadatamodel.domain.StgCustomerSiteContacts;
import com.tiptech.tipqadatamodel.domain.StgCustomerSites;
import com.tiptech.tipqadatamodel.domain.StgDepartment;
import com.tiptech.tipqadatamodel.domain.StgGageMaster;
import com.tiptech.tipqadatamodel.domain.StgGtCalRecord;
import com.tiptech.tipqadatamodel.domain.StgGtCalResult;
import com.tiptech.tipqadatamodel.domain.StgGtCalStdUsed;
import com.tiptech.tipqadatamodel.domain.StgGtTstStation;
import com.tiptech.tipqadatamodel.domain.StgItemMaster;
import com.tiptech.tipqadatamodel.domain.StgLocationCodes;
import com.tiptech.tipqadatamodel.domain.StgNcDetail;
import com.tiptech.tipqadatamodel.domain.StgNcHeader;
import com.tiptech.tipqadatamodel.domain.StgNcSerial;
import com.tiptech.tipqadatamodel.domain.StgOperation;
import com.tiptech.tipqadatamodel.domain.StgPersonnel;
import com.tiptech.tipqadatamodel.domain.StgPersonnelBum;
import com.tiptech.tipqadatamodel.domain.StgPersonnelBumJob;
import com.tiptech.tipqadatamodel.domain.StgPoDistributions;
import com.tiptech.tipqadatamodel.domain.StgPoLineItem;
import com.tiptech.tipqadatamodel.domain.StgPoLineItemClause;
import com.tiptech.tipqadatamodel.domain.StgProject;
import com.tiptech.tipqadatamodel.domain.StgReceiver;
import com.tiptech.tipqadatamodel.domain.StgReceiverDates;
import com.tiptech.tipqadatamodel.domain.StgReceiverStock;
import com.tiptech.tipqadatamodel.domain.StgRepairOrder;
import com.tiptech.tipqadatamodel.domain.StgRouting;
import com.tiptech.tipqadatamodel.domain.StgSerialAssign;
import com.tiptech.tipqadatamodel.domain.StgSerialNum;
import com.tiptech.tipqadatamodel.domain.StgSnConfig;
import com.tiptech.tipqadatamodel.domain.StgSpecificCriteria;
import com.tiptech.tipqadatamodel.domain.StgVendor;
import com.tiptech.tipqadatamodel.domain.StgVendorSites;
import com.tiptech.tipqadatamodel.domain.StgWoCustomer;
import com.tiptech.tipqadatamodel.domain.StgWoPickList;
import com.tiptech.tipqadatamodel.domain.StgWorkCenter;
import com.tiptech.tipqadatamodel.domain.StgWorkOrder;
import com.tiptech.tipqadatamodel.domain.StgWorkOrderOperationSteps;
import com.tiptech.tipqadatamodel.domain.StgWorkOrderRouteHeader;
import com.tiptech.tipqadatamodel.domain.TcmInventory;
import com.tiptech.tipqadatamodel.domain.TmJobCode;
import com.tiptech.tipqadatamodel.domain.TmPersonnel;
import com.tiptech.tipqadatamodel.domain.TmPersonnelAudit;
import com.tiptech.tipqadatamodel.domain.TmPersonnelBum;
import com.tiptech.tipqadatamodel.domain.TmPersonnelBumAudit;
import com.tiptech.tipqadatamodel.domain.TmPersonnelBumJob;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import com.tiptech.tipqadatamodel.dto.AcSecurityGroupDTO;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentLogDTO;
import com.tiptech.tipqadatamodel.dto.AttachmentResponseDTO;
import com.tiptech.tipqadatamodel.dto.AttachmentUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.AutoGeneratedSerialNumberResponseDTO;
import com.tiptech.tipqadatamodel.dto.CustomElementDTO;
import com.tiptech.tipqadatamodel.dto.InterfaceAgentLogDTO;
import com.tiptech.tipqadatamodel.dto.InterfaceProfileToBuDTO;
import com.tiptech.tipqadatamodel.dto.LoginIdSecurityGroupDTO;
import com.tiptech.tipqadatamodel.dto.LowerLevelResponseDTO;
import com.tiptech.tipqadatamodel.dto.ResponseDTO;
import com.tiptech.tipqadatamodel.dto.RiTransactDTO;
import com.tiptech.tipqadatamodel.dto.RoutingListDTO;
import com.tiptech.tipqadatamodel.dto.SaveLoginIdSecurityGroupRequest;
import com.tiptech.tipqadatamodel.dto.SecurityGroupFindFormRequestDTO;
import com.tiptech.tipqadatamodel.dto.SnProcRequestDTO;
import com.tiptech.tipqadatamodel.dto.SnSetupDTO;
import com.tiptech.tipqadatamodel.dto.TcCreateRequestDTO;
import com.tiptech.tipqadatamodel.dto.TcCreateResponseDTO;
import com.tiptech.tipqadatamodel.dto.UpdateWorkOrderOperationStepsRequestDTO;
import com.tiptech.tipqadatamodel.dto.WoOpStepResultDTO;
import com.tiptech.tipqadatamodel.dto.WorkInstChangeEventRequestDTO;
import com.tiptech.tipqadatamodel.dto.WorkOrderManufacturingDTO;
import com.tiptech.tipqadatamodel.dto.WorkOrderQueryResult;
import com.tiptech.tipqadatamodel.enums.UpdateKind;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.AgentUtil;
import com.tiptech.tipqadatamodel.util.ConnectionStats;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.ErrorHandler;
import com.tiptech.tipqadatamodel.util.HostConnectionUtils;
import com.tiptech.tipqadatamodel.util.Pair;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqadatamodel.util.PropertyUtil;
import com.tiptech.tipqaservices.dto.ApprGroupsRequestDTO;
import com.tiptech.tipqaservices.dto.CancelPlanApprovalRequestDTO;
import com.tiptech.tipqaservices.dto.ItemMasterRequestDTO;
import com.tiptech.tipqaservices.dto.ItemMasterResponseDTO;
import com.tiptech.tipqaservices.dto.LoginIdSecurityGroupListRequestDTO;
import com.tiptech.tipqaservices.dto.LoginIdSecurityGroupListResponseDTO;
import com.tiptech.tipqaservices.dto.LowerConfigurationDTO;
import com.tiptech.tipqaservices.dto.NcCreateAndUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.NcCreateRequestDTO;
import com.tiptech.tipqaservices.dto.NcCustomElementDataDTO;
import com.tiptech.tipqaservices.dto.NcProcessToNextStatusRequestDTO;
import com.tiptech.tipqaservices.dto.NcProcessToNextStatusResponseDTO;
import com.tiptech.tipqaservices.dto.NclineClsListDTO;
import com.tiptech.tipqaservices.dto.NclineDListDTO;
import com.tiptech.tipqaservices.dto.RecordLockingResponseDTO;
import com.tiptech.tipqaservices.dto.ResultDTO;
import com.tiptech.tipqaservices.dto.SaveDeleteRiSpecCritRequestDTO;
import com.tiptech.tipqaservices.dto.SaveIpCriteriaRequestDTO;
import com.tiptech.tipqaservices.dto.SecGrpToApprRelSaveRequestDTO;
import com.tiptech.tipqaservices.dto.SecurityGroupQueryResponseDTO;
import com.tiptech.tipqaservices.dto.SecurityGroupSaveRequestDTO;
import com.tiptech.tipqaservices.dto.SecurityGroupSaveResponseDTO;
import com.tiptech.tipqaservices.dto.StandaloneTcCreateRequestDTO;
import com.tiptech.tipqaservices.dto.TraceableConfigurationUpdateLowerLevelRequestDTO;
import com.tiptech.tipqaservices.dto.TraceableConfigurationUpdateLowerLevelResponseDTO;
import com.tiptech.tipqaservices.dto.TraceableElementDTO;
import com.tiptech.tipqaservices.dto.UpdateSnUpperLevelRequestDTO;
import com.tiptech.tipqaservices.dto.UpdateSnUpperLevelResponseDTO;
import com.tiptech.tipqaservices.util.TimeZoneConvertService;
import org.apache.commons.collections.map.HashedMap;
import org.apache.commons.lang.SerializationUtils;
import org.apache.commons.lang3.StringUtils;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.metadata.ClassMetadata;
import org.hibernate.metamodel.model.domain.spi.JpaMetamodelImplementor;
import org.hibernate.metamodel.spi.MetamodelImplementor;
import org.hibernate.persister.entity.AbstractEntityPersister;
import org.hibernate.query.NativeQuery;
import org.hibernate.type.Type;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;

import java.io.IOException;
import java.lang.reflect.Field;
import java.lang.reflect.Method;
import java.math.BigDecimal;
import java.sql.Blob;
import java.sql.SQLException;
import java.sql.Timestamp;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Collections;
import java.util.Date;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.Set;
import java.util.StringJoiner;
import java.util.function.Function;
import java.util.stream.Collectors;
import java.util.stream.Stream;

import static com.tiptech.tipqadatamodel.util.PropertyHelper.copyProperties;
import static com.tiptech.tipqadatamodel.util.PropertyHelper.getNullPropertyNames;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import static com.tiptech.tipqadatamodel.util.StringHelper.nullSafeTrim;
import static java.util.Objects.isNull;
import static java.util.stream.Collectors.toMap;


/**
 * @author mob
 */
@Repository(value = "InterfaceToTipQaDAO")
public class InterfaceToTipQaDataService {

    final static Logger logger = LogManager.getLogger(InterfaceToTipQaDataService.class);

    @Autowired
    private DateUtils dateUtils;

    @Autowired
    private BusinessUnitDAO businessUnitDAO;

    @Autowired
    private ShopFloorDAO shopFloorDAO;

    @Autowired
    private GCommCodeDAO gCommCodeDAO;

    @Autowired
    private StgBomDAO stgBomDAO;

    @Autowired
    private StgCommCodeDAO stgCommCodeDAO;

    @Autowired
    private ItemDAO itemDAO;

    @Autowired
    private GWarehouseToItemRelDAO warehouseToItemRelDAO;

    @Autowired
    private WorkOrderDAO workOrderDAO;


    @Autowired
    private RepairOrderDAO repairOrderDAO;

    @Autowired
    private StgRepairOrderDAO stgRepairOrderDAO;

    @Autowired
    private StgItemMasterDAO stgItemMasterDAO;

    @Autowired
    private StgWorkOrderDAO stgWorkOrderDAO;

    @Autowired
    private GWorkOrderDAO gWorkOrderDAO;

    @Autowired
    private AgentLog agentLog;

    @Autowired
    private StgAslDAO stgAslDAO;


    @Autowired
    private SrCommodityStatusDAO srCommodityStatusDAO;

    @Autowired
    private SrPartNumberStatusDAO srPartNumberStatusDAO;

    @Autowired
    private GVendorDAO gVendorDAO;

    @Autowired
    private StgVendorDAO stgVendorDAO;

    @Autowired
    private GVendorSitesDAO gVendorSitesDAO;

    @Autowired
    private StgProjectDAO stgProjectDAO;

    @Autowired
    private StgCustomerDAO stgCustomerDAO;

    @Autowired
    private CustomerDAO gCustomerDAO;

    @Autowired
    private StgPoLineDAO stgPoLineDAO;

    @Autowired
    private RiPoLineItemDAO riPoLineItemDAO;

    @Autowired
    private RiPoLineItemClauseDAO riPoLineItemClauseDAO;


    @Autowired
    private AttachmentsDAO attachmentsDAO;

    @Autowired
    private MemosDAO memosDAO;

    @Autowired
    private GClauseCodeDAO gClauseCodeDAO;

    @Autowired
    private RiPoLineShipmentDAO riPoLineShipmentDAO;

    @Autowired
    private SupplierStatusCodesDAO supplierStatusCodesDAO;

    @Autowired
    private StgRoutingDAO stgRoutingDAO;

    @Autowired
    private GRouteCodeDAO gRouteCodeDAO;

    @Autowired
    private StgOperationDAO stgOperationDAO;

    @Autowired
    private OperationDAO gOperationDAO;

    @Autowired
    private GVendorSurveyDAO gVendorSurveyDAO;

    @Autowired
    private GVendorReportSetupDAO gVendorReportSetupDAO;

    @Autowired
    private QicRanksDAO qicRanksDAO;

    @Autowired
    private SrSetupDAO srSetupDAO;

    @Autowired
    private InterfaceService interfaceService;

    @Autowired
    private StgAslStatusDAO stgAslStatusDAO;

    @Autowired
    private UserDAO userDAO;

    private String errorSeparator = "___";

    private static final String separatorOfSecurityGroup = ",";
    private static final int securityGroupFieldLength = 10;
    private static final int approvalGroupFieldLength = 8;

    @Autowired
    private WarehouseDAO warehouseDAO;

    @Autowired
    private StgWoPickListDAO stgWoPickListDAO;

    @Autowired
    private StgWorkOrderRouteHeaderDAO stgWorkOrderRouteHeaderDAO;

    @Autowired
    private StgWoCustomerDAO stgWoCustomerDAO;

    @Autowired
    private StgWorkOrderOperationStepsDAO stgWorkOrderOperationStepsDAO;

    @Autowired
    private SnProcDAO snProcDAO;

    @Autowired
    private TraceableConfigurationListDAO traceableConfigurationListDAO;

    @Autowired
    private StgLocationCodesDAO stgLocationCodesDAO;

    @Autowired
    private GLocationCodeDAO gLocationCodeDAO;

    @Autowired
    private StgReceiverDAO stgReceiverDAO;

    @Autowired
    private SessionFactory sessionFactory;

    @Autowired
    private SrReceiverDAO srReceiverDAO;

    @Autowired
    private RiRecordDAO riRecordDAO;

    @Autowired
    private ReceivingDAO receivingDAO;

    @Autowired
    private RiSetupDAO riSetupDAO;

    @Autowired
    private StgSerialNumDAO stgSerialNumDAO;


    @Autowired
    private RiTransactDAO riTransactDAO;

    @Autowired
    private StgPoDistributionsDAO stgPoDistributionsDAO;

    @Autowired
    private RiPoDistributionsDAO riPoDistributionsDAO;

    @Autowired
    private StgDepartmentDAO stgDepartmentDAO;

    @Autowired
    private DepartmentDAO departmentDAO;

    @Autowired
    private StgWorkCenterDAO stgWorkCenterDAO;

    @Autowired
    private WorkCenterDAO gWorkCenterDAO;

    @Autowired
    private StgPersonnelDAO stgPersonnelDAO;

    @Autowired
    private TmPersonnelDAO tmPersonnelDAO;

    @Autowired
    private TmPersonnelBumDAO tmPersonnelBumDAO;

    @Autowired
    private AcIdsDAO acIdsDAO;

    @Autowired
    private AcIdsAuditDAO acIdsAuditDAO;

    @Autowired
    private TmPersonnelAuditDAO tmPersonnelAuditDAO;

    @Autowired
    private TmPersonnelBumAuditDAO tmPersonnelBumAuditDAO;

    @Autowired
    private AcIdsBumDAO acIdsBumDAO;

    @Autowired
    private GApprGroupsToLoginRelDAO gApprGroupsToLoginRelDAO;

    @Autowired
    private AcIdsBumAuditDAO acIdsBumAuditDAO;

    @Autowired
    private StgPersonnelBumDAO stgPersonnelBumDAO;

    @Autowired
    private StgInventoryTransactionsDAO stgInventoryTransactionsDAO;

    @Autowired
    private InterfaceTipQaToOracleDAO interfaceTipQaToOracleDAO;

    /*@Autowired
    private StgSnTransactionsDAO stgSnTransactionsDAO;

    @Autowired
    private StgLotTransactionsDAO stgLotTransactionsDAO;


    @Autowired
    private GSnTransactionsDAO gSnTransactionsDAO;
    */

    @Autowired
    private GSnTransactionsDAO gSnTransactionsDAO;

    @Autowired
    private GLotTransactionsDAO gLotTransactionsDAO;

    @Autowired
    private GRouteCodeDAO routeCodeDAO;

    @Autowired
    private GWorkOrderOperationStepsDAO gWorkOrderOperationStepsDAO;

    @Autowired
    private AccessControlDAO accessControlDAO;

    @Autowired
    private NotificationTemplateService notificationTemplateService;

    @Autowired
    private StgReceiverStockDAO stgReceiverStockDAO;

    @Autowired
    private RecordLockingService recordLockingService;

    @Autowired
    private StgSpecificCriteriaDAO stgSpecificCriteriaDAO;

    @Autowired
    private InspectionDAO inspectionDAO;

    @Autowired
    private InspectionService inspectionService;

    @Autowired
    private RiCriteriaDAO riCriteriaDAO;

    @Autowired
    private ReceivingInspectionCodeMaintenanceService receivingInspectionCodeMaintenanceService;

    @Autowired
    private StgGtCalRecordDAO stgGtCalRecordDAO;

    @Autowired
    private StgGtCalResultDAO stgGtCalResultDAO;

    @Autowired
    private StgGtCalStdUsedDAO stgGtCalStdUsedDAO;

    @Autowired
    private GageAndToolService gageAndToolService;

    @Autowired
    private GtMasterDAO gtMasterDAO;

    @Autowired
    private StgSnConfigDAO stgSnConfigDAO;

    @Autowired
    private TraceableConfigurationListService traceableConfigListService;

    @Autowired
    private BusinessUnitService businessUnitService;

    @Autowired
    private SnUpperLevelDAO snUpperLevelDAO;

    @Autowired
    private GtCalRecordDAO gtCalRecordDAO;

    @Autowired
    private StgNonconformDAO stgNonconformDAO;

    @Autowired
    private NonconformanceService nonconformanceService;

    @Autowired
    private NcTypeDAO ncTypeDAO;

    @Autowired
    private GtTypeDOA gtTypeDao;

    @Autowired
    private StgGageMasterDAO stgGageMasterDAO;

    @Autowired
    private TrainingManagementDAO trainingManagementDAO;

    @Autowired
    private GtLocationDAO gtLocationDAO;

    @Autowired
    private MemoService memoService;

    @Autowired
    private GtCategoryDAO gtCategoryDAO;

    @Autowired
    private GtCommCodeDAO gtCommCodeDAO;

    @Autowired
    private StgGtTstStationDAO stgGtTstStationDAO;

    @Autowired
    private GtTstStationDAO gtTstStationDAO;

    @Autowired
    private SupplierTypeDAO supplierTypeDAO;

    @Autowired
    private SnSetupDAO snSetupDAO;

    @Autowired
    private WorkOrderService workOrderService;

    @Autowired
    private ReceivingInspectionService receivingInspectionService;

    @Autowired
    private StgAltItemDAO stgAltItemDAO;

    @Autowired
    private TCMInventoryMasterService tcmInventoryMasterService;

    @Autowired
    private CustomDataCaptureService customDataCaptureService;

    @Autowired
    private ItemMasterService itemMasterService;

    @Autowired
    private SecurityGroupService securityGroupService;

    @Autowired
    private ApprovalGroupService approvalGroupService;

    @Autowired
    private SecurityDAO securityDAO;

    @Autowired
    private InterfaceAgentNotificationService interfaceAgentNotificationService;

    @Autowired
    private TimeZoneConvertService timeZoneConvertService;

    @Autowired
    private AccessControlService accessControlService;

    @Autowired
    private NonconformanceDAO nonconformanceDAO;

    @Autowired
    private StgSerialAssignDAO stgSerialAssignDAO;

    @Autowired
    private ShopFloorService shopFloorService;

    @Autowired
    private ManufacturingPlanService manufacturingPlanService;

    @Autowired
    private SerialDAO serialDAO;

    @Autowired
    private DashboardService dashboardService;

    @Autowired
    private SnBomLowerDAO snBomLowerDAO;

    private Map<Class, Map<String, Boolean> > timezoneConversionFieldMap = new HashMap();

    public Boolean woRoutingOperationStepsChanged(StgWorkOrderOperationSteps stgOp, GWorkOrderOperationSteps gOp) {
        if (isNull(stgOp.getStepOrderDesc()) || isNull(stgOp.getOperationCode()) ) {
            return false;
        }
        if (!stgOp.getStepOrderDesc().equals(gOp.getStepOrderDesc())) {
            return true;
        }
        if (!stgOp.getOperationCode().equals(gOp.getOperationCode())) {
            return true;
        }
        if (!isNull(stgOp.getDeptCode()) && !stgOp.getDeptCode().equals(gOp.getDeptCode())) {
            return true;
        }
        return false;
    }

    public StgWorkOrderRouteHeader getWoRoutingHeader(AgentInfoDTO agentInfo, long logId, List<AgentLogDTO> logs, String workOrder,
                                          String businessUnit) {
        StgWorkOrderRouteHeader routeHeader = null;
        try {
            List<StgWorkOrderRouteHeader> stgWoRoutingHeaderList =
                    stgWorkOrderRouteHeaderDAO.getWorkOrderRouteHeaderList(
                    workOrder, "A", businessUnit);
            if(stgWoRoutingHeaderList != null && !stgWoRoutingHeaderList.isEmpty()) {
                routeHeader = stgWoRoutingHeaderList.get(0);
            }
        } catch (Exception e) {
            e.printStackTrace();
            String stackTrace = AgentUtil.getStackTraceMessage(e);
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceToTipQaDAO.processAgentWorkOrder Exception while checking Routing Exist Or not: " + e.getMessage(),
                    logs, stackTrace);
        }

        return routeHeader;
    }

    public List<String> getOrganizationIds(SessionFactory sessionFactoryORA, String[] orgCodes) {
        List<String> organizationIds;
        Session session;
        NativeQuery query;
        session = sessionFactoryORA.openSession();

        try {

            StringJoiner sql = new StringJoiner(" ");

            sql.add("SELECT ORGANIZATION_ID FROM APPS.MTL_PARAMETERS WHERE ORGANIZATION_CODE IN (:orgCodes)");
            query = session.createNativeQuery(sql.toString());
            query.setParameterList("orgCodes", orgCodes);

            organizationIds = (List<String>) query.list();
        } finally {
            if (session != null) {
                session.close();
            }
        }
        return organizationIds;
    }

    public Boolean checkVendorSiteFieldChange(GVendorSites gVendorSites, StgVendorSites stgVendorSites) {
        if (!Objects.equals(gVendorSites.getAdd1(), stgVendorSites.getAdd1())) {
            return true;
        }
        if (!Objects.equals(gVendorSites.getAdd2(), stgVendorSites.getAdd2())) {
            return true;
        }
        if (!Objects.equals(gVendorSites.getAdd3(), stgVendorSites.getAdd3())) {
            return true;
        }
        if (!Objects.equals(gVendorSites.getAdd4(), stgVendorSites.getAdd4())) {
            return true;
        }
        if (!Objects.equals(gVendorSites.getAdd5(), stgVendorSites.getAdd5())) {
            return true;
        }
        if (!Objects.equals(gVendorSites.getAdd6(), stgVendorSites.getAdd6())) {
            return true;
        }
        if (!Objects.equals(gVendorSites.getCity(), stgVendorSites.getCity())) {
            return true;
        }
        if (!Objects.equals(gVendorSites.getState(), stgVendorSites.getState())) {
            return true;
        }
        if (!Objects.equals(gVendorSites.getZip(), stgVendorSites.getZip())) {
            return true;
        }
        if (!Objects.equals(gVendorSites.getCountry(), stgVendorSites.getCountry())) {
            return true;
        }
        if (!Objects.equals(gVendorSites.getCounty(), stgVendorSites.getCounty())) {
            return true;
        }
        if (!Objects.equals(gVendorSites.getProvince(), stgVendorSites.getProvince())) {
            return true;
        }
        return false;
    }

    private void updateSrStateChange(StgVendorSites sites, Boolean newRecord, String siteCode) throws Exception {
        SrStatChange srStatChange = new SrStatChange();
        srStatChange.setSiteCode(siteCode);
        srStatChange.setNewStatus("U");
        srStatChange.setSupplierStatus("U");
        srStatChange.setLoginid(EnumTypes.LOG_MESSAGE.SYSTEM.getValue());
        srStatChange.setVNumber(sites.getvNumber());
        srStatChange.setCDatetime(dateUtils.getDateTime());
        srStatChange.setBusinessUnit(sites.getBusinessUnit());
        srStatChange.setCReason(newRecord ? "New Vendor / Site" : "'Vendor Address Change");
        long latestSupplierRevision = gVendorDAO.getMaxSupplierRevision(srStatChange.getVNumber(), srStatChange.getBusinessUnit());
        try {
            supplierStatusCodesDAO.createOrUpdateSupplierStatus(srStatChange, latestSupplierRevision);
        } catch (Exception e) {
            throw e;
        }
    }

    //private String getHostStatusDesc()

    private void updateHostVendorStatus(GVendor gVendor, String SiteCode, String masterBusinessUnit) throws Exception {
        GHostVendorStatus gHostVendorStatus = new GHostVendorStatus();
        ZNextId zNextIdGHostVendorStatus = itemDAO.getNext("G_HOST_VENDOR_STATUS", gVendor.getBusinessUnit(),
                "TRANS_ID");
        gHostVendorStatus.setTransId(zNextIdGHostVendorStatus.getNextId());
        gHostVendorStatus.setVNumber(gVendor.getVNumber());
        gHostVendorStatus.setSiteCode(SiteCode);
        gHostVendorStatus.setVStatus("U");
        gHostVendorStatus.setSupplierStatus("U");
        gHostVendorStatus.setCReason("Vendor Address Change");
        gHostVendorStatus.setLoginid(EnumTypes.LOG_MESSAGE.SYSTEM.getValue());
        gHostVendorStatus.setTranstat("R");
        gHostVendorStatus.setHostOrganization(gVendor.getHostOrganization());
        gHostVendorStatus.setVOverall(gVendor.getVOverall());
        gHostVendorStatus.setVOverall3(gVendor.getVOverall3());
        gHostVendorStatus.setVOverall6(gVendor.getVOverall6());
        gHostVendorStatus.setVOverall12(gVendor.getVOverall12());
        gHostVendorStatus.setBusinessUnit(gVendor.getBusinessUnit());
        gHostVendorStatus.setCDatetime(dateUtils.getDateTime());
        // transId is already in update method

        List<String> businessUnits = new ArrayList<>();
        businessUnits.add(gVendor.getBusinessUnit());
        businessUnits.add(masterBusinessUnit);

        List<SrValidStatus> statusDesc = supplierStatusCodesDAO.isSupplierStatusCodeExists("U", businessUnits);
        if (statusDesc.size() > 0) {
            gHostVendorStatus.setStatusDesc(statusDesc.get(0).getStatusDesc());
        }
        try {
            stgVendorDAO.updateOrSaveObject(gHostVendorStatus);
        } catch (Exception e) {
            throw e;
        }
    }

    private void updateChildVendorsSites(String businessUnit, String vNumber, String siteCode,
                                         String srCategory) throws Exception {
        // vNumber is the supplier.
        GVendorSurvey gVendorSurvey = gVendorSurveyDAO.getSupplierRecord(businessUnit, vNumber, siteCode);
        if (isNull(gVendorSurvey)) {
            gVendorSurvey = new GVendorSurvey();
            gVendorSurvey.setSiteCode(siteCode);
            gVendorSurvey.setCertificationFlag("F");
            gVendorSurvey.setAttachmentGrp(0);
            gVendorSurvey.setSkipLotUseSupplier("F");
            gVendorSurvey.setBusinessUnit(businessUnit);
            gVendorSurvey.setSupplier(vNumber);
            long latestSupplierRevision = gVendorDAO.getMaxSupplierRevision(gVendorSurvey.getSupplier(), gVendorSurvey.getBusinessUnit());
            gVendorSurveyDAO.createOrUpdateVendorSurvey(gVendorSurvey, latestSupplierRevision);
        }

        GVendorReportSetup gVendorReportSetup = gVendorReportSetupDAO.getGVendorReportSetup(businessUnit, vNumber,
                siteCode);
        if (isNull(gVendorReportSetup)) {
            gVendorReportSetup = new GVendorReportSetup();
            gVendorReportSetup.setSiteCode(siteCode);
            gVendorReportSetup.setRStatus("A");
            gVendorReportSetup.setBusinessUnit(businessUnit);
            gVendorReportSetup.setSupplier(vNumber);
            gVendorReportSetup.setDestByPrinter("T");
            gVendorReportSetup.setDestByEmail("F");
            gVendorReportSetup.setDestByFax("F");
            gVendorReportSetup.setUseAlertRating("F");
            gVendorReportSetup.setAlertUseRate("Q01");
            long latestSupplierRevision = gVendorDAO.getMaxSupplierRevision(gVendorReportSetup.getSupplier(), gVendorReportSetup.getBusinessUnit());
            gVendorReportSetupDAO.createOrUpdateVendorReportSetup(gVendorReportSetup, latestSupplierRevision);
        }

        List<SrQicRanks> qicRanksList = qicRanksDAO.getSrQICRankList(srCategory, businessUnit, siteCode, vNumber);
        List<SrQicWeights> qicWeights = srSetupDAO.getQicWeights(srCategory, businessUnit);

        if(qicRanksList.isEmpty() && !qicWeights.isEmpty()) {
            SrQicRanks qicRanks = new SrQicRanks();
            qicRanks.setBusinessUnit(businessUnit);
            qicRanks.setSiteCode(siteCode);
            qicRanks.setSrCategory(srCategory);
            qicRanks.setSupplierNumber(vNumber);
            qicRanks.setRank(100);
            qicRanks.setAttachmentGrp(0);
            qicRanks.setRevision(qicRanks.getRevision() + 1);
            qicRanks.setQicCode(qicWeights.get(0).getQicCode());
            qicRanks.setQicWeight(qicWeights.get(0).getQicWeight());

            qicRanksDAO.saveSrQICRanksRecord(qicRanks);
        }
    }

    public Boolean processAgentBom(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        // keeping as commented out for backup
//        if (agentInfo.getMrpType().equals(EnumTypes.MRP_TYPE.ORACLE.getValue())) {
//            return processAgentBomForOracle(businessUnit, agentInfo, logId);
//        } else {
//            return processAgentBomForDeltek(businessUnit, agentInfo, logId);
//        }
        return processAgentBom(interfaceAgentLogDTO, false);
    }

    public Boolean processAgentBom(InterfaceAgentLogDTO interfaceAgentLogDTO, boolean isWOSubAgent) throws Exception {
        Boolean response = false;
        String agentRecordType = isWOSubAgent ? "Work Order Bom" : "Bom";
        String agentLogExceptionPrefix = isWOSubAgent ? "InterfaceToTipQaDAO.processAgentWorkOrderBom Exception: " : "InterfaceToTipQaDAO.processAgentBom Exception: ";
        String workOrderExceptionPrefix = "InterfaceToTipQaDataService.processAgentWorkOrderBom Exception: ";
        int agentRecordProcessCount = 0;
        Boolean isErrorFromBOMLower = false;

        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        String businessUnit = agentInfo.getBusinessUnit();
        long logId = interfaceAgentLogDTO.getLogId();
        List<AgentLogDTO> logs = interfaceAgentLogDTO.getLogs();
        String uniqueIdentifier = "";

        try {
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started " + agentRecordType, logs);
            SnSetup snSetup = stgWorkOrderDAO.getSnSetup(businessUnit);
            List<StgBomUpper> stgBomUppers = stgBomDAO.getBomUppers(businessUnit);
            if(stgBomUppers != null) {
                agentRecordProcessCount = stgBomUppers.size();
            }
                OracleToQAOptions oracleAgentOptions = agentInfo.getInterfaceOptions().oracleToQAOptions;
                boolean shouldExplodeBom = agentInfo.getMrpType().equals(EnumTypes.MRP_TYPE.DELTEK.getValue()) ||
                    (!isNull(oracleAgentOptions) && oracleAgentOptions.explodeBOM && agentInfo.getMrpType().equals(EnumTypes.MRP_TYPE.ORACLE.getValue()));
                List<String> businessUnitList = businessUnitService.getBusinessUnitList(businessUnit);
                for (StgBomUpper stgBomUpper : stgBomUppers) {
                    if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                        break;
                    }
                    agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                            "BOM Lower Record being processed:  " + stgBomUpper.toString(), logs);

                    uniqueIdentifier = "BOM Upper record - UL Part Number: " + stgBomUpper.getUlPartNumber();

                    agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, uniqueIdentifier, logs);
                    String errorMessage = null;

                    String workOrderForSnBomUpper = stgBomUpper.getWorkOrder();
                    if (!isWOSubAgent && isNullorEmpty(workOrderForSnBomUpper)) {
                        workOrderForSnBomUpper = snSetup.getSubstWorkOrder() != null ? snSetup.getSubstWorkOrder() : "N/A";
                    }
                    SnBomUpper snBomUpper = itemDAO.getsnBomUpper(stgBomUpper.getUlPartNumber(), stgBomUpper.getUlPartRev(), workOrderForSnBomUpper, stgBomUpper.getBomConfigId(), businessUnit);

                    Boolean newRecord = !(snBomUpper.getSnBomUpperPk() > 0L);

                String[] propertiesToSkip = null;
                if ("A".equals(snBomUpper.getRStatus())) {

                    if ("D".equals(stgBomUpper.getTransType()) && !newRecord && !isWOSubAgent) {
                        snBomUpper.setRStatus("I");
                    }

                    String[] nullPropertyNames = getNullPropertyNames(stgBomUpper);
                    List<String> defaultProperties = new ArrayList<>();
                    defaultProperties.add("attachmentGrp");
                    defaultProperties.add("RStatus");
                    if(isWOSubAgent) {
                        defaultProperties.add("alternate");
                    }
                    propertiesToSkip = Stream.concat(Arrays.stream(nullPropertyNames), defaultProperties.stream())
                            .toArray(String[]::new);

                    //GItemMaster itemMaster = itemDAO.getItemMaster(stgBomUpper.getUlPartNumber(), stgBomUpper.getBusinessUnit());
                    // We need to check with business unit list
                    GItemMaster itemMaster = itemDAO.getItemMaster(stgBomUpper.getUlPartNumber(), businessUnitList);
                    if (itemMaster == null) {
                        String missingPartNumber = "Part Number " + stgBomUpper.getUlPartNumber() + " is missing";
                        agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.WARNING, missingPartNumber, logs);
                        ErrorHandler.handleError(EnumTypes.AGENT_STAT.WARNING, missingPartNumber, stgBomUpper);
                        setErrorStatusInStgBomUpper(logId, logs, stgBomUpper, agentInfo, agentLogExceptionPrefix);
                        interfaceAgentNotificationService.handleAgentNotifications(stgBomUpper, uniqueIdentifier, interfaceAgentLogDTO.getAgentNotifications());

                        if(isWOSubAgent){
                            StgWorkOrder latestParentStgWorkOrder = stgWorkOrderDAO.getStgWorkOrder(businessUnit, stgBomUpper.getWorkOrder());
                            setErrorStatusInParentStgTable(logId, logs, latestParentStgWorkOrder, stgWorkOrderDAO, agentInfo, workOrderExceptionPrefix);
                        }
                        continue;
                    }

                    BigDecimal previousUlRev = BigDecimal.ONE;

                    if (newRecord) {
                        ZNextId zNextIdSnUpperLevel = itemDAO.getNext("SN_BOM_UPPER", businessUnit, "ULSN");
                        snBomUpper.setUlsn(zNextIdSnUpperLevel.getNextId());
                        snBomUpper.setUlRev(previousUlRev);
                        snBomUpper.setAttachmentGrp(0);
                        snBomUpper.setBomRevision(1L);
                        if (!isWOSubAgent && isNullorEmpty(stgBomUpper.getWorkOrder())) {
                            snBomUpper.setWorkOrder(workOrderForSnBomUpper);
                        }
                    } else {
                        previousUlRev = snBomUpper.getUlRev();
                        // deactivate the existing revision
                        if("A".equals(stgBomUpper.getTransType())) {
                            SnBomUpper snBomUpperOld = new SnBomUpper();
                            copyProperties(snBomUpper, snBomUpperOld);
                            snBomUpper.setSnBomUpperPk(0L);
                            snBomUpperOld.setRStatus("I");
                            try {
                                response = stgBomDAO.saveOrUpdate(snBomUpperOld);
                            } catch (Exception ex) {
                                response = false;
                                ex.printStackTrace();
                                setErrorStatusInStgBomUpper(logId, logs, stgBomUpper, agentInfo, agentLogExceptionPrefix);
                                logExceptionForAgent(ex, agentLogExceptionPrefix, uniqueIdentifier, interfaceAgentLogDTO);

                                if(isWOSubAgent){
                                    StgWorkOrder latestParentStgWorkOrder = stgWorkOrderDAO.getStgWorkOrder(businessUnit, stgBomUpper.getWorkOrder());
                                    setErrorStatusInParentStgTable(logId, logs, latestParentStgWorkOrder, stgWorkOrderDAO, agentInfo, workOrderExceptionPrefix);
                                }
                                continue;
                            }
                        }
                        snBomUpper.setUlRev(snBomUpper.getUlRev().add(new BigDecimal("0.001")));
                        Long rev = snBomUpper.getBomRevision() != null ? snBomUpper.getBomRevision() : 0L;
                        snBomUpper.setBomRevision(rev + 1);
                    }

                    snBomUpper.setLineReplaceableUnit(itemMaster.getLineReplaceableUnit());
                    snBomUpper.setCustomerReportable(itemMaster.getCustomerReportable());
                    snBomUpper.setDateModified(dateUtils.getCurrentUTCDate());
                    snBomUpper.setWhoModified(EnumTypes.LOG_MESSAGE.SYSTEM.getValue());
                    if(isWOSubAgent) {
                        copyProperties(stgBomUpper, snBomUpper, propertiesToSkip);
                        snBomUpper.setRStatus("P");
                        if(isNullorEmpty(snBomUpper.getWorkOrder())) {
                            String missingWorkOrder = "Work Order information is missing and is needed.";
                            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.WARNING, missingWorkOrder, logs);
                            ErrorHandler.handleError(EnumTypes.AGENT_STAT.WARNING, missingWorkOrder, stgBomUpper);
                            setErrorStatusInStgBomUpper(logId, logs, stgBomUpper, agentInfo, agentLogExceptionPrefix);
                            interfaceAgentNotificationService.handleAgentNotifications(stgBomUpper, uniqueIdentifier, interfaceAgentLogDTO.getAgentNotifications());
                            continue;
                        }
                    } else {
                        applyOverwriteSettings(logId, agentInfo, stgBomUpper, snBomUpper, newRecord,
                                new HashMap<>(), propertiesToSkip);
                    }

                    String substPartRev = snSetup.getSubstPartRev() != null ? snSetup.getSubstPartRev() : "N/A";
                    String partRev = (snBomUpper.getUlPartRev() == null || snBomUpper.getUlPartRev().isEmpty()) ? substPartRev : snBomUpper.getUlPartRev();
                    snBomUpper.setUlPartRev(partRev);

                    try {
                        response = stgBomDAO.saveOrUpdate(snBomUpper);
                    } catch (Exception ex) {
                        response = false;
                        ex.printStackTrace();
                        setErrorStatusInStgBomUpper(logId, logs, stgBomUpper, agentInfo, agentLogExceptionPrefix);
                        logExceptionForAgent(ex, agentLogExceptionPrefix, uniqueIdentifier, interfaceAgentLogDTO);

                        if(isWOSubAgent){
                            StgWorkOrder latestParentStgWorkOrder = stgWorkOrderDAO.getStgWorkOrder(businessUnit, stgBomUpper.getWorkOrder());
                            setErrorStatusInParentStgTable(logId, logs, latestParentStgWorkOrder, stgWorkOrderDAO, agentInfo, workOrderExceptionPrefix);
                        }
                        continue;
                    }

                    try{
                        errorMessage = processBomLower(businessUnit, agentInfo, logId, isWOSubAgent, logs, agentLogExceptionPrefix, shouldExplodeBom, stgBomUpper, snBomUpper, previousUlRev, interfaceAgentLogDTO);
                    }
                    catch (Exception e){
                        isErrorFromBOMLower = true;
                        throw e;
                    }

                    if(isWOSubAgent) {
                        try {
                            if ("D".equals(stgBomUpper.getTransType()) && !newRecord) {
                                snBomUpper.setRStatus("I");
                            } else {
                                snBomUpper.setRStatus("A");
                            }
                            itemDAO.updateOrSaveObject(snBomUpper);
                        } catch (Exception ex) {
                            ex.printStackTrace();
                            errorMessage = ex.getMessage();
                            logExceptionForAgent(ex, agentLogExceptionPrefix, uniqueIdentifier, interfaceAgentLogDTO);
                            response = false;
                        }
                    }

                    if(stgBomUpper.getErrorCode() != EnumTypes.ERROR_CODE.INTERFACE_CHILD_FAILED.getErrorCode()){
                        if("expireDateNotMet".equals(errorMessage)){
                            errorMessage = null;
                            ErrorHandler.handleError(ErrorHandler.getStat(response), errorMessage, stgBomUpper);
                        } else {
                            ErrorHandler.handleError(ErrorHandler.getStat(response), errorMessage, stgBomUpper);
                        }
                        stgBomUpper.setrStatus(response ? "C" : "E");
                    }

                    try {
                        stgBomDAO.saveBomUpper(stgBomUpper, false, logId, agentInfo, logs);

                        if(isWOSubAgent && "E".equals(stgBomUpper.getrStatus())){
                            StgWorkOrder latestParentStgWorkOrder = stgWorkOrderDAO.getStgWorkOrder(businessUnit, stgBomUpper.getWorkOrder());
                            setErrorStatusInParentStgTable(logId, logs, latestParentStgWorkOrder, stgWorkOrderDAO, agentInfo, workOrderExceptionPrefix);
                            interfaceAgentNotificationService.handleAgentNotifications(stgBomUpper, uniqueIdentifier, interfaceAgentLogDTO.getAgentNotifications());
                        }
                    } catch (Exception e) {
                        e.printStackTrace();
                        logExceptionForAgent(e, agentLogExceptionPrefix, uniqueIdentifier, interfaceAgentLogDTO);
                    }
                }
            }
            response = true;

        } catch (Exception e) {
            e.printStackTrace();
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                    "Error in BOM Lower:  " + e.getMessage(), logs);
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                    "Error in BOM Lower:  " + e.getMessage(), logs);
            logExceptionForAgent(e, agentLogExceptionPrefix + (isErrorFromBOMLower? "Error in BOM Lower: ":""), uniqueIdentifier, interfaceAgentLogDTO);
        } finally {
            if(!isWOSubAgent) {
                agentLog.pushAgentLog(logs, true);
                agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed " + agentRecordType);
                if (agentRecordProcessCount > 0L) {
                    agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,  agentRecordProcessCount + " Records have been processed by the " + agentRecordType);
                }
            } else {
                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed " + agentRecordType, logs);
                if (agentRecordProcessCount > 0L) {
                    agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, agentRecordProcessCount + " Records have been processed by the " + agentRecordType, logs);
                }
            }
        }
        return response;
    }

    private String processBomLower(String businessUnit, AgentInfoDTO agentInfo, long logId, boolean isWOSubAgent, List<AgentLogDTO> logs, String agentLogExceptionPrefix,
                                 boolean shouldExplodeBom, StgBomUpper stgBomUpper, SnBomUpper snBomUpper, BigDecimal previousUlRev, InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {

        String uniqueIdentifier = "";
        SnBomLower snBomLower = null;
        SnBomUpper templateBomUpper = null;
        
        Map<String, Boolean> processedLowerBomRecordMap = new HashMap<>();
        String errorMessage = null;

        SnSetup snSetup = stgWorkOrderDAO.getSnSetup(businessUnit);
        String templateWorkOrder = snSetup.getSubstWorkOrder() != null ? snSetup.getSubstWorkOrder() : "N/A";
        Boolean shouldProcessLowerExt = !templateWorkOrder.equals(snBomUpper.getWorkOrder());
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(businessUnit);
        if(isWOSubAgent && shouldProcessLowerExt){
            templateBomUpper = itemDAO.getsnBomUpper(snBomUpper.getUlPartNumber(), snBomUpper.getUlPartRev(), templateWorkOrder,
                    businessUnit, businessUnitList, snBomUpper.getAlternate(), snBomUpper.getHostOrganization());
        }
        List<StgBomLower> stgBomLowers = stgBomDAO.getBomLowers(businessUnit, stgBomUpper.getBomUpperId());
        stgBomLowers.sort((a, b) -> {
            if (a.getLlComponentBomConfigId() == null) return 1;
            else if (b.getLlComponentBomConfigId() == null) return -1;
            else return Integer.valueOf(a.getLlComponentBomConfigId()) < Integer.valueOf(b.getLlComponentBomConfigId()) ? -1 : 1;
        });
        
        BigDecimal previousUlRevIfUpdatedOnce = null;
        
        for (StgBomLower stgBomlower : stgBomLowers) {
            uniqueIdentifier = "BOM Lower record - Lower Id: " + stgBomlower.getBomLowerId();
    
            Long hostItemId = null;
            errorMessage = null;
            if (EnumTypes.MRP_TYPE.ORACLE.getValue().equals(agentInfo.getMrpType())) {
                hostItemId = 0L;
            }
            
            GItemMaster itemMasterForBom = itemDAO.getItemMaster(stgBomlower.getLlPartNumber(), businessUnitList);
    
            if (itemMasterForBom == null) {
                String missingPartNumber = "Part Number " + stgBomlower.getLlPartNumber() + " is missing";
                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.WARNING, missingPartNumber, logs);
                stgBomlower.setrStatus("E");
                ErrorHandler.handleError(EnumTypes.AGENT_STAT.WARNING, missingPartNumber, stgBomlower);
                interfaceAgentNotificationService.handleAgentNotifications(stgBomlower, uniqueIdentifier, interfaceAgentLogDTO.getAgentNotifications());
        
                if (!"E".equals(stgBomUpper.getrStatus())) {
                    ErrorHandler.setStgTableError(EnumTypes.ERROR_CODE.INTERFACE_CHILD_FAILED, stgBomUpper);
                }
        
                try {
                    stgBomDAO.saveBomLower(stgBomlower, false, logId, agentInfo, logs);
                } catch (Exception e) {
                    errorMessage = e.getMessage();
                    logExceptionForAgent(e, agentLogExceptionPrefix, uniqueIdentifier, interfaceAgentLogDTO);
                }
                continue;
            }
            
            if (!isNull(previousUlRevIfUpdatedOnce)) {
                previousUlRev = previousUlRevIfUpdatedOnce;
            }
            
            if (stgBomlower.getLlPartRev() == null && "D".equals(stgBomlower.getTransType())) {
                stgBomlower.setLlPartRev(itemMasterForBom.getPartRevision());
            }
            if (agentInfo.getMrpType().equals(EnumTypes.MRP_TYPE.DELTEK.getValue())) {
                shouldExplodeBom = "T".equalsIgnoreCase(itemMasterForBom.getTraceBySerialNumber());
            }
    
            boolean setInactive = stgBomlower.getLlEffectEndDate() != null && stgBomlower.getLlEffectEndDate().compareTo(dateUtils.getCurrentUTCDate()) < 1;
            if (setInactive) {
                stgBomlower.setTransType("D");
            }
    
            boolean refDegNA = shouldExplodeBom && isNullorEmpty(stgBomlower.getLlRefDesignator());
            snBomLower = itemDAO.getsnBomLower(snBomUpper.getUlsn(), previousUlRev,
                    stgBomlower.getLlPartNumber(), stgBomlower.getLlOrder(), businessUnit,
                    refDegNA ? "N/A" : stgBomlower.getLlRefDesignator(), hostItemId, stgBomlower.getLlComponentBomConfigId());
            
            List<SnBomLower> snBomLowerList = itemDAO.getSnBomLowersWithSameLLMatch(
                    snBomUpper.getUlsn(), previousUlRev, stgBomlower.getLlPartNumber(),
                    stgBomlower.getLlOrder(), businessUnit, hostItemId, stgBomlower.getLlComponentBomConfigId());
            
            if ("D".equals(stgBomlower.getTransType()) && isWOSubAgent) {
                for (SnBomLower lower : snBomLowerList) {
                    String bomLowerKey = stgBomDAO.getKeyForLowerBomMap(snBomUpper, previousUlRev, hostItemId, null, lower);
                    processedLowerBomRecordMap.putIfAbsent(bomLowerKey, true);
                }
                errorMessage = continueProcessBomLower(businessUnit, agentInfo, logId, isWOSubAgent, logs,
                        agentLogExceptionPrefix, shouldExplodeBom, stgBomUpper, snBomUpper, previousUlRev,
                        interfaceAgentLogDTO, templateBomUpper, itemMasterForBom, stgBomlower, snBomLower, refDegNA,
                        shouldProcessLowerExt, hostItemId, processedLowerBomRecordMap, uniqueIdentifier, false);
            } else {
                if (isWOSubAgent && !isNullorEmpty(stgBomlower.getLlComponentBomConfigId())) {
                    BigDecimal quantity = BigDecimal.ZERO;
                    for (SnBomLower lower : snBomLowerList) {
                        quantity = quantity.add(lower.getLlQuantity());
                    }
                    
                    if(quantity.equals(stgBomlower.getLlQuantity())) {
                        for (SnBomLower lower : snBomLowerList) {
                            // Updating each matching lower level record individually
                            String bomLowerKey = stgBomDAO.getKeyForLowerBomMap(snBomUpper, previousUlRev, hostItemId, null, lower);
                            processedLowerBomRecordMap.clear();
                            processedLowerBomRecordMap.putIfAbsent(bomLowerKey, true);
                            errorMessage = continueProcessBomLower(businessUnit, agentInfo, logId, isWOSubAgent, logs,
                                    agentLogExceptionPrefix, shouldExplodeBom, stgBomUpper, snBomUpper, previousUlRev,
                                    interfaceAgentLogDTO, templateBomUpper, itemMasterForBom, stgBomlower, lower,
                                    refDegNA, shouldProcessLowerExt, hostItemId, processedLowerBomRecordMap,
                                    uniqueIdentifier, true);
                        }
                    } else {
                        // Removing existing exploded records as the lower level quantity have been updated which requires re-explosion of BOMs
                        itemDAO.deleteObjects(snBomLowerList);
                        snBomLower = new SnBomLower();
                        snBomLower.setBusinessUnit(businessUnit);
                        
                        String bomLowerKey = stgBomDAO.getKeyForLowerBomMap(snBomUpper, previousUlRev, hostItemId, stgBomlower, null);
                        processedLowerBomRecordMap.putIfAbsent(bomLowerKey, true);
                        errorMessage = continueProcessBomLower(businessUnit, agentInfo, logId, isWOSubAgent, logs,
                                agentLogExceptionPrefix, shouldExplodeBom, stgBomUpper, snBomUpper, previousUlRev,
                                interfaceAgentLogDTO, templateBomUpper, itemMasterForBom, stgBomlower, snBomLower,
                                refDegNA, shouldProcessLowerExt, hostItemId, processedLowerBomRecordMap,
                                uniqueIdentifier, false);
                    }
                } else {
                    String bomLowerKey = stgBomDAO.getKeyForLowerBomMap(snBomUpper, previousUlRev, hostItemId, stgBomlower, null);
                    processedLowerBomRecordMap.putIfAbsent(bomLowerKey, true);
                    errorMessage = continueProcessBomLower(businessUnit, agentInfo, logId, isWOSubAgent, logs,
                            agentLogExceptionPrefix, shouldExplodeBom, stgBomUpper, snBomUpper, previousUlRev,
                            interfaceAgentLogDTO, templateBomUpper, itemMasterForBom, stgBomlower, snBomLower, refDegNA,
                            shouldProcessLowerExt, hostItemId, processedLowerBomRecordMap, uniqueIdentifier, false);
                }
            }
            
            if (isNull(errorMessage)) {
                previousUlRevIfUpdatedOnce = snBomUpper.getUlRev();
            }
        }
        
        return  errorMessage;
    }
    
    private String continueProcessBomLower(String businessUnit, AgentInfoDTO agentInfo, long logId, boolean isWOSubAgent,
                                           List<AgentLogDTO> logs, String agentLogExceptionPrefix, boolean shouldExplodeBom,
                                           StgBomUpper stgBomUpper, SnBomUpper snBomUpper, BigDecimal previousUlRev,
                                           InterfaceAgentLogDTO interfaceAgentLogDTO, SnBomUpper templateBomUpper,
                                           GItemMaster itemMasterForBom, StgBomLower stgBomlower, SnBomLower snBomLower,
                                           boolean refDegNA, boolean shouldProcessLowerExt, Long hostItemId,
                                           Map<String, Boolean> processedLowerBomRecordMap, String uniqueIdentifier,
                                           boolean updateExplodedBoms) throws Exception {
        
        Map<String, SnBomLower> snBomLowerObjectMap = new HashMap<>();
        Map<String, Integer> snBomLowerCountMap = new HashMap<>();
        Map<String, Boolean> explodeBomForDeltekMap = new HashMap<>();
        String errorMessage = null;
        
        Boolean lowerBomResponse = false;
        
        SnBomLowerExt snBomLowerExt = !isNull(snBomLower.getSnBomLowerExt()) ? snBomLower.getSnBomLowerExt() : new SnBomLowerExt();
        
        Boolean newLowerRecord = !(snBomLower.getSnBomLowerPk() > 0L);
        String origStgLlPartRev = stgBomlower.getLlPartRev();
        String countingKey = stgBomDAO.getKeyForCountingLowerBomMap(snBomUpper, stgBomlower, snBomLower, hostItemId);
    
        if (agentInfo.getMrpType().equals(EnumTypes.MRP_TYPE.DELTEK.getValue()) && shouldExplodeBom) {
            explodeBomForDeltekMap.put(countingKey, true);
        }
    
        if (shouldExplodeBom && stgBomlower.getLlRefDesignator() != null && newLowerRecord) {
            snBomLower = itemDAO.getsnBomLower(snBomUpper.getUlsn(), previousUlRev,
                    stgBomlower.getLlPartNumber(), stgBomlower.getLlOrder(), businessUnit,
                    "N/A", hostItemId, stgBomlower.getLlComponentBomConfigId());
            snBomLowerExt = !isNull(snBomLower.getSnBomLowerExt()) ? snBomLower.getSnBomLowerExt() : new SnBomLowerExt();
            snBomLower.setLlRefDesignator(stgBomlower.getLlRefDesignator());
            String nullRefDegKey = stgBomDAO.getKeyForLowerBomMap(snBomUpper, previousUlRev, hostItemId, stgBomlower, null, true);
            if(processedLowerBomRecordMap.containsKey(nullRefDegKey) && processedLowerBomRecordMap.get(nullRefDegKey)) {
                processedLowerBomRecordMap.put(nullRefDegKey, false);
                if(snBomLowerCountMap.containsKey(countingKey)) {
                    snBomLowerCountMap.put(countingKey, snBomLowerCountMap.get(countingKey) + 1);
                }
            }
        }
    
        String[] lowerPropertiesToSkip = {"traceByDateCode", "traceByHeatCode", "traceByLotCode", "traceByReceiverNumber",
                "traceBySerialNumber", "traceByUid", "traceByWorkOrder", "traceByTraceCode"};
    
        if(EnumTypes.MRP_TYPE.ORACLE.getValue().equals(agentInfo.getMrpType())){
            lowerPropertiesToSkip = PropertyUtil.addToIgnorePropertiesList(lowerPropertiesToSkip, "traceByShelfLife");
        }
        
        if (updateExplodedBoms) {
            lowerPropertiesToSkip = PropertyUtil.addToIgnorePropertiesList(lowerPropertiesToSkip, "llQuantity");
        }
    
        Boolean shouldProcessSnLower = !"D".equals(stgBomlower.getTransType()) || (!isNullorEmpty(stgBomlower.getLlRefDesignator()) && !isWOSubAgent);
    
        if (!newLowerRecord && !isNull(snBomLower.getLastModifiedDate()) && !isNull(stgBomlower.getLlHostLastModifiedDate())) {
            shouldProcessSnLower = shouldProcessSnLower && stgBomlower.getLlHostLastModifiedDate().compareTo(snBomLower.getLastModifiedDate()) > 0;
        }
        String recordStatus = getRecordStatus(newLowerRecord,shouldProcessSnLower, stgBomlower.getTransType());
    
        if (shouldProcessSnLower) {
            snBomLower = stgBomDAO.setLowerBomValueFromItemMaster(snBomLower, itemMasterForBom);
            snBomLowerExt = stgBomDAO.setBomLowerExtFromItemMasterExt(snBomLowerExt, stgBomlower.getBusinessUnit(), stgBomlower.getLlPartNumber());
            if(EnumTypes.MRP_TYPE.SAP.getValue().equals(agentInfo.getMrpType())) {
                snBomLower = stgBomDAO.setAdditionalLowerBomValueFromItemMaster(snBomLower, itemMasterForBom);
            }
        
            snBomLower.setLlUlsn(snBomUpper.getUlsn());
            snBomLower.setUlRev(snBomUpper.getUlRev());
            snBomLower.setWorkOrder(snBomUpper.getWorkOrder());
            snBomLower.setLlPnRev(stgBomlower.getLlPartRev());
        
            if (newLowerRecord) {
                if (EnumTypes.MRP_TYPE.ORACLE.getValue().equals(agentInfo.getMrpType())) {
                    snBomLower.setHostItemid(hostItemId);
                }
            
                ZNextId zNextIdSnLowerLevel = itemDAO.getNext("SN_BOM_LOWER", businessUnit, "LLSN");
                snBomLower.setLlsn(zNextIdSnLowerLevel.getNextId());
            } else {
                String[] lowerNullPropertyNames = getNullPropertyNames(stgBomlower);
                String[] defaultLowerProperties = {"itemType", "llComponentRelease", "softwareRequired", "softwareType", "timeControlledItem", "attachmentGrp"};
                String[] propertiesToSkip = Stream.concat(Arrays.stream(lowerNullPropertyNames),
                        Arrays.stream(defaultLowerProperties)).toArray(String[]::new);
                lowerPropertiesToSkip = Stream.concat(Arrays.stream(lowerPropertiesToSkip),
                        Arrays.stream(propertiesToSkip)).toArray(String[]::new);
                // TWJ-8669 QARBON failure -Application was exploding records again When an update to an existing Work Order flows down the BOM. To fix this issue,removed from explodeBomForDeltekMap if record is not new.
                // After discussion with jmw and ajg we have decided not to explode again and created new ticket(TWJ-8721) to handle esge case when updating previously exploded BOM rows when Qty changes.
                if (agentInfo.getMrpType().equals(EnumTypes.MRP_TYPE.DELTEK.getValue()) && explodeBomForDeltekMap.containsKey(countingKey)) {
                    explodeBomForDeltekMap.remove(countingKey);
                }
            }
        
            applyOverwriteSettings(logId, agentInfo, stgBomlower,snBomLower, newLowerRecord, new HashMap<>(), lowerPropertiesToSkip);
            if (isNullorEmpty(snBomLower.getLlMakeBuy())) {
                snBomLower.setLlMakeBuy(stgBomDAO.getMakeBuyValue(itemMasterForBom));
            }
        
            boolean explodeCurrentBom;
            if (agentInfo.getMrpType().equals(EnumTypes.MRP_TYPE.DELTEK.getValue())) {
                explodeCurrentBom = shouldExplodeBom && "T".equalsIgnoreCase(snBomLower.getTraceBySerialNumber());
            } else {
                explodeCurrentBom = shouldExplodeBom &&
                                            (!isNullorEmpty(stgBomlower.getLlRefDesignator()) ||
                                                     "T".equalsIgnoreCase(snBomLower.getTraceBySerialNumber()));
            }
            if(!newLowerRecord && !"D".equals(stgBomlower.getTransType()) && !agentInfo.getMrpType().equals(EnumTypes.MRP_TYPE.DELTEK.getValue())) {
                explodeCurrentBom = explodeCurrentBom || stgBomDAO.hasRefDegLowers(snBomUpper.getUlsn(), previousUlRev, businessUnit,
                        stgBomlower.getLlPartNumber(), stgBomlower.getLlOrder(), hostItemId, stgBomlower.getLlPartRev());
            }
            if(refDegNA || (explodeCurrentBom && !newLowerRecord && "D".equals(stgBomlower.getTransType()))){
                snBomLower.setLlRefDesignator("N/A");
            }
            if(explodeCurrentBom && !updateExplodedBoms) {
                snBomLower.setLlQuantity(BigDecimal.ONE);
            }
        
            try {
                snBomLower.setSnBomLowerExt(snBomLowerExt);
                snBomLowerExt.setSnBomLower(snBomLower);
                snBomLower.setLastModifiedDate(stgBomlower.getLlHostLastModifiedDate());
                lowerBomResponse = itemDAO.saveOrUpdate(snBomLower);
                if(isWOSubAgent && shouldProcessLowerExt) {
                    if (templateBomUpper.getSnBomUpperPk() > 0) {
                        //Saving Cure Related fields from N/A Bom Template
                        processBomLowerExt(templateBomUpper, snBomLower);
                    } else{
                    
                        String missingPartNumber = String.format("Template Work Order is not available for BOM --> Part Number: %s Part Revision %s"
                                ,snBomUpper.getUlPartNumber(), snBomUpper.getUlPartRev());
                        agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, missingPartNumber, logs);
                    }
                
                }
            
            } catch (Exception ex) {
                lowerBomResponse = false;
                errorMessage = ex.getMessage();
                ex.printStackTrace();
                logExceptionForAgent(ex, agentLogExceptionPrefix, uniqueIdentifier, interfaceAgentLogDTO);
            }
        
            if (lowerBomResponse && explodeCurrentBom) {
                if(snBomLowerCountMap.containsKey(countingKey)) {
                    snBomLowerCountMap.put(countingKey, snBomLowerCountMap.get(countingKey) -1);
                }
                else {
                    snBomLowerCountMap.put(countingKey, stgBomlower.getLlQuantity().intValue() -1);
                    snBomLowerObjectMap.put(countingKey, snBomLower);
                }
            }
        } else {
            lowerBomResponse = true;
        }
    
        if (lowerBomResponse && !isNullorEmpty(recordStatus)) {
            String recordStatusMessage = String.format("Processing BOM record for Part: %s, Rev: %s, and Work Order: %s\n" +
                                                               "BOM LOWER Component: %s, ID: %s \n" +
                                                               "Status: %s"
                    ,snBomUpper.getUlPartNumber(), snBomUpper.getUlPartRev(), snBomUpper.getWorkOrder()
                    , snBomLower.getLlPartNumber(), snBomLower.getLlOrder(), recordStatus);
            agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,  recordStatusMessage);
        }
    
        stgBomlower.setLlPartRev(origStgLlPartRev);
        ErrorHandler.handleError(ErrorHandler.getStat(lowerBomResponse), errorMessage, stgBomlower);
        //TWJ-4417 Keeping record in staging table as active until date expired is met so we can remove it.
        boolean expireDateNotMet = lowerBomResponse && stgBomlower.getLlEffectEndDate() != null && stgBomlower.getLlEffectEndDate().compareTo(dateUtils.getCurrentUTCDate()) > 0 ;
        stgBomlower.setrStatus(lowerBomResponse ? expireDateNotMet ? "A" : "C" : "E");
        try {
            stgBomDAO.saveBomLower(stgBomlower, false, logId, agentInfo, logs);
            if(isNullorEmpty(errorMessage) && expireDateNotMet) {
                errorMessage = "expireDateNotMet";
            }
        } catch (Exception e) {
            errorMessage = e.getMessage();
            logExceptionForAgent(e, agentLogExceptionPrefix, uniqueIdentifier, interfaceAgentLogDTO);
        }
        if(!lowerBomResponse && "E".equals(stgBomUpper.getrStatus())){
            ErrorHandler.setStgTableError(EnumTypes.ERROR_CODE.INTERFACE_CHILD_FAILED, stgBomUpper);
        }

        try {
            updateUlRevForExistingLowerLevelBom(processedLowerBomRecordMap, snBomUpper, previousUlRev, snBomLowerCountMap);
        } catch (Exception e) {
            errorMessage = e.getMessage();
            logExceptionForAgent(e, agentLogExceptionPrefix, uniqueIdentifier, interfaceAgentLogDTO);
        }

        // This block explodes BOMs and inserts new lower records
        if (!snBomLowerObjectMap.isEmpty() && !updateExplodedBoms) {
            for (Map.Entry<String, SnBomLower> entry : snBomLowerObjectMap.entrySet()) {
                snBomLower = entry.getValue();
                uniqueIdentifier = "BOM Lower - Lower Id: " + snBomLower.getLlsn();
                int numberOfLowerToAdd = snBomLowerCountMap.get(entry.getKey());
                if (agentInfo.getMrpType().equals(EnumTypes.MRP_TYPE.DELTEK.getValue())) {
                    if (explodeBomForDeltekMap.containsKey(entry.getKey())
                                && "T".equalsIgnoreCase(snBomLower.getTraceBySerialNumber())) {
                        shouldExplodeBom = true;
                    } else {
                        shouldExplodeBom = false;
                    }
                }
                if (snBomLower != null && numberOfLowerToAdd > 0 && shouldExplodeBom &&
                            (!isNullorEmpty(snBomLower.getLlRefDesignator()) ||
                                     "T".equalsIgnoreCase(snBomLower.getTraceBySerialNumber()))) {
                    String llRefDesignator = shouldExplodeBom ? "N/A" : null;
                    snBomLower.setLlRefDesignator(llRefDesignator);
                    for (int addingLowerNo = 0; addingLowerNo < numberOfLowerToAdd; addingLowerNo++) {
                        SnBomLower newSnBomLower = new SnBomLower();
                        copyProperties(snBomLower, newSnBomLower, new String[]{"snBomLowerPk"});
                        newSnBomLower.setLlsn(itemDAO.getNext("SN_BOM_LOWER", businessUnit, "LLSN").getNextId());
                        try {
                            stgBomDAO.saveOrUpdate(newSnBomLower);
                        } catch (Exception e) {
                            errorMessage = e.getMessage();
                            logExceptionForAgent(e, agentLogExceptionPrefix, uniqueIdentifier, interfaceAgentLogDTO);
                        }
                    }
                }
            }
        }
        
        return errorMessage;
    }

    // keeping as commented out for backup
//    public Boolean processAgentBomForOracle(String businessUnit, AgentInfoDTO agentInfo, long logId)
//            throws Exception {
//        Boolean response = false;
//        Boolean lowerBomResponse = true;
//        List<AgentLogDTO> logs = new ArrayList<>();
//        try {
//            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Bom",
//                    logs);
//            Map<String, Boolean> processedLowerBomRecordMap = new HashMap<>();
//
//            List<StgBomUpper> stgBomUppers = stgBomDAO.getBomUppers(businessUnit);
//            OracleToQAOptions agentOptions = agentInfo.getInterfaceOptions().oracleToQAOptions;
//            for (StgBomUpper stgBomUpper : stgBomUppers) {
//
//                agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
//                        "Bom record: " + stgBomUpper.getUlPartNumber(), logs);
//                String errorMessage = null;
//
//                SnBomUpper snBomUpper = itemDAO.getsnBomUpper(stgBomUpper.getUlPartNumber(), stgBomUpper.getUlPartRev(),
//                        stgBomUpper.getWorkOrder(), stgBomUpper.getBomConfigId(), businessUnit);
//
//                Boolean newRecord = !(snBomUpper.getSnBomUpperPk() > 0L);
//                if ("A".equals(snBomUpper.getRStatus())) {
//
//                    if ("D".equals(stgBomUpper.getTransType()) && !newRecord) {
//                        snBomUpper.setRStatus("I");
//                    }
//                    String[] defaultProperties = {"attachmentGrp", "RStatus"};
//
//                    GItemMaster itemMaster = itemDAO.getItemMaster(stgBomUpper.getUlPartNumber(),
//                            stgBomUpper.getBusinessUnit());
//
//                    if (itemMaster == null) {
//                        String missingPartNumber = "Part Number " + stgBomUpper.getUlPartNumber() + " is missing";
//                        agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.WARNING,
//                                missingPartNumber, logs);
//                        ErrorHandler.handleError(EnumTypes.AGENT_STAT.WARNING, missingPartNumber, stgBomUpper);
//                        errorMessage = setErrorStatusInStgBomUpper(logId, logs, stgBomUpper, agentInfo,
//                                "InterfaceToTipQaDAO.processAgentBom Exception: ");
//
//                        continue;
//                    }
//
//                    BigDecimal previousUlRev = BigDecimal.ONE;
//
//                    if (newRecord) {
//                        ZNextId zNextIdSnUpperLevel = itemDAO.getNext("SN_BOM_UPPER", businessUnit, "ULSN");
//                        snBomUpper.setUlsn(zNextIdSnUpperLevel.getNextId());
//                        snBomUpper.setUlRev(previousUlRev);
//                        snBomUpper.setAttachmentGrp(0);
//                        snBomUpper.setBomRevision(1L);
//
//                    } else {
//                        previousUlRev = snBomUpper.getUlRev();
//                        // deactivate the existing revision
//                        if ("A".equals(stgBomUpper.getTransType())) {
//                            SnBomUpper snBomUpperOld = new SnBomUpper();
//                            copyProperties(snBomUpper, snBomUpperOld);
//                            snBomUpper.setSnBomUpperPk(0L);
//                            snBomUpperOld.setRStatus("I");
//                            try {
//                                response = stgBomDAO.saveOrUpdate(snBomUpperOld);
//                            } catch (Exception ex) {
//                                response = false;
//                                errorMessage = ex.getMessage();
//                                String stackTrace = AgentUtil.getStackTraceMessage(ex);
//                                agentLog.addAgentLogDetails(agentInfo, logId,
//                                        EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
//                                        "InterfaceToTipQaDAO.processAgentBom Exception: " + ex.getMessage(), logs,
//                                        stackTrace);
//                                setErrorStatusInStgBomUpper(logId, logs, stgBomUpper, agentInfo,
//                                        "InterfaceToTipQaDAO.processAgentBom Exception ");
//                                logger.error(ex);
//                                continue;
//                            }
//                        }
//                        snBomUpper.setUlRev(snBomUpper.getUlRev().add(new BigDecimal("0.001")));
//                        Long rev = snBomUpper.getBomRevision() != null ? snBomUpper.getBomRevision() : 0L;
//                        snBomUpper.setBomRevision(rev + 1);
//                    }
//
//                    snBomUpper.setLineReplaceableUnit(itemMaster.getLineReplaceableUnit());
//                    snBomUpper.setCustomerReportable(itemMaster.getCustomerReportable());
//                    snBomUpper.setDateModified(dateUtils.getCurrentUTCDate());
//                    snBomUpper.setWhoModified(EnumTypes.LOG_MESSAGE.SYSTEM.getValue());
//                    applyOverwriteSettings(logId, agentInfo, stgBomUpper, snBomUpper, newRecord, new HashMap<>(),
//                            defaultProperties);
//
//                    try {
//                        response = stgBomDAO.saveOrUpdate(snBomUpper);
//                    } catch (Exception ex) {
//                        response = false;
//                        errorMessage = ex.getMessage();
//                        String stackTrace = AgentUtil.getStackTraceMessage(ex);
//                        agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
//                                "InterfaceToTipQaDAO.processAgentBom Exception: " + ex.getMessage(), logs, stackTrace);
//                        setErrorStatusInStgBomUpper(logId, logs, stgBomUpper, agentInfo,
//                                "InterfaceToTipQaDAO.processAgentBom Exception: ");
//                        logger.error(ex);
//                        continue;
//                    }
//
//                    SnBomLower snBomLower = null;
//
//                    Map<String, SnBomLower> snBomLowerObjectMap = new HashMap<>();
//                    Map<String, Integer> snBomLowerCountMap = new HashMap<>();
//
//                    //process lower
//                    List<StgBomLower> stgBomLowers = stgBomDAO.getBomLowers(businessUnit, stgBomUpper.getBomUpperId());
//                    for (StgBomLower stgBomlower : stgBomLowers) {
//                        Long hostItemId = null;
//                        errorMessage = null;
//                        if ("ORACLE".equals(agentInfo.getMrpType())) {
//                            hostItemId = 0L;
//                        }
//
//                        GItemMaster itemMasterForBom = itemDAO.getItemMaster(stgBomlower.getLlPartNumber(),
//                                businessUnit);
//
//                        if (itemMasterForBom == null) {
//                            String missingPartNumber = "Part Number " + stgBomlower.getLlPartNumber() + " is missing";
//                            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.WARNING,
//                                    missingPartNumber, logs);
//                            stgBomlower.setrStatus("E");
//                            ErrorHandler.handleError(EnumTypes.AGENT_STAT.WARNING, missingPartNumber, stgBomlower);
//
//                            try {
//                                stgBomDAO.saveBomLower(stgBomlower, false, logId, agentInfo, logs);
//                            } catch (Exception e) {
//                                errorMessage = e.getMessage();
//                                String stackTrace = AgentUtil.getStackTraceMessage(e);
//                                agentLog.addAgentLogDetails(agentInfo, logId,
//                                        EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
//                                        "InterfaceToTipQaDAO.processAgentBom Exception: " + e.getMessage(), logs,
//                                        stackTrace);
//                                logger.error(e);
//                            }
//
//                            continue;
//                        }
//
//                        String origStgLlPartRev = stgBomlower.getLlPartRev();
//
//                        if (stgBomlower.getLlPartRev() == null && "D".equals(stgBomlower.getTransType())) {
//                            stgBomlower.setLlPartRev(itemMasterForBom.getPartRevision());
//                        }
//                        boolean refDegNA = !isNull(agentOptions) && agentInfo.getMrpType().equals(
//                                EnumTypes.MRP_TYPE.ORACLE.getValue()) && agentOptions.explodeBOM && isNullorEmpty(
//                                stgBomlower.getLlRefDesignator());
//
//                        snBomLower = itemDAO.getsnBomLower(snBomUpper.getUlsn(), previousUlRev,
//                                stgBomlower.getLlPartNumber(), stgBomlower.getLlOrder(), businessUnit,
//                                refDegNA ? "N/A" : stgBomlower.getLlRefDesignator(), hostItemId,
//                                stgBomlower.getLlPartRev());
//
//                        String bomLowerKey = stgBomDAO.getKeyForLowerBomMap(snBomUpper, previousUlRev, hostItemId,
//                                stgBomlower, null);
//                        processedLowerBomRecordMap.putIfAbsent(bomLowerKey, true);
//
//                        Boolean newLowerRecord = !(snBomLower.getSnBomLowerPk() > 0L);
//
//                        if (agentOptions.explodeBOM && stgBomlower.getLlRefDesignator() != null && newLowerRecord) {
//                            snBomLower = itemDAO.getsnBomLower(snBomUpper.getUlsn(), previousUlRev,
//                                    stgBomlower.getLlPartNumber(), stgBomlower.getLlOrder(), businessUnit, "N/A",
//                                    hostItemId, stgBomlower.getLlPartRev());
//                            snBomLower.setLlRefDesignator(stgBomlower.getLlRefDesignator());
//                        }
//
//                        String[] lowerPropertiesToSkip = {"traceByDateCode", "traceByHeatCode", "traceByLotCode",
//                        "traceByReceiverNumber", "traceBySerialNumber", "traceByUid", "traceByWorkOrder",
//                        "traceByTraceCode"};
//
//                        Boolean shouldProcessSnLower = "A".equals(stgBomlower.getrStatus()) && (!"D".equals(
//                                stgBomlower.getTransType()) || stgBomlower.getLlRefDesignator() != null);
//
//                        if (shouldProcessSnLower) {
//
//                            snBomLower = stgBomDAO.setLowerBomValueFromItemMaster(snBomLower, itemMasterForBom);
//                            snBomLower.setLlUlsn(snBomUpper.getUlsn());
//                            snBomLower.setUlRev(snBomUpper.getUlRev());
//                            snBomLower.setWorkOrder(snBomUpper.getWorkOrder());
//                            snBomLower.setLlPnRev(stgBomlower.getLlPartRev());
//
//                            if (newLowerRecord) {
//                                if ("ORACLE".equals(agentInfo.getMrpType())) {
//                                    snBomLower.setHostItemid(hostItemId);
//                                }
//
//                                ZNextId zNextIdSnLowerLevel = itemDAO.getNext("SN_BOM_LOWER", businessUnit, "LLSN");
//                                snBomLower.setLlsn(zNextIdSnLowerLevel.getNextId());
//                            } else {
//                                String[] lowerNullPropertyNames = getNullPropertyNames(stgBomlower);
//                                String[] defaultLowerProperties = {"itemType", "llComponentRelease",
//                                "softwareRequired", "softwareType", "timeControlledItem", "attachmentGrp"};
//                                lowerPropertiesToSkip = Stream.concat(Arrays.stream(lowerNullPropertyNames),
//                                        Arrays.stream(defaultLowerProperties)).toArray(String[]::new);
//                            }
//
//                            copyProperties(stgBomlower, snBomLower, lowerPropertiesToSkip);
//                            boolean explodeBom = ((agentOptions.explodeBOM && !isNullorEmpty(
//                                    snBomLower.getLlRefDesignator())) || "T".equalsIgnoreCase(
//                                    snBomLower.getTraceBySerialNumber()));
//                            if (refDegNA || (explodeBom && !newLowerRecord && "D".equals(stgBomlower.getTransType()))) {
//                                snBomLower.setLlRefDesignator("N/A");
//                            }
//                            if (explodeBom) {
//                                snBomLower.setLlQuantity(BigDecimal.ONE);
//                            }
//
//                            try {
//                                lowerBomResponse = stgBomDAO.saveOrUpdate(snBomLower);
//                            } catch (Exception ex) {
//                                lowerBomResponse = false;
//                                errorMessage = ex.getMessage();
//                                String stackTrace = AgentUtil.getStackTraceMessage(ex);
//                                agentLog.addAgentLogDetails(agentInfo, logId,
//                                        EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
//                                        "InterfaceToTipQaDAO.processAgentBom Exception: " + ex.getMessage(), logs,
//                                        stackTrace);
//                                logger.error(ex);
//                            }
//
//                            if (lowerBomResponse && explodeBom) {
//                                String countingKey = stgBomDAO.getKeyForCountingLowerBomMap(snBomUpper, stgBomlower,
//                                        snBomLower, hostItemId);
//                                if (snBomLowerCountMap.containsKey(countingKey)) {
//                                    snBomLowerCountMap.put(countingKey, snBomLowerCountMap.get(countingKey) - 1);
//                                } else {
//                                    snBomLowerCountMap.put(countingKey, stgBomlower.getLlQuantity().intValue() - 1);
//                                    snBomLowerObjectMap.put(countingKey, snBomLower);
//                                }
//                            }
//                        } else {
//                            lowerBomResponse = true;
//                        }
//
//                        stgBomlower.setLlPartRev(origStgLlPartRev);
//                        ErrorHandler.handleError(ErrorHandler.getStat(lowerBomResponse), errorMessage, stgBomlower);
//                        stgBomlower.setrStatus(lowerBomResponse ? "C" : "E");
//
//                        try {
//                            stgBomDAO.saveBomLower(stgBomlower, false, logId, agentInfo, logs);
//                        } catch (Exception e) {
//                            errorMessage = e.getMessage();
//                            String stackTrace = AgentUtil.getStackTraceMessage(e);
//                            agentLog.addAgentLogDetails(agentInfo, logId,
//                                    EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
//                                    "InterfaceToTipQaDAO.processAgentBom Exception: " + e.getMessage(), logs,
//                                    stackTrace);
//                            logger.error(e);
//                        }
//                    }
//
//                    try {
//                        updateUlRevForExistingLowerLevelBom(processedLowerBomRecordMap, snBomUpper, previousUlRev,
//                                snBomLowerCountMap);
//                    } catch (Exception e) {
//                        errorMessage = e.getMessage();
//                        String stackTrace = AgentUtil.getStackTraceMessage(e);
//                        agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
//                                "InterfaceToTipQaDAO.processAgentBom Exception: " + e.getMessage(), logs, stackTrace);
//                        logger.error(e);
//                    }
//
//                    if (!snBomLowerObjectMap.isEmpty()) {
//                        for (Map.Entry<String, SnBomLower> entry : snBomLowerObjectMap.entrySet()) {
//                            snBomLower = entry.getValue();
//                            int numberOfLowerToAdd = snBomLowerCountMap.get(entry.getKey());
//                            if (snBomLower != null && numberOfLowerToAdd > 0 && ((agentOptions.explodeBOM && !isNullorEmpty(
//                                    snBomLower.getLlRefDesignator())) || "T".equals(
//                                    snBomLower.getTraceBySerialNumber()))) {
//                                String llRefDesignator = agentOptions.explodeBOM ? "N/A" : null;
//                                snBomLower.setLlRefDesignator(llRefDesignator);
//                                for (int addingLowerNo = 0; addingLowerNo < numberOfLowerToAdd; addingLowerNo++) {
//                                    SnBomLower newSnBomLower = new SnBomLower();
//                                    copyProperties(snBomLower, newSnBomLower, new String[]{"snBomLowerPk"});
//                                    newSnBomLower.setLlsn(
//                                            itemDAO.getNext("SN_BOM_LOWER", businessUnit, "LLSN").getNextId());
//                                    try {
//                                        stgBomDAO.saveOrUpdate(newSnBomLower);
//                                    } catch (Exception e) {
//                                        errorMessage = e.getMessage();
//                                        String stackTrace = AgentUtil.getStackTraceMessage(e);
//                                        agentLog.addAgentLogDetails(agentInfo, logId,
//                                                EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
//                                                "InterfaceToTipQaDAO.processAgentBom Exception: " + e.getMessage(),
//                                                logs, stackTrace);
//                                        logger.error(e);
//                                    }
//                                }
//                            }
//                        }
//                    }
//                }
//                ErrorHandler.handleError(ErrorHandler.getStat(response), errorMessage, stgBomUpper);
//                stgBomUpper.setrStatus(response ? "C" : "E");
//
//                try {
//                    stgBomDAO.saveBomUpper(stgBomUpper, false, logId, agentInfo, logs);
//                } catch (Exception e) {
//                    String stackTrace = AgentUtil.getStackTraceMessage(e);
//                    agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
//                            "InterfaceToTipQaDAO.processAgentBom Exception: " + e.getMessage(), logs, stackTrace);
//                    logger.error(e);
//                }
//
//            }
//            response = true;
//
//        } catch (Exception e) {
//            String stackTrace = AgentUtil.getStackTraceMessage(e);
//            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
//                    "InterfaceToTipQaDAO.processAgentBom Exception: " + e.getMessage(), logs, stackTrace);
//            logger.error(e);
//        } finally {
//            agentLog.pushAgentLog(logs, true);
//            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed BOM");
//        }
//        return response;
//    }

    private String setErrorStatusInStgBomUpper(long logId, List<AgentLogDTO> logs, StgBomUpper stgBomUpper,
                                               AgentInfoDTO agentInfo, String logExtraMessage) {
        String errorMessage = null;
        stgBomUpper.setrStatus("E");
        try {
            stgBomDAO.saveBomUpper(stgBomUpper, false, logId, agentInfo, logs);
        } catch (Exception ex) {
            errorMessage = ex.getMessage();
            String stackTrace = AgentUtil.getStackTraceMessage(ex);
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    logExtraMessage + ex.getMessage(), logs, stackTrace);
            logger.error(ex);
        }
        return errorMessage;
    }

    // keeping as commented out for backup
//    public Boolean processAgentBomForDeltek(String businessUnit, AgentInfoDTO agentInfo, long logId) throws Exception {
//        Boolean response = false;
//        Boolean lowerBomResponse = false;
//        List<AgentLogDTO> logs = new ArrayList<>();
//        try {
//            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Bom",
//                    logs);
//            Map<String, Boolean> processedLowerBomRecordMap = new HashMap<>();
//
//            List<StgBomUpper> stgBomUppers = stgBomDAO.getBomUppers(businessUnit);
//            for (StgBomUpper stgBomUpper : stgBomUppers) {
//
//                agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
//                        "Bom record: " + stgBomUpper.getUlPartNumber(), logs);
//                String errorMessage = null;
//
//                SnBomUpper snBomUpper = itemDAO.getsnBomUpper(stgBomUpper.getUlPartNumber(), stgBomUpper.getUlPartRev(),
//                        stgBomUpper.getWorkOrder(), stgBomUpper.getBomConfigId(), businessUnit);
//
//                Boolean newRecord = !(snBomUpper.getSnBomUpperPk() > 0L);
//                if ("A".equals(snBomUpper.getRStatus())) {
//
//                    if ("D".equals(stgBomUpper.getTransType()) && !newRecord) {
//                        snBomUpper.setRStatus("I");
//                    }
//                    String[] defaultProperties = {"attachmentGrp", "RStatus"};
//
//                    GItemMaster itemMaster = itemDAO.getItemMaster(stgBomUpper.getUlPartNumber(),
//                            stgBomUpper.getBusinessUnit());
//
//                    if (itemMaster == null) {
//                        String missingPartNumber = "Part Number " + stgBomUpper.getUlPartNumber() + " is missing";
//                        agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.WARNING,
//                                missingPartNumber, logs);
//                        stgBomUpper.setrStatus("E");
//                        ErrorHandler.handleError(EnumTypes.AGENT_STAT.WARNING, missingPartNumber, stgBomUpper);
//                        try {
//                            stgBomDAO.saveBomUpper(stgBomUpper, false, logId, agentInfo, logs);
//                        } catch (Exception ex) {
//                            response = false;
//                            errorMessage = ex.getMessage();
//                            String stackTrace = AgentUtil.getStackTraceMessage(ex);
//                            agentLog.addAgentLogDetails(agentInfo, logId,
//                                    EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
//                                    "InterfaceToTipQaDAO.processAgentBom Exception: " + ex.getMessage(), logs,
//                                    stackTrace);
//                            logger.error(ex);
//                        }
//
//                        continue;
//                    }
//
//                    snBomUpper.setLineReplaceableUnit(itemMaster.getLineReplaceableUnit());
//                    snBomUpper.setCustomerReportable(itemMaster.getCustomerReportable());
//
//                    BigDecimal previousUlRev = BigDecimal.ONE;
//
//                    if (newRecord) {
//                        ZNextId zNextIdSnUpperLevel = itemDAO.getNext("SN_BOM_UPPER", businessUnit, "ULSN");
//                        snBomUpper.setUlsn(zNextIdSnUpperLevel.getNextId());
//                        snBomUpper.setUlRev(previousUlRev);
//                        snBomUpper.setAttachmentGrp(0);
//
//                    } else {
//                        previousUlRev = snBomUpper.getUlRev();
//                        snBomUpper.setUlRev(snBomUpper.getUlRev().add(new BigDecimal("0.001")));
//                    }
//
//
//                    applyOverwriteSettings(logId, agentInfo, stgBomUpper, snBomUpper, newRecord, new HashMap<>(),
//                            defaultProperties);
//
//                    try {
//                        response = stgBomDAO.saveOrUpdate(snBomUpper);
//                    } catch (Exception ex) {
//                        response = false;
//                        errorMessage = ex.getMessage();
//                        String stackTrace = AgentUtil.getStackTraceMessage(ex);
//                        agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
//                                "InterfaceToTipQaDAO.processAgentBom Exception: " + ex.getMessage(), logs, stackTrace);
//                        logger.error(ex);
//                    }
//
//                    SnBomLower snBomLower = null;
//
//                    //process lower
//                    List<StgBomLower> stgBomLowers = stgBomDAO.getBomLowers(businessUnit, stgBomUpper.getBomUpperId());
//                    for (StgBomLower stgBomlower : stgBomLowers) {
//                        Long hostItemId = null;
//                        errorMessage = null;
//
//                        snBomLower = itemDAO.getsnBomLower(snBomUpper.getUlsn(), previousUlRev,
//                                stgBomlower.getLlPartNumber(), stgBomlower.getLlOrder(), businessUnit,
//                                stgBomlower.getLlRefDesignator(), hostItemId, stgBomlower.getLlPartRev());
//
//                        String bomLowerKey = stgBomDAO.getKeyForLowerBomMap(snBomUpper, previousUlRev, hostItemId,
//                                stgBomlower, null);
//
//                        processedLowerBomRecordMap.putIfAbsent(bomLowerKey, true);
//
//                        Boolean newLowerRecord = !(snBomLower.getSnBomLowerPk() > 0L);
//
//                        String[] lowerPropertiesToSkip = {"traceByDateCode", "traceByHeatCode", "traceByLotCode",
//                        "traceByReceiverNumber", "traceBySerialNumber", "traceByUid", "traceByWorkOrder",
//                        "traceByTraceCode"};
//
//                        Boolean shouldProcessSnLower = "A".equals(stgBomlower.getrStatus()) && (!"D".equals(
//                                stgBomlower.getTransType()) || stgBomlower.getLlRefDesignator() != null);
//
//
//                        if (shouldProcessSnLower) {
//
//                            GItemMaster itemMasterForBom = itemDAO.getItemMaster(stgBomlower.getLlPartNumber(),
//                                    businessUnit);
//
//                            if (itemMasterForBom == null) {
//                                String missingPartNumber = "Part Number " + stgBomlower.getLlPartNumber() + " is " +
//                                 "missing";
//                                agentLog.addAgentLogDetails(agentInfo, logId,
//                                        EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.WARNING, missingPartNumber, logs);
//                                stgBomlower.setrStatus("E");
//                                ErrorHandler.handleError(EnumTypes.AGENT_STAT.WARNING, missingPartNumber, stgBomlower);
//
//                                try {
//                                    stgBomDAO.saveBomLower(stgBomlower, false, logId, agentInfo, logs);
//                                } catch (Exception e) {
//                                    errorMessage = e.getMessage();
//                                    String stackTrace = AgentUtil.getStackTraceMessage(e);
//                                    agentLog.addAgentLogDetails(agentInfo, logId,
//                                            EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
//                                            "InterfaceToTipQaDAO.processAgentBom Exception: " + e.getMessage(), logs,
//                                            stackTrace);
//                                    logger.error(e);
//                                }
//
//                                continue;
//                            }
//
//                            snBomLower = stgBomDAO.setLowerBomValueFromItemMaster(snBomLower, itemMasterForBom);
//                            snBomLower.setLlUlsn(snBomUpper.getUlsn());
//                            snBomLower.setUlRev(snBomUpper.getUlRev());
//                            snBomLower.setWorkOrder(snBomUpper.getWorkOrder());
//                            snBomLower.setLlPnRev(stgBomlower.getLlPartRev());
//
//                            if (newLowerRecord) {
//                                if ("ORACLE".equals(agentInfo.getMrpType())) {
//                                    snBomLower.setHostItemid(hostItemId);
//                                }
//
//                                ZNextId zNextIdSnLowerLevel = itemDAO.getNext("SN_BOM_LOWER", businessUnit, "LLSN");
//                                snBomLower.setLlsn(zNextIdSnLowerLevel.getNextId());
//                            } else {
//                                String[] lowerNullPropertyNames = getNullPropertyNames(stgBomlower);
//                                String[] defaultLowerProperties = {"itemType", "llComponentRelease",
//                                "softwareRequired", "softwareType", "timeControlledItem", "attachmentGrp"};
//                                lowerPropertiesToSkip = Stream.concat(Arrays.stream(lowerPropertiesToSkip),
//                                        Arrays.stream(lowerNullPropertyNames)).toArray(String[]::new);
//                                lowerPropertiesToSkip = Stream.concat(Arrays.stream(lowerPropertiesToSkip),
//                                        Arrays.stream(defaultLowerProperties)).toArray(String[]::new);
//                            }
//
//                            copyProperties(stgBomlower, snBomLower, lowerPropertiesToSkip);
//
//                            try {
//                                lowerBomResponse = stgBomDAO.saveOrUpdate(snBomLower);
//                            } catch (Exception ex) {
//                                lowerBomResponse = false;
//                                errorMessage = ex.getMessage();
//                                String stackTrace = AgentUtil.getStackTraceMessage(ex);
//                                agentLog.addAgentLogDetails(agentInfo, logId,
//                                        EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
//                                        "InterfaceToTipQaDAO.processAgentBom Exception: " + ex.getMessage(), logs,
//                                        stackTrace);
//                                logger.error(ex);
//                            }
//                        }
//
//                        ErrorHandler.handleError(ErrorHandler.getStat(lowerBomResponse), errorMessage, stgBomlower);
//                        stgBomlower.setrStatus(lowerBomResponse ? "C" : "E");
//
//                        try {
//                            stgBomDAO.saveBomLower(stgBomlower, false, logId, agentInfo, logs);
//                        } catch (Exception e) {
//                            errorMessage = e.getMessage();
//                            String stackTrace = AgentUtil.getStackTraceMessage(e);
//                            agentLog.addAgentLogDetails(agentInfo, logId,
//                                    EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
//                                    "InterfaceToTipQaDAO.processAgentBom Exception: " + e.getMessage(), logs,
//                                    stackTrace);
//                            logger.error(e);
//                        }
//                    }
//                    try {
//                        updateUlRevForExistingLowerLevelBom(processedLowerBomRecordMap, snBomUpper, previousUlRev);
//
//                    } catch (Exception e) {
//                        errorMessage = e.getMessage();
//                        String stackTrace = AgentUtil.getStackTraceMessage(e);
//                        agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
//                                "InterfaceToTipQaDAO.processAgentBom Exception: " + e.getMessage(), logs, stackTrace);
//                        logger.error(e);
//                    }
//
//                }
//                ErrorHandler.handleError(ErrorHandler.getStat(response), errorMessage, stgBomUpper);
//                stgBomUpper.setrStatus(response ? "C" : "E");
//
//                try {
//                    stgBomDAO.saveBomUpper(stgBomUpper, false, logId, agentInfo, logs);
//                } catch (Exception e) {
//                    String stackTrace = AgentUtil.getStackTraceMessage(e);
//                    agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
//                            "InterfaceToTipQaDAO.processAgentBom Exception: " + e.getMessage(), logs, stackTrace);
//                    logger.error(e);
//                }
//
//            }
//            response = true;
//
//        } catch (Exception e) {
//            String stackTrace = AgentUtil.getStackTraceMessage(e);
//            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
//                    "InterfaceToTipQaDAO.processAgentBom Exception: " + e.getMessage(), logs, stackTrace);
//            logger.error(e);
//        } finally {
//            agentLog.pushAgentLog(logs, true);
//            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed BOM");
//        }
//        return response;
//    }

    public List<String> getHibernatePropertyList(Object obj, List<String> objectProperties) {
        MetamodelImplementor metamodel = (MetamodelImplementor) sessionFactory.getMetamodel();
        AbstractEntityPersister abstractEntityPersister = ((AbstractEntityPersister) metamodel.entityPersister(obj.getClass()));
//        AbstractEntityPersister abstractEntityPersister = (AbstractEntityPersister) sessionFactory.getClassMetadata(
//                obj.getClass());
        String[] propertyNames = abstractEntityPersister.getPropertyNames();
        List<String> propertyNameList = new ArrayList<>();
        Collections.addAll(propertyNameList, propertyNames);
        Type type = abstractEntityPersister.getIdentifierType();
        if (type.getClass().getName().equals("org.hibernate.type.EmbeddedComponentType")) {
            String[] keyPropertyNameList = (abstractEntityPersister).getPropertyNames();
            Collections.addAll(propertyNameList, keyPropertyNameList);
        } else {
            String keyPropertyName = abstractEntityPersister.getIdentifierPropertyName();
            propertyNameList.add(keyPropertyName);
        }

        return propertyNameList;
    }

    /*Returns a map of DbFieldNames to ClassProperties*/
    public Map<String, String> getDbColToClassProp(Object obj, List<String> objectProperties) {
        Map<String, String> result = new HashMap<>();
        List<String> propertyNameList = getHibernatePropertyList(obj, objectProperties);
        MetamodelImplementor metamodel = (MetamodelImplementor) sessionFactory.getMetamodel();
        AbstractEntityPersister aep = ((AbstractEntityPersister) metamodel.entityPersister(obj.getClass()));

        try {
            String dbField;
            for (String prop : objectProperties) {
                try {
                    if (propertyNameList.contains(prop)) {
                        dbField = aep.getPropertyColumnNames(prop)[0];
                        result.put(dbField, prop);

                        String colReplace = dbField.replace("\"",
                                "");   //Remove the quotes, we need PART_NUMBER, not "PART_NUMBER"
                        colReplace = colReplace.replace("[",
                                "");       //Remove the [, we need PART_NUMBER, not [PART_NUMBER
                        colReplace = colReplace.replace("]",
                                "");       //Remove the ], we need PART_NUMBER, not PART_NUMBER]
                        result.put(colReplace, prop);
                    }
                } catch (Exception e) {
                    e.printStackTrace();
                }
            }
        } catch (Exception e) {
            e.printStackTrace();
        }
        return result;
    }

    /*Returns declared properties of a object including inherited properties*/
    public List<String> getObjectProperties(Object obj) {
        List<String> result = new ArrayList<>();
        try {
            Class curClass = obj.getClass();
            while (!curClass.getSimpleName().equals("Object")) {
                Field[] fields = curClass.getDeclaredFields();
                for (Field field : fields) {
                    result.add(field.getName());
                }
                curClass = curClass.getSuperclass();
            }
        } catch (Exception e) {
            e.printStackTrace();
        }
        return result;
    }

    /*Return a map of properties to setter/getter method index in Method array
        returns getter method if methodType = get and
        setter method if methodType = set
    * */
    public Map<String, Method> getPropToMethod(List<String> properties, Method methods[], String methodType) {
        Map<String, Method> result = new HashMap<>();
        try {
            String methodName;
            methodType = methodType.substring(0, 3);
            for (String prop : properties) {
                for (Method method : methods) {
                    methodName = method.getName();
                    if (Objects.equals((methodType + prop).toLowerCase(), methodName.toLowerCase())) {
                        result.put(prop, method);
                        break;
                    }
                }
            }
        } catch (Exception e) {
            e.printStackTrace();
        }
        return result;
    }

    /*
     * returns an arrayList from an array
     * */
    public List<String> getMergedArrayList(String[] arr) {
        List<String> result = new ArrayList<>();
        try {
            for (int i = 0; i < arr.length; i++) {
                if (arr[i] == null) {
                    continue;
                }
                if (arr[i].length() == 0) {
                    continue;
                }
                result.add(arr[i]);
            }
        } catch (Exception e) {
            e.printStackTrace();
        }
        return result;
    }

    public Long getAllowType(List<GAgentOverwriteSettings> Settings, String propName) {
        Long result = 2L;/*DO_NOT_ALLOW*/
        try {
            for (GAgentOverwriteSettings settings : Settings) {
                if (settings.getOverwriteField().equals(propName)) {
                    return settings.getOverwriteSetting();
                }
            }
        } catch (Exception e) {
            e.printStackTrace();
        }
        return result;
    }

    /*
     * apply overwriteSettings and copies properties from source to
     * target except properties in properties to skip
     *
     * missMatchProperties: maps sourceProperties to targetProperties
     * */
    public void applyOverwriteSettings(Long logId, AgentInfoDTO agentInfo, Object source, Object target,
                                       Boolean newRecord, Map<String, String> missMatchProperties,
                                       String[] propertiesToSkip) throws IOException, SQLException {
        String propertyName = null;
        String overwriteField = null;

        try {
            String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);
            Map<String, Boolean> timezoneConversionPropertyMap = getTimeZoneConversionFields(target);
            List<String> sourceObjectProperties = getObjectProperties(source);
            List<String> targetObjectProperties = getObjectProperties(target);
            List<String> mergedPropertiesToSkip = propertiesToSkip == null ? new ArrayList<>() : getMergedArrayList(
                    propertiesToSkip);
            List<GAgentOverwriteSettings> overwriteSettings = interfaceService.getAgentOverwriteSettings(
                    agentInfo.getInterfaceType(), agentInfo.getAgentType(), agentInfo.getBusinessUnit(), agentInfo.getMrpType());

            overwriteSettings.add(getOverWriteSettingForHostLastImportDate());
            Map<String, String> mapDbColToClassProp = getDbColToClassProp(target, targetObjectProperties);

            Method sourceMethods[] = source.getClass().getMethods();
            Method targetMethods[] = target.getClass().getMethods();

            Map<String, Method> mapSourcePropToGetterMethod = getPropToMethod(sourceObjectProperties, sourceMethods,
                    "get");
            Map<String, Method> mapTargetPropToSetterMethod = getPropToMethod(targetObjectProperties, targetMethods,
                    "set");

            Long ALLOW = 0L;
            Long ALLOW_EXCEPT_NULL = 1L;

            //copying RStatus for new record
            if(newRecord) {
                String[] rStatusPropertyNames = {"RStatus", "rStatus" };
                for(String property : rStatusPropertyNames) {
                    if(mapSourcePropToGetterMethod.containsKey(property)
                                && mapTargetPropToSetterMethod.containsKey(property)
                                && !mergedPropertiesToSkip.contains(property) ) {
                        Object sourcePropertyValue = mapSourcePropToGetterMethod.get(property).invoke(source);
                        mapTargetPropToSetterMethod.get(property).invoke(target, sourcePropertyValue);
                    }
                }
            }

            mergedPropertiesToSkip.add("rStatus");
            mergedPropertiesToSkip.add("RStatus");

            for (GAgentOverwriteSettings settings : overwriteSettings) {

                overwriteField = settings.getOverwriteField();

                propertyName = mapDbColToClassProp.get(overwriteField);

                if (sourceObjectProperties.indexOf(propertyName) == -1) {
                    /*property not found in source Object*/
                    continue;
                }

                Long allowType = settings.getOverwriteSetting();
                Object propertyValue =  mapSourcePropToGetterMethod.get(propertyName).invoke(source);
                if(propertyValue != null && propertyValue.getClass().equals(Timestamp.class) && timezoneConversionPropertyMap.containsKey(propertyName)) {
                    propertyValue = dateUtils.convertToUTCTimezone((Date) propertyValue, interfaceTimeZoneId);
                }
                if (mergedPropertiesToSkip.indexOf(propertyName) != -1) { //DO_NOT_ALLOW is also handled as code will skip the else conditions
                    continue;
                } else if (allowType == ALLOW || newRecord) {
                    mapTargetPropToSetterMethod.get(propertyName).invoke(target, propertyValue);
                } else if (allowType == ALLOW_EXCEPT_NULL && propertyValue != null) {
                    mapTargetPropToSetterMethod.get(propertyName).invoke(target, propertyValue);
                }
                mergedPropertiesToSkip.add(propertyName);
            }

            /*missMatchProperties: Stg properties to base properties map*/
            if (!missMatchProperties.isEmpty()) {
                Map<String, String> mapTargetPropToDbCol = new HashMap<>();
                for (String key : mapDbColToClassProp.keySet()) {
                    /*recheck this code*/
                    mapTargetPropToDbCol.put(mapDbColToClassProp.get(key), key);
                }
                for (String stgPropName : missMatchProperties.keySet()) {
                    String basePropName = missMatchProperties.get(stgPropName);
                    Long allowType = getAllowType(overwriteSettings, mapTargetPropToDbCol.get(basePropName));
                    mergedPropertiesToSkip.add(stgPropName);
                    if (allowType == ALLOW || newRecord) {
                        if (mapSourcePropToGetterMethod.get(stgPropName).invoke(source) == null) {
                            mapTargetPropToSetterMethod.get(basePropName).invoke(target, (Object) null);
                        } else {
                            mapTargetPropToSetterMethod.get(basePropName).invoke(target,
                                    mapSourcePropToGetterMethod.get(stgPropName).invoke(source));
                        }
                    } else if (allowType == ALLOW_EXCEPT_NULL && (mapSourcePropToGetterMethod.get(stgPropName).invoke(
                            source) != null)) {
                        mapTargetPropToSetterMethod.get(basePropName).invoke(target,
                                mapSourcePropToGetterMethod.get(stgPropName).invoke(source));

                    }
                }
            }
            copyProperties(source, target, mergedPropertiesToSkip.toArray(new String[mergedPropertiesToSkip.size()]));
        } catch (Exception e) {
            String stackTrace = AgentUtil.getStackTraceMessage(e);
            agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceToTipQaDAO.applyOverwriteSettings Exception: " + e.getMessage(), stackTrace);
            logger.error("Property Name: " + propertyName + ", OverwriteField: "+overwriteField);
            logger.error("Source : " +source.toString());
            logger.error("Target : " +target.toString());
            logger.error(e);
        }
    }


    public Boolean processAgentCommodity(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        Boolean response = false;
        List<AgentLogDTO> logs = interfaceAgentLogDTO.getLogs();
        int agentRecordProcessCount = 0;
        String uniqueIdentifier = "";
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        long logId = interfaceAgentLogDTO.getLogId();
        String businessUnit = agentInfo.getBusinessUnit();

        try {
            agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                    "Started Commodity");
            //OracleToQAOptions agentOptions = agentInfo.getInterfaceOptions().oracleToQAOptions;

            List<StgCommCode> stgCommodities = stgCommCodeDAO.getCommodities(businessUnit);
            if(stgCommodities != null) {
                agentRecordProcessCount = stgCommodities.size();
            }
            for (StgCommCode stgCommodity : stgCommodities) {
                if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                    break;
                }
                uniqueIdentifier = "Commodity Code record - Comm Ref Num: " + stgCommodity.getCommRefNum();
                String errorMessage = null;
                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, uniqueIdentifier, logs);
                List<String> buList = new ArrayList<String>(1);
                buList.add(businessUnit);
                GCommCode commodity = stgCommCodeDAO.getCommodityCode(buList, stgCommodity.getCommRefNum());
                Boolean newRecord = !(commodity.getGCommCodePk() > 0L);

                    /** transType -
                     A=Add
                     U=Update - If the record does not exist, then it will act as an "A" (add).
                     D=Delete
                     */
                    commodity.setRStatus("A");
                    if ("D".equals(stgCommodity.getTransType()) && !newRecord) {
                        commodity.setRStatus("I");  //Inactivate the commodity in main table
                    }
                    if(newRecord) {
                        commodity.setBusinessUnit(businessUnit);
                    }
                    commodity.setHostLastImportDate(stgCommodity.getHostLastImportDate());
                    commodity.setHostMrpType(stgCommodity.getHostMrpType());
                    commodity.setHostOrganization(stgCommodity.getHostOrganization());
                    commodity.setDateRevised(dateUtils.getCurrentUTCDate());
                    commodity.setRevisedBy(EnumTypes.LOG_MESSAGE.SYSTEM.getValue());
                    applyOverwriteSettings(logId, agentInfo, stgCommodity, commodity, newRecord, new HashMap<>(), null);
                    Boolean saveResult = false;
                    try {
                        saveResult = gCommCodeDAO.updateSaveCommodityCode(commodity, newRecord);
                    } catch (Exception ex) {
                        saveResult = false;
                        errorMessage = ex.getMessage();
                        logger.error(ex);
                    }


                    //For new commodity, need to update Opportunity Count in ItemMaster
                    if ((saveResult) && (newRecord)) {
                        stgCommCodeDAO.updateOpportunityCount(stgCommodity);
                    }

                    stgCommodity.setrStatus(saveResult ? "C" : "E");
                    ErrorHandler.handleError(ErrorHandler.getStat(saveResult), errorMessage, stgCommodity);
                    interfaceAgentNotificationService.handleAgentNotifications(stgCommodity, uniqueIdentifier, interfaceAgentLogDTO.getAgentNotifications());
                    stgCommCodeDAO.saveCommodityCode(stgCommodity, false, logId, agentInfo, logs);
            }
            response = true;
        } catch (Exception ex) {
            logExceptionForAgent(ex,"InterfaceToTipQaDataService.processAgentCommodity", uniqueIdentifier, interfaceAgentLogDTO);
        } finally {
            completeAgentLogForAgent("Commodity", agentRecordProcessCount, interfaceAgentLogDTO);
        }
        return response;
    }


    public Boolean processAgentProject(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        Boolean response = false;
        int agentRecordProcessCount = 0;
        String uniqueIdentifier = "";
        List<AgentLogDTO> logs = interfaceAgentLogDTO.getLogs();
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        long logId = interfaceAgentLogDTO.getLogId();
        String businessUnit = agentInfo.getBusinessUnit();

        try {
            agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                    "Started Project");
            //OracleToQAOptions agentOptions = agentInfo.getInterfaceOptions().oracleToQAOptions;
            List<StgProject> stgProjects = stgProjectDAO.getProjects(businessUnit);
            if(stgProjects != null) {
                agentRecordProcessCount = stgProjects.size();
            }
            for (StgProject stgProject : stgProjects) {
                if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                    break;
                }
                uniqueIdentifier = "Project record - Project: " + stgProject.getProject();
                String errorMessage = null;
                boolean errorFound = false;
                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, uniqueIdentifier, logs);
                GProject project = stgProjectDAO.getProject(businessUnit, stgProject.getProject());
                Boolean newRecord = !(project.getgProjectPK() > 0L);
                    /** transType -
                     A=Add
                     U=Update - If the record does not exist, then it will act as an "A" (add).
                     D=Delete
                     */
                    project.setrStatus("A");
                    if ("D".equals(stgProject.getTransType()) && !newRecord) {
                        project.setrStatus("I");  //Inactivate the commodity in main table
                    }

//                    if ((newRecord) || (!StringHelper.isNullorEmpty(stgProject.getCommDesc()) && !(stgProject
//                    .getCommDesc().equals(project.getCommDesc())))) {
//                        project.setCommDesc(stgProject.getCommDesc());
//                    }

                    project.setHostLastImportDate(stgProject.getHostLastImportDate());
                    project.setHostMrpType(stgProject.getHostMrpType());
                    project.setHostOrganization(stgProject.getHostOrganization());
                    project.setWhoModified(EnumTypes.LOG_MESSAGE.SYSTEM.getValue());
                    project.setDateModified(dateUtils.getDateTime());

                    project.setAppliesToFracas("F");
                    project.setContractType(null);
                    applyOverwriteSettings(logId, agentInfo, stgProject, project, newRecord, new HashMap<>(), null);

                    Boolean saveResult = false;
                    try {
                        saveResult = stgProjectDAO.saveOrUpdateProject(project);
                    } catch (Exception ex) {
                        errorMessage = ex.getMessage();
                        logger.error(ex);
                    }

                    stgProject.setrStatus(saveResult ? "C" : "E");
                    ErrorHandler.handleError(ErrorHandler.getStat(saveResult), errorMessage, stgProject);
                    interfaceAgentNotificationService.handleAgentNotifications(stgProject, uniqueIdentifier, interfaceAgentLogDTO.getAgentNotifications());
                    errorFound = !saveResult;
                    stgProjectDAO.saveProject(stgProject, false, logId, agentInfo, logs);


                if (!isNull(stgProject.getTaskNumber())) {
                    errorMessage = null;
                    GProjectTask projectTask = stgProjectDAO.getProjectTask(businessUnit, stgProject.getProject(),
                            stgProject.getTaskId());
                    newRecord = !(projectTask.getgProjectTaskPK() > 0L);

                        projectTask.setrStatus("A");
                        if ("D".equals(stgProject.getTransType()) && !newRecord) {
                            projectTask.setrStatus("I");  //Inactivate the commodity in main table
                        }

                        projectTask.setHostLastImportDate(stgProject.getHostLastImportDate());
                        projectTask.setHostMrpType(stgProject.getHostMrpType());
                        projectTask.setHostOrganization(stgProject.getHostOrganization());
                        projectTask.setWhoModified(EnumTypes.LOG_MESSAGE.SYSTEM.getValue());
                        projectTask.setDateModified(dateUtils.getDateTime());
                        projectTask.setProjectId(stgProject.getHostProjectId());
                        String[] ignoreProperties = getNullPropertyNames(stgProject);
                        List<String> ignorePropertiesCopy = new ArrayList<>();
                        for (int i = 0; i < ignoreProperties.length; i++) {
                            ignorePropertiesCopy.add(ignoreProperties[i]);
                        }
                        ignorePropertiesCopy.add("rStatus");
                        ignorePropertiesCopy.add("projectId");
                        copyProperties(stgProject, projectTask, ignorePropertiesCopy.toArray(new String[0]));

                        try {
                            saveResult = stgProjectDAO.saveOrUpdateProject(projectTask);
                        } catch (Exception ex) {
                            errorMessage = ex.getMessage();
                            logger.error(ex);
                        }

                        stgProject.setrStatus(saveResult ? "C" : "E");
                        if (errorFound) {
                            String joinedErrorMessage = stgProject.getErrorMsg() == null ? errorMessage :
                             errorMessage == null ? stgProject.getErrorMsg() :
                              stgProject.getErrorMsg() + errorSeparator + errorMessage;
                            ErrorHandler.handleError(ErrorHandler.getStat(false), joinedErrorMessage, stgProject);
                            interfaceAgentNotificationService.handleAgentNotifications(stgProject, uniqueIdentifier, interfaceAgentLogDTO.getAgentNotifications());
                        } else {
                            ErrorHandler.handleError(ErrorHandler.getStat(saveResult), errorMessage, stgProject);
                            interfaceAgentNotificationService.handleAgentNotifications(stgProject, uniqueIdentifier, interfaceAgentLogDTO.getAgentNotifications());
                        }
                        try {
                            stgProjectDAO.saveProject(stgProject, false, logId, agentInfo, logs);
                        } catch (Exception e) {
                            // do nothing
                            logger.error(e);
                        }

                }
            }
            response = true;
        } catch (Exception e) {
            logExceptionForAgent(e, "InterfaceToTipQaDataService.processAgentProject", uniqueIdentifier, interfaceAgentLogDTO);
        } finally {
            completeAgentLogForAgent("Project", agentRecordProcessCount, interfaceAgentLogDTO);
        }
        return response;
    }

    public Boolean processAgentRepairOrder(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        Boolean response = false;
        int agentRecordProcessCount = 0;
        String uniqueIdentifier = "";
        List<AgentLogDTO> logs = interfaceAgentLogDTO.getLogs();
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        long logId = interfaceAgentLogDTO.getLogId();
        String businessUnit = agentInfo.getBusinessUnit();

        try {
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                    "Started RepairOrder", logs);

            List<StgRepairOrder> stgRepairOrders = stgRepairOrderDAO.getRepairOrders(businessUnit);
            if(stgRepairOrders != null) {
                agentRecordProcessCount = stgRepairOrders.size();
            }
            for (StgRepairOrder stgRepairOrder : stgRepairOrders) {
                if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                    break;
                }
                uniqueIdentifier = "Repair Order record - Repair Number: " + stgRepairOrder.getRepairNumber();
                String errorMessage = null;
                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, uniqueIdentifier, logs);
                GRepairOrders repairOrder = stgRepairOrderDAO.getRepairOrder(businessUnit, stgRepairOrder.getRepairNumber());
                Boolean newRecord = !(repairOrder.getGRepairOrdersPk() > 0L);
                if ("A".equals(repairOrder.getRStatus())) {
                    /** transType -
                     A=Add
                     U=Update - If the record does not exist, then it will act as an "A" (add).
                     D=Delete
                     */
                    if ("D".equals(stgRepairOrder.getTransType()) && !newRecord) {
                        repairOrder.setRStatus("I");  //Inactivate the commodity in main table
                    }

                    repairOrder.setWhoModified(EnumTypes.LOG_MESSAGE.SYSTEM.getValue());
                    repairOrder.setDateModified(dateUtils.getDateTime());
                    applyOverwriteSettings(logId, agentInfo, stgRepairOrder, repairOrder, newRecord, new HashMap<>(),
                            getNullPropertyNames(stgRepairOrder));

                    repairOrder.setQtyReceived(stgRepairOrder.getQuantityRcvd());
                    repairOrder.setQtyInWip(stgRepairOrder.getQuantityInWip());
                    repairOrder.setQtyShipped(stgRepairOrder.getQuantityShipped());

                    Boolean saveResult = false;
                    try {
                        saveResult = repairOrderDAO.updateSaveRepairOrder(repairOrder, newRecord);
                    } catch (Exception ex) {
                        logExceptionForAgent(ex, "InterfaceToTipQaDataService.processAgentRepairOrder", uniqueIdentifier, interfaceAgentLogDTO);
                    }

                    stgRepairOrder.setrStatus(saveResult ? "C" : "E");
                    ErrorHandler.handleError(ErrorHandler.getStat(saveResult), errorMessage, stgRepairOrder);
                    interfaceAgentNotificationService.handleAgentNotifications(stgRepairOrder, uniqueIdentifier, interfaceAgentLogDTO.getAgentNotifications());
                    stgRepairOrderDAO.saveRepairOrder(stgRepairOrder, false, logId, agentInfo, logs);
                }
            }
            response = true;
        } catch (Exception e) {
            logExceptionForAgent(e, "InterfaceToTipQaDataService.processAgentRepairOrder", uniqueIdentifier, interfaceAgentLogDTO);
        } finally {
            completeAgentLogForAgent("Repair Order", agentRecordProcessCount, interfaceAgentLogDTO);
        }
        return response;
    }

    private GItemMasterExt getDefaultItemMasterExt() {
        GItemMasterExt gItemMasterExt = new GItemMasterExt();
        gItemMasterExt.setRequalificationLimit(0L);
        gItemMasterExt.setCureType("N/A");
        gItemMasterExt.setManufacturingPlanRequired("F");
        gItemMasterExt.setTraceByInventoryItemNumber("F");
        gItemMasterExt.setTcmOverConsumptionVld("N");
        gItemMasterExt.setSendBuyerMatOverConsNotif("F");
        gItemMasterExt.setRequireManufactureDate("F");
        gItemMasterExt.setWarnDaysPastManufacture(0L);
        gItemMasterExt.setShelfLifeCalcDateType("I");
        return gItemMasterExt;
    }

    private void setPrvnWoClsFlagsForNewItemMaster(StgItemMaster itemMaster, GBusinessUnit businessUnitObject) {
        itemMaster.setPrvntWoCloseOpenIp(businessUnitObject.getPrvntWoCloseOpenIp());
        itemMaster.setPrvntWoCloseOpenNc(businessUnitObject.getPrvntWoCloseOpenNc());
        itemMaster.setPrvntWoCloseMissingConfig(businessUnitObject.getPrvntWoCloseMissingConfig());
        itemMaster.setPrvntWoCloseIncompConfig(businessUnitObject.getPrvntWoCloseIncompConfig());
        itemMaster.setPrvntWoCloseDeviceConfig(businessUnitObject.getPrvntWoCloseDeviceConfig());
        itemMaster.setPrvntWoCloseRoutedQty(businessUnitObject.getPrvntWoCloseRoutedQty());
    }

    public Boolean processItemMaster(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        Boolean response = false;
        int agentRecordProcessCount = 0;
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        String businessUnit = agentInfo.getBusinessUnit();
        long logId = interfaceAgentLogDTO.getLogId();
        List<AgentLogDTO> logs = interfaceAgentLogDTO.getLogs();
        String uniqueIndentifier = "";

        try {
            GBusinessUnit businessUnitObject = businessUnitDAO.getGBusinessUnit(businessUnit);
            String warehouseItemRelationEnabled = businessUnitObject.getEnableWarehouseItemRel();

            agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started ItemMaster");

            List<StgItemMaster> stgItemMasters = stgItemMasterDAO.getItemMasters(businessUnit);
            if (stgItemMasters != null) {
                agentRecordProcessCount = stgItemMasters.size();
            }
            for (StgItemMaster stgItemMaster : stgItemMasters) {
                if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                    break;
                }
                uniqueIndentifier = "Item Master record - Part Number: " + stgItemMaster.getPartNumber() + "; Warehouse: " + stgItemMaster.getWarehouse();
                String errorMessage = null;


                Boolean saveResult = true;
                Boolean newRecord = null;
                boolean updateItemMaster = true;
                if (agentInfo.getMrpType().equals(EnumTypes.MRP_TYPE.ORACLE.getValue())) {
                    updateItemMaster = false;
                    OracleToQAOptions oracleAgentOptions = agentInfo.getInterfaceOptions().oracleToQAOptions;
                    if(oracleAgentOptions != null) {
                        if(isNullorEmpty(oracleAgentOptions.masterItemOrganization) ||
                                oracleAgentOptions.masterItemOrganization.equals(stgItemMaster.getHostOrganization())) {
                            updateItemMaster = true;
                        } else {
                            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, uniqueIndentifier + " does not match the master organization code." , logs);
                        }
                    }
                }

                GItemMaster itemMaster = stgItemMasterDAO.getItemMaster(businessUnit,
                        stgItemMaster.getPartNumber());
                newRecord = !(itemMaster.getGItemMasterPk() > 0L);
                if(newRecord) {
                    // validate mbu/cbu record does not exist
                    List<GItemMaster> validationList =  stgItemMasterDAO.getItemMasterListFromAllCBUByPn(businessUnitService.getChildParentBusinessUnitList(businessUnit), stgItemMaster.getPartNumber());
                    if(validationList != null && validationList.size() > 0) {
                        //If new record and list returns records then exists in child or parent bu.
                        updateItemMaster = false;
                        saveResult = false;
                        errorMessage = "A duplicate Part Number: " + stgItemMaster.getPartNumber() + " already exists in the database as MBU/LBU record.";
                        agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, errorMessage,
                                logs);
                    }
                }

                if(updateItemMaster) {

                    agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, uniqueIndentifier, logs);
                    String[] propertiesToSkip = null;

//                    GItemMaster itemMaster = stgItemMasterDAO.getItemMaster(businessUnit,
//                            stgItemMaster.getPartNumber());
                    SnSetup snSetup = stgWorkOrderDAO.getSnSetup(businessUnit);
                    //newRecord = !(itemMaster.getGItemMasterPk() > 0L);
                    itemMaster.setRStatus("A");
                    if ("D".equals(stgItemMaster.getTransType()) && !newRecord) {
                        itemMaster.setRStatus("I");  //Inactivate the itemMaster in main table
                    }

                    if (newRecord) {
                        itemMaster.setAppliesToFracas("F");
                        itemMaster.setClassKDefectLimit(0L);
                        itemMaster.setExcessiveReworkLimit(0L);
                        itemMaster.setExcessiveDeliddingLimit(1L);
                        itemMaster.setAllowSnSpecialChars("F");
                        itemMaster.setAllowDupLlForAQty("F");
                        itemMaster.setAllowQtyGreaterThanOne("F");
                        itemMaster.setSerialNumberUniqueness("P"); // based on snsetup
                        if (!isNull(snSetup) && !isNullorEmpty(snSetup.getSnUniqueOrSnPn()) && "S".equals(
                                snSetup.getSnUniqueOrSnPn())) {
                            itemMaster.setSerialNumberUniqueness("S");
                        }
                        itemMaster.setPartIsOnHold("F");
                        itemMaster.setLineReplaceableUnit("F");
                        itemMaster.setReleased("F");
                        itemMaster.setPromptCustSnInfo("F");
                        itemMaster.setManageByAssetNumber("F");
                        itemMaster.setCustomerReportable("F");
                    } else {
                        String[] defaultProperties = {"traceByHeatCode", "traceByTraceCode", "autoGenSerialNumber"
                                , "itemCfeGfe", "proprietary", "traceByUid", "traceByWorkOrder", "configurationRequired",
                                "timeControlledItem", "softwareRequired", "hazmatControlled",
                               "softwareType", "setLineReplaceableUnit", "mslLevel", "cotsItem",
                                "externallyManaged"};

                        propertiesToSkip = defaultProperties;
                    }

                    StgItemMaster stgItemMasterToBeUsedForCopy = new StgItemMaster(); // for copy purpose only; do not save this object in DB
                    copyProperties(stgItemMaster, stgItemMasterToBeUsedForCopy);
                    if ("T".equals(businessUnitObject.getUsePrvntWoDfltInInt())) {
                        setPrvnWoClsFlagsForNewItemMaster(stgItemMasterToBeUsedForCopy, businessUnitObject);
                    }
                    applyOverwriteSettings(logId, agentInfo, stgItemMasterToBeUsedForCopy, itemMaster, newRecord, new HashMap<>(),
                            propertiesToSkip);

                    String itemType = itemMaster.getItemType();
                    if ( itemType == null ||
                            (!("E".equals(itemType) || "M".equals(itemType) || "P".equals(itemType) || "R".equals(itemType)))) {
                        itemType = "E";
                        itemMaster.setItemType("E");
                    }
                    itemMaster.setWhoModified(EnumTypes.LOG_MESSAGE.SYSTEM.getValue());
                    itemMaster.setDateModified(dateUtils.getCurrentUTCDate());
                    itemMaster.setDesignAuthority("F");
                    itemMaster.setReceivingOpportunityCount(1L);

                    try {
                        itemDAO.saveOrUpdateItemMaster(itemMaster, newRecord);
                        GItemMasterExt gItemMasterExt = itemDAO.getItemMasterExtByPk(itemMaster.getGItemMasterPk());
                        if (gItemMasterExt == null) {
                            gItemMasterExt = getDefaultItemMasterExt();
                            gItemMasterExt.setPartNumber(itemMaster.getPartNumber());
                            gItemMasterExt.setBusinessUnit(businessUnit);
                            gItemMasterExt.setgItemMasterPk(itemMaster.getGItemMasterPk());
                            itemDAO.saveOrUpdate(gItemMasterExt);
                        }
                    } catch (Exception e) {
                        saveResult = false;
                        errorMessage = e.getMessage();
                        logger.error(e);
                    }
                }

                if ("T".equals(warehouseItemRelationEnabled) && agentInfo.getMrpType().equals(EnumTypes.MRP_TYPE.ORACLE.getValue())) {
                    /*
                    * TWJ-9974: https://ashv1912/browse/TWJ-9974?focusedCommentId=115145&page=com.atlassian.jira.plugin.system.issuetabpanels:comment-tabpanel#comment-115145
                    * Today the Warehouse to Item REL should only apply to Oracle Interfaces. Deltek Interface does NOT support Warehouse to Item Relations.
                    * updated the condition according to feedback so that the agent tries to save GWarehouseToItemRel record for ORACLE interface only
                    * */

                    GWarehouseToItemRel warehouseToItemRel = warehouseToItemRelDAO.getWarehouseToItemRel(businessUnit,
                            stgItemMaster.getPartNumber(), stgItemMaster.getWarehouse());

                    newRecord = warehouseToItemRel.getWarehouse() == null ? true : false;


                    /* transType -
                     A=Add
                     U=Update - If the record does not exist, then it will act as an "A" (add).
                     D=Delete
                     */
                    warehouseToItemRel.setrStatus("A");
                    if ("D".equals(stgItemMaster.getTransType()) && !newRecord) {
                        warehouseToItemRel.setrStatus("I");  //Inactivate the itemMaster in main table
                    }
                    copyProperties(stgItemMaster, warehouseToItemRel, getNullPropertyNames(stgItemMaster));
                    warehouseToItemRel.setDateModified(dateUtils.getDateTime());
                    warehouseToItemRel.setWhoModified(EnumTypes.LOG_MESSAGE.SYSTEM.getValue());

                    try {
                        saveResult = warehouseToItemRelDAO.saveOrUpdateWarehouseItemRel(warehouseToItemRel);
                    } catch (Exception ex) {
                        saveResult = false;
                        errorMessage = ex.getMessage();
                        logger.error(ex);
                    }
                }
                stgItemMaster.setrStatus(saveResult ? "C" : "E");
                ErrorHandler.handleError(ErrorHandler.getStat(saveResult), errorMessage, stgItemMaster);
                interfaceAgentNotificationService.handleAgentNotifications(stgItemMaster, uniqueIndentifier, interfaceAgentLogDTO.getAgentNotifications());
                stgItemMasterDAO.saveItemMaster(stgItemMaster, false, logId, agentInfo, logs);
            }
            response = true;
        } catch (Exception e) {
            logExceptionForAgent(e, "InterfaceToTipQaDataService.processItemMaster", uniqueIndentifier, interfaceAgentLogDTO);
        } finally {
            completeAgentLogForAgent("Item Master", agentRecordProcessCount, interfaceAgentLogDTO);
        }
        return response;
    }

    private boolean shouldRunPickList(AgentInfoDTO agentInfo, OracleToQAOptions oracleAgentOptions,
                                      DeltekToQAOptions deltekToQAOptions, HostToQAOptions hostToQaOptions, SAPOptions sapOptions) {
        return (agentInfo.getMrpType().equals(EnumTypes.MRP_TYPE.ORACLE.getValue()) && oracleAgentOptions != null && oracleAgentOptions.activateWorkOrderPickList != null && oracleAgentOptions.activateWorkOrderPickList)
                || (agentInfo.getMrpType().equals(EnumTypes.MRP_TYPE.DELTEK.getValue()) && deltekToQAOptions != null && deltekToQAOptions.activateWorkOrderPickList != null && deltekToQAOptions.activateWorkOrderPickList)
                || (EnumTypes.MRP_TYPE.TIPQA.getValue().equals(agentInfo.getMrpType()) && hostToQaOptions != null && hostToQaOptions.activateWOPickList != null && hostToQaOptions.activateWOPickList)
                || (agentInfo.getMrpType().equals(EnumTypes.MRP_TYPE.SAP.getValue()) && sapOptions != null && sapOptions.activateWorkOrderPickList != null && sapOptions.activateWorkOrderPickList);
    }

    private boolean shouldRunWoCustomer(AgentInfoDTO agentInfo, OracleToQAOptions oracleAgentOptions, SAPOptions sapOptions, DeltekToQAOptions deltekToQAOptions) {
        return (agentInfo.getMrpType().equals(EnumTypes.MRP_TYPE.DELTEK.getValue()) && deltekToQAOptions != null && deltekToQAOptions.activateWOCustomer != null && deltekToQAOptions.activateWOCustomer) ||
                (agentInfo.getMrpType().equals(EnumTypes.MRP_TYPE.ORACLE.getValue()) && oracleAgentOptions != null && oracleAgentOptions.activateWOCustomer != null && oracleAgentOptions.activateWOCustomer) ||
                (agentInfo.getMrpType().equals(EnumTypes.MRP_TYPE.SAP.getValue()) && sapOptions != null && sapOptions.activateWOCustomer != null && sapOptions.activateWOCustomer);
    }

    private boolean shouldRunWoRouting(AgentInfoDTO agentInfo, OracleToQAOptions oracleAgentOptions,
                                       HostToQAOptions hostToQaOptions, SAPOptions sapOptions, DeltekToQAOptions deltekToQAOptions) {
        return (agentInfo.getMrpType().equals(EnumTypes.MRP_TYPE.DELTEK.getValue()) && deltekToQAOptions != null && deltekToQAOptions.activateWORouting != null && deltekToQAOptions.activateWORouting) ||
                (agentInfo.getMrpType().equals(EnumTypes.MRP_TYPE.ORACLE.getValue()) && oracleAgentOptions != null && oracleAgentOptions.activateWORouting != null && oracleAgentOptions.activateWORouting) ||
                (EnumTypes.MRP_TYPE.TIPQA.getValue().equals(agentInfo.getMrpType()) && hostToQaOptions != null &&  hostToQaOptions.activateWORouting != null && hostToQaOptions.activateWORouting) ||
                (EnumTypes.MRP_TYPE.SAP.getValue().equals(agentInfo.getMrpType()) && sapOptions != null &&  sapOptions.activateWORouting != null && sapOptions.activateWORouting );
    }

    private boolean shouldRunWoBom(AgentInfoDTO agentInfo, OracleToQAOptions oracleAgentOptions,
                                   HostToQAOptions hostToQaOptions, SAPOptions sapOptions, DeltekToQAOptions deltekToQAOptions) {
        return (agentInfo.getMrpType().equals(EnumTypes.MRP_TYPE.DELTEK.getValue()) && deltekToQAOptions != null && deltekToQAOptions.activateWOBOM != null && deltekToQAOptions.activateWOBOM) ||
                (agentInfo.getMrpType().equals(EnumTypes.MRP_TYPE.ORACLE.getValue()) && oracleAgentOptions != null && oracleAgentOptions.activateWOBOM != null && oracleAgentOptions.activateWOBOM) ||
                (EnumTypes.MRP_TYPE.TIPQA.getValue().equals(agentInfo.getMrpType()) && hostToQaOptions != null && hostToQaOptions.activateWOBOM != null && hostToQaOptions.activateWOBOM) ||
                (EnumTypes.MRP_TYPE.SAP.getValue().equals(agentInfo.getMrpType()) && sapOptions != null && sapOptions.activateWOBOM != null && sapOptions.activateWOBOM );
    }

    private boolean shouldRunWoOperations(AgentInfoDTO agentInfo, OracleToQAOptions oracleAgentOptions,
                                          HostToQAOptions hostToQaOptions) {
        return (agentInfo.getMrpType().equals(EnumTypes.MRP_TYPE.ORACLE.getValue()) && oracleAgentOptions != null && oracleAgentOptions.activateWORouting != null && oracleAgentOptions.activateWORouting == true) ||
                (EnumTypes.MRP_TYPE.TIPQA.getValue().equals(agentInfo.getMrpType()) && hostToQaOptions != null && hostToQaOptions.activateWORouting != null && hostToQaOptions.activateWORouting == true);
    }


    public void populateGWorkOrderFromStage(GWorkOrders workOrder, StgWorkOrder stgWorkOrder, Boolean newRecord,
                                            long logId, AgentInfoDTO agentInfo) throws Exception {
        StgWorkOrder stgWorkOrderCopy = new StgWorkOrder();
        copyProperties(stgWorkOrder, stgWorkOrderCopy);
        String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);
        boolean isOracleERP = agentInfo.getMrpType().equals(EnumTypes.MRP_TYPE.ORACLE.getValue());
        if (newRecord) {
            workOrder.setRoutingFromHost("F");
            workOrder.setWorkOrderType("P");
            workOrder.setWorkOrderStatus("REL");
            workOrder.setRouteType("S");
            workOrder.setRouteReleased("T");
            workOrder.setTemplateRouteNumberUsed(0L);
            workOrder.setAdddate(dateUtils.getDate());
            workOrder.setPlanApprovalStatus("APPROVED");
            workOrder.setRouteRev(1L);
            workOrder.setWorkOrderNoteMtsn(stgWorkOrderCopy.getWorkOrderNoteMtsn());
        }
        
        if (newRecord || "REL".equals(workOrder.getWorkOrderStatus())) {
            workOrder.setOrderQty(stgWorkOrder.getOrderQty());
        }

        if (workOrder.getRouteRev() == null) {
            workOrder.setRouteRev(1L);
        }

        String[] propertiesToSkip = {"orderQty"}; 
        applyOverwriteSettings(logId, agentInfo, stgWorkOrderCopy, workOrder, newRecord, new HashMap<>(), propertiesToSkip);
        workOrder.setJobdate(dateUtils.convertToUTCTimezone(stgWorkOrder.getJobDate(), interfaceTimeZoneId));
        workOrder.setHostOrganization(isOracleERP ? stgWorkOrder.getWarehouse() : stgWorkOrder.getHostOrganization());
        workOrder.setMrpRouteRev(stgWorkOrder.getMrpRouteRev());
        workOrder.setAlternate(stgWorkOrder.getAlternate());
    }

    public Boolean processAgentWorkOrder(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        Boolean response = false;
        Boolean routingExists = false;
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        String businessUnit = agentInfo.getBusinessUnit();
        long logId = interfaceAgentLogDTO.getLogId();
        GBusinessUnit businessUnitObject = businessUnitDAO.getGBusinessUnit(businessUnit);
        List<AgentLogDTO> logs = interfaceAgentLogDTO.getLogs();
        int agentRecordProcessCount = 0;
        String uniqueIdentifier = "";

        try {
            agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                    "Started Work Order");

            OracleToQAOptions oracleAgentOptions = agentInfo.getInterfaceOptions().oracleToQAOptions;
            DeltekToQAOptions deltekToQAOptions = agentInfo.getInterfaceOptions().deltekToQAOptions;
            HostToQAOptions hostToQaOptions = agentInfo.getInterfaceOptions().getHostToQAOptionsData();
            SAPOptions sapOptions = agentInfo.getInterfaceOptions().sapOptions;

            List<StgWorkOrder> stgWorkOrders = stgWorkOrderDAO.getWorkOrders(businessUnit);
            List<Pair<StgWorkOrder,Boolean>> stgWorkOrdersPairForSn = new ArrayList<>();
            List<String> workOrderUpdateList = new ArrayList<>();
            List<String> qtyUpdatedWoList = new ArrayList<>();
            if(stgWorkOrders != null) {
                agentRecordProcessCount = stgWorkOrders.size();
            }
            List<String> businessUnitList = businessUnitDAO.getBusinessUnitList(agentInfo.getBusinessUnit());
            for (StgWorkOrder stgWorkOrder : stgWorkOrders) {
                if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                    break;
                }
                uniqueIdentifier = "Work Order record - workOrder: " + stgWorkOrder.getWorkOrder();

                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, uniqueIdentifier, logs);
                boolean hasSavedWorkOrder = false;
                boolean responseStgWorkOrder = false;
                GWorkOrders workOrder = stgWorkOrderDAO.getWorkOrder(businessUnit, stgWorkOrder.getWorkOrder());
                Boolean newRecord = !(workOrder.getGWorkOrdersPk() > 0L);
                if(!newRecord && !(workOrder.getOrderQty().equals(stgWorkOrder.getOrderQty()))) {
                    qtyUpdatedWoList.add(stgWorkOrder.getWorkOrder());
                }
                if (!newRecord) {
                    workOrderUpdateList.add(workOrder.getWorkOrder());
                }
                if ("A".equals(workOrder.getRStatus())) {
                    /** transType -
                     A=Add
                     U=Update - If the record does not exist, then it will act as an "A" (add).
                     D=Delete
                     */
                    if ("D".equals(stgWorkOrder.getTransType()) && !newRecord) {
                        workOrder.setRStatus("I");  //Inactivate the Work Order in main table
                    }
                    StgWorkOrderRouteHeader routeHeader = getWoRoutingHeader(agentInfo, logId, logs, stgWorkOrder.getWorkOrder(),
                            businessUnit);
                    routingExists = routeHeader != null;
                    GItemMaster gItemMaster = stgWorkOrderDAO.getRouteInfo(stgWorkOrder.getPartNumber(), businessUnit, businessUnitList);
                    GItemMasterExt gItemMasterExt = new GItemMasterExt();
                    if (gItemMaster != null) {
                         gItemMasterExt = itemDAO.getItemMasterExt(stgWorkOrder.getPartNumber(),gItemMaster.getBusinessUnit());
                    }

                    //  boolean shouldRunOperationStepsAgent = shouldRunWoRoutingForMfg(workOrder, routingInfo);
                    if (!routingExists && stgWorkOrder.getPartNumber() != null && gItemMaster != null) {
                        //  Long routeRev = stgWorkOrderDAO.getTemplateRouteRev(routingInfo.getRouteCodeSn(),
                        //  businessUnit);

                        // workOrder.setTemplateRouteCodeUsed(routingInfo.getRouteCodeSn());
                        workOrder.setSnPattern(gItemMaster.getPatternNumber());
                        //  workOrder.setTemplateRouteRevUsed(routeRev);
                    }

                    populateGWorkOrderFromStage(workOrder, stgWorkOrder, newRecord, logId, agentInfo);
                    long routeHeaderRouteNumber = getRouteNumberOrDefault(routeHeader);
                    if (routeHeaderRouteNumber > 1) {
                        workOrder.setRouteNumber(routeHeaderRouteNumber);
                    }
                    if (workOrder.getRouteNumber() == 0) {
                        workOrder.setRouteNumber(1);
                    }
                    List<String> busList = new ArrayList();
                    busList = businessUnitDAO.getBusinessUnitList(agentInfo.getBusinessUnit());

                    String warehouse = stgWorkOrder.getWarehouse();
                    if(!StringUtils.isBlank(warehouse)) {
                        Boolean warehouseExists = stgWorkOrderDAO.checkIfExistsWarehouse(busList, warehouse );
                        if (!warehouseExists) {
                            addWarehouse(stgWorkOrder.getBusinessUnit(), warehouse, null, businessUnitObject);
                        }
                    } else {
                        agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.WARNING,
                                "Warehouse does not exists for work order : " + workOrder.getWorkOrder(), logs);
                    }

                    agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                            "Work Order Evaluate Manufacture Plan: " + workOrder.toString(), logs);

                    evaluateManufacture(workOrder, gItemMaster, gItemMasterExt);

                    try {

                        if (!newRecord && shouldRunWoRoutingForMfg(workOrder, gItemMaster, routeHeader, false, agentInfo, logId)) {
                            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, uniqueIdentifier + " Updating Route Rev", logs);
                            workOrder.setRouteRev(workOrder.getRouteRev() + 1);
                            //Setting the work order's route revision
                            gWorkOrderOperationStepsDAO.updateWorkOrderRouteRev(workOrder.getWorkOrder(),
                                    workOrder.getBusinessUnit(), workOrder.getRouteRev());
                        }
                        workOrder.setWorkOrderRevision(workOrder.getWorkOrderRevision() + 1L);
                        if(!routingExists && newRecord) {
                            processWoRountingRelation(workOrder, gItemMaster, gItemMasterExt, agentInfo, logId,  logs);
                        }
                        workOrderDAO.saveGWorkOrders(workOrder);
                        stgWorkOrder.setrStatus("C");
                        hasSavedWorkOrder = true;
                        ErrorHandler.handleError(ErrorHandler.getStat(true), null, stgWorkOrder);
                    } catch (Exception e) {
                        stgWorkOrder.setrStatus("E");
                        hasSavedWorkOrder = false;
                        logger.error(e);
                        ErrorHandler.handleError(ErrorHandler.getStat(false), e.getMessage(), stgWorkOrder);
                        interfaceAgentNotificationService.handleAgentNotifications(stgWorkOrder, uniqueIdentifier, interfaceAgentLogDTO.getAgentNotifications());
                    }

                    responseStgWorkOrder = stgWorkOrderDAO.saveWorkOrder(stgWorkOrder, false, logId, agentInfo, logs);
                    if (responseStgWorkOrder && hasSavedWorkOrder) {
                        stgWorkOrdersPairForSn.add(new Pair<>(stgWorkOrder, newRecord));
                    }
                } else {
                    stgWorkOrder.setrStatus("E");
                    ErrorHandler.handleError(ErrorHandler.getStat(false), "(Work Order: "
                            + stgWorkOrder.getWorkOrder() + ") Unable to update record due to " +
                            "it no longer being active in the system.", stgWorkOrder);
                    interfaceAgentNotificationService.handleAgentNotifications(stgWorkOrder, uniqueIdentifier,
                            interfaceAgentLogDTO.getAgentNotifications());
                    stgWorkOrderDAO.saveWorkOrder(stgWorkOrder, false, logId, agentInfo, logs);
                }
            }
            response = true;

            if(!qtyUpdatedWoList.isEmpty()) {
                gWorkOrderOperationStepsDAO.updateTotalRunHoursForWoOpSteps(qtyUpdatedWoList, businessUnit);
            }
            // WO Customer
            boolean shouldProcessWoCustomer = shouldRunWoCustomer(agentInfo, oracleAgentOptions, sapOptions, deltekToQAOptions);
            if (shouldProcessWoCustomer) {
                response = processWorkOrderCustomerAgent(interfaceAgentLogDTO);
            }

            // WO Routing
            boolean shouldProcessWoRouting = shouldRunWoRouting(agentInfo, oracleAgentOptions, hostToQaOptions, sapOptions, deltekToQAOptions);
            if (shouldProcessWoRouting) {
                response = processSubAgentWoOrderRouting(interfaceAgentLogDTO, workOrderUpdateList);
            }

            boolean shouldProcessWoBom = shouldRunWoBom(agentInfo, oracleAgentOptions, hostToQaOptions, sapOptions, deltekToQAOptions);
            /*Work Order BOM*/
            if (shouldProcessWoBom) {
//                response = processAgentWorkOrderBom(businessUnit, agentInfo, logId, oracleAgentOptions, logs);
                response = processAgentBom(interfaceAgentLogDTO, true);
            }

            // Wo Operations
            boolean shouldProcessWoOperations = shouldRunWoOperations(agentInfo, oracleAgentOptions, hostToQaOptions);
            if (shouldProcessWoOperations) {
                processSubAgentOperations(interfaceAgentLogDTO);
            }
            // process Work Oder Sn
            if (stgWorkOrdersPairForSn.size() > 0 && ((agentInfo.getMrpType().equals(
                    EnumTypes.MRP_TYPE.DELTEK.getValue()) && deltekToQAOptions != null && deltekToQAOptions.activateWorkOrderSNAssign == true) || agentInfo.getMrpType().equals(
                    EnumTypes.MRP_TYPE.ORACLE.getValue()) || (agentInfo.getMrpType().equals(
                    EnumTypes.MRP_TYPE.TIPQA.getValue()) && hostToQaOptions != null && hostToQaOptions.activateWorkOrderSNAssign == true))  ||
                    EnumTypes.MRP_TYPE.SAP.getValue().equals(agentInfo.getMrpType())) {
                for (Pair<StgWorkOrder,Boolean> stgWorkOrderBooleanPair : stgWorkOrdersPairForSn) {
                    processSubAgentWoProcessSn(stgWorkOrderBooleanPair.getLeft(), stgWorkOrderBooleanPair.getRight(), interfaceAgentLogDTO);
                }
            } else if (stgWorkOrdersPairForSn.size() == 0 && ((agentInfo.getMrpType().equals(
                    EnumTypes.MRP_TYPE.DELTEK.getValue()) && deltekToQAOptions != null && deltekToQAOptions.activateWorkOrderSNAssign == true) || agentInfo.getMrpType().equals(
                    EnumTypes.MRP_TYPE.ORACLE.getValue()) || (agentInfo.getMrpType().equals(
                    EnumTypes.MRP_TYPE.TIPQA.getValue()) && hostToQaOptions != null && hostToQaOptions.activateWorkOrderSNAssign == true)) ||
                    EnumTypes.MRP_TYPE.SAP.getValue().equals(agentInfo.getMrpType())) {
                // Commented out this log as per discussion that we need to remove excessive logging
//                agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
//                        "0 Records have been processed by the Work Order SN Agent");
            }

            // WO Pick List
            boolean shouldProcessPickList = shouldRunPickList(agentInfo, oracleAgentOptions, deltekToQAOptions, hostToQaOptions, sapOptions);
            if (shouldProcessPickList) {
                response = processSubAgentWOPickList(businessUnitObject, interfaceAgentLogDTO);
            }

        } catch (Exception e) {
            e.printStackTrace();
            logExceptionForAgent(e, "InterfaceToTipQaDataService.processAgentWorkOrder", uniqueIdentifier, interfaceAgentLogDTO);
        } finally {
            completeAgentLogForAgent("Work Order", agentRecordProcessCount, interfaceAgentLogDTO);
        }
        return response;
    }

    private void populateWorkOrderRoutingInfoFromStage(GWorkOrders gWorkOrder,
                                                       StgWorkOrderRouteHeader stgWorkOrderRouteHeader) throws Exception {
        gWorkOrder.setTemplateRouteCodeUsed(stgWorkOrderRouteHeader.getTemplateRouteCodeUsed());
        gWorkOrder.setTemplateRouteRevUsed(stgWorkOrderRouteHeader.getTemplateRouteRevUsed());
        gWorkOrder.setRoutingFromHost("T");
        gWorkOrder.setRouteReleased("T");
        gWorkOrder.setDateModifiedRouting(dateUtils.getCurrentUTCDate());
        gWorkOrder.setWhoModifiedRouting(EnumTypes.LOG_MESSAGE.SYSTEM.getValue());

        Long routeRev = gWorkOrder.getRouteRev();
        gWorkOrder.setRouteRev(routeRev == null ? 1L : routeRev + 1L);
    }

    private Boolean processSubAgentWoOrderRouting(InterfaceAgentLogDTO interfaceAgentLogDTO, List<String> workOrderUpdateList) throws Exception {
        Boolean response = false;AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        List<AgentLogDTO> logs = interfaceAgentLogDTO.getLogs();
        String businessUnit = agentInfo.getBusinessUnit();
        long logId = interfaceAgentLogDTO.getLogId();
        int agentRecordProcessCount = 0;
        String uniqueIdentifier = "";

        try {
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                    "Started Work Order Routing", logs);

            List<StgWorkOrderRouteHeader> stgWorkOrderRouteHeaders = stgWorkOrderRouteHeaderDAO.getWorkOrderRouteHeader(
                    businessUnit);
            if(stgWorkOrderRouteHeaders != null) {
                agentRecordProcessCount = stgWorkOrderRouteHeaders.size();
            }
            List<String> businessUnitList = businessUnitService.getBusinessUnitList(businessUnit);
            for (StgWorkOrderRouteHeader stgWorkOrderRouteHeader : stgWorkOrderRouteHeaders) {
                if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                    break;
                }
                uniqueIdentifier = "Work Order Routing record - Router Header Id: " + stgWorkOrderRouteHeader.getWorkOrderRouteHeaderId();

                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, uniqueIdentifier, logs);

                String[] propertiesToSkip = null;
                String errorMessage = "";
                Boolean saveResult = false;
                GWorkOrders gWorkOrder = stgWorkOrderDAO.getWorkOrder(businessUnit,
                        stgWorkOrderRouteHeader.getWorkOrder());
                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                        "Work Order Routing gWorkOrder record(2071): " + gWorkOrder.toString(), logs);
                Boolean workOrderExists = (gWorkOrder.getGWorkOrdersPk() > 0L);
                if(!workOrderExists){
                    errorMessage = String.format("Skipping %s because related work order %s is missing in system",
                            "Route " + stgWorkOrderRouteHeader.getWorkOrderRouteHeaderId(), stgWorkOrderRouteHeader.getWorkOrder());
                    agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                            errorMessage, logs);
                    saveSetAgentProcessedRecordStatus(stgWorkOrderRouteHeader, false, errorMessage);
                    interfaceAgentNotificationService.handleAgentNotifications(stgWorkOrderRouteHeader, uniqueIdentifier, interfaceAgentLogDTO.getAgentNotifications());
                    continue;
                }
                GItemMaster gItemMaster = stgWorkOrderDAO.getRouteInfo(gWorkOrder.getPartNumber(), businessUnit, businessUnitList);

                if (gItemMaster == null) {
                    errorMessage = String.format("Work Order Routing Error: Item Master record (%s) is null", gWorkOrder.getPartNumber());
                    agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                            errorMessage, logs);
                    saveSetAgentProcessedRecordStatus(stgWorkOrderRouteHeader, false, errorMessage);
                    interfaceAgentNotificationService.handleAgentNotifications(stgWorkOrderRouteHeader, uniqueIdentifier, interfaceAgentLogDTO.getAgentNotifications());
                    continue;
                }

                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                        "Work Order Routing gItemMaster record(2074): " + gItemMaster.toString(), logs);

                boolean isWorkOrderUpdating = workOrderUpdateList.contains(stgWorkOrderRouteHeader.getWorkOrder());
                boolean isMfgPlanWOUpdating = isWorkOrderUpdating && gWorkOrder.getPlanNumber() > 0L;
                boolean shouldAssociateERPRoutingAndSteps = shouldRunWoRoutingForMfg(gWorkOrder, gItemMaster, stgWorkOrderRouteHeader,
                        true, agentInfo, logId) || isMfgPlanWOUpdating;

                if ((!shouldAssociateERPRoutingAndSteps || (!isWorkOrderUpdating && gWorkOrder.getPlanNumber() > 0L))) {
                    statusUpdateForRouteHeader(stgWorkOrderRouteHeader, logId, agentInfo, logs);
                    agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                            "Work Order Routing record: " + stgWorkOrderRouteHeader.getWorkOrder() + "SUPPRESSING " +
                             "ROUTING",
                            logs);
                    continue;
                }

                if ("CLS".equals(gWorkOrder.getWorkOrderStatus()) || "CMP".equals(gWorkOrder.getWorkOrderStatus())
                        || !(isMfgPlanWOUpdating || "REL".equals(gWorkOrder.getWorkOrderStatus()))) {
                    statusUpdateForRouteHeader(stgWorkOrderRouteHeader, logId, agentInfo, logs);
                    continue;
                }

                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                        "Work Order Routing record: " + stgWorkOrderRouteHeader.getWorkOrder() + "associating ERP " +
                         "routing and steps",
                        logs);
                    populateWorkOrderRoutingInfoFromStage(gWorkOrder, stgWorkOrderRouteHeader);
                    //String mrpRouteRev = gRouteCodeDAO.getMaxMrpRouteRev(gWorkOrder.getWorkOrder(), gWorkOrder
                    // .getBusinessUnit());
                    //gWorkOrder.setMrpRouteRev(mrpRouteRev);

                    try {
                        gWorkOrder.setWorkOrderRevision(gWorkOrder.getWorkOrderRevision() + 1L);
                        workOrderDAO.saveGWorkOrders(gWorkOrder);
                        gWorkOrderOperationStepsDAO.updateWorkOrderRouteRev(gWorkOrder.getWorkOrder(),
                                gWorkOrder.getBusinessUnit(), gWorkOrder.getRouteRev());
                        saveResult = true;
                    } catch (Exception e) {
                        saveResult = false;
                        ErrorHandler.handleError(ErrorHandler.getStat(false), e.getMessage(), stgWorkOrderRouteHeader);
                        logger.error(e);
                        agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                                "Saved Work order: " + gWorkOrder.getWorkOrder() +
                                "; Business Unit: " + gWorkOrder.getBusinessUnit() +
                                "; Route Rev: " + gWorkOrder.getRouteRev() +
                                "; Exception: " + e.getMessage(),
                                logs);
                    }

                stgWorkOrderRouteHeader.setrStatus(saveResult ? "C" : "E");
                stgWorkOrderRouteHeaderDAO.saveWorkOrderRouteHeader(stgWorkOrderRouteHeader, false, logId, agentInfo,
                        logs);
                processWorkOrderOperationSteps(gWorkOrder, stgWorkOrderRouteHeader, businessUnit, agentInfo, logId,
                        logs, isMfgPlanWOUpdating);

                if(!saveResult){
                    StgWorkOrder latestParentStgWorkOrder = stgWorkOrderDAO.getStgWorkOrder(businessUnit, stgWorkOrderRouteHeader.getWorkOrder());
                    setErrorStatusInParentStgTable(logId, logs, latestParentStgWorkOrder, stgWorkOrderDAO, agentInfo, "InterfaceToTipQaDataService.processAgentWorkOrderRouting Exception: ");
                }
            }
            response = true;
        } catch (Exception e) {
            e.printStackTrace();
            logExceptionForAgent(e, "InterfaceToTipQaDataService.processAgentWorkOrderRouting", uniqueIdentifier, interfaceAgentLogDTO);
        } finally {
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                    "Completed Work Orders Routing", logs);
            if (agentRecordProcessCount > 0L) {
                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                        agentRecordProcessCount + " Records have been processed by the Work Orders Routing Agent", logs);
            }
        }

        return response;
    }

    private void statusUpdateForRouteHeader(StgWorkOrderRouteHeader stgWorkOrderRouteHeader, long logId, AgentInfoDTO agentInfo, List<AgentLogDTO> logs) throws Exception {
        stgWorkOrderRouteHeader.setrStatus("C");
        stgWorkOrderRouteHeaderDAO.saveWorkOrderRouteHeader(stgWorkOrderRouteHeader, false, logId,
                agentInfo, logs);
        stgWorkOrderOperationStepsDAO.updateRStatusForRouteHeader(
                stgWorkOrderRouteHeader.getWorkOrderRouteHeaderId(),
                stgWorkOrderRouteHeader.getBusinessUnit());
    }

    private void makeLogForWoRoutingRelation(AgentInfoDTO agentInfo, long logId, List<AgentLogDTO> logs, String msg) {
        agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                msg, logs);
    }

    private void processWoRountingRelation(GWorkOrders gWorkOrder, GItemMaster gItemMaster, GItemMasterExt gItemMasterExt, AgentInfoDTO agentInfo, long logId, List<AgentLogDTO> logs) throws Exception {
        if (gItemMaster == null || gItemMasterExt == null) {
            String msg = "Work Order Routing Error: Could not find Item Master record";
            makeLogForWoRoutingRelation(agentInfo, logId , logs, msg);
            return;
        }
        if(!"F".equals(gItemMasterExt.getManufacturingPlanRequired())){
            return;
        }

        if (isNullorEmpty(gItemMaster.getRouteCodeSn()) || gItemMaster.getRouteNumber()==null) {
            //related Part number does not have routing.
            String msg = "No Route Code (" + gItemMaster.getRouteCodeSn() + ") associated to the Part Number(" +
                    gWorkOrder.getPartNumber() + ") and not sent from host. Work Order (" + gWorkOrder.getWorkOrder() + ") processed with no Routing";
            makeLogForWoRoutingRelation(agentInfo, logId, logs, msg);
            return;
        }
        RoutingListDTO routeCode = workOrderService.getSingleRouteCodeForWoOpRelation(gItemMaster);
        if (routeCode == null) {
            //Routing  not found in db
            String msg = "Route Code (" + gItemMaster.getRouteCodeSn() +
                    ") associated to the Part Number(" + gWorkOrder.getPartNumber() + ") cannot be found. Work Order (" + gWorkOrder.getWorkOrder() + ") processed with no Routing";
            makeLogForWoRoutingRelation(agentInfo, logId, logs, msg);
            return;
        }
        String msg = "Route Code (" + gItemMaster.getRouteCodeSn() + ") associated to the Part Number(" +
                gWorkOrder.getPartNumber() + ") started to apply to Work Order (" + gWorkOrder.getWorkOrder() + ")";
        makeLogForWoRoutingRelation(agentInfo, logId, logs, msg);

        createWORoutingAndOperationSteps(gWorkOrder, routeCode);

        msg = "Route Code (" + gItemMaster.getRouteCodeSn() + ") associated to the Part Number(" +
                gWorkOrder.getPartNumber() + ") has been applied to Work Order (" + gWorkOrder.getWorkOrder() + ")";
        makeLogForWoRoutingRelation(agentInfo, logId, logs, msg);
    }

    public void createWORoutingAndOperationSteps(GWorkOrders gWorkOrder,  RoutingListDTO routeCode) throws Exception {
        gWorkOrder.setTemplateRouteCodeUsed(routeCode.getRouteCode());
        gWorkOrder.setTemplateRoutingSeqIdUsed(routeCode.getRoutingSequenceId());
        gWorkOrder.setTemplateRouteRevUsed(routeCode.getRouteRev());
        gWorkOrder.setTemplateRouteNumberUsed(routeCode.getRouteNumber());
        workOrderService.AddWoOpStepRelation(gWorkOrder, false, EnumTypes.LOG_MESSAGE.SYSTEM.getValue());
    }

    private void populateGWorkOrderOperationStepsDefaultValues(
        GWorkOrderOperationSteps gWoOpSteps) throws SQLException {
        gWoOpSteps.setStepSn(0L);
        gWoOpSteps.setGroupId(0L);
        gWoOpSteps.setOperationStatus("");
        gWoOpSteps.setHostItemid(0L);
        gWoOpSteps.setStepOrderSub(1L);
        gWoOpSteps.setFromHost("T");
        gWoOpSteps.setStepOrderMtsn(0L);
        gWoOpSteps.setStepOrderAttachmentGrp(0L);
        gWoOpSteps.setWhoModifiedStep(EnumTypes.LOG_MESSAGE.SYSTEM.getValue());
        gWoOpSteps.setDateModifiedStep(dateUtils.getCurrentUTCDate());
        gWoOpSteps.setPlanApprovalStatus("APPROVED");
        gWoOpSteps.setQtyAccepted(BigDecimal.ZERO);
        gWoOpSteps.setQtyMfg(BigDecimal.ZERO);
        gWoOpSteps.setQtyNcr(BigDecimal.ZERO);
        gWoOpSteps.setQtyScrap(BigDecimal.ZERO);
        gWoOpSteps.setIsStepReversedFromComplete("F");
        gWoOpSteps.setMfgPercentageCmplt(0L);
    }

    private void populateOperationStepsFromOperation(GWorkOrderOperationSteps gWoOpSteps, GOperation gOperation) {
        if (gOperation != null && gOperation.getGOperationPk() > 0L) {
            gWoOpSteps.setLaunchExternalType(gOperation.getLaunchExternalType());
            gWoOpSteps.setOpcodeRevision(gOperation.getRevision());
            gWoOpSteps.setReworkStep(gOperation.getReworkStep());
            gWoOpSteps.setOpControlInspection(gOperation.getOpControlInspection());
            gWoOpSteps.setOpControlManufacturing(gOperation.getOpControlManufacturing());
            gWoOpSteps.setOpControlOsp(gOperation.getOpControlOsp());
        } else {
            gWoOpSteps.setLaunchExternalType("N");
            gWoOpSteps.setOpcodeRevision(1L);
            gWoOpSteps.setReworkStep("F");
            gWoOpSteps.setOpControlInspection("F");
            gWoOpSteps.setOpControlManufacturing("F");
            gWoOpSteps.setOpControlOsp("F");
        }
    }

    private void processWorkOrderOperationSteps(GWorkOrders gWorkOrder, StgWorkOrderRouteHeader stgWorkOrderRouteHeader,
                                                String businessUnit, AgentInfoDTO agentInfo, long logId,
                                                List<AgentLogDTO> logs, boolean isMfgPlanWOUpdating) throws Exception {
        List<StgWorkOrderOperationSteps> stgWoOperationSteps = stgWorkOrderOperationStepsDAO.getStgWoOperationSteps(
                stgWorkOrderRouteHeader.getWorkOrderRouteHeaderId(), businessUnit);
        boolean saveResult = true;
        boolean newOpStepFound = false;
        List<String> businessUnits = businessUnitDAO.getBusinessUnitList(agentInfo.getBusinessUnit());
        for (StgWorkOrderOperationSteps stgWoOpStep : stgWoOperationSteps) {

            GWorkOrderOperationSteps gWoOpSteps = stgWorkOrderOperationStepsDAO.getGWoOperationSteps(
                    stgWorkOrderRouteHeader.getWorkOrder(),
                    stgWoOpStep.getStepOrder(),
                    ((stgWoOpStep.getStepOrderSub() == null) ? 1L : stgWoOpStep.getStepOrderSub()),
                    gWorkOrder.getRouteRev(),
                    stgWorkOrderRouteHeader.getHostOrganization(),
                    0L,
                    businessUnit);
            boolean newOpStepsRecord = !(gWoOpSteps.getGWorkOrderOperStepsPk() > 0L);
            if (!newOpStepsRecord && !"W".equals(gWoOpSteps.getOperationStatus()) && !"A".equals(gWoOpSteps.getOperationStatus())) {
                stgWoOpStep.setrStatus("C");
                stgWorkOrderOperationStepsDAO.saveWorkOrderOperationSteps(stgWoOpStep, false, logId, agentInfo, logs);
                continue;
            }
            if ("D".equals(stgWoOpStep.getTransType())) {
                gWoOpSteps.setRStatus("I");
            }
            String[] nullPropertyNames = getNullPropertyNames(stgWoOpStep);
            String[] propertiesToSkip = null;
            if (newOpStepsRecord) {
                populateGWorkOrderOperationStepsDefaultValues(gWoOpSteps);
                gWoOpSteps.setWorkOrder(gWorkOrder.getWorkOrder());
                gWoOpSteps.setHostMrpType(agentInfo.getMrpType());
                gWoOpSteps.setRouteRev((gWorkOrder.getRouteRev() != null) ? gWorkOrder.getRouteRev() : 1L);
                gWoOpSteps.setStepQty(gWorkOrder.getOrderQty());
                String[] ignoreProperties = {"RStatus"};
                propertiesToSkip = Stream.concat(Arrays.stream(nullPropertyNames),
                        Arrays.stream(ignoreProperties)).toArray(String[]::new);
                copyProperties(stgWoOpStep, gWoOpSteps, propertiesToSkip);
                if (isMfgPlanWOUpdating) {
                    updateOpStepMfgWoChangeEventFields(gWorkOrder, gWoOpSteps);
                }

                GOperation operation = stgOperationDAO.getGOperationWithMBU(stgWoOpStep.getOperationCode(),
                        businessUnits, agentInfo.getBusinessUnit());
                if (!isNull(operation)) {
                    gWoOpSteps.setGOperationHistPk(operation.getGOperationHistPk());
                }
            } else {
                String[] defaultProperties = {"RStatus"};
                propertiesToSkip = Stream.concat(Arrays.stream(nullPropertyNames),
                        Arrays.stream(defaultProperties)).toArray(String[]::new);

                if (isMfgPlanWOUpdating) {
                    agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                            "Operation Step update skipping for duplicate Operation Steps associated with a Manufacturing Plan " +
                                    "for Operation Steps: " + stgWoOpStep.getStepOrder() + "/" + stgWoOpStep.getOperationCode(), logs);
                    stgWoOpStep.setrStatus("C");
                    stgWorkOrderOperationStepsDAO.saveWorkOrderOperationSteps(stgWoOpStep, false, logId, agentInfo, logs);
                    continue;
                }

                if (!woRoutingOperationStepsChanged(stgWoOpStep, gWoOpSteps) && !"D".equals(
                        stgWoOpStep.getTransType())) {
                    agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                            "Operation Step update skipping as no Change found for Operation Steps: " + stgWoOpStep.getStepOrder() + "/" + stgWoOpStep.getOperationCode(), logs);
                    stgWoOpStep.setrStatus("C");
                    stgWorkOrderOperationStepsDAO.saveWorkOrderOperationSteps(stgWoOpStep, false, logId, agentInfo, logs);
                    continue;
                }
                copyProperties(stgWoOpStep, gWoOpSteps, propertiesToSkip);
                if (isNull(gWoOpSteps.getStepQty())) {
                    gWoOpSteps.setStepQty(gWorkOrder.getOrderQty());
                }
                if ("D".equals(stgWoOpStep.getTransType())) {
                    gWoOpSteps.setRouteRev(gWoOpSteps.getRouteRev() - 1);
                }
            }
            if (null != gWoOpSteps.getAltOperation()) {
                gWoOpSteps.setOperationStatus(("Y".equals(gWoOpSteps.getAltOperation())) ? "A" : "W");
            }
            workOrderDAO.updateOperationStepTotalRunHours(gWoOpSteps, gWorkOrder);

            GOperation gOperation = stgOperationDAO.getGOperation(gWoOpSteps.getOperationCode(), businessUnits, businessUnit, false);
            if (gOperation == null) {
                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                        "Defaults used since GOperation record does not exist for the operation step: " + stgWoOpStep.getStepOrder() + "/" + stgWoOpStep.getOperationCode(), logs);
            }
            populateOperationStepsFromOperation(gWoOpSteps, gOperation);
            try {
                logger.debug(
                        "MFGDEBUG =>Saving WO Operation Step record : " + gWoOpSteps + ", and is it NEW ? : " + newOpStepsRecord);
                saveResult = stgWorkOrderOperationStepsDAO.saveOrUpdateGWOOperationSteps(agentInfo, gWoOpSteps,
                        newOpStepsRecord, logId, logs);

            } catch (Exception e) {
                saveResult = false;
                ErrorHandler.handleError(ErrorHandler.getStat(false), e.getMessage(), stgWoOpStep);
                logger.error(e);
            }
            stgWoOpStep.setrStatus(saveResult ? "C" : "E");
            stgWorkOrderOperationStepsDAO.saveWorkOrderOperationSteps(stgWoOpStep, false, logId, agentInfo, logs);

            if(!saveResult){
                setErrorStatusInParentStgTable(logId, logs, stgWorkOrderRouteHeader, stgWorkOrderRouteHeaderDAO, agentInfo, "InterfaceToTipQaDataService.processAgentWorkOrderOperationSteps Exception: ");//why not design as base?
                StgWorkOrder latestParentStgWorkOrder = stgWorkOrderDAO.getStgWorkOrder(businessUnit, stgWorkOrderRouteHeader.getWorkOrder());
                setErrorStatusInParentStgTable(logId, logs, latestParentStgWorkOrder, stgWorkOrderDAO, agentInfo, "InterfaceToTipQaDataService.processAgentWorkOrderOperationSteps Exception: ");
            }

            if (saveResult) {
                newOpStepFound = newOpStepFound || newOpStepsRecord;
            }
        }

        if (newOpStepFound && isMfgPlanWOUpdating) {
            handleChangeEventForWorkOrderWithMfgPlan(gWorkOrder);
        }
    }

    private void updateOpStepMfgWoChangeEventFields(GWorkOrders gWorkOrder, GWorkOrderOperationSteps gWoOpSteps) {
        if (EnumTypes.PLAN_APPROVAL_STATUS.APPROVED.getValue().equals(gWorkOrder.getPlanApprovalStatus())) {
            gWoOpSteps.setPlanApprovalStatus(EnumTypes.PLAN_APPROVAL_STATUS.NEW.getValue());
            // Change Event updates the following field values in Work Order but not in Operation Step
            gWoOpSteps.setChangeEventNum(gWorkOrder.getChangeEventNum() + 1L);
            gWoOpSteps.setRouteRev(gWorkOrder.getRouteRev() + 1L);
        } else {
            // Planning Approval Status WAITING: Cancel Approval function updates operation steps based on Status WAITING
            // Planning Approval Status NEW: Syncing Operation Step with Work Order Change Event fields is sufficient
            gWoOpSteps.setPlanApprovalStatus(gWorkOrder.getPlanApprovalStatus());
            gWoOpSteps.setChangeEventNum(gWorkOrder.getChangeEventNum());
        }
    }

    private void handleChangeEventForWorkOrderWithMfgPlan(GWorkOrders gWorkOrder) throws Exception {

        if (EnumTypes.PLAN_APPROVAL_STATUS.APPROVED.getValue().equals(gWorkOrder.getPlanApprovalStatus())) {
            WorkInstChangeEventRequestDTO workInstChangeEventRequestDTO = new WorkInstChangeEventRequestDTO();
            workInstChangeEventRequestDTO.setQryResult(new WorkOrderQueryResult());
            copyProperties(gWorkOrder, workInstChangeEventRequestDTO.getQryResult());
            workInstChangeEventRequestDTO.setBusinessUnit(gWorkOrder.getBusinessUnit());
            workOrderService.workInstChangeEvent(workInstChangeEventRequestDTO);
        } else if (EnumTypes.PLAN_APPROVAL_STATUS.WAITING.getValue().equals(gWorkOrder.getPlanApprovalStatus())) {
            CancelPlanApprovalRequestDTO cancelPlanApprovalRequestDTO = new CancelPlanApprovalRequestDTO();
            cancelPlanApprovalRequestDTO.setItemValue(gWorkOrder.getWorkOrder());
            cancelPlanApprovalRequestDTO.setBusinessUnit(gWorkOrder.getBusinessUnit());
            cancelPlanApprovalRequestDTO.setPlanNumber(gWorkOrder.getPlanNumber());
            cancelPlanApprovalRequestDTO.setPlanRevision(gWorkOrder.getPlanRevision());
            cancelPlanApprovalRequestDTO.setPlanItem("WORK ORDER");
            try {
                manufacturingPlanService.cancelPlanApproval(cancelPlanApprovalRequestDTO);
            } catch (Throwable th) {
                Exception ex = new Exception(th);
                throw ex;
            }
        }
    }

    private Boolean processSubAgentWOPickList(GBusinessUnit gBusinessUnit, InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {

        Boolean response = false;
        int agentRecordProcessCount = 0;
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        long logId = interfaceAgentLogDTO.getLogId();
        List<AgentLogDTO> logs = interfaceAgentLogDTO.getLogs();
        String uniqueIdentifier = "";

        try {
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                    "Started Work Order Picklist", logs);
            String businessUnit = gBusinessUnit.getBusinessUnit();
            boolean createConfig = "T".equals(gBusinessUnit.getUsePickListCreateConfig());
            boolean referentialTraceability = "T".equals(gBusinessUnit.getReferentialTraceability());
            List<StgWoPickList> stgWoPickLists = stgWoPickListDAO.getWoPickList(businessUnit);
            if(stgWoPickLists != null){
                agentRecordProcessCount = stgWoPickLists.size();
            }
            List<String> processedPickListWorkOrderList = new ArrayList<>();
            for (StgWoPickList stgWoPickList : stgWoPickLists) {
                if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                    break;
                }
                uniqueIdentifier = getWoPickListIdentifier(stgWoPickList);

                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Work Order Picklist record: " + stgWoPickList.getWoPickListId(), logs);

                String[] propertiesToSkip = null;
                Boolean saveResult = true;
                GWorkOrdersPickList gWoPickList = stgWoPickListDAO.getGWoPickList(stgWoPickList);
                String errorMessage = null;
                Boolean newRecord = !(gWoPickList.getGWorkOrdersPickListPk() > 0L);

                if ("I".equals(stgWoPickList.getrStatus()) && !newRecord) {
                    if (referentialTraceability) {
                        List<GWorkOrdersPickList> gWoPickLists = stgWoPickListDAO.getGWoPickList(
                                stgWoPickList.getWorkOrder(), stgWoPickList.getLlComponentBomConfigId(),
                                stgWoPickList.getHostOrganization(), businessUnit);
                        for (GWorkOrdersPickList woPickList : gWoPickLists) {
                            woPickList.setRStatus("I");
                            stgWoPickListDAO.saveGWoPickList(gWoPickList, logId, agentInfo, logs);
                        }
                    } else {
                        GWorkOrdersPickList woPickList = stgWoPickListDAO.getGWoPickList(stgWoPickList.getWorkOrder(),
                                stgWoPickList.getPicklistSeqNo(), businessUnit);
                        if (!isNull(woPickList)) {
                            woPickList.setRStatus("I");

                            stgWoPickListDAO.saveGWoPickList(gWoPickList, logId, agentInfo, logs);
                        }
                    }
                }
                String[] nullPropertyNames = getNullPropertyNames(stgWoPickList);
                String[] defaultProperties = {"taskId", "projectId", "locatorId"};
                propertiesToSkip = Stream.concat(Arrays.stream(nullPropertyNames),
                        Arrays.stream(defaultProperties)).toArray(String[]::new);
                copyProperties(stgWoPickList, gWoPickList, propertiesToSkip);

               if (newRecord) {
                   if(stgWoPickList.getPicklistSeqNo() <= 0L) {
                       BigDecimal sequenceNo = stgWoPickListDAO.getPickListSequenceNo(gWoPickList.getWorkOrder(),
                               gWoPickList.getHostOrganization(), businessUnit);
                       gWoPickList.setPicklistSeqNo(sequenceNo);
                   } else {
                       gWoPickList.setPicklistSeqNo(BigDecimal.valueOf(stgWoPickList.getPicklistSeqNo()));
                   }
                }
                if (stgWoPickList.getProjectId() != null) {
                    gWoPickList.setProjectId(stgWoPickList.getProjectId());
                }
                if (stgWoPickList.getLocatorId() != null) {
                    gWoPickList.setLocatorId(stgWoPickList.getLocatorId());
                }
                if (stgWoPickList.getTaskId() != null) {
                    gWoPickList.setTaskId(stgWoPickList.getTaskId());
                }
                gWoPickList.setWhoModified(EnumTypes.LOG_MESSAGE.SYSTEM.getValue());
                gWoPickList.setDateModified(dateUtils.getCurrentUTCDate());
                Integer countReceiverRecord = 0;
                List<String> heatCodes = new ArrayList<>();
                if (referentialTraceability) {
                    if (!isNull(stgWoPickList.getSerialNumber()) && !isNull(stgWoPickList.getComponent())) {
                        Object[] serializedResult = stgWoPickListDAO.getSerializedHeatCode(stgWoPickList.getComponent(),
                                stgWoPickList.getSerialNumber(), businessUnit);
                        if (!isNull(serializedResult)) {
                            //gWoPickList.setHeatCode((String) serializedResult[0]);
                            heatCodes.add((String) serializedResult[0]);
                        }
                    }

                    // TCS-1470/TWJ-6751 - populate tracebility using reciever number
                    if (!isNull(stgWoPickList.getReceiverNumber())) {
                        List<Object[]>  serializedResult = stgWoPickListDAO.getSerializedTraceability(stgWoPickList.getComponent(), stgWoPickList.getReceiverNumber(), businessUnit);
                        if( serializedResult != null && serializedResult.size() >0) {
                            Object[] queryResult = serializedResult.get(0);
                            gWoPickList.setHeatCode((String) queryResult[0]);
                            gWoPickList.setBatchLotCode((String) queryResult[1]);
                            gWoPickList.setDateCode((String) queryResult[2]);
                        }
                    }

                    if (!isNull(stgWoPickList.getBatchLotCode())) {
                        countReceiverRecord = stgWoPickListDAO.referentialTraceabilityCount(
                                stgWoPickList.getBusinessUnit(), stgWoPickList.getComponent(),
                                stgWoPickList.getBatchLotCode());
                        List<Object[]> lotControlledHeatCodes = stgWoPickListDAO.getLotControlledHeatCode(
                                stgWoPickList.getComponent(), stgWoPickList.getBatchLotCode(), businessUnit);
                        for (Object[] heatCode : lotControlledHeatCodes) {
                            heatCodes.add((String) heatCode[0]);
                        }
                    }
                }
                try {
                    if (countReceiverRecord == 1 && !heatCodes.isEmpty()) {
                        gWoPickList.setHeatCode(heatCodes.get(0));
                    }
                    saveResult = stgWoPickListDAO.saveGWoPickList(gWoPickList, logId, agentInfo, logs);
                    BigDecimal pickLostSequenceNo = gWoPickList.getPicklistSeqNo();
                    BigDecimal increment = new BigDecimal("0.001");
                    if (countReceiverRecord > 1) {
                        for (String heatCode : heatCodes) {
                            GWorkOrdersPickList newPickList = (GWorkOrdersPickList) SerializationUtils.clone(
                                    gWoPickList);
                            newPickList.setHeatCode(heatCode);
                            pickLostSequenceNo = pickLostSequenceNo.add(increment);
                            newPickList.setPicklistSeqNo(pickLostSequenceNo);
                            newPickList.setGWorkOrdersPickListPk(0L);
                            stgWoPickListDAO.saveGWoPickList(newPickList, logId, agentInfo, logs);
                        }
                    }
                } catch (Exception ex) {
                    ex.printStackTrace();
                    saveResult = false;
                    logger.error(ex);
                }

                stgWoPickList.setrStatus(saveResult ? "C" : "E");
                if(saveResult && !processedPickListWorkOrderList.contains(stgWoPickList.getWorkOrder())){
                    processedPickListWorkOrderList.add(stgWoPickList.getWorkOrder());
                }
                ErrorHandler.handleError(ErrorHandler.getStat(saveResult), errorMessage, stgWoPickList);
                interfaceAgentNotificationService.handleAgentNotifications(stgWoPickList, uniqueIdentifier, interfaceAgentLogDTO.getAgentNotifications());
                stgWoPickListDAO.saveWoPickList(stgWoPickList, false, logId, agentInfo, logs);

                stgWoPickListDAO.updateRStatus(stgWoPickList.getWorkOrder(), businessUnit);

                if(!saveResult){
                    StgWorkOrder stgWorkOrderWithError = stgWorkOrderDAO.getStgWorkOrder(businessUnit, stgWoPickList.getWorkOrder());
                    setErrorStatusInParentStgTable(logId, logs, stgWorkOrderWithError, stgWorkOrderDAO, agentInfo, "InterfaceToTipQaDataService.processAgentPickList Exception: ");
                }
                response = true;
            }

            if (createConfig) {
                for(String workOrder: processedPickListWorkOrderList){
                    updateTraceableConfiguration(agentInfo, workOrder, businessUnit, logId, logs);
                }
            }
        } catch (Exception e) {
            logExceptionForAgent(e, "InterfaceToTipQaDataService.processAgentPickList", uniqueIdentifier, interfaceAgentLogDTO);
        }
        agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                "Completed Work Order Picklist", logs);
        if (agentRecordProcessCount > 0L) {
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                    agentRecordProcessCount + " Records have been processed by the Work Order Picklist Agent", logs);
        }
        return response;
    }

    private String getWoPickListIdentifier(StgWoPickList gWoPickList) {
        return "WO Pick List recpord -  Work order: " + gWoPickList.getWorkOrder() +
                ", Sequence No: " + gWoPickList.getPicklistSeqNo() +
                ", Business Unit: " + gWoPickList.getBusinessUnit() +
                ", Component: " + gWoPickList.getComponent() +
                ", Component Rev: " + gWoPickList.getComponentRev() +
                ", Operation: " + gWoPickList.getOperation() +
                ", Warehouse: " + gWoPickList.getWarehouse() +
                ", Receiver Number: " + gWoPickList.getReceiverNumber() +
                ", Serial Number: " + gWoPickList.getSerialNumber() +
                ", Batch Lot Code: " + gWoPickList.getBatchLotCode() +
                ", Date Code: " + gWoPickList.getDateCode() +
                ", Heat Code: " + gWoPickList.getHeatCode();
    }
    
    public void updateOperationSteps(GWorkOrders gWorkOrders) {
        List<GWorkOrderOperationSteps> stepList = workOrderDAO.getGWorkOrderOperationSteps(gWorkOrders.getWorkOrder(), 
                gWorkOrders.getBusinessUnit());
        if (!stepList.isEmpty()) {
            for (GWorkOrderOperationSteps gWorkOrderOperationSteps : stepList) {
                gWorkOrderOperationSteps.setStepQty(gWorkOrders.getOrderQty());
                workOrderDAO.saveGWorkOrderOperationSteps(gWorkOrderOperationSteps, false);
            }
        }
        return;
    }


    private void evaluateManufacture(GWorkOrders gWorkOrders, GItemMaster itemMaster, GItemMasterExt gItemMasterExt) throws SQLException {
        List<String> businessUnitList = businessUnitDAO.getBusinessUnitList(gWorkOrders.getBusinessUnit());

        if(gWorkOrders.getPlanNumber() != 0 || !"REL".equals(gWorkOrders.getWorkOrderStatus())) {
            if ("REL".equals(gWorkOrders.getWorkOrderStatus())) {
                updateOperationSteps(gWorkOrders);
            }
            return;
        }
        logger.debug("MFGDEBUG =>gItemMasterExt record is " + gItemMasterExt);
        if (itemMaster != null && gItemMasterExt != null && !isNullorEmpty(
                gItemMasterExt.getManufacturingPlanRequired()) && gItemMasterExt.getManufacturingPlanRequired().equals(
                "T")) {
            List<WorkOrderManufacturingDTO> woManufacturingList = workOrderDAO.getWorkOrderManufacturing(
                    gWorkOrders.getPartNumber(), gWorkOrders.getPartRevision(), gWorkOrders.getAlternate(),
                    gWorkOrders.getMrpRouteRev(), gWorkOrders.getRouteNumber(), businessUnitList);
            logger.debug("MFGDEBUG =>WorkOrderManufacturingDTO records are " + woManufacturingList);
            if (!woManufacturingList.isEmpty()) {
                logger.debug("MFGDEBUG =>PLAN LIST FOR THE WO IS NOT EMPTY ");
                WorkOrderManufacturingDTO planWithMaxRevision = woManufacturingList.get(0);
                logger.debug("MFGDEBUG =>planWithMaxRevision is " + planWithMaxRevision);
                if ("APPROVED".equals(planWithMaxRevision.getPlanApprovalStatus())) {
                    gWorkOrders.setPlanNumber(planWithMaxRevision.getPlanNumber());
                    gWorkOrders.setPlanRevision(planWithMaxRevision.getPlanRevision());
                    gWorkOrders.setAlternate(planWithMaxRevision.getAlternate());
                    gWorkOrders.setMrpRouteRev(planWithMaxRevision.getMrpRouteRev());
                    integrateRoutingWithWo(gWorkOrders, businessUnitList);
                } else {
                    logger.debug("MFGDEBUG =>BUT THE PLANWithMaxRevision is NOT APPROVED");
                    if (planWithMaxRevision.getPlanRevision() != 1 && !"T".equals(
                            planWithMaxRevision.getPriorPlanOnHold())) {
                        logger.debug(
                                "MFGDEBUG =>THE PLANWithMaxRevision is NOT AT REV 1 and Get Prior Plan On Hold is NOT " +
                                 "TRUE");
                        for (WorkOrderManufacturingDTO record : woManufacturingList) {
                            if (record.getPlanRevision() > 1 && "APPROVED".equals(record.getPlanApprovalStatus())) {
                                gWorkOrders.setPlanNumber(record.getPlanNumber());
                                gWorkOrders.setPlanRevision(record.getPlanRevision());
                                gWorkOrders.setAlternate(record.getAlternate());
                                gWorkOrders.setMrpRouteRev(record.getMrpRouteRev());
                                logger.debug("MFGDEBUG =>ASSOCIATING A PRIOR PLAN WITH WO " + record);
                                integrateRoutingWithWo(gWorkOrders, businessUnitList);
                                break;
                            }
                        }
                    }
                }
            }
        }
    }

    private boolean shouldRunWoRoutingForMfg(GWorkOrders gWorkOrders, GItemMaster itemMaster, StgWorkOrderRouteHeader routeHeader,
                                             boolean validateAndSendPlannerEmail, AgentInfoDTO agentInfo,
                                             long logId) throws SQLException, Exception {
        boolean shouldRunWORoutingForMfgPlan = true;

        if (itemMaster != null) {
            GItemMasterExt gItemMasterExt = itemDAO.getItemMasterExt(itemMaster.getPartNumber(), itemMaster.getBusinessUnit());
            if (gItemMasterExt != null && !isNullorEmpty(
                    gItemMasterExt.getManufacturingPlanRequired()) && gItemMasterExt.getManufacturingPlanRequired().equals(
                    "T")) {
                shouldRunWORoutingForMfgPlan = false;
                if (validateAndSendPlannerEmail) {
                    sendPlannerEmailIfPlanNotAvailableOrNotApproved(gWorkOrders, itemMaster, routeHeader, agentInfo, logId);
                }
            }
        }
        return shouldRunWORoutingForMfgPlan;
    }

    private long getRouteNumberOrDefault(StgWorkOrderRouteHeader routeHeader) {
        return (routeHeader == null || routeHeader.getTemplateRouteNumberUsed() == null || routeHeader.getTemplateRouteNumberUsed() < 1)
                ? 1
                : routeHeader.getTemplateRouteNumberUsed();
    }
    private long getRouteNumberOrDefault(StgRouting routing) {
        return (routing == null || routing.getRouteNumber() < 1)
                ? 1
                : routing.getRouteNumber();
    }

    private void sendPlannerEmailIfPlanNotAvailableOrNotApproved(GWorkOrders gWorkOrders, GItemMaster itemMaster,
                                                                 StgWorkOrderRouteHeader routeHeader,
                                                                 AgentInfoDTO agentInfo,
                                                                 long logId) throws SQLException, Exception {

        List<String> businessUnitList = new ArrayList<>();
        businessUnitList.add(gWorkOrders.getBusinessUnit());
        businessUnitList.add(businessUnitDAO.getGBusinessUnit(gWorkOrders.getBusinessUnit()).getParentBu());
        List<AgentLogDTO> logs = new ArrayList<>();
        List<WorkOrderManufacturingDTO> woManufacturingList = workOrderDAO.getWorkOrderManufacturing(
                gWorkOrders.getPartNumber(), gWorkOrders.getPartRevision(), gWorkOrders.getAlternate(),
                gWorkOrders.getMrpRouteRev(), getRouteNumberOrDefault(routeHeader), businessUnitList);

        //send email if no plan or max rev plan is not approved
        if (woManufacturingList.isEmpty() || !"APPROVED".equals(woManufacturingList.get(0).getPlanApprovalStatus())) {
            OracleToQAOptions oracleAgentOptions = agentInfo.getInterfaceOptions().oracleToQAOptions;
            //DeltekToQAOptions deltekToQAOptions = agentInfo.getInterfaceOptions().deltekToQAOptions;
            HostToQAOptions hostToQaOptions = agentInfo.getInterfaceOptions().getHostToQAOptionsData();
            if ((agentInfo.getMrpType().equals(EnumTypes.MRP_TYPE.ORACLE.getValue()) && "T".equals(
                    oracleAgentOptions.activateWoRouteEmail)) || (EnumTypes.MRP_TYPE.TIPQA.getValue().equals(
                    agentInfo.getMrpType()) && "T".equals(hostToQaOptions.activateWoRouteEmail))) {
                String emailTemplate = null;
                if (agentInfo.getMrpType().equals(EnumTypes.MRP_TYPE.ORACLE.getValue()) && !isNullorEmpty(
                        oracleAgentOptions.emailTemplateWoRoute)) {
                    emailTemplate = oracleAgentOptions.emailTemplateWoRoute;
                } else if (EnumTypes.MRP_TYPE.TIPQA.getValue().equals(agentInfo.getMrpType()) && !isNullorEmpty(
                        hostToQaOptions.emailTemplateWoRoute)) {
                    emailTemplate = hostToQaOptions.emailTemplateWoRoute;
                }
                // use default email if no template
                if (!isNullorEmpty(emailTemplate) && !isNullorEmpty(itemMaster.getPartPlanner())) {
                    AcIdAssociation acAssociation = accessControlDAO.getLoginAssociation(itemMaster.getPartPlanner(),
                            "PLANNER");
                    if (!isNull(acAssociation)) {
                        AcIds acIds = accessControlDAO.getLoginId(acAssociation.getLoginid());
                        if (!isNull(acIds)) {
                            try {
                                notificationTemplateService.writeEmailRecordForIntWoRoute(gWorkOrders, itemMaster,
                                        emailTemplate, agentInfo, acIds);
                                String logMessage = "Work order(" + gWorkOrders.getWorkOrder() + ") with no routing. " +
                                 "Email submitted to planner(" + acIds.getLoginid() + ")";
                                agentLog.addNextAgentLog(agentInfo, logId,
                                        EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, logMessage, logs);
                            } catch (Exception e) {
                                String stackTrace = AgentUtil.getStackTraceMessage(e);
                                agentLog.addNextAgentLog(agentInfo, logId,
                                        EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                                        "InterfaceToTipQaDAO Exception: " + e.getMessage() + " Email Template " +
                                         "exception",
                                        logs, stackTrace);
                                logger.error(e);
                            }
                        }
                    }
                } else {
                    agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                            "Work Order with no Routing", logs);
                }
            }
        }
    }

    private void integrateRoutingWithWo(GWorkOrders workOrderNew, List<String> businessUnitList) throws SQLException {
        GRouteCode routeListResponse = gRouteCodeDAO.getRouteCodeByManufacturingPlan(workOrderNew.getPlanNumber(),
                workOrderNew.getPlanRevision(), businessUnitList);
        logger.debug("MFGDEBUG =>ROUTE CODE RECORD TO ADD WO STEP RELATION IS " + routeListResponse);
        if (routeListResponse != null) {
            workOrderNew.setRouteReleased("T");
            workOrderNew.setTemplateRouteCodeUsed(routeListResponse.getRouteCode());
            workOrderNew.setTemplateRoutingSeqIdUsed(routeListResponse.getRoutingSequenceId());
            workOrderNew.setTemplateRouteRevUsed(routeListResponse.getRouteRev());
            workOrderNew.setTemplateRouteNumberUsed(routeListResponse.getRouteNumber());
            workOrderNew.setMrpRouteRev(routeListResponse.getMrpRouteRev());
            workOrderNew.setWhoModifiedRouting(routeListResponse.getWhoModified());
            workOrderNew.setDateModifiedRouting(routeListResponse.getDateModified());
            addWoOpStepRelation(workOrderNew, businessUnitList);
        }
    }

    private void addWoOpStepRelation(GWorkOrders workOrder, List<String> businessUnits) throws SQLException {
        workOrderDAO.deleteWoStepRelation(workOrder.getWorkOrder(), null, businessUnits);
        Date now = dateUtils.getCurrentUTCDate();
        logger.debug("MFGDEBUG =>Adding WO Step Relation for GWorkOrder " + workOrder);
        Boolean newRecord = !(workOrder.getGWorkOrdersPk() > 0L);
        if (!isNullorEmpty(workOrder.getTemplateRouteCodeUsed())) {
            GRouteCode routeCode = gRouteCodeDAO.getRouteCode(workOrder.getTemplateRouteCodeUsed(), businessUnits,
                    workOrder.getTemplateRoutingSeqIdUsed(), workOrder.getTemplateRouteNumberUsed(),
                    workOrder.getPlanNumber(), workOrder.getPlanRevision(), workOrder.getMrpRouteRev(),
                    workOrder.getAlternate());
            logger.debug(
                    "MFGDEBUG =>The Route Code retrieved since Template Route Code is available in WO is " + routeCode);
            List<GRouteOperationSteps> gOperationSteps = new ArrayList<>();
            if (routeCode != null) {
                logger.debug("MFGDEBUG =>About to associate WO Operation Steps ");
                gOperationSteps.addAll(gRouteCodeDAO.getRouteOperationDetail(workOrder.getTemplateRouteCodeUsed(),
                        routeCode.getRouteRev(), workOrder.getTemplateRoutingSeqIdUsed(), businessUnits,
                        routeCode.getRouteNumber(), routeCode.getPlanNumber(), routeCode.getPlanRevision(),
                        routeCode.getMrpRouteRev(), routeCode.getAlternate()));
                logger.debug("MFGDEBUG =>Done associating WO Operation Steps " + gOperationSteps);
            }
            for (GRouteOperationSteps opSp : gOperationSteps) {
                GWorkOrderOperationSteps gWorkOrderOperationSteps = new GWorkOrderOperationSteps();
                String[] skipProperties = {"routeRev"};
                copyProperties(workOrder, gWorkOrderOperationSteps, skipProperties);
                copyProperties(opSp, gWorkOrderOperationSteps);
                if ("N".equals(opSp.getAltOperation())) {
                    gWorkOrderOperationSteps.setOperationStatus("W");
                } else {
                    gWorkOrderOperationSteps.setOperationStatus("A");
                }
                if (gWorkOrderOperationSteps.getQtyAccepted() == null) {
                    gWorkOrderOperationSteps.setQtyAccepted(BigDecimal.ZERO);
                }
                if (gWorkOrderOperationSteps.getQtyScrap() == null) {
                    gWorkOrderOperationSteps.setQtyScrap(BigDecimal.ZERO);
                }
                if (gWorkOrderOperationSteps.getQtyNcr() == null) {
                    gWorkOrderOperationSteps.setQtyNcr(BigDecimal.ZERO);
                }
                if (gWorkOrderOperationSteps.getQtyMfg() == null) {
                    gWorkOrderOperationSteps.setQtyMfg(BigDecimal.ZERO);
                }
                if (newRecord || "REL".equals(workOrder.getWorkOrderStatus())
                        || isNull(gWorkOrderOperationSteps.getStepQty())) {
                    gWorkOrderOperationSteps.setStepQty(workOrder.getOrderQty());
                }
                // GRouteOperationSteps does not have MfgPercentageCmplt field
                gWorkOrderOperationSteps.setMfgPercentageCmplt(0L);

                gWorkOrderOperationSteps.setRouteRev(workOrder.getRouteRev());
                gWorkOrderOperationSteps.setDateModifiedStep(now);
                decideStepPlanNumberWhileAddingWoOpStep(gWorkOrderOperationSteps);
                gWorkOrderOperationSteps.setWhoModifiedStep(EnumTypes.LOG_MESSAGE.SYSTEM.getValue());
                workOrderDAO.updateOperationStepTotalRunHours(gWorkOrderOperationSteps, workOrder);
                workOrderDAO.saveGWorkOrderOperationSteps(gWorkOrderOperationSteps, false);
            }
        } else if (!isNullorEmpty(workOrder.getWoRoutingTemplate())) {
            logger.debug("MFGDEBUG =>The WO did not have Template Route Code SET ");
            List<WoOpStepResultDTO> woOpStepRelList = workOrderDAO.getWorkOrderOpStepRelationWithOperationPlan(
                    workOrder.getWoRoutingTemplate(), workOrder.getBusinessUnit(), businessUnits,
                    workOrder.getWoRoutingTemplateRev());
            logger.debug("MFGDEBUG =>Associating these WO Operation Steps to the WO " + woOpStepRelList);
            for (WoOpStepResultDTO opSp : woOpStepRelList) {
                GWorkOrderOperationSteps gWorkOrderOperationSteps = new GWorkOrderOperationSteps();
                copyProperties(opSp, gWorkOrderOperationSteps);
                copyProperties(workOrder, gWorkOrderOperationSteps);
                gWorkOrderOperationSteps.setOperationStatus("W");
                if (gWorkOrderOperationSteps.getQtyAccepted() == null) {
                    gWorkOrderOperationSteps.setQtyAccepted(BigDecimal.ZERO);
                }
                if (gWorkOrderOperationSteps.getQtyScrap() == null) {
                    gWorkOrderOperationSteps.setQtyScrap(BigDecimal.ZERO);
                }
                if (gWorkOrderOperationSteps.getQtyNcr() == null) {
                    gWorkOrderOperationSteps.setQtyNcr(BigDecimal.ZERO);
                }
                if (gWorkOrderOperationSteps.getQtyMfg() == null) {
                    gWorkOrderOperationSteps.setQtyMfg(BigDecimal.ZERO);
                }
                if (newRecord || "REL".equals(workOrder.getWorkOrderStatus())
                        || isNull(gWorkOrderOperationSteps.getStepQty())) {
                    gWorkOrderOperationSteps.setStepQty(workOrder.getOrderQty());
                }
                gWorkOrderOperationSteps.setMfgPercentageCmplt(0L);
                
                gWorkOrderOperationSteps.setRouteRev(workOrder.getRouteRev());
                gWorkOrderOperationSteps.setDateModifiedStep(now);
                gWorkOrderOperationSteps.setWhoModifiedStep(EnumTypes.LOG_MESSAGE.SYSTEM.getValue());
                decideStepPlanNumberWhileAddingWoOpStep(gWorkOrderOperationSteps);
                workOrderDAO.updateOperationStepTotalRunHours(gWorkOrderOperationSteps, workOrder);
                workOrderDAO.saveGWorkOrderOperationSteps(gWorkOrderOperationSteps, false);
            }
        }
    }

    public void decideStepPlanNumberWhileAddingWoOpStep(GWorkOrderOperationSteps woOpStep) {
        //Wo op step can only have specific plan number and revision if there is an operation instance for that plan
        List<String> businessUnitList = new ArrayList<>();
        businessUnitList.add(woOpStep.getBusinessUnit());
        //This method looks for plan specific op instance, if not found, return (0,0) instance
        GOperation operation = gOperationDAO.getOperationByHist(woOpStep.getGOperationHistPk());
//        GOperation operation = operationCodeService.getPlanSpecificOperation(woOpStep.getOperationCode(), woOpStep.getPlanNumber(), woOpStep.getPlanRevision(), businessUnitList);
        if(operation != null) {
            woOpStep.setPlanNumber(operation.getPlanNumber());
            woOpStep.setPlanRevision(operation.getPlanRevision());
        }
    }

    private void updateLowerRevisions(AgentInfoDTO agentInfo, List<Object[]> upperConfigs, List<Object[]> lowerConfigs,
                                      String workOrder, String businessUnit, Long logId,
                                      List<AgentLogDTO> logs) throws Exception {

        agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                "Before applying PickList records to configurations for Work Order, " + workOrder, logs);

        for (Object[] upper : upperConfigs) {
            BigDecimal newUlRev = (BigDecimal) upper[3];
            BigDecimal oldUlRev = (BigDecimal) upper[5];
            if (Objects.equals(newUlRev, oldUlRev)) {
                continue;
            }
            List<Object[]> filteredDataset = new ArrayList<>();
            for (Object[] lower : lowerConfigs) {
                if (Objects.equals(upper[0], lower[3])) {
                    filteredDataset.add(lower);
                }
            }

            for (Object[] lower : filteredDataset) {
                lower[12] = upper[3];
                updateOrSaveLoweTracebility(lower, businessUnit, true);
            }
            updateUpperTraceability(((BigDecimal) upper[0]).longValue(), oldUlRev, newUlRev, businessUnit);
        }

        agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                "After applying PickList records to configurations for Work Order, " + workOrder, logs);
    }

    private String getKeyForPickList(GWorkOrdersPickList pickList) {
        return isNullorEmpty(pickList.getLlComponentBomConfigId()) ? pickList.getComponent() : pickList.getLlComponentBomConfigId();
    }

    private void updateTraceableConfiguration(AgentInfoDTO agentInfo, String workOrder,
                                              String businessUnit, Long logId,
                                              List<AgentLogDTO> logs) throws Exception {
        List<GWorkOrdersPickList> gWoPickListsResult = stgWoPickListDAO.getGWoPickLists(
                workOrder, businessUnit);
        if (gWoPickListsResult.isEmpty()) {
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                    "G Work Orders Picklist Is Empty", logs);
            return;
        }

        BigDecimal orderQty = stgWorkOrderDAO.getWorkOrder(workOrder,
                businessUnit).getOrderQty();
        BigDecimal qtyConfigurations = stgWoPickListDAO.getRowCount("SN_UPPER_LEVEL",
                workOrder, businessUnit);
        BigDecimal qtyAllocatedSerial = stgWoPickListDAO.getRowCount("G_SERIAL_ASSIGN",
                workOrder, businessUnit);

        if (Objects.equals(orderQty, qtyConfigurations)) {

            String logMessage = String.format(
                    "%s: Cannot automatically apply pick list data to Work Order configurations. Work Order quantity " +
                     "is %s.\n" + " Number of serial numbers allocated for work order is %s\n" + " Number of " +
                      "configurations created is %s",
                    workOrder, String.valueOf(orderQty), String.valueOf(qtyAllocatedSerial),
                    String.valueOf(qtyConfigurations));
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.WARNING, logMessage,
                    logs);
            return;
        }


        List<Object[]> upperConfigurations = stgWoPickListDAO.getConfigurations(workOrder,
                businessUnit, false);
        List<Object[]> lowerConfigurations = stgWoPickListDAO.getConfigurations(workOrder,
                businessUnit, true);
        Map<BigDecimal, Boolean> lowerConfigProcessedCnt = new HashMap<>();

        Map<String, List<String> > serialNumberCountMap = new HashMap<>();
        Map<String, List<String> > lotCodeCountMap = new HashMap<>();

        for(GWorkOrdersPickList pickList : gWoPickListsResult) {
            String keyValueOfPickList = getKeyForPickList(pickList);
            if (!isNullorEmpty(pickList.getSerialNumber())) {
                List<String> serialNumberCountList = serialNumberCountMap.get(keyValueOfPickList);
                if(serialNumberCountList == null) {
                    serialNumberCountList = new ArrayList<>();
                }
                if(!serialNumberCountList.contains(pickList.getSerialNumber())) {
                    serialNumberCountList.add(pickList.getSerialNumber());
                }
                serialNumberCountMap.put(keyValueOfPickList, serialNumberCountList);
            }

            if (!isNullorEmpty(pickList.getBatchLotCode())) {
                List<String> lotCodeCountList = lotCodeCountMap.get(keyValueOfPickList);
                if(lotCodeCountList == null) {
                    lotCodeCountList = new ArrayList<>();
                }
                if(!lotCodeCountList.contains(pickList.getBatchLotCode())) {
                    lotCodeCountList.add(pickList.getBatchLotCode());
                }
                lotCodeCountMap.put(keyValueOfPickList, lotCodeCountList);
            }
        }

        Map<String, Integer> samePartLowerLevelSeqForDeltek = new HashedMap();
        boolean isDeltekInterface = EnumTypes.MRP_TYPE.DELTEK.getValue().equals(agentInfo.getMrpType());

        for (GWorkOrdersPickList pickList : gWoPickListsResult) {
            BigDecimal totalQtyIssued = stgWoPickListDAO.getTotalQty(pickList.getSerialNumber(),
                    pickList.getWorkOrder(), pickList.getComponent(), pickList.getRStatus(),
                    pickList.getBusinessUnit(), isDeltekInterface);
            BigDecimal qtyPerLine = stgWoPickListDAO.getQtyPerLine(pickList.getWorkOrder(), businessUnit,
                    pickList.getComponent(),
                    pickList.getSerialNumber());
            Integer newSeqForDeltekPart = samePartLowerLevelSeqForDeltek.containsKey(pickList.getComponent()) ?
                    samePartLowerLevelSeqForDeltek.get(pickList.getComponent()) + 1: 1;
            samePartLowerLevelSeqForDeltek.put(pickList.getComponent(), newSeqForDeltekPart);
            List<Object[]> filteredList = new ArrayList<>();
            if (Objects.equals(totalQtyIssued, pickList.getQtyRequired())) {
                filteredList = isDeltekInterface ? getFilteredLowerConfigurationsForDeltek(lowerConfigurations, pickList, newSeqForDeltekPart)
                        : getFilteredLowerConfigurations(lowerConfigurations, pickList);
                if (filteredList.isEmpty()) {
                    String logMessage = String.format(
                            "Could not find component config ID %s in any open configurations for Work Order %s",
                            String.valueOf(isDeltekInterface ? pickList.getComponent() : pickList.getLlComponentBomConfigId()),
                            String.valueOf(pickList.getWorkOrder()));
                    agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                            logMessage, logs);
                    continue;
                }
            }
            // todo : Remove Deltek Checking and add proper drop down population of multiple serial/Lot code based on requirement
            if(!isDeltekInterface && serialNumberCountMap.get(getKeyForPickList(pickList)) != null && serialNumberCountMap.get(getKeyForPickList(pickList)).size() > 1) {
                pickList.setSerialNumber(null);
            }

            if(
                    (!isDeltekInterface && lotCodeCountMap.get(getKeyForPickList(pickList)) != null &&  lotCodeCountMap.get(getKeyForPickList(pickList)).size() > 1) ||
                            (!isDeltekInterface && totalQtyIssued != null && pickList.getQtyIssued() != null && totalQtyIssued.compareTo(pickList.getQtyIssued()) != 0) ) {
                pickList.setBatchLotCode(null);
            }

            BigDecimal qtyAllocated = BigDecimal.ZERO;
            for (int i = 0; i < filteredList.size(); i++) {
                if (qtyAllocated.compareTo(BigDecimal.ZERO) != 0 && !equalBigDecimal(totalQtyIssued, qtyPerLine)) {
                    break;
                }
                BigDecimal llsn = (BigDecimal) filteredList.get(i)[11];
                if(!processLowerConfigForPicklistExplosion(lowerConfigProcessedCnt,llsn , lowerConfigurations.size())){
                    continue;
                }
                BigDecimal llQuantity = PropertyHelper.convertFloatToBigDecimal(filteredList.get(i)[1]);
                if (llQuantity != null &&
                        llQuantity.compareTo(BigDecimal.ZERO) > 0 && llQuantity.compareTo(qtyPerLine) < 0) {
                    qtyAllocated = qtyAllocated.add(llQuantity);
                } else {
                    qtyAllocated = qtyAllocated.add(qtyPerLine);
                }

                boolean[] traceCheckResults = new boolean[2];
                traceCheckResults = canUpdateTraceability(agentInfo, pickList, totalQtyIssued,
                        filteredList.get(i), upperConfigurations, qtyConfigurations, qtyPerLine, logId, logs, traceCheckResults, isDeltekInterface);

                boolean canUpdateTraceExceptLot = traceCheckResults[0];

                boolean canUpdateLot = traceCheckResults[1];;

                boolean fullyPicked = Objects.equals(totalQtyIssued, pickList.getQtyRequired());
                boolean canAdd = fullyPicked && pickList.getRStatus().equals("A");
                if (canUpdateTraceExceptLot || canUpdateLot) {
                    BigDecimal llUlsn = (BigDecimal) filteredList.get(i)[3];
                    for (Object[] upperConfig : upperConfigurations) {
                        BigDecimal ulsn = (BigDecimal) upperConfig[0];
                        if (Objects.equals(llUlsn, ulsn)) {
                            BigDecimal newUlRev = (BigDecimal) upperConfig[3];
                            BigDecimal oldUlRev = (BigDecimal) upperConfig[5];
                            if (newUlRev != null && Objects.equals(newUlRev, oldUlRev)) {
                                newUlRev = newUlRev.add(new BigDecimal("0.001"));
                            }
                            upperConfig[3] = newUlRev;
                        }
                    }
                    if (canAdd) {
                        filteredList.get(i)[18] = pickList.getQtyIssued();
                        if (llQuantity != null && llQuantity.compareTo(totalQtyIssued) < 0) {
                            explodePicklist(agentInfo, filteredList.get(i), upperConfigurations, qtyPerLine,
                                    businessUnit, pickList, logId, logs, canUpdateTraceExceptLot, canUpdateLot);
                        } else {
                            addTracebility(agentInfo, filteredList.get(i), pickList, businessUnit, logId,
                                    logs, canUpdateTraceExceptLot, canUpdateLot);
                        }
                    } else {
                        clearTracebility(agentInfo, filteredList.get(i), pickList, businessUnit, logId,
                                logs);
                    }
                } else {
                    break;
                }
            }
        }
        updateLowerRevisions(agentInfo, upperConfigurations, lowerConfigurations, workOrder,
                businessUnit, logId, logs);
    }

    private void explodePicklist(AgentInfoDTO agentInfo, Object[] lowerConfig, List<Object[]> upperConfigurations,
                                 BigDecimal qtyPerLine, String businessUnit, GWorkOrdersPickList gWorkOrdersPickList,
                                 long logId, List<AgentLogDTO> logs,
                                 boolean canUpdateTraceExceptLot, boolean canUpdateLot) throws Exception {
        Object[] copyOfFlc = (Object[]) SerializationUtils.clone(lowerConfig);
        BigDecimal llUlsn = (BigDecimal) copyOfFlc[3];
        Object[] upperObject = null;
        for (Object[] upperQuery : upperConfigurations) {
            BigDecimal ulsn = (BigDecimal) upperQuery[0];
            if (Objects.equals(llUlsn, ulsn)) {
                upperObject = upperQuery;
                break;
            }
        }
        BigDecimal ulQunatity;
        if (upperObject == null) {
            ulQunatity = BigDecimal.ONE;
        } else {
            ulQunatity = (BigDecimal) upperObject[4];
        }
        BigDecimal llQuantity = PropertyHelper.convertFloatToBigDecimal(copyOfFlc[1]);;
        if (llQuantity != null && qtyPerLine != null) {
            llQuantity = llQuantity.subtract(qtyPerLine);
            copyOfFlc[4] = llQuantity.doubleValue();
            if (ulQunatity != null) {
                BigDecimal totalQuantity = llQuantity.multiply(ulQunatity);
                copyOfFlc[4] = totalQuantity.doubleValue();
            }
        }
        updateOrSaveLoweTracebility(copyOfFlc, businessUnit, true);

        lowerConfig[1] = qtyPerLine.doubleValue();
        if (lowerConfig[1] != null && ulQunatity != null) {
            lowerConfig[4] = qtyPerLine.multiply(ulQunatity).doubleValue();
        }

        updateOrSaveLoweTracebility(lowerConfig, businessUnit, false);
        String logMessage = String.format(
                "Exploded traceability from picklist item %s for work order %s, upper level configuration, %s, " +
                "part, %s",
                String.valueOf(gWorkOrdersPickList.getPicklistSeqNo()), gWorkOrdersPickList.getWorkOrder(),
                String.valueOf(llUlsn), String.valueOf(lowerConfig[5]));

        agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, logMessage, logs);
        addTracebility(agentInfo, lowerConfig, gWorkOrdersPickList, businessUnit, logId, logs, canUpdateTraceExceptLot, canUpdateLot);
    }

    private void addTracebility(AgentInfoDTO agentInfo, Object[] lowerConfig, GWorkOrdersPickList gWorkOrdersPickList,
                                String businessUnit, Long logId, List<AgentLogDTO> logs,
                                boolean canUpdateTraceExceptLot, boolean canUpdateLot) throws Exception {
        if(canUpdateTraceExceptLot){
        lowerConfig[6] = gWorkOrdersPickList.getSerialNumber();
        lowerConfig[8] = gWorkOrdersPickList.getHeatCode();
        }
        if (canUpdateLot) {
            lowerConfig[7] = gWorkOrdersPickList.getBatchLotCode();
        }
        lowerConfig[9] = EnumTypes.LOG_MESSAGE.SYSTEM.getValue();
        lowerConfig[10] = dateUtils.getDateTime();

        updateOrSaveLoweTracebility(lowerConfig, businessUnit, false);
        String logMessage = String.format(
                "Exploded traceability from picklist item %s for work order %s, upper level configuration, %s, " +
                "part, %s",
                String.valueOf(gWorkOrdersPickList.getPicklistSeqNo()), gWorkOrdersPickList.getWorkOrder(),
                String.valueOf(lowerConfig[3]), String.valueOf(lowerConfig[5]));

        agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, logMessage, logs);
    }

    private void updateOrSaveLoweTracebility(Object[] lowerObject, String businessUnit,
                                             boolean newRecord) throws Exception {
        BigDecimal llsn = (BigDecimal) lowerObject[11];

        SnLowerLevel snLowerLevel = stgWoPickListDAO.getSnLowerLevel(llsn.longValue(), businessUnit);
        snLowerLevel.setLlComponentBomConfigId((String) lowerObject[0]);

        BigDecimal llQuantity = PropertyHelper.convertFloatToBigDecimal(lowerObject[1]);
        snLowerLevel.setLlQuantity(llQuantity);

        snLowerLevel.setLlRefDesignator((String) lowerObject[2]);

        BigDecimal totalQuantity = PropertyHelper.convertFloatToBigDecimal(lowerObject[4]);
        snLowerLevel.setTotalQuantity(totalQuantity);

        snLowerLevel.setLlPartNumber((String) lowerObject[5]);
        snLowerLevel.setLlSerialNumber((String) lowerObject[6]);
        snLowerLevel.setLotCode((String) lowerObject[7]);
        snLowerLevel.setHeatCode((String) lowerObject[8]);
        snLowerLevel.setWhoModified((String) lowerObject[9]);
        snLowerLevel.setDateModified((Date) lowerObject[10]);
        snLowerLevel.setUlRev((BigDecimal) lowerObject[12]);
        snLowerLevel.setIssuedQuantity((BigDecimal) lowerObject[18]);
        if (newRecord) {
            snLowerLevel.setSnLowerLevelPk(0);
            snLowerLevel.setLlsn(0);
        }
        SnLowerLevelExt snLowerLevelExt = snLowerLevel.getSnLowerLevelExt();
        if(isNull(snLowerLevelExt)){
            snLowerLevelExt = itemDAO.getSnLowerLevelExt(snLowerLevel.getSnLowerLevelPk());
        }
        snLowerLevel.setSnLowerLevelExt(snLowerLevelExt);
        snLowerLevelExt.setSnLowerLevel(snLowerLevel);
        itemDAO.saveSnLowerLevel(snLowerLevel);
    }

    private void clearTracebility(AgentInfoDTO agentInfo, Object[] lowerConfig, GWorkOrdersPickList gWorkOrdersPickList,
                                  String businessUnit, Long logId, List<AgentLogDTO> logs) throws Exception {
        lowerConfig[6] = null;
        lowerConfig[7] = null;
        lowerConfig[8] = null;
        lowerConfig[9] = EnumTypes.LOG_MESSAGE.SYSTEM.getValue();
        lowerConfig[10] = dateUtils.getDateTime();
        String logMessage = String.format(
                "Exploded traceability from picklist item %s for work order %s, upper level configuration, %s, " +
                "part, %s",
                String.valueOf(gWorkOrdersPickList.getPicklistSeqNo()), gWorkOrdersPickList.getWorkOrder(),
                String.valueOf(lowerConfig[3]), String.valueOf(lowerConfig[5]));
        updateOrSaveLoweTracebility(lowerConfig, businessUnit, false);
        agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, logMessage, logs);
    }

    private boolean[] canUpdateTraceability(AgentInfoDTO agentInfo, GWorkOrdersPickList gWorkOrdersPickList,
                                          BigDecimal totalQtyIssued, Object[] lowerConfigObject,
                                          List<Object[]> upperConfig, BigDecimal qtyConfigurations,
                                          BigDecimal qtyPerLine, Long logId, List<AgentLogDTO> logs,
                                          boolean[] traceCheckResults, boolean isDeltekInterface) {
        boolean result = false;
        boolean isSerialized =
         gWorkOrdersPickList.getSerialNumber() != null && !gWorkOrdersPickList.getSerialNumber().isEmpty();
        boolean isSingleLot = Objects.equals(totalQtyIssued, gWorkOrdersPickList.getQtyIssued());
        String llRegDesignator = (String) lowerConfigObject[2];
        boolean hasReferenceDesignator = llRegDesignator != null && !llRegDesignator.isEmpty() && !"N/A".equals(llRegDesignator);
        boolean fullyPicked = Objects.equals(totalQtyIssued, gWorkOrdersPickList.getQtyRequired());
        boolean canAdd = fullyPicked && gWorkOrdersPickList.getRStatus().equals("A");
        boolean isPickListAlreadyApplier = checkAlreadyPickListApplied(agentInfo, gWorkOrdersPickList,
                lowerConfigObject, upperConfig, totalQtyIssued, logId, logs);
        if (!fullyPicked && isPickListAlreadyApplier) {
            traceCheckResults[0] = true;
            traceCheckResults[1] = true;
            return traceCheckResults;
        }
        if (isSerialized) {
            BigDecimal llQuantity = PropertyHelper.convertFloatToBigDecimal(lowerConfigObject[1]);
            //TWJ-8750 - Ignoring referenceDesignator for deltek interface
            if (!isDeltekInterface) {
                result = (qtyConfigurations.compareTo(BigDecimal.ONE) == 0)
                        && equalBigDecimal(llQuantity, qtyPerLine)
                        && (!hasReferenceDesignator || (BigDecimal.ONE.compareTo(gWorkOrdersPickList.getQtyRequired()) == 0));
            } else {
                result = (qtyConfigurations.compareTo(BigDecimal.ONE) == 0)
                        && equalBigDecimal(llQuantity, qtyPerLine);
            }
            traceCheckResults[0] = result;
            traceCheckResults[1] = result;
        } else {
            //TWJ-8750 - Ignoring referenceDesignator for deltek interface
            if (!isDeltekInterface) {
                traceCheckResults[0] = ((qtyConfigurations.compareTo(BigDecimal.ONE) == 0) || isSingleLot) && !hasReferenceDesignator; //can update all traceability except lot
            } else {
                traceCheckResults[0] = ((qtyConfigurations.compareTo(BigDecimal.ONE) == 0) || isSingleLot); //can update all traceability except lot
            }
                traceCheckResults[1] = ((qtyConfigurations.compareTo(BigDecimal.ONE) == 0) || isSingleLot); //can update lot
        }

        traceCheckResults[0] = traceCheckResults[0] && !(isPickListAlreadyApplier && canAdd);
        traceCheckResults[1] = traceCheckResults[1] && !(isPickListAlreadyApplier && canAdd);
        return traceCheckResults;
    }

    private boolean checkAlreadyPickListApplied(AgentInfoDTO agentInfo, GWorkOrdersPickList gWorkOrdersPickList,
                                                Object[] lowerConfigObject, List<Object[]> upperConfig,
                                                BigDecimal totalQtyIssued, Long logId, List<AgentLogDTO> logs) {
        boolean result = false;
        List<Pair<Integer, String>> locateValues = new ArrayList<>();
        Object[] copyOfFlc = (Object[]) SerializationUtils.clone(lowerConfigObject);
        String semiColon = "";
        String sLocateFields = "";
        if (gWorkOrdersPickList.getHeatCode() != null && !gWorkOrdersPickList.getHeatCode().isEmpty()) {
            sLocateFields = "HEAT_CODE";
            semiColon = ";";
            locateValues.add(new Pair(8, gWorkOrdersPickList.getHeatCode()));
        }

        if (gWorkOrdersPickList.getSerialNumber() != null && !gWorkOrdersPickList.getSerialNumber().isEmpty()) {
            sLocateFields += semiColon + "LL_SERIAL_NUMBER";
            semiColon = ";";
            locateValues.add(new Pair(6, gWorkOrdersPickList.getSerialNumber()));

        }

        if (gWorkOrdersPickList.getBatchLotCode() != null && !gWorkOrdersPickList.getBatchLotCode().isEmpty() && upperConfig.size() == 1) {
            sLocateFields += semiColon + "LOT_CODE";
            locateValues.add(new Pair(7, gWorkOrdersPickList.getBatchLotCode()));
        }

        if (!sLocateFields.isEmpty()) {
            result = true;
            for( Pair<Integer, String> traceability: locateValues){
                result &= traceability.getRight().equals(copyOfFlc[traceability.getLeft()]);
            }
        }

        if (result && (Objects.equals(gWorkOrdersPickList.getQtyIssued(), totalQtyIssued) || "A".equals(
                gWorkOrdersPickList.getRStatus()))) {
            BigDecimal llUlsn = (BigDecimal) lowerConfigObject[3];
            Object[] upperObject = null;
            for (Object[] upperQuery : upperConfig) {
                BigDecimal ulsn = (BigDecimal) upperQuery[0];
                if (Objects.equals(llUlsn, ulsn)) {
                    upperObject = upperQuery;
                    break;
                }
            }
            if (upperObject != null) {
                String logMessage = String.format(
                        "Cannot update because a traceable configuration has been updated with this picklist record " +
                         "already. \n" + "Work Order %s \n" + "Upper Serial Number %s\n" + "Upper Part Number %s\n" + "Lower Serial Number %s\n" + "Lower Lot Code %s\n" + "Pick List not updated.",
                        gWorkOrdersPickList.getWorkOrder(), String.valueOf(upperObject[1]),
                        String.valueOf(upperObject[2]), gWorkOrdersPickList.getSerialNumber(),
                        gWorkOrdersPickList.getBatchLotCode());
                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.WARNING, logMessage,
                        logs);
            }
        }
        return result;
    }

    private List<Object[]> getFilteredLowerConfigurations(List<Object[]> oldList, GWorkOrdersPickList pickListValue) {
        List<Object[]> filteredList = new ArrayList<>();
        for (Object[] result : oldList) {
            String resultId = (String) result[0];
            if (pickListValue.getLlComponentBomConfigId() != null && pickListValue.getLlComponentBomConfigId().equals(resultId)) {
                filteredList.add(result);
            }
        }
        return filteredList;
    }

    private List<Object[]> getFilteredLowerConfigurationsForDeltek(List<Object[]> oldList, GWorkOrdersPickList pickListValue, int partSequence) {
        List<Object[]> filteredList = new ArrayList<>();
        int foundSoFar = 0;
        for (Object[] result : oldList) {
            String partNumberOfLowerLevel = (String) result[5];
            if (pickListValue.getComponent().equals(partNumberOfLowerLevel)) {
                foundSoFar++;
                if(foundSoFar == partSequence) {
                    filteredList.add(result);
                    return filteredList;
                }
            }
        }
        return filteredList;
    }

    public Boolean processAgentSnAssign(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        Boolean response = false;
        List<AgentLogDTO> logs = interfaceAgentLogDTO.getLogs();
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        long logId = interfaceAgentLogDTO.getLogId();
        try {
            agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                    "Started SnAssign");
            response = processSubAgentWoProcessSn(null, false, interfaceAgentLogDTO);
        } catch (Exception e) {
            logExceptionForAgent(e, "InterfaceToTipQaDataService.processAgentSnAssign", null, interfaceAgentLogDTO);
        } finally {
            agentLog.pushAgentLog(logs, true);
            agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                    "Completed SnAssign");
        }
        return response;
    }

    private boolean shouldCreateInventoryRelatedToTraceableConfig(GItemMaster itemMaster, GItemMasterExt itemMasterExt, GBusinessUnit buObject) {
        return !isNull(itemMasterExt)
                && !isNull(itemMaster)
                && "T".equals(buObject.getAutoCreateLotConfiguration())
                && "T".equals(itemMaster.getConfigurationRequired())
                && "T".equals(itemMasterExt.getTraceByInventoryItemNumber());
    }

    private Boolean processSubAgentWoProcessSn(StgWorkOrder stgWorkOrder, boolean isNewWorkOrder, InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        Boolean response = false;
        int agentRecordProcessCount = 0;
        List<AgentLogDTO> logs = interfaceAgentLogDTO.getLogs();
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        String businessUnit = agentInfo.getBusinessUnit();
        long logId = interfaceAgentLogDTO.getLogId();

        try {
            GBusinessUnit buObject = businessUnitDAO.getGBusinessUnit(businessUnit);
            List<String> buList = new ArrayList<>();
            buList.add(businessUnit);
            if(!isNullorEmpty(buObject.getParentBu())) {
                buList.add(buObject.getParentBu());
            }

            SnSetup snSetup = stgWorkOrderDAO.getSnSetup(businessUnit);
            if (isNull(snSetup)) {
                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                        String.format("No SN Setup parameters found for Business Unit <%s>", businessUnit), logs);
                return false;
            }
            GItemMaster workOrderItemMaster = null;
            if(!isNull(stgWorkOrder)) {
                workOrderItemMaster = itemDAO.getItemMaster(stgWorkOrder.getPartNumber(), buList);
                if (agentInfo.getMrpType().equals(EnumTypes.MRP_TYPE.TIPQA.getValue())) {
                    AutoGeneratedSerialNumberResponseDTO autoGeneratedSerialNumberResponseDTO = serialDAO.processAutoAssignSerialNumber(stgWorkOrder, workOrderItemMaster, interfaceAgentLogDTO, buObject, snSetup);
                    if (autoGeneratedSerialNumberResponseDTO.isNeededToSendWarningEmail()) {
                        handleForAutoAssignSerialWarningNotification(stgWorkOrder, interfaceAgentLogDTO);
                    }
                }
            }
            // process serial/lot assignment;
            List<StgSerialAssign> stgSnList = stgWorkOrderDAO.getOrderedStgSnTransForWorkOrder(
                    stgWorkOrder == null ? null : stgWorkOrder.getWorkOrder(), businessUnit, "A");
            if(stgSnList != null) {
                agentRecordProcessCount = stgSnList.size();
            }
            Date now = dateUtils.getCurrentUTCDate();
            for (StgSerialAssign stgSn : stgSnList) {
                if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                    break;
                }


                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                        "Started Serial/Lot assignments: " + stgSn.getLoggableString(), logs);
                SnProcRequestDTO snReqDto = getSnProcRequestDtoFromStgSn(stgSn, snSetup);
                Boolean isOutbound = false;
                GOperation gOperation = gOperationDAO.getOperation(stgSn.getOperation(), buList);
                if ("T".equals(buObject.getActivateOutboundTestInsp()) && gOperation != null && "T".equals(
                        gOperation.getOpControlInspection())) {
                    isOutbound = true;
                }
                try {
                    String message = snProcDAO.executeSnProc(snReqDto, isOutbound, true, stgWorkOrder).getMessage();
                    if (message != null && !message.isEmpty()) {
                        agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                                "Error executing snProc: " + message, logs);
                    }
                } catch (Exception e) {
                    agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                            "Error executing snProc: " + e.getMessage(), logs);
                    logger.error(e);
                }
                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                        "Completed Serial/Lot assignments: " + stgSn.getLoggableString(), logs);
            }

            // create configuration
            String partRev = "";
            BigDecimal lotQty = BigDecimal.ONE;

            List<String> rStatusList = new ArrayList<>();
            rStatusList.add("P");
            rStatusList.add("A");
            GItemMasterExt workOrderItemMasterExt = null;
            boolean createInventoryAndRelatedToTraceableConfig = false;
            BigDecimal numberOfInventoryNeedTobeCreated = BigDecimal.ZERO;
            if (!isNull(stgWorkOrder) && isNewWorkOrder) {
                workOrderItemMasterExt = itemDAO.getItemMasterExt(stgWorkOrder.getPartNumber(), buList);
                if (shouldCreateInventoryRelatedToTraceableConfig(workOrderItemMaster, workOrderItemMasterExt, buObject)) {
                    createInventoryAndRelatedToTraceableConfig = true;
                    numberOfInventoryNeedTobeCreated = stgWorkOrder.getOrderQty();
                }
            }
            for (String rStatus : rStatusList) {
                List<StgSerialAssign> stgSnPendingList = stgWorkOrderDAO.getOrderedStgSnTransForWorkOrder(
                        stgWorkOrder == null ? null : stgWorkOrder.getWorkOrder(), businessUnit, rStatus);
                for (StgSerialAssign transTmp : stgSnPendingList) {
                    if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                        break;
                    }

                    GWorkOrders baseWorkOrder = workOrderDAO.getGWorkOrder(transTmp.getWorkOrder(), transTmp.getBusinessUnit());
                    partRev = !isNull(baseWorkOrder) && !isNullorEmpty(baseWorkOrder.getPartRevision()) ? baseWorkOrder.getPartRevision() : snSetup.getSubstPartRev();

                    if(!isNullorEmpty(transTmp.getLotCode())
                            && !isNullorEmpty(transTmp.getWorkOrder())
                            && EnumTypes.MRP_TYPE.DELTEK.getValue().equals(transTmp.getHostMrpType())) {
                        updateLotCodeValueForWorkOrder(baseWorkOrder, transTmp.getLotCode(), now, EnumTypes.LOG_MESSAGE.SYSTEM.getValue());
                        if(!isNull(stgWorkOrder)) {
                            stgWorkOrder.setLotCode(transTmp.getLotCode());
                        }
                    }

                    lotQty = BigDecimal.ONE;
                    if ("T".equals(transTmp.getCreateConfiguration())) {
                        Boolean hasCreatedTraceableConfig = false;
                        Map<String, Object> woInfo = stgWorkOrderDAO.getWoInfoForWoProcessSn(businessUnit,
                                transTmp.getWorkOrder(), transTmp.getSerialnum(), transTmp.getPartNumber(), partRev);

                        if (isNull(woInfo)) {
                            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                                    String.format("%s Work Order not found", transTmp.getWorkOrder()), logs);
                            response = changeStgSerialAssignRStatus(transTmp, logId, agentInfo, logs, false);
                            continue;
                        }

                        if (transTmp.getSerialnum() != null) {
                            Integer configExist = null;//  woInfo.get("DOES_CONFIG_EXIST") != null ? ((Integer)woInfo
                            // .get("DOES_CONFIG_EXIST")).intValue() : 0;
                            if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
                                configExist = woInfo.get("DOES_CONFIG_EXIST") != null ? ((BigDecimal) woInfo.get(
                                        "DOES_CONFIG_EXIST")).intValue() : 0;
                            } else {
                                configExist = woInfo.get("DOES_CONFIG_EXIST") != null ? ((Number) woInfo.get(
                                        "DOES_CONFIG_EXIST")).intValue() : 0;
                            }
                            if (configExist > 0) {
                                agentLog.addNextAgentLog(agentInfo, logId,
                                        EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, String.format(
                                                "This serial number <%s> is already part of either an active or " +
                                                 "inactive Configuration",
                                                transTmp.getSerialnum()), logs);
                                response = changeStgSerialAssignRStatus(transTmp, logId, agentInfo, logs, false);
                                continue;
                            }
                        }

                        Integer bomUpperExist = null;
                        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
                            bomUpperExist = woInfo.get("DOES_BOM_UPPER_EXIST") != null ? ((BigDecimal) woInfo.get(
                                    "DOES_BOM_UPPER_EXIST")).intValue() : 0;
                        } else {
                            bomUpperExist = woInfo.get("DOES_BOM_UPPER_EXIST") != null ? ((Number) woInfo.get(
                                    "DOES_BOM_UPPER_EXIST")).intValue() : 0;
                        }
                        if (bomUpperExist < 1) {
                            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                                    String.format(
                                            "No BOM with an exact match was found for this Part Number <%s>, Work " +
                                             "Order <%s> and Part Revision <%s>",
                                            transTmp.getPartNumber(), transTmp.getWorkOrder(), partRev), logs);
                            response = changeStgSerialAssignRStatus(transTmp, logId, agentInfo, logs, false);
                            continue;
                        }

                        Integer bomLowerExist = null;
                        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
                            bomLowerExist = woInfo.get("DOES_BOM_LOWER_EXIST") != null ? ((BigDecimal) woInfo.get(
                                    "DOES_BOM_LOWER_EXIST")).intValue() : 0;
                        } else {
                            bomLowerExist = woInfo.get("DOES_BOM_LOWER_EXIST") != null ? ((Number) woInfo.get(
                                    "DOES_BOM_LOWER_EXIST")).intValue() : 0;
                        }
                        if (bomLowerExist < 1) {
                            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                                    String.format(
                                            "No Lower Level BOM was found for this Part Number <%s>, Work Order <%s> " +
                                             "and Part Revision <%s>",
                                            transTmp.getPartNumber(), transTmp.getWorkOrder(), partRev), logs);
                            response = changeStgSerialAssignRStatus(transTmp, logId, agentInfo, logs, false);
                            continue;
                        }

                        if (!isNull(buObject.getAutoCreateLotConfiguration()) && !isNull(
                                transTmp.getLotCode()) && isNull(transTmp.getSerialnum())) {
                            Integer orderQty = null;
                            if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
                                orderQty = woInfo.get("ORDER_QTY") != null ? ((BigDecimal) woInfo.get(
                                        "ORDER_QTY")).intValue() : 0;
                            } else {
                                orderQty = woInfo.get("ORDER_QTY") != null ? ((Number) woInfo.get(
                                        "ORDER_QTY")).intValue() : 0;
                            }
                            if (orderQty > 0) {
                                lotQty = BigDecimal.valueOf(orderQty);
                            } else {
                                lotQty = BigDecimal.ONE;
                            }
                        }
                        hasCreatedTraceableConfig = true;
                        if (createInventoryAndRelatedToTraceableConfig) {
                            while (lotQty.compareTo(BigDecimal.ONE) >= 0 && numberOfInventoryNeedTobeCreated.compareTo(BigDecimal.ZERO) > 0) {
                                TcmInventory tcmInventory = createSingleInventoryForWorkOrder(stgWorkOrder, agentInfo, logId, logs);
                                if (!isNull(tcmInventory)) {
                                    hasCreatedTraceableConfig = createTraceableConfigurationFromSubAgentWoProcessSn(transTmp, partRev, BigDecimal.ONE, agentInfo, logId, logs, tcmInventory);
                                    numberOfInventoryNeedTobeCreated = numberOfInventoryNeedTobeCreated.subtract(BigDecimal.ONE);
                                } else {
                                    hasCreatedTraceableConfig = false;
                                }
                                if(!hasCreatedTraceableConfig) {
                                    break;
                                }
                                lotQty = lotQty.subtract(BigDecimal.ONE);
                            }
                        }
                        if (hasCreatedTraceableConfig && lotQty.compareTo(BigDecimal.ZERO) > 0 && (isNewWorkOrder || !isNullorEmpty(transTmp.getSerialnum()))) {
                            hasCreatedTraceableConfig = createTraceableConfigurationFromSubAgentWoProcessSn(transTmp, partRev, lotQty, agentInfo, logId, logs, null);
                        }

                        if (hasCreatedTraceableConfig) {
                            response = changeStgSerialAssignRStatus(transTmp, logId, agentInfo, logs, true);
                        } else {
                            response = changeStgSerialAssignRStatus(transTmp, logId, agentInfo, logs, false);
                        }
                    }
                    if("A".equals(transTmp.getrStatus())) {
                        changeStgSerialAssignRStatus(transTmp, logId, agentInfo, logs, true);
                    }
                }
            }
            if (!isNull(snSetup) && !isNull(stgWorkOrder)) {
                lotQty = stgWorkOrder.getOrderQty() != null ? stgWorkOrder.getOrderQty() : BigDecimal.ONE;
                List<GWorkOrderOperationSteps> woOpSteps = workOrderDAO.getOrderedGWorkOrderOperationSteps(
                        stgWorkOrder.getWorkOrder(), null, null, null, businessUnit,
                        buList.size() > 1 ? buList.get(1) : "");
                if (!woOpSteps.isEmpty()) {
                    GWorkOrderOperationSteps woOpStep = woOpSteps.get(0);
                    if(!isNull(woOpStep.getOperationCode()) && woOpStep.getOperationCode().equals(snSetup.getDfltLabelOpCode())) {
                        woOpStep.setOperationStatus("C");
                        woOpStep.setQtyMfg(lotQty);
                        woOpStep.setWhoModifiedStep("system");
                        woOpStep.setDateModifiedStep(dateUtils.getCurrentUTCDate());
                        workOrderDAO.saveGWorkOrderOperationSteps(woOpStep, false);

                        // Send Email for Inspection Operation Step
                        GWorkOrderOperationSteps nextOpStep = shopFloorService.checkAndGetOpStepForCallBoardIncrement(woOpStep.getWorkOrder(), woOpStep.getBusinessUnit(),
                                woOpStep.getRouteRev(), woOpStep.getOperationCode(), woOpStep.getStepOrder(),
                                woOpStep.getStepOrderSub(), true);

                        dashboardService.decreaseCallBoardCount(woOpStep.getWorkOrder(), woOpStep.getBusinessUnit(),
                                woOpStep.getStepOrder(), woOpStep.getStepOrderSub());

                        if (!isNull(nextOpStep)) {
                            shopFloorService.writeEmailRecordsForSfeOpSteps(nextOpStep, true, null);
                        }

                        UpdateWorkOrderOperationStepsRequestDTO mrbUploadReq = new UpdateWorkOrderOperationStepsRequestDTO();
                        mrbUploadReq.setBusinessUnit(businessUnit);
                        mrbUploadReq.setWorkOrder(stgWorkOrder.getWorkOrder());
                        mrbUploadReq.setBusinessUnit(businessUnit);
                        mrbUploadReq.setRouteRev(woOpStep.getRouteRev());
                        mrbUploadReq.setOperationCode(woOpStep.getOperationCode());
                        mrbUploadReq.setStepOrder(woOpStep.getStepOrder());
                        mrbUploadReq.setStepOrderSub(woOpStep.getStepOrderSub());
                        mrbUploadReq.setQtyAccepted(lotQty);

                        GBusinessUnit gBusinessUnit = businessUnitDAO.getGBusinessUnit(businessUnit);

                        if (!isNull(gBusinessUnit)) {
                            String masterBusinessUnit = gBusinessUnit.getParentBu();
                            boolean outboundActivated = (gBusinessUnit.getActivateOutboundMfg().equals("T") && !isNullorEmpty(stgWorkOrder.getWorkOrder()));
                            if (outboundActivated) {
                                shopFloorDAO.mrbUpload(mrbUploadReq, masterBusinessUnit, new ArrayList<>(), "system", null);
                            }
                        }
                    }
                }
            }
        } catch (Exception e) {
            e.printStackTrace();
            logger.error(e);
            logExceptionForAgent(e, "processSubAgentWoProcessSn", null, interfaceAgentLogDTO);
            return false;
        }
        if (agentRecordProcessCount > 0L) {
            agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                    agentRecordProcessCount + " Records have been processed by the Work Order SN Agent");
        }
        return response;
    }

    public void updateLotCodeValueForWorkOrder(GWorkOrders workOrder, String lotCode, Date now, String whoModified) throws Exception {
        if(workOrder != null) {
            workOrder.setLotCode(lotCode);
            workOrder.setDateModifiedRouting(now);
            workOrder.setWhoModifiedRouting(whoModified);
            workOrder.setWorkOrderRevision(workOrder.getWorkOrderRevision() + 1);
            workOrderDAO.saveGWorkOrders(workOrder);
        }
    }

    private boolean createTraceableConfigurationFromSubAgentWoProcessSn(StgSerialAssign transTmp, String partRev, BigDecimal lotQty,
                                                                        AgentInfoDTO agentInfo, long logId, List<AgentLogDTO> logs,
                                                                        TcmInventory inventory) {
        boolean hasCreatedTraceableConfig;
        try {
            String lotCode = isNull(inventory) ? null : inventory.getLotCode();
            String inventoryItemNumber = isNull(inventory) ? null : inventory.getInventoryItemNumber();
            String workOrder = isNull(inventory) ? null : inventory.getWorkOrder();
            TcCreateRequestDTO traceableReqDto = getTraceableReqDtoFromStgSn(transTmp, partRev, lotQty, lotCode, inventoryItemNumber, workOrder);
            SnSetupDTO snSetup = snSetupDAO.getSnSetup(traceableReqDto.getBusinessUnit());
            traceableConfigurationListDAO.createTraceableConfiguration(traceableReqDto, true, snSetup.getSubstWorkOrder(), agentInfo);
            hasCreatedTraceableConfig = true;
        } catch (Exception e) {
            agentLog.addNextAgentLog(agentInfo, logId,
                    EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "Exception on createTraceableConfigurationFromSubAgentWoProcessSn : " + e.getMessage(), logs);
            hasCreatedTraceableConfig = false;
            logger.error(e);
        }
        return hasCreatedTraceableConfig;
    }

    private TcmInventory createSingleInventoryForWorkOrder(StgWorkOrder workOrder, AgentInfoDTO agentInfo, long logId, List<AgentLogDTO> logs) {
        TcmInventory newTcmInventory = null;
        try {
            newTcmInventory = tcmInventoryMasterService
                    .createAndGetInventoryItem(
                            workOrder.getWorkOrder(),
                            workOrder.getPartNumber(),
                            workOrder.getLotCode(),
                            workOrder.getBusinessUnit(),
                            dateUtils.getCurrentUTCDate());
            agentLog.addNextAgentLog(agentInfo, logId,
                    EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                    String.format("Created Inventory number <%s> for work order <%s>", newTcmInventory.getInventoryItemNumber(), newTcmInventory.getWorkOrder()),
                    logs);
        } catch (Throwable e) {
            e.printStackTrace();
            agentLog.addNextAgentLog(agentInfo, logId,
                    EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION, "Exception on createSingleInventoryForWorkOrder while creating inventory item number for work order <"
                            + workOrder.getWorkOrder() + "> : " + e.getMessage(), logs);
            logger.error(e);
        }
        return newTcmInventory;
    }

    private SnProcRequestDTO getSnProcRequestDtoFromStgSn(StgSerialAssign stgSn, SnSetup snSetup) {
        SnProcRequestDTO snReqDto = new SnProcRequestDTO();
        copyProperties(stgSn, snReqDto, getNullPropertyNames(stgSn));
        snReqDto.setNcQtyNc(0L);
        snReqDto.setReworkStep("F");
        snReqDto.setOperationCode(snSetup.getDfltLabelOpCode());
        snReqDto.setWhoModified("system");
        if(!isNullorEmpty(stgSn.getSerialnum())) {
            snReqDto.getSerialnum().add(stgSn.getSerialnum());
        }

        return snReqDto;
    }

    private Boolean changeStgSerialAssignRStatus(StgSerialAssign stgSerialAssign, long logId, AgentInfoDTO agentInfo,
                                                 List<AgentLogDTO> logs, Boolean isSuccess) throws Exception {
        Boolean response = false;
        try {
            if (stgSerialAssign != null) {
                if (!isSuccess) {
                    stgSerialAssign.setrStatus("E");
                } else {
                    stgSerialAssign.setrStatus("C");
                }
                response = stgSerialAssignDAO.saveOrUpdateStgSerialAssignAsLotCodeSubagent(stgSerialAssign, logId, agentInfo, logs);
            }
        } catch (Exception e) {
            logger.error(e);
            throw e;
        }
        return response;
    }

    private TcCreateRequestDTO getTraceableReqDtoFromStgSn(StgSerialAssign stgSn, String partRev, BigDecimal lotQty,
                                                           String lotCode, String inventoryItemNumber,
                                                           String workOrder) {
        TcCreateRequestDTO traceableReqDto = new TcCreateRequestDTO();
        copyProperties(stgSn, traceableReqDto, getNullPropertyNames(stgSn));
        traceableReqDto.setPartRevision(partRev);
        traceableReqDto.setQuantity(lotQty);
        traceableReqDto.setLoginId("system");
        traceableReqDto.setUseTraceBom("T");
        traceableReqDto.setUsePickList("T");
        traceableReqDto.setSkipSerialPartValidation(false);
        traceableReqDto.setOperationCode(stgSn.getOperation());
        traceableReqDto.setSerialNumber(stgSn.getSerialnum() == null ? "" : stgSn.getSerialnum());
        List<String> serialNumListList = new ArrayList();
        serialNumListList.add(traceableReqDto.getSerialNumber());
        traceableReqDto.setSerialNumberList(serialNumListList);
        if(!isNullorEmpty(lotCode)) {
            traceableReqDto.setLotCode(lotCode);
        }
        traceableReqDto.setInventoryItemNumber(inventoryItemNumber);
        traceableReqDto.setIsLotCode("P".equals(stgSn.getrStatus()) ? true : false);
        if(!isNullorEmpty(workOrder)) {
            traceableReqDto.setWorkOrder(workOrder);
        }
        return traceableReqDto;
    }

    private GVendorSites getDefaultVendorSite(String siteCode) {
        GVendorSites gVendorSites = new GVendorSites();
        gVendorSites.setSiteCode(siteCode);
        gVendorSites.setRStatus("A");
        gVendorSites.setUseForReports("F");
        gVendorSites.setCodeUsedForUid("C");
        gVendorSites.setIacDCageCode("F");
        gVendorSites.setIacLbAnsiTi220("F");
        gVendorSites.setIacLdDoDaac("F");
        gVendorSites.setIacLhEhibcc("F");
        gVendorSites.setIacUnDuns("F");
        gVendorSites.setIacEanUcc0("F");
        gVendorSites.setIacEanUcc1("F");
        gVendorSites.setIacEanUcc2("F");
        gVendorSites.setIacEanUcc3("F");
        gVendorSites.setIacEanUcc4("F");
        gVendorSites.setIacEanUcc5("F");
        gVendorSites.setIacEanUcc6("F");
        gVendorSites.setIacEanUcc7("F");
        gVendorSites.setIacEanUcc8("F");
        gVendorSites.setIacEanUcc9("F");
        gVendorSites.setBypassFaiEngineering("F");
        gVendorSites.setBypassFaiManufacturing("F");
        gVendorSites.setBypassFaiRepair("F");
        return gVendorSites;
    }

    private void insetSrVendorType(String vendorType, String businessUnit) throws Exception {
        SrVendorType srVendorType = new SrVendorType();
        srVendorType.setRStatus("A");
        srVendorType.setBusinessUnit(businessUnit);
        srVendorType.setVendorType(vendorType);
        srVendorType.setVendorTypeDesc(vendorType);
        srVendorType.setDateRevised(dateUtils.getCurrentUTCDate());
        srVendorType.setRevisedBy(EnumTypes.LOG_MESSAGE.SYSTEM.getValue());
        supplierTypeDAO.createOrUpdateSupplierType(srVendorType);
    }

    public Boolean processAgentVendor(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        Boolean response = false;
        long logId = interfaceAgentLogDTO.getLogId();
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        String businessUnit = agentInfo.getBusinessUnit();
        GBusinessUnit gBusinessUnit = businessUnitDAO.getGBusinessUnit(businessUnit);
        String ASBSC = gBusinessUnit.getActivateSupplierBySiteCode();
        List<AgentLogDTO> logs = interfaceAgentLogDTO.getLogs();
        int agentRecordProcessCount = 0;
        String uniqueIdentifier = "";

        try {
            if (gBusinessUnit == null || isNullorEmpty(gBusinessUnit.getSrCategoryDefault())) {
                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                        "Unable to start vendor agent due to incorrect setup. The business unit does not have a default " +
                                "SR Category.",
                        logs);
            } else {
                agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Vendor");
                try {
                    List<StgVendor> stgVendors = stgVendorDAO.getVendors(businessUnit);
                    List<String> businessUnits = businessUnitService.getBusinessUnitList(businessUnit);
                    List<String> vendorTypeList = supplierTypeDAO.getSupplierTypes(businessUnits);
                    vendorTypeList.replaceAll(String::trim);
                    if (stgVendors != null) {
                        agentRecordProcessCount = stgVendors.size();
                    }
                    for (StgVendor stgVendor : stgVendors) {
                        if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                            break;
                        }
                        uniqueIdentifier = "Vender record - VNumber: " + stgVendor.getVNumber();
                        agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, uniqueIdentifier, logs);
                        GVendor gVendor = stgVendorDAO.getGVendor(businessUnit, stgVendor.getVNumber());
                        Boolean newRecord = !(gVendor.getGVendorPk() > 0L);

                        gVendor.setRStatus("A");
                        if ("D".equals(stgVendor.getTransType())) {
                            gVendor.setRStatus("I");
                        }
                        if (newRecord || "T".equals(gBusinessUnit.getModSupStatChng())) {
                            gVendor.setVStatus("U");
                        }

                        String[] propertiesToSkip = null;

                        if (newRecord) {
                            gVendor.setAttachmentGrp(0);
                            gVendor.setSrCategory(gBusinessUnit.getSrCategoryDefault());
                            gVendor.setAppliesToFracas("F");
                            gVendor.setFromHost("T");
                            gVendor.setToolMfgOnly("F");
                            gVendor.setSupplierStatus("U");
                            gVendor.setSubtierType("P");

                        } else {
                            String[] defaultProperties = {"subtierType", "supplierStatus"};
                            propertiesToSkip = defaultProperties;

                        }

                        gVendor.setHostLastImportDate(stgVendor.getHostLastImportDate());
                        gVendor.setHostMrpType(stgVendor.getHostMrpType());
                        gVendor.setHostOrganization(stgVendor.getHostOrganization());

                        applyOverwriteSettings(logId, agentInfo, stgVendor, gVendor, newRecord, new HashMap<>(),
                                propertiesToSkip);

                        Boolean saveResult = false;
                        String errorMessage = null;
                        if (isNullorEmpty(gVendor.getSrCategory())) {
                            gVendor.setSrCategory(gBusinessUnit.getSrCategoryDefault());
                        }
                        try {
                            ///if vendor type is not in SR_VENDOR_TYPE table then insert into SR_VENDOR_TYPE
                            String vType = (gVendor.getVType() != null) ? gVendor.getVType().trim() : "";
                            if (!isNullorEmpty(vType) && !isNullorEmpty(vType.trim()) && !vendorTypeList.stream().anyMatch(vType::equalsIgnoreCase)) {
                                insetSrVendorType(vType, businessUnit);
                                vendorTypeList.add(vType);
                            }
                            if (gVendor.getVType() != null) {
                                gVendor.setVType(gVendor.getVType().toUpperCase());
                            }
                            saveResult = gVendorDAO.saveOrUpdateGVendor(gVendor, EnumTypes.LOG_MESSAGE.SYSTEM.getValue(), dateUtils.getCurrentUTCDate());
                        } catch (Exception ex) {
                            ex.printStackTrace();
                            errorMessage = ex.getMessage();
                            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION, "Unable to process the " + uniqueIdentifier, logs);
                            logger.error(ex);
                            interfaceAgentNotificationService.handleAgentNotifications(errorMessage, uniqueIdentifier, interfaceAgentLogDTO.getAgentNotifications());
                        }

                        try {
                            if (saveResult && newRecord && "F".equals(ASBSC)) {
                                GVendorSites gVendorSites = stgVendorDAO.getGVendorSites(businessUnit,
                                        stgVendor.getVNumber(), gBusinessUnit.getDefaultSiteCode(),
                                        false);
                                if (gVendorSites.getGVendorSitesPk() == 0) {
                                    gVendorSites = getDefaultVendorSite(
                                            gBusinessUnit.getDefaultSiteCode());
                                    gVendorSites.setBusinessUnit(businessUnit);
                                    gVendorSites.setVNumber(stgVendor.getVNumber());
                                    gVendorSites.setUseForReports("T");
                                    gVendorSitesDAO.saveOrUpdateGVendorSites(gVendorSites);
                                }
                                updateChildVendorsSites(businessUnit, gVendor.getVNumber(),
                                        gBusinessUnit.getDefaultSiteCode(), gVendor.getSrCategory());
                            }

                            stgVendor.setrStatus(saveResult ? "C" : "E");
                            ErrorHandler.handleError(ErrorHandler.getStat(saveResult), errorMessage, stgVendor);
                            interfaceAgentNotificationService.handleAgentNotifications(stgVendor, uniqueIdentifier, interfaceAgentLogDTO.getAgentNotifications());
                            stgVendorDAO.saveVendor(stgVendor, false, logId, agentInfo, logs);
                        } catch (Exception ex) {
                            logExceptionForAgent(ex, "InterfaceToTipQaDataService.processAgentVendor", uniqueIdentifier, interfaceAgentLogDTO);
                        }
                    }
                } catch (Exception e) {
                    logExceptionForAgent(e, "InterfaceToTipQaDataService.processAgentVendor", uniqueIdentifier, interfaceAgentLogDTO);
                }
                try {
                    List<StgVendorSites> stgVendorSites = stgVendorDAO.getVendorSites(businessUnit);
                    Map<String, Boolean> siteCodeExistForSupplier = new HashMap<>();
                    for (StgVendorSites stgSites : stgVendorSites) {
                        if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                            break;
                        }
                        uniqueIdentifier = "VendorSites record: " + stgSites.getvNumber();
                        String errorMessage = null;
                        agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, uniqueIdentifier, logs);

                        GVendorSites vendorSites = stgVendorDAO.getGVendorSites(businessUnit, stgSites.getvNumber(),
                                stgSites.getSiteCode(), false);
                        GVendor gVendor = stgVendorDAO.getGVendor(businessUnit, stgSites.getvNumber());

                        String supStatus = gVendor.getVStatus();
                        String origStatus = gVendor.getVStatus();

                        Boolean newRecord = !(vendorSites.getGVendorSitesPk() > 0L);

                        if (isNullorEmpty(gVendor.getSrCategory())) {
                            gVendor.setSrCategory(gBusinessUnit.getSrCategoryDefault());
                        }

                        if (newRecord && "T".equals(ASBSC)) {
                            updateChildVendorsSites(businessUnit, vendorSites.getVNumber(), stgSites.getSiteCode(),
                                    gVendor.getSrCategory());
                        }

                        if ("T".equals(ASBSC) && (newRecord || checkVendorSiteFieldChange(vendorSites, stgSites))) {
                            supStatus = "U";
                        }

                        if (!Objects.equals(supStatus, origStatus)) {
                            if ("F".equals(ASBSC)) {
                                // unreachable block
                                gVendor.setVStatus("U");
                                gVendorDAO.saveOrUpdateGVendor(gVendor, EnumTypes.LOG_MESSAGE.SYSTEM.getValue(), dateUtils.getCurrentUTCDate());
                            }
                            String siteCode = "T".equals(
                                    ASBSC) ? stgSites.getSiteCode() :
                                    gBusinessUnit.getDefaultSiteCode();
                            updateSrStateChange(stgSites, newRecord, siteCode);
                            updateHostVendorStatus(gVendor, siteCode, gBusinessUnit.getParentBu());
                        }
                        vendorSites.setRStatus("A");
                        if ("D".equals(stgSites.getTransType())) {
                            vendorSites.setRStatus("I");
                        }

                        String[] nullPropertyNames = getNullPropertyNames(stgSites);
                        String[] propertiesToSkip = null;
                        if (newRecord) {
                            vendorSites.setIacDCageCode("F");
                            vendorSites.setIacLbAnsiTi220("F");
                            vendorSites.setIacLdDoDaac("F");
                            vendorSites.setIacLhEhibcc("F");
                            vendorSites.setIacUnDuns("F");
                            vendorSites.setIacEanUcc0("F");
                            vendorSites.setIacEanUcc1("F");
                            vendorSites.setIacEanUcc2("F");
                            vendorSites.setIacEanUcc3("F");
                            vendorSites.setIacEanUcc4("F");
                            vendorSites.setIacEanUcc5("F");
                            vendorSites.setIacEanUcc6("F");
                            vendorSites.setIacEanUcc7("F");
                            vendorSites.setIacEanUcc8("F");
                            vendorSites.setIacEanUcc9("F");
                            vendorSites.setCodeUsedForUid("C");
                            vendorSites.setBypassFaiEngineering("F");
                            vendorSites.setBypassFaiManufacturing("F");
                            vendorSites.setBypassFaiRepair("F");
                        } else {
                            String[] defaultProperties = {"setSubtierType", "RStatus"};
                            propertiesToSkip = Stream.concat(Arrays.stream(nullPropertyNames),
                                    Arrays.stream(defaultProperties)).toArray(String[]::new);
                        }

                        copyProperties(stgSites, vendorSites, propertiesToSkip);
                        vendorSites.setUseForReports("T".equals(stgSites.getUseForReports()) ? "T" : "F");
                        if ("A".equals(vendorSites.getRStatus()) &&
                                "T".equals(vendorSites.getUseForReports())) {
                            List<GVendorSites> gVendorSitesList = gVendorSitesDAO.getVendorSiteList(
                                    vendorSites.getVNumber(), agentInfo.getBusinessUnit(), "A", null, null);
                            for(GVendorSites vendorSiteFromDB : gVendorSitesList) {
                                if("T".equals(vendorSiteFromDB.getUseForReports()) &&
                                        (!(vendorSites.getSiteCode().equalsIgnoreCase(vendorSiteFromDB.getSiteCode())))) {
                                    vendorSiteFromDB.setUseForReports("F");
                                    gVendorSitesDAO.saveOrUpdateGVendorSites(vendorSiteFromDB);
                                }
                            }
                        }

                        Boolean saveResult = false;
                        try {
                            saveResult = gVendorSitesDAO.saveOrUpdateGVendorSites(vendorSites);
                        } catch (Exception ex) {
                            errorMessage = ex.getMessage();
                            logger.error(ex);
                        }

                        try {
                            stgSites.setrStatus(saveResult ? "C" : "E");
                            ErrorHandler.handleError(ErrorHandler.getStat(saveResult), errorMessage, stgSites);
                            interfaceAgentNotificationService.handleAgentNotifications(stgSites, uniqueIdentifier, interfaceAgentLogDTO.getAgentNotifications());
                            stgVendorDAO.saveVendorSites(stgSites, false, logId, agentInfo, logs);

                            List<GVendor> gVendorsByParentNumbers = stgVendorDAO.getVendorsByParentNumber(
                                    stgSites.getvNumber(), stgSites.getBusinessUnit());
                            for (GVendor gVendorByParentNumber : gVendorsByParentNumbers) {
                                if (!Objects.equals(gVendorByParentNumber.getSupplierStatus(), supStatus)) {
                                    String siteCode = "T".equals(
                                            ASBSC) ? stgSites.getSiteCode() :
                                            gBusinessUnit.getDefaultSiteCode();
                                    updateSrStateChange(stgSites, newRecord, siteCode);
                                    updateHostVendorStatus(gVendorByParentNumber, siteCode,
                                            gBusinessUnit.getParentBu());
                                }
                            }
                        } catch (Exception ex) {
                            errorMessage = ex.getMessage();
                            logger.error(ex);
                        }
                    }
                } catch (Exception ex) {
                    logExceptionForAgent(ex, "InterfaceToTipQaDataService.processAgentVendor", uniqueIdentifier, interfaceAgentLogDTO);
                }
                response = true;
            }
        } catch (Exception e) {
            logExceptionForAgent(e, "InterfaceToTipQaDataService.processAgentVendor", uniqueIdentifier, interfaceAgentLogDTO);
        } finally {
            completeAgentLogForAgent("Vendor", agentRecordProcessCount, interfaceAgentLogDTO);
        }

        return response;
    }

    public <S extends StgCommon, G extends Identifiable> void processAgent(String businessUnit, AgentInfoDTO agentInfo,
                                                                           long logId, String agent,
                                                                           StgDao<S, G> dao) throws IOException,
                                                                            SQLException {
        try {
            agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                    String.format("Started %s", agent));

            for (S e : dao.getList(businessUnit)) {
                G b = dao.getById(e.getId(), businessUnit);
                agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                        String.format("%s record %d", agent, e.getId()));

                boolean newRecord = !(b.getIdentifier() > 0L);

                if ("A".equals(e.getrStatus())) {
                    if ("D".equals(e.getTransactionType()) && !newRecord) {
                        e.setrStatus("I");
                    }

                    e.setHostImportedAt(e.getHostImportedAt());
                    e.setHostMrpType(e.getHostMrpType());
                    e.setHostOrganization(e.getHostOrganization());
                    copyProperties(e, b, getNullPropertyNames(e));

                    try {
                        dao.save(b);
                        e.setrStatus("C");
                    } catch (Exception x) {
                        logger.error(x);
                        e.setrStatus("E");
                    }
                    dao.update(e);
                }
            }
            agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                    String.format("Completed %s", agent));
        } catch (Exception x) {
            agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    String.format("InterfaceToTipQaDAO.processAgent%s Exception: %s", agent, x.getMessage()));
            logger.error(x);
        }
    }

    public void processAgentASL(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        int agentRecordProcessCount = 0;
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        long logId = interfaceAgentLogDTO.getLogId();
        String businessUnit = agentInfo.getBusinessUnit();
        List<StgAsl> stgASL = stgAslDAO.getAslList(businessUnit);
        List<AgentLogDTO> logs = interfaceAgentLogDTO.getLogs();
        Boolean saveResult = false;
        if(stgASL != null) {
            agentRecordProcessCount = stgASL.size();
        }

        String uniqueIdentifier = "";

        try {
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                    "Started Agent ASL", logs);
            for (StgAsl asl : stgASL) {
                uniqueIdentifier = "ASL record - Commodity Code: " + asl.getCommodityCode() + ", Part Number" + asl.getPartNumber() + ", Supplier Number:  " + asl.getSupplierNumber();
                String errorMessage = null;
                try {
                    if (!isNull(asl.getCommodityCode())) {
                        SrCommodityStatus srCommodityStatus = srCommodityStatusDAO.getCommodityStatus(
                                asl.getCommodityCode(), agentInfo.getBusinessUnit());

                        if (srCommodityStatus == null) {
                            srCommodityStatus = new SrCommodityStatus();
                        }

                        srCommodityStatus.setSupplierNumber(asl.getSupplierNumber());
                        srCommodityStatus.setCommRefNum(asl.getCommodityCode());
                        srCommodityStatus.setSupplierStatus(asl.getStatus());
                        srCommodityStatus.setSiteCode(asl.getSiteCode());

                        srCommodityStatus.setWhoModified(EnumTypes.LOG_MESSAGE.SYSTEM.getValue());
                        srCommodityStatus.setDateModified(dateUtils.getDateTime());
                        srCommodityStatus.setBusinessUnit(agentInfo.getBusinessUnit());
                        srCommodityStatus.setHostMrpType(agentInfo.getMrpType());
                        srCommodityStatus.setHostOrganization(asl.getHostOrganization());
                        srCommodityStatus.setHostLastImportDate(asl.getHostImportedAt());

                        try {
                            saveResult = stgAslDAO.saveOrUpdateAslObjects(srCommodityStatus);
                        } catch (Exception ex) {
                            saveResult = false;
                            errorMessage = ex.getMessage();
                            logger.error(ex);
                        }


                    } else {
                        SrPartNumberStatus srPartNumberStatus = srPartNumberStatusDAO.getPartStatusRecord(
                                asl.getPartNumber(), asl.getBusinessUnit());

                        Boolean isNewSrPartNumber = false;
                        if (srPartNumberStatus == null) {
                            srPartNumberStatus = new SrPartNumberStatus();
                            isNewSrPartNumber = true;
                        }

                        applyOverwriteSettings(logId, agentInfo, asl, srPartNumberStatus, isNewSrPartNumber,
                                new HashMap<>(), null);


                        srPartNumberStatus.setHostLastImportDate(asl.getHostImportedAt());
                        srPartNumberStatus.setSupplierStatus(asl.getStatus());
                        srPartNumberStatus.setWhoModified(EnumTypes.LOG_MESSAGE.SYSTEM.getValue());
                        srPartNumberStatus.setDateModified(dateUtils.getDateTime());

                        try {
                            saveResult = stgAslDAO.saveOrUpdateAslObjects(srPartNumberStatus);
                        } catch (Exception ex) {
                            saveResult = false;
                            errorMessage = ex.getMessage();
                            logger.error(ex);
                        }
                    }

                    asl.setrStatus(saveResult ? "C" : "E");
                    agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Saved " + uniqueIdentifier, logs);
                    ErrorHandler.handleError(ErrorHandler.getStat(saveResult), errorMessage, asl);
                    interfaceAgentNotificationService.handleAgentNotifications(asl, uniqueIdentifier, interfaceAgentLogDTO.getAgentNotifications());
                } catch (Exception ex) {
                    asl.setrStatus("E");
                    String stackTrace = AgentUtil.getStackTraceMessage(ex);
                    agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Error Saving " + uniqueIdentifier, logs, stackTrace);
                    ErrorHandler.handleError(ErrorHandler.getStat(false), ex.getMessage(), asl);
                    interfaceAgentNotificationService.handleAgentNotifications(asl, uniqueIdentifier, interfaceAgentLogDTO.getAgentNotifications());
                    logger.error(ex);
                }
                try {
                    stgAslDAO.saveASL(asl, false, logId, agentInfo, logs);
                } catch (Exception e) {
                    String stackTrace = AgentUtil.getStackTraceMessage(e);
                    agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Error Saving " + uniqueIdentifier, logs, stackTrace);
                    ErrorHandler.handleError(ErrorHandler.getStat(false), e.getMessage(), asl);
                    interfaceAgentNotificationService.handleAgentNotifications(asl, uniqueIdentifier, interfaceAgentLogDTO.getAgentNotifications());
                    logger.error(e);
                }
            }
        } catch (Exception ex) {
            logExceptionForAgent(ex,"InterfaceToTipQaDataService.processAgentASL", uniqueIdentifier, interfaceAgentLogDTO);
        } finally {
            if (agentInfo.getMrpType().equals(EnumTypes.MRP_TYPE.ORACLE.getValue())) {
                processAgentASLStatus(interfaceAgentLogDTO);
            }
            completeAgentLogForAgent("ASL", agentRecordProcessCount, interfaceAgentLogDTO);
        }
    }

    public Boolean processAgentASLStatus(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        Boolean response = false;
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        long logId = interfaceAgentLogDTO.getLogId();
        List<AgentLogDTO> logs = interfaceAgentLogDTO.getLogs();
        String businessUnit = agentInfo.getBusinessUnit();
        String uniqueIdentifier = "";

        try {
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                    "Started ASL Status", logs);

            List<StgAslStatus> stgAslStatusList = stgAslStatusDAO.getList(businessUnit);
            //  Session session = sessionFactory.getCurrentSession();

            for (StgAslStatus stgAslStatus : stgAslStatusList) {
                if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                    break;
                }
                uniqueIdentifier = "ASL Status record: " + stgAslStatus.getSupplierStatus();
                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, uniqueIdentifier, logs);
                SrValidStatus validStatus = stgAslStatusDAO.getSrValidStatus(stgAslStatus.getStatusCode(),
                        stgAslStatus.getSupplierStatus(), businessUnit);
                Boolean newRecord = !(validStatus.getSrValidStatusPk() > 0L);
                if ("A".equals(validStatus.getRStatus())) {
                    if ("D".equals(stgAslStatus.getTransType()) && !newRecord) {
                        validStatus.setRStatus("I");  //Inactivate the valid status in main table
                    }


                    validStatus.setHostLastImportDate(stgAslStatus.getHostImportedAt());
                    validStatus.setHostMrpType(stgAslStatus.getHostMrpType());
                    validStatus.setHostOrganization(stgAslStatus.getHostOrganization()); // will be null

                    validStatus.setStatusCode(stgAslStatus.getStatusCode());
                    validStatus.setSupplierStatus(stgAslStatus.getSupplierStatus());
                    validStatus.setBusinessUnit(stgAslStatus.getBusinessUnit());
                    validStatus.setDateRevised(dateUtils.getCurrentUTCDate());
                    validStatus.setRevisedBy(EnumTypes.LOG_MESSAGE.SYSTEM.getValue());
                    validStatus.setInterfaceType(agentInfo.getInterfaceType());
                    validStatus.setStatusDesc(stgAslStatus.getStatusDescription());
                    try {
                        stgAslDAO.saveOrUpdateAslObjects(validStatus);
                        stgAslStatus.setrStatus("C");
                        ErrorHandler.handleError(EnumTypes.AGENT_STAT.SUCCESS, null, stgAslStatus);
                    } catch (Exception e) {
                        ErrorHandler.handleError(EnumTypes.AGENT_STAT.FAILURE, e.getMessage(), stgAslStatus);
                        stgAslStatus.setrStatus("E");
                        interfaceAgentNotificationService.handleAgentNotifications(stgAslStatus, uniqueIdentifier, interfaceAgentLogDTO.getAgentNotifications());
                        logger.error(e);
                    }

                    stgAslStatusDAO.saveASLStatus(stgAslStatus, false, logId, agentInfo, logs);
                }
            }
            response = true;
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed ASL Status", logs);
        } catch (Exception e) {
            logExceptionForAgent(e,"InterfaceToTipQaDataService.processAgentASLStatus", uniqueIdentifier, interfaceAgentLogDTO);
        }
        return response;
    }

    public Boolean processAgentWorkOrderPickList(String businessUnit, AgentInfoDTO agentInfo) {
        Boolean response = false;

//        List<StgWoPicklist> stgWoPicklist = stgWorkOrderPicklistDAO.getWorkOrderPickList(businessUnit);
//        for (StgWoPicklist item : stgWoPicklist) {
//
//           //@TODO Need to identify the base table
//
//        }
        logger.debug("Completed InterfaceToTipQaDAO");


        return response;
    }


    public Boolean processAgentCustomer(InterfaceAgentLogDTO interfaceAgentLogDTO) throws SQLException, IOException, Exception {
        Boolean response = false;
        String[] propertiesToSkip = null;
        List<AgentLogDTO> logs = interfaceAgentLogDTO.getLogs();
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        String businessUnit = agentInfo.getBusinessUnit();
        long logId = interfaceAgentLogDTO.getLogId();
        int agentRecordProcessCount = 0;
        String uniqueIdentifier = "";

        try {
            agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                    "Started Customer");
            List<StgCustomer> stgCustomers = stgCustomerDAO.getCustomers(businessUnit);
            if(stgCustomers != null) {
                agentRecordProcessCount = stgCustomers.size();
            }
            for (StgCustomer stgCustomer : stgCustomers) {
                if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                    break;
                }
                uniqueIdentifier = "Customer record - Customer ID: " + stgCustomer.getCustomerId();
                String errorMessage = null;
                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, uniqueIdentifier, logs);
                GCustomer gCustomer = stgCustomerDAO.getGCustomer(businessUnit, stgCustomer.getCustomerNumber());
                Boolean newRecord = !(gCustomer.getGCustomerPk() > 0L);


                /** transType -
                 A=Add
                 U=Update - If the record does not exist, then it will act as an "A" (add).
                 D=Delete
                 */
                gCustomer.setRStatus("A");
                if ("D".equals(stgCustomer.getTransType())) {
                    gCustomer.setRStatus("I");
                }

                String[] nullPropertyNames = getNullPropertyNames(stgCustomer);
                if (newRecord) {
                    gCustomer.setAppliesToFracas("F");
                } else {
                    String[] defaultProperties = {"appliesToFracas"};
                    propertiesToSkip = defaultProperties;
                }

                applyOverwriteSettings(logId, agentInfo, stgCustomer, gCustomer, newRecord, new HashMap<>(),
                        propertiesToSkip);

                Boolean saveResult = true;
                try {
                    gCustomerDAO.saveUpdateCustomerData(gCustomer);
                } catch (Exception e) {
                    saveResult = false;
                    errorMessage = e.getMessage();
                    logger.error(e);
                }

                stgCustomer.setrStatus(saveResult ? "C" : "E");
                ErrorHandler.handleError(ErrorHandler.getStat(saveResult), errorMessage, stgCustomer);
                interfaceAgentNotificationService.handleAgentNotifications(stgCustomer, uniqueIdentifier, interfaceAgentLogDTO.getAgentNotifications());
                stgCustomerDAO.saveCustomer(stgCustomer, false, logId, agentInfo, logs);

            }
            // SITES
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                    "Started Customer Site", logs);
            List<StgCustomerSites> stgCustomerSites = stgCustomerDAO.getCustomerSites(businessUnit);
            for (StgCustomerSites stgSites : stgCustomerSites) {
                if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                    break;
                }
                uniqueIdentifier = "Customer Sites record - Customer Sites ID: " + stgSites.getCustomerSitesId();
                propertiesToSkip = null;
                String errorMessage = null;
                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, uniqueIdentifier, logs);
                GCustomerSites gCustomerSites = stgCustomerDAO.getGCustomerSites(businessUnit,
                        stgSites.getCustomerNumber(), stgSites.getHostAddressId());
                Boolean newRecord = !(gCustomerSites.getGCustomerSitesPk() > 0L);

                propertiesToSkip = getNullPropertyNames(stgSites);
                if (newRecord) {
                    gCustomerSites.setSiteId(1L);
                } else {
                    String[] defaultProperties = {"siteId"};
                    propertiesToSkip = Stream.concat(Arrays.stream(propertiesToSkip),
                            Arrays.stream(defaultProperties)).toArray(String[]::new);
                }

                copyProperties(stgSites, gCustomerSites, propertiesToSkip);
                gCustomerSites.setRStatus("A");
                if ("D".equals(stgSites.getTransType())) {
                    gCustomerSites.setRStatus("I");
                }
                long maxSiteId = stgCustomerDAO.getMaxSiteIdOfCustomerSite(stgSites.getCustomerNumber(), businessUnit);
                gCustomerSites.setSiteId(maxSiteId + 1L);

                Boolean saveResult = true;
                try {
                    gCustomerDAO.saveAddressCustomerData(gCustomerSites);
                } catch (Exception e) {
                    saveResult = false;
                    errorMessage = e.getMessage();
                    logger.error(e);
                }
                stgSites.setrStatus(saveResult ? "C" : "E");
                ErrorHandler.handleError(ErrorHandler.getStat(saveResult), errorMessage, stgSites);
                interfaceAgentNotificationService.handleAgentNotifications(stgSites, uniqueIdentifier, interfaceAgentLogDTO.getAgentNotifications());
                stgCustomerDAO.saveCustomerSites(stgSites, false, logId, agentInfo, logs);

            }
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                    "Completed Customer Site", logs);

            // SITE CONTACTS
            processCustomerSiteContactSubAgent(interfaceAgentLogDTO);

        } catch (Exception e) {
            logExceptionForAgent(e, "InterfaceToTipQaDataService.processAgentCustomer", uniqueIdentifier, interfaceAgentLogDTO);
        } finally {
            completeAgentLogForAgent("Customer", agentRecordProcessCount, interfaceAgentLogDTO);
        }
        return response;
    }

    private Boolean processCustomerSiteContactSubAgent(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        Boolean response = true;
        String [] propertiesToSkip = null;
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        long logId = interfaceAgentLogDTO.getLogId();
        List<AgentLogDTO> logs = interfaceAgentLogDTO.getLogs();
        String uniqueIdentifier = "";

        agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Customer Site Contacts", logs);
        List<StgCustomerSiteContacts> stgCustomerSiteContacts = stgCustomerDAO.getCustomerSiteContacts(
                agentInfo.getBusinessUnit());
        for (StgCustomerSiteContacts stgSiteContacts : stgCustomerSiteContacts) {
            if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                break;
            }
            uniqueIdentifier = "Customer Site Contacts record - Customer Site Contact ID: " + stgSiteContacts.getCustomerSiteContactsId();
            String errorMessage = null;
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, uniqueIdentifier, logs);
            GCustomerSiteContacts gCustomerSiteContacts = stgCustomerDAO.getGCustomerSiteContacts(agentInfo.getBusinessUnit(),
                    stgSiteContacts.getCustomerNumber(), stgSiteContacts.getHostAddressId(),
                    stgSiteContacts.getHostContactId());
            Boolean newRecord = !(gCustomerSiteContacts.getGCustomerSiteContactsPk() > 0L);

            String[] nullPropertyNames = getNullPropertyNames(stgSiteContacts);
            if (newRecord) {
                boolean isSiteContactAdded = populateCustomerSiteInformationToSiteContact(stgSiteContacts, gCustomerSiteContacts);
                if(!isSiteContactAdded) {
                    String errorMessageForMissingSite = "InterfaceToTipQaDataService.processCustomerSiteContactSubAgent Error: Customer Site Not found for Customer Site Contact";
                    agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, errorMessageForMissingSite, logs);
                    stgSiteContacts.setrStatus("E");
                    ErrorHandler.handleError(ErrorHandler.getStat(false), errorMessageForMissingSite, stgSiteContacts);
                    interfaceAgentNotificationService.handleAgentNotifications(stgSiteContacts, uniqueIdentifier, interfaceAgentLogDTO.getAgentNotifications());
                    stgCustomerDAO.saveCustomerSiteContacts(stgSiteContacts, false, logId, agentInfo, logs);
                    continue;
                }
            } else {
                String[] defaultProperties = {"contactId", "siteId"};
                propertiesToSkip = Stream.concat(Arrays.stream(nullPropertyNames),
                        Arrays.stream(defaultProperties)).toArray(String[]::new);
            }

            copyProperties(stgSiteContacts, gCustomerSiteContacts, propertiesToSkip);
            gCustomerSiteContacts.setRStatus("A");
            if ("D".equals(stgSiteContacts.getTransType())) {
                gCustomerSiteContacts.setRStatus("I");
            }
            Boolean saveResult = true;
            try {
                gCustomerDAO.saveOrUpdateCustomerSiteContact(gCustomerSiteContacts);
            } catch (Exception e) {
                saveResult = false;
                errorMessage = e.getMessage();
                logger.error(e);
            }
            stgSiteContacts.setrStatus(saveResult ? "C" : "E");
            ErrorHandler.handleError(ErrorHandler.getStat(saveResult), errorMessage, stgSiteContacts);
            interfaceAgentNotificationService.handleAgentNotifications(stgSiteContacts, uniqueIdentifier, interfaceAgentLogDTO.getAgentNotifications());
            stgCustomerDAO.saveCustomerSiteContacts(stgSiteContacts, false, logId, agentInfo, logs);

        }
        agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Customer Site Contacts", logs);
        return response;
    }

    private boolean populateCustomerSiteInformationToSiteContact(StgCustomerSiteContacts customerSiteContacts, GCustomerSiteContacts gCustomerSiteContacts) {
        GCustomerSites gCustomerSites = stgCustomerDAO.getGCustomerSites(customerSiteContacts.getBusinessUnit(),
                customerSiteContacts.getCustomerNumber(), customerSiteContacts.getHostAddressId());
        if(gCustomerSites.getGCustomerSitesPk() == 0) {
            return false;
        }
        gCustomerSiteContacts.setSiteId(gCustomerSites.getSiteId());
        long contactId = stgCustomerDAO.getMaxContactIdOfCustomerSiteContact(gCustomerSites.getCustomerNumber(),
                gCustomerSites.getSiteId(), gCustomerSites.getBusinessUnit());
        gCustomerSiteContacts.setContactId(contactId+1);
        return true;
    }

    public Boolean processAgentPoLine(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        Boolean response = false;
        List<AgentLogDTO> logs = interfaceAgentLogDTO.getLogs();
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        String businessUnit = agentInfo.getBusinessUnit();
        long logId = interfaceAgentLogDTO.getLogId();
        int agentRecordProcessCount = 0;
        String uniqueIdentifier = "";

        try {
            agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                    "Started Po Line");
            List<StgPoLineItem> stgPoLineItems = stgPoLineDAO.getPoLines(businessUnit);
            if(stgPoLineItems != null) {
                agentRecordProcessCount = agentRecordProcessCount + stgPoLineItems.size();
            }
            try {
                for (StgPoLineItem stgPoLineItem : stgPoLineItems) {
                    if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                        break;
                    }
                    uniqueIdentifier = "PO Line record - PO Line: " + stgPoLineItem.getPoLine() + ", PO Number: " + stgPoLineItem.getPoNumber();
                    String errorMessage = null;
                    agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, uniqueIdentifier, logs);

                    RiPoLineItem riPoLineItem = stgPoLineDAO.getPoLine(businessUnit, stgPoLineItem.getPoNumber(),
                            stgPoLineItem.getReleaseNum(), stgPoLineItem.getPoLine());
                    RiPoLineShipment riPoLineShipment = stgPoLineDAO.getPoLineShipment(businessUnit,
                            stgPoLineItem.getPoNumber(), stgPoLineItem.getPoLine(), stgPoLineItem.getReleaseNum(),
                            stgPoLineItem.getShipmentNum());
                    Boolean newRecord = !(riPoLineItem.getRiPoLineItemPk() > 0L);
                    Boolean newShipment = isNull(riPoLineShipment);
                    if (isNull(riPoLineShipment)) {
                        riPoLineShipment = new RiPoLineShipment();
                    }
                    riPoLineShipment.setBusinessUnit(stgPoLineItem.getBusinessUnit());
                    riPoLineShipment.setPoNumber(stgPoLineItem.getPoNumber());
                    riPoLineShipment.setReleaseNum(stgPoLineItem.getReleaseNum());
                    riPoLineShipment.setShipmentNum(stgPoLineItem.getShipmentNum());
                    riPoLineShipment.setPoLine(stgPoLineItem.getPoLine());
                    riPoLineShipment.setShipmentQty(stgPoLineItem.getShipmentQty() == null ? null : new BigDecimal(
                            stgPoLineItem.getShipmentQty()));
                    riPoLineShipment.setScheduleDate(stgPoLineItem.getScheduleDate() == null ? null : new Date(
                            stgPoLineItem.getScheduleDate().getTime())); ///Date date=new Date(ts.getTime());
                    riPoLineShipment.setDateMrpNeeded(stgPoLineItem.getDateMrpNeeded() == null ? null : new Date(
                            stgPoLineItem.getDateMrpNeeded().getTime()));
                    riPoLineShipment.setDateOrgPromised(stgPoLineItem.getDateOrgPromised() == null ? null : new Date(
                            stgPoLineItem.getDateOrgPromised().getTime()));
                    riPoLineItem.setRStatus("A");
                    if ("D".equals(stgPoLineItem.getTransType()) && !newRecord) {
                        riPoLineItem.setRStatus("I");
                    }

                    String purchaseText = stgPoLineItem.getPurchaseText();
                    String purchaseHeaderText = stgPoLineItem.getPurchaseHeaderText();

                    ZNextId zNextIdForPurchaseHeader = itemDAO.getNext("RI_MEMO_TEXT", businessUnit, "MTSN");
                    long mtsn = zNextIdForPurchaseHeader.getNextId();
                    mtsn = memosDAO.updateMemo("RI", isNull(purchaseHeaderText) ? null : purchaseHeaderText,
                            businessUnit, mtsn);
                    riPoLineItem.setPurchHeaderNotesMtsn(mtsn);
                    stgPoLineItem.setPurchHeaderNotesMtsn(mtsn);

                    ZNextId zNextIdForPurchaseNotes = itemDAO.getNext("RI_MEMO_TEXT", businessUnit, "MTSN");
                    mtsn = zNextIdForPurchaseNotes.getNextId();
                    mtsn = memosDAO.updateMemo("RI", isNull(purchaseText) ? null : purchaseText, businessUnit,
                            mtsn);
                    riPoLineItem.setPurchNotesMtsn(mtsn);


                    riPoLineItem.setHostLastImportDate(stgPoLineItem.getHostLastImportDate());
                    riPoLineItem.setHostMrpType(stgPoLineItem.getHostMrpType());
                    riPoLineItem.setHostOrganization(stgPoLineItem.getHostOrganization());

                    riPoLineItem.setDateModified(dateUtils.getCurrentUTCDate());
                    riPoLineItem.setWhoModified(EnumTypes.LOG_MESSAGE.SYSTEM.getValue());
                    riPoLineItem.setTranstat(stgPoLineItem.getTransType());

                    applyOverwriteSettings(logId, agentInfo, stgPoLineItem, riPoLineItem, newRecord,
                            new HashMap<>(), null);

                    riPoLineItem.setRevision(newRecord ? 1L : riPoLineItem.getRevision() + 1);
                    if (isNull(riPoLineItem.getReleaseNum())) {
                        riPoLineItem.setReleaseNum(0L);
                        stgPoLineItem.setReleaseNum(0L);
                    }

                    Boolean saveResult = true;
                    try {
                        riPoLineItemDAO.saveOrUpdatePOLine(riPoLineItem);
                        riPoLineShipmentDAO.updateSavePoLineShipment(riPoLineShipment, newShipment);
                    } catch (Exception ex) {
                        saveResult = false;
                        errorMessage = ex.getMessage();
                        logger.error(ex);
                    }

                    stgPoLineItem.setrStatus(saveResult ? "C" : "E");
                    ErrorHandler.handleError(ErrorHandler.getStat(saveResult), errorMessage, stgPoLineItem);
                    interfaceAgentNotificationService.handleAgentNotifications(stgPoLineItem, uniqueIdentifier, interfaceAgentLogDTO.getAgentNotifications());
                    stgPoLineDAO.savePoLine(stgPoLineItem, false, logId, agentInfo, logs);
                }
            } finally {
                agentLog.pushAgentLog(logs, true);
            }
            logs.clear();

            uniqueIdentifier = "";
            List<StgPoLineItemClause> stgPoLineItemClauses = stgPoLineDAO.getPolineItemClauses(businessUnit);
            if(stgPoLineItemClauses != null) {
                agentRecordProcessCount = agentRecordProcessCount + stgPoLineItemClauses.size();
            }
            try {
                for (StgPoLineItemClause stgPoLineItemClause : stgPoLineItemClauses) {
                    if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                        break;
                    }
                    uniqueIdentifier = "PO Line Item Clause record - ID: " + stgPoLineItemClause.getPoLineItemClauseId();
                    String errorMessage = null;
                    agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, uniqueIdentifier, logs);
                    RiPoLineItemClause riPoLineItemClause = stgPoLineDAO.getPolineItemClause(businessUnit,
                            stgPoLineItemClause.getPoNumber(), stgPoLineItemClause.getPoLine(),
                            stgPoLineItemClause.getClauseCode(),stgPoLineItemClause.getReleaseNum(),
                            stgPoLineItemClause.getShipmentNum());
                    Boolean saveResult = true;
                    Boolean newRecord = !(riPoLineItemClause.getRiPoLineItemClausePk() > 0L);
                    if ("D".equals(stgPoLineItemClause.getTransType())) {
                        try {
                            stgPoLineDAO.deletePoLineItemClause(riPoLineItemClause.getRiPoLineItemClausePk());
                        } catch (Exception e) {
                            saveResult = false;
                            errorMessage = e.getMessage();
                        }
                    } else {

                        riPoLineItemClause.setPoLine(stgPoLineItemClause.getPoLine());
                        riPoLineItemClause.setPoNumber(stgPoLineItemClause.getPoNumber());
                        riPoLineItemClause.setBusinessUnit(stgPoLineItemClause.getBusinessUnit());
                        riPoLineItemClause.setClauseCode(stgPoLineItemClause.getClauseCode());
                        riPoLineItemClause.setReleaseNum(stgPoLineItemClause.getReleaseNum());
                        riPoLineItemClause.setShipmentNum(stgPoLineItemClause.getShipmentNum());
                        riPoLineItemClause.setOrigBusinessUnit(businessUnit);

                        try {
                            riPoLineItemClauseDAO.updateSavePoLineItemClause(riPoLineItemClause, newRecord);
                        } catch (Exception ex) {
                            saveResult = false;
                            errorMessage = ex.getMessage();
                            logger.error(ex);
                        }
                    }

                    stgPoLineItemClause.setrStatus(saveResult ? "C" : "E");
                    ErrorHandler.handleError(ErrorHandler.getStat(saveResult), errorMessage, stgPoLineItemClause);
                    interfaceAgentNotificationService.handleAgentNotifications(stgPoLineItemClause, uniqueIdentifier, interfaceAgentLogDTO.getAgentNotifications());
                    stgPoLineDAO.savePoLineItemClasue(stgPoLineItemClause, false, logId, agentInfo, logs);

                }
            } finally {
                agentLog.pushAgentLog(logs, true);
            }
            response = true;
            agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Po Line");
        } catch (Exception e) {
            logExceptionForAgent(e, "InterfaceToTipQaDataService.processAgentPoLine", uniqueIdentifier, interfaceAgentLogDTO);
        } finally {
            completeAgentLogForAgent("PO Line", agentRecordProcessCount, interfaceAgentLogDTO);
        }
        return response;
    }

    public boolean checkIfRoutingInfoChanged(StgRouting stgRouting, GRouteCode gRouting) {
        if (!Objects.equals(stgRouting.getRouteDesc(), gRouting.getRouteDesc())) {
            return true;
        }
        //if (!Objects.equals(stgRouting.getMrpRouteRev(), gRouting.getMrpRouteRev())) {
        //    return true;
        //}
        // commenting out as it is a separate Route now
//        if (!Objects.equals(stgRouting.getAlternate(), gRouting.getAlternate())) {
//            return true;
//        }
        return false;
    }

    public Boolean processAgentRouting(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        Boolean response = false;
        Boolean processRC = true;
        Boolean processRO = true;
        Boolean deleteRO = false;
        Boolean isRouteRevisionChanged = false;

        String[] propertiesToSkip;
        List<AgentLogDTO> logs = interfaceAgentLogDTO.getLogs();
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        String businessUnit = agentInfo.getBusinessUnit();
        long logId = interfaceAgentLogDTO.getLogId();
        int agentRecordProcessCount = 0;
        String uniqueIdentifier = "";

        try {
            agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                    "Started Routing");

            if (!EnumTypes.MRP_TYPE.DELTEK.getValue().equals(agentInfo.getMrpType())) {
                // Operations
                processSubAgentOperations(interfaceAgentLogDTO);
            }

            List<StgRouting> stgRoutingList = stgRoutingDAO.getRoutingList(businessUnit);
            long currentRouteCodePk = -1L;
            if(stgRoutingList != null) {
                agentRecordProcessCount = stgRoutingList.size();
            }
            SnSetup snSetup = stgWorkOrderDAO.getSnSetup(businessUnit);

            Map<String, List<StgRouting>> routingMap = new HashMap<>();

            for(StgRouting stgRouting : stgRoutingList) {
                if(routingMap.containsKey(stgRouting.getRouteCode())) {
                    List<StgRouting> stgRoutingList1 = routingMap.get(stgRouting.getRouteCode());
                    stgRoutingList1.add(stgRouting);
                } else {
                    List<StgRouting> stgRoutingList1 = new ArrayList<>();
                    stgRoutingList1.add(stgRouting);
                    routingMap.put(stgRouting.getRouteCode(), stgRoutingList1);
                }
            }

            stgRoutingList = new ArrayList<>();

            for(Map.Entry<String, List<StgRouting>> stgRoutingEntry : routingMap.entrySet()) {
                boolean add = true;
                for(StgRouting stgRouting : stgRoutingEntry.getValue()) {
                    GOperation gOperation = stgOperationDAO.getGOperationWithMBU(stgRouting.getOperationCode(),
                            businessUnitService.getChildParentBusinessUnitList(agentInfo.getBusinessUnit()), agentInfo.getBusinessUnit());
                    if(isNull(gOperation) || gOperation.getGOperationPk() == 0L) {
                        add = false;
                        break;
                    }
                }
                if(add) {
                    stgRoutingList.addAll(stgRoutingEntry.getValue());
                } else {
                    agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                            "Skipping route record (" + stgRoutingEntry.getKey() + ") due to missing Operation(s) ");
                }
            }

            Collections.sort(stgRoutingList, StgRouting.routingAgentRecordComparator);
            List<String> childParentbuList = businessUnitService.getChildParentBusinessUnitList( businessUnit );

            for (StgRouting stgRouting : stgRoutingList) {
                if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                    break;
                }
                uniqueIdentifier = "Routing record - Operation Code: " + stgRouting.getOperationCode();
                String errorMessage = null;
                processRC = true;
                processRO = true;
                deleteRO = false;
                isRouteRevisionChanged = false;
                long newRouteRevision = 0;
                long prevRouteRevision = 0;
                Date currentDate = dateUtils.getCurrentUTCDate();
                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, uniqueIdentifier, logs);
                long routeNumber = getRouteNumberOrDefault(stgRouting);
                GRouteCode gRouting = stgRoutingDAO.getGRouting(stgRouting.getRouteCode(), stgRouting.getRoutingSequenceId(),
                        routeNumber,
                        businessUnit, stgRouting.getMrpRouteRev(),
                        stgRouting.getAlternate(), childParentbuList);
                 boolean shouldSkipRoute = (!(businessUnit.equals(gRouting.getBusinessUnit())) && "A".equals(gRouting.getRStatus()))
                         || (businessUnit.equals(gRouting.getBusinessUnit()) && "I".equals(gRouting.getRStatus()));
                 if(shouldSkipRoute) {
                     String errorMessageForDuplicateRouting = getErrorMessageForDuplicateRouting(businessUnit, gRouting);
                        stgRouting.setrStatus("E");
                        agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, errorMessageForDuplicateRouting, logs);
                        ErrorHandler.handleError(ErrorHandler.getStat(false), errorMessageForDuplicateRouting, stgRouting);
                        interfaceAgentNotificationService.handleAgentNotifications(stgRouting, uniqueIdentifier, interfaceAgentLogDTO.getAgentNotifications());
                        stgRoutingDAO.saveRouting(stgRouting, false, logId, agentInfo, logs);
                        continue;
                    } else if(!(businessUnit.equals(gRouting.getBusinessUnit()) && "A".equals(gRouting.getRStatus()))){
                    gRouting = stgRoutingDAO.initializeRouting(stgRouting.getRouteCode(), stgRouting.getRoutingSequenceId(),routeNumber, businessUnit);
                }
                List<GRouteOperationSteps> gRouteOperationStepsList = stgRoutingDAO.getRouteOperationStepsList(
                        stgRouting.getRouteCode(),
                        routeNumber,
                        stgRouting.getStepOrder(), stgRouting.getStepOrderSub(), 0L,
                        stgRouting.getRoutingSequenceId(), businessUnit, stgRouting.getMrpRouteRev(),
                        stgRouting.getAlternate(), gRouting.getRouteRev());

                Boolean newRecord = !(gRouting.getGRouteCodePk() > 0L);

                if (newRecord) {
                    gRouting.setSupersedePrev("F");
                    gRouting.setWorkOrder(snSetup.getSubstWorkOrder() != null ? snSetup.getSubstWorkOrder() : "N/A");
                }

                if ("A".equals(gRouting.getRStatus())) {
                    /** transType -
                     A=Add
                     U=Update - If the record does not exist, then it will act as an "A" (add).
                     D=Delete
                     */
                    if ("A".equals(stgRouting.getTransType()) && "ROUTE".equals(stgRouting.getTypeRecord())) {
                        agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, uniqueIdentifier + " Skip for Type Record 'ROUTE' ");
                        stgRouting.setrStatus("C");
                        stgRoutingDAO.saveRouting(stgRouting, false, logId, agentInfo, logs);
                        continue;
                    } else if ("D".equals(stgRouting.getTransType()) && !newRecord && "ROUTE".equals(
                            stgRouting.getTypeRecord())) {
                        gRouting.setRStatus("I");
                        processRO = false;
                    } else if ("D".equals(stgRouting.getTransType()) && "OPER".equals(stgRouting.getTypeRecord())) {
                        // Delete RO -> Insert to RC
                        processRC = false;
                        deleteRO = true;
                    }

                    if (processRC) {
                        /*
                            Update G_ROUTE_CODE only if
                                ROUTE_DESC, MRP_ROUTE_REV, ALTERNATE
                            are changed
                        */
                        if (shouldUpdateRouting(newRecord, stgRouting, gRouting, agentInfo)) {
                            propertiesToSkip = getNullPropertyNames(stgRouting);
                            if (newRecord) {
                                gRouting.setPlanApprovalStatus("APPROVED");
                                gRouting.setRouteRev(1L);
                                gRouting.setWorkOrder(snSetup.getSubstWorkOrder());
                            } else if (currentRouteCodePk != gRouting.getGRouteCodePk()) {

                                prevRouteRevision = gRouting.getRouteRev();
                                gRouting.setRouteRev(gRouting.getRouteRev() + 1L);
                                newRouteRevision = gRouting.getRouteRev();
                                isRouteRevisionChanged = true;

                            }

                            String[] defaultProperties = {"routeRev", "workOrder"};
                            propertiesToSkip = Stream.concat(Arrays.stream(propertiesToSkip),
                                    Arrays.stream(defaultProperties)).toArray(String[]::new);
                            applyOverwriteSettings(logId, agentInfo, stgRouting, gRouting, newRecord, new HashMap<>(),
                                    propertiesToSkip);
                            if (gRouting.getWorkOrder() == null) {
                                gRouting.setWorkOrder(snSetup.getSubstWorkOrder());
                            }
                            if(gRouting.getRouteNumber() < 1) {
                                // will only come here if route code is new, since we are searching route code by routeNumber 1
                                gRouting.setRouteNumber(1);
                            }
                            gRouting.setDateModified(currentDate);
                            gRouting.setWhoModified(EnumTypes.LOG_MESSAGE.SYSTEM.getValue());
                            Boolean saveResult = true;
                            try {
                                gRouteCodeDAO.saveOrUpdateRouteCode(gRouting, newRecord);
                                currentRouteCodePk = gRouting.getGRouteCodePk();
                            } catch (Exception ex) {
                                saveResult = false;
                                errorMessage = ex.getMessage();
                                logger.error(ex);
                            }


                            stgRouting.setrStatus(saveResult ? "C" : "E");
                            ErrorHandler.handleError(ErrorHandler.getStat(saveResult), errorMessage, stgRouting);
                            interfaceAgentNotificationService.handleAgentNotifications(stgRouting, uniqueIdentifier, interfaceAgentLogDTO.getAgentNotifications());
                            stgRoutingDAO.saveRouting(stgRouting, false, logId, agentInfo, logs);
                        } else if (checkIfRoutingInfoChanged(stgRouting, gRouting) == false) {
                            // these records are unchanged. Mark as "C" in stg table
                            stgRouting.setrStatus("C");
                            stgRoutingDAO.saveRouting(stgRouting, false, logId, agentInfo, logs);
                        }
                    }

                    if (processRO) {

                        for (GRouteOperationSteps op : gRouteOperationStepsList) {
                            if (shouldUpdateRouteOpStep(newRecord, stgRouting, op, agentInfo)) {
                                continue;
                            }

                            GOperation gOperation = stgOperationDAO.getGOperationWithMBU(stgRouting.getOperationCode(),
                                    businessUnitService.getChildParentBusinessUnitList(agentInfo.getBusinessUnit()), agentInfo.getBusinessUnit());

                            if (gOperation != null && gOperation.getGOperationPk() > 0L) {
                                op.setLaunchExternalType(gOperation.getLaunchExternalType());
                                op.setOpcodeRevision(gOperation.getRevision());
                                op.setReworkStep(gOperation.getReworkStep());
                                op.setOpControlInspection(gOperation.getOpControlInspection());
                                op.setOpControlManufacturing(gOperation.getOpControlManufacturing());
                                op.setOpControlOsp(gOperation.getOpControlOsp());
                                op.setPlanNumber(0L);
                                op.setPlanRevision(0L);
                                op.setGOperationHistPk(gOperation.getGOperationHistPk());
                            }

                            if (op.getGRouteOperationStepsPk() < 1L) {
                                op.setOperationCode(stgRouting.getOperationCode());
                                op.setRouteRev(gRouting.getRouteRev());
                                if (!isNullorEmpty(stgRouting.getAltOperation())) {
                                    op.setAltOperation(stgRouting.getAltOperation());
                                } else {
                                    op.setAltOperation("N");
                                }
                                op.setFromHost("T");

                            } else {
                                op.setRouteRev(gRouting.getRouteRev());
                                if (EnumTypes.MRP_TYPE.DELTEK.getValue().equals(agentInfo.getMrpType())) {
                                    op.setOperationCode(stgRouting.getOperationCode());
                                    op.setFromHost("T");
                                }
                            }
                            op.setDeptCode(stgRouting.getDeptCode());
                            op.setStepOrderDesc(stgRouting.getStepOrderDesc());

                            op.setHostMrpType(stgRouting.getHostMrpType());
                            op.setHostLastImportDate(stgRouting.getHostLastImportDate());
                            op.setHostOrganization(stgRouting.getHostOrganization());
                            op.setMrpRouteRev(stgRouting.getMrpRouteRev());
                            op.setAlternate(stgRouting.getAlternate());
                            op.setWorkCenter(stgRouting.getWorkCenter());
                            op.setOperationHours(stgRouting.getOperationHours());

                            try {
                                stgRoutingDAO.saveOrUpdateObject(op);
                            } catch (Exception ex) {
                                logExceptionForAgent(ex, "InterfaceToTipQaDataService.processAgentRouting", uniqueIdentifier, interfaceAgentLogDTO);
                            }
                        }
                    }

                    if (deleteRO) {
                        Boolean saveResult = true;

                        if (!newRecord) {
                            // inactive RC with max rev
                            gRouting.setRStatus("I");
                            gRouting.setDateModified(currentDate);
                            gRouting.setWhoModified(EnumTypes.LOG_MESSAGE.SYSTEM.getValue());
                            gRouteCodeDAO.saveOrUpdateRouteCode(gRouting, false);

                            prevRouteRevision = gRouting.getRouteRev();

                            // insert new RC record with max rev + 1
                            gRouting.setRouteRev(gRouting.getRouteRev() + 1);
                            newRouteRevision = gRouting.getRouteRev();
                            isRouteRevisionChanged = true;
                            gRouting.setRStatus("A");
                            gRouting.setDateModified(currentDate);
                            gRouting.setWhoModified(EnumTypes.LOG_MESSAGE.SYSTEM.getValue());
                            try {
                                gRouteCodeDAO.saveOrUpdateRouteCode(gRouting, true);
                            } catch (Exception ex) {
                                saveResult = false;
                                errorMessage = ex.getMessage();
                                logger.error(ex);
                            }
                        } else {
                            /**
                             * Received a deleted record from Interface but it does not exist in TIP.
                             * Hence we ignore the record.
                             */
                        }

                        stgRouting.setrStatus(saveResult ? "C" : "E");
                        ErrorHandler.handleError(ErrorHandler.getStat(saveResult), errorMessage, stgRouting);
                        interfaceAgentNotificationService.handleAgentNotifications(stgRouting, uniqueIdentifier, interfaceAgentLogDTO.getAgentNotifications());
                        stgRoutingDAO.saveRouting(stgRouting, false, logId, agentInfo, logs);

                    }

                    if (isRouteRevisionChanged && deleteRO) {

                        List<String> businessUnitList = new ArrayList<>();
                        businessUnitList.add(gRouting.getBusinessUnit());

                        List<GRouteOperationSteps> operationSteps = routeCodeDAO.getRouteOperationDetail(
                                gRouting.getRouteCode(), prevRouteRevision, gRouting.getRoutingSequenceId(),
                                businessUnitList, gRouting.getRouteNumber(), gRouting.getPlanNumber(),
                                gRouting.getPlanRevision(), gRouting.getMrpRouteRev(), gRouting.getAlternate());

                        for (GRouteOperationSteps op : gRouteOperationStepsList) {
                            for (GRouteOperationSteps opstep : operationSteps) {
                                if (opstep.getGRouteOperationStepsPk() != op.getGRouteOperationStepsPk()) {
                                    opstep.setRouteRev(newRouteRevision);
                                    stgRoutingDAO.saveOrUpdateObject(opstep);
                                }
                            }
                        }
                    }
                }
            }

            response = true;
        } catch (Exception e) {
            logExceptionForAgent(e, "InterfaceToTipQaDataService.processAgentRouting", uniqueIdentifier, interfaceAgentLogDTO);
        } finally {
            completeAgentLogForAgent("Routing", agentRecordProcessCount, interfaceAgentLogDTO);
        }
        return response;
    }

    public String  getErrorMessageForDuplicateRouting(String currentBu, GRouteCode gRouting ){
        String errorMeassage = (currentBu.equals(gRouting.getBusinessUnit()) && "I".equals(gRouting.getRStatus())) ? "An inactive Routing exists in the same business unit"
                : "A duplicate Routing exists in the database in another business unit";
        return errorMeassage;
    }

    public Boolean processAgentOperations(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        Boolean response = false;
        List<AgentLogDTO> logs = interfaceAgentLogDTO.getLogs();
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        long logId = interfaceAgentLogDTO.getLogId();
        try {
            agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                    "Started Operation");
            response = processSubAgentOperations(interfaceAgentLogDTO);
        } catch (Exception e) {
            logExceptionForAgent(e, "InterfaceToTipQaDataService.processAgentOperation", null,interfaceAgentLogDTO);
        } finally {
            agentLog.pushAgentLog(logs, true);
            agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                    "Completed Operation");
        }
        return response;
    }

    private boolean processSubAgentOperations(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        String[] propertiesToSkip = null;
        boolean response = false;
        int agentRecordProcessCount = 0;
        List<AgentLogDTO> logs = interfaceAgentLogDTO.getLogs();
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        String businessUnit = agentInfo.getBusinessUnit();
        List<String> businessUnits = businessUnitService.getChildParentBusinessUnitList(businessUnit);
        long logId = interfaceAgentLogDTO.getLogId();
        String uniqueIdentifier = "";
        Pair<String, String> operationAgentLogStrings = getOperationAgentLogStrings(agentInfo);
        String agentString = operationAgentLogStrings.getLeft();
        String parentAgentString = operationAgentLogStrings.getRight();

        try {
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                    "Started Operation " + agentString, logs);
            List<StgOperation> stgOperationList = stgOperationDAO.getOperationList(businessUnit);
            if(stgOperationList != null) {
                agentRecordProcessCount = stgOperationList.size();
            }
            for (StgOperation stgOperation : stgOperationList) {
                if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                    break;
                }

                if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                    break;
                }
                uniqueIdentifier = "Operation record - Operation Code: " + stgOperation.getOperationCode() + ", Operation Id: " + stgOperation.getOperationId();

                String errorMessage = null;
                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, uniqueIdentifier, logs);
                GOperation gOperation = stgOperationDAO.getGOperation(stgOperation.getOperationCode(), businessUnits, businessUnit, true);
                GOperationExt gOperationExt = gOperationDAO.getGRoutingExt(gOperation);
                Boolean newRecord = !(gOperation.getGOperationPk() > 0L);
                if ("A".equals(gOperation.getRStatus())) {
                    if ("D".equals(stgOperation.getTransType()) && !newRecord) {
                        gOperation.setRStatus("I");
                    }

                    String[] nullPropertyNames = getNullPropertyNames(stgOperation);
                    gOperation.setReqSfeWitness("N");
                    if (newRecord) {
                        // SET DEFAULTS FOR "G_OPERATION" TABLE
                        gOperation.setRouteCode("");
                        gOperation.setDefectPopupSn(0L);
                        gOperation.setAppliesToIp("T");
                        gOperation.setAppliesToRouting("T");
                        gOperation.setAppliesToNc("T");
                        gOperation.setAppliesToSpc("T");
                        gOperation.setSnPopupType("No Pop Up");
                        gOperation.setAttachmentGrpTemplate(0L);
                        gOperation.setUseAsDevhistRec("T");
                        gOperation.setPreventIfPriorIncomplete("F");
                        gOperation.setPassFail("T");
                        gOperation.setWarnOfOpenNc(agentInfo.getMrpType().equals(EnumTypes.MRP_TYPE.SAP.getValue()) ? "T" : "F");
                        gOperation.setAllowProWOpennc("F");
                        gOperation.setAllowModsByUsr("F");
                        gOperation.setReqToolUsage("F");
                        gOperation.setMinToolsRequired(0L);
                        gOperation.setLimitConfigAccess("F");
                        gOperation.setLaunchExternalType("N");
                        gOperation.setOpControlFromHost("T");
                        gOperation.setOpControlInspection(stgOperation.getOpControlInspection() != null ? stgOperation.getOpControlInspection() : "F");
                        gOperation.setOpControlManufacturing(stgOperation.getOpControlManufacturing() != null ? stgOperation.getOpControlManufacturing() : "F");
                        gOperation.setOpControlOsp(stgOperation.getOpControlOsp() != null ? stgOperation.getOpControlOsp() : "F");
                        gOperation.setRevision(1L);
                        gOperation.setReworkStep("F");
                        gOperation.setPlanNumber(0L);
                        gOperation.setPlanRevision(0L);
                        gOperation.setCommonOperation("T");
                        propertiesToSkip = nullPropertyNames;
                    } else {
                        gOperation.setRevision(gOperation.getRevision() + 1L);
                        String[] defaultProperties = {"reqSfeWitness", "setRouteCode", "setDefectPopupSn",
                        "setAppliesToIp", "setAppliesToRouting", "setAppliesToNc", "setAppliesToSpc", "setSnPopupType"
                        , "setAttachmentGrpTemplate", "setUseAsDevhistRec", "setPreventIfPriorIncomplete",
                        "setPassFail", "setWarnOfOpenNc", "setAllowProWOpennc", "setAllowModsByUsr", "setReqToolUsage"
                        , "setMinToolsRequired", "setLimitConfigAccess", "setLaunchExternalType",
                        "setOpControlFromHost", "setRevision", "setReworkStep", "businessUnit"};
                        propertiesToSkip = Stream.concat(Arrays.stream(nullPropertyNames),
                                Arrays.stream(defaultProperties)).toArray(String[]::new);
                    }


                    if (gOperationExt != null && !newRecord) {
                        List<String> ignorePropertiesForExtList = new ArrayList<>();
                        ignorePropertiesForExtList.add("GOperationPk");
                        ignorePropertiesForExtList.add("revision");
                        ignorePropertiesForExtList.add("GOperationHistPk");
                        ignorePropertiesForExtList.add("businessUnit");
                        String[] ignorePropertiesForExt = ignorePropertiesForExtList.toArray(new String[0]);
                        copyProperties(gOperationExt, gOperation, ignorePropertiesForExt);
                    }
                    copyProperties(stgOperation, gOperation, propertiesToSkip);

                    gOperation.setWhoModified(EnumTypes.LOG_MESSAGE.SYSTEM.getValue());
                    gOperation.setDateModified(dateUtils.getDateTime());
                    gOperation.setHostMrpType(agentInfo.getMrpType());
                    gOperation.setHostLastImportDate(dateUtils.getDateTime());
                    gOperation.setHostOrganization(stgOperation.getHostOrganization());
                    gOperation.setOperationDesc(stgOperation.getOperationDesc());

                    Boolean saveResult = true;
                    try {
                        gOperationDAO.saveOrUpdateOperationCode(gOperation, newRecord, null, null);
                        if (newRecord) {
                            GOperationExt routingExt = gOperationDAO.getGRoutingExt(gOperation);
                            gOperationDAO.UpdateOperationCodePlanApprovalStatus(routingExt);
                        }
                    } catch (Exception ex) {
                        saveResult = false;
                        errorMessage = ex.getMessage();
                        logger.error(ex);
                    }

                    stgOperation.setrStatus(saveResult ? "C" : "E");
                    ErrorHandler.handleError(ErrorHandler.getStat(saveResult), errorMessage, stgOperation);
                    interfaceAgentNotificationService.handleAgentNotifications(stgOperation, uniqueIdentifier, interfaceAgentLogDTO.getAgentNotifications());
                    stgOperationDAO.saveOperation(stgOperation, false, logId, agentInfo, logs);
                }
                response = true;
            }
        } catch (Exception e) {
            logExceptionForAgent(e, "InterfaceToTipQaDataService.processSubAgentOperations", uniqueIdentifier, interfaceAgentLogDTO);
        } finally {
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                    "Completed Operation " + agentString, logs);
            if (agentRecordProcessCount > 0L) {
                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                        agentRecordProcessCount + " Records have been processed by the" + parentAgentString + "Operation Agent", logs);
            }
        }
        return response;
    }

    private Pair<String, String> getOperationAgentLogStrings(AgentInfoDTO agentInfo) {

        String agentType = agentInfo.getAgentType();
        String agentString;
        String parentAgentString;
        if (EnumTypes.BACKGROUND_AGENT.OPERATION.getValue().equals(agentType)) {
            agentString = "Agent";
            parentAgentString = " ";
        } else {
            agentString = "Subagent";
            parentAgentString = " " + agentType + " ";
        }

        return new Pair<String, String> (agentString, parentAgentString);
    }

    private boolean processWorkOrderCustomerAgent(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        List<AgentLogDTO> logs = interfaceAgentLogDTO.getLogs();
        String businessUnit = agentInfo.getBusinessUnit();
        long logId = interfaceAgentLogDTO.getLogId();
        int agentRecordProcessCount = 0;
        String uniqueIdentifier = "";

        try {
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                    "Started Work Order Customer", logs);

            List<StgWoCustomer> stgWoCustomers = stgWoCustomerDAO.getWoCustomer(businessUnit);
            if(stgWoCustomers != null) {
                agentRecordProcessCount = stgWoCustomers.size();
            }
            for (StgWoCustomer stgWoCustomer : stgWoCustomers) {
                if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                    break;
                }
                uniqueIdentifier = "Work Order Customer record - Work Order: " + stgWoCustomer.getWorkOrder() + ", Customer Id: " + stgWoCustomer.getCustomerId();

                String errorMessage = null;
                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, uniqueIdentifier, logs);

                GWorkOrders gWorkOrder = stgWorkOrderDAO.getWorkOrder(businessUnit, stgWoCustomer.getWorkOrder());

                Boolean newRecord = !(gWorkOrder.getGWorkOrdersPk() > 0L);

                if (!newRecord) {
                    String customerId = gWorkOrder.getCustomerId();
                    String stgCustomerId = stgWoCustomer.getCustomerId();
                    if (customerId == null || customerId.isEmpty()) {
                        gWorkOrder.setCustomerId(stgCustomerId);
                    } else {
                        if (!Objects.equals(customerId, stgCustomerId)) {
                            gWorkOrder.setCustomerId("MULTIPLE");
                        }
                    }
                    boolean isSuccess = true;
                    try {
                        gWorkOrderDAO.updaetGWorkOrder(gWorkOrder, logId, agentInfo, logs);
                        agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                                "Saved Work Order Customer Record: Work Order :" + gWorkOrder.getWorkOrder(), logs);

                    } catch (Exception ex) {
                        errorMessage = ex.getMessage();
                        isSuccess = false;
                        logger.error(ex);
                    }
                    stgWoCustomer.setrStatus(isSuccess ? "C" : "E");
                    ErrorHandler.handleError(ErrorHandler.getStat(isSuccess), errorMessage, stgWoCustomer);
                    interfaceAgentNotificationService.handleAgentNotifications(stgWoCustomer, uniqueIdentifier, interfaceAgentLogDTO.getAgentNotifications());
                    stgWoCustomerDAO.saveWoCustomer(stgWoCustomer, false, logId, agentInfo, logs);
                } else {
                    errorMessage = String.format("Skipping %s because related work order %s is missing in system",
                            "Customer " + stgWoCustomer.getCustomerId(),stgWoCustomer.getWorkOrder());
                    agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                            errorMessage, logs);
                    saveSetAgentProcessedRecordStatus(stgWoCustomer, false, errorMessage);
                    interfaceAgentNotificationService.handleAgentNotifications(stgWoCustomer, uniqueIdentifier, interfaceAgentLogDTO.getAgentNotifications());
                }
            }
            return true;
        } catch (Exception ex) {
            logExceptionForAgent(ex, "InterfaceToTipQaDataService.processWorkOrderCustomerAgentr", uniqueIdentifier, interfaceAgentLogDTO);
            return false;
        } finally {
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                    "Completed Work Order Customer", logs);
            if (agentRecordProcessCount > 0L) {
                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                        agentRecordProcessCount + " Records have been processed by the Work Order Customer Agent", logs);
            }
        }
    }

    public Boolean processAgentReceiver(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        Boolean response = false;
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        long logId = interfaceAgentLogDTO.getLogId();

        try {
            agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Receiver");
            processSubAgentShipmentLocation(interfaceAgentLogDTO);
            processSubAgentReceiver(interfaceAgentLogDTO);
            response = true;
        } catch (Exception e) {
            logExceptionForAgent(e, "InterfaceToTipQaDataService.processAgentReceiver", null, interfaceAgentLogDTO);
        }
        return response;
    }

    private void processSubAgentShipmentLocation(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        List<AgentLogDTO> logs = interfaceAgentLogDTO.getLogs();
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        String businessUnit = agentInfo.getBusinessUnit();
        long logId = interfaceAgentLogDTO.getLogId();
        String uniqueIdentifier = "";

        agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                "Started Sub Agent Shipment Location");
        List<StgLocationCodes> stgLocationCodes = stgLocationCodesDAO.getLocationCodes(businessUnit);
        for (StgLocationCodes stgLocationCode : stgLocationCodes) {
            if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                break;
            }
            uniqueIdentifier = "Location Code record - Location Code: " + stgLocationCode.getLocationCode();
            String errorMessage = null;
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, uniqueIdentifier, logs);
            List<String> businsessUnits = new ArrayList<>();
            businsessUnits.add(businessUnit);
            GLocationCodes gLocationCodes = gLocationCodeDAO.getLocationCode(stgLocationCode.getLocationCode(),
                    businsessUnits);
            Boolean newRecord = false;
            if (isNull(gLocationCodes)) {
                gLocationCodes = new GLocationCodes();
                gLocationCodes.setRStatus("A");
                gLocationCodes.setBusinessUnit(businessUnit);
                newRecord = true;
            }
            if ("A".equals(gLocationCodes.getRStatus())) {
                if ("D".equals(stgLocationCode.getTransType()) && !newRecord) {
                    gLocationCodes.setRStatus("I");
                }

                String[] nullPropertyNames = getNullPropertyNames(stgLocationCode);
                String[] propertiesToSkip = null;


                if (newRecord) {
                    gLocationCodes.setAppliesToAm("F");
                    gLocationCodes.setAppliesToCa("F");
                    gLocationCodes.setAppliesToCh("F");
                    gLocationCodes.setAppliesToGt("F");
                    gLocationCodes.setAppliesToIp("F");
                    gLocationCodes.setAppliesToNc("F");
                    gLocationCodes.setAppliesToTm("F");
                    gLocationCodes.setAppliesToDm("F");
                    gLocationCodes.setAppliesToSn("F");
                    gLocationCodes.setFromHost("T");
                    gLocationCodes.setUseLocToBinLocRel("F");
                    gLocationCodes.setAppliesToIm("F");
                } else {
                    String[] defaultProperties = {"rStatus"};
                    propertiesToSkip = Stream.concat(Arrays.stream(nullPropertyNames),
                            Arrays.stream(defaultProperties)).toArray(String[]::new);
                }
                copyProperties(stgLocationCode, gLocationCodes, propertiesToSkip);
                gLocationCodes.setLocateCode(stgLocationCode.getLocationCode());
                gLocationCodes.setDateRevised(dateUtils.getCurrentUTCDate());
                gLocationCodes.setRevisedBy(EnumTypes.LOG_MESSAGE.SYSTEM.getValue());
                if (!isNull(stgLocationCode.getLocationCodeDesc())) {
                    gLocationCodes.setLocateCodeDesc(stgLocationCode.getLocationCodeDesc());
                }
                Boolean saveResult = true;
                try {
                    gLocationCodeDAO.updateSaveLocationCode(gLocationCodes, newRecord);
                } catch (Exception e) {
                    saveResult = false;
                    errorMessage = e.getMessage();
                    logger.error(e);
                }
                stgLocationCode.setrStatus(saveResult ? "C" : "E");
                ErrorHandler.handleError(ErrorHandler.getStat(saveResult), errorMessage, stgLocationCode);
                interfaceAgentNotificationService.handleAgentNotifications(stgLocationCode, uniqueIdentifier, interfaceAgentLogDTO.getAgentNotifications());
                stgLocationCodesDAO.saveLocationCodes(stgLocationCode, false, logId, agentInfo, logs);
            }
        }
        agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                "Completed Sub Agent Shipment Location");
    }

    private void processSubAgentReceiver(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        List<AgentLogDTO> logs = interfaceAgentLogDTO.getLogs();
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        String businessUnit = agentInfo.getBusinessUnit();
        long logId = interfaceAgentLogDTO.getLogId();
        String uniqueIdentifier = "";
        int agentRecordProcessCount = 0;
        List<RiRecord> receiversToAutomate = new ArrayList<>();
        try {
            Map<String, Integer> receiverDatesCountMap = new HashMap<>();
            List<StgReceiver> stgReceivers = stgReceiverDAO.getReceiverList(businessUnit);
            if(agentInfo.getMrpType().equals(EnumTypes.MRP_TYPE.TIPQA.getValue())) {
                receiverDatesCountMap = getReceiverDatesRecordCount(stgReceivers, agentInfo);
            }
            if(stgReceivers != null) {
                agentRecordProcessCount = stgReceivers.size();
            }
            for (StgReceiver stgReceiver : stgReceivers) {
                if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                    break;
                }
                uniqueIdentifier = "Reciever record - Reciever Num: " + stgReceiver.getReceiverNum() + ", Transaction Type : "
                        + (isNullorEmpty(stgReceiver.getTransactionType()) ? EnumTypes.RECEIVER_TRANSACTION_TYPE.RECEIVE.getValue() : stgReceiver.getTransactionType());

                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,uniqueIdentifier, logs);
                Boolean saveResult = true;
                String errorMessage = null;
                try {
                    if (EnumTypes.RECEIVER_TRANSACTION_TYPE.CORRECT.getValue().equals(stgReceiver.getTransactionType())) {
                        processTransactionTypeCorrect(agentInfo, stgReceiver, businessUnit, logId, logs);
                    } else if (EnumTypes.RECEIVER_TRANSACTION_TYPE.TRANSFER.getValue().equals(stgReceiver.getTransactionType())) {
                        processTransactionTypeTransfer(agentInfo, stgReceiver, businessUnit, logId, logs);
                    } else  if(EnumTypes.RECEIVER_TRANSACTION_TYPE.RETURN_TO_RECEIVING.getValue().equals(stgReceiver.getTransactionType())) {
                        processTransactionTypeReturnToReceiving(stgReceiver, agentInfo, logId, logs);
                    } else {// "RECEIVE" is default
                        Boolean response = processTransactionTypeReceive(stgReceiver, receiversToAutomate, uniqueIdentifier, interfaceAgentLogDTO, receiverDatesCountMap);
                        if (response) {
                            updateTraceableTransactions(stgReceiver, interfaceAgentLogDTO);
                            processSubAgentPoDistribution(stgReceiver, interfaceAgentLogDTO);
                            if (EnumTypes.MRP_TYPE.TIPQA.getValue().equals(agentInfo.getMrpType()) ||
                                EnumTypes.MRP_TYPE.SAP.getValue().equals(agentInfo.getMrpType())) {
                                processSubAgentReceiverDates(businessUnit, stgReceiver, uniqueIdentifier, interfaceAgentLogDTO);
                            }
                        }
                    }
                } catch (Exception e) {
                    saveResult = false;
                    errorMessage = e.getMessage();
                    logger.error("Exception in InterfaceToTipQaDataService.processSubAgentReceiver[4299]", e);
                }
                stgReceiver.setrStatus(saveResult ? "C" : "E");
                ErrorHandler.handleError(ErrorHandler.getStat(saveResult), errorMessage, stgReceiver);
                interfaceAgentNotificationService.handleAgentNotifications(stgReceiver, uniqueIdentifier, interfaceAgentLogDTO.getAgentNotifications());
                stgReceiverDAO.saveReceiver(stgReceiver, false, logId, agentInfo, logs);
            }
        } finally {
            completeAgentLogForAgent("Receiver", agentRecordProcessCount, interfaceAgentLogDTO);
            processReceiverAutomation(receiversToAutomate, agentInfo, logId);
        }
    }

    private void processSubAgentReceiverDates(String businessUnit, StgReceiver receiver, String recieverUniqueIdentifier, InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        long logId = interfaceAgentLogDTO.getLogId();
        List<AgentLogDTO> logs = interfaceAgentLogDTO.getLogs();

        if (!matchLotQtyWithReceiverDates(receiver.getReceiverNum(), receiver.getLotQty(), businessUnit)) {
            String errorMessage = "Receiver Number: " + receiver.getReceiverNum() + " Either there is no " +
             "corresponding LOT_QTY " + "or the sum of the LOT_QTY in STG_RECEIVER_DATES doesn't match with the " +
              "STG_RECEIVER table LOT_QTY";
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, errorMessage,
                    logs);
            stgReceiverDAO.updateReceiverDateError(receiver.getReceiverNum(), errorMessage, businessUnit);
            interfaceAgentNotificationService.handleAgentNotifications(errorMessage, recieverUniqueIdentifier, interfaceAgentLogDTO.getAgentNotifications());
            return;
        }

        List<StgReceiverDates> stgReceiverDates = stgReceiverDAO.getStgReceiverDates(receiver.getReceiverNum(),
                businessUnit);
        if (!stgReceiverDates.isEmpty()) {
            stgReceiverDAO.deleteExistingReceiverDatesRecord(receiver.getReceiverNum(), businessUnit);
        }
        for (StgReceiverDates receiverDate : stgReceiverDates) {
            String uniqueIdentifier = "Receiver Dates Record -  Receiver Num: " + receiver.getReceiverNum();
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, uniqueIdentifier, logs);
            SrReceiver srReceiver = getDefaultSrReceiver();
            copyProperties(receiver, srReceiver);
            copyProperties(receiverDate, srReceiver);
            timeZoneConvertService.convertTimeZoneForSrReceiver(srReceiver, getInterfaceTimeZoneId(agentInfo));
            boolean saveResult = true;
            String errorMessage = null;
            try {
                srReceiverDAO.updateSaveSrReceiver(srReceiver, true);
            } catch (Exception e) {
                saveResult = false;
                errorMessage = e.getMessage();
                e.printStackTrace();
            }
            ErrorHandler.handleError(ErrorHandler.getStat(saveResult), errorMessage, receiverDate);
            receiverDate.setrStatus(saveResult ? "C" : "E");
            stgReceiverDAO.saveReceiverDates(receiverDate, false, logId, agentInfo, logs);
            interfaceAgentNotificationService.handleAgentNotifications(receiverDate, uniqueIdentifier, interfaceAgentLogDTO.getAgentNotifications());
        }
    }

    private SrReceiver getDefaultSrReceiver() {
        SrReceiver srReceiver = new SrReceiver();
        srReceiver.setLotQty(BigDecimal.ZERO);
        srReceiver.setCombined("F");
        srReceiver.setQuantityDelivered(BigDecimal.ZERO);
        srReceiver.setQtyOpen(BigDecimal.ZERO);
        srReceiver.setQtyAccepted(BigDecimal.ZERO);
        srReceiver.setQtyRejected(BigDecimal.ZERO);
        srReceiver.setQtyScrap(BigDecimal.ZERO);
        srReceiver.setQtyMrb(BigDecimal.ZERO);
        srReceiver.setQtyDestroyed(BigDecimal.ZERO);
        srReceiver.setRStatus("A");
        return srReceiver;
    }

    private boolean matchLotQtyWithReceiverDates(String receiverNum, BigDecimal lotQty, String businessUnit) {
        boolean isMatch = true;
        BigDecimal totalLotQty = stgReceiverDAO.getTotalLotFromReceiverDates(receiverNum, businessUnit);
        if (totalLotQty.compareTo(lotQty) != 0) {
            isMatch = false;
        }
        return isMatch;
    }

    private void processTransactionTypeCorrect(AgentInfoDTO agentInfo, StgReceiver stgReceiver, String businessUnit,
                                               long logId, List<AgentLogDTO> logs) throws Exception {

        SessionFactory sessionFactoryORA = HostConnectionUtils.getHostConnectionFactory(agentInfo);
        Session sessionOra = sessionFactoryORA.openSession();
        Session session = sessionFactory.openSession();
        String hostOrderNumber = interfaceTipQaToOracleDAO.getOriginalHostOrderNumber(sessionOra, stgReceiver.getHostOrderNumber());
        StringBuilder sql = new StringBuilder(1024);
        sql.append(" select SR.*, RI.RI_RECORD_PK, RI.HOST_ORGANIZATION, RI.INSP_STATUS, RI.R_STATUS as RI_R_STATUS, ");
        sql.append(" RI.LOT_QTY as RI_LOT_QTY from SR_RECEIVER SR, RI_RECORD RI ");
        sql.append(" where SR.HOST_ORDER_NUMBER = :parentTransactionId ");
        sql.append(" and SR.BUSINESS_UNIT = :businessUnit ");
        sql.append(" and RI.RECEIVER_NUM = SR.RECEIVER_NUM and RI.BUSINESS_UNIT = SR.BUSINESS_UNIT ");
        sql.append(" and RI.HOST_ORGANIZATION = :hostOrganization ");
        Transaction tx = session.beginTransaction();
        try {
            NativeQuery query = session.createNativeQuery(sql.toString());
            query.setParameter("parentTransactionId", hostOrderNumber);
            query.setParameter("businessUnit", businessUnit);
            query.setParameter("hostOrganization", stgReceiver.getHostOrganization());
            List<Object[]> records = query.list();
            if (records.isEmpty()) {
                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                        "Correction sent for HOST_ORDER_NUMBER: " + hostOrderNumber + ", " +
 "PARENT_TRANSACTION_ID: " + stgReceiver.getParentTransactionId() + ", no matching " +
                          "SR_RECEIVER found. Possible cause is CORRECT " + "to a TRANSFER (unsupported)",
                        logs);

                return;
            }
            Object[] queryResult = records.get(0);  //QARBON --> SR_RECEIVER
            String rStatus = (String) queryResult[5];
            String riRstatus = (String) queryResult[22];
            if (!Objects.equals("A", riRstatus) || !Objects.equals("A", rStatus)) {
                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                        "Correction sent for HOST_ORDER_NUMBER: " + hostOrderNumber + "," + " " +
 "PARENT_TRANSACTION_ID: " + stgReceiver.getParentTransactionId() + ", " + "SR_RECEIVER or " +
                          "RI_RECORD record not (A)ctive",
                        logs);
                return;
            }
            String inspStatus = (String) queryResult[21];
            BigDecimal lotQty = (BigDecimal) queryResult[1];
            BigDecimal srReceiverPk = (BigDecimal) queryResult[10];
            BigDecimal riRecordPk = (BigDecimal) queryResult[19];
            BigDecimal riLotQty = (BigDecimal) queryResult[23];
            RiRecord riRecord = riRecordDAO.getRiRecordByPk(riRecordPk.longValue());
            SrReceiver srReceiver = srReceiverDAO.getSrReceiverByPk(srReceiverPk.longValue());
            if (!Objects.equals("W", inspStatus) && ("ACCEPTED".equals(stgReceiver.getInspectionStatusCode()) || "REJECTED".equals(stgReceiver.getInspectionStatusCode()))) {
                if (riRecord != null && !"W".equals(riRecord.getInspStatus())) {
                    StringBuilder sb = new StringBuilder(1024);
                    sb.append(" select PO_DISTRIBUTION_ID, SHIPMENT_LINE_ID ");
                    sb.append(" from TIPQA_RECEIVER_DIST_V ");
                    sb.append(" where HOST_ORDER_NUMBER = :hostOrderNumber ");
                    NativeQuery query1 = sessionOra.createNativeQuery(sb.toString());
                    query1.setParameter("hostOrderNumber", hostOrderNumber);
                    List<Object[]> resultList = query1.list();

                    for (Object[] result : resultList) {
                        Number poDistID = (Number)result[0];
                        long poDistributionId = (poDistID != null ? poDistID.longValue() : 0L);
                        Number shipLineID = (Number)result[1];
                        long shipmentlineId = (shipLineID != null ? shipLineID.longValue() : 0L);
                        BigDecimal quantity = getQuantity(sessionOra, poDistributionId, stgReceiver.getHostOrderNumber(), shipmentlineId);
                        RiPoDistributions riPoDistributions = riPoDistributionsDAO.getRiPoDistributionsByPoDistIdAndHostOrderNum(srReceiver.getReceiverNum(), srReceiver.getHostOrderNumber(),
                                srReceiver.getBusinessUnit(), poDistributionId);
                        if (riPoDistributions != null) {
                            riPoDistributions.setQtyCorrected((
                                    (riPoDistributions.getQtyCorrected() != null) ? riPoDistributions.getQtyCorrected().add(quantity) : quantity));
                            BigDecimal newOpenQty = riPoDistributions.getQtyOpen().add(quantity.abs());
                            riPoDistributions.setQtyOpen(newOpenQty);
                            riPoDistributionsDAO.savePoDistribution(riPoDistributions);

                            //update open Qty in remaining riPoDistribution records with same distribution ID(For ASN Type Receiver we need to update all records with same distribution ID)
                            List<RiPoDistributions> riPoDistributionsbyPoDistIdList = riPoDistributionsDAO.getRiPodistributionsByPoDistIdList(
                                    riPoDistributions.getBusinessUnit(), riPoDistributions.getPoDistributionId());
                            if (riPoDistributionsbyPoDistIdList != null && riPoDistributionsbyPoDistIdList.size() > 0) {
                                for (RiPoDistributions riPoDistRecord : riPoDistributionsbyPoDistIdList) {
                                    if (riPoDistRecord.getRiPoDistributionsPk() != riPoDistributions.getRiPoDistributionsPk()) {
                                        riPoDistRecord.setQtyOpen(riPoDistributions.getQtyOpen());
                                        riPoDistributionsDAO.savePoDistribution(riPoDistRecord);
                                    }
                                }
                            }
                        }
                    }
                }
                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                        "Correction sent for HOST_ORDER_NUMBER: " + stgReceiver.getHostOrderNumber() + ", " +
                                "PARENT_TRANSACTION_ID: " + stgReceiver.getParentTransactionId(),
                        logs);
                return;
            } else if (riRecord != null && "W".equals(riRecord.getInspStatus())) {
//                SrReceiver srReceiver = srReceiverDAO.getSrReceiverByPk(srReceiverPk.longValue());
                BigDecimal lotToAdd = stgReceiver.getLotQty();
                srReceiver.setLotQty(lotQty == null ? null : lotQty.add(lotToAdd));
                if (BigDecimal.ZERO.compareTo(srReceiver.getLotQty()) == 0) {
                    srReceiver.setRStatus("I");
                } else {
                    srReceiver.setRStatus(rStatus);
                }
                Boolean saveResult = true;
                try {
                    stgReceiverDAO.updateOrSaveObject(srReceiver);
                } catch (Exception e) {
                    saveResult = false;
                    logger.error(e);
                }
                if (saveResult) {

                    lotToAdd = stgReceiver.getLotQty();
                    if (lotToAdd == null) {
                        lotToAdd = BigDecimal.ZERO;
                    }
                    riRecord.setLotQty(riLotQty == null ? null : riLotQty.add(lotToAdd));
                    riRecord.setQtyOpen(riRecord.getLotQty());
                    receivingDAO.saveRiRecord(riRecord);
                }
                tx.commit();
            }
        } catch (Exception e) {
            logger.error(e);
            if (tx != null) {
                tx.rollback();
            }
            throw e;
        } finally {
            session.close();
        }
    }


    private void processTransactionTypeTransfer(AgentInfoDTO agentInfo, StgReceiver stgReceiver, String businessUnit,
                                                long logId, List<AgentLogDTO> logs) throws Exception {
        Session session = sessionFactory.openSession();
        Transaction tx = session.beginTransaction();
        try {
            List<RiRecord> riRecords = riRecordDAO.getListByHostOrderNumber(stgReceiver.getParentTransactionId(),
                    businessUnit, stgReceiver.getHostOrganization());
            Map<String, RiRecord> riRecordsByReceiverNum = riRecords.stream().collect(toMap(RiRecord::getReceiverNum, Function.identity()));

            List<SrReceiver> srReceivers = srReceiverDAO.getSrReceiverByHostOrderNumber(
                    stgReceiver.getParentTransactionId(), businessUnit);
            if (srReceivers.isEmpty()) {
                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                        "TRANSFER request sent for HOST_ORDER_NUMBER: " + stgReceiver.getHostOrderNumber() + ", " +
 "PARENT_TRANSACTION_ID: " + stgReceiver.getParentTransactionId() + ", " + "no matching " +
                                "SR_RECEIVER found",
                        logs);
                return;
            }

            for (SrReceiver srReceiver : srReceivers) {
                if(riRecordsByReceiverNum.get(srReceiver.getReceiverNum()) == null || (riRecordsByReceiverNum.get(srReceiver.getReceiverNum()) != null && "W".equals(riRecordsByReceiverNum.get(srReceiver.getReceiverNum()).getInspStatus()))) {
                    if (!isNull(srReceiver.getLotQty()) && srReceiver.getLotQty().compareTo(stgReceiver.getLotQty()) != 0) {
                        agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                                "TRANSFER request sent for HOST_ORDER_NUMBER: " + stgReceiver.getHostOrderNumber() + ", " + "PARENT_TRANSACTION_ID: " + stgReceiver.getParentTransactionId() + ", " + "partial quantity transfers are unsupported functionality",
                                logs);
                    }
                    srReceiver.setHostOrderNumber(stgReceiver.getHostOrderNumber());
                    session.update(srReceiver);
                }
            }

            for (RiRecord riRecord : riRecords) {
                if(riRecordsByReceiverNum.get(riRecord.getReceiverNum()) == null || (riRecordsByReceiverNum.get(riRecord.getReceiverNum()) != null && "W".equals(riRecordsByReceiverNum.get(riRecord.getReceiverNum()).getInspStatus()))) {
                    riRecord.setHostOrderNumber(stgReceiver.getHostOrderNumber());
                    session.update(riRecord);
                }
            }

            List<GHostTrans> gHostTransList = stgReceiverDAO.getGHostTransList(stgReceiver.getParentTransactionId(),
                    businessUnit, stgReceiver.getHostOrganization(), "RI");
            for (GHostTrans gHostTrans : gHostTransList) {
                if(riRecordsByReceiverNum.get(gHostTrans.getQaOrderNumber()) == null || (riRecordsByReceiverNum.get(gHostTrans.getQaOrderNumber()) != null && "W".equals(riRecordsByReceiverNum.get(gHostTrans.getQaOrderNumber()).getInspStatus()))) {
                    gHostTrans.setHostOrderNumber(stgReceiver.getHostOrderNumber());
                    session.update(gHostTrans);
                }
            }
            gHostTransList = stgReceiverDAO.getGHostTransList(stgReceiver.getParentTransactionId(), businessUnit,
                    stgReceiver.getHostOrganization(), "LRI");

            for (GHostTrans gHostTrans : gHostTransList) {
                if(riRecordsByReceiverNum.get(gHostTrans.getQaOrderNumber()) == null || (riRecordsByReceiverNum.get(gHostTrans.getQaOrderNumber()) != null && "W".equals(riRecordsByReceiverNum.get(gHostTrans.getQaOrderNumber()).getInspStatus()))) {
                    gHostTrans.setHostOrderNumber(stgReceiver.getHostOrderNumber());
                    session.delete(gHostTrans);
                }
            }

            List<GHostTransDisp> gHostTransDispList = stgReceiverDAO.getGHostTransDispList(
                    stgReceiver.getParentTransactionId(), businessUnit);
            if(gHostTransDispList != null && !gHostTransDispList.isEmpty()) {
                for (GHostTransDisp gHostTransDisp : gHostTransDispList) {
                    if(riRecordsByReceiverNum.get(gHostTransDisp.getQaOrderNumber()) == null || (riRecordsByReceiverNum.get(gHostTransDisp.getQaOrderNumber()) != null && "W".equals(riRecordsByReceiverNum.get(gHostTransDisp.getQaOrderNumber()).getInspStatus()))) {
                        gHostTransDisp.setHostOrderNumber(stgReceiver.getHostOrderNumber());
                        session.update(gHostTransDisp);
                    }
                }
            }

            List<GHostTransDeliver> gHostTransDeliverList = stgReceiverDAO.getHostTransDeliverList(
                    stgReceiver.getParentTransactionId(), businessUnit);
            if(gHostTransDeliverList != null && !gHostTransDeliverList.isEmpty()) {
                for (GHostTransDeliver gHostTransDeliver : gHostTransDeliverList) {
                    session.delete(gHostTransDeliver);
                }
            }
            tx.commit();

        } catch (Exception e) {
            logger.error(e);
            if (tx != null) {
                tx.rollback();
            }
            throw e;
        } finally {
            session.close();
        }
    }


    private void processTransactionTypeReturnToReceiving(StgReceiver stgReceiver, AgentInfoDTO agentInfo,
                                                         long logId, List<AgentLogDTO> logs) throws Exception {

        SessionFactory sessionFactoryORA = HostConnectionUtils.getHostConnectionFactory(agentInfo);
        Session sessionOra = sessionFactoryORA.openSession();
        Session session = sessionFactory.openSession();

        String hostOrderNumber = interfaceTipQaToOracleDAO.getOriginalHostOrderNumber(sessionOra, stgReceiver.getHostOrderNumber());

        //get the receiver number and host order number from SR_RECEIVER
        StringBuilder sql = new StringBuilder(1024);
        sql.append("select SR.RECEIVER_NUM, SR.HOST_ORDER_NUMBER ");
        sql.append("from SR_RECEIVER SR, RI_RECORD RI ");
        sql.append("where SR.HOST_ORDER_NUMBER = :parentTransactionId ");
        sql.append("and SR.BUSINESS_UNIT = :businessUnit ");
        sql.append("and RI.RECEIVER_NUM = SR.RECEIVER_NUM and RI.BUSINESS_UNIT = SR.BUSINESS_UNIT ");
        sql.append("and RI.HOST_ORGANIZATION = :hostOrganization ");

        NativeQuery srQuery = session.createNativeQuery(sql.toString());
        srQuery.setParameter("parentTransactionId", hostOrderNumber);
        srQuery.setParameter("businessUnit", agentInfo.getBusinessUnit());
        srQuery.setParameter("hostOrganization", stgReceiver.getHostOrganization());
        List<Object[]> records = srQuery.list();

        String logTrace = "HOST_ORDER_NUMBER: "+ hostOrderNumber +"; BUSINESS_UNIT: "+ agentInfo.getBusinessUnit() +
                            "Original HOST_ORDER_NUMBER: "+ stgReceiver.getParentTransactionId();

        if(records.isEmpty()) {
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                    "RETURN sent for "+ logTrace +" no matching SR_RECEIVER found, could not adjust Quantity Returned.",
                    logs);
            return;
        }

        Object[] srQueryResult = records.get(0);
        String srReceiverNumber = (String) srQueryResult[0];
        String srHostOrderNumber = (String) srQueryResult[1];

        //Query the TIPQA_RECEIVER_DIST_V to get the list of records that need to be processed
        StringBuilder receiverDistSql = new StringBuilder(1024);
        receiverDistSql.append("select PO_DISTRIBUTION_ID, SHIPMENT_LINE_ID ");
        receiverDistSql.append("from TIPQA_RECEIVER_DIST_V ");
        receiverDistSql.append("where HOST_ORDER_NUMBER = :hostOrderNumber ");
        NativeQuery receiverDistQuery = sessionOra.createNativeQuery(receiverDistSql.toString());
        receiverDistQuery.setParameter("hostOrderNumber", stgReceiver.getHostOrderNumber());

        List<Object[]> receiverDistRecords = receiverDistQuery.list();

        for (Object[] receiverDistRecord : receiverDistRecords) {
            //get the lot quantity related to this distribution
            StringBuilder lotQtySql = new StringBuilder(1024);
            lotQtySql.append("select QUANTITY ");
            lotQtySql.append("from APPS.RCV_TRANSACTIONS ");
            lotQtySql.append("where PO_DISTRIBUTION_ID = :poDistributionId ");
            lotQtySql.append("and TRANSACTION_ID = :transactionId ");
            lotQtySql.append("and SHIPMENT_LINE_ID = :shipmentLineId ");
            lotQtySql.append("and DESTINATION_TYPE_CODE = :destinationTypeCode ");
            lotQtySql.append(" and TRANSACTION_TYPE = :transactionType ");
            NativeQuery lotQtyQuery = sessionOra.createNativeQuery(lotQtySql.toString());
            lotQtyQuery.setParameter("poDistributionId", receiverDistRecord[0]);
            lotQtyQuery.setParameter("transactionId", stgReceiver.getHostOrderNumber());
            lotQtyQuery.setParameter("shipmentLineId", receiverDistRecord[1]);
            lotQtyQuery.setParameter("destinationTypeCode", "INVENTORY");
            lotQtyQuery.setParameter("transactionType", "RETURN TO RECEIVING");

            List<Object> lotQtyRecords = lotQtyQuery.list();
            Number lotQtyRecord = (lotQtyRecords.size() != 0) ? ((Number)lotQtyRecords.get(0)) : BigDecimal.ZERO;

            Number poDistID = (Number)receiverDistRecord[0];
            long poDistributionId = poDistID != null ? poDistID.longValue() : 0L;

            RiPoDistributions riPoDistribution = riPoDistributionsDAO.getRiPoDistributionsByPoDistIdAndHostOrderNum(srReceiverNumber,srHostOrderNumber,
                    agentInfo.getBusinessUnit(), poDistributionId);

            if(riPoDistribution == null) {
                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                        "RETURN sent for "+ logTrace +" no matching RI_PO_DISTRIBUTIONS found, could not adjust Quantity Returned.",
                        logs);
                return;
            } else {
                if(lotQtyRecord != null && lotQtyRecord.intValue() != 0) {
                    BigDecimal lotQty = (BigDecimal) lotQtyRecord;
                    BigDecimal qtyReturned = riPoDistribution.getQtyReturned();
                    BigDecimal newValue = qtyReturned == null ? lotQty : qtyReturned.add(lotQty);
                    BigDecimal newOpenQty = riPoDistribution.getQtyOpen().add(lotQty);
                    riPoDistribution.setQtyOpen(newOpenQty);
                    riPoDistribution.setQtyReturned(newValue);
                }
                try {
                    riPoDistributionsDAO.savePoDistribution(riPoDistribution);
                    agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                            "RETURN sent for "+ logTrace +"  adjusted QTY_RETURNED by "+ lotQtyRecord,
                            logs);

                    //update open Qty in remaining riPoDistribution records with same distribution ID (TCS-750)
                    List<RiPoDistributions> riPoDistributionsbyPoDistIdList = riPoDistributionsDAO.getRiPodistributionsByPoDistIdList(
                            riPoDistribution.getBusinessUnit(), riPoDistribution.getPoDistributionId());
                    if (riPoDistributionsbyPoDistIdList != null && riPoDistributionsbyPoDistIdList.size() > 0) {
                        for (RiPoDistributions riPoDistRecord : riPoDistributionsbyPoDistIdList) {
                            if (riPoDistRecord.getRiPoDistributionsPk() != riPoDistribution.getRiPoDistributionsPk()) {
                                riPoDistRecord.setQtyOpen(riPoDistribution.getQtyOpen());
                                riPoDistributionsDAO.savePoDistribution(riPoDistRecord);
                            }
                        }
                    }
                } catch (Exception e) {
                    agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.WARNING,
                            "RETURN adjustment failed for "+ logTrace +" QTY_RETURNED by "+ lotQtyRecord,
                            logs);
                    throw e;
                }
            }
        }
    }

    private Boolean processTransactionTypeReceive(StgReceiver stgReceiver, List<RiRecord> receiversToautomate,
                                                  String uniqueIdentifier, InterfaceAgentLogDTO interfaceAgentLogDTO, Map<String, Integer> receiverDatesCountMap) throws Exception {
        Boolean response = false;
        Boolean newRecord = false;
        boolean isCombined = false;
        boolean prefixReceiver = false;
        boolean previouslyCombined = false;
        boolean isFromOracle = false;
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        String businessUnit = agentInfo.getBusinessUnit();
        long logId = interfaceAgentLogDTO.getLogId();
        List<AgentLogDTO> logs = interfaceAgentLogDTO.getLogs();
        GBusinessUnit gBusinessUnit = businessUnitDAO.getGBusinessUnit(businessUnit);
        List<String> businessUnits = new ArrayList<>();
        businessUnits.add(businessUnit);
        businessUnits.add(gBusinessUnit.getParentBu());
        if(!shouldProcessReceiverRecord(stgReceiver, agentInfo, logId, logs, receiverDatesCountMap)) {
            return false;
        }
        List<GItemMaster> itemMasterList = stgItemMasterDAO.getItemMasterListFromAllCBUByPn(businessUnits,
                stgReceiver.getPartNumber());
        Map<String, String> defaultReceiverValues = getDefaultReceiverFields(businessUnit, itemMasterList.isEmpty() ? null : itemMasterList.get(0));
        if ("ORACLE".equals(agentInfo.getMrpType())) {
            isFromOracle = true;
            OracleToQAOptions agentOptions = agentInfo.getInterfaceOptions().oracleToQAOptions;
            isCombined = !isNull(agentOptions.CombineReceivers) && agentOptions.CombineReceivers;
            if (agentOptions.prefixReceiver != null && agentOptions.prefixReceiver) {
                prefixReceiver = true;
            }
        }
        isCombined = isCombined && !"I".equals(stgReceiver.getInspOrigin()) && "T".equals(
                stgReceiver.getInspRequired());

        RiRecord riRecord = null;
        if (isCombined) {
            //  get the ri record with which current stg receiver can be combined
            riRecord = stgReceiverDAO.getCombineRecord(stgReceiver, prefixReceiver, defaultReceiverValues);
        }

        if (riRecord == null) {
            isCombined = false;
            //receiver can not be combined. so get existing ri record if exist
            riRecord = riRecordDAO.getRiRecordByReceiverNum(stgReceiver.getReceiverNum(), businessUnit,
                    stgReceiver.getHostOrderNumber());
        } else if (riRecord.getReceiverNum().equals(stgReceiver.getReceiverNum())) {
            isCombined = false;
        }

        if(isFromOracle) {
            previouslyCombined = riRecordDAO.receiverPreviouslyCombined(stgReceiver.getReceiverNum(), businessUnit,
                    stgReceiver.getHostOrderNumber());
        }

        if((riRecord == null && !previouslyCombined) || (riRecord != null && "W".equals(riRecord.getInspStatus()) && !previouslyCombined )) {

            if (isNull(riRecord)) {
                riRecord = new RiRecord();
                riRecord.setRStatus("A");
                riRecord.setBusinessUnit(businessUnit);
                newRecord = true;
            } else if ("D".equals(stgReceiver.getTransType())) {
                riRecord.setRStatus("I");
                receivingDAO.saveRiRecord(riRecord);
            } else if (stgReceiver.getLotQty() != null && stgReceiver.getLotQty().compareTo(BigDecimal.ZERO) == 0) {
                riRecord.setRStatus("I");
                riRecord.setLotQty(BigDecimal.ZERO);
                receivingDAO.saveRiRecord(riRecord);
            }

            if ("A".equals(riRecord.getRStatus())) {
                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                        "The Receipt is " + (isCombined ? "combined" : "not combined") + " with" + " INSP_REQUIRED : " + stgReceiver.getInspRequired() + " PO_NUMBER : " + stgReceiver.getPoNumber() + " LINE_NUMBER : " + stgReceiver.getLineNumber() + " HOST_ORGANIZATION : " + stgReceiver.getHostOrganization() + " LOCATION : " + stgReceiver.getLocation() + " PART_NUMBER : " + stgReceiver.getPartNumber() + " PART_REVISION : " + stgReceiver.getPartRevision(),
                        logs);
                BigDecimal totalLot = riRecord.getLotQty();
                String[] propertiesToSkip = {"hostOrderNumber", "lotQty", "qtyOpen", "partNumber", "factoryCode",
                        "commRefNum", "partBuyer", "unitOfMeasure"};
                String currentReceiverNum = null;
                if (!newRecord) {
                    currentReceiverNum = riRecord.getReceiverNum();
                }

                applyOverwriteSettings(logId, agentInfo, stgReceiver, riRecord, newRecord, new HashMap<>(),
                        propertiesToSkip);

                SrReceiver srReceiver = null;
                srReceiver = srReceiverDAO.getSrReciverRecordbyHostOrderNumber(stgReceiver.getReceiverNum(),
                        stgReceiver.getHostOrderNumber(), businessUnits);

                if (newRecord) {
                    riRecord.setFromHost("T");
                    riRecord.setInspStatus("W");
                    riRecord.setStepOrder(BigDecimal.ONE.longValue());
                    riRecord.setDateCreated(dateUtils.getDateTime());
                    riRecord.setRevision(1);
                    if(isCombined && srReceiver != null) {
                        riRecord.setLotQty(stgReceiver.getLotQty().subtract(srReceiver.getLotQty()));
                    } else {
                        riRecord.setLotQty(stgReceiver.getLotQty());
                    }
                    riRecord.setQtyOpen(stgReceiver.getLotQty());
                    riRecord.setSerializedDateCd("F");
                    riRecord.setReinspect("F");
                    riRecord.setUsedInZ14Samp("F");
                    riRecord.setUsedInAutoSamp("F");
                    riRecord.setAutoReceiver("F");
                    riRecord.setIsKeyDataModified("F");
                    riRecord.setHasInspectorAttach("F");
                    riRecord.setIsLotSerial("F");
                    riRecord.setPurchDetailViewed("F");
                    riRecord.setPurchAttachmentGrp(0);
                    riRecord.setIsLotControlled("F");
                    riRecord.setIsSerialized("F");
                    riRecord.setUsedIn1916Samp("F");
                    riRecord.setSupplier(stgReceiver.getSupplier());
                    riRecord.setSiteCode(stgReceiver.getSiteCode());
                    riRecord.setManufacturer(stgReceiver.getManufacturer());
                    riRecord.setPartNumber(stgReceiver.getPartNumber());
                    riRecord.setPartRevision(stgReceiver.getPartRevision());

                } else {
                    BigDecimal lotQty = stgReceiver.getLotQty();
                    if (isCombined && lotQty != null && (!riRecord.getHostOrderNumber().equals(stgReceiver.getHostOrderNumber()))) {
                        totalLot = totalLot.add(lotQty);
                    } else if (!isCombined) {
                        totalLot = lotQty;
                    }
                    if(isCombined && srReceiver != null) {
                        riRecord.setLotQty(totalLot.subtract(srReceiver.getLotQty()));
                    } else {
                        riRecord.setLotQty(totalLot);
                    }
//                    riRecord.setLotQty(totalLot);
                    BigDecimal qtyOpen = isNull(totalLot) ? null : totalLot.subtract(
                            isNull(riRecord.getQtyAccepted()) ? BigDecimal.ZERO : riRecord.getQtyAccepted()).subtract(
                            isNull(riRecord.getQtyRejected()) ? BigDecimal.ZERO : riRecord.getQtyRejected()).subtract(
                            isNull(riRecord.getQtyScrap()) ? BigDecimal.ZERO : riRecord.getQtyScrap()).subtract(
                            isNull(riRecord.getQtyMrb()) ? BigDecimal.ZERO : riRecord.getQtyMrb()).subtract(
                            isNull(riRecord.getQtyDestroyed()) ? BigDecimal.ZERO : riRecord.getQtyDestroyed());

                if (qtyOpen == null || (BigDecimal.ZERO.compareTo(qtyOpen) > 0)) {
                        qtyOpen = BigDecimal.ZERO;
                    }

                    riRecord.setQtyOpen(qtyOpen);
//                riRecord.setRevision(riRecord.getRevision()+1);  // revision is  setting in save method
                }

                if ("D".equals(stgReceiver.getTransType())) {
                    riRecord.setRStatus("I");
                }

                if (isCombined) {
                    riRecord.setHostOrderNumber("MULTIPLE");

                    if (currentReceiverNum != null && riRecord.getReceiverNum() != null) {
                        String[] currentRecevierNumArr = currentReceiverNum.split("-");
                        String[] riRecordReceiverNumArr = riRecord.getReceiverNum().split("-");
                        int currentReceiverNumLast = Integer.parseInt(currentRecevierNumArr[(currentRecevierNumArr.length - 1)]);
                        int riRecordReceiverNumLast = Integer.parseInt(riRecordReceiverNumArr[(riRecordReceiverNumArr.length - 1)]);
                        if (currentReceiverNumLast  > riRecordReceiverNumLast) {
                            riRecord.setReceiverNum(currentReceiverNum);
                        }
                    }
                } else {
                    riRecord.setHostOrderNumber(stgReceiver.getHostOrderNumber());
                }
                int itemMasterListSize = itemMasterList.size();
                if (isNull(stgReceiver.getPartNumber()) && itemMasterListSize > 0) {
                    riRecord.setPartNumber(itemMasterList.get(0).getPartNumber());
                } else {
                    riRecord.setPartNumber(stgReceiver.getPartNumber());
                }
                if (isNull(stgReceiver.getFactoryCode()) && itemMasterListSize > 0) {
                    riRecord.setFactoryCode(itemMasterList.get(0).getFactoryCode());
                } else {
                    riRecord.setFactoryCode(stgReceiver.getFactoryCode());
                }
                if (isNull(stgReceiver.getCommRefNum()) && itemMasterListSize > 0) {
                    riRecord.setCommRefNum(itemMasterList.get(0).getCommRefNum());
                } else {
                    riRecord.setCommRefNum(stgReceiver.getCommRefNum());
                }

                if (isNull(stgReceiver.getPartBuyer()) && itemMasterListSize > 0) {
                    riRecord.setPartBuyer(itemMasterList.get(0).getPartBuyer());
                } else {
                    riRecord.setPartBuyer(stgReceiver.getPartBuyer());
                }

                if (isNull(stgReceiver.getUnitOfMeasure()) && itemMasterListSize > 0) {
                    riRecord.setUnitOfMeasure(itemMasterList.get(0).getUnitOfMeasure());
                } else {
                    riRecord.setUnitOfMeasure(stgReceiver.getUnitOfMeasure());
                }
                if (itemMasterListSize > 0) {
                    riRecord.setDrawingNumber(itemMasterList.get(0).getDrawingNumber());
                    riRecord.setPartFamily(itemMasterList.get(0).getPartFamily());
                    riRecord.setPartCriticalityCode(itemMasterList.get(0).getPartCriticalityCode());
                }
                if (!isNull(stgReceiver.getCommRefNum())) {
                    GCommCode gCommCode = stgCommCodeDAO.getCommodityCode(businessUnits, stgReceiver.getCommRefNum());
                    if (gCommCode.getGCommCodePk() == 0) {
                        gCommCode.setBusinessUnit(businessUnit);
                        gCommCode.setRevisedBy(EnumTypes.LOG_MESSAGE.SYSTEM.getValue());
                        gCommCode.setDateRevised(dateUtils.getCurrentUTCDate());
                        gCommCode.setHostMrpType(agentInfo.getMrpType());
                        gCommCode.setHostOrganization(stgReceiver.getHostOrganization());
                        gCommCode.setHostLastImportDate(stgReceiver.getHostLastImportDate());
                        gCommCodeDAO.updateSaveCommodityCode(gCommCode, true);
                    }
                }

                if (!StringUtils.isBlank(stgReceiver.getWarehouse())) {
                    List<GWarehouse> warehouseList = warehouseDAO.getWarehouse(stgReceiver.getWarehouse(), businessUnits);
                    if (warehouseList.isEmpty()) {
                        addWarehouse(stgReceiver.getBusinessUnit(), stgReceiver.getWarehouse(), stgReceiver.getLocation(),
                                gBusinessUnit);
                    }
                } else {
                    agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.WARNING,
                            "InterfaceToTipQaDAO.processTransactionTypeReceive Warning: Warehouse does not exists for " +
                                    "receiver num :" + stgReceiver.getReceiverNum(),
                            logs);
                }

                if ("F".equals(stgReceiver.getInspRequired())) {
                    BigDecimal qtyAccepted = isNull(riRecord.getLotQty()) ? null : riRecord.getLotQty().subtract(
                            isNull(riRecord.getQtyRejected()) ? BigDecimal.ZERO : riRecord.getQtyRejected()).subtract(
                            isNull(riRecord.getQtyDestroyed()) ? BigDecimal.ZERO : riRecord.getQtyDestroyed()).subtract(
                            isNull(riRecord.getQtyMrb()) ? BigDecimal.ZERO : riRecord.getQtyMrb()).subtract(
                            isNull(riRecord.getQtyScrap()) ? BigDecimal.ZERO : riRecord.getQtyScrap());
                    riRecord.setQtyAccepted(qtyAccepted);
                    riRecord.setQtyOpen(BigDecimal.ZERO);
                    riRecord.setInspStatus("C");
                    riRecord.setInspBy(EnumTypes.LOG_MESSAGE.SYSTEM.getValue());
                    riRecord.setDateInsp(dateUtils.getDateTime());
                    if (isNull(riRecord.getDateCompleted())) {
                        riRecord.setDateCompleted(dateUtils.getDateTime());
                    }
                }
                riRecord.setInspOrigin(isNullorEmpty(stgReceiver.getInspOrigin()) ? "R" : stgReceiver.getInspOrigin());
                riRecord.setInspRequired(stgReceiver.getInspRequired());
                riRecord.setWdsProject(stgReceiver.getProject());
                if (newRecord && riRecord.getInspPriority() == null) {
                    populateReceiverPriority(riRecord, businessUnits);
                }

                srReceiver = null;
                Boolean isNewSrReceiberRecord = false;
                if (!isCombined) {
                    srReceiver = srReceiverDAO.getSrReciverRecord(stgReceiver.getReceiverNum(),
                            stgReceiver.getShipmentNum(), businessUnits);
                }

                if (srReceiver == null) {
                    srReceiver = new SrReceiver();
                    srReceiver.setRStatus("A");
                    srReceiver.setSrReceiverId(0);
                    srReceiver.setBusinessUnit(businessUnit);
                    isNewSrReceiberRecord = true;
                }

                RiPoLineShipment riPoLineShipment = riPoLineShipmentDAO.getPoLineShipment(businessUnit,
                        stgReceiver.getPoNumber(), stgReceiver.getLineNumber(), stgReceiver.getShipmentNum(),
                        stgReceiver.getReleaseNum());

                if (!isNull(riPoLineShipment)) {
                    srReceiver.setScheduleDate(riPoLineShipment.getScheduleDate());
                    srReceiver.setDateOrgPromised(riPoLineShipment.getDateOrgPromised());
                    if (riRecord.getDueDate() == null) {
                        riRecord.setDueDate(riPoLineShipment.getDateMrpNeeded());
                    }
                }
                if (newRecord || isCombined) {
                    updateRiRecordDefaults(riRecord, defaultReceiverValues);
                }
                srReceiver.setHostOrderNumber(stgReceiver.getHostOrderNumber());
                srReceiver.setShipmentNum(stgReceiver.getShipmentNum());
                srReceiver.setLotQty(stgReceiver.getLotQty());
                srReceiver.setQtyOpen(riRecord.getQtyOpen());
                srReceiver.setCommRefNum(riRecord.getCommRefNum());
                srReceiver.setCombined(isCombined ? "T" : "F");
                srReceiver.setReceiverNum(riRecord.getReceiverNum());


                String receiptNumParam = stgReceiver.getReceiptNum();
                if (prefixReceiver) {
                    receiptNumParam = stgReceiver.getHostOrganization() + "-" + receiptNumParam;
                }

                if(isCombined) {
                    receivingDAO.updateReceiverRelatedTablesForCombinedReceiver("RI_TRANSACT", receiptNumParam, riRecord.getReceiverNum(),
                            businessUnit, riRecord.getPoNumber(), riRecord.getLineNumber());

                }

                boolean alreadyProcessedHostOrderNumber = isCombined && shouldSkipSrReceiver(stgReceiver.getHostOrderNumber(), receiptNumParam, businessUnits);
                if (!EnumTypes.MRP_TYPE.TIPQA.getValue().equals(agentInfo.getMrpType()) && !alreadyProcessedHostOrderNumber) {
                    srReceiverDAO.updateSaveSrReceiver(srReceiver, isNewSrReceiberRecord);
                    if (isCombined) {
                        receivingDAO.updateReceiverRelatedTablesForCombinedReceiver("SR_RECEIVER", receiptNumParam, riRecord.getReceiverNum(),
                                businessUnit,riRecord.getPoNumber(), riRecord.getLineNumber());
                        receivingDAO.updateReceiverRelatedTablesForCombinedReceiver("RI_PO_DISTRIBUTIONS", receiptNumParam, riRecord.getReceiverNum(),
                                businessUnit, riRecord.getPoNumber(), riRecord.getLineNumber());
                    }
                }

                try {
                    receivingDAO.saveRiRecord(riRecord);
                    populateReceiverCustomData(stgReceiver, riRecord, newRecord, agentInfo);
                } catch (Exception e) {
                    logger.error(e);
                    String stackTrace = AgentUtil.getStackTraceMessage(e);
                    agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                            "InterfaceToTipQaDAO.processTransactionTypeReceive Exception: " + e.getMessage(), logs,
                            stackTrace);
                    logExceptionForAgent(e,"InterfaceToTipQaDataService.processTransactionTypeReceive", uniqueIdentifier, interfaceAgentLogDTO);
                    throw e;
                }

                response = true;
            }
            receiversToautomate.add(riRecord);

        } else {
            if (previouslyCombined) {
                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.WARNING,
                        "Receipt sent for HOST_ORDER_NUMBER: " + stgReceiver.getHostOrderNumber() + ", " +
                                "PARENT_TRANSACTION_ID: " + stgReceiver.getParentTransactionId() +
                                ", Receiver Num: " + stgReceiver.getReceiverNum() +
                                ". Unable to process because it has already been processed with another Combined Receiver.",
                        logs);
            } else {
                String infoMsg = "Receipt sent for HOST_ORDER_NUMBER: " + stgReceiver.getHostOrderNumber() + ", " +
                        "PARENT_TRANSACTION_ID: " + stgReceiver.getParentTransactionId() +
                        ", Receiver Num: " + stgReceiver.getReceiverNum() +
                        ". Unable to process since the receiving inspection has already been started.";
                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, infoMsg, logs);
                interfaceAgentNotificationService.handleAgentNotifications(infoMsg, uniqueIdentifier, interfaceAgentLogDTO.getAgentNotifications(), true);
            }
            response = false;
        }
        return response;
    }

    private Map<String, String> getDefaultReceiverFields(String businessUnit, GItemMaster itemMaster) {
        Map<String, String> defaultReceiverData =  new HashMap<>();
        RiSetup riSetup = riSetupDAO.getSiConfig(businessUnit);
        String dfltKeyValue = riSetup.getDfltKeyRelVal();
        if(!isNullorEmpty(dfltKeyValue)) {
            defaultReceiverData.put("dfltKeyValue", dfltKeyValue);
        }
        if(itemMaster != null) {
            defaultReceiverData.put("partGroup", itemMaster.getPartGroup());
        }

        if("T".equals(riSetup.getIgnorePartRev())) {
            defaultReceiverData.put("partRev", riSetup.getSubstPartRev() != null ? riSetup.getSubstPartRev() :"N/A");
        }
        return defaultReceiverData;
    }

    private void updateRiRecordDefaults(RiRecord riRecord, Map<String, String> defaultReceiverValues) {
        String dfltKeyValue = defaultReceiverValues.get("dfltKeyValue");
        if(!isNullorEmpty(dfltKeyValue)) {
            if (isNullorEmpty(riRecord.getSupplier())) {
                riRecord.setSupplier(dfltKeyValue);
            }

            if (isNullorEmpty(riRecord.getManufacturer())) {
                riRecord.setManufacturer(dfltKeyValue);
            }

            if (isNullorEmpty(riRecord.getPartNumber())) {
                riRecord.setPartNumber(dfltKeyValue);
            }

            if (isNullorEmpty(riRecord.getPartFamily())) {
                riRecord.setPartFamily(dfltKeyValue);
            }
        }

        if(isNullorEmpty(riRecord.getPartGroup())) {
            riRecord.setPartGroup(defaultReceiverValues.get("partGroup"));
        }

        if(isNullorEmpty(riRecord.getPartRevision())) {
            riRecord.setPartRevision(defaultReceiverValues.get("partRev"));
        }
    }
    private void populateReceiverPriority(RiRecord riRecord, List<String> businessUnits) throws Exception {
        List<RiPriority> priorityList = receivingDAO.getRiPriorityList(riRecord.getPoNumber(), riRecord.getLineNumber(),
                riRecord.getWdsProject(), riRecord.getPartNumber(), businessUnits);
        //list size can be max 3
        String priority = null;
        for(RiPriority riPriority : priorityList) {
            if(riPriority.getPoNumber() != null && riPriority.getLineNumber() != null) {
                priority = riPriority.getInspPriority();
                break;
            } else if(riPriority.getProject() != null) {
                priority = riPriority.getInspPriority();
            } else if(riPriority.getPartNumber() != null && priority == null) {
                priority = riPriority.getInspPriority();
            }
        }
        riRecord.setInspPriority(priority);
    }

    private boolean shouldSkipSrReceiver(String hostOrderNumber, String receiptNum,  List<String> businessUnits) {
        boolean shouldSkip = false;
        List<SrReceiver> srReceiverList = srReceiverDAO.getSrReceiverList(hostOrderNumber, businessUnits);
        for(SrReceiver srReceiver: srReceiverList) {
            if("T".equals(srReceiver.getCombined()) && !srReceiver.getReceiverNum().startsWith(receiptNum) ) {
                shouldSkip = true;
                break;
            }
        }
        return shouldSkip;
    }

    private void updateTraceableTransactions(StgReceiver receiver, InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {

        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        long logId = interfaceAgentLogDTO.getLogId();
        String businessUnit = agentInfo.getBusinessUnit();
        List<AgentLogDTO> logs = interfaceAgentLogDTO.getLogs();
        GBusinessUnit businessUnitObj = businessUnitDAO.getGBusinessUnit(businessUnit);
        RiSetup riSetup = riSetupDAO.getSiConfig(receiver.getBusinessUnit());
        List<String> businessUnits = new ArrayList<>();
        businessUnits.add(businessUnit);
        List<RiTransactDTO> oldList = receivingDAO.getOldRiTransactList(receiver.getReceiverNum(), businessUnits);
        List<StgSerialNum> stgSerialNums = stgSerialNumDAO.getSerialNumList(receiver.getReceiverNum(), businessUnit);
        String uniqueIdentifier = "";

        for (StgSerialNum stgSerialNum : stgSerialNums) {
            uniqueIdentifier = "Serial Number - Reciever Num: " + stgSerialNum.getReceiverNum() + ", Serial Number: " + stgSerialNum;

            RiSerial riSerial = stgSerialNumDAO.getRiSerial(stgSerialNum.getReceiverNum(),
                    stgSerialNum.getSerialNumber(), businessUnit);
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                    "Serial Number Record. Receiver Num: " + stgSerialNum.getReceiverNum(), logs);
            Boolean isNewRecord = false;
            if (isNull(riSerial)) {
                isNewRecord = true;
                riSerial = new RiSerial();
                riSerial.setRStatus("A");
            }
            if ("A".equals(riSerial.getRStatus())) {
                if (isNewRecord || !isNull(stgSerialNum.getReceiverNum())) {
                    riSerial.setReceiverNum(stgSerialNum.getReceiverNum());
                }
                if (isNewRecord || !isNull(stgSerialNum.getSerialNumber())) {
                    riSerial.setRiSerialSn(stgSerialNum.getSerialNumber());
                }
                if (isNewRecord || !isNull(receiver.getPartNumber())) {
                    riSerial.setPartNumber(receiver.getPartNumber());
                }
                if (isNewRecord) {
                    riSerial.setRiStatus("O");
                }
                riSerial.setBusinessUnit(businessUnit);
                Boolean saveResult = true;
                String errorMessage = null;
                try {
                    stgReceiverDAO.updateOrSaveObject(riSerial);
                } catch (Exception e) {
                    saveResult = false;
                    errorMessage = e.getMessage();
                    logger.error(e);
                }
                stgSerialNum.setrStatus(saveResult ? "C" : "E");
                ErrorHandler.handleError(ErrorHandler.getStat(saveResult), errorMessage, stgSerialNum);
                interfaceAgentNotificationService.handleAgentNotifications(stgSerialNum, uniqueIdentifier, interfaceAgentLogDTO.getAgentNotifications());
                stgSerialNumDAO.saveSerialNum(stgSerialNum, false, logId, agentInfo, logs);
            }
            isNewRecord = false;
            RiTransact riTransact = stgSerialNumDAO.getRiTranscat(stgSerialNum, receiver);
            if (isNull(riTransact)) {
                riTransact = new RiTransact();
                isNewRecord = true;
                riTransact.setRStatus("A");
            }
            String traceFromHost = null;
            if ("A".equals(riTransact.getRStatus())) {
                riTransact.setReceiverNum(stgSerialNum.getReceiverNum());

                if (isNewRecord || !isNull(stgSerialNum.getAction())) {
                    riTransact.setAction(stgSerialNum.getAction());
                }
                if (isNewRecord || !isNull(stgSerialNum.getQuantity())) {
                    riTransact.setQtySn(stgSerialNum.getQuantity());
                }
                if(isEligibleToAssignLotSerialToReceiver(agentInfo, businessUnitObj)) {
                    traceFromHost = populateRiTransactSerialAndCodeAndGetTraceFromHost(stgSerialNum, riTransact, isNewRecord);

                }
                if (isNewRecord || !isNull(receiver.getPartNumber())) {
                    riTransact.setPartNumber(receiver.getPartNumber());
                }

                if (!isNull(receiver.getDateRec()) && !isNull(receiver.getPartNumber())) {
                    GItemMaster gItemMaster = itemDAO.getGItemMaster(receiver.getPartNumber(), businessUnit);
                    if (!isNull(gItemMaster) && "T".equals(
                            gItemMaster.getTraceByShelfLife()) && gItemMaster.getShelfLife() != null &&
                            (gItemMaster.getShelfLife() > 0)) {
                        riTransact.setShelfLifeExpire(
                                DateUtils.addDay(
                                        receiver.getDateRec(),
                                        Math.toIntExact(gItemMaster.getShelfLife())));
                    }
                }
                riTransact.setBusinessUnit(businessUnit);

                riTransact.setUsedInReceipt("F");
                riTransact.setUidConfirmed("F");
                riTransact.setTraceCode(stgSerialNum.getTraceCode());
                riTransact.setHostSerialLotSubKey(stgSerialNum.getHostSerialLotSubKey());
                riTransact.setCustom1(stgSerialNum.getCustom1());
                riTransact.setCustom2(stgSerialNum.getCustom2());
                riTransact.setCustom3(stgSerialNum.getCustom3());
                riTransact.setHostOrderNumber(stgSerialNum.getHostOrderNumber());
                if(EnumTypes.MRP_TYPE.DELTEK.getValue().equals(agentInfo.getMrpType()) && isNull(riTransact.getShelfLifeExpire())) {
                    riTransact.setShelfLifeExpire(stgSerialNum.getShelfLifeExpire());
                }

                if("T".equals(riSetup.getAllowAutoGenTraceCode())) {
                    if ("L".equals(riSetup.getTraceCodeMethod())) {
                        long latestLongTraceCode = receivingInspectionService.getLatestLongTraceCode(receiver.getReceiverNum(), businessUnit, oldList);
                        if(isNullorEmpty(riTransact.getTraceCode()) && riTransact.getRiTransactSn() == 0) {
                            riTransact.setTraceCode(receivingInspectionService.generateLongTraceCode(receiver.getReceiverNum(), businessUnit, latestLongTraceCode));
                            latestLongTraceCode = (latestLongTraceCode + 1) % (10 * 10 * 10); // wrap around three decimal digits
                        }
                    } else {
                        Long latestShortTraceCode = receivingInspectionService.parseShortTraceCode(riSetup.getLastShortValueUsed());
                        if(isNull(latestShortTraceCode)) {
                            latestShortTraceCode = 0L;
                        }
                        if(isNullorEmpty(riTransact.getTraceCode()) && riTransact.getRiTransactSn() == 0) {
                            latestShortTraceCode = (latestShortTraceCode + 1) % (26 * 26 * 26 * 26 * 26); // wrap around five base-26 (A-Z) digits
                            riTransact.setTraceCode(receivingInspectionService.generateShortTraceCode(latestShortTraceCode));
                        }
                        riSetup.setLastShortValueUsed(receivingInspectionService.generateShortTraceCode(latestShortTraceCode));
                        riSetupDAO.saveOrUpdate(riSetup);
                    }
                }

                Boolean saveResult = true;
                String errorMessage = null;
                Session session = sessionFactory.openSession();
                Transaction tx = session.beginTransaction();
                try {
                    riTransactDAO.saveRiTransact(session, riTransact);
                    tx.commit();
                } catch (Exception e) {
                    if (tx != null) {
                        tx.rollback();
                    }
                    saveResult = false;
                    errorMessage = e.getMessage();
                } finally {
                    session.close();
                }
                if ("E".equals(stgSerialNum.getrStatus())) {
                    saveResult = false;
                }
                stgSerialNum.setrStatus(saveResult ? "C" : "E");
                ErrorHandler.handleError(ErrorHandler.getStat(saveResult), errorMessage, stgSerialNum);
                interfaceAgentNotificationService.handleAgentNotifications(stgSerialNum, uniqueIdentifier, interfaceAgentLogDTO.getAgentNotifications());
                stgSerialNumDAO.saveSerialNum(stgSerialNum, false, logId, agentInfo, logs);
            }

            RiRecord riRecord = riRecordDAO.getRiRecordByReceiver(stgSerialNum.getReceiverNum(), businessUnit);

            if(isEligibleToAssignLotSerialToReceiver(agentInfo, businessUnitObj)) {
                populateRiRecordLotSerialControlledFlag(stgSerialNum, riRecord);
                Set<String> traceFromHostSet = new HashSet<>();
                String existingTraceFromHost = riRecord.getTraceFromHost();
                if(!isNullorEmpty(existingTraceFromHost)) {
                    traceFromHostSet.addAll(
                            Arrays.asList(existingTraceFromHost.trim().split(","))
                    );
                }
                if(!isNullorEmpty(traceFromHost)) {
                    traceFromHostSet.addAll(
                            Arrays.asList(traceFromHost.trim().split(","))
                    );
                }
                if(!traceFromHostSet.isEmpty()) {
                    traceFromHost = String.join(",", new ArrayList<>(traceFromHostSet));
                    riRecord.setTraceFromHost(traceFromHost);
                }
            }

            receivingDAO.saveRiRecord(riRecord);
        }
    }

    private void populateRiRecordLotSerialControlledFlag(StgSerialNum stgSerialNum, RiRecord riRecord) {
        String trimmedLotCode = nullSafeTrim(stgSerialNum.getLotCode());
        if (!isNullorEmpty(trimmedLotCode)) {
            riRecord.setIsLotControlled("T");
            riRecord.setIsLotSerial("T");
        }
        String trimmedSerial = nullSafeTrim(stgSerialNum.getSerialNumber());
        if (!isNullorEmpty(trimmedSerial)) {
            riRecord.setIsSerialized("T");
            riRecord.setIsLotSerial("T");
        }
    }

    private String populateRiTransactSerialAndCodeAndGetTraceFromHost(StgSerialNum stgSerialNum,
                                                                         RiTransact riTransact,
                                                                         boolean isNewRecord) {
        StringBuilder traceFromHost = new StringBuilder();
        String trimmedSerial = nullSafeTrim(stgSerialNum.getSerialNumber());
        if (isNewRecord || !isNullorEmpty(trimmedSerial)) {
            riTransact.setBeginningSn(trimmedSerial);
            riTransact.setEndingSn(trimmedSerial);
            if(!isNullorEmpty(trimmedSerial)) {
                traceFromHost.append("SERIAL,");
            }
        }
        String trimmedLotCode = nullSafeTrim(stgSerialNum.getLotCode());
        if (isNewRecord || !isNullorEmpty(trimmedLotCode)) {
            riTransact.setLotCode(trimmedLotCode);
            if (!isNullorEmpty(trimmedLotCode)) {
                traceFromHost.append("LOT,");
            }
        }

        String trimmedDateCode = nullSafeTrim(stgSerialNum.getDateCode());
        if (isNewRecord || !isNullorEmpty(trimmedDateCode)) {
            riTransact.setDateCode(trimmedDateCode);
            if (!isNullorEmpty(trimmedDateCode)) {
                traceFromHost.append("DATE,");
            }
        }

        String trimmedHeatCode = nullSafeTrim(stgSerialNum.getHeatCode());
        if (isNewRecord || !isNullorEmpty(trimmedHeatCode)) {
            riTransact.setHeatCode(trimmedHeatCode);
            if (!isNullorEmpty(trimmedHeatCode)) {
                traceFromHost.append("HEAT,");
            }
        }

        String trimmedSystemLotCode = nullSafeTrim(stgSerialNum.getSystemLot());
        if (isNewRecord || !isNullorEmpty(trimmedSystemLotCode)) {
            riTransact.setSystemLot(trimmedSystemLotCode);
        }

        String trimmedTraceCode = nullSafeTrim(stgSerialNum.getTraceCode());
        if (isNewRecord || !isNullorEmpty(trimmedTraceCode)) {
            riTransact.setTraceCode(trimmedTraceCode);
            if (!isNullorEmpty(trimmedTraceCode)) {
                traceFromHost.append("TRACE,");
            }
        }

        if (traceFromHost.length() > 0) {
            traceFromHost.setLength(traceFromHost.length() - 1); // removing the last comma
        }
        return traceFromHost.toString();
    }

    private boolean isEligibleToAssignLotSerialToReceiver(AgentInfoDTO agentInfo, GBusinessUnit businessUnit) {
        boolean eligible = true;
        if(EnumTypes.MRP_TYPE.DELTEK.getValue().equals(agentInfo.getMrpType())) {
            eligible = businessUnit != null
                    && EnumTypes.DELTEK_SERIAL_LOT_ASSIGNMENT_AT_OPTIONS.RECEIPT.getValue().equals(businessUnit.getSerialLotAssignmentAt());
        }
        return eligible;
    }

    private void processSubAgentPoDistribution(StgReceiver receiver, InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {

        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        long logId = interfaceAgentLogDTO.getLogId();
        String businessUnit = agentInfo.getBusinessUnit();
        List<AgentLogDTO> logs = interfaceAgentLogDTO.getLogs();
        String uniqueIdentifier = "";

        agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                "Started Sub Agent PO Distribution", logs);
        List<StgPoDistributions> stgPoDistributionsList = stgPoDistributionsDAO.getPoDistribution(
                receiver.getReceiverNum(), businessUnit);
        if (stgPoDistributionsList == null || stgPoDistributionsList.isEmpty()) {
            return;
        }
        for (StgPoDistributions stgPoDistributions : stgPoDistributionsList) {
            uniqueIdentifier = "Po Distributions - Reciever Num: " + stgPoDistributions.getReceiverNum() + ", Po Distributions Id: " + stgPoDistributions.getPoDistributionsId();

            RiPoDistributions existingRiPoDistribution = null;
            if(agentInfo.getMrpType().equals(EnumTypes.MRP_TYPE.SAP.getValue())) {
                existingRiPoDistribution = riPoDistributionsDAO.getRiPodistributionsByReceiverNum(
                        stgPoDistributions.getReceiverNum(), businessUnit);
            } else {
                existingRiPoDistribution = riPoDistributionsDAO.getRiPodistributionsByPoDistId(
                        businessUnit, stgPoDistributions.getPoDistributionId());
            }
            RiPoDistributions riPoDistributions = new RiPoDistributions();
            riPoDistributions.setrStatus("A");
            riPoDistributions.setQtyOpen(stgPoDistributions.getQuantityOrdered());
            riPoDistributions.setHostOrderNumber(receiver.getHostOrderNumber());
            riPoDistributions.setHostOrganization(receiver.getHostOrganization());
            riPoDistributions.setPoNumber(receiver.getPoNumber());
            riPoDistributions.setPoLine(receiver.getLineNumber());
            riPoDistributions.setQuantityOrdered(stgPoDistributions.getQuantityOrdered());
            riPoDistributions.setProject(stgPoDistributions.getProject());
            if (!isNull(existingRiPoDistribution)) {
                riPoDistributions.setQtyOpen(existingRiPoDistribution.getQtyOpen());
            }
            copyProperties(stgPoDistributions, riPoDistributions, getNullPropertyNames(stgPoDistributions));
            riPoDistributions.setTransactionType(EnumTypes.RECEIVER_TRANSACTION_TYPE.RECEIVE.getValue());
            riPoDistributions.setBusinessUnit(businessUnit);
            Boolean saveResult = true;
            String errorMessage = null;
            try {
                riPoDistributionsDAO.savePoDistribution(riPoDistributions);
            } catch (Exception e) {
                saveResult = false;
                errorMessage = e.getMessage();
                logger.error(e);
            }
            stgPoDistributions.setrStatus(saveResult ? "C" : "E");
            ErrorHandler.handleError(ErrorHandler.getStat(saveResult), errorMessage, stgPoDistributions);
            interfaceAgentNotificationService.handleAgentNotifications(stgPoDistributions, uniqueIdentifier, interfaceAgentLogDTO.getAgentNotifications());
            stgPoDistributionsDAO.savePoDistributions(stgPoDistributions, false, logId, agentInfo, logs);
        }
    }

    public Boolean processAgentDepartment(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        Boolean response = false;
        int agentRecordProcessCount = 0;
        List<AgentLogDTO> logs = interfaceAgentLogDTO.getLogs();
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        String businessUnit = agentInfo.getBusinessUnit();
        long logId = interfaceAgentLogDTO.getLogId();
        String uniqueIdentifier = "";

        try {
            agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                    "Started Department");
            List<StgDepartment> stgDepartments = stgDepartmentDAO.getStgDepartmentList(businessUnit);
            if(stgDepartments != null) {
                agentRecordProcessCount = stgDepartments.size();
            }
            for (StgDepartment stgDepartment : stgDepartments) {
                if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                    break;
                }
                String errorMessage = null;
                uniqueIdentifier = "Department record - Department Id: " + stgDepartment.getDepartmentId() + ", Department Number: " + stgDepartment.getDeptNumber();
                        agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, uniqueIdentifier, logs);

                GDepartments gDepartment = stgDepartmentDAO.getGDepartment(stgDepartment.getDeptNumber(), businessUnit);
                Boolean newRecord = !(gDepartment.getGdepartmentsPk() > 0L);
                    gDepartment.setRStatus("A");

                    if ("D".equals(stgDepartment.getTransType()) && !newRecord) {
                        gDepartment.setRStatus("I");
                    }

//                        copyProperties(stgDepartment, gDepartment, getNullPropertyNames(stgDepartment));
                    applyOverwriteSettings(logId, agentInfo, stgDepartment, gDepartment, newRecord, new HashMap<>(),
                            getNullPropertyNames(stgDepartment));

                    if (newRecord) {
                        gDepartment.setAppliesToDmViewer("F");
                    }

                    gDepartment.setDateRevised(dateUtils.getCurrentUTCDate());
                    gDepartment.setRevisedBy(EnumTypes.LOG_MESSAGE.SYSTEM.getValue());

                    Boolean saveResult = true;
                    try {
                        departmentDAO.saveOrUpdateDepartmentRecord(gDepartment, newRecord);
                    } catch (Exception e) {
                        saveResult = false;
                        errorMessage = e.getMessage();
                        String stackTrace = AgentUtil.getStackTraceMessage(e);
                        agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                                errorMessage, logs, stackTrace);
                        logger.error(e);
                    }
                    stgDepartment.setrStatus(saveResult ? "C" : "E");
                    ErrorHandler.handleError(ErrorHandler.getStat(saveResult), errorMessage, stgDepartment);
                    interfaceAgentNotificationService.handleAgentNotifications(stgDepartment, uniqueIdentifier, interfaceAgentLogDTO.getAgentNotifications());
                    stgDepartmentDAO.saveStgDepartment(stgDepartment, false, logId, agentInfo, logs);
            }
            response = true;

        } catch (Exception e) {
            logExceptionForAgent(e, "InterfaceToTipQaDataService.processAgentDepartment", uniqueIdentifier, interfaceAgentLogDTO);
        } finally {
            completeAgentLogForAgent("Department", agentRecordProcessCount, interfaceAgentLogDTO);
        }
        return response;
    }

    public Boolean processAgentWorkCenter(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        Boolean response = false;
        List<AgentLogDTO> logs = interfaceAgentLogDTO.getLogs();
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        String businessUnit = agentInfo.getBusinessUnit();
        long logId = interfaceAgentLogDTO.getLogId();
        int agentRecordProcessCount = 0;
        String uniqueIdentifier = "";

        try {
            agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                    "Started Work Center");
            List<StgWorkCenter> stgWorkCenterList = stgWorkCenterDAO.getStgWorkCenterList(businessUnit);
            if(stgWorkCenterList != null) {
                agentRecordProcessCount = stgWorkCenterList.size();
            }
            List<String> childOrParentBuList = businessUnitService.getChildrenOrParentBusinessUnits(businessUnit);
            for (StgWorkCenter stgWorkCenter : stgWorkCenterList) {
                if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                    break;
                }

                uniqueIdentifier = "Work Center record - Work Center: " + stgWorkCenter.getWorkCenter();
                String errorMessage = null;
                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, uniqueIdentifier, logs);

                GWorkCenter gWorkCenter = stgWorkCenterDAO.getGWorkCenter(stgWorkCenter.getWorkCenter(), businessUnit, childOrParentBuList);
                if(!gWorkCenter.getBusinessUnit().equals((stgWorkCenter.getBusinessUnit()))) {
                    errorMessage = "A Duplicate Work Center already exists in child/parent business unit.";
                    agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, errorMessage, logs);
                    updateStgWorkCenter(false, stgWorkCenter, errorMessage, uniqueIdentifier, interfaceAgentLogDTO, logId, agentInfo, logs);
                } else if ("A".equals(gWorkCenter.getRStatus())) {
                    Boolean newRecord = !(gWorkCenter.getGWorkCenterPk() > 0L);

                    if ("D".equals(stgWorkCenter.getTransType()) && !newRecord) {
                        gWorkCenter.setRStatus("I");
                    }

                    applyOverwriteSettings(logId, agentInfo, stgWorkCenter, gWorkCenter, newRecord, new HashMap<>(),
                            getNullPropertyNames(stgWorkCenter));


                    Boolean saveResult = true;
                    try {
                        gWorkCenterDAO.updateSaveWorkCenter(gWorkCenter, newRecord);
                    } catch (Exception e) {
                        saveResult = false;
                        errorMessage = e.getMessage();
                        String stackTrace = AgentUtil.getStackTraceMessage(e);
                        agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                                errorMessage, logs, stackTrace);
                        logger.error(e);
                    }
                    updateStgWorkCenter(saveResult, stgWorkCenter, errorMessage, uniqueIdentifier, interfaceAgentLogDTO, logId, agentInfo, logs);
                }
            }
            response = true;

        } catch (Exception e) {
            logExceptionForAgent(e, "InterfaceToTipQaDataService.processAgentWorkCenter", uniqueIdentifier, interfaceAgentLogDTO);
        } finally {
            completeAgentLogForAgent("Work Center", agentRecordProcessCount, interfaceAgentLogDTO);
        }
        return response;
    }

    public void updateStgWorkCenter(boolean noError, StgWorkCenter stgWorkCenter, String errorMessage, String uniqueIdentifier,
                                    InterfaceAgentLogDTO interfaceAgentLogDTO, long logId, AgentInfoDTO agentInfo, List<AgentLogDTO> logs) throws  Exception {
        stgWorkCenter.setrStatus(noError ? "C" : "E");
        ErrorHandler.handleError(ErrorHandler.getStat(noError), errorMessage, stgWorkCenter);
        interfaceAgentNotificationService.handleAgentNotifications(stgWorkCenter, uniqueIdentifier, interfaceAgentLogDTO.getAgentNotifications());
        stgWorkCenterDAO.saveStgWorkCenter(stgWorkCenter, false, logId, agentInfo, logs);
    }

    public Boolean isIntegratingActiveDirectory (AgentInfoDTO agentInfo) {
        return EnumTypes.MRP_TYPE.TIPQA.getValue().equals(agentInfo.getMrpType())
                && "Personnel".equals(agentInfo.getAgentType())
                && "T".equals(agentInfo.getInterfaceOptions().hostToQAOptions.intWithActiveDirectory);
    }


    public Boolean processAgentPersonnel(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        Boolean response = false;
        List<AgentLogDTO> logs = interfaceAgentLogDTO.getLogs();
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        String businessUnit = agentInfo.getBusinessUnit();
        GBusinessUnit businessUnitObject = businessUnitDAO.getGBusinessUnit(businessUnit);
        long logId = interfaceAgentLogDTO.getLogId();
        int agentRecordProcessCount = 0;
        String uniqueIdentifier = "";

        try {
            agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                    "Started Personnel");
            List<StgPersonnel> stgPersonnelList = stgPersonnelDAO.getStgPersonnelList(businessUnit);
            if(stgPersonnelList != null) {
                agentRecordProcessCount = stgPersonnelList.size();
            }
            for (StgPersonnel stgPersonnel : stgPersonnelList) {
                if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                    break;
                }
                String loginIdLowercase = "";
                String loginAliasLowercase = stgPersonnel.getLoginidAlias();
                if (!isNullorEmpty(stgPersonnel.getLoginid())) {
                    loginIdLowercase = stgPersonnel.getLoginid().toLowerCase();
                    uniqueIdentifier = "Login ID: " + stgPersonnel.getLoginid();
                }
                if (!isNullorEmpty(loginAliasLowercase)) {
                    loginAliasLowercase = loginAliasLowercase.toLowerCase();
                }

                if(!isNullorEmpty(stgPersonnel.getPersonnelId())) {
                    uniqueIdentifier += (uniqueIdentifier.length() > 0 ? ", " : "") + "Personnel ID: " + stgPersonnel.getPersonnelId();
                }

                boolean personnelIdSkipped = false;
                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Processing Record: " + uniqueIdentifier, logs);
                List<StgPersonnelBum> stgPersonnelBums = null;
                Boolean savePersonnelOrAcids = Boolean.FALSE;
                Boolean savePersonnelOrAcidsBum = Boolean.FALSE;
                boolean updatedSecAndApprGrps = false;
                String errorMessage = null;
                if (!("A".equals(stgPersonnel.getTmAcRecord())) && !isNullorEmpty(stgPersonnel.getPersonnelId())) {
                    //Should be T or B - Update TM Personnel
                    TmPersonnel tmPersonnel = tmPersonnelDAO.getTmPersonnelByPersonnelId(stgPersonnel.getPersonnelId(), stgPersonnel.getLoginid());
                    if (tmPersonnel == null) {
                        tmPersonnel = new TmPersonnel();
                    }
                    boolean newRecord = !(tmPersonnel.getTmPersonnelPk() > 0L);
                    if(newRecord) {
                        tmPersonnel.setLoginid(loginIdLowercase);
                        tmPersonnel.setPersonnelId(stgPersonnel.getPersonnelId());
                    }

                    //TM Personnel UPDATE Begins
                    uniqueIdentifier = "Personnel Id " + tmPersonnel.getPersonnelId();
                    agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Updating TM " + uniqueIdentifier, logs);

                    String[] defaultAuditPropToSkip = {"commentsTextString", "loginid"};
                    applyOverwriteSettings(logId, agentInfo, stgPersonnel, tmPersonnel, newRecord, new HashMap<>(),
                            defaultAuditPropToSkip);
                    tmPersonnel.setRStatus("A");
                    if ("D".equals(stgPersonnel.getTransType())) {
                        tmPersonnel.setRStatus("I");
                    }
                    tmPersonnel.setWhoModified(EnumTypes.LOG_MESSAGE.SYSTEM.getValue());
                    tmPersonnel.setDateModified(dateUtils.getCurrentUTCDate());
                    // Overwrite settings will not affect this field
                    tmPersonnel.setFirstInitial(stgPersonnel.getMiddleInitial());
                    try {
                        savePersonnelOrAcids = insertOrUpdateTmPersonnel(tmPersonnel, stgPersonnel, agentInfo, logId,
                                newRecord, logs);
                        if(isGenericPersonnelAgent(agentInfo)) {
                            saveSecurityGrpAndApprovalGrp(stgPersonnel, agentInfo, logId, logs, businessUnitObject.getSecurityGroupDefault(), newRecord);
                            updatedSecAndApprGrps = true;
                        }
                        TmPersonnelAudit tmPersonnelAudit = new TmPersonnelAudit();
                        copyProperties(tmPersonnel, tmPersonnelAudit);
                        tmPersonnelAuditDAO.saveOrUpdatePersonnel(tmPersonnelAudit, true, agentInfo, logId, logs);
                    } catch (Exception ex) {
                        agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION, "Error saving TM " + uniqueIdentifier, logs);
                        savePersonnelOrAcids = false;
                        errorMessage = ex.getMessage();
                    }
                    //TM Personnel UPDATE Ends
                    //TM Personnel BUm Update BEGINS
                    stgPersonnelBums = tmPersonnelBumDAO.getStgPersonnelBumByPersonnelId(agentInfo,
                            stgPersonnel.getPersonnelId(), logId, logs);
                    if (stgPersonnelBums == null || stgPersonnelBums.isEmpty()) {
                        agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                "Personnel record: " + stgPersonnel.getPersonnelId() + " No TM Personnel BUM Record " +
                                        "found",
                                logs);
                    } else if(savePersonnelOrAcids) {
                        String bumIdentifer = "";
                        for (StgPersonnelBum stgPersonnelBum : stgPersonnelBums) {
                            bumIdentifer = "TM Personnel BUM record - Personnel ID: " + stgPersonnelBum.getPersonnelId();

                            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, uniqueIdentifier, logs);
                            TmPersonnelBum tmPersonnelBum = tmPersonnelBumDAO.getTmPersonnelBumByPersonnelId(agentInfo,
                                    tmPersonnel.getPisn(), stgPersonnelBum.getBusinessUnit(), logId, logs);
                            Boolean bumNewRecord = !(tmPersonnelBum.getTmPersonnelBumPk() > 0);

                            copyProperties(stgPersonnelBum, tmPersonnelBum);
                            tmPersonnelBum.setSupervisor(stgPersonnelBum.getTmSupervisor());
                            tmPersonnelBum.setWhoModified(EnumTypes.LOG_MESSAGE.SYSTEM.getValue());
                            tmPersonnelBum.setDateModified(dateUtils.getCurrentUTCDate());
                            tmPersonnelBum.setPisn(tmPersonnel.getPisn());
                            tmPersonnelBum.setAllowBuAccess(stgPersonnelBum.getTmAllowBuAccess());
                            if ("D".equals(stgPersonnelBum.getTransType()) || stgPersonnelBum.getrStatus().equals("I")) {
                                tmPersonnelBum.setAllowBuAccess("F");
                            }
                            tmPersonnelBum.setRevision(bumNewRecord ? 1 : tmPersonnelBum.getRevision() + 1);

                            savePersonnelOrAcidsBum = tmPersonnelBumDAO.saveOrUpdateTmPersonnelBum(tmPersonnelBum,
                                    bumNewRecord, logId, agentInfo, logs);

                            if (savePersonnelOrAcidsBum) {
                                /*Inserting into TmPersonnelBumAudit*/
                                TmPersonnelBumAudit tmPersonnelBumAudit = new TmPersonnelBumAudit();
                                copyProperties(tmPersonnelBum, tmPersonnelBumAudit, getNullPropertyNames(tmPersonnelBum));
                                tmPersonnelBumAudit.setAllowBuAccess(tmPersonnelBum.getAllowBuAccess());
                                Boolean tmPersonnelBumAuditNewRecord = !(tmPersonnelBumAudit.getTmPersonnelBumAuditPk() > 0L);
                                try {
                                    tmPersonnelBumAuditDAO.saveOrUpdateTmPersonnelBumAudit(tmPersonnelBumAudit,
                                            tmPersonnelBumAuditNewRecord, logId, agentInfo, logs);
                                } catch (Exception e) {
                                    errorMessage = "Error: Failed to save TmPersonnelBumAudit - PISN: " + tmPersonnelBumAudit.getPisn() + ", Rivision: " + tmPersonnelBumAudit.getRevision();
                                    agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, errorMessage, logs);
                                }
                            }

                            if (EnumTypes.MRP_TYPE.TIPQA.getValue().equals(agentInfo.getMrpType())
                                    || EnumTypes.MRP_TYPE.SAP.getValue().equals(agentInfo.getMrpType())) {
                                processPersonnelBumJob(agentInfo, logId, logs, stgPersonnel.getPersonnelId(), tmPersonnel
                                        , stgPersonnelBum.getBusinessUnit());
                            }
                            //bum job ends
                            if (stgPersonnelBum != null && (!savePersonnelOrAcids || !("B".equals(stgPersonnel.getTmAcRecord())))) {
                                stgPersonnelBum.setrStatus(savePersonnelOrAcidsBum ? "C" : "E");
                                interfaceAgentNotificationService.handleAgentNotifications(stgPersonnelBum, bumIdentifer, interfaceAgentLogDTO.getAgentNotifications());
                                stgPersonnelBumDAO.saveOrUpdatePersonnelBum(stgPersonnelBum);
                            }
                        }
                    }
                    //BUM ENDS
                } else if (!("A".equals(stgPersonnel.getTmAcRecord())) && isNullorEmpty(stgPersonnel.getPersonnelId())) {
                    errorMessage = "Personnel Record Creation failed due to personnel Id being null.";
                    agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                            errorMessage,
                            logs);
                    personnelIdSkipped = true;
                }

                if (!("T".equals(stgPersonnel.getTmAcRecord()))) {
                    //Should be A or B - Update ACIDS
                    String acIdsIdentifier = isNullorEmpty(loginIdLowercase) ? " Personnel Id " + stgPersonnel.getPersonnelId() :
                            "login Id "+ loginIdLowercase;
                    if (businessUnitObject == null || isNullorEmpty(businessUnitObject.getSecurityGroupDefault())) {
                        agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                "Unable to add the login record for : " + acIdsIdentifier + " due to " +
                                        "incorrect setup. The business unit does not have a default security group",
                                logs);
                        savePersonnelOrAcids = false;
                        savePersonnelOrAcidsBum = false;
                    } else {
                        //ACIDS UPDATE BEGINS
                        AcIds acIds = acIdsDAO.getAcIds(agentInfo, logId, logs,
                                loginIdLowercase, loginAliasLowercase);
                        Boolean newRecord = Boolean.FALSE;
                        if (acIds == null) {
                            acIds = new AcIds();
                            acIds.setRStatus("A");
                            newRecord = Boolean.TRUE;
                            acIds.setLoginid(loginIdLowercase);
                            acIds.setPersonnelId(stgPersonnel.getPersonnelId());
                            acIds.setLoginidAlias(stgPersonnel.getLoginidAlias());
                        }

                        uniqueIdentifier =  "login Id "+ acIds.getLoginid().toLowerCase() + " Personnel Id " + acIds.getPersonnelId();
                        agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                "Updating Login Record : " + getLoginIdRecordLog(acIds), logs);

                        String[] defaultAuditPropToSkip = {"revision", "dateModified", "whoModified", "RStatus", "loginid",
                                "personnelId", "loginidAlias"};
                        applyOverwriteSettings(logId, agentInfo, stgPersonnel, acIds, newRecord, new HashMap<>(),
                                defaultAuditPropToSkip);
                        acIds.setFirstInitial(stgPersonnel.getMiddleInitial());
                        acIds.setWhoModified(EnumTypes.LOG_MESSAGE.SYSTEM.getValue());
                        acIds.setDateModified(dateUtils.getCurrentUTCDate());
                        acIds.setRevision(acIds.getRevision() + 1);
                        acIds.setRStatus("A");
                        if ("D".equals(stgPersonnel.getTransType())) {
                            acIds.setRStatus("I");
                        }
                        acIds.setAttachmentGrpSignature(0);
                        try {
                            savePersonnelOrAcids = acIdsDAO.saveOrUpdateAcIds(acIds, newRecord, agentInfo, logId, logs);
                            insertNewAcIdAssociation(acIds.getLoginid(), stgPersonnel.getPartBuyer(),
                                    EnumTypes.ASSOCIATION_TYPE.BUYER, logId, agentInfo, logs);
                            insertNewAcIdAssociation(acIds.getLoginid(), stgPersonnel.getPartPlanner(),
                                    EnumTypes.ASSOCIATION_TYPE.PLANNER, logId, agentInfo, logs);
                            if (newRecord && !isIntegratingActiveDirectory(agentInfo)) {
                                insertNewAcIdSecgroupRelation(acIds.getLoginid(), businessUnitObject.getSecurityGroupDefault(),
                                        businessUnitObject.getBusinessUnit());
                            }
                            if(!updatedSecAndApprGrps && isGenericPersonnelAgent(agentInfo)) {
                                saveSecurityGrpAndApprovalGrp(stgPersonnel, agentInfo, logId, logs, businessUnitObject.getSecurityGroupDefault(), newRecord);
                            }
                            /*Inserting into AcIdsAudit*/
                            AcIdsAudit acIdsAudit = new AcIdsAudit();
                            copyProperties(acIds, acIdsAudit, getNullPropertyNames(acIds));
                            acIdsAuditDAO.saveOrUpdateAcIdsAudit(acIdsAudit, true, agentInfo, logId, logs);

                        } catch (Exception ex) {
                            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                                    "Error saving Ac Ids record. Login Id " + acIds.getLoginid().toLowerCase()
                                            , logs);
                            savePersonnelOrAcids = false;
                            errorMessage = ex.getMessage();
                        }
                        //ACIDS UPDATE ENDS
                        stgPersonnelBums = tmPersonnelBumDAO.getStgPersonnelBumByPersonnelIdOrLoginId(agentInfo,
                                stgPersonnel.getLoginid(), logId, logs, stgPersonnel.getPersonnelId());
                        if (stgPersonnelBums == null || stgPersonnelBums.isEmpty()) {
                            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                    "Personnel record: " + stgPersonnel.getPersonnelId() + " No Login BUM Record found",
                                    logs);
                        } else if(savePersonnelOrAcids){
                            for (StgPersonnelBum stgPersonnelBum : stgPersonnelBums) {
                                if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                                    break;
                                }

                                //ACIDS BUM UPDATE BEGINS
                                businessUnit = stgPersonnelBum.getBusinessUnit();
                                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                        "Updating Login BUM Record : " + acIds.getLoginid(), logs);
                                AcIdsBum acIdsBum = acIdsBumDAO.getAcIdsBumByLoginId(acIds.getLoginid(),
                                        businessUnit, agentInfo, logId, logs);
                                newRecord = Boolean.FALSE;
                                if (acIdsBum == null) {
                                    acIdsBum = new AcIdsBum();
                                    acIdsBum.setAllowBuAccess("T");
                                    acIdsBum.setWebAdministrator("F");
                                    newRecord = Boolean.TRUE;
                                }
                                String[] properties = {"revision", "loginid"};
                                String[] defaultAcIdsBumProperties = Stream.concat(
                                        Arrays.stream(getNullPropertyNames(stgPersonnelBum)),
                                        Arrays.stream(properties)).toArray(String[]::new);

                                copyProperties(stgPersonnelBum, acIdsBum, defaultAcIdsBumProperties);
                                acIdsBum.setLoginid(acIds.getLoginid());
                                acIdsBum.setSupervisor(stgPersonnelBum.getAcSupervisor());
                                acIdsBum.setAllowBuAccess(stgPersonnelBum.getAcAllowBuAccess());
                                if ("D".equals(stgPersonnelBum.getTransType()) || stgPersonnelBum.getrStatus().equals(
                                        "I")) {
                                    acIdsBum.setAllowBuAccess("F");
                                }
                                acIdsBum.setRevision(acIdsBum.getRevision() + 1);
                                savePersonnelOrAcidsBum = acIdsBumDAO.saveOrUpdateAcIdsBum(acIdsBum, newRecord, agentInfo,
                                        logId, logs);

                                /*Inserting into AcIdsBumAudit*/
                                AcIdsBumAudit acIdsBumAudit = new AcIdsBumAudit();
                                copyProperties(acIdsBum, acIdsBumAudit, getNullPropertyNames(acIdsBum));
                                acIdsBumAuditDAO.saveOrUpdateAcIdsBum(acIdsBumAudit, true, agentInfo, logId, logs);
                                //ACIDS BUM UPDATE ENDS
                                if (stgPersonnelBum != null) {
                                    stgPersonnelBum.setrStatus(savePersonnelOrAcidsBum ? "C" : "E");
                                    stgPersonnelBumDAO.saveOrUpdatePersonnelBum(stgPersonnelBum);
                                }
                                if ("D".equals(stgPersonnel.getTransType())) {
                                    agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                            "Removing Approval group to Login Relation for : " + acIds.getLoginid().toLowerCase() , logs);
                                    List<String> businessUnitList = new ArrayList<>();
                                    businessUnitList.add(businessUnit);
                                    gApprGroupsToLoginRelDAO.deleteGApprGroupsToLoginRelByLoginId(acIds.getLoginid().toLowerCase(),
                                            businessUnitList, agentInfo, logId, logs);
                                }
                            }
                        }
                    }
                }
                /*Updating rstatus of stgPersonnel*/
                stgPersonnel.setrStatus((savePersonnelOrAcids && !personnelIdSkipped) ? "C" : "E");
                stgPersonnel.setErrorMsg(errorMessage);
                interfaceAgentNotificationService.handleAgentNotifications(stgPersonnel, uniqueIdentifier, interfaceAgentLogDTO.getAgentNotifications());
                stgPersonnelDAO.saveOrUpdatePersonnel(stgPersonnel, false, logId, agentInfo, logs);
            }
            response = true;

        } catch (Exception e) {
            logExceptionForAgent(e, "InterfaceToTipQaDataService.processAgentPersonnel", uniqueIdentifier, interfaceAgentLogDTO);
        } finally {
            completeAgentLogForAgent("Personnel", agentRecordProcessCount, interfaceAgentLogDTO);
        }
        return response;
    }

    public Boolean isGenericPersonnelAgent (AgentInfoDTO agentInfo) {
        return EnumTypes.MRP_TYPE.TIPQA.getValue().equals(agentInfo.getMrpType())
                && "Personnel".equals(agentInfo.getAgentType());
    }

    String getLoginIdRecordLog(AcIds acIds) {
        return "Login Id : " + acIds.getLoginid().toLowerCase() + (!isNullorEmpty(acIds.getLoginidAlias()) ?
                (" LoginIdAlias : " + acIds.getLoginidAlias().toLowerCase()) : "")
                    + " Personnel Id : " + acIds.getPersonnelId();
    }

    private void processPersonnelBumJob(AgentInfoDTO agentInfo, long logId, List<AgentLogDTO> logs, String personnelId,
                                        TmPersonnel tmPersonnel, String businessUnit) throws Exception {

        List<StgPersonnelBumJob> stgPersonnelBumJobList = tmPersonnelBumDAO.getPersonnelBumJobs(personnelId, businessUnit);
        for (StgPersonnelBumJob stgPersonnelBumJob : stgPersonnelBumJobList) {
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                    "Personnel Bum Job Record, Personnnel ID :" + personnelId + " Job Code :" + stgPersonnelBumJob.getJobCode(),
                    logs);
            TmPersonnelBumJob tmPersonnelBumJob = tmPersonnelBumDAO.getTmPerjonnelBumJob(tmPersonnel.getPisn(),
                    stgPersonnelBumJob.getJobCode(), businessUnit);

            if (tmPersonnelBumJob == null) {
                tmPersonnelBumJob = new TmPersonnelBumJob();
                tmPersonnelBumJob.setPisn(tmPersonnel.getPisn());
                tmPersonnelBumJob.setOrigBusinessUnit(businessUnit);
            }
            copyProperties(stgPersonnelBumJob, tmPersonnelBumJob);
            if ("D".equals(stgPersonnelBumJob.getTransType())) {
                tmPersonnelBumJob.setRStatus("I");
            }

            boolean saveResult = true;
            try {
                updateTmJobCode(stgPersonnelBumJob.getJobCode(), agentInfo.getBusinessUnit());
                tmPersonnelBumDAO.saveOrUpdateTmPersonnelBumJob(tmPersonnelBumJob);
            } catch (Exception e) {
                saveResult = false;
                ErrorHandler.handleError(ErrorHandler.getStat(saveResult), e.getMessage(), stgPersonnelBumJob);
                logger.error("InteraceToTipqaDataService.processPersonnelBumJob Exception : ", e);
            }
            stgPersonnelBumJob.setrStatus(saveResult ? "C" : "E");
            tmPersonnelBumDAO.saveOrUpdateStgPersonnelBumJob(stgPersonnelBumJob, logId, agentInfo, logs);
        }
    }

    private void updateTmJobCode(String jobCode, String businessUnit) throws Exception {
        TmJobCode tmJobCode = trainingManagementDAO.getTmJobCode(jobCode, businessUnit);
        if (tmJobCode != null) {
            return;
        }
        tmJobCode = new TmJobCode();
        tmJobCode.setJobCode(jobCode);
        tmJobCode.setRStatus("A");
        tmJobCode.setBusinessUnit(businessUnit);
        tmJobCode.setRevisedBy(EnumTypes.LOG_MESSAGE.SYSTEM.getValue());
        tmJobCode.setDateRevised(dateUtils.getCurrentUTCDate());
        trainingManagementDAO.saveUpdateObject(tmJobCode);

    }

    public Boolean insertOrUpdateTmPersonnel(TmPersonnel tmPersonnel, StgPersonnel stgPersonnel, AgentInfoDTO agentInfo,
                                             Long logId, Boolean newRecord, List<AgentLogDTO> logs) throws Exception {
        Boolean saveResult = true;
        String errorMessage = null;
        Long maxPisn = tmPersonnelDAO.getMaxPisn();
        if (newRecord) {
            tmPersonnel.setPisn(maxPisn + 1);
        }
        tmPersonnel.setRevision(tmPersonnel.getRevision() + 1L);

        Session session = sessionFactory.openSession();
        Transaction tx = null;
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            session.saveOrUpdate(tmPersonnel);
            tx.commit();
        } catch (Exception e) {
            saveResult = false;
            errorMessage = e.getMessage();
            String stackTrace = AgentUtil.getStackTraceMessage(e);
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION, errorMessage,
                    logs, stackTrace);
            logger.error(e);
            if (tx != null) {
                tx.rollback();
            }
            throw e;
        } finally {
            session.close();
        }
        ErrorHandler.handleError(ErrorHandler.getStat(saveResult), errorMessage, stgPersonnel);
        return saveResult;
    }


    private void saveSecurityGrpAndApprovalGrp( StgPersonnel stgPersonnel, AgentInfoDTO agentInfo, long logId, List<AgentLogDTO> logs, String buDefaultSecurityGroup, boolean newRecord) throws Exception {
        boolean appGrpCreated = false;
        List<GAgentOverwriteSettings> overwriteSettings = interfaceService.getAgentOverwriteSettings(
                agentInfo.getInterfaceType(), agentInfo.getAgentType(), agentInfo.getBusinessUnit(), agentInfo.getMrpType());

        Long allowType = getAllowType(overwriteSettings, "SECURITY_GROUPS");

        if (!isNullorEmpty(stgPersonnel.getApprovalGroup())) {
            appGrpCreated = createApprovalGrp(stgPersonnel, agentInfo, logId, logs);
        }

        //Update Security group information if new record or if Allow Type is set to allow(1) or allow not null(1)
        if (newRecord || allowType == 0 || (allowType == 1 && !isNullorEmpty(stgPersonnel.getSecurityGroups()))){
            if (!isNullorEmpty(stgPersonnel.getSecurityGroups())) {
                createSecurityGrp(stgPersonnel, agentInfo, logId, logs, appGrpCreated);
            }
            deleteLoginIdSecurityGroupRelationsForMissingSecurityGroups(stgPersonnel, agentInfo, logId, logs, buDefaultSecurityGroup);
        }
    }

    private String [] getTrimSecurityGrpNameList (String securityGrpNames) {
        String[] sGroups = new String[0];
        if (!isNullorEmpty(securityGrpNames)) {
            sGroups = securityGrpNames.split(separatorOfSecurityGroup);
        }
        for (int i = 0; i < sGroups.length; i++) {
            sGroups[i] = sGroups[i].trim();
        }

        return Arrays.stream(sGroups).filter(item -> !isNullorEmpty(item)).toArray(String[]::new);
    }

    private AcSecurityGroupDTO populateSecurityGrp  (String securityGrp, String businessUnit) {
        AcSecurityGroupDTO newSecurityGrp = new AcSecurityGroupDTO();
        newSecurityGrp.setSecurityGroup(securityGrp);
        newSecurityGrp.setBusinessUnit(businessUnit);
        // Default Values
        newSecurityGrp.setItarAllowFindPartForm("T");
        newSecurityGrp.setItarAllowFindProcessForm("T");
        newSecurityGrp.setAllowDashboardConfig("F");
        newSecurityGrp.setAllowProprietaryAttachments("F");
        newSecurityGrp.setAllowEnterpriseIdChange("F");
        newSecurityGrp.setAllowToReprintSerialnum("F");
        newSecurityGrp.setEnablePartControl("F");
        newSecurityGrp.setAllowPartHoldRelease("F");
        newSecurityGrp.setAllowCombAccessToTooltypes("F");
        newSecurityGrp.setAllowWoCloseVerification("T");
        newSecurityGrp.setAllowAmUseCriteriaStatus("F");
        newSecurityGrp.setAllowGtUseCriteriaStatus("F");
        newSecurityGrp.setAllowIpUseCriteriaStatus("F");
        newSecurityGrp.setAllowRiUseCriteriaStatus("F");
        newSecurityGrp.setAllowViewArchive("F");
        newSecurityGrp.setAllowQueryLbuCodeMaint("F");
        newSecurityGrp.setAllowModifyAltOperation("T");
        newSecurityGrp.setLimitUserToCurrOp("T");
        newSecurityGrp.setAllowDenyCaType("D");
        newSecurityGrp.setAllowDenyChType("D");
        newSecurityGrp.setAllowDenyDmType("D");
        newSecurityGrp.setAllowDenyNcType("D");
        newSecurityGrp.setAllowDenyAmType("D");
        newSecurityGrp.setAllowDenySprType("D");
        newSecurityGrp.setAllowDenyApqType("D");
        newSecurityGrp.setAllowDenyRskType("D");
        newSecurityGrp.setAllowDenyFmeType("D");
        newSecurityGrp.setRStatus("A");
        newSecurityGrp.setPerformSkillOverride("F");
        newSecurityGrp.setAllowAcAuditTrail("T");
        newSecurityGrp.setAllowAcLabelPrint("T");
        newSecurityGrp.setViewOnlySecurityGroup("T");
        newSecurityGrp.setAllowFreeformToUser("F");
        newSecurityGrp.setDenyAppAccess("F");
        newSecurityGrp.setAllowShowSqlForReport("F");

        return newSecurityGrp;
    }

    private SecurityGroupSaveRequestDTO getRequestDtoOfSecurityGrp(String securityGrp, String businessUnit) {
        SecurityGroupSaveRequestDTO requestDTO = new SecurityGroupSaveRequestDTO();
        requestDTO.setSecurityGroup(populateSecurityGrp(securityGrp, businessUnit));
        requestDTO.setIsNewSecurityGroup(true);
        return requestDTO;
    }

    private void createSecurityGrp(StgPersonnel stgPersonnel, AgentInfoDTO agentInfo, long logId, List<AgentLogDTO> logs, boolean approvalGrpCreated) throws Exception{
        String[] listOfSecurityGroups = getTrimSecurityGrpNameList(stgPersonnel.getSecurityGroups());
        List<String> securityGrpsRelWithLoginid = getRelatedSecurityGroupsForLoginId(stgPersonnel.getLoginid(), stgPersonnel.getDfltBusinessUnit());
        for(String securityGrp: listOfSecurityGroups) {
            if(!isValidLength(securityGrp, securityGroupFieldLength)) {
                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                        "Security group: " + securityGrp + " creation failed due to length is greater than database field length", logs);
                continue;
            }
            SecurityGroupSaveRequestDTO request = getRequestDtoOfSecurityGrp(securityGrp, stgPersonnel.getDfltBusinessUnit());
            SecurityGroupSaveResponseDTO response = securityGroupService.saveOrUpdateSecurityGroup( request );
            if(!isNullorEmpty(response.getMessage()) && response.getMessageType().equals(EnumTypes.MESSAGE_TYPE.ERROR)
                    && !("INACTIVE_SECURITY_GROUP_EXIST".equals(response.getMessage()) || "ACTIVE_SECURITY_GROUP_EXIST".equals(response.getMessage()))) {
                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                        "Security group: " + securityGrp + " creation failed due to " + readErrorMessageFromLanguageFile(response.getMessage()), logs);
                continue;
            } else if("INACTIVE_SECURITY_GROUP_EXIST".equals(response.getMessage()) || "ACTIVE_SECURITY_GROUP_EXIST".equals(response.getMessage())) {
                AcSecurityGroupDTO securityGrpDetails = getSecurityGrp(securityGrp, stgPersonnel.getDfltBusinessUnit());
                populateSecurityGroupRelation(securityGrpsRelWithLoginid,securityGrpDetails, stgPersonnel.getLoginid(), stgPersonnel.getDfltBusinessUnit());
            } else {
                populateSecurityGroupRelation(securityGrpsRelWithLoginid, request.getSecurityGroup(), stgPersonnel.getLoginid(), stgPersonnel.getDfltBusinessUnit());
                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                        "Created Security group: " + securityGrp, logs);
            }
            if(approvalGrpCreated) {
                makeApprovalGroupAndSecGroupRelation(stgPersonnel, securityGrp);
            }
        }
    }

    private void makeApprovalGroupAndSecGroupRelation(StgPersonnel stgPersonnel, String securityGrp) throws Exception {
        SecGrpToApprRelSaveRequestDTO requestDTO = new SecGrpToApprRelSaveRequestDTO();
        if(!securityDAO.securityGrpAndAppGrpRelAlreadyExist(securityGrp, stgPersonnel.getApprovalGroup(), stgPersonnel.getDfltBusinessUnit())) {
            createRequestDTOForApprAndSecRel(stgPersonnel, securityGrp, requestDTO);
            securityGroupService.saveUpdateSecToApprRel(requestDTO);
        }
    }

    void createRequestDTOForApprAndSecRel(StgPersonnel stgPersonnel, String securityGrp, SecGrpToApprRelSaveRequestDTO requestDTO) {
        requestDTO.setSecurityGroup(securityGrp);
        requestDTO.setBusinessUnit(stgPersonnel.getDfltBusinessUnit());
        requestDTO.setIsDeleting(false);
        List<GSecToApprGrp> secToApprGrps = new ArrayList<>();
        secToApprGrps.add(getSecToAppGrpRelDTO(stgPersonnel, securityGrp));
        requestDTO.setSecGrpToApprRelList(secToApprGrps);
    }

    private GSecToApprGrp getSecToAppGrpRelDTO(StgPersonnel stgPersonnel, String securityGrp) {
        GSecToApprGrp requestDTO = new GSecToApprGrp();
        requestDTO.setApprovalGroup(stgPersonnel.getApprovalGroup());
        requestDTO.setBusinessUnit(stgPersonnel.getDfltBusinessUnit());
        requestDTO.setSecurityGroup(securityGrp);
        requestDTO.setWhoModified(EnumTypes.LOG_MESSAGE.SYSTEM.getValue());
        requestDTO.setDateModified(dateUtils.getCurrentUTCDate());
        return requestDTO;
    }

    private void populateSecurityGroupRelation(List<String> securityGrpsRelWithLoginid, AcSecurityGroupDTO securityGroupDTO, String loginid, String businessUnit) throws Exception{
        if(!securityGrpsRelWithLoginid.contains(securityGroupDTO.getSecurityGroup())) {
            addLoginIdSecurityGroupRelation(securityGroupDTO, loginid, businessUnit);
            securityGrpsRelWithLoginid.add(securityGroupDTO.getSecurityGroup());
        }
    }

    List<String> getRelatedSecurityGroupsForLoginId(String loginid, String businessUnit) {
        LoginIdSecurityGroupListRequestDTO requestDTOForSecurityRel = new LoginIdSecurityGroupListRequestDTO();
        requestDTOForSecurityRel.setLoginId(loginid);
        requestDTOForSecurityRel.setBusinessUnit(businessUnit);
        LoginIdSecurityGroupListResponseDTO res = accessControlService.getLoginIdSecurityGroupListData(requestDTOForSecurityRel);
        List<LoginIdSecurityGroupDTO> securityGroupList = res.getSecurityGroupList() == null ? new ArrayList<>() : res.getSecurityGroupList();
        return securityGroupList.stream().map(LoginIdSecurityGroupDTO::getSecurityGroup).collect(Collectors.toList());
    }

    private AcSecurityGroupDTO getSecurityGrp(String securityGroup, String businessUnit) throws Exception {
        SecurityGroupFindFormRequestDTO requestDtoForSecurityGrp = new SecurityGroupFindFormRequestDTO();
        requestDtoForSecurityGrp.setSecurityGroup(securityGroup);
        requestDtoForSecurityGrp.setBusinessUnit(businessUnit);
        SecurityGroupQueryResponseDTO res = securityGroupService.getSecurityGroupQueryResult(requestDtoForSecurityGrp);
        return (res.getSecurityGroupList() != null && res.getSecurityGroupList().size() >0) ? res.getSecurityGroupList().get(0) : null;
    }

    private void addLoginIdSecurityGroupRelation(AcSecurityGroupDTO securityGrp, String loginid, String businessUnit) throws Exception {
        SaveLoginIdSecurityGroupRequest request = new SaveLoginIdSecurityGroupRequest();
        AcIdSecgrpRel acIdSecRel = new AcIdSecgrpRel();
        acIdSecRel.setSecurityGroup(securityGrp.getSecurityGroup());
        acIdSecRel.setLoginid(loginid);
        acIdSecRel.setBusinessUnit(businessUnit);
        acIdSecRel.setAllowMaintainPublicGrids("F");
        request.setInsertedSecurityGroups(Arrays.asList(acIdSecRel));
        request.setDeletedSecurityGroups(new ArrayList<>());
        request.setUpdatedSecurityGroups(new ArrayList<>());
        accessControlService.saveLoginIdSecurityGroupListData(request);
    }

    private void deleteLoginIdSecurityGroupRelationsForMissingSecurityGroups(StgPersonnel stgPersonnel, AgentInfoDTO agentInfo, long logId, List<AgentLogDTO> logs,
                                                                             String buDefaultSecurityGroup) throws Exception {
        List<String> updatedSecurityGroupList = Arrays.stream(getTrimSecurityGrpNameList(stgPersonnel.getSecurityGroups())).toList();
        List<AcIdSecgrpRel> existingSecurityGrp = userDAO.getSecurityGrp(stgPersonnel.getLoginid(), stgPersonnel.getDfltBusinessUnit());
        existingSecurityGrp.removeAll(existingSecurityGrp.stream().filter(item ->
                updatedSecurityGroupList.contains(item.getSecurityGroup())).toList());

        if (!existingSecurityGrp.isEmpty()) {
            SaveLoginIdSecurityGroupRequest request = new SaveLoginIdSecurityGroupRequest();
            request.setInsertedSecurityGroups(new ArrayList<>());
            request.setDeletedSecurityGroups(existingSecurityGrp);
            request.setUpdatedSecurityGroups(new ArrayList<>());
            accessControlService.saveLoginIdSecurityGroupListData(request);

            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                    "Removed Security Group Relations : " + existingSecurityGrp.stream().map(AcIdSecgrpRel::getSecurityGroup).toList()
                            + " for Login-Id/Personnel-Id : {" + stgPersonnel.getLoginid() + "/" + stgPersonnel.getPersonnelId() + "}", logs);

            existingSecurityGrp = userDAO.getSecurityGrp(stgPersonnel.getLoginid(), stgPersonnel.getDfltBusinessUnit());
            // We are only adding the Default security group if current users security group relation is empty. This will happen for new or update.
            if (existingSecurityGrp.isEmpty()) {
                insertNewAcIdSecgroupRelation(stgPersonnel.getLoginid(), buDefaultSecurityGroup, stgPersonnel.getDfltBusinessUnit());
            }
        }
    }


    private ApprGroupsRequestDTO getRequestDtoOfApprovalGrp(String approvalGrp, String businessUnit) {
        ApprGroupsRequestDTO requestDTO = new ApprGroupsRequestDTO();
        requestDTO.setApprovalGroup(approvalGrp);
        requestDTO.setBusinessUnit(businessUnit);
        requestDTO.setForceLoginidUse("F");
        requestDTO.setSendReminderEmail("F");
        requestDTO.setRStatus("A");
        requestDTO.setBeingUpdatedFromAgent(true);
        requestDTO.setIsCreating(false);
        return  requestDTO;
    }

    private boolean isValidLength(String field, int maxLength) {
        if(field == null) {
            return true;
        }
        return field.length() <= maxLength;
    }

    private String readErrorMessageFromLanguageFile(String keyOfMessage) {
        return isNullorEmpty(PropertyUtil.getString(keyOfMessage)) ? keyOfMessage : PropertyUtil.getString(keyOfMessage);
    }

    private boolean createApprovalGrp(StgPersonnel stgPersonnel, AgentInfoDTO agentInfo, long logId, List<AgentLogDTO> logs) throws Exception {
        if(!isNullorEmpty(stgPersonnel.getApprovalGroup())) {
            if(!isValidLength(stgPersonnel.getApprovalGroup(), approvalGroupFieldLength)) {
                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                        "Approval group: " + stgPersonnel.getApprovalGroup() + " creation failed due to length is greater than database field length", logs);
                return false;
            }
            ApprGroupsRequestDTO request = getRequestDtoOfApprovalGrp(stgPersonnel.getApprovalGroup(), stgPersonnel.getDfltBusinessUnit());
            ResultDTO response = approvalGroupService.updateApprovalGroup( request );
            if(!isNullorEmpty(response.getMessage()) && response.getMessageType().equals(EnumTypes.MESSAGE_TYPE.ERROR)
                    && !"Duplicate Approval Group Already Exists.".equals(response.getMessage())) {
                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                        "Approval group: " + stgPersonnel.getApprovalGroup() + " creation failed due to " + readErrorMessageFromLanguageFile(response.getMessage()), logs);
                return false;
            } else {
                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                        "Created Approval group: " + stgPersonnel.getApprovalGroup(), logs);
                return true;
            }
        } else {
            return false;
        }
    }

    public Boolean processAgentInventory(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        /*Boolean response = processSnTransaction(businessUnit, agentInfo, logId);
        response = processLotTransaction(businessUnit, agentInfo, logId) && response;*/
        return processInventoryTransactions(interfaceAgentLogDTO);
    }

    private Boolean processInventoryTransactions(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        Boolean response = false;
        List<AgentLogDTO> logs = interfaceAgentLogDTO.getLogs();
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        String businessUnit = agentInfo.getBusinessUnit();
        long logId = interfaceAgentLogDTO.getLogId();
        int agentRecordProcessCount = 0;
        String uniqueIdentifier = "";

        try {

            agentLog.pushNextAgentLog(logId, agentInfo,
                    EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Processing Inventory Transactions");
            HostToQAOptions agentOptions = agentInfo.getInterfaceOptions().hostToQAOptions;
            if ((agentInfo.getInterfaceType().equals(EnumTypes.INTERFACE_TYPE.HOSTTOQA.getValue())) && isNullorEmpty(agentOptions.subInventories)) {
                agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                        "Available Subinventories in the agent options tab is blank or empty.");
                return false;
            }
            List<STGInventoryTransaction> stgInventoryTransactionsList;

            if ((agentInfo.getInterfaceType().equals(EnumTypes.INTERFACE_TYPE.HOSTTOQA.getValue()))) {
                List<String> subInventories = Arrays.asList(agentOptions.subInventories.split(";"));
                stgInventoryTransactionsList = stgInventoryTransactionsDAO.getSTGInventoryTransactions(businessUnit,subInventories);
            } else {
                stgInventoryTransactionsList = stgInventoryTransactionsDAO.getSTGInventoryTransactions(businessUnit,null);
            }

            agentRecordProcessCount = stgInventoryTransactionsList.size();

            for (STGInventoryTransaction stgInvTransaction : stgInventoryTransactionsList) {
                if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                    break;
                }
                uniqueIdentifier = "Inventory Transaction - Organization ID: " + stgInvTransaction.getOrganizationId() +
                        "; Inventory Item ID: " + stgInvTransaction.getInventoryItemId() + "; Part Number: " + stgInvTransaction.getPartNumber();

                String errorMessage = null;
                String logMessage = stgInvTransaction.toString();
                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, logMessage,
                        logs);
                Boolean saveResult = false;
                if(isNullorEmpty(stgInvTransaction.getSerialNumber())) {
                    //Lot Transaction

                    GLotTransactions gInventoryTransaction = gLotTransactionsDAO.getGInvTransactionFromStg(stgInvTransaction);
                    Boolean newRecord = !(gInventoryTransaction.getgLotTransactionsPk() > 0L);

                    if ("D".equals(stgInvTransaction.getTransType()) && !newRecord) {
                        gInventoryTransaction.setrStatus("I");  //Inactivate the commodity in main table
                    }
                    gInventoryTransaction.setHostLastImportDate(stgInvTransaction.getHostLastImportDate());
                    gInventoryTransaction.setHostMrpType(stgInvTransaction.getHostMrpType());
                    gInventoryTransaction.setHostOrganization(stgInvTransaction.getHostOrganization());
                    String[] propertiesToSkip = {"rStatus"};
                    applyOverwriteSettings(logId, agentInfo, stgInvTransaction, gInventoryTransaction, newRecord,
                            new HashMap<>(), propertiesToSkip);
                    gInventoryTransaction.setHostOrganization(stgInvTransaction.getOrganizationId());
                    gInventoryTransaction.setWarehouse(stgInvTransaction.getWarehouse());
                    gInventoryTransaction.setPartNumber(stgInvTransaction.getPartNumber());
                    gInventoryTransaction.setUnitOfMeasure(stgInvTransaction.getUnitOfMeasure());
                    gInventoryTransaction.setPartDesc(stgInvTransaction.getPartDescription());
                    gInventoryTransaction.setPartRevision(stgInvTransaction.getPartRevision());
                    gInventoryTransaction.setSubinventory(stgInvTransaction.getSubinventoryCode());
                    gInventoryTransaction.setLocatorId(stgInvTransaction.getLocatorId());
                    gInventoryTransaction.setLocationDescription(stgInvTransaction.getLocationDescription());
                    gInventoryTransaction.setRow(stgInvTransaction.getRowOrShelf());
                    gInventoryTransaction.setRack(stgInvTransaction.getRack());
                    gInventoryTransaction.setBin(stgInvTransaction.getBin());
                    gInventoryTransaction.setProjectId(stgInvTransaction.getProjectId());
                    gInventoryTransaction.setTaskId(stgInvTransaction.getTaskId());
                    gInventoryTransaction.setPlanningGroup(stgInvTransaction.getPlanningGroup());
                    gInventoryTransaction.setTransactionQuantity(stgInvTransaction.getTransactionQuantity());
                    gInventoryTransaction.setLotNumber(stgInvTransaction.getLotNumber());
                    gInventoryTransaction.setExpirationDate(stgInvTransaction.getLotExpirationDate());
                    gInventoryTransaction.setInvAbbr(stgInvTransaction.getInvAbbr());
                    gInventoryTransaction.setRawInv(stgInvTransaction.getRawInv());
                    gInventoryTransaction.setSubInv(stgInvTransaction.getSubInv());
                    gInventoryTransaction.setComStockInv(stgInvTransaction.getComStockInv());
                    gInventoryTransaction.setCommonStockFl(stgInvTransaction.getCommonStockFl());
                    gInventoryTransaction.setMrpOp(stgInvTransaction.getMrpOp());
                    try {
                        saveResult = gLotTransactionsDAO.saveGLotTransaction(gInventoryTransaction, newRecord);
                    } catch (Exception ex) {
                        saveResult = false;
                        errorMessage = ex.getMessage();
                        logger.error(ex);
                    }
                } else {
                    //Serial Transaction
                    GSnTransactions gSnTransactions = gSnTransactionsDAO.getGSnTransactionFromStg(stgInvTransaction);
                    Boolean newRecord = !(gSnTransactions.getgSnTransactionsPk() > 0L);

                    if ("D".equals(stgInvTransaction.getTransType()) && !newRecord) {
                        gSnTransactions.setrStatus("I");  //Inactivate the commodity in main table
                    }
                    gSnTransactions.setHostLastImportDate(stgInvTransaction.getHostLastImportDate());
                    gSnTransactions.setHostMrpType(stgInvTransaction.getHostMrpType());
                    gSnTransactions.setHostOrganization(stgInvTransaction.getHostOrganization());
                    String[] propertiesToSkip = {"rStatus"};
                    applyOverwriteSettings(logId, agentInfo, stgInvTransaction, gSnTransactions, newRecord,
                            new HashMap<>(), propertiesToSkip); // rstatus
                    gSnTransactions.setHostOrganization(stgInvTransaction.getOrganizationId());
                    gSnTransactions.setWarehouse(stgInvTransaction.getWarehouse());
                    gSnTransactions.setPartNumber(stgInvTransaction.getPartNumber());
                    gSnTransactions.setUnitOfMeasure(stgInvTransaction.getUnitOfMeasure());
                    gSnTransactions.setPartDesc(stgInvTransaction.getPartDescription());
                    gSnTransactions.setPartRevision(stgInvTransaction.getPartRevision());
                    gSnTransactions.setSubinventory(stgInvTransaction.getSubinventoryCode());
                    gSnTransactions.setLocatorId(stgInvTransaction.getLocatorId());
                    gSnTransactions.setLocationDescription(stgInvTransaction.getLocationDescription());
                    gSnTransactions.setRow(stgInvTransaction.getRowOrShelf());
                    gSnTransactions.setRack(stgInvTransaction.getRack());
                    gSnTransactions.setBin(stgInvTransaction.getBin());
                    gSnTransactions.setProjectId(stgInvTransaction.getProjectId());
                    gSnTransactions.setTaskId(stgInvTransaction.getTaskId());
                    gSnTransactions.setPlanningGroup(stgInvTransaction.getPlanningGroup());
                    gSnTransactions.setTransactionQuantity(stgInvTransaction.getTransactionQuantity());
                    gSnTransactions.setLotNumber(stgInvTransaction.getSnProvidedLotNumber());
                    gSnTransactions.setSerialnum(stgInvTransaction.getSerialNumber());
                    gSnTransactions.setInvAbbr(stgInvTransaction.getInvAbbr());
                    gSnTransactions.setRawInv(stgInvTransaction.getRawInv());
                    gSnTransactions.setSubInv(stgInvTransaction.getSubInv());
                    gSnTransactions.setComStockInv(stgInvTransaction.getComStockInv());
                    gSnTransactions.setCommonStockFl(stgInvTransaction.getCommonStockFl());
                    gSnTransactions.setMrpOp(stgInvTransaction.getMrpOp());

                    try {
                        saveResult = gSnTransactionsDAO.saveGSnTransaction(gSnTransactions, newRecord);
                    } catch (Exception ex) {
                        saveResult = false;
                        errorMessage = ex.getMessage();
                        logger.error(ex);
                    }
                }
                stgInvTransaction.setrStatus(saveResult ? "C" : "E");
                ErrorHandler.handleError(ErrorHandler.getStat(saveResult), errorMessage, stgInvTransaction);
                interfaceAgentNotificationService.handleAgentNotifications(stgInvTransaction, uniqueIdentifier, interfaceAgentLogDTO.getAgentNotifications());
                stgInventoryTransactionsDAO.saveInventoryTransaction(stgInvTransaction, false, logId, agentInfo, logs);

            }
            response = true;
        } catch (Exception e) {
            logExceptionForAgent(e, "InterfaceToTipQaDataService.processInventoryTransactions", uniqueIdentifier, interfaceAgentLogDTO);
        } finally {
            completeAgentLogForAgent("Inventory Transactions", agentRecordProcessCount, interfaceAgentLogDTO);
        }
        return response;
    }
/*
    private Boolean processSnTransaction(String businessUnit, AgentInfoDTO agentInfo, long logId) throws Exception {
        Boolean response = false;
        List<AgentLogDTO> logs = new ArrayList<>();

        try {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                    "Started SnTransaction");
            List<StgSnTransactions> stgSnTransactionsList = stgSnTransactionsDAO.getSnTransactions(businessUnit);
            for (StgSnTransactions snTransactions : stgSnTransactionsList) {
                String errorMessage = null;
                String logMessage = String.format(
                        "Lot Transcation Record: Part Number: %s, Quantity: %s, " + "Lot Code: %s, Warehouse: %s, " + "Subinventory: %s",
                        snTransactions.getPartNumber(), snTransactions.getTransactionQuantity(),
                        snTransactions.getSerialnum(), snTransactions.getWarehouse(), snTransactions.getSubinventory());
                agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, logMessage,
                        logs);
                GSnTransactions gSnTransactions = gSnTransactionsDAO.getGSnTransactionFromStg(snTransactions);
                Boolean newRecord = !(gSnTransactions.getgSnTransactionsPk() > 0L);

                if ("D".equals(snTransactions.getTransType()) && !newRecord) {
                    gSnTransactions.setrStatus("I");  //Inactivate the commodity in main table
                }
                gSnTransactions.setHostLastImportDate(snTransactions.getHostLastImportDate());
                gSnTransactions.setHostMrpType(snTransactions.getHostMrpType());
                gSnTransactions.setHostOrganization(snTransactions.getHostOrganization());
                String[] propertiesToSkip = {"rStatus"};
                applyOverwriteSettings(logId, agentInfo, snTransactions, gSnTransactions, newRecord,
                        new HashMap<>(), propertiesToSkip); // rstatus
                Boolean saveResult = false;
                try {
                    saveResult = gSnTransactionsDAO.saveGSnTransaction(gSnTransactions, newRecord);
                } catch (Exception ex) {
                    saveResult = false;
                    errorMessage = ex.getMessage();
                    logger.error(ex);
                }
                snTransactions.setrStatus(saveResult ? "C" : "E");
                ErrorHandler.handleError(ErrorHandler.getStat(saveResult), errorMessage, snTransactions);
                stgSnTransactionsDAO.saveSnTransaction(snTransactions, false, logId, agentInfo, logs);

            }
            response = true;
        } catch (Exception e) {
            String stackTrace = AgentUtil.getStackTraceMessage(e);
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceToTipQaDAO.processSnTransaction Exception: " + e.getMessage(), logs, stackTrace);
            logger.error(e);
        } finally {
            agentLog.pushAgentLog(logs, true);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                    "Completed SnTransactions");
        }
        return response;
    }

    private Boolean processLotTransaction(String businessUnit, AgentInfoDTO agentInfo, long logId) throws Exception {
        Boolean response = false;
        List<AgentLogDTO> logs = new ArrayList<>();
        int agentRecordProcessCount = 0;
        try {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                    "Started LotTransaction");
            List<StgLotTransactions> stgLotTransactionsList = stgLotTransactionsDAO.getLotTransactions(businessUnit);
            if(stgLotTransactionsList != null) {
                agentRecordProcessCount = stgLotTransactionsList.size();
            }
            for (StgLotTransactions lotTransactions : stgLotTransactionsList) {
                String errorMessage = null;
                String logMessage = String.format(
                        "LotTransaction Record Part Number: %s, Quantity: %s, " + "Lot Code: %s, Lot Expiration Date:" +
                         " %s, Warehouse: %s, " + "Subinventory: %s",
                        lotTransactions.getPartNumber(), lotTransactions.getTransactionQuantity(),
                        lotTransactions.getLotNumber(), String.valueOf(lotTransactions.getExpirationDate()),
                        lotTransactions.getWarehouse(), lotTransactions.getSubinventory());

                agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, logMessage,
                        logs);
                GLotTransactions gLotTransactions = gLotTransactionsDAO.getGLotTransactionFromStg(lotTransactions);
                Boolean newRecord = !(gLotTransactions.getgLotTransactionsPk() > 0L);

                if ("D".equals(lotTransactions.getTransType()) && !newRecord) {
                    gLotTransactions.setrStatus("I");  //Inactivate the commodity in main table
                }
                gLotTransactions.setHostLastImportDate(lotTransactions.getHostLastImportDate());
                gLotTransactions.setHostMrpType(lotTransactions.getHostMrpType());
                gLotTransactions.setHostOrganization(lotTransactions.getHostOrganization());
                String[] propertiesToSkip = {"rStatus"};
                applyOverwriteSettings(logId, agentInfo, lotTransactions, gLotTransactions, newRecord,
                        new HashMap<>(), propertiesToSkip);
                Boolean saveResult = false;
                try {
                    saveResult = gLotTransactionsDAO.saveGLotTransaction(gLotTransactions, newRecord);
                } catch (Exception ex) {
                    saveResult = false;
                    errorMessage = ex.getMessage();
                    logger.error(ex);
                }
                lotTransactions.setrStatus(saveResult ? "C" : "E");
                ErrorHandler.handleError(ErrorHandler.getStat(saveResult), errorMessage, lotTransactions);
                stgLotTransactionsDAO.saveLotTransaction(lotTransactions, false, logId, agentInfo, logs);

            }
            response = true;
        } catch (Exception e) {
            String stackTrace = AgentUtil.getStackTraceMessage(e);
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceToTipQaDAO.processLotTransaction Exception: " + e.getMessage(), logs, stackTrace);
            logger.error(e);
        } finally {
            agentLog.pushAgentLog(logs, true);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                    "Completed LotTransactions");
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                    agentRecordProcessCount + " Records have been processed by the LotTransactions Agent");
        }
        return response;
    }*/

    int updateUlRevForExistingLowerLevelBom(Map<String, Boolean> processedLowerBomRecordMap, SnBomUpper snBomUpper,
                                            BigDecimal previousUlRev) {
        int numberOfAddedLower = 0;


        List<SnBomLower> snBomLowers = itemDAO.getBomLower(snBomUpper.getUlsn(), previousUlRev,
                snBomUpper.getBusinessUnit());

        if (snBomUpper.getUlRev().compareTo(BigDecimal.ONE) == 0) {
            return 0;
        }

        for (SnBomLower snBomLower : snBomLowers) {
            String bomLowerKey = stgBomDAO.getKeyForLowerBomMap(snBomUpper, previousUlRev, snBomLower.getHostItemid(),
                    null, snBomLower);

            if (!processedLowerBomRecordMap.containsKey(bomLowerKey)) {
                snBomLower.setUlRev(snBomUpper.getUlRev());
                stgBomDAO.saveOrUpdate(snBomLower);
                numberOfAddedLower++;

            }
        }

        return numberOfAddedLower;
    }

    void updateUlRevForExistingLowerLevelBom(Map<String, Boolean> processedLowerBomRecordMap, SnBomUpper snBomUpper,
                                             BigDecimal previousUlRev, Map<String, Integer> countMap) {
        List<SnBomLower> snBomLowersFromDb = itemDAO.getBomLower(snBomUpper.getUlsn(), previousUlRev,
                snBomUpper.getBusinessUnit());

        List<SnBomLower> snBomLowers = snBomLowersFromDb.stream().filter(
                data -> !"N/A".equals(data.getLlRefDesignator())).collect(Collectors.toList());
        snBomLowers.addAll(
                snBomLowersFromDb.stream().filter(data -> (("N/A").equals(data.getLlRefDesignator()))).collect(
                        Collectors.toList()));

        if (snBomUpper.getUlRev().compareTo(BigDecimal.ONE) == 0) {
            return;
        }

        for (SnBomLower snBomLower : snBomLowers) {
            String bomLowerKey = stgBomDAO.getKeyForLowerBomMap(snBomUpper, previousUlRev, snBomLower.getHostItemid(),
                    null, snBomLower);

            if (!processedLowerBomRecordMap.containsKey(bomLowerKey)) {
                String countingKey = stgBomDAO.getKeyForCountingLowerBomMap(snBomUpper, null, snBomLower,
                        snBomLower.getHostItemid());
                snBomLower.setUlRev(snBomUpper.getUlRev());
                if (countMap.containsKey(countingKey) && countMap.get(countingKey) <= 0) {
                    swapWithNonRefDegLLRecord(snBomUpper, previousUlRev, snBomLower);
                    continue;
                }
                stgBomDAO.saveOrUpdate(snBomLower);
                if (countMap.containsKey(countingKey)) {
                    countMap.put(countingKey, countMap.get(countingKey) - 1);
                }
            }
        }
    }

    private void swapWithNonRefDegLLRecord(SnBomUpper snBomUpper, BigDecimal previousUlRev, SnBomLower snBomLower) {
        if (snBomLower.getLlRefDesignator() != null && !"N/A".equals(snBomLower.getLlRefDesignator())) {
            List<SnBomLower> updatedNonRefDegSnBomLowerList = itemDAO.getBomLower(snBomUpper.getUlsn(),
                    snBomUpper.getUlRev(), snBomUpper.getBusinessUnit()).stream().filter(
                    data -> data.getLlRefDesignator().equals("N/A")).collect(Collectors.toList());
            if (updatedNonRefDegSnBomLowerList.size() <= 0) {
                return;
            }
            SnBomLower updatedNonRefDegSnBomLower = updatedNonRefDegSnBomLowerList.get(0);
            updatedNonRefDegSnBomLower.setUlRev(previousUlRev);
            stgBomDAO.saveOrUpdate(updatedNonRefDegSnBomLower);
            stgBomDAO.saveOrUpdate(snBomLower);
        }
    }

    private void insertNewAcIdAssociation(String loginId, String association,
                                          EnumTypes.ASSOCIATION_TYPE associationType, long logId,
                                          AgentInfoDTO agentInfo, List<AgentLogDTO> logs) throws SQLException {
        if (!isNull(association)) {
            AcIdAssociation acIdAssociation = accessControlDAO.getLoginAssociation(association,
                    associationType.getValue());
            if (acIdAssociation == null) {
                acIdAssociation = new AcIdAssociation();
                acIdAssociation.setLoginid(loginId);
                acIdAssociation.setAssociation(association);
                acIdAssociation.setAssociationType(associationType.getValue());
                acIdAssociation.setWhoModified(EnumTypes.LOG_MESSAGE.SYSTEM.getValue());
                acIdAssociation.setDateModified(dateUtils.getDateTime());
                accessControlDAO.addOrDeleteAcIdAssociation(acIdAssociation, true);
            } else {
                String errorMessage =
 "Duplicate Association value (" + association + ", " + associationType.getValue() + ", " + ") " +
                  "Association Type";

                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.WARNING,
                        errorMessage, logs);
            }
        }
    }

    private void insertNewAcIdSecgroupRelation(String loginId, String dfltSecGroup, String businessUnit) throws SQLException {
        AcSecurityGroup acSecurityGroup = securityDAO.getSecurityGroup(dfltSecGroup, businessUnit);
        if(acSecurityGroup != null && !isNull(acSecurityGroup)) {
            AcIdSecgrpRel exRelation = securityDAO.getAcIdSecgrpRel(businessUnit, loginId, dfltSecGroup);
            if(exRelation == null || isNull(exRelation)) {
                AcIdSecgrpRel secGrpRel = new AcIdSecgrpRel();
                secGrpRel.setLoginid(loginId);
                secGrpRel.setBusinessUnit(businessUnit);
                secGrpRel.setDateModified(dateUtils.getDateTime());
                secGrpRel.setRecordStatus("ADDED");
                secGrpRel.setAllowMaintainPublicGrids("F");
                secGrpRel.setSecurityGroup(dfltSecGroup);
                secGrpRel.setPrimarySecGroup("T");
                secGrpRel.setWhoModified(EnumTypes.LOG_MESSAGE.SYSTEM.getValue());
                accessControlDAO.saveLoginIdSecurityGroupData(secGrpRel);
            }
        }
    }

    public void addWarehouse(String businessUnit, String warehouse, String location,
                             GBusinessUnit businessUnitObject) throws Exception {
        GWarehouse gWarehouse = new GWarehouse();
        gWarehouse.setBusinessUnit(businessUnit);
        gWarehouse.setLocation(location);
        gWarehouse.setWarehouse(warehouse);
        gWarehouse.setRStatus("A");
        gWarehouse.setReasonCdScrap(businessUnitObject.getReasonCdScrap());
        gWarehouse.setReasonCdReject(businessUnitObject.getReasonCdReject());
        gWarehouse.setReasonCdDestroy(businessUnitObject.getReasonCdDestroy());
        gWarehouse.setReqBaanAutomation("F");
        gWarehouse.setAutoCompleteReceiver("F");
        gWarehouse.setCostpointLeftpadRisn("F");
        warehouseDAO.saveOrUpdateWarehouseRecord(gWarehouse, true);
    }

    public Boolean processAgentReceiverStock(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        Boolean response = false;
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        List<AgentLogDTO> logs = interfaceAgentLogDTO.getLogs();
        String businessUnit = agentInfo.getBusinessUnit();
        long logId = interfaceAgentLogDTO.getLogId();
        int agentRecordProcessCount = 0;
        String uniqueIdentifier = "";
        try {
            agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                    "Started Receiver Stock");
            List<StgReceiverStock> stgReceiverStockList = stgReceiverStockDAO.getStgReceiverStockList(businessUnit,
                    "A");
            if(stgReceiverStockList != null) {
                agentRecordProcessCount = stgReceiverStockList.size();
            }
            for (StgReceiverStock stgReceiverStock : stgReceiverStockList) {
                if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                    break;
                }
                uniqueIdentifier = "Reciever Stock record - Reciever Num: " + stgReceiverStock.getReceiverNum();

                String errorMessage = null;
                RiRecord riRecord = riRecordDAO.getRiRecordByReceiver(stgReceiverStock.getReceiverNum(),
                        stgReceiverStock.getBusinessUnit());
                if (riRecord == null) {
                    errorMessage =
                     "IRT-01 No Receiver record (RI_RECORD) found for RECEIVER_NUM: " + stgReceiverStock.getReceiverNum();
                    agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                            errorMessage, logs);
                    saveStgReceiverStock(stgReceiverStock, false, false, errorMessage, agentInfo, logId, logs);
                    interfaceAgentNotificationService.handleAgentNotifications(stgReceiverStock, uniqueIdentifier, interfaceAgentLogDTO.getAgentNotifications());
                    continue;
                }
                if (!lockRiRecord(riRecord, businessUnit)) {
                    errorMessage =
                     "Cannot Lock Receiver Record for Update. Business Unit = " + stgReceiverStock.getBusinessUnit() + " Receiver Number = " + stgReceiverStock.getReceiverNum() + " Receiver Stock Seq. = " + stgReceiverStock.getStgReceiverStockId();
                    agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                            errorMessage, logs);
                    saveStgReceiverStock(stgReceiverStock, false, false, errorMessage, agentInfo, logId, logs);
                    interfaceAgentNotificationService.handleAgentNotifications(stgReceiverStock, uniqueIdentifier, interfaceAgentLogDTO.getAgentNotifications());
                    continue;
                }
                try {
                    if ("D".equals(stgReceiverStock.getTransType())) {
                        riRecord.setRStatus("I");
                    } else {
                        riRecord.setRStatus("A");
                    }
                    if ((BigDecimal.ZERO).compareTo(stgReceiverStock.getQtyStocked()) == 0) {
                        errorMessage =
                                "IRT-10 Stock Quantity is zero (RECEIVER_NUM: " + stgReceiverStock.getReceiverNum() + ")";
                        agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                                errorMessage, logs);
                        saveStgReceiverStock(stgReceiverStock, false, false, errorMessage, agentInfo, logId, logs);
                        interfaceAgentNotificationService.handleAgentNotifications(stgReceiverStock, uniqueIdentifier, interfaceAgentLogDTO.getAgentNotifications());
                        continue;
                    }
                    boolean setQty = setQtyStockToRiRecord(riRecord, stgReceiverStock, agentInfo, logId, errorMessage,
                            logs);
                    interfaceAgentNotificationService.handleAgentNotifications(stgReceiverStock, uniqueIdentifier, interfaceAgentLogDTO.getAgentNotifications());
                    if (!setQty) {
                        continue;
                    }
                    Boolean saveResult = true;
                    try {
                        riRecord.setRevision(riRecord.getRevision() + 1);
                        riRecord.setDateModified(dateUtils.getCurrentUTCDate());
                        riRecord.setWhoModified(EnumTypes.LOG_MESSAGE.SYSTEM.getValue());
                        riRecordDAO.UpdateSIRecord(riRecord);
                    } catch (Exception e) {
                        saveResult = false;
                        errorMessage = e.getMessage();
                        logger.error(e);
                    }
                    stgReceiverStock.setHostLastImportDate(dateUtils.getCurrentUTCDate());
                    saveStgReceiverStock(stgReceiverStock, false, saveResult, errorMessage, agentInfo, logId, logs);
                    interfaceAgentNotificationService.handleAgentNotifications(stgReceiverStock, uniqueIdentifier, interfaceAgentLogDTO.getAgentNotifications());
                } catch (Exception e) {
                    logger.error(e);
                } finally {
                    unlockRiRecord(riRecord, businessUnit);
                }
            }
            response = true;
        } catch (Exception e) {
            logExceptionForAgent(e, "InterfaceToTipQaDataService.processAgentReceiver", uniqueIdentifier, interfaceAgentLogDTO);

        } finally {
           completeAgentLogForAgent("Reciever Stock", agentRecordProcessCount, interfaceAgentLogDTO);
        }
        return response;
    }

    private boolean setQtyStockToRiRecord(RiRecord riRecord, StgReceiverStock stgReceiverStock, AgentInfoDTO agentInfo,
                                          long logId, String errorMessage, List<AgentLogDTO> logs) {
        boolean response = true;
        BigDecimal riQtyStocked = (riRecord.getQtyStocked() != null) ? riRecord.getQtyStocked() : BigDecimal.ZERO;
        BigDecimal updatedRiQtyStocked;
        if ("I".equals(riRecord.getRStatus())) {
            updatedRiQtyStocked = riQtyStocked.subtract(stgReceiverStock.getQtyStocked());
            if (updatedRiQtyStocked.compareTo(BigDecimal.ZERO) >= 0) {
                riRecord.setQtyStocked(updatedRiQtyStocked);
            } else {
                errorMessage =
                 "IRT-11 Quantity in Stock can not be less than zero (RECEIVER_NUM: " + stgReceiverStock.getReceiverNum() + ")";
                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, errorMessage,
                        logs);
                try {
                    saveStgReceiverStock(stgReceiverStock, false, false, errorMessage, agentInfo, logId, logs);
                } catch (Exception e) {
                    logger.error(e);
                } finally {
                    response = false;
                }
            }
        } else if ("A".equals(riRecord.getRStatus())) {
            BigDecimal riQtyAccepted = (riRecord.getQtyAccepted() != null) ? riRecord.getQtyAccepted() :
            BigDecimal.ZERO;
            if (riQtyAccepted.compareTo(BigDecimal.ZERO) > 0) {
                updatedRiQtyStocked = riQtyStocked.add(stgReceiverStock.getQtyStocked());
                if (riQtyAccepted.compareTo(updatedRiQtyStocked) >= 0) {
                    riRecord.setQtyStocked(updatedRiQtyStocked);
                } else {
                    errorMessage = "IRT-12 Quantity in Stock can not be greater than Accepted Quantity (RECEIVER_NUM:" +
                     " " + stgReceiverStock.getReceiverNum() + ")";
                    agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                            errorMessage, logs);
                    try {
                        saveStgReceiverStock(stgReceiverStock, false, false, errorMessage, agentInfo, logId, logs);
                    } catch (Exception e) {
                        logger.error(e);
                    } finally {
                        response = false;
                    }
                }
            } else {
                errorMessage = "IRT-13 Quantity in Stock can not be updated due to insufficient Accepted Quantity on " +
                 "the Receiver (RECEIVER_NUM: " + stgReceiverStock.getReceiverNum() + ")";
                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, errorMessage,
                        logs);
                try {
                    saveStgReceiverStock(stgReceiverStock, false, false, errorMessage, agentInfo, logId, logs);
                } catch (Exception e) {
                    logger.error(e);
                } finally {
                    response = false;
                }
            }
        }
        return response;
    }

    private void saveStgReceiverStock(StgReceiverStock stgReceiverStock, boolean newRecord, boolean saveResult,
                                      String errorMessage, AgentInfoDTO agentInfo, long logId,
                                      List<AgentLogDTO> logs) throws Exception {

        try {
            stgReceiverStock.setrStatus(saveResult ? "C" : "E");
            ErrorHandler.handleError(ErrorHandler.getStat(saveResult), errorMessage, stgReceiverStock);
            stgReceiverStockDAO.saveStgReceiverStock(stgReceiverStock, newRecord, logId, agentInfo, logs);
        } catch (Exception e) {
            logger.error(e);
        }
    }

    private boolean lockRiRecord(RiRecord riRecord, String businessUnit) {
        boolean response = false;
        RecordLockingResponseDTO recordLockResponseDTO = null;
        try {
            recordLockResponseDTO = recordLockingService.lockRecord(riRecord.getRisn(), "RI",
                    EnumTypes.LOG_MESSAGE.SYSTEM.getValue(), businessUnit, false);
            if (recordLockResponseDTO != null) {
                response = recordLockResponseDTO.isSuccess();
            }
        } catch (Exception e) {
            logger.error(e);
        }
        return response;
    }

    private void unlockRiRecord(RiRecord riRecord, String businessUnit) {
        try {
            recordLockingService.unLockRecord(riRecord.getRisn(), "RI", EnumTypes.LOG_MESSAGE.SYSTEM.getValue(),
                    businessUnit);
        } catch (Exception e) {
            logger.error(e);
        }
    }

    public Boolean processAgentSpecificCriteria(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        Boolean response = false;
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        List<AgentLogDTO> logs = interfaceAgentLogDTO.getLogs();
        String businessUnit = agentInfo.getBusinessUnit();
        long logId = interfaceAgentLogDTO.getLogId();
        int agentRecordProcessCount = 0;
        String uniqueIdentifier = "";

        try {
            agentLog.addNextAgentLogForced(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Specific Criteria1",
                    logs);
            List<StgSpecificCriteria> stgSpecificCriteriaList = stgSpecificCriteriaDAO.getStgSpecificCriteriaList(
                    businessUnit, "A");
            GBusinessUnit gbusinessUnit = businessUnitDAO.getGBusinessUnit(businessUnit);
            if(stgSpecificCriteriaList != null) {
                agentRecordProcessCount = stgSpecificCriteriaList.size();
            }
            for (StgSpecificCriteria stgSpecificCriteria : stgSpecificCriteriaList) {
                if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                    break;
                }
                uniqueIdentifier = "Specific Criteria record - Crit Code: " + stgSpecificCriteria.getCritCode();

                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, uniqueIdentifier, logs);
                String errorMessage = null;
                Boolean saveResult = true;
                ResponseDTO<Boolean> responseDTO = new ResponseDTO<>();
                boolean createOrUpdate = false;
                IpCriteria ipCriteria = new IpCriteria();
                RiCriteria riCriteria = new RiCriteria();

                // Setting default values for new record which is populate when we create new record from UI
                ipCriteria.setPreloadQtyType("1");
                ipCriteria.setIsReviewTextRevised("F");
                ipCriteria.setValidateAlphanumVal("F");
                ipCriteria.setConfigurationReportable("F");
                riCriteria.setPreloadQtyType("1");

                if (stgSpecificCriteria.getAppliesToIp().equals("T")) {
                    List<IpCriteria> ipCriteriaList = inspectionDAO.getIpCriteriaForGenericIntf(
                            stgSpecificCriteria.getCritCode(), stgSpecificCriteria.getBusinessUnit(),
                            stgSpecificCriteria.getPartNumber(), stgSpecificCriteria.getPartRevision());

                    if (ipCriteriaList.isEmpty()) {
                        if (!isNullorEmpty(gbusinessUnit.getParentBu())) {
                            List<IpCriteria> ipCriterias = inspectionDAO.getIpCriteriaForGenericIntf(
                                    stgSpecificCriteria.getCritCode(), gbusinessUnit.getParentBu(),
                                    stgSpecificCriteria.getPartNumber(), stgSpecificCriteria.getPartRevision());

                            if (!ipCriterias.isEmpty()) {
                                errorMessage =
                                        "Record exist into MBU for Specific Criteria: " + stgSpecificCriteria.getCritCode();
                                saveResult = false;
                            } else {
                                createOrUpdate = true;
                            }
                        } else {
                            createOrUpdate = true;
                        }
                    } else if (ipCriteriaList.size() > 1) {
                        errorMessage =
                         "Multiple Record found for Specific Criteria: " + stgSpecificCriteria.getCritCode();
                        saveResult = false;
                    } else {
                        createOrUpdate = true;
                        ipCriteria = ipCriteriaList.get(0);
                    }

                    if (createOrUpdate) {
                        responseDTO = updateOrCreateStgToIpCriteria(ipCriteria.getIpCriteriaPk() == 0, ipCriteria,
                                stgSpecificCriteria, logId, agentInfo);
                        saveResult = responseDTO.getData();
                        errorMessage = responseDTO.getMessage();
                    }
                    if (!isNullorEmpty(errorMessage)) {
                        agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                                errorMessage, logs);
                    }
                }
                if (stgSpecificCriteria.getAppliesToRi().equals("T")) {
                    List<RiCriteria> riCriteriaList = riCriteriaDAO.getRiCriteriaForGenericIntf(
                            stgSpecificCriteria.getCritCode(), stgSpecificCriteria.getBusinessUnit(),
                            stgSpecificCriteria.getPartNumber(), stgSpecificCriteria.getPartRevision(),
                            stgSpecificCriteria.getSupplier(), (gbusinessUnit != null && ("T").equals(
                                    gbusinessUnit.getActivateSupplierBySiteCode())) ?
                                     stgSpecificCriteria.getSiteCode() : null,
                            stgSpecificCriteria.getManufacturer(), stgSpecificCriteria.getPoNumber(),
                            stgSpecificCriteria.getPoLine());

                    if (riCriteriaList.isEmpty()) {
                        if (!isNullorEmpty(gbusinessUnit.getParentBu())) {
                            List<RiCriteria> riCriterias = riCriteriaDAO.getRiCriteriaForGenericIntf(
                                    stgSpecificCriteria.getCritCode(), gbusinessUnit.getParentBu(),
                                    stgSpecificCriteria.getPartNumber(), stgSpecificCriteria.getPartRevision(),
                                    stgSpecificCriteria.getSupplier(), (gbusinessUnit != null && ("T").equals(
                                            gbusinessUnit.getActivateSupplierBySiteCode())) ?
stgSpecificCriteria.getSiteCode() : null,
                                    stgSpecificCriteria.getManufacturer(), stgSpecificCriteria.getPoNumber(),
                                    stgSpecificCriteria.getPoLine());

                            if (!riCriterias.isEmpty()) {
                                errorMessage =
                                 "Record exist into MBU For Specific Criteria: " + stgSpecificCriteria.getCritCode();
                                saveResult = false;
                            } else {
                                createOrUpdate = true;
                            }
                        } else {
                            createOrUpdate = true;
                        }

                    } else if (riCriteriaList.size() > 1) {
                        errorMessage =
                         "Multiple Record found for Specific Criteria: " + stgSpecificCriteria.getCritCode();
                        saveResult = false;
                    } else {
                        createOrUpdate = true;
                        riCriteria = riCriteriaList.get(0);
                    }

                    if (createOrUpdate) {
                        responseDTO = updateOrCreateStgToRiCriteria(riCriteria.getRiCriteriaPk() == 0, riCriteria,
                                stgSpecificCriteria, logId, agentInfo);
                        saveResult = responseDTO.getData();
                        errorMessage = responseDTO.getMessage();
                    }
                    if (!isNullorEmpty(errorMessage)) {
                        agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                                errorMessage, logs);
                    }
                }
                stgSpecificCriteria.setHostLastImportDate(dateUtils.getCurrentUTCDate());
                stgSpecificCriteria.setrStatus(saveResult ? "C" : "E");
                ErrorHandler.handleError(ErrorHandler.getStat(saveResult), errorMessage, stgSpecificCriteria);
                interfaceAgentNotificationService.handleAgentNotifications(stgSpecificCriteria, uniqueIdentifier, interfaceAgentLogDTO.getAgentNotifications());
                stgSpecificCriteriaDAO.saveStgSpecificCriteria(stgSpecificCriteria, false, logId, agentInfo, logs);
            }
        } catch (Exception e) {
            logExceptionForAgent(e, "InterfaceToTipQaDataService.processAgentSpecificCriteria", uniqueIdentifier, interfaceAgentLogDTO);
        } finally {
            completeAgentLogForAgent("Specific Criteria", agentRecordProcessCount, interfaceAgentLogDTO);
        }
        return response;
    }

    private SaveIpCriteriaRequestDTO prepareSaveIpCriteriaRequestDTO(boolean isNew, IpCriteria ipCriteria) {
        SaveIpCriteriaRequestDTO requestDTO = new SaveIpCriteriaRequestDTO();
        requestDTO.setCritRecord(ipCriteria);
        requestDTO.setBusinessUnit(ipCriteria.getBusinessUnit());
        requestDTO.setIsCreating(isNew);
        requestDTO.setIsUpdating(!isNew);
        return requestDTO;
    }

    private SaveDeleteRiSpecCritRequestDTO prepareSaveDeleteRiSpecCritRequestDTO(boolean isNew, RiCriteria riCriteria,
                                                                                 StgSpecificCriteria stgSpecificCritera) {
        SaveDeleteRiSpecCritRequestDTO requestDTO = new SaveDeleteRiSpecCritRequestDTO();
        requestDTO.setCritRecord(riCriteria);
        requestDTO.setBusinessUnit(riCriteria.getBusinessUnit());
        if("A".equals(stgSpecificCritera.getTransType()) || "U".equals(stgSpecificCritera.getTransType())) {
            if(isNew) {
                requestDTO.setIsCreating(true);
            } else {
                requestDTO.setIsUpdating(true);
            }
        } else if("D".equals(stgSpecificCritera.getTransType())) {
            if(isNew) {
                requestDTO.setIsCreating(true);
            } else  {
                requestDTO.setIsDeleting(true);
            }
        }
        return requestDTO;
    }

    private ResponseDTO<Boolean> updateOrCreateStgToIpCriteria(boolean isNew, IpCriteria ipCriteria,
                                                               StgSpecificCriteria stgSpecificCriteria, long logId,
                                                               AgentInfoDTO agentInfo) {
        ResponseDTO<Boolean> response = new ResponseDTO<>();
        response.setData(true);
        try {
            if (stgSpecificCriteria.getTransType().equals("D") && !isNew) {
                inspectionDAO.deleteIpCriteria(ipCriteria);
                return response;
            }

            List<String> propertiesToSkipList = new ArrayList();
            propertiesToSkipList.add("ipCriteriaPk");
            propertiesToSkipList.add("critSn");
            propertiesToSkipList.add("critRev");

            //Ignoring these fields because in base table these fields are not nullable
            //For existing item this could be overwrite by null value.
            //For new item these fields default value is setting from inspectionService
            // .saveIpCriteriaForMaintenanceScreen(...) method
            if (isNullorEmpty(stgSpecificCriteria.getPartNumber())) {
                propertiesToSkipList.add("partNumber");
            }

            if (isNullorEmpty(stgSpecificCriteria.getOperationCode())) {
                propertiesToSkipList.add("operationCode");
            }

            if (isNullorEmpty(stgSpecificCriteria.getProcessCode())) {
                propertiesToSkipList.add("processCode");
            }

            if (isNullorEmpty(stgSpecificCriteria.getPreloadQtyType())) {
                propertiesToSkipList.add("preloadQtyType");
            }

            String[] propertiesToSkip = propertiesToSkipList.toArray(new String[0]);
            applyOverwriteSettings(logId, agentInfo, stgSpecificCriteria, ipCriteria, isNew, new HashMap<>(),
                    propertiesToSkip);

            String instructionText = stgSpecificCriteria.getInstructionText();
            if (!isNullorEmpty(instructionText)) {
                ipCriteria.setIsInstTextRevised("T");
                ipCriteria.setInstText(instructionText);
            }

            SaveIpCriteriaRequestDTO requestDTO = prepareSaveIpCriteriaRequestDTO(isNew, ipCriteria);
            try {
                SaveIpCriteriaRequestDTO responseDTO = inspectionService.saveIpCriteriaForMaintenanceScreen(requestDTO,
                        true);
                if (!isNullorEmpty(responseDTO.getMessage())) {
                    response.setMessage(PropertyUtil.getString(responseDTO.getMessage()));
                    response.setData(false);
                    logger.error(responseDTO.getMessage());
                }
            } catch (Exception e) {
                response.setMessage(e.getMessage());
                response.setData(false);
            } catch (Throwable th) {
                response.setMessage(th.getMessage());
                response.setData(false);
            }
        } catch (IOException | SQLException ex) {
            response.setMessage(ex.getMessage());
            response.setData(false);
        } catch (Exception ex) {
            response.setMessage(ex.getMessage());
            response.setData(false);
        }
        return response;
    }

    private ResponseDTO<Boolean> updateOrCreateStgToRiCriteria(boolean isNew, RiCriteria riCriteria,
                                                               StgSpecificCriteria stgSpecificCriteria, long logId,
                                                               AgentInfoDTO agentInfo) {
        ResponseDTO<Boolean> response = new ResponseDTO<>();
        response.setData(true);
        try {
            if (stgSpecificCriteria.getTransType().equals("D")) {
                riCriteria.setRStatus("I");
            } else {
                riCriteria.setRStatus("A");
            }

            List<String> propertiesToSkipList = new ArrayList();
            propertiesToSkipList.add("riCriteriaPk");
            propertiesToSkipList.add("critSn");
            propertiesToSkipList.add("critRev");
            propertiesToSkipList.add("rStatus");
            if (isNullorEmpty(stgSpecificCriteria.getPreloadQtyType())) {
                propertiesToSkipList.add("preloadQtyType");
            }

            String[] propertiesToSkip = propertiesToSkipList.toArray(new String[0]);
            applyOverwriteSettings(logId, agentInfo, stgSpecificCriteria, riCriteria, isNew, new HashMap<>(),
                    propertiesToSkip);

            String instructionText = stgSpecificCriteria.getInstructionText();
            if (!isNullorEmpty(instructionText)) {
                riCriteria.setIsInstTextRevised("T");
                riCriteria.setInstText(instructionText);
            }
            SaveDeleteRiSpecCritRequestDTO requestDTO = prepareSaveDeleteRiSpecCritRequestDTO(isNew, riCriteria, stgSpecificCriteria);
            try {
                SaveDeleteRiSpecCritRequestDTO responseDTO = null;

                responseDTO = receivingInspectionCodeMaintenanceService.saveUpdateDeleteRiSpecCriteria(
                        requestDTO, true);

                if(!isNullorEmpty(responseDTO.getMessage()) && requestDTO.getMessage().equals("DEACTIVE_RI_SPEC_CRIT_EXIST")) {
                    requestDTO.setIsCreating(false);
                    requestDTO.setIsReactivating(true);
                    requestDTO.setMessage(null);
                    requestDTO.setMessageType(null);
                    responseDTO = receivingInspectionCodeMaintenanceService.saveUpdateDeleteRiSpecCriteria(
                            requestDTO, true);
                    if(isNullorEmpty(responseDTO.getMessage())) {
                        requestDTO.setIsReactivating(false);
                        requestDTO.setIsUpdating(true);
                        requestDTO.getCritRecord().setRStatus("A");
                        responseDTO = receivingInspectionCodeMaintenanceService.saveUpdateDeleteRiSpecCriteria(
                                requestDTO,true);
                    }

                }

                if (!isNullorEmpty(responseDTO.getMessage())) {
                    response.setMessage(PropertyUtil.getString(responseDTO.getMessage()));
                    response.setData(false);
                    logger.error(responseDTO.getMessage());
                }
            } catch (Exception e) {
                response.setMessage(e.getMessage());
                response.setData(false);
            } catch (Throwable th) {
                response.setMessage(th.getMessage());
                response.setData(false);
            }
            return response;
        } catch (IOException | SQLException ex) {
            response.setMessage(ex.getMessage());
            response.setData(false);
        }
        return response;
    }

    public Boolean processAgentGTCalibration(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        Boolean response = false;
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        List<AgentLogDTO> logs = interfaceAgentLogDTO.getLogs();
        String businessUnit = agentInfo.getBusinessUnit();
        long logId = interfaceAgentLogDTO.getLogId();
        int agentRecordProcessCount = 0;
        String uniqueIdentifier = "";

        try {
            agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                    "Started GTCalibration");
            List<StgGtCalRecord> stgCalibrationToBeProcessedList = stgGtCalRecordDAO.getStgCalRecord(businessUnit);
            if(stgCalibrationToBeProcessedList != null) {
                agentRecordProcessCount = stgCalibrationToBeProcessedList.size();
            }
            for (StgGtCalRecord stgCalRecord : stgCalibrationToBeProcessedList) {
                if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                    break;
                }
                uniqueIdentifier = "GT Calibration record - Tool Num: " + stgCalRecord.getToolNum();
                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, uniqueIdentifier, logs);
                processStgCalItem(stgCalRecord, businessUnit, agentInfo, logId, logs);
                interfaceAgentNotificationService.handleAgentNotifications(stgCalRecord, uniqueIdentifier, interfaceAgentLogDTO.getAgentNotifications());
            }
            response = true;

        } catch (Exception e) {
            logExceptionForAgent(e, "InterfaceToTipQaDataService.processAgentGTCalibration", uniqueIdentifier, interfaceAgentLogDTO);
        } finally {
            completeAgentLogForAgent("GTCalibration", agentRecordProcessCount, interfaceAgentLogDTO);
        }
        return response;
    }

    private void processStgCalItem(StgGtCalRecord stgCalRecord, String businessUnit, AgentInfoDTO agentInfo, long logId,
                                   List<AgentLogDTO> logs) throws IOException, SQLException {
        String errorMessage = "";
        GtCalRecord gtCalRecord = new GtCalRecord();
        try {
            String validationResult = validateStgCalRecord(stgCalRecord, businessUnit);
            if (!"Success".equals(validationResult)) {
                errorMessage = processErrorInAgentOperation(validationResult, null, "processStgCalItem", agentInfo,
                        logs, logId);
            } else if ("A".equals(stgCalRecord.getTransType()) || "U".equals(stgCalRecord.getTransType())) {
                gtCalRecord = saveGtCalRecord(stgCalRecord, gtCalRecord, agentInfo);
                errorMessage = processCalibrationSubAgents(stgCalRecord, businessUnit, agentInfo, logId, logs,
                        gtCalRecord != null ? gtCalRecord.getGtsn() : 0L);
            }
        } catch (Exception e) {
            errorMessage = processErrorInAgentOperation(e.getMessage(), e, "processStgCalItem", agentInfo, logs, logId);
        } finally {
            setAgentProcessedRecordStatus(stgCalRecord, isNullorEmpty(errorMessage), errorMessage);
            stgGtCalRecordDAO.saveOrUpdate(stgCalRecord);
        }
    }

    private String validateStgCalRecord(StgGtCalRecord stgCalRecord, String businessUnit) {
        GtMaster gtMaster = gtMasterDAO.getGtMaster(businessUnit, stgCalRecord.getToolNum());
        if (gtMaster == null) {
            return PropertyUtil.getString("GT_MASTER_MISSING_GT_CAL_AGENT") + ": " + stgCalRecord.getToolNum();
        }
        if (!"N".equals(gtMaster.getCalStatus()) && !"C".equals(gtMaster.getCalStatus())) {
            return PropertyUtil.getString("GT_CALIBRATION_ALREADY_INITIATED").replace("%s", stgCalRecord.getToolNum());
        }
        return "Success";
    }

    private GtCalRecord saveGtCalRecord(StgGtCalRecord stgCalRecord, GtCalRecord gtCalRecord,
                                         AgentInfoDTO agentInfo) throws Exception {
        String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);
        copyProperties(stgCalRecord, gtCalRecord);
        timeZoneConvertService.convertTimeZoneForGtCalRecord(gtCalRecord, interfaceTimeZoneId);
        long calRecordMtsn = 0L;
        if (!isNullorEmpty(stgCalRecord.getCalRecordMemoText())) {
            calRecordMtsn = memosDAO.updateMemo("GT", stgCalRecord.getCalRecordMemoText(), agentInfo.getBusinessUnit(), 0L);
        }
        gtCalRecord.setCalRecordMtsn(calRecordMtsn);
        long attachMentGrp = 0L;
        if (!isNull(stgCalRecord.getFileAttachment())) {
            String defaultAttachmentName = getDefaultFileName("GT", stgCalRecord.getToolNum(), agentInfo.getBusinessUnit());
            attachMentGrp = saveAttachment("GT", agentInfo.getBusinessUnit(), !isNullorEmpty(
                    stgCalRecord.getAttachmentFileName()) ? stgCalRecord.getAttachmentFileName() :
                     defaultAttachmentName,
                    stgCalRecord.getFileAttachment(), EnumTypes.LOG_MESSAGE.SYSTEM.getValue());
        }
        gtCalRecord.setAttachmentGrp(attachMentGrp);
        long resultGtsn = gtCalRecordDAO.saveUpdateGtCalRecord(gtCalRecord);
        return gtCalRecordDAO.getGtCalRecord(agentInfo.getBusinessUnit(), resultGtsn);
    }

    private String processCalibrationSubAgents(StgGtCalRecord stgCalRecord, String businessUnit, AgentInfoDTO agentInfo,
                                               long logId, List<AgentLogDTO> logs,
                                               long gtsn) throws IOException, SQLException {
        String errorMessage = "";
        try {
            errorMessage += processCalResultForCalibrationAgent(
                    stgGtCalResultDAO.getStgCalResultByCalRecord(businessUnit, stgCalRecord.getStgGtCalRecordId()),
                    businessUnit, agentInfo, logId, logs, gtsn);
            errorMessage += processCalStdUsedForCalibrationAgent(
                    stgGtCalStdUsedDAO.getStgCalStdUsedByCalRecord(businessUnit, stgCalRecord.getStgGtCalRecordId()),
                    agentInfo, logId, logs, gtsn);
            gageAndToolService.updateGtMasterForCalibrationAgent(stgCalRecord, businessUnit,
                    EnumTypes.LOG_MESSAGE.SYSTEM.getValue(), gtsn);
        } catch (Exception e) {
            errorMessage = e.getMessage();
            processErrorInAgentOperation(e.getMessage(), e, "processCalibrationSubAgents", agentInfo, logs, logId);
        }
        return errorMessage;
    }

    private String processCalResultForCalibrationAgent(List<StgGtCalResult> stgGtCalResultList, String businessUnit,
                                                       AgentInfoDTO agentInfo, long logId, List<AgentLogDTO> logs,
                                                       long gtsn) throws IOException, SQLException {
        String errorMessage = "";
        String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);
        for (StgGtCalResult stgCalResult : stgGtCalResultList) {
            if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                break;
            }
            try {
                GtCalResult gtCalResult = new GtCalResult();
                copyProperties(stgCalResult, gtCalResult);
                gtCalResult.setCalResultMtsn(
                        !isNullorEmpty(stgCalResult.getCalResultMemoText()) ? memosDAO.updateMemo("GT",
                                stgCalResult.getCalResultMemoText(), businessUnit, 0L) : 0L);
                gtCalResult.setGtsn(gtsn);
                gtCalResult.setRevisionDate(dateUtils.convertToUTCTimezone(gtCalResult.getRevisionDate(), interfaceTimeZoneId));
                stgGtCalResultDAO.saveOrUpdate(gtCalResult);
                GtCalResultHist gtCalResultHist = new GtCalResultHist();
                copyProperties(gtCalResult, gtCalResultHist);
                stgGtCalResultDAO.saveOrUpdate(gtCalResultHist);
            } catch (Exception e) {
                errorMessage += e.getMessage();
                processErrorInAgentOperation(errorMessage, e, "processCalResultForCalibrationAgent", agentInfo, logs,
                        logId);
            } finally {
                saveSetAgentProcessedRecordStatus(stgCalResult, isNullorEmpty(errorMessage), errorMessage);
            }
        }
        return errorMessage;
    }

    private String processCalStdUsedForCalibrationAgent(List<StgGtCalStdUsed> stgGtCalStdUsedList,
                                                        AgentInfoDTO agentInfo, long logId, List<AgentLogDTO> logs,
                                                        long gtsn) throws IOException, SQLException {
        String errorMessage = "";
        for (StgGtCalStdUsed stgCalStdUsed : stgGtCalStdUsedList) {
            if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                break;
            }
            try {
                GtCalStdUsed gtCalStdUsed = new GtCalStdUsed();
                copyProperties(stgCalStdUsed, gtCalStdUsed);
                gtCalStdUsed.setAutoLoad("T");
                gtCalStdUsed.setAppliesToInspection("F");
                gtCalStdUsed.setGtsn(gtsn);
                stgGtCalStdUsedDAO.saveOrUpdate(gtCalStdUsed);
                GtCalStdUsedHist gtCalStdUsedHist = new GtCalStdUsedHist();
                copyProperties(gtCalStdUsed, gtCalStdUsedHist);
                stgGtCalStdUsedDAO.saveOrUpdate(gtCalStdUsedHist);
            } catch (Exception e) {
                errorMessage += e.getMessage();
                processErrorInAgentOperation(errorMessage, e, "processCalStdUsedForCalibrationAgent", agentInfo, logs,
                        logId);
            } finally {
                saveSetAgentProcessedRecordStatus(stgCalStdUsed, isNullorEmpty(errorMessage), errorMessage);
            }
        }
        return errorMessage;
    }

    private String processErrorInAgentOperation(String errorMessage, Exception e, String methodName,
                                                AgentInfoDTO agentInfo, List<AgentLogDTO> logs, long logId) {
        if (e != null) {
            String stackTrace = AgentUtil.getStackTraceMessage(e);
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceToTipQaDataService." + methodName + " Exception: " + errorMessage, logs, stackTrace);
            logger.error("InterfaceToTipQaDataService." + methodName + " Exception ", e);
        } else {
            EnumTypes.BACKGROUND_AGENT agentName = EnumTypes.BACKGROUND_AGENT.getType(agentInfo.getAgentType());
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                    agentName.getValue() + " Agent Error: " + errorMessage, logs);
        }
        return errorMessage;
    }

    private void setAgentProcessedRecordStatus(StgBase processedStgRecord, boolean success,
                                               String errorMessage) throws SQLException {
        processedStgRecord.setrStatus(success ? "C" : "E");
        processedStgRecord.setErrorCode(
                success ? EnumTypes.AGENT_STAT.SUCCESS.getValue() : EnumTypes.AGENT_STAT.FAILURE.getValue());
        processedStgRecord.setErrorMsg(success ? null : errorMessage);
    }

    private TcmInventory createSingleInventoryForSnConfig(StgSnConfig stgSnConfig, AgentInfoDTO agentInfo, long logId, List<AgentLogDTO> logs) {
        TcmInventory newTcmInventory = null;
        try {
            newTcmInventory = tcmInventoryMasterService
                    .createAndGetInventoryItem(
                            stgSnConfig.getUlWorkOrder(),
                            stgSnConfig.getUlPartNumber(),
                            stgSnConfig.getUlLotCode(),
                            stgSnConfig.getBusinessUnit(),
                            dateUtils.getCurrentUTCDate());
            agentLog.addNextAgentLog(agentInfo, logId,
                    EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                    String.format("Created Inventory number <%s> for Sn Config Record: <%s>", newTcmInventory.getInventoryItemNumber(), stgSnConfig.getStgSnConfigId()),
                    logs);
        } catch (Throwable ex) {
            agentLog.addNextAgentLog(agentInfo, logId,
                    EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION, "Exception on createSingleInventoryForSnConfig while creating inventory item number for Sn Config Record: <"
                    + stgSnConfig.getStgSnConfigId() + "> : " + ex.getMessage(), logs);
            logger.error(ex);
        }
        return newTcmInventory;
    }

    private  boolean shouldCreateInventoryForSnConfig(StgSnConfig stgSnConfig, GItemMaster itemMaster, GItemMasterExt itemMasterExt) {
        return isNullorEmpty(stgSnConfig.getUlInventoryItemNumber()) && "T".equals(itemMasterExt.getTraceByInventoryItemNumber())
                    && "T".equals(itemMaster.getConfigurationRequired());
    }

    public Boolean processAgentSnConfig(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        Boolean response = false;
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        List<AgentLogDTO> logs = interfaceAgentLogDTO.getLogs();
        String businessUnit = agentInfo.getBusinessUnit();
        long logId = interfaceAgentLogDTO.getLogId();
        int agentRecordProcessCount = 0;
        String uniqueIdentifier = "";
        SnSetupDTO snSetup = snSetupDAO.getSnSetup(businessUnit);
        List<String> buList = new ArrayList<>();
        buList.add(businessUnit);

        try {
            agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                    "Started SN Config");
            List<StgSnConfig> stgSnConfigList = stgSnConfigDAO.getStgSnConfigList(businessUnit, "A");
            if(stgSnConfigList != null) {
                agentRecordProcessCount = stgSnConfigList.size();
            }
            for (StgSnConfig stgSnConfig : stgSnConfigList) {
                if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                    break;
                }
                uniqueIdentifier = "Sn Config record - Stg Sn Config Id: " + stgSnConfig.getStgSnConfigId();

                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, uniqueIdentifier, logs);

                if (isNullorEmpty(stgSnConfig.getUlWorkOrder())) {
                    stgSnConfig.setUlWorkOrder(snSetup.getSubstWorkOrder());
                }

                SnUpperLevel snUpperLevel = null;
                List<SnUpperLevel> snUpperLevelList = snUpperLevelDAO.getSnUpperLevelByTraceability(
                        stgSnConfig.getUlWorkOrder(), stgSnConfig.getUlReceiverNumber(), stgSnConfig.getUlLotCode(),
                        stgSnConfig.getUlHeatCode(), stgSnConfig.getUlDateCode(), stgSnConfig.getUlTraceCode(),
                        stgSnConfig.getBusinessUnit(), stgSnConfig.getUlPartNumber(), stgSnConfig.getUlSerialNumber(),
                        "A");

                BigDecimal oldUlRev = null;
                GItemMaster upperPartItemMaster = itemDAO.getItemMaster(stgSnConfig.getUlPartNumber(), buList);

                // Create new SN Upper Level
                if (snUpperLevelList.isEmpty()) {
                    StandaloneTcCreateRequestDTO requestDTO = createSnUpperLevelCreateDTO(stgSnConfig, logId, agentInfo, upperPartItemMaster);
                    TcCreateResponseDTO resp = traceableConfigListService.createTraceableStandAloneConfiguration(requestDTO);
                    if (resp.getMessage() != null) {
                        String errorMessage = PropertyUtil.getString(resp.getMessage());
                        if (resp.getMessage().equals("SINGLE_TC_BOM_FOUND")) {
                            errorMessage = errorMessage.replace("%1%", requestDTO.getTraceBomPartRev());
                        } else if (resp.getMessage().equals("YES_NO_NO_TRACEABLE_BOM_FOR_PN")) {
                            errorMessage = errorMessage.replace("%1%", requestDTO.getUlPartNumber());
                            errorMessage = errorMessage.replace("%2%", requestDTO.getWorkOrder());
                            errorMessage = errorMessage.replace("%3%", requestDTO.getTraceBomPartRev());
                        } else if (resp.getMessage().contains("%1%")) {
                            errorMessage = errorMessage.replace("%1%", requestDTO.getUlPartNumber());
                        }
                        agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                                "Sn Upper Level Insertion Failed: " + errorMessage, logs);
                        saveStgSnConfig(stgSnConfig, false, false, errorMessage, agentInfo, logId, logs);
                        interfaceAgentNotificationService.handleAgentNotifications(stgSnConfig, uniqueIdentifier, interfaceAgentLogDTO.getAgentNotifications());
                    } else {
                        snUpperLevel = resp.getSnUpperLevelList().get(0);
                        agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                "Sn Upper level Added. Ulsn: " + snUpperLevel.getUlsn(), logs);
                    }
                } else { // Update SN Upper Level
                    snUpperLevel = snUpperLevelList.get(0);
                    oldUlRev = snUpperLevel.getUlRev();
                    UpdateSnUpperLevelRequestDTO requestDTO = createSnUpperLevelUpdateDTO(stgSnConfig, snUpperLevel,
                            logId, agentInfo);
                    requestDTO.setUlRev(oldUlRev);
                    UpdateSnUpperLevelResponseDTO resp = traceableConfigListService.updateSnUpperLevel(requestDTO);
                    snUpperLevel = resp.getSnUpperLevel();
                    agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                            "Sn Upper level Updated. Ulsn: " + snUpperLevel.getUlsn(), logs);
                }

                if (snUpperLevel == null) {
                    continue;
                }

                GItemMasterExt upperPartItemMasterExt = itemDAO.getItemMasterExt(stgSnConfig.getUlPartNumber(), buList);
                if(shouldCreateInventoryForSnConfig(stgSnConfig, upperPartItemMaster, upperPartItemMasterExt)) {
                    TcmInventory tcmInventory = createSingleInventoryForSnConfig(stgSnConfig, agentInfo, logId, logs);
                    if(!isNull(tcmInventory)) {
                        snUpperLevel.setInventoryItemNumber(tcmInventory.getInventoryItemNumber());
                        itemDAO.insertSnUpperLevel(snUpperLevel);
                    }
                }

                TraceableConfigurationUpdateLowerLevelRequestDTO reqLowerLevel = createSnLowerLevelCreateDTO(
                        stgSnConfig, snUpperLevel, oldUlRev, logId, agentInfo);
                TraceableConfigurationUpdateLowerLevelResponseDTO respLowerLevel =
                 traceableConfigListService.updateLowerLevel(
                        reqLowerLevel, agentInfo, logId, logs);
                if (respLowerLevel.getErrorMessage() != null) {
                    String errorMessage = "Lower Level Update Failed: " + respLowerLevel.getErrorMessage();
                    agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                            errorMessage, logs);
                    saveStgSnConfig(stgSnConfig, false, false, errorMessage, agentInfo, logId, logs);
                } else {
                    agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                            "Sn Lower level Updated.", logs);
                    saveStgSnConfig(stgSnConfig, false, true, null, agentInfo, logId, logs);
                }
                interfaceAgentNotificationService.handleAgentNotifications(stgSnConfig, uniqueIdentifier, interfaceAgentLogDTO.getAgentNotifications());
            }
        } catch (Exception e) {
            logExceptionForAgent(e, "InterfaceToTipQaDataService.processAgentSnConfig", uniqueIdentifier, interfaceAgentLogDTO);
        } finally {
            completeAgentLogForAgent("SN Config", agentRecordProcessCount, interfaceAgentLogDTO);
        }
        return response;
    }

    private void saveStgSnConfig(StgSnConfig stgSnConfig, boolean newRecord, boolean saveResult, String errorMessage,
                                 AgentInfoDTO agentInfo, long logId, List<AgentLogDTO> logs) throws Exception {
        try {
            stgSnConfig.setrStatus(saveResult ? "C" : "E");
            ErrorHandler.handleError(ErrorHandler.getStat(saveResult), errorMessage, stgSnConfig);
            stgSnConfigDAO.saveStgSnConfig(stgSnConfig, newRecord, logId, agentInfo, logs);
        } catch (Exception e) {
            logger.error(e);
        }
    }

    StandaloneTcCreateRequestDTO createSnUpperLevelCreateDTO(StgSnConfig stgSnConfig, long logId, AgentInfoDTO agentInfo,
                                                             GItemMaster upperPartItemMaster) throws IOException, SQLException {
        StandaloneTcCreateRequestDTO requestDTO = new StandaloneTcCreateRequestDTO();
        SnUpperLevel snUpperLevel = new SnUpperLevel();
        snUpperLevel.setLineReplaceableUnit(stgSnConfig.getUlLineReplaceableUnit());
        snUpperLevel.setCustomerReportable(stgSnConfig.getUlCustomerReportable());
        snUpperLevel.setWorkOrder(stgSnConfig.getUlWorkOrder());
        snUpperLevel.setSystemRevision(stgSnConfig.getUlSystemRevision());
        snUpperLevel.setSystemVersion(stgSnConfig.getUlSystemVersion());
        snUpperLevel.setInventoryItemNumber(stgSnConfig.getUlInventoryItemNumber());
        applyOverwriteSettings(logId, agentInfo, stgSnConfig, snUpperLevel, true, new HashMap<>(),
                getNullPropertyNames(stgSnConfig));

        // Making DTO for creating SN Upper Level
        copyProperties(snUpperLevel, requestDTO);
        requestDTO.setQuantity(snUpperLevel.getUlQuantity());

        // Defaults of DTO from web application
        requestDTO.setIsPnAccepted(false);
        requestDTO.setUseTraceBom("F");
        requestDTO.setIsPnAccepted(false);
        requestDTO.setIsLotCodePnCombAccepted(false);
        requestDTO.setIsLotCodeAccepted(false);
        requestDTO.setIsTraceCodePnCombAccepted(false);
        requestDTO.setIsTraceCodeAccepted(false);
        requestDTO.setIsHeatCodePnCombAccepted(false);
        requestDTO.setIsHeatCodeAccepted(false);
        requestDTO.setIsDateCodePnCombAccepted(false);
        requestDTO.setIsDateCodeAccepted(false);
        requestDTO.setIsPnSnCombAccepted(false);
        requestDTO.setSkipBomUpperLevelValidation(false);
        requestDTO.setLoginId(EnumTypes.LOG_MESSAGE.SYSTEM.getValue());

        if (!isNull(upperPartItemMaster) && !isNullorEmpty(upperPartItemMaster.getPartRevision())) {
            requestDTO.setUlPartRevision(upperPartItemMaster.getPartRevision());
        }
        return requestDTO;
    }

    UpdateSnUpperLevelRequestDTO createSnUpperLevelUpdateDTO(StgSnConfig stgSnConfig, SnUpperLevel snUpperLevel,
                                                             long logId,
                                                             AgentInfoDTO agentInfo) throws IOException, SQLException {

        String[] skipProperties = {"ulRev, llCustMtsn"};
        UpdateSnUpperLevelRequestDTO requestDTO = new UpdateSnUpperLevelRequestDTO();
        applyOverwriteSettings(logId, agentInfo, stgSnConfig, snUpperLevel, false, new HashMap<>(), skipProperties);

        List<GAgentOverwriteSettings> overwriteSettings = interfaceService.getAgentOverwriteSettings(
                agentInfo.getInterfaceType(), agentInfo.getAgentType(), agentInfo.getBusinessUnit(), agentInfo.getMrpType());

        List<String> targetObjectProperties = getObjectProperties(snUpperLevel);
        Map<String, String> mapDbColToClassProp = getDbColToClassProp(snUpperLevel, targetObjectProperties);

        Long allowType = getAllowTypeForSnUpperLevel(overwriteSettings, "lineReplaceableUnit", targetObjectProperties,
                mapDbColToClassProp);
        if (allowType == 0L || (allowType == 1L && stgSnConfig.getUlLineReplaceableUnit() != null)) {
            snUpperLevel.setLineReplaceableUnit(stgSnConfig.getUlLineReplaceableUnit());
        }

        allowType = getAllowTypeForSnUpperLevel(overwriteSettings, "customerReportable", targetObjectProperties,
                mapDbColToClassProp);
        if (allowType == 0L || (allowType == 1L && stgSnConfig.getUlCustomerReportable() != null)) {
            snUpperLevel.setCustomerReportable(stgSnConfig.getUlCustomerReportable());
        }

        allowType = getAllowTypeForSnUpperLevel(overwriteSettings, "workOrder", targetObjectProperties,
                mapDbColToClassProp);
        if (allowType == 0L || (allowType == 1L && stgSnConfig.getUlWorkOrder() != null)) {
            snUpperLevel.setWorkOrder(stgSnConfig.getUlWorkOrder());
        }

        allowType = getAllowTypeForSnUpperLevel(overwriteSettings, "systemRevision", targetObjectProperties,
                mapDbColToClassProp);
        if (allowType == 0L || (allowType == 1L && stgSnConfig.getUlSystemRevision() != null)) {
            snUpperLevel.setSystemRevision(stgSnConfig.getUlSystemRevision());
        }

        allowType = getAllowTypeForSnUpperLevel(overwriteSettings, "systemVersion", targetObjectProperties,
                mapDbColToClassProp);
        if (allowType == 0L || (allowType == 1L && stgSnConfig.getUlSystemRevision() != null)) {
            snUpperLevel.setSystemVersion(stgSnConfig.getUlSystemVersion());
        }

        allowType = getAllowTypeForSnUpperLevel(overwriteSettings, "inventoryItemNumber", targetObjectProperties,
                mapDbColToClassProp);
        if (allowType == 0L || (allowType == 1L && stgSnConfig.getUlInventoryItemNumber() != null)) {
            snUpperLevel.setInventoryItemNumber(stgSnConfig.getUlInventoryItemNumber());
        }

        copyProperties(snUpperLevel, requestDTO);
        snUpperLevel.setWhoModified(EnumTypes.LOG_MESSAGE.SYSTEM.getValue());
        return requestDTO;
    }

    Long getAllowTypeForSnUpperLevel(List<GAgentOverwriteSettings> overwriteSettings, String targetProp,
                                     List<String> targetObjectProperties, Map<String, String> mapDbColToClassProp) {
        Long allowType = 0L;
        for (GAgentOverwriteSettings settings : overwriteSettings) {
            String overwriteField = settings.getOverwriteField();
            String propertyName = mapDbColToClassProp.get(overwriteField);
            if (targetProp.equals(propertyName)) {
                allowType = settings.getOverwriteSetting();
                ;
                break;
            }
        }
        return allowType;
    }

    private void populateLowerLevelFields(StgSnConfig stgSnConfig, LowerConfigurationDTO lowerLevelData, String interfaceTimeZoneId) {
        lowerLevelData.setInventoryItemNumber(stgSnConfig.getLlInventoryItemNumber());
        lowerLevelData.setContainer(stgSnConfig.getLlContainer());
        lowerLevelData.setShelfLifeExpiration(dateUtils.convertToUTCTimezone(stgSnConfig.getLlShelfLifeExpiration(), interfaceTimeZoneId));
        lowerLevelData.setShelfLifeWipExpiration(dateUtils.convertToUTCTimezone(stgSnConfig.getLlShelfLifeWipExpiration(), interfaceTimeZoneId));
        lowerLevelData.setIssuedQuantity(stgSnConfig.getLlIssuedQuantity());
        lowerLevelData.setStepOrder(stgSnConfig.getLlStepOrder());
    }

    TraceableConfigurationUpdateLowerLevelRequestDTO createSnLowerLevelCreateDTO(StgSnConfig stgSnConfig,
                                                                                 SnUpperLevel snUpperLevel,
                                                                                 BigDecimal oldUlRev,
                                                                                 long logId,
                                                                                 AgentInfoDTO agentInfo) throws IOException, SQLException {
        TraceableConfigurationUpdateLowerLevelRequestDTO reqLowerLevel =
         new TraceableConfigurationUpdateLowerLevelRequestDTO();
        String interfaceTimeZoneID = getInterfaceTimeZoneId(agentInfo);
        reqLowerLevel.setLoginId(EnumTypes.LOG_MESSAGE.SYSTEM.getValue());
        reqLowerLevel.setUlRev(snUpperLevel.getUlRev());
        reqLowerLevel.setUlsn(snUpperLevel.getUlsn());
        reqLowerLevel.setBusinessUnit(stgSnConfig.getBusinessUnit());
        List<String> businessUnits = businessUnitService.getBusinessUnitList(snUpperLevel.getBusinessUnit());
        List<LowerLevelResponseDTO> lowerLevelConfigurations = itemDAO.getSnLowerLevel(snUpperLevel.getBusinessUnit(),
                snUpperLevel.getUlsn(), oldUlRev == null ? snUpperLevel.getUlRev() : oldUlRev, businessUnits, null);
        List<LowerConfigurationDTO> lowerLevelConfigForReq = new ArrayList<>();
        boolean sameLowerFound = false;
        for (LowerLevelResponseDTO lowLevel : lowerLevelConfigurations) {
            LowerConfigurationDTO addLowlevel = new LowerConfigurationDTO();
            copyProperties(lowLevel, addLowlevel);

            if (checkIfSameLowerLevel(addLowlevel, stgSnConfig)) {
                sameLowerFound = true;
                copyProperties(stgSnConfig, addLowlevel);
                addLowlevel.setIsInserted(false);
                addLowlevel.setIsModified(true);
                addLowlevel.setIsDeleted(false);
                addLowlevel.setWorkOrder(stgSnConfig.getLlWorkOrder());
                addLowlevel.setCustomerReportable(stgSnConfig.getLlCustomerReportable());
                addLowlevel.setLineReplaceableUnit(stgSnConfig.getLlLineReplaceableUnit());
                populateLowerLevelFields(stgSnConfig, addLowlevel, interfaceTimeZoneID);
            } else {
                addLowlevel.setIsInserted(false);
                addLowlevel.setIsModified(false);
                addLowlevel.setIsDeleted(false);
            }
            lowerLevelConfigForReq.add(addLowlevel);
        }

        if (!sameLowerFound) {
            LowerConfigurationDTO newSnLowerLevel = new LowerConfigurationDTO();
            copyProperties(stgSnConfig, newSnLowerLevel);
            newSnLowerLevel.setLlUlsn(snUpperLevel.getUlsn());
            newSnLowerLevel.setIsInserted(true);
            newSnLowerLevel.setIsModified(false);
            newSnLowerLevel.setIsDeleted(false);
            newSnLowerLevel.setWorkOrder(stgSnConfig.getLlWorkOrder());
            newSnLowerLevel.setCustomerReportable(stgSnConfig.getLlCustomerReportable());
            newSnLowerLevel.setLineReplaceableUnit(stgSnConfig.getLlLineReplaceableUnit());
            newSnLowerLevel.setLlSupplyType(stgSnConfig.getLlSupplyType());
            populateLowerLevelFields(stgSnConfig, newSnLowerLevel, interfaceTimeZoneID);
            lowerLevelConfigForReq.add(newSnLowerLevel);
        }

        reqLowerLevel.setLowerConfigurationList(lowerLevelConfigForReq);
        return reqLowerLevel;
    }

    boolean checkIfSameLowerLevel(LowerConfigurationDTO snLowerLevel, StgSnConfig stgSnConfig) {
        return snLowerLevel.getBusinessUnit().equals(
                stgSnConfig.getBusinessUnit()) && (snLowerLevel.getLotCode() == null ?
 stgSnConfig.getLotCode() == null : snLowerLevel.getLotCode().equals(
                stgSnConfig.getLotCode())) && (snLowerLevel.getHeatCode() == null ?
                 stgSnConfig.getHeatCode() == null : snLowerLevel.getHeatCode().equals(
                stgSnConfig.getHeatCode())) && (snLowerLevel.getDateCode() == null ?
                 stgSnConfig.getDateCode() == null : snLowerLevel.getDateCode().equals(
                stgSnConfig.getDateCode())) && (snLowerLevel.getTraceCode() == null ?
                 stgSnConfig.getTraceCode() == null : snLowerLevel.getTraceCode().equals(
                stgSnConfig.getTraceCode())) && (snLowerLevel.getWorkOrder() == null ?
                 stgSnConfig.getLlWorkOrder() == null : snLowerLevel.getWorkOrder().equals(
                stgSnConfig.getLlWorkOrder())) && (snLowerLevel.getLlPartNumber() == null ?
                 stgSnConfig.getLlPartNumber() == null : snLowerLevel.getLlPartNumber().equals(
                stgSnConfig.getLlPartNumber())) && (snLowerLevel.getLlSerialNumber() == null ?
                 stgSnConfig.getLlSerialNumber() == null : snLowerLevel.getLlSerialNumber().equals(
                stgSnConfig.getLlSerialNumber())) && (snLowerLevel.getStepOrder() == null ?
                stgSnConfig.getLlStepOrder() == null : snLowerLevel.getStepOrder().equals(
                stgSnConfig.getLlStepOrder())) && (snLowerLevel.getReceiverNumber() == null ?
 stgSnConfig.getReceiverNumber() == null : snLowerLevel.getReceiverNumber().equals(
                stgSnConfig.getReceiverNumber()));
    }

    public boolean processAgentNonconformance(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        Boolean response = false;
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        List<AgentLogDTO> logs = interfaceAgentLogDTO.getLogs();
        String businessUnit = agentInfo.getBusinessUnit();
        long logId = interfaceAgentLogDTO.getLogId();
        int agentRecordProcessCount = 0;
        String uniqueIdentifier = "";

        try {
            agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                    "Started Nonconformance");
            List<StgNcHeader> stgNcHeaders = stgNonconformDAO.getStgNcHeaderList(businessUnit);
            String errorMessage = null;
            if(stgNcHeaders != null) {
                agentRecordProcessCount = stgNcHeaders.size();
            }
            for (StgNcHeader stgNcHeader : stgNcHeaders) {
                if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                    break;
                }
                uniqueIdentifier = "Nonconformance record -  Part Number: " + stgNcHeader.getNcPn() + ", Module " +
                        "From: " + stgNcHeader.getModLinkFrom() + ", NC Type: " + stgNcHeader.getNcType();
                try {
                    agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, uniqueIdentifier, logs);
                    NcType ncType = ncTypeDAO.getNcType(stgNcHeader.getNcType(), 0, businessUnit);
                    if (ncType == null || isNullorEmpty(ncType.getTypeCode())) {
                        errorMessage = "NcType not available.";
                        saveSetAgentProcessedRecordStatus(stgNcHeader, false, errorMessage);
                        processErrorInAgentOperation(errorMessage, null, "processAgentNonconformance", agentInfo, logs,
                                logId);
                        continue;
                    }
                    List<StgNcSerial> serials = stgNonconformDAO.getStgSerialsForHeader(stgNcHeader.getHeaderId());
                    NcCreateAndUpdateRequestDTO createReqDto = getNcCreateRequest(stgNcHeader, businessUnit, logId,
                            agentInfo, serials);
                    List<StgNcDetail> stgNcDetails = stgNonconformDAO.getStgDetails(stgNcHeader.getHeaderId());
                    List<Ncline> nclineList = new ArrayList<>();
                    List<NcCreateRequestDTO> ncCreates = new ArrayList<>();
                    List<NclineC> nclineCList = new ArrayList<>();
                    List<NclineD> nclineDList = new ArrayList<>();
                    List<NclineCls> nclineClsList = new ArrayList<>();
                    int maxProcess = stgNcDetails.stream().mapToInt(
                            x -> Integer.parseInt(x.getDetailType())).max().orElse(0);
                    for (StgNcDetail stgNcDetail : stgNcDetails) {
                        switch (stgNcDetail.getDetailType()) {
                            case "1":
                                nclineList.add(getNcLineFromStgNcDetail(stgNcDetail));
                                break;
                            case "2":
                                nclineCList.add(getNcLineCFromStgNcDetail(stgNcDetail));
                                break;
                            case "3":
                                nclineDList.add(getNcLineDFromStgNcDetail(stgNcDetail));
                                break;
                            case "4":
                                nclineClsList.add(getNcLineClsFromStgNcDetail(stgNcDetail));
                                break;
                            default:
                                errorMessage = "Unknown Detail Type: " + stgNcDetail.getDetailType();
                                saveSetAgentProcessedRecordStatus(stgNcDetail, false, errorMessage);
                                processErrorInAgentOperation(errorMessage, null, "processAgentNonconformance",
                                        agentInfo, logs, logId);
                                break;
                        }

                        serials.stream().filter(x -> x.getDetailId() == stgNcDetail.getDetailId()).forEach(serial -> {
                            if (!isNullorEmpty(serial.getSerialNumber())) {
                                NcCreateRequestDTO ncCreate = new NcCreateRequestDTO();
                                ncCreate.setBusinessUnit(stgNcDetail.getBusinessUnit());
                                ncCreate.setNcLetter(stgNcDetail.getNcLetter());
                                ncCreate.setSerialNumber(serial.getSerialNumber());
                                ncCreates.add(ncCreate);
                            }
                        });
                    }

                    createReqDto.setNcLineList(nclineList);
                    createReqDto.setSerialCreate(ncCreates);
                    if((nclineList == null || nclineList.isEmpty()) && maxProcess > 1) {
                       String error = "Nclines Detail Type 1 do not exist for " + uniqueIdentifier;
                       setErrorLogAndStatus(stgNcHeader, error, logId, logs, agentInfo, stgNcDetails, serials);
                       continue;
                    }
                    createReqDto = nonconformanceService.createOrUpdateNc(createReqDto, true);

                    if (EnumTypes.MESSAGE_TYPE.ERROR.equals(createReqDto.getMessageType()) && !isNullorEmpty(
                            createReqDto.getMessage())) {
                        String errorMsg = getValidationErrorMessage(createReqDto.getMessage());
                        setErrorLogAndStatus(stgNcHeader, errorMsg, logId, logs, agentInfo, stgNcDetails, serials);
                        continue;
                    } else {
                        agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Saved " + uniqueIdentifier, logs);
                    }
                    Nonconform nonconform = createReqDto.getNonconformance();
                    long ncsn = nonconform.getNcsn();
                    boolean shouldProcessToNext = true;
                    if (maxProcess > 0) {
                        NcProcessToNextStatusResponseDTO statusChangeResponse = processNcToNextStatus(businessUnit, ncsn);
                        if(EnumTypes.MESSAGE_TYPE.ERROR.equals(statusChangeResponse.getMessageType())) {
                            setErrorLogAndStatus(stgNcHeader, statusChangeResponse.getMessage(), logId, logs, agentInfo, stgNcDetails, serials);
                            continue;
                        }
                        shouldProcessToNext = getShouldProcessToNext(statusChangeResponse, nonconform, agentInfo, logs, logId);
                    }

                    if ("T".equals(ncType.getActivateNca())) {
                        if (!nclineCList.isEmpty()) {
                            insertNclineC(businessUnit, ncsn, nclineCList);
                        }
                        if (shouldProcessToNext && maxProcess > 1) {
                            NcProcessToNextStatusResponseDTO statusChangeResponse = processNcToNextStatus(businessUnit, ncsn);
                            if(EnumTypes.MESSAGE_TYPE.ERROR.equals(statusChangeResponse.getMessageType())) {
                                setErrorLogAndStatus(stgNcHeader, statusChangeResponse.getMessage(), logId, logs, agentInfo, stgNcDetails, serials);
                                continue;
                            }
                            shouldProcessToNext = getShouldProcessToNext(statusChangeResponse, nonconform, agentInfo, logs, logId);
                        }
                    } else {
                        agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.WARNING,
                                "The  \"Waiting Corrective Action\" is inactive in the NcType: " + ncType.getTypeCode(),
                                logs);
                    }

                    if ("T".equals(ncType.getActivateDis())) {
                        if (!nclineDList.isEmpty()) {
                            insertNclineD(businessUnit, ncsn, nclineDList);
                        }
                        if (shouldProcessToNext && maxProcess > 2) {
                            NcProcessToNextStatusResponseDTO statusChangeResponse = processNcToNextStatus(businessUnit, ncsn);
                            if(EnumTypes.MESSAGE_TYPE.ERROR.equals(statusChangeResponse.getMessageType())) {
                                setErrorLogAndStatus(stgNcHeader, statusChangeResponse.getMessage(), logId, logs, agentInfo, stgNcDetails, serials);
                                continue;
                            }
                            shouldProcessToNext = getShouldProcessToNext(statusChangeResponse, nonconform, agentInfo, logs, logId);
                        }
                    } else {
                        agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.WARNING,
                                "The  \"Waiting Disposition\" is inactive in the NcType: " + ncType.getTypeCode(),
                                logs);
                    }

                    if ("T".equals(ncType.getActivateCls())) {
                        if (!nclineClsList.isEmpty()) {
                            insertNclineCls(businessUnit, ncsn, nclineClsList);
                        }
                        if (shouldProcessToNext && maxProcess > 3) {
                            NcProcessToNextStatusResponseDTO statusChangeResponse = processNcToNextStatus(businessUnit, ncsn);
                            if(EnumTypes.MESSAGE_TYPE.ERROR.equals(statusChangeResponse.getMessageType())) {
                                setErrorLogAndStatus(stgNcHeader, statusChangeResponse.getMessage(), logId, logs, agentInfo, stgNcDetails, serials);
                                continue;
                            }
                            shouldProcessToNext = getShouldProcessToNext(statusChangeResponse, nonconform, agentInfo, logs, logId);
                        }
                    } else {
                        agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.WARNING,
                                "The  \"Waiting Closure\" is inactive in the NcType: " + ncType.getTypeCode(), logs);
                    }

                    stgNonconformDAO.setStatusAndSaveStgNc(stgNcHeader, "C", logId, logs, agentInfo, null,
                            "InterfaceToTipQaDAO.processNonconformance Exception: ", stgNcDetails, serials);
                    interfaceAgentNotificationService.handleAgentNotifications(stgNcHeader, uniqueIdentifier, interfaceAgentLogDTO.getAgentNotifications());

                } catch (Exception e) {
                    saveSetAgentProcessedRecordStatus(stgNcHeader, false, errorMessage);
                    processErrorInAgentOperation(e.getMessage(), e, "processAgentNonconformance", agentInfo, logs,
                            logId);
                    logExceptionForAgent(e, "InterfaceToTipQaDataService.processAgentNonconformance", uniqueIdentifier, interfaceAgentLogDTO);
                }
            }
            response = true;
        } catch (Exception e) {
            logExceptionForAgent(e, "InterfaceToTipQaDataService.processAgentNonconformance", uniqueIdentifier, interfaceAgentLogDTO);
        } finally {
            completeAgentLogForAgent("Nonconformance", agentRecordProcessCount, interfaceAgentLogDTO);
        }
        return response;
    }

    private void setErrorLogAndStatus(StgNcHeader stgNcHeader, String message, long logId,  List<AgentLogDTO> logs, AgentInfoDTO agentInfo, List<StgNcDetail> stgNcDetails, List<StgNcSerial> serials) throws SQLException, IOException {
        String errorMsg = PropertyUtil.getString(message);
        processErrorInAgentOperation(errorMsg, null, "processAgentNonconformance", agentInfo, logs,
                logId);
        stgNonconformDAO.setStatusAndSaveStgNc(stgNcHeader, "E", logId, logs, agentInfo, errorMsg,
                "InterfaceToTipQaDAO.processNonconformance Exception: ", stgNcDetails, serials);
    }

    private boolean getShouldProcessToNext(NcProcessToNextStatusResponseDTO statusChangeResponse, Nonconform nonconform, AgentInfoDTO agentInfo, List<AgentLogDTO>logs, long logId) {
        if(!isNullorEmpty(statusChangeResponse.getMessage())) {
            String errorMsg = PropertyUtil.getString(statusChangeResponse.getMessage());
            processErrorInAgentOperation(errorMsg, null, "processAgentNonconformance", agentInfo, logs,
                    logId);
            nonconform = null;
        } else {
            nonconform = statusChangeResponse.getNcRecord();
        }
        return nonconform != null;
    }

    private NcProcessToNextStatusResponseDTO processNcToNextStatus(String businessUnit, long ncsn) throws Exception {
        NcProcessToNextStatusRequestDTO nextStateDto = new NcProcessToNextStatusRequestDTO();
        nextStateDto.setNcsn(ncsn);
        nextStateDto.setBusinessUnit(businessUnit);
        nextStateDto.setNcWhoResp(EnumTypes.LOG_MESSAGE.SYSTEM.getValue());
        nextStateDto.setLoginId(EnumTypes.LOG_MESSAGE.SYSTEM.getValue());
        nextStateDto.setUserAcceptedAllWarnings(true);
        nextStateDto.setFromInterface(true);
        NcProcessToNextStatusResponseDTO statusChangeResponse = nonconformanceService.processToNextNcState(
                nextStateDto, true);
        return statusChangeResponse;
    }

    private NcCreateAndUpdateRequestDTO getNcCreateRequest(StgNcHeader stgNcHeader, String businessUnit, long logId,
                                                           AgentInfoDTO agentInfo,
                                                           List<StgNcSerial> serials) throws IOException, SQLException {
        NcCreateAndUpdateRequestDTO createReqDto = new NcCreateAndUpdateRequestDTO();
        createReqDto.setIsNcCreating(true);
        createReqDto.setBusinessUnit(businessUnit);
        createReqDto.setLoginId(EnumTypes.LOG_MESSAGE.SYSTEM.getValue());
        createReqDto.setFromInterface(true);
        createReqDto.setUserAcceptedAllWarnings(true);

        Nonconform nonconform = new Nonconform();
        String[] propertiesToSkip = getNullPropertyNames(stgNcHeader);
        applyOverwriteSettings(logId, agentInfo, stgNcHeader, nonconform, createReqDto.isIsNcCreating(),
                new HashMap<>(), propertiesToSkip);
        createReqDto.setNonconformance(nonconform);
        List<TraceableElementDTO> serialList = new ArrayList<>();
        serials.forEach(serial -> {
            TraceableElementDTO element = new TraceableElementDTO();
            copyProperties(serial, element, getNullPropertyNames(serial));
            serialList.add(element);
        });
        createReqDto.setSerialMaster(serialList);
        boolean isLotControlled = serials.stream().anyMatch(
                x -> !isNullorEmpty(x.getLotCode()) || !isNullorEmpty(x.getHeatCode()) || !isNullorEmpty(
                        x.getDateCode()));
        createReqDto.setIsLotControlled(isLotControlled);
        boolean isSerialized = serials.stream().anyMatch(x -> !isNullorEmpty(x.getSerialNumber()));
        createReqDto.setIsSerialized(isSerialized);
        return createReqDto;
    }

    private Ncline getNcLineFromStgNcDetail(StgNcDetail stgNcDetail) {
        Ncline ncline = new Ncline();
        copyProperties(stgNcDetail, ncline, getNullPropertyNames(stgNcDetail));
        ncline.setDispPn(stgNcDetail.getComponentPn());
        ncline.setDispPnSn(stgNcDetail.getComponentSn());
        ncline.setIsTextRevised("T");
        ncline.setIsInvestTextRevised("F");
        ncline.setWcaCommentsEdited(true);
        return ncline;
    }

    private NclineC getNcLineCFromStgNcDetail(StgNcDetail stgNcDetail) {
        NclineC nclineC = new NclineC();
        copyProperties(stgNcDetail, nclineC, getNullPropertyNames(stgNcDetail));
        nclineC.setIsCauseTextRevised("T");
        nclineC.setIsCaTextRevised("T");
        nclineC.setIsPopupRevised("F");
        nclineC.setIsCaAttachmentRevised("F");
        nclineC.setIsCauseAttachmentRevised("F");
        nclineC.setIsLetterDeleted("F");
        nclineC.setPopupComplete("F");
        return nclineC;
    }

    private NclineD getNcLineDFromStgNcDetail(StgNcDetail stgNcDetail) {
        NclineD nclineD = new NclineD();
        copyProperties(stgNcDetail, nclineD, getNullPropertyNames(stgNcDetail));
        nclineD.setDispPn(stgNcDetail.getComponentPn());
        nclineD.setDispPnSn(stgNcDetail.getComponentSn());
        nclineD.setIsInvestTextRevised("F");
        nclineD.setIsTextRevised("T");
        nclineD.setPopupComplete("F");
        nclineD.setIsPopupRevised("F");
        nclineD.setIsAttachmentRevised("F");
        nclineD.setIsInvestAttachmentRevised("F");
        nclineD.setDetailTaskPlanReq("F");
        nclineD.setIsLetterDeleted("F");
        return nclineD;
    }

    private NclineCls getNcLineClsFromStgNcDetail(StgNcDetail stgNcDetail) {
        NclineCls nclineCls = new NclineCls();
        copyProperties(stgNcDetail, nclineCls, getNullPropertyNames(stgNcDetail));
        nclineCls.setIsTextRevised("T");
        nclineCls.setPopupComplete("F");
        nclineCls.setIsPopupRevised("F");
        nclineCls.setIsAttachmentRevised("F");
        nclineCls.setPopupLnComplete("F");
        nclineCls.setIsLetterDeleted("F");
        return nclineCls;
    }

    private void insertNclineC(String businessUnit, long ncsn, List<NclineC> nclineCList) throws Exception {
        for (NclineC nclineC : nclineCList) {
            nclineC.setBusinessUnit(businessUnit);
            nclineC.setNcsn(ncsn);
            nclineC.setLoginid(EnumTypes.LOG_MESSAGE.SYSTEM.getValue());
            nonconformanceDAO.saveNcLineCaCo(nclineC);
        }
    }

    private void insertNclineD(String businessUnit, long ncsn, List<NclineD> nclineDList) throws Exception {
        NclineDListDTO ncLineDReqDTO = new NclineDListDTO();
        ncLineDReqDTO.setBusinessUnit(businessUnit);
        ncLineDReqDTO.setNcsn(ncsn);
        ncLineDReqDTO.setLoginId(EnumTypes.LOG_MESSAGE.SYSTEM.getValue());
        ncLineDReqDTO.setNcLineDList(nclineDList);
        ncLineDReqDTO.setFromInterface(true);
        nonconformanceService.saveNclineDForNc(ncLineDReqDTO);
    }

    private void insertNclineCls(String businessUnit, long ncsn, List<NclineCls> nclineClsList) throws Exception {
        NclineClsListDTO ncLineClsReqDTO = new NclineClsListDTO();
        ncLineClsReqDTO.setBusinessUnit(businessUnit);
        ncLineClsReqDTO.setNcsn(ncsn);
        ncLineClsReqDTO.setLoginId(EnumTypes.LOG_MESSAGE.SYSTEM.getValue());
        ncLineClsReqDTO.setNcLineClsList(nclineClsList);
        nonconformanceService.saveNclinesClsForNc(ncLineClsReqDTO);
    }

    private String getValidationErrorMessage(String jsonMessage) throws IOException {
        Map<String, String> pair = new ObjectMapper().readValue(jsonMessage, Map.class);
        return "Validation error for: " + String.join(", ", pair.keySet());
    }

    void saveGtTstStationWithTrail(StgGtTstStation stgGtTstStation) throws Exception {
        GtTstStation gtTstStation = gtTstStationDAO.getGtTstStation(stgGtTstStation.getBusinessUnit(),
                stgGtTstStation.getToolNum(), stgGtTstStation.getSubToolNum());
        if (gtTstStation == null) {
            gtTstStation = new GtTstStation();
            copyProperties(stgGtTstStation, gtTstStation);
            gtTstStationDAO.saveOrUpdateGtTstStation(gtTstStation, true);
        } else {
            Set<String> names = new HashSet<>();
            names.add("gtTstStationPk");
            String[] propertiesToIgnore = names.toArray(new String[0]);
            copyProperties(stgGtTstStation, gtTstStation, propertiesToIgnore);
            gtTstStationDAO.saveOrUpdateGtTstStation(gtTstStation, false);
        }
    }

    private void processStgGtTstStation(StgGtTstStation stgGtTstStation, AgentInfoDTO agentInfo, long logId,
                                        List<AgentLogDTO> logs) throws IOException, SQLException {
        String errorMessage = "";
        try {

            saveGtTstStationWithTrail(stgGtTstStation);
        } catch (Exception e) {
            logger.error("InterfaceToTipQaDataService.processStgGtTstStation Exception ", e);
            errorMessage = processErrorInAgentOperation(e.getMessage(), e, "processStgGtTstStation", agentInfo, logs,
                    logId);
        } finally {
            if ("".equals(errorMessage)) {
                stgGtTstStation.setrStatus("C");
            } else {
                stgGtTstStation.setrStatus("E");
            }
            stgGtTstStationDAO.saveOrUpdate(stgGtTstStation);
        }
    }

    public Boolean processGtTstStation(String businessUnit, AgentInfoDTO agentInfo, long logId,
                                       List<AgentLogDTO> logs) throws Exception {
        Boolean response = false;
        try {
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                    "Started Populating GtTstStation", logs);
            List<StgGtTstStation> stgGtTstStationToBeProcessedList = stgGtTstStationDAO.getStgGtTstStationList(
                    businessUnit);
            for (StgGtTstStation stgGtTstStation : stgGtTstStationToBeProcessedList) {
                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                        "GtTstStation record: " + stgGtTstStation.getToolNum(), logs);
                processStgGtTstStation(stgGtTstStation, agentInfo, logId, logs);
            }
            response = true;
        } catch (Exception e) {
            response = false;
            logger.error("InterfaceToTipQaDataService.processGtTstStation Exception ", e);
            processErrorInAgentOperation(e.getMessage(), e, "processAgentGage", agentInfo, logs, logId);
        } finally {
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                    "Completed Population of GtTstStation !", logs);
        }
        return response;
    }

    public Boolean processAgentGage(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        Boolean response = false;
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        List<AgentLogDTO> logs = interfaceAgentLogDTO.getLogs();
        String businessUnit = agentInfo.getBusinessUnit();
        long logId = interfaceAgentLogDTO.getLogId();
        int agentRecordProcessCount = 0;
        String uniqueIdentifier = "";

        try {
            agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Gage");
            List<StgGageMaster> stgGtMasterToBeProcessedList = stgGageMasterDAO.getStgGageMaster(businessUnit);
            if(stgGtMasterToBeProcessedList != null) {
                agentRecordProcessCount = stgGtMasterToBeProcessedList.size();
            }
            for (StgGageMaster stgGtMaster : stgGtMasterToBeProcessedList) {
                if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                    break;
                }
                uniqueIdentifier = "Gage record - Tool Num: " + stgGtMaster.getToolNum();
                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, uniqueIdentifier, logs);
                processStgGageItem(stgGtMaster, businessUnit, agentInfo, logId, logs);
                interfaceAgentNotificationService.handleAgentNotifications(stgGtMaster, uniqueIdentifier, interfaceAgentLogDTO.getAgentNotifications());
            }
            response = processGtTstStation(businessUnit, agentInfo, logId, logs);

        } catch (Exception e) {
            logExceptionForAgent(e, "InterfaceToTipQaDataService.processAgentGage", uniqueIdentifier, interfaceAgentLogDTO);
        } finally {
            completeAgentLogForAgent("Gage Agent", agentRecordProcessCount, interfaceAgentLogDTO);
        }
        return response;
    }

    private void updateMemoText(StgGageMaster stgGageMaster, GtMaster gtMaster) throws Exception {
        long mtsn = memoService.saveMemo("GT", stgGageMaster.getBusinessUnit(), stgGageMaster.getGtMasterText(),
               Long.valueOf(0L));
        gtMaster.setGtMasterMtsn(mtsn);
    }

    GtMaster populateNewGtMasterRecord(StgGageMaster stgGageMaster, GtMaster newGtMaster, String loginid,
                                       Date now, AgentInfoDTO agentInfo) throws Exception {
        copyProperties(stgGageMaster, newGtMaster);
        timeZoneConvertService.convertTimeZoneForGtMaster(newGtMaster, getInterfaceTimeZoneId(agentInfo));
        initializeGtMaster(newGtMaster);
        newGtMaster.setWhoModified(loginid);
        newGtMaster.setDateModified(now);
        newGtMaster.setToolNumRev(Long.valueOf(1L));
        newGtMaster.setGtStatusCode(
                isNullorEmpty(newGtMaster.getGtStatusCode()) ? "NEW" : newGtMaster.getGtStatusCode());
        newGtMaster.setStatusCodeLogin(loginid);
        newGtMaster.setStatusCodeDate(now);
        if (!isNullorEmpty(newGtMaster.getRecalcCalDue()) && "T".equals(
                newGtMaster.getRecalcCalDue()) && newGtMaster.getRecalcCalStatusDate() == null) {
            newGtMaster.setRecalcCalStatusDate(now);
        }
        this.updateMemoText(stgGageMaster, newGtMaster);

        gtMasterDAO.saveOrUpdateGtMaster(newGtMaster, true);
        newGtMaster = gtMasterDAO.getGtMaster(stgGageMaster.getBusinessUnit(), newGtMaster.getToolNum());
        return newGtMaster;

    }

    GtMaster populateGtMasterRecord(StgGageMaster stgGageMaster, GtMaster gtMaster, String loginid,
                                    Date now, AgentInfoDTO agentInfo) throws Exception {
        Set<String> names = new HashSet<>();
        names.add("gtMasterPk");
        names.add("toolNum");
        names.add("businessUnit");
        String[] propertiesToIgnore = names.toArray(new String[0]);
        copyProperties(stgGageMaster, gtMaster, propertiesToIgnore);
        timeZoneConvertService.convertTimeZoneForGtMaster(gtMaster, getInterfaceTimeZoneId(agentInfo));
        if("D".equals(stgGageMaster.getTransType())) {
            gtMaster.setRStatus("I");
        }
        gtMaster.setWhoModified(loginid);
        gtMaster.setDateModified(now);
        gtMaster.setToolNumRev(gtMaster.getToolNumRev() + 1);
        if (gtMaster.getGtStatusCode() != null && !gtMaster.getGtStatusCode().equals(stgGageMaster.getGtStatusCode())) {
            gtMaster.setStatusCodeLogin(loginid);
            gtMaster.setStatusCodeDate(now);
        }
        this.updateMemoText(stgGageMaster, gtMaster);
        if (!isNullorEmpty(gtMaster.getRecalcCalDue()) && "T".equals(
                gtMaster.getRecalcCalDue()) && gtMaster.getRecalcCalStatusDate() == null) {
            gtMaster.setRecalcCalStatusDate(now);
        }
        gtMasterDAO.saveOrUpdateGtMaster(gtMaster, false);
        gtMaster = gtMasterDAO.getGtMaster(stgGageMaster.getBusinessUnit(), gtMaster.getToolNum());
        return gtMaster;
    }

    GtMaster setGtMasterObject(StgGageMaster stgGageMaster, GtMaster gtMaster, AgentInfoDTO agentInfo) throws Exception {
        Long gtMasterPk = gtMaster.getGtMasterPk();
        String loginid = EnumTypes.LOG_MESSAGE.SYSTEM.getValue();
        Date now = dateUtils.getCurrentUTCDate();
        if (gtMasterPk != null && gtMasterPk > 0) {
            gtMaster = populateGtMasterRecord(stgGageMaster, gtMaster, loginid, now, agentInfo);
        } else {
            gtMaster = new GtMaster();
            gtMaster = populateNewGtMasterRecord(stgGageMaster, gtMaster, loginid, now, agentInfo);
        }
        return gtMaster;
    }

    GtLocation createLocationObject(StgGageMaster stgGtMaster) {
        GtLocation gtLocation = new GtLocation();
        gtLocation.setLocation(stgGtMaster.getLocation());
        gtLocation.setStockRoom(stgGtMaster.getStockRoom());
        gtLocation.setGtype(stgGtMaster.getGtype());
        gtLocation.setBusinessUnit(stgGtMaster.getBusinessUnit());
        gtLocation.setRStatus("A");
        gtLocation.setRevisedBy(EnumTypes.LOG_MESSAGE.SYSTEM.getValue());
        gtLocation.setDateRevised(dateUtils.getCurrentUTCDate());
        return gtLocation;
    }

    void populateLocation(StgGageMaster stgGageMaster) {
        try {
            GtLocation gtLocation = gtLocationDAO.getLocation(stgGageMaster.getLocation(), stgGageMaster.getGtype(),
                    stgGageMaster.getStockRoom(), stgGageMaster.getBusinessUnit());
            if (gtLocation == null) {
                gtLocation = createLocationObject(stgGageMaster);
                gtLocationDAO.saveOrUpdateStockRoomLocation(gtLocation, true);
            }
        } catch (Exception e) {
            logger.error("InterfaceToTipQaDataService.populateLocation Exception ", e);
        }
    }

    GtCategory createCategoryObjct(StgGageMaster stgGageMaster) {
        GtCategory gtCategory = new GtCategory();
        gtCategory.setCategory(stgGageMaster.getCategory());
        gtCategory.setRStatus("A");
        gtCategory.setBusinessUnit(stgGageMaster.getBusinessUnit());
        gtCategory.setRevisedBy(EnumTypes.LOG_MESSAGE.SYSTEM.getValue());
        gtCategory.setDateRevised(dateUtils.getCurrentUTCDate());
        return gtCategory;
    }

    void populateCategory(StgGageMaster stgGageMaster) {
        try {
            GtCategory gtCategory = gtCategoryDAO.getCategory(stgGageMaster.getCategory(),
                    stgGageMaster.getBusinessUnit());
            if (gtCategory == null) {
                gtCategory = createCategoryObjct(stgGageMaster);
                gtCategoryDAO.saveOrUpdateAssetCategory(gtCategory, true);
            }
        } catch (Exception e) {
            logger.error("InterfaceToTipQaDataService.populateCategory Exception ", e);
        }
    }

    GtCommCode createCommCodeObject(StgGageMaster stgGageMaster) {
        GtCommCode gtCommCode = new GtCommCode();
        gtCommCode.setCommRefNum(stgGageMaster.getCommRefNum());
        gtCommCode.setBusinessUnit(stgGageMaster.getBusinessUnit());
        gtCommCode.setAppliesToCalibration("T");
        gtCommCode.setAppliesToPm("T");
        gtCommCode.setRStatus("A");
        gtCommCode.setRevisedBy(EnumTypes.LOG_MESSAGE.SYSTEM.getValue());
        gtCommCode.setDateRevised(dateUtils.getCurrentUTCDate());
        return gtCommCode;
    }

    void populateCommRefNum(StgGageMaster stgGageMaster) {
        try {
            GtCommCode gtCommCode = gtCommCodeDAO.getGtCommCode(stgGageMaster.getCommRefNum(),
                    stgGageMaster.getBusinessUnit());
            if (gtCommCode == null) {
                gtCommCode = createCommCodeObject(stgGageMaster);
                gtCommCodeDAO.saveOrUpdateProcedureCode(gtCommCode, true);
            }
        } catch (Exception e) {
            logger.error("InterfaceToTipQaDataService.populateCommRefNum Exception ", e);
        }
    }

    private void initializeGtMaster(GtMaster gtMaster) {
        if (isNullorEmpty(gtMaster.getCalStandard())) {
            gtMaster.setCalStandard("F");
        }
        if (isNullorEmpty(gtMaster.getDelinqNoticeSent())) {
            gtMaster.setDelinqNoticeSent("F");
        }
        if (isNullorEmpty(gtMaster.getCalStatus())) {
            gtMaster.setCalStatus("N");
        }
        if (isNullorEmpty(gtMaster.getUseAsTstStation())) {
            gtMaster.setUseAsTstStation("F");
        }
        if (isNullorEmpty(gtMaster.getRStatus())) {
            gtMaster.setRStatus("A");
        }
        if (isNullorEmpty(gtMaster.getUseAsFreqAdj())) {
            gtMaster.setUseAsFreqAdj("F");
        }
        if (isNullorEmpty(gtMaster.getPmStatus())) {
            gtMaster.setPmStatus("N");
        }
        if (isNullorEmpty(gtMaster.getInvLastAccounted())) {
            gtMaster.setInvLastAccounted("F");
        }
        if (isNullorEmpty(gtMaster.getRecalcCalDue())) {
            gtMaster.setRecalcCalDue("F");
        }
        if (isNullorEmpty(gtMaster.getUidConfirmed())) {
            gtMaster.setUidConfirmed("F");
        }
    }

    void populateOtherRelatedTablesOfGtMaster(StgGageMaster stgGageMaster) {

        if (stgGageMaster.getLocation() != null && !"".equals(stgGageMaster.getLocation())) {
            populateLocation(stgGageMaster);
        }
        if (stgGageMaster.getCategory() != null && !"".equals(stgGageMaster.getCategory())) {
            populateCategory(stgGageMaster);
        }
        if (stgGageMaster.getCommRefNum() != null && !"".equals(stgGageMaster.getCommRefNum())) {
            populateCommRefNum(stgGageMaster);
        }
    }

    private GtMaster saveGtMaster(StgGageMaster stgGageMaster, AgentInfoDTO agentInfo) throws Exception {
        GtMaster gtMaster = gtMasterDAO.getGtMaster(agentInfo.getBusinessUnit(), stgGageMaster.getToolNum());
        if (gtMaster == null) {
            gtMaster = new GtMaster();

        }
        populateOtherRelatedTablesOfGtMaster(stgGageMaster);
        gtMaster = setGtMasterObject(stgGageMaster, gtMaster, agentInfo);

        return gtMaster;
    }

    private void processStgGageItem(StgGageMaster stgGtMaster, String businessUnit, AgentInfoDTO agentInfo, long logId,
                                    List<AgentLogDTO> logs) throws IOException, SQLException {
        String errorMessage = "";
        //GtMasterRequestDTO agentGageItem = initializeGageRequestDTO(stgGtMaster, businessUnit, agentInfo, logId);
        try {
            String validationResult = validateStgGageRecord(stgGtMaster, businessUnit);
            if (!"Success".equals(validationResult)) {
                errorMessage = processErrorInAgentOperation(validationResult, null, "processStgGageItem", agentInfo,
                        logs, logId);
                return;
            }
            saveGtMaster(stgGtMaster, agentInfo);
        } catch (Exception e) {
            errorMessage = processErrorInAgentOperation(e.getMessage(), e, "processStgGageItem", agentInfo, logs,
                    logId);
        } finally {
            setAgentProcessedRecordStatus(stgGtMaster, isNullorEmpty(errorMessage), errorMessage);
            stgGtCalRecordDAO.saveOrUpdate(stgGtMaster);
        }
    }


    private String validateStgGageRecord(StgGageMaster stgGageRecord, String businessUnit) {
        GtType gtType = gtTypeDao.getGtType(stgGageRecord.getGtype(), stgGageRecord.getBusinessUnit(),
                businessUnitDAO.getBusinessUnitList(businessUnit));
        if (gtType == null) {
            return PropertyUtil.getString("G_TYPE_MISSING_GAGE_MASTER_AGENT") + ": " + stgGageRecord.getToolNum();
        }
        return "Success";
    }

    private void saveSetAgentProcessedRecordStatus(StgBase processedStgRecord, boolean success,
                                                   String errorMessage) throws SQLException {
        setAgentProcessedRecordStatus(processedStgRecord, success, errorMessage);
        businessUnitDAO.saveOrUpdate(processedStgRecord);
    }

    private long saveAttachment(String moduleType, String businessUnit, String fileName, byte[] attachment,
                                String loginId) throws SQLException {
        AttachmentUpdateRequestDTO attachmentUpdateRequestDTO = new AttachmentUpdateRequestDTO();
        attachmentUpdateRequestDTO.setUpdateKind(UpdateKind.Insert);
        attachmentUpdateRequestDTO.setModuleType(moduleType);
        attachmentUpdateRequestDTO.setFilename(fileName);
        attachmentUpdateRequestDTO.setAttachment(attachment);
        attachmentUpdateRequestDTO.setStoreFile("T");
        attachmentUpdateRequestDTO.setStoreDoc("F");
        attachmentUpdateRequestDTO.setBusinessUnit(businessUnit);
        attachmentUpdateRequestDTO.setProprietary("F");
        attachmentUpdateRequestDTO.setAtRev(0);
        attachmentUpdateRequestDTO.setDocRev("1A");
        attachmentUpdateRequestDTO.setDocViewed("F");
        attachmentUpdateRequestDTO.setAtSn(0L);
        attachmentUpdateRequestDTO.setLoginId(loginId);
        AttachmentResponseDTO responseDTO = attachmentsDAO.updateAttachment(attachmentUpdateRequestDTO);
        return responseDTO.getAttachmentGrp();
    }

    private String getDefaultFileName(String moduleName, String identifier, String businessUnit) {
        return moduleName + "_" + businessUnit + "_" + identifier + "_FileAttachment";
    }

    private Boolean processBomLowerExt(SnBomUpper templateBomUpper, SnBomLower snBomLower){
        Boolean success;
        SnBomLower templateLower = itemDAO.getSnBomLower(templateBomUpper.getUlsn(), templateBomUpper.getUlRev(),
                snBomLower.getLlPartNumber(), snBomLower.getLlOrder(), templateBomUpper.getBusinessUnit(),
                snBomLower.getLlRefDesignator(), snBomLower.getHostItemid(), null, templateBomUpper.getWorkOrder(), snBomLower.getLlComponentBomConfigId());

        SnBomLowerExt templateLowerExt = !isNull(templateLower.getSnBomLowerExt()) ?
                templateLower.getSnBomLowerExt() : itemDAO.getSnBomLowerExt(templateLower.getSnBomLowerPk());

        SnBomLowerExt snBomLowerExt = !isNull(snBomLower.getSnBomLowerExt()) ?
                snBomLower.getSnBomLowerExt() : itemDAO.getSnBomLowerExt(snBomLower.getSnBomLowerPk());

        if(templateLowerExt.getSnBomLowerPk() > 0){
            snBomLowerExt.setCureStepOrder(isNull(snBomLowerExt.getCureStepOrder()) ?
                    templateLowerExt.getCureStepOrder() : snBomLowerExt.getCureStepOrder());
            snBomLowerExt.setCureSubStepOrder(isNull(snBomLowerExt.getCureSubStepOrder()) ?
                    templateLowerExt.getCureSubStepOrder() : snBomLowerExt.getCureSubStepOrder());
        }
        snBomLower.setSnBomLowerExt(snBomLowerExt);
        snBomLowerExt.setSnBomLower(snBomLower);
        success = stgBomDAO.saveOrUpdate(snBomLowerExt);
        return success;
    }

    public Boolean processAgentPoClause(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        Boolean response = false;
        List<AgentLogDTO> logs = interfaceAgentLogDTO.getLogs();
        int agentRecordProcessCount = 0;
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        String businessUnit = agentInfo.getBusinessUnit();
        long logId = interfaceAgentLogDTO.getLogId();
        String uniqueIdentifier = "";

        try {
            agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                    "Started Po Clause");
            List<StgClauseCode> stgClauseCodes = stgPoLineDAO.getClauseCodes(businessUnit);
            if(stgClauseCodes != null) {
                agentRecordProcessCount = stgClauseCodes.size();
            }
            try {
                for (StgClauseCode stgClauseCode : stgClauseCodes) {
                    if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                        break;
                    }
                    uniqueIdentifier = "Clause Code - Clause Code: " + stgClauseCode.getClauseCode();
                    String errorMessage = null;
                    agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, uniqueIdentifier, logs);

                    GClauseCode gClauseCode = stgPoLineDAO.getClauseCode(businessUnit, stgClauseCode.getClauseCode());
                    Boolean newRecord = !(gClauseCode.getGClauseCodePk() > 0L);
                    if ("A".equals(gClauseCode.getRStatus())) {
                        if ("D".equals(stgClauseCode.getTransType()) && !newRecord) {
                            gClauseCode.setRStatus("I");
                        }

                        ZNextId zNextIdForMemoText = itemDAO.getNext("RI_MEMO_TEXT", businessUnit, "MTSN");
                        long mtsn = zNextIdForMemoText.getNextId();

                        mtsn = memosDAO.updateMemoUsingTransaction("RI", stgClauseCode.getClauseText(), businessUnit,
                                mtsn);//ToDO: Needs Testing.
                        gClauseCode.setClauseMtsn(mtsn);

                        Blob attachment = stgClauseCode.getFileAttachmentBlob();
                        if (!isNull(attachment)) {
                            //getting attachment group
                            if (attachment.length() > 2000 * 1024) {
                                agentLog.addNextAgentLog(agentInfo, logId,
                                        EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.WARNING,
                                        "The Attachment File " + stgClauseCode.getAttachmentFileName() + " not " +
                                                "imported. The Attachment Size" + ((int) (attachment.length() / 1024)) + " " +
                                                "exceeds the Maximum Attachment Size allowed 2000 mb in Access " + "Control" +
                                                "/Setup/Global Product Parameters,",
                                        logs);
                                continue;
                            }
                            ZNextId zNextIdForAttachmentGroup = itemDAO.getNext("RI_CRIT_ATTACH", businessUnit,
                                    "ATTACHMENT");
                            long atsn = zNextIdForAttachmentGroup.getNextId();
                            AttachmentUpdateRequestDTO attachmentUpdateRequestDTO = new AttachmentUpdateRequestDTO();
                            attachmentUpdateRequestDTO.setUpdateKind(UpdateKind.Insert);
                            attachmentUpdateRequestDTO.setModuleType("RI");
                            attachmentUpdateRequestDTO.setFilename(stgClauseCode.getAttachmentFileName());
                            attachmentUpdateRequestDTO.setAttachment(
                                    attachment.getBytes(1l, (int) attachment.length()));
                            attachmentUpdateRequestDTO.setStoreFile("T");
                            attachmentUpdateRequestDTO.setStoreDoc("F");
                            attachmentUpdateRequestDTO.setBusinessUnit(businessUnit);
                            attachmentUpdateRequestDTO.setProprietary("F");
                            attachmentUpdateRequestDTO.setAtRev(0);
                            attachmentUpdateRequestDTO.setDocRev("1A");
                            attachmentUpdateRequestDTO.setDocViewed("F");
                            attachmentUpdateRequestDTO.setAtSn(atsn);
                            attachmentUpdateRequestDTO.setLoginId("system");
                            AttachmentResponseDTO responseDTO = attachmentsDAO.updateAttachment(
                                    attachmentUpdateRequestDTO);
                            gClauseCode.setAttachmentGrp(responseDTO.getAttachmentGrp());
                        } else {
                            gClauseCode.setAttachmentGrp(0);
                        }

                        copyProperties(stgClauseCode, gClauseCode, getNullPropertyNames(stgClauseCode));
                        gClauseCode.setDateRevised(dateUtils.getCurrentUTCDate());
                        gClauseCode.setRevisedBy(EnumTypes.LOG_MESSAGE.SYSTEM.getValue());
                        Boolean saveResult = true;
                        try {
                            gClauseCodeDAO.saveOrUpdateClauseCode(gClauseCode, newRecord);
                        } catch (Exception e) {
                            saveResult = false;
                            errorMessage = e.getMessage();
                            logger.error(e);
                        }
                        stgClauseCode.setrStatus(saveResult ? "C" : "E");
                        ErrorHandler.handleError(ErrorHandler.getStat(saveResult), errorMessage, stgClauseCode);
                        interfaceAgentNotificationService.handleAgentNotifications(stgClauseCode, uniqueIdentifier, interfaceAgentLogDTO.getAgentNotifications());
                        stgPoLineDAO.saveClauseCode(stgClauseCode, false, logId, agentInfo, logs);
                    }
                }
            } finally {
                agentLog.pushAgentLog(logs, true);
            }
            logs.clear();
            response = true;
            agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                    "Completed Po Clause");
        } catch (Exception e) {
            logExceptionForAgent(e, "InterfaceToTipQaDataService.processAgentPoClause", uniqueIdentifier, interfaceAgentLogDTO);
        } finally {
            completeAgentLogForAgent("PO Clause", agentRecordProcessCount, interfaceAgentLogDTO);
        }
        return response;
    }

    public void processReceiverAutomation(List<RiRecord> receiverRecords, AgentInfoDTO agentInfo, long logId) throws Exception {
        List<Pair<EnumTypes.BACKGROUND_AGENT_LOG_LEVEL, String> > automationLogs = new ArrayList<>();
        List<AgentLogDTO> logs = new ArrayList<>();
        try {
            agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                    "Started Automation Process");
            GBusinessUnit gBusinessUnit = businessUnitDAO.getGBusinessUnit(agentInfo.getBusinessUnit());
            for (RiRecord receiver : receiverRecords) {
                try {
                    agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                            "Starting automation for receiver  "+ receiver.getReceiverNum() , logs);
                    boolean isAutomated = receivingInspectionService.automateReceiver(receiver, gBusinessUnit, automationLogs, true);
                    for (Pair<EnumTypes.BACKGROUND_AGENT_LOG_LEVEL, String> logDetails : automationLogs) {
                        String logTrace = PropertyUtil.getString(logDetails.getRight());
                        agentLog.addNextAgentLog(agentInfo, logId, logDetails.getLeft(), logTrace, logs);
                    }
                    if(isAutomated) {
                        agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                "Receiver "+ receiver.getReceiverNum() + " is successfully Automated", logs);
                    } else {
                        agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                "Receiver "+ receiver.getReceiverNum() + " is not eligible for Automation", logs);
                    }
                    automationLogs.clear();
                } catch (Throwable th) {
                    logger.error(th.getMessage(), th);
                    agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                            "Exception Occurred while automating " + receiver.getReceiverNum(), logs);
                }
            }
        } catch (Throwable e) {
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "Exception Occurred while automating receivers", logs);
        } finally {
            agentLog.pushAgentLog(logs, true);
            agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                    "Automation Process Ended");
        }
    }

    public Boolean processAgentItemMaster(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        Boolean response = false;
        try {
            response = processItemMaster(interfaceAgentLogDTO);

            // Alternate Item
            boolean shouldRunAltItem = shouldProcessAltItem(interfaceAgentLogDTO.getAgentInfo());
            if (shouldRunAltItem) {
                response = processSubAgentAltItem(interfaceAgentLogDTO) && response;
            }
        } catch (Exception e) {
            logExceptionForAgent(e, "InterfaceToTipQaDataService.processAgentItemMaster", null, interfaceAgentLogDTO);
        }
        return response;
    }

    private boolean shouldProcessAltItem(AgentInfoDTO agentInfo) {
        return !agentInfo.getMrpType().equals(EnumTypes.MRP_TYPE.ORACLE.getValue());
    }

    private Boolean processSubAgentAltItem(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        Boolean response = false;
        int agentRecordProcessCount = 0;
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        String businessUnit = agentInfo.getBusinessUnit();
        long logId = interfaceAgentLogDTO.getLogId();
        List<AgentLogDTO> logs = interfaceAgentLogDTO.getLogs();
        String uniqueIndentifier = "";

        try {
            agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                    "Started Alternate Item");

            List<StgAltItem> stgAltItemList = stgAltItemDAO.getAltItem(businessUnit);
            if (stgAltItemList != null) {
                agentRecordProcessCount = stgAltItemList.size();
            }
            for (StgAltItem stgAltItem : stgAltItemList) {
                if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                    break;
                }
                uniqueIndentifier = "Alternate Item record - Part Number: " + stgAltItem.getPartNumber() + "; Sequence: " + stgAltItem.getAltPartSeqNo()
                        + "; Mfg. PN: " + stgAltItem.getMfgPartNumber() + "; Supplier PN: " + stgAltItem.getSupplierPartNumber();

                String errorMessage = null;
                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, uniqueIndentifier, logs);

                Boolean saveResult = true;
                String[] propertiesToSkip = null;
                Boolean newRecord = false;

                GAltItem altItem = itemDAO.getAtlItem(businessUnit, stgAltItem.getPartNumber(), stgAltItem.getAltPartSeqNo());

                newRecord = !(altItem.getGAltItemPk() > 0L);
                altItem.setRStatus("A");

                if ("D".equals(stgAltItem.getTransType()) && !newRecord) {
                    altItem.setRStatus("I");  //Inactivate the Alternate Item in main table
                }

                applyOverwriteSettings(logId, agentInfo, stgAltItem, altItem, newRecord, new HashMap<>(), propertiesToSkip);

                altItem.setWhoModified(EnumTypes.LOG_MESSAGE.SYSTEM.getValue());
                altItem.setDateModified(dateUtils.getCurrentUTCDate());

                try {
                    itemDAO.saveOrUpdate(altItem);
                } catch (Exception e) {
                    saveResult = false;
                    errorMessage = e.getMessage();
                    logger.error(e);
                }

                stgAltItem.setrStatus(saveResult ? "C" : "E");
                ErrorHandler.handleError(ErrorHandler.getStat(saveResult), errorMessage, stgAltItem);
                interfaceAgentNotificationService.handleAgentNotifications(stgAltItem, uniqueIndentifier, interfaceAgentLogDTO.getAgentNotifications());
                stgAltItemDAO.saveAltItem(stgAltItem, false, logId, agentInfo, logs);
            }
            response = true;
        }
        catch (Exception e) {
            logExceptionForAgent(e, "InterfaceToTipQaDataService.processAgentAltItem", uniqueIndentifier, interfaceAgentLogDTO);
        }
        finally {
            completeAgentLogForAgent("Alternate Item", agentRecordProcessCount, interfaceAgentLogDTO);
        }
        return response;
    }

    private String setErrorStatusInParentStgTable(long logId, List<AgentLogDTO> logs, StgBase base,
                                                  BaseDAO baseDAO, AgentInfoDTO agentInfo, String logMsg) {
        String errorMessage = null;

        if(base == null || "E".equals(base.getrStatus())) {
            return errorMessage;
        }

        try {
            ErrorHandler.setStgTableError(EnumTypes.ERROR_CODE.INTERFACE_CHILD_FAILED, base);
            baseDAO.saveOrUpdate(base);
        } catch (Exception ex) {
            errorMessage = ex.getMessage();
            String stackTrace = AgentUtil.getStackTraceMessage(ex);
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    logMsg + ex.getMessage(), logs, stackTrace);
            logger.error(ex);
        }
        return errorMessage;
    }

    private void populateReceiverCustomData(StgReceiver stgReceiver, RiRecord riRecord, boolean isNewRecord, AgentInfoDTO agentInfo) throws Exception{
        List<NcCustomElementDataDTO> customElementsDataToSave = new ArrayList<>();
        List<CustomElementDTO> customElements = receivingInspectionService.getReceiverCustomElements(stgReceiver.getBusinessUnit());
        Map<String, Long> customFieldsOverWriteSettings = getOverWriteSettingsForReceiverCustomFields(agentInfo);
        List<ImCustomData> itemMasterFlowableCustomDataList = new ArrayList<>();
        List<Long> flowableItemMasterElementIds = new ArrayList<>();
        if(riRecord.getPartNumber() != null) {
            ItemMasterRequestDTO itemMasterInfoReqDto = new ItemMasterRequestDTO();
            itemMasterInfoReqDto.setPartNumber(riRecord.getPartNumber());
            itemMasterInfoReqDto.setBusinessUnit(riRecord.getBusinessUnit());
            itemMasterInfoReqDto.setFetchFlowableCustomElements(true);
            ItemMasterResponseDTO itemMasterInfo = itemMasterService.getItemMaster(itemMasterInfoReqDto);
            if(itemMasterInfo != null && itemMasterInfo.getFlowableCustomElements() != null) {
                itemMasterFlowableCustomDataList.addAll(itemMasterInfo.getFlowableCustomElements());
            }
            flowableItemMasterElementIds = itemMasterFlowableCustomDataList.stream().map(record -> record.getElementId()).collect(Collectors.toList());
        }
        for(CustomElementDTO element : customElements) {
            if(flowableItemMasterElementIds.contains(element.getElementId())) {
                ImCustomData imCustomData = itemMasterFlowableCustomDataList.stream().filter(record -> record.getElementId() == element.getElementId()).findFirst().orElse(new ImCustomData());
                customElementsDataToSave.add(customDataCaptureService.flowItemMasterElementValueToModuleRecord(element, imCustomData, "RI"));
            }
            if(!"receiverInterface".equals(element.getElementType())) {
                continue;
            }
            ObjectMapper objectMapper = new ObjectMapper();
            JsonNode response = objectMapper.readTree(element.getAttributes());
            JsonNode receiverInterfaceField = response.get("receiverInterfaceField");
            if(receiverInterfaceField != null) {
                String fieldName = receiverInterfaceField.asText();
                String fieldValue = null;
                switch (fieldName) {
                    case "CUSTOM1":
                        fieldValue = stgReceiver.getCustom1();
                        break;
                    case "CUSTOM2":
                        fieldValue = stgReceiver.getCustom2();
                        break;
                    case "CUSTOM3":
                        fieldValue = stgReceiver.getCustom3();
                        break;
                    default:
                        break;
                }
                Long OVERWRITE_SETTINGS_DO_NOT_ALLOW_VALUE = 2L;
                if ((isNewRecord || customFieldsOverWriteSettings.get(fieldName) < OVERWRITE_SETTINGS_DO_NOT_ALLOW_VALUE) && !isNullorEmpty(fieldValue)) {
                    NcCustomElementDataDTO elementData = new NcCustomElementDataDTO();
                    elementData.setElementId(element.getElementId());
                    elementData.setGUiElementsFk(element.getGUiElementsPk());
                    elementData.setTextValue(fieldValue);
                    customElementsDataToSave.add(elementData);
                }
            }

        }

        if(!customElementsDataToSave.isEmpty()) {
            receivingInspectionService.saveOrUpdateRiCustomData(customElementsDataToSave, riRecord, "receivingInspection", EnumTypes.LOG_MESSAGE.SYSTEM.getValue());
        }

    }
    public Map<String, Long> getOverWriteSettingsForReceiverCustomFields(AgentInfoDTO agentInfo) {
        List<GAgentOverwriteSettings> overwriteSettingsList = interfaceService.getAgentOverwriteSettings(agentInfo.getInterfaceType(),
                agentInfo.getAgentType(), agentInfo.getBusinessUnit(), agentInfo.getMrpType());
        Map<String, Long> customFieldsMap = new HashMap<>();
        for(GAgentOverwriteSettings overwriteSettings : overwriteSettingsList) {
            if( overwriteSettings.getOverwriteField().equals("CUSTOM1")
                || overwriteSettings.getOverwriteField().equals("CUSTOM2")
                || overwriteSettings.getOverwriteField().equals("CUSTOM3")) {
                customFieldsMap.put(overwriteSettings.getOverwriteField(), overwriteSettings.getOverwriteSetting());
            }
        }
        return customFieldsMap;
    }

    private boolean processLowerConfigForPicklistExplosion(Map<BigDecimal, Boolean> lowerConfigProcessedCnt, BigDecimal llsn,
                                                      int filteredListSize){
        if(lowerConfigProcessedCnt.get(llsn) == null){
            lowerConfigProcessedCnt.put(llsn, true);
        }else if(lowerConfigProcessedCnt.values().stream().collect(Collectors.toList()).size() != filteredListSize){
            return false;
        }
        return true;
    }

    private void updateUpperTraceability(long ulsn, BigDecimal oldUlRev,
                                         BigDecimal newUlRev, String businessUnit) throws Exception {
        SnUpperLevel snUpperLevel = itemDAO.getSnUpperLevel(businessUnit, ulsn, oldUlRev);
        snUpperLevel.setUlRev(newUlRev);
        itemDAO.saveSnUpperLevel(snUpperLevel);
    }

    private boolean equalBigDecimal(BigDecimal value1, BigDecimal value2){
        return !isNull(value1) && !isNull(value2) && value1.longValue() == value2.longValue();
    }

    private BigDecimal getQuantity(Session session, long poDistributionId, String hostOrderNumber, long shipmentlineId) {
        StringBuilder sb = new StringBuilder(1024);
        sb.append(" select QUANTITY ");
        sb.append(" from APPS.RCV_TRANSACTIONS ");
        sb.append(" where PO_DISTRIBUTION_ID = :poDistributionId AND ");
        sb.append(" TRANSACTION_ID = :transactionID AND ");
        sb.append(" SHIPMENT_LINE_ID = :shipmentlineId AND ");
        sb.append(" DESTINATION_TYPE_CODE = 'INVENTORY' AND ");
        sb.append(" TRANSACTION_TYPE = 'CORRECT'");
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("poDistributionId", poDistributionId);
        query.setParameter("transactionID", hostOrderNumber);
        query.setParameter("shipmentlineId", shipmentlineId);
        BigDecimal result = (BigDecimal) query.uniqueResult();
        return result;
    }

    private boolean shouldUpdateRouting(boolean newRecord, StgRouting stgRouting, GRouteCode gRouting, AgentInfoDTO agentInfo) {
        return newRecord || EnumTypes.MRP_TYPE.DELTEK.getValue().equals(agentInfo.getMrpType())
                || (EnumTypes.MRP_TYPE.TIPQA.getValue().equals(agentInfo.getMrpType()) && "D".equals(stgRouting.getTransType()))
                || checkIfRoutingInfoChanged(stgRouting, gRouting) ;
    }

    private boolean shouldUpdateRouteOpStep(boolean newRecord, StgRouting stgRouting, GRouteOperationSteps op, AgentInfoDTO agentInfo){
        return !newRecord && !EnumTypes.MRP_TYPE.DELTEK.getValue().equals(agentInfo.getMrpType())
                && (stgRouting.getStepOrderDesc() != null && stgRouting.getStepOrderDesc().equals(op.getStepOrderDesc())
                && stgRouting.getOperationCode() != null && stgRouting.getOperationCode().equals(op.getOperationCode())
                && stgRouting.getDeptCode() != null && stgRouting.getDeptCode().equals(op.getDeptCode()));
    }

    public void logExceptionForAgent(Exception ex, String functionName, String uniqueIdentifier, InterfaceAgentLogDTO logDTO) throws Exception {
        String stackTrace = AgentUtil.getStackTraceMessage(ex);
        String errorMessage = functionName + " Exception: " + ex.getMessage();
        agentLog.addNextAgentLog(logDTO.getAgentInfo(), logDTO.getLogId(), EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION, errorMessage, logDTO.getLogs(), stackTrace);
        interfaceAgentNotificationService.handleAgentNotifications(errorMessage, uniqueIdentifier, logDTO.getAgentNotifications());
        logger.error(ex);
    }

    public void completeAgentLogForAgent(String agentName, Integer agentRecordProcessCount, InterfaceAgentLogDTO logDTO) throws Exception {
        agentLog.pushAgentLog(logDTO.getLogs(), true);
        agentLog.pushNextAgentLog(logDTO.getLogId(), logDTO.getAgentInfo(), EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed " + agentName);

        if (agentRecordProcessCount > 0L) {
            agentLog.pushNextAgentLog(logDTO.getLogId(), logDTO.getAgentInfo(), EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, agentRecordProcessCount + " Records have been processed by the " + agentName + " Agent");
        }
    }

    public String getInterfaceTimeZoneId(AgentInfoDTO agentInfo) {
        InterfaceProfileToBuDTO interfaceProfile = HostConnectionUtils.getHostInterfaceProfile(agentInfo);
        if (!isNullorEmpty(interfaceProfile.getTimeZoneId())) {
            return interfaceProfile.getTimeZoneId();
        } else {
            return businessUnitDAO.getBuTimeZone(agentInfo.getBusinessUnit());
        }
    }

    private Map<String, Boolean> getTimeZoneConversionFields(Object object) {
        Class className = object.getClass();
        if(timezoneConversionFieldMap.containsKey(className)) {
            return timezoneConversionFieldMap.get(className);
        }
        String[] properties = new String[0];
        Map<String, Boolean> propertiesMap = new HashMap<>();
        if(className.equals(GRepairOrders.class)) {
            properties = new String[] {"dateCreated", "dateClosed"};
        } else if(className.equals(RiRecord.class)) {
            properties = new String[] {"dateRec", "dateCompleted"};
        } else if (className.equals(SnBomLower.class)) {
            properties = new String[] {"llEffectStartDate", "llEffectEndDate", "llComponentReleaseDate"};
        } else if(className.equals(GWorkOrders.class)) {
            properties = new String[]{"jobDate", "schCompleteDate", "configEffDate"};
        } else if(className.equals(RiPoLineItem.class)) {
            properties = new String[]{"processDate"};
        } else if(className.equals(Nonconform.class)) {
            properties = new String[] {"ncDateCreat"};
        }
        for(String property : properties) {
            propertiesMap.put(property, true);
        }
        propertiesMap.put("hostLastImportDate",true);
        timezoneConversionFieldMap.put(className, propertiesMap);
        return propertiesMap;
    }

    private Boolean shouldProcessReceiverRecord(StgReceiver stgReceiver, AgentInfoDTO agentInfo, Long logId, List<AgentLogDTO> logs,
                                                Map<String, Integer> receiverDatesCountMap) throws Exception {
        if(agentInfo.getMrpType().equals(EnumTypes.MRP_TYPE.TIPQA.getValue()) &&
                (!receiverDatesCountMap.containsKey(stgReceiver.getReceiverNum())  || receiverDatesCountMap.get(stgReceiver.getReceiverNum()) == 0)) {
            String logtrace = "could not be processed due to missing child records in STG_RECEIVER_DATES";
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                    "Receiver " + stgReceiver.getReceiverNum() + " " + logtrace , logs);
            throw new Exception(logtrace);

        }
        return true;
    }

    private Map<String, Integer> getReceiverDatesRecordCount(List<StgReceiver> stgReceivers, AgentInfoDTO agentInfo) {
        List<String> distinctReceiverList = stgReceivers.stream()
                .map(stgReceiver-> stgReceiver.getReceiverNum())
                .distinct()
                .collect(Collectors.toList());
        return stgReceiverDAO.receiverDatesRecordCount(distinctReceiverList, agentInfo.getBusinessUnit(), "A");
    }

    private GAgentOverwriteSettings getOverWriteSettingForHostLastImportDate() {
        GAgentOverwriteSettings overwriteSettingsForHostLastImportDate = new GAgentOverwriteSettings();
        overwriteSettingsForHostLastImportDate.setOverwriteSetting(0);
        overwriteSettingsForHostLastImportDate.setOverwriteField("HOST_LAST_IMPORT_DATE");
        return overwriteSettingsForHostLastImportDate;
    }

    private void handleForAutoAssignSerialWarningNotification(StgWorkOrder stgWorkOrder, InterfaceAgentLogDTO logDTO) throws Exception {
        String message = "Unable to auto assign work order serial numbers because " + PropertyUtil.getString("SN_MET_ENDING_SN_THRESHOLD");
        String uniqueIdentifier = "Part Number: " + stgWorkOrder.getPartNumber() + " Work Order: " + stgWorkOrder.getWorkOrder();
        interfaceAgentNotificationService.handleAgentNotifications(message, uniqueIdentifier, logDTO.getAgentNotifications(), true);
    }

    private String getRecordStatus(Boolean newLowerRecord, Boolean shouldProcessSnLower, String transType) {
        String recordStatus;
        if (newLowerRecord && shouldProcessSnLower) {
            recordStatus = "New Record Inserted";
        } else if (!newLowerRecord && shouldProcessSnLower) {
            recordStatus = "Updated Row";
        } else if ("D".equals(transType) && shouldProcessSnLower) {
            recordStatus = "Row Deleted";
        } else {
            recordStatus = "Skipped, No Change";
        }
        return recordStatus;
    }
}
