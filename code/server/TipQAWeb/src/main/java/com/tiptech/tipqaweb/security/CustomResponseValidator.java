package com.tiptech.tipqaweb.security;

import com.tiptech.tipqadatamodel.util.StringHelper;
import jakarta.servlet.http.HttpServletRequest;
import org.opensaml.saml.saml2.core.Response;
import org.opensaml.saml.saml2.core.StatusCode;
import org.springframework.core.convert.converter.Converter;
import org.springframework.security.saml2.core.Saml2Error;
import org.springframework.security.saml2.core.Saml2ResponseValidatorResult;
import org.springframework.security.saml2.provider.service.authentication.OpenSaml4AuthenticationProvider;
import org.springframework.security.saml2.provider.service.authentication.Saml2AuthenticationToken;
import org.springframework.util.StringUtils;

import java.util.Iterator;
import java.util.List;


public class CustomResponseValidator implements Converter<OpenSaml4AuthenticationProvider.ResponseToken, Saml2ResponseValidatorResult> {

    @Override
    public Saml2ResponseValidatorResult convert(OpenSaml4AuthenticationProvider.ResponseToken responseToken) {

            Response response = responseToken.getResponse();
            Saml2AuthenticationToken token = responseToken.getToken();
            Saml2ResponseValidatorResult result = Saml2ResponseValidatorResult.success();
//            List<String> statusCodes = OpenSaml4AuthenticationProvider.getStatusCodes(response);
            String issuer;
            String message;
//            if (!OpenSaml4AuthenticationProvider.isSuccess(statusCodes)) {
//                for(Iterator var5 = statusCodes.iterator(); var5.hasNext(); result = result.concat(new Saml2Error("invalid_response", message))) {
//                    issuer = (String)var5.next();
//                    message = String.format("Invalid status [%s] for SAML response [%s]", issuer, response.getID());
//                }
//            }

//            String inResponseTo = response.getInResponseTo();
//            result = result.concat(validateInResponseTo(token.getAuthenticationRequest(), inResponseTo));
            issuer = response.getIssuer().getValue();
            message = response.getDestination();
            String location = token.getRelyingPartyRegistration().getAssertionConsumerServiceLocation();
            String assertingPartyEntityId;
            if (StringUtils.hasText(message) && !message.equals(location)) {
                assertingPartyEntityId = "Invalid destination [" + message + "] for SAML response [" + response.getID() + "]";
                result = result.concat(new Saml2Error("invalid_destination", assertingPartyEntityId));
            }

            assertingPartyEntityId = token.getRelyingPartyRegistration().getAssertingPartyDetails().getEntityId();
            if (!StringUtils.hasText(issuer) || !issuer.equals(assertingPartyEntityId)) {
                String messagex = String.format("Invalid issuer [%s] for SAML response [%s]", issuer, response.getID());
                result = result.concat(new Saml2Error("invalid_issuer", messagex));
            }

            if (response.getAssertions().isEmpty()) {
                result = result.concat(new Saml2Error("malformed_response_data", "No assertions found in response."));
            }

            return result;
    }




}
