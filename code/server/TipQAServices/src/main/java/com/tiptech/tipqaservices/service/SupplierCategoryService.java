/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.SrSetupDAO;
import com.tiptech.tipqadatamodel.domain.SrDelScale;
import com.tiptech.tipqadatamodel.domain.SrNcScale;
import com.tiptech.tipqadatamodel.domain.SrPoScale;
import com.tiptech.tipqadatamodel.domain.SrQicWeights;
import com.tiptech.tipqadatamodel.domain.SrSetup;
import com.tiptech.tipqadatamodel.domain.SrSetupHist;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqaservices.dto.DuplicateSrCategoryResponseDTO;
import com.tiptech.tipqaservices.dto.SrCategoryDTO;
import com.tiptech.tipqaservices.dto.SrCategoryListRequestDTO;
import com.tiptech.tipqaservices.dto.SrCategoryListResponseDTO;
import com.tiptech.tipqaservices.dto.SrCategoryRequestDTO;
import com.tiptech.tipqaservices.dto.SrCategoryResponseDTO;
import com.tiptech.tipqaservices.dto.SrCategoryUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.SrCategoryUpdateResponseDTO;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.List;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service(value = "SupplierCategoryService")
public class SupplierCategoryService {
    
    @Autowired
    SrSetupDAO srSetupDao;
    
    @Autowired
    DateUtils dateUtils;
    
    public SrCategoryListResponseDTO getSupplierCategories(SrCategoryListRequestDTO request){
        SrCategoryListResponseDTO response = new SrCategoryListResponseDTO();
        List<SrCategoryDTO> srCategoryList = new ArrayList<>();
        List<SrSetup> srSetupList = srSetupDao.getActiveCategories(request.getBusinessUnit());
        for(SrSetup srSetup : srSetupList){
            SrCategoryDTO srCategory = new SrCategoryDTO();
            BeanUtils.copyProperties(srSetup, srCategory, PropertyHelper.getNullPropertyNames(srSetup));
            srCategoryList.add(srCategory);
        }
        response.setSrCategoryList(srCategoryList);
        return response;
    }
    
   /** 
    Get active category
    Get receiving delivery scale
    Get PO delivery scale
    Get NC scale
    Get category hist records
    Bundle everything into one DTO and return
    **/
    public SrCategoryResponseDTO getSupplierCategory(SrCategoryRequestDTO request){
        SrCategoryResponseDTO response = new SrCategoryResponseDTO();

        SrSetup srSetup = srSetupDao.getActiveCategory(request.getSupplierCategory(), request.getBusinessUnit());
        List<SrDelScale> receivingDelScale = srSetupDao.getRecDeliveryScale(request.getSupplierCategory(), request.getBusinessUnit());
        List<SrNcScale> ncScale = srSetupDao.getNcScale(request.getSupplierCategory(), request.getBusinessUnit());
        List<SrPoScale> poScale = srSetupDao.getPoScale(request.getSupplierCategory(), request.getBusinessUnit());
        List<SrQicWeights> qciWeights = srSetupDao.getQicWeights(request.getSupplierCategory(), request.getBusinessUnit());
        List<SrSetupHist> srCategoryHist = srSetupDao.getCategoryHistory(request.getSupplierCategory(), request.getBusinessUnit());
        response.setSupplierCategory(srSetup);
        response.setDeliveryScale(receivingDelScale);
        response.setNcScale(ncScale);
        response.setSrPoScale(poScale);
        response.setSrQicWeights(qciWeights);
        response.setSupplierCategoryHist(srCategoryHist);
        return response;
    }
    
    public DuplicateSrCategoryResponseDTO isCategoryAlreadyExist(SrCategoryRequestDTO request){
        DuplicateSrCategoryResponseDTO response = new DuplicateSrCategoryResponseDTO();

        SrSetup srSetup = srSetupDao.getActiveCategory(request.getSupplierCategory(), request.getBusinessUnit());
        
        if(srSetup == null){
            //If active category doesn't exist, check in hist table ang get most recent rev of category.
            SrSetupHist srCategory = srSetupDao.getMostRecentInactiveCategory(request.getSupplierCategory(), request.getBusinessUnit());
            if(srCategory != null){
                response.setIsInActiveCategoryExist(true); 
                response.setMessage("INACTIVE_CATEGORY_EXIST");
                response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
                List<SrDelScale> receivingDelScale = srSetupDao.getRecDeliveryScale(request.getSupplierCategory(), request.getBusinessUnit());
                List<SrNcScale> ncScale = srSetupDao.getNcScale(request.getSupplierCategory(), request.getBusinessUnit());
                response.setSrCategory(srCategory);
                response.setSrReceivingDelScale(receivingDelScale);
                response.setNcScale(ncScale);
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
        if(request.isIsCategoryUpdating()){
            srCategory = srSetupDao.getActiveCategory(request.getSrCategory(), request.getBusinessUnit());
            if(srCategory != null){
                BeanUtils.copyProperties(request, srCategory, PropertyHelper.getNullPropertyNames(request));
            }
        }else if(request.isIsCategoryCreating()){
            srCategory = new SrSetup();
            //validate
            BeanUtils.copyProperties(request, srCategory, PropertyHelper.getNullPropertyNames(request));
            
        }
        if((request.isIsCategoryUpdating() || request.isIsCategoryCreating()) && srCategory != null){
            srCategory.setRStatus("A");
            srCategory.setSrCategoryRev(request.getSrCategoryRev()+1); 
            srCategory.setRevisedBy(request.getLoginId());
            srCategory.setRevisionDate(dateUtils.getCurrentDBDate());
            isSuccess = srSetupDao.createOrUpdateSrCategory(srCategory);
        }
        response.setIsSuccess(isSuccess);
        return response;
    }
    
    private boolean validateNewSupplierCategory(SrCategoryUpdateRequestDTO request){
        boolean isSrCategoryValid;
        if(request.getSrCategory() != null || request.getBusinessUnit() != null){
            isSrCategoryValid = false;
        }else{
            SrSetup srSetup = srSetupDao.getActiveCategory(request.getSrCategory(), request.getBusinessUnit());
            //Valid, if it's not exist
            isSrCategoryValid = (srSetup == null)? true : false;
        }
        return isSrCategoryValid;
    }
    
    //ToDo implement
    private boolean validateSupplierCategoryUpdate(SrCategoryUpdateRequestDTO request){
        return false;
    }
}