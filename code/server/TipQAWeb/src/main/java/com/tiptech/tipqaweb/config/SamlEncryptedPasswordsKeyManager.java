package com.tiptech.tipqaweb.config;

import com.tiptech.tipqadatamodel.util.TIPEncryptor;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.core.io.Resource;

import javax.crypto.BadPaddingException;
import javax.crypto.IllegalBlockSizeException;
import javax.crypto.NoSuchPaddingException;
import java.io.IOException;
import java.io.InputStream;
import java.io.UnsupportedEncodingException;
import java.security.InvalidKeyException;
import java.security.KeyStore;
import java.security.KeyStoreException;
import java.security.NoSuchAlgorithmException;
import java.security.PrivateKey;
import java.security.UnrecoverableKeyException;
import java.security.cert.X509Certificate;
import java.util.Enumeration;
import java.util.HashSet;
import java.util.Map;
import java.util.Set;

public class SamlEncryptedPasswordsKeyManager {

    private final static Logger log = LogManager.getLogger(SamlEncryptedPasswordsKeyManager.class);

    private KeyStore keyStore;
    private Set<String> availableKeys;
    private String defaultKey;

    private Resource storeFile;
    private String storePass;
    private Map<String, String> passwords;

    public SamlEncryptedPasswordsKeyManager(Resource storeFile, String storePass, Map<String, String> passwords, String defaultKey) {
        this.storeFile = storeFile;
        this.storePass = storePass;
        this.passwords = passwords;
        //Init null forcing not validating credentials
        this.keyStore = null;
        this.availableKeys = null;
        this.defaultKey = defaultKey;
        setAvailableCredentials();
    }

    private Set<String> getAvailableKeys(KeyStore keyStore) {
        try {
            Set<String> availableKeys = new HashSet<String>();
            Enumeration<String> aliases = keyStore.aliases();
            while (aliases.hasMoreElements()) {
                availableKeys.add(aliases.nextElement());
            }
            return availableKeys;
        } catch (KeyStoreException e) {
            throw new RuntimeException("Unable to load aliases from keyStore", e);
        }
    }

    private KeyStore initialize(Resource storeFile, String storePass, String storeType) {
        InputStream inputStream = null;
        try {
            inputStream = storeFile.getInputStream();
            KeyStore ks = KeyStore.getInstance(storeType);
            ks.load(inputStream, storePass == null ? null : storePass.toCharArray());
            return ks;
        } catch (Exception e) {
            log.error("Error initializing key store", e);
            throw new RuntimeException("Error initializing keystore", e);
        } finally {
            if (inputStream != null) {
                try {
                    inputStream.close();
                } catch (IOException e) {
                    log.debug("Error closing input stream for keystore.", e);
                }
            }
        }
    }

    public X509Certificate getCertificate(String alias) {
        if (alias == null || alias.length() == 0) {
            return null;
        }
        try {
            return (X509Certificate) keyStore.getCertificate(alias);
        } catch (Exception e) {
            log.error("Error loading certificate", e);
        }
        return null;
    }

    public Set<String> setAvailableCredentials() {
        TIPEncryptor decripter = null;
        try {
            decripter = new TIPEncryptor();

            String storePassDecrypted = decripter.decrypt(this.storePass);
            this.keyStore = initialize(this.storeFile, storePassDecrypted, "JKS");

            this.availableKeys = getAvailableKeys(this.keyStore);

            String credentialPassDecrypted = this.passwords.get(defaultKey);
            credentialPassDecrypted = decripter.decrypt(credentialPassDecrypted);
            this.passwords.put(defaultKey, credentialPassDecrypted);

        } catch (NoSuchAlgorithmException e) {
            e.printStackTrace();
        } catch (NoSuchPaddingException e) {
            e.printStackTrace();
        } catch (InvalidKeyException e) {
            e.printStackTrace();
        } catch (UnsupportedEncodingException | IllegalBlockSizeException | BadPaddingException e) {
            e.printStackTrace();
        }
        return availableKeys;
    }

    public PrivateKey getKey() {
        PrivateKey privateKey = null;
        try {
            privateKey = (PrivateKey) keyStore.getKey(defaultKey, this.passwords.get(defaultKey).toCharArray());
        } catch (UnrecoverableKeyException e) {
            e.printStackTrace();
        } catch (KeyStoreException e) {
            e.printStackTrace();
        } catch (NoSuchAlgorithmException e) {
            e.printStackTrace();
        }
        return privateKey;
    }

}
