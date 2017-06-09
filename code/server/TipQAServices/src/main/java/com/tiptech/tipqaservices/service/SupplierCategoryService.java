/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.SrSetupDAO;
import com.tiptech.tipqadatamodel.domain.SrDelScale;
import com.tiptech.tipqadatamodel.domain.SrNcScale;
import com.tiptech.tipqadatamodel.domain.SrSetup;
import com.tiptech.tipqadatamodel.domain.SrSetupHist;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqaservices.dto.DuplicateSrCategoryResponseDTO;
import com.tiptech.tipqaservices.dto.SrCategoryDTO;
import com.tiptech.tipqaservices.dto.SrCategoryListRequestDTO;
import com.tiptech.tipqaservices.dto.SrCategoryListResponseDTO;
import com.tiptech.tipqaservices.dto.SrCategoryRequestDTO;
import com.tiptech.tipqaservices.dto.SrCategoryResponseDTO;
import java.util.ArrayList;
import java.util.List;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service(value = "SupplierCategoryService")
public class SupplierCategoryService {
    
    @Autowired
    SrSetupDAO srSetupDao;
    
    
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
        List<SrSetupHist> srCategoryHist = srSetupDao.getCategoryHistory(request.getSupplierCategory(), request.getBusinessUnit());
        //Todo: Get qci weights and po delivery scale and set them into response
        response.setSupplierCategory(srSetup);
        response.setDeliveryScale(receivingDelScale);
        response.setNcScale(ncScale);
        response.setSupplierCategoryHist(srCategoryHist);
        return response;
    }
    
    public DuplicateSrCategoryResponseDTO isCategoryAlreadyExist(SrCategoryRequestDTO request){
        DuplicateSrCategoryResponseDTO response = new DuplicateSrCategoryResponseDTO();

        SrSetup srSetup = srSetupDao.getActiveCategory(request.getSupplierCategory(), request.getBusinessUnit());
        
        if(srSetup == null){
            response.setIsActiveCategoryExist(false);
            List<SrSetupHist> srCategoryHist = srSetupDao.getCategoryHistory(request.getSupplierCategory(), request.getBusinessUnit());
            if(!srCategoryHist.isEmpty()){
                response.setMessage("Inactive Supplier Category is already exist in history record.");
                response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
                SrSetupHist srcategory = srSetupDao.getMostRecentInactivCategory(request.getSupplierCategory(), request.getBusinessUnit());
                List<SrDelScale> receivingDelScale = srSetupDao.getRecDeliveryScale(request.getSupplierCategory(), request.getBusinessUnit());
                List<SrNcScale> ncScale = srSetupDao.getNcScale(request.getSupplierCategory(), request.getBusinessUnit());
                response.setSrCategory(srcategory);
                response.setSrReceivingDelScale(receivingDelScale);
                response.setNcScale(ncScale);
                response.setIsInActiveCategoryExist(true); 
            }
        }else{
            response.setMessage("Active Supplier Category is already exist.");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR); 
        }
        return response;
    }
}