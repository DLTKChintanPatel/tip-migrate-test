package com.tiptech.tipqadatamodel.util;

import javax.crypto.Cipher;
import javax.crypto.spec.IvParameterSpec;
import javax.crypto.spec.SecretKeySpec;
import java.io.UnsupportedEncodingException;
import java.nio.charset.StandardCharsets;
import java.security.DigestException;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.util.Arrays;
import java.util.Base64;

public class AESTest {
    private byte[] key;
    private static SecretKeySpec secretKey;

    public static void main(String[] args) throws Exception  {
        String originalString = "{TQALicense:{\"undefined\":\"207\",\"RegistrationID\":\"207\",\"Registration Description\":\"Test\",\" InstanceID\":\"TIP_TQA\",\"Number of Users\":\"100\",\"Location\":\"Evaluation\",\" Expiration\":\"2021-03-12\",\" AC\":\"true\",\"AM\":\"true\",\"CA\":\"true\",\"GT\":\"true\",\"IP\":\"true\",\"NC\":\"true\",\"RI\":\"true\",\"SN\":\"true\",\"SPC\":\"true\",\"SR\":\"true\",\"CH\":\"true\",\"TM\":\"true\",\"undefined\":\"true\",\"undefined\":\"false\",\"FME\":\"true\",\"undefined\":\"false\",\"undefined\":\"false\",\"undefined\":\"true\",\"IManu\":\"true\",\"IGeneric\":\"true\",\"IOracle\":\"true\",\"IDeltek\":\"true\",\"ISAP\":\"true\",\"SFE\":\"true\",\"SFESeats\":\"100\",\"ViewOnly\":\"true\",\"ViewOnlySeats\":\"55\",\"Supplier\":\"true\",\"SuppplierSeats\":\"105\",\"Customer\":\"true\",\"CustomerSeats\":\"125\",}}\n";
        //String secret = "René Über"; //

        // "TipTechWeb2020";
       // String cipherText = "U2FsdGVkX1+tsmZvCEFa/iGeSA0K7gvgs9KXeZKwbCDNCs2zPo+BXjvKYLrJutMK+hxTwl/hyaQLOaD7LLIRo2I5fyeRMPnroo6k8N9uwKk=";
        String secret = "TipTechWeb2020"; //
        String cipherText ="U2FsdGVkX19F3y3NbUwudqZTp4o46BQTZuXQYBiY0YvE6L6KrkNx11PLU2jbH+qWlmlhzhGYPl5TxV4uwNbPkdF/Esffj1QqXv7K7bMeTJh9MORDwbO2jszymeWXPojn1sri36nuMvIP6Io0ZDExi3s0w/8tAS2TCNKgilmEdV7aA/Q9eGcW0tyRbIuzp/AaZ9DqUJegq5hnUUmRFvilQ7qPgBGTi7Lsrmudk0E+ytmGjk1otwdijcISdNLQowc1iZ0tp8sNdPjR2IKTVUgFFohdCVaENK2mClQSUdgjIVGW2nSn9RjBoIrY0XuUDuXpwC0tuFcxXs5c1X6kh+gEPlmRa6hXEdLj/KDDsmq1kY2vMzQbDQb76FFJTIi58OerOyl3E+73+AWxr+l/UG6Oo6hg9R3WVWm+O6vxu2O/bi56HiYc1KMs1sxANUHUa4IYRrg3I9cphqyYZy+Z7qXrywbDCmS8AERsTX7lmEL/yBTW901EoapJdSkogirV8Te1zFA41WWvzSBtakAPMdz4HiqjoaBYeGmHXySTdlqCWkg6oC08D02rJXJIvn/nzpbQiaJzsqTbKxqzMuasavtMFBNuV68lx2VpWkEMlf+TTNeZPeuo4I/4Rq0CbRRU2S+m2yrq/8KbWPXxzHAbAKWVRcep+PrtTporuU2Ydw5HtWbluX2/XSCtc98K1cyqA4hYGAsAp7d+Ru5QJCOI/oTYTG+fJodXKvi86OGWUy21NhDGq4ujpxjoeMO/c04b3PbhwxcPWcmgBulTCVZhT1YUbC1FTA3UsNYyylcMC1/bWwuQTrZmC6gI7Ybe3qAoQBs6S60jn8bLjvhh41sCC9ZBSA3+Q/bc2zvmO3bWE9l59g9upIgF9LzE5y5oln3QHFgTyVEVRvJ3WXs9fhNRNm6sz7cW6b1c9LsLoQvt6B2JqPk=";
        byte[] cipherData = Base64.getDecoder().decode(cipherText);
        byte[] saltData = Arrays.copyOfRange(cipherData, 8, 16);

        MessageDigest md5 = MessageDigest.getInstance("MD5");
        final byte[][] keyAndIV = GenerateKeyAndIV(32, 16, 1, saltData, secret.getBytes(StandardCharsets.UTF_8), md5);
        SecretKeySpec key = new SecretKeySpec(keyAndIV[0], "AES");
        IvParameterSpec iv = new IvParameterSpec(keyAndIV[1]);

        byte[] encrypted = Arrays.copyOfRange(cipherData, 16, cipherData.length);
        Cipher aesCBC = Cipher.getInstance("AES/CBC/PKCS5Padding");
        aesCBC.init(Cipher.DECRYPT_MODE, key, iv);
        byte[] decryptedData = aesCBC.doFinal(encrypted);
        String decryptedText = new String(decryptedData, StandardCharsets.UTF_8);

        System.out.println("The original text is : " + originalString);
        System.out.println("The encrypted text is : " + cipherText);
        System.out.println("The decrypted text is : " + decryptedText);
        //
    }

