// LINT_TAG D6C83E8C83CA007338682ACC258288D0BC63FA109EDFD3CAA87C61122E153D0D
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.dao.DispositionCodesDAO;
import com.tiptech.tipqadatamodel.dao.GVendorDAO;
import com.tiptech.tipqadatamodel.dao.GVendorSitesDAO;
import com.tiptech.tipqadatamodel.dao.QicRanksDAO;
import com.tiptech.tipqadatamodel.dao.SrQICCodesDAO;
import com.tiptech.tipqadatamodel.dao.SrSetupDAO;
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.GDispCodes;
import com.tiptech.tipqadatamodel.domain.GVendor;
import com.tiptech.tipqadatamodel.domain.GVendorSites;
import com.tiptech.tipqadatamodel.domain.SrDelScale;
import com.tiptech.tipqadatamodel.domain.SrNcScale;
import com.tiptech.tipqadatamodel.domain.SrPoScale;
import com.tiptech.tipqadatamodel.domain.SrQICCodes;
import com.tiptech.tipqadatamodel.domain.SrQicRanks;
import com.tiptech.tipqadatamodel.domain.SrQicWeights;
import com.tiptech.tipqadatamodel.domain.SrSetup;
import com.tiptech.tipqadatamodel.domain.SrSetupHist;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.DmWhereUsedDTO;
import com.tiptech.tipqaservices.dto.DuplicateSrCategoryResponseDTO;
import com.tiptech.tipqaservices.dto.GDispositionCodeResponseDTO;
import com.tiptech.tipqaservices.dto.MemoRequestDTO;
import com.tiptech.tipqaservices.dto.MemoResponseDTO;
import com.tiptech.tipqaservices.dto.SrCategoryDTO;
import com.tiptech.tipqaservices.dto.SrCategoryListRequestDTO;
import com.tiptech.tipqaservices.dto.SrCategoryListResponseDTO;
import com.tiptech.tipqaservices.dto.SrCategoryRequestDTO;
import com.tiptech.tipqaservices.dto.SrCategoryResponseDTO;
import com.tiptech.tipqaservices.dto.SrCategoryUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.SrCategoryUpdateResponseDTO;
import java.math.BigDecimal;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service(value = "SupplierCategoryService")
public class SupplierCategoryService {
    
    @Autowired
    SrSetupDAO srSetupDao;
    
    @Autowired
    DateUtils dateUtils;
    
    @Autowired
    private MemoService memoService;
    
    @Autowired
    private DispositionCodesDAO dispositionCodesDao;
    
    @Autowired
    private BusinessUnitDAO businessUnitDao;
    
    @Autowired
    private GVendorSitesDAO gVendorSitesDAO;
    
    @Autowired
    private GVendorDAO gVendorDao;
    
    @Autowired
    private SrQICCodesDAO srQicCodesDao;
    
    @Autowired
    private QicRanksDAO qicRanksDao;
    
    @Autowired
    UserInfo userInfo;
    
    @Autowired
    private BusinessUnitService businessUnitService;

    @Autowired
    private DMDocumentService dmDocumentService;
    
    public SrCategoryListResponseDTO getSupplierCategories(SrCategoryListRequestDTO request){
        SrCategoryListResponseDTO response = new SrCategoryListResponseDTO();
        List<SrCategoryDTO> srCategoryList = new ArrayList<>();
//        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        List<SrSetup> srSetupList = srSetupDao.getActiveCategories(request.getBusinessUnit());
        for(SrSetup srSetup : srSetupList){
            SrCategoryDTO srCategory = new SrCategoryDTO();
            BeanUtils.copyProperties(srSetup, srCategory, PropertyHelper.getNullPropertyNames(srSetup));
            srCategoryList.add(srCategory);
        }
        response.setSrCategoryList(srCategoryList);
        return response;
    }
    
    public SrCategoryResponseDTO getCategoryByName(SrCategoryRequestDTO request){
        SrCategoryResponseDTO response = new SrCategoryResponseDTO();
        SrSetup srSetup = srSetupDao.getActiveCategory(request.getSupplierCategory(), StringHelper.isNullorEmpty(request.getBusinessUnit()) ? userInfo.getBusinessUnit() : request.getBusinessUnit());
        response.setSupplierCategory(srSetup);
        return response;
    }
    
