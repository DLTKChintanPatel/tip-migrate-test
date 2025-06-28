// LINT_TAG 701C3980EBD893B60929E4EB2CD0727AF63271EFCF3DE9E5FC0F2180A180E75A
package com.tiptech.tipqadatamodel.domain;
import com.fasterxml.jackson.annotation.JsonProperty;

//@JsonIgnoreType
public class SMTPConf {
    
    //Public properties only; don't generate getter/setters
    @JsonProperty("SMTPFrom")
    public String smtpFrom;
    
    @JsonProperty("SMTPReplyTo")
    public String smtpReplyTo;
    
    @JsonProperty("SMTPSubject")
    public String smtpSubject;
    
    @JsonProperty("SMTPCarbonCopy")
    public String smtpCarbonCopy;
    
    @JsonProperty("SMTPHeaderMsg")
    public String smtpHeaderMsg;
    
    @JsonProperty("SMTPFooterMsg")
    public String smtpFooterMsg;
     

    public SMTPConf() {
    }

    @Override
    public String toString() {
        return "SMTPConf{" + "smtpFrom=" + smtpFrom + ", smtpReplyTo=" + smtpReplyTo + ", smtpSubject=" + smtpSubject + ", smtpCarbonCopy=" + smtpCarbonCopy + ", smtpHeaderMsg=" + smtpHeaderMsg + ", smtpFooterMsg=" + smtpFooterMsg + '}';
    }

}
