// LINT_TAG 7D35DEE0335AAA787E731755925C4BC1D6C67D20FD26B7965FADF2335A9105E7
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.AccessControlDAO;
import com.tiptech.tipqadatamodel.dao.CountryCodeDAO;
import com.tiptech.tipqadatamodel.dao.ExportLicenseDAO;
import com.tiptech.tipqadatamodel.dao.ItemDAO;
import com.tiptech.tipqadatamodel.dao.SecurityDAO;
import com.tiptech.tipqadatamodel.dao.UserDAO;
import com.tiptech.tipqadatamodel.domain.AcExportClassification;
import com.tiptech.tipqadatamodel.domain.AcExportLicense;
import com.tiptech.tipqadatamodel.domain.AcExportLicenseAudit;
import com.tiptech.tipqadatamodel.domain.AcExportLicenseDetail;
import com.tiptech.tipqadatamodel.domain.GCountryCode;
import com.tiptech.tipqadatamodel.domain.GItemMaster;
import com.tiptech.tipqadatamodel.dto.AcExportLicenseDetailDTO;
import com.tiptech.tipqadatamodel.dto.ExportItemDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.ExportLicenseAuditTrailListResponseDTO;
import com.tiptech.tipqaservices.dto.ExportLicenseGetRequestDTO;
import com.tiptech.tipqaservices.dto.ExportLicenseGetResponseDTO;
import com.tiptech.tipqaservices.dto.ExportLicenseListDTO;
import com.tiptech.tipqaservices.dto.ExportLicenseQueryRequestDTO;
import com.tiptech.tipqaservices.dto.ExportLicenseUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.ExportLicenseUpdateResponseDTO;
import com.tiptech.tipqaservices.util.CodeMaintenanceUtilService;
import org.apache.commons.lang3.StringUtils;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.Collections;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.WeakHashMap;
import java.util.function.Function;
import java.util.stream.Collectors;

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import static java.util.Objects.isNull;

/**
 *
 * @author rjw
 */
@Service(value = "ExportLicenseService")
@Scope("singleton")
public class ExportLicenseService {
    @Autowired
    private ExportLicense exportLicense;
    
    @Autowired
    private UserInfo userInfo;
    
    @Autowired
    private ExportLicenseDAO exportLicenseDAO;
    
    @Autowired
    private BusinessUnitService businessUnitService;
    
    @Autowired
    private SessionFactory sessionFactory;
    
    @Autowired
    private DateUtils dateUtils;
    
    @Autowired
    private ItemDAO itemDao;
    
    @Autowired
    private UserDAO userDAO;
    
    @Autowired
    private CountryCodeDAO countryCodeDAO;
    
    @Autowired
    private MemoService memoService;
    
    @Autowired
    private SecurityDAO securityDAO;
    
    @Autowired
    private AccessControlDAO accessControlDAO;

    @Autowired
    private CodeMaintenanceUtilService codeMaintenanceUtilService;
    
    private long elsn = 0L;
    private boolean hasParts = false;
    private boolean foundPart = false;
    private boolean foundPartCountry = false;
    private boolean foundUserCountry = false;
    private boolean foundLogin = false;
    private boolean denyLogin = true;
    
    private WeakHashMap<String, List<String>> businessUnitMap = new WeakHashMap<>();
            
