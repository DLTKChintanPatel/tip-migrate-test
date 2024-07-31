package com.tiptech.tipqaweb.security;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.tiptech.tipqadatamodel.util.JsonHelper;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.RelayStateDTO;
import org.springframework.core.convert.converter.Converter;
import org.springframework.security.authentication.AbstractAuthenticationToken;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.saml2.provider.service.authentication.OpenSaml4AuthenticationProvider;
import org.springframework.security.saml2.provider.service.authentication.Saml2AuthenticatedPrincipal;
import org.springframework.security.saml2.provider.service.authentication.Saml2Authentication;

import java.util.Collections;
import java.util.function.Consumer;

import static java.util.Objects.isNull;

public class CustomResponseAuthenticationConverter implements Converter<OpenSaml4AuthenticationProvider.ResponseToken, Saml2Authentication> {
    @Override
    public Saml2Authentication convert(OpenSaml4AuthenticationProvider.ResponseToken source) {


        Converter<OpenSaml4AuthenticationProvider.ResponseToken, Saml2Authentication> delegate =
                OpenSaml4AuthenticationProvider.createDefaultResponseAuthenticationConverter();

        Saml2Authentication saml2Authentication = delegate.convert(source);

        if(!isNull(source.getToken().getAuthenticationRequest())) {
            String relayState = source.getToken().getAuthenticationRequest().getRelayState();
            if(!StringHelper.isNullorEmpty(relayState)) {
                Saml2AuthenticatedPrincipal saml2AuthenticatedPrincipal = (Saml2AuthenticatedPrincipal) saml2Authentication.getPrincipal();
                saml2AuthenticatedPrincipal.getAttributes().put("relayState", Collections.singletonList(relayState));
            }
        }

       return saml2Authentication;
    }


}
