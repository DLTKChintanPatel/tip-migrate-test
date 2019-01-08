// LINT_TAG 1593508567FAE7072ACE40E4B3EBA7529F84F17809199A31A8D7B4EC25974343
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.util;

import java.io.File;
import java.math.BigDecimal;
import java.util.Date;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;

public final class TipUtils {
    
    final static Logger logger = LogManager.getLogger(TipUtils.class);
    
    public final static String CHILKAT_UNLOCKBUNDLE_CODE = "TIPTCH.CB1012021_baAEKULg7R5i";
    
    public static void loadDependentLibs(String absoluteContextPath) {
        boolean isOSUnixBased = true;
        try {
            absoluteContextPath = (absoluteContextPath == null ? "" : absoluteContextPath);
            String osName = System.getProperty("os.name");
            if (osName != null) {
                osName = osName.toLowerCase();
                if (osName.contains("win")) {
                    isOSUnixBased = false;
                }
            }
            StringBuffer libPathBuff = new StringBuffer(50)
                    .append(absoluteContextPath)
                    .append(File.separator).append("WEB-INF").append(File.separator);
            if (!isOSUnixBased) {
                libPathBuff.append("dll").append(File.separator).append("chilkat.dll");
            } else {
                libPathBuff.append("so").append(File.separator).append("libchilkat.so");
            }
            logger.debug("3P runtime lib path is : " + libPathBuff);
            System.load(libPathBuff.toString());
        } catch (UnsatisfiedLinkError e) {
            System.err.println("Native code library failed to load.\n" + e);
            System.exit(-1);
        }

    }

    /**
     * Utility method to convert the given byte array to a Hexadecimal string
     * @param hash
     * @return 
     */
    public static String bytesToHex(byte[] hash) {
        if(hash == null) {
            throw new IllegalStateException("The given byte array input is null.");
        }
        StringBuilder hexString = new StringBuilder();
        for (int i = 0; i < hash.length; i++) {
            String hex = Integer.toHexString(0xff & hash[i]);
            if (hex.length() == 1) {
                hexString.append('0');
            }
            hexString.append(hex);
        }
        return hexString.toString();
    }
    
    public static boolean bigDecimalEqual(BigDecimal one, BigDecimal two) {
        if ( one == null && two == null ) {
            return true;
        }
        if ( one == null || two == null ) {
            return false;
        }
        return one.compareTo(two) == 0;
    }
    
    public static boolean longEqual(Long one, Long two) {
        if ( one == null && two == null ) {
            return true;
        }
        if ( one == null || two == null ) {
            return false;
        }
        return one.longValue() == two.longValue();
    }
    
    public static boolean dateEqual(Date one, Date two) {
        if ( one == null && two == null ) {
            return true;
        }
        if ( one == null || two == null ) {
            return false;
        }
        return one.compareTo(two) == 0;
    }

    public static boolean stringEqual(String one, String two) {
        if ( one == null && two == null ) {
            return true;
        }
        if ( one == null || two == null ) {
            return false;
        }
        return one.equals(two);
    }
}
