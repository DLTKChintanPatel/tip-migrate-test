// LINT_TAG 55DD42B7F426FF11B816A795E7EA97B97322CFA7D9DD684B090B08C4F338FBF9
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

    @JsonProperty("WarehouseID")
    public String warehouseID;
    
    @JsonProperty("NumberOfLeftMostCharacters")
    public Integer numberOfLeftMostCharacters;

    @Override
    public String toString() {
        return "QAToDeltekOptions{" + "webServiceURL=" + webServiceURL + ", wSTokenUsername=" + wSTokenUsername + ", wSTokenPassword=" + wSTokenPassword + ", deltekSystem=" + deltekSystem + ", orderPmtDispCode=" + orderPmtDispCode + ", defaultPIDForAutoRI=" + defaultPIDForAutoRI + ", hostProfileName=" + hostProfileName + ", companyID=" + companyID + ", overwriteSettings=" + overwriteSettings + ", scheduleInterval=" + scheduleInterval + ", scheduleType=" + scheduleType + ", logFileSize=" + logFileSize + ", adminLoginId=" + adminLoginId + ", errorLoggingName=" + errorLoggingName + '}';
    }
}
