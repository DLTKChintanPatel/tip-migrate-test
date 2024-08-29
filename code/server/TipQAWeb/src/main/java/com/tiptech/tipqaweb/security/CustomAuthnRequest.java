package com.tiptech.tipqaweb.security;

import org.springframework.security.saml2.provider.service.web.authentication.OpenSaml4AuthenticationRequestResolver;

import java.util.function.Consumer;

public class CustomAuthnRequest implements Consumer<OpenSaml4AuthenticationRequestResolver.AuthnRequestContext> {
    @Override
    public void accept(OpenSaml4AuthenticationRequestResolver.AuthnRequestContext authnRequestContext) {
        authnRequestContext.getAuthnRequest().setForceAuthn(true);
    }

}
