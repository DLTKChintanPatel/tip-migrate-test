// LINT_TAG 8DC85ADC10793C5B21A8C03A956169B22C3BE1DDD11DD2918B4DDAB8887DAD6C
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.dao.GtMasterDAO;
import com.tiptech.tipqadatamodel.dao.InterfaceDAO;
import com.tiptech.tipqadatamodel.dao.ItemDAO;
import com.tiptech.tipqadatamodel.dao.SecurityDAO;
import com.tiptech.tipqadatamodel.dao.TCMInventoryStatusDAO;
import com.tiptech.tipqadatamodel.dao.TcmInventoryDAO;
import com.tiptech.tipqadatamodel.dao.TemperatureControlledMaterialDAO;
import com.tiptech.tipqadatamodel.dao.UtilDAO;
import com.tiptech.tipqadatamodel.dao.WorkOrderDAO;
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.GItemMaster;
import com.tiptech.tipqadatamodel.domain.GLotTransactions;
import com.tiptech.tipqadatamodel.domain.GWorkOrders;
import com.tiptech.tipqadatamodel.domain.ImMaterialAllocation;
import com.tiptech.tipqadatamodel.domain.ImSetup;
import com.tiptech.tipqadatamodel.domain.MaterialExpirSupOverride;
import com.tiptech.tipqadatamodel.domain.TCMInventoryStatus;
import com.tiptech.tipqadatamodel.domain.TcmExcludedLocationCode;
import com.tiptech.tipqadatamodel.domain.TcmInventory;
import com.tiptech.tipqadatamodel.domain.TcmInventoryHist;
import com.tiptech.tipqadatamodel.domain.TcmPwadmin;
import com.tiptech.tipqadatamodel.domain.TcmTransaction;
import com.tiptech.tipqadatamodel.domain.UserTimeZoneInfo;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.BondingMaterialLabel;
import com.tiptech.tipqadatamodel.dto.IMInventoryTransactionRecordDTO;
import com.tiptech.tipqadatamodel.dto.InvAndInStatusResponseDTO;
import com.tiptech.tipqadatamodel.dto.QueryOptionsDTO;
import com.tiptech.tipqadatamodel.dto.QueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.TCMInventoryListResponseDTO;
import com.tiptech.tipqadatamodel.dto.TCMInventoryPartDataDTO;
import com.tiptech.tipqadatamodel.dto.TCMInventoryPartResponseDTO;
import com.tiptech.tipqadatamodel.dto.TCMInventoryRecordDTO;
import com.tiptech.tipqadatamodel.dto.TcmBondingMaterialLabelDTO;
import com.tiptech.tipqadatamodel.dto.TcmValidateToolNumberDTO;
import com.tiptech.tipqadatamodel.dto.ValidateResponseDTO;
import com.tiptech.tipqadatamodel.dto.ViewAllocationResponseDTO;
import com.tiptech.tipqadatamodel.dto.ViewAllocationsChildResponseDTO;
import com.tiptech.tipqadatamodel.dto.WOMaterialInfoRequestDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.ListUtils;
import com.tiptech.tipqadatamodel.util.PropertyUtil;
import com.tiptech.tipqaservices.dto.AvailableMaterialResponseDTO;
import com.tiptech.tipqaservices.dto.GetInventoryRecordForTransactionOutRequestDTO;
import com.tiptech.tipqaservices.dto.GetInventoryRecordForTransactionOutResponseDTO;
import com.tiptech.tipqaservices.dto.GetInventoryRecordListForTransactionRequestDTO;
import com.tiptech.tipqaservices.dto.GetInventoryRecordListForTransactionResponseDTO;
import com.tiptech.tipqaservices.dto.GtToolNumRequestDTO;
import com.tiptech.tipqaservices.dto.ImSetupListResponseDTO;
import com.tiptech.tipqaservices.dto.ReportResponseDTO;
import com.tiptech.tipqaservices.dto.SaveImSetupRequestDTO;
import com.tiptech.tipqaservices.dto.SaveTcmTransactionInRecordRequestDTO;
import com.tiptech.tipqaservices.dto.SplitInventoryItemTransactionInRequestDTO;
import com.tiptech.tipqaservices.dto.TcmBondingMaterialLabelInformationRequestDTO;
import com.tiptech.tipqaservices.dto.TcmExcludedLocationCodeRequestDTO;
import com.tiptech.tipqaservices.dto.TcmExcludedLocationCodeResponseDTO;
import com.tiptech.tipqaservices.dto.TcmFilteredWorkOrderBomRequestDTO;
import com.tiptech.tipqaservices.dto.TcmFilteredWorkOrderBomResponseDTO;
import com.tiptech.tipqaservices.dto.TcmHostInventoryListResponseDTO;
import com.tiptech.tipqaservices.dto.TcmInventoryStatusByStatusTypeRequestDTO;
import com.tiptech.tipqaservices.dto.TcmInventoryStatusByStatusTypeResponseDTO;
import com.tiptech.tipqaservices.dto.TcmTransactionSnListResponseDTO;
import com.tiptech.tipqaservices.enums.ValidationType;
import net.sf.jasperreports.engine.JREmptyDataSource;
import net.sf.jasperreports.engine.JRException;
import net.sf.jasperreports.engine.JasperFillManager;
import net.sf.jasperreports.engine.JasperPrint;
import net.sf.jasperreports.engine.data.JRBeanCollectionDataSource;
import org.apache.commons.math3.util.Pair;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

import javax.servlet.ServletContext;
import java.io.File;
import java.io.IOException;
import java.math.BigDecimal;
import java.security.InvalidParameterException;
import java.sql.SQLException;
import java.text.DateFormat;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Calendar;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.concurrent.TimeUnit;
import java.util.stream.Collectors;

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import static java.util.Objects.isNull;

@Service(value = "TemperatureControlledMaterialService")
@Scope("singleton")
public class TemperatureControlledMaterialService {

    final static Logger logger = LogManager.getLogger(TemperatureControlledMaterialService.class);

    @Autowired
    BusinessUnitService businessUnitService;

    @Autowired
    private DateUtils dateUtils;

    @Autowired
    private MemoService memoService;

    @Autowired
    private TCMInventoryMasterService tcmInventoryMasterService;

    @Autowired
    private UserInfo userInfo;

    @Autowired
    private SecurityDAO securityDAO;

    @Autowired
    private TcmInventoryDAO tcmInventoryDAO;

    @Autowired
    private TemperatureControlledMaterialDAO temperatureControlledMaterialDAO;

    @Autowired
    private TCMInventoryStatusDAO tcmInventoryStatusDAO;

    @Autowired
    private WorkOrderDAO workOrderDAO;

    @Autowired
    private ServletContext context;

    @Autowired
    private ReportService reportService;

    @Autowired
    private BusinessUnitDAO businessUnitDao;

    @Autowired
    private ItemDAO itemDAO;

    @Autowired
    private GtMasterDAO gtMasterDAO;

    @Autowired
    private InterfaceDAO interfaceDAO;

    @Autowired
    private ValidationService validationService;

    @Autowired
    private TCMWORelationsService woRelationService;

    @Autowired QueryService queryService;
    
    @Autowired
    UtilDAO utilDAO;

    public ImSetupListResponseDTO getImSetupRevisionList(BaseRequestDTO req) {
        ImSetupListResponseDTO response = new ImSetupListResponseDTO();
        response.setImSetupList(temperatureControlledMaterialDAO.getImSetupRevisionList(req.getBusinessUnit()));
        return response;
    }

    public SaveImSetupRequestDTO saveImSetup(SaveImSetupRequestDTO req) throws SQLException, InvalidParameterException, IOException {
        SaveImSetupRequestDTO response = new SaveImSetupRequestDTO();
        ImSetup imSetup = req.getImSetup();
        imSetup.setRevision(temperatureControlledMaterialDAO.getMaxImSetupRevision(req.getBusinessUnit()) + 1);
        imSetup.setImSetupPk(0L);
        imSetup.setBusinessUnit(req.getBusinessUnit());
        imSetup.setRevisedBy(userInfo.getLoginId());
        imSetup.setRevisionDate(dateUtils.getCurrentUTCDate());
        if (req.isCommentsChanged()) {
            imSetup.setCommentsMtsn(memoService.saveMemoHtml("TCM", req.getBusinessUnit(), req.getCommentText(), null));
        }

        String errorMessage = validateImSetupRecord(imSetup);
        if (!isNullorEmpty(errorMessage)) {
            response.setMessage(errorMessage);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            return response;
        }

        temperatureControlledMaterialDAO.saveObject(imSetup);
        List<String> locateCodeList = new ArrayList<>();

        if(req.getLocateCodeList() != null && req.getLocateCodeList().size() > 0) {
            List<TcmExcludedLocationCode> tcmExcludedLocationCodeList = new ArrayList<>();

            for(String locateCode: req.getLocateCodeList()) {
                if(!isNullorEmpty(locateCode)) {
                    tcmExcludedLocationCodeList.add(new TcmExcludedLocationCode(locateCode, imSetup.getRevision(), req.getBusinessUnit()));
                }
            }

            for(TcmExcludedLocationCode tcmExcludedLocationCode: tcmExcludedLocationCodeList) {
                temperatureControlledMaterialDAO.saveObject(tcmExcludedLocationCode);
                locateCodeList.add(tcmExcludedLocationCode.getLocateCode());
            }
        }

        response.setLocateCodeList(locateCodeList);
        response.setImSetup(temperatureControlledMaterialDAO.getImSetupByRevision(imSetup.getRevision(), req.getBusinessUnit()));
        return response;
    }