    public boolean exportRestricted(String partNumber, String countryCode, Boolean checkRestriction) {
        String loginId = userInfo.getLoginId();
        String businessUnit = userInfo.getBusinessUnit();
        
        if(!isNull(countryCode)) {}
        if(!isNull(checkRestriction)) {}
        
        boolean result = false;
        
        Map hm = exportLicense.getPartNumberMap();
        
        if ((partNumber == null) || (partNumber.isEmpty())) {
            //throw new IllegalArgumentException("Part Number field cannot be NULL or Empty.");
            //no part number not a good idea to throw exeption just make it no restricted
            return Boolean.FALSE;
        }
        
        if (hm != null && hm.containsKey(partNumber)) {
            Object valueInMap = hm.get(partNumber);
            if (valueInMap != null) {
                result = (Boolean) valueInMap;
            }
        } else {
            List<String> countryCodesAssociatedWithLoginID = exportLicenseDAO.getLoginCountryCodes(loginId); //BOL for admin ORA

            List<String> businessUnits = businessUnitMap.get(businessUnit); //PRD
                if (businessUnits == null) {
                    businessUnits = businessUnitService.getBusinessUnitList(businessUnit);
                    businessUnitMap.put(businessUnit, businessUnits);
                }
                GItemMaster gItemMaster = exportLicenseDAO.getPartProperties(partNumber, businessUnits); //Proprietary T Country Code BOL for PN.4.9.2024
                boolean isItemMasterProprietaryOrRestricted = "T".equals(gItemMaster.getProprietary()); //it would be true
                
            // Activate AC > Global > Export Control 
            if (exportLicense.getActivateExportControl()) { //yes
                boolean isExportLicenseRelationValidAndExists = false;
                List<String> exportLicenseList = exportLicenseDAO.doesExportLicenseRelationExistForLoginId(loginId,
                        countryCodesAssociatedWithLoginID, businessUnits); //yes EXP
                if(exportLicenseList != null && exportLicenseList.size() > 0){
                    isExportLicenseRelationValidAndExists = exportLicenseDAO.doesExportLicenseRelationExist(exportLicenseList, businessUnits, partNumber, gItemMaster.getCountryCode());
                    //this will be false as EXP2 exist for PRD, PN.4.9.2024 , UK and GT ITEM MASTER country code is BOL
                }
                
                //Item Master Has Country Code
                if (isNullorEmpty(gItemMaster.getCountryCode())) {  
                    //Item Master Proprietary / Restricted
                    if (!isItemMasterProprietaryOrRestricted) { 
                        result = false;
                        hm.put(partNumber, result);

                    } else { 
                        //Export License Relation
                        if(isExportLicenseRelationValidAndExists) { 
                                hm.put(partNumber, Boolean.FALSE);
                            } else { 
                                hm.put(partNumber, Boolean.TRUE);
                            }
                    }
                } else { 
                    //Login ID / Country Relation 
                    if(countryCodesAssociatedWithLoginID != null && countryCodesAssociatedWithLoginID.contains(gItemMaster.getCountryCode())) {
                        //so far countryCodesAssociatedWithLoginID is BOL and countryCodesAssociatedWithLoginID contains  BOL that is ITEM MASTER country code
                        //Item Master Proprietary / Restricted
                        if(isItemMasterProprietaryOrRestricted) { //yes it is
                            //Export License Relation Relation
                            if(isExportLicenseRelationValidAndExists) { // no this is false
                                hm.put(partNumber, Boolean.FALSE);
                            } else {
                                hm.put(partNumber, Boolean.TRUE); // partnumber should be restircted
                            }
                        } else {
                            hm.put(partNumber, Boolean.FALSE);
                        }
                    } else {
                    // JMW-0002.01: Item Master Proprietary / Restricted bypass — non-proprietary parts must pass regardless of country/license (Bug 2630314)
                    if (!isItemMasterProprietaryOrRestricted) {
                        hm.put(partNumber, Boolean.FALSE);
                    } else {
                    //Export License Relation Relation
                    if(isExportLicenseRelationValidAndExists) {
                            hm.put(partNumber, Boolean.FALSE);
                        } else {
                            hm.put(partNumber, Boolean.TRUE);
                        }
                    }
                    }
                }
            } else { // No Export License
                //Item Master Proprietary / Restricted
                if (isItemMasterProprietaryOrRestricted) {
                    // Security Group - Proprietary On
                    if(securityDAO.checkSecurityGroupProprietary(userInfo.getSecurityGroups(), "T", businessUnit)) {
                        hm.put(partNumber, Boolean.FALSE);
                    } else {
                        hm.put(partNumber, Boolean.TRUE);
                    }
                    }
                else {
                        hm.put(partNumber, Boolean.FALSE);
                    }
                }
            result = (Boolean) hm.get(partNumber);
        }
        return result;
    }
    
