package com.tiptech.tipqaweb.service;
import com.tiptech.tipqadatamodel.dao.DeviceApprovalDAO;
import com.tiptech.tipqadatamodel.domain.SnLowerLevel;
import com.tiptech.tipqadatamodel.domain.SnSetup;
import com.tiptech.tipqadatamodel.domain.SnUpperLevel;
import com.tiptech.tipqadatamodel.dto.DeviceApprovalRequestDTO;
import com.tiptech.tipqadatamodel.dto.DeviceApprovalResponseDTO;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

/**
 *
 * @author rjw
 */
@Service
@Scope("singleton")
public class DeviceApprovalService {
    @Autowired
    private DeviceApprovalDAO deviceApprovalDAO;
    private int indentLevel;
    private SnSetup snSetup;

    public DeviceApprovalService() {
        indentLevel = 0;
    } 
    
    private static boolean nullOrEmpty(String s) {
        return s == null || s.isEmpty();
    }

    private static String getIndent(int rowLevel) {
        StringBuilder sb = new StringBuilder();   
        sb.append(" | ");
        for (int i = 1; i < rowLevel; i++) {
            sb.append(" | ");
        }       
       return sb.toString();
    }

    private static String getExcept(int rowLevel, String msg) {
        StringBuilder sb = new StringBuilder();
        sb.append(getIndent(rowLevel));
        sb.append("**** EXCEPTION [").append(msg).append("] ****");
       return sb.toString();
    }
    
    public List<String> loadDeviceHistory(SnUpperLevel snUpperLevel) throws SQLException {
        List<String> resultList = new ArrayList();
        StringBuilder sbMsg = new StringBuilder(200);
        if (indentLevel > 1) {
            sbMsg.append(getIndent(indentLevel));
        }
        if (!snUpperLevel.getUlSerialNumber().isEmpty()) {
            sbMsg.append(" SN: ").append(snUpperLevel.getUlSerialNumber());
        }
        sbMsg.append(" PN: ").append(snUpperLevel.getUlPartNumber());
        sbMsg.append(" Lot Code: ").append(snUpperLevel.getUlLotCode());
        sbMsg.append(" Date Code: ").append(snUpperLevel.getUlDateCode());
        sbMsg.append(" Heat Code: ").append(snUpperLevel.getUlHeatCode());
        sbMsg.append(" Trace Code: ").append(snUpperLevel.getUlTraceCode());
        sbMsg.append(" Work Order: ").append(snUpperLevel.getWorkOrder());
        sbMsg.append(" Receiver: ").append(snUpperLevel.getUlReceiverNumber());
// not sure if these are needed, think from Lower level only. So they'd have
//  to be passed as params        
//        sbMsg.append(" Design Rev: ").append(snUpperLevel.getul());
//        sbMsg.append(" Build Rev: ").append(snUpperLevel.getul());
//        sbMsg.append(" Cust Code: ").append(snUpperLevel.getul());
        if (snUpperLevel.getDeviceApproved().equalsIgnoreCase("T")) {
            sbMsg.append("*** APPROVED ***");
        } else {
            sbMsg.append("*** UNAPPROVED ***");            
        }
        resultList.add(sbMsg.toString());
        
        sbMsg.setLength(0);
        List<SnLowerLevel> snLowerLevelList = deviceApprovalDAO.getSnLowerLevel(snUpperLevel);
        if (snSetup.getEnableLowerQaConfirm().equalsIgnoreCase("T")) {
            search: {
                for (SnLowerLevel snLowerLevel : snLowerLevelList){
                    if (!snLowerLevel.getQaConfirmed().equalsIgnoreCase("T")) {
                       sbMsg.append(getExcept(indentLevel, "UNCONFIRMED LOWER LEVEL CONFIGURATION RECORDS: There are lower level records in the Traceable Configuration that have not been Confirmed."));
                       resultList.add(sbMsg.toString());
                       break search;
                    }
                }
            }
        }
        
        indentLevel = indentLevel + 1;        
        return resultList;
    }
    
