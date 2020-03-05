// LINT_TAG 7420DE6805452212296562CFE4C2A3CDB0E8A4AA88F49767BBDC107868350892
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
 * @author mob
 */
public class OracleToQAOptions {
    
    //Public properties only; don't generate getter/setters
    @JsonProperty("Contract")
    public String contract;

    @JsonProperty("Project")
    public String project;

    @JsonProperty("ParentBU")
    public String parentBU;
    
    @JsonProperty("StartDate")
    public String startDate;
    
    @JsonProperty("ProjTblName")
    public String projTblName;
    
    @JsonProperty("CustSitePhoneType")
    public String custSitePhoneType;
    
    @JsonProperty("CustSiteFaxType")
    public String custSiteFaxType;
    
    @JsonProperty("CustSiteContactPhoneType")
    public String custSiteContactPhoneType;
    
    @JsonProperty("CustSiteContactFaxType")
    public String custSiteContactFaxType;
    
    @JsonProperty("PrefixReceiver")
    public Boolean prefixReceiver;
    
    @JsonProperty("AttachmentCategories")
    public String attachmentCategories;
    
    @JsonProperty("AttachmentTitleFilter")
    public String attachmentTitleFilter;
    
    @JsonProperty("SubstitutePartNumber")
    public String substitutePartNumber;
    
    @JsonProperty("RepairTypes")
    public String repairTypes;
    
    @JsonProperty("RepairOrderStartDate")
    public String repairOrderStartDate;
    
    @JsonProperty("ExplodeBOM")
    public Boolean explodeBOM;
    
    @JsonProperty("SNAssignFrom")
    public int snAssignFrom;

    @JsonProperty("SNAssignTransTypeList")
    public List<SNAssignTransTypeList> snAssignTransTypeList;
    
    @JsonProperty("ActivateWorkOrderPickList")
    public Boolean activateWorkOrderPickList;
    
    @JsonProperty("ActivateWOBOM")
    public Boolean activateWOBOM;
    
    @JsonProperty("ActivateWORouting")
    public Boolean activateWORouting;
    
    @JsonProperty("ActivateAttachments")
    public Boolean activateAttachments;
    
    @JsonProperty("AttachmentUsageType")
    public String attachmentUsageType;
    
    @JsonProperty("AttachmentOrganization")
    public String attachmentOrganization;
    
    @JsonProperty("ActivateReceiverDistributions")
    public Boolean activateReceiverDistributions;
    
    @JsonProperty("ActivateRISerials")
    public Boolean activateRISerials;
    
    @JsonProperty("ActivateReceiverInternal")
    public Boolean activateReceiverInternal;
    
    @JsonProperty("EmbeddedSNAssign")
    public Boolean embeddedSNAssign;
    
    @JsonProperty("ActivateWOCustomer")
    public Boolean activateWOCustomer;
    
    @JsonProperty("MasterItemOrganization")
    public String masterItemOrganization;
    
    @JsonProperty("HostProfileName")
    public String hostProfileName;
    
    @JsonProperty("CommCode")
    public String commCode;

    @JsonProperty("ASL")
    public String asl;

    @JsonProperty("OrganizationID")
    public String organizationID;
    
    @JsonProperty("CombineReceivers")
    public Boolean CombineReceivers;
    
//    //@JsonIgnoreProperties(ignoreUnknown=true)
//    //@JsonIgnore
//    public InterfaceAgentOptions interfaceAgentOptions;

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

    @JsonProperty("SubInventories")
    public String subInventories;

    @JsonProperty("CommonStockPlanningGrp")
    public String commonStockPlanningGrp;
    
    @JsonProperty("ActivateWoRouteEmail")
    public String activateWoRouteEmail;
    
    @JsonProperty("EmailTemplateWoRoute")
    public String emailTemplateWoRoute;
     
    @Override
    public String toString() {
        return "OracleToQAOptions{" + "project=" + project + ", parentBU=" + parentBU + ", startDate=" + startDate
                + ", projTblName=" + projTblName + ", custSitePhoneType=" + custSitePhoneType + ", custSiteFaxType="
                + custSiteFaxType + ", custSiteContactPhoneType=" + custSiteContactPhoneType
                + ", custSiteContactFaxType=" + custSiteContactFaxType + ", prefixReceiver="
                + prefixReceiver + ", attachmentCategories=" + attachmentCategories + ", attachmentTitleFilter="
                + attachmentTitleFilter + ", substitutePartNumber=" + substitutePartNumber + ", repairTypes="
                + repairTypes + ", repairOrderStartDate=" + repairOrderStartDate + ", explodeBOM=" + explodeBOM
                + ", snAssignFrom=" + snAssignFrom + ", snAssignTransTypeList=" + snAssignTransTypeList
                + ", activateWorkOrderPickList=" + activateWorkOrderPickList + ", activateWOBOM=" + activateWOBOM
                + ", activateWORouting=" + activateWORouting + ", activateAttachments=" + activateAttachments
                + ", attachmentUsageType=" + attachmentUsageType + ", attachmentOrganization="
                + attachmentOrganization + ", activateReceiverDistributions=" + activateReceiverDistributions
                + ", activateRISerials=" + activateRISerials + ", activateReceiverInternal="
                + activateReceiverInternal + ", embeddedSNAssign=" + embeddedSNAssign + ", activateWOCustomer="
                + activateWOCustomer + ", masterItemOrganization=" + masterItemOrganization + ", hostProfileName="
                + hostProfileName + ", commCode=" + commCode + ", organizationID=" + organizationID
                + ", CombineReceivers=" + CombineReceivers + ", subInventories="+ subInventories 
                + ", ActivateWoRouteEmail=" + activateWoRouteEmail + ", EmailTemplateWoRoute=" + emailTemplateWoRoute
                + ", commonStockPlanningGrp=" + commonStockPlanningGrp + '}';
    }

}
