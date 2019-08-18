// LINT_TAG EAC1C7A23E82E1FB905185E70F40B76C85CFF20547596DF4DF4B5701F63A7957
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.CustomElementDAO;
import com.tiptech.tipqadatamodel.dao.PopupMigrationDAO;
import com.tiptech.tipqadatamodel.domain.GDllForms;
import com.tiptech.tipqadatamodel.domain.GUiCustomRecords;
import com.tiptech.tipqadatamodel.domain.GUiElements;
import com.tiptech.tipqadatamodel.domain.GUiRecordsToElements;
import com.tiptech.tipqadatamodel.domain.NcCustomData;
import com.tiptech.tipqadatamodel.domain.NcDisPopup;
import com.tiptech.tipqadatamodel.domain.NcTypeHist;
import com.tiptech.tipqadatamodel.domain.PopupMigrationStatus;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.PopupMigrationRequestDTO;
import com.tiptech.tipqaservices.dto.SuccessDTO;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.stream.Collectors;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

@Service(value = "PopupMigrationService")
@Scope("singleton")
public class PopupMigrationService {
    
    final static Logger logger = LogManager.getLogger(PopupMigrationService.class);

    @Autowired
    private SessionFactory sessionFactory;
    
    @Autowired
    private PopupMigrationDAO popupMigrationDao;
    
    @Autowired
    private CustomElementDAO customElementDao;
    
    @Autowired
    private DateUtils dateUtils;
    
