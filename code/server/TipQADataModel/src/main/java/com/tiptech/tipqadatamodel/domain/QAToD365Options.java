package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonProperty;

import java.util.List;

public class QAToD365Options {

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
    @JsonProperty("MfgOperationCompletion")
    public Boolean mfgOperationCompletion;

    @JsonProperty("QCOperationCompletion")
    public Boolean qcOperationCompletion;

    @JsonProperty("WorkOrderSNAssign")
    public Boolean workOrderSNAssign;

    @JsonProperty("NLCharsForOrgFilter")
    public Integer NLCharsForOrgFilter;

    @JsonProperty("TraceabilityAssignment")
    public Boolean traceabilityAssignment;

}
