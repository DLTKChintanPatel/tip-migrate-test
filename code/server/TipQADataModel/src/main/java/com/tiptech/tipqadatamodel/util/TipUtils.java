// LINT_TAG B64D00A357F34782533B8F9884833D14ACBE2FED5444625FA208520EEE28C3B
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.util;

import java.io.BufferedReader;
import java.io.File;
import java.io.IOException;
import java.math.BigDecimal;
import java.sql.Clob;
import java.sql.SQLException;
import java.util.Date;
import static java.util.Objects.isNull;
import org.apache.commons.lang3.StringUtils;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;

public final class TipUtils {
    
    final static Logger logger = LogManager.getLogger(TipUtils.class);
    
    public final static String CHILKAT_UNLOCKBUNDLE_CODE = "TIPTCH.CB1012021_baAEKULg7R5i";

    public final static String DECLIC_PRIVATE_KEY = "TipTechWeb2020";

    public final static String TIPWEB_IDENTIFIER = "WEB";
    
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
    
    public static String clobToString(Object obj) throws SQLException, IOException {
        String result = null;

        if (!isNull(obj)) {
            StringBuilder sb = new StringBuilder();
            try (BufferedReader br = new BufferedReader(((Clob)obj).getCharacterStream())) {
                String line;
                while (null != (line = br.readLine())) {
                    sb.append(line);
                }
                br.close();
            }
            result = sb.toString();
        }
        return result;
    }

    public static String clobToStringWithNewLine(Object obj) throws SQLException, IOException {
        String result = null;

        if (!isNull(obj)) {
            StringBuilder sb = new StringBuilder();
            try (BufferedReader br = new BufferedReader(((Clob)obj).getCharacterStream())) {
                String line;
                while (null != (line = br.readLine())) {
                    if (sb.length() > 0) {
                        sb.append("\n");
                    }
                    sb.append(line);
                }
                br.close();
            }
            result = sb.toString();
        }
        return result;
    }
    
    public static boolean isApprovalGroup(String cand) {
        boolean result = false;
        if (StringUtils.isNotEmpty(cand) && cand.equals(cand.toUpperCase()) && !StringUtils.isNumeric(cand)) {
            result = true;
        }
        return result;
    }

    public static <T extends Comparable<T> > T nullSafeMax(T n1, T n2) {
        T maxValue = n1;
        if (n1 == null ||
                (n2 != null && n2.compareTo(n1) > 0)) {
            maxValue = n2;
        }
        return maxValue;
    }

    public static long denull(Long obj) {
        return obj == null ? 0 : obj;
    }

    public static long denull(Long obj, long defaultValue) {
        return (obj == null || obj <= 0L) ? defaultValue : obj;
    }


    public static <T> T nullSafeCast(Object obj) {
        return obj == null ? null: (T) obj;
    }
    public static Long convertObjectToLong(Object obj) {
        if(obj == null) {
            return null;
        }
        if(obj instanceof BigDecimal) {
            return ((BigDecimal) obj).longValueExact();
        }
        return (Long) obj;
    }
    
    public static long convertObjectToPrimitiveLong(Object obj) {
        if(obj == null) return 0;
        return convertObjectToLong(obj);
    }

    public static Long convertStringToLong(String str) {
        try {
            return Long.parseLong(str);
        } catch (Exception e) {
            return null;
        }
    }

    public static Boolean isNumberNullOrZero(Long number) {
        return number == null || number == 0;
    }

    public static Long convertToLong(Object object) {
        return convertToLong(object, null);
    }

    public static Long convertToLong(Object object, Long defaultValue) {
        if(object == null) {
            return defaultValue;
        }
        Long result = null;
        try {
            result = Long.valueOf(String.valueOf(object));
        } catch (Exception ex) {
            if(defaultValue != null) {
                result = defaultValue;
            } else {
                throw ex;
            }
        }
        return result;
    }

    public static BigDecimal convertToBigDecimal(Object object) {
        return convertToBigDecimal(object, null);
    }

    public static BigDecimal convertToBigDecimal(Object object, BigDecimal defaultValue) {
        if(object == null) {
            return defaultValue;
        }
        BigDecimal result = null;
        try {
            result = new BigDecimal(String.valueOf(object));
        } catch (Exception ex) {
            if(defaultValue != null) {
                result = defaultValue;
            } else {
                throw ex;
            }
        }
        return result;
    }
}
