// LINT_TAG F84772B90930735134A0AFEA36181A8FDF8714675917139F3C5A405737B28F35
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
    
    @JsonProperty("Organizations")
    public List<OrganizationFilterItem> organizations;

    @JsonProperty("Warehouses")
    public List<WarehouseFilterItem> warehouses;
    
    @JsonProperty("NLCharsForOrgFilter")
    public Integer NLCharsForOrgFilter;
    
    @JsonProperty("MfgOperationCompletion")
    public Boolean mfgOperationCompletion;
    
    @JsonProperty("QCOperationCompletion")
    public Boolean qcOperationCompletion;
    
    @JsonProperty("WorkOrderSNAssign")
    public Boolean workOrderSNAssign;

    @Override
    public String toString() {
        return "QAToDeltekOptions{" + "webServiceURL=" + webServiceURL + ", wSTokenUsername=" + wSTokenUsername + ", wSTokenPassword=" + wSTokenPassword + ", deltekSystem=" + deltekSystem + ", orderPmtDispCode=" + orderPmtDispCode + ", defaultPIDForAutoRI=" + defaultPIDForAutoRI + ", hostProfileName=" + hostProfileName + ", companyID=" + companyID + ", overwriteSettings=" + overwriteSettings + ", scheduleInterval=" + scheduleInterval + ", scheduleType=" + scheduleType + ", logFileSize=" + logFileSize + ", adminLoginId=" + adminLoginId + ", errorLoggingName=" + errorLoggingName + '}';
    }
}
