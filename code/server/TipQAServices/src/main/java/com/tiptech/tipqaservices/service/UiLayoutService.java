// LINT_TAG F5DCE6176FEE2F9724FA8A6013B9212D6F2CE79F6253077FC4BA111DF9681326
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.google.gson.JsonArray;
import com.google.gson.JsonElement;
import com.google.gson.JsonObject;
import com.google.gson.JsonParser;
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
import java.sql.SQLException;
import java.util.Map;
import java.util.Set;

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

    public void replaceOldIdtoNewIdOfCustomElements(GUiLayout gUiLayout, Map<Long, Long> oldIdToNewId) throws SQLException {
        Clob layoutClobObject = gUiLayout.getLayout();
        String layoutString = layoutClobObject.getSubString(1, (int) layoutClobObject.length());
        JsonObject layoutJsonObject = new JsonParser().parse(layoutString).getAsJsonObject();

        if (layoutJsonObject != null) {
            Set<Map.Entry<String, JsonElement>> entries = layoutJsonObject.entrySet();
            for (Map.Entry<String, JsonElement> entry : entries) {
                JsonArray elements = entry.getValue().getAsJsonArray();
                for (JsonElement element : elements) {
                    JsonObject elementJsonObject = element.getAsJsonObject();
                    if (elementJsonObject != null) {
                        JsonElement isCustomElement = elementJsonObject.get("isCustomElement");
                        if (isCustomElement == null) {
                            continue;
                        }
                        boolean value = elementJsonObject.get("isCustomElement").getAsBoolean();
                        if (value) {
                            String oldID = elementJsonObject.get("id").toString();
                            Long newID = oldIdToNewId.get(Long.parseLong(oldID));
                            elementJsonObject.addProperty("id", newID);
                            elementJsonObject.addProperty("bindValue2", newID + "ev2");
                            elementJsonObject.addProperty("bindValue3", newID + "ev3");
                        }
                    }
                }
            }
            Session session = sessionFactory.getCurrentSession();
            Clob modifiedLayout = org.hibernate.Hibernate.getLobCreator(session).createClob(layoutJsonObject.toString());
            gUiLayout.setLayout(modifiedLayout);
        }
    }
}
