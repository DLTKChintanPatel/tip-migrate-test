// LINT_TAG 93CFA541CF1495FCC04BE7F0729142DF01D5620ABD4E7A869925B66F116D09B8
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.google.gson.JsonArray;
import com.google.gson.JsonElement;
import com.google.gson.JsonObject;
import com.google.gson.JsonParser;
import com.tiptech.tipqadatamodel.dao.UiLayoutDAO;
import com.tiptech.tipqadatamodel.domain.GUiLayout;
import com.tiptech.tipqadatamodel.dto.LayoutObjectDTO;
import com.tiptech.tipqadatamodel.util.JsonHelper;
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
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.Set;

import static java.util.Objects.isNull;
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

    public String replaceOldIdtoNewIdOfCustomElements(String layoutString, Map<Long, Long> oldIdToNewId) {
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
                            if (newID == null) {
                                newID = 0L;
                            }
                            elementJsonObject.addProperty("id", newID);
                            elementJsonObject.addProperty("bindValue2", newID + "ev2");
                            elementJsonObject.addProperty("bindValue3", newID + "ev3");
                        }
                    }
                }
            }
            return layoutJsonObject.toString();
        } else {
            return layoutString;
        }
    }

    public List<String> getAdminDrawerViewElementsId(String typeCode, Long typeRev, String businessUnit, List<String> screenNames, String drawerName) throws Exception {
        List<String> hiddenElementList = new ArrayList<>();
        List<GUiLayout> gUiLayouts = uiLayoutDAO.getUILayoutList(typeCode, typeRev, screenNames, businessUnit);
        if (gUiLayouts != null) {
            for (GUiLayout uiLayout : gUiLayouts) {
                if (!isNull(uiLayout.getLayout())) {
                    Clob clobObject = uiLayout.getLayout();
                    String layoutString = clobObject.getSubString(1, (int) clobObject.length());
                    JsonNode layoutJson = JsonHelper.stringToJSON(layoutString);
                    JsonNode uiElementList = !isNull(layoutJson) ? layoutJson.get(drawerName) : null;
                    if (!isNull(uiElementList)) {
                        for (int i = 0; i < uiElementList.size(); i++) {
                            if(!isNull(uiElementList.get(i).get("id"))) {
                                String uiElementId = uiElementList.get(i).get("id").asText();
                                hiddenElementList.add(uiElementId);
                            }
                        }
                    }
                }
            }
        }
        return hiddenElementList;
    }

    public String getUILayoutString(String loginId, String screenName, String typeCode, long typeRev, String businessUnit) {
         try {
             GUiLayout temp = uiLayoutDAO.loadUILayout(loginId, screenName, typeCode, typeRev, businessUnit);
             String layoutString = null;
             if(temp != null ){
                 Clob layoutClobObject = temp.getLayout();
                 layoutString = layoutClobObject.getSubString(1, (int) layoutClobObject.length());
             }
             return layoutString;
         } catch (Exception e) {
             return null;
         }
    }
}