    public <T> List<T> filterExportUnrestricted(List<ExportItemDTO<T>> exportItems) {
        String loginId = userInfo.getLoginId();
        String businessUnit = userInfo.getBusinessUnit();
        List<String> countryCodesAssociatedWithLoginID = exportLicenseDAO.getLoginCountryCodes(loginId);
        boolean securityGroupProprietary = securityDAO.checkSecurityGroupProprietary(userInfo.getSecurityGroups(), "T", businessUnit);
        List<String> businessUnits = businessUnitMap.get(businessUnit);
        if (businessUnits == null) {
            businessUnits = businessUnitService.getBusinessUnitList(businessUnit);
            businessUnitMap.put(businessUnit, businessUnits);
        }

        List<String> exportLicenseNameList = exportLicenseDAO.doesExportLicenseRelationExistForLoginId(loginId,
                countryCodesAssociatedWithLoginID, businessUnits);
        List<AcExportLicenseDetail> exportLicenseList = exportLicenseDAO.getExportLicenses(exportLicenseNameList, businessUnits);

        Map hm = exportLicense.getPartNumberMap();

        List<T> data = new ArrayList<>();

        for (ExportItemDTO<T> exportItem : exportItems) {
            String partNumber = exportItem.getPartNumber();
            if ((partNumber == null) || (partNumber.isEmpty())) {
                data.add(exportItem.getData());
                continue;
            }
            if (hm != null && hm.containsKey(partNumber)) {
                Object valueInMap = hm.get(partNumber);
                if (valueInMap != null) {
                    if (!((Boolean) valueInMap)) {
                        data.add(exportItem.getData());
                    }
                    continue;
                }
            }
            boolean isItemMasterProprietaryOrRestricted = "T".equals(exportItem.getProprietary());

            // Activate AC > Global > Export Control 
            if (exportLicense.getActivateExportControl()) {
                boolean isExportLicenseRelationValidAndExists = false;
                if (exportLicenseList != null && exportLicenseList.size() > 0) {
                    isExportLicenseRelationValidAndExists = checkForExportLicense(exportLicenseList, exportItem);
                }

                //Item Master Has Country Code
                if (isNullorEmpty(exportItem.getCountryCode())) {
                    //Item Master Proprietary / Restricted
                    if (!isItemMasterProprietaryOrRestricted) {
                        hm.put(partNumber, Boolean.FALSE);
                    } else {
                        //Export License Relation
                        if (isExportLicenseRelationValidAndExists) {
                            hm.put(partNumber, Boolean.FALSE);
                        } else {
                            hm.put(partNumber, Boolean.TRUE);
                        }
                    }
                } else {
                    //Login ID / Country Relation 
                    if (countryCodesAssociatedWithLoginID != null && countryCodesAssociatedWithLoginID.contains(exportItem.getCountryCode())) {
                        //Item Master Proprietary / Restricted
                        if (isItemMasterProprietaryOrRestricted) {
                            //Export License Relation Relation
                            if (isExportLicenseRelationValidAndExists) {
                                hm.put(partNumber, Boolean.FALSE);
                            } else {
                                hm.put(partNumber, Boolean.TRUE);
                            }
                        } else {
                            hm.put(partNumber, Boolean.FALSE);
                        }
                    } else {
                        // JMW-0002.01: Item Master Proprietary / Restricted bypass — non-proprietary parts must pass regardless of country/license (Bug 2630314)
                        if (!isItemMasterProprietaryOrRestricted) {
                            hm.put(partNumber, Boolean.FALSE);
                        } else {
                            //Export License Relation Relation
                            if (isExportLicenseRelationValidAndExists) {
                                hm.put(partNumber, Boolean.FALSE);
                            } else {
                                hm.put(partNumber, Boolean.TRUE);
                            }
                        }
                    }
                }
            } else { // No Export License
                //Item Master Proprietary / Restricted
                if (isItemMasterProprietaryOrRestricted) {
                    // Security Group - Proprietary On
                    if (securityGroupProprietary) {
                        hm.put(partNumber, Boolean.FALSE);
                    } else {
                        hm.put(partNumber, Boolean.TRUE);
                    }
                } else {
                    hm.put(partNumber, Boolean.FALSE);
                }
            }
            if (!((Boolean) hm.get(exportItem.getPartNumber()))) {
                data.add(exportItem.getData());
            }
        }
        return data;
    }
    
