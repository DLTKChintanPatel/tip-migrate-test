// LINT_TAG 687358C4CC18403A18FDB632EEBED74E7E7F03CE6EDE235B86ADC3175214F110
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

    //Above field came from legacy and web does not need it

    @JsonProperty("SAPSystems")
    public List<SAPSystems> sapSystems;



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

    @JsonProperty("plantCodes")
    public String plantCodes;

    @JsonProperty("vendorOrganizationList")
    public List<VendorOrganizationList> vendorOrganizationLists;

    @JsonProperty("companyCodes")
    public String companyCodes;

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

}
