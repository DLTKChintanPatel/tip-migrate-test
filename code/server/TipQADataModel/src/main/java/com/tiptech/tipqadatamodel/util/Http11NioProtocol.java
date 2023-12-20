package com.tiptech.tipqadatamodel.util;

import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;

public class Http11NioProtocol extends org.apache.coyote.http11.Http11NioProtocol {

    final static Logger logger = LogManager.getLogger(Http11NioProtocol.class);

    @Override
    public void setKeystorePass(String s) {
        try {
            super.setKeystorePass(new TipCryptoUtil().decrypt(s));
        } catch (Exception ex) {
            logger.error("Exception occurred while decrypting HTTPS Certificate's keystorePassword : " + ex.getMessage(), ex);
            throw new RuntimeException(ex);
        }
    }
}
