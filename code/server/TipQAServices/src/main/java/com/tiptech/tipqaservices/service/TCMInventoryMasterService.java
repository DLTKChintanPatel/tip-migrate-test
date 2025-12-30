// LINT_TAG C8EAF7AA77137F79A5CD82DF467E2A33E00D031739FF19F83F8868F28594D189
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.dao.GHostTransDAO;
import com.tiptech.tipqadatamodel.dao.GHostTransDispDAO;
import com.tiptech.tipqadatamodel.dao.GLotTransactionsDAO;
import com.tiptech.tipqadatamodel.dao.GSetupDAO;
import com.tiptech.tipqadatamodel.dao.GtAssetToStockRoomRelDAO;
import com.tiptech.tipqadatamodel.dao.GtLocationDAO;
import com.tiptech.tipqadatamodel.dao.GtMasterDAO;
import com.tiptech.tipqadatamodel.dao.InterfaceDAO;
import com.tiptech.tipqadatamodel.dao.ItemDAO;
import com.tiptech.tipqadatamodel.dao.MemosDAO;
import com.tiptech.tipqadatamodel.dao.ProjectDAO;
import com.tiptech.tipqadatamodel.dao.ReceivingDAO;
import com.tiptech.tipqadatamodel.dao.RecordLockingDAO;
import com.tiptech.tipqadatamodel.dao.RiRecordDAO;
import com.tiptech.tipqadatamodel.dao.RiTransactDAO;
import com.tiptech.tipqadatamodel.dao.SecurityDAO;
import com.tiptech.tipqadatamodel.dao.SnBomLowerDAO;
import com.tiptech.tipqadatamodel.dao.SrReceiverDAO;
import com.tiptech.tipqadatamodel.dao.TCMAllocationStatusDAO;
import com.tiptech.tipqadatamodel.dao.TcmInventoryDAO;
import com.tiptech.tipqadatamodel.dao.TemperatureControlledMaterialDAO;
import com.tiptech.tipqadatamodel.dao.TraceableConfigurationListDAO;
import com.tiptech.tipqadatamodel.dao.UserDAO;
import com.tiptech.tipqadatamodel.dao.UtilDAO;
import com.tiptech.tipqadatamodel.dao.WorkOrderDAO;
import com.tiptech.tipqadatamodel.domain.AcIds;
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.GHostTrans;
import com.tiptech.tipqadatamodel.domain.GHostTransDisp;
import com.tiptech.tipqadatamodel.domain.GItemMaster;
import com.tiptech.tipqadatamodel.domain.GItemMasterExt;
import com.tiptech.tipqadatamodel.domain.GLockFile;
import com.tiptech.tipqadatamodel.domain.GLotTransactions;
import com.tiptech.tipqadatamodel.domain.GProject;
import com.tiptech.tipqadatamodel.domain.GSetup;
import com.tiptech.tipqadatamodel.domain.GWorkOrders;
import com.tiptech.tipqadatamodel.domain.GtLocation;
import com.tiptech.tipqadatamodel.domain.GtMaster;
import com.tiptech.tipqadatamodel.domain.ImMaterialAllocation;
import com.tiptech.tipqadatamodel.domain.ImSetup;
import com.tiptech.tipqadatamodel.domain.MaterialExpirSupOverride;
import com.tiptech.tipqadatamodel.domain.RiRecord;
import com.tiptech.tipqadatamodel.domain.RiTransact;
import com.tiptech.tipqadatamodel.domain.SnBomLower;
import com.tiptech.tipqadatamodel.domain.SnBomUpper;
import com.tiptech.tipqadatamodel.domain.SnLowerLevel;
import com.tiptech.tipqadatamodel.domain.SnLowerLevelExt;
import com.tiptech.tipqadatamodel.domain.SnUpperLevel;
import com.tiptech.tipqadatamodel.domain.SrReceiver;
import com.tiptech.tipqadatamodel.domain.TCMAllocationStatus;
import com.tiptech.tipqadatamodel.domain.TCMInventoryStatus;
import com.tiptech.tipqadatamodel.domain.TcmInventory;
import com.tiptech.tipqadatamodel.domain.TcmInventoryRequalification;
import com.tiptech.tipqadatamodel.domain.TcmPwadmin;
import com.tiptech.tipqadatamodel.domain.TcmTransaction;
import com.tiptech.tipqadatamodel.domain.UserTimeZoneInfo;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import com.tiptech.tipqadatamodel.dto.AttachmentRequestDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.CopyInventoryRecordDTO;
import com.tiptech.tipqadatamodel.dto.DuplicateInventoryForSingleUseItemNumberResultDTO;
import com.tiptech.tipqadatamodel.dto.GetItemMasterQueryResponseObject;
import com.tiptech.tipqadatamodel.dto.GtAssetToStockRoomDTO;
import com.tiptech.tipqadatamodel.dto.IMInventoryTransactionRecordDTO;
import com.tiptech.tipqadatamodel.dto.InvAndInStatusResponseDTO;
import com.tiptech.tipqadatamodel.dto.InvStateAllocStatInfoDTO;
import com.tiptech.tipqadatamodel.dto.MaterialAllocationDTO;
import com.tiptech.tipqadatamodel.dto.MaterialInfoRequestDTO;
import com.tiptech.tipqadatamodel.dto.MaterialInfoResponseDTO;
import com.tiptech.tipqadatamodel.dto.MaterialLabel;
import com.tiptech.tipqadatamodel.dto.QueryOptionsDTO;
import com.tiptech.tipqadatamodel.dto.QueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.RIIdentificationRecordDTO;
import com.tiptech.tipqadatamodel.dto.RequalificationDataRequestDTO;
import com.tiptech.tipqadatamodel.dto.RequalificationDataResponseDTO;
import com.tiptech.tipqadatamodel.dto.RiTransactDTO;
import com.tiptech.tipqadatamodel.dto.SnUpperLevelDTO;
import com.tiptech.tipqadatamodel.dto.StockRoomValidationRequestDTO;
import com.tiptech.tipqadatamodel.dto.TCMInventoryDeleteOrReactivateRequestDTO;
import com.tiptech.tipqadatamodel.dto.TCMInventoryFindFormQueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.TCMInventoryListDTO;
import com.tiptech.tipqadatamodel.dto.TCMInventoryListFindFormRecordDTO;
import com.tiptech.tipqadatamodel.dto.TCMInventoryListFindFormResponseDTO;
import com.tiptech.tipqadatamodel.dto.TCMInventoryListResponseDTO;
import com.tiptech.tipqadatamodel.dto.TCMInventoryPartDataDTO;
import com.tiptech.tipqadatamodel.dto.TCMInventoryPartResponseDTO;
import com.tiptech.tipqadatamodel.dto.TCMInventoryPoValidationDTO;
import com.tiptech.tipqadatamodel.dto.TCMInventoryRecordDTO;
import com.tiptech.tipqadatamodel.dto.TCMInventorySaveOrUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.TCMInventorySaveOrUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.TcmInventoryListMassCompeletionRequestDTO;
import com.tiptech.tipqadatamodel.dto.TcmInventoryWorkOrderDataDTO;
import com.tiptech.tipqadatamodel.dto.TcmLabelDTO;
import com.tiptech.tipqadatamodel.dto.TcmReQualificationResponseDTO;
import com.tiptech.tipqadatamodel.dto.TcmRequalificationRequestDTO;
import com.tiptech.tipqadatamodel.dto.ToolNumLookUpRequestDTO;
import com.tiptech.tipqadatamodel.dto.ValidateGLotTransRequestDTO;
import com.tiptech.tipqadatamodel.dto.ValidateGLotTransResponseDTO;
import com.tiptech.tipqadatamodel.dto.ViewAllocationDTO;
import com.tiptech.tipqadatamodel.dto.ViewTransactionDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqadatamodel.util.PropertyUtil;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqadatamodel.util.TipUtils;
import com.tiptech.tipqaservices.dto.AddMaterialAllocationToGridRequestDTO;
import com.tiptech.tipqaservices.dto.AddMaterialAllocationToGridResponseDTO;
import com.tiptech.tipqaservices.dto.AttachmentCopyRequestDTO;
import com.tiptech.tipqaservices.dto.CureMaterialAllocationRecordRequestDTO;
import com.tiptech.tipqaservices.dto.DeleteMaterialAllocationRequestDTO;
import com.tiptech.tipqaservices.dto.GetMaterialAllocationListRequestDTO;
import com.tiptech.tipqaservices.dto.GetMaterialAllocationListResponseDTO;
import com.tiptech.tipqaservices.dto.GetPnByTcmInventoryResponseDTO;
import com.tiptech.tipqaservices.dto.MaterialExpirSupOverrideDTO;
import com.tiptech.tipqaservices.dto.MaterialExpirSupOverrideRequestDTO;
import com.tiptech.tipqaservices.dto.MaterialExpirSupOverrideResponseListDTO;
import com.tiptech.tipqaservices.dto.MemoRequestDTO;
import com.tiptech.tipqaservices.dto.MemoResponseDTO;
import com.tiptech.tipqaservices.dto.RIIdentificationRequestDTO;
import com.tiptech.tipqaservices.dto.ReportResponseDTO;
import com.tiptech.tipqaservices.dto.SaveMaterialAllocationRequestDTO;
import com.tiptech.tipqaservices.dto.SaveTcmTransactionInRecordRequestDTO;
import com.tiptech.tipqaservices.dto.TCMInventoryMassUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.TCMInventoryMassUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.TCMInventoryReportRequestDTO;
import com.tiptech.tipqaservices.dto.TCMViewAllocationMassUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.TcmBondingMaterialLabelInformationRequestDTO;
import com.tiptech.tipqaservices.dto.TcmInventoryBaseReqDTO;
import com.tiptech.tipqaservices.dto.TcmInventoryListResponseDTO;
import com.tiptech.tipqaservices.dto.TcmInventoryMassUpdateRespObj;
import com.tiptech.tipqaservices.dto.ValidateInventoryForSingleUseItemNumberRequestDTO;
import com.tiptech.tipqaservices.dto.ValidateInventoryForSingleUseItemNumberResponseDTO;
import com.tiptech.tipqaservices.dto.ViewAllocationQueryResponseDTO;
import com.tiptech.tipqaservices.dto.ViewTransactionQueryResponseDTO;
import com.tiptech.tipqaservices.enums.ValidationType;
import com.tiptech.tipqaservices.service.utils.TIPException;
import com.tiptech.tipqaservices.util.ResultAndMessage;
import com.tiptech.tipqaservices.util.TimeZoneConvertService;
import net.sf.jasperreports.engine.JRException;
import net.sf.jasperreports.engine.JasperFillManager;
import net.sf.jasperreports.engine.JasperPrint;
import net.sf.jasperreports.engine.data.JRBeanCollectionDataSource;
import org.apache.commons.lang3.SerializationUtils;
import org.apache.commons.lang3.StringUtils;
import org.apache.commons.math3.util.Pair;
import org.apache.logging.log4j.Level;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.BeanCreationException;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import jakarta.servlet.ServletContext;
import java.io.File;
import java.io.IOException;
import java.math.BigDecimal;
import java.math.RoundingMode;
import java.sql.SQLException;
import java.text.DateFormat;
import java.text.ParseException;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Calendar;
import java.util.Comparator;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.StringJoiner;
import java.util.stream.Collectors;

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import static java.lang.Long.max;
import static java.lang.Math.min;
import static java.util.Objects.isNull;

/**
 *
 * @author rafiul
 */
@Service(value = "TCMInventoryMasterService")
public class TCMInventoryMasterService {

    final static Logger logger = LogManager.getLogger(TCMInventoryMasterService.class);
    @Autowired
    private TcmInventoryDAO tcmInventoryDAO;

    @Autowired
    private BusinessUnitService businessUnitService;

    @Autowired
    private BusinessUnitDAO businessUnitDAO;

    @Autowired
    private ItemDAO itemDAO;

    @Autowired
    private RiTransactDAO riTransactDAO;

    @Autowired
    private QueryService queryService;

    @Autowired
    private UserInfo userInfo;

    @Autowired
    private MemoService memoService;

    @Autowired
    MemosDAO memosDAO;

    @Autowired
    private WorkOrderDAO workOrderDAO;

    @Autowired
    private TemperatureControlledMaterialDAO temperatureControlledMaterialDAO;

    @Autowired
    private DateUtils dateUtils;

    @Autowired
    private ValidationService validationService;

    @Autowired
    private RiRecordDAO riRecordDAO;

    @Autowired
    private SessionFactory sessionFactory;

    @Autowired
    private ServletContext context;

    @Autowired
    private ReportService reportService;

    @Autowired
    private BusinessUnitDAO businessUnitDao;

    @Autowired
    private UtilDAO utilDAO;

    @Autowired
    private SecurityDAO securityDAO;

    @Autowired
    private AttachmentsService attachmentService;

    @Autowired
    private RecordLockingDAO recordLockingDAO;

    @Autowired
    private SnBomLowerDAO snBomLowerDAO;

    @Autowired
    private GLotTransactionsDAO gLotTransactionsDAO;

    @Autowired
    private TCMAllocationStatusDAO tCMAllocationStatusDAO;

    @Autowired
    private GHostTransDAO gHostTransDAO;

    @Autowired
    private GHostTransDispDAO gHostTransDispDAO;

    @Autowired
    private TraceableConfigurationListDAO traceableConfigurationListDAO;

    @Autowired
    private InterfaceDAO interfaceDAO;

    @Autowired
    private ProjectDAO projectDAO;

    @Autowired
    private UtilService utilService;

    @Autowired
    private SrReceiverDAO srReceiverDAO;

    @Autowired
    private ReceivingDAO receivingDAO;

    @Autowired
    private GSetupDAO gSetupDAO;

    @Autowired
    private GtMasterDAO gtMasterDAO;

    @Autowired
    private GtLocationDAO gtLocationDAO;

    @Autowired
    private GtAssetToStockRoomRelDAO gtAssetToStockRoomRelDAO;

    @Autowired
    private UserDAO userDAO;

    @Autowired
    private TimeZoneConvertService timeZoneConvertService;

    @Autowired
    private TemperatureControlledMaterialService temperatureControlledMaterialService;

    @Autowired
    private ShopFloorService shopFloorService;

    @Autowired
    private ReceivingInspectionService receivingInspectionService;

    public TCMInventoryListResponseDTO queryTcmInventoryList(QueryRequestDTO req) throws Throwable {
        TCMInventoryListResponseDTO response = new TCMInventoryListResponseDTO();
        List<String> buList = businessUnitService.getBusinessUnitList(userInfo.getBusinessUnit());
        QueryOptionsDTO qOptions = queryService.processQuery(req.getQueryType(), req.getConditions());
        boolean activeBySiteCode = userInfo != null && userInfo.isActivateSupplierBySiteCode();

        GSetup setup = gSetupDAO.getGSetup(TipUtils.TIPWEB_IDENTIFIER);
        int max = (int) setup.getMaxRecordCount();
        int maxplus = 0;
        if (max > 0) {
            maxplus = max + 1;
        }
        List<TCMInventoryRecordDTO> tList = tcmInventoryDAO.queryTcmInventoryList(buList, qOptions, req.getBusinessUnit(), req.getrStatus(), req.getContainerOpened(), maxplus, req.getSupplierSiteCodeMap(), activeBySiteCode);
        if (tList != null && max > 0 && tList.size() > max) {
            response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
            response.setMessage("RESULT_EXCEEDED_MAX_RECORD_COUNT");
            tList.subList(max, tList.size()).clear();
        }
        response.setInventoryRecords(tList);
        return response;
    }

    public TCMInventoryListFindFormResponseDTO queryTcmInventoryListFindForm(TCMInventoryFindFormQueryRequestDTO req) throws Throwable {
        TCMInventoryListFindFormResponseDTO response = new TCMInventoryListFindFormResponseDTO();
        List<String> buList;
        buList =  businessUnitService.getRelatedBusinessUnits((userInfo == null || isNullorEmpty(userInfo.getBusinessUnit())) ?
                req.getBusinessUnit() : userInfo.getBusinessUnit());
        List<TCMInventoryListFindFormRecordDTO> tList = null;
        if (!isNull(req.getSupplierSiteCodeMap()) && req.getSupplierSiteCodeMap().keySet().size() > 0 ) {
            tList = tcmInventoryDAO.queryTcmInventoryFindFormListSupRestricted(buList, req, userInfo.isActivateSupplierBySiteCode());
        } else {
            tList = tcmInventoryDAO.queryTcmInventoryFindFormList(buList, req);
        }
        response.setInventoryList(tList);
        return response;
    }

    public TcmInventory createAndGetInventoryItem(String workOrder, String partNumber, String lotCode, String businessUnit, Date currentDate) throws Throwable {
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(businessUnit);
        TcmInventory inventory = new TcmInventory();
        populateInventoryItemFields(inventory, workOrder, partNumber, lotCode, businessUnit, currentDate, businessUnitList);
        TCMInventorySaveOrUpdateRequestDTO inventoryCreateReq = getInventoryCreateRequestDto(inventory, businessUnit);
        TCMInventorySaveOrUpdateResponseDTO response = saveOrUpdateInventory(inventoryCreateReq);
        return response == null ? null: response.getInventory();
    }

    private void populateInventoryItemFields(TcmInventory inventory, String workOrder, String partNumber, String lotCode,
                                                         String businessUnit, Date currentDate,
                                                         List<String> businessUnitList) {
        setDefaultValuesForNewInventory(inventory, businessUnit, currentDate, businessUnitList);
        populatePartRelatedFieldsForInventory(inventory, partNumber, businessUnitList);
        inventory.setWorkOrder(workOrder);
        if(isNullorEmpty(lotCode)) {
            lotCode = workOrder;
        }
        inventory.setLotCode(lotCode);
        inventory.setContainer(String.valueOf(tcmInventoryDAO.getNextContainerVal(lotCode, businessUnit, partNumber) + 1));
        inventory.setInventoryItemNumber(inventory.getLotCode() + "/" + inventory.getContainer());
    }

    private TCMInventorySaveOrUpdateRequestDTO getInventoryCreateRequestDto(TcmInventory inventory, String businessUnit) {
        TCMInventorySaveOrUpdateRequestDTO inventoryCreateReq = new TCMInventorySaveOrUpdateRequestDTO();
        inventoryCreateReq.setInventory(inventory);
        inventoryCreateReq.setIsNew(true);
        inventoryCreateReq.setManufactureDateValidationIgnored(true);
        inventoryCreateReq.setAcceptedWarn(true);
        inventoryCreateReq.setBusinessUnit(businessUnit);
        return inventoryCreateReq;
    }

    public void setDefaultValuesForNewInventory(TcmInventory inventory, String businessUnit, Date currentDate, List<String> businessUnitList) {
        inventory.setBusinessUnit(businessUnit);
        inventory.setrStatus("A");
        String loginId = utilService.getCurrentLoginId();
        inventory.setReceivedBy(loginId);
        inventory.setRequalificationPerformed(0);
        inventory.setRevision(1);
        inventory.setRevisedBy(loginId);
        inventory.setDateRevised(currentDate);
        inventory.setShelfLifeCalcDateType("I");
        inventory.setInitialContainerQty(BigDecimal.ONE);
        inventory.setRemainingContainerQty(BigDecimal.ONE);
        
        // Enhanced Requalification Modal Fields (Bug TFS-2331817) - Initialize with default values
        inventory.setAccumulatedTime(0L);
        inventory.setRoomLifeMinutes(0L);
        inventory.setStagingLifeMinutes(0L);

        InvAndInStatusResponseDTO statusResponseDTO = temperatureControlledMaterialDAO.getInvAndInInventoryStatuses(businessUnitList);
        inventory.setInventoryStatus(statusResponseDTO.getDefaultStatus());
    }

    public void populatePartRelatedFieldsForInventory(TcmInventory inventory, String partNumber, List<String> businessUnitList) {
        inventory.setPartNumber(partNumber);
        TCMInventoryPartDataDTO partReqDto = new TCMInventoryPartDataDTO();
        partReqDto.setPartNumber(partNumber);
        TCMInventoryPartResponseDTO additionalPartData = tcmInventoryDAO.getAdditionalPartData(partReqDto, businessUnitList);
        if(additionalPartData != null) {
            inventory.setPartBuyer(additionalPartData.getPartBuyer());
            inventory.setPartPlanner(additionalPartData.getPartPlanner());
            inventory.setMsdsNumber(additionalPartData.getMsdsNumber());
            inventory.setRoomLifeMinutes(additionalPartData.getRoomLifeMinutes());
            inventory.setLifeLimitDays(additionalPartData.getLifeLimitDays());
            inventory.setRequalificationLimit(additionalPartData.getRequalificationLimit());
            inventory.setShelfLifeWarningDays(additionalPartData.getShelfLifeWarningDays());
            inventory.setMslLevel(additionalPartData.getMslLevel());
            inventory.setShelfLifeDaysWip(additionalPartData.getShelfLifeDaysWip());
            inventory.setRemainingRoomMinutes(additionalPartData.getRoomLifeMinutes());
            inventory.setRoomLifeWarningMinutes(additionalPartData.getRoomLifeWarningMinutes());
            inventory.setCoolerLifeMinutes(additionalPartData.getCoolerLifeMinutes());
            inventory.setCoolerLifeWarningMinutes(additionalPartData.getCoolerLifeWarningMinutes());
        }
    }

