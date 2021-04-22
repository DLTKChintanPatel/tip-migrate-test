// LINT_TAG A59CBFBF987249D830ECBC38040FD4E145CE53D9D9597B36AB1A9947A186089E
package com.tiptech.tipqaweb.config;

import com.tiptech.tipqadatamodel.util.StringHelper;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.opensaml.saml2.metadata.provider.MetadataProviderException;
import org.springframework.security.core.AuthenticationException;
import org.springframework.security.saml.SAMLEntryPoint;
import org.springframework.security.saml.context.SAMLMessageContext;
import org.springframework.security.saml.websso.WebSSOProfileOptions;

import javax.servlet.ServletException;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.io.IOException;

public class CustomSamlEntryPoint extends SAMLEntryPoint {

    private final static Logger logger = LogManager.getLogger(CustomSamlEntryPoint.class);

    private String moduleId;

    public void commence(HttpServletRequest request, HttpServletResponse response, AuthenticationException authenticationException) throws IOException, ServletException {
        //read your request parameter
        logger.info("inside commence");
        if(!StringHelper.isNullorEmpty(request.getParameter("relayState"))) {
            setRelayState(request.getParameter("relayState"));
        } else {
            setRelayState(request.getParameter("moduleId"));
        }
        super.commence(request, response, authenticationException);
    }

    public WebSSOProfileOptions getProfileOptions(SAMLMessageContext samlMessageContext, AuthenticationException authenticationException) throws MetadataProviderException {
        //set the relayState to your SAML message context
        logger.info("inside entrypoint");
        samlMessageContext.setRelayState(getRelayState());
        return super.getProfileOptions(samlMessageContext, authenticationException);
    }

    private void setRelayState(String relayState) {
        this.moduleId = relayState;
    }

    private String getRelayState() {
        return moduleId;
    }
}
