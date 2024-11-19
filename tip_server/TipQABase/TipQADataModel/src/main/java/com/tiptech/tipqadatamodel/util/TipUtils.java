/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.util;

import java.io.File;
import java.math.BigDecimal;

import org.apache.commons.lang3.StringUtils;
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
    
    public static boolean stringEqual(String one, String two) {
        if ( one == null && two == null ) {
            return true;
        }
        if ( one == null || two == null ) {
            return false;
        }
        return one.equals(two);
    }
    
    public static boolean revEquals(String drev, String prev, boolean useExtended) {
        boolean result = false;
        if (StringUtils.isEmpty(drev) && StringUtils.isEmpty(prev)) {
            result = true;
        } else if (StringUtils.isEmpty(drev) || StringUtils.isEmpty(prev)) {
            result = false;
        } else {
            //System.out.println("drev = " + drev);
            int plusIdx  = drev.indexOf("+", 1);
            //System.out.println("plusIdx = " + plusIdx);
            //2249279 - Commenting out the handling for "-".  This was in the original enhancement request
            //but was not in the final enhancement design and never added to the legacy application
            //int minusIdx = drev.indexOf("-", 1);
            //System.out.println("minusIdx = " + minusIdx);
            String drevBase = null;
            boolean orGreater = (plusIdx > -1);
            //System.out.println("orGreater = " + orGreater);
            if (orGreater) {
                drevBase = drev.substring(0, plusIdx);
            }
            //boolean orLesser = (minusIdx > -1);
            //System.out.println("orLesser = " + orLesser);
            //if (orLesser) {
            //    drevBase = drev.substring(0, minusIdx);
            //}
            if (drevBase == null) {
                drevBase = drev;
            }
            //System.out.println("drevBase = " + drevBase);
            // number only?
            Long drevVal = null;
            Long prevVal = null;
            try {
                drevVal = Long.decode(drevBase);
                prevVal = Long.decode(prev);
            } catch(NumberFormatException e) {
                // at least one of them is not a number
                //e.printStackTrace();
            }
            int compVal;
            if (drevVal != null && prevVal != null) {
                compVal = drevVal.compareTo(prevVal);
            } else {
                compVal = drevBase.compareTo(prev);
            }
            if (useExtended) {
                if (orGreater) {
                    result = compVal <= 0;
                //} else if (orLesser) {
                //    result = compVal >= 0;
                } else {
                    result = (compVal == 0);
                }
            } else {
                result = (compVal == 0);
            }
        }
        
        return result;
    }

    public static boolean bigDecimalEquals(BigDecimal one, BigDecimal two) {
        if (one == two) {
            return true;
        } else if (one != null && two != null) {
            return one.compareTo(two) == 0;
        } else {
            return false;
        }
    }

    public static boolean longEquals(Long one, Long two) {
        if (one == two) {
            return true;
        } else if (one != null && two != null) {
            return one.compareTo(two) == 0;
        } else {
            return false;
        }
    }
}
