package com.tiptech.tipqaweb.security;

import com.tiptech.tipqadatamodel.util.PropertyUtil;
import org.springframework.security.saml2.provider.service.web.authentication.OpenSaml4AuthenticationRequestResolver;

import java.util.function.Consumer;

public class CustomAuthnRequest implements Consumer<OpenSaml4AuthenticationRequestResolver.AuthnRequestContext> {

    private  String forceAuthentication = PropertyUtil.getSystemPropertiesValue("saml.force.authentication");
    @Override
    public void accept(OpenSaml4AuthenticationRequestResolver.AuthnRequestContext authnRequestContext) {
        authnRequestContext.getAuthnRequest().setForceAuthn(Boolean.valueOf(forceAuthentication));
    }

}
