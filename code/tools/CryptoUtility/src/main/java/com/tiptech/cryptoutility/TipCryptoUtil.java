package com.tiptech.cryptoutility;

import java.io.File;
import java.io.FileInputStream;
import java.io.UnsupportedEncodingException;
import java.security.InvalidKeyException;
import java.security.Key;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.util.Arrays;
import java.util.Iterator;
import java.util.Map;
import java.util.Properties;

import javax.crypto.BadPaddingException;
import javax.crypto.Cipher;
import javax.crypto.IllegalBlockSizeException;
import javax.crypto.KeyGenerator;
import javax.crypto.NoSuchPaddingException;
import javax.crypto.spec.SecretKeySpec;

public class TipCryptoUtil {

    private static final String ALGORITHM = "AES";
    private final Key secretKeySpec;
    private static Properties systemProperties;
    public static final String TIPQA_WEB_MISC_FOLDER = "TipQAWebMisc";

    public TipCryptoUtil() throws InvalidKeyException, NoSuchAlgorithmException, NoSuchPaddingException,
            UnsupportedEncodingException {
        this(null);
    }

    public TipCryptoUtil(String secretKey) throws NoSuchAlgorithmException, NoSuchPaddingException, InvalidKeyException,
            UnsupportedEncodingException {
        this.secretKeySpec = generateKey(secretKey);
    }

    public String encrypt(String plainText) throws InvalidKeyException, NoSuchAlgorithmException,
            NoSuchPaddingException, IllegalBlockSizeException, BadPaddingException, UnsupportedEncodingException {
        Cipher cipher = Cipher.getInstance(ALGORITHM);
        cipher.init(Cipher.ENCRYPT_MODE, secretKeySpec);
        byte[] encrypted = cipher.doFinal(plainText.getBytes("UTF-8"));
        return asHexString(encrypted);
    }

    public String decrypt(String encryptedString) throws InvalidKeyException, IllegalBlockSizeException,
            BadPaddingException, NoSuchAlgorithmException, NoSuchPaddingException {
        Cipher cipher = Cipher.getInstance(ALGORITHM);
        cipher.init(Cipher.DECRYPT_MODE, secretKeySpec);
        byte[] original = cipher.doFinal(toByteArray(encryptedString));
        return new String(original);
    }

    private Key generateKey(String secretKey) throws UnsupportedEncodingException, NoSuchAlgorithmException, InvalidKeyException {
        if (secretKey == null) {
            secretKey = getDefaultSecretKey();
        }
        byte[] key = (secretKey).getBytes("UTF-8");
        MessageDigest sha = MessageDigest.getInstance("SHA-1");
        key = sha.digest(key);
        key = Arrays.copyOf(key, 16); // use only the first 128 bit

        KeyGenerator kgen = KeyGenerator.getInstance("AES");
        kgen.init(128); // 192 and 256 bits may not be available

        return new SecretKeySpec(key, ALGORITHM);
    }
    private String getDefaultSecretKey() throws InvalidKeyException {
        String secretKey = getSystemPropertiesValue("USER_KEYSTRING");
        if (secretKey != null && !secretKey.isEmpty() && !"USER_KEYSTRING".equals(secretKey)) {
            return secretKey;
        }
        try {
            String installDir = System.getenv("TIPWEB_INSTALL_DIR");
//            String filePath = installDir + File.separator + "apache-tomcat" + File.separator + "webapps";
            File systemPropFileToLoad = new File(installDir + File.separator + TIPQA_WEB_MISC_FOLDER + File.separator + "system.properties");
            FileInputStream fileInput = null;
            if (systemPropFileToLoad.isFile() && systemPropFileToLoad.exists() && systemPropFileToLoad.canRead()) {
                fileInput = new FileInputStream(systemPropFileToLoad);
                if(systemProperties == null) {
                    systemProperties = new Properties();
                }
                systemProperties.load(fileInput);
                fileInput.close();
                fileInput = null;
                /** Setting the system properties -- starts */
                Iterator sysPropIter = systemProperties.entrySet().iterator();
                while (sysPropIter.hasNext()) {
                    Map.Entry<String, String> pair = (Map.Entry<String, String>) sysPropIter.next();
                    System.setProperty(pair.getKey(), pair.getValue());
                }
                /** Setting the system properties -- ends */

                /** Fetching the default secret key provided by the user during TipQA application installation. */
                secretKey = systemProperties.getProperty("USER_KEYSTRING");
            } else {
            }
        } catch (Exception ex) {
            throw new InvalidKeyException("Accessing file containing user provided Secret Key is NOT Successful.");
        }
        return secretKey;
    }

    private final String asHexString(byte buf[]) {
        StringBuffer strbuf = new StringBuffer(buf.length * 2);
        int i;
        for (i = 0; i < buf.length; i++) {
            if (((int) buf[i] & 0xff) < 0x10) {
                strbuf.append("0");
            }
            strbuf.append(Long.toString((int) buf[i] & 0xff, 16));
        }
        return strbuf.toString();
    }

    private final byte[] toByteArray(String hexString) {
        int arrLength = hexString.length() >> 1;
        byte buf[] = new byte[arrLength];
        for (int ii = 0; ii < arrLength; ii++) {
            int index = ii << 1;
            String l_digit = hexString.substring(index, index + 2);
            buf[ii] = (byte) Integer.parseInt(l_digit, 16);
        }
        return buf;
    }

    public static String getSystemPropertiesValue(String key) {
        String propertiesValue = key;
        if(systemProperties != null && systemProperties.containsKey(key)) {
            propertiesValue = systemProperties.getProperty(key);
        }
        return propertiesValue;
    }

    public static void main(String[] args) throws Exception {
        if (args.length == 1 || args.length == 2) {
            String plainText = args[0];
            String secretKey = args.length == 2 ? args[1] : null;
            TipCryptoUtil aes = null;
            if (secretKey == null) {
                aes = new TipCryptoUtil();
            } else {
                aes = new TipCryptoUtil(secretKey);
            }
            String encryptedString = aes.encrypt(plainText);
            System.out.println(encryptedString);

            //String decryptedString = aes.decrypt(encryptedString);
            //System.out.println(decryptedString);

        } else {
            System.out.println("USAGE: java AES string-to-encrypt [secretKey]");
        }
    }
}