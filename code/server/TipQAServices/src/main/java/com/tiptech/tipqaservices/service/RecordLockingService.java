// LINT_TAG B892D609FFAA87A3BB3F454D962BBB36E8808CDDA94B121A7F3BB3B5BEA3EF88
//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.AcIdsDAO;
import com.tiptech.tipqadatamodel.dao.LicenseDAO;
import com.tiptech.tipqadatamodel.dao.RecordLockingDAO;
import com.tiptech.tipqadatamodel.dao.TimeTrackingDAO;
import com.tiptech.tipqadatamodel.domain.GAudit;
import com.tiptech.tipqadatamodel.domain.GLockFile;
import com.tiptech.tipqadatamodel.domain.IpTime;
import com.tiptech.tipqadatamodel.domain.RiTime;
import com.tiptech.tipqadatamodel.dto.TimeTrackingDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.MassRecordLockRequestDTO;
import com.tiptech.tipqaservices.dto.RecordLockQueryRequestDTO;
import com.tiptech.tipqaservices.dto.RecordLockQueryResponseDTO;
import com.tiptech.tipqaservices.dto.RecordLockStatusDTO;
import com.tiptech.tipqaservices.dto.RecordLockingRequestDTO;
import com.tiptech.tipqaservices.dto.RecordLockingResponseDTO;
import com.tiptech.tipqaservices.dto.SaveRecordLockRequestDTO;
import com.tiptech.tipqaservices.dto.SaveRecordLockResponseDTO;
import com.tiptech.tipqaservices.dto.SuccessDTO;
import com.tiptech.tipqaservices.dto.UnlockRecordLockRequestDTO;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;
import jakarta.servlet.http.HttpSession;

import java.math.BigDecimal;
import java.sql.SQLException;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;

import static com.tiptech.tipqaservices.util.DebugUtility.objToString;
import static java.util.Objects.isNull;

@Service(value = "RecordLockingService")
@Scope("singleton")
public class RecordLockingService {

    private static final Logger logger = LogManager.getLogger(RecordLockingService.class);

    @Autowired
    private RecordLockingDAO recordLockingDAO;

    @Autowired
    private AcIdsDAO acIdsDAO;

    @Autowired
    private LicenseDAO licenseDAO;
    
    @Autowired
    private BusinessUnitService businessUnitService;
    
    @Autowired
    private UserInfo userInfo;
    
    @Autowired
    private DateUtils dateUtils;
    
    @Autowired
    private TimeTrackingDAO timeTrackingDAO;

    @Autowired
    private HttpSession session;

    /**
     * Creates a RecordLockStatusDTO from lock response data, handling null responses gracefully.
     * Bug #2535705 fix: Provides minimal lock status when lock details cannot be retrieved.
     *
     * @param lockedResponse The response from determineRecordLock, may be null
     * @param lockSN The lock serial number
     * @param moduleCode The module code (e.g., "CA", "IP", "RI")
     * @param loginId The login ID of the user
     * @param businessUnit The business unit
     * @param lockValue Optional lock value (pass null if not using lock value)
     * @return RecordLockStatusDTO with either full details or minimal fallback data
     */
    private RecordLockStatusDTO createLockStatus(Object[] lockedResponse, long lockSN, String moduleCode,
                                                   String loginId, String businessUnit, String lockValue) {
        if (lockedResponse == null) {
            // Lock was created but couldn't retrieve full details - Bug #2535705 fix
            if (lockValue != null) {
                logger.warn("Lock created for SN={}, moduleCode={}, lockValue={}, businessUnit={} but couldn't retrieve lock details from database",
                    lockSN, moduleCode, lockValue, businessUnit);
            } else {
                logger.warn("Lock created for SN={}, moduleCode={}, businessUnit={} but couldn't retrieve lock details from database",
                    lockSN, moduleCode, businessUnit);
            }
            // Create minimal lock status with known values to prevent NullPointerException
            if (lockValue != null) {
                return new RecordLockStatusDTO(lockSN, moduleCode, loginId, dateUtils.getCurrentUTCDate(), "", true, lockValue);
            } else {
                return new RecordLockStatusDTO(lockSN, moduleCode, loginId, dateUtils.getCurrentUTCDate(), "", true);
            }
        } else {
            // Normal case: full lock details available
            if (lockValue != null) {
                return new RecordLockStatusDTO(lockSN, moduleCode, loginId, (Date)lockedResponse[1], (String)lockedResponse[2], true, lockValue);
            } else {
                return new RecordLockStatusDTO(lockSN, moduleCode, loginId, (Date)lockedResponse[1], (String)lockedResponse[2], true);
            }
        }
    }

