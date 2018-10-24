// LINT_TAG FFCCF52296779170FDA4AD73238E95506D683347A9CF58C73DBD26BC825387AA
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.domain.AcExportLicenseDetail;
import com.tiptech.tipqadatamodel.dao.ExportLicenseDAO;
import com.tiptech.tipqadatamodel.domain.AcExportLicense;
import com.tiptech.tipqadatamodel.domain.GItemMaster;
import com.tiptech.tipqadatamodel.dto.AcExportLicenseDetailDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqaservices.dto.ExportLicenseGetRequestDTO;
import com.tiptech.tipqaservices.dto.ExportLicenseGetResponseDTO;
import com.tiptech.tipqaservices.dto.ExportLicenseListDTO;
import com.tiptech.tipqaservices.dto.ExportLicenseQueryRequestDTO;
import com.tiptech.tipqaservices.dto.ExportLicenseUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.ExportLicenseUpdateResponseDTO;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import static java.util.Objects.isNull;
import java.util.function.Function;
import java.util.stream.Collectors;
import org.apache.commons.lang.StringUtils;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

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
    
    private long elsn = 0L;
    private boolean hasParts = false;
    private boolean foundPart = false;
    private boolean foundPartCountry = false;
    private boolean foundUserCountry = false;
    private boolean foundLogin = false;
    private boolean denyLogin = true;
    
    public Boolean exportRestricted(String partNumber, String countryCode, Boolean checkRestriction) {
        Boolean response;
        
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
            response = checkRestricted(partNumber, countryCode);
            hm.put(partNumber, response);
        }
        return response;
    }

    private Boolean checkRestricted(String partNumber, String countryCode) {
        List<String> businessUnits = businessUnitService.getBusinessUnitList(userInfo.getBusinessUnit());        
        GItemMaster gItemMaster = exportLicenseDAO.getPartProperties(partNumber, businessUnits);
        
        Boolean restricted = true;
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
        
        if ("".equals(countryCode) || exportLicense.getCountryCodeMap().containsKey(countryCode)) {
            if ("F".equals(gItemMaster.getProprietary())) {//NOPMD
                restricted = false;
                hm.put(partNumber, restricted);
                return restricted;
            }
        }
        
        // We've now checked for any condition that would allow us to skip the
        //  Export License Relation check.
        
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
        return restricted;
    }
    
    private Boolean doLicenseCheck(long newElsn) {
        Boolean response = true;
      
        // first time thru this will be 0 or if there is bad data with no ELSN,
        // either way we should skip the checking.
        if (elsn > 0) {
            // We've completed a license, time to check and see if it allows access.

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
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        List<AcExportLicense> licenseList = exportLicenseDAO.getExportLicenseQueryResult(businessUnitList, request.getExportLicense(), request.getExportLicenseDesc(), request.getExportAgency(), request.getExportDestCountry(), request.getExportDatePreparedFrom(), request.getExportDatePreparedTo(), request.getExportDateValidFrom(), request.getExportDateValidTo(), request.getExportType(), request.getPmddtcCode(), request.getIsLicenseDeleted());
        response.setExportLicenseList(licenseList);
        return response;
    }
    
    public ExportLicenseGetResponseDTO getExportLicenseData(ExportLicenseGetRequestDTO request ) {
        ExportLicenseGetResponseDTO response = new ExportLicenseGetResponseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        AcExportLicense exportLicenseRecord = exportLicenseDAO.getExportLicenseRecord(request.getElsn(), businessUnitList);
        List<AcExportLicenseDetail> exportLicenseRelation = new ArrayList<>();
        if(exportLicenseRecord != null) {
            exportLicenseRelation = exportLicenseDAO.getExportLicenseRelation(request.getElsn(), exportLicenseRecord.getBusinessUnit());    
            response.setExportLicenseRecord(exportLicenseRecord);
            response.setExportLicenseRelations(exportLicenseRelation);
        } else {
            response.setMessage("RECORD_NOT_FOUND");
        }        
        return response;
    }
    
    public ExportLicenseUpdateResponseDTO updateExportLicense(ExportLicenseUpdateRequestDTO request ) throws SQLException {
        ExportLicenseUpdateResponseDTO response = new ExportLicenseUpdateResponseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getExportLicenseRecord().getBusinessUnit());
        Date now = dateUtils.getCurrentDBDate();
        AcExportLicense exportLicense = null;
        if(request.isIsNew()) {
            exportLicense = new AcExportLicense();
        } else {
            exportLicense = exportLicenseDAO.getExportLicenseRecord(request.getExportLicenseRecord().getElsn(), businessUnitList);
            if(exportLicense == null) {
                response.setSuccess(false);
                response.setMessage("RECORD_NOT_FOUND");
                return response;
            }
            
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
        Session session = sessionFactory.openSession();
        Transaction tx = session.beginTransaction();
        tx.setTimeout(10000);
        
        try {
            //Save the main export license record
            exportLicenseDAO.saveExportLicense(exportLicense, session);
            //Save the relation
            if(!request.isIsDeleting()) {
                List<AcExportLicenseDetail> oldRelations = exportLicenseDAO.getExportLicenseRelation(request.getExportLicenseRecord().getElsn(), exportLicense.getBusinessUnit());
                Map<Long, AcExportLicenseDetail> oldRelationsMap = oldRelations.stream().collect(Collectors.toMap(AcExportLicenseDetail::getDetailElsn, Function.identity()));
                List<AcExportLicenseDetailDTO> relationRecords = request.getExportLicenseRelations();
                Map<Long, AcExportLicenseDetail> newRelationsMap = new HashMap<>();
                   //Add new relations in DB
                for( int i =0 ; i< relationRecords.size(); i++) {
                    boolean isNew = false;
//                    AcExportLicenseDetailDTO relationDTO = relationRecords.get(i);
                    AcExportLicenseDetail relation = relationRecords.get(i);
                    if(relation.getDetailElsn() == 0) {
                        isNew = true;
                    }
                    if(isNew) {
                        String recordType = relation.getRecordType();
                        switch(recordType){
                            case "L":       //Login relation
                                //TODO validate login id
                                break;
                            case "U":    //Part Relation
                            case "P":
                                //TODO validate part
                                break;
                            case "C":
                                //TODO country code
                                break;
                            default:
                                break;
                        }
                        relation.setWhoModified(request.getLoginId());
                        relation.setDateModified(now); 
                        relation.setElsn(exportLicense.getElsn());
                        relation.setPermission(relation.getPermission() == null? "T" : relation.getPermission());
                        relation.setRevision(1);
                    } else {
                        relation.setRevision(oldRelationsMap.get(relation.getDetailElsn()).getRevision() + 1);
                    }
                    exportLicenseDAO.saveExportLicenseDetail(relation, session);
                }
                //Remove deleted relation from DB
                newRelationsMap = relationRecords.stream().collect(Collectors.toMap(AcExportLicenseDetail::getDetailElsn, Function.identity()));
                for(Long elsn : oldRelationsMap.keySet()) {
                    if(newRelationsMap.get(elsn) == null) {
                        session.delete(oldRelationsMap.get(elsn));
                    }
                }
            }
            tx.commit();
            session.close();
        } catch (Exception e) {
            tx.rollback();
            session.close();
            throw e;
        }
        
        List<AcExportLicenseDetail> exportLicenseRelation = exportLicenseDAO.getExportLicenseRelation(exportLicense.getElsn(), exportLicense.getBusinessUnit());    
        response.setExportLicenseRecord(exportLicense);
        response.setExportLicenseRelations(exportLicenseRelation);
      
        return response;
    }
    
}
