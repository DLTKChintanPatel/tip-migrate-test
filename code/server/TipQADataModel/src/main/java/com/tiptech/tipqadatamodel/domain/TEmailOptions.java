// LINT_TAG 3FA25614EFED2803FB38E3A35843E73D24F354C3CED5AE8594D0F9D92BA891F9
package com.tiptech.tipqadatamodel.domain;
import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonProperty;

//@JsonIgnoreType
public class TEmailOptions {
    
    //Public properties only; don't generate getter/setters
    
    @JsonProperty("SMTPServer")
    public String smtpServer;

    @JsonProperty("SMTPPort")
    public Long smtpPort;

    @JsonProperty("SMTPUserName")
    public String smtpUserName;
    
    @JsonProperty("SMTPPwd")
    public String smtpPwd;
    
    @JsonProperty("SMTPUserAuth")
    public String smtpUserAuth;
    
    @JsonProperty("SMTPUseTLS")
    public String smtpUseTLS;
    
    @JsonProperty("SMTPEmailPurgeDays")
    public Long smtpEmailPurgeDays;
    
    @JsonProperty("SMTPEmailAttachUnZip")
    public String smtpEmailAttachUnZip;
    
    @JsonProperty("SMTPIncludeHttpEmailLink")
    public String smtpIncludeHttpEmailLink;
    
    @JsonProperty("SMTPHttpEmailOverrideServer")
    public String smtpHttpEmailOverrideServer;
    
    @JsonProperty("AC")
    public SMTPConf ac;
    
    @JsonProperty("AM")
    public SMTPConf am;
    
    @JsonProperty("CA")
    public SMTPConf ca;
    
    @JsonProperty("CH")
    public SMTPConf ch;
    
    @JsonProperty("DM")
    public SMTPConf dm;
    
    @JsonProperty("GT")
    public SMTPConf gt;
    
    @JsonProperty("IP")
    public SMTPConf ip;
    
    @JsonProperty("NC")
    public SMTPConf nc;
    
    @JsonProperty("RI")
    public SMTPConf ri;
    
    @JsonProperty("RIWarn")
    public SMTPConf riwarn;
    
    @JsonProperty("SN")
    public SMTPConf sn;
    
    @JsonProperty("SPR")
    public SMTPConf spr;
    
    @JsonProperty("SR")
    public SMTPConf sr;
    
    @JsonProperty("SRWarn")
    public SMTPConf srwarn;
    
    @JsonProperty("TM")
    public SMTPConf tm;
    
    @JsonProperty("ScheduleInterval")
    public String scheduleInterval;
    
    @JsonProperty("ScheduleType")
    public String scheduleType;
    
    @JsonProperty("LogFileSize")
    public Long logFileSize;
    
    @JsonProperty("AdminLoginId")
    public String adminLoginId;
    
    @JsonProperty("ErrorLoggingName")
    public String errorLoggingName;
    
    @JsonIgnore
    public String DASHBOARD;

    // Auth method constants — used across backend to avoid magic strings
    public static final String AUTH_METHOD_BASIC = "BASIC";
    public static final String AUTH_METHOD_OAUTH = "OAUTH";

    // OAuth provider constants
    public static final String OAUTH_PROVIDER_MICROSOFT = "MICROSOFT365";
    public static final String OAUTH_PROVIDER_GMAIL     = "GMAIL";

    @JsonProperty("AuthMethod")
    public String authMethod;       // "BASIC" | "OAUTH" — null is treated as BASIC

    @JsonProperty("OAuthProvider")
    public String oauthProvider;    // "MICROSOFT365" | "GMAIL"

    @JsonProperty("OAuthClientId")
    public String oauthClientId;

    @JsonProperty("OAuthClientSecret")
    public String oauthClientSecret; // stored encrypted via encryptPassword()

    @JsonProperty("OAuthTenantId")
    public String oauthTenantId;    // Microsoft 365 only

    public TEmailOptions() {
    }
    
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
        if(encryptedText != null) {
            for (int i = 0; i < encryptedText.length(); i++) {
                password = password + ((char) (encryptedText.charAt(i) >> 1));
            }
        }
        return password;
    }

    @Override
    public String toString() {
        return "TEmailOptions{" + " smtpServer=" + smtpServer + ", smtpPort=" + smtpPort + ", smtpUserName=" + smtpUserName + ", smtpPwd=" + smtpPwd + ", smtpUserAuth=" + smtpUserAuth + ", smtpUseTLS=" + smtpUseTLS + ", smtpEmailPurgeDays=" + smtpEmailPurgeDays + ", smtpEmailAttachUnZip=" + smtpEmailAttachUnZip + ", smtpIncludeHttpEmailLink=" + smtpIncludeHttpEmailLink + ", smtpHttpEmailOverrideServer=" + smtpHttpEmailOverrideServer + ", ac=" + ac + ", am=" + am + ", ca=" + ca + ", ch=" + ch + ", dm=" + dm + ", gt=" + gt + ", ip=" + ip + ", nc=" + nc + ", ri=" + ri + ", riwarn=" + riwarn + ", sn=" + sn + ", spr=" + spr + ", sr=" + sr + ", srwarn=" + srwarn + ", tm=" + tm + ", scheduleInterval=" + scheduleInterval + ", scheduleType=" + scheduleType + ", logFileSize=" + logFileSize + ", adminLoginId=" + adminLoginId + ", errorLoggingName=" + errorLoggingName + ", authMethod=" + authMethod + ", oauthProvider=" + oauthProvider + ", oauthClientId=" + oauthClientId + ", oauthTenantId=" + oauthTenantId + '}';
    }

}