    public RecordLockingResponseDTO lockRecord(long lockSN, String moduleCode, String loginId, String businessUnit, boolean isActivateTimeTrac) throws Exception{
         Object[] lockedResponse = recordLockingDAO.determineRecordLock(lockSN, moduleCode, businessUnit);
        RecordLockingResponseDTO recordLockingResponse = new RecordLockingResponseDTO();
        if(isNull(loginId)){
            throw new IllegalArgumentException(objToString(loginId, String.class));
        }

        String currentSessionID = "";
        if(loginId != EnumTypes.LOG_MESSAGE.SYSTEM.getValue()){
            currentSessionID = session.getId();
        } else {
            currentSessionID = loginId;
        }

        if (lockedResponse == null || loginId.equals(lockedResponse[0])){
            if (lockedResponse != null && !StringHelper.areEqual(currentSessionID, (String) lockedResponse[3])) {
                recordLockingResponse.setSuccess(false);
                recordLockingResponse.setMessage("This record is locked with the same Login ID as you. But Session Id is different.");
                RecordLockStatusDTO lockStatus = new RecordLockStatusDTO(lockSN, moduleCode, (String)lockedResponse[0], (Date)lockedResponse[1], (String)lockedResponse[2], true);
                lockStatus.setLockedInOtherSession("T");
                recordLockingResponse.setLockStatus(lockStatus);
                return recordLockingResponse;
            }

            if (lockedResponse == null) {
                recordLockingDAO.lockRecord(lockSN, moduleCode, loginId, businessUnit, currentSessionID);
            }
            recordLockingResponse.setSuccess(true);
            recordLockingResponse.setMessage("The record has been locked successfully.");
            if(lockedResponse == null) {
                lockedResponse = recordLockingDAO.determineRecordLock(lockSN, moduleCode, businessUnit);
            }
            if(lockedResponse!=null) {
                RecordLockStatusDTO lockStatus = new RecordLockStatusDTO(lockSN, moduleCode, loginId, (Date) lockedResponse[1], (String) lockedResponse[2], true);
                recordLockingResponse.setLockStatus(lockStatus);
            }
            //Init Time Tracking
            if(isActivateTimeTrac){
                Date startDate = null;
                Date EndDate = null;
                long pk = 0;
                if(("IP").equals(moduleCode)){
                    IpTime ipTime = timeTrackingDAO.getTimeTrack( lockSN, moduleCode, businessUnit, IpTime.class );
                    if(ipTime != null){
                        startDate = ipTime.getStartDateTime();
                        EndDate = ipTime.getEndDateTime();
                        pk = ipTime.getIpTimePk();
                    }
                    
                }else if(("RI").equals(moduleCode)){
                    RiTime riTime = timeTrackingDAO.getTimeTrack( lockSN, moduleCode, businessUnit, RiTime.class );
                    if(riTime != null){
                        startDate = riTime.getStartDateTime();
                        EndDate = riTime.getEndDateTime();
                        pk = riTime.getRiTimePk();
                    }

                }
                //chek record already created and end date is not null
                if((isNull(startDate)) || (!isNull(startDate) && !isNull(EndDate))){
                    TimeTrackingDTO timeTrackingDTO = new TimeTrackingDTO();
                    timeTrackingDTO.setStartDateTime(dateUtils.getCurrentUTCDate());
                    timeTrackingDTO.setBusinessUnit(businessUnit);
                    timeTrackingDTO.setUserId(loginId);
                    timeTrackingDTO.setPk(pk);
                    timeTrackingDTO.setSn(lockSN);
                    timeTrackingDTO.setModuleType(moduleCode);
                    timeTrackingDTO.setIsSave(true);
                    timeTrackingDAO.saveTimeTracking(timeTrackingDTO);
                }
            }
            return recordLockingResponse;
        }
        else {
            StringBuilder response = new StringBuilder(150)
                    .append("This Record has already been locked by :\n");
            response.append(lockedResponse[0]).append(": ").append(lockedResponse[2]).append(" locked on ").append(lockedResponse[1]);
            recordLockingResponse.setSuccess(false);
            recordLockingResponse.setMessage(response.toString());
            RecordLockStatusDTO lockStatus = new RecordLockStatusDTO(lockSN, moduleCode, (String)lockedResponse[0], (Date)lockedResponse[1], (String)lockedResponse[2], true);
            recordLockingResponse.setLockStatus(lockStatus);
            return recordLockingResponse;
        }
    }

