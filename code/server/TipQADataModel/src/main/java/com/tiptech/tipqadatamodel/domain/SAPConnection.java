// LINT_TAG 41F008892E5F60561AA30E6A8944A22EED9BB264780FC59A16B93842AD3F450A
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonProperty;
import java.util.List;

/**
 *
 * @author mob
 */
public class SAPConnection {
    
    @JsonProperty("ClientPassword")
    public String clientPassword;

    @JsonProperty("SystemId")
    public int systemId;

    @JsonProperty("HostIP")
    public String hostIP;

    @JsonProperty("HostService")
    public String hostService;
    
    @JsonProperty("ProgramID")
    public String programID;
    
    @JsonProperty("SystemNumber")
    public String systemNumber;
    
    @JsonProperty("Client")
    public String client;
    
    @JsonProperty("ClientUser")
    public String clientUser;

    @JsonProperty("Language")
    public String language;
    
    @JsonProperty("SupportForQRfcOutbound")
    public Boolean supportForQRfcOutbound;
    
    @JsonProperty("SenderPartner")
    public String senderPartner;
    
    @JsonProperty("SenderPort")
    public String senderPort;
    
    @JsonProperty("SenderPartnerType")
    public String senderPartnerType;
    
    @JsonProperty("ReceiverPartner")
    public String receiverPartner;
    
    @JsonProperty("ReceiverPort")
    public String receiverPort;
    
    @JsonProperty("ReceiverPartnerType")
    public String receiverPartnerType;
    
    @JsonProperty("IsSAPSystemUnicodeEnabled")
    public Boolean isSAPSystemUnicodeEnabled;
    
    @JsonProperty("ServiceConfigs")
    public List<ServiceConfigs> serviceConfigs;
    
    @JsonProperty("SAPRfcTrace")
    public Boolean sapRfcTrace;
    
    @JsonProperty("SAPClientRfcPingInterval")
    public int sapClientRfcPingInterval;

    @JsonProperty("SAPHostPingInterval")
    public int sapHostPingInterval;

    @JsonProperty("SAPReconnectRfcPingInterval")
    public int sapReconnectRfcPingInterval;

    @JsonProperty("SAPAttemptsToReconnect")
    public int sapAttemptsToReconnect;

    @JsonProperty("SAPCertified")
    public Boolean sapCertified;
    
}
