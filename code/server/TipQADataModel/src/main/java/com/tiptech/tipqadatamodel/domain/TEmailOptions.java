// LINT_TAG E0B43B3928639F30D59E5506D282FBA63BE4BFF02119407405FC94EAA0FE390
package com.tiptech.tipqadatamodel.domain;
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

    public TEmailOptions() {
    }

    @Override
    public String toString() {
        return "TEmailOptions{" + " smtpServer=" + smtpServer + ", smtpPort=" + smtpPort + ", smtpUserName=" + smtpUserName + ", smtpPwd=" + smtpPwd + ", smtpUserAuth=" + smtpUserAuth + ", smtpUseTLS=" + smtpUseTLS + ", smtpEmailPurgeDays=" + smtpEmailPurgeDays + ", smtpEmailAttachUnZip=" + smtpEmailAttachUnZip + ", smtpIncludeHttpEmailLink=" + smtpIncludeHttpEmailLink + ", smtpHttpEmailOverrideServer=" + smtpHttpEmailOverrideServer + ", ac=" + ac + ", am=" + am + ", ca=" + ca + ", ch=" + ch + ", dm=" + dm + ", gt=" + gt + ", ip=" + ip + ", nc=" + nc + ", ri=" + ri + ", riwarn=" + riwarn + ", sn=" + sn + ", spr=" + spr + ", sr=" + sr + ", srwarn=" + srwarn + ", tm=" + tm + ", scheduleInterval=" + scheduleInterval + ", scheduleType=" + scheduleType + ", logFileSize=" + logFileSize + ", adminLoginId=" + adminLoginId + ", errorLoggingName=" + errorLoggingName + '}';
    }

}