    @Transactional(propagation = Propagation.REQUIRES_NEW)
    public RecordLockingResponseDTO lockRecordWithValue(long lockSN, String moduleCode, String loginId, String lockValue, String businessUnit, boolean isActivateTimeTrac) throws Exception{
        Object[] lockedResponse = recordLockingDAO.determineRecordLockWithValue(lockSN, moduleCode, loginId, lockValue, businessUnit);
        RecordLockingResponseDTO recordLockingResponse = new RecordLockingResponseDTO();
        if(isNull(loginId)){
            throw new IllegalArgumentException(objToString(loginId, String.class));
        }

        String currentSessionID = session.getId();

        if (lockedResponse == null || loginId.equals(lockedResponse[0])){
            if (lockedResponse != null && !StringHelper.areEqual(currentSessionID, (String) lockedResponse[3])) {
                recordLockingResponse.setSuccess(false);
                recordLockingResponse.setMessage("This record is locked with the same Login ID as you. But Session Id is different.");
                RecordLockStatusDTO lockStatus = new RecordLockStatusDTO(lockSN, moduleCode, (String)lockedResponse[0], (Date)lockedResponse[1], (String)lockedResponse[2], true, lockValue);
                lockStatus.setLockedInOtherSession("T");
                recordLockingResponse.setLockStatus(lockStatus);
                return recordLockingResponse;
            }

            if (lockedResponse == null) {
                recordLockingDAO.lockRecordWithValue(lockSN, moduleCode, loginId, lockValue, businessUnit, currentSessionID);
            }
            recordLockingResponse.setSuccess(true);
            recordLockingResponse.setMessage("The record has been locked successfully.");
            if(lockedResponse == null) {
                lockedResponse = recordLockingDAO.determineRecordLockWithValue(lockSN, moduleCode, loginId, lockValue, businessUnit);
            }
            if(lockedResponse!=null) {
                RecordLockStatusDTO lockStatus = new RecordLockStatusDTO(lockSN, moduleCode, loginId, (Date) lockedResponse[1], (String) lockedResponse[2], true, lockValue);
                recordLockingResponse.setLockStatus(lockStatus);
            }
            //Init Time Tracking
            if(isActivateTimeTrac){
                Date startDate = null;
                Date EndDate = null;
                long pk = 0;
                if(("IP").equals(moduleCode)){
                    IpTime ipTime = timeTrackingDAO.getTimeTrack( lockSN, moduleCode, businessUnit, IpTime.class );
                    if(ipTime != null){
                        startDate = ipTime.getStartDateTime();
                        EndDate = ipTime.getEndDateTime();
                        pk = ipTime.getIpTimePk();
                    }

                }else if(("RI").equals(moduleCode)){
                    RiTime riTime = timeTrackingDAO.getTimeTrack( lockSN, moduleCode, businessUnit, RiTime.class );
                    if(riTime != null){
                        startDate = riTime.getStartDateTime();
                        EndDate = riTime.getEndDateTime();
                        pk = riTime.getRiTimePk();
                    }

                }
                //chek record already created and end date is not null
                if((isNull(startDate)) || (!isNull(startDate) && !isNull(EndDate))){
                    TimeTrackingDTO timeTrackingDTO = new TimeTrackingDTO();
                    timeTrackingDTO.setStartDateTime(dateUtils.getCurrentUTCDate());
                    timeTrackingDTO.setBusinessUnit(businessUnit);
                    timeTrackingDTO.setUserId(loginId);
                    timeTrackingDTO.setPk(pk);
                    timeTrackingDTO.setSn(lockSN);
                    timeTrackingDTO.setModuleType(moduleCode);
                    timeTrackingDTO.setIsSave(true);
                    timeTrackingDAO.saveTimeTracking(timeTrackingDTO);
                }
            }
            return recordLockingResponse;
        }
        else {
            StringBuilder response = new StringBuilder(150)
                    .append("This Record has already been locked by :\n");
            response.append(lockedResponse[0]).append(": ").append(lockedResponse[2]).append(" locked on ").append(lockedResponse[1]);
            recordLockingResponse.setSuccess(false);
            recordLockingResponse.setMessage(response.toString());
            RecordLockStatusDTO lockStatus = new RecordLockStatusDTO(lockSN, moduleCode, (String)lockedResponse[0], (Date)lockedResponse[1], (String)lockedResponse[2], true, lockValue);
            recordLockingResponse.setLockStatus(lockStatus);
            return recordLockingResponse;
        }
    }