    public <T> boolean checkForExportLicense(List<AcExportLicenseDetail> exportLicenseList, ExportItemDTO<T> item) {
        for(AcExportLicenseDetail exportLicense : exportLicenseList) {
            if(("C".equals(exportLicense.getRecordType()) && StringHelper.areEqual(item.getCountryCode(), exportLicense.getCountryCode()) ||
                    (!"C".equals(exportLicense.getRecordType()) && !"L".equals(exportLicense.getRecordType()) && StringHelper.areEqual(item.getPartNumber(), exportLicense.getPartNumber())))) {
                return true;
            }
        }
        return false;
    }
    
//    public Boolean exportRestricted(String partNumber, String countryCode, Boolean checkRestriction) {
//        Boolean response;
//        
//        partNumber = StringUtils.trimToEmpty(partNumber); // remove control characters, whitespace & convert null to ""
//        // If ActivateExportControl is off and user has ProprietarySecurity, show part
//        if(!checkRestriction){
//            return false;
//        }
//        if (("".equals(partNumber)) || ((!exportLicense.getActivateExportControl()) && exportLicense.getAllowProprietary())) {
//            return false;
//        }
//        
//        Map hm = exportLicense.getPartNumberMap();
//        // if we've already found this part, don't bother checking again
//        if (hm.containsKey(partNumber)) {
//            response = (Boolean) hm.get(partNumber);
//        } else {
//            response = checkRestricted(partNumber, countryCode);
//            hm.put(partNumber, response);
//        }
//        return response;
//    }
        
    public Boolean exportRestricted(GItemMaster gItemMaster, String countryCode, Boolean checkRestriction) {
        Boolean response;
        String partNumber = gItemMaster.getPartNumber();
        
        partNumber = StringUtils.trimToEmpty(partNumber); // remove control characters, whitespace & convert null to ""
        // If ActivateExportControl is off and user has ProprietarySecurity, show part
        if(!checkRestriction){
            return false;
        }
        if (("".equals(partNumber)) || ((!exportLicense.getActivateExportControl()) && exportLicense.getAllowProprietary())) {
            return false;
        }
        
        Map hm = exportLicense.getPartNumberMap();
        // if we've already found this part, don't bother checking again
        if (hm.containsKey(partNumber)) {
            response = (Boolean) hm.get(partNumber);
        } else {
            response = checkRestricted(gItemMaster, countryCode);
            hm.put(partNumber, response);
        }
        return response;
    }

//    public void checkAllRestricted() {
//        List<String> businessUnits = businessUnitService.getBusinessUnitList(userInfo.getBusinessUnit());        
//        Map<String, ExportLicensePartInfo> entries = exportLicenseDAO.getAllPartProperties(businessUnits);
//        synchronized(ExportLicensePartsInfo.getInstance()) {
//            ExportLicensePartsInfo.getInstance().setExportLicensePartsInfo(entries);
//        }
//    }

    private Boolean checkRestricted(String partNumber, String countryCode) {
        List<String> businessUnits = businessUnitService.getBusinessUnitList(userInfo.getBusinessUnit());        
        GItemMaster gItemMaster = exportLicenseDAO.getPartProperties(partNumber, businessUnits);
        return checkRestricted(gItemMaster, countryCode);
    }
    
