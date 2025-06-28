// LINT_TAG 69FE0C880C1D3F93E312B573DBBB9DECA03802B6044B05EEA7DA62F20BF7E156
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

    @JsonProperty("ActivateWOCustomer")
    public Boolean activateWOCustomer;

    @JsonProperty("ActivateWORouting")
    public Boolean activateWORouting;

    @JsonProperty("ActivateWOClsCmpUpdate")
    public Boolean activateWOClsCmpUpdate;

    @JsonProperty("ActivateWorkOrderSNAssign")
    public Boolean activateWorkOrderSNAssign;

    @JsonProperty("ActivateWOBOM")
    public Boolean activateWOBOM;
    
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

    @JsonProperty("AllowOrgIdFilteringProject")
    public Boolean allowOrgIdFilteringProject;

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
                ", activateWOCustomer=" + activateWOCustomer +
                ", activateWORouting=" + activateWORouting +
                ", activateWOBOM=" + activateWOBOM +
                ", activateWorkOrderSNAssign=" + activateWorkOrderSNAssign +
                ", activateWOClsCmpUpdate=" + activateWOClsCmpUpdate +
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
                ", allowOrgIdFilteringProject=" + allowOrgIdFilteringProject +
                '}';
    }
}