    public RecordLockStatusDTO getRecordLockStatus(long lockSN, String moduleCode, String loginId, String businessUnit, boolean isActivateTimeTrac) throws Exception{
        Object[] lockedResponse = recordLockingDAO.determineRecordLock(lockSN, moduleCode, businessUnit);
        if(isNull(loginId)){
            throw new IllegalArgumentException(objToString(loginId, String.class));
        }
        RecordLockStatusDTO response = new RecordLockStatusDTO();
        if (lockedResponse == null) {
            response.setIsLocked(false);
        } else {
            String currentSessionID = session.getId();
            boolean sameUserActiveOnAnotherSession = licenseDAO.getUserAlreadyLoggedIn((String) lockedResponse[3]);
            if(sameUserActiveOnAnotherSession) {
                response = new RecordLockStatusDTO(lockSN, moduleCode, (String) lockedResponse[0], (Date) lockedResponse[1], (String) lockedResponse[2], true);
                if (loginId.equals(lockedResponse[0]) && !StringHelper.areEqual(currentSessionID, (String) lockedResponse[3])) {
                    response.setLockedInOtherSession("T");
                }
            } else {
                recordLockingDAO.deleteLockRecord(((BigDecimal) lockedResponse[4]).longValue(), (String) lockedResponse[5], (String) lockedResponse[0], (String) lockedResponse[6], (String) lockedResponse[3]);
            }
        }
        return response;
    }

    public RecordLockStatusDTO getRecordLockStatusWithValue(long lockSN, String moduleCode, String loginId, String lockValue, String businessUnit, boolean isActivateTimeTrac) throws Exception{
        Object[] lockedResponse = recordLockingDAO.determineRecordLockWithValue(lockSN, moduleCode, loginId, lockValue, businessUnit);
        if(isNull(loginId)){
            throw new IllegalArgumentException(objToString(loginId, String.class));
        }
        RecordLockStatusDTO response = new RecordLockStatusDTO();
        if (lockedResponse == null) {
            response.setIsLocked(false);
        } else {
            String currentSessionID = session.getId();
            response = new RecordLockStatusDTO(lockSN, moduleCode, (String)lockedResponse[0], (Date)lockedResponse[1], (String)lockedResponse[2], true, lockValue);
            if (loginId.equals(lockedResponse[0]) && !StringHelper.areEqual(currentSessionID, (String) lockedResponse[3])) {
                response.setLockedInOtherSession("T");
            }
        }
        return response;
    }