    // TODO: WIP; work order integration remain
    public GetInventoryRecordListForTransactionResponseDTO getInventoryRecordForTransactionOut(GetInventoryRecordListForTransactionRequestDTO req) throws Exception {
        List<String> buList = new ArrayList<>();
        buList.add(req.getBusinessUnit());
        List<String> withParentBuList = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        List<IMInventoryTransactionRecordDTO> inventoryRecordList = new ArrayList<>();
        TcmPwadmin pwadmin  = null;
        GetInventoryRecordListForTransactionResponseDTO response = new GetInventoryRecordListForTransactionResponseDTO();
        if (userInfo == null || userInfo.getSecurityGroups() == null) {
            pwadmin = securityDAO.getPwadmin(getSecurityGroups(req.getLoginId(), req.getBusinessUnit()), req.getBusinessUnit(), TcmPwadmin.class);
        } else {
            pwadmin = securityDAO.getPwadmin(userInfo.getSecurityGroups(), req.getBusinessUnit(), TcmPwadmin.class);
        }

        GWorkOrders workOrder = null;
        if ("WorkOrder".equals(req.getTransactionType())) {
            for(GetInventoryRecordForTransactionOutRequestDTO record: req.getRecordsToFetchInventoryList()) {
                workOrder = workOrderDAO.getGWorkOrder(record.getWorkOrder(), withParentBuList);
                if (workOrder != null) {
                    inventoryRecordList.addAll(temperatureControlledMaterialDAO.getInventoryRecordForTransactionOutWorkOrder(
                            record.getWorkOrder(), buList, withParentBuList, pwadmin, "IN"));
                } else {
                    response.setMessage("PLEASE_ENTER_VALID_INVENTORY_WORK_ORDER");
                    return response;
                }
            }
        } else {
            for(GetInventoryRecordForTransactionOutRequestDTO record: req.getRecordsToFetchInventoryList()) {
                inventoryRecordList.addAll(temperatureControlledMaterialDAO.getInventoryRecordForTransactionOut(
                        record.getInventoryItemNumber(), record.getPartNumber(), buList, withParentBuList));
            }
        }
        if (inventoryRecordList.isEmpty()) {
            if ("WorkOrder".equals(req.getTransactionType())) {
                response.setMessage("NO_RELATION_EXIST_RELATED_TO_WORK_ORDER");
            } else {
                response.setMessage("PLEASE_ENTER_A_VALID_INVENTORY_ITEM_NUMBER");
            }
            return response;
        }
        List<IMInventoryTransactionRecordDTO> validInventoryList = new ArrayList<>();
        List<GetInventoryRecordForTransactionOutResponseDTO> invalidInventoryList = new ArrayList<>();
        for (IMInventoryTransactionRecordDTO record : inventoryRecordList) {
            List<TCMInventoryStatus> tcmInventoryStatusList = tcmInventoryStatusDAO.getInventoryStatusByStatusList(record.getInventoryStatus(), withParentBuList);
            TCMInventoryStatus tcmInventoryStatusRecord = null;
            if(tcmInventoryStatusList != null && !tcmInventoryStatusList.isEmpty())  {
                tcmInventoryStatusRecord = tcmInventoryStatusList.get(0);
            }
            boolean valid = true;

            // ignore validation for bad Material Allocation data.
            if (!"WorkOrder".equals(req.getTransactionType()) || ( "WorkOrder".equals(req.getTransactionType()) && (record.getTransactionSn() != null && record.getTransactionSn() != 0))) {

                TCMInventoryStatus invStatus = temperatureControlledMaterialDAO.getInventoryStatus(record.getInventoryStatus(), withParentBuList);
                if (invStatus == null) {
                    invalidInventoryList.add(new GetInventoryRecordForTransactionOutResponseDTO(null, false,
                            null, null, null, null, record,
                            "THE_INVENTORY_ITEMS_INVENTORY_STATUS_IS_INVALID"));
                    continue;
                }
                if (pwadmin == null) {
                    invalidInventoryList.add(new GetInventoryRecordForTransactionOutResponseDTO(null, false,
                            null, null, null, null, record,
                            PropertyUtil.getString("MODULE_SETUP_MISSING").replace("%s", "TCM")));
                    continue;
                }
                if (!tcmInventoryMasterService.hasPermissionForLabWorkOnly(invStatus.getAlwTransAllocLabWorkOnly(), pwadmin.getAllowTransAllocLabWork())) {
                    invalidInventoryList.add(new GetInventoryRecordForTransactionOutResponseDTO(null, false,
                            null, null, null, null, record,
                            "THE_INVENTORY_STATUS_IS_SET_FOR_LAB_WORK_ONLY_AND_YOU_DO_NOT_HAVE_PERMISSION_TO_TRANSACT"));
                    continue;
                }
                if ("T".equals(invStatus.getPreventCheckOut())) {
                    invalidInventoryList.add(new GetInventoryRecordForTransactionOutResponseDTO(invStatus.getTitle(), false,
                            null, null, null, null, record,
                            "THE_INVENTORY_ITEMS_INVENTORY_STATUS_1_IS_SET_TO_PREVENT_CHECKOUT"));
                    continue;
                }
                if ("T".equals(invStatus.getPreReleaseState()) && isNullorEmpty(record.getPreReleaseNumber())) {
                    invalidInventoryList.add(new GetInventoryRecordForTransactionOutResponseDTO(invStatus.getTitle(), false,
                            null, null, null, null, record,
                            "THE_INVENTORY_ITEMS_INVENTORY_STATUS_1_IS_SET_TO_A_PRERELEASE_STATE_AND_NO_PRERELEASE_NUMBER_IS_RECORDED"));
                    continue;
                }
                if ("T".equals(invStatus.getPreReleaseState()) && "F".equals(pwadmin.getAllowPreReleaseCheckOut())) {
                    invalidInventoryList.add(new GetInventoryRecordForTransactionOutResponseDTO(invStatus.getTitle(), false,
                            null, null, null, null, record,
                            "THE_INVENTORY_ITEMS_INVENTORY_STATUS_1_IS_SET_TO_A_PRERELEASE_STATE_AND_YOU_DO_NOT_HAVE_PERMISSION_TO_CHECK_OUT_PRERELEASE_MATERIAL"));
                    continue;
                }
                if ("T".equals(invStatus.getInActive()) || "F".equals(invStatus.getActive())) {
                    invalidInventoryList.add(new GetInventoryRecordForTransactionOutResponseDTO(invStatus.getTitle(), false,
                            null, null, null, null, record,
                            "THE_INVENTORY_ITEMS_INVENTORY_STATUS_1_IS_SET_TO_INACTIVE_AND_CANNOT_BE_CHECKEDOUT"));
                    continue;
                }
                if (!"IN".equals(invStatus.getStatus())) {
                    invalidInventoryList.add(new GetInventoryRecordForTransactionOutResponseDTO(invStatus.getTitle(), false,
                            null, null, null, null, record,
                            "STATUS_TYPE_OF_THE_INVENTORY_STATUS_1_IS_NOT_IN"));
                    continue;
                }
                if(!"WorkOrder".equals(req.getTransactionType()) && isNull(record.getShelfLifeExpirationDate()) && isNullorEmpty(record.getPreReleaseNumber())) {
                    invalidInventoryList.add(new GetInventoryRecordForTransactionOutResponseDTO(null, false,
                            null, null, null, null, record,
                            "THE_INVENTORY_ITEM_NUMBER_CANNOT_BE_TRANSACTED_WITH_NO_SHELF_LIFE_EXPIRATION_DATE_WITH_A_PRE_RELEASE_NUMBER_ENTERED_AUTHORIZING_THE_USE"));
                    continue;
                }
            }
            TcmInventory inventoryRecord = tcmInventoryDAO.getTCMInventoryRecord(buList, record.getPartNumber(),
                    record.getInventoryItemNumber(), null);
            if (inventoryRecord != null && inventoryRecord.getRoomLifeWarningMinutes() != null && (((inventoryRecord.getRemainingRoomMinutes() != null
                    && inventoryRecord.getRemainingRoomMinutes().compareTo(inventoryRecord.getRoomLifeWarningMinutes()) < 0) && !"WorkOrder".equals(req.getTransactionType())) ||
                    ((record.getRemainingRoomMinutes() != null && record.getRemainingRoomMinutes().compareTo(inventoryRecord.getRoomLifeWarningMinutes()) < 0)
                            && "WorkOrder".equals(req.getTransactionType())))) {

                if(tcmInventoryStatusRecord != null && "T".equals(tcmInventoryStatusRecord.getPreventUseExpiredMaterial())) {
                    invalidInventoryList.add(new GetInventoryRecordForTransactionOutResponseDTO(null, false,
                            null, null, null, null, record,
                            "THE_INVENTORY_RECORD_HAS_EXPIRED_MATERIAL_AND_CANNOT_BE_TRANSACTED"));
                    continue;
                } else {
                    invalidInventoryList.add(new GetInventoryRecordForTransactionOutResponseDTO(null, true,
                            null, null, inventoryRecord.getRemainingRoomMinutes(), inventoryRecord.getRoomLifeWarningMinutes(),
                            record, "THE_REMAINING_MECHANICAL_LIFE_MINUTES_IS_LESS_THAN_THE_MECHANICAL_LIFE_WARNING_MINUTES_WARN"));
                    valid = false;
                }
            }

            Calendar currentDate = Calendar.getInstance();
            //update time to start of day because material is not expired till eod
            currentDate.setTime(dateUtils.getCurrentUTCDate());
            currentDate.set(Calendar.HOUR_OF_DAY, 0);
            currentDate.set(Calendar.MINUTE, 0);
            currentDate.set(Calendar.SECOND, 0);
            currentDate.set(Calendar.MILLISECOND, 0);

            Calendar compareDate = Calendar.getInstance();
            compareDate.setTime(dateUtils.getCurrentUTCDate());
            compareDate.set(Calendar.HOUR_OF_DAY, 0);
            compareDate.set(Calendar.MINUTE, 0);
            compareDate.set(Calendar.SECOND, 0);
            compareDate.set(Calendar.MILLISECOND, 0);
            compareDate.add(Calendar.DATE, record.getShelfLifeWarningDays() == null ? 0 : record.getShelfLifeWarningDays().intValue());
            if (record.getShelfLifeWipExpirationDate() != null && record.getShelfLifeWipExpirationDate().compareTo(currentDate.getTime()) == -1) {
                if(tcmInventoryStatusRecord != null && "T".equals(tcmInventoryStatusRecord.getPreventUseExpiredMaterial())) {
                    if(!valid) {
                        modifyPreviousWarnings(invalidInventoryList, false);
                    }
                    invalidInventoryList.add(new GetInventoryRecordForTransactionOutResponseDTO(null, false,
                            null, null, null, null, record,
                            "THE_INVENTORY_RECORD_HAS_EXPIRED_MATERIAL_AND_CANNOT_BE_TRANSACTED"));
                    continue;
                } else {
                    if(!valid) {
                        modifyPreviousWarnings(invalidInventoryList, true);
                    }
                    valid = false;
                    invalidInventoryList.add(new GetInventoryRecordForTransactionOutResponseDTO(null, true,
                            null, null, null, null, record,
                            "THE_INVENTORY_ITEM_NUMBER_SHELF_LIFE_WIP_EXPIRATION_DATE_HAS_EXPIRED"));
                }
            }
            if (record.getShelfLifeExpirationDate() != null && record.getShelfLifeExpirationDate().compareTo(currentDate.getTime()) == -1) {
                if(tcmInventoryStatusRecord != null && "T".equals(tcmInventoryStatusRecord.getPreventUseExpiredMaterial())) {
                    if(!valid) {
                        modifyPreviousWarnings(invalidInventoryList, false);
                    }
                    invalidInventoryList.add(new GetInventoryRecordForTransactionOutResponseDTO(null, false,
                            null, null, null, null, record,
                            "THE_INVENTORY_RECORD_HAS_EXPIRED_MATERIAL_AND_CANNOT_BE_TRANSACTED"));
                    continue;
                } else {
                    if(!valid) {
                        modifyPreviousWarnings(invalidInventoryList, true);
                    }
                    valid = false;
                    invalidInventoryList.add(new GetInventoryRecordForTransactionOutResponseDTO(null, true,
                            null, null, null, null, record,
                            "THE_INVENTORY_ITEM_NUMBER_SHELF_LIFE_EXPIRATION_DATE_HAS_EXPIRED_OR_IS_NEAR_EXPIRATION"));
                }
            }
            if (record.getShelfLifeExpirationDate() != null && record.getShelfLifeExpirationDate().compareTo(currentDate.getTime()) != -1 && record.getShelfLifeExpirationDate().compareTo(compareDate.getTime()) == -1) {
                if(!valid) {
                    modifyPreviousWarnings(invalidInventoryList, true);
                }
                valid = false;
                invalidInventoryList.add(new GetInventoryRecordForTransactionOutResponseDTO(null, true,
                        null, null, null, null, record,
                        "THE_INVENTORY_ITEM_NUMBER_SHELF_LIFE_EXPIRATION_DATE_IS_NEAR_EXPIRATION_WARN"));
            }
            if (inventoryRecord.getLifeLimitExpDate() != null && dateUtils.getTruncateDBDate().after(inventoryRecord.getLifeLimitExpDate())) {
                if(!valid) {
                    modifyPreviousWarnings(invalidInventoryList, false);
                }
                invalidInventoryList.add(new GetInventoryRecordForTransactionOutResponseDTO(null, false,
                        null, null, null, null, record,
                        "ITEM_EXCEEDED_LIFE_LIMIT_EXP_DATE"));
                continue;
            }
            if(!isNullorEmpty(inventoryRecord.getPartNumber())){
                TCMInventoryPartDataDTO tcmInventoryPartDataDTO = new TCMInventoryPartDataDTO();
                tcmInventoryPartDataDTO.setPartNumber(inventoryRecord.getPartNumber());
                tcmInventoryPartDataDTO.setBusinessUnit(req.getBusinessUnit());
                TCMInventoryPartResponseDTO additionalPartData = tcmInventoryMasterService.getAdditionalPartData(tcmInventoryPartDataDTO);
                if (inventoryRecord.getRemainingHandlingLifeMinutes() != null && inventoryRecord.getRemainingHandlingLifeMinutes() < additionalPartData.getHandlingLifeWarningMinutes()) {
                    invalidInventoryList.add(new GetInventoryRecordForTransactionOutResponseDTO(null, true,
                            null, null, null, null, record,
                            PropertyUtil.getString("THE_REMAINING_HANDLING_LIFE_MINUTES_LESS_THAN_THE_HANDLING_LIFE_WARNING_MINUTES")
                                    .replace("%1%", String.valueOf(inventoryRecord.getRemainingHandlingLifeMinutes()))
                                    .replace("%2%", String.valueOf(additionalPartData.getHandlingLifeWarningMinutes()))));
                }
            }
            if (!"WorkOrder".equals(req.getTransactionType()) && !isNull(inventoryRecord.getStorageLifeExpirationDate())
                    && dateUtils.getTruncateDBDate().after(inventoryRecord.getStorageLifeExpirationDate())) {
                DateFormat df = new SimpleDateFormat("MM/dd/yyyy");
                invalidInventoryList.add(new GetInventoryRecordForTransactionOutResponseDTO(null, true,
                        null, null, null, null, record,
                        PropertyUtil.getString("THE_STORAGE_LIFE_EXPIRATION_DATE_HAS_EXPIRED")
                                .replace("%1%", df.format(inventoryRecord.getStorageLifeExpirationDate()))));
            }
            if (valid) {
                validInventoryList.add(record);
            }
        }
        response.setValidInventoryList(validInventoryList);
        response.setInvalidInventoryList(invalidInventoryList);
        return response;
    }
    public void updateShelfLifeWipExpirationDate(TcmInventory inventoryRecord, Date addDate) {
        if (isNull(inventoryRecord.getShelfLifeWipExpirationDate()) && "T".equals(inventoryRecord.getContainerOpened())
                && inventoryRecord.getShelfLifeDaysWip() != null && inventoryRecord.getShelfLifeDaysWip() > 0L) {
            Date newShelfLifeWipExpirationDate = dateUtils.addDay(addDate, inventoryRecord.getShelfLifeDaysWip().intValue());
            inventoryRecord.setShelfLifeWipExpirationDate(newShelfLifeWipExpirationDate);
        }
    }
    public TcmTransactionSnListResponseDTO saveTcmTransactionOutRecord(GetInventoryRecordForTransactionOutResponseDTO req) throws SQLException {
        List<String> buList = new ArrayList<>();
        buList.add(req.getBusinessUnit());
        List<String> inventoryStatusBuList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        List<IMInventoryTransactionRecordDTO> records = req.getInventoryList();
        List<String> completedInventoryRecords = new ArrayList<>();
        List<Long> transactionSnList = new ArrayList<>();
        List<MaterialExpirSupOverride> materialExpirSupOverrides = req.getMaterialExpirSupOverrides();
        List<String> invalidInventoryItems = new ArrayList<>();
        Date now = isNull(req.getTransactionDate()) ? dateUtils.getCurrentUTCDate() : req.getTransactionDate();
        for (IMInventoryTransactionRecordDTO record : records) {

            TcmInventory inventoryRecord = tcmInventoryDAO.getTCMInventoryRecord(buList, record.getPartNumber(), record.getInventoryItemNumber(), "A");

            long transactionSnValue = 0;
            long transactionSnPreviousValue = ((record.getTransactionSn() != null) ? record.getTransactionSn() :
                    ((inventoryRecord!= null && inventoryRecord.getTransactionSn() != null) ?inventoryRecord.getTransactionSn() : 0L));
            List<ImMaterialAllocation> materialAllocationRecords = tcmInventoryDAO.getMaterialAllocationByWorkOrderTransactionSn(null, (isNullorEmpty(record.getWorkOrder())) ? record.getParentWorkOrder() : record.getWorkOrder(), record.getTransactionSn(), req.getBusinessUnit());
            TcmTransaction transactionInRecord = temperatureControlledMaterialDAO.getTcmTransactionRecordByTransactionSn(transactionSnPreviousValue, buList);

            Calendar handlingLifeExpirationDate = Calendar.getInstance();
            handlingLifeExpirationDate.setTime(now);
            long handlingLifeMinutes = 0L;

            if (completedInventoryRecords.contains(record.getInventoryItemNumber()) == false) {
                TCMInventoryStatus invStatus = temperatureControlledMaterialDAO.getInventoryStatus(req.getInventoryStatus(), inventoryStatusBuList);
                inventoryRecord = tcmInventoryDAO.getTCMInventoryRecord(buList, record.getPartNumber(), record.getInventoryItemNumber(), "A");
                if (inventoryRecord != null) {
                    if ("F".equals(inventoryRecord.getContainerOpened()) && "T".equals(req.getContainerTransacCB())) {
                        inventoryRecord.setContainerOpened("T");
                        inventoryRecord.setDateContainerOpened(now);
                        if(isNull(inventoryRecord.getShelfLifeExpirationDate()) ) {
                            String inventoryRecordPartNumber = temperatureControlledMaterialDAO.getPartNum(inventoryRecord.getPoLine(), inventoryRecord.getPoNumber(), inventoryRecord.getPoReleaseNum(), inventoryRecord.getBusinessUnit());

                            if (inventoryRecordPartNumber != null && inventoryRecord.getShelfLifeDaysWip() != null && inventoryRecord.getShelfLifeDaysWip() > 0L) {
                                Date newShelfLifeExpirationDate = dateUtils.addDay(inventoryRecord.getDateContainerOpened(), inventoryRecord.getShelfLifeDaysWip().intValue());

                                if (newShelfLifeExpirationDate.compareTo(inventoryRecord.getShelfLifeExpirationDate()) < 0) {
                                    inventoryRecord.setShelfLifeExpirationDate(newShelfLifeExpirationDate);
                                }
                            }

                        }
                    }

                    if (inventoryRecord.getDateContainerOpened() != null) {
                        updateShelfLifeWipExpirationDate(inventoryRecord, inventoryRecord.getDateContainerOpened());
                    }
                    TcmTransaction transactionRecord = new TcmTransaction();
                    inventoryRecord.setInventoryStatus(req.getInventoryStatus());
                    inventoryRecord.setRevisedBy(req.getLoginId());
                    inventoryRecord.setDateRevised(now);
                    inventoryRecord.setRevision(inventoryRecord.getRevision() + 1);
                    BeanUtils.copyProperties(inventoryRecord, transactionRecord, "transactionSn","remainingRoomMinutes", "workOrder", "remainingHandlingLifeMinutes");
                    if(transactionInRecord != null) {
                        BeanUtils.copyProperties(transactionInRecord, transactionRecord, "transactionSn", "workOrder", "partNumber", "shelfLifeExpirationDate", "shelfLifeWipExpirationDate");
                    }
                    transactionRecord.setInventoryStatus(req.getInventoryStatus());
                    transactionRecord.setRevisedBy(req.getLoginId());
                    transactionRecord.setDateRevised(now);

                    Calendar roomTemperatureExpirationDate = Calendar.getInstance();
                    roomTemperatureExpirationDate.setTime(now);

                    if (inventoryRecord.getRemainingRoomMinutes() != null) {
                        Long remainingRoomMinutes = inventoryRecord.getRemainingRoomMinutes();

                        if (!"WorkOrder".equals(req.getTransactionType())) {
                            roomTemperatureExpirationDate.add(Calendar.MINUTE, inventoryRecord.getRemainingRoomMinutes().intValue());
                        } else {
                            remainingRoomMinutes = ((transactionInRecord != null && transactionInRecord.getRemainingRoomMinutes() != null) ?
                                    transactionInRecord.getRemainingRoomMinutes() : remainingRoomMinutes);
                            roomTemperatureExpirationDate.add(Calendar.MINUTE,remainingRoomMinutes.intValue());
                        }
                        transactionRecord.setRemainingRoomMinutes(remainingRoomMinutes);
                    }


                    if (inventoryRecord.getRemainingHandlingLifeMinutes() != null) {
                        Long remainingHandlingLifeMinutes = inventoryRecord.getRemainingHandlingLifeMinutes();

                        if (!"WorkOrder".equals(req.getTransactionType())) {
                            handlingLifeExpirationDate.add(Calendar.MINUTE, inventoryRecord.getRemainingHandlingLifeMinutes().intValue());
                        } else {
                            remainingHandlingLifeMinutes = ((transactionInRecord != null && transactionInRecord.getRemainingHandlingLifeMinutes() != null) ?
                                    transactionInRecord.getRemainingHandlingLifeMinutes() : remainingHandlingLifeMinutes);
                            handlingLifeExpirationDate.add(Calendar.MINUTE,remainingHandlingLifeMinutes.intValue());
                        }
                        transactionRecord.setRemainingHandlingLifeMinutes(remainingHandlingLifeMinutes);
                    }

                    transactionRecord.setRoomTemperatureExpirationDate(roomTemperatureExpirationDate.getTime());
                    transactionRecord.setStatusType(invStatus.getStatus());
                    transactionRecord.setTcmTransactionPk(0L);
                    transactionRecord.setAllocationStatus(req.getAllocationStatus()); // Default null for inventory
                    transactionRecord.setOutDate(now);
                    transactionRecord.setLocationCode(req.getLocationCode());
                    transactionRecord.setRStatus("A");
                    transactionRecord.setLifeLimitExpDate(inventoryRecord.getLifeLimitExpDate());
                    if("WorkOrder".equals(req.getTransactionType())) {
                        transactionRecord.setWorkOrder(record.getParentWorkOrder());
                    }

                    ZNextId zNextIdTransactionSn = temperatureControlledMaterialDAO.getNext("TCM_TRANSACTION", req.getBusinessUnit(), "TRANSACTION_SN");
                    transactionRecord.setTransactionSn(zNextIdTransactionSn.getNextId());
                    transactionRecord.setToolNum("");
                    transactionRecord.setStockRoomLocation("");
                    if(!isNullorEmpty(inventoryRecord.getPartNumber())){
                        TCMInventoryPartDataDTO tcmInventoryPartDataDTO = new TCMInventoryPartDataDTO();
                        tcmInventoryPartDataDTO.setPartNumber(inventoryRecord.getPartNumber());
                        tcmInventoryPartDataDTO.setBusinessUnit(req.getBusinessUnit());
                        handlingLifeMinutes = tcmInventoryMasterService.getAdditionalPartData(tcmInventoryPartDataDTO).getHandlingLifeMinutes();
                    }
                    transactionRecord.setHandlingLifeMinutes(handlingLifeMinutes);
                    transactionRecord.setHandlingLifeExpirationDate(handlingLifeExpirationDate.getTime());
                    inventoryRecord.setTransactionSn(zNextIdTransactionSn.getNextId());
                    inventoryRecord.setToolNum("");
                    inventoryRecord.setStockRoomLocation("");
                    inventoryRecord.setLocationCode(req.getLocationCode());
                    transactionSnValue = zNextIdTransactionSn.getNextId();

                    transactionSnList.add(zNextIdTransactionSn.getNextId());

                    TcmInventoryHist inventoryHist = new TcmInventoryHist();
                    BeanUtils.copyProperties(inventoryRecord, inventoryHist);
                    List<Object> saveObjectList = new ArrayList<>();
                    if (!"WorkOrder".equals(req.getTransactionType())) {
                        saveObjectList.add(inventoryRecord);
                        saveObjectList.add(inventoryHist);
                    }
                    saveObjectList.add(transactionRecord);


                    temperatureControlledMaterialDAO.saveOrUpdateObjects(saveObjectList);
                    completedInventoryRecords.add(inventoryRecord.getInventoryItemNumber() + (isNullorEmpty(inventoryRecord.getPartNumber()) ? "": inventoryRecord.getPartNumber()) );

                    TcmInventoryHist inventoryHistRecord = tcmInventoryDAO.getTCMInvetoryHistoryRecord(null, inventoryRecord.getInventoryItemNumber(), inventoryRecord.getBusinessUnit());
                    if (materialExpirSupOverrides != null) {
                        MaterialExpirSupOverride expirSupOverride = materialExpirSupOverrides.stream().filter(item -> item.getInventoryItemNumber().equals(inventoryHistRecord.getInventoryItemNumber())
                                && item.getModLinkPk() == null
                                && item.getModLinkRev() == null)
                                .findFirst()
                                .orElse(null);
                        if (expirSupOverride != null) {
                            if (!isNullorEmpty(expirSupOverride.getComments())) {
                                long mtsn = memoService.saveMemo("G", expirSupOverride.getBusinessUnit(), expirSupOverride.getComments(), 0L);
                                expirSupOverride.setOverrideMtsn(mtsn);
                            }
                            expirSupOverride.setModLinkPk(transactionRecord.getTcmTransactionPk());
                            expirSupOverride.setBusinessUnit(transactionRecord.getBusinessUnit());
                            expirSupOverride.setDateApproved(transactionRecord.getDateRevised());
                        }
                    }
                } else {
                    invalidInventoryItems.add(record.getInventoryItemNumber());
                }
            }
            //Clearing Cooler Expiration Date and updating Remaining Cooler Minutes
            for (ImMaterialAllocation materialAllocation : materialAllocationRecords) {
                materialAllocation.setCoolerExpirationDate(null);
                if (transactionSnValue != 0 && (!isNull(record.getInventoryItemNumber()) && record.getInventoryItemNumber().equals(materialAllocation.getInventoryItemNumber()))) {
                    materialAllocation.setTransactionSn(transactionSnValue);
                }

                if (transactionInRecord != null && inventoryRecord.getCoolerLifeMinutes() != null
                        && materialAllocation.getRemainingCoolerMinutes() != null
                        && transactionInRecord.getStorageType().equals("COOLER")) {
                    Date outDate = now;
                    Date inDate = transactionInRecord.getInDate();
                    long diffInMillies = 0;
                    if (outDate != null && inDate != null) {
                        diffInMillies = Math.abs(outDate.getTime() - inDate.getTime());
                    }
                    long diff = TimeUnit.MINUTES.convert(diffInMillies, TimeUnit.MILLISECONDS);
                    materialAllocation.setRemainingCoolerMinutes(materialAllocation.getRemainingCoolerMinutes() - diff);
                }
                if("WorkOrder".equals(req.getTransactionType())){
                    materialAllocation.setRemainingHandlingLifeMinutes(record.getRemainingHandlingLifeMinutes());
                    if(!isNull(inventoryRecord) && !isNullorEmpty(inventoryRecord.getPartNumber())){
                        TCMInventoryPartDataDTO tcmInventoryPartDataDTO = new TCMInventoryPartDataDTO();
                        tcmInventoryPartDataDTO.setPartNumber(inventoryRecord.getPartNumber());
                        tcmInventoryPartDataDTO.setBusinessUnit(req.getBusinessUnit());
                        handlingLifeMinutes = tcmInventoryMasterService.getAdditionalPartData(tcmInventoryPartDataDTO).getHandlingLifeMinutes();
                    }
                    materialAllocation.setHandlingLifeMinutes(handlingLifeMinutes);
                    materialAllocation.setHandlingLifeExpirationDate(handlingLifeExpirationDate.getTime());
                }
            }
            tcmInventoryDAO.saveOrUpdateObjects(materialAllocationRecords);
        }

        if (materialExpirSupOverrides != null) {
            tcmInventoryDAO.saveMaterialExpirSubOverrideObjects(materialExpirSupOverrides.stream().filter(item -> item.getModLinkPk() != null).collect(Collectors.toList()));
        }
        TcmTransactionSnListResponseDTO response = new TcmTransactionSnListResponseDTO(transactionSnList);
        response.setInvalidInventoryItems(invalidInventoryItems);
        return response;
    }