    private Boolean checkRestricted(GItemMaster gItemMaster, String countryCode) {
        String partNumber = StringUtils.trimToEmpty(gItemMaster.getPartNumber());
        gItemMaster = exportLicenseDAO.getPartProperties(gItemMaster);
        
        Boolean restricted = false;
        Map hm = exportLicense.getPartNumberMap();
        if (isNull(exportLicense.getCountryCodeMap()) || isNull(exportLicense.getLoginId())) {
            throw new IllegalArgumentException(exportLicense.toString());
        }
        
        // If ActivateExportControl is off, we already know user doesn't have Proprietary
        //  security so just check the Part Proprietary flag.
        //  If Part isn't proprietary then show part, othewise it's restricted.
        if (!exportLicense.getActivateExportControl()) {
            restricted = "T".equals(gItemMaster.getProprietary());
            hm.put(partNumber, restricted);
            return restricted;
        }    
        
        // At this point we know that ActivateExportControl is On, so all futher
        //  checks are done on that knowledge.

        // If Part CC is blank or it's in the users list of Country codes, we only
        //  allow acces if Part isn't proprietary, otherwise we have to check export
        //  license(s).
        if ("".equals(countryCode)) {
            countryCode = gItemMaster.getCountryCode();
        }
        
        countryCode = StringUtils.trimToEmpty(countryCode); // remove control characters, whitespace & convert null to ""
        
        if(countryCode.isEmpty() || exportLicense.getCountryCodeMap().containsKey(countryCode)) {
            if ("F".equals(gItemMaster.getProprietary())) {//NOPMD
                restricted = false;
                hm.put(partNumber, restricted);
                return restricted;
            }            
        } 
        
        return checkExportLicense(partNumber, countryCode);
    }
    
    private boolean checkExportLicense(String partNumber, String countryCode) {
        // We've now checked for any condition that would allow us to skip the
        //  Export License Relation check.
        
        foundPart = false;
        foundPartCountry = false;
        foundUserCountry = false;
        foundLogin = false;
        denyLogin = true;
        hasParts = false;
        elsn = 0;
        
        List<AcExportLicenseDetail> licenses = exportLicense.getLicenseDetails();
        for (AcExportLicenseDetail licenseDetail : licenses) {
            if (elsn != licenseDetail.getElsn()) {
                Boolean result = doLicenseCheck(licenseDetail.getElsn());
                if (!result) {
                    return result;
                }
            }
            
            String recordType = licenseDetail.getRecordType();
            if ("C".equals(recordType)) {
                if (countryCode.equals(licenseDetail.getCountryCode())) {
                    foundPartCountry = true;
                }
                
                if (exportLicense.getCountryCodeMap().containsKey(countryCode)) {
                    foundUserCountry = true;
                }
            }
            
            if ("L".equals(recordType)) {
                if (exportLicense.getLoginId().equals(licenseDetail.getLoginid())) {//NOPMD
                    foundLogin = true;
                    if ("T".equals(licenseDetail.getPermission())) {
                        denyLogin = false;
                    }
                }
            }
            
            if ("P".equals(recordType) || "U".equals(recordType)) {
                hasParts = true;
                if (partNumber.equals(licenseDetail.getPartNumber())) {
                    foundPart = true;
                }
            }
        }
        return actuallyDoLicenseCheck();
    }
    
    private boolean actuallyDoLicenseCheck() {
        boolean response = true;

        if (!(foundLogin && denyLogin)) {  // We've denied access for this user to either the country or part   //NOPMD    
            // For the license to be valid, it needs to contain either a PartNumber
            // or a country.
            if (foundPart && foundLogin) {
                // Somewhere along the line they gave specific access to this part for
                // this user, so they're allowed to see the part regardless of
                // whether or not it's in the users allowable countries.
                response = false;
            }

            if (response && foundPartCountry && foundLogin) {
                if ((hasParts && foundPart) || !hasParts) {     //NOPMD
                    response = false;  // Permission granted, user can see this part.
                }
            }

            if (response && foundUserCountry && hasParts && foundPart) {
                response = false;  // Permission granted, user can see this part.
            }
        }
        
        return response;
    }
    
