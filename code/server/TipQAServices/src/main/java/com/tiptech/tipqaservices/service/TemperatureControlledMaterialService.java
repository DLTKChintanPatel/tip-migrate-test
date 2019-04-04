// LINT_TAG 443876DC4F96113A2EB12D9DE55E6F3DA4156830582DA3DB034D72D6961E1605
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.SecurityDAO;
import com.tiptech.tipqadatamodel.dao.TcmInventoryDAO;
import com.tiptech.tipqadatamodel.dao.TemperatureControlledMaterialDAO;
import com.tiptech.tipqadatamodel.domain.ImSetup;
import com.tiptech.tipqadatamodel.domain.TCMInventoryStatus;
import com.tiptech.tipqadatamodel.domain.TcmInventory;
import com.tiptech.tipqadatamodel.domain.TcmInventoryHist;
import com.tiptech.tipqadatamodel.domain.TcmPwadmin;
import com.tiptech.tipqadatamodel.domain.TcmTransaction;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.IMInventoryTransactionRecordDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.GetInventoryRecordForTransactionOutRequestDTO;
import com.tiptech.tipqaservices.dto.GetInventoryRecordForTransactionOutResponseDTO;
import com.tiptech.tipqaservices.dto.ImSetupListResponseDTO;
import com.tiptech.tipqaservices.dto.SaveImSetupRequestDTO;
import java.io.IOException;
import java.security.InvalidParameterException;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Calendar;
import java.util.List;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.BeanUtils;
import org.springframework.context.annotation.Scope;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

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
    private UserInfo userInfo;
    
    @Autowired
    private SecurityDAO securityDAO;
    
    @Autowired
    private TcmInventoryDAO tcmInventoryDAO;

    @Autowired
    private TemperatureControlledMaterialDAO temperatureControlledMaterialDAO;

    public ImSetupListResponseDTO getImSetupRevisionList(BaseRequestDTO req) {
        ImSetupListResponseDTO response = new ImSetupListResponseDTO();
        List<String> buList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        response.setImSetupList(temperatureControlledMaterialDAO.getImSetupRevisionList(buList));
        return response;
    }

    public SaveImSetupRequestDTO saveImSetup(SaveImSetupRequestDTO req) throws SQLException, InvalidParameterException, IOException {
        SaveImSetupRequestDTO response = new SaveImSetupRequestDTO();
        List<String> buList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        ImSetup imSetup = req.getImSetup();
        imSetup.setRevision(temperatureControlledMaterialDAO.getMaxImSetupRevision(req.getBusinessUnit()) + 1);
        imSetup.setImSetupPk(0L);
        imSetup.setBusinessUnit(req.getBusinessUnit());
        imSetup.setRevisedBy(userInfo.getLoginId());
        imSetup.setRevisionDate(dateUtils.getCurrentDBDate());
        if(!StringHelper.isNullorEmpty(req.getCommentText())) {
            imSetup.setCommentsMtsn(memoService.saveMemoHtml("TCM", req.getBusinessUnit(), req.getCommentText(), null));
        }
        temperatureControlledMaterialDAO.saveObject(imSetup);
        response.setImSetup(temperatureControlledMaterialDAO.getImSetupByRevision(imSetup.getRevision(), buList));
        return response;
    }
    
    // TODO: WIP; work order integration remain
    public GetInventoryRecordForTransactionOutResponseDTO getInventoryRecordForTransactionOut(GetInventoryRecordForTransactionOutRequestDTO req) throws Exception {
        List<String> buList = new ArrayList<>();
        buList.add(req.getBusinessUnit());
        List<String> withParentBuList = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        List<IMInventoryTransactionRecordDTO> inventoryRecordList = temperatureControlledMaterialDAO.getInventoryRecordForTransactionOut(
                req.getInventoryItemNumber(), buList, withParentBuList);
        GetInventoryRecordForTransactionOutResponseDTO response = new GetInventoryRecordForTransactionOutResponseDTO();
        boolean success = true;
        TcmPwadmin pwadmin = securityDAO.getPwadmin(userInfo.getSecurityGroups(), req.getBusinessUnit(), TcmPwadmin.class);
        if (inventoryRecordList.isEmpty()) {
            success = false;
            response.setMessage("PLEASE_ENTER_A_VALID_INVENTORY_ITEM_NUMBER");
        } else {
            for (IMInventoryTransactionRecordDTO record : inventoryRecordList) { // only one record
                TCMInventoryStatus invStatus = temperatureControlledMaterialDAO.getInventoryStatus(record.getInventoryStatus(), buList);
                if (invStatus.isPreventCheckOut() == true) {
                    success = false;
                    response.setMessage("THE_INVENTORY_ITEMS_INVENTORY_STATUS_1_IS_SET_TO_PREVENT_CHECKOUT");
                    response.setErrorValue(invStatus.getTitle());
                    break;
                }
                if (invStatus.isPreReleaseState() == true && StringHelper.isNullorEmpty(record.getPreReleaseNumber())) {
                    success = false;
                    response.setMessage("THE_INVENTORY_ITEMS_INVENTORY_STATUS_1_IS_SET_TO_A_PRERELEASE_STATE_AND_NO_PRERELEASE_NUMBER_IS_RECORDED");
                    response.setErrorValue(invStatus.getTitle());
                    break;
                }
                if (invStatus.isPreReleaseState() == true && "F".equals(pwadmin.getAllowPreReleaseCheckOut())) {
                    success = false;
                    response.setMessage("THE_INVENTORY_ITEMS_INVENTORY_STATUS_1_IS_SET_TO_A_PRERELEASE_STATE_AND_YOU_DO_NOT_HAVE_PERMISSION_TO_CHECK_OUT_PRERELEASE_MATERIAL");
                    response.setErrorValue(invStatus.getTitle());
                    break;
                }
                if (invStatus.isInActive() == true || invStatus.isActive() == false || !"INV".equals(invStatus.getStatus())) {
                    success = false;
                    response.setMessage("THE_INVENTORY_ITEMS_INVENTORY_STATUS_1_IS_SET_TO_INACTIVE_AND_CANNOT_BE_CHECKEDOUT");
                    response.setErrorValue(invStatus.getTitle());
                    break;
                }
                Calendar compareDate = Calendar.getInstance();
                compareDate.setTime(dateUtils.getCurrentDBDate());
                compareDate.add(Calendar.DATE, record.getShelfLifeWarningDays() == null ? 0 : record.getShelfLifeWarningDays().intValue());
                if (record.getShelfLifeExpirationDate().compareTo(compareDate.getTime()) == -1) {
                    response.setTakeConfirmation(true);
                    response.setMessage("THE_INVENTORY_ITEM_NUMBER_SHELF_LIFE_EXPIRATION_DATE_HAS_EXPIRED_OR_IS_NEAR_EXPIRATION");
                    break;
                }
            }
        }
        if (success == true) {
            response.setInventoryList(inventoryRecordList);
        }
        return response;
    }
    
    public BaseDTO saveTcmTransactionOutRecord(GetInventoryRecordForTransactionOutResponseDTO req) throws SQLException {
        List<String> buList = new ArrayList<>();
        buList.add(req.getBusinessUnit());
        List<IMInventoryTransactionRecordDTO> records = req.getInventoryList();
        for(IMInventoryTransactionRecordDTO record : records) {
            TCMInventoryStatus invStatus = temperatureControlledMaterialDAO.getInventoryStatus(record.getInventoryStatus(), buList);
            TcmInventory inventoryRecord = tcmInventoryDAO.getTCMInventoryRecord(buList, record.getInventoryItemNumber(), "A");
            TcmTransaction transactionRecord = new TcmTransaction();
            inventoryRecord.setInventoryStatus(req.getInventoryStatus());
            inventoryRecord.setRevisedBy(userInfo.getLoginId());
            inventoryRecord.setDateRevised(dateUtils.getCurrentDBDate());
            inventoryRecord.setRevision(inventoryRecord.getRevision() + 1);
            BeanUtils.copyProperties(inventoryRecord, transactionRecord);
            Calendar roomTemperatureExpirationDate = Calendar.getInstance();
            roomTemperatureExpirationDate.setTime(dateUtils.getCurrentDBDate());
            roomTemperatureExpirationDate.add(Calendar.DATE, inventoryRecord.getRemainingRoomMinutes().intValue());
            transactionRecord.setRoomTemperatureExpirationDate(roomTemperatureExpirationDate.getTime());
            transactionRecord.setStatusType(invStatus.getStatus());
            transactionRecord.setTcmTransactionPk(0L);
            transactionRecord.setAllocationStatus(req.getAllocationStatus()); // Default null for inventory
            TcmInventoryHist inventoryHist = new TcmInventoryHist();
            BeanUtils.copyProperties(inventoryRecord, inventoryHist);
            List<Object> saveObjectList = new ArrayList<>();
            saveObjectList.add(inventoryRecord);
            saveObjectList.add(inventoryHist);
            saveObjectList.add(transactionRecord);
            temperatureControlledMaterialDAO.saveOrUpdateObjects(saveObjectList);
        }
        return new BaseDTO();
    }
}
