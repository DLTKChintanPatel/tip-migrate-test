package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonProperty;

import java.util.List;

public class D365ToQAOptions {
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

    @JsonProperty("ActivateWOBOM")
    public Boolean activateWOBOM;

    @JsonProperty("ActivateWorkOrderSNAssign")
    public Boolean activateWorkOrderSNAssign;

    @JsonProperty("OrganizationID")
    public String organizationID; // TODO: need to be removed

    @JsonProperty("Organizations")
    public List<OrganizationFilterItem> organizations;

    @JsonProperty("Warehouses")
    public List<WarehouseFilterItem> warehouses;

    @JsonProperty("NLCharsForOrgFilter")
    public Integer NLCharsForOrgFilter;

    @JsonProperty("TraceabilityAssignment")
    public Boolean traceabilityAssignment;
}
