// LINT_TAG 12FFC74E8750EA944AF95BAA35A300BAEA241C5D433045E143BED180CFC44C54
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.MemosDAO;
import com.tiptech.tipqadatamodel.dao.SupplierCommunicationDAO;
import com.tiptech.tipqadatamodel.domain.SrVendorLetter;
import com.tiptech.tipqadatamodel.domain.SrVendorLetterQm;
import com.tiptech.tipqadatamodel.domain.SupplierCommunicationMemo;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.SupplierCommunicationDetailRequestDTO;
import com.tiptech.tipqadatamodel.dto.SupplierCommunicationDetailResponseDTO;
import com.tiptech.tipqadatamodel.dto.SupplierCommunicationDuplicateCheckRequestDTO;
import com.tiptech.tipqadatamodel.dto.SupplierCommunicationSaveRequestDTO;
import com.tiptech.tipqadatamodel.dto.SupplierCommunicationResponseDTO;
import com.tiptech.tipqadatamodel.dto.SupplierCommunicationSaveResponseDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqaservices.dto.MemoRequestDTO;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.List;
import java.util.Objects;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service(value = "SupplierCommunicationService")
public class SupplierCommunicationService {
    
    @Autowired
    SupplierCommunicationDAO supplierCommunicationDao;
    
    @Autowired
    private BusinessUnitService businessUnitService;
    
    @Autowired
    private MemoService memoService;
    
    @Autowired
    private MemosDAO memosDao;
    
    @Autowired
    DateUtils dateUtils;
    
    public SupplierCommunicationResponseDTO getLetterSetupList(BaseRequestDTO request){
        SupplierCommunicationResponseDTO response = new SupplierCommunicationResponseDTO();
        List<String> businessUnitList = new ArrayList<>();
        if(request.getAllowQueryLbu() != null && request.getAllowQueryLbu().compareTo("T") == 0){
            businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        }else{
            businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        }
        List<SrVendorLetter> letterSetupList = supplierCommunicationDao.getLetterSetupList(businessUnitList);
        response.setLetterSetupList(letterSetupList);
        return response;
    }
    
    public SupplierCommunicationDetailResponseDTO getLetterSetupDetails(SupplierCommunicationDetailRequestDTO request){
        SupplierCommunicationDetailResponseDTO response = new SupplierCommunicationDetailResponseDTO();
        
        SrVendorLetterQm letterSetupQm = supplierCommunicationDao.getLetterSetupQmDetail(request.getSrVendorLetterPk());
        
        //The SR_VENDOR_LETTER_QM table is not used in the legacy client, so we 
        //may have cases where we don't have an existing record in the table
        //associated to the SR_VENDOR_LETTER record.  When this happens, we need
        //to create a new SrVendorLetterQm object and populatethe default values.
        if (Objects.isNull(letterSetupQm)){
            letterSetupQm = new SrVendorLetterQm();
            letterSetupQm.setConfigName(request.getConfigName());
            letterSetupQm.setBusinessUnit(request.getBusinessUnit());
            letterSetupQm.setShowPoDelivery("F");
            letterSetupQm.setShowPoDeliveryEarly("F");
            letterSetupQm.setShowPoDeliveryLate("F");
            letterSetupQm.setShowPoDeliveryOntime("F");
            letterSetupQm.setShowPoDeliveryOutstanding("F");
            letterSetupQm.setPeriodsPoDelivery(12);
            letterSetupQm.setSrVendorLetterPk(request.getSrVendorLetterPk());
        }
        
        SupplierCommunicationMemo memoText = new SupplierCommunicationMemo();
        
        MemoRequestDTO memoRequestDTO = new MemoRequestDTO();
        memoRequestDTO.setModuleType("SR");
        memoRequestDTO.setrStatus("A");
        
        if (!Objects.isNull(request.getAddressMtsn()) && request.getAddressMtsn() != 0) {
            memoRequestDTO.setMtsn(request.getAddressMtsn());
            memoText.setAddressText(memoService.getMemoText(memoRequestDTO, request.getBusinessUnit(), false).getText());
        } else {
            memoText.setAddressText("");
        }
        
        if (!Objects.isNull(request.getIntroMtsn()) && request.getIntroMtsn() != 0) {
            memoRequestDTO.setMtsn(request.getIntroMtsn());
            memoText.setIntroText(memoService.getMemoText(memoRequestDTO, request.getBusinessUnit(), false).getText());
        } else {
            memoText.setIntroText("");
        }
        
        if (!Objects.isNull(request.getTrendsMtsn()) && request.getTrendsMtsn() != 0) {
            memoRequestDTO.setMtsn(request.getTrendsMtsn());
            memoText.setTrendsText(memoService.getMemoText(memoRequestDTO, request.getBusinessUnit(), false).getText());
        } else {
            memoText.setTrendsText("");
        }
        
        if (!Objects.isNull(request.getGoalsMtsn()) && request.getGoalsMtsn() != 0) {
            memoRequestDTO.setMtsn(request.getGoalsMtsn());
            memoText.setGoalsText(memoService.getMemoText(memoRequestDTO, request.getBusinessUnit(), false).getText());
        } else {
            memoText.setGoalsText("");
        }
        
        if (!Objects.isNull(request.getCloseMtsn()) && request.getCloseMtsn() != 0) {
            memoRequestDTO.setMtsn(request.getCloseMtsn());
            memoText.setCloseText(memoService.getMemoText(memoRequestDTO, request.getBusinessUnit(), false).getText());
        } else {
            memoText.setCloseText("");
        }
        
        response.setLetterSetupQm(letterSetupQm);
        response.setMemoText(memoText);
        
        return response;
    }
    
