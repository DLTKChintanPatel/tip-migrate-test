package com.tiptech.tipqaweb.security;

import com.tiptech.tipqadatamodel.util.PropertyUtil;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.springframework.core.convert.converter.Converter;
import org.springframework.security.saml2.core.Saml2ResponseValidatorResult;
import org.springframework.security.saml2.provider.service.authentication.OpenSaml4AuthenticationProvider;

import java.time.Duration;
import java.util.Map;
import java.util.function.Consumer;

import static org.opensaml.saml.saml2.assertion.SAML2AssertionValidationParameters.CLOCK_SKEW;
import static org.opensaml.saml.saml2.assertion.SAML2AssertionValidationParameters.STMT_AUTHN_MAX_TIME;

public class CustomAssertionValidator implements Converter<OpenSaml4AuthenticationProvider.AssertionToken, Saml2ResponseValidatorResult>  {

    private String responseSkewTime = PropertyUtil.getSystemPropertiesValue("saml.response.skew");
    private String authnMaxTime = PropertyUtil.getSystemPropertiesValue("saml.authentication.max.time");

    @Override
    public Saml2ResponseValidatorResult convert(OpenSaml4AuthenticationProvider.AssertionToken source) {

        Consumer<Map<String, Object>> validationContextParameters = params -> {
            if(!StringHelper.isNullorEmpty(responseSkewTime)) {
                params.put(CLOCK_SKEW, Duration.ofMinutes(Long.parseLong(responseSkewTime.trim()))); // response skew time
            }
            if(!StringHelper.isNullorEmpty(authnMaxTime)) {
                params.put(STMT_AUTHN_MAX_TIME, Duration.ofMinutes(Long.parseLong(authnMaxTime.trim()))); // max authentication age
            }
        };

        Converter<OpenSaml4AuthenticationProvider.AssertionToken, Saml2ResponseValidatorResult> delegate = OpenSaml4AuthenticationProvider.
                                                                                                           createDefaultAssertionValidatorWithParameters(validationContextParameters);
        return delegate.convert(source);
    };
}
