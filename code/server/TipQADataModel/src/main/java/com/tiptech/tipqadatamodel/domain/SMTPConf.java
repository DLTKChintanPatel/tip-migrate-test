// LINT_TAG 4E74D369509D16F3CF3BDD8E8197817D2D3EE80A2BBED603C44BB2A57E119C4D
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
