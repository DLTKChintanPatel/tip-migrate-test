// LINT_TAG 39732EBA7EF98664FE5B10AAF120CFD1CAD598D9D21C3BB645E86ABAE2786DA2
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonProperty;
import java.util.List;

/**
 *
 * @author mwi
 */
public class HostToQAOptions {
    //Public properties only; don't generate getter/setters
    
    @JsonProperty("CreateMatchingOperation")
    public Boolean createMatchingOperation;
    
    @JsonProperty("ActivateWorkOrderSNAssign")
    public Boolean activateWorkOrderSNAssign;
    
    @JsonProperty("NoOfDaysToPurge")
    public int noOfDaysToPurge;
    
    @JsonProperty("ActivateWOPickList")
    public Boolean activateWOPickList;
    
    @JsonProperty("ActivateWOBOM")
    public Boolean activateWOBOM;
    
    @JsonProperty("ActivateWORouting")
    public Boolean activateWORouting;
    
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
    
    @JsonProperty("ActivateWoRouteEmail")
    public String activateWoRouteEmail;
    
    @JsonProperty("EmailTemplateWoRoute")
    public String emailTemplateWoRoute;

    @JsonProperty("IntWithActiveDirectory")
    public String intWithActiveDirectory;

    @JsonProperty("ActiveDirectoryConfigurationObj")
    public ActiveDirectoryConfigurationObj activeDirectoryConfigurationObj;

    @JsonProperty("ActiveDirDatabaseFieldMapForPersonnel")
    public List<ActiveDirectoryAndDatabaseFieldMap> activeDirDatabaseFieldMapForPersonnel;

    @JsonProperty("SubInventories")
    public String subInventories;
}