    public SupplierCommunicationSaveResponseDTO saveLetterSetup(SupplierCommunicationSaveRequestDTO request)throws SQLException {
        SupplierCommunicationSaveResponseDTO response = new SupplierCommunicationSaveResponseDTO();
        SrVendorLetter letterSetup = request.getLetterSetup();
        List<String> businessUnitList = businessUnitService.getChildParentBusinessUnitList(request.getBusinessUnit());
        SrVendorLetter letterSetupPrevDef = supplierCommunicationDao.getLetterSetupPortalDefaultRecord(businessUnitList);
        if (letterSetup.getUseAsPortalDefault().equals("T") && !Objects.isNull(letterSetupPrevDef) && letterSetupPrevDef.getSrVendorLetterPk() != letterSetup.getSrVendorLetterPk()) {
            letterSetupPrevDef.setUseAsPortalDefault("F");
        }
        SupplierCommunicationMemo memoText = request.getMemoText();
        if (memoText.isUpdateAddressText()){
            long addressMtsn = memoService.saveMemo("SR", letterSetup.getBusinessUnit(), memoText.getAddressText(), letterSetup.getAddressMtsn());
            letterSetup.setAddressMtsn(addressMtsn);
        }
        if (memoText.isUpdateIntroText()){
            long introMtsn = memoService.saveMemo("SR", letterSetup.getBusinessUnit(), memoText.getIntroText(), letterSetup.getIntroMtsn());
            letterSetup.setIntroMtsn(introMtsn);
        }
        if (memoText.isUpdateTrendsText()){
            long trendsMtsn = memoService.saveMemo("SR", letterSetup.getBusinessUnit(), memoText.getTrendsText(), letterSetup.getTrendsMtsn());
            letterSetup.setTrendsMtsn(trendsMtsn);
        }
        if (memoText.isUpdateGoalsText()){
            long goalsMtsn = memoService.saveMemo("SR", letterSetup.getBusinessUnit(), memoText.getGoalsText(), letterSetup.getGoalsMtsn());
            letterSetup.setGoalsMtsn(goalsMtsn);
        }
        if (memoText.isUpdateCloseText()){
            long closeMtsn = memoService.saveMemo("SR", letterSetup.getBusinessUnit(), memoText.getCloseText(), letterSetup.getCloseMtsn());
            letterSetup.setCloseMtsn(closeMtsn);
        }
        letterSetup.setShowMonthlyRange((request.getLetterSetup().getShowMonthlyRange() == null) ? "F": request.getLetterSetup().getShowMonthlyRange());
        letterSetup.setShowNewCa((request.getLetterSetup().getShowNewCa() == null) ? "F": request.getLetterSetup().getShowNewCa());
        letterSetup.setShowLateResponse((request.getLetterSetup().getShowLateResponse() == null) ? "F": request.getLetterSetup().getShowLateResponse());
        letterSetup.setShowRFinalnc((request.getLetterSetup().getShowRFinalnc() == null) ? "F": request.getLetterSetup().getShowRFinalnc());
        letterSetup.setShowPFinalnc((request.getLetterSetup().getShowPFinalnc() == null) ? "F": request.getLetterSetup().getShowPFinalnc());
        letterSetup.setShowDelivery((request.getLetterSetup().getShowDelivery() == null) ? "F": request.getLetterSetup().getShowDelivery());
        letterSetup.setShowQuality((request.getLetterSetup().getShowQuality() == null) ? "F": request.getLetterSetup().getShowQuality());
        letterSetup.setShowQ1month((request.getLetterSetup().getShowQ1month() == null) ? "F": request.getLetterSetup().getShowQ1month());
        letterSetup.setShowO1month((request.getLetterSetup().getShowO1month() == null) ? "F": request.getLetterSetup().getShowO1month());
        letterSetup.setMonthCaHist((request.getLetterSetup().getMonthCaHist() == null) ? "F": request.getLetterSetup().getMonthCaHist());
        letterSetup.setMonthsNcHist((request.getLetterSetup().getMonthsNcHist() == null) ? "F": request.getLetterSetup().getMonthsNcHist());
        letterSetup.setMonthsDeliveryHist((request.getLetterSetup().getMonthsDeliveryHist() == null) ? "F": request.getLetterSetup().getMonthsDeliveryHist());
        letterSetup.setMonthsChartHist((request.getLetterSetup().getMonthsChartHist() == null) ? "F": request.getLetterSetup().getMonthsChartHist());
        letterSetup.setMonthsBlendedHist((request.getLetterSetup().getMonthsBlendedHist() == null) ? "F": request.getLetterSetup().getMonthsBlendedHist());
        letterSetup.setShowPrimaryInternalContract((request.getLetterSetup().getShowPrimaryInternalContract() == null) ? "F": request.getLetterSetup().getShowPrimaryInternalContract());
        letterSetup.setRevisedBy(request.getLoginId());
        letterSetup.setRevisionDate(dateUtils.getCurrentUTCDate());
        response = supplierCommunicationDao.saveLetterSetup(letterSetup, request.getLetterSetupQm(), request.getDatabaseType(), letterSetupPrevDef);
        return response;
    } 
    