    public TCMInventorySaveOrUpdateResponseDTO saveOrUpdateInventory(TCMInventorySaveOrUpdateRequestDTO req) throws Throwable {
        Session session = sessionFactory.openSession();
        TCMInventorySaveOrUpdateResponseDTO response = null;
        Transaction tx = null;
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            response = saveOrUpdateInventory(session, req, false);
            tx.commit();
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            throw e;
        } finally {
            session.close();
        }
        return response;
    }


    @Transactional
    public TCMInventorySaveOrUpdateResponseDTO saveOrUpdateInventory(TCMInventorySaveOrUpdateRequestDTO req, boolean shouldPerformRiRelatedUpdates) throws Throwable {
        Session session = sessionFactory.getCurrentSession();
        return saveOrUpdateInventory(session, req, shouldPerformRiRelatedUpdates);
    }
    public TCMInventorySaveOrUpdateResponseDTO saveOrUpdateInventory(Session session, TCMInventorySaveOrUpdateRequestDTO req, boolean shouldPerformRiRelatedUpdates) throws Throwable {
        TCMInventorySaveOrUpdateResponseDTO response = new TCMInventorySaveOrUpdateResponseDTO();

        TcmInventory reqInventory = req.getInventory();
        String newLocationCode = reqInventory.getLocationCode();

        List<String> buList;
        try {
            buList = businessUnitService.getChildrenOrParentBusinessUnits(session, req.getBusinessUnit());
        } catch (Exception e) {
            buList = businessUnitService.getBusinessUnitList(session, req.getBusinessUnit());
        }

        TcmInventory inventory = tcmInventoryDAO.getTCMInventoryRecord(session, buList, reqInventory.getPartNumber(), reqInventory.getInventoryItemNumber(), null);
        String previousLocationCode = null;
        if(inventory != null) {
            previousLocationCode = inventory.getLocationCode();
        }

        if(inventory != null && newLocationCode != null && !newLocationCode.equals(previousLocationCode)) {
            TcmTransaction latestTransaction = temperatureControlledMaterialDAO.getTcmTransactionRecordByTransactionSn(inventory.getTransactionSn(), buList);
            if (!isNull(latestTransaction)) {
                latestTransaction.setLocationCode(newLocationCode);
                List<Object> updatedObjects = new ArrayList<>();
                updatedObjects.add(latestTransaction);
                temperatureControlledMaterialDAO.saveOrUpdateObjects(updatedObjects);
            }
        }

        if(inventory != null && req.isIsNew()) {
            response.setMessage("DUPLICATE_INVENTORY");
        } else if (inventory == null && !req.isIsNew()) {
            response.setMessage("RECORD_NOT_FOUND");
        }

        req.setUpdateQtySn(true);

        if(!req.isNew() && inventory != null && req.getInventory().getInitialContainerQty().equals(inventory.getInitialContainerQty())) {
            req.setUpdateQtySn(false);
        }

        GetItemMasterQueryResponseObject partObj = null;

        if(StringUtils.isEmpty(response.getMessage())) {
            if (StringUtils.isEmpty(reqInventory.getPartNumber())) {
                response.setMessage("ENTER_PART_NUMBER");
            } else {
                partObj = itemDAO.getItemMasterComplete(session, reqInventory.getPartNumber(), buList);
                if (partObj == null) {
                    response.setMessage("ENTERED_PART_NOT_FOUND");
                }
            }
        }
        if ( StringUtils.isEmpty(response.getMessage())&& "T".equals(partObj.getRequireManufactureDate())
                && reqInventory.getManufactureDate() == null && !req.isManufactureDateValidationIgnored()) {
            response.setMessage("PLEASE_ENTER_MANUFACTURE_DATE");
        }

        if (isNullorEmpty(response.getMessage())) {
            boolean initContainerQtyBlank = isNull(reqInventory.getInitialContainerQty());
            if (!initContainerQtyBlank && !isNull(req.getCopyInventoryRecordList())) {
                initContainerQtyBlank = req.getCopyInventoryRecordList().stream()
                        .anyMatch(inv -> isNull(inv.getInitialContainerQty()));
            }
            if (initContainerQtyBlank) {
                response.setMessage(PropertyUtil.getString("INITIAL_CONTAINER_QTY_BLANK"));
            }
        }

        TCMInventorySaveOrUpdateResponseDTO processedResponse = response;

        if(StringUtils.isEmpty(response.getMessage())) {
            processedResponse = processSaveOrUpdateInventory(session,  req, inventory, partObj);//BADRI

            if(shouldPerformRiRelatedUpdates && processedResponse.getInventory() != null && StringUtils.isNotEmpty(processedResponse.getInventory().getReceiverNumber()) ) {
                performRiRelatedUpdates(session, processedResponse, processedResponse.getInventory(), req.isIsNew(),
                        req.getUpdateQtySn(), req.getTransactionDate());
            }
        }

        if((StringUtils.isEmpty(processedResponse.getMessage()) || processedResponse.getMessageType().equals(EnumTypes.MESSAGE_TYPE.INFO))
                   && !isNull(req.getNumberOfCopies()) && req.getNumberOfCopies() > 1) {
            if(processedResponse.getMessageType().equals(EnumTypes.MESSAGE_TYPE.INFO)) {
                response.setMessage(processedResponse.getMessage());
                response.setMessageType(processedResponse.getMessageType());
            }
            List<TcmInventory> inventoryList = processMultipleRecordCopy(session, req, processedResponse, partObj, shouldPerformRiRelatedUpdates);
            response.setInventoryList(inventoryList);
        } else {
            response = processedResponse;
        }
        if(req.isNew() && !response.hasMessage()) {
            if (!isNull(response.getInventoryList()) && response.getInventoryList().size() > 1) {
                for (TcmInventory inventoryItem : response.getInventoryList()) {
                    tcmCreateTransactionRecord(inventoryItem, session, req.getTransactionDate(), req.getReasonCode());
                }
            } else {
                tcmCreateTransactionRecord(response.getInventory(), session, req.getTransactionDate(), req.getReasonCode());
            }
        }
        return response;
    }

    private void tcmCreateTransactionRecord(TcmInventory inventoryRecord, Session session) throws Exception {
        tcmCreateTransactionRecord(inventoryRecord, session, null, null);
    }

    private void tcmCreateTransactionRecord(TcmInventory inventoryRecord, Session session, Date transactionDate, String reasonCode) throws Exception {
        SaveTcmTransactionInRecordRequestDTO inventoryTransactionRequestDTO = new SaveTcmTransactionInRecordRequestDTO();
        List<IMInventoryTransactionRecordDTO> inventoryTransactionRecords = new ArrayList<>();
        IMInventoryTransactionRecordDTO imInventoryTransactionRecord = new IMInventoryTransactionRecordDTO();
        imInventoryTransactionRecord.setPartNumber(inventoryRecord.getPartNumber());
        imInventoryTransactionRecord.setInventoryItemNumber(inventoryRecord.getInventoryItemNumber());
        inventoryTransactionRecords.add(imInventoryTransactionRecord);

        inventoryTransactionRequestDTO.setInventoryList(inventoryTransactionRecords);
        inventoryTransactionRequestDTO.setInventoryStatus(inventoryRecord.getInventoryStatus());
        inventoryTransactionRequestDTO.setBusinessUnit(inventoryRecord.getBusinessUnit());
        inventoryTransactionRequestDTO.setCreatingInventory(true);
        inventoryTransactionRequestDTO.setTransactionDate(transactionDate);
        try {
            inventoryTransactionRequestDTO.setLoginId(userInfo.getLoginId());
        } catch (BeanCreationException e) {
            inventoryTransactionRequestDTO.setLoginId(EnumTypes.LOG_MESSAGE.SYSTEM.getValue());
        }
        inventoryTransactionRequestDTO.setToolNum(inventoryRecord.getToolNum());
        inventoryTransactionRequestDTO.setStockRoomLocation(inventoryRecord.getStockRoomLocation());

        temperatureControlledMaterialService.saveTcmTransactionInRecord(inventoryTransactionRequestDTO,false,session, reasonCode);
    }

    private TCMInventorySaveOrUpdateResponseDTO processSaveOrUpdateInventory(Session session, TCMInventorySaveOrUpdateRequestDTO req,
                                                                             TcmInventory inventory, GetItemMasterQueryResponseObject partObj) throws Throwable {
        TCMInventorySaveOrUpdateResponseDTO response = new TCMInventorySaveOrUpdateResponseDTO();

        String currentLoggedInUser = utilService.getCurrentLoginId();
        TcmInventory reqInventory = req.getInventory();

        if (req.isFromAPI()) {
            if (isNullorEmpty(reqInventory.getStockRoomLocation())) {
                ImSetup imSetup = temperatureControlledMaterialDAO.getImSetupByRevision(temperatureControlledMaterialDAO.getMaxImSetupRevision(
                        req.getBusinessUnit()), req.getBusinessUnit());
                reqInventory.setStockRoomLocation(imSetup.getStockRoomLocation());
            }
        }

        if (req.isIsNew()) {
            inventory = new TcmInventory();
            inventory.setBusinessUnit(req.getBusinessUnit());
            inventory.setInventoryItemNumber(reqInventory.getInventoryItemNumber());
            inventory.setCommentMtsn(0);
            inventory.setRevision(0);
            inventory.setRemainingContainerQty(reqInventory.getInitialContainerQty());
            
            // Enhanced Requalification Modal Fields (Bug TFS-2331817) - Initialize with default values
            inventory.setAccumulatedTime(0L);
            inventory.setRoomLifeMinutes(0L);
            inventory.setStagingLifeMinutes(0L);
        } else {
            // Remaining Container Quantity update
            calculateRemainingContainerQtyForExistingInventory(req, inventory);
        }

        String[] exclude = { "tcmInventoryPk", "businessUnit", "inventoryItemNumber", "commentMtsn", "revision", "remainingContainerQty", "accumulatedTime", "mechanicalLifeMinutes", "stagingLifeMinutes" };
        PropertyHelper.copyProperties(reqInventory, inventory, exclude);

        if (isNullorEmpty(inventory.getContainerOpened())) {
            inventory.setContainerOpened("F");
        }

        if (isNullorEmpty(inventory.getMslLevel())) {
            inventory.setMslLevel("1");
        }

        if(req.isIsNew() || req.getUpdateQtySn()){
            this.checkRiRelatedInfo(session, response, inventory, req.isIsNew());
            if(!isNullorEmpty(response.getMessage())){
                return response;
            }
        }

        Date now = isNull(req.getTransactionDate()) ? utilDAO.getCurrentUTCDate() : req.getTransactionDate();
        RiRecord riRecord = null;

        if (StringUtils.isNotEmpty(inventory.getReceiverNumber())) {
            riRecord = riRecordDAO.getRiRecordByReceiverNum(session, inventory.getReceiverNumber(), inventory.getBusinessUnit(), null);
        }

        if ( req.isIsNew() && inventory.getDateOfInventory() == null ) {
            if ( StringUtils.isNotEmpty(inventory.getReceiverNumber()) && !isNull(riRecord)) {
                inventory.setDateOfInventory(riRecord.getDateRec());
            }
            if (inventory.getDateOfInventory() == null) {
                inventory.setDateOfInventory(now);
            }
        }

        Long warndays = partObj.getWarnDaysPastManufacture();
        if (inventory.getManufactureDate() != null && warndays != null && warndays > 0 && !req.isAcceptedWarn()) {
            Date manDate = inventory.getManufactureDate();
            Date invDate = inventory.getDateOfInventory();
            long milli = invDate.getTime() - manDate.getTime();
            long dayDif = milli / 86400000;  //(1000 * 60 * 60 * 24)
            if (dayDif > warndays) {
                throw new TIPException("WARN_DAYS_PAST_MANUFACTURE_EXCEEDED");
            }
        }

        if(req.isCommentUpdated()){
            inventory.setCommentMtsn(memosDAO.updateMemo(session, "TCM", req.getCommentText(), req.getBusinessUnit(), inventory.getCommentMtsn()));
        }
        
        inventory.setReasonForAdjustment(req.getReasonForAdjustmentText());

        TipUtils.dateEqual(now, now);
        Long days = partObj.getShelfLife();
        if ((days == null || (days != null && days != 0)) && req.isIsNew() && reqInventory.getShelfLifeExpirationDate() == null) {
            int idays = (days == null) ? 0 : days.intValue();
            Calendar cal = Calendar.getInstance();
            if ( inventory.getManufactureDate() != null ) {
                cal.setTime(inventory.getManufactureDate());
            } else {
                cal.setTime(inventory.getDateOfInventory());
            }
            cal.add(Calendar.DAY_OF_YEAR, idays);
            inventory.setShelfLifeExpirationDate(cal.getTime());
        }

        inventory.setLifeLimitDays(partObj.getLifeLimitDays());
        Long lifeLimitDays = partObj.getLifeLimitDays();
        if (lifeLimitDays != null && lifeLimitDays > 0 && req.isIsNew()) {
            int idays = (lifeLimitDays == null) ? 0 : lifeLimitDays.intValue();
            Calendar cal = Calendar.getInstance();
            if ( inventory.getManufactureDate() != null ) {
                cal.setTime(inventory.getManufactureDate());
            } else {
                cal.setTime(inventory.getDateOfInventory());
            }
            cal.add(Calendar.DAY_OF_YEAR, idays);
            inventory.setLifeLimitExpDate(cal.getTime());
        }
        inventory.setPartBuyer(partObj.getPartBuyer());
        inventory.setPartPlanner(partObj.getPartPlanner());
        inventory.setRevision(inventory.getRevision() + 1);
        inventory.setDateRevised(now);
        inventory.setRevisedBy(currentLoggedInUser);

        tcmInventoryDAO.saveOrUpdateInventory(session, inventory, req.isIsNew());
        // Populate Non-DB referential fields
        inventory.setItemMasterUom(partObj.getUnitOfMeasure());
        if (!isNull(riRecord)) {
            inventory.setRisn(riRecord.getRisn());
            inventory.setPurchasingUom(riRecord.getPurchasingUom());
        }

        response.setInventory(inventory);

        return response;
    }
    
    private void calculateRemainingContainerQtyForExistingInventory(TCMInventorySaveOrUpdateRequestDTO req,
                                                                    TcmInventory inventory) {
        TcmInventory reqInventory = req.getInventory();
        List<TcmTransaction> tcmTransactionOutList =
                temperatureControlledMaterialDAO.getTcmOutTransactionListByInventoryNumber(reqInventory.getInventoryItemNumber(),
                        Arrays.asList(reqInventory.getBusinessUnit()));

        boolean initialContainerQtyChanged = !isNull(inventory.getInitialContainerQty()) &&
                                             !isNull(reqInventory.getInitialContainerQty()) &&
                                             inventory.getInitialContainerQty().compareTo(reqInventory.getInitialContainerQty()) != 0;

        if ((isNull(tcmTransactionOutList) || tcmTransactionOutList.size() == 0) &&
            (isNullorEmpty(inventory.getReasonForAdjustment()) && isNullorEmpty(req.getReasonForAdjustmentText())) &&
            initialContainerQtyChanged) {
            inventory.setRemainingContainerQty(reqInventory.getInitialContainerQty());
        } else {
            inventory.setRemainingContainerQty(reqInventory.getRemainingContainerQty());
        }
    }

    private List<TcmInventory> processMultipleRecordCopy(Session session, TCMInventorySaveOrUpdateRequestDTO req,
                                                         TCMInventorySaveOrUpdateResponseDTO processedResponse,
                                                         GetItemMasterQueryResponseObject partObj,
                                                         boolean shouldPerformRiRelatedUpdates) throws Throwable {
        List<TcmInventory> inventoryList = new ArrayList<TcmInventory>();
        String container;
        String lotCode;

        inventoryList.add(processedResponse.getInventory());
        TcmInventory inventory = req.getInventory();
        List<CopyInventoryRecordDTO> copyInventoryRecordList = req.getCopyInventoryRecordList();

        for (int index = 1; index <  copyInventoryRecordList.size(); index++) {
            CopyInventoryRecordDTO copyInventoryRecord = copyInventoryRecordList.get(index);
            container = copyInventoryRecord.getContainer();
            inventory.setContainer(container);
            inventory.setInitialContainerQty(copyInventoryRecord.getInitialContainerQty());
            inventory.setRemainingContainerQty(copyInventoryRecord.getInitialContainerQty());

            lotCode = inventory.getLotCode();
            inventory.setInventoryItemNumber(lotCode + '/' + container);
            Long attachmentGrp = generateCopyOfAttachments(inventory);
            inventory.setAttachmentGrp(attachmentGrp);
            req.setInventory(inventory);

            processedResponse = processSaveOrUpdateInventory(session,  req, null, partObj);
            if (!isNull(processedResponse.getInventory())) {
                inventoryList.add(processedResponse.getInventory());
            }

            if(shouldPerformRiRelatedUpdates && processedResponse.getInventory() != null && StringUtils.isNotEmpty(processedResponse.getInventory().getReceiverNumber()) ) {
                performRiRelatedUpdates(session, processedResponse, processedResponse.getInventory(), req.isIsNew(),
                        req.getUpdateQtySn(), req.getTransactionDate());
            }
        }
        return inventoryList;
    }

    private Long generateCopyOfAttachments(TcmInventory inventory) throws SQLException {
        if(isNull(inventory.getAttachmentGrp()) || inventory.getAttachmentGrp() == 0) {
            return 0L;
        }
        AttachmentCopyRequestDTO copyAttachmentsDTO = new AttachmentCopyRequestDTO();

        copyAttachmentsDTO.setCopyFromAttachmentDTO(new AttachmentRequestDTO());
        copyAttachmentsDTO.getCopyFromAttachmentDTO().setModuleType("TCM");
        copyAttachmentsDTO.getCopyFromAttachmentDTO().setrStatus("A");
        copyAttachmentsDTO.getCopyFromAttachmentDTO().setBusinessUnit(inventory.getBusinessUnit());
        copyAttachmentsDTO.getCopyFromAttachmentDTO().setAttachmentGrp(inventory.getAttachmentGrp());

        copyAttachmentsDTO.setCopyToAttachmentDTO(new AttachmentRequestDTO());
        copyAttachmentsDTO.getCopyToAttachmentDTO().setModuleType("TCM");
        copyAttachmentsDTO.getCopyToAttachmentDTO().setrStatus("A");
        copyAttachmentsDTO.getCopyToAttachmentDTO().setBusinessUnit(inventory.getBusinessUnit());
        copyAttachmentsDTO.getCopyToAttachmentDTO().setAttachmentGrp(0);

        long attachmentGrp = attachmentService.copyAttachments(copyAttachmentsDTO);
        return Long.valueOf(attachmentGrp);
    }

    private void checkRiRelatedInfo(Session session, TCMInventorySaveOrUpdateResponseDTO response, TcmInventory tcmInventory, boolean isNew){
        if(!isNullorEmpty(tcmInventory.getReceiverNumber())){
            List<String> buList = businessUnitService.getBusinessUnitList(session, tcmInventory.getBusinessUnit());
            RiRecord riRecord = riRecordDAO.getRiRecordByReceiver(session, tcmInventory.getReceiverNumber(), tcmInventory.getBusinessUnit(), "A");
            if(!isNull(riRecord)){
                List<GLockFile> gLockFiles = recordLockingDAO.getRecordLocks(session, riRecord.getRisn(), null, null, null, "RI", "T", null, buList);
                if(!isNull(gLockFiles) && gLockFiles.size() > 0){
                    response.setMessage("THE_ASSOCIATED_RECIVER_IS_CURRENTLY_BEING_EDITED");
                    response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                    response.setRiLockedBy(gLockFiles.get(0).getLockBy());
                    AcIds acIds = businessUnitDAO.getAcIds( session, gLockFiles.get(0).getLockBy() );
                    if(!isNull(acIds)){
                        response.setFname(acIds.getFirstname());
                        response.setLname(acIds.getLastname());
                    }
                }
                if(isNullorEmpty(response.getMessage())){
                    BigDecimal transQty = BigDecimal.ZERO;

                    List<String> traceFromHost = getTraceFromHost(riRecord);
                    boolean fromHost =  "T".equals(riRecord.getFromHost()) && traceFromHost.contains("LOT");
                    boolean hostLotCodeMismatch = false;

                    List<RiTransact> transList = riTransactDAO.getRiTransactByReceiver(riRecord.getBusinessUnit(), tcmInventory.getReceiverNumber());
                    if (transList.size() > 0) {
                        RiTransact riTrans = transList.get(0);
                        // For host Receiver with Lot Code traceable Transaction row, if attempted to associate an Inventory with a mismatched LOT Code
                        if (isNew && fromHost && isNullorEmpty(riTrans.getInventoryItemNumber())) {
                            if ((!isNullorEmpty(riTrans.getLotCode()) && !riTrans.getLotCode().equals(tcmInventory.getLotCode()))) {
                                hostLotCodeMismatch = true;
                            }
                        } else {
                            for(RiTransact trans : transList) {
                                // Lot Code, Container, Part Number combination is expected to be Unique in RI Transaction
                                // Excluding quantity from the same inventory row that is to be updated with the new initial container quantity
                                if (!isNullorEmpty(trans.getInventoryItemNumber())
                                        && tcmInventory.getInventoryItemNumber().equals(trans.getInventoryItemNumber())) {
                                    continue;
                                }
                                transQty = transQty.add(trans.getQtySn());
                            }
                        }
                    }

                    BigDecimal sumQty = transQty.add(tcmInventory.getInitialContainerQty());
                    boolean qtyLimitExceeded = riRecord.getLotQty().compareTo(sumQty) == -1;
                    if (qtyLimitExceeded || hostLotCodeMismatch) {
                            response.setMessage("RECEIVER_HAS_NO_REMAINING_OPEN_QTY_PLEASE_ENTER_ALLOCATED_LOT");
                    }
                }
            }

        }
    }

    private List<String> getTraceFromHost(RiRecord riRecord) {
        List<String> traceFromHost = new ArrayList<>();
        if (!isNullorEmpty(riRecord.getTraceFromHost())) {
            traceFromHost = Arrays.asList(riRecord.getTraceFromHost().split(","));
        }
        return  traceFromHost;
    }

    public void performRiRelatedUpdates(Session session, TCMInventorySaveOrUpdateResponseDTO response,
                                        TcmInventory tcmInventory, boolean isNew, boolean updateQtySn,
                                        Date transactionDate) throws Exception, Throwable{
        boolean firstInventoryNumber;
        if(!isNullorEmpty(tcmInventory.getReceiverNumber())){
            RiRecord riRecord = riRecordDAO.getRiRecordByReceiver(session, tcmInventory.getReceiverNumber(), tcmInventory.getBusinessUnit(), "A");
            if(!isNull(riRecord)){
                if(isNew && "C".equals(riRecord.getInspStatus())){
                    response.setMessage("ASSOCIATED_CURRENTLY_CLOSED_AND_CANNOT_BE_UPDATED");
                    response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
                }
                else{
                     List<String> traceFromHost = getTraceFromHost(riRecord);
                     boolean fromHost =  "T".equals(riRecord.getFromHost()) && traceFromHost.contains("LOT");
                     List<RiTransact> riTransList = new ArrayList<>();
                     firstInventoryNumber = checkInventoryRIFromHost(riTransList, fromHost, session, riRecord, tcmInventory, isNew);

                     if(isNull(riTransList) || riTransList.isEmpty()){
                         this.insertRiTransactRecord(session, tcmInventory, riRecord, transactionDate);
                     }
                     else{
                         //42184 TCM: Edits to Receiver Associated Inventory Master Records Insert New Rows on Receiver. Should only happen on Insert of a new IM
                         RiTransact rTrans = null;
                         for(RiTransact riTransact : riTransList) {
                             if(riTransact.getQtySn().compareTo(BigDecimal.ONE) > 0) {
                                 rTrans = riTransact;
                                 break;
                             }
                         }
                         if(rTrans == null) {
                             rTrans = riTransList.get(0);
                         }
                         if (rTrans.getHostOrderNumber() == null && !isNullorEmpty(riRecord.getTraceFromHost())) {
                             rTrans.setHostOrderNumber(getHostOrderNumberForRiTransact(rTrans));
                         }

                         if(isNew) {
                             if (firstInventoryNumber) {
                                 rTrans.setRevision(rTrans.getRevision() + 1);
                                 rTrans.setQtySn(tcmInventory.getInitialContainerQty());
                                 rTrans.setInventoryItemNumber(tcmInventory.getInventoryItemNumber());
                                 rTrans.setShelfLifeExpire(tcmInventory.getShelfLifeExpirationDate());
                                 riTransactDAO.saveRiTransact(session, rTrans);
                                 this.updateTcmInventoryRecDis(session, tcmInventory, rTrans);
                             } else {
                                 RiTransact rTransNew = new RiTransact();
                                 String[] excludedProperties = {"riTransactPk", "qtySn", "riTransactSn", "dateTransact"};
                                 BeanUtils.copyProperties(rTrans, rTransNew, excludedProperties);
                                 rTransNew.setRiTransactPk(0);
                                 rTransNew.setRiTransactSn(0);
                                 rTransNew.setQtySn(tcmInventory.getInitialContainerQty());
                                 rTransNew.setDateTransact(dateUtils.getCurrentUTCDate());
                                 rTransNew.setRevision(1);
                                 rTransNew.setInventoryItemNumber(tcmInventory.getInventoryItemNumber());
                                 rTransNew.setShelfLifeExpire(tcmInventory.getShelfLifeExpirationDate());
                                 riTransactDAO.saveRiTransact(session, rTransNew);
                             }
                         } else {
                             rTrans.setRevision(rTrans.getRevision() + 1);
                             if(updateQtySn) {
                                 rTrans.setQtySn(tcmInventory.getInitialContainerQty());
                             }
                             rTrans.setInventoryItemNumber(tcmInventory.getInventoryItemNumber());
                             rTrans.setShelfLifeExpire(tcmInventory.getShelfLifeExpirationDate());
                             riTransactDAO.saveRiTransact(session, rTrans);
                             this.updateTcmInventoryRecDis(session, tcmInventory, rTrans);
                         }
                     }
                }
            }
        }
    }

    private boolean checkInventoryRIFromHost(List<RiTransact> riTransList, boolean fromHost, Session session,
                                             RiRecord riRecord, TcmInventory tcmInventory, boolean isNew) {
        List<RiTransact> riTransList1 =  riTransactDAO.getRiTransactRec(session, riRecord.getBusinessUnit(),
                tcmInventory.getLotCode(), tcmInventory.getReceiverNumber(),
                isNew ? "" : tcmInventory.getInventoryItemNumber());

        riTransList.addAll(riTransList1);
        if(riTransList.size() > 0 && fromHost) {
            RiTransact riTransact = riTransList.get(0);
            if(isNullorEmpty(riTransact.getInventoryItemNumber())) {
                return true;
            }
        }
        return false;
    }

    private void insertRiTransactRecord(Session session, TcmInventory tcmInventory, RiRecord riRecord,
                                        Date transactionDate) throws SQLException, Exception, Throwable{
        RiTransact riTransact = new RiTransact();
        riTransact.setUidConfirmed("F");
        riTransact.setRiTransactPk(0);
        riTransact.setRiTransactSn(0);
        riTransact.setBusinessUnit(riRecord.getBusinessUnit());
        riTransact.setRStatus("A");
        riTransact.setAction("O");
        riTransact.setRevision(1);
        riTransact.setReceiverNum(tcmInventory.getReceiverNumber());
        riTransact.setUsedInReceipt("F");
        riTransact.setLotCode(tcmInventory.getLotCode());
        riTransact.setQtySn(tcmInventory.getInitialContainerQty());
        riTransact.setDateTransact(isNull(transactionDate) ? dateUtils.getCurrentUTCDate() : transactionDate);
        riTransact.setShelfLifeExpire(tcmInventory.getShelfLifeExpirationDate());
        riTransact.setInventoryItemNumber(tcmInventory.getInventoryItemNumber());
        if (!isNullorEmpty(riRecord.getTraceFromHost())) {
            riTransact.setHostOrderNumber(getHostOrderNumberForNewRiTransact(riRecord));
        }
        riTransact = riTransactDAO.saveRiTransactRec(riTransact);
        riRecord.setIsLotSerial("T");
        riRecord.setWhoModified(userInfo.getLoginId());
        riRecord.setDateModified(isNull(transactionDate) ? dateUtils.getCurrentUTCDate() : transactionDate);
        riRecord.setRevision(riRecord.getRevision() + 1);
        riRecordDAO.UpdateSIRecord(session, riRecord);
        this.updateTcmInventoryRecDis(session, tcmInventory, riTransact);
    }

    private String getHostOrderNumberForNewRiTransact(RiRecord riRecord)  {
        String hostOrderNumber = null;
        List<String> businessUnitList = new ArrayList<>();
        businessUnitList.add(riRecord.getBusinessUnit());
        List<SrReceiver> srReceiverList = srReceiverDAO.getSrReceiverListOrderByLotQty(riRecord.getReceiverNum(), riRecord.getBusinessUnit());
        List<RiTransactDTO> riTransactList = receivingDAO.getRiTransactList(riRecord.getReceiverNum(), riRecord.getLotNumber(), businessUnitList);
        BigDecimal totalConsumedQty = BigDecimal.ZERO;
        for(RiTransactDTO riTransactDTO : riTransactList) {
            totalConsumedQty = totalConsumedQty.add(riTransactDTO.getQtySn());
        }
        for (SrReceiver srReceiver : srReceiverList) {
            if(totalConsumedQty.compareTo(srReceiver.getLotQty()) >= 0) {
                totalConsumedQty = totalConsumedQty.subtract(srReceiver.getLotQty());
            } else {
                hostOrderNumber = srReceiver.getHostOrderNumber();
                break;
            }
        }
        return hostOrderNumber;
    }

    private String getHostOrderNumberForRiTransact(RiTransact riTransact) {
        String hostOrderNumber = null;
        List<String> businessUnitList = new ArrayList<>();
        businessUnitList.add(riTransact.getBusinessUnit());
        List<SrReceiver> srReceiverList = srReceiverDAO.getSrReceiverListOrderByLotQty(riTransact.getReceiverNum(), riTransact.getBusinessUnit());
        List<RiTransactDTO> riTransactList = receivingDAO.getRiTransactList(riTransact.getReceiverNum(), null, businessUnitList);

        for(RiTransactDTO riTrans : riTransactList) {
            if(!isNull(riTrans.getHostOrderNumber())) {
                BigDecimal qty = riTrans.getQtySn();
                for (SrReceiver srReceiver : srReceiverList) {
                    if(riTrans.getHostOrderNumber().equals(srReceiver.getHostOrderNumber())) {
                        srReceiver.setLotQty(srReceiver.getLotQty().subtract(qty));
                        break;
                    }
                }
            }
        }

        for(RiTransactDTO riTrans : riTransactList) {
            BigDecimal qty = riTrans.getQtySn();
            if(!isNull(riTrans.getHostOrderNumber())) {
                continue;
            }
            for(SrReceiver srReceiver : srReceiverList) {
                if(srReceiver.getLotQty().compareTo(qty) >= 0) {
                    riTrans.setHostOrderNumber(srReceiver.getHostOrderNumber());
                    srReceiver.setLotQty(srReceiver.getLotQty().subtract(qty));
                    break;
                }
            }
            if(riTrans.getRiTransactPk() == riTransact.getRiTransactPk()) {
                return riTrans.getHostOrderNumber();
            }
        }
        return hostOrderNumber;
    }


    private void updateTcmInventoryRecDis(Session session, TcmInventory tcmInventory, RiTransact riTransact) throws Throwable{
        tcmInventory.setReceiverDisposition(riTransact.getAction());
        tcmInventoryDAO.saveOrUpdateInventory(session, tcmInventory, false);
    }

    public long getMaxContainerVal(String lotCode, String partNumber) {
        long response = tcmInventoryDAO.getNextContainerVal(lotCode, userInfo.getBusinessUnit(), partNumber);
        return response;
    }

    public BaseDTO deleteOrReactivateInventory(TCMInventoryDeleteOrReactivateRequestDTO req) throws Exception {
        MaterialAllocationDTO matAlloc = tcmInventoryDAO.getMaterialAllocationByInventoryItemNumber(req.getTcmInventoryPk());

        if(matAlloc != null) {
            throw new TIPException("INVENTORY_RECORD_CAN_NOT_BE_DELETED_AS_ONE_OR_MORE_MATERIAL_ALLOCATION_EXIST");
        }

        if (!isNull(req.getRisn()) && "A".equals(req.getrStatus())) {
            this.validateUpdateReceiverWhenDeletingInventory(req);
        }

        return tcmInventoryDAO.deleteOrReactivateInventory(req.getTcmInventoryPk());
    }

    public void validateUpdateReceiverWhenDeletingInventory(TCMInventoryDeleteOrReactivateRequestDTO req) throws Exception {
        RIIdentificationRequestDTO requestDTO = new RIIdentificationRequestDTO();
        requestDTO.setRisn(req.getRisn());
        requestDTO.setBusinessUnit(req.getBusinessUnit());

        RIIdentificationRecordDTO receiverDTO = receivingInspectionService.getRiIdentificationRecord(requestDTO);
        if (isNull(receiverDTO.getTransactList())) {
            return;
        }

        List<RiTransactDTO> transactDTOListForInventory = receiverDTO.getTransactList().stream()
                .filter(item -> req.getInventoryItemNumber().equals(item.getInventoryItemNumber()))
                .toList();
        if (isNull(transactDTOListForInventory)) {
            return;
        }

        if (transactDTOListForInventory.size() > 0 && (isNull(req.getSkipReceiverValidation()) || !req.getSkipReceiverValidation())) {
            if ("C".equals(receiverDTO.getRiRecord().getInspStatus())) {
                throw new TIPException("INVENTORY_ITEM_NUMBER_ASSOCIATED_RECEIVER_IS_COMPLETE_NEEDS_MANUAL_REMOVE_CONTINUE");
            } else {
                throw new TIPException("INVENTORY_ITEM_NUMBER_ASSOCIATED_TO_RECEIVER_WILL_BE_REMOVED_CONTINUE");
            }
        }

        List<RiTransactDTO> transactDTOListForInventoryWithNc = transactDTOListForInventory.stream()
                .filter(item -> !isNull(item.getNcnumber()))
                .toList();
        if (!isNull(transactDTOListForInventoryWithNc) && transactDTOListForInventoryWithNc.size() > 0) {
            throw new TIPException("INVENTORY_ITEM_NUMBER_ASSOCIATED_TO_RECEIVER_WITH_LINKED_NC_CANNOT_BE_DELETED");
        }

        List<RiTransactDTO> transactDTOListForInventoryWithNotOpenAction = transactDTOListForInventory.stream()
                .filter(item -> !"O".equals(item.getAction()))
                .toList();
        if (!isNull(transactDTOListForInventoryWithNotOpenAction) && transactDTOListForInventoryWithNotOpenAction.size() > 0) {
            throw new TIPException("INVENTORY_ITEM_NUMBER_ASSOCIATED_TO_RECEIVER_WITH_NOT_OPEN_ACTION_CANNOT_BE_DELETED");
        }

        List<RiTransact> riTransactList = receivingDAO.getRiTransactList(receiverDTO.getRiRecord().getReceiverNum(), receiverDTO.getRiRecord().getBusinessUnit());
        if (!"C".equals(receiverDTO.getRiRecord().getInspStatus()) && !isNull(riTransactList)) {
            for (RiTransact riTransact: riTransactList) {
                if (req.getInventoryItemNumber().equals(riTransact.getInventoryItemNumber())
                        && "O".equals(riTransact.getAction())) {
                    riTransact.setInventoryItemNumber(null);
                    if (isNullorEmpty(receiverDTO.getRiRecord().getTraceFromHost())) {
                        riTransact.setHostOrderNumber(null);
                    }
                    riTransact.setShelfLifeExpire(null);
                    riTransact.setWhoResp(userInfo.getLoginId());
                    riTransactDAO.saveRiTransact(riTransact);
                }
            }

            if (riTransactList.size() == 1 ) {
                if (isNullorEmpty(receiverDTO.getRiRecord().getTraceFromHost())) {
                    RiTransact riTransact = riTransactList.get(0);
                    riTransact.setLotCode(null);
                    riTransact.setWhoResp(userInfo.getLoginId());
                    riTransactDAO.saveRiTransact(riTransact);
                }
            } else if (riTransactList.size() > 1 && isNullorEmpty(receiverDTO.getRiRecord().getTraceFromHost())) {
                List<RiTransact> riTransactlistForCurrentInventory = riTransactList.stream()
                        .filter(item -> req.getInventoryItemNumber().equals(item.getInventoryItemNumber()))
                        .toList();

                if (!isNull(riTransactlistForCurrentInventory) && riTransactlistForCurrentInventory.size() > 0) {
                    // The Inventory Item Number would be unique and it would only exist on one row, even if other rows exist.
                    RiTransact riTransact = riTransactlistForCurrentInventory.get(0);
                    riTransact.setRStatus("I");
                    riTransact.setWhoResp(userInfo.getLoginId());
                    riTransactDAO.saveRiTransact(riTransact);
                }
            }
        }
    }

    public boolean validatePoData(TCMInventoryPoValidationDTO req) {
        return tcmInventoryDAO.validatePoData(req);
    }

    public TCMInventoryPartResponseDTO getAdditionalPartData(TCMInventoryPartDataDTO req) {
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        return tcmInventoryDAO.getAdditionalPartData(req, businessUnitList);
    }

    public AddMaterialAllocationToGridResponseDTO addMaterialAllocationToGrid(AddMaterialAllocationToGridRequestDTO request) throws Exception {
        AddMaterialAllocationToGridResponseDTO response = new AddMaterialAllocationToGridResponseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        GWorkOrders workOrder = workOrderDAO.getActiveWorkOrder(request.getWorkOrder(), businessUnitList);
        TcmInventory inventory = tcmInventoryDAO.getTCMInventoryRecord(businessUnitList, request.getPartNumber(), request.getInventoryItemNumber(), null);

        if(workOrder == null || inventory == null) {
            throw new TIPException("PLEASE_ENTER_VALID_WORK_ORDER_AND_INVENTORY");
        }
        if(!isNull(inventory.getLifeLimitExpDate())){
            Date currDate = dateUtils.getTruncateDBDate();
            if(currDate.after(inventory.getLifeLimitExpDate())){
                throw new TIPException("ITEM_EXCEEDED_LIFE_LIMIT_EXP_DATE");
            }
        }
        SnBomLower snBomLower = getSnBomLowerForMatAlloc(workOrder.getWorkOrder(), inventory.getPartNumber(), businessUnitList);
        if(snBomLower == null) {
            throw new TIPException("PART_NUMBER_NOT_FOUND_IN_WO_BOM");
        }
        List<SnUpperLevelDTO> tcmConfigurationForWo = traceableConfigurationListDAO.getTraceableConfigurationList(request.getBusinessUnit(), businessUnitList, request.getWorkOrder());
        SnLowerLevel snLowerLevel = getSnLowerLevelForMatAlloc(workOrder.getWorkOrder(), inventory.getPartNumber(), businessUnitList);
        /*validate that the Upper Level Work Order has a related Traceable Configuration*/
        if (tcmConfigurationForWo == null || tcmConfigurationForWo.isEmpty()) {
            throw new TIPException("NO_TRACEABLE_CONFIGURATION_FOUND_FOR_WORK_ORDER");
        }

        /*Inventory Item Part Number doesn't exist on the Work Order Bill of Materials*/
        if (snLowerLevel == null) {
            throw new TIPException("LOW_LEVEL_PART_NUM_DOES_NOT_EXIST");
        }

        ImSetup imSetup = getImSetup(request);
        if("T".equals(imSetup.getMatlAllocProjectValidate())){
            GItemMasterExt itemMasterExt = itemDAO.getItemMasterExt(workOrder.getPartNumber(), businessUnitList);
            if (itemMasterExt != null && !"T".equals(itemMasterExt.getSuppressMatAllocToHost()) && !isNullorEmpty(workOrder.getProject()) && !validateProject(workOrder, inventory, businessUnitList)) {
                throw new TIPException("MATERIAL_PROJECT_VALIDATION_FAILED");
            }
        }

        response.setSnBomLower(snBomLower);
        TcmPwadmin tcmPwadmin = securityDAO.getPwadmin(userInfo.getSecurityGroups(), request.getBusinessUnit(), TcmPwadmin.class);

        TCMInventoryStatus tCMInventoryStatus = temperatureControlledMaterialDAO.getInventoryStatus(inventory.getInventoryStatus(), businessUnitList);
        GItemMaster gItemMasterRecord = itemDAO.getItemMaster(inventory.getPartNumber(), businessUnitList);
        GItemMasterExt gItemMasterExtRecord = gItemMasterRecord != null ? itemDAO.getItemMasterExt(gItemMasterRecord.getPartNumber(), gItemMasterRecord.getBusinessUnit()) : null;
        if (tCMInventoryStatus == null) {
            throw new TIPException("THE_INVENTORY_ITEMS_INVENTORY_STATUS_IS_INVALID");
        } else if (!hasPermissionForLabWorkOnly(tCMInventoryStatus.getAlwTransAllocLabWorkOnly(), tcmPwadmin.getAllowTransAllocLabWork())) {
            throw new TIPException("THE_INVENTORY_STATUS_IS_SET_FOR_LAB_WORK_ONLY_AND_YOU_DO_NOT_HAVE_PERMISSION_TO_TRANSACT");
        }
        MaterialAllocationDTO materialAllocation = new MaterialAllocationDTO();
        materialAllocation.setWorkOrder(workOrder.getWorkOrder());
        materialAllocation.setInventoryItemNumber(inventory.getInventoryItemNumber());
        materialAllocation.setInventoryStatus(tCMInventoryStatus.getTitle());
        materialAllocation.setStatus(tCMInventoryStatus.getStatus());
        materialAllocation.setBusinessUnit(request.getBusinessUnit());
        materialAllocation.setLotCode(inventory.getLotCode());
        materialAllocation.setContainer(inventory.getContainer());
        materialAllocation.setShelfLifeExpirationDate(inventory.getShelfLifeExpirationDate());
        materialAllocation.setRemainingRoomMinutes(!isNull(inventory.getRemainingRoomMinutes()) ? inventory.getRemainingRoomMinutes() : 0);
        materialAllocation.setCoolerExpirationDate(null);
        materialAllocation.setShelfLifeWipExpirationDate(inventory.getShelfLifeWipExpirationDate());
        materialAllocation.setLifeLimitExpDate(inventory.getLifeLimitExpDate());
        if (gItemMasterExtRecord != null) {
            materialAllocation.setPartNumber(gItemMasterRecord.getPartNumber());
            materialAllocation.setPartDesc(gItemMasterRecord.getPartDesc());
            materialAllocation.setSuppressMatAllocToHost(gItemMasterExtRecord.getSuppressMatAllocToHost());
            materialAllocation.setRemainingCoolerMinutes(gItemMasterExtRecord.getCoolerLifeMinutes());
        } else {
            materialAllocation.setRemainingCoolerMinutes(null);
        }
        response.setMaterialAllocation(materialAllocation);

        return response;
    }

    private boolean validateProject(GWorkOrders workOrder, TcmInventory inventory, List<String> businessUnitList) {
        String commonPlanningGrp = interfaceDAO.getCommonStockPlanningGroup(workOrder.getBusinessUnit());
        Long taskId = workOrder.getTaskId();
        Long projectId = null;
        GProject gProject = projectDAO.getProject(workOrder.getProject(), businessUnitList);
        if(gProject != null) {
            projectId = gProject.getHostProjectId();
        }

        List<GLotTransactions> gLotTransactions = gLotTransactionsDAO.getLotTransaction(inventory.getLotCode(),
                taskId, projectId, commonPlanningGrp, workOrder.getBusinessUnit());

        return  !isNull(gLotTransactions) && !gLotTransactions.isEmpty();
    }

    public boolean hasPermissionForLabWorkOnly(String forLabWorkOnlyFromStatus, String forLabWorkFromPwadmin){
        boolean hasAccess = true;
        if("T".equals(forLabWorkOnlyFromStatus) && "F".equals(forLabWorkFromPwadmin)){
            hasAccess = false;
        }
        return hasAccess;
    }

    public GetMaterialAllocationListResponseDTO getMaterialAllocationList(GetMaterialAllocationListRequestDTO request) throws SQLException {
        GetMaterialAllocationListResponseDTO response = new GetMaterialAllocationListResponseDTO();
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        response.setMaterialAllocationList(tcmInventoryDAO.getMaterialAllocationList(request.getWorkOrder(), request.getBusinessUnit(), businessUnitList));
        return response;
    }

    public GetMaterialAllocationListResponseDTO getMaterialAllocationListWithBlankDataSegment(GetMaterialAllocationListRequestDTO request) throws SQLException {
        GetMaterialAllocationListResponseDTO response = new GetMaterialAllocationListResponseDTO();
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        response.setMaterialAllocationList(tcmInventoryDAO.getMaterialAllocationListWithBlankDataSegment(request.getWorkOrder(), request.getBusinessUnit(), businessUnitList, request.getElementId(), request.getInventoryItemNumber()));
        return response;
    }

    private void validateMaterialAllocation(List<ImMaterialAllocation> materialAllocations, String llPartNumber, BigDecimal transactionQuantity, SaveMaterialAllocationRequestDTO request) throws Exception {
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(userInfo.getBusinessUnit());
        boolean continueClicked = request.isContinueClicked();
        for(ImMaterialAllocation materialAllocation : materialAllocations) {
            TCMAllocationStatus allocationStatus = tCMAllocationStatusDAO.getAllocationStatus(materialAllocation.getAllocationStatus(), businessUnitList);
            TcmInventory inventory = tcmInventoryDAO.getTCMInventoryRecord(businessUnitList, llPartNumber, materialAllocation.getInventoryItemNumber(), null);
            SnLowerLevel snLowerLevel = getSnLowerLevelForMatAlloc(materialAllocation.getWorkOrder(), inventory.getPartNumber(), businessUnitList);
            if(allocationStatus.getTransactionType().equals("N") && (snLowerLevel.getIssuedQuantity() == null || transactionQuantity.compareTo(snLowerLevel.getIssuedQuantity()) > 0)) {
                throw new TIPException("CANNOT_DEALLOCATE_MORE_MATERIAL_THAN_HAS_BEEN_ISSUED");
            }

            if(allocationStatus.getTransactionType().equals("P")) {
                GItemMaster gItemMasterRecord = itemDAO.getItemMaster(snLowerLevel.getLlPartNumber(), businessUnitList);
                GItemMasterExt gItemMasterExtRecord = itemDAO.getItemMasterExt(gItemMasterRecord.getPartNumber(), gItemMasterRecord.getBusinessUnit());
                String tcmOverConsumptionVld = gItemMasterExtRecord == null ? "N" : gItemMasterExtRecord.getTcmOverConsumptionVld();
                if(snLowerLevel.getTotalQuantity() == null || (snLowerLevel.getTotalQuantity().compareTo(transactionQuantity) < 0)) {
                    if("M".equals(tcmOverConsumptionVld) && !continueClicked) {
                        StringBuilder sb = new StringBuilder("The Required Quantity for this item is ");
                        sb.append(snLowerLevel.getTotalQuantity());
                        sb.append(", and you are transacting ");
                        sb.append(transactionQuantity);
                        sb.append(". Do you wish to continue?");
                        throw new TIPException(sb.toString());
                    } else if("P".equals(tcmOverConsumptionVld) && !continueClicked) {
                        throw new TIPException("SHOW_OVER_CONSUMPTION_AUTHORIZATION");
                    }

                }
            }
            if("T".equals(request.getMatlAllocProjectValidate())) {
                ValidateGLotTransResponseDTO gLotTransResponse = gLotTransactionsDAO.validateGLotTransactions(
                        new ValidateGLotTransRequestDTO(snLowerLevel.getLlPartNumber(), snLowerLevel.getLotCode())
                );
                if (!gLotTransResponse.isValid()) {
                    throw new TIPException("MATERIAL_HAS_NO_INVENTORY_AVAILABLE_OR_NOT_ALLOCATED_TO_A_PROJECT_ASSOCIATED_TO_WO");
                }
            }
        }
    }

    private SnLowerLevel getSnLowerLevelForMatAlloc(String workOrder, String partNumber, List<String> businessUnitList) throws Exception {
        SnLowerLevel snLowerLevel = null;
        List<SnUpperLevel> snUpperLevelDtos = traceableConfigurationListDAO.getSnUpperrLevelList(workOrder, businessUnitList);
        for(SnUpperLevel snUpperLevelDto : snUpperLevelDtos) {
            List<SnLowerLevel> snLowerLevels = tcmInventoryDAO.getSnLowerLevelList(snUpperLevelDto.getUlsn(), snUpperLevelDto.getUlRev(), partNumber, businessUnitList);
            if(snLowerLevels != null && snLowerLevels.size() > 0) {
                snLowerLevel = snLowerLevels.get(0);
                break;
            }
        }

        return snLowerLevel;
    }

    private List<SnLowerLevel> getSnLowerLevelListForMatAlloc(String workOrder, String partNumber, List<String> businessUnitList) throws Exception {
        List<SnLowerLevel> snLowerLevels = new ArrayList<>();
        List<SnUpperLevel> snUpperLevelDtos = traceableConfigurationListDAO.getSnUpperrLevelList(workOrder, businessUnitList);
        for(SnUpperLevel snUpperLevelDto : snUpperLevelDtos) {
            snLowerLevels = tcmInventoryDAO.getSnLowerLevelList(snUpperLevelDto.getUlsn(), snUpperLevelDto.getUlRev(), partNumber, businessUnitList);
            if(snLowerLevels != null && snLowerLevels.size() > 0) {
                break;
            }
        }

        return snLowerLevels;
    }

    private SnBomLower getSnBomLowerForMatAlloc(String workOrder, String partNumber, List<String> businessUnitList) throws Exception {
        SnBomLower snBomLower = null;
        List<SnBomUpper> snBomUpperList = traceableConfigurationListDAO.getSnBomUpperrList(workOrder, businessUnitList);
        for(SnBomUpper snBomUpper : snBomUpperList) {
            List<SnBomLower> snBomLowerLevels = snBomLowerDAO.getSnBomLowerList(snBomUpper.getUlsn(), snBomUpper.getUlRev(), partNumber, businessUnitList);
            if(snBomLowerLevels != null && snBomLowerLevels.size() > 0) {
                snBomLower = snBomLowerLevels.get(0);
                break;
            }
        }

        return snBomLower;
    }

    public BaseDTO saveMaterialAllocations(SaveMaterialAllocationRequestDTO request) throws Exception {
        List<ImMaterialAllocation> materialAllocations = request.getMaterialAllocationList();
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(userInfo.getBusinessUnit());
        BaseDTO response = new BaseDTO();
        Date currentDate = dateUtils.getCurrentUTCDate();

        if(materialAllocations != null && !materialAllocations.isEmpty()) {
            Map<ImMaterialAllocation,List<SnLowerLevel>> materialAllocationSnLowerLevelMap = getMaterialAllocationSnLowerLevelMap
                    (materialAllocations,businessUnitList,request);
            if (!IsExsitSnLowerLevelForAllMaterialAllocations(materialAllocationSnLowerLevelMap,materialAllocations)) {
                response.setMessage("NO_TRACEABLE_CONFIG_ASSOCIATED_TO_WO_FOR_THIS_SN");
                return response;
            }

            for(ImMaterialAllocation materialAllocation: materialAllocations) {
                BigDecimal workingQty = request.getWorkingQty();
                TcmInventory inventory = tcmInventoryDAO.getTCMInventoryRecord(businessUnitList, materialAllocation.getPartNumber(), materialAllocation.getInventoryItemNumber(), null);
                TCMInventoryStatus tCMInventoryStatus = temperatureControlledMaterialDAO.getInventoryStatus(inventory.getInventoryStatus(), businessUnitList);

                TcmTransaction transactionRecord = processTransactionOutForMaterialAllocations(inventory,materialAllocation, currentDate, false, null);
                tcmInventoryDAO.saveOrUpdate(transactionRecord);
                materialAllocation.setTransactionSn(transactionRecord.getTransactionSn());
                materialAllocation.setRemainingHandlingLifeMinutes(transactionRecord.getRemainingHandlingLifeMinutes());
                materialAllocation.setHandlingLifeExpirationDate(transactionRecord.getHandlingLifeExpirationDate());

                if(!isNull(inventory.getShelfLifeExpirationDate())) {
                    materialAllocation.setShelfLifeExpirationDate(inventory.getShelfLifeExpirationDate());
                }
                if(!isNull(inventory.getShelfLifeWipExpirationDate())) {
                    materialAllocation.setShelfLifeWipExpirationDate(inventory.getShelfLifeWipExpirationDate());
                }
                if (!isNull(inventory.getCoolerLifeMinutes())) {
                    materialAllocation.setRemainingCoolerMinutes(inventory.getCoolerLifeMinutes());
                }
                if(!isNullorEmpty(request.getReasonCode())) {
                    materialAllocation.setReasonCode(request.getReasonCode());
                }
                if(!isNull(inventory.getHandlingLifeMinutes())) {
                    materialAllocation.setHandlingLifeMinutes(inventory.getHandlingLifeMinutes());
                }
                if(!isNullorEmpty(materialAllocation.getAllocationStatus())){
                    TCMAllocationStatus allocationStatus = tCMAllocationStatusDAO.getAllocationStatus(materialAllocation.getAllocationStatus(), businessUnitList);
                    materialAllocation.setTransactionType(allocationStatus.getTransactionType());
                }
                logger.warn(userInfo.getLoginId() + " from business unit " + userInfo.getBusinessUnit()
                        + " is trying to allocate inventory " + inventory.getInventoryItemNumber()
                        + " which status is " + tCMInventoryStatus.getStatus());

                ImSetup imSetup = getImSetup(request);
                request.setMatlAllocProjectValidate(imSetup.getMatlAllocProjectValidate());
                SnLowerLevel snLowerLevel = materialAllocationSnLowerLevelMap.get(materialAllocation).get(0);
                materialAllocation.setSnLowerLevelPk(snLowerLevel.getSnLowerLevelPk());
                BigDecimal transactionQuantity = workingQty.multiply((isNull(snLowerLevel.getLlQuantity()) ? BigDecimal.ZERO : snLowerLevel.getLlQuantity()));
                validateMaterialAllocation(materialAllocations, snLowerLevel.getLlPartNumber(), transactionQuantity, request);
            }

            materialAllocations = materialAllocations.stream().map(item -> {
                item.setWhoModified(userInfo.getLoginId());
                item.setDateModified(currentDate);
                return item;
            }).collect(Collectors.toList());
            List<Object> saveObjectList = new ArrayList<>(materialAllocations);
            tcmInventoryDAO.saveOrUpdateObjects(saveObjectList);

            for(ImMaterialAllocation materialAllocation: materialAllocations) {

                BigDecimal workingQty = request.getWorkingQty();

                TcmInventory inventory = tcmInventoryDAO.getTCMInventoryRecord(businessUnitList, materialAllocation.getPartNumber(), materialAllocation.getInventoryItemNumber(), null);

                List<SnLowerLevel> snLowerLevelList = materialAllocationSnLowerLevelMap.get(materialAllocation);

                SnLowerLevel snLowerLevel = snLowerLevelList.get(0);

                BigDecimal transactionQuantity = workingQty.multiply(snLowerLevel.getLlQuantity());
                int serialCount = !isNull(request.getSerialNumbers()) ? request.getSerialNumbers().size() : 1;
                BigDecimal snQuantity = transactionQuantity.divide(new BigDecimal(serialCount > 0 ? serialCount : 1), RoundingMode.DOWN);

                TCMAllocationStatus allocationStatus = tCMAllocationStatusDAO.getAllocationStatus(materialAllocation.getAllocationStatus(), businessUnitList);
                ValidateGLotTransResponseDTO gLotTransResponse = gLotTransactionsDAO.validateGLotTransactions(
                    new ValidateGLotTransRequestDTO(snLowerLevel.getLlPartNumber(), snLowerLevel.getLotCode())
                );
                if (allocationStatus.getTransactionType().equals("P")) {
                    SnLowerLevel insertSnLowerLevel = snLowerLevelList.get(snLowerLevelList.size() - 1);
                    SnLowerLevel newSnLowerLevel = new SnLowerLevel();
                    SnLowerLevelExt newSnLowerLevelExt = new SnLowerLevelExt();
                    BeanUtils.copyProperties(insertSnLowerLevel, newSnLowerLevel);
                    if(insertSnLowerLevel.getSnLowerLevelExt() != null) {
                        PropertyHelper.copyProperties(insertSnLowerLevel.getSnLowerLevelExt(), newSnLowerLevelExt, new String[]{"snLowerLevelPk", "snLowerLevel"});
                    } else {
                        insertSnLowerLevel.setSnLowerLevelExt(new SnLowerLevelExt());
                        insertSnLowerLevel.getSnLowerLevelExt().setSnLowerLevel(insertSnLowerLevel);
                        GItemMasterExt itemMasterExt = itemDAO.getItemMasterExt(insertSnLowerLevel.getLlPartNumber(), businessUnitList);
                        insertSnLowerLevel.getSnLowerLevelExt().setTraceByInventoryItemNumber(
                                itemMasterExt != null ? itemMasterExt.getTraceByInventoryItemNumber() : "F");
                    }
                    insertSnLowerLevel.setIssuedQuantity(snQuantity);
                    insertSnLowerLevel.setLotCode(inventory.getLotCode());
                    insertSnLowerLevel.getSnLowerLevelExt().setShelfLifeExpiration(inventory.getShelfLifeExpirationDate());
                    insertSnLowerLevel.getSnLowerLevelExt().setShelfLifeWipExpiration(inventory.getShelfLifeWipExpirationDate());
                    insertSnLowerLevel.getSnLowerLevelExt().setContainer(inventory.getContainer());
                    insertSnLowerLevel.getSnLowerLevelExt().setInventoryItemNumber(inventory.getInventoryItemNumber());
                    tcmInventoryDAO.saveSnLowerLevel(insertSnLowerLevel, false);

                    BigDecimal currentQuantity = transactionQuantity;
                    for(int i=0; i< snLowerLevelList.size() - 1; i++) {
                        if(snLowerLevelList.get(i).getIssuedQuantity() != null) {
                            currentQuantity = currentQuantity.add(Objects.requireNonNullElse(snLowerLevelList.get(i).getIssuedQuantity(), BigDecimal.ZERO));
                        }
                    }

                    if(snLowerLevel.getTotalQuantity().compareTo(currentQuantity) > 0) {
                        newSnLowerLevel.setLlsn(0);
                        newSnLowerLevel.setSnLowerLevelPk(0);
                        if(newSnLowerLevel.getSnLowerLevelExt() != null) {
                            newSnLowerLevel.setSnLowerLevelExt(newSnLowerLevelExt);
                            newSnLowerLevelExt.setSnLowerLevel(newSnLowerLevel);
                        }
                        newSnLowerLevel.setLlSerialNumber(null);
                        newSnLowerLevel.setLotCode(null);
                        tcmInventoryDAO.saveSnLowerLevel(newSnLowerLevel, true);
                    }

                    gLotTransactionsDAO.decrementTransactQuantity(snLowerLevel.getLotCode(),
                            transactionQuantity, "G_LOT_TRANSACTIONS", snLowerLevel.getLlPartNumber(), snLowerLevel.getLlCustCode());
                    gLotTransactionsDAO.decrementTransactQuantity(snLowerLevel.getLotCode(),
                            transactionQuantity, "G_SN_TRANSACTIONS", snLowerLevel.getLlPartNumber(), snLowerLevel.getLlCustCode());

                }
                if (allocationStatus.getTransactionType().equals("N") && transactionQuantity.compareTo(snLowerLevel.getIssuedQuantity()) <= 0) {
                    for(SnLowerLevel item : snLowerLevelList) {
                        item.setIssuedQuantity(Objects.requireNonNullElse(item.getIssuedQuantity(), BigDecimal.ZERO).subtract(snQuantity));
                        traceableConfigurationListDAO.saveOrUpdateSnLowerLevel(item);
                    }
                }
                if(gLotTransResponse != null &&
                        (gLotTransResponse.getgLotTransactions() != null) &&
                        ("F".equals(materialAllocation.getSuppressMatAllocToHost()) || materialAllocation.getSuppressMatAllocToHost()==null) &&
                        isNullorEmpty(materialAllocation.getReasonCode())) {
                    GHostTrans gHostTrans = new GHostTrans();
                    gHostTrans.setModuleCode("TCM");
                    gHostTrans.setQaOrderNumber(materialAllocation.getWorkOrder());
                    gHostTrans.setQtyAccepted(allocationStatus.getTransactionType().equals("P") ?
                            transactionQuantity.negate() : transactionQuantity);
                    gHostTrans.setHostOrderNumber(allocationStatus.getHostTransactionTypeId());
                    gHostTrans.setInventoryUom(gLotTransResponse.gLotTransactions.getUnitOfMeasure());
                    gHostTrans.setPartRevision(gLotTransResponse.gLotTransactions.getPartRevision());
                    gHostTrans.setWarehouse(gLotTransResponse.gLotTransactions.getWarehouse());
                    gHostTrans.setPartNumber(gLotTransResponse.gLotTransactions.getPartNumber());
                    gHostTrans.setDateCompleted(dateUtils.getCurrentUTCDate());
                    gHostTrans.setTranstat("R");
                    gHostTrans.setBusinessUnit(materialAllocation.getBusinessUnit());
                    gHostTrans.setProjectId(gLotTransResponse.gLotTransactions.getProjectId());
                    gHostTrans.setTaskId(gLotTransResponse.gLotTransactions.getTaskId());
                    gHostTrans.setLocatorId(gLotTransResponse.gLotTransactions.getLocatorId());
                    gHostTrans.setHostOrganization(gLotTransResponse.gLotTransactions.getHostOrganization());
                    gHostTrans.setPersonnelId(userDAO.getPersonnelId(userInfo.getLoginId()));
                    gHostTrans.setInvAbbrev(gLotTransResponse.gLotTransactions.getInvAbbr());
                    gHostTrans.setInspBy(userInfo.getLoginId());
                    gHostTrans.setLineNumber(snLowerLevel == null ? null : TipUtils.convertStringToLong(snLowerLevel.getLlComponentBomConfigId()));
                    if (EnumTypes.MRP_TYPE.TIPQA.getValue().equals(gLotTransResponse.gLotTransactions.getHostMrpType())) {
                        timeZoneConvertService.convertTimeZoneForGHostTrans(gHostTrans);
                    }
                    gHostTransDAO.saveOrUpdateGHostTrans(gHostTrans, true);

                    GHostTransDisp gHostTransDisp = new GHostTransDisp();
                    gHostTransDisp.setgHostTransPk(gHostTrans.getGHostTransPk());
                    gHostTransDisp.setgHostTrans(gHostTrans);
                    gHostTransDisp.setTranstat("R");
                    gHostTransDisp.setModuleCode("TCM");
                    gHostTransDisp.setBusinessUnit(materialAllocation.getBusinessUnit());
                    gHostTransDisp.setQaOrderNumber(materialAllocation.getWorkOrder());
                    gHostTransDisp.setQuantity(allocationStatus.getTransactionType().equals("P") ?
                            transactionQuantity.negate() : transactionQuantity);
                    gHostTransDisp.setHostTransQty(gHostTransDisp.getQuantity());
                    gHostTransDisp.setHostOrderNumber(allocationStatus.getHostTransactionTypeId());
                    gHostTransDisp.setLotCode(gLotTransResponse.gLotTransactions.getLotNumber());
                    //gHostTransDisp.setSerialNum();
                    gHostTransDisp.setShelfLifeExpire(gLotTransResponse.gLotTransactions.getExpirationDate());
                    if (EnumTypes.MRP_TYPE.TIPQA.getValue().equals(gLotTransResponse.gLotTransactions.getHostMrpType())) {
                        timeZoneConvertService.convertTimeZoneForGHostTransDisp(gHostTransDisp);
                    }
                    gHostTransDispDAO.saveOrUpdateGHostTrans(gHostTransDisp, true);
                }
            }
        }
        return response;
    }

    public void deleteMaterialAllocation(DeleteMaterialAllocationRequestDTO request) throws Exception {
        if(request.getImMaterialAllocationPk() != 0) {
            ImMaterialAllocation materialAllocation = tcmInventoryDAO.getMaterialAllocationByPk(request.getImMaterialAllocationPk());
            if(materialAllocation == null) {
                throw new TIPException("RECORD_NOT_FOUND");
            }
            tcmInventoryDAO.deleteObject(materialAllocation);
        } else if(!isNullorEmpty(request.getWorkOrder())) {
            List<ImMaterialAllocation> materialAllocations = tcmInventoryDAO.getMaterialAllocationByWorkOrder(request.getWorkOrder(), request.getBusinessUnit());
            tcmInventoryDAO.deleteObjects(materialAllocations);
        }
    }

    private void populateMassRequalificationInventoryProperty(TcmInventory inventory, TcmRequalificationRequestDTO req) {
        req.getRequalificationRecord().setCurrentShelfLifeExpirationDate(inventory.getShelfLifeExpirationDate());
        req.getRequalificationRecord().setCurrentRemainingRoomMinutes(inventory.getRemainingRoomMinutes());
        if(!isNull(req.getRequalificationRecord().getNewShelfLifeExpirationDate())) {
            inventory.setShelfLifeExpirationDate(req.getRequalificationRecord().getNewShelfLifeExpirationDate());
        }

        if(!isNull(req.getNewShelfLifeWipExpirationDate())) {
            inventory.setShelfLifeWipExpirationDate(req.getNewShelfLifeWipExpirationDate());
        }

        if(!isNullorEmpty(req.getNewInvnStatus())) {
            inventory.setInventoryStatus(req.getNewInvnStatus());
        }

        if(!isNull(req.getRemainingRoomMinutesUpdate())) {
            long newRemainingRoomMinutes = req.getRemainingRoomMinutesUpdate() + (inventory.getRemainingRoomMinutes() == null ? 0L : inventory.getRemainingRoomMinutes());
            newRemainingRoomMinutes = max(newRemainingRoomMinutes, 0L);
            inventory.setRemainingRoomMinutes(newRemainingRoomMinutes);
        }

        if(!isNull(req.getRequalificationRecord().getNewRemainingRoomMinutes())) {
            inventory.setRemainingRoomMinutes(req.getRequalificationRecord().getNewRemainingRoomMinutes());
        }
        req.getRequalificationRecord().setNewRemainingRoomMinutes(inventory.getRemainingRoomMinutes());
        if(isNull(req.getRequalificationRecord().getNewShelfLifeExpirationDate())) {
            req.getRequalificationRecord().setNewShelfLifeExpirationDate(inventory.getShelfLifeExpirationDate());
        }

        // Enhanced Requalification Modal Fields (Bug TFS-2331817)
        if(!isNull(req.getRequalificationRecord().getNewMechanicalLifeMinutes())) {
            inventory.setRoomLifeMinutes(req.getRequalificationRecord().getNewMechanicalLifeMinutes());
        }

        if(!isNull(req.getRequalificationRecord().getNewHandlingLifeMinutes())) {
            inventory.setHandlingLifeMinutes(req.getRequalificationRecord().getNewHandlingLifeMinutes());
        }

        if(!isNull(req.getRequalificationRecord().getNewAccumulatedTime())) {
            inventory.setAccumulatedTime(req.getRequalificationRecord().getNewAccumulatedTime());
        } else if(isNull(inventory.getAccumulatedTime())) {
            // Ensure accumulated time is never null - default to 0
            inventory.setAccumulatedTime(0L);
        }

        if(!isNull(req.getRequalificationRecord().getNewStagingLifeMinutes())) {
            inventory.setStagingLifeMinutes(req.getRequalificationRecord().getNewStagingLifeMinutes());
        }

        if(!isNull(req.getRequalificationRecord().getNewRemainingMechanicalLifeMinutes())) {
            inventory.setRemainingRoomMinutes(req.getRequalificationRecord().getNewRemainingMechanicalLifeMinutes());
        }

        if(!isNull(req.getRequalificationRecord().getNewRemainingHandlingLifeMinutes())) {
            inventory.setRemainingHandlingLifeMinutes(req.getRequalificationRecord().getNewRemainingHandlingLifeMinutes());
        }

        if (!isNull(req.getRemainingContainerQtyUpdate())) {
            BigDecimal newRemainingContainerQty = req.getRemainingContainerQtyUpdate().add(
                    isNull(inventory.getRemainingContainerQty()) ? BigDecimal.ZERO : inventory.getRemainingContainerQty());
            newRemainingContainerQty = newRemainingContainerQty.max(BigDecimal.ZERO);
            inventory.setRemainingContainerQty(newRemainingContainerQty);
            inventory.setReasonForAdjustment(getHtmlRemovedReasonForAdjustment(req.getCommentText()));
        } else if (!isNull(req.getNewRemainingContainerQty())) {
            inventory.setRemainingContainerQty(req.getNewRemainingContainerQty());
            inventory.setReasonForAdjustment(getHtmlRemovedReasonForAdjustment(req.getCommentText()));
        }

        if(!isNull(req.getNewStorageLifeExpirationDate())) {
            inventory.setStorageLifeExpirationDate(req.getNewStorageLifeExpirationDate());
        }

        if(!isNull(req.getNewRemainingHandlingLifeMinutes())) {
            inventory.setRemainingHandlingLifeMinutes(req.getNewRemainingHandlingLifeMinutes());
        }

        if(!isNull(req.getRemainingHandlingLifeMinutesUpdate())) {
            long newRemainingHandlingLifeMinutes = req.getRemainingHandlingLifeMinutesUpdate() + (inventory.getRemainingHandlingLifeMinutes() == null ? 0L : inventory.getRemainingHandlingLifeMinutes());
            newRemainingHandlingLifeMinutes = max(newRemainingHandlingLifeMinutes, 0L);
            inventory.setRemainingHandlingLifeMinutes(newRemainingHandlingLifeMinutes);
        }

        // Enhanced Requalification Modal Fields (Bug TFS-2331817)
        TcmInventoryRequalification requalRecord = req.getRequalificationRecord();
        
        // Update new mechanical life minutes and calculate accumulated time
        if(!isNull(requalRecord.getNewMechanicalLifeMinutes())) {
            inventory.setRoomLifeMinutes(requalRecord.getNewMechanicalLifeMinutes());
            // Calculate accumulated time: Mechanical Life - Remaining Mechanical Life
            Long currentRemaining = inventory.getRemainingRoomMinutes();
            if(currentRemaining != null && requalRecord.getNewMechanicalLifeMinutes() > currentRemaining) {
                Long newAccumulatedTime = requalRecord.getNewMechanicalLifeMinutes() - currentRemaining;
                inventory.setAccumulatedTime(newAccumulatedTime);
                requalRecord.setNewAccumulatedTime(newAccumulatedTime);
            }
        }
        
        // Update new handling life minutes and calculate staging life
        if(!isNull(requalRecord.getNewHandlingLifeMinutes())) {
            inventory.setHandlingLifeMinutes(requalRecord.getNewHandlingLifeMinutes());
            // Calculate staging life minutes: Remaining Handling Life - 60 minutes
            if(!isNull(requalRecord.getNewRemainingHandlingLifeMinutes())) {
                Long newStagingLife = Math.max(0L, requalRecord.getNewRemainingHandlingLifeMinutes() - 60L);
                inventory.setStagingLifeMinutes(newStagingLife);
                requalRecord.setNewStagingLifeMinutes(newStagingLife);
            }
        }
        
        // Update new remaining mechanical life minutes
        if(!isNull(requalRecord.getNewRemainingMechanicalLifeMinutes())) {
            inventory.setRemainingRoomMinutes(requalRecord.getNewRemainingMechanicalLifeMinutes());
        }
        
        // Update new remaining handling life minutes
        if(!isNull(requalRecord.getNewRemainingHandlingLifeMinutes())) {
            inventory.setRemainingHandlingLifeMinutes(requalRecord.getNewRemainingHandlingLifeMinutes());
        }
        
        // Update shelf life WIP expiration date from requalification record
        if(!isNull(requalRecord.getNewShelfLifeWipExpirationDate())) {
            inventory.setShelfLifeWipExpirationDate(requalRecord.getNewShelfLifeWipExpirationDate());
        }
        
        // Update storage life expiration date
        if(!isNull(requalRecord.getNewStorageLifeExpirationDate())) {
            inventory.setStorageLifeExpirationDate(requalRecord.getNewStorageLifeExpirationDate());
        }
        
        // Update inventory status from requalification record
        if(!isNullorEmpty(requalRecord.getInventoryStatusUpdate())) {
            inventory.setInventoryStatus(requalRecord.getInventoryStatusUpdate());
        }
        
        // Update pre-release number
        if(!isNullorEmpty(requalRecord.getPreReleaseNumberUpdate())) {
            inventory.setPreReleaseNumber(requalRecord.getPreReleaseNumberUpdate());
        } else if("Y".equals(requalRecord.getClearPreReleaseNumber())) {
            inventory.setPreReleaseNumber(null);
        }
        
        // Update remaining container quantity from requalification record
        if(!isNull(requalRecord.getNewRemainingContainerQty())) {
            inventory.setRemainingContainerQty(requalRecord.getNewRemainingContainerQty());
        }
        
        // Handle container quantity update calculations
        if(!isNull(requalRecord.getContainerQtyUpdateValue()) && !isNullorEmpty(requalRecord.getContainerQtyUpdateType())) {
            BigDecimal currentQty = inventory.getRemainingContainerQty() != null ? inventory.getRemainingContainerQty() : BigDecimal.ZERO;
            BigDecimal updateValue = requalRecord.getContainerQtyUpdateValue();
            BigDecimal newQty;
            
            if("increase".equals(requalRecord.getContainerQtyUpdateType())) {
                newQty = currentQty.add(updateValue);
            } else {
                newQty = currentQty.subtract(updateValue).max(BigDecimal.ZERO);
            }
            
            inventory.setRemainingContainerQty(newQty);
            requalRecord.setNewRemainingContainerQty(newQty);
        }
        
        // Handle mechanical life update calculations
        if(!isNull(requalRecord.getMechanicalLifeUpdateValue()) && !isNullorEmpty(requalRecord.getMechanicalLifeUpdateType())) {
            Long currentMechLife = inventory.getRoomLifeMinutes() != null ? inventory.getRoomLifeMinutes() : 0L;
            Long updateValue = requalRecord.getMechanicalLifeUpdateValue();
            Long newMechLife;
            
            if("increase".equals(requalRecord.getMechanicalLifeUpdateType())) {
                newMechLife = currentMechLife + updateValue;
            } else {
                newMechLife = Math.max(0L, currentMechLife - updateValue);
            }
            
            inventory.setRoomLifeMinutes(newMechLife);
            requalRecord.setNewMechanicalLifeMinutes(newMechLife);
            
            // Recalculate remaining mechanical life and accumulated time
            if(!isNull(requalRecord.getNewRemainingMechanicalLifeMinutes())) {
                Long newAccumulatedTime = Math.max(0L, newMechLife - requalRecord.getNewRemainingMechanicalLifeMinutes());
                inventory.setAccumulatedTime(newAccumulatedTime);
                requalRecord.setNewAccumulatedTime(newAccumulatedTime);
            }
        }
        
        // Handle handling life update calculations
        if(!isNull(requalRecord.getHandlingLifeUpdateValue()) && !isNullorEmpty(requalRecord.getHandlingLifeUpdateType())) {
            Long currentHandlingLife = inventory.getHandlingLifeMinutes() != null ? inventory.getHandlingLifeMinutes() : 0L;
            Long updateValue = requalRecord.getHandlingLifeUpdateValue();
            Long newHandlingLife;
            
            if("increase".equals(requalRecord.getHandlingLifeUpdateType())) {
                newHandlingLife = currentHandlingLife + updateValue;
            } else {
                newHandlingLife = Math.max(0L, currentHandlingLife - updateValue);
            }
            
            inventory.setHandlingLifeMinutes(newHandlingLife);
            requalRecord.setNewHandlingLifeMinutes(newHandlingLife);
            
            // Recalculate staging life minutes
            if(!isNull(requalRecord.getNewRemainingHandlingLifeMinutes())) {
                Long newStagingLife = Math.max(0L, requalRecord.getNewRemainingHandlingLifeMinutes() - 60L);
                inventory.setStagingLifeMinutes(newStagingLife);
                requalRecord.setNewStagingLifeMinutes(newStagingLife);
            }
        }
        
        // Update date of inventory/manufacture/receipt/shipped
        if(!isNull(requalRecord.getDateOfInvManRecShi())) {
            inventory.setDateOfInventory(requalRecord.getDateOfInvManRecShi());
        }
        
        // Set shelf life calculation date type
        if(!isNullorEmpty(requalRecord.getShelfLifeCalcDateType())) {
            inventory.setShelfLifeCalcDateType(requalRecord.getShelfLifeCalcDateType());
        }

        // Set requalification mode and launched from header flag
        if(!isNullorEmpty(requalRecord.getRequalificationMode())) {
            requalRecord.setRequalificationMode(requalRecord.getRequalificationMode());
        } else {
            requalRecord.setRequalificationMode("REQUALIFICATION");
        }
        
        if(!isNullorEmpty(requalRecord.getLaunchedFromHeader())) {
            requalRecord.setLaunchedFromHeader(requalRecord.getLaunchedFromHeader());
        } else {
            requalRecord.setLaunchedFromHeader("N");
        }
    }

    public void  tcmUpdateTransactionRecordForOutStatus(TcmTransaction transactionOutRecord,  TcmInventory inventory){
        transactionOutRecord.setShelfLifeExpirationDate(inventory.getShelfLifeExpirationDate());
        transactionOutRecord.setShelfLifeWipExpirationDate(inventory.getShelfLifeWipExpirationDate());
        transactionOutRecord.setRemainingRoomMinutes(inventory.getRemainingRoomMinutes());
        transactionOutRecord.setLifeLimitExpDate(inventory.getLifeLimitExpDate());
        transactionOutRecord.setRevisedBy(userInfo.getLoginId());
        transactionOutRecord.setDateRevised(dateUtils.getCurrentUTCDate());
        transactionOutRecord.setInventoryStatus(inventory.getInventoryStatus());
        transactionOutRecord.setRemainingContainerQty(inventory.getRemainingContainerQty());
        List<Object> saveObjectList = new ArrayList<>();
        saveObjectList.add(transactionOutRecord);
        temperatureControlledMaterialDAO.saveOrUpdateObjects(saveObjectList);
    }
    public TcmReQualificationResponseDTO requalifyInventory(TcmRequalificationRequestDTO request) throws Throwable {
        TcmReQualificationResponseDTO response = new TcmReQualificationResponseDTO();
        ValidationType validationType = ValidationType.Lookup;
        List<Object> saveObjectList = new ArrayList<>();
        ResultAndMessage validationResult = validationService.validateLoginidBum(request.getRequalificationRecord().getRequalifiedBy(), request.getBusinessUnit(), validationType);
        if(!validationResult.isSuccessful) {
            throw new TIPException("INVALID_LOGIN_ID");
        }
        TcmInventory inventory = tcmInventoryDAO.getTCMInventory(request.getRequalificationRecord().getTcmInventoryPk());
        List<String> buList = new ArrayList<>();
        buList.add(inventory.getBusinessUnit());
        TCMInventoryStatus invStatus = temperatureControlledMaterialDAO.getInventoryStatus(inventory.getInventoryStatus(), buList);
        if(request.getCheckUncured() != null && request.getCheckUncured()) {
            List<ImMaterialAllocation> recs = tcmInventoryDAO.getMaterialAllocationByInventory(inventory.getInventoryItemNumber(), inventory.getBusinessUnit());
            for (ImMaterialAllocation rec : recs) {
                if (isNull(rec.getDateCured()) ) {
                    if(request.getUpdateUncured()){
                        rec.setLifeLimitExpDate(request.getRequalificationRecord().getNewLifeLimitExpDate());
                        saveObjectList.add(rec);
                    }
                    else {
                        response.setMessage("ALLOCATED_MATERIAL_NOT_CURED_YES_NO");
                        return response;
                    }
                }

            }
        }
        if(inventory != null) {
            populateMassRequalificationInventoryProperty(inventory, request);
            inventory.setRevisedBy(request.getRequalificationRecord().getRequalifiedBy());
            inventory.setRevision(inventory.getRevision() + 1);
            inventory.setRequalificationPerformed(inventory.getRequalificationPerformed() + 1);
            inventory.setDateRevised(dateUtils.getCurrentUTCDate());
            inventory.setLifeLimitExpDate(request.getRequalificationRecord().getNewLifeLimitExpDate());
            if (!isNull(request.getRequalificationRecord().getPreReleaseNumber())){
                inventory.setPreReleaseNumber(request.getRequalificationRecord().getPreReleaseNumber());
            }
            if(!isNullorEmpty(request.getCommentText())){
                String existingMemoText = "";
                if(inventory.getCommentMtsn() > 0){
                    MemoRequestDTO memoReq = new MemoRequestDTO();
                    memoReq.setBusinessUnit(request.getBusinessUnit());
                    memoReq.setModuleType("TCM");
                    memoReq.setMtsn(inventory.getCommentMtsn());
                    memoReq.setrStatus("A");
                    MemoResponseDTO memoRes = memoService.getMemoText(memoReq, request.getBusinessUnit());
                    existingMemoText = (!isNull(memoRes) && !isNull(memoRes.getMemoHtml())) ?  memoRes.getMemoHtml() : "";
                    existingMemoText = existingMemoText.concat(" <br> <br>");
                }
                existingMemoText = existingMemoText.concat(request.getCommentText());
                long mtsn = memoService.saveMemo("TCM", request.getBusinessUnit(), existingMemoText, inventory.getCommentMtsn());
                inventory.setCommentMtsn(mtsn);
            }

            if(!isNull(request.getAttachmentGroup()) && request.getAttachmentGroup() > 0 ){
                AttachmentRequestDTO copyFromAttachmentDTO = new AttachmentRequestDTO();
                AttachmentRequestDTO copyToAttachmentDTO = new AttachmentRequestDTO();

                copyFromAttachmentDTO.setModuleType("TCM");
                copyFromAttachmentDTO.setrStatus("A");
                copyFromAttachmentDTO.setBusinessUnit(request.getBusinessUnit());
                copyFromAttachmentDTO.setAttachmentGrp(request.getAttachmentGroup());

                copyToAttachmentDTO.setModuleType("TCM");
                copyToAttachmentDTO.setrStatus("A");
                copyToAttachmentDTO.setBusinessUnit(inventory.getBusinessUnit());
                copyToAttachmentDTO.setAttachmentGrp(inventory.getAttachmentGrp() == null ? 0 : inventory.getAttachmentGrp() );

                AttachmentCopyRequestDTO copyAttachmentReq = new AttachmentCopyRequestDTO();
                copyAttachmentReq.setCopyFromAttachmentDTO(copyFromAttachmentDTO);
                copyAttachmentReq.setCopyToAttachmentDTO(copyToAttachmentDTO);
                Long  newAttachment = attachmentService.copyAttachments(copyAttachmentReq);
                inventory.setAttachmentGrp(newAttachment);
            }
            tcmInventoryDAO.saveOrUpdateInventory(inventory, false);

            TcmInventoryRequalification requalification = request.getRequalificationRecord();
            if(request.isCommentUpdated()) {
                requalification.setCommentMtsn(memoService.saveMemo("TCM", request.getBusinessUnit(), request.getCommentText(), 0L));;
            }

            saveObjectList.add(requalification);

            tcmInventoryDAO.saveOrUpdateObjects(saveObjectList);
            response.setCureConfirm(false);
        } else {
            throw new TIPException("INVENTORY_NOT_FOUND");
        }
        if("OUT".equals(invStatus.getStatus())) {
            TcmTransaction transactionOutRecord = new TcmTransaction();
            transactionOutRecord = temperatureControlledMaterialDAO.getTcmTransactionRecordByTransactionSn(
                    ((inventory!= null && inventory.getTransactionSn() != null) ?inventory.getTransactionSn() : 0L), buList);


            if(transactionOutRecord != null && transactionOutRecord.getTransactionSn() > 0 ) {
                tcmUpdateTransactionRecordForOutStatus(transactionOutRecord, inventory);
            } else {
                logger.log( Level.DEBUG,"Cannot Update TransactionOut Record Because Transaction Sn of Inventory Item Number" + inventory.getInventoryItemNumber() + " is less than 1" );
            }
        } else {
            tcmCreateTransactionRecord(inventory, null);
        }
        return response;
    }

    public ImSetup getImSetup(BaseRequestDTO request) {
        return temperatureControlledMaterialDAO.getImSetupByRevision(temperatureControlledMaterialDAO.getMaxImSetupRevision(request.getBusinessUnit()), request.getBusinessUnit());
    }

    public boolean validateToolNum(ToolNumLookUpRequestDTO req) {
        ValidationType validationType = ValidationType.Lookup;
        ResultAndMessage validationData = validationService.validateToolNumber(req.getToolNum(), req.getBusinessUnit(), validationType);
        return validationData.isSuccessful;
    }

    public ViewTransactionQueryResponseDTO getViewTransactionQueryList(QueryRequestDTO request) throws Throwable{
        ViewTransactionQueryResponseDTO response = new ViewTransactionQueryResponseDTO();
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(userInfo.getBusinessUnit());
        QueryOptionsDTO qOptions = queryService.processQuery(request.getQueryType(), request.getConditions());
        GSetup setup = gSetupDAO.getGSetup(TipUtils.TIPWEB_IDENTIFIER);
        int max = (int) setup.getMaxRecordCount();
        int maxplus = 0;
        if (max > 0) {
            maxplus = max + 1;
        }

        List<ViewTransactionDTO> transactionList = tcmInventoryDAO.getViewTransactionQueryList(
                qOptions, request.getrStatus(), userInfo.getBusinessUnit(),
                businessUnitList, maxplus, userInfo.getTimeZoneInfo().getTimeZone());
        if (transactionList != null && max > 0 && transactionList.size() > max) {
            response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
            response.setMessage("RESULT_EXCEEDED_MAX_RECORD_COUNT");
            transactionList.subList(max, transactionList.size()).clear();
        }

        response.setTransactionList(transactionList);
        return response;
    }

    public ViewAllocationQueryResponseDTO getViewAllocationQueryList(QueryRequestDTO request) throws Throwable{
        ViewAllocationQueryResponseDTO response = new ViewAllocationQueryResponseDTO();
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(userInfo.getBusinessUnit());
        QueryOptionsDTO qOptions = queryService.processQuery(request.getQueryType(), request.getConditions());
        GSetup setup = gSetupDAO.getGSetup(TipUtils.TIPWEB_IDENTIFIER);
        int max = (int) setup.getMaxRecordCount();
        int maxplus = 0;
        if (max > 0) {
            maxplus = max + 1;
        }

        List<ViewAllocationDTO> viewAllocationList = tcmInventoryDAO.getViewAllocationQueryList(qOptions, request.getrStatus(), userInfo.getBusinessUnit(), businessUnitList, maxplus, userInfo.getTimeZoneInfo().getTimeZone());
        if (viewAllocationList != null && max > 0 && viewAllocationList.size() > max) {
            response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
            response.setMessage("RESULT_EXCEEDED_MAX_RECORD_COUNT");
            viewAllocationList.subList(max, viewAllocationList.size()).clear();
        }

        response.setViewAllocationList(viewAllocationList);
        return response;
    }

    public BaseDTO sfeCureMaterialAllocationRecord(CureMaterialAllocationRecordRequestDTO request) throws SQLException {
        List<MaterialAllocationDTO> materialAllocationList = request.getMaterialAllocationList();
        saveMaterialAllocationListForDataSegment(request, true);
        List<Object> saveObjectList = new ArrayList<>();
        Date currentDate = dateUtils.getCurrentUTCDate();
        List<MaterialExpirSupOverrideDTO> materialExpirSupOverrideList = request.getMaterialExpirSupOverrides();
        List<MaterialAllocationDTO> materialAllocationDetailList = tcmInventoryDAO.getMaterialAllocationsWithDetailByPkList(
                materialAllocationList.stream().map(MaterialAllocationDTO::getImMaterialAllocationPk).toList());
        for(MaterialAllocationDTO record: materialAllocationList) {
            ImMaterialAllocation allocationRecord = tcmInventoryDAO.getMaterialAllocationByPk(record.getImMaterialAllocationPk());
            if(allocationRecord == null) {
                continue;
            }
            if(allocationRecord.getIsCured() != null && !allocationRecord.getIsCured().isEmpty()) {
                continue;
            }
            shopFloorService.setMaterialAllocCuredFields(allocationRecord, currentDate, userInfo.getLoginId(), materialAllocationDetailList);
            allocationRecord.setElementId(request.getElementId());
            allocationRecord.setOvenAutoclave(request.getOvenAutoclave());
            saveObjectList.add(allocationRecord);
        }
        tcmInventoryDAO.saveOrUpdateObjects(saveObjectList);

        List<ImMaterialAllocation> newSavedMaterialAllocations = new ArrayList<>();
        List<Long> savedPk = new ArrayList();
        List<MaterialExpirSupOverride> materialExpirSupOverrides = new ArrayList<>();
        for(MaterialExpirSupOverrideDTO item : materialExpirSupOverrideList){
            newSavedMaterialAllocations.addAll(tcmInventoryDAO.getMaterialAllocations(item.getWorkOrder(), item.getInventoryItemNumber(),
                    userInfo.getLoginId(), currentDate, request.getBusinessUnit(), request.getElementId()));
            MaterialExpirSupOverride newOverrideRecord = new MaterialExpirSupOverride();
            BeanUtils.copyProperties(item, newOverrideRecord);
            materialExpirSupOverrides.add(newOverrideRecord);
        }

        for(ImMaterialAllocation record : newSavedMaterialAllocations){
            if(savedPk.stream().filter(item -> record.getImMaterialAllocationPk() == item).collect(Collectors.toList()).isEmpty()) {
                MaterialExpirSupOverride expirSupOverride = materialExpirSupOverrides.stream().filter(item -> item.getWorkOrder().equals(record.getWorkOrder())
                        && item.getInventoryItemNumber().equals(record.getInventoryItemNumber())
                        && item.getModLinkPk() == null)
                        .findFirst()
                        .orElse(null);
                if(expirSupOverride != null) {
                    if(!isNullorEmpty(expirSupOverride.getComments())) {
                        long mtsn = memoService.saveMemo("G", expirSupOverride.getBusinessUnit(), expirSupOverride.getComments(), 0L);
                        expirSupOverride.setOverrideMtsn(mtsn);
                    }
                    expirSupOverride.setModLinkPk(record.getImMaterialAllocationPk());
                    expirSupOverride.setBusinessUnit(record.getBusinessUnit());
                    expirSupOverride.setDateApproved(record.getDateModified());
                    savedPk.add(record.getImMaterialAllocationPk());
                }
            }
        }

        tcmInventoryDAO.saveMaterialExpirSubOverrideObjects(materialExpirSupOverrides.stream().filter(item -> item.getModLinkPk() != null).collect(Collectors.toList()));
        return new BaseDTO();
    }

    public BaseDTO saveMaterialAllocationListForDataSegment(CureMaterialAllocationRecordRequestDTO request) throws SQLException {
        return saveMaterialAllocationListForDataSegment(request, false);
    }
    public BaseDTO saveMaterialAllocationListForDataSegment(CureMaterialAllocationRecordRequestDTO request, boolean onlyDelete) throws SQLException {
        List<MaterialAllocationDTO> materialAllocationList = request.getMaterialAllocationList();
        List<MaterialAllocationDTO> deleted = request.getDeletedList();
        List<Object> saveObjectList = new ArrayList<>();
        Date currentDate = dateUtils.getCurrentUTCDate();
        List<MaterialExpirSupOverrideDTO> materialExpirSupOverrideList = request.getMaterialExpirSupOverrides();
        if(onlyDelete == false) {
            for(MaterialAllocationDTO record: materialAllocationList) {
                ImMaterialAllocation allocationRecord = tcmInventoryDAO.getMaterialAllocationByPk(record.getImMaterialAllocationPk());
                if(allocationRecord == null) {
                    continue;
                }
                allocationRecord.setElementId(request.getElementId());
                allocationRecord.setDateModified(currentDate);
                saveObjectList.add(allocationRecord);
            }
        }
        for(MaterialAllocationDTO record: deleted) {
            ImMaterialAllocation allocationRecord = tcmInventoryDAO.getMaterialAllocationByPk(record.getImMaterialAllocationPk());
            if(allocationRecord == null || !Objects.equals(allocationRecord.getElementId(), request.getElementId())) {
                continue;
            }
            allocationRecord.setElementId(null);
            saveObjectList.add(allocationRecord);
        }
        tcmInventoryDAO.saveOrUpdateObjects(saveObjectList);

        if(onlyDelete == false){
            List<ImMaterialAllocation> newSavedMaterialAllocations = new ArrayList<>();
            List<Long> savedPk = new ArrayList();
            List<MaterialExpirSupOverride> materialExpirSupOverrides = new ArrayList<>();
            for(MaterialExpirSupOverrideDTO item : materialExpirSupOverrideList){
                newSavedMaterialAllocations.addAll(tcmInventoryDAO.getMaterialAllocations(item.getWorkOrder(), item.getInventoryItemNumber(),
                        userInfo.getLoginId(), currentDate, request.getBusinessUnit(), request.getElementId()));
                MaterialExpirSupOverride newOverrideRecord = new MaterialExpirSupOverride();
                BeanUtils.copyProperties(item, newOverrideRecord);
                materialExpirSupOverrides.add(newOverrideRecord);
            }

            for(ImMaterialAllocation record : newSavedMaterialAllocations){
                if(savedPk.stream().filter(item -> record.getImMaterialAllocationPk() == item).collect(Collectors.toList()).isEmpty()) {
                    MaterialExpirSupOverride expirSupOverride = materialExpirSupOverrides.stream().filter(item -> item.getWorkOrder().equals(record.getWorkOrder())
                            && item.getInventoryItemNumber().equals(record.getInventoryItemNumber())
                            && item.getModLinkPk() == null)
                            .findFirst()
                            .orElse(null);
                    if(expirSupOverride != null) {
                        if(!isNullorEmpty(expirSupOverride.getComments())) {
                            long mtsn = memoService.saveMemo("G", expirSupOverride.getBusinessUnit(), expirSupOverride.getComments(), 0L);
                            expirSupOverride.setOverrideMtsn(mtsn);
                        }
                        expirSupOverride.setModLinkPk(record.getImMaterialAllocationPk());
                        expirSupOverride.setBusinessUnit(record.getBusinessUnit());
                        expirSupOverride.setDateApproved(record.getDateModified());
                        savedPk.add(record.getImMaterialAllocationPk());
                    }
                }
            }

            tcmInventoryDAO.saveMaterialExpirSubOverrideObjects(materialExpirSupOverrides.stream().filter(item -> item.getModLinkPk() != null).collect(Collectors.toList()));
        }
        return new BaseDTO();
    }

    public RequalificationDataResponseDTO getRequalificationData(RequalificationDataRequestDTO req) {
        return tcmInventoryDAO.getRequalificationData(req);
    }

    public MaterialInfoResponseDTO getMaterialInfo(String transactionId, boolean active, String businessUnit) {
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(businessUnit);
        return getMaterialInfo(transactionId, active, businessUnit, "", businessUnitList);
    }

    public MaterialInfoResponseDTO getMaterialInfo(String transactionId, boolean active, String businessUnit,
                                                   String transactionType, List<String> businessUnitList) {
        StringJoiner sql = new StringJoiner(" ");

        sql.add("SELECT")
                .add("TCM_TRANSACTION.TCM_TRANSACTION_PK,")
                .add("G_ITEM_MASTER.PART_DESC,")
                .add("TCM_INVENTORY.PART_NUMBER,")
                .add("RI_PO_LINE_ITEM.SUPPLIER,")
                .add("RI_PO_LINE_ITEM.SITE_CODE,")
                .add("TCM_INVENTORY.DATE_OF_INVENTORY,")
                .add("TCM_TRANSACTION.LOT_CODE,")
                .add("TCM_TRANSACTION.CONTAINER,")
                .add("TCM_INVENTORY.SHELF_LIFE_EXPIRATION_DATE,")
                .add("TCM_TRANSACTION.REMAINING_ROOM_MINUTES,")
                .add("IM_MATERIAL_ALLOCATION.WORK_ORDER, ")
                .add("TCM_INVENTORY.PO_NUMBER, ")
                .add("TCM_INVENTORY.PO_LINE, ")
                .add("TCM_INVENTORY.RECEIVER_NUMBER, ")
                .add("TCM_INVENTORY.MANUFACTURE_DATE, ")
                .add("RI_RECORD.DATE_REC, ")
                .add("G_ITEM_MASTER_EXT.ROOM_LIFE_MINUTES, ")
                .add("G_ITEM_MASTER_EXT.MAT_HANDLING_LIFE_MINUTES, ")
                .add("TCM_TRANSACTION.STOCK_ROOM_LOCATION, ")
                .add("TCM_TRANSACTION.TRANSACTION_SN, ")
                .add("TCM_INVENTORY.COMMENT_MTSN, ")
                .add("TCM_INVENTORY.DATE_RECEIVER_COMPLETED, ")
                .add("TCM_TRANSACTION.TOOL_NUM, ")
                .add("TCM_INVENTORY.REQUALIFICATION_LIMIT, ")
                .add("TCM_INVENTORY.REQUALIFICATION_PERFORMED, ")
                .add("TCM_TRANSACTION.REMAINING_HANDLING_LIFE_MINUTES, ")
                .add("TCM_INVENTORY.STORAGE_LIFE_EXPIRATION_DATE, ")
                .add("TCM_TRANSACTION.REMAINING_CONTAINER_QTY, ")
                .add("TCM_INVENTORY.HANDLING_LIFE_MINUTES, ")
                .add("TCM_TRANSACTION.INVENTORY_STATUS, ")
                .add("TCM_TRANSACTION.ALLOCATION_STATUS, ")
                .add("TCM_INV_STAT.DESCRIPTION as InvStatDesc, ")
                .add("TCM_ALLOC_STAT.DESCRIPTION as AllocStatDesc, ")
                .add("TCM_INVENTORY.SHELF_LIFE_CALC_DATE_TYPE ");


        sql.add("FROM TCM_TRANSACTION");

        sql.add("INNER JOIN TCM_INVENTORY ON (")
                .add("TCM_INVENTORY.INVENTORY_ITEM_NUMBER = TCM_TRANSACTION.INVENTORY_ITEM_NUMBER")
                .add("AND")
                .add("TCM_INVENTORY.BUSINESS_UNIT = TCM_TRANSACTION.BUSINESS_UNIT)");

        sql.add("LEFT JOIN RI_PO_LINE_ITEM ON (")
                .add("RI_PO_LINE_ITEM.PO_NUMBER = TCM_INVENTORY.PO_NUMBER")
                .add("AND")
                .add("RI_PO_LINE_ITEM.PO_LINE = TCM_INVENTORY.PO_LINE")
                .add("AND")
                .add("RI_PO_LINE_ITEM.RELEASE_NUM = TCM_INVENTORY.PO_RELEASE_NUM")
                .add("AND")
                .add("RI_PO_LINE_ITEM.BUSINESS_UNIT IN ( :businessUnitList )")
                .add(" ) ");

        sql.add("LEFT JOIN IM_MATERIAL_ALLOCATION ON (")
                .add("IM_MATERIAL_ALLOCATION.INVENTORY_ITEM_NUMBER = TCM_INVENTORY.INVENTORY_ITEM_NUMBER")
                .add(" AND IM_MATERIAL_ALLOCATION.TRANSACTION_SN = TCM_TRANSACTION.TRANSACTION_SN")
                .add(" AND IM_MATERIAL_ALLOCATION.BUSINESS_UNIT = TCM_INVENTORY.BUSINESS_UNIT)");

        sql.add(" LEFT JOIN RI_RECORD ON ( ")
                .add("TCM_INVENTORY.RECEIVER_NUMBER = RI_RECORD.RECEIVER_NUM ")
                .add("AND RI_RECORD.BUSINESS_UNIT IN ( :businessUnitList ) ")
                .add(" ) ");

        sql.add(" LEFT JOIN G_ITEM_MASTER_EXT ON ( ")
                .add("TCM_INVENTORY.PART_NUMBER = G_ITEM_MASTER_EXT.PART_NUMBER ")
                .add("AND G_ITEM_MASTER_EXT.BUSINESS_UNIT IN ( :businessUnitList ) ")
                .add(" ) ");

        sql.add(" LEFT JOIN G_ITEM_MASTER ON ( ")
                .add("TCM_INVENTORY.PART_NUMBER = G_ITEM_MASTER.PART_NUMBER ")
                .add("AND G_ITEM_MASTER.BUSINESS_UNIT IN ( :businessUnitList ) ")
                .add(" ) ");

        sql.add(" LEFT JOIN TCM_INV_STAT ON ( ")
                .add(" 	TCM_TRANSACTION.INVENTORY_STATUS = TCM_INV_STAT.INVENTORY_STATUS ")
                .add(" 	AND TCM_INV_STAT.BUSINESS_UNIT IN ( :businessUnitList ) ")
                .add(" ) ");

        sql.add(" LEFT JOIN TCM_ALLOC_STAT ON ( ")
                .add(" 	TCM_TRANSACTION.ALLOCATION_STATUS = TCM_ALLOC_STAT.ALLOCATION_STATUS ")
                .add(" 	AND TCM_ALLOC_STAT.BUSINESS_UNIT IN ( :businessUnitList ) ")
                .add(" ) ");

        sql.add("WHERE TCM_TRANSACTION.TCM_TRANSACTION_PK = :transactionId")
//                .add("AND")
//                .add("TCM_INVENTORY.R_STATUS = :rStatus").add("AND")
                .add(" AND TCM_TRANSACTION.PART_NUMBER = TCM_INVENTORY.PART_NUMBER ")
                .add(" AND TCM_TRANSACTION.BUSINESS_UNIT = :businessUnit ");
        MaterialInfoResponseDTO response = new MaterialInfoResponseDTO();
        Session session = sessionFactory.openSession();
        try {
            NativeQuery query = session.createNativeQuery(sql.toString());

            query.setParameter("transactionId", transactionId);
    //        query.setParameter("rStatus", String.valueOf(active ? "A" : "I"));
            query.setParameter("businessUnit", businessUnit);
            query.setParameter("businessUnitList", businessUnitList);


            List<Object[]> rawQResult = query.getResultList();
            if(rawQResult != null && !rawQResult.isEmpty()) {
                response = new MaterialInfoResponseDTO(rawQResult.get(0));
            }
        } finally {
            if (session != null) {
                session.close();
            }
        }
        return response;
    }

    public ReportResponseDTO generateTcmLabel(TCMInventoryReportRequestDTO request) throws JRException, IOException, Exception {

        ReportResponseDTO response = new ReportResponseDTO();
//        request.getMaterialExpirationDate().setHours(23);
//        request.getMaterialExpirationDate().setMinutes(59);
        String webAppContextPath = context.getRealPath("");
        GBusinessUnit bu = businessUnitDao.getGBusinessUnit(request.getBusinessUnit());
        String compiledReportFilePath = "";
        if(bu.getUseCode39Extended().equals("F")){
            compiledReportFilePath = webAppContextPath + "WEB-INF" + File.separator + "reports" + File.separator + "materialLabelReport" + File.separator + "MaterialLabelReport.jasper";
        }
        else{
            compiledReportFilePath = webAppContextPath + "WEB-INF" + File.separator + "reports" + File.separator + "materialLabelReport" + File.separator + "MaterialLabelReportWithExtended.jasper";
        }
        if(!request.getInventoryList().isEmpty()) {
            response = generateMultipleInventoryLabelInSingleReport(compiledReportFilePath, request.getInventoryList());
        }
        return response;
    }
    public ReportResponseDTO generateMultipleInventoryLabelInSingleReport(String compiledReportFilePath, List<TcmLabelDTO> request){
        List<JasperPrint> reportListToPrint = new ArrayList<>();
        for(TcmLabelDTO inventoryItem : request){
            try {
                JasperPrint jasperPrint = this.fillTcmLabel(compiledReportFilePath, inventoryItem);
                if(jasperPrint != null){
                    reportListToPrint.add(jasperPrint);
                }
            } catch (Exception ex){
                logger.error(ex);
            }
        }
        ReportResponseDTO response = new ReportResponseDTO();
        try {
            reportService.exportToPdf(reportListToPrint, response, "Inventory_Items" + ".pdf");
        } catch (Exception ex){
            logger.error(ex);
        }
        return response;
    }

    public void fillItemMasterRelatedValues(MaterialLabel label, TcmLabelDTO request, List<String> businessUnitList) {
        String accumulatedTime = "-";
        String roomLifeMinutes = "-";
        String mathandlingLifeMinutes = "-";
        if (!isNullorEmpty(request.getPartNumber())) {
            GItemMasterExt itemMasterExt = itemDAO.getItemMasterExt(request.getPartNumber(), businessUnitList);
            if (itemMasterExt != null) {
                if (!isNull(itemMasterExt.getRoomLifeMinutes()) && !isNullorEmpty(request.getRemainingRoomMinutes())) {
                    BigDecimal remainingRoomMinutesInBigDecimal = new BigDecimal(request.getRemainingRoomMinutes());
                    BigDecimal remainingRoomMinutes = new BigDecimal(itemMasterExt.getRoomLifeMinutes());
                    BigDecimal accumulatedTimeInBigDecimal = remainingRoomMinutes.subtract(remainingRoomMinutesInBigDecimal) ;
                    accumulatedTime = accumulatedTimeInBigDecimal.toString() + " minutes(" +
                            (accumulatedTimeInBigDecimal.divide(BigDecimal.valueOf(60),1, BigDecimal.ROUND_HALF_EVEN)) + " hours)";
                }

                if (itemMasterExt.getRoomLifeMinutes() != null) {
                    roomLifeMinutes = itemMasterExt.getRoomLifeMinutes().toString();
                }

                if (itemMasterExt.getMatHandlingLifeMinutes() != null) {
                    mathandlingLifeMinutes = itemMasterExt.getMatHandlingLifeMinutes().toString();
                }
            }
        }
        label.setAccumulatedTime(accumulatedTime);
        label.setRoomLifeMinutes(roomLifeMinutes);
        label.setMaterialHandlingMinutes(mathandlingLifeMinutes);
    }

    public void fillReceiverRelatedvalues(MaterialLabel label, TcmLabelDTO request, List<String> businessUnitList) {
        String poNumber = "-";
        if (!isNullorEmpty(request.getPoNumber())) {
            poNumber = request.getPoNumber() + "/" + request.getPoLineNumber();
        }
        label.setPoNumber(poNumber);

        label.setReceiverNumber(isNullorEmpty(request.getReceiverNumber()) ? "-" : request.getReceiverNumber());
        String dateOfReceipt = "-";
        if (!isNullorEmpty(request.getReceiverNumber())) {
            RiRecord receiver = receivingDAO.getRiRecordByReceiverNumber(request.getReceiverNumber(), businessUnitList);
            if(receiver != null && receiver.getDateRec() != null) {
                DateFormat df = new SimpleDateFormat("MM/dd/yyyy");
                dateOfReceipt = df.format(receiver.getDateRec());
            }
        }
        label.setDateOfReceipt(dateOfReceipt);
    }

    public void fillInventoryRelatedvalues(MaterialLabel label, TcmLabelDTO request, List<String> businessUnitList) {
        String dateOfmanufacture = "-";
        String stockRoomLocation = "-/-";
        String transactionSN = "-";
        String comment = "-";
        String dateReceiverCompleted = "-";
        if (!isNullorEmpty(request.getInventoryItemNumber())) {
            TcmInventory tcmInventory = tcmInventoryDAO.getInventoryByItemNumber(request.getInventoryItemNumber(), request.getPartNumber(), businessUnitList);
            if (tcmInventory != null) {
                DateFormat df = new SimpleDateFormat("MM/dd/yyyy");
                if (tcmInventory.getManufactureDate() != null) {
                    dateOfmanufacture = df.format(tcmInventory.getManufactureDate());
                }

                stockRoomLocation = isNullorEmpty(tcmInventory.getToolNum()) ? "-" : tcmInventory.getToolNum();
                stockRoomLocation = stockRoomLocation + "/";
                if (isNullorEmpty(tcmInventory.getStockRoomLocation())) {
                    stockRoomLocation = stockRoomLocation + "-";
                } else {
                    stockRoomLocation = stockRoomLocation + tcmInventory.getStockRoomLocation();
                }

                if (!isNull(tcmInventory.getTransactionSn())) {
                    transactionSN = tcmInventory.getTransactionSn().toString();
                }

                if(tcmInventory.getDateReceiverCompleted() != null) {
                    df = new SimpleDateFormat("MM/dd/yyyy HH:mm");
                    dateReceiverCompleted = df.format(getTimeZoneConvertedDate(tcmInventory.getDateReceiverCompleted()));
                }

                String memoText = getMemoHtmlForTCM(tcmInventory.getCommentMtsn(), request.getBusinessUnit());
                if (!isNullorEmpty(memoText)) {
                    comment = memoText;
                }
            }
        }
        label.setDateOfManufacture(dateOfmanufacture);
        label.setStockRoomLocation(stockRoomLocation);
        label.setTransactionSN(transactionSN);
        label.setComments(comment);
        label.setDateReceiverCompleted(dateReceiverCompleted);
    }

    public JasperPrint fillTcmLabel(String compiledReportFilePath, TcmLabelDTO request) throws IOException, JRException, IllegalArgumentException, IllegalAccessException, SQLException, ParseException {
        List<MaterialLabel> labelContents = new ArrayList<>();
        request.setShelfLifeCalcDateTypeDisplayValue(EnumTypes.SHELF_LIFE_CALC_DATE_TYPE.getDisplayValue(request.getShelfLifeCalcDateType()));
        MaterialLabel label = new MaterialLabel();
        InvStateAllocStatInfoDTO invStateAllocStatInfoDTO = temperatureControlledMaterialDAO.getStatusDescOfInvStatAndAllocStat(request.getInventoryItemNumber(),
                                                           request.getPartNumber(), request.getBusinessUnit());
       label.setLotCode(isNullorEmpty(request.getSupplierLotCode()) ? "-" : request.getSupplierLotCode());
        label.setInventoryStatus((invStateAllocStatInfoDTO.getInventoryStatus() == null ? "-": invStateAllocStatInfoDTO.getInventoryStatus()) + "/"
                + (invStateAllocStatInfoDTO.getInvStatDescription() == null ? "-" :  invStateAllocStatInfoDTO.getInvStatDescription()));
        label.setAllocationStatus((invStateAllocStatInfoDTO.getAllocationStatus() == null ? "-": invStateAllocStatInfoDTO.getAllocationStatus()) + "/" + (invStateAllocStatInfoDTO.getAllocStatDescription() == null ? "-" : invStateAllocStatInfoDTO.getAllocStatDescription()));
        if(isNullorEmpty(request.getSupplier())) {
            label.setManufacturer(request.getBusinessUnit());
        }
        else {
            if(isNullorEmpty(request.getSiteCode()) || request.getSiteCode().equals(userInfo.getDefaultSiteCode())){
                label.setManufacturer(request.getSupplierName());
            }
            else {
                label.setManufacturer(request.getSupplierName() + " - " + request.getSiteCode());
            }
        }
        label.setPartNumber(isNullorEmpty(request.getPartNumber()) ? "-" : request.getPartNumber());
        label.setInventoryItemNumber(isNullorEmpty(request.getInventoryItemNumber()) ? "-" : request.getInventoryItemNumber());
        logger.debug("Mat Expiration Date: "+ request.getMaterialExpirationDate());
        Date materialExpirationDate = null;
        Date inventoryDate = null;
        try {
            materialExpirationDate = isNullorEmpty(request.getMaterialExpirationDate()) ? null : new SimpleDateFormat("MM/dd/yyyy").parse(request.getMaterialExpirationDate());
            inventoryDate = isNullorEmpty(request.getDateOfInventory()) ? null : new SimpleDateFormat("MM/dd/yyyy HH:mm").parse(request.getDateOfInventory());
        } catch (ParseException e) {
            e.printStackTrace();
        }
        DateFormat df = new SimpleDateFormat("MM/dd/yyyy");
        String expirationDate = materialExpirationDate == null ? "-" : df.format(materialExpirationDate);
        label.setExpirationDate(expirationDate);

        df = new SimpleDateFormat("MM/dd/yyyy hh:mm a");
        logger.debug("Inv Date: "+ request.getDateOfInventory());
        String dateOfInventory = ((inventoryDate == null) ? "-" : df.format(inventoryDate));
        label.setDateOfInventory(dateOfInventory);
        label.setContainer(isNullorEmpty(request.getContainer()) ? "-" : request.getContainer());
        label.setDescription(isNullorEmpty(request.getDescription()) ? "-" : request.getDescription());
        Date printDate = dateUtils.getCurrentUTCDate();
        label.setDate(df.format(getTimeZoneConvertedDate(printDate)));
        label.setRemainingRoomMinutes(request.getRemainingRoomMinutes() != null ? request.getRemainingRoomMinutes() : "-");
        String qrCodeString = "";
        qrCodeString += "PN:" + label.getPartNumber() + "; ";
        qrCodeString += "RR:" + label.getLotCode() + "; ";
        qrCodeString += "SN:" + label.getContainer() + "; ";
        qrCodeString += "INV:" + label.getInventoryItemNumber() + "; ";
        qrCodeString += "EXPIR:" + label.getExpirationDate() + "; ";
        qrCodeString += "R/T S/L:" + label.getRemainingRoomMinutes() + " Min";
        label.setQrCode(qrCodeString);
        label.setWorkOrder(isNullorEmpty(request.getWorkOrder()) ? "-" : request.getWorkOrder());

        if(!isNullorEmpty(request.getRequalificationLimit())){
            label.setRequalificationLimit(request.getRequalificationLimit());
        }else{
            label.setRequalificationLimit("");
        }

        if(isNullorEmpty(request.getRequalificationPerformed())){
            label.setRequalificationPerformed(request.getRequalificationPerformed());
        }else{
            label.setRequalificationPerformed("0");
        }

        label.setShelfLifeCalcDateTypeDisplayValue(request.getShelfLifeCalcDateTypeDisplayValue());

        Date storageLifeExpirationDate = null;
        storageLifeExpirationDate = isNullorEmpty(request.getStorageLifeExpirationDate()) ? null : new SimpleDateFormat("MM/dd/yyyy").parse(request.getStorageLifeExpirationDate());
        df = new SimpleDateFormat("MM/dd/yyyy");

        label.setStorageLifeExpirationDate( storageLifeExpirationDate == null ? "-" : df.format(storageLifeExpirationDate));

        label.setRemainingHandlingLifeMinutes(isNullorEmpty(request.getRemainingHandlingLifeMinutes())? "-" : request.getRemainingHandlingLifeMinutes());
        label.setRemainingContainerQty(isNullorEmpty(request.getRemainingContainerQty())? "-" : request.getRemainingContainerQty());
        label.setHandlingLifeMinutes(isNullorEmpty(request.getHandlingLifeMinutes())? "-" : request.getHandlingLifeMinutes());
        label.setShelfLifeExpirationDate(label.getExpirationDate());

        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());

        this.fillInventoryRelatedvalues(label, request, businessUnitList);
        this.fillItemMasterRelatedValues(label, request, businessUnitList);
        this.fillReceiverRelatedvalues(label, request, businessUnitList);

        labelContents.add(label);

        JRBeanCollectionDataSource ncLabelDataSource = new JRBeanCollectionDataSource(labelContents);

        Map<String, Object> parameters = new HashMap<>();
        parameters.put("labelData", ncLabelDataSource);

        long start = System.currentTimeMillis();
        JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters, ncLabelDataSource);
        System.out.println("Report filling time : " + (System.currentTimeMillis() - start));
        return jasperPrint;
    }

    private void populateMassUpdateInventoryProperty(TcmInventory inventory, TCMInventoryMassUpdateRequestDTO req, List<String> buList) {
        if(!isNull(req.getNewShelfLifeExpirationDate())) {
            inventory.setShelfLifeExpirationDate(req.getNewShelfLifeExpirationDate());
        }

        if(!isNull(req.getNewStorageLifeExpirationDate())) {
            inventory.setStorageLifeExpirationDate(req.getNewStorageLifeExpirationDate());
        }

        if(!isNull(req.getManufactureDate())) {
            inventory.setManufactureDate(req.getManufactureDate());
            if (!isNullorEmpty(inventory.getPartNumber()) && !isNull(req.getManufactureDateToCalculateShelfExpDate()) && isNull(req.getNewShelfLifeExpirationDate())) {
                TCMInventoryPartResponseDTO partData = tcmInventoryDAO.getAdditionalPartData(new TCMInventoryPartDataDTO(inventory.getPartNumber(), inventory.getSupplier()), buList);
                calculateExpirationDates(req.getManufactureDateToCalculateShelfExpDate(), inventory, partData);
            }
        }

        if(!isNull(req.getShelfLifeCalcDateType())) {
            inventory.setShelfLifeCalcDateType(req.getShelfLifeCalcDateType());
        }

        if(!isNull(req.getNewShelfLifeWipExpirationDate())) {
            inventory.setShelfLifeWipExpirationDate(req.getNewShelfLifeWipExpirationDate());
        }

        if(!isNullorEmpty(req.getNewInvnStatus())) {
            inventory.setInventoryStatus(req.getNewInvnStatus());
        }

        if(!isNull(req.getRemainingRoomMinutesUpdate())) {
            long newRemainingRoomMinutes = req.getRemainingRoomMinutesUpdate() + (inventory.getRemainingRoomMinutes() == null ? 0L : inventory.getRemainingRoomMinutes());
            newRemainingRoomMinutes = max(newRemainingRoomMinutes, 0L);
            inventory.setRemainingRoomMinutes(newRemainingRoomMinutes);
        }

        if(!isNull(req.getNewRemainingRoomMinutes())) {
            inventory.setRemainingRoomMinutes(req.getNewRemainingRoomMinutes());
        }

        if (!isNull(req.getRemainingContainerQtyUpdate())) {
            BigDecimal newRemainingContainerQty = req.getRemainingContainerQtyUpdate().add(
                    inventory.getRemainingContainerQty() == null ? BigDecimal.ZERO : inventory.getRemainingContainerQty());
            newRemainingContainerQty = newRemainingContainerQty.max(BigDecimal.ZERO);
            inventory.setRemainingContainerQty(newRemainingContainerQty);
        } else if (!isNull(req.getNewRemainingContainerQty())) {
            inventory.setRemainingContainerQty(req.getNewRemainingContainerQty());
        }

 	    if(!isNull(req.getNewRemainingHandlingLifeMinutes())) {
            inventory.setRemainingHandlingLifeMinutes(req.getNewRemainingHandlingLifeMinutes());
        }

        if(!isNull(req.getRemainingHandlingLifeMinutesUpdate())) {
            long newRemainingHandlingLifeMinutes = req.getRemainingHandlingLifeMinutesUpdate() + (inventory.getRemainingHandlingLifeMinutes() == null ? 0L : inventory.getRemainingHandlingLifeMinutes());
            newRemainingHandlingLifeMinutes = max(newRemainingHandlingLifeMinutes, 0L);
            inventory.setRemainingHandlingLifeMinutes(newRemainingHandlingLifeMinutes);
        }
    }

    private void calculateExpirationDates(Date manufactureDateForShelfExpCalc, TcmInventory inventory, TCMInventoryPartResponseDTO partData) {
        Calendar manufactureDate = Calendar.getInstance();
        manufactureDate.setTime(manufactureDateForShelfExpCalc);
        if(!isNull(partData.getShelfLife())) {
            Calendar shelfLifeExpDate = (Calendar) manufactureDate.clone();
            shelfLifeExpDate.add(Calendar.DAY_OF_MONTH, (int)partData.getShelfLife());
            inventory.setShelfLifeExpirationDate(shelfLifeExpDate.getTime());
        }
        
        if(!isNull(partData.getLifeLimitDays())) {
            Calendar lifeLimitExpDate = (Calendar) manufactureDate.clone();
            lifeLimitExpDate.add(Calendar.DAY_OF_MONTH, partData.getLifeLimitDays().intValue());
            inventory.setLifeLimitExpDate(lifeLimitExpDate.getTime());
        }
    }

    public TCMInventoryMassUpdateResponseDTO massUpdateOrRequalificationInventory(TCMInventoryMassUpdateRequestDTO req) throws Throwable {
        TCMInventoryMassUpdateResponseDTO response = new TCMInventoryMassUpdateResponseDTO();
        if("update".equals(req.getMassUpdateType())) {
            response = massUpdateInventory(req);
        } else {
            response = massRequalificationInventory(req);
        }
        return response;
    }

    private TcmRequalificationRequestDTO prepareRequalificationRequestData(TCMInventoryMassUpdateRequestDTO req) {
        TcmRequalificationRequestDTO requestDTO = new TcmRequalificationRequestDTO();
        TcmInventoryRequalification requalificationRec = new TcmInventoryRequalification();
        requestDTO.setCommentText(req.getMassComments());
        requestDTO.setNewShelfLifeWipExpirationDate(req.getNewShelfLifeWipExpirationDate());
        requestDTO.setAttachmentGroup(req.getAttachmentGroup());
        requestDTO.setCommentUpdated(req.getCommentUpdated());
        requestDTO.setNewInvnStatus(req.getNewInvnStatus());
        requalificationRec.setNewShelfLifeExpirationDate(req.getNewShelfLifeExpirationDate());
        requalificationRec.setAttachmentGrp(req.getAttachmentGroup());
        requalificationRec.setRequalifiedBy(userInfo.getLoginId());
        requalificationRec.setNewRemainingRoomMinutes(req.getNewRemainingRoomMinutes());
        requalificationRec.setDateOfRequalification(utilDAO.getCurrentUTCDate());
        requalificationRec.setrStatus("A");
        requalificationRec.setBusinessUnit(req.getBusinessUnit());
        requestDTO.setRequalificationRecord(requalificationRec);
        requestDTO.setBusinessUnit(req.getBusinessUnit());
        requestDTO.setRemainingRoomMinutesUpdate(req.getRemainingRoomMinutesUpdate());
        if ("T".equals(req.getClearPreReleaseNumber())){
            requalificationRec.setPreReleaseNumber("");
        } else if (!isNullorEmpty(req.getPreReleaseNumber())) {
            requalificationRec.setPreReleaseNumber(req.getPreReleaseNumber());
        }
        requestDTO.setNewRemainingContainerQty(req.getNewRemainingContainerQty());
        requestDTO.setRemainingContainerQtyUpdate(req.getRemainingContainerQtyUpdate());
        requestDTO.setNewStorageLifeExpirationDate(req.getNewStorageLifeExpirationDate());
        requestDTO.setNewRemainingHandlingLifeMinutes(req.getNewRemainingHandlingLifeMinutes());
        requestDTO.setRemainingHandlingLifeMinutesUpdate(req.getRemainingHandlingLifeMinutesUpdate());
        return  requestDTO;
    }

    public void createResponseObjectOfMassUpdateReq(TcmInventoryMassUpdateRespObj respObj, TcmInventory inventory) {
        respObj.setAttachmentGrp(inventory.getAttachmentGrp());
        respObj.setCommentMtsn(inventory.getCommentMtsn());
        respObj.setInventoryItemNumber(inventory.getInventoryItemNumber());
        respObj.setInventoryStatus(inventory.getInventoryStatus());
        respObj.setRevisedBy(inventory.getRevisedBy());
        respObj.setDateRevised(inventory.getDateRevised());
        respObj.setRevision(inventory.getRevision());
        respObj.setTcmInventoryPk(inventory.getTcmInventoryPk());
        respObj.setShelfLifeExpirationDate(inventory.getShelfLifeExpirationDate());
        respObj.setStorageLifeExpirationDate(inventory.getStorageLifeExpirationDate());
        respObj.setShelfLifeWipExpirationDate(inventory.getShelfLifeWipExpirationDate());
        respObj.setRemainingRoomMinutes(inventory.getRemainingRoomMinutes());
        respObj.setRemainingHandlingLifeMinutes(inventory.getRemainingHandlingLifeMinutes());
        respObj.setRequalificationPerformed(inventory.getRequalificationPerformed());
        respObj.setPreReleaseNumber(inventory.getPreReleaseNumber());
        respObj.setRemainingContainerQty(inventory.getRemainingContainerQty());
        respObj.setDateOfInvManRecShi(inventory.getManufactureDate());
        respObj.setShelfLifeCalcDateType(inventory.getShelfLifeCalcDateType());
    }

    public TCMInventoryMassUpdateResponseDTO massRequalificationInventory(TCMInventoryMassUpdateRequestDTO req) throws Throwable {
        TCMInventoryMassUpdateResponseDTO response = new TCMInventoryMassUpdateResponseDTO();
        List<TcmInventoryMassUpdateRespObj> updatedInfo = new ArrayList<>();
        List<Long> inventoryPkList = req.getInverntoryPkList();
        TcmRequalificationRequestDTO originalRequestDTO = prepareRequalificationRequestData(req);
        TcmRequalificationRequestDTO copyRequestDTO =  new TcmRequalificationRequestDTO();
        for(Long inventoryPk : inventoryPkList){
            copyRequestDTO = SerializationUtils.clone(originalRequestDTO);
            copyRequestDTO.getRequalificationRecord().setTcmInventoryPk(inventoryPk);
            copyRequestDTO.getRequalificationRecord().setTcmInventoryRequalificationPk(0L);
            requalifyInventory(copyRequestDTO);
            TcmInventoryMassUpdateRespObj respObj = new TcmInventoryMassUpdateRespObj();
            TcmInventory inventory = tcmInventoryDAO.getTCMInventory(inventoryPk);
            createResponseObjectOfMassUpdateReq(respObj ,inventory);
            updatedInfo.add(respObj);
        }
        response.setUpdatedInfo(updatedInfo);
        return response;
    }

    public TCMInventoryMassUpdateResponseDTO massUpdateInventory(TCMInventoryMassUpdateRequestDTO req) throws Throwable {
        TCMInventoryMassUpdateResponseDTO response = new TCMInventoryMassUpdateResponseDTO();
//        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        List<TcmInventoryMassUpdateRespObj> updatedInfo = new ArrayList<>();
//        List<String> inventoryList = req.getInverntoryList();
        List<Long> inventoryPkList = req.getInverntoryPkList();
        TCMInventoryStatus invStatus = new TCMInventoryStatus();
        for(Long inventoryPk : inventoryPkList){
            TcmInventory inventory = tcmInventoryDAO.getTCMInventory(inventoryPk);
            List<String> buList = new ArrayList<>();
            buList.add(inventory.getBusinessUnit());
            invStatus = temperatureControlledMaterialDAO.getInventoryStatus(inventory.getInventoryStatus(), buList);
            if(!isNull(inventory)) {
                TcmInventoryMassUpdateRespObj respObj = new TcmInventoryMassUpdateRespObj();
                populateMassUpdateInventoryProperty(inventory, req, buList);
                if(!isNullorEmpty(req.getMassComments())){
                    String existingMemoText = "";
                    if(inventory.getCommentMtsn() > 0){
                        MemoRequestDTO memoReq = new MemoRequestDTO();
                        memoReq.setBusinessUnit(req.getBusinessUnit());
                        memoReq.setModuleType("TCM");
                        memoReq.setMtsn(inventory.getCommentMtsn());
                        memoReq.setrStatus("A");
                        MemoResponseDTO memoRes = memoService.getMemoText(memoReq, req.getBusinessUnit());
                        existingMemoText = (!isNull(memoRes)  && !isNull(memoRes.getMemoHtml())) ?  memoRes.getMemoHtml() : "";
                        existingMemoText = existingMemoText.concat(" <br> <br>");
                    }
                    existingMemoText = existingMemoText.concat(req.getMassComments());
                    long mtsn = memoService.saveMemo("TCM", req.getBusinessUnit(), existingMemoText, inventory.getCommentMtsn());
                    inventory.setCommentMtsn(mtsn);
                }

                if(!isNull(req.getAttachmentGroup()) && req.getAttachmentGroup() > 0 ){
                    AttachmentRequestDTO copyFromAttachmentDTO = new AttachmentRequestDTO();
                    AttachmentRequestDTO copyToAttachmentDTO = new AttachmentRequestDTO();

                    copyFromAttachmentDTO.setModuleType("TCM");
                    copyFromAttachmentDTO.setrStatus("A");
                    copyFromAttachmentDTO.setBusinessUnit(req.getBusinessUnit());
                    copyFromAttachmentDTO.setAttachmentGrp(req.getAttachmentGroup());

                    copyToAttachmentDTO.setModuleType("TCM");
                    copyToAttachmentDTO.setrStatus("A");
                    copyToAttachmentDTO.setBusinessUnit(inventory.getBusinessUnit());
                    copyToAttachmentDTO.setAttachmentGrp(inventory.getAttachmentGrp() == null ? 0 : inventory.getAttachmentGrp() );

                    AttachmentCopyRequestDTO copyAttachmentReq = new AttachmentCopyRequestDTO();
                    copyAttachmentReq.setCopyFromAttachmentDTO(copyFromAttachmentDTO);
                    copyAttachmentReq.setCopyToAttachmentDTO(copyToAttachmentDTO);
                    Long  newAttachment = attachmentService.copyAttachments(copyAttachmentReq);
                    inventory.setAttachmentGrp(newAttachment);
                }

                if (shouldUpdateReasonForAdjustment(req.getRemainingContainerQtyUpdate(), req.getNewRemainingContainerQty(), req.getMassReasonForAdjustmentOfContainerQty())) {
                    inventory.setReasonForAdjustment(getHtmlRemovedReasonForAdjustment(req.getMassReasonForAdjustmentOfContainerQty()));
                }

                if ("T".equals(req.getClearPreReleaseNumber())){
                    inventory.setPreReleaseNumber("");
                } else if (!isNullorEmpty(req.getPreReleaseNumber())) {
                    inventory.setPreReleaseNumber(req.getPreReleaseNumber());
                }

                inventory.setRevisedBy(userInfo.getLoginId());
                inventory.setDateRevised(dateUtils.getCurrentUTCDate());
                inventory.setRevision(inventory.getRevision() + 1);
                tcmInventoryDAO.saveOrUpdateInventory(inventory, false);
                createResponseObjectOfMassUpdateReq(respObj, inventory);
                updatedInfo.add(respObj);
                if(!isNull(invStatus) && "OUT".equals(invStatus.getStatus())){
                    TcmTransaction transactionOutRecord = new TcmTransaction();
                    transactionOutRecord = temperatureControlledMaterialDAO.getTcmTransactionRecordByTransactionSn(
                            ((inventory!= null && inventory.getTransactionSn() != null) ?inventory.getTransactionSn() : 0L), buList);
                    if(transactionOutRecord != null && transactionOutRecord.getTransactionSn() > 0 ) {
                        tcmUpdateTransactionRecordForOutStatus(transactionOutRecord, inventory);
                    } else {
                        logger.log( Level.DEBUG,"Cannot Update TransactionOut Record Because Transaction Sn of Inventory Item Number" + inventory.getInventoryItemNumber() + " is less than 1" );
                    }
                } else {
                    tcmCreateTransactionRecord(inventory,null);
                }
            }
        }
        response.setUpdatedInfo(updatedInfo);
        return response;
    }

    private boolean shouldUpdateReasonForAdjustment (BigDecimal updatedRemainingContainerQty, BigDecimal newContainerQty, String reason) {
        return (!isNull(updatedRemainingContainerQty) || !isNull(newContainerQty)) && !isNullorEmpty(reason);
    }
    
    private String getHtmlRemovedReasonForAdjustment(String comment) {
        String htmlRemovedStringString = comment.replaceAll("<br>", " ").replaceAll("<[^>]+>", "");
        String truncatedString = htmlRemovedStringString.substring(0, min(200, htmlRemovedStringString.length()));
        return truncatedString;
    }

    public ViewAllocationQueryResponseDTO massUpdateViewAllocationList(TCMViewAllocationMassUpdateRequestDTO req) throws Throwable {
        ViewAllocationQueryResponseDTO response = new ViewAllocationQueryResponseDTO();
        List<String> buList = new ArrayList<>();
        buList.add(req.getBusinessUnit());
        List<Long> materialAllocationPkList = req.getImMaterialAllocationPkList();
        List<ViewAllocationDTO>updatedInfo = new ArrayList<>();

        for(Long materialAllocationPk : materialAllocationPkList) {
            ViewAllocationDTO respObj = new ViewAllocationDTO();
            ImMaterialAllocation imMaterialAllocation = tcmInventoryDAO.getMaterialAllocationByPk(materialAllocationPk);

            if(!isNull(imMaterialAllocation)) {
                boolean isUpdated = populateImMateAllocOfMassUpdateByNewValue(imMaterialAllocation, req);
                if(!isNullorEmpty(req.getMassComments())){
                    String existingMemoText = "";
                    if(!isNull(imMaterialAllocation.getCommentMtsn()) && imMaterialAllocation.getCommentMtsn() > 0){
                        MemoRequestDTO memoReq = new MemoRequestDTO();
                        memoReq.setBusinessUnit(req.getBusinessUnit());
                        memoReq.setModuleType("TCM");
                        memoReq.setMtsn(imMaterialAllocation.getCommentMtsn());
                        memoReq.setrStatus("A");
                        MemoResponseDTO memoRes = memoService.getMemoText(memoReq, req.getBusinessUnit());
                        existingMemoText = (!isNull(memoRes)  && !isNull(memoRes.getMemoHtml())) ?  memoRes.getMemoHtml() : "";
                        existingMemoText = existingMemoText.concat(" <br> <br>");
                    }
                    existingMemoText = existingMemoText.concat(req.getMassComments());
                    imMaterialAllocation.setCommentMtsn(memoService.saveMemo("TCM", req.getBusinessUnit(), existingMemoText, imMaterialAllocation.getCommentMtsn()));
                }

                if(!isNull(req.getAttachmentGroup()) && req.getAttachmentGroup() > 0 ){
                    AttachmentRequestDTO copyFromAttachmentDTO = new AttachmentRequestDTO();
                    AttachmentRequestDTO copyToAttachmentDTO = new AttachmentRequestDTO();

                    copyFromAttachmentDTO.setModuleType("TCM");
                    copyFromAttachmentDTO.setrStatus("A");
                    copyFromAttachmentDTO.setBusinessUnit(req.getBusinessUnit());
                    copyFromAttachmentDTO.setAttachmentGrp(req.getAttachmentGroup());

                    copyToAttachmentDTO.setModuleType("TCM");
                    copyToAttachmentDTO.setrStatus("A");
                    copyToAttachmentDTO.setBusinessUnit(imMaterialAllocation.getBusinessUnit());
                    copyToAttachmentDTO.setAttachmentGrp(imMaterialAllocation.getAttachmentGrp() == null ? 0 : imMaterialAllocation.getAttachmentGrp() );

                    AttachmentCopyRequestDTO copyAttachmentReq = new AttachmentCopyRequestDTO();
                    copyAttachmentReq.setCopyFromAttachmentDTO(copyFromAttachmentDTO);
                    copyAttachmentReq.setCopyToAttachmentDTO(copyToAttachmentDTO);
                    Long  newAttachment = attachmentService.copyAttachments(copyAttachmentReq);
                    imMaterialAllocation.setAttachmentGrp(newAttachment);
                }
                populateResponseObjectOfMassUpdateByImMat(respObj, imMaterialAllocation);
                if(isUpdated) {
                    tcmInventoryDAO.saveOrUpdateMaterialAllocation(imMaterialAllocation, false);
                }

                if(!isNull(imMaterialAllocation.getSnLowerLevelPk())){
                    SnLowerLevel snLowerLevel = itemDAO.getSnLowerLevelByPk(imMaterialAllocation.getSnLowerLevelPk());
                    if(!isNull(snLowerLevel) && !isNull(snLowerLevel.getSnLowerLevelExt())) {
                        isUpdated = false;
                        if(!isNull(req.getNewShelfLifeExpirationDate())) {
                            snLowerLevel.getSnLowerLevelExt().setShelfLifeExpiration(req.getNewShelfLifeExpirationDate());
                            isUpdated = true;
                        }
                        if( !isNull(req.getNewShelfLifeWipExpirationDate())) {
                            snLowerLevel.getSnLowerLevelExt().setShelfLifeWipExpiration(req.getNewShelfLifeWipExpirationDate());
                            isUpdated = true;
                        }
                        if(isUpdated){
                            snLowerLevel.setWhoModified(userInfo.getLoginId());
                            snLowerLevel.setDateModified(dateUtils.getCurrentUTCDate());
                            traceableConfigurationListDAO.saveOrUpdateSnLowerLevel(snLowerLevel);
                        }
                    }
                }

                if(!isNull(imMaterialAllocation.getTransactionSn())){
                    TcmTransaction transactionRecord = temperatureControlledMaterialDAO.getTcmTransactionRecordByTransactionSn(imMaterialAllocation.getTransactionSn(), buList);
                    if(!isNull(transactionRecord)){
                        isUpdated = populateTcmTransOfMassUpdateByNewValue(transactionRecord, req);
                        if(isUpdated) {
                            temperatureControlledMaterialDAO.saveOrUpdateTcmTransactionRecord(transactionRecord, false);
                        }
                        populateResponseObjectOfMassUpdateByTrans(respObj, transactionRecord);
                    }
                }

                updatedInfo.add(respObj);

            }
        }

        response.setViewAllocationList(updatedInfo);
        return response;
    }

    public void populateResponseObjectOfMassUpdateByTrans(ViewAllocationDTO respObj, TcmTransaction transactionRecord) {
        respObj.setRemainingRoomMinutes(transactionRecord.getRemainingRoomMinutes());
        respObj.setRoomTemperatureExpirationDate(transactionRecord.getRoomTemperatureExpirationDate());
    }

    public boolean populateTcmTransOfMassUpdateByNewValue(TcmTransaction transactionRecord, TCMViewAllocationMassUpdateRequestDTO req) {
        boolean isUpdated = false;
        if(!isNull(req.getNewRemainingRoomMinutes())) {
            transactionRecord.setRemainingRoomMinutes(req.getNewRemainingRoomMinutes());
            isUpdated = true;
        }
        if(!isNull(req.getNewRoomTempExpirationDate())) {
            transactionRecord.setRoomTemperatureExpirationDate(req.getNewRoomTempExpirationDate());
            isUpdated = true;
        }
        if(!isNull(req.getNewShelfLifeExpirationDate())) {
            transactionRecord.setShelfLifeExpirationDate(req.getNewShelfLifeExpirationDate());
            isUpdated = true;
        }
        if( !isNull(req.getNewShelfLifeWipExpirationDate())) {
            transactionRecord.setShelfLifeWipExpirationDate(req.getNewShelfLifeWipExpirationDate());
            isUpdated = true;
        }
        if(!isNull(req.getNewRemainingHandlingLifeMinutes())) {
            transactionRecord.setRemainingHandlingLifeMinutes(req.getNewRemainingHandlingLifeMinutes());
            isUpdated = true;
        }
        if(!isNull(req.getNewHandlingLifeExpirationDate())) {
            transactionRecord.setHandlingLifeExpirationDate(req.getNewHandlingLifeExpirationDate());
            isUpdated = true;
        }
        if(isUpdated) {
            transactionRecord.setRevisedBy(userInfo.getLoginId());
            transactionRecord.setDateRevised(dateUtils.getCurrentUTCDate());
        }
        return isUpdated;
    }

    public void populateResponseObjectOfMassUpdateByImMat(ViewAllocationDTO respObj, ImMaterialAllocation imMaterialAllocation){
        respObj.setImMaterialAllocationPk(imMaterialAllocation.getImMaterialAllocationPk());
        respObj.setCoolerExpirationDate(imMaterialAllocation.getCoolerExpirationDate());
        respObj.setRemainingCoolerMinutes(imMaterialAllocation.getRemainingCoolerMinutes());
        respObj.setMatHandlingExpLifeDate(imMaterialAllocation.getMatHandlingExpLifeDate());
        respObj.setShelfLifeExpirationDate(imMaterialAllocation.getShelfLifeExpirationDate());
        respObj.setShelfLifeWipExpirationDate(imMaterialAllocation.getShelfLifeWipExpirationDate());
        respObj.setAttachmentGrp(imMaterialAllocation.getAttachmentGrp());
        respObj.setCommentMtsn(imMaterialAllocation.getCommentMtsn());
        respObj.setHandlingLifeExpirationDate(imMaterialAllocation.getHandlingLifeExpirationDate());
        respObj.setRemainingHandlingLifeMinutes(imMaterialAllocation.getRemainingHandlingLifeMinutes());
    }

    public boolean populateImMateAllocOfMassUpdateByNewValue(ImMaterialAllocation imMaterialAllocation, TCMViewAllocationMassUpdateRequestDTO req){
        boolean isUpdated = false;
        if(!isNull(req.getNewCoolerExpirationDate())) {
            imMaterialAllocation.setCoolerExpirationDate(req.getNewCoolerExpirationDate());
            isUpdated = true;
        }

        if(!isNull(req.getNewRemainingCoolerMinutes())) {
            imMaterialAllocation.setRemainingCoolerMinutes((req.getNewRemainingCoolerMinutes()));
            isUpdated = true;
        }
        if(!isNull(req.getNewMatHandLifeExpirationDate())){
            imMaterialAllocation.setMatHandlingExpLifeDate(req.getNewMatHandLifeExpirationDate());
            isUpdated = true;
        }

        if(!isNull(req.getNewShelfLifeExpirationDate())) {
            imMaterialAllocation.setShelfLifeExpirationDate(req.getNewShelfLifeExpirationDate());
            isUpdated = true;
        }

        if( !isNull(req.getNewShelfLifeWipExpirationDate())) {
            imMaterialAllocation.setShelfLifeWipExpirationDate(req.getNewShelfLifeWipExpirationDate());
            isUpdated = true;
        }

        if(!isNull(req.getNewRemainingHandlingLifeMinutes())) {
            imMaterialAllocation.setRemainingHandlingLifeMinutes(req.getNewRemainingHandlingLifeMinutes());
            isUpdated = true;
        }

        if(!isNull(req.getNewHandlingLifeExpirationDate())) {
            imMaterialAllocation.setHandlingLifeExpirationDate(req.getNewHandlingLifeExpirationDate());
            isUpdated = true;
        }

        if(isUpdated) {
            imMaterialAllocation.setWhoModified(userInfo.getLoginId());
            imMaterialAllocation.setDateModified(dateUtils.getCurrentUTCDate());
        }
        return isUpdated;
    }

    public GetPnByTcmInventoryResponseDTO getPartNumListByInventoryNum(TcmInventoryBaseReqDTO request){
        GetPnByTcmInventoryResponseDTO response = new GetPnByTcmInventoryResponseDTO();
        List<String> pnList = tcmInventoryDAO.getAllPartNumberForInverntoryNumber(request.getBusinessUnit(), request.getInventory());
        response.setPnList(pnList);
        return response;
    }

    public ReportResponseDTO generateMaterialLabel(MaterialInfoRequestDTO request) throws JRException, IOException, Exception {
        ReportResponseDTO response = new ReportResponseDTO();
        String webAppContextPath = context.getRealPath("");
        GBusinessUnit bu = businessUnitDao.getGBusinessUnit(request.getBusinessUnit());
        String compiledReportFilePath = "";
        String compiledReportFilePathForOutTransaction = "";
        if(bu.getUseCode39Extended().equals("F")){
            compiledReportFilePath = webAppContextPath + "WEB-INF" + File.separator + "reports" + File.separator + "materialLabelReport" + File.separator + "MaterialLabelReport.jasper";
            compiledReportFilePathForOutTransaction = webAppContextPath + "WEB-INF" + File.separator + "reports" + File.separator + "materialLabelReport" + File.separator + "BondingMaterialLabelReport.jasper";
        }
        else{
            compiledReportFilePath = webAppContextPath + "WEB-INF" + File.separator + "reports" + File.separator + "materialLabelReport" + File.separator + "MaterialLabelReportWithExtended.jasper";
            compiledReportFilePathForOutTransaction = webAppContextPath + "WEB-INF" + File.separator + "reports" + File.separator + "materialLabelReport" + File.separator + "BondingMaterialLabelReportWithExtended.jasper";
        }

        if(request.getTransactionId() != null){
            response = this.generateMaterialSingleLabel(compiledReportFilePath, request);
        }else {
            response = this.generateMaterialMultipleLabel(compiledReportFilePath, compiledReportFilePathForOutTransaction, request);
        }

        return response;
    }

    public ReportResponseDTO generateMaterialSingleLabel(String compiledReportFilePath, MaterialInfoRequestDTO request) throws IOException, JRException, IllegalArgumentException, IllegalAccessException, SQLException {
        Pair<String, JasperPrint> resultPair = fillMaterialLabel(compiledReportFilePath, request.getTransactionId(), request);
        ReportResponseDTO response = new ReportResponseDTO();
        String split[] = resultPair.getKey().split("/");
        String fileName = reportService.removeSpecialCharacters(split[0] + "_" + split[1]);
        reportService.exportToPdf(resultPair.getValue(), response,  fileName + ".pdf");
        return response;
    }

    public MaterialExpirSupOverrideResponseListDTO getMaterialExpirSupOverrideList(MaterialExpirSupOverrideRequestDTO request) throws SQLException {
        MaterialExpirSupOverrideResponseListDTO response = new MaterialExpirSupOverrideResponseListDTO();
        List<Long> materialAllocationPkList = new ArrayList<>();
        if (!isNull(request.getModLinkFrom()) && !"SFE_MAT_ALLOC".equals(request.getModLinkFrom())) {
            materialAllocationPkList.addAll(request.getMatAllocSnsnList());
        }
        else {
            List<ImMaterialAllocation> materialAllocations = tcmInventoryDAO.getMaterialAllocationByElementId(request.getMatAllocSnsn(), request.getBusinessUnit());
            materialAllocationPkList.addAll(materialAllocations.stream().map(item -> item.getImMaterialAllocationPk()).collect(Collectors.toList()));
        }

        if(materialAllocationPkList != null && materialAllocationPkList.size() > 0){
            response.setMaterialExpirSupOverrideList(tcmInventoryDAO.getMaterialExpirSupOverrideList(materialAllocationPkList, request.getModLinkFrom(), request.getBusinessUnit()));
        }
        if(response.getMaterialExpirSupOverrideList() != null){
            for(MaterialExpirSupOverride record : response.getMaterialExpirSupOverrideList()){
                MemoRequestDTO memoDto = new MemoRequestDTO("G", "A", record.getOverrideMtsn());
                memoDto.setBusinessUnit(record.getBusinessUnit());
                String comment = memoService.getMemoText(memoDto, record.getBusinessUnit()).getText();
                record.setComments(comment);
            }
        }
        return response;
    }

    public Pair<String, JasperPrint> fillMaterialLabel(String compiledReportFilePath, String transactionId,
                                                   MaterialInfoRequestDTO request) throws JRException {
        List<MaterialLabel> labelContents = new ArrayList<>();

        MaterialLabel label = new MaterialLabel();
        List<String> businessUniList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        MaterialInfoResponseDTO  materialLabelInfo = this.getMaterialInfo(transactionId, "A".equals(request.getrStatus()),
                request.getBusinessUnit(), request.getTransactionType(), businessUniList);
        label.setLotCode(materialLabelInfo.getLotCode());

        if(isNullorEmpty(materialLabelInfo.getSupplier())) {
            label.setManufacturer(request.getBusinessUnit());
        }
        else {
            if(isNullorEmpty(materialLabelInfo.getSiteCode()) ||
                    materialLabelInfo.getSiteCode().equals(userInfo.getDefaultSiteCode())){
                label.setManufacturer(materialLabelInfo.getSupplier());
            }
            else {
                label.setManufacturer(materialLabelInfo.getSupplier() + "-" + materialLabelInfo.getSiteCode());
            }
        }
        label.setWorkOrder(isNullorEmpty(materialLabelInfo.getWorkOrder()) ? "-" :
                materialLabelInfo.getWorkOrder());
        label.setPartNumber(isNullorEmpty(materialLabelInfo.getPartNumber()) ? "-" : materialLabelInfo.getPartNumber());
        label.setInventoryItemNumber(materialLabelInfo.getLotCode() + "/" + materialLabelInfo.getContainerCode());

        DateFormat df = new SimpleDateFormat("MM/dd/yyyy");
        label.setExpirationDate(isNull((materialLabelInfo.getExpiresAt())) ? "-" : df.format(materialLabelInfo.getExpiresAt()));
        label.setShelfLifeExpirationDate(label.getExpirationDate());
        label.setStorageLifeExpirationDate(isNull((materialLabelInfo.getStorageLifeExpirationDate())) ? "-" :
                df.format(materialLabelInfo.getStorageLifeExpirationDate()));
        label.setRemainingHandlingLifeMinutes(isNull(materialLabelInfo.getRemainingHandlingLifeMinutes()) ? "-" :
                materialLabelInfo.getRemainingHandlingLifeMinutes() + " minutes.");
        label.setRemainingContainerQty(isNull(materialLabelInfo.getRemainingContainerQty()) ? "-" :
                materialLabelInfo.getRemainingContainerQty().toString());
        label.setHandlingLifeMinutes(isNull(materialLabelInfo.getHandlingLifeMinutes()) ? "-" :
                materialLabelInfo.getHandlingLifeMinutes().toString());
        label.setInventoryStatus((isNull(materialLabelInfo.getInventoryStatus()) ? "-" :
                materialLabelInfo.getInventoryStatus()) + "/" +
                (isNull(materialLabelInfo.getInvStatDesc()) ? "-" : materialLabelInfo.getInvStatDesc()));
        label.setAllocationStatus((isNull(materialLabelInfo.getAllocationStatus()) ? "-" :
                materialLabelInfo.getAllocationStatus()) + "/" +
                (isNull(materialLabelInfo.getAllocStatDesc()) ? "-" : materialLabelInfo.getAllocStatDesc()));

        df = new SimpleDateFormat("MM/dd/yyyy hh:mm a");
        if (materialLabelInfo.getInAt() != null) {
            String dateOfInventory = df.format(getTimeZoneConvertedDate(materialLabelInfo.getInAt()));
            label.setDateOfInventory(dateOfInventory);
        }
        else {
            label.setDateOfInventory("-");
        }
        label.setContainer(isNullorEmpty(materialLabelInfo.getContainerCode()) ? "-" : materialLabelInfo.getContainerCode());
        label.setDescription(isNullorEmpty(materialLabelInfo.getDescription()) ? "-" : materialLabelInfo.getDescription());
        Date printDate = dateUtils.getCurrentUTCDate();
        label.setDate(df.format(getTimeZoneConvertedDate(printDate)));
        String remainingRoomMinutes = "-";
        if (!isNull(materialLabelInfo.getRemainingRoomMinutes())){
            remainingRoomMinutes = materialLabelInfo.getRemainingRoomMinutes() + " minutes.";
        }
        label.setRemainingRoomMinutes(remainingRoomMinutes);
        String qrCodeString = "";
        qrCodeString += "PN:" + label.getPartNumber() + "; ";
        qrCodeString += "RR:" + label.getLotCode() + "; ";
        qrCodeString += "SN:" + label.getContainer() + "; ";
        qrCodeString += "INV:" + label.getInventoryItemNumber() + "; ";
        qrCodeString += "EXPIR:" + label.getExpirationDate() + "; ";
        qrCodeString += "R/T S/L:" + label.getRemainingRoomMinutes() + " Min";
        label.setQrCode(qrCodeString);

        String poNumber = "-";
        if (!isNullorEmpty(materialLabelInfo.getPoNumber())) {
            poNumber = materialLabelInfo.getPoNumber() + "/" + materialLabelInfo.getPoLineNumber();
        }
        label.setPoNumber(poNumber);

        label.setReceiverNumber(isNullorEmpty(materialLabelInfo.getReceiverNumber()) ? "-" : materialLabelInfo.getReceiverNumber());

        df = new SimpleDateFormat("MM/dd/yyyy");
        String dateOfManufacture = "-";
        if(materialLabelInfo.getDateOfManufacture() != null) {
            dateOfManufacture = df.format(materialLabelInfo.getDateOfManufacture());
        }
        label.setDateOfManufacture(dateOfManufacture);

        String dateOfReceipt = "-";
        if(materialLabelInfo.getDateOfReceipt() != null) {
            dateOfReceipt = df.format(materialLabelInfo.getDateOfReceipt());
        }
        label.setDateOfReceipt(dateOfReceipt);

        String accumulatedTime = "-";
        if (!isNull(materialLabelInfo.getRoomLifeMinutes()) && !isNull(materialLabelInfo.getRemainingRoomMinutes())) {
            BigDecimal accumulatedTimeInBigDecimal = (materialLabelInfo.getRoomLifeMinutes().subtract(materialLabelInfo.getRemainingRoomMinutes()));
            accumulatedTime = accumulatedTimeInBigDecimal.toString() + " minutes(" +
                    (accumulatedTimeInBigDecimal.divide(BigDecimal.valueOf(60),1, BigDecimal.ROUND_HALF_EVEN)) + " hours)";
        }
        label.setAccumulatedTime(accumulatedTime);

        label.setRoomLifeMinutes(isNull(materialLabelInfo.getRoomLifeMinutes()) ? "-" : materialLabelInfo.getRoomLifeMinutes().toString());
        label.setMaterialHandlingMinutes(isNull(materialLabelInfo.getMaterialHandlingMinutes()) ? "-" : materialLabelInfo.getMaterialHandlingMinutes().toString());

        String stockRoomLocation = isNullorEmpty(materialLabelInfo.getToolNum()) ? "-" : materialLabelInfo.getToolNum();
        stockRoomLocation = stockRoomLocation + "/";
        if (isNullorEmpty(materialLabelInfo.getStockRoomLocation())) {
            stockRoomLocation = stockRoomLocation + "-";
        } else {
            stockRoomLocation = stockRoomLocation + materialLabelInfo.getStockRoomLocation();
        }
        label.setStockRoomLocation(stockRoomLocation);
        label.setTransactionSN(isNull(materialLabelInfo.getTransactionSN()) ? "-" : materialLabelInfo.getTransactionSN().toString());

        String comment = getMemoHtmlForTCM(materialLabelInfo.getCommentMtsn(), request.getBusinessUnit());
        label.setComments(isNullorEmpty(comment) ? "-" : comment);

        String dateReceiverCompleted = "-";
        df = new SimpleDateFormat("MM/dd/yyyy hh:mm a");
        if(materialLabelInfo.getDateReceiverCompleted() != null){
            dateReceiverCompleted = df.format(getTimeZoneConvertedDate(materialLabelInfo.getDateReceiverCompleted()));
        }
        label.setDateReceiverCompleted(dateReceiverCompleted);

        if(!isNull(materialLabelInfo.getRequalificationLimit()))
        {
            label.setRequalificationLimit(String.valueOf(materialLabelInfo.getRequalificationLimit().longValue()));
        }else{
            label.setRequalificationLimit("");
        }
        if(!isNull(materialLabelInfo.getRequalificationPerformed())){
            label.setRequalificationPerformed(String.valueOf(materialLabelInfo.getRequalificationPerformed().longValue()));
        }else{
            label.setRequalificationPerformed("0");
        }

        label.setShelfLifeCalcDateTypeDisplayValue(materialLabelInfo.getShelfLifeCalcDateTypeDisplayValue());
        labelContents.add(label);
        JRBeanCollectionDataSource materialLabelDataSource = new JRBeanCollectionDataSource(labelContents);
        Map parameters = new HashMap();
        parameters.put("labelData", materialLabelDataSource);
        long start = System.currentTimeMillis();
        JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters, materialLabelDataSource);
        System.out.println("Report filling time : " + (System.currentTimeMillis() - start));

        return new Pair<>(label.getInventoryItemNumber(), jasperPrint);
    }

    public ReportResponseDTO generateMaterialMultipleLabel(String compiledReportFilePath,
                                                           String compiledReportFilePathForOutTransaction,
                                                           MaterialInfoRequestDTO request)
            throws IOException, JRException, IllegalArgumentException, IllegalAccessException, SQLException {
        ReportResponseDTO response = new ReportResponseDTO();
        List<JasperPrint> reportList = new ArrayList();
        List<Pair<String, JasperPrint>> jasperList = new ArrayList<>();
        List<String> transactionIdList = request.getTransactionIdList();
        long start = System.currentTimeMillis();
        Pair<String, JasperPrint> resultPair;

        if (request.getTransactionIdList() != null && !request.getTransactionIdList().isEmpty()) {
            for(String transactionId : transactionIdList) {
                resultPair = fillMaterialLabel(compiledReportFilePath, transactionId, request);
                jasperList.add(resultPair);
            }
        }

        if (request.getTransactionOutSnList() != null && !request.getTransactionOutSnList().isEmpty()) {
            TcmBondingMaterialLabelInformationRequestDTO bondingMaterialLabelDTO = new TcmBondingMaterialLabelInformationRequestDTO();
            bondingMaterialLabelDTO.setBusinessUnit(request.getBusinessUnit());
            for (String transactionSerial : request.getTransactionOutSnList()) {
                bondingMaterialLabelDTO.setTransactionSn(transactionSerial);
                resultPair = temperatureControlledMaterialService.fillBondingMaterialLabel(compiledReportFilePathForOutTransaction, bondingMaterialLabelDTO);
                jasperList.add(resultPair);

            }
        }

        jasperList.sort(new Comparator<Pair<String, JasperPrint>>() {
            @Override
            public int compare(Pair<String, JasperPrint> pair1, Pair<String, JasperPrint> pair2) {
                return pair1.getKey().compareTo(pair2.getKey()) <= 0 ? -1 : 1;
            }
        });

        for (Pair<String, JasperPrint> jasperInventoryPair : jasperList) {
            reportList.add(jasperInventoryPair.getValue());
        }

        System.out.println("Report filling time : " + (System.currentTimeMillis() - start));
        String fileName = "Transactions";
        reportService.exportToPdf(reportList, response,  fileName + ".pdf");
        return response;
    }

    public TCMInventoryListDTO getTcmInventoryList(TCMInventoryFindFormQueryRequestDTO req) {
        TCMInventoryListDTO tcmInventoryListDTO = new TCMInventoryListDTO();
        List<String> relatedBusinessUnits = businessUnitService.getRelatedBusinessUnits(userInfo.getBusinessUnit());
        String rStatus = !isNull(req.getDisableRStatusFilter()) && req.getDisableRStatusFilter() ? null: "A";
        TcmInventory inventory = tcmInventoryDAO.getTCMInventoryRecord(relatedBusinessUnits, req.getPartNumber(), req.getInventoryItemNumber(), rStatus);

        if(!isNull(inventory)){
            List<TcmInventory> inventoryList = new ArrayList<>();
            TCMInventoryStatus tCMInventoryStatus = temperatureControlledMaterialDAO.getInventoryStatus(inventory.getInventoryStatus(), relatedBusinessUnits);
            if (!isNull(tCMInventoryStatus)) {
                inventory.setInventoryStatusInactive(tCMInventoryStatus.getInActive());
                inventory.setInventoryStatusType(tCMInventoryStatus.getStatus());
            }
            inventoryList.add(inventory);
            tcmInventoryListDTO.setInventoryList(inventoryList);

            // get latest transaction for this inventory to get HandlingLifeExpirationDate
            TcmTransaction latestTransaction = temperatureControlledMaterialDAO.getTcmTransactionRecordByTransactionSn(inventory.getTransactionSn(), relatedBusinessUnits);
            if(!isNull(latestTransaction)){
                tcmInventoryListDTO.setHandlingLifeExpirationDate(latestTransaction.getHandlingLifeExpirationDate());
            }
        }

        return tcmInventoryListDTO;
    }

    public ValidateInventoryForSingleUseItemNumberResponseDTO validateMatAllocForSingleUseItemNumber(ValidateInventoryForSingleUseItemNumberRequestDTO request) {
        ValidateInventoryForSingleUseItemNumberResponseDTO response = new ValidateInventoryForSingleUseItemNumberResponseDTO();
        List<String> businessUnitList = businessUnitDAO.getBusinessUnitList(request.getBusinessUnit());

        GItemMasterExt itemMasterExt = itemDAO.getItemMasterExt(request.getPartNumber(), businessUnitList);
        List<DuplicateInventoryForSingleUseItemNumberResultDTO> duplicateInventoryForMatAllocList = new ArrayList<>();
        if(!isNull(itemMasterExt) && "T".equals(itemMasterExt.getTreatInventoryAsSingleItem())) {
            duplicateInventoryForMatAllocList = tcmInventoryDAO.getDuplicateInventoryForMatAllocWarning(businessUnitList, request.getInventoryItemNumber(), request.getPartNumber());
        }
        response.setDuplicateInventoryForSingleUseItemNumberList(duplicateInventoryForMatAllocList);

        return response;
    }

    public TcmInventoryListResponseDTO getTcmInventoryListMassCompletion(TcmInventoryListMassCompeletionRequestDTO request) {
        TcmInventoryListResponseDTO response = new TcmInventoryListResponseDTO();
        List<TcmInventory> inventoryList = new ArrayList<>();
        if (request.getInventoryWorkOrderDataDTOList() != null && request.getInventoryWorkOrderDataDTOList().size() > 0) {
            for (TcmInventoryWorkOrderDataDTO inventoryWorkOrderDataDTO : request.getInventoryWorkOrderDataDTOList()) {
                List<String> buList = new ArrayList<>();
                buList.add(inventoryWorkOrderDataDTO.getBusinessUnit());
                TcmInventory inventory = null;
                if (!isNullorEmpty(inventoryWorkOrderDataDTO.getWorkOrder()) && !"N/A".equals(inventoryWorkOrderDataDTO.getWorkOrder())) {
                    GWorkOrders workOrders = workOrderDAO.getGWorkOrder(inventoryWorkOrderDataDTO.getWorkOrder(), inventoryWorkOrderDataDTO.getBusinessUnit());
                    inventory = tcmInventoryDAO.getTCMInventoryRecord(buList, workOrders.getPartNumber(),
                            inventoryWorkOrderDataDTO.getInventoryItemNumber(), null);
                }
                if (isNull(inventory) && !isNullorEmpty(inventoryWorkOrderDataDTO.getInventoryItemNumber())) {
                    inventory = tcmInventoryDAO.getTCMInventory(buList, inventoryWorkOrderDataDTO.getInventoryItemNumber());
                }
                if (inventory != null) {
                    inventoryList.add(inventory);
                }
            }
        }

        response.setInventoryList(inventoryList);
        return response;
    }

    public BaseDTO validateStockRoomLocation(StockRoomValidationRequestDTO request) {
        BaseDTO response = new BaseDTO();
        ImSetup imSetup = getImSetup(request);
        ValidationType validation = ValidationType.fromString( imSetup.getStockRoomLocationValidate() == null ?
                "O" : imSetup.getStockRoomLocationValidate());
        if(validation == ValidationType.Off || ( validation == ValidationType.NullAllow && isNullorEmpty(request.getToolNum()))) {
            return response;
        }
        GtMaster gtMaster = gtMasterDAO.getGtMaster(request.getBusinessUnit(), request.getToolNum());
        List<String> businessUnitList = businessUnitDAO.getBusinessUnitList(request.getBusinessUnit());
        GtLocation gtLocation = null;
        if(gtMaster != null) {
            gtLocation = gtLocationDAO.getStockRoomLocation(request.getStockRoomLocation(), gtMaster.getGtype(),
                    gtMaster.getStockRoom(), "A", businessUnitList);
        }
        if((validation == ValidationType.Validation || validation == ValidationType.NullAllow) && gtLocation == null ) {
            response.setMessage("PLEASE_ENTER_A_VALID_STOCK_ROOM_LOCATION");
            return response;
        }
        if (validation == ValidationType.Lookup && gtLocation == null ) {
            response.setMessage("STOCK_ROOM_LOCATION_LOOKUP_WARN");
            return response;
        }

        if (gtMaster != null  && "T".equals(gtMaster.getUseAssetStockLocRel())) {
            List<GtAssetToStockRoomDTO> gtAssetToStockRoomRelList = gtAssetToStockRoomRelDAO.getGtAssetToStockRoomRelationList(
                    request.getToolNum(), null, null, businessUnitList);
            boolean relationExist = gtAssetToStockRoomRelList.stream()
                    .anyMatch(item -> item.getLocation().equals(request.getStockRoomLocation()));
            if(!relationExist) {
                response.setMessage("LOCATION_RELATION_INVALID");
            }
        }
        return response;
    }

    private Date getTimeZoneConvertedDate(Date utcDate) {
        Date timeZoneConvertedDate = utcDate;
        if (!isNull(userInfo)) {
            UserTimeZoneInfo timeZoneInfo = userInfo.getTimeZoneInfo();
            if (timeZoneInfo != null && timeZoneInfo.getTimeZone() != null) {
                timeZoneConvertedDate = dateUtils.convertTimeZone(timeZoneConvertedDate, "UTC", timeZoneInfo.getTimeZone());
            }
        }
        return timeZoneConvertedDate;
    }
    public TcmTransaction processTransactionOutForMaterialAllocations(TcmInventory inventory,ImMaterialAllocation materialAllocation, Date curDate, boolean insertedLower, Long oldSnTransactionSn) {
        TcmTransaction transactionRecord = new TcmTransaction();
        //check if already out, no need to make multiple out records
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(userInfo.getBusinessUnit());
        //Finding Transaction out by work order
        transactionRecord = temperatureControlledMaterialDAO.getHighestSnTcmTransactionRecord(inventory.getInventoryItemNumber(), materialAllocation.getWorkOrder(), inventory.getPartNumber(), businessUnitList, null, oldSnTransactionSn);
        //return transaction record if no update is needed ie update is for another row and bom is updating
        if(!isNull(transactionRecord) && oldSnTransactionSn != null && oldSnTransactionSn != 0 && !insertedLower) {
            // need make copy of old record with new allocation
            ZNextId zNextIdTransactionSn = temperatureControlledMaterialDAO.getNext("TCM_TRANSACTION", inventory.getBusinessUnit(), "TRANSACTION_SN");
            transactionRecord.setTransactionSn(zNextIdTransactionSn.getNextId());
            transactionRecord.setTcmTransactionPk(0);
            return transactionRecord;
        }

        //Finding original transaction out record to copy propertys to WO
        TcmTransaction transactionRecordInv = temperatureControlledMaterialDAO.getHighestSnTcmTransactionRecord(inventory.getInventoryItemNumber(), null, inventory.getPartNumber(), businessUnitList, null, null);

        transactionRecord = new TcmTransaction();
        ZNextId zNextIdTransactionSn = temperatureControlledMaterialDAO.getNext("TCM_TRANSACTION", inventory.getBusinessUnit(), "TRANSACTION_SN");
        transactionRecord.setTransactionSn(zNextIdTransactionSn.getNextId());

        if(oldSnTransactionSn == null || oldSnTransactionSn == 0) {
            BeanUtils.copyProperties(inventory, transactionRecord, "transactionSn");
        }

        if(transactionRecordInv != null && !isNull(transactionRecordInv) && "OUT".equals(transactionRecordInv.getStatusType())) {
            BeanUtils.copyProperties(transactionRecordInv, transactionRecord, "transactionSn", "tcmTransactionPk");
        } else {
            Calendar roomTemperatureExpirationDate = Calendar.getInstance();
            roomTemperatureExpirationDate.setTime(curDate);
            if (inventory.getRemainingRoomMinutes() != null) {
                roomTemperatureExpirationDate.add(Calendar.MINUTE, inventory.getRemainingRoomMinutes().intValue());
                transactionRecord.setRemainingRoomMinutes(inventory.getRemainingRoomMinutes());
            } else {
                transactionRecord.setRemainingRoomMinutes(0L);
            }

            Calendar handlingLifeExpirationDate = Calendar.getInstance();
            handlingLifeExpirationDate.setTime(curDate);

            if(inventory.getRemainingHandlingLifeMinutes() != null) {
                handlingLifeExpirationDate.add(Calendar.MINUTE, inventory.getRemainingHandlingLifeMinutes().intValue());
                transactionRecord.setRemainingHandlingLifeMinutes(inventory.getRemainingHandlingLifeMinutes());
            } else {
                transactionRecord.setRemainingHandlingLifeMinutes((0L));
            }

            transactionRecord.setHandlingLifeMinutes(inventory.getHandlingLifeMinutes());
            transactionRecord.setRoomTemperatureExpirationDate(roomTemperatureExpirationDate.getTime());
            transactionRecord.setHandlingLifeExpirationDate(handlingLifeExpirationDate.getTime());
            transactionRecord.setStatusType("OUT");
            transactionRecord.setAllocationStatus(materialAllocation.getAllocationStatus());
            transactionRecord.setOutDate(curDate);
            transactionRecord.setRStatus("A");
            transactionRecord.setLifeLimitExpDate(inventory.getLifeLimitExpDate());
            //TWJ-8298 - no default out record so we are attempting to find out status based on previous records
            TcmTransaction transactionRecordOut = temperatureControlledMaterialDAO.getHighestSnTcmTransactionRecord(inventory.getInventoryItemNumber(), null, inventory.getPartNumber(), businessUnitList, "OUT", null);
            if(transactionRecordOut != null && !isNull(transactionRecordOut)) {
                transactionRecord.setInventoryStatus(transactionRecordOut.getInventoryStatus());
            }
        }
        // TWJ-8744 Issue with old configurations with bad data getting reopened
        if(isNullorEmpty(transactionRecord.getInventoryItemNumber())) {
            transactionRecord.setInventoryItemNumber(inventory.getInventoryItemNumber());
        }
        if(isNullorEmpty(transactionRecord.getBusinessUnit())) {
            transactionRecord.setBusinessUnit((userInfo != null && userInfo.getBusinessUnit() != null) ? userInfo.getBusinessUnit() : inventory.getBusinessUnit());
        }

        transactionRecord.setRevisedBy(userInfo.getLoginId());
        transactionRecord.setDateRevised(curDate);


        transactionRecord.setWorkOrder(materialAllocation.getWorkOrder());

        return transactionRecord;
    }

    public String getMemoHtmlForTCM(BigDecimal mtsn, String businessUnit) {
        if(mtsn == null) {
            return null;
        }
        return getMemoHtmlForTCM(mtsn.longValue(), businessUnit);
    }
    public String getMemoHtmlForTCM(long mtsn, String businessUnit) {
        if(mtsn == 0) {
            return null;
        }
        String htmlText = memoService.getMemoText(new MemoRequestDTO("TCM", "A", mtsn), businessUnit, false).getMemoHtml();
        if(htmlText != null) {
            htmlText = StringHelper.filterMemoTextForPdf(htmlText);
        }
        return htmlText;
    }
    public Map<ImMaterialAllocation,List<SnLowerLevel>> getMaterialAllocationSnLowerLevelMap(List<ImMaterialAllocation> materialAllocations, List<String> businessUnitList,
                                                                                       SaveMaterialAllocationRequestDTO request) throws Exception {
        Map<ImMaterialAllocation,List<SnLowerLevel>> materialAllocationSnLowerLevelMap = new HashMap<>();
        for (ImMaterialAllocation materialAllocation: materialAllocations) {
            TcmInventory inventory = tcmInventoryDAO.getTCMInventoryRecord(businessUnitList, materialAllocation.getPartNumber(), materialAllocation.getInventoryItemNumber(), null);
            List<SnLowerLevel> snLowerLevelList;
            if(request.getSerialNumbers().size() > 0) {
                snLowerLevelList = new ArrayList<>();
                for(String serialNumber : request.getSerialNumbers()) {
                    SnUpperLevel upperLevel = itemDAO.getSnUpperLevel(List.of(request.getBusinessUnit()), request.getPartNumber(), serialNumber, false);
                    if (!isNull(upperLevel)) {
                        snLowerLevelList.addAll(tcmInventoryDAO.getSnLowerLevelList(upperLevel.getUlsn(), upperLevel.getUlRev(), inventory.getPartNumber(), businessUnitList));
                    }
                }
            } else {
                snLowerLevelList = getSnLowerLevelListForMatAlloc(materialAllocation.getWorkOrder(), inventory.getPartNumber(), businessUnitList);
            }

            if (snLowerLevelList != null && snLowerLevelList.size() > 0) {
                materialAllocationSnLowerLevelMap.put(materialAllocation,snLowerLevelList);
            }
        }
        return materialAllocationSnLowerLevelMap;
    }

    public boolean IsExsitSnLowerLevelForAllMaterialAllocations(Map<ImMaterialAllocation,List<SnLowerLevel>> materialAllocationSnLowerLevelMap,
                                                           List<ImMaterialAllocation> materialAllocations) {
        for (ImMaterialAllocation materialAllocation: materialAllocations) {
            if (!materialAllocationSnLowerLevelMap.containsKey(materialAllocation)) {
                return false;
            }
        }
        return true;
    }

    public BaseDTO checkWorkOrderAllocationStatus(TcmInventoryWorkOrderDataDTO req) throws Exception {
        BaseDTO response = new BaseDTO();
        List<String> buList = businessUnitService.getBusinessUnitList((userInfo == null || isNullorEmpty(userInfo.getBusinessUnit())) ?
                req.getBusinessUnit() : userInfo.getBusinessUnit());
        Boolean doNonOutAllocationExist = tcmInventoryDAO.checkWorkOrderAllocationStatus(req.getWorkOrder(),
                userInfo == null ? req.getBusinessUnit() : userInfo.getBusinessUnit(), buList);

        if(doNonOutAllocationExist) {
            response.setMessage("WORK_ORDER_CONTAINS_NON_OUT_TRANSACTIONS");
        }

        return response;
    }
}
