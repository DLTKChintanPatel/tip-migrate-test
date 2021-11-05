// LINT_TAG FE22743C0998F1236E3C934B32022C18209DB089F3905383391AB61EF264B98A
package com.tiptech.tipqaservices.service.utils;

import com.google.gson.Gson;
import com.tiptech.tipqaservices.interfaces.DeltekRestInterface;
import com.tiptech.tipqaservices.service.impl.AzureDeltekRestServiceImpl;
import com.tiptech.tipqaservices.service.impl.BasicAuthDeltekRestServiceImpl;
import com.tiptech.tipqaservices.service.impl.OktaDeltekRestServiceImpl;

import java.util.Properties;

public class DeltekRestServiceFactory {

    public DeltekRestInterface getDeltekRestService (String erpProperties) throws Exception {

        Gson g = new Gson();
        AuthAndSamlType authAndSamlType = g.fromJson(erpProperties, AuthAndSamlType.class);
        DeltekRestInterface deltekRest = null;

        if("basicAuth".equals(authAndSamlType.authorizationType)) {
            deltekRest = new BasicAuthDeltekRestServiceImpl();
        } else {
            //bearerSamlToken
            switch (authAndSamlType.getSamlProvider()) {
                case "okta":
                    deltekRest = new OktaDeltekRestServiceImpl();
                    break;
                case "azure":
                    deltekRest = new AzureDeltekRestServiceImpl();
                    break;
                case "other":
                    final Properties systemProperties = System.getProperties();
                    final String samlImplClass = systemProperties.getProperty("costpoint.saml.impl");
                    Class c = Class.forName(samlImplClass);
                    Object obj = c.getDeclaredConstructor().newInstance();
                    deltekRest = (DeltekRestInterface) obj;
                    break;
                default:
                    throw new Exception("Unsupported SAML provider exception");
            }
        }
        return deltekRest;
    }

    private class AuthAndSamlType {

        private String authorizationType;
        private String samlProvider;

        public String getAuthorizationType() {
            return authorizationType;
        }

        public void setAuthorizationType(String authorizationType) {
            this.authorizationType = authorizationType;
        }

        public String getSamlProvider() {
            return samlProvider;
        }

        public void setSamlProvider(String samlProvider) {
            this.samlProvider = samlProvider;
        }
    }
}