    public RecordLockingResponseDTO unLockRecord(long lockSN, String moduleCode, String loginId, String businessUnit) throws Exception{
        String currentSessionID = session.getId();
        return unLockRecord(lockSN, moduleCode, loginId, businessUnit, currentSessionID);
    }

    @Transactional(propagation = Propagation.REQUIRES_NEW)
    public RecordLockingResponseDTO unLockRecord(long lockSN, String moduleCode, String loginId, String businessUnit, String currentSessionID) throws Exception{
        boolean success = recordLockingDAO.deleteLockRecord(lockSN, moduleCode, loginId, businessUnit, currentSessionID);
        RecordLockingResponseDTO recordLockingResponse = new RecordLockingResponseDTO();
        recordLockingResponse.setSuccess(success);
        if (success){
            recordLockingResponse.setMessage("Lock has been removed");

            //Update Time Tracking
            TimeTrackingDTO timeTrackingDTO = new TimeTrackingDTO();
            SimpleDateFormat localDateFormat = new SimpleDateFormat("HH:mm:ss");
            String startTime = null;
            String EndTime = localDateFormat.format(dateUtils.getCurrentUTCDate());
            if(("IP").equals(moduleCode)){
                IpTime ipTime = timeTrackingDAO.getTimeTrack( lockSN, moduleCode, businessUnit, IpTime.class );
                if(!isNull(ipTime)){
                    PropertyHelper.copyProperties(ipTime, timeTrackingDTO);
                    timeTrackingDTO.setPk(ipTime.getIpTimePk());
                    timeTrackingDTO.setSn(ipTime.getIpsn());
                    startTime = localDateFormat.format(ipTime.getStartDateTime());
                }
            }else if(("RI").equals(moduleCode)){
                RiTime riTime = timeTrackingDAO.getTimeTrack( lockSN, moduleCode, businessUnit, RiTime.class );
                if(!isNull(riTime)){
                    PropertyHelper.copyProperties(riTime, timeTrackingDTO);
                    timeTrackingDTO.setPk(riTime.getRiTimePk());
                    timeTrackingDTO.setSn(riTime.getRisn());
                    startTime = localDateFormat.format(riTime.getStartDateTime());
                }
            }
            //Allow to caculate and save time trace if Start date is not null
            if(!isNull(startTime)){
                Date date1 = localDateFormat.parse(startTime);
                Date date2 = localDateFormat.parse(EndTime);
                Long difference = date2.getTime() - date1.getTime();
                timeTrackingDTO.setSn(lockSN);
                timeTrackingDTO.setEndDateTime(dateUtils.getCurrentUTCDate());
                timeTrackingDTO.setDuration(difference);
                timeTrackingDTO.setModuleType(moduleCode);
                timeTrackingDTO.setIsSave(false);
                timeTrackingDAO.saveTimeTracking(timeTrackingDTO);
            }

        } else {
            recordLockingResponse.setMessage("Lock failed to be removed");
        }
        return recordLockingResponse;
    }

