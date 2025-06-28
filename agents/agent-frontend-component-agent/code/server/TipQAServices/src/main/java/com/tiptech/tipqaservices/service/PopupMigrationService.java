// LINT_TAG 96C0523EEDD009E6DEBC1B0F8576380C37659E35FAC88693EEEE64CD127E0C91
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.CaTypeDAO;
import com.tiptech.tipqadatamodel.dao.CustomElementDAO;
import com.tiptech.tipqadatamodel.dao.NcTypeDAO;
import com.tiptech.tipqadatamodel.dao.PopupMigrationDAO;
import com.tiptech.tipqadatamodel.domain.CaCustomData;
import com.tiptech.tipqadatamodel.domain.CaGenericPop1;
import com.tiptech.tipqadatamodel.domain.CaGenericPop2;
import com.tiptech.tipqadatamodel.domain.CaType;
import com.tiptech.tipqadatamodel.domain.CaTypeHist;
import com.tiptech.tipqadatamodel.domain.GDllForms;
import com.tiptech.tipqadatamodel.domain.GUiCustomRecords;
import com.tiptech.tipqadatamodel.domain.GUiElements;
import com.tiptech.tipqadatamodel.domain.GUiRecordsToElements;
import com.tiptech.tipqadatamodel.domain.NcCustomData;
import com.tiptech.tipqadatamodel.domain.NcDisPopup;
import com.tiptech.tipqadatamodel.domain.NcGenericPop6;
import com.tiptech.tipqadatamodel.domain.NcPopup;
import com.tiptech.tipqadatamodel.domain.NcType;
import com.tiptech.tipqadatamodel.domain.NcTypeHist;
import com.tiptech.tipqadatamodel.domain.PopupMigrationStatus;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.PopupMigrationRequestDTO;
import com.tiptech.tipqaservices.dto.SuccessDTO;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.stream.Collectors;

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

    @Autowired
    private NcTypeDAO ncTypeDao;

    @Autowired
    private CaTypeDAO caTypeDao;

    private SuccessDTO migrateNcPopup(PopupMigrationRequestDTO request, long popupId, String module) throws Exception {
        SuccessDTO response = new SuccessDTO();
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout( 1000 );
            Map<String, String> migratableType = new HashMap<>();
            List<String> alreadyMigratedBusinessUnits = null;
            List<Long> popIdToMigrate = new ArrayList<>();
            popIdToMigrate.add(popupId);
            //Get all POPUP with specified popupID for all business units
            List<GDllForms> popupsByBusinessUnits = popupMigrationDao.getPopUpById(popIdToMigrate, session, "NC");
            Set<String> businessUnits = new HashSet<String>();
            //Check if request params has business unit list in request
            if(request.getBusinessUnits() != null && !request.getBusinessUnits().isEmpty()) {
                businessUnits.addAll(request.getBusinessUnits());
            } else {
                businessUnits = popupsByBusinessUnits.stream().map(GDllForms::getBusinessUnit).collect(Collectors.toSet());
            }
            Date dateNow = dateUtils.getCurrentUTCDate();
            //Get all Nc Type with different revisions where specified popupID is being used. List is ordered by Nc Type and Type Revision (It is important)
            List<NcTypeHist> ncTypeByRevision =  popupMigrationDao.getNcTypeByPopupId(popupId, session);
            //Group by Nc Type by business units
            Map<String, List<NcTypeHist>> ncTypeByBusinessUnit = ncTypeByRevision.stream().collect(Collectors.groupingBy(NcTypeHist::getBusinessUnit));

            List<PopupMigrationStatus> migrationStatus = popupMigrationDao.getStatusByPopupId(popIdToMigrate, module, businessUnits, session);
            if(migrationStatus != null) {
                alreadyMigratedBusinessUnits = migrationStatus.stream().map(PopupMigrationStatus::getBusinessUnit).collect(Collectors.toList());
            }
            if(alreadyMigratedBusinessUnits == null || alreadyMigratedBusinessUnits.isEmpty()) {
                //Process the migration for each business unit
                for(String businessUnit: businessUnits) {
                    Map<String, Long> elementIdByPopupField = new HashMap<>();
                    List<NcTypeHist> ncTypeListByRevision = ncTypeByBusinessUnit.get(businessUnit);
                    if(ncTypeListByRevision != null && !ncTypeListByRevision.isEmpty()) {
                        for(NcTypeHist ncType : ncTypeListByRevision) {
                            migratableType.put(ncType.getTypeCode()+ncType.getBusinessUnit(), ncType.getTypeCode());
                        }
                        if(!migratableType.isEmpty()) {
                            //For each business unit create G_UI_ELEMENTS record
                            List<GUiElements> uiElements = new ArrayList<>();
                            if(popupId == 21) {
                                uiElements = generateUiElementRecordsForNcPopUp21(businessUnit, dateNow, session, elementIdByPopupField);
                            } else if(popupId == 32) {
                                uiElements = generateUiElementRecordsForNcPopUp32(businessUnit, dateNow, session, elementIdByPopupField);
                            } else if(popupId == 13) {
                                uiElements = generateUiElementRecordsForNcPopUp13(businessUnit, dateNow, session, elementIdByPopupField);
                            }
                            //Popup in this Nc Type can be migrated
                            String prevNcType = null;
                            long prevRevision = 1;
                            Map<String, NcType> ncTypeMap = new HashMap<>();
                            for(NcTypeHist ncTypeHist : ncTypeListByRevision) {
                                if(!ncTypeHist.getTypeCode().equals(prevNcType)) {
                                    prevNcType = ncTypeHist.getTypeCode();
                                    prevRevision = 1;
                                }
                                NcType ncType = ncTypeMap.get(ncTypeHist.getTypeCode());
                                long ncTypePk = 0;
                                if(ncType == null) {
                                    ncType = ncTypeDao.getNcType(session, ncTypeHist.getTypeCode(), 0, businessUnit);
                                    ncTypeMap.put(ncTypeHist.getTypeCode(), ncType);
                                }
                                if(ncType != null) {
                                    ncTypePk = ncType.getNcTypePk();
                                    GUiCustomRecords record = popupMigrationDao.getGUiCustomRecord(prevRevision, ncTypePk, ncTypeHist.getTypeRev(), session, "NC");
                                    if (record == null) {
                                        //Create G_UI_CUSTOM_RECORDS record
                                        record = new GUiCustomRecords(prevRevision, "system", dateNow, "A", module, ncTypePk, ncTypeHist.getTypeRev(), "T");
                                        customElementDao.createOrUpdateCustomRecord(session, record);
                                    }
                                    prevRevision++;
                                    //Insert G_UI_RECORDS_TO_ELEMENTS
                                    for (GUiElements uiElement : uiElements) {
                                        if (ncTypeHist.getTypeIdnPopup() != null && ncTypeHist.getTypeIdnPopup() == popupId) {
                                            GUiRecordsToElements operationToCustomRecordRelation = new GUiRecordsToElements(record.getGUiCustomRecordsPk(), uiElement.getElementId(), ncTypeHist.getFrcCmpltDisPop(), "F", "F", "ncIdentification");
                                            customElementDao.updateRecordsToElementsRelation(session, operationToCustomRecordRelation);
                                        }
                                        if (ncTypeHist.getTypePrePopup() != null && ncTypeHist.getTypePrePopup() == popupId) {
                                            GUiRecordsToElements operationToCustomRecordRelation = new GUiRecordsToElements(record.getGUiCustomRecordsPk(), uiElement.getElementId(), ncTypeHist.getFrcCmpltDisPop(), "F", "F", "ncDiscrepancy");
                                            customElementDao.updateRecordsToElementsRelation(session, operationToCustomRecordRelation);
                                        }
                                        if (ncTypeHist.getTypeCaPopup() != null && ncTypeHist.getTypeCaPopup() == popupId) {
                                            GUiRecordsToElements operationToCustomRecordRelation = new GUiRecordsToElements(record.getGUiCustomRecordsPk(), uiElement.getElementId(), ncTypeHist.getFrcCmpltDisPop(), "F", "F", "ncCauseCorrectiveAction");
                                            customElementDao.updateRecordsToElementsRelation(session, operationToCustomRecordRelation);
                                        }
                                        if (ncTypeHist.getTypeDisPopup() != null && ncTypeHist.getTypeDisPopup() == popupId) {
                                            GUiRecordsToElements operationToCustomRecordRelation = new GUiRecordsToElements(record.getGUiCustomRecordsPk(), uiElement.getElementId(), ncTypeHist.getFrcCmpltDisPop(), "F", "F", "ncDisposition");
                                            customElementDao.updateRecordsToElementsRelation(session, operationToCustomRecordRelation);
                                        }
                                        if (ncTypeHist.getTypeClsPopup() != null && ncTypeHist.getTypeClsPopup() == popupId) {
                                            GUiRecordsToElements operationToCustomRecordRelation2 = new GUiRecordsToElements(record.getGUiCustomRecordsPk(), uiElement.getElementId(), ncTypeHist.getFrcCmpltClsPop(), "F", "F", "ncClosure");
                                            customElementDao.updateRecordsToElementsRelation(session, operationToCustomRecordRelation2);
                                        }
                                    }
                                }
                            }
                            //Migrate the data from popup table to NC_CUSTOM_DATA
                            if(popupId == 21) {
                                this.migrateDataForPopup21(session, businessUnit, elementIdByPopupField, dateNow);
                            } else if(popupId == 32) {
                                this.migrateDataForPopup32(session, businessUnit, elementIdByPopupField, dateNow);
                            } else if(popupId == 13) {
                                this.migrateDataForPopup13(session, businessUnit, elementIdByPopupField, dateNow);
                            }
                        }
                    }
                }
                if(migratableType.isEmpty()) {
                    response.setMessage("No NC Type available which has Popup "+popupId);
                } else {
                    response.setMessage("Migration completed successfully.");
                    response.setSuccess(true);
                }
                for(String businessUnit: businessUnits) {
                    PopupMigrationStatus statusRecord = new PopupMigrationStatus(popupId, module, businessUnit, dateNow);
                    session.save(statusRecord);
                }
                tx.commit();
            } else {
                String message = "Popup("+popupId+") in one or more Business Units " +  String.join(",", alreadyMigratedBusinessUnits) +" has already been migrated.";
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

    public BaseDTO migrateNcPopup21(PopupMigrationRequestDTO request) throws Exception {
        long popupId = 21;
        String module = "NC";
        SuccessDTO response = migrateNcPopup(request, popupId, module);
        return response;
    }

    private void migrateDataForPopup21(Session session, String businessUnit, Map<String, Long> elementIdByPopupField, Date dateNow) {
        //Get existing data for the Popup
        List<NcDisPopup> ncPopUpData = popupMigrationDao.getNcDisPopup(businessUnit, session);
        //For each row create NC_CUSTOM_DATA
        for(NcDisPopup dataRow : ncPopUpData) {
            if(!StringHelper.isNullorEmpty(dataRow.getSpecNumber()) && elementIdByPopupField.get("specNumber") != null) {
                NcCustomData ncCustomData = new NcCustomData(dataRow.getSpecNumber(), null, "system", dateNow, 1, dataRow.getNcsn(), dataRow.getNcLetter(), dataRow.getLineNumber(), "popup", elementIdByPopupField.get("specNumber"), elementIdByPopupField.get("specNumber"), businessUnit);
                session.save(ncCustomData);
            }
            if(!StringHelper.isNullorEmpty(dataRow.getParaNumber()) && elementIdByPopupField.get("paraNumber") != null) {
                NcCustomData ncCustomData = new NcCustomData(dataRow.getParaNumber(), null, "system", dateNow, 1, dataRow.getNcsn(), dataRow.getNcLetter(), dataRow.getLineNumber(), "popup", elementIdByPopupField.get("paraNumber"), elementIdByPopupField.get("paraNumber"), businessUnit);
                session.save(ncCustomData);
            }
            if(!StringHelper.isNullorEmpty(dataRow.getWOReq()) && elementIdByPopupField.get("WOReq") != null) {
                NcCustomData ncCustomData = new NcCustomData(dataRow.getWOReq(), null, "system", dateNow, 1, dataRow.getNcsn(), dataRow.getNcLetter(), dataRow.getLineNumber(), "popup", elementIdByPopupField.get("WOReq"), elementIdByPopupField.get("WOReq"), businessUnit);
                session.save(ncCustomData);
            }
            if(!StringHelper.isNullorEmpty(dataRow.getWONumber()) && elementIdByPopupField.get("WONumber") != null) {
                NcCustomData ncCustomData = new NcCustomData(dataRow.getWONumber(), null, "system", dateNow, 1, dataRow.getNcsn(), dataRow.getNcLetter(), dataRow.getLineNumber(), "popup", elementIdByPopupField.get("WONumber"), elementIdByPopupField.get("WONumber"), businessUnit);
                session.save(ncCustomData);
            }
            if(!StringHelper.isNullorEmpty(dataRow.getCode()) && elementIdByPopupField.get("code") != null) {
                NcCustomData ncCustomData = new NcCustomData(dataRow.getCode(), null, "system", dateNow, 1, dataRow.getNcsn(), dataRow.getNcLetter(), dataRow.getLineNumber(), "popup", elementIdByPopupField.get("code"), elementIdByPopupField.get("code"), businessUnit);
                session.save(ncCustomData);
            }
            if(dataRow.getHours() != null && elementIdByPopupField.get("hours") != null) {
                NcCustomData ncCustomData = new NcCustomData(null, dataRow.getHours(), "system", dateNow, 1, dataRow.getNcsn(), dataRow.getNcLetter(), dataRow.getLineNumber(), "popup", elementIdByPopupField.get("hours"), elementIdByPopupField.get("hours"), businessUnit);
                session.save(ncCustomData);
            }
            if(dataRow.getCost() != null && elementIdByPopupField.get("cost") != null) {
                NcCustomData ncCustomData = new NcCustomData(null, dataRow.getCost(), "system", dateNow, 1, dataRow.getNcsn(), dataRow.getNcLetter(), dataRow.getLineNumber(), "popup", elementIdByPopupField.get("cost"), elementIdByPopupField.get("cost"), businessUnit);
                session.save(ncCustomData);
            }
        }
    }

    private List<GUiElements> generateUiElementRecordsForNcPopUp21(String businessUnit, Date dateNow, Session session, Map<String, Long> elementByPopupField) {
        List<GUiElements> uiElements = new ArrayList<>();
        GUiElements element1 = new GUiElements("Spec Number", "input", 1, "A", "F", "", "system", dateNow, businessUnit, "F", "T", "F", "F", "F", "F", "F", "F", "F", "F", "F","F", "F", "O", "T", "N", "F", "F", "F");
        GUiElements element2 = new GUiElements("Para Number", "input", 1, "A", "F", "", "system", dateNow, businessUnit, "F", "T", "F", "F", "F", "F", "F", "F", "F", "F", "F","F", "F", "O", "T", "N", "F", "F", "F");
        GUiElements element3 = new GUiElements("W/O Required", "checkbox", 1, "A", "F", "", "system", dateNow, businessUnit, "F", "T", "F", "F", "F", "F", "F", "F", "F", "F","F", "F", "F", "O", "T", "N", "F", "F", "F");
        GUiElements element4 = new GUiElements("W/O Number", "input", 1, "A", "F", "", "system", dateNow, businessUnit, "F", "T", "F", "F", "F", "F", "F", "F", "F", "F", "F", "F", "F", "O", "T", "N", "F", "F", "F");
        GUiElements element5 = new GUiElements("Code", "input", 1, "A", "F", "", "system", dateNow, businessUnit, "F", "T", "F", "F", "F", "F", "F", "F", "F", "F", "F","F", "F", "O", "T", "N", "F", "F", "F");
        GUiElements element6 = new GUiElements("Hours", "number", 1, "A", "F", "", "system", dateNow, businessUnit, "F", "T", "F", "F", "F", "F", "F", "F", "F", "F", "F","F", "F", "O", "T", "N", "F", "F", "F");
        GUiElements element7 = new GUiElements("Cost", "number", 1, "A", "F", "", "system", dateNow, businessUnit, "F", "T", "F", "F", "F", "F", "F", "F", "F", "F", "F","F", "F", "O", "T", "N", "F", "F", "F");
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

    public BaseDTO migrateNcPopup32(PopupMigrationRequestDTO request) throws Exception {
        long popupId = 32;
        String module = "NC";
        SuccessDTO response = migrateNcPopup(request, popupId, module);
        return response;
    }

    private void migrateDataForPopup32(Session session, String businessUnit, Map<String, Long> elementIdByPopupField, Date dateNow) {
        //Get existing data for the Popup
        List<NcGenericPop6> ncPopUpData = popupMigrationDao.getNcGeneriacPopup6(businessUnit, session);
        //For each row create NC_CUSTOM_DATA
        for(NcGenericPop6 dataRow : ncPopUpData) {
            if(dataRow.getDateDiscovered() != null && elementIdByPopupField.get("dateDiscovered") != null) {
                NcCustomData ncCustomData = new NcCustomData(null, null, dataRow.getDateDiscovered(), 0, "system", dateNow, 1, dataRow.getNcsn(), dataRow.getNcLetter(), dataRow.getLineNumber(), "popup", elementIdByPopupField.get("dateDiscovered"), elementIdByPopupField.get("dateDiscovered"), businessUnit);
                session.save(ncCustomData);
            }
            if(!StringHelper.isNullorEmpty(dataRow.getDiscoveryOp()) && elementIdByPopupField.get("discoveryOp") != null) {
                NcCustomData ncCustomData = new NcCustomData(dataRow.getDiscoveryOp(), null, null, 0, "system", dateNow, 1, dataRow.getNcsn(), dataRow.getNcLetter(), dataRow.getLineNumber(), "popup", elementIdByPopupField.get("discoveryOp"), elementIdByPopupField.get("discoveryOp"), businessUnit);
                session.save(ncCustomData);
            }
            if(!StringHelper.isNullorEmpty(dataRow.getPartNumber()) && elementIdByPopupField.get("partNumber") != null) {
                NcCustomData ncCustomData = new NcCustomData(dataRow.getPartNumber(), null, null, 0, "system", dateNow, 1, dataRow.getNcsn(), dataRow.getNcLetter(), dataRow.getLineNumber(), "popup", elementIdByPopupField.get("partNumber"), elementIdByPopupField.get("partNumber"), businessUnit);
                session.save(ncCustomData);
            }
            if(!StringHelper.isNullorEmpty(dataRow.getDrawingNumber()) && elementIdByPopupField.get("drawingNumber") != null) {
                NcCustomData ncCustomData = new NcCustomData(dataRow.getDrawingNumber(), null, null, 0, "system", dateNow, 1, dataRow.getNcsn(), dataRow.getNcLetter(), dataRow.getLineNumber(), "popup", elementIdByPopupField.get("drawingNumber"), elementIdByPopupField.get("drawingNumber"), businessUnit);
                session.save(ncCustomData);
            }
            if(!StringHelper.isNullorEmpty(dataRow.getDrawingRev()) && elementIdByPopupField.get("drawingRev") != null) {
                NcCustomData ncCustomData = new NcCustomData(dataRow.getDrawingRev(), null, null, 0, "system", dateNow, 1, dataRow.getNcsn(), dataRow.getNcLetter(), dataRow.getLineNumber(), "popup", elementIdByPopupField.get("drawingRev"), elementIdByPopupField.get("drawingRev"), businessUnit);
                session.save(ncCustomData);
            }
            if(!StringHelper.isNullorEmpty(dataRow.getDrawingSheet()) && elementIdByPopupField.get("drawingSheet") != null) {
                NcCustomData ncCustomData = new NcCustomData(dataRow.getDrawingSheet(), null, null, 0, "system", dateNow, 1, dataRow.getNcsn(), dataRow.getNcLetter(), dataRow.getLineNumber(), "popup", elementIdByPopupField.get("drawingSheet"), elementIdByPopupField.get("drawingSheet"), businessUnit);
                session.save(ncCustomData);
            }
            if(!StringHelper.isNullorEmpty(dataRow.getDrawingZone()) && elementIdByPopupField.get("drawingZone") != null) {
                NcCustomData ncCustomData = new NcCustomData(dataRow.getDrawingZone(), null, null, 0, "system", dateNow, 1, dataRow.getNcsn(), dataRow.getNcLetter(), dataRow.getLineNumber(), "popup", elementIdByPopupField.get("drawingZone"), elementIdByPopupField.get("drawingZone"), businessUnit);
                session.save(ncCustomData);
            }
            if(!StringHelper.isNullorEmpty(dataRow.getDrawAttach1()) && elementIdByPopupField.get("drawAttach1") != null) {
                NcCustomData ncCustomData = new NcCustomData(dataRow.getDrawAttach1(), null, null, 0, "system", dateNow, 1, dataRow.getNcsn(), dataRow.getNcLetter(), dataRow.getLineNumber(), "popup", elementIdByPopupField.get("drawAttach1"), elementIdByPopupField.get("drawAttach1"), businessUnit);
                session.save(ncCustomData);
            }
            if(!StringHelper.isNullorEmpty(dataRow.getDrawAttach2()) && elementIdByPopupField.get("drawAttach2") != null) {
                NcCustomData ncCustomData = new NcCustomData(dataRow.getDrawAttach2(), null, null, 0, "system", dateNow, 1, dataRow.getNcsn(), dataRow.getNcLetter(), dataRow.getLineNumber(), "popup", elementIdByPopupField.get("drawAttach2"), elementIdByPopupField.get("drawAttach2"), businessUnit);
                session.save(ncCustomData);
            }
            if(!StringHelper.isNullorEmpty(dataRow.getDrawAttach3()) && elementIdByPopupField.get("drawAttach3") != null) {
                NcCustomData ncCustomData = new NcCustomData(dataRow.getDrawAttach3(), null, null, 0, "system", dateNow, 1, dataRow.getNcsn(), dataRow.getNcLetter(), dataRow.getLineNumber(), "popup", elementIdByPopupField.get("drawAttach3"), elementIdByPopupField.get("drawAttach3"), businessUnit);
                session.save(ncCustomData);
            }
            if(!StringHelper.isNullorEmpty(dataRow.getDrawAttach4()) && elementIdByPopupField.get("drawAttach4") != null) {
                NcCustomData ncCustomData = new NcCustomData(dataRow.getDrawAttach4(), null, null, 0, "system", dateNow, 1, dataRow.getNcsn(), dataRow.getNcLetter(), dataRow.getLineNumber(), "popup", elementIdByPopupField.get("drawAttach4"), elementIdByPopupField.get("drawAttach4"), businessUnit);
                session.save(ncCustomData);
            }
            if(!StringHelper.isNullorEmpty(dataRow.getLocationResp()) && elementIdByPopupField.get("locationResp") != null) {
                NcCustomData ncCustomData = new NcCustomData(dataRow.getLocationResp(), null, null, 0, "system", dateNow, 1, dataRow.getNcsn(), dataRow.getNcLetter(), dataRow.getLineNumber(), "popup", elementIdByPopupField.get("locationResp"), elementIdByPopupField.get("locationResp"), businessUnit);
                session.save(ncCustomData);
            }
            if(!StringHelper.isNullorEmpty(dataRow.getDepartmentResp()) && elementIdByPopupField.get("departmentResp") != null) {
                NcCustomData ncCustomData = new NcCustomData(dataRow.getDepartmentResp(), null, null, 0, "system", dateNow, 1, dataRow.getNcsn(), dataRow.getNcLetter(), dataRow.getLineNumber(), "popup", elementIdByPopupField.get("departmentResp"), elementIdByPopupField.get("departmentResp"), businessUnit);
                session.save(ncCustomData);
            }
            if(!StringHelper.isNullorEmpty(dataRow.getWorkCenterResp()) && elementIdByPopupField.get("workCenterResp") != null) {
                NcCustomData ncCustomData = new NcCustomData(dataRow.getWorkCenterResp(), null, null, 0, "system", dateNow, 1, dataRow.getNcsn(), dataRow.getNcLetter(), dataRow.getLineNumber(), "popup", elementIdByPopupField.get("workCenterResp"), elementIdByPopupField.get("workCenterResp"), businessUnit);
                session.save(ncCustomData);
            }
            if(dataRow.getCharasticMtsn() != null && elementIdByPopupField.get("charasticMtsn") != null) {
                NcCustomData ncCustomData = new NcCustomData(null, null, null, dataRow.getCharasticMtsn(), "system", dateNow, 1, dataRow.getNcsn(), dataRow.getNcLetter(), dataRow.getLineNumber(), "popup", elementIdByPopupField.get("charasticMtsn"), elementIdByPopupField.get("charasticMtsn"), businessUnit);
                session.save(ncCustomData);
            }
            if(dataRow.getExtentMtsn() != null && elementIdByPopupField.get("extentMtsn") != null) {
                NcCustomData ncCustomData = new NcCustomData(null, null, null, dataRow.getExtentMtsn(), "system", dateNow, 1, dataRow.getNcsn(), dataRow.getNcLetter(), dataRow.getLineNumber(), "popup", elementIdByPopupField.get("extentMtsn"), elementIdByPopupField.get("extentMtsn"), businessUnit);
                session.save(ncCustomData);
            }
        }
    }

    private List<GUiElements> generateUiElementRecordsForNcPopUp32(String businessUnit, Date dateNow, Session session, Map<String, Long> elementByPopupField) {
        List<GUiElements> uiElements = new ArrayList<>();

        GUiElements element1 = new GUiElements("Date Defect Discovered", "date", 1, "A", "F", "", "system", dateNow, businessUnit, "F", "T", "F", "F","F", "F", "F", "F", "F", "F", "F", "F", "F", "O", "T", "N", "F", "F", "F");
        GUiElements element2 = new GUiElements("Discovery Oper", "input", 1, "A", "F", "", "system", dateNow, businessUnit, "F", "T", "F", "F", "F", "F", "F", "F", "F", "F", "F", "F", "F", "O", "T", "N", "F", "F", "F");
        GUiElements element3 = new GUiElements("Part Number", "input", 1, "A", "F", "", "system", dateNow, businessUnit, "F", "T", "F", "F", "F", "F", "F", "F", "F", "F", "F", "F", "F", "O", "T", "N", "F", "F", "F");
        GUiElements element4 = new GUiElements("Drawing Number", "input", 1, "A", "F", "", "system", dateNow, businessUnit, "F", "T", "F", "F", "F", "F", "F", "F", "F", "F", "F", "F", "F", "O", "T", "N", "F", "F", "F");
        GUiElements element5 = new GUiElements("Drawing Revision", "input", 1, "A", "F", "", "system", dateNow, businessUnit, "F", "T", "F", "F", "F", "F", "F", "F", "F", "F","F", "F", "F", "O", "T", "N", "F", "F", "F");
        GUiElements element6 = new GUiElements("Dwg Sht Number", "input", 1, "A", "F", "", "system", dateNow, businessUnit, "F", "T", "F", "F", "F", "F", "F", "F", "F", "F", "F","F", "F", "O", "T", "N", "F", "F", "F");
        GUiElements element7 = new GUiElements("Dwg Zone Location", "input", 1, "A", "F", "", "system", dateNow, businessUnit, "F", "T", "F", "F", "F", "F", "F", "F", "F", "F", "F","F", "F", "O", "T", "N", "F", "F", "F");
        GUiElements element8 = new GUiElements("Drawing Attachments 1", "input", 1, "A", "F", "", "system", dateNow, businessUnit, "F", "T", "F", "F", "F", "F", "F", "F", "F", "F","F", "F", "F", "O", "T", "N", "F", "F", "F");
        GUiElements element9 = new GUiElements("Drawing Attachments 2", "input", 1, "A", "F", "", "system", dateNow, businessUnit, "F", "T", "F", "F", "F", "F", "F", "F", "F", "F", "F", "F", "F", "O", "T", "N", "F", "F", "F");
        GUiElements element10 = new GUiElements("Drawing Attachments 3", "input", 1, "A", "F", "", "system", dateNow, businessUnit, "F", "T", "F", "F", "F", "F", "F", "F", "F", "F", "F", "F", "F", "O", "T", "N", "F", "F", "F");
        GUiElements element11 = new GUiElements("Drawing Attachments 4", "input", 1, "A", "F", "", "system", dateNow, businessUnit, "F", "T", "F", "F", "F", "F", "F", "F", "F", "F", "F", "F", "F", "O", "T", "N", "F", "F", "F");
        GUiElements element12 = new GUiElements("Location", "input", 1, "A", "F", "", "system", dateNow, businessUnit, "F", "T", "F", "F", "F", "F", "F", "F", "F", "F", "F", "F", "F", "O", "T", "N", "F", "F", "F");
        GUiElements element13 = new GUiElements("Factory", "input", 1, "A", "F", "", "system", dateNow, businessUnit, "F", "T", "F", "F", "F", "F", "F", "F", "F", "F", "F","F", "F", "O", "T", "N", "F", "F", "F");
        GUiElements element14 = new GUiElements("Work Center", "input", 1, "A", "F", "", "system", dateNow, businessUnit, "F", "T", "F", "F", "F", "F", "F", "F", "F", "F", "F","F", "F", "O", "T", "N", "F", "F", "F");
        GUiElements element15 = new GUiElements("Discrepant Characteristic", "textarea", 1, "A", "F", "", "system", dateNow, businessUnit, "F", "T", "F", "F", "F", "F", "F", "F","F", "F", "F", "F", "F", "O", "T", "N", "F", "F", "F");
        GUiElements element16 = new GUiElements("Extent of Discrepancy", "textarea", 1, "A", "F", "", "system", dateNow, businessUnit, "F", "T", "F", "F", "F", "F", "F", "F", "F","F", "F", "F", "F", "O", "T", "N", "F", "F", "F");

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
        customElementDao.createCustomElement(session, element8, "{}");
        session.flush();
        customElementDao.createCustomElement(session, element9, "{}");
        session.flush();
        customElementDao.createCustomElement(session, element10, "{}");
        session.flush();
        customElementDao.createCustomElement(session, element11, "{}");
        session.flush();
        customElementDao.createCustomElement(session, element12, "{}");
        session.flush();
        customElementDao.createCustomElement(session, element13, "{}");
        session.flush();
        customElementDao.createCustomElement(session, element14, "{}");
        session.flush();
        customElementDao.createCustomElement(session, element15, "{}");
        session.flush();
        customElementDao.createCustomElement(session, element16, "{}");
        session.flush();

        uiElements.add(element1);
        uiElements.add(element2);
        uiElements.add(element3);
        uiElements.add(element4);
        uiElements.add(element5);
        uiElements.add(element6);
        uiElements.add(element7);
        uiElements.add(element8);
        uiElements.add(element9);
        uiElements.add(element10);
        uiElements.add(element11);
        uiElements.add(element12);
        uiElements.add(element13);
        uiElements.add(element14);
        uiElements.add(element15);
        uiElements.add(element16);

        elementByPopupField.put("dateDiscovered", element1.getElementId());
        elementByPopupField.put("discoveryOp", element2.getElementId());
        elementByPopupField.put("partNumber", element3.getElementId());
        elementByPopupField.put("drawingNumber", element4.getElementId());
        elementByPopupField.put("drawingRev", element5.getElementId());
        elementByPopupField.put("drawingSheet", element6.getElementId());
        elementByPopupField.put("drawingZone", element7.getElementId());
        elementByPopupField.put("drawAttach1", element8.getElementId());
        elementByPopupField.put("drawAttach2", element9.getElementId());
        elementByPopupField.put("drawAttach3", element10.getElementId());
        elementByPopupField.put("drawAttach4", element11.getElementId());
        elementByPopupField.put("locationResp", element12.getElementId());
        elementByPopupField.put("departmentResp", element13.getElementId());
        elementByPopupField.put("workCenterResp", element14.getElementId());
        elementByPopupField.put("charasticMtsn", element15.getElementId());
        elementByPopupField.put("extentMtsn", element16.getElementId());

        return uiElements;
    }

    private SuccessDTO migrateCaPopup(PopupMigrationRequestDTO request, String module) throws Exception {
        SuccessDTO response = new SuccessDTO();
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout( 1000 );
            Map<String, String> migratableType = new HashMap<>();
            List<String> alreadyMigratedBusinessUnits = null;
            //Get all POPUP with PID 34 for all business units
            List<Long> popIdToMigrate = new ArrayList<>();
            popIdToMigrate.add(new Long(34));
            popIdToMigrate.add(new Long(35));
            List<GDllForms> popupsByBusinessUnits = popupMigrationDao.getPopUpById(popIdToMigrate, session, "CA");
            Set<String> businessUnits = new HashSet<String>();
            //Check if request params has business unit list in request
            if(request.getBusinessUnits() != null && !request.getBusinessUnits().isEmpty()) {
                businessUnits.addAll(request.getBusinessUnits());
            } else {
                businessUnits = popupsByBusinessUnits.stream().map(GDllForms::getBusinessUnit).collect(Collectors.toSet());
            }
            Date dateNow = dateUtils.getCurrentUTCDate();
            //Get all Ca Type with different revisions where Popup 34 is being used. List is ordered by Ca Type and Type Revision (It is important)
            List<CaTypeHist> caTypeByRevision =  popupMigrationDao.getCaTypeByPopupId(popIdToMigrate, session);
            //Group by Ca Type by business units
            Map<String, List<CaTypeHist>> caTypeByBusinessUnit = caTypeByRevision.stream().collect(Collectors.groupingBy(CaTypeHist::getBusinessUnit));

            List<PopupMigrationStatus> migrationStatus = popupMigrationDao.getStatusByPopupId(popIdToMigrate, module, businessUnits, session);
            if(migrationStatus != null) {
                alreadyMigratedBusinessUnits = migrationStatus.stream().map(PopupMigrationStatus::getBusinessUnit).collect(Collectors.toList());
            }
            if(alreadyMigratedBusinessUnits == null || alreadyMigratedBusinessUnits.isEmpty()) {
                //Process the migration for each business unit
                for(String businessUnit: businessUnits) {
                    Map<String, Long> elementIdByPopupField = new HashMap<>();
                    //For each business unit create G_UI_ELEMENTS record
                    List<GUiElements> uiElements = new ArrayList<>();

                    List<GUiElements> uiElementsFor34 = generateUiElementRecordsForCaPopUp34(businessUnit, dateNow, session, elementIdByPopupField);
                    uiElements.addAll(uiElementsFor34);
                    List<GUiElements> uiElementsFor35 = generateUiElementRecordsForCaPopUp35(businessUnit, dateNow, session, elementIdByPopupField);
                    uiElements.addAll(uiElementsFor35);

                    List<CaTypeHist> caTypeListByRevision = caTypeByBusinessUnit.get(businessUnit);
                    if(caTypeListByRevision != null && !caTypeListByRevision.isEmpty()) {
                        for(CaTypeHist caType : caTypeListByRevision) {
                            migratableType.put(caType.getType()+caType.getBusinessUnit(), caType.getType());
                        }
                        if(!migratableType.isEmpty()) {
                            //Popup in this Ca Type can be migrated
                            String prevCaType = null;
                            long prevRevision = 1;
                            Map<String, CaType> caTypeMap = new HashMap<>();
                            for(CaTypeHist caTypeHist : caTypeListByRevision) {
                                if(!caTypeHist.getType().equals(prevCaType)) {
                                    prevCaType = caTypeHist.getType();
                                    prevRevision = 1;
                                }
                                CaType caType = caTypeMap.get(caTypeHist.getType());
                                long caTypePk = 0;
                                if(caType == null) {
                                    caType = caTypeDao.getCaTypeByBusinessUnit(session, caTypeHist.getType(), businessUnit);
                                    caTypeMap.put(caTypeHist.getType(), caType);
                                }
                                if(caType != null) {
                                    caTypePk = caType.getCaTypePk();
//                                    GUiCustomRecords record = popupMigrationDao.getGUiCustomRecord(prevRevision, caTypePk, caTypeHist.getTypeRev(), session, "CA");
//                                    GUiCustomRecords record = customElementDao.getLatestCustomRecord(session, caTypePk, caTypeHist.getTypeRev(), "CA");
//                                    if(record == null) {
                                        //Create G_UI_CUSTOM_RECORDS record
                                         GUiCustomRecords record = new GUiCustomRecords(prevRevision, "system", dateNow, "A", module, caTypePk, caTypeHist.getTypeRev(), "T");
                                         customElementDao.createOrUpdateCustomRecord(session, record);
//                                    }
                                    prevRevision++;
                                    //Insert G_UI_RECORDS_TO_ELEMENTS
                                    for(GUiElements uiElement : uiElementsFor34) {
                                        if(caTypeHist.getTypeIdnPopup() == 34) {
                                            GUiRecordsToElements operationToCustomRecordRelation = new GUiRecordsToElements(record.getGUiCustomRecordsPk(), uiElement.getElementId(), caTypeHist.getFrcCmpltDisPop(), "F", "F", "caIdentification");
                                            customElementDao.updateRecordsToElementsRelation(session, operationToCustomRecordRelation);
                                        }
                                        if(caTypeHist.getTypeDisPopup() != null && caTypeHist.getTypeDisPopup() == 34) {
                                            GUiRecordsToElements operationToCustomRecordRelation = new GUiRecordsToElements(record.getGUiCustomRecordsPk(), uiElement.getElementId(), caTypeHist.getFrcCmpltDisPop(), "F", "F", "caDiscrepancy");
                                            customElementDao.updateRecordsToElementsRelation(session, operationToCustomRecordRelation);
                                        }
                                        if(caTypeHist.getTypeCaPopup() != null && caTypeHist.getTypeCaPopup() == 34) {
                                            GUiRecordsToElements operationToCustomRecordRelation = new GUiRecordsToElements(record.getGUiCustomRecordsPk(), uiElement.getElementId(), caTypeHist.getFrcCmpltDisPop(), "F", "F", "caCauseCorrectiveAction");
                                            customElementDao.updateRecordsToElementsRelation(session, operationToCustomRecordRelation);
                                        }
                                        if(caTypeHist.getTypeFlwPopup() != null && caTypeHist.getTypeFlwPopup() == 34) {
                                            GUiRecordsToElements operationToCustomRecordRelation = new GUiRecordsToElements(record.getGUiCustomRecordsPk(), uiElement.getElementId(), caTypeHist.getFrcCmpltDisPop(), "F", "F", "caFollowUp");
                                            customElementDao.updateRecordsToElementsRelation(session, operationToCustomRecordRelation);
                                        }
                                    }
                                    for(GUiElements uiElement : uiElementsFor35) {
                                        if(caTypeHist.getTypeIdnPopup() == 35) {
                                            GUiRecordsToElements operationToCustomRecordRelation = new GUiRecordsToElements(record.getGUiCustomRecordsPk(), uiElement.getElementId(), caTypeHist.getFrcCmpltDisPop(), "F", "F", "caIdentification");
                                            customElementDao.updateRecordsToElementsRelation(session, operationToCustomRecordRelation);
                                        }
                                        if(caTypeHist.getTypeDisPopup() != null && caTypeHist.getTypeDisPopup() == 35) {
                                            GUiRecordsToElements operationToCustomRecordRelation = new GUiRecordsToElements(record.getGUiCustomRecordsPk(), uiElement.getElementId(), caTypeHist.getFrcCmpltDisPop(), "F", "F", "caDiscrepancy");
                                            customElementDao.updateRecordsToElementsRelation(session, operationToCustomRecordRelation);
                                        }
                                        if(caTypeHist.getTypeCaPopup() != null && caTypeHist.getTypeCaPopup() == 35) {
                                            GUiRecordsToElements operationToCustomRecordRelation = new GUiRecordsToElements(record.getGUiCustomRecordsPk(), uiElement.getElementId(), caTypeHist.getFrcCmpltDisPop(), "F", "F", "caCauseCorrectiveAction");
                                            customElementDao.updateRecordsToElementsRelation(session, operationToCustomRecordRelation);
                                        }
                                        if(caTypeHist.getTypeFlwPopup() != null && caTypeHist.getTypeFlwPopup() == 35) {
                                            GUiRecordsToElements operationToCustomRecordRelation = new GUiRecordsToElements(record.getGUiCustomRecordsPk(), uiElement.getElementId(), caTypeHist.getFrcCmpltDisPop(), "F", "F", "caFollowUp");
                                            customElementDao.updateRecordsToElementsRelation(session, operationToCustomRecordRelation);
                                        }
                                    }
                                }
                            }
                            //Migrate the data from popup table to CA_CUSTOM_DATA
                            this.migrateDataForPopup34(session, businessUnit, elementIdByPopupField, dateNow);
                            this.migrateDataForPopup35(session, businessUnit, elementIdByPopupField, dateNow);
                        }
                    }
                }
                if(migratableType.isEmpty()) {
                    response.setMessage("No CA Type available which has Popup 34 or 35");
                } else {
                    response.setMessage("Migration completed successfully.");
                    for(String businessUnit: businessUnits) {
                        PopupMigrationStatus statusRecord34 = new PopupMigrationStatus(34, module, businessUnit, dateNow);
                        session.save(statusRecord34);
                        PopupMigrationStatus statusRecord35 = new PopupMigrationStatus(35, module, businessUnit, dateNow);
                        session.save(statusRecord35);
                    }
                    response.setSuccess(true);
                }
                tx.commit();
            } else {
                String message = "Popup(34 or 35) in one or more Business Units " +  String.join(",", alreadyMigratedBusinessUnits) +" has already been migrated.";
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

    public BaseDTO migrateCaPopup(PopupMigrationRequestDTO request) throws Exception {
        String module = "CA";
        SuccessDTO response = migrateCaPopup(request, module);
        return response;
    }

    private List<GUiElements> generateUiElementRecordsForCaPopUp34(String businessUnit, Date dateNow, Session session, Map<String, Long> elementByPopupField) {
        List<GUiElements> uiElements = new ArrayList<>();
        GUiElements element1 = new GUiElements("Date Defect Discovered", "date", 1, "A", "F", "", "system", dateNow, businessUnit, "F","F", "F", "F", "F", "F", "T", "F", "F", "F", "F", "F", "F", "O", "T", "N", "F", "F", "F");
        GUiElements element2 = new GUiElements("Discovery Oper", "input", 1, "A", "F", "", "system", dateNow, businessUnit, "F","F", "F", "F", "F", "F", "T", "F", "F", "F", "F", "F", "F", "O", "T", "N", "F", "F", "F");
        GUiElements element3 = new GUiElements("Part Number", "input", 1, "A", "F", "", "system", dateNow, businessUnit, "F","F", "F", "F", "F", "F", "T", "F", "F", "F", "F", "F", "F", "O", "T", "N", "F", "F", "F");
        GUiElements element4 = new GUiElements("Drawing Number", "input", 1, "A", "F", "", "system", dateNow, businessUnit, "F","F", "F", "F", "F", "F", "T", "F", "F", "F", "F", "F", "F", "O", "T", "N", "F", "F", "F");
        GUiElements element5 = new GUiElements("Drawing Revision", "input", 1, "A", "F", "", "system", dateNow, businessUnit, "F","F", "F", "F", "F", "F", "T", "F", "F", "F", "F", "F", "F", "O", "T", "N", "F", "F", "F");
        GUiElements element6 = new GUiElements("Dwg Sht Number", "input", 1, "A", "F", "", "system", dateNow, businessUnit, "F","F", "F", "F", "F", "F", "T", "F", "F", "F", "F", "F", "F", "O", "T", "N", "F", "F", "F");
        GUiElements element7 = new GUiElements("Dwg Zone Location", "input", 1, "A", "F", "", "system", dateNow, businessUnit, "F","F", "F", "F", "F", "F", "T", "F", "F", "F", "F", "F", "F", "O", "T", "N", "F", "F", "F");
        GUiElements element8 = new GUiElements("Drawing Attachments 1", "input", 1, "A", "F", "", "system", dateNow, businessUnit, "F","F", "F", "F", "F", "F", "T", "F", "F", "F", "F", "F", "F", "O", "T", "N", "F", "F", "F");
        GUiElements element9 = new GUiElements("Drawing Attachments 2", "input", 1, "A", "F", "", "system", dateNow, businessUnit, "F","F", "F", "F", "F", "F", "T", "F", "F", "F", "F", "F", "F", "O", "T", "N", "F", "F", "F");
        GUiElements element10 = new GUiElements("Drawing Attachments 3", "input", 1, "A", "F", "", "system", dateNow, businessUnit, "F","F", "F", "F", "F", "F", "T", "F", "F", "F", "F", "F", "F", "O", "T", "N", "F", "F", "F");
        GUiElements element11 = new GUiElements("Drawing Attachments 4", "input", 1, "A", "F", "", "system", dateNow, businessUnit, "F","F", "F", "F", "F", "F", "T", "F", "F", "F", "F", "F", "F", "O", "T", "N", "F", "F", "F");
        GUiElements element12 = new GUiElements("Location", "input", 1, "A", "F", "", "system", dateNow, businessUnit, "F","F", "F", "F", "F", "F", "T", "F", "F", "F", "F", "F", "F", "O", "T", "N", "F", "F", "F");
        GUiElements element13 = new GUiElements("Factory", "input", 1, "A", "F", "", "system", dateNow, businessUnit, "F","F", "F", "F", "F", "F", "T", "F", "F", "F", "F", "F", "F", "O", "T", "N", "F", "F", "F");
        GUiElements element14 = new GUiElements("Work Center", "input", 1, "A", "F", "", "system", dateNow, businessUnit, "F","F", "F", "F", "F", "F", "T", "F", "F", "F", "F", "F", "F", "O", "T", "N", "F", "F", "F");
        GUiElements element15 = new GUiElements("Discrepant Characteristic", "textarea", 1, "A", "F", "", "system", dateNow, businessUnit, "F","F", "F", "F", "F", "F", "T", "F", "F", "F", "F", "F", "F", "O", "T", "N", "F", "F", "F");
        GUiElements element16 = new GUiElements("Extent of Discrepancy", "textarea", 1, "A", "F", "", "system", dateNow, businessUnit, "F","F", "F", "F", "F", "F", "T", "F", "F", "F", "F", "F", "F", "O", "T", "N", "F", "F", "F");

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
        customElementDao.createCustomElement(session, element8, "{}");
        session.flush();
        customElementDao.createCustomElement(session, element9, "{}");
        session.flush();
        customElementDao.createCustomElement(session, element10, "{}");
        session.flush();
        customElementDao.createCustomElement(session, element11, "{}");
        session.flush();
        customElementDao.createCustomElement(session, element12, "{}");
        session.flush();
        customElementDao.createCustomElement(session, element13, "{}");
        session.flush();
        customElementDao.createCustomElement(session, element14, "{}");
        session.flush();
        customElementDao.createCustomElement(session, element15, "{}");
        session.flush();
        customElementDao.createCustomElement(session, element16, "{}");
        session.flush();

        uiElements.add(element1);
        uiElements.add(element2);
        uiElements.add(element3);
        uiElements.add(element4);
        uiElements.add(element5);
        uiElements.add(element6);
        uiElements.add(element7);
        uiElements.add(element8);
        uiElements.add(element9);
        uiElements.add(element10);
        uiElements.add(element11);
        uiElements.add(element12);
        uiElements.add(element13);
        uiElements.add(element14);
        uiElements.add(element15);
        uiElements.add(element16);

        elementByPopupField.put("dateDiscovered", element1.getElementId());
        elementByPopupField.put("discoveryOp", element2.getElementId());
        elementByPopupField.put("partNumber", element3.getElementId());
        elementByPopupField.put("drawingNumber", element4.getElementId());
        elementByPopupField.put("drawingRev", element5.getElementId());
        elementByPopupField.put("drawingSheet", element6.getElementId());
        elementByPopupField.put("drawingZone", element7.getElementId());
        elementByPopupField.put("drawAttach1", element8.getElementId());
        elementByPopupField.put("drawAttach2", element9.getElementId());
        elementByPopupField.put("drawAttach3", element10.getElementId());
        elementByPopupField.put("drawAttach4", element11.getElementId());
        elementByPopupField.put("locationResp", element12.getElementId());
        elementByPopupField.put("departmentResp", element13.getElementId());
        elementByPopupField.put("workCenterResp", element14.getElementId());
        elementByPopupField.put("charasticMtsn", element15.getElementId());
        elementByPopupField.put("extentMtsn", element16.getElementId());

        return uiElements;
    }

    private void migrateDataForPopup34(Session session, String businessUnit, Map<String, Long> elementIdByPopupField, Date dateNow) {
        //Get existing data for the Popup
        List<CaGenericPop1> caPopUpData = popupMigrationDao.getCaGeneriacPopup1(businessUnit, session);
        //For each row create NC_CUSTOM_DATA
        for(CaGenericPop1 dataRow : caPopUpData) {
            if(dataRow.getDateDiscovered() != null && elementIdByPopupField.get("dateDiscovered") != null) {
                CaCustomData caCustomData = new CaCustomData(null, null, dataRow.getDateDiscovered(), 0, "system", dateNow, 1, dataRow.getCasn(), (StringHelper.isNullorEmpty(dataRow.getCaLetter()) || StringHelper.isNullorEmpty(dataRow.getCaLetter().trim()))?  "A" : dataRow.getCaLetter(), "popup", elementIdByPopupField.get("dateDiscovered"), elementIdByPopupField.get("dateDiscovered"), businessUnit);
                session.save(caCustomData);
            }
            if(!StringHelper.isNullorEmpty(dataRow.getDiscoveryOp()) && elementIdByPopupField.get("discoveryOp") != null) {
                CaCustomData caCustomData = new CaCustomData(dataRow.getDiscoveryOp(), null, null, 0, "system", dateNow, 1, dataRow.getCasn(), (StringHelper.isNullorEmpty(dataRow.getCaLetter()) || StringHelper.isNullorEmpty(dataRow.getCaLetter().trim()))?  "A" : dataRow.getCaLetter(), "popup", elementIdByPopupField.get("discoveryOp"), elementIdByPopupField.get("discoveryOp"), businessUnit);
                session.save(caCustomData);
            }
            if(!StringHelper.isNullorEmpty(dataRow.getPartNumber()) && elementIdByPopupField.get("partNumber") != null) {
                CaCustomData caCustomData = new CaCustomData(dataRow.getPartNumber(), null, null, 0, "system", dateNow, 1, dataRow.getCasn(), (StringHelper.isNullorEmpty(dataRow.getCaLetter()) || StringHelper.isNullorEmpty(dataRow.getCaLetter().trim()))?  "A" : dataRow.getCaLetter(), "popup", elementIdByPopupField.get("partNumber"), elementIdByPopupField.get("partNumber"), businessUnit);
                session.save(caCustomData);
            }
            if(!StringHelper.isNullorEmpty(dataRow.getDrawingNumber()) && elementIdByPopupField.get("drawingNumber") != null) {
                CaCustomData caCustomData = new CaCustomData(dataRow.getDrawingNumber(), null, null, 0, "system", dateNow, 1, dataRow.getCasn(), (StringHelper.isNullorEmpty(dataRow.getCaLetter()) || StringHelper.isNullorEmpty(dataRow.getCaLetter().trim()))?  "A" : dataRow.getCaLetter(), "popup", elementIdByPopupField.get("drawingNumber"), elementIdByPopupField.get("drawingNumber"), businessUnit);
                session.save(caCustomData);
            }
            if(!StringHelper.isNullorEmpty(dataRow.getDrawingRev()) && elementIdByPopupField.get("drawingRev") != null) {
                CaCustomData caCustomData = new CaCustomData(dataRow.getDrawingRev(), null, null, 0, "system", dateNow, 1, dataRow.getCasn(), (StringHelper.isNullorEmpty(dataRow.getCaLetter()) || StringHelper.isNullorEmpty(dataRow.getCaLetter().trim()))?  "A" : dataRow.getCaLetter(), "popup", elementIdByPopupField.get("drawingRev"), elementIdByPopupField.get("drawingRev"), businessUnit);
                session.save(caCustomData);
            }
            if(!StringHelper.isNullorEmpty(dataRow.getDrawingSheet()) && elementIdByPopupField.get("drawingSheet") != null) {
                CaCustomData caCustomData = new CaCustomData(dataRow.getDrawingSheet(), null, null, 0, "system", dateNow, 1, dataRow.getCasn(), (StringHelper.isNullorEmpty(dataRow.getCaLetter()) || StringHelper.isNullorEmpty(dataRow.getCaLetter().trim()))?  "A" : dataRow.getCaLetter(), "popup", elementIdByPopupField.get("drawingSheet"), elementIdByPopupField.get("drawingSheet"), businessUnit);
                session.save(caCustomData);
            }
            if(!StringHelper.isNullorEmpty(dataRow.getDrawingZone()) && elementIdByPopupField.get("drawingZone") != null) {
                CaCustomData caCustomData = new CaCustomData(dataRow.getDrawingZone(), null, null, 0, "system", dateNow, 1, dataRow.getCasn(), (StringHelper.isNullorEmpty(dataRow.getCaLetter()) || StringHelper.isNullorEmpty(dataRow.getCaLetter().trim()))?  "A" : dataRow.getCaLetter(), "popup", elementIdByPopupField.get("drawingZone"), elementIdByPopupField.get("drawingZone"), businessUnit);
                session.save(caCustomData);
            }
            if(!StringHelper.isNullorEmpty(dataRow.getDrawAttach1()) && elementIdByPopupField.get("drawAttach1") != null) {
                CaCustomData caCustomData = new CaCustomData(dataRow.getDrawAttach1(), null, null, 0, "system", dateNow, 1, dataRow.getCasn(), (StringHelper.isNullorEmpty(dataRow.getCaLetter()) || StringHelper.isNullorEmpty(dataRow.getCaLetter().trim()))?  "A" : dataRow.getCaLetter(), "popup", elementIdByPopupField.get("drawAttach1"), elementIdByPopupField.get("drawAttach1"), businessUnit);
                session.save(caCustomData);
            }
            if(!StringHelper.isNullorEmpty(dataRow.getDrawAttach2()) && elementIdByPopupField.get("drawAttach2") != null) {
                CaCustomData caCustomData = new CaCustomData(dataRow.getDrawAttach2(), null, null, 0, "system", dateNow, 1, dataRow.getCasn(), (StringHelper.isNullorEmpty(dataRow.getCaLetter()) || StringHelper.isNullorEmpty(dataRow.getCaLetter().trim()))?  "A" : dataRow.getCaLetter(), "popup", elementIdByPopupField.get("drawAttach2"), elementIdByPopupField.get("drawAttach2"), businessUnit);
                session.save(caCustomData);
            }
            if(!StringHelper.isNullorEmpty(dataRow.getDrawAttach3()) && elementIdByPopupField.get("drawAttach3") != null) {
                CaCustomData caCustomData = new CaCustomData(dataRow.getDrawAttach3(), null, null, 0, "system", dateNow, 1, dataRow.getCasn(), (StringHelper.isNullorEmpty(dataRow.getCaLetter()) || StringHelper.isNullorEmpty(dataRow.getCaLetter().trim()))?  "A" : dataRow.getCaLetter(), "popup", elementIdByPopupField.get("drawAttach3"), elementIdByPopupField.get("drawAttach3"), businessUnit);
                session.save(caCustomData);
            }
            if(!StringHelper.isNullorEmpty(dataRow.getDrawAttach4()) && elementIdByPopupField.get("drawAttach4") != null) {
                CaCustomData caCustomData = new CaCustomData(dataRow.getDrawAttach4(), null, null, 0, "system", dateNow, 1, dataRow.getCasn(), (StringHelper.isNullorEmpty(dataRow.getCaLetter()) || StringHelper.isNullorEmpty(dataRow.getCaLetter().trim()))?  "A" : dataRow.getCaLetter(), "popup", elementIdByPopupField.get("drawAttach4"), elementIdByPopupField.get("drawAttach4"), businessUnit);
                session.save(caCustomData);
            }
            if(!StringHelper.isNullorEmpty(dataRow.getLocationResp()) && elementIdByPopupField.get("locationResp") != null) {
                CaCustomData caCustomData = new CaCustomData(dataRow.getLocationResp(), null, null, 0, "system", dateNow, 1, dataRow.getCasn(), (StringHelper.isNullorEmpty(dataRow.getCaLetter()) || StringHelper.isNullorEmpty(dataRow.getCaLetter().trim()))?  "A" : dataRow.getCaLetter(), "popup", elementIdByPopupField.get("locationResp"), elementIdByPopupField.get("locationResp"), businessUnit);
                session.save(caCustomData);
            }
            if(!StringHelper.isNullorEmpty(dataRow.getDepartmentResp()) && elementIdByPopupField.get("departmentResp") != null) {
                CaCustomData caCustomData = new CaCustomData(dataRow.getDepartmentResp(), null, null, 0, "system", dateNow, 1, dataRow.getCasn(), (StringHelper.isNullorEmpty(dataRow.getCaLetter()) || StringHelper.isNullorEmpty(dataRow.getCaLetter().trim()))?  "A" : dataRow.getCaLetter(), "popup", elementIdByPopupField.get("departmentResp"), elementIdByPopupField.get("departmentResp"), businessUnit);
                session.save(caCustomData);
            }
            if(!StringHelper.isNullorEmpty(dataRow.getWorkCenterResp()) && elementIdByPopupField.get("workCenterResp") != null) {
                CaCustomData caCustomData = new CaCustomData(dataRow.getWorkCenterResp(), null, null, 0, "system", dateNow, 1, dataRow.getCasn(), (StringHelper.isNullorEmpty(dataRow.getCaLetter()) || StringHelper.isNullorEmpty(dataRow.getCaLetter().trim()))?  "A" : dataRow.getCaLetter(), "popup", elementIdByPopupField.get("workCenterResp"), elementIdByPopupField.get("workCenterResp"), businessUnit);
                session.save(caCustomData);
            }
            if(dataRow.getCharasticMtsn() != null && elementIdByPopupField.get("charasticMtsn") != null) {
                CaCustomData caCustomData = new CaCustomData(null, null, null, dataRow.getCharasticMtsn(), "system", dateNow, 1, dataRow.getCasn(), (StringHelper.isNullorEmpty(dataRow.getCaLetter()) || StringHelper.isNullorEmpty(dataRow.getCaLetter().trim()))?  "A" : dataRow.getCaLetter(), "popup", elementIdByPopupField.get("charasticMtsn"), elementIdByPopupField.get("charasticMtsn"), businessUnit);
                session.save(caCustomData);
            }
            if(dataRow.getExtentMtsn() != null && elementIdByPopupField.get("extentMtsn") != null) {
                CaCustomData caCustomData = new CaCustomData(null, null, null, dataRow.getExtentMtsn(), "system", dateNow, 1, dataRow.getCasn(), (StringHelper.isNullorEmpty(dataRow.getCaLetter()) || StringHelper.isNullorEmpty(dataRow.getCaLetter().trim()))?  "A" : dataRow.getCaLetter(), "popup", elementIdByPopupField.get("extentMtsn"), elementIdByPopupField.get("extentMtsn"), businessUnit);
                session.save(caCustomData);
            }
        }
    }

    private List<GUiElements> generateUiElementRecordsForCaPopUp35(String businessUnit, Date dateNow, Session session, Map<String, Long> elementByPopupField) {
        List<GUiElements> uiElements = new ArrayList<>();
        GUiElements element1 = new GUiElements("Reference Document Number", "input", 1, "A", "F", "", "system", dateNow, businessUnit, "F", "F", "F", "F", "F", "T", "F", "F", "F", "F", "F", "F", "F", "O", "T", "N", "F", "F", "F");
        GUiElements element2 = new GUiElements("Found Date", "date", 1, "A", "F", "", "system", dateNow, businessUnit, "F", "F", "F", "F", "F", "T", "F", "F", "F", "F", "F", "F", "F", "O", "T", "N", "F", "F", "F");
        GUiElements element3 = new GUiElements("Response Complete Date", "date", 1, "A", "F", "", "system", dateNow, businessUnit, "F", "F", "F", "F", "F", "T", "F", "F","F", "F", "F", "F", "F", "O", "T", "N", "F", "F", "F");
        GUiElements element4 = new GUiElements("Followup Complete Date", "date", 1, "A", "F", "", "system", dateNow, businessUnit, "F", "F", "F", "F", "F", "T", "F", "F","F", "F", "F", "F", "F", "O", "T", "N", "F", "F", "F");
        GUiElements element5 = new GUiElements("Point of Contact", "input", 1, "A", "F", "", "system", dateNow, businessUnit, "F", "F", "F", "F", "F", "T", "F", "F", "F","F", "F", "F", "F", "O", "T", "N", "F", "F", "F");
        GUiElements element6 = new GUiElements("Follow Up Auditor", "input", 1, "A", "F", "", "system", dateNow, businessUnit, "F", "F", "F", "F", "F", "T", "F", "F", "F","F", "F", "F", "F", "O", "T", "N", "F", "F", "F");
        GUiElements element7 = new GUiElements("Customer Point of Contact", "input", 1, "A", "F", "", "system", dateNow, businessUnit, "F", "F", "F", "F", "F", "T", "F", "F","F", "F", "F", "F", "F", "O", "T", "N", "F", "F", "F");
        GUiElements element8 = new GUiElements("Change Document Number", "input", 1, "A", "F", "", "system", dateNow, businessUnit, "F", "F", "F", "F", "F", "T", "F", "F", "F","F", "F", "F", "F", "O", "T", "N", "F", "F", "F");
        GUiElements element9 = new GUiElements("Charge Number", "input", 1, "A", "F", "", "system", dateNow, businessUnit, "F", "F", "F", "F", "F", "T", "F", "F", "F", "F", "F","F", "F", "O", "T", "N", "F", "F", "F");
        GUiElements element10 = new GUiElements("Change Document Start Date", "date", 1, "A", "F", "", "system", dateNow, businessUnit, "F", "F", "F", "F", "F", "T", "F", "F", "F","F", "F", "F", "F", "O", "T", "N", "F", "F", "F");
        GUiElements element11 = new GUiElements("Planned Project Engineer Approval Date", "date", 1, "A", "F", "", "system", dateNow, businessUnit, "F", "F", "F", "F", "F", "T", "F","F", "F", "F", "F", "F", "F", "O", "T", "N", "F", "F", "F");
        GUiElements element12 = new GUiElements("Required Release Date", "date", 1, "A", "F", "", "system", dateNow, businessUnit, "F", "F", "F", "F", "F", "T", "F", "F", "F", "F", "F","F", "F", "O", "T", "N", "F", "F", "F");
        GUiElements element13 = new GUiElements("Planned Mfg Release Date", "date", 1, "A", "F", "", "system", dateNow, businessUnit, "F", "F", "F", "F", "F", "T", "F", "F", "F","F", "F", "F", "F", "O", "T", "N", "F", "F", "F");
        GUiElements element14 = new GUiElements("Starting Effectivity", "input", 1, "A", "F", "", "system", dateNow, businessUnit, "F", "F", "F", "F", "F", "T", "F", "F", "F", "F","F", "F", "F", "O", "T", "N", "F", "F", "F");
        GUiElements element15 = new GUiElements("Project Engineer Approval Date", "date", 1, "A", "F", "", "system", dateNow, businessUnit, "F", "F", "F", "F", "F", "T", "F", "F", "F","F", "F", "F", "F", "O", "T", "N", "F", "F", "F");
        GUiElements element16 = new GUiElements("Customer Submittal", "input", 1, "A", "F", "", "system", dateNow, businessUnit, "F", "F", "F", "F", "F", "T", "F", "F", "F", "F", "F","F", "F", "O", "T", "N", "F", "F", "F");
        GUiElements element17 = new GUiElements("Customer Disposition Date", "date", 1, "A", "F", "", "system", dateNow, businessUnit, "F", "F", "F", "F", "F", "T", "F", "F", "F", "F","F","F", "F", "O", "T", "N", "F", "F", "F");
        GUiElements element18 = new GUiElements("Drafting Submittal", "input", 1, "A", "F", "", "system", dateNow, businessUnit, "F", "F", "F", "F", "F", "T", "F", "F", "F", "F","F", "F", "F", "O", "T", "N", "F", "F", "F");
        GUiElements element19 = new GUiElements("Advance Release Date", "date", 1, "A", "F", "", "system", dateNow, businessUnit, "F", "F", "F", "F", "F", "T", "F", "F", "F", "F","F", "F", "F", "O", "T", "N", "F", "F", "F");
        GUiElements element20 = new GUiElements("Attachment Date", "date", 1, "A", "F", "", "system", dateNow, businessUnit, "F", "F", "F", "F", "F", "T", "F", "F", "F", "F", "F","F", "F", "O", "T", "N", "F", "F", "F");
        GUiElements element21 = new GUiElements("Reference Document #1", "input", 1, "A", "F", "", "system", dateNow, businessUnit, "F", "F", "F", "F", "F", "T", "F", "F", "F", "F","F", "F", "F", "O", "T", "N", "F", "F", "F");
        GUiElements element22 = new GUiElements("Change Document Status", "input", 1, "A", "F", "", "system", dateNow, businessUnit, "F", "F", "F", "F", "F", "T", "F", "F", "F", "F","F", "F", "F", "O", "T", "N", "F", "F", "F");
        GUiElements element23 = new GUiElements("New Revision", "input", 1, "A", "F", "", "system", dateNow, businessUnit, "F", "F", "F", "F", "F", "T", "F", "F", "F", "F","F", "F", "F", "O", "T", "N", "F", "F", "F");
        GUiElements element24 = new GUiElements("Affects Ils", "checkbox", 1, "A", "F", "", "system", dateNow, businessUnit, "F", "F", "F", "F", "F", "T", "F", "F", "F", "F", "F","F", "F", "O", "T", "N", "F", "F", "F");
        GUiElements element25 = new GUiElements("Change Documentation Complete Date", "date", 1, "A", "F", "", "system", dateNow, businessUnit, "F", "F", "F", "F", "F", "T", "F", "F","F", "F", "F", "F", "F", "O", "T", "N", "F", "F", "F");
        GUiElements element26 = new GUiElements("Reference Document #2", "input", 1, "A", "F", "", "system", dateNow, businessUnit, "F", "F", "F", "F", "F", "T", "F", "F", "F", "F","F", "F", "F", "O", "T", "N", "F", "F", "F");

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
        customElementDao.createCustomElement(session, element8, "{}");
        session.flush();
        customElementDao.createCustomElement(session, element9, "{}");
        session.flush();
        customElementDao.createCustomElement(session, element10, "{}");
        session.flush();
        customElementDao.createCustomElement(session, element11, "{}");
        session.flush();
        customElementDao.createCustomElement(session, element12, "{}");
        session.flush();
        customElementDao.createCustomElement(session, element13, "{}");
        session.flush();
        customElementDao.createCustomElement(session, element14, "{}");
        session.flush();
        customElementDao.createCustomElement(session, element15, "{}");
        session.flush();
        customElementDao.createCustomElement(session, element16, "{}");
        session.flush();
        customElementDao.createCustomElement(session, element17, "{}");
        session.flush();
        customElementDao.createCustomElement(session, element18, "{}");
        session.flush();
        customElementDao.createCustomElement(session, element19, "{}");
        session.flush();
        customElementDao.createCustomElement(session, element20, "{}");
        session.flush();
        customElementDao.createCustomElement(session, element21, "{}");
        session.flush();
        customElementDao.createCustomElement(session, element22, "{}");
        session.flush();
        customElementDao.createCustomElement(session, element23, "{}");
        session.flush();
        customElementDao.createCustomElement(session, element24, "{}");
        session.flush();
        customElementDao.createCustomElement(session, element25, "{}");
        session.flush();
        customElementDao.createCustomElement(session, element26, "{}");
        session.flush();

        uiElements.add(element1);
        uiElements.add(element2);
        uiElements.add(element3);
        uiElements.add(element4);
        uiElements.add(element5);
        uiElements.add(element6);
        uiElements.add(element7);
        uiElements.add(element8);
        uiElements.add(element9);
        uiElements.add(element10);
        uiElements.add(element11);
        uiElements.add(element12);
        uiElements.add(element13);
        uiElements.add(element14);
        uiElements.add(element15);
        uiElements.add(element16);
        uiElements.add(element17);
        uiElements.add(element18);
        uiElements.add(element19);
        uiElements.add(element20);
        uiElements.add(element21);
        uiElements.add(element22);
        uiElements.add(element23);
        uiElements.add(element24);
        uiElements.add(element25);
        uiElements.add(element26);

        elementByPopupField.put("refDocNbr", element1.getElementId());
        elementByPopupField.put("dateFound", element2.getElementId());
        elementByPopupField.put("dateRespCmplt", element3.getElementId());
        elementByPopupField.put("dateFlwupCmplt", element4.getElementId());
        elementByPopupField.put("pointOfContact", element5.getElementId());
        elementByPopupField.put("flwupAuditor", element6.getElementId());
        elementByPopupField.put("custContact", element7.getElementId());
        elementByPopupField.put("chngDocNbr", element8.getElementId());
        elementByPopupField.put("chrgNbr", element9.getElementId());
        elementByPopupField.put("changeDocStartDate", element10.getElementId());
        elementByPopupField.put("plannedDateEngApproval", element11.getElementId());
        elementByPopupField.put("dateReqRelease", element12.getElementId());
        elementByPopupField.put("dateMfgRelease", element13.getElementId());
        elementByPopupField.put("startEffectivity", element14.getElementId());
        elementByPopupField.put("dateEngApproval", element15.getElementId());
        elementByPopupField.put("dateCustSubmit", element16.getElementId());
        elementByPopupField.put("dateCustDisp", element17.getElementId());
        elementByPopupField.put("dateDraftSubmit", element18.getElementId());
        elementByPopupField.put("dateAdvRelease", element19.getElementId());
        elementByPopupField.put("dateAttachment", element20.getElementId());
        elementByPopupField.put("refDoc1", element21.getElementId());
        elementByPopupField.put("chngDocStatus", element22.getElementId());
        elementByPopupField.put("newRevision", element23.getElementId());
        elementByPopupField.put("affectsIls", element24.getElementId());
        elementByPopupField.put("dateChngDocCmplt", element25.getElementId());
        elementByPopupField.put("refDoc2", element26.getElementId());

        return uiElements;
    }

    private void migrateDataForPopup35(Session session, String businessUnit, Map<String, Long> elementIdByPopupField, Date dateNow) {
        //Get existing data for the Popup
        List<CaGenericPop2> caPopUpData = popupMigrationDao.getCaGeneriacPopup2(businessUnit, session);
        //For each row create NC_CUSTOM_DATA
        for(CaGenericPop2 dataRow : caPopUpData) {
            if(!StringHelper.isNullorEmpty(dataRow.getRefDocNbr()) && elementIdByPopupField.get("refDocNbr") != null) {
                CaCustomData caCustomData = new CaCustomData(dataRow.getRefDocNbr(), null, null, 0, "system", dateNow, 1, dataRow.getCasn(), (StringHelper.isNullorEmpty(dataRow.getCaLetter()) || StringHelper.isNullorEmpty(dataRow.getCaLetter().trim()))? "A" : dataRow.getCaLetter(), "popup", elementIdByPopupField.get("refDocNbr"), elementIdByPopupField.get("refDocNbr"), businessUnit);
                session.save(caCustomData);
            }
            if(dataRow.getDateFound() != null && elementIdByPopupField.get("dateFound") != null) {
                CaCustomData caCustomData = new CaCustomData(null, null, dataRow.getDateFound(), 0, "system", dateNow, 1, dataRow.getCasn(), (StringHelper.isNullorEmpty(dataRow.getCaLetter()) || StringHelper.isNullorEmpty(dataRow.getCaLetter().trim()))?  "A" : dataRow.getCaLetter(), "popup", elementIdByPopupField.get("dateFound"), elementIdByPopupField.get("dateFound"), businessUnit);
                session.save(caCustomData);
            }
            if(dataRow.getDateRespCmplt() != null && elementIdByPopupField.get("dateRespCmplt") != null) {
                CaCustomData caCustomData = new CaCustomData(null, null, dataRow.getDateRespCmplt(), 0, "system", dateNow, 1, dataRow.getCasn(), (StringHelper.isNullorEmpty(dataRow.getCaLetter()) || StringHelper.isNullorEmpty(dataRow.getCaLetter().trim()))?  "A" : dataRow.getCaLetter(), "popup", elementIdByPopupField.get("dateRespCmplt"), elementIdByPopupField.get("dateRespCmplt"), businessUnit);
                session.save(caCustomData);
            }
            if(dataRow.getDateFlwupCmplt() != null && elementIdByPopupField.get("dateFlwupCmplt") != null) {
                CaCustomData caCustomData = new CaCustomData(null, null, dataRow.getDateFlwupCmplt(), 0, "system", dateNow, 1, dataRow.getCasn(), (StringHelper.isNullorEmpty(dataRow.getCaLetter()) || StringHelper.isNullorEmpty(dataRow.getCaLetter().trim()))?  "A" : dataRow.getCaLetter(), "popup", elementIdByPopupField.get("dateFlwupCmplt"), elementIdByPopupField.get("dateFlwupCmplt"), businessUnit);
                session.save(caCustomData);
            }
            if(!StringHelper.isNullorEmpty(dataRow.getPointOfContact()) && elementIdByPopupField.get("pointOfContact") != null) {
                CaCustomData caCustomData = new CaCustomData(dataRow.getPointOfContact(), null, null, 0, "system", dateNow, 1, dataRow.getCasn(), (StringHelper.isNullorEmpty(dataRow.getCaLetter()) || StringHelper.isNullorEmpty(dataRow.getCaLetter().trim()))?  "A" : dataRow.getCaLetter(), "popup", elementIdByPopupField.get("pointOfContact"), elementIdByPopupField.get("pointOfContact"), businessUnit);
                session.save(caCustomData);
            }
            if(!StringHelper.isNullorEmpty(dataRow.getFlwupAuditor()) && elementIdByPopupField.get("flwupAuditor") != null) {
                CaCustomData caCustomData = new CaCustomData(dataRow.getFlwupAuditor(), null, null, 0, "system", dateNow, 1, dataRow.getCasn(), (StringHelper.isNullorEmpty(dataRow.getCaLetter()) || StringHelper.isNullorEmpty(dataRow.getCaLetter().trim()))?  "A" : dataRow.getCaLetter(), "popup", elementIdByPopupField.get("flwupAuditor"), elementIdByPopupField.get("flwupAuditor"), businessUnit);
                session.save(caCustomData);
            }
            if(!StringHelper.isNullorEmpty(dataRow.getCustContact()) && elementIdByPopupField.get("custContact") != null) {
                CaCustomData caCustomData = new CaCustomData(dataRow.getCustContact(), null, null, 0, "system", dateNow, 1, dataRow.getCasn(), (StringHelper.isNullorEmpty(dataRow.getCaLetter()) || StringHelper.isNullorEmpty(dataRow.getCaLetter().trim()))?  "A" : dataRow.getCaLetter(), "popup", elementIdByPopupField.get("custContact"), elementIdByPopupField.get("custContact"), businessUnit);
                session.save(caCustomData);
            }
            if(!StringHelper.isNullorEmpty(dataRow.getChngDocNbr()) && elementIdByPopupField.get("chngDocNbr") != null) {
                CaCustomData caCustomData = new CaCustomData(dataRow.getChngDocNbr(), null, null, 0, "system", dateNow, 1, dataRow.getCasn(), (StringHelper.isNullorEmpty(dataRow.getCaLetter()) || StringHelper.isNullorEmpty(dataRow.getCaLetter().trim()))?  "A" : dataRow.getCaLetter(), "popup", elementIdByPopupField.get("chngDocNbr"), elementIdByPopupField.get("chngDocNbr"), businessUnit);
                session.save(caCustomData);
            }
            if(!StringHelper.isNullorEmpty(dataRow.getChrgNbr()) && elementIdByPopupField.get("chrgNbr") != null) {
                CaCustomData caCustomData = new CaCustomData(dataRow.getChrgNbr(), null, null, 0, "system", dateNow, 1, dataRow.getCasn(), (StringHelper.isNullorEmpty(dataRow.getCaLetter()) || StringHelper.isNullorEmpty(dataRow.getCaLetter().trim()))?  "A" : dataRow.getCaLetter(), "popup", elementIdByPopupField.get("chrgNbr"), elementIdByPopupField.get("chrgNbr"), businessUnit);
                session.save(caCustomData);
            }
            if(dataRow.getChangeDocStartDate() != null && elementIdByPopupField.get("changeDocStartDate") != null) {
                CaCustomData caCustomData = new CaCustomData(null, null, dataRow.getDateFlwupCmplt(), 0, "system", dateNow, 1, dataRow.getCasn(), (StringHelper.isNullorEmpty(dataRow.getCaLetter()) || StringHelper.isNullorEmpty(dataRow.getCaLetter().trim()))?  "A" : dataRow.getCaLetter(), "popup", elementIdByPopupField.get("changeDocStartDate"), elementIdByPopupField.get("changeDocStartDate"), businessUnit);
                session.save(caCustomData);
            }
            if(dataRow.getPlannedDateEngApproval() != null && elementIdByPopupField.get("plannedDateEngApproval") != null) {
                CaCustomData caCustomData = new CaCustomData(null, null, dataRow.getPlannedDateEngApproval(), 0, "system", dateNow, 1, dataRow.getCasn(), (StringHelper.isNullorEmpty(dataRow.getCaLetter()) || StringHelper.isNullorEmpty(dataRow.getCaLetter().trim()))?  "A" : dataRow.getCaLetter(), "popup", elementIdByPopupField.get("plannedDateEngApproval"), elementIdByPopupField.get("plannedDateEngApproval"), businessUnit);
                session.save(caCustomData);
            }
            if(dataRow.getDateReqRelease() != null && elementIdByPopupField.get("dateReqRelease") != null) {
                CaCustomData caCustomData = new CaCustomData(null, null, dataRow.getPlannedDateEngApproval(), 0, "system", dateNow, 1, dataRow.getCasn(), (StringHelper.isNullorEmpty(dataRow.getCaLetter()) || StringHelper.isNullorEmpty(dataRow.getCaLetter().trim()))?  "A" : dataRow.getCaLetter(), "popup", elementIdByPopupField.get("dateReqRelease"), elementIdByPopupField.get("dateReqRelease"), businessUnit);
                session.save(caCustomData);
            }
            if(dataRow.getDateMfgRelease() != null && elementIdByPopupField.get("dateMfgRelease") != null) {
                CaCustomData caCustomData = new CaCustomData(null, null, dataRow.getDateMfgRelease(), 0, "system", dateNow, 1, dataRow.getCasn(), (StringHelper.isNullorEmpty(dataRow.getCaLetter()) || StringHelper.isNullorEmpty(dataRow.getCaLetter().trim()))?  "A" : dataRow.getCaLetter(), "popup", elementIdByPopupField.get("dateMfgRelease"), elementIdByPopupField.get("dateMfgRelease"), businessUnit);
                session.save(caCustomData);
            }
            if(!StringHelper.isNullorEmpty(dataRow.getStartEffectivity()) && elementIdByPopupField.get("startEffectivity") != null) {
                CaCustomData caCustomData = new CaCustomData(dataRow.getStartEffectivity(), null, null, 0, "system", dateNow, 1, dataRow.getCasn(), (StringHelper.isNullorEmpty(dataRow.getCaLetter()) || StringHelper.isNullorEmpty(dataRow.getCaLetter().trim()))?  "A" : dataRow.getCaLetter(), "popup", elementIdByPopupField.get("startEffectivity"), elementIdByPopupField.get("startEffectivity"), businessUnit);
                session.save(caCustomData);
            }
            if(dataRow.getDateEngApproval() != null && elementIdByPopupField.get("dateEngApproval") != null) {
                CaCustomData caCustomData = new CaCustomData(null, null, dataRow.getDateEngApproval(), 0, "system", dateNow, 1, dataRow.getCasn(), (StringHelper.isNullorEmpty(dataRow.getCaLetter()) || StringHelper.isNullorEmpty(dataRow.getCaLetter().trim()))?  "A" : dataRow.getCaLetter(), "popup", elementIdByPopupField.get("dateEngApproval"), elementIdByPopupField.get("dateEngApproval"), businessUnit);
                session.save(caCustomData);
            }
            if(dataRow.getDateCustSubmit() != null && elementIdByPopupField.get("dateCustSubmit") != null) {
                CaCustomData caCustomData = new CaCustomData(null, null, dataRow.getDateCustSubmit(), 0, "system", dateNow, 1, dataRow.getCasn(), (StringHelper.isNullorEmpty(dataRow.getCaLetter()) || StringHelper.isNullorEmpty(dataRow.getCaLetter().trim()))?  "A" : dataRow.getCaLetter(), "popup", elementIdByPopupField.get("dateCustSubmit"), elementIdByPopupField.get("dateCustSubmit"), businessUnit);
                session.save(caCustomData);
            }
            if(dataRow.getDateCustDisp() != null && elementIdByPopupField.get("dateCustDisp") != null) {
                CaCustomData caCustomData = new CaCustomData(null, null, dataRow.getDateCustDisp(), 0, "system", dateNow, 1, dataRow.getCasn(), (StringHelper.isNullorEmpty(dataRow.getCaLetter()) || StringHelper.isNullorEmpty(dataRow.getCaLetter().trim()))?  "A" : dataRow.getCaLetter(), "popup", elementIdByPopupField.get("dateCustDisp"), elementIdByPopupField.get("dateCustDisp"), businessUnit);
                session.save(caCustomData);
            }
            if(dataRow.getDateDraftSubmit() != null && elementIdByPopupField.get("dateDraftSubmit") != null) {
                CaCustomData caCustomData = new CaCustomData(null, null, dataRow.getDateDraftSubmit(), 0, "system", dateNow, 1, dataRow.getCasn(), (StringHelper.isNullorEmpty(dataRow.getCaLetter()) || StringHelper.isNullorEmpty(dataRow.getCaLetter().trim()))?  "A" : dataRow.getCaLetter(), "popup", elementIdByPopupField.get("dateDraftSubmit"), elementIdByPopupField.get("dateDraftSubmit"), businessUnit);
                session.save(caCustomData);
            }
            if(dataRow.getDateAdvRelease() != null && elementIdByPopupField.get("dateAdvRelease") != null) {
                CaCustomData caCustomData = new CaCustomData(null, null, dataRow.getDateDraftSubmit(), 0, "system", dateNow, 1, dataRow.getCasn(), (StringHelper.isNullorEmpty(dataRow.getCaLetter()) || StringHelper.isNullorEmpty(dataRow.getCaLetter().trim()))?  "A" : dataRow.getCaLetter(), "popup", elementIdByPopupField.get("dateAdvRelease"), elementIdByPopupField.get("dateAdvRelease"), businessUnit);
                session.save(caCustomData);
            }
            if(dataRow.getDateAttachment() != null && elementIdByPopupField.get("dateAttachment") != null) {
                CaCustomData caCustomData = new CaCustomData(null, null, dataRow.getDateAttachment(), 0, "system", dateNow, 1, dataRow.getCasn(), (StringHelper.isNullorEmpty(dataRow.getCaLetter()) || StringHelper.isNullorEmpty(dataRow.getCaLetter().trim()))?  "A" : dataRow.getCaLetter(), "popup", elementIdByPopupField.get("dateAttachment"), elementIdByPopupField.get("dateAttachment"), businessUnit);
                session.save(caCustomData);
            }
            if(!StringHelper.isNullorEmpty(dataRow.getRefDoc1()) && elementIdByPopupField.get("refDoc1") != null) {
                CaCustomData caCustomData = new CaCustomData(dataRow.getRefDoc1(), null, null, 0, "system", dateNow, 1, dataRow.getCasn(), (StringHelper.isNullorEmpty(dataRow.getCaLetter()) || StringHelper.isNullorEmpty(dataRow.getCaLetter().trim()))?  "A" : dataRow.getCaLetter(), "popup", elementIdByPopupField.get("refDoc1"), elementIdByPopupField.get("refDoc1"), businessUnit);
                session.save(caCustomData);
            }
            if(!StringHelper.isNullorEmpty(dataRow.getChngDocStatus()) && elementIdByPopupField.get("chngDocStatus") != null) {
                CaCustomData caCustomData = new CaCustomData(dataRow.getChngDocStatus(), null, null, 0, "system", dateNow, 1, dataRow.getCasn(), (StringHelper.isNullorEmpty(dataRow.getCaLetter()) || StringHelper.isNullorEmpty(dataRow.getCaLetter().trim()))?  "A" : dataRow.getCaLetter(), "popup", elementIdByPopupField.get("chngDocStatus"), elementIdByPopupField.get("chngDocStatus"), businessUnit);
                session.save(caCustomData);
            }
            if(!StringHelper.isNullorEmpty(dataRow.getNewRevision()) && elementIdByPopupField.get("newRevision") != null) {
                CaCustomData caCustomData = new CaCustomData(dataRow.getNewRevision(), null, null, 0, "system", dateNow, 1, dataRow.getCasn(), (StringHelper.isNullorEmpty(dataRow.getCaLetter()) || StringHelper.isNullorEmpty(dataRow.getCaLetter().trim()))?  "A" : dataRow.getCaLetter(), "popup", elementIdByPopupField.get("newRevision"), elementIdByPopupField.get("newRevision"), businessUnit);
                session.save(caCustomData);
            }
            if(!StringHelper.isNullorEmpty(dataRow.getAffectsIls()) && elementIdByPopupField.get("affectsIls") != null) {
                CaCustomData caCustomData = new CaCustomData(dataRow.getAffectsIls(), null, null, 0, "system", dateNow, 1, dataRow.getCasn(), (StringHelper.isNullorEmpty(dataRow.getCaLetter()) || StringHelper.isNullorEmpty(dataRow.getCaLetter().trim()))?  "A" : dataRow.getCaLetter(), "popup", elementIdByPopupField.get("affectsIls"), elementIdByPopupField.get("affectsIls"), businessUnit);
                session.save(caCustomData);
            }
            if(dataRow.getDateChngDocCmplt() != null && elementIdByPopupField.get("dateChngDocCmplt") != null) {
                CaCustomData caCustomData = new CaCustomData(null, null, dataRow.getDateChngDocCmplt(), 0, "system", dateNow, 1, dataRow.getCasn(), (StringHelper.isNullorEmpty(dataRow.getCaLetter()) || StringHelper.isNullorEmpty(dataRow.getCaLetter().trim()))?  "A" : dataRow.getCaLetter(), "popup", elementIdByPopupField.get("dateChngDocCmplt"), elementIdByPopupField.get("dateChngDocCmplt"), businessUnit);
                session.save(caCustomData);
            }
            if(!StringHelper.isNullorEmpty(dataRow.getRefDoc2()) && elementIdByPopupField.get("refDoc2") != null) {
                CaCustomData caCustomData = new CaCustomData(dataRow.getRefDoc2(), null, null, 0, "system", dateNow, 1, dataRow.getCasn(), (StringHelper.isNullorEmpty(dataRow.getCaLetter()) || StringHelper.isNullorEmpty(dataRow.getCaLetter().trim()))?  "A" : dataRow.getCaLetter(), "popup", elementIdByPopupField.get("refDoc2"), elementIdByPopupField.get("refDoc2"), businessUnit);
                session.save(caCustomData);
            }
        }
    }

    public BaseDTO migratePopups(PopupMigrationRequestDTO request) throws Exception {
        SuccessDTO response = new SuccessDTO();
        if(request.getPopupIds() != null && !request.getPopupIds().isEmpty()) {
            for(Integer popupID : request.getPopupIds()) {
                response.setSuccess(true);
                switch (popupID) {
                    case 13:
                    //case 21:
                    //case 32:
                        response = migrateNcPopup(request, popupID, "NC");
                        break;
                    default:
                        response.setMessage("Popup " + popupID + " is not supported by this migration call");
                        response.setSuccess(false);
                        break;
                }
                if (!response.isSuccess()){
                    response.setMessage("Unable to migrate popup " + popupID + ". " + response.getMessage());
                    break;
                }
            }
        } else {
            response.setMessage("A Popup ID must be provided");
            response.setSuccess(false);
        }
        return response;
    }

    private List<GUiElements> generateUiElementRecordsForNcPopUp13(String businessUnit, Date dateNow, Session session, Map<String, Long> elementByPopupField) {
        List<GUiElements> uiElements = new ArrayList<>();
        GUiElements element1 = new GUiElements("Reference Document", "input", 1, "A", "F", "", "system", dateNow, businessUnit, "F", "T", "F", "F", "F", "F", "F", "F", "F", "F", "F","F", "F", "O", "T", "N", "F", "F", "F");
        GUiElements element2 = new GUiElements("Experimental", "checkbox", 1, "A", "F", "", "system", dateNow, businessUnit, "F", "T", "F", "F", "F", "F", "F", "F", "F", "F","F", "F", "F", "O", "T", "N", "F", "F", "F");
        GUiElements element3 = new GUiElements("Inspection Operation", "input", 1, "A", "F", "", "system", dateNow, businessUnit, "F", "T", "F", "F", "F", "F", "F", "F", "F", "F", "F","F", "F", "O", "T", "N", "F", "F", "F");
        GUiElements element4 = new GUiElements("History", "input", 1, "A", "F", "", "system", dateNow, businessUnit, "F", "T", "F", "F", "F", "F", "F", "F", "F", "F", "F", "F", "F", "O", "T", "N", "F", "F", "F");
        GUiElements element5 = new GUiElements("R Factor", "input", 1, "A", "F", "", "system", dateNow, businessUnit, "F", "T", "F", "F", "F", "F", "F", "F", "F", "F", "F","F", "F", "O", "T", "N", "F", "F", "F");
        GUiElements element6 = new GUiElements("B/P Nbr", "input", 1, "A", "F", "", "system", dateNow, businessUnit, "F", "T", "F", "F", "F", "F", "F", "F", "F", "F", "F","F", "F", "O", "T", "N", "F", "F", "F");
        GUiElements element7 = new GUiElements("B/P Rev", "input", 1, "A", "F", "", "system", dateNow, businessUnit, "F", "T", "F", "F", "F", "F", "F", "F", "F", "F", "F","F", "F", "O", "T", "N", "F", "F", "F");
        GUiElements element8 = new GUiElements("B/P Sht Nbr", "input", 1, "A", "F", "", "system", dateNow, businessUnit, "F", "T", "F", "F", "F", "F", "F", "F", "F", "F", "F","F", "F", "O", "T", "N", "F", "F", "F");
        GUiElements element9 = new GUiElements("B/P Zone", "input", 1, "A", "F", "", "system", dateNow, businessUnit, "F", "T", "F", "F", "F", "F", "F", "F", "F", "F", "F","F", "F", "O", "T", "N", "F", "F", "F");
        GUiElements element10 = new GUiElements("Cost Plus", "checkbox", 1, "A", "F", "", "system", dateNow, businessUnit, "F", "T", "F", "F", "F", "F", "F", "F", "F", "F","F", "F", "F", "O", "T", "N", "F", "F", "F");
        GUiElements element11 = new GUiElements("Part Time", "input", 1, "A", "F", "", "system", dateNow, businessUnit, "F", "T", "F", "F", "F", "F", "F", "F", "F", "F", "F","F", "F", "O", "T", "N", "F", "F", "F");
        GUiElements element12 = new GUiElements("Tracking Number", "checkbox", 1, "A", "F", "", "system", dateNow, businessUnit, "F", "T", "F", "F", "F", "F", "F", "F", "F", "F","F", "F", "F", "O", "T", "N", "F", "F", "F");
        GUiElements element13 = new GUiElements("Insp Complete", "checkbox", 1, "A", "F", "", "system", dateNow, businessUnit, "F", "T", "F", "F", "F", "F", "F", "F", "F", "F","F", "F", "F", "O", "T", "N", "F", "F", "F");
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
        customElementDao.createCustomElement(session, element8, "{}");
        session.flush();
        customElementDao.createCustomElement(session, element9, "{}");
        session.flush();
        customElementDao.createCustomElement(session, element10, "{}");
        session.flush();
        customElementDao.createCustomElement(session, element11, "{}");
        session.flush();
        customElementDao.createCustomElement(session, element12, "{}");
        session.flush();
        customElementDao.createCustomElement(session, element13, "{}");
        session.flush();
        uiElements.add(element1);
        uiElements.add(element2);
        uiElements.add(element3);
        uiElements.add(element4);
        uiElements.add(element5);
        uiElements.add(element6);
        uiElements.add(element7);
        uiElements.add(element8);
        uiElements.add(element9);
        uiElements.add(element10);
        uiElements.add(element11);
        uiElements.add(element12);
        uiElements.add(element13);
        elementByPopupField.put("refDoc", element1.getElementId());
        elementByPopupField.put("expire", element2.getElementId());
        elementByPopupField.put("inspOper", element3.getElementId());
        elementByPopupField.put("history", element4.getElementId());
        elementByPopupField.put("rFactor", element5.getElementId());
        elementByPopupField.put("bPNmbr", element6.getElementId());
        elementByPopupField.put("bPRev", element7.getElementId());
        elementByPopupField.put("bpShtNmbr", element8.getElementId());
        elementByPopupField.put("bPZone", element9.getElementId());
        elementByPopupField.put("costPlus", element10.getElementId());
        elementByPopupField.put("partTime", element11.getElementId());
        elementByPopupField.put("unitNmbr", element12.getElementId());
        elementByPopupField.put("inspComp", element13.getElementId());

        return uiElements;
    }

    private void migrateDataForPopup13(Session session, String businessUnit, Map<String, Long> elementIdByPopupField, Date dateNow) {
        //Get existing data for the Popup
        List<NcPopup> ncPopUpData = popupMigrationDao.getNcPopup13(businessUnit, session);
        //For each row create NC_CUSTOM_DATA
        for(NcPopup dataRow : ncPopUpData) {
            if(!StringHelper.isNullorEmpty(dataRow.getRefDoc()) && elementIdByPopupField.get("refDoc") != null) {
                NcCustomData ncCustomData = new NcCustomData(dataRow.getRefDoc(), null, "system", dateNow, 1, dataRow.getNcsn(), dataRow.getNcLetter(), null, "popup", elementIdByPopupField.get("refDoc"), elementIdByPopupField.get("refDoc"), businessUnit);
                session.save(ncCustomData);
            }
            if(!StringHelper.isNullorEmpty(dataRow.getExpire()) && elementIdByPopupField.get("expire") != null) {
                NcCustomData ncCustomData = new NcCustomData(dataRow.getExpire(), null, "system", dateNow, 1, dataRow.getNcsn(), dataRow.getNcLetter(), null, "popup", elementIdByPopupField.get("expire"), elementIdByPopupField.get("expire"), businessUnit);
                session.save(ncCustomData);
            }
            if(!StringHelper.isNullorEmpty(dataRow.getInspOper()) && elementIdByPopupField.get("inspOper") != null) {
                NcCustomData ncCustomData = new NcCustomData(dataRow.getInspOper(), null, "system", dateNow, 1, dataRow.getNcsn(), dataRow.getNcLetter(), null, "popup", elementIdByPopupField.get("inspOper"), elementIdByPopupField.get("inspOper"), businessUnit);
                session.save(ncCustomData);
            }
            if(!StringHelper.isNullorEmpty(dataRow.getHistory()) && elementIdByPopupField.get("history") != null) {
                NcCustomData ncCustomData = new NcCustomData(dataRow.getHistory(), null, "system", dateNow, 1, dataRow.getNcsn(), dataRow.getNcLetter(), null, "popup", elementIdByPopupField.get("history"), elementIdByPopupField.get("history"), businessUnit);
                session.save(ncCustomData);
            }
            if(!StringHelper.isNullorEmpty(dataRow.getrFactor()) && elementIdByPopupField.get("rFactor") != null) {
                NcCustomData ncCustomData = new NcCustomData(dataRow.getrFactor(), null, "system", dateNow, 1, dataRow.getNcsn(), dataRow.getNcLetter(), null, "popup", elementIdByPopupField.get("rFactor"), elementIdByPopupField.get("rFactor"), businessUnit);
                session.save(ncCustomData);
            }
            if(!StringHelper.isNullorEmpty(dataRow.getbPNmbr()) && elementIdByPopupField.get("bPNmbr") != null) {
                NcCustomData ncCustomData = new NcCustomData(dataRow.getbPNmbr(), null, "system", dateNow, 1, dataRow.getNcsn(), dataRow.getNcLetter(), null, "popup", elementIdByPopupField.get("bPNmbr"), elementIdByPopupField.get("bPNmbr"), businessUnit);
                session.save(ncCustomData);
            }
            if(!StringHelper.isNullorEmpty(dataRow.getbPRev()) && elementIdByPopupField.get("bPRev") != null) {
                NcCustomData ncCustomData = new NcCustomData(dataRow.getbPRev(), null, "system", dateNow, 1, dataRow.getNcsn(), dataRow.getNcLetter(), null, "popup", elementIdByPopupField.get("bPRev"), elementIdByPopupField.get("bPRev"), businessUnit);
                session.save(ncCustomData);
            }
            if(!StringHelper.isNullorEmpty(dataRow.getBpShtNmbr()) && elementIdByPopupField.get("bpShtNmbr") != null) {
                NcCustomData ncCustomData = new NcCustomData(dataRow.getBpShtNmbr(), null, "system", dateNow, 1, dataRow.getNcsn(), dataRow.getNcLetter(), null, "popup", elementIdByPopupField.get("bpShtNmbr"), elementIdByPopupField.get("bpShtNmbr"), businessUnit);
                session.save(ncCustomData);
            }
            if(!StringHelper.isNullorEmpty(dataRow.getbPZone()) && elementIdByPopupField.get("bPZone") != null) {
                NcCustomData ncCustomData = new NcCustomData(dataRow.getbPZone(), null, "system", dateNow, 1, dataRow.getNcsn(), dataRow.getNcLetter(), null, "popup", elementIdByPopupField.get("bPZone"), elementIdByPopupField.get("bPZone"), businessUnit);
                session.save(ncCustomData);
            }
            if(!StringHelper.isNullorEmpty(dataRow.getCostPlus()) && elementIdByPopupField.get("costPlus") != null) {
                NcCustomData ncCustomData = new NcCustomData(dataRow.getCostPlus(), null, "system", dateNow, 1, dataRow.getNcsn(), dataRow.getNcLetter(), null, "popup", elementIdByPopupField.get("costPlus"), elementIdByPopupField.get("costPlus"), businessUnit);
                session.save(ncCustomData);
            }
            if(!StringHelper.isNullorEmpty(dataRow.getPartTime()) && elementIdByPopupField.get("partTime") != null) {
                NcCustomData ncCustomData = new NcCustomData(dataRow.getPartTime(), null, "system", dateNow, 1, dataRow.getNcsn(), dataRow.getNcLetter(), null, "popup", elementIdByPopupField.get("partTime"), elementIdByPopupField.get("partTime"), businessUnit);
                session.save(ncCustomData);
            }
            if(!StringHelper.isNullorEmpty(dataRow.getUnitNmbr()) && elementIdByPopupField.get("unitNmbr") != null) {
                NcCustomData ncCustomData = new NcCustomData(dataRow.getUnitNmbr(), null, "system", dateNow, 1, dataRow.getNcsn(), dataRow.getNcLetter(), null, "popup", elementIdByPopupField.get("unitNmbr"), elementIdByPopupField.get("unitNmbr"), businessUnit);
                session.save(ncCustomData);
            }
            if(!StringHelper.isNullorEmpty(dataRow.getInspComp()) && elementIdByPopupField.get("inspComp") != null) {
                NcCustomData ncCustomData = new NcCustomData(dataRow.getInspComp(), null, "system", dateNow, 1, dataRow.getNcsn(), dataRow.getNcLetter(), null, "popup", elementIdByPopupField.get("inspComp"), elementIdByPopupField.get("inspComp"), businessUnit);
                session.save(ncCustomData);
            }
        }
    }
}