    public BaseDTO migrateNcPopup21(PopupMigrationRequestDTO request) throws Exception {
        SuccessDTO response = new SuccessDTO();
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        long popupId = 21;
        String module = "NC";
        try {
            tx = session.beginTransaction();
            tx.setTimeout( 1000 );
            StringBuilder sb = new StringBuilder("Popup in One or more Nc Type can not be migrated because Custom Element records are already exist in database.");
            Map<String, String> unmigratableNcType = new HashMap<>();
            Map<String, String> migratableNcType = new HashMap<>();
            List<String> alreadyMigratedBusinessUnits = null;
            //Get all POPUP with PID 21 for all business units
            List<GDllForms> popupsByBusinessUnits = popupMigrationDao.getPopUpById(popupId, session);
            Set<String> businessUnits = new HashSet<String>();
            //Check if request params has business unit list in request
            if(request.getBusinessUnits() != null && !request.getBusinessUnits().isEmpty()) {
                businessUnits.addAll(request.getBusinessUnits());
            } else {
                businessUnits = popupsByBusinessUnits.stream().map(GDllForms::getBusinessUnit).collect(Collectors.toSet());
            }
            Date dateNow = dateUtils.getCurrentDBDate();
            //Get all Nc Type with different revisions where Popup 21 is being used. List is ordered by Nc Type and Type Revision (It is important)
            List<NcTypeHist> ncTypeByRevision =  popupMigrationDao.getNcTypeByPopupId(popupId, session);
            //Group by Nc Type by business units
            Map<String, List<NcTypeHist>> ncTypeByBusinessUnit = ncTypeByRevision.stream().collect(Collectors.groupingBy(NcTypeHist::getBusinessUnit));
                            
            List<PopupMigrationStatus> migrationStatus = popupMigrationDao.getStatusByPopupId(popupId, module, businessUnits, session);
            if(migrationStatus != null) {
                 alreadyMigratedBusinessUnits = migrationStatus.stream().map(PopupMigrationStatus::getBusinessUnit).collect(Collectors.toList());
            }
            if(alreadyMigratedBusinessUnits == null || alreadyMigratedBusinessUnits.isEmpty()) {
                //Process the migration for each business unit
                for(String businessUnit: businessUnits) {
                    Map<String, Long> elementIdByPopupField = new HashMap<>();
                    //For each business unit create G_UI_ELEMENTS record
                    List<GUiElements> uiElements = generateUiElementRecordsForNcPopUp21(businessUnit, dateNow, session, elementIdByPopupField);    
                    List<NcTypeHist> ncTypeListByRevision = ncTypeByBusinessUnit.get(businessUnit); 
                    if(ncTypeListByRevision != null && !ncTypeListByRevision.isEmpty()) {   
                        for(NcTypeHist ncType : ncTypeListByRevision) {
                            if(migratableNcType.get(ncType.getTypeCode()+ncType.getBusinessUnit()) == null && unmigratableNcType.get(ncType.getTypeCode()+ncType.getBusinessUnit()) == null) {
                                //Get all G_UI_CUSTOM_RECORDS for all revision of Nc Type.
                                List<GUiCustomRecords> customRecords = popupMigrationDao.getGUiCustomRecordsByModulePk(ncType.getNcTypePk(), session);
                                if(customRecords.isEmpty()) {
                                    migratableNcType.put(ncType.getTypeCode()+ncType.getBusinessUnit(), ncType.getTypeCode());
                                } else {
                                    unmigratableNcType.put(ncType.getTypeCode()+ncType.getBusinessUnit(), ncType.getTypeCode());
                                }
                            }
                        }
                        if(unmigratableNcType.isEmpty() && !migratableNcType.isEmpty()) {
                            //Popup in this Nc Type can be migrated
                            String prevNcType = null;
                            long prevRevision = 1; 
                            for(NcTypeHist ncTypeHist : ncTypeListByRevision) {
                                if(!ncTypeHist.getTypeCode().equals(prevNcType)) {
                                    prevNcType = ncTypeHist.getTypeCode();
                                    prevRevision = 1; 
                                }
                                //Create G_UI_CUSTOM_RECORDS record
                                GUiCustomRecords record = new GUiCustomRecords(prevRevision++, "system", dateNow, "A", module, ncTypeHist.getNcTypePk(), ncTypeHist.getTypeRev(), "T");
                                customElementDao.createOrUpdateCustomRecord(session, record);
                                //Insert G_UI_RECORDS_TO_ELEMENTS
                                for(GUiElements uiElement : uiElements) {
                                    if(ncTypeHist.getTypeDisPopup() != null && ncTypeHist.getTypeDisPopup() == 21) {
                                        GUiRecordsToElements operationToCustomRecordRelation = new GUiRecordsToElements(record.getGUiCustomRecordsPk(), uiElement.getElementId(), ncTypeHist.getFrcCmpltDisPop(), "ncDisposition");
                                        customElementDao.updateRecordsToElementsRelation(session, operationToCustomRecordRelation);
                                    }
                                    if(ncTypeHist.getTypeClsPopup() != null && ncTypeHist.getTypeClsPopup() == 21){
                                        GUiRecordsToElements operationToCustomRecordRelation2 = new GUiRecordsToElements(record.getGUiCustomRecordsPk(), uiElement.getElementId(), ncTypeHist.getFrcCmpltClsPop(), "ncClosure");
                                        customElementDao.updateRecordsToElementsRelation(session, operationToCustomRecordRelation2);
                                    }
                                }
                            }
                            //Get existing data for the Popup
                            List<NcDisPopup> ncPopUpData = popupMigrationDao.getNcDisPopup(businessUnit, session);
                            //For each row create NC_CUSTOM_DATA
                            for(NcDisPopup dataRow : ncPopUpData) {
                                if(!StringHelper.isNullorEmpty(dataRow.getSpecNumber()) && elementIdByPopupField.get("specNumber") != null) {
                                    NcCustomData ncCustomData = new NcCustomData(dataRow.getSpecNumber(), null, "system", dateNow, 1, dataRow.getNcsn(), dataRow.getNcLetter(), dataRow.getLineNumber(), "popup", elementIdByPopupField.get("specNumber"), elementIdByPopupField.get("specNumber"), businessUnit);
                                    session.save(ncCustomData);
                                }
                                if(!StringHelper.isNullorEmpty(dataRow.getSpecNumber()) && elementIdByPopupField.get("paraNumber") != null) {
                                    NcCustomData ncCustomData = new NcCustomData(dataRow.getParaNumber(), null, "system", dateNow, 1, dataRow.getNcsn(), dataRow.getNcLetter(), dataRow.getLineNumber(), "popup", elementIdByPopupField.get("paraNumber"), elementIdByPopupField.get("paraNumber"), businessUnit);
                                    session.save(ncCustomData);
                                }
                                if(!StringHelper.isNullorEmpty(dataRow.getSpecNumber()) && elementIdByPopupField.get("WOReq") != null) {
                                    NcCustomData ncCustomData = new NcCustomData(dataRow.getWOReq(), null, "system", dateNow, 1, dataRow.getNcsn(), dataRow.getNcLetter(), dataRow.getLineNumber(), "popup", elementIdByPopupField.get("WOReq"), elementIdByPopupField.get("WOReq"), businessUnit);
                                    session.save(ncCustomData);
                                }
                                if(!StringHelper.isNullorEmpty(dataRow.getSpecNumber()) && elementIdByPopupField.get("WONumber") != null) {
                                    NcCustomData ncCustomData = new NcCustomData(dataRow.getWONumber(), null, "system", dateNow, 1, dataRow.getNcsn(), dataRow.getNcLetter(), dataRow.getLineNumber(), "popup", elementIdByPopupField.get("WONumber"), elementIdByPopupField.get("WONumber"), businessUnit);
                                    session.save(ncCustomData);
                                }
                                if(!StringHelper.isNullorEmpty(dataRow.getSpecNumber()) && elementIdByPopupField.get("code") != null) {
                                    NcCustomData ncCustomData = new NcCustomData(dataRow.getCode(), null, "system", dateNow, 1, dataRow.getNcsn(), dataRow.getNcLetter(), dataRow.getLineNumber(), "popup", elementIdByPopupField.get("code"), elementIdByPopupField.get("code"), businessUnit);
                                    session.save(ncCustomData);
                                }
                                if(!StringHelper.isNullorEmpty(dataRow.getSpecNumber()) && elementIdByPopupField.get("hours") != null) {
                                    NcCustomData ncCustomData = new NcCustomData(null, dataRow.getHours(), "system", dateNow, 1, dataRow.getNcsn(), dataRow.getNcLetter(), dataRow.getLineNumber(), "popup", elementIdByPopupField.get("hours"), elementIdByPopupField.get("hours"), businessUnit);
                                    session.save(ncCustomData);
                                }
                                if(!StringHelper.isNullorEmpty(dataRow.getSpecNumber()) && elementIdByPopupField.get("cost") != null) {
                                    NcCustomData ncCustomData = new NcCustomData(null, dataRow.getCost(), "system", dateNow, 1, dataRow.getNcsn(), dataRow.getNcLetter(), dataRow.getLineNumber(), "popup", elementIdByPopupField.get("cost"), elementIdByPopupField.get("cost"), businessUnit);
                                    session.save(ncCustomData);
                                }
                            }
                        } else {
                            //Popup in this Nc Type can not be migrated
                            //In order to migrate we will need to delete all G_UI_CUSTOM_RECORDS which will result in loosing all Custom Elements which are added using NC Type Ui Configuration
                            sb.append(" NC Type: ");
                            for(Map.Entry<String, String> entry : unmigratableNcType.entrySet()) {
                                sb.append(entry.getValue()).append("(").append(businessUnit).append(") ");
                            }
                        }
                    }
                }
                if(unmigratableNcType.isEmpty()) {
                    if(migratableNcType.isEmpty()) {
                        response.setMessage("No NC Type avilable which has Popup 21.");
                    } else {
                        response.setMessage("Migration completed successfully."); 
                        for(String businessUnit: businessUnits) {
                            PopupMigrationStatus statusRecord = new PopupMigrationStatus(popupId, module, businessUnit, dateNow);
                            session.save(statusRecord);
                        }
                        response.setSuccess(true);
                    }
                    tx.commit();
                } else {
                    tx.rollback();
                    response.setMessage(sb.toString());
                }
            } else {
                String message = "Popup(21) in one or more Business Units " +  String.join(",", alreadyMigratedBusinessUnits) +" has already been migrated.";
                response.setMessage(message);
            }
        } catch ( Exception e ) {
            if ( tx != null ) {
                tx.rollback();
            }
            Exception exception = new Exception(e);
            throw exception;
        } finally {
            session.close();
        }
        return response;
    }

