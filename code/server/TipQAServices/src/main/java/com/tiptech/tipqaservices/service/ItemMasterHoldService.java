// LINT_TAG 8BBF3F063C38A3DD46228A149C3F74D9CAE9CE21B29B1B3E78EDE31696E86F54
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.ItemDAO;
import com.tiptech.tipqadatamodel.dao.ItemMasterHoldDAO;
import com.tiptech.tipqadatamodel.domain.GItemMasterHold;
import com.tiptech.tipqadatamodel.domain.GItemMasterHoldAudit;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqaservices.dto.CreateOrUpdateItemMasterHoldRequestDTO;
import com.tiptech.tipqaservices.dto.ItemMasterHoldListResponseDTO;
import com.tiptech.tipqaservices.dto.ItemMasterHoldRequestDTO;
import com.tiptech.tipqaservices.dto.ItemMasterHoldResponseDTO;
import com.tiptech.tipqaservices.util.DebugUtility;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

import java.lang.reflect.InvocationTargetException;
import java.sql.SQLException;
import java.util.List;

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import static java.util.Objects.isNull;

@Service(value = "ItemMasterHoldService")
@Scope("singleton")
public class ItemMasterHoldService {
    
    @Autowired
    ItemMasterHoldDAO itemMasterHoldDAO;

    @Autowired
    private BusinessUnitService businessUnitService;
    
    @Autowired
    private ItemDAO itemDAO;

    @Autowired
    private UserInfo userInfo;
    
    @Autowired
    private DateUtils dateUtils;
    
    @Autowired
    private MemoService memoService;
    
    final static Logger logger = LogManager.getLogger(ItemMasterHoldService.class);
    
    public ItemMasterHoldResponseDTO getItemMasterOnHold(ItemMasterHoldRequestDTO req) throws Exception {
        if (isNull(req) || isNull(req.getHoldCheck())){
            throw new IllegalArgumentException(DebugUtility.objToString(req, ItemMasterHoldRequestDTO.class));
        }
        ItemMasterHoldResponseDTO response = new ItemMasterHoldResponseDTO();

        List<String> businessUnits = businessUnitService.getBusinessUnitList(req.getBusinessUnit());    
        GItemMasterHold holdRecord = itemMasterHoldDAO.getItemMasterOnHold(req.getPartNumber(), businessUnits);
        response.setgItemMasterHold(holdRecord);
        
        boolean isOnHold = false;
        if (!isNull(holdRecord)){
            switch(req.getHoldCheck()) {
                case CLOSEWORKORDER: isOnHold = "T".equalsIgnoreCase(holdRecord.getHoldWoClose());
                    break;
                case ASSIGNSERIALS: isOnHold = "T".equalsIgnoreCase(holdRecord.getHoldSnAssign());
                    break;
                case COMPLETECONFIGURATION: isOnHold = "T".equalsIgnoreCase(holdRecord.getHoldCompleteConfig());
                    break;
                case DEVICEAPPROVAL: isOnHold = "T".equalsIgnoreCase(holdRecord.getHoldDeviceApproval());
                    break;
                case ADDLOWERCONFIGURATION: isOnHold = "T".equalsIgnoreCase(holdRecord.getHoldConfigLower());
                    break;
                case INTERNALSERIALS: isOnHold = "T".equalsIgnoreCase(holdRecord.getHoldInternalSn());
                    break;
                case SCANTOSTOCK: isOnHold = "T".equalsIgnoreCase(holdRecord.getHoldScanStock());
                    break;
                case TESTINSPECTION: isOnHold = "T".equalsIgnoreCase(holdRecord.getHoldTestInspect());
                    break;
                case COMPLETEIPINSPECTION: isOnHold = "T".equalsIgnoreCase(holdRecord.getHoldCompleteInspect());
                    break;
                case COMPLETERIINSPECTION: isOnHold = "T".equalsIgnoreCase(holdRecord.getHoldRiInspect());
                    break;
                case GIVEWARNING: isOnHold = "T".equalsIgnoreCase(holdRecord.getPartIsOnHold());
                    break;
              case COMPLETESFEOPERATION: isOnHold = "T".equalsIgnoreCase(holdRecord.getHoldCompleteSfeOperation());
                    break;
                case BEGINIPINSPECTION: isOnHold = "T".equalsIgnoreCase(holdRecord.getHoldBeginInspect());
                    break;
                case BEGINRIINSPECTION: isOnHold = "T".equalsIgnoreCase(holdRecord.getHoldBeginRiInspect());
                    break;
                case BEGINSFEOPERATION: isOnHold = "T".equalsIgnoreCase(holdRecord.getHoldBeginSfeOperation());
                    break;                    
                default:  
                    String err = "Unknown Hold Type was passed into getItemMasterOnHold(). Type = " + req.getHoldCheck().toString();
                    logger.error(err);
                    throw new Exception(err);
            }
        }
        response.setIsOnHold(isOnHold);
        return response;
    };
    
    
    public ItemMasterHoldListResponseDTO getItemMasterHoldList(ItemMasterHoldRequestDTO req){
        ItemMasterHoldListResponseDTO response = new ItemMasterHoldListResponseDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(req.getBusinessUnit());    
        List<GItemMasterHold> holdRecordList = itemMasterHoldDAO.getItemMasterHoldList(req.getPartNumber(), businessUnits);
        if(!isNull(holdRecordList) && !holdRecordList.isEmpty()){
            holdRecordList.get(0).setHighestRecord("T");
        }
        response.setgItemMasterHoldList(holdRecordList);
        return response;
    }
    
