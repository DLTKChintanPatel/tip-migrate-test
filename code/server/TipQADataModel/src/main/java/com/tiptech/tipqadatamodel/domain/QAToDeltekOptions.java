// LINT_TAG 61AA2647C2832179E43EFE2092C0050A7BDC6FAA022174916C183CDA98A6242C
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonProperty;
import java.util.List;

public class QAToDeltekOptions {
    @JsonProperty("WebServiceURL")
    public String webServiceURL;
    
    @JsonProperty("WSTokenUsername")
    public String wSTokenUsername;
    
    @JsonProperty("WSTokenPassword")
    public String wSTokenPassword;
    
    @JsonProperty("DeltekSystem")
    public String deltekSystem;
    
    @JsonProperty("OrderPmtDispCode")
    public String orderPmtDispCode;
    
    @JsonProperty("DefaultPIDForAutoRI")
    public String defaultPIDForAutoRI;
    
    @JsonProperty("HostProfileName")
    public String hostProfileName;
    
    @JsonProperty("CompanyID")
    public String companyID;

    @JsonProperty("OverwriteSettings")
    public List<OverwriteSettings> overwriteSettings;
    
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
    
    @JsonProperty("OrganizationID")
    public String organizationID;

    @JsonProperty("WarehouseOrganizationID")
    public String warehouseOrganizationID;
    
    @JsonProperty("NumberOfLeftMostCharacters")
    public Integer numberOfLeftMostCharacters;

    @Override
    public String toString() {
        return "QAToDeltekOptions{" + "webServiceURL=" + webServiceURL + ", wSTokenUsername=" + wSTokenUsername + ", wSTokenPassword=" + wSTokenPassword + ", deltekSystem=" + deltekSystem + ", orderPmtDispCode=" + orderPmtDispCode + ", defaultPIDForAutoRI=" + defaultPIDForAutoRI + ", hostProfileName=" + hostProfileName + ", companyID=" + companyID + ", overwriteSettings=" + overwriteSettings + ", scheduleInterval=" + scheduleInterval + ", scheduleType=" + scheduleType + ", logFileSize=" + logFileSize + ", adminLoginId=" + adminLoginId + ", errorLoggingName=" + errorLoggingName + '}';
    }
}