    private List<GUiElements> generateUiElementRecordsForNcPopUp21(String businessUnit, Date dateNow, Session session, Map<String, Long> elementByPopupField) {
        List<GUiElements> uiElements = new ArrayList<>();
        GUiElements element1 = new GUiElements("Spec Number", "input", 1, "A", "F", "", "system", dateNow, businessUnit, "F", "T", "F", "F", "F", "F", "F", "F", "F", "O", "T");
        GUiElements element2 = new GUiElements("Para Number", "input", 1, "A", "F", "", "system", dateNow, businessUnit, "F", "T", "F", "F", "F", "F", "F", "F", "F", "O", "T");
        GUiElements element3 = new GUiElements("W/O Required", "checkbox", 1, "A", "F", "", "system", dateNow, businessUnit, "F", "T", "F", "F", "F", "F", "F", "F", "F", "O", "T");
        GUiElements element4 = new GUiElements("W/O Number", "input", 1, "A", "F", "", "system", dateNow, businessUnit, "F", "T", "F", "F", "F", "F", "F", "F", "F", "O", "T");
        GUiElements element5 = new GUiElements("Code", "input", 1, "A", "F", "", "system", dateNow, businessUnit, "F", "T", "F", "F", "F", "F", "F", "F", "F", "O", "T");
        GUiElements element6 = new GUiElements("Hours", "number", 1, "A", "F", "", "system", dateNow, businessUnit, "F", "T", "F", "F", "F", "F", "F", "F", "F", "O", "T");
        GUiElements element7 = new GUiElements("Cost", "number", 1, "A", "F", "", "system", dateNow, businessUnit, "F", "T", "F", "F", "F", "F", "F", "F", "F", "O", "T");
        customElementDao.createCustomElement(session, element1, "{}");
        session.flush();
        customElementDao.createCustomElement(session, element2, "{}");
        session.flush();
        customElementDao.createCustomElement(session, element3, "{}");
        session.flush();
        customElementDao.createCustomElement(session, element4, "{}");
        session.flush();
        customElementDao.createCustomElement(session, element5, "{}");
        session.flush();
        customElementDao.createCustomElement(session, element6, "{}");
        session.flush();
        customElementDao.createCustomElement(session, element7, "{}");
        session.flush();
        uiElements.add(element1);
        uiElements.add(element2);
        uiElements.add(element3);
        uiElements.add(element4);
        uiElements.add(element5);
        uiElements.add(element6);
        uiElements.add(element7);
        elementByPopupField.put("specNumber", element1.getElementId());
        elementByPopupField.put("paraNumber", element2.getElementId());
        elementByPopupField.put("WOReq", element3.getElementId());
        elementByPopupField.put("WONumber", element4.getElementId());
        elementByPopupField.put("code", element5.getElementId());
        elementByPopupField.put("hours", element6.getElementId());
        elementByPopupField.put("cost", element7.getElementId());

        return uiElements;
    }
    
}
