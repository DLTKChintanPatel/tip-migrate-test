// LINT_TAG 29BC1F0B53B4140503D6F4FF9B40D8317F3E08140FA389EBBA8238C548AA4DF1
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
    public String organizationID; // TODO: need to be removed

    @JsonProperty("WarehouseID")
    public String warehouseID; // TODO: need to be removed
    
    @JsonProperty("NumberOfLeftMostCharacters")
    public Integer numberOfLeftMostCharacters; // TODO: need to be removed
    
    @JsonProperty("Organizations")
    public List<OrganizationFilterItem> organizations;

    @JsonProperty("Warehouses")
    public List<WarehouseFilterItem> warehouses;
    
    @JsonProperty("NLCharsForOrgFilter")
    public Integer NLCharsForOrgFilter;

    @Override
    public String toString() {
        return "DeltekToQAOptions{" + "startDate=" + startDate + ", revisionControl=" + revisionControl + ", unitOfMeasureControl=" + unitOfMeasureControl + ", siteCodeUFR=" + siteCodeUFR + ", substitutePartNumber=" + substitutePartNumber + ", pOLineTypes=" + pOLineTypes + ", hostProfileName=" + hostProfileName + ", companyID=" + companyID + ", overwriteSettings=" + overwriteSettings + ", scheduleInterval=" + scheduleInterval + ", scheduleType=" + scheduleType + ", logFileSize=" + logFileSize + ", adminLoginId=" + adminLoginId + ", errorLoggingName=" + errorLoggingName + '}';
    }
}