   /** 
    * Get active category
    * Get receiving delivery scale
    * Get PO delivery scale
    * Get QIC weights   
    * Get category hist records
    * Get NC scale
    * Get disposition codes for NC scale
    * Bundle everything into one DTO and return
     * @param request
     * @return 
    **/
    public SrCategoryResponseDTO getSupplierCategory(SrCategoryRequestDTO request){
        SrCategoryResponseDTO response = new SrCategoryResponseDTO();
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        
        SrSetup srSetup = srSetupDao.getActiveCategory(request.getSupplierCategory(), request.getBusinessUnit());
        List<SrDelScale> receivingDelScale = srSetupDao.getRecDeliveryScale(request.getSupplierCategory(), request.getBusinessUnit());
        List<SrNcScale> ncScale = srSetupDao.getNcScale(request.getSupplierCategory(), request.getBusinessUnit());
        List<SrPoScale> poScale = srSetupDao.getPoScale(request.getSupplierCategory(), request.getBusinessUnit());
        List<SrQicWeights> qicWeights = srSetupDao.getQicWeights(request.getSupplierCategory(), request.getBusinessUnit());
        List<SrQICCodes> qicCodes = srQicCodesDao.getSrQICCodesList(businessUnits, "A");
        List<SrSetupHist> srCategoryHist = srSetupDao.getCategoryHistory(request.getSupplierCategory(), request.getBusinessUnit());
        List<GDispCodes> gDispositionCodes = dispositionCodesDao.getAllDispositionCodes(businessUnits);
        List<GDispositionCodeResponseDTO> dispositionCodes = new ArrayList<>();
        for(GDispCodes dispositionCode : gDispositionCodes){
            GDispositionCodeResponseDTO dispositionCodeRes = new GDispositionCodeResponseDTO();
            BeanUtils.copyProperties(dispositionCode, dispositionCodeRes, PropertyHelper.getNullPropertyNames(dispositionCode));
            dispositionCodes.add(dispositionCodeRes);
        }
        MemoResponseDTO memoResponse = null;
        if (srSetup != null && srSetup.getCommentsMtsn() != null) {
            long commentMtsn = (long) srSetup.getCommentsMtsn();
            memoResponse = getMemoText(commentMtsn, request.getBusinessUnit());
        }
        response.setSrCategoryComment(memoResponse != null ? memoResponse.getText(): ""); 
        response.setSupplierCategory(srSetup);
        response.setDeliveryScale(receivingDelScale);
        response.setNcScale(ncScale);
        response.setSrPoScale(poScale);
        response.setSrQicWeights(qicWeights);
        response.setSrQicCodes(qicCodes);
        response.setDispositionCodes(dispositionCodes);
        response.setSupplierCategoryHist(srCategoryHist);
        
        return response;
    }
    
