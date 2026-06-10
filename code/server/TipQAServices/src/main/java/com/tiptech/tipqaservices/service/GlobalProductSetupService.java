// LINT_TAG 78D7E9A9D45C135A49AEABBD51FA44176088B14F13506FB13E8DC8AFCF53C3DA
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.*;
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.GSetup;
import com.tiptech.tipqadatamodel.enums.ModuleMask;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.FileUtils;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqadatamodel.util.TipUtils;
import com.tiptech.tipqaservices.dto.GSetupDTO;
import com.tiptech.tipqaservices.dto.GSetupHistDTO;
import com.tiptech.tipqaservices.dto.GSetupModule;
import com.tiptech.tipqaservices.dto.LicenseRequestDTO;
import com.tiptech.tipqaservices.dto.LicenseResponseDTO;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import jakarta.servlet.ServletContext;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import java.util.Objects;

import static com.tiptech.tipqaservices.service.LicenseService.TARGET_TIPQA_VERSION;

@Service(value = "GlobalProductSetupService")
@Scope("singleton")
public class GlobalProductSetupService {

    final static Logger logger = LogManager.getLogger(GlobalProductSetupService.class);

    @Autowired
    private GSetupDAO gSetupDao;
    
    @Autowired
    private LicenseService licenseService;

    @Autowired
    private MemosDAO memosDAO;

    @Autowired
    private ServletContext context;
    
    @Autowired
    private SessionFactory sessionFactory;
    
    @Autowired
    private UserInfo userInfo;

    @Autowired
    private UtilDAO utilDAO;

    @Autowired
    private BusinessUnitDAO businessUnitDao;

    @Autowired
    private UserDAO userDAO;

    @Autowired
    private BusinessUnitService businessUnitService;
    
    public List<GSetupModule> modulesToList(Long clientModules) {
        long modules = 0;
        if(clientModules != null) {
            modules = clientModules;
        }
        
        List<GSetupModule> result = new ArrayList<>();
        for(ModuleMask mask : ModuleMask.values()) {
            if(mask.name().equals("AC") || mask.name().equals("SPR")) {
                continue;
            }
            
            GSetupModule dto = new GSetupModule();
            dto.setName(mask.name());
            dto.setDisplayKey(mask.getDisplayKey());
            dto.setEnabled((modules & mask.getMask()) > 0 ? true : false);
            result.add(dto);
        }
        return result;
    }
    
    private long moduleListToLong(List<GSetupModule> list) {
        long result = 0;
        for(GSetupModule dto : list) {
            if(dto.isEnabled()) {
                ModuleMask mask = ModuleMask.valueOf(dto.getName());
                result += mask.getMask();
            }
        }
        // Always have to have AC
        ModuleMask mask = ModuleMask.valueOf("AC");
        result += mask.getMask();
        // default to true, even though no one uses this
        mask = ModuleMask.valueOf("SPR");
        result += mask.getMask();
        
        return result;
    }
    
    private LicenseResponseDTO getLicenseInfo(String client, String sessionId) throws Exception {
        String absoluteContextPath = context.getRealPath("");
        LicenseRequestDTO licenseRequestDTO = new LicenseRequestDTO();
        licenseRequestDTO.setLoginId(userInfo.getLoginId());
        licenseRequestDTO.setBusinessUnit(userInfo.getBusinessUnit());
        licenseRequestDTO.setClient(client);
        licenseRequestDTO.setModuleId(EnumTypes.APPLICATION_ID.TIPQA.toString());
        licenseRequestDTO.setIsSupplierRestricted(userInfo.getRestrictSupplier() != null);
        licenseRequestDTO.setQaVersion(TARGET_TIPQA_VERSION);
        LicenseResponseDTO response = licenseService.verifyLicense(licenseRequestDTO, absoluteContextPath, sessionId);
        return response;
    }

    public GSetupDTO getGSetup(String client, String sessionId) throws Exception {
        GSetupDTO response = new GSetupDTO();
        GSetup gSetup = gSetupDao.getGSetup(TipUtils.TIPWEB_IDENTIFIER);
        BeanUtils.copyProperties(gSetup, response);
        
        List<GSetupModule> modList = modulesToList(response.getClientEnabledModules());
        
        LicenseResponseDTO lic = getLicenseInfo(client, sessionId);
        response.setLicenseInfo(lic);
        
        if(!lic.isSfe()) {
            GSetupModule dto = null;
            for(GSetupModule d : modList) {
                if("TCM".equals(d.getName())) {
                    dto = d;
                    break;
                }
            }
            if(dto != null) {
                modList.remove(dto);
            }
        }

        //WR-TWJ-774JMW0001.03
        if(!lic.isApq()) {
            GSetupModule dto = null;
            dto = modList.stream()
                    .filter(item -> item.getName() == "APQ")
                    .findFirst().orElse(null);
            if(dto != null) {
                modList.remove(dto);
            }
        }

        if(!lic.isRsk()) {
            GSetupModule dto = null;
            dto = modList.stream()
                    .filter(item -> item.getName() == "RSK")
                    .findFirst().orElse(null);
            if(dto != null) {
                modList.remove(dto);
            }
        }

        if(!lic.isCm()) {
            GSetupModule dto = null;
            dto = modList.stream()
                    .filter(item -> item.getName() == "CM")
                    .findFirst().orElse(null);
            if(dto != null) {
                modList.remove(dto);
            }
        }

        response.setClientModuleList(modList);
        
        return response;
    }

