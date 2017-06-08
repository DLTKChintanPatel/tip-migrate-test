/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.SrSetupDAO;
import com.tiptech.tipqadatamodel.domain.SrSetup;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqaservices.dto.SrCategoryDTO;
import com.tiptech.tipqaservices.dto.SrCategoryListRequestDTO;
import com.tiptech.tipqaservices.dto.SrCategoryListResponseDTO;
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
}