    private Boolean doLicenseCheck(long newElsn) {
        Boolean response = true;
      
        // first time thru this will be 0 or if there is bad data with no ELSN,
        // either way we should skip the checking.
        if (elsn > 0) {
            // We've completed a license, time to check and see if it allows access.
            response = actuallyDoLicenseCheck();
        }

        foundPart = false;
        foundPartCountry = false;
        foundUserCountry = false;
        foundLogin = false;
        denyLogin = true;
        hasParts = false;
        elsn = newElsn;
        
        return response;
    }
    
    public ExportLicenseListDTO getExportLicenseQueryResult(ExportLicenseQueryRequestDTO request ) {
        ExportLicenseListDTO response = new ExportLicenseListDTO();
        List<String> businessUnitList = null;
        if(request.isIncludeChildBU()){
            businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        }
        else{
             businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        }
       
        List<AcExportLicense> licenseList = exportLicenseDAO.getExportLicenseQueryResult(businessUnitList, request.getExportLicense(), request.getExportLicenseDesc(), 
                request.getExportAgency(), request.getExportDestCountry(), request.getExportDatePreparedFrom(), request.getExportDatePreparedTo(), 
                request.getExportDateValidFrom(), request.getExportDateValidTo(), request.getExportType(), request.getPmddtcCode(), request.getRStatus(),
                request.getExportClassificationUs(), request.getExportClassificationUk());
        response.setExportLicenseList(licenseList);
        return response;
    }
    
    public ExportLicenseAuditTrailListResponseDTO getExportLicenseAuditTrailList(ExportLicenseGetRequestDTO request ) {
        ExportLicenseAuditTrailListResponseDTO response = new ExportLicenseAuditTrailListResponseDTO();
        List<AcExportLicenseAudit> licenseList = exportLicenseDAO.getExportLicenseAuditTrailList(request.getElsn(), request.getBusinessUnit());
        response.setExportLicenseHistoryList(licenseList);
        return response;
    }
    
    public ExportLicenseGetResponseDTO getExportLicenseData(ExportLicenseGetRequestDTO request ) {
        ExportLicenseGetResponseDTO response = new ExportLicenseGetResponseDTO();
        AcExportLicense exportLicenseRecord = null;
        if(request.getRevision() == 0) {
            exportLicenseRecord = exportLicenseDAO.getExportLicenseRecord(request.getElsn(), request.getBusinessUnit());
        } else {
            AcExportLicenseAudit exportLicenseAudit = exportLicenseDAO.getExportLicenseAuditRecord(request.getElsn(), request.getRevision(), request.getBusinessUnit());
            if(exportLicenseAudit != null) {
                exportLicenseRecord = new AcExportLicense();
                if(isNull(exportLicenseAudit.getAcExportLicensePk())){
                    exportLicenseAudit.setAcExportLicensePk(new Long(0));
                }
                BeanUtils.copyProperties(exportLicenseAudit, exportLicenseRecord);
            }
        }
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        if(exportLicenseRecord != null) {
            List<AcExportLicenseDetailDTO> exportLicenseRelation = exportLicenseDAO.getExportLicenseRelation(request.getElsn(), request.getRevision(), request.getBusinessUnit(), businessUnitList);    
            response.setExportLicenseRecord(exportLicenseRecord);
            response.setExportLicenseRelations(exportLicenseRelation);
        } else {
            response.setMessage("RECORD_NOT_FOUND");
        }        
        return response;
    }
    
