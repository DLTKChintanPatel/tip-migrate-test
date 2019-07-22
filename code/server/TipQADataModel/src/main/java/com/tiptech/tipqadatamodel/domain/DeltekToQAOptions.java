// LINT_TAG 11C5DB8C1B92E2C0215038167525E64FF1317E793F41FE0499B317A7102AB15E
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonProperty;
import java.util.List;

public class DeltekToQAOptions {
    //Public properties only; don't generate getter/setters
    @JsonProperty("StartDate")
    public String startDate;
    
    @JsonProperty("RevisionControl")
    public Boolean revisionControl;
    
    @JsonProperty("UnitOfMeasureControl")
    public Boolean unitOfMeasureControl;
    
    @JsonProperty("SiteCodeUFR")
    public String siteCodeUFR;
    
    @JsonProperty("SubstitutePartNumber")
    public String substitutePartNumber;
    
    @JsonProperty("POLineTypes")
    public String pOLineTypes;
    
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
    
    @JsonProperty("ActivateWorkOrderPickList")
    public Boolean activateWorkOrderPickList;
    
    @JsonProperty("OrganizationID")
    public String organizationID;

    @JsonProperty("WarehouseOrganizationID")
    public String warehouseOrganizationID;
    
    @JsonProperty("NumberOfLeftMostCharacters")
    public Integer numberOfLeftMostCharacters;

    @Override
    public String toString() {
        return "DeltekToQAOptions{" + "startDate=" + startDate + ", revisionControl=" + revisionControl + ", unitOfMeasureControl=" + unitOfMeasureControl + ", siteCodeUFR=" + siteCodeUFR + ", substitutePartNumber=" + substitutePartNumber + ", pOLineTypes=" + pOLineTypes + ", hostProfileName=" + hostProfileName + ", companyID=" + companyID + ", overwriteSettings=" + overwriteSettings + ", scheduleInterval=" + scheduleInterval + ", scheduleType=" + scheduleType + ", logFileSize=" + logFileSize + ", adminLoginId=" + adminLoginId + ", errorLoggingName=" + errorLoggingName + '}';
    }
}
