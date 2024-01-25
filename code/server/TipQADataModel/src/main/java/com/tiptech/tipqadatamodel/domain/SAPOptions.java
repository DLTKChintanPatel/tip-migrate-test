// LINT_TAG AE8AAEE6CE34CC83C6A30C1D40627A593FB2092B0F51E679FBE8DD5A09581B33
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
public class SAPOptions {
    
    //Public properties only; don't generate getter/setters

    //Following fields came from legacy and web does not need it

    @JsonProperty("CurrentSystemId")
    public int currentSystemId;

    @JsonProperty("CurrentSystem")
    public String currentSystem;

    @JsonProperty("SAPSystems")
    public List<SAPSystems> sapSystems;

    //Above field came from legacy and web does not need it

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

    @JsonProperty("purchaseType")
    public String purchaseType;

    @JsonProperty("bomCategoryTypes")
    public String bomCategoryTypes;

    @JsonProperty("itemMasterAllowablePlants")
    public String itemMasterAllowablePlants;

    @JsonProperty("workCenterAllowablePlants")
    public String workCenterAllowablePlants;

    @JsonProperty("poLineAllowablePlants")
    public String poLineAllowablePlants;

    @JsonProperty("poLineAllowableCompanyCodes")
    public String poLineAllowableCompanyCodes;

    @JsonProperty("vendorPurchasingOrganization")
    public String vendorPurchasingOrganization;

    @JsonProperty("vendorAllowableCompanyCodes")
    public String vendorAllowableCompanyCodes;

    @JsonProperty("customerAllowableCompanyCodes")
    public String customerAllowableCompanyCodes;

    @JsonProperty("projectAllowablePlants")
    public String projectAllowablePlants;

    @JsonProperty("bomAllowablePlants")
    public String bomAllowablePlants;

    @JsonProperty("receiverAllowablePlants")
    public String receiverAllowablePlants;

    @JsonProperty("inventoryAllowablePlants")
    public String inventoryAllowablePlants;

    @JsonProperty("workOrderAllowablePlants")
    public String workOrderAllowablePlants;

    @JsonProperty("workOrderOrderTypes")
    public String workOrderOrderTypes;

    @JsonProperty("routingAllowablePlants")
    public String routingAllowablePlants;

    @JsonProperty("commodityAllowableMaterials")
    public String commodityAllowableMaterials;

    @JsonProperty("receiverAllowableMovementTypes")
    public String receiverAllowableMovementTypes;

    @JsonProperty("commodityLanguage")
    public String commodityLanguage;

    @JsonProperty("itemMasterLanguage")
    public String itemMasterLanguage;

    @JsonProperty("allowAblePersonnelNumber")
    public String allowAblePersonnelNumber;

    @JsonProperty("repairOrderAllowablePlants")
    public String repairOrderAllowablePlants;

    @JsonProperty("repairOrderOrderTypes")
    public String repairOrderOrderTypes;

    @JsonProperty("ActivateWorkOrderPickList")
    public Boolean activateWorkOrderPickList;

    @JsonProperty("ActivateWOBOM")
    public Boolean activateWOBOM;

    @JsonProperty("ActivateWORouting")
    public Boolean activateWORouting;

    @JsonProperty("ActivateWOCustomer")
    public Boolean activateWOCustomer;

    @JsonProperty("allowablePersonnelType")
    public String allowablePersonnelType;

    @JsonProperty("sapAgentServiceNames")
    public SAPAgentServiceName sapAgentServiceNames = new SAPAgentServiceName();
}