    public TcmInventoryStatusByStatusTypeResponseDTO getInventoryStatusByStatusType(TcmInventoryStatusByStatusTypeRequestDTO request) {
        List<String> withParentBuList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        TcmInventoryStatusByStatusTypeResponseDTO response = new TcmInventoryStatusByStatusTypeResponseDTO();
        response.setInventoryStatusList(tcmInventoryStatusDAO.getInventoryStatusByStatusType(request.getStatusType(), withParentBuList));
        return response;
    }

    public TcmFilteredWorkOrderBomResponseDTO getTcmFilteredWorkOrderBomList(TcmFilteredWorkOrderBomRequestDTO request) {
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        String commonStockPlaningGroup = interfaceDAO.getCommonStockPlanningGroup(request.getBusinessUnit());
        TcmFilteredWorkOrderBomResponseDTO response = new TcmFilteredWorkOrderBomResponseDTO();
        ImSetup imSetup = tcmInventoryMasterService.getImSetup(request);
        boolean validateMatlAllocProject = "T".equals(imSetup.getMatlAllocProjectValidate()) ? true: false;
        response.setTcmFilteredWorkOrderBomList(temperatureControlledMaterialDAO.getTcmFilteredWorkOrderBomList(businessUnitList, request.getWorkOrder(), commonStockPlaningGroup, validateMatlAllocProject));
        return response;
    }

