// LINT_TAG 90C9073C95321C5FDEDEA2D3EB046BE38B54D36FB11CB7F5EB2C82DA6B0379B2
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

    @JsonProperty("WarehouseID")
    public String warehouseID;
    
    @JsonProperty("NumberOfLeftMostCharacters")
    public Integer numberOfLeftMostCharacters;

    @Override
    public String toString() {
        return "DeltekToQAOptions{" + "startDate=" + startDate + ", revisionControl=" + revisionControl + ", unitOfMeasureControl=" + unitOfMeasureControl + ", siteCodeUFR=" + siteCodeUFR + ", substitutePartNumber=" + substitutePartNumber + ", pOLineTypes=" + pOLineTypes + ", hostProfileName=" + hostProfileName + ", companyID=" + companyID + ", overwriteSettings=" + overwriteSettings + ", scheduleInterval=" + scheduleInterval + ", scheduleType=" + scheduleType + ", logFileSize=" + logFileSize + ", adminLoginId=" + adminLoginId + ", errorLoggingName=" + errorLoggingName + '}';
    }
}
