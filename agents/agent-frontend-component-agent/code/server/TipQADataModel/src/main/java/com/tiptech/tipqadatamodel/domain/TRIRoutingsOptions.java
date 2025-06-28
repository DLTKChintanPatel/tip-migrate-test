// LINT_TAG E911B5E7725A879FC652B18AE02D6653AF09139E11B02F470A36C9CA57AC8BC9
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonProperty;

public class TRIRoutingsOptions {

    @JsonProperty("HostProfileName")
    public String hostProfileName;

    @JsonProperty("TableName")
    public String tableName;

    @JsonProperty("ScheduleInterval")
    public String scheduleInterval;

    @JsonProperty("ScheduleType")
    public String scheduleType;

    @JsonProperty("LogFileSize")
    public int logFileSize;

    @JsonProperty("AdminLoginId")
    public String adminLoginId;

    @JsonProperty("ErrorLoggingName")
    public String errorLoggingName;
    
    @JsonProperty("NoOfDaysToPurgeLog")
    public Long noOfDaysToPurgeLog;
    
    @JsonProperty("NoOfDaysToPurgeSuccRec")
    public Long noOfDaysToPurgeSuccRec;
    
    @JsonProperty("InterfaceDbType")
    public String interfaceDbType;
    
    @JsonProperty("DbConnUrl")
    public String dbConnUrl;
    
    @JsonProperty("SchemaName")
    public String schemaName;
    
    @JsonProperty("Password")
    public String password;
    
    /**
     * Encryption Process:
     * For each character, shift the character left by One bit
     * Eg. password = "ab"
     * a = 97 = 1100001, shift it left by 1 bit, 11000010, which is equivalent to Â
     * b = 98 = 1100010, shift it left by 1 bit, 11000100, which is equivalent to Ä
     * The encrypted password will be ÂÄ
     * @return encrypted password
     * @param password plain text password
     */
    public String encryptPassword(String password) {
        String encryptedText = "";
        if (password == null){
            return encryptedText;
        }
        for(int i=0; i<password.length(); i++) {
            encryptedText = encryptedText + ((char)(password.charAt(i)<<1));
        }
        return encryptedText;
    }
    
    /**
     * Decryption Process:
     * For each character, shift the character right by One bit
     * Eg. Encrypted text = "ÂÄ"
     * Â = 194 = 11000010, shift it left by 1 bit, 1100001, which is equivalent to a
     * Ä = 196 = 11000100, shift it left by 1 bit, 1100010, which is equivalent to b
     * The original password will be ab
     * @return plain text password
     * @param encryptedText encrypted password
     */
    public String decryptPassword(String encryptedText) {
        String password = "";
        for(int i=0; i<encryptedText.length(); i++) {
            password = password + ((char)(encryptedText.charAt(i)>>1));
        }
        return password;
    }
}
