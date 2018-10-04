// LINT_TAG E0B6DC9F14E318588562B70D9A42BBAD68FD6ABDF53BF7AB08D01A325D2EE9F8
//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.RecordLockingDAO;
import com.tiptech.tipqaservices.dto.RecordLockQueryRequestDTO;
import com.tiptech.tipqaservices.dto.RecordLockQueryResponseDTO;
import com.tiptech.tipqaservices.dto.RecordLockingResponseDTO;
import static com.tiptech.tipqaservices.util.DebugUtility.objToString;
import java.util.List;
import static java.util.Objects.isNull;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

@Service(value = "RecordLockingService")
@Scope("singleton")
public class RecordLockingService {
    
    @Autowired
    private RecordLockingDAO recordLockingDAO;
    
    @Autowired
    private BusinessUnitService businessUnitService;
    
    public RecordLockingResponseDTO lockRecord(long lockSN, String moduleCode, String loginId, String businessUnit) throws Exception{
         Object[] lockedResponse = recordLockingDAO.determineRecordLock(lockSN, moduleCode, loginId, businessUnit);
        RecordLockingResponseDTO recordLockingResponse = new RecordLockingResponseDTO();
        if(isNull(loginId)){
            throw new IllegalArgumentException(objToString(loginId, String.class));
        }

        if (lockedResponse == null || loginId.equals(lockedResponse[0])){
            if (lockedResponse == null) {
                recordLockingDAO.lockRecord(lockSN, moduleCode, loginId, businessUnit);
            }
            recordLockingResponse.setSuccess(true);
            recordLockingResponse.setMessage("The record has been locked successfully.");
            return recordLockingResponse;
        }
        else {
            StringBuilder response = new StringBuilder(150)
                    .append("This Record has already been locked by :\n");
            response.append(lockedResponse[0]).append(": ").append(lockedResponse[2]).append(" locked on ").append(lockedResponse[1]);
            recordLockingResponse.setSuccess(false);
            recordLockingResponse.setMessage(response.toString());
            return recordLockingResponse;
        }
    }
    
    public RecordLockingResponseDTO unLockRecord(long lockSN, String moduleCode, String loginId, String businessUnit) throws Exception{
        boolean success = recordLockingDAO.deleteLockRecord(lockSN, moduleCode, loginId, businessUnit);
        RecordLockingResponseDTO recordLockingResponse = new RecordLockingResponseDTO();
        recordLockingResponse.setSuccess(success);
        if (success){
            recordLockingResponse.setMessage("Lock has been removed");
        } else {
            recordLockingResponse.setMessage("Lock failed to be removed");
        }
        return recordLockingResponse;
    }
    
    public RecordLockQueryResponseDTO getRecordLockQueryResult(RecordLockQueryRequestDTO request) {
        RecordLockQueryResponseDTO response = new RecordLockQueryResponseDTO();
        List<String> businessUnitList;
        if(request.isIncludeChildBU()) {
            businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        } else {
            businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        }
        response.setRecordLockList(recordLockingDAO.getRecordLocks(request.getLockSn(), request.getLockBy(), request.getLockDateFrom(), request.getLockDateTo(),
                request.getModuleCode(), request.getRecordLocked(), request.getLockedForOffline(), businessUnitList));
        return response;
    }
}
