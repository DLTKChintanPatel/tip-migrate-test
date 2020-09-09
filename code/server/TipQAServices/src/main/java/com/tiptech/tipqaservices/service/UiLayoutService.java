// LINT_TAG 5BBAD4451092EB74E2AE5759FFE86781DBEEAC5C9819CAA8969F2B5E45366B91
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
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.sql.Clob;

/**
 *
 * @author Dhaivat
 */
@Service(value = "UiLayoutService")
@Scope("singleton")
public class UiLayoutService {

    @Autowired
    private SessionFactory sessionFactory;
    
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

     @Transactional
     public LayoutObjectDTO loadLayoutObject(String screenName, String typeCode, long typeRev, String businessUnit) {
         Session session = sessionFactory.getCurrentSession();
         return loadLayoutObject(session, screenName, typeCode, typeRev, businessUnit);
     }

     public LayoutObjectDTO loadLayoutObject(Session session, String screenName, String typeCode, long typeRev, String businessUnit) {
         LayoutObjectDTO layoutObject = null;
         try {
             GUiLayout temp = uiLayoutDAO.loadUILayout(session, null, screenName, typeCode, typeRev, businessUnit);// change Object to hibernate name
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
     
     public SaveLayoutResponseDTO saveUILayout(SaveLayoutRequestDTO request) {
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