    public GSetupHistDTO getGSetupHist(String client, String sessionId) throws Exception {
        GSetupHistDTO response = new GSetupHistDTO();
        
        List<GSetup> gSetupList = gSetupDao.getGSetupHist();
        
        List<GSetupDTO> gSetupDtoList = new ArrayList<>();
        LicenseResponseDTO licDto = getLicenseInfo(client, sessionId);
        
        for(GSetup gSetup : gSetupList) {
            GSetupDTO gSetupDto = new GSetupDTO();
            BeanUtils.copyProperties(gSetup, gSetupDto);
            
            gSetupDto.setClientModuleList(modulesToList(gSetup.getClientEnabledModules()));
            gSetupDto.setLicenseInfo(licDto);
            gSetupDtoList.add(gSetupDto);
            
        }
        response.setgSetupHist(gSetupDtoList);
        return response;
    }

    @Transactional
    public GSetupDTO updateGSetup(GSetupDTO request, String client, String sessionId) throws Exception {
        // there is no 'updateRelation', we always create a new record
        Session session = sessionFactory.getCurrentSession();

        GSetupDTO response = new GSetupDTO();
        GSetup gSetup = gSetupDao.getGSetup(session,TipUtils.TIPWEB_IDENTIFIER);

        long newRevision = gSetup.getGsetupSn() + 1;
        Date now = utilDAO.getCurrentUTCDate();

        GSetup newSetup = new GSetup();
        String[] ignore = {"GSetupPk", "gsetupSn"};
        PropertyHelper.copyProperties(gSetup, newSetup, ignore);

        //Do not copy following props
        String[] propertiesToIgnore = {"dbType", "dbUpdateRev", "companyId", "companyName", "location"};
        //Copy updated field from DTO
        PropertyHelper.copyProperties(request, newSetup, propertiesToIgnore);

        // CRITICAL FIX: DELA DMS Indexing Options Configuration
        // Task: Auto-set INDEX_START_DATE based on INDEXING_OPTION
        // Format: MM/dd/yyyy — TIP standard; matches DMSDocumentReader fromDate parser and UI display
        // DEFENSIVE: Only applies if INDEXING_OPTION field is set (DELA feature)
        if (newSetup.getIndexingOption() != null && !newSetup.getIndexingOption().isEmpty()) {
            if ("newOnly".equals(newSetup.getIndexingOption())) {
                // "Index Only New Documents" → Set INDEX_START_DATE to current date
                java.text.SimpleDateFormat sdf = new java.text.SimpleDateFormat("MM/dd/yyyy");
                newSetup.setIndexStartDate(sdf.format(now));
                org.apache.logging.log4j.LogManager.getLogger(this.getClass())
                    .info("[DELA] Auto-set INDEX_START_DATE for 'newOnly': {}", newSetup.getIndexStartDate());
            } else if ("all".equals(newSetup.getIndexingOption())) {
                // "Index All" → Clear INDEX_START_DATE (not needed)
                newSetup.setIndexStartDate(null);
                org.apache.logging.log4j.LogManager.getLogger(this.getClass())
                    .info("[DELA] Cleared INDEX_START_DATE for 'all' option");
            }
            // For "fromDate" → Keep user-selected INDEX_START_DATE from request (no override)
        }

        if(request.isIsCommentsUpdating()) {
            //businessUnit is not used for gSetup, so we use a hard coded business unit of '???'
            long mtsn = memosDAO.updateMemo(session, "AC", request.getCommentsText(), "???", request.getCommentsMtsn()!= null ? request.getCommentsMtsn() : 0L);
            newSetup.setCommentsMtsn(mtsn);
        }
        List<GSetupModule> modList = request.getClientModuleList();
        LicenseResponseDTO lic = getLicenseInfo(client, sessionId);
        if("T".equals(newSetup.getStoreAttachmentsToFile())) {
            if(StringHelper.isNullorEmpty(newSetup.getFileStoragePath())) {
                response.setMessage("FILE_STORAGE_PATH_CANNOT_BE_EMPTY");
                return response;
            } else if (!FileUtils.doesDirectoryExist(newSetup.getFileStoragePath())) {
                response.setMessage("FILE_STORAGE_PATH_NOT_FOUND");
                return response;
            }
        }
        if(!lic.isSfe()) {
            GSetupModule dto = null;
            for(GSetupModule d : modList) {
                if("TCM".equals(d.getName())) {
                    dto = d;
                    break;
                }
            }
            if(dto != null) {
                modList.remove(dto);
            }
        }
        long val = moduleListToLong(modList);
        newSetup.setClientEnabledModules(val);

        if (newSetup.getPasswdMinAge() == null) {
            newSetup.setPasswdMinAge((byte) 0);
        }
        
        //Update the revision
        newSetup.setGsetupSn(newRevision);
        newSetup.setRevisedBy(request.getLoginId());
        newSetup.setRevisionDate(now);
        //We always need to insert new row in db, so reset pk
        newSetup.setGSetupPk(0);
        //Save the object
        gSetupDao.saveGSetup(session, newSetup);
        //Copy updated property to DTO to send back to client. we must not send serial num back to client
        BeanUtils.copyProperties(newSetup, response);
        
        response.setClientModuleList(modulesToList(response.getClientEnabledModules()));
        if(request.getLicenseInfo() != null) {
            response.setLicenseInfo(request.getLicenseInfo());
        } else {
            response.setLicenseInfo(getLicenseInfo(client, sessionId));
        }

        if ("T".equals(request.getSuppressSsoApproval())) {
            List<GBusinessUnit> buObjList = businessUnitDao.getAllBusinessUnitList();
            GBusinessUnit buFromDb = null;
            Date currentDate = utilDAO.getCurrentUTCDate();
            for(GBusinessUnit buFromDbOld : buObjList) {
                if ("T".equals(buFromDbOld.getActivateOpWitness())) {
                    buFromDb = new GBusinessUnit();
                    String[] ignoreProperties = {"reportHeaderImage"};
                    BeanUtils.copyProperties(buFromDbOld, buFromDb, ignoreProperties);
                    buFromDbOld.setRStatus("I");
                    buFromDb.setReportHeaderImage(buFromDbOld.getReportHeaderImage());
                    buFromDbOld.setReportHeaderImage(null);
                    session.saveOrUpdate(buFromDbOld);

                    buFromDb.setActivateOpWitness("F");
                    buFromDb.setRevisedBy(userInfo.getLoginId());
                    buFromDb.setDateRevised(currentDate);
                    buFromDb.setBusinessUnitRev(buFromDb.getBusinessUnitRev() + 1);
                    buFromDb.setGBusinessUnitPk(0);
                    businessUnitService.addBusinessUnitExtension(buFromDbOld, buFromDb);
                    session.saveOrUpdate(buFromDb);
                }
            }
        }
        boolean shouldForceAllUsersChangePwdAtNextLogin = isForceAllUsersChangePwdAtNextLogin(gSetup, newSetup);
        if(shouldForceAllUsersChangePwdAtNextLogin) {
            userDAO.forceChangePasswdAllLogins(session);
        }
        return response;
    }