    public RecordLockingResponseDTO unLockRecordWithValue(long lockSN, String moduleCode, String loginId, String lockValue, String businessUnit) throws Exception{
        String currentSessionID = session.getId();
        boolean success = recordLockingDAO.deleteLockRecordWithValue(lockSN, moduleCode, loginId, lockValue, businessUnit, currentSessionID);
        RecordLockingResponseDTO recordLockingResponse = new RecordLockingResponseDTO();
        recordLockingResponse.setSuccess(success);
        if (success){
            recordLockingResponse.setMessage("Lock has been removed");

            //Update Time Tracking
            TimeTrackingDTO timeTrackingDTO = new TimeTrackingDTO();
            SimpleDateFormat localDateFormat = new SimpleDateFormat("HH:mm:ss");
            String startTime = null;
            String EndTime = localDateFormat.format(dateUtils.getCurrentUTCDate());
            if(("IP").equals(moduleCode)){
                IpTime ipTime = timeTrackingDAO.getTimeTrack( lockSN, moduleCode, businessUnit, IpTime.class );
                if(!isNull(ipTime)){
                    PropertyHelper.copyProperties(ipTime, timeTrackingDTO);
                    timeTrackingDTO.setPk(ipTime.getIpTimePk());
                    timeTrackingDTO.setSn(ipTime.getIpsn());
                    startTime = localDateFormat.format(ipTime.getStartDateTime());
                }
            }else if(("RI").equals(moduleCode)){
                RiTime riTime = timeTrackingDAO.getTimeTrack( lockSN, moduleCode, businessUnit, RiTime.class );
                if(!isNull(riTime)){
                    PropertyHelper.copyProperties(riTime, timeTrackingDTO);
                    timeTrackingDTO.setPk(riTime.getRiTimePk());
                    timeTrackingDTO.setSn(riTime.getRisn());
                    startTime = localDateFormat.format(riTime.getStartDateTime());
                }
            }
            //Allow to caculate and save time trace if Start date is not null
            if(!isNull(startTime)){
                Date date1 = localDateFormat.parse(startTime);
                Date date2 = localDateFormat.parse(EndTime);
                Long difference = date2.getTime() - date1.getTime();
                timeTrackingDTO.setSn(lockSN);
                timeTrackingDTO.setEndDateTime(dateUtils.getCurrentUTCDate());
                timeTrackingDTO.setDuration(difference);
                timeTrackingDTO.setModuleType(moduleCode);
                timeTrackingDTO.setIsSave(false);
                timeTrackingDAO.saveTimeTracking(timeTrackingDTO);
            }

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
        response.setRecordLockList(recordLockingDAO.getRecordLocksWithValue(request.getLockSn(), request.getLockBy(), request.getLockDateFrom(), request.getLockDateTo(),
                request.getModuleCode(), request.getRecordLocked(), request.getLockedForOffline(), request.getLockValue(), businessUnitList));
        return response;
    }
    
    public SaveRecordLockResponseDTO saveOrUpdateRecordLock(SaveRecordLockRequestDTO request) throws SQLException {
        SaveRecordLockResponseDTO response = new SaveRecordLockResponseDTO();
        GLockFile gLockFileToSave = request.getRecordLock();
        if(gLockFileToSave != null) {
            gLockFileToSave.setLockBy(userInfo.getLoginId());
            gLockFileToSave.setLockDate(dateUtils.getCurrentUTCDate());
            gLockFileToSave.setSessionId(session.getId());
            response.setSuccess(recordLockingDAO.saveOrUpdateRecordLock(request.getRecordLock(), false));
            response.setRecordLock(gLockFileToSave);
        }
        return response;
    }
    
    public SaveRecordLockResponseDTO deleteRecordLock(SaveRecordLockRequestDTO request) {
        SaveRecordLockResponseDTO response = new SaveRecordLockResponseDTO();
        GLockFile gLockFileTodelete = request.getRecordLock();
        if(gLockFileTodelete != null) {
            response.setSuccess(recordLockingDAO.deleteRecordLock(request.getRecordLock()));
        }
        return response;
    }
    
    public SuccessDTO unlockRecordLocks(UnlockRecordLockRequestDTO request) {
        SuccessDTO response = new SuccessDTO();
        List<Long> gLockFilePkList = request.getgLockFilePkList();
        if(gLockFilePkList != null && gLockFilePkList.size() > 0) {
            response.setSuccess(recordLockingDAO.unlockRecordLocks(gLockFilePkList));
        } else {
            response.setSuccess(true);
        }
        return response;
    }

    public RecordLockingResponseDTO performMassRecordLock(MassRecordLockRequestDTO request) throws Exception{
        RecordLockingResponseDTO response = new RecordLockingResponseDTO();
        List<RecordLockingRequestDTO> recordLockingList = request.getRecordLokingList();
        if("LOCK".equals(request.getOperationType())){
            for(RecordLockingRequestDTO recordLockInfo : recordLockingList){
                lockRecord(recordLockInfo.getLockSN(), recordLockInfo.getModuleCode(), recordLockInfo.getLoginId(), recordLockInfo.getBusinessUnit(), false);
            }
            response.setSuccess(true);
        }
        else if("UNLOCK".equals(request.getOperationType())){
            for(RecordLockingRequestDTO recordLockInfo : recordLockingList){
                unLockRecord(recordLockInfo.getLockSN(), recordLockInfo.getModuleCode(), recordLockInfo.getLoginId(), recordLockInfo.getBusinessUnit());
            }
            response.setSuccess(true);
        }
        else if("LOCK_WITH_VALUE".equals(request.getOperationType())){
            for(RecordLockingRequestDTO recordLockInfo : recordLockingList){
                lockRecordWithValue(recordLockInfo.getLockSN(), recordLockInfo.getModuleCode(), recordLockInfo.getLoginId(), recordLockInfo.getLockValue(), recordLockInfo.getBusinessUnit(), false);
            }
            response.setSuccess(true);
        }
        else if("UNLOCK_WITH_VALUE".equals(request.getOperationType())) {
            for (RecordLockingRequestDTO recordLockInfo : recordLockingList) {
                unLockRecordWithValue(recordLockInfo.getLockSN(), recordLockInfo.getModuleCode(), recordLockInfo.getLoginId(), recordLockInfo.getLockValue(), recordLockInfo.getBusinessUnit());
            }
            response.setSuccess(true);
        }
        else{
            response.setMessage("UNSUPPORTED_OPERATION");
            response.setSuccess(false);
        }

        return response;
    }

    public SaveRecordLockResponseDTO updateRecordLockWithNewSession(RecordLockingRequestDTO req) {
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        List<GLockFile> gLockFiles = recordLockingDAO.getRecordLocksWithValue(req.getLockSN(), req.getLoginId(), null, null,
                req.getModuleCode(), null, null, req.getLockValue(), businessUnitList);

        SaveRecordLockResponseDTO response = new SaveRecordLockResponseDTO();

        if (!gLockFiles.isEmpty()) {
            GLockFile gLockFileToSave = gLockFiles.get(0);
            gLockFileToSave.setLockBy(req.getLoginId());
            gLockFileToSave.setLockDate(dateUtils.getCurrentUTCDate());
            gLockFileToSave.setSessionId(session.getId());
            response.setSuccess(recordLockingDAO.saveOrUpdateRecordLock(gLockFileToSave, false));
            response.setRecordLock(gLockFileToSave);
            RecordLockStatusDTO lockStatus = new RecordLockStatusDTO(gLockFileToSave.getLockSn(),
                    gLockFileToSave.getModuleCode(),
                    gLockFileToSave.getLockBy(),
                    gLockFileToSave.getLockDate(),
                    acIdsDAO.getLoginIdFullNameById(gLockFileToSave.getLockBy()),
                    true);
            response.setLockStatus(lockStatus);
        } else {
            response.setSuccess(false);
        }
        return response;
    }

    public RecordLockStatusDTO getRecordLockStatus(long lockSN, String moduleCode, String businessUnit) throws Exception{
        Object[] lockedResponse = recordLockingDAO.determineRecordLock(lockSN, moduleCode, businessUnit);
        RecordLockStatusDTO response = new RecordLockStatusDTO();
        if (lockedResponse == null) {
            response.setIsLocked(false);
        } else {
            boolean sameUserActiveOnAnotherSession = licenseDAO.getUserAlreadyLoggedIn((String) lockedResponse[3]);
            if(sameUserActiveOnAnotherSession) {
                response = new RecordLockStatusDTO(lockSN, moduleCode, (String) lockedResponse[0], (Date) lockedResponse[1], (String) lockedResponse[2], true);
            } else {
                recordLockingDAO.deleteLockRecord(((BigDecimal) lockedResponse[4]).longValue(), (String) lockedResponse[5], (String) lockedResponse[0], (String) lockedResponse[6], (String) lockedResponse[3]);
            }
        }
        return response;
    }
}
