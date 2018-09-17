package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.ItemMasterHoldDAO;
import com.tiptech.tipqadatamodel.domain.GItemMasterHold;
import com.tiptech.tipqaservices.dto.ItemMasterHoldListResponseDTO;
import com.tiptech.tipqaservices.dto.ItemMasterHoldRequestDTO;
import com.tiptech.tipqaservices.dto.ItemMasterHoldResponseDTO;
import com.tiptech.tipqaservices.util.DebugUtility;
import static java.util.Objects.isNull;
import java.util.List;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

@Service(value = "ItemMasterHoldService")
@Scope("singleton")
public class ItemMasterHoldService {
    
    @Autowired
    ItemMasterHoldDAO itemMasterHoldDAO;

    @Autowired
    private BusinessUnitService businessUnitService;
    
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
        response.setgItemMasterHoldList(holdRecordList);
        return response;
    }
}