    /**
     * When the user changes minimum password age, minimum password length, password history, failed login lock,
     * and password complexity group box settings from Global product parameters screen, the system will need to force all users to change
     * password during next login.
     * @param gSetupFromDB - GSetup Object from Database
     * @param newSetup - GSetup Object being submitted newly by the user
     * @return true if all users must be forced to change password at next login
     */
    private boolean isForceAllUsersChangePwdAtNextLogin(GSetup gSetupFromDB, GSetup newSetup) {
        boolean shouldForceAllUsersChangePwdAtNextLogin = false;

        shouldForceAllUsersChangePwdAtNextLogin = !Objects.equals(gSetupFromDB.getPasswdMinAge(), newSetup.getPasswdMinAge());

        if(!shouldForceAllUsersChangePwdAtNextLogin) {
            shouldForceAllUsersChangePwdAtNextLogin = !Objects.equals(gSetupFromDB.getPasswdMinLength(), newSetup.getPasswdMinLength());
        }

        if (!shouldForceAllUsersChangePwdAtNextLogin) {
            shouldForceAllUsersChangePwdAtNextLogin = !Objects.equals(gSetupFromDB.getPasswdNumToRemember(), newSetup.getPasswdNumToRemember());
        }
        if (!shouldForceAllUsersChangePwdAtNextLogin) {
            shouldForceAllUsersChangePwdAtNextLogin = !Objects.equals(gSetupFromDB.getPasswdAllowAlpha(), newSetup.getPasswdAllowAlpha());
        }
        if (!shouldForceAllUsersChangePwdAtNextLogin) {
            shouldForceAllUsersChangePwdAtNextLogin = !Objects.equals(gSetupFromDB.getPasswdDiffAlias(), newSetup.getPasswdDiffAlias());
        }
        if (!shouldForceAllUsersChangePwdAtNextLogin) {
            shouldForceAllUsersChangePwdAtNextLogin = !Objects.equals(gSetupFromDB.getPasswdInactiveNumDays(), newSetup.getPasswdInactiveNumDays());
        }
        if (!shouldForceAllUsersChangePwdAtNextLogin) {
            shouldForceAllUsersChangePwdAtNextLogin = (gSetupFromDB.getLockLoginCount() != newSetup.getLockLoginCount());
        }

        return shouldForceAllUsersChangePwdAtNextLogin;
    }

    public GSetupDTO getGSetup() throws Exception {
        GSetupDTO response = new GSetupDTO();
        GSetup gSetup = gSetupDao.getGSetup(TipUtils.TIPWEB_IDENTIFIER);
        BeanUtils.copyProperties(gSetup, response);
        return response;
    }

}
