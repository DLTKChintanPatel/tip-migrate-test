//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaservices.service.iFrame;

import com.tiptech.tipqadatamodel.dao.RecordLockingDAO;
import com.tiptech.tipqaservices.dto.RecordLockingResponseDTO;
import static com.tiptech.tipqaservices.util.DebugUtility.objToString;
import static java.util.Objects.isNull;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

@Service(value = "RecordLockingServiceIF")
@Scope("singleton")
public class RecordLockingService {
    
    @Autowired
    private RecordLockingDAO recordLockingDAO;
    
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
}