    public ExportLicenseUpdateResponseDTO updateExportLicense(ExportLicenseUpdateRequestDTO request ) throws Exception {
        ExportLicenseUpdateResponseDTO response = new ExportLicenseUpdateResponseDTO();
        if (request.isIsNew() || request.isIsReactivate()) {
            String duplicateCodeFoundMessage = codeMaintenanceUtilService.isDuplicateCodeFound(AcExportLicense.class,
                    "exportLicense", request.getExportLicenseRecord().getExportLicense(),
                    request.getExportLicenseRecord().getBusinessUnit(), request.isIsNew(), request.isIsReactivate());
            if (!isNullorEmpty(duplicateCodeFoundMessage)) {
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                response.setMessage(duplicateCodeFoundMessage);
                return response;
            }
        }
        
        Date now = dateUtils.getCurrentUTCDate();
        List<String> businessUnitList = businessUnitService.getChildParentBusinessUnitList(request.getExportLicenseRecord().getBusinessUnit());

        AcExportLicense exportLicense = new AcExportLicense();
        if(!request.isIsNew()) {
            exportLicense = exportLicenseDAO.getExportLicenseRecord(request.getExportLicenseRecord().getElsn(), request.getExportLicenseRecord().getBusinessUnit());
            if(exportLicense == null) {
                response.setSuccess(false);
                response.setMessage("RECORD_NOT_FOUND");
                return response;
            }
            
        }
        //Return if there is any invalid data
        if(!request.isIsReactivate() && !this.validateExportLicenseRelations(businessUnitList, request.getExportLicenseRelations(), response)) {
            return response;
        }
        if(!request.isIsReactivate() && !this.validateExportLicenseClassification(businessUnitList, request.getExportLicenseRecord().getExportClassificationUs(), 
                request.getExportLicenseRecord().getExportClassificationUk(), response)) {
            return response;
        }
        AcExportLicense exportLicenseDto = request.getExportLicenseRecord();
        String[] propertiesToIgnore = {"acExportLicensePk", "dateModified", "whoModified", "revision"};
        BeanUtils.copyProperties(exportLicenseDto, exportLicense, propertiesToIgnore);
        exportLicense.setWhoModified(request.getLoginId());
        exportLicense.setDateModified(now);
        exportLicense.setRevision(exportLicense.getRevision() + 1);
        if(request.isIsDeleting()) {
            exportLicense.setRStatus("I");
            exportLicense.setIsLicenseDeleted("T");
        } else {
            exportLicense.setRStatus("A");
            exportLicense.setIsLicenseDeleted("F");
        }
        if(request.isIsCommentUpdating()) {
            exportLicense.setExportCommentMtsn(memoService.saveMemo("AC", exportLicense.getBusinessUnit(), request.getCommentText(), exportLicense.getExportCommentMtsn()));
        }
        Session session = sessionFactory.openSession();
        Transaction tx = session.beginTransaction();
        tx.setTimeout(10000);
        
        try {
            //Save the main export license record
            exportLicenseDAO.saveExportLicense(exportLicense, session);
            //Save the relation
            if(!request.isIsDeleting() && !request.isIsReactivate()) {
                List<AcExportLicenseDetail> oldRelations = exportLicenseDAO.getExportLicenseRelation(request.getExportLicenseRecord().getElsn(), request.getExportLicenseRecord().getBusinessUnit());
                Map<Long, AcExportLicenseDetail> oldRelationsMap = oldRelations.stream().collect(Collectors.toMap(AcExportLicenseDetail::getDetailElsn, Function.identity()));
                List<AcExportLicenseDetailDTO> relationRecords = request.getExportLicenseRelations();
                Map<Long, AcExportLicenseDetail> newRelationsMap = new HashMap<>();
                List<AcExportLicenseDetail> updatedRelationRecords = new ArrayList<>();
                
                //Add new relations in DB
                for( int i =0 ; i< relationRecords.size(); i++) {
                    boolean isNew = false;
                    AcExportLicenseDetailDTO relationDTO = relationRecords.get(i);
                    AcExportLicenseDetail relation = new AcExportLicenseDetail();
                    BeanUtils.copyProperties(relationDTO, relation);
                    if(relation.getDetailElsn() == 0) {
                        isNew = true;
                    }
                    if(isNew) {
                        relation.setElsn(exportLicense.getElsn());
                        relation.setPermission(relation.getPermission() == null? "T" : relation.getPermission());
                    }
                    relation.setWhoModified(request.getLoginId());
                    relation.setDateModified(now);
                    relation.setRevision(exportLicense.getRevision());
                    exportLicenseDAO.saveExportLicenseDetail(relation, session);
                    updatedRelationRecords.add(relation);
                }
                //Remove deleted relation from DB
                newRelationsMap = updatedRelationRecords.stream().collect(Collectors.toMap(AcExportLicenseDetail::getDetailElsn, Function.identity()));
                for(Long elsn : oldRelationsMap.keySet()) {
                    if(newRelationsMap.get(elsn) == null) {
                        session.delete(oldRelationsMap.get(elsn));
                    }
                }
            }
            tx.commit();
            session.close();
            response.setSuccess(true);
        } catch (Exception e) {
            tx.rollback();
            session.close();
            response.setSuccess(false);
            throw e;
        }
        
        List<AcExportLicenseDetailDTO> exportLicenseRelation = exportLicenseDAO.getExportLicenseRelation(exportLicense.getElsn(), 0, exportLicense.getBusinessUnit(), businessUnitList);               
        response.setExportLicenseRecord(exportLicense);
        response.setExportLicenseRelations(exportLicenseRelation);
      
        return response;
    }
    