    public AvailableMaterialResponseDTO getAvailableMaterialList(TcmFilteredWorkOrderBomRequestDTO request) {
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        AvailableMaterialResponseDTO response = new AvailableMaterialResponseDTO();
        response.setAvailableMaterialList(temperatureControlledMaterialDAO.getAvailableMaterialList(request.getWareHouse(), request.getPlanningGroup(), request.getTaskId(), request.getProjectId(), businessUnitList, true));
        response.addToAvailableMaterialList(temperatureControlledMaterialDAO.getAvailableMaterialList(request.getWareHouse(), request.getPlanningGroup(), request.getTaskId(), request.getProjectId(), businessUnitList, false));
        return response;
    }

    // TODO: WIP; work order integration remain
    public GetInventoryRecordListForTransactionResponseDTO getInventoryRecordForTransactionIn(GetInventoryRecordListForTransactionRequestDTO req) throws Exception {
        List<String> buList = new ArrayList<>();
        buList.add(req.getBusinessUnit());
        List<String> withParentBuList = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        List<IMInventoryTransactionRecordDTO> inventoryRecordList = new ArrayList<>();
        GetInventoryRecordListForTransactionResponseDTO response = new GetInventoryRecordListForTransactionResponseDTO();
        TcmPwadmin pwadmin = null;
        if (userInfo == null || userInfo.getSecurityGroups() == null) {
            pwadmin = securityDAO.getPwadmin(getSecurityGroups(req.getLoginId(), req.getBusinessUnit()), req.getBusinessUnit(), TcmPwadmin.class);
        } else {
            pwadmin = securityDAO.getPwadmin(userInfo.getSecurityGroups(), req.getBusinessUnit(), TcmPwadmin.class);
        }
        GWorkOrders workOrder = null;
        if ("WorkOrder".equals(req.getTransactionType())) {
            for(GetInventoryRecordForTransactionOutRequestDTO record: req.getRecordsToFetchInventoryList()) {
                workOrder = workOrderDAO.getGWorkOrder(record.getWorkOrder(), withParentBuList);
                if (workOrder != null) {
                    inventoryRecordList.addAll(temperatureControlledMaterialDAO.getInventoryRecordForTransactionOutWorkOrder(
                            record.getWorkOrder(), buList, withParentBuList, pwadmin, "OUT"));
                }
            }
        } else {
            for(GetInventoryRecordForTransactionOutRequestDTO record: req.getRecordsToFetchInventoryList()) {
                inventoryRecordList.addAll(temperatureControlledMaterialDAO.getInventoryRecordForTransactionOut(
                        record.getInventoryItemNumber(), record.getPartNumber(), buList, withParentBuList));
            }
        }
        if (inventoryRecordList.isEmpty()) {
            if ("WorkOrder".equals(req.getTransactionType())) {
                response.setMessage("PLEASE_ENTER_VALID_INVENTORY_WORK_ORDER");
            } else {
                response.setMessage("PLEASE_ENTER_A_VALID_INVENTORY_ITEM_NUMBER");
            }
            return response;
        }
        List<IMInventoryTransactionRecordDTO> validInventoryList = new ArrayList<>();
        List<GetInventoryRecordForTransactionOutResponseDTO> invalidInventoryList = new ArrayList<>();
        TcmTransaction tcmTransaction = new TcmTransaction();
        for (IMInventoryTransactionRecordDTO record : inventoryRecordList) {
            List<TCMInventoryStatus> tcmInventoryStatusList = tcmInventoryStatusDAO.getInventoryStatusByStatusList(record.getInventoryStatus(), withParentBuList);
            TCMInventoryStatus tcmInventoryStatusRecord = null;
            if(tcmInventoryStatusList != null && !tcmInventoryStatusList.isEmpty())  {
                tcmInventoryStatusRecord = tcmInventoryStatusList.get(0);
            }

            if(!isNull(record.getTransactionSn())) {
                tcmTransaction = temperatureControlledMaterialDAO.getTcmTransactionRecordByTransactionSn(record.getTransactionSn().longValue(), Arrays.asList(req.getBusinessUnit()));
                if (!isNull(tcmTransaction)) {
                    record.setStockRoomLocation(tcmTransaction.getStockRoomLocation());
                }
            }
            boolean valid = true;
            // ignore validation for bad Material Allocation data.
            if (!"WorkOrder".equals(req.getTransactionType()) || ( "WorkOrder".equals(req.getTransactionType()) && (record.getTransactionSn() != null && record.getTransactionSn() != 0))) {
                TCMInventoryStatus invStatus = temperatureControlledMaterialDAO.getInventoryStatus(record.getInventoryStatus(), withParentBuList);
                TcmTransaction transactionOutRecord = temperatureControlledMaterialDAO.getTcmTransactionRecordByTransactionSn(record.getTransactionSn(), withParentBuList);
                record.setTcmTransaction(transactionOutRecord);

                if (invStatus == null) {
                    invalidInventoryList.add(new GetInventoryRecordForTransactionOutResponseDTO(null, false,
                            null, null, null, null, record,
                            "THE_INVENTORY_ITEMS_INVENTORY_STATUS_IS_INVALID"));
                    continue;
                }
                if (!tcmInventoryMasterService.hasPermissionForLabWorkOnly(invStatus.getAlwTransAllocLabWorkOnly(), pwadmin.getAllowTransAllocLabWork())) {
                    invalidInventoryList.add(new GetInventoryRecordForTransactionOutResponseDTO(null, false,
                            null, null, null, null, record,
                            "THE_INVENTORY_STATUS_IS_SET_FOR_LAB_WORK_ONLY_AND_YOU_DO_NOT_HAVE_PERMISSION_TO_TRANSACT"));
                    continue;
                }
                if ("T".equals(invStatus.getPreventCheckIn())) {
                    invalidInventoryList.add(new GetInventoryRecordForTransactionOutResponseDTO(invStatus.getTitle(), false,
                            null, null, null, null, record,
                            "THE_INVENTORY_ITEMS_INVENTORY_STATUS_1_IS_SET_TO_PREVENT_CHECKIN"));
                    continue;
                }
                if ("T".equals(invStatus.getPreReleaseState()) && isNullorEmpty(record.getPreReleaseNumber())) {
                     invalidInventoryList.add(new GetInventoryRecordForTransactionOutResponseDTO(invStatus.getTitle(), false,
                            null, null, null, null, record,
                            "THE_INVENTORY_ITEMS_INVENTORY_STATUS_1_IS_SET_TO_A_PRERELEASE_STATE_AND_NO_PRERELEASE_NUMBER_IS_RECORDED"));
                    continue;
                }
                if ("T".equals(invStatus.getPreReleaseState()) && "F".equals(pwadmin.getAllowPreReleaseCheckOut())) {
                    invalidInventoryList.add(new GetInventoryRecordForTransactionOutResponseDTO(invStatus.getTitle(), false,
                            null, null, null, null, record,
                            "THE_INVENTORY_ITEMS_INVENTORY_STATUS_1_IS_SET_TO_A_PRERELEASE_STATE_AND_YOU_DO_NOT_HAVE_PERMISSION_TO_CHECK_OUT_PRERELEASE_MATERIAL"));
                    continue;
                }
                if ("T".equals(invStatus.getInActive()) || "F".equals(invStatus.getActive())) {
                    invalidInventoryList.add(new GetInventoryRecordForTransactionOutResponseDTO(invStatus.getTitle(), false,
                            null, null, null, null, record,
                            "THE_INVENTORY_ITEMS_INVENTORY_STATUS_1_IS_SET_TO_INACTIVE_AND_CANNOT_BE_CHECKEDOUT"));
                    continue;
                }
                if (!"OUT".equals(invStatus.getStatus())) {
                    invalidInventoryList.add(new GetInventoryRecordForTransactionOutResponseDTO(invStatus.getTitle(), false,
                            null, null, null, null, record,
                            "STATUS_TYPE_OF_THE_INVENTORY_STATUS_1_IS_NOT_OUT"));
                    continue;
                }
                if(!"WorkOrder".equals(req.getTransactionType()) && isNull(record.getShelfLifeExpirationDate()) && isNullorEmpty(record.getPreReleaseNumber())) {
                    invalidInventoryList.add(new GetInventoryRecordForTransactionOutResponseDTO(null, false,
                            null, null, null, null, record,
                            "THE_INVENTORY_ITEM_NUMBER_CANNOT_BE_TRANSACTED_WITH_NO_SHELF_LIFE_EXPIRATION_DATE_WITH_A_PRE_RELEASE_NUMBER_ENTERED_AUTHORIZING_THE_USE"));
                    continue;
                }
            }

            if (record.getRemainingCoolerMinutes() != null && record.getCoolerLifeWarningMinutes() != null
                    && record.getRemainingCoolerMinutes().compareTo(record.getCoolerLifeWarningMinutes()) < 0) {
                valid = false;
                invalidInventoryList.add(new GetInventoryRecordForTransactionOutResponseDTO(null, true,
                        record.getRemainingCoolerMinutes(), record.getCoolerLifeWarningMinutes(), null, null,
                        record, "THE_REMAINING_COOLER_MINUTE_IS_LESS_THAN_THE_COOLER_LIFE_WARNING_MINUTES_WARN"));
            }
            Calendar currentDate = Calendar.getInstance();
            currentDate.setTime(dateUtils.getCurrentUTCDate());
            Calendar compareDate = Calendar.getInstance();
            compareDate.setTime(dateUtils.getCurrentUTCDate());
            compareDate.add(Calendar.DATE, record.getShelfLifeWarningDays() == null ? 0 : record.getShelfLifeWarningDays().intValue());
            if (record.getShelfLifeWipExpirationDate() != null && record.getShelfLifeWipExpirationDate().compareTo(currentDate.getTime()) == -1) {
                if(tcmInventoryStatusRecord != null && "T".equals(tcmInventoryStatusRecord.getPreventUseExpiredMaterial())) {
                    if(!valid) {
                        modifyPreviousWarnings(invalidInventoryList, false);
                    }
                    invalidInventoryList.add(new GetInventoryRecordForTransactionOutResponseDTO(null, false,
                            null, null, null, null, record,
                            "THE_INVENTORY_RECORD_HAS_EXPIRED_MATERIAL_AND_CANNOT_BE_TRANSACTED"));
                    continue;
                } else {
                    if(!valid) {
                        modifyPreviousWarnings(invalidInventoryList, true);
                    }
                    valid = false;
                    invalidInventoryList.add(new GetInventoryRecordForTransactionOutResponseDTO(null, true,
                            null, null, null, null, record,
                            "THE_INVENTORY_ITEM_NUMBER_SHELF_LIFE_WIP_EXPIRATION_DATE_HAS_EXPIRED"));
                }
            }
            if (record.getShelfLifeExpirationDate() != null && record.getShelfLifeExpirationDate().compareTo(currentDate.getTime()) == -1) {
                if(tcmInventoryStatusRecord != null && "T".equals(tcmInventoryStatusRecord.getPreventUseExpiredMaterial())) {
                    if(!valid) {
                        modifyPreviousWarnings(invalidInventoryList, false);
                    }
                    invalidInventoryList.add(new GetInventoryRecordForTransactionOutResponseDTO(null, false,
                            null, null, null, null, record,
                            "THE_INVENTORY_RECORD_HAS_EXPIRED_MATERIAL_AND_CANNOT_BE_TRANSACTED"));
                    continue;
                } else {
                    if(!valid) {
                        modifyPreviousWarnings(invalidInventoryList, true);
                    }
                    valid = false;
                    invalidInventoryList.add(new GetInventoryRecordForTransactionOutResponseDTO(null, true,
                            null, null, null, null, record,
                            "THE_INVENTORY_ITEM_NUMBER_SHELF_LIFE_DAYS_EXPIRATION_DATE_HAS_EXPIRED"));
                }
            }
            if (record.getShelfLifeExpirationDate() != null && record.getShelfLifeExpirationDate().compareTo(currentDate.getTime()) != -1 && record.getShelfLifeExpirationDate().compareTo(compareDate.getTime()) == -1) {
                if(!valid) {
                    modifyPreviousWarnings(invalidInventoryList, true);
                }
                valid = false;
                invalidInventoryList.add(new GetInventoryRecordForTransactionOutResponseDTO(null, true,
                        null, null, null, null, record,
                        "THE_INVENTORY_ITEM_NUMBER_SHELF_LIFE_EXPIRATION_DATE_IS_NEAR_EXPIRATION_WARN"));
            }
            if (valid) {
                validInventoryList.add(record);
            }
        }
        response.setValidInventoryList(validInventoryList);
        response.setInvalidInventoryList(invalidInventoryList);
        return response;
    }
    public TcmTransactionSnListResponseDTO saveTcmTransactionInRecord(SaveTcmTransactionInRecordRequestDTO req, boolean canOverride) throws Exception {
        return saveTcmTransactionInRecord(req, canOverride, null, null);
    }
    public TcmTransactionSnListResponseDTO saveTcmTransactionInRecord(SaveTcmTransactionInRecordRequestDTO req, boolean canOverride, Session session, String reasonCode) throws Exception {
        List<String> buList = new ArrayList<>();
        buList.add(req.getBusinessUnit());
        List<String> inventoryStatusBuList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());

        if(req.isValidateAssetNumber()) {
            ValidateResponseDTO dto = validateAssetNumber(req.getToolNum(), req.getBusinessUnit());
            if(!dto.isValid()) {
                TcmTransactionSnListResponseDTO response = new TcmTransactionSnListResponseDTO();
                response.setMessage(dto.getMessage());
                return response;
            }
        }
        List<String> imTransactionOutList = new ArrayList<>();
        if(req.getTransactionOutDTO() != null && req.getTransactionOutDTO().getInventoryList() != null && req.getTransactionOutDTO().getInventoryList().size() > 0) {
            imTransactionOutList = req.getTransactionOutDTO().getInventoryList().stream()
                    .map(rec -> rec.getInventoryItemNumber())
                    .collect(Collectors.toList());
        }