    public ItemMasterHoldListResponseDTO getItemMasterHoldAuditList(ItemMasterHoldRequestDTO req){
        ItemMasterHoldListResponseDTO response = new ItemMasterHoldListResponseDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(req.getBusinessUnit());    
        List<GItemMasterHoldAudit> holdRecordAuditList = itemMasterHoldDAO.getItemMasterHoldAuditList(req.getHoldsn(), businessUnits);
        response.setgItemMasterHoldAuditList(holdRecordAuditList);
        return response;
    }
    
    public CreateOrUpdateItemMasterHoldRequestDTO createOrUpdateItemMaster(CreateOrUpdateItemMasterHoldRequestDTO req) throws IllegalAccessException, InvocationTargetException, SQLException, Exception{
        CreateOrUpdateItemMasterHoldRequestDTO response = new CreateOrUpdateItemMasterHoldRequestDTO();
        GItemMasterHold request = req.getgItemMasterHold();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(req.getgItemMaster().getBusinessUnit());
//        if(!isNullorEmpty(request.getNcType()) && !isNullorEmpty(request.getNcSupplier())){
        if(!isNull(req.getgItemMaster().getBusinessUnit()) || req.getOperationType().equals("RELEASE")){
            GItemMasterHold itemMasterHoldRecord = null;
            long GItemMasterHoldPkTemp = 0;
            if(req.isIsUpdating() || req.getOperationType().equals("RELEASE")){
                if(req.getOperationType().equals("RELEASE")){
                    itemMasterHoldRecord = itemMasterHoldDAO.getItemMasterHoldList(req.getgItemMaster().getPartNumber(), businessUnitList).get(0);
                }
                else{
                    itemMasterHoldRecord = itemMasterHoldDAO.getItemMasterHoldRecord(request.getHoldsn(), request.getBusinessUnit(), request.getgItemMasterHoldPk());
                    if(itemMasterHoldRecord == null){
                        response.setMessage("ITEM_MASTER_HOLD_RECORD_NOT_FOUND");
                        response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                        return response;
                    }else{
                        GItemMasterHoldPkTemp = itemMasterHoldRecord.getgItemMasterHoldPk();
    //                    request.setRevision(itemMasterRecord.getR);
                    }
                }

            }else if(req.isIsCreating()){
                itemMasterHoldRecord = new GItemMasterHold();
            }
            if(isNullorEmpty(response.getMessage()) && (itemMasterHoldRecord != null)){          

                if(req.isIsCreating() && req.getOperationType().equals("HOLD")){
                    BeanUtils.copyProperties(request, itemMasterHoldRecord, PropertyHelper.getNullPropertyNames(request));
                    this.initializeOrUpdateItemMasterHold(itemMasterHoldRecord);
                    req.getgItemMaster().setPartIsOnHold("T");
                    req.getgItemMaster().setDateModified(dateUtils.getCurrentUTCDate());
                    req.getgItemMaster().setWhoModified(userInfo.getLoginId());
                    this.updateHoldMemoText(itemMasterHoldRecord);
                    itemMasterHoldDAO.saveOrUpdateItemMasterHold(itemMasterHoldRecord, true);
                    itemDAO.saveOrUpdateItemMasterWithAudit(req.getgItemMaster(), null);
                    response.setgItemMaster(req.getgItemMaster());
                }
                else if(req.isIsUpdating() || req.getOperationType().equals("RELEASE")){
                    if(GItemMasterHoldPkTemp != 0){
                        itemMasterHoldRecord.setgItemMasterHoldPk(GItemMasterHoldPkTemp);
                    }
                    if(req.getOperationType().equals("RELEASE")){
                        itemMasterHoldRecord.setWhoReleased(userInfo.getLoginId());
                        itemMasterHoldRecord.setDateReleased(dateUtils.getCurrentUTCDate());
                        itemMasterHoldRecord.setActiveHold("F");
                        itemMasterHoldRecord.setPartIsOnHold("F");
                        itemMasterHoldRecord.setRevision(itemMasterHoldRecord.getRevision() + 1);
                        itemMasterHoldRecord.setDateModified(dateUtils.getCurrentUTCDate());
                        itemMasterHoldRecord.setWhoModified(userInfo.getLoginId());
                        itemMasterHoldDAO.saveOrUpdateItemMasterHold(itemMasterHoldRecord, false);
                        req.getgItemMaster().setPartIsOnHold("F");
                        req.getgItemMaster().setDateModified(dateUtils.getCurrentUTCDate());
                        req.getgItemMaster().setWhoModified(userInfo.getLoginId());
                        itemDAO.saveOrUpdateItemMasterWithAudit(req.getgItemMaster(), null);
                        response.setgItemMaster(req.getgItemMaster());
                        return response;
                    }
                    else{
                        String[] excludedProperties = {"dateModified","dateHeld","dateReleased","isUpdating","isCreating","isTextRevised","isAttachmentRevised"};
                        boolean canSave = (PropertyHelper.isModified(itemMasterHoldRecord, request, false, excludedProperties) || request.getIsAttachmentRevised().equals("T") || request.getIsTextRevised().equals("T"));
                        if(canSave){
                            BeanUtils.copyProperties(request, itemMasterHoldRecord, PropertyHelper.getNullPropertyNames(request));
                            itemMasterHoldRecord.setRevision(itemMasterHoldRecord.getRevision() + 1);
                            itemMasterHoldRecord.setDateModified(dateUtils.getCurrentUTCDate());
                            itemMasterHoldRecord.setWhoModified(userInfo.getLoginId());
                            this.updateHoldMemoText(itemMasterHoldRecord);
                            itemMasterHoldDAO.saveOrUpdateItemMasterHold(itemMasterHoldRecord, false);
                            return response;
                        }
                    }

                }
            }
        }else{
            response.setMessage("BUSINESS_UNIT_BLANK");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }

        return response;
    }
    
    private void initializeOrUpdateItemMasterHold(GItemMasterHold gItemMasterHold) throws SQLException{
        gItemMasterHold.setDateModified(dateUtils.getCurrentUTCDate());
        gItemMasterHold.setWhoModified(userInfo.getLoginId());
        gItemMasterHold.setWhoHeld(userInfo.getLoginId());
        gItemMasterHold.setDateHeld(dateUtils.getCurrentUTCDate());
        gItemMasterHold.setRevision(1);
        gItemMasterHold.setActiveHold("T");
        gItemMasterHold.setPartIsOnHold("T");
        
    }
    
    private void updateHoldMemoText(GItemMasterHold gItemMasterHold) {
        if(gItemMasterHold.getIsTextRevised().equalsIgnoreCase("T")){
            gItemMasterHold.setReasonForHoldMtsn(memoService.saveMemo("G", gItemMasterHold.getBusinessUnit(), gItemMasterHold.getMemoText(), gItemMasterHold.getReasonForHoldMtsn()));
        }
    }
}
