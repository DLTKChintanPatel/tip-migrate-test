package com.tiptech.tipqaweb.service;
import com.tiptech.tipqadatamodel.dao.DeviceApprovalDAO;
import com.tiptech.tipqadatamodel.domain.SnLowerLevel;
import com.tiptech.tipqadatamodel.domain.SnSetup;
import com.tiptech.tipqadatamodel.domain.SnUpperLevel;
import com.tiptech.tipqadatamodel.dto.DeviceApprovalNonconformDTO;
import com.tiptech.tipqadatamodel.dto.DeviceApprovalRequestDTO;
import com.tiptech.tipqadatamodel.dto.DeviceApprovalResponseDTO;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.List;
import java.util.Objects;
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
        indentLevel = 1;
    } 

    public DeviceApprovalResponseDTO approveDeviceApproval(DeviceApprovalRequestDTO aRequest) throws SQLException {
        //TODO: rjw - fill out stub method to mark Device as approved
        List<String> resultList = new ArrayList();
        DeviceApprovalResponseDTO responseDTO = new DeviceApprovalResponseDTO();
        responseDTO.setDeviceApproved(Boolean.TRUE);
        responseDTO.setIsConfigComplete(Boolean.TRUE);
        responseDTO.setDeviceHistoryExists(Boolean.TRUE);
        resultList.add("*** STUB METHOD: approveDeviceApproval ***");
        responseDTO.setResults(resultList);
        return responseDTO;        
    }

    public DeviceApprovalResponseDTO getDeviceApproval(DeviceApprovalRequestDTO aRequest) throws SQLException {
        String businessUnit = aRequest.getBusinessUnit();        
        SnUpperLevel snUpperLevel = deviceApprovalDAO.getSnUpperLevel(aRequest, false);
        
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
        if (snUpperLevel == null) {
            responseDTO.setDeviceApproved(Boolean.FALSE);
            responseDTO.setIsConfigComplete(Boolean.FALSE);
            responseDTO.setDeviceHistoryExists(Boolean.FALSE);
            resultList.add("*** DEVICE HISTORY NOT FOUND ***");
            resultList.add(sbDeviceInfo.toString());
            responseDTO.setResults(resultList);
            return responseDTO;
        } else {            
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
            List<String> resultHist = loadDeviceHistory(snUpperLevel, aRequest);
            
//            SnSetup snSetup = deviceApprovalDAO.getSnSetup(businessUnit);
//            Boolean snUniquePartSerial = snSetup.getSnUniqueOrSnPn().equalsIgnoreCase("P");
//            Boolean showAllNC = snSetup.getShowAllNcViewConfig().equalsIgnoreCase("T"); //25542
//            Boolean removeFailChainChildRecs = snSetup.getRemoveFailChainChildRecs().equalsIgnoreCase("T");            
            resultList.addAll(resultHist);
            responseDTO.setResults(resultList);            
        }
        
        
        return responseDTO;
    }
    
    private static boolean nullOrEmpty(String s) {
        return s == null || s.isEmpty();
    }
    
    private static String denull(String s) {
        if (s == null) {
            return "";
        } else {
            return s;
        }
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

    private SnUpperLevel convertLowerToUpper(SnLowerLevel snLowerLevel) {
        SnUpperLevel snUpperLevel = new SnUpperLevel();
        snUpperLevel.setBusinessUnit(snLowerLevel.getBusinessUnit());
        snUpperLevel.setUlPartNumber(snLowerLevel.getLlPartNumber());
        snUpperLevel.setUlSerialNumber(snLowerLevel.getLlSerialNumber());
        snUpperLevel.setUlsn(snLowerLevel.getLlUlsn());
        snUpperLevel.setUlLotCode(snLowerLevel.getLotCode());
        snUpperLevel.setUlDateCode(snLowerLevel.getDateCode());
        snUpperLevel.setUlHeatCode(snLowerLevel.getHeatCode());
        snUpperLevel.setUlTraceCode(snLowerLevel.getTraceCode());
        snUpperLevel.setDeviceApproved(null);
        
        return snUpperLevel;
    }
    
    private String getLineMessage(SnUpperLevel snUpperLevel) {
        StringBuilder sbMsg = new StringBuilder(200);
        if (indentLevel > 1) {
            sbMsg.append(getIndent(indentLevel));
        }
        if (!nullOrEmpty(snUpperLevel.getUlSerialNumber())) {
            sbMsg.append(" SN: ").append(snUpperLevel.getUlSerialNumber());
        }
        if (!nullOrEmpty(snUpperLevel.getUlPartNumber())) {
            sbMsg.append(" PN: ").append(snUpperLevel.getUlPartNumber());
        }
        if (!nullOrEmpty(snUpperLevel.getUlLotCode())) {
            sbMsg.append(" Lot Code: ").append(snUpperLevel.getUlLotCode());
        }
        if (!nullOrEmpty(snUpperLevel.getUlDateCode())) {
            sbMsg.append(" Date Code: ").append(snUpperLevel.getUlDateCode());
        }
        if (!nullOrEmpty(snUpperLevel.getUlHeatCode())) {
            sbMsg.append(" Heat Code: ").append(snUpperLevel.getUlHeatCode());
        }
        if (!nullOrEmpty(snUpperLevel.getUlTraceCode())) {
            sbMsg.append(" Trace Code: ").append(snUpperLevel.getUlTraceCode());
        }
        if (!nullOrEmpty(snUpperLevel.getWorkOrder())) {
            sbMsg.append(" Work Order: ").append(snUpperLevel.getWorkOrder());
        }
        if (!nullOrEmpty(snUpperLevel.getUlReceiverNumber())) {
            sbMsg.append(" Receiver: ").append(snUpperLevel.getUlReceiverNumber());
        }
// not sure if these are needed, think from Lower level only. So they'd have
//  to be passed as params        
//        sbMsg.append(" Design Rev: ").append(snUpperLevel.getul());
//        sbMsg.append(" Build Rev: ").append(snUpperLevel.getul());
//        sbMsg.append(" Cust Code: ").append(snUpperLevel.getul());
        if (!nullOrEmpty(snUpperLevel.getDeviceApproved())) {
            if (snUpperLevel.getDeviceApproved().equalsIgnoreCase("T")) {
                sbMsg.append(" *** APPROVED ***");
            } else {
                sbMsg.append(" *** UNAPPROVED ***");            
            }
        }
        return sbMsg.toString();
    }
    
    private List<String> loadDeviceHistory(SnUpperLevel snUpperLevel, DeviceApprovalRequestDTO aRequest) throws SQLException {
        List<String> resultList = new ArrayList();
        List<String> checkList; // = new ArrayList();
        SnUpperLevel lowerUpperLevel = new SnUpperLevel();
        DeviceApprovalRequestDTO newRequest = new DeviceApprovalRequestDTO();

        resultList.add(getLineMessage(snUpperLevel));
        
        if (!snUpperLevel.getIsConfigComplete().equalsIgnoreCase("T")) {
            resultList.add(getIndent(indentLevel) + "INCOMPLETE CONFIGURATION: The matching Upper Level Traceable Configuration has not been Completed.");
        }
        
        List<SnLowerLevel> snLowerLevelList = deviceApprovalDAO.getSnLowerLevel(snUpperLevel);
        
        checkList = checkLowerLevelConfirmed(snLowerLevelList);
        if (!checkList.isEmpty()) {
            resultList.addAll(checkList);
            checkList.clear();
        }
        
        checkList = checkNonconforms(snUpperLevel);
        if (!checkList.isEmpty()) {
            resultList.addAll(checkList);
            checkList.clear();
        }        
        
        for (SnLowerLevel snLowerLevel : snLowerLevelList){
            indentLevel = indentLevel + 1;
            if (snSetup.getActivateRevDiffCheck().equalsIgnoreCase("T") && 
                 snLowerLevel.getAllowRevDifference().equalsIgnoreCase("F") &&
                 !Objects.equals(snLowerLevel.getLlPartRevision(), snLowerLevel.getLlDesignRevision())) {
                checkList.add(getExcept(indentLevel, "REVISION MISMATCH: Lower Level Build Revision does not match Lower Level Design Revision."));
                resultList.addAll(checkList);
                checkList.clear();
            }
            
            // get from root request
            newRequest.setCheckException(aRequest.getCheckException());
            newRequest.setBusinessUnit(aRequest.getBusinessUnit());
            newRequest.setMasterBusinessUnit(aRequest.getMasterBusinessUnit());
            newRequest.setLoginId(aRequest.getLoginId());
            newRequest.setUseDeviceHistoryRecordsOnly(aRequest.getUseDeviceHistoryRecordsOnly());                     
            // override from lower
            newRequest.setPartNumber(snLowerLevel.getLlPartNumber());
            newRequest.setSerialNumber(snLowerLevel.getLlSerialNumber());
            newRequest.setHeatCode(snLowerLevel.getHeatCode());
            newRequest.setDateCode(snLowerLevel.getDateCode());
            newRequest.setLotCode(snLowerLevel.getLotCode());
            newRequest.setTraceCode(snLowerLevel.getTraceCode());
            newRequest.setOrderNum(snLowerLevel.getWorkOrder());            
            lowerUpperLevel = deviceApprovalDAO.getSnUpperLevel(newRequest, true);
            
            if (lowerUpperLevel == null) {
                lowerUpperLevel = convertLowerToUpper(snLowerLevel);
                resultList.add("");
                resultList.add(getLineMessage(lowerUpperLevel));
                checkList = checkNonconforms(lowerUpperLevel);
                resultList.addAll(checkList);
                checkList.clear();
            } else {
                checkList = loadDeviceHistory(lowerUpperLevel, newRequest);
                resultList.add("");
                resultList.addAll(checkList);
                checkList.clear();
            }
                
            indentLevel = indentLevel - 1;
        }
        
        return resultList;
    }
    
    private List<String> checkLowerLevelConfirmed(List<SnLowerLevel> snLowerLevelList) throws SQLException {
        StringBuilder sbMsg = new StringBuilder(200);
        List<String> resultList = new ArrayList();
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
        return resultList;
    } 
    
    private List<String> checkNonconforms(SnUpperLevel snUpperLevel) throws SQLException {
        List<String> resultList = new ArrayList();
        StringBuilder sbMsg = new StringBuilder(200);
        Boolean snUniquePartSerial = snSetup.getSnUniqueOrSnPn().equalsIgnoreCase("P");
        Boolean serialAllocAtWcl = false;
        Boolean autoAllocateSnAtWcl = false;
        Boolean foundException = false;
        
        // Similar to where we call:  TSnReports.FillNcSerialData
        List<DeviceApprovalNonconformDTO> nonconformList = deviceApprovalDAO.getNonconforms(snUpperLevel, snUniquePartSerial); 
        for (DeviceApprovalNonconformDTO nonconform : nonconformList){
            serialAllocAtWcl = false;
            autoAllocateSnAtWcl = nonconform.getAutoAllocateSnAtWcl().equalsIgnoreCase("F");
            if (autoAllocateSnAtWcl && nonconform.getNcStatus().equalsIgnoreCase("WCL")) {                
                serialAllocAtWcl = deviceApprovalDAO.getNcClsAllocated(
                        nonconform.getNcsn(),
                        nonconform.getBusinessUnit(),
                        snUpperLevel.getUlSerialNumber());                
            }
            
            if (autoAllocateSnAtWcl || (!autoAllocateSnAtWcl && !serialAllocAtWcl && !nonconform.getNcStatus().equalsIgnoreCase("CLS"))) {
                sbMsg.append(getExcept(indentLevel, "OPEN NONCONFORMANCE"));
                if (!autoAllocateSnAtWcl && !serialAllocAtWcl) {
                    sbMsg.append("SERIAL NUMBER ").append(snUpperLevel.getUlSerialNumber()).append(" NOT ALLOCATED AT WCL"); 
                    foundException = true;
                };
            } else {
                String result = deviceApprovalDAO.getNcDispInfo(
                        nonconform.getNcsn(),
                        nonconform.getBusinessUnit(),
                        snUpperLevel.getUlSerialNumber(),
                        snUpperLevel.getUlPartNumber(),
                        nonconform.getNcDateCls());
                sbMsg.append(result);
                foundException = true;
            }
            
            resultList.add(sbMsg.toString());
            if (foundException) {
                sbMsg.setLength(0);
                sbMsg.append("      NC: ").append(denull(nonconform.getNcnumber()));
                sbMsg.append(" Status: ").append(denull(nonconform.getNcStatus()));
                sbMsg.append(" Operation Code: ").append(denull(nonconform.getOperationCode()));
                sbMsg.append(" Step Order: ").append(nonconform.getStepOrder());
                sbMsg.append(" Sub Step Order: ").append(nonconform.getStepOrderSub());
                sbMsg.append(" Non_unique Traceability: ").append(denull(nonconform.getNcOpenNotUnique()));
                sbMsg.append(" Resp: ").append(denull(nonconform.getNcWhoResp()));
                resultList.add(sbMsg.toString());
            }
        }
        return resultList;
    }
    
}
