// LINT_TAG A8B08137E8755F9497B7F76ABD6ED60777379788DA1FA106384463C98D90032B
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.UiLayoutDAO;
import com.tiptech.tipqadatamodel.domain.GUiLayout;
import com.tiptech.tipqadatamodel.dto.LayoutObjectDTO;
import com.tiptech.tipqaservices.dto.LoadLayoutRequestDTO;
import com.tiptech.tipqaservices.dto.LoadLayoutResponseDTO;
import com.tiptech.tipqaservices.dto.SaveLayoutRequestDTO;
import com.tiptech.tipqaservices.dto.SaveLayoutResponseDTO;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

import java.sql.Clob;

/**
 *
 * @author Dhaivat
 */
@Service(value = "UiLayoutService")
@Scope("singleton")
public class UiLayoutService {
    
    @Autowired
    private UiLayoutDAO uiLayoutDAO;
        
     public LoadLayoutResponseDTO loadUILayout(LoadLayoutRequestDTO request) throws Exception{
        String loginId = request.getLoginId();
        String screenName =  request.getScreenName();
        String typeCode =  request.getTypeCode();
        long typeRev = request.getTypeRev();
        String businessUnit =  request.getBusinessUnit();
        
        LoadLayoutResponseDTO response = new LoadLayoutResponseDTO();
        GUiLayout temp = uiLayoutDAO.loadUILayout(loginId, screenName, typeCode, typeRev, businessUnit);// change Object to hibernate name
        if(temp !=null){
            Clob layoutClobObject = temp.getLayout(); // Get the data from the temp
            String layoutString = layoutClobObject.getSubString(1, (int) layoutClobObject.length());
            response.setLayoutObject(layoutString);
        }
        return response;
     
     }

     public LayoutObjectDTO loadLayoutObject(String screenName,  String typeCode, long typeRev, String businessUnit) {
         LayoutObjectDTO layoutObject = null;
         try {
             GUiLayout temp = uiLayoutDAO.loadUILayout(null, screenName, typeCode, typeRev, businessUnit);// change Object to hibernate name
             if (temp != null) {
                 Clob layoutClobObject = temp.getLayout(); // Get the data from the temp
                 String layoutString = layoutClobObject.getSubString(1, (int) layoutClobObject.length());
                 layoutObject = new LayoutObjectDTO();
                 layoutObject.setBusinessUnit(businessUnit);
                 layoutObject.setScreenName(screenName);
                 layoutObject.setTypeCode(typeCode);
                 layoutObject.setTypeRev(typeRev);
                 layoutObject.buildViews(layoutString);
             }
         } catch (Throwable throwables) {
             throwables.printStackTrace();
         }
         return layoutObject;
     }
     
     public SaveLayoutResponseDTO saveUILayout(SaveLayoutRequestDTO request) throws Exception{
        Boolean isUpdateSuccess = false;
        SaveLayoutResponseDTO  response = new  SaveLayoutResponseDTO();
        String loginId = request.getLoginId();
        String screenName =  request.getScreenName();
        String typeCode = request.getTypeCode();
        String businessUnit =  request.getBusinessUnit();
        long typeRev =  request.getTypeRev();
        String layoutObject =  request.getLayoutObject();
        isUpdateSuccess = uiLayoutDAO.saveOrUpdateUILayout(loginId, screenName, typeCode, typeRev, businessUnit, layoutObject);
        if(!isUpdateSuccess){
            response.setMessage("Transaction failed to updated the UI Layout Object");
        }
        response.setIsSuccess(isUpdateSuccess);
        return response;
    }     
     
}