    public SupplierCommunicationSaveResponseDTO deleteLetterSetup(SupplierCommunicationSaveRequestDTO request)throws SQLException {
        SupplierCommunicationSaveResponseDTO response = new SupplierCommunicationSaveResponseDTO();
        boolean isSuccess = supplierCommunicationDao.deleteLetterSetup(request.getLetterSetup(), request.getLetterSetupQm());
        if (isSuccess){
            SrVendorLetter letterSetup = request.getLetterSetup();
            if (letterSetup.getAddressMtsn() > 0){
                memosDao.deleteMemo("SR", letterSetup.getBusinessUnit(), letterSetup.getAddressMtsn());     
            }
            if (letterSetup.getIntroMtsn() > 0){
                memosDao.deleteMemo("SR", letterSetup.getBusinessUnit(), letterSetup.getIntroMtsn());     
            }
            if (letterSetup.getTrendsMtsn() > 0){
                memosDao.deleteMemo("SR", letterSetup.getBusinessUnit(), letterSetup.getTrendsMtsn());     
            } 
            if (letterSetup.getGoalsMtsn() > 0){
                memosDao.deleteMemo("SR", letterSetup.getBusinessUnit(), letterSetup.getGoalsMtsn());     
            }
            if (letterSetup.getCloseMtsn() > 0){
                memosDao.deleteMemo("SR", letterSetup.getBusinessUnit(), letterSetup.getCloseMtsn());     
            }
        }
        
        response.setIsSuccess(isSuccess);
        return response;
    } 
    
    public SupplierCommunicationSaveResponseDTO checkForDuplicateLetterType(SupplierCommunicationDuplicateCheckRequestDTO request){
        SupplierCommunicationSaveResponseDTO response = new SupplierCommunicationSaveResponseDTO();
        List<String> businessUnitList = businessUnitService.getChildParentBusinessUnitList(request.getBusinessUnit());
        boolean recordExists = supplierCommunicationDao.checkForDuplicateLetterType(request.getConfigName(), businessUnitList);
        response.setIsSuccess(recordExists);
        if (recordExists){
            response.setMessage("A duplicate Letter Type already exists in the database.  Please re-enter");
        }
        return response;
    }
    
}