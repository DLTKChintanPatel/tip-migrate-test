// LINT_TAG 8CE14B1B690D4F92EBF76A2065EB770077CEEC42C0B2A2F701F1D30A93CBDBA7
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonProperty;
import java.util.List;

public class DeltekToQAOptions {
    //Public properties only; don't generate getter/setters
    @JsonProperty("AllowOrgIdFilteringWorkCenter")
    public Boolean allowOrgIdFilteringWorkCenter;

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
    
    @JsonProperty("LoginIDLength")
    public Integer loginIDLength;
    
    @JsonProperty("ActivateSecurityGroup")
    public Boolean activateSecurityGroup;
    
    @JsonProperty("ActivateLoginCP")
    public Boolean activateLoginCP;
    
    @JsonProperty("ActivateCPADMIN")
    public Boolean activateCPADMIN;

    @Override
    public String toString() {
        return "DeltekToQAOptions{" +
                "allowOrgIdFilteringWorkCenter=" + allowOrgIdFilteringWorkCenter +
                ", startDate='" + startDate + '\'' +
                ", revisionControl=" + revisionControl +
                ", unitOfMeasureControl=" + unitOfMeasureControl +
                ", siteCodeUFR='" + siteCodeUFR + '\'' +
                ", substitutePartNumber='" + substitutePartNumber + '\'' +
                ", pOLineTypes='" + pOLineTypes + '\'' +
                ", hostProfileName='" + hostProfileName + '\'' +
                ", companyID='" + companyID + '\'' +
                ", overwriteSettings=" + overwriteSettings +
                ", scheduleInterval='" + scheduleInterval + '\'' +
                ", scheduleType='" + scheduleType + '\'' +
                ", logFileSize=" + logFileSize +
                ", adminLoginId='" + adminLoginId + '\'' +
                ", errorLoggingName='" + errorLoggingName + '\'' +
                ", activateWorkOrderPickList=" + activateWorkOrderPickList +
                ", organizationID='" + organizationID + '\'' +
                ", warehouseID='" + warehouseID + '\'' +
                ", numberOfLeftMostCharacters=" + numberOfLeftMostCharacters +
                ", organizations=" + organizations +
                ", warehouses=" + warehouses +
                ", NLCharsForOrgFilter=" + NLCharsForOrgFilter +
                ", loginIDLength=" + loginIDLength +
                ", activateSecurityGroup=" + activateSecurityGroup +
                ", activateLoginCP=" + activateLoginCP +
                ", activateCPADMIN=" + activateCPADMIN +
                '}';
    }
}