    /** 
     * If active category exist, return error message
     * If active category doesn't exist, lookup in history table.
     * If category exist in history table, return most recent revision of category.
     * @param request
     * @return 
    **/
    public DuplicateSrCategoryResponseDTO isCategoryAlreadyExist(SrCategoryRequestDTO request){
        DuplicateSrCategoryResponseDTO response = new DuplicateSrCategoryResponseDTO();
        
        SrSetup srSetup = srSetupDao.getActiveCategory(request.getSupplierCategory(), request.getBusinessUnit());
        
        if(srSetup == null){
            SrSetupHist srCategory = srSetupDao.getMostRecentInactiveCategory(request.getSupplierCategory(), request.getBusinessUnit());
            if(srCategory != null){
                response.setIsInActiveCategoryExist(true); 
                response.setMessage("INACTIVE_CATEGORY_EXIST");
                response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
                List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
                List<SrDelScale> receivingDelScale = srSetupDao.getRecDeliveryScale(request.getSupplierCategory(), request.getBusinessUnit());
                List<SrNcScale> ncScale = srSetupDao.getNcScale(request.getSupplierCategory(), request.getBusinessUnit());
                List<SrPoScale> poScale = srSetupDao.getPoScale(request.getSupplierCategory(), request.getBusinessUnit());
                List<SrQicWeights> qicWeights = srSetupDao.getQicWeights(request.getSupplierCategory(), request.getBusinessUnit());
                List<SrQICCodes> qicCodes = srQicCodesDao.getSrQICCodesList(businessUnits, "A");
                List<GDispCodes> gDispositionCodes = dispositionCodesDao.getAllDispositionCodes(businessUnits);
                List<GDispositionCodeResponseDTO> dispositionCodes = new ArrayList<>();
                for(GDispCodes dispositionCode : gDispositionCodes){
                    GDispositionCodeResponseDTO dispositionCodeRes = new GDispositionCodeResponseDTO();
                    BeanUtils.copyProperties(dispositionCode, dispositionCodeRes, PropertyHelper.getNullPropertyNames(dispositionCode));
                    dispositionCodes.add(dispositionCodeRes);
                }
                long commentMtsn = (long)srCategory.getCommentsMtsn();
                MemoResponseDTO memoResponse = getMemoText(commentMtsn, request.getBusinessUnit()); 
                response.setSrCategoryComment(memoResponse.getText()); 
                response.setSupplierCategory(srCategory);
                response.setDeliveryScale(receivingDelScale);
                response.setNcScale(ncScale);
                response.setSrPoScale(poScale);
                response.setSrQicWeights(qicWeights);
                response.setSrQicCodes(qicCodes);
                response.setDispositionCodes(dispositionCodes);
                response.setSupplierCategory(srCategory);
            }
        }else{
            response.setIsActiveCategoryExist(true); 
            response.setMessage("ACTIVE_CATEGORY_EXIST");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR); 
        }
        return response;
    }
    
    public SrCategoryUpdateResponseDTO createOrUpdateSrCategory(SrCategoryUpdateRequestDTO request) throws SQLException{
        SrCategoryUpdateResponseDTO response = new SrCategoryUpdateResponseDTO();
        boolean isSuccess = false;   
        SrSetup srCategory = null;
        String useInSkipLotOldValue = "";
        if(request.getIsCategoryUpdating()){
            boolean isSrCategoryValid = this.validateSupplierCategoryUpdate(request, response);
            if(isSrCategoryValid){
                srCategory = srSetupDao.getActiveCategory(request.getSrCategory(), request.getBusinessUnit());
                if(srCategory != null){
                    useInSkipLotOldValue = srCategory.getUseInSkipLot();
                    BeanUtils.copyProperties(request, srCategory);
                }else{
                    response.setMessage("CATEGORY_NOT_FOUND");
                    response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                }
            }
        }else if(request.getIsCategoryCreating()){
            SrSetup existingCategory = srSetupDao.getActiveCategory(request.getSrCategory(), request.getBusinessUnit());
            if(existingCategory == null){
                boolean isSrCategoryValid = this.validateNewSupplierCategory(request, response);
                if(isSrCategoryValid){
                    srCategory = new SrSetup();
                    BeanUtils.copyProperties(request, srCategory, PropertyHelper.getNullPropertyNames(request));
                    //Fill not nullable fields on create only
                    this.fillNotNullableFields(srCategory);
                }
            }else{
                response.setMessage("ACTIVE_CATEGORY_EXIST");
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            }
        }
        
        if ((request.getIsCategoryUpdating() || request.getIsCategoryCreating()) && srCategory != null) {
            srCategory.setRStatus("A");
            srCategory.setSrCategoryRev(srCategory.getSrCategoryRev()+1); 
            srCategory.setRevisedBy(userInfo.getLoginId());
            srCategory.setRevisionDate(dateUtils.getCurrentUTCDate());
            isSuccess = this.saveSrCategory(srCategory, request);
            if(isSuccess && (response.getMessage() == null || (response.getMessage() != null && !response.getMessage().equals("INVALID_SKIP_LOT_PARAMS")))) {
                //Determine if the user has turned skip lot on or off 
                boolean userTurnedSkipLotOn = ("F".equalsIgnoreCase(useInSkipLotOldValue) || "".equals(useInSkipLotOldValue)) && "T".equalsIgnoreCase(srCategory.getUseInSkipLot());
                boolean userTurnedSkipLotOff = ("T".equalsIgnoreCase(useInSkipLotOldValue) || "".equals(useInSkipLotOldValue)) && "F".equalsIgnoreCase(srCategory.getUseInSkipLot());
                
                if (userTurnedSkipLotOn && request.isUpdatePnCert()) {
                    srSetupDao.updatePnCertSrSetup(srCategory.getSrCategory(), srCategory.getBusinessUnit());
                } else if (userTurnedSkipLotOff) {
                    srSetupDao.resetSkipLotForCategory(srCategory.getSrCategory(), srCategory.getBusinessUnit(), srCategory.getSkipFrequency(), srCategory.getQualLotsReq(), srCategory.getOverrideDays());
                }

                if (request.isSetResetCategoryForSkipLot()) {  
                    String flag = request.getSetOrResetFlag(); //can be 'set' or 'reset'
                    if("SET".equalsIgnoreCase(flag)) {
                        srSetupDao.setSkipLotForCategory(srCategory.getSrCategory(), srCategory.getBusinessUnit(), srCategory.getSkipFrequency(), srCategory.getQualLotsReq(), srCategory.getOverrideDays());
                    } else if ("RESET".equalsIgnoreCase(flag)) {
                        srSetupDao.resetSkipLotForCategory(srCategory.getSrCategory(), srCategory.getBusinessUnit(), srCategory.getSkipFrequency(), srCategory.getQualLotsReq(), srCategory.getOverrideDays());
                    }
                }                                
            }
        }
        
        response.setIsSuccess(isSuccess);
        return response;
    }
    
    private boolean saveSrCategory(SrSetup srCategory, SrCategoryUpdateRequestDTO request){
        long commentMtsn = 0;
        if(!StringHelper.isNullorEmpty(request.getCommentsText()) && request.isIsCommentsUpdating()){
            commentMtsn =  memoService.saveMemo("SR", request.getBusinessUnit(), request.getCommentsText(), request.getCommentsMtsn());
            srCategory.setCommentsMtsn(commentMtsn);
        };
        List<SrDelScale> srDelScale = request.isIsRecScaleUpdating()? request.getRecDeliveryScale() : null;
        List<SrPoScale> srPoScale = request.isIsPoScaleUpdating()? request.getPoDelScale(): null;
        List<SrNcScale> srNcScale = request.isIsNcScaleUpdating()? request.getNcScale() : null;
        List<SrQicWeights> srQciWeights = request.isIsQicWeightsUpdating()? request.getQicWeights() : null;
        Map<String, Long> oldWeights = new HashMap<>();
        
        if(srQciWeights != null && !srQciWeights.isEmpty()){
            List<SrQicWeights> oldSrQicWeights = srSetupDao.getQicWeights(request.getSrCategory(), request.getBusinessUnit());
            for(SrQicWeights scale : oldSrQicWeights){
                oldWeights.put(scale.getQicCode(), scale.getQicWeight());
            }
        }

       /** 
        * Do everything in one transaction so we can rollback everything on failure
       **/
        Boolean isSuccess = srSetupDao.createOrUpdateSrCategory(srCategory, srDelScale, srPoScale, srNcScale, srQciWeights);
        
        /** 
        * Every change in qualitative tab of Supplier category setup should reflect 
        * in all supplier master record associated to that category.
       **/
        if(request.isIsQicWeightsUpdating() && isSuccess){
            List<SrQicWeights> newSrQicWeights = srSetupDao.getQicWeights(request.getSrCategory(), request.getBusinessUnit());
            Map<String, Long> newWeights = new HashMap<>();
            Date currentDate = dateUtils.getCurrentUTCDate();
            for (SrQicWeights scale : newSrQicWeights) {
                newWeights.put(scale.getQicCode(), scale.getQicWeight());
            }
            for (String qicCode : oldWeights.keySet()) {
                if(newWeights.get(qicCode) == null){
                    //Delete QIC from all supplier master record
                    qicRanksDao.deleteQicOnCategoryUpdate(request.getSrCategory(), qicCode, request.getBusinessUnit(), false);
                    qicRanksDao.deleteQicOnCategoryUpdate(request.getSrCategory(), qicCode, request.getBusinessUnit(), true);
                }else if (!newWeights.get(qicCode).equals(oldWeights.get(qicCode))) {
                    //Change the QIC weight in all supplier master record
                    qicRanksDao.changeQicOnCategoryUpdate(request.getSrCategory(), qicCode, request.getBusinessUnit(), newWeights.get(qicCode), userInfo.getLoginId(), currentDate);
                    List <SrQicRanks> updatedSrQicRanksList = qicRanksDao.getSrQICRankListByCategoryAndQicCode(request.getSrCategory(), qicCode, request.getBusinessUnit());
                    qicRanksDao.addQicRankAuditRecordForUpdatedRanks(updatedSrQicRanksList);
                }
            }
            for(String qicCode : newWeights.keySet()){
                if (!oldWeights.containsKey(qicCode)) { 
                    //Add new QIC in all supplier master record
                    List<GVendor> gVendorList = gVendorDao.getAllSupplierByCategory(request.getSrCategory(), request.getBusinessUnit());
                    GBusinessUnit buObj = businessUnitDao.getGBusinessUnit(request.getBusinessUnit());
                    
                    for(GVendor gVendor : gVendorList){
                        if(buObj.getActivateSupplierBySiteCode().equals("T")){
                            List<GVendorSites> gVendorSitesList = gVendorSitesDAO.getVendorSitesList(gVendor.getVNumber(), gVendor.getBusinessUnit(), userInfo.getDefaultSiteCode());
                            
                            for(GVendorSites gVendorSites: gVendorSitesList){
                                if(!gVendorSites.getSiteCode().equalsIgnoreCase(buObj.getDefaultSiteCode())){ // Do not insert record with N/A Site Code 
                                    SrQicRanks newSrQicRanks = prepareSrQicRanksRecord(gVendorSites.getVNumber(), request.getSrCategory(), qicCode, request.getBusinessUnit(), 100, newWeights.get(qicCode), gVendorSites.getSiteCode(), 0L, 1L, currentDate, userInfo.getLoginId());
                                    qicRanksDao.saveSrQICRanksRecord(newSrQicRanks);
                                }
                            }
                        }
                        else {
                            String siteCode = buObj.getDefaultSiteCode();
                            SrQicRanks newSrQicRanks = prepareSrQicRanksRecord(gVendor.getVNumber(), request.getSrCategory(), qicCode, request.getBusinessUnit(), 100, newWeights.get(qicCode), siteCode, 0L, 1L, currentDate, userInfo.getLoginId());
                            qicRanksDao.saveSrQICRanksRecord(newSrQicRanks);
                        }
                        
                    }
                }
            }
        }
        
        return isSuccess;
    }
    
    public void addQicInSupplierMaster(String supplier, String siteCode, String srCategory, String businessUnit){
        
        List<SrQicWeights> newSrQicWeights = srSetupDao.getQicWeights(srCategory, businessUnit);
        Map<String, Long> newWeights = new HashMap<>();
        Date currentDate = dateUtils.getCurrentUTCDate();
        for (SrQicWeights scale : newSrQicWeights) {
            newWeights.put(scale.getQicCode(), scale.getQicWeight());
        }
        for(String qicCode : newWeights.keySet()){
            //Add new QIC in supplier master record
            GBusinessUnit buObj = businessUnitDao.getGBusinessUnit(businessUnit);
            if(buObj.getActivateSupplierBySiteCode().equals("T")){
                if(!siteCode.equalsIgnoreCase(buObj.getDefaultSiteCode())){ // Do not insert record with N/A Site Code 
                    SrQicRanks newSrQicRanks = prepareSrQicRanksRecord(supplier, srCategory, qicCode, businessUnit, 100, newWeights.get(qicCode), siteCode, 0L, 1L, currentDate, userInfo.getLoginId());
                    qicRanksDao.saveSrQICRanksRecord(newSrQicRanks);
                }
            }
            else {
                String defaultSiteCode = buObj.getDefaultSiteCode();
                SrQicRanks newSrQicRanks = prepareSrQicRanksRecord(supplier, srCategory, qicCode, businessUnit, 100, newWeights.get(qicCode), defaultSiteCode, 0L, 1L, currentDate, userInfo.getLoginId());
                qicRanksDao.saveSrQICRanksRecord(newSrQicRanks);
            }
        }
    }
    
    /**Unused since we don't have ability to delete site code from SQM. This will be needed when we have ability to delete site**/
    public void removeQicFromSupplierMaster(String supplier, String siteCode, String srCategory, String businessUnit, Map<String, Long> ranksToDelete){
        for(String qicCode : ranksToDelete.keySet()){
            //Delete QIC in supplier master record
            GBusinessUnit buObj = businessUnitDao.getGBusinessUnit(businessUnit);
            qicRanksDao.deleteQicOnSupplierUpdate(supplier, siteCode, srCategory, qicCode, businessUnit, buObj.getActivateSupplierBySiteCode().equals("T"));
        }
    }
    
    private boolean validateNewSupplierCategory(SrCategoryUpdateRequestDTO request, SrCategoryUpdateResponseDTO response){
        boolean isSrCategoryValid;
        if(request.getSrCategory() == null || request.getBusinessUnit() == null){
            isSrCategoryValid = false;
            response.setMessage("CATEGORY_NAME_CAN_NOT_BE_LEFT_BLANK");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }else{
            SrSetup srSetup = srSetupDao.getActiveCategory(request.getSrCategory(), request.getBusinessUnit());
            //Valid, if it's not exist
            isSrCategoryValid = (srSetup == null);
            if(!isSrCategoryValid){
                response.setMessage("ACTIVE_CATEGORY_EXIST");
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            }
        }
        if(isSrCategoryValid){
            isSrCategoryValid = validateSupplierCategoryUpdate(request, response);
        }
        return isSrCategoryValid;
    }
    
    private boolean validateSupplierCategoryUpdate(SrCategoryUpdateRequestDTO request, SrCategoryUpdateResponseDTO response){
        boolean isSrCategoryValid = true;
        long receivingQualityWeights = request.getRiWeightLots()+ request.getRiWeightPieces();
        long receivingDeliveryWeights = request.getRiDelivLots()+ request.getRiDelivPieces();
        long ncWeights = request.getNcWeightLots()+ request.getNcWeightPieces();
        BigDecimal qualitySettings = request.getReceivingDeliveryWeight().add(request.getPoLineDeliveryWeight());
        BigDecimal deliverySettings = request.getQualitativeAnalysisWeight().add(request.getQRiQual()).add(request.getFinalNcRatingWeight()).add(request.getQCa()).add(request.getDpmoWeight());
        BigDecimal overallSettings = request.getRRiDel().add(request.getPoLineDeliveryWeightOverall()).add(request.getQualitativeAnalysisWeightOverall()).add(request.getRRiQual()).add(request.getFinalNcRatingWeightOverall()).add(request.getRCa()).add(request.getDpmoWeightOverall());
        //long poDelWeights = request.getPoDelivLots()+ request.getPoDelivPieces();  //not needed, since there is not lot level calculations exists anymore; so weight is 100 by default now on pieces.
        long qualitativeWeightings = 0;
        if(request.getQicWeights() != null && request.getQicWeights().size() > 0){
            for(SrQicWeights qicWeights : request.getQicWeights()){
                qualitativeWeightings = qualitativeWeightings + qicWeights.getQicWeight();
            }  
        } else {
            qualitativeWeightings = 100; // If no QIC weights assigned, then validation is ok
        }
        if(receivingQualityWeights != 100 || receivingDeliveryWeights != 100 || ncWeights != 100 || qualitativeWeightings != 100 || qualitySettings.compareTo(new BigDecimal(100)) != 0 || deliverySettings.compareTo(new BigDecimal(100)) != 0 || overallSettings.compareTo(new BigDecimal(100)) != 0){
            isSrCategoryValid = false;
            response.setMessage("INVALID_CATEGORY_SETUP_WEIGHTS");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR); 
        }
        
        /**
         * Skip Lot Required Rating should be greater or equal to zero if Skip Lot is activated.
         * Skip Lot Required Rating should be less than or equal to 100 if Skip Lot is activated.
         * Skip Lot Rating Type should not be blank if Skip Lot is activated.
         * Skip Log Frequency should be greater than zero if Skip Lot is activated.
         
        
        if(response.getMessage() == null && request.getUseInSkipLot().equals("T") && (request.getSkipLotRequiredRating() == null || request.getSkipLotRequiredRating() < 0 || request.getSkipLotRequiredRating() > 100 || request.getSkipLotUseRating() == null || request.getSkipFrequency() == 0 || request.getSkipFrequency() < 0)){
            //Do not prevent supplier category updateRelation if skip lot parameters are incomplete
            response.setMessage("INVALID_SKIP_LOT_PARAMS");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO); 
        }
        */
        return isSrCategoryValid;
    }
    
    /** 
    * We do not use this fields, but those fields are not null able in database, we need to fill them.
    **/
    private void fillNotNullableFields(SrSetup srSetup){
        srSetup.setUseNcCcaCode("F");
        srSetup.setCaAllowNegative("T");
        srSetup.setQualUsesDateRec("F");
        srSetup.setCaStatusRate("CLS");
        srSetup.setUseWorkDays("T");
        srSetup.setUseCaCcaCode("T");
        srSetup.setRecalcCaDateReq("T");
        srSetup.setNcAllowNegative("T");
        srSetup.setAlwNcpcsGtNcqty("T");
        srSetup.setValueForDormant(-1);
        srSetup.setCarryoverForNoActiv("T");
        srSetup.setCarryoverForNoRecpt("T"); 
    }
    
    public SrCategoryUpdateResponseDTO deleteSrCategory(SrCategoryUpdateRequestDTO request) throws SQLException{
        SrCategoryUpdateResponseDTO response = new SrCategoryUpdateResponseDTO();
        boolean isSuccess = false;   

        if (request.isIsCategoryDeleting()) {
            if(!gVendorDao.isSupplierCategoryUsed(request.getSrCategory(), request.getBusinessUnit())){
                SrSetup srCategory = srSetupDao.getActiveCategory(request.getSrCategory(), request.getBusinessUnit());
                if (srCategory != null) {
                    srCategory.setRStatus("I");
                    srCategory.setSrCategoryRev(srCategory.getSrCategoryRev()+1); 
                    srCategory.setRevisedBy(request.getLoginId());
                    srCategory.setRevisionDate(dateUtils.getCurrentUTCDate());
                    isSuccess = srSetupDao.deleteSrCategory(srCategory);
                    if (isSuccess) {
                        DmWhereUsedDTO dmWhereUsedDTO = new DmWhereUsedDTO(srCategory.getAttachmentGrp(), "SR",
                                srCategory.getBusinessUnit(), null, true);
                        dmDocumentService.deleteOrReactivateDmWhereUsedList(List.of(dmWhereUsedDTO));
                    }
                }
            }else{
                isSuccess = false;
                response.setMessage("CAN_NOT_DELETE_SR_CATEGORY");
            }
        }
        response.setIsSuccess(isSuccess);
        return response;
    }
    
    public MemoResponseDTO getMemoText(long commentMtsn, String businessUnit) {
        MemoRequestDTO memoRequestDTO =  new MemoRequestDTO();
        memoRequestDTO.setBusinessUnit(businessUnit);
        memoRequestDTO.setMtsn(commentMtsn);
        memoRequestDTO.setrStatus("A");
        memoRequestDTO.setModuleType("SR");
        MemoResponseDTO memoResponse = new MemoResponseDTO();
        if (!Objects.isNull(memoRequestDTO.getMtsn()) && memoRequestDTO.getMtsn() != 0) {
            memoResponse = memoService.getMemoText(memoRequestDTO, memoRequestDTO.getBusinessUnit(), false); 
            memoResponse.setText(memoResponse.getText());
        }
        return memoResponse;
    }

    public SrQicRanks prepareSrQicRanksRecord(String supplierNumber, String srCategory, String qicCode, String businessUnit, long rank,
                                              long qicWeight, String siteCode, long attachmentGrp, long revision, Date currentDate, String revisedBy) {
        SrQicRanks srQicRanks = new SrQicRanks();
        srQicRanks.setSupplierNumber(supplierNumber);
        srQicRanks.setBusinessUnit(businessUnit);
        srQicRanks.setSrCategory(srCategory);
        srQicRanks.setQicCode(qicCode);
        srQicRanks.setRank(rank);
        srQicRanks.setQicWeight(qicWeight);
        srQicRanks.setSiteCode(siteCode);
        srQicRanks.setAttachmentGrp(attachmentGrp);
        srQicRanks.setRevision(revision);
        srQicRanks.setDateRevised(currentDate);
        srQicRanks.setRevisedBy(revisedBy);
        return srQicRanks;
    }
}