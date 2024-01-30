package com.tiptech.cryptoutility;

import org.apache.coyote.http11.Http11NioProtocol;

public class CustomHttp11NioProtocol extends Http11NioProtocol {

    @Override
    public void setKeystorePass(String s) {
        try {
            super.setKeystorePass(new TipCryptoUtil().decrypt(s));
        } catch (Exception ex) {
            throw new RuntimeException(ex);
        }
    }
}