// LINT_TAG D1D91882D291E1347B2EBBE9A1C87CF5AA77FBA5331E134273C6D003D67FC25F
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.tiptech.tipqadatamodel.domain.DeltekToQAOptions;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.InterfaceProfileToBuDTO;
import com.tiptech.tipqadatamodel.util.HostConnectionUtils;
import com.tiptech.tipqadatamodel.util.JsonHelper;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.SessionFactory;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

/**
 *
 * @author mob
 */
@Service(value = "InterfaceDeltekService")
@Scope("singleton")
public class InterfaceDeltekService extends InterfaceERPService {

    final static Logger logger = LogManager.getLogger(InterfaceDeltekService.class);


    public DeltekInterfaceRestService getDeltekRestService(AgentInfoDTO agentInfo) throws Exception{
        DeltekInterfaceRestService restService = new DeltekInterfaceRestService();
        InterfaceProfileToBuDTO interfaceProfile = HostConnectionUtils.getHostInterfaceProfile(agentInfo);
        DeltekToQAOptions agentOptions = agentInfo.getInterfaceOptions().deltekToQAOptions;;
        String url = interfaceProfile.getDbConnUrl();// + "&company=" + agentOptions.companyID;
        JsonNode properties = JsonHelper.stringToJSON(interfaceProfile.getErpPropertiesString());
        String authorizationType = null;
        String samlTokenRequestUrl = null;
        String redirectUrls = null;
        String sessionTokenRequestUrl = null;
        if(!properties.isNull()) {
            sessionTokenRequestUrl = properties.has("sessionTokenRequestUrl") ? properties.get("sessionTokenRequestUrl").asText() : null;
            authorizationType = properties.has("authorizationType") ? properties.get("authorizationType").asText() : null;
            samlTokenRequestUrl = properties.has("samlTokenRequestUrl") ? properties.get("samlTokenRequestUrl").asText() : null;
            redirectUrls = properties.has("redirectUrl") ? properties.get("redirectUrl").asText()  : null;
        }
        restService.addAuthentication(authorizationType, sessionTokenRequestUrl, interfaceProfile.getSchemaName(), interfaceProfile.getSchemaPassword(),
                samlTokenRequestUrl, redirectUrls);
        restService.setHttpServer(url);
        return restService;
    }

    protected String getFullyQualifiedViewName(String viewName, String schemaUserName) {
        String result = viewName;

        if(schemaUserName != null && schemaUserName.trim().length() > 0) {
            result = schemaUserName.trim() + "." + viewName.trim();
        }
        logger.trace("Deltek view fully qualified name is : "+ result);
        return result;
    }

    protected String getSchemaName (SessionFactory sessionFactory) {
        String schemaName = "";
        if(sessionFactory != null && sessionFactory.getProperties().containsKey("hibernate.connection.schemausername")) {
            schemaName = (String) sessionFactory.getProperties().get("hibernate.connection.schemausername");
        }
        return schemaName;
    }
}