    private void setKey(String myKey)
    {
        MessageDigest sha = null;
        try {
            key = myKey.getBytes("UTF-8");
            sha = MessageDigest.getInstance("MD5");
            key = sha.digest(key);
            key = Arrays.copyOf(key, 16);
            secretKey = new SecretKeySpec(key, "AES");
        }
        catch (NoSuchAlgorithmException e) {
            e.printStackTrace();
        }
        catch (UnsupportedEncodingException e) {
            e.printStackTrace();
        }
    }

    public String encrypt(String strToEncrypt, String secret)
    {
        try
        {
            setKey(secret);
            Cipher cipher = Cipher.getInstance("AES/CBC/PKCS5Padding");
            cipher.init(Cipher.ENCRYPT_MODE, secretKey);
            return Base64.getEncoder().encodeToString(cipher.doFinal(strToEncrypt.getBytes("UTF-8")));
        }
        catch (Exception e)
        {
            System.out.println("Error while encrypting: " + e.toString());
        }
        return null;
    }

    private String decrypt(String strToDecrypt, String secret)
    {
        try
        {
            setKey(secret);
            Cipher cipher = Cipher.getInstance("AES/CBC/PKCS5PADDING");
            cipher.init(Cipher.DECRYPT_MODE, secretKey);
            return new String(cipher.doFinal(Base64.getDecoder().decode(strToDecrypt)));
        }
        catch (Exception e)
        {
            System.out.println("Error while decrypting: " + e.toString());
        }
        return null;
    }

    /**
     * Generates a key and an initialization vector (IV) with the given salt and password.
     * <p>
     * This method is equivalent to OpenSSL's EVP_BytesToKey function
     * (see https://github.com/openssl/openssl/blob/master/crypto/evp/evp_key.c).
     * By default, OpenSSL uses a single iteration, MD5 as the algorithm and UTF-8 encoded password data.
     * </p>
     * @param keyLength the length of the generated key (in bytes)
     * @param ivLength the length of the generated IV (in bytes)
     * @param iterations the number of digestion rounds
     * @param salt the salt data (8 bytes of data or <code>null</code>)
     * @param password the password data (optional)
     * @param md the message digest algorithm to use
     * @return an two-element array with the generated key and IV
     */
    public static byte[][] GenerateKeyAndIV(int keyLength, int ivLength, int iterations, byte[] salt, byte[] password, MessageDigest md) {

        int digestLength = md.getDigestLength();
        int requiredLength = (keyLength + ivLength + digestLength - 1) / digestLength * digestLength;
        byte[] generatedData = new byte[requiredLength];
        int generatedLength = 0;

        try {
            md.reset();

            // Repeat process until sufficient data has been generated
            while (generatedLength < keyLength + ivLength) {

                // Digest data (last digest if available, password data, salt if available)
                if (generatedLength > 0)
                    md.update(generatedData, generatedLength - digestLength, digestLength);
                md.update(password);
                if (salt != null)
                    md.update(salt, 0, 8);
                md.digest(generatedData, generatedLength, digestLength);

                // additional rounds
                for (int i = 1; i < iterations; i++) {
                    md.update(generatedData, generatedLength, digestLength);
                    md.digest(generatedData, generatedLength, digestLength);
                }

                generatedLength += digestLength;
            }

            // Copy key and IV into separate byte arrays
            byte[][] result = new byte[2][];
            result[0] = Arrays.copyOfRange(generatedData, 0, keyLength);
            if (ivLength > 0)
                result[1] = Arrays.copyOfRange(generatedData, keyLength, keyLength + ivLength);

            return result;

        } catch (DigestException e) {
            throw new RuntimeException(e);

        } finally {
            // Clean out temporary data
            Arrays.fill(generatedData, (byte)0);
        }
    }
}