    private boolean validateExportLicenseRelations(List<String> businessUnitList, List<AcExportLicenseDetailDTO> relationRecords, ExportLicenseUpdateResponseDTO response) {
        //Validate Data
        for( int i =0 ; relationRecords != null && i< relationRecords.size(); i++) {
            if(relationRecords.get(i).getDetailElsn() != 0) {
                continue;
            }
            String recordType = relationRecords.get(i).getRecordType();
            switch(recordType){
                case "L":     //Login relation
                    List<String> loginIdList = userDAO.getLoginIdList(null, 
                            Collections.singletonList(relationRecords.get(i).getLoginid()),
                            relationRecords.get(i).getBusinessUnit());
                    if(loginIdList.isEmpty()) {
                        response.setMessage("EL_LOGIN_IDS_IS_INVALID");
                        response.setInvalidData(relationRecords.get(i).getLoginid());
                        return false;
                    }
                    break;
                case "U":    //Part Relation
                case "P":
                    GItemMaster aRecord = itemDao.getItemMasterAll(relationRecords.get(i).getPartNumber(), "A", businessUnitList);
                    if(aRecord == null) {
                        response.setMessage("EL_PART_NUMBERS_IS_INVALID");
                        response.setInvalidData(relationRecords.get(i).getPartNumber());
                        return false;
                    }
                    break;
                case "C":
                    GCountryCode countryCode = countryCodeDAO.getCountryCode(relationRecords.get(i).getCountryCode());
                     if(countryCode == null) {
                        response.setMessage("EL_COUNTRY_CODES_IS_INVALID");
                        response.setInvalidData(relationRecords.get(i).getCountryCode());
                        return false;
                    }
                    break;
                default:
                    break;
            }
        }
        return true;
    }
    
    private boolean validateExportLicenseClassification(List<String> businessUnitList, String exportClassificationUs, String exportClassificationUk, ExportLicenseUpdateResponseDTO response) {
        //Validate Data
        List<AcExportClassification> exportClassificationList = new ArrayList(); 
        
        if (!isNullorEmpty(exportClassificationUs)) {
            exportClassificationList = accessControlDAO.getExportClassifications(exportClassificationUs, null, "A", businessUnitList);
            if (exportClassificationList.isEmpty()) {
                response.setMessage("INVALID_EXPORT_CLASSIFICATION_US");
                response.setInvalidData(exportClassificationUs);
                return false;
            }
        }
        
        if (!isNullorEmpty(exportClassificationUk)) {
            exportClassificationList = accessControlDAO.getExportClassifications(exportClassificationUk, null, "A", businessUnitList);
            if (exportClassificationList.isEmpty()) {
                response.setMessage("INVALID_EXPORT_CLASSIFICATION_UK");
                response.setInvalidData(exportClassificationUk);
                return false;
            }
        }
            
        return true;
    }
    
}
