/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqadatamodel.util;

import java.io.UnsupportedEncodingException;
import java.security.InvalidKeyException;
import java.security.NoSuchAlgorithmException;
import java.util.Hashtable;
import javax.crypto.BadPaddingException;
import javax.crypto.IllegalBlockSizeException;

import javax.crypto.NoSuchPaddingException;
import javax.naming.Context;
import javax.naming.Name;

import org.apache.juli.logging.Log;
import org.apache.juli.logging.LogFactory;
import org.apache.tomcat.dbcp.dbcp2.BasicDataSource;
import org.apache.tomcat.dbcp.dbcp2.BasicDataSourceFactory;

public class EncryptedDataSourceFactory extends BasicDataSourceFactory {

    private static final Log log = LogFactory.getLog(EncryptedDataSourceFactory.class);

    private TipCryptoUtil encryptor = null;

    public EncryptedDataSourceFactory() {
        super();
        try {
            encryptor = new TipCryptoUtil(); // If you've used your own secret key, pass it in...
        } catch (InvalidKeyException | NoSuchAlgorithmException | NoSuchPaddingException | UnsupportedEncodingException e) {
            log.fatal("Error instantiating decryption class.", e);
            throw new RuntimeException(e);
        }
    }
    
    @Override
    public Object getObjectInstance(Object obj, Name name, Context context, Hashtable<?, ?> environment) throws InvalidKeyException, IllegalBlockSizeException, BadPaddingException, NoSuchAlgorithmException, NoSuchPaddingException, Exception {
        BasicDataSource ds = null;
        try {
            log.error(
                    "About to determine the DB object instance from the DB properties :" + obj + ", " +
                            "Name :" + name + ", Context : " + context + ", Environment hashtbl :" + environment);
            Object o = super.getObjectInstance(obj, name, context, environment);

            if (o != null) {
                ds = (BasicDataSource) o;
                if (ds.getPassword() != null && ds.getPassword().length() > 0) {
                    String pwd = encryptor.decrypt(ds.getPassword());
                    log.info("Decrypting database password");
                    ds.setPassword(pwd);
                }
            }
        } catch (Exception ex) {
            log.error("Exception occured during DB initialization : " + ex.getMessage(), ex);
            throw ex;
        }
        return ds;
    }

}
