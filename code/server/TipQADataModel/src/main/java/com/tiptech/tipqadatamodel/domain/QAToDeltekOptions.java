// LINT_TAG 436257F71D19B97736D729C9E17B58312EDF34522E833E1EF2D065484B3612D0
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