        List<IMInventoryTransactionRecordDTO> records = req.getInventoryList();
        List<String> completedInventoryRecords = new ArrayList<>();
        List<Long> transactionSnList = new ArrayList<>();

        String transactionTypeToUpdateMaterialAllocation = "WorkOrder";
        String storageTypeToUpdateMaterialAllocation = "COOLER";
        List<MaterialExpirSupOverride> materialExpirSupOverrides = req.getMaterialExpirSupOverrides();
        List<String> invalidIntentoryItems = new ArrayList<>();
        if(req.isFromAPI() && isNullorEmpty(req.getStockRoomLocation())) {
            ImSetup imSetup = temperatureControlledMaterialDAO.getImSetupByRevision(temperatureControlledMaterialDAO.getMaxImSetupRevision(req.getBusinessUnit()), req.getBusinessUnit());
            req.setStockRoomLocation(imSetup.getStockRoomLocation());
        }
        Date now = isNull(req.getTransactionDate()) ? dateUtils.getCurrentUTCDate() : req.getTransactionDate();
        for (IMInventoryTransactionRecordDTO record : records) {
            TcmInventory inventoryRecord;
            if (session != null) {
                inventoryRecord = tcmInventoryDAO.getTCMInventoryRecord(session, buList, record.getPartNumber(),record.getInventoryItemNumber(), "A");
            } else {
                inventoryRecord = tcmInventoryDAO.getTCMInventoryRecord( buList, record.getPartNumber(),record.getInventoryItemNumber(), "A");
            }
            long transactionSnUpdatedValue = 0;
            if (completedInventoryRecords.contains(record.getInventoryItemNumber()) == false) {

                TcmInventory inventoryRecordCpy = new TcmInventory();
                if(inventoryRecord !=null) {
                    BeanUtils.copyProperties(inventoryRecord, inventoryRecordCpy);
                }
                TCMInventoryStatus invStatus = temperatureControlledMaterialDAO.getInventoryStatus(session, req.getInventoryStatus(), inventoryStatusBuList);
//                TcmInventory inventoryRecord = new TcmInventory();
//                BeanUtils.copyProperties(record, inventoryRecord);
                // null check was added when api was added but caused issue with spit qty not saving
                if (inventoryRecord != null || !req.isFromAPI()) {
                    if(inventoryRecord == null) {
                        inventoryRecord = new TcmInventory();
                        BeanUtils.copyProperties(record, inventoryRecord);;
                    } else if (!isNull(record.getRemainingContainerQty())) {
                        inventoryRecord.setRemainingContainerQty(record.getRemainingContainerQty());
                    }
                    inventoryRecord.setInventoryStatus(req.getInventoryStatus());
                    inventoryRecord.setRevisedBy(req.getLoginId());
                    inventoryRecord.setToolNum(req.getToolNum());
                    if(isNullorEmpty(inventoryRecord.getShelfLifeCalcDateType())) {
                        inventoryRecord.setShelfLifeCalcDateType("I");
                    }
                    if(!isNullorEmpty(req.getStockRoomLocation())) {
                        inventoryRecord.setStockRoomLocation(req.getStockRoomLocation());
                    }
                    inventoryRecord.setDateRevised(now);
                    inventoryRecord.setRevision(inventoryRecord.getRevision() + 1);

                    if (canOverride && record.getShelfLifeWipExpDate() != null) {
                        inventoryRecord.setShelfLifeWipExpirationDate(record.getShelfLifeWipExpDate());
                    } else {
                        updateShelfLifeWipExpirationDate(inventoryRecord, now);
                    }

                    TcmTransaction transactionOutRecord = new TcmTransaction();
                    BeanUtils.copyProperties(inventoryRecord, transactionOutRecord, "transactionSn", "workOrder");
                    if(req.isFromAPI()) {
                        transactionOutRecord = temperatureControlledMaterialDAO.getTcmTransactionRecordByTransactionSn(session,
                                ((inventoryRecord!= null && inventoryRecord.getTransactionSn() != null) ?inventoryRecord.getTransactionSn() : 0L), buList);
                        if(transactionOutRecord == null) {
                            continue;
                        }
                    } else if(record.getTcmTransaction() != null) {
                        BeanUtils.copyProperties(record.getTcmTransaction(), transactionOutRecord);
                    } else if(isNull(req.getCreatingInventory()) || !req.getCreatingInventory()) {
                        continue;
                    }
                    transactionOutRecord.setRoomTemperatureExpirationDate(null);
                    transactionOutRecord.setHandlingLifeExpirationDate(null);

                    TcmTransaction transactionRecord = new TcmTransaction();
                    BeanUtils.copyProperties(inventoryRecord, transactionRecord, "transactionSn", "workOrder");
                    transactionRecord.setRoomTemperatureExpirationDate(null);
                    transactionRecord.setHandlingLifeExpirationDate(null);
                    transactionRecord.setStatusType(invStatus.getStatus());
                    transactionRecord.setTcmTransactionPk(0L);
                    transactionRecord.setAllocationStatus(req.getAllocationStatus()); // Default null for inventory
                    transactionRecord.setInDate(now);
                    transactionRecord.setOutDate(transactionOutRecord.getOutDate());
                    transactionRecord.setToolNum(req.getToolNum());
                    transactionRecord.setRStatus("A");
                    transactionRecord.setStorageType(req.getStorageType());
                    transactionRecord.setStockRoomLocation(req.getStockRoomLocation());

                    ZNextId zNextIdTransactionSn = temperatureControlledMaterialDAO.getNext("TCM_TRANSACTION", req.getBusinessUnit(), "TRANSACTION_SN");
                    transactionRecord.setTransactionSn(zNextIdTransactionSn.getNextId());
                    transactionSnUpdatedValue = zNextIdTransactionSn.getNextId();
                    inventoryRecord.setTransactionSn(zNextIdTransactionSn.getNextId());
                    if(imTransactionOutList.size() == 0 || !imTransactionOutList.contains(transactionRecord.getInventoryItemNumber())) {
                        transactionSnList.add(zNextIdTransactionSn.getNextId());
                    }
                    //If remaining room minute passed from API then override, use system calculated value otherwise
                    if (canOverride && record.getRemainingRoomMinutes() != null) {
                        inventoryRecord.setRemainingRoomMinutes(record.getRemainingRoomMinutes());
                        transactionRecord.setRemainingRoomMinutes(record.getRemainingRoomMinutes());
                    } else {
                        Long outTime = 0L;

                        if (transactionOutRecord.getOutDate() != null && transactionRecord.getInDate()!= null) {
                            outTime = TimeUnit.MILLISECONDS.toMinutes(transactionRecord.getInDate().getTime() - transactionOutRecord.getOutDate().getTime());
                        }
                        Long remainingRoomMinutes = null;
                        if(!isNullorEmpty(req.getTransactionType()) && req.getTransactionType().equals(transactionTypeToUpdateMaterialAllocation)) {
                            remainingRoomMinutes = record.getRemainingRoomMinutes();
                        } else {
                            remainingRoomMinutes = inventoryRecord.getRemainingRoomMinutes() == null ? 0L : inventoryRecord.getRemainingRoomMinutes();
                        }
                        if (isNull(remainingRoomMinutes)) {
                            remainingRoomMinutes = 0L;
                        }
                        remainingRoomMinutes = remainingRoomMinutes - outTime;
                        if (remainingRoomMinutes < 0L) {
                            remainingRoomMinutes = 0L;
                        }
                        inventoryRecord.setRemainingRoomMinutes(remainingRoomMinutes);
                        transactionRecord.setRemainingRoomMinutes(remainingRoomMinutes);
                    }
//                    If "remaining handling life minutes" passed from API then override, use system calculated value otherwise
                    if (canOverride && !isNull(record.getRemainingHandlingLifeMinutes())) {
                        inventoryRecord.setRemainingHandlingLifeMinutes(record.getRemainingHandlingLifeMinutes());
                        transactionRecord.setRemainingHandlingLifeMinutes(record.getRemainingHandlingLifeMinutes());
                    } else {
                        long outTime = 0;
                        if (!isNull(transactionOutRecord.getOutDate()) && !isNull(transactionRecord.getInDate())) {
                            outTime = TimeUnit.MILLISECONDS.toMinutes(transactionRecord.getInDate().getTime() -
                                    transactionOutRecord.getOutDate().getTime());
                        }
                        Long remainingHandlingLifeMinutes;
                        if (transactionTypeToUpdateMaterialAllocation.equals(req.getTransactionType())) {
                            remainingHandlingLifeMinutes = record.getRemainingHandlingLifeMinutes();
                        } else {
                            remainingHandlingLifeMinutes = inventoryRecord.getRemainingHandlingLifeMinutes();
                        }
                        if (isNull(remainingHandlingLifeMinutes)) {
                            remainingHandlingLifeMinutes = 0L;
                        }
                        remainingHandlingLifeMinutes = remainingHandlingLifeMinutes - outTime;
                        if (remainingHandlingLifeMinutes < 0L) {
                            remainingHandlingLifeMinutes = 0L;
                        }
                        inventoryRecord.setRemainingHandlingLifeMinutes(remainingHandlingLifeMinutes);
                        transactionRecord.setRemainingHandlingLifeMinutes(remainingHandlingLifeMinutes);
                    }
                    if (record.getTransactionIn() != null && record.getTransactionIn() == false) {
                        transactionOutRecord.setToolNum("");
                        transactionOutRecord.setStockRoomLocation("");
                        inventoryRecord.setToolNum("");
                        inventoryRecord.setStockRoomLocation("");
                        transactionRecord.setLocationCode(req.getLocationCode());
                        inventoryRecord.setLocationCode(req.getLocationCode());
                    } else {
                        transactionRecord.setLocationCode("");
                        inventoryRecord.setLocationCode("");
                    }

                    List<Object> saveObjectList = new ArrayList<>();

                    if ("WorkOrder".equals(req.getTransactionType())) {
                        transactionRecord.setWorkOrder(record.getParentWorkOrder());
                    }

                    saveObjectList.add(transactionRecord);
                    if(isNull(req.getCreatingInventory()) || !req.getCreatingInventory()) {
                        saveObjectList.add(transactionOutRecord);
                    }
                    if ("WorkOrder".equals(req.getTransactionType())) {
                        if (session != null) {
                            temperatureControlledMaterialDAO.saveOrUpdateObjects(session, saveObjectList);
                        } else {
                            temperatureControlledMaterialDAO.saveOrUpdateObjects(saveObjectList);
                        }
                    } else {
                        if(session != null) {
                            temperatureControlledMaterialDAO.saveOrUpdateInvMastAuditAndTransaction(saveObjectList, inventoryRecord, session);
                        } else {
                            temperatureControlledMaterialDAO.saveOrUpdateInvMastAuditAndTransaction(saveObjectList, inventoryRecord);
                        }
                    }

                    completedInventoryRecords.add(inventoryRecord.getInventoryItemNumber() + (isNullorEmpty(inventoryRecord.getPartNumber()) ? "": inventoryRecord.getPartNumber()) );

                    TcmInventoryHist inventoryHistRecord = tcmInventoryDAO.getTCMInvetoryHistoryRecord(session, inventoryRecord.getInventoryItemNumber(), inventoryRecord.getBusinessUnit());
                    if (materialExpirSupOverrides != null) {
                        MaterialExpirSupOverride expirSupOverride = materialExpirSupOverrides.stream().filter(item -> item.getInventoryItemNumber().equals(inventoryHistRecord.getInventoryItemNumber())
                                && item.getModLinkPk() == null
                                && item.getModLinkRev() == null)
                                .findFirst()
                                .orElse(null);
                        if (expirSupOverride != null) {
                            if (!isNullorEmpty(expirSupOverride.getComments())) {
                                long mtsn = memoService.saveMemo(session, "G", expirSupOverride.getBusinessUnit(), expirSupOverride.getComments(), 0L);
                                expirSupOverride.setOverrideMtsn(mtsn);
                            }
                            expirSupOverride.setModLinkPk(transactionRecord.getTcmTransactionPk());
                            expirSupOverride.setBusinessUnit(transactionRecord.getBusinessUnit());
                            expirSupOverride.setDateApproved(transactionRecord.getDateRevised());
                        }
                    }
                } else {
                    invalidIntentoryItems.add(record.getInventoryItemNumber());
                }
            }

            List<ImMaterialAllocation> materialAllocationRecords = tcmInventoryDAO.getMaterialAllocationByWorkOrderTransactionSn(session, (record.getWorkOrder() == null) ? record.getParentWorkOrder() : record.getWorkOrder(), record.getTransactionSn(), req.getBusinessUnit());
            if (!isNullorEmpty(req.getTransactionType())
                    && req.getTransactionType().equals(transactionTypeToUpdateMaterialAllocation)) {

                //Cooler Expiration Date Update
                for (ImMaterialAllocation materialAllocationRecord : materialAllocationRecords) {
                    if (transactionSnUpdatedValue != 0 && (!isNull(record.getInventoryItemNumber()) && record.getInventoryItemNumber().equals(materialAllocationRecord.getInventoryItemNumber()))) {
                        materialAllocationRecord.setTransactionSn(transactionSnUpdatedValue);
                    }
                    if (!isNullorEmpty(req.getStorageType())) {
                        if (inventoryRecord.getCoolerLifeMinutes() != null
                                && materialAllocationRecord.getRemainingCoolerMinutes() != null
                                && req.getStorageType().equals(storageTypeToUpdateMaterialAllocation)) {

                            Calendar cal = Calendar.getInstance();
                            Date updatedCoolerExpirationDate = now;
                            cal.setTime(updatedCoolerExpirationDate);
                            cal.add(Calendar.MINUTE, materialAllocationRecord.getRemainingCoolerMinutes().intValue());
                            Date result = cal.getTime();
                            materialAllocationRecord.setCoolerExpirationDate(result);
                        }
                        if(req.getStorageType().equals("FREEZER")){
                            //room temp expiration date from TC_Transact also needs to be cleared
                            materialAllocationRecord.setCoolerExpirationDate(null);
                        }
                    }
                    if (isNullorEmpty(reasonCode)) {
                        materialAllocationRecord.setReasonCode(reasonCode);
                    }
                }
                tcmInventoryDAO.saveOrUpdateObjects(session, materialAllocationRecords);
            }
        }
        if (materialExpirSupOverrides != null) {
            tcmInventoryDAO.saveMaterialExpirSubOverrideObjects(session, materialExpirSupOverrides.stream().filter(item -> item.getModLinkPk() != null).collect(Collectors.toList()));
        }
        TcmTransactionSnListResponseDTO response = new TcmTransactionSnListResponseDTO(transactionSnList);
        if (!isNull(req.getTransactionOutDTO())) {
            if (isNull(req.getTransactionOutDTO().getTransactionDate())) {
                req.getTransactionOutDTO().setTransactionDate(now);
            }
            TcmTransactionSnListResponseDTO transactionOutResponse = saveTcmTransactionOutRecord(req.getTransactionOutDTO());
            response.setTransactionOutSnList(transactionOutResponse.getTransactionSnList());
        }
        if (transactionSnList.size() > 0) {
            response.setTransactionPkList(tcmInventoryDAO.getTransactionPkList(session, transactionSnList, buList));
        }
        response.setInvalidInventoryItems(invalidIntentoryItems);
        return response;
    }

    private String getContainerAppendAlphaFromNumber(long num) {
        String result = "";
        while (num > 0) {
            long rem = num % 26;
            num /= 26;
            rem--;
            if (rem < 0) {
                rem += 26;
            }
            result = ("" + (char) ('A' + rem)) + result;
            if (rem == 25) {
                num--;
            }
        }
        return result;
    }

    public GetInventoryRecordForTransactionOutResponseDTO splitInventoryItemTransactionIn(SplitInventoryItemTransactionInRequestDTO req) throws SQLException {
        GetInventoryRecordForTransactionOutResponseDTO response = new GetInventoryRecordForTransactionOutResponseDTO();
        List<String> buList = new ArrayList<>();
        buList.add(req.getBusinessUnit());
        List<IMInventoryTransactionRecordDTO> iMInventoryTransactionRecordList = new ArrayList<>();
        List<String> withParentBuList = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        TcmInventory inventoryRecord = new TcmInventory();
        TcmTransaction transactionOutRecord = new TcmTransaction();

        if (req.getInventory() != null) {
            inventoryRecord = tcmInventoryDAO.getTCMInventoryRecord(withParentBuList, req.getInventory().getPartNumber(), req.getInventory().getInventoryItemNumber(), "A");
            if(isNull(inventoryRecord)) {
                response.setMessage("Entered Inventory Number is invalid.");
                return response;
            }
            if(isNull(req.getInventory().getTcmTransaction()) || isNullorEmpty(req.getInventory().getTcmTransaction().getInventoryItemNumber())) {
                BeanUtils.copyProperties(req.getInventory(), transactionOutRecord, "workOrder");
            }
            //BeanUtils.copyProperties(req.getInventory(), inventoryRecord);
            if (req.getInventory().getTcmTransaction() != null) {
                BeanUtils.copyProperties(req.getInventory().getTcmTransaction(), transactionOutRecord, "workOrder");
            }
        }

        if (req.getSplitNumber() > 0) {
            List<TcmInventory> inventoryList = tcmInventoryDAO.getSplittedInventoryList(req.getInventory().getBusinessUnit(), 
                    req.getInventory().getInventoryItemNumber());
            
            long alreadyUsedAlphabet;
            String alreadyUsedContainer;
            if(ListUtils.isListNullOrEmpty(inventoryList)) {
                alreadyUsedAlphabet = 0L;
                alreadyUsedContainer = inventoryRecord.getContainer();
            } else {
                List<String> containerList = inventoryList.stream().map(inventory -> inventory.getContainer()).collect(Collectors.toList());
                
                containerList.sort((str1, str2) -> {
                    if(str1.length() != str2.length()){
                        return str1.length() - str2.length();
                    }

                    return str1.compareTo(str2);
                });
                
                String currentContainer = containerList.get(containerList.size()-1);
                alreadyUsedAlphabet = currentContainer.charAt(currentContainer.length() - 1) - 'A' + 1L;
                alreadyUsedContainer = currentContainer.substring(0, currentContainer.length()-1);
            }
            for (long i = 1; i <= req.getSplitNumber(); i++) {
                TcmInventory newInventoryRecord = new TcmInventory();
                IMInventoryTransactionRecordDTO iMInventoryTransactionRecord = new IMInventoryTransactionRecordDTO();
                BeanUtils.copyProperties(inventoryRecord, newInventoryRecord, "initialContainerQty");
                newInventoryRecord.setTcmInventoryPk(0L);
                newInventoryRecord.setDateRevised(dateUtils.getCurrentUTCDate());
                newInventoryRecord.setRevisedBy(userInfo.getLoginId());
                newInventoryRecord.setContainer(alreadyUsedContainer + getContainerAppendAlphaFromNumber(i + alreadyUsedAlphabet));
                newInventoryRecord.setInventoryItemNumber(newInventoryRecord.getLotCode() + "/" + newInventoryRecord.getContainer());
                newInventoryRecord.setParentInventoryItemNumber(inventoryRecord.getInventoryItemNumber());

                TcmTransaction newTransactionOut = new TcmTransaction();
                BeanUtils.copyProperties(transactionOutRecord, newTransactionOut, "transactionSn", "workOrder");
                BeanUtils.copyProperties(newInventoryRecord, newTransactionOut, "transactionSn", "workOrder");
                ZNextId zNextIdTransactionSn = temperatureControlledMaterialDAO.getNext("TCM_TRANSACTION", req.getBusinessUnit(), "TRANSACTION_SN");
                newTransactionOut.setTransactionSn(zNextIdTransactionSn.getNextId());
                newInventoryRecord.setTransactionSn(zNextIdTransactionSn.getNextId());
                newTransactionOut.setRStatus("A");
                newTransactionOut.setTcmTransactionPk(0);

                BeanUtils.copyProperties(newInventoryRecord, iMInventoryTransactionRecord);
                iMInventoryTransactionRecord.setTcmTransaction(newTransactionOut);
                iMInventoryTransactionRecordList.add(iMInventoryTransactionRecord);
            }
            IMInventoryTransactionRecordDTO originIMInventoryTransactionRecord = new IMInventoryTransactionRecordDTO();
            inventoryRecord.setContainer(inventoryRecord.getContainer());
            transactionOutRecord.setContainer(inventoryRecord.getContainer());
            inventoryRecord.setDateRevised(dateUtils.getCurrentUTCDate());
            inventoryRecord.setRevisedBy(userInfo.getLoginId());

            BeanUtils.copyProperties(inventoryRecord, originIMInventoryTransactionRecord);
            originIMInventoryTransactionRecord.setTcmTransaction(transactionOutRecord);
            iMInventoryTransactionRecordList.add(originIMInventoryTransactionRecord);
            List<IMInventoryTransactionRecordDTO> inventoryRecordList = new ArrayList<>();
            List<String> businessUnits = new ArrayList<>(buList);
            businessUnits.addAll(withParentBuList);

            iMInventoryTransactionRecordList.forEach(inventoryItem -> {
                IMInventoryTransactionRecordDTO inventoryRecordData = new IMInventoryTransactionRecordDTO();
                BeanUtils.copyProperties(inventoryItem, inventoryRecordData);

                GItemMaster item = itemDAO.getItemMaster(inventoryItem.getPartNumber(), businessUnits);
                inventoryRecordData.setPartDesc(item.getPartDesc());
                inventoryRecordList.add(inventoryRecordData);
            });

            response.setInventoryList(inventoryRecordList);
        }
        return response;
    }

    public TCMInventoryListResponseDTO getInventoryItemNumberRecords(GetInventoryRecordForTransactionOutRequestDTO req) throws Exception {
        List<String> buList = new ArrayList<>();
        buList.add(req.getBusinessUnit());
        List<String> withParentBuList = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        List<TCMInventoryRecordDTO> inventoryRecordList = new ArrayList<>();
        TCMInventoryListResponseDTO response = new TCMInventoryListResponseDTO();
        boolean success = true;

        inventoryRecordList = temperatureControlledMaterialDAO.getInventoryItemNumberRecords(
                req.getInventoryItemNumber(), buList, withParentBuList);

        if (inventoryRecordList.isEmpty()) {
            success = false;
            response.setMessage("PLEASE_ENTER_A_VALID_INVENTORY_ITEM_NUMBER");
        }
        if (success == true) {
            response.setInventoryRecords(inventoryRecordList);
        }
        return response;
    }

    public InvAndInStatusResponseDTO getInvAndInInventoryStatuses(BaseRequestDTO request) {
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        return temperatureControlledMaterialDAO.getInvAndInInventoryStatuses(businessUnitList);
    }

    public TcmBondingMaterialLabelDTO getBondingMaterialInformation(TcmBondingMaterialLabelInformationRequestDTO req) throws SQLException {
        List<String> buList = new ArrayList<>();
        buList.add(req.getBusinessUnit());
        List<String> withParentBuList = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        return temperatureControlledMaterialDAO.getBondingMaterialInformation(req.getTransactionSn(), buList, withParentBuList, userInfo.getDefaultSiteCode());
    }

    public ReportResponseDTO generateBondingMaterialLabel(TcmBondingMaterialLabelInformationRequestDTO request) throws JRException, IOException, Exception {
        ReportResponseDTO response = new ReportResponseDTO();
        String webAppContextPath = context.getRealPath("");
        GBusinessUnit bu = businessUnitDao.getGBusinessUnit(request.getBusinessUnit());
        String compiledReportFilePath = "";
        if (bu.getUseCode39Extended().equals("F")) {
            compiledReportFilePath = webAppContextPath + "WEB-INF" + File.separator + "reports" + File.separator + "materialLabelReport" + File.separator + "BondingMaterialLabelReport.jasper";
        } else {
            compiledReportFilePath = webAppContextPath + "WEB-INF" + File.separator + "reports" + File.separator + "materialLabelReport" + File.separator + "BondingMaterialLabelReportWithExtended.jasper";
        }
        if (request.getTransactionSnList() != null && !request.getTransactionSnList().isEmpty()) {
            response = generateMultipleBondingMaterialLabelInSingleReport(compiledReportFilePath, request);
        } else {
            response = generateBondingMaterialLabelReport(compiledReportFilePath, request);
        }
        return response;
    }

    public Pair<String, JasperPrint> fillBondingMaterialLabel(String compiledReportFilePath, TcmBondingMaterialLabelInformationRequestDTO request) throws IOException, JRException, IllegalArgumentException, IllegalAccessException, SQLException {
        List<BondingMaterialLabel> labelContents = new ArrayList<>();
        TcmBondingMaterialLabelDTO bondingMaterialInfo = this.getBondingMaterialInformation(request);
        BondingMaterialLabel label = new BondingMaterialLabel();

        label.setLotCode(isNullorEmpty(bondingMaterialInfo.getLotCode()) ? "-" : bondingMaterialInfo.getLotCode());
        if(bondingMaterialInfo.getSupplier() == null || bondingMaterialInfo.getSupplier().equals("")) {
            label.setManufacturer(request.getBusinessUnit());
        }
        else {
            if(bondingMaterialInfo.getSiteCode() == null || bondingMaterialInfo.getSiteCode().equals(userInfo.getDefaultSiteCode())) {
                label.setManufacturer(bondingMaterialInfo.getSupplier());
            }
            else {
                label.setManufacturer(bondingMaterialInfo.getSupplier() + "-" + bondingMaterialInfo.getSiteCode());
            }
        }
        label.setPartNumber(isNullorEmpty(bondingMaterialInfo.getPartNumber()) ? "-" : bondingMaterialInfo.getPartNumber());
        label.setInventoryStatus(isNullorEmpty(bondingMaterialInfo.getInventoryStatus()) ? "-"
                : bondingMaterialInfo.getInventoryStatus() +"/"+bondingMaterialInfo.getInvStatDescription());
        label.setAllocationStatus((isNullorEmpty(bondingMaterialInfo.getAllocationStatus()) ? "-"
                : bondingMaterialInfo.getAllocationStatus() +"/"+bondingMaterialInfo.getAllocDescription()));
        label.setInventoryItemNumber(isNullorEmpty(bondingMaterialInfo.getInventoryItemNumber()) ? "-" : bondingMaterialInfo.getInventoryItemNumber());
        DateFormat df = new SimpleDateFormat("MM/dd/yyyy HH:mm");
        String dateOfInventory = "-";
        if (!isNull(bondingMaterialInfo.getDateOfInventory())) {
            dateOfInventory = df.format(getTimeZoneConvertedDate(bondingMaterialInfo.getDateOfInventory()));
        }
        label.setDateOfInventory(dateOfInventory);
        df = new SimpleDateFormat("MM/dd/yyyy HH:mm");
        label.setRoomTemperatureExpirationDate("-");
        String roomTemperatureExpirationDate = "-";
        if (bondingMaterialInfo.getRoomTemperatureExpirationDate() != null) {
            roomTemperatureExpirationDate = df.format(getTimeZoneConvertedDate(bondingMaterialInfo.getRoomTemperatureExpirationDate()));
        }
        label.setRoomTemperatureExpirationDate(roomTemperatureExpirationDate);
        label.setExpirationDate(roomTemperatureExpirationDate);
        label.setContainer(isNullorEmpty(bondingMaterialInfo.getContainer()) ? "-" : bondingMaterialInfo.getContainer());
        label.setDescription(isNullorEmpty(bondingMaterialInfo.getPartDesc()) ? "-" : bondingMaterialInfo.getPartDesc());
        Date printDate = dateUtils.getCurrentUTCDate();
        label.setDate(df.format(getTimeZoneConvertedDate(printDate)));
        label.setPreReleaseNumber(isNullorEmpty(bondingMaterialInfo.getPreReleaseNumber()) ? "-" : bondingMaterialInfo.getPreReleaseNumber());
        label.setReceiverDisposition(isNullorEmpty(bondingMaterialInfo.getReceiverDisposition()) ? "-" : bondingMaterialInfo.getReceiverDisposition());
        String dateReceiverComplete = "-";
        if(bondingMaterialInfo.getDateReceiverCompleted() != null){
            dateReceiverComplete = df.format(getTimeZoneConvertedDate(bondingMaterialInfo.getDateReceiverCompleted()));
        }
        label.setDateReceiverCompleted(dateReceiverComplete);
        label.setInspectedBy(isNullorEmpty(bondingMaterialInfo.getInspectedBy()) ? "-" : bondingMaterialInfo.getInspectedBy());
        String inTransactionDate = "-";
        if(bondingMaterialInfo.getInDate() != null){
            inTransactionDate = df.format(getTimeZoneConvertedDate(bondingMaterialInfo.getInDate()));
        }
        label.setInTransactionDate(inTransactionDate);
        String outTransactionDate = "-";
        if(bondingMaterialInfo.getOutDate() != null){
            outTransactionDate = df.format(getTimeZoneConvertedDate(bondingMaterialInfo.getOutDate()));
        }
        label.setOutTransactionDate(outTransactionDate);
        df = new SimpleDateFormat("MM/dd/yyyy");
        String shelfLifeExpirationDate = "-";
        if(bondingMaterialInfo.getShelfLifeExpirationDate() != null){
            shelfLifeExpirationDate = df.format(bondingMaterialInfo.getShelfLifeExpirationDate());
        }
        label.setShelfLifeExpirationDate(shelfLifeExpirationDate);
        label.setCertificateNumber(isNullorEmpty(bondingMaterialInfo.getCertificateNumber()) ? "-" : bondingMaterialInfo.getCertificateNumber());
        Double minimumWarmUpMinutues = 0.0;
        if (bondingMaterialInfo.getMinimumWarmUpMinutes() != null) {
            minimumWarmUpMinutues = bondingMaterialInfo.getMinimumWarmUpMinutes().doubleValue();
        }
        label.setMinimumWarmUpMinutes(Double.toString(minimumWarmUpMinutues) + " minutes");

        label.setRemainingHandlingLifeMinutes(bondingMaterialInfo.getRemainingHandlingLifeMinutes() == null ? "-" : bondingMaterialInfo.getRemainingHandlingLifeMinutes().toString());
        df = new SimpleDateFormat("MM/dd/yyyy HH:mm");
        if(bondingMaterialInfo.getStorageLifeExpirationDate() != null){
            Date date = new Date(bondingMaterialInfo.getStorageLifeExpirationDate().getTime()+ 86340000);
            String storageLifeExpirationDate = df.format(getTimeZoneConvertedDate(date));
            label.setStorageLifeExpirationDate(storageLifeExpirationDate);
        }else{
            label.setStorageLifeExpirationDate("-");
        }
        label.setRemainingContainerQty(label.getRemainingQuantity());

        try{
            Date minDate = dateUtils.addOrSubtractSeconds(bondingMaterialInfo.getOutDate(), minimumWarmUpMinutues.intValue()*60);
            df = new SimpleDateFormat("MM/dd/yyyy HH:mm");
            label.setMinDate(df.format(getTimeZoneConvertedDate(minDate)));
        } catch(Exception e) {
            label.setMinDate("-");
        }
        String qrCodeString = "";
        qrCodeString += "PN:" + label.getPartNumber() + "; ";
        qrCodeString += "RR:" + label.getLotCode() + "; ";
        qrCodeString += "SN:" + label.getContainer() + "; ";
        qrCodeString += "INV:" + label.getInventoryItemNumber() + "; ";
        qrCodeString += "EXPIR:" + label.getExpirationDate() + "; ";
        String remainingRoomMinutes = "0";
        if (bondingMaterialInfo.getRemainingRoomMinutes() != null){
            remainingRoomMinutes = bondingMaterialInfo.getRemainingRoomMinutes().toString();
        }
        qrCodeString += "R/T S/L:" + remainingRoomMinutes + " Min";
        //label.setQrCode(materialLabelInfo.etQrCode());
        label.setQrCode(qrCodeString);
        label.setWorkOrder(isNullorEmpty(bondingMaterialInfo.getWorkOrder()) ? "-" : bondingMaterialInfo.getWorkOrder());

        String poNumber = "-";
        if (!isNullorEmpty(bondingMaterialInfo.getPoNumber())) {
            poNumber = bondingMaterialInfo.getPoNumber() + "/" + bondingMaterialInfo.getPoLineNumber();
        }
        label.setPoNumber(poNumber);

        label.setReceiverNumber(isNullorEmpty(bondingMaterialInfo.getReceiverNumber()) ? "-" : bondingMaterialInfo.getReceiverNumber());

        df = new SimpleDateFormat("MM/dd/yyyy");
        String dateOfManufacture = "-";
        if(bondingMaterialInfo.getDateOfManufacture() != null) {
            dateOfManufacture = df.format(bondingMaterialInfo.getDateOfManufacture());
        }
        label.setDateOfManufacture(dateOfManufacture);

        String dateOfReceipt = "-";
        if(bondingMaterialInfo.getDateOfReceipt() != null) {
            dateOfReceipt = df.format(bondingMaterialInfo.getDateOfReceipt());
        }
        label.setDateOfReceipt(dateOfReceipt);

        String accumulatedTime = "-";
        if (!isNull(bondingMaterialInfo.getRoomLifeMinutes()) && !isNull(bondingMaterialInfo.getRemainingRoomMinutes())) {
            BigDecimal accumulatedTimeInBigDecimal = (bondingMaterialInfo.getRoomLifeMinutes().subtract(bondingMaterialInfo.getRemainingRoomMinutes()));
            accumulatedTime = accumulatedTimeInBigDecimal.toString() + " minutes(" +
                    (accumulatedTimeInBigDecimal.divide(BigDecimal.valueOf(60),1, BigDecimal.ROUND_HALF_EVEN)) + " hours)";
        }
        label.setAccumulatedTime(accumulatedTime);

        label.setRoomLifeMinutes(isNull(bondingMaterialInfo.getRoomLifeMinutes()) ? "-" : bondingMaterialInfo.getRoomLifeMinutes().toString());
        label.setMaterialHandlingMinutes(isNull(bondingMaterialInfo.getMaterialHandlingMinutes()) ? "-" : bondingMaterialInfo.getMaterialHandlingMinutes().toString());
        label.setLocationCode(isNullorEmpty(bondingMaterialInfo.getLocationCode()) ? "-" : bondingMaterialInfo.getLocationCode());
        label.setTransactionSN(isNull(bondingMaterialInfo.getTransactionSN()) ? "-" : bondingMaterialInfo.getTransactionSN().toString());

        String comment = tcmInventoryMasterService.getMemoHtmlForTCM(bondingMaterialInfo.getCommentMtsn(), request.getBusinessUnit());
        label.setComments(isNullorEmpty(comment) ? "-" : comment);

        if(!isNull(bondingMaterialInfo.getRequalificationLimit())){
            label.setRequalificationLimit(String.valueOf(bondingMaterialInfo.getRequalificationLimit().longValue()));
        }else{
           label.setRequalificationLimit("");
        }

        if(!isNull(bondingMaterialInfo.getRequalificationPerformed())){
            label.setRequalificationPerformed(String.valueOf(bondingMaterialInfo.getRequalificationPerformed().longValue()));
        }else{
            label.setRequalificationPerformed("0");
        }

        if(!isNull(bondingMaterialInfo.getHandlingLifeMinutes())){
            label.setHandlingLifeMinutes(String.valueOf(bondingMaterialInfo.getHandlingLifeMinutes().longValue()));
        } else{
            label.setHandlingLifeMinutes("-");
        }

        df = new SimpleDateFormat("MM/dd/yyyy HH:mm");
        if(!isNull(bondingMaterialInfo.getHandlingLifeExpirationDate())) {
            label.setHandlingLifeExpirationDate(df.format(bondingMaterialInfo.getHandlingLifeExpirationDate()));
        } else{
            label.setHandlingLifeExpirationDate("-");
        }

        if(!isNull(bondingMaterialInfo.getRemainingQuantity())){
            label.setRemainingQuantity(String.valueOf(bondingMaterialInfo.getRemainingQuantity().longValue()));
        } else{
            label.setRemainingQuantity("-");
        }

        labelContents.add(label);
        JRBeanCollectionDataSource bondingMaterialLabelDataSource = new JRBeanCollectionDataSource(labelContents);
        Map parameters = new HashMap();
        parameters.put("labelData", bondingMaterialLabelDataSource);
        long start = System.currentTimeMillis();
        JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters, bondingMaterialLabelDataSource);
        System.out.println("Report filling time : " + (System.currentTimeMillis() - start));

        return new Pair<>(label.getInventoryItemNumber(), jasperPrint);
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

    public ValidateResponseDTO warningOverdueFreezerOrCoolerCalibrations(GtToolNumRequestDTO request) throws SQLException{
        ValidateResponseDTO response = new ValidateResponseDTO();
        response.setValid(true);
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        ImSetup imSetup = temperatureControlledMaterialDAO.getImSetupByRevision(temperatureControlledMaterialDAO.getMaxImSetupRevision(request.getBusinessUnit()), request.getBusinessUnit());
        if(!ValidationType.Off.getText().equals(imSetup.getToolNumValidate())){
            Calendar currentDate = Calendar.getInstance();
            currentDate.setTime(dateUtils.getCurrentUTCDate());
            List<TcmValidateToolNumberDTO> tcmValidateToolNumberList = new ArrayList<>();
            tcmValidateToolNumberList = gtMasterDAO.getGtMasterWithGtPreventMaintenance(request.getToolNum(), businessUnitList);
            for(TcmValidateToolNumberDTO record : tcmValidateToolNumberList){
                if ( ( record.getCalDueDate() != null && record.getCalDueDate().compareTo(currentDate.getTime()) == -1 ) ||
                     ( record.getPmDueDate() != null && record.getPmDueDate().compareTo(currentDate.getTime()) == -1 ) ) {
                    response.setValid(false);
                    response.setMessage("THE_ASSET_NUMBER_ENTERED_IS_OVERDUE_FOR_CALIBRATION_AND_OR_PREVENTIVE_MAINTENANCE");
                    break;
                }
            }
        }
        return response;
    }

    public ValidateResponseDTO validateAssetNumber(String assetNumber, String businessUnit) {
        ValidateResponseDTO response = new ValidateResponseDTO();
        response.setValid(true);
        ImSetup imSetup = temperatureControlledMaterialDAO.getImSetupByRevision(temperatureControlledMaterialDAO.getMaxImSetupRevision(businessUnit), businessUnit);
        if(("T".equals(imSetup.getReqToolNum()) || ValidationType.Validation.getText().equals(imSetup.getToolNumValidate())) && isNullorEmpty(assetNumber)) {
            response.setValid(false);
            response.setMessage("TOOL_NUM_REQUIRED");
            return response;
        } else if(ValidationType.Off.getText().equals(imSetup.getToolNumValidate())) {
            return response;
        } else if(ValidationType.NullAllow.getText().equals(imSetup.getToolNumValidate())) {
            if(isNullorEmpty(assetNumber)) {
                return response;
            } else {
                if(isNull(gtMasterDAO.getGtMaster(businessUnit, assetNumber))) {
                    response.setValid(false);
                    if("T".equals(imSetup.getReqToolNum())) {
                        response.setMessage("ASSET_NUMBER_INVALID");
                    } else {
                        response.setMessage("ASSET_NUMBER_INVALID_AND_NOT_EMPTY");
                    }
                }
                return response;
            }
        } else if(ValidationType.Lookup.getText().equals(imSetup.getToolNumValidate())) {
            if(isNull(gtMasterDAO.getGtMaster(businessUnit, assetNumber))) {
                response.setValid(false);
                response.setMessage("ASSET_NUMBER_WARN");
            }
            return response;
        } else {
            if(isNull(gtMasterDAO.getGtMaster(businessUnit, assetNumber))) {
                response.setValid(false);
                response.setMessage("ASSET_NUMBER_INVALID");
            }
            return response;
        }
    }

    private String validateImSetupRecord(ImSetup imSetup) {
        String errorMessage = "";
        if (!isNullorEmpty(imSetup.getMatlOverConsNotifTemplate())) {
            errorMessage = validationService.validateNotificationTemplate(imSetup.getMatlOverConsNotifTemplate(), "TCM", imSetup.getBusinessUnit(), ValidationType.NullAllow);
        }

        return errorMessage;
    }

    public ReportResponseDTO generateMultipleBondingMaterialLabelInSingleReport(String compiledReportFilePath, TcmBondingMaterialLabelInformationRequestDTO request) throws JRException, SQLException, IOException, IllegalAccessException {
        List<JasperPrint> reportListToPrint = new ArrayList();
        for (String transactionSn : request.getTransactionSnList()) {
            request.setTransactionSn(transactionSn);
            JasperPrint jasperPrint = fillBondingMaterialLabel(compiledReportFilePath, request).getValue();
            if(jasperPrint != null) {
                reportListToPrint.add(jasperPrint);
            }
        }
        ReportResponseDTO response = new ReportResponseDTO();
        String fileName = "TransactionOut";
        reportService.exportToPdf(reportListToPrint, response,  fileName + ".pdf");
        return response;
    }

    public ReportResponseDTO generateBondingMaterialLabelReport(String compiledReportFilePath, TcmBondingMaterialLabelInformationRequestDTO request) throws JRException, SQLException, IOException, IllegalAccessException {
        JasperPrint jasperPrint = fillBondingMaterialLabel(compiledReportFilePath, request).getValue();
        ReportResponseDTO response = new ReportResponseDTO();
        String fileName = "TransactionOut";
        reportService.exportToPdf(jasperPrint, response,  fileName + ".pdf");
        return response;
    }

    public ReportResponseDTO generateViewAllocationsLabel(WOMaterialInfoRequestDTO request) throws Exception {
        ReportResponseDTO response = new ReportResponseDTO();
        String webAppContextPath = context.getRealPath("");
        String compiledReportFilePath = webAppContextPath + "WEB-INF" + File.separator + "reports" + File.separator + "viewAllocationsLabel" + File.separator + "ViewAllocationsLabel.jasper";

        if (request.getParentWorkOrderList() != null && !request.getParentWorkOrderList().isEmpty()) {
            request.setParentWorkOrderList(request.getParentWorkOrderList().stream().distinct().collect(Collectors.toList()));
            response = generateMultipleViewAllocationsLabelInSingleReport(compiledReportFilePath, request);
        }
        return response;
    }

    public ReportResponseDTO generateMultipleViewAllocationsLabelInSingleReport(String compiledReportFilePath, WOMaterialInfoRequestDTO request) throws Exception {
        List<JasperPrint> reportListToPrint = new ArrayList();
        for (String workOrder : request.getParentWorkOrderList()) {
            request.setParentWorkOrder(workOrder);
            JasperPrint jasperPrint = fillViewAllocationsLabel(compiledReportFilePath, request);
            if(jasperPrint != null) {
                reportListToPrint.add(jasperPrint);
            }
        }
        ReportResponseDTO response = new ReportResponseDTO();
        String fileName = "viewAllocation".equals(request.getScreenName()) ? "ViewAllocations" : "MaterialAllocations";
        reportService.exportToPdf(reportListToPrint, response,  fileName + ".pdf");
        return response;
    }

    public JasperPrint fillViewAllocationsLabel(String compiledReportFilePath, WOMaterialInfoRequestDTO request) throws Exception {

        ViewAllocationResponseDTO label = new ViewAllocationResponseDTO();
        if(request.getScreenName() != null && (request.getScreenName().equals("materialAllocation") || request.getScreenName().equals("viewAllocation"))) {
            label = woRelationService.getMaterialInfoForMaterialAllocationReport( request.getParentWorkOrder(),
                    "A".equals(request.getrStatus()));
        } else {
            label = woRelationService.getMaterialInfo( request.getParentWorkOrder(),
                    "A".equals(request.getrStatus()));
        }

        if (!isNull(label.getUtc())) {
            label.setUtc(dateUtils.convertToBuTimeZone(label.getUtc(), userInfo.getTimeZoneInfo().getTimeZone()));
        }

        if (label.getEarliestNonCuredAt() != 0L) {
            label.setEarliestNonCuredDate(dateUtils.convertToBuTimeZone(new Date(label.getEarliestNonCuredAt()),
                    userInfo.getTimeZoneInfo().getTimeZone()));
        } else {
            label.setEarliestNonCuredDate(null);
        }

        Boolean childAssociationExists = false;
        if (!label.getChildrenWO().isEmpty()) {
            for (ViewAllocationsChildResponseDTO child : label.getChildrenWO()) {
                if (!isNull(child.getRoomExpiresAt())) {
                    child.setRoomExpiresAt(dateUtils.convertToBuTimeZone(child.getRoomExpiresAt(),
                            userInfo.getTimeZoneInfo().getTimeZone()));
                }

                if (!childAssociationExists && child.getWorkOrder() != null) {
                    childAssociationExists = true;
                }
            }
        }

        Map parameters = new HashMap();

        parameters.put("partNumber", label.getPartNumber());
        parameters.put("workOrder", label.getWorkOrder());
        parameters.put("utc", label.getUtc());
        parameters.put("earliestNonCuredDate", label.getEarliestNonCuredDate());
        parameters.put("earliestHandlingExpireDate", label.getEarliestHandlingExpireDate());
        parameters.put("earliestShelfExpireDate", label.getEarliestShelfExpireDate());
        parameters.put("cured", label.isCured());
        parameters.put("childAssociationExists", childAssociationExists);

        JRBeanCollectionDataSource childrenWO = new JRBeanCollectionDataSource(label.getChildrenWO());
        parameters.put("children", childrenWO);



        long start = System.currentTimeMillis();
        JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters, new JREmptyDataSource());
        System.out.println("Report filling time : " + (System.currentTimeMillis() - start));
        return jasperPrint;
    }

    public ReportResponseDTO generateWorkOrderRelationsLabel(WOMaterialInfoRequestDTO request) throws Exception {
        ReportResponseDTO response = new ReportResponseDTO();
        String webAppContextPath = context.getRealPath("");
        String compiledReportFilePath = webAppContextPath + "WEB-INF" + File.separator + "reports" + File.separator + "viewAllocationsLabel" + File.separator + "ViewAllocationsLabel.jasper";

        JasperPrint jasperPrint = fillViewAllocationsLabel(compiledReportFilePath, request);
        String fileName = request.getParentWorkOrder();
        reportService.exportToPdf(jasperPrint, response,  fileName + ".pdf");
        return response;
    }

    public TcmExcludedLocationCodeResponseDTO getExcludedLocationCodeList(TcmExcludedLocationCodeRequestDTO req) {
        TcmExcludedLocationCodeResponseDTO response = new TcmExcludedLocationCodeResponseDTO();
        response.setLocateCodeList(temperatureControlledMaterialDAO.getExcludedLocationCodeList(req.getBusinessUnit(), req.getRevision()));
        return response;
    }

    public TcmHostInventoryListResponseDTO getTcmHostInventoryList(QueryRequestDTO req) throws Exception  {

        TcmHostInventoryListResponseDTO response = new TcmHostInventoryListResponseDTO();
        QueryOptionsDTO qOptions = queryService.processQuery(req.getQueryType(), req.getConditions());
        List<GLotTransactions> hostInvList = temperatureControlledMaterialDAO.getGLotTransactionsList(qOptions, userInfo.getBusinessUnit());
        response.setTcmHostInventoryList(hostInvList);

        return response;
    }

    //If any warning is already added for current inventory record, then set "dependsOnNextWarning = true" for previous warning.
    //And if current warning type is "Hard Prevent", then remove previously added soft warning for current inventory record.
    public void modifyPreviousWarnings(List<GetInventoryRecordForTransactionOutResponseDTO> invalidInventoryList, boolean takeConfirmation) {
        if(!invalidInventoryList.isEmpty()) {
            invalidInventoryList.get(invalidInventoryList.size()-1).setDependsOnNextWarning(true);
        }
        if(!takeConfirmation) {
            while(!invalidInventoryList.isEmpty() && invalidInventoryList.get(invalidInventoryList.size()-1).isDependsOnNextWarning()) {
                invalidInventoryList.remove(invalidInventoryList.size()-1);
            }
        }
    }

    public GetInventoryRecordListForTransactionRequestDTO reqParamForTcmTransactionValidation(GetInventoryRecordForTransactionOutRequestDTO req, String loginId) {
        GetInventoryRecordListForTransactionRequestDTO reqParam = new GetInventoryRecordListForTransactionRequestDTO();
        reqParam.setTransactionType(req.getTransactionType());
        List<GetInventoryRecordForTransactionOutRequestDTO> reqList = new ArrayList<>();
        reqList.add(req);
        reqParam.setRecordsToFetchInventoryList(reqList);
        reqParam.setBusinessUnit(req.getBusinessUnit());
        reqParam.setLoginId(loginId);
        return reqParam;
    }

    public GetInventoryRecordListForTransactionResponseDTO isTransactionOutValid(GetInventoryRecordForTransactionOutResponseDTO req) throws Exception {
        GetInventoryRecordListForTransactionResponseDTO response = new GetInventoryRecordListForTransactionResponseDTO();
        for (IMInventoryTransactionRecordDTO imInventoryTransactionRecordDTO: req.getInventoryList()) {
            GetInventoryRecordListForTransactionRequestDTO reqParamForValidation = reqParamForTcmTransactionValidation(
                    new GetInventoryRecordForTransactionOutRequestDTO(imInventoryTransactionRecordDTO.getInventoryItemNumber(),
                            imInventoryTransactionRecordDTO.getWorkOrder(), req.getTransactionType(), imInventoryTransactionRecordDTO.getPartNumber(),
                             req.getBusinessUnit()), req.getLoginId());
            response = getInventoryRecordForTransactionOut(reqParamForValidation);
            if (!isNullorEmpty(response.getMessage())) {
                return response;
            }
        }
        return response;
    }

    public GetInventoryRecordListForTransactionResponseDTO isTransactionInValid(SaveTcmTransactionInRecordRequestDTO req) throws Exception {
        GetInventoryRecordListForTransactionResponseDTO response = new GetInventoryRecordListForTransactionResponseDTO();
        for (IMInventoryTransactionRecordDTO imInventoryTransactionRecordDTO: req.getInventoryList()) {
            GetInventoryRecordListForTransactionRequestDTO reqParamForValidation = reqParamForTcmTransactionValidation(
                    new GetInventoryRecordForTransactionOutRequestDTO(imInventoryTransactionRecordDTO.getInventoryItemNumber(),
                            imInventoryTransactionRecordDTO.getWorkOrder(), req.getTransactionType(),
                            imInventoryTransactionRecordDTO.getPartNumber(),
                             req.getBusinessUnit()), req.getLoginId());
            response = getInventoryRecordForTransactionIn(reqParamForValidation);
            if (!isNullorEmpty(response.getMessage())) {
                return response;
            }
        }
        return response;
    }

    public String getActualMessage(GetInventoryRecordForTransactionOutResponseDTO data) {
        String message = data.getMessage();
        if ("THE_REMAINING_MECHANICAL_LIFE_MINUTES_IS_LESS_THAN_THE_MECHANICAL_LIFE_WARNING_MINUTES_WARN".equals(data.getMessage())) {
            message = message.replace("1", "(" + data.getRemainingRoomMinutes() + ")");
            message = message.replace("2", "(" + data.getRoomLifeWarningMinutes() + ")");
        } else if ("THE_REMAINING_COOLER_MINUTE_IS_LESS_THAN_THE_COOLER_LIFE_WARNING_MINUTES_WARN".equals(data.getMessage())) {
            message = message.replace("1", "(" + data.getRemainingCoolerMinutes() + ")");
            message = message.replace("2", "(" + data.getCoolerLifeWarningMinutes() + ")");
        } else {
            message = message.replace("1", "(" + data.getErrorValue() + ")");
        }
        return message;
    }

    public TcmTransactionSnListResponseDTO getInvalidTransactionInMessage(SaveTcmTransactionInRecordRequestDTO req) throws Exception {
        TcmTransactionSnListResponseDTO response = new TcmTransactionSnListResponseDTO();
        GetInventoryRecordListForTransactionResponseDTO isTransactionInValid = isTransactionInValid(req);
        if (!isNullorEmpty(isTransactionInValid.getMessage())) {
            response.setMessage(PropertyUtil.getString(isTransactionInValid.getMessage()));
            return response;
        }
        String message = prepareInvalidMessage(isTransactionInValid);
        if (!isNullorEmpty(message)) {
            response.setMessage(message);
        }
        return response;
    }

    public TcmTransactionSnListResponseDTO getInvalidTransactionOutMessage(GetInventoryRecordForTransactionOutResponseDTO req) throws Exception {
        TcmTransactionSnListResponseDTO response = new TcmTransactionSnListResponseDTO();
        GetInventoryRecordListForTransactionResponseDTO isTransactionOutValid = isTransactionOutValid(req);
        if (!isNullorEmpty(isTransactionOutValid.getMessage())) {
            response.setMessage(PropertyUtil.getString(isTransactionOutValid.getMessage()));
            return response;
        }

        String message = prepareInvalidMessage(isTransactionOutValid);
        if (!isNullorEmpty(message)) {
            response.setMessage(message);
        }

        return response;
    }

    public String prepareInvalidMessage(GetInventoryRecordListForTransactionResponseDTO data) {
        String message = null;
        if (!ListUtils.isListNullOrEmpty(data.getInvalidInventoryList())) {
            message = "";
            for (GetInventoryRecordForTransactionOutResponseDTO inventoryRecordForTransactionOutResponseDTO: data.getInvalidInventoryList()) {
                String actualMessage = getActualMessage(inventoryRecordForTransactionOutResponseDTO);
                message = message.concat(actualMessage);
                message = message.concat("\n");
            }
        }
        return message;
    }

    private List<String> getSecurityGroups(String loginId, String businessUnit) {
        return securityDAO.getSecurityGroups(loginId, businessUnit)
                .stream().map(rec -> rec.getSecurityGroup()).collect(Collectors.toList());
    }
}
