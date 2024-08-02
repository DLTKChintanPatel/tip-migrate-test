package com.tiptech.tipqaweb.config;

import com.tiptech.tipqadatamodel.util.PropertyUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.core.io.ClassPathResource;
import org.springframework.core.io.DefaultResourceLoader;
import org.springframework.core.io.Resource;
import org.springframework.core.io.ResourceLoader;
import org.springframework.security.saml2.core.Saml2X509Credential;
import org.springframework.security.saml2.provider.service.registration.InMemoryRelyingPartyRegistrationRepository;
import org.springframework.security.saml2.provider.service.registration.RelyingPartyRegistration;
import org.springframework.security.saml2.provider.service.registration.RelyingPartyRegistrationRepository;
import org.springframework.security.saml2.provider.service.registration.RelyingPartyRegistrations;
import org.springframework.security.saml2.provider.service.registration.Saml2MessageBinding;
import org.springframework.stereotype.Service;
import org.springframework.util.Assert;
import org.springframework.util.LinkedMultiValueMap;
import org.springframework.util.MultiValueMap;

import java.io.FileInputStream;
import java.io.FileNotFoundException;
import java.io.IOException;
import java.io.InputStream;
import java.security.KeyStore;
import java.security.KeyStoreException;
import java.security.NoSuchAlgorithmException;
import java.security.PrivateKey;
import java.security.UnrecoverableKeyException;
import java.security.cert.CertificateException;
import java.security.cert.X509Certificate;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Collection;
import java.util.Collections;
import java.util.Iterator;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;


public class CustomRelyingPartyRegistration  implements RelyingPartyRegistrationRepository, Iterable<RelyingPartyRegistration>   {

    private final  Map<String, RelyingPartyRegistration> byRegistrationId;
    private final Map<String, List<RelyingPartyRegistration>> byAssertingPartyEntityId;

    private  String applicationBaseUrl = PropertyUtil.getSystemPropertiesValue("application.base.url");

    private String metaDataUrl =  PropertyUtil.getSystemPropertiesValue("saml.metadata.url");

    private String metaDataLocation = PropertyUtil.getSystemPropertiesValue("saml.metadata.filepath");

    private String metaDataPreference = PropertyUtil.getSystemPropertiesValue("saml.metadata.preference");

    private String keyStoreAlias = PropertyUtil.getSystemPropertiesValue("saml.keystore.alias.name");

    private String registrationId = PropertyUtil.getSystemPropertiesValue("saml.registration.id");


    public CustomRelyingPartyRegistration(SamlEncryptedPasswordsKeyManager samlEncryptedPasswordsKeyManager)  {

        RelyingPartyRegistration registration = getRelyingPartyRegistration(samlEncryptedPasswordsKeyManager);

        this.byRegistrationId = createMappingToIdentityProvider(Arrays.asList(registration));
        this.byAssertingPartyEntityId = createMappingByAssertingPartyEntityId(Arrays.asList(registration));

    }

    public CustomRelyingPartyRegistration(RelyingPartyRegistration... registrations) {
        this((Collection) Arrays.asList(registrations));
    }

    public CustomRelyingPartyRegistration(Collection<RelyingPartyRegistration> registrations) {
        Assert.notEmpty(registrations, "registrations cannot be empty");
        this.byRegistrationId = createMappingToIdentityProvider(registrations);
        this.byAssertingPartyEntityId = createMappingByAssertingPartyEntityId(registrations);
    }

    private RelyingPartyRegistration getRelyingPartyRegistration(SamlEncryptedPasswordsKeyManager samlEncryptedPasswordsKeyManager)  {

        try {
            PrivateKey privateRSAKey =  samlEncryptedPasswordsKeyManager.getKey();
            X509Certificate cert =  samlEncryptedPasswordsKeyManager.getCertificate(keyStoreAlias);

            RelyingPartyRegistration registration = getRelyingPartyRegistrationBuilder()
                    .assertionConsumerServiceLocation(applicationBaseUrl + "/TipQAWeb/saml/SSO")
                    .entityId(applicationBaseUrl + "/TipQAWeb/saml/metadata")
                    .signingX509Credentials((c) -> c.add(Saml2X509Credential.signing(privateRSAKey, cert)))
                    .decryptionX509Credentials((c) -> c.add(Saml2X509Credential.decryption(privateRSAKey, cert)))
                    .registrationId(registrationId)
                    .assertionConsumerServiceBinding(Saml2MessageBinding.POST)
                    .authnRequestsSigned(true)
                    .singleLogoutServiceBinding(Saml2MessageBinding.POST)
                    .singleLogoutServiceLocation(applicationBaseUrl + "/TipQAWeb/saml/logout")
                    .singleLogoutServiceResponseLocation(applicationBaseUrl + "/TipQAWeb/saml/SingleLogout")
                    .build();

            return registration;
        } catch (Exception e) {
            e.printStackTrace();
        }
        return null;
    }
    private RelyingPartyRegistration.Builder getRelyingPartyRegistrationBuilder() throws FileNotFoundException {
        if(metaDataPreference.equals("useMetadataUrl")) {
            return RelyingPartyRegistrations.fromMetadataLocation(metaDataUrl);
        } else {
            InputStream inputStream =  new FileInputStream(metaDataLocation);
            return RelyingPartyRegistrations.fromMetadata(inputStream);
        }
    }



    private static Map<String, RelyingPartyRegistration> createMappingToIdentityProvider(Collection<RelyingPartyRegistration> rps) {
        LinkedHashMap<String, RelyingPartyRegistration> result = new LinkedHashMap();
        Iterator var2 = rps.iterator();

        while(var2.hasNext()) {
            RelyingPartyRegistration rp = (RelyingPartyRegistration)var2.next();
            Assert.notNull(rp, "relying party collection cannot contain null values");
            String key = rp.getRegistrationId();
            Assert.notNull(key, "relying party identifier cannot be null");
            Assert.isNull(result.get(key), () -> {
                return "relying party duplicate identifier '" + key + "' detected.";
            });
            result.put(key, rp);
        }

        return Collections.unmodifiableMap(result);
    }

    private static Map<String, List<RelyingPartyRegistration>> createMappingByAssertingPartyEntityId(Collection<RelyingPartyRegistration> rps) {
        MultiValueMap<String, RelyingPartyRegistration> result = new LinkedMultiValueMap();
        Iterator var2 = rps.iterator();

        while(var2.hasNext()) {
            RelyingPartyRegistration rp = (RelyingPartyRegistration)var2.next();
            result.add(rp.getAssertingPartyDetails().getEntityId(), rp);
        }

        return Collections.unmodifiableMap(result);
    }

    public RelyingPartyRegistration findByRegistrationId(String id) {
        return (RelyingPartyRegistration)this.byRegistrationId.get(id);
    }

    public RelyingPartyRegistration findUniqueByAssertingPartyEntityId(String entityId) {
        Collection<RelyingPartyRegistration> registrations = (Collection)this.byAssertingPartyEntityId.get(entityId);
        if (registrations == null) {
            return null;
        } else {
            return registrations.size() > 1 ? null : (RelyingPartyRegistration)registrations.iterator().next();
        }
    }

    public Iterator<RelyingPartyRegistration> iterator() {
        return this.byRegistrationId.values().iterator();
    }
}