    public DeviceApprovalResponseDTO getDeviceApproval(DeviceApprovalRequestDTO aRequest) throws SQLException {
        String businessUnit = aRequest.getBusinessUnit();
        List<SnUpperLevel> snUpperLevelList = deviceApprovalDAO.getSnUpperLevel(aRequest);
        SnUpperLevel snUpperLevel;
        
        StringBuilder sbDeviceInfo = new StringBuilder(200);
        sbDeviceInfo.append("Part Number ").append(aRequest.getPartNumber());
        if (!nullOrEmpty(aRequest.getSerialNumber())) {
            sbDeviceInfo.append(" / Serial Number ").append(aRequest.getSerialNumber());            
        }
        if (!nullOrEmpty(aRequest.getLotCode())) {
            sbDeviceInfo.append(" / Lot Code ").append(aRequest.getLotCode());            
        }
        if (!nullOrEmpty(aRequest.getDateCode())) {
            sbDeviceInfo.append(" / Date Code ").append(aRequest.getDateCode());            
        }
        if (!nullOrEmpty(aRequest.getHeatCode())) {
            sbDeviceInfo.append(" / Heat Code ").append(aRequest.getHeatCode());            
        }
        if (!nullOrEmpty(aRequest.getTraceCode())) {
            sbDeviceInfo.append(" / Trace Code ").append(aRequest.getTraceCode());            
        }
        if (!nullOrEmpty(aRequest.getOrderNum())) {
            sbDeviceInfo.append(" / Work Order ").append(aRequest.getOrderNum());            
        }
        
        List<String> resultList = new ArrayList();
        DeviceApprovalResponseDTO responseDTO = new DeviceApprovalResponseDTO();
        responseDTO.setCanApprove(Boolean.FALSE);
        if (snUpperLevelList == null ) {
            responseDTO.setDeviceApproved(Boolean.FALSE);
            responseDTO.setIsConfigComplete(Boolean.FALSE);
            responseDTO.setDeviceHistoryExists(Boolean.FALSE);
            resultList.add("*** DEVICE HISTORY NOT FOUND ***");
            resultList.add(sbDeviceInfo.toString());
            responseDTO.setResults(resultList);
            return responseDTO;
        } else {
            snUpperLevel = snUpperLevelList.get(0);
            responseDTO.setDeviceApproved(snUpperLevel.getDeviceApproved().equalsIgnoreCase("T"));
            responseDTO.setIsConfigComplete(snUpperLevel.getIsConfigComplete().equalsIgnoreCase("T"));
            responseDTO.setDeviceHistoryExists(Boolean.TRUE);
            if (aRequest.getCheckException() && responseDTO.getDeviceApproved()) {
                resultList.add("*** DEVICE HISTORY WAS ALREADY APPROVED ***");            
                resultList.add(sbDeviceInfo.toString());
                responseDTO.setResults(resultList);
                return responseDTO;
            }
        }        
        
        // If we're still here we need to start looking for the details and see
        //  if this can be approved or there are warnings
        if (responseDTO.getDeviceHistoryExists() && !responseDTO.getDeviceApproved()) {
            snSetup = deviceApprovalDAO.getSnSetup(businessUnit);
            List<String> resultHist = loadDeviceHistory(snUpperLevel);
            
//            SnSetup snSetup = deviceApprovalDAO.getSnSetup(businessUnit);
//            Boolean snUniquePartSerial = snSetup.getSnUniqueOrSnPn().equalsIgnoreCase("P");
//            Boolean showAllNC = snSetup.getShowAllNcViewConfig().equalsIgnoreCase("T"); //25542
//            Boolean removeFailChainChildRecs = snSetup.getRemoveFailChainChildRecs().equalsIgnoreCase("T");            
            resultList.addAll(resultHist);
            responseDTO.setResults(resultList);            
        }        
        return responseDTO;
    }
    
}
