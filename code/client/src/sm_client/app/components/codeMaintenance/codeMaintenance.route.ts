import { Routes } from "@angular/router";

export const CodeMaintenanceRoute: Routes = [{
    path: "",
    loadComponent: () => import('./codeMaintenance.component').then(m => m.CodeMaintenanceComponent),
    children: [
        {
            path: '',
            redirectTo: 'action',
            pathMatch: 'full'
        },
        {
            path: 'action',
            loadChildren: () => import('./action/action.route').then(m => m.ActionRoute)
        },
        {
            path: 'apprreject',
            loadChildren: () => import('./apprReject/apprReject.route').then(m => m.ApprRejectRoute)
        },
        {
            path: 'assetfamily',
            loadComponent: () => import('./assetFamily/assetFamily.component').then(m => m.AssetFamily),
            children: [
                {
                    path: '',
                    redirectTo: 'assetfamilyquery',
                    pathMatch: 'full'
                },
                {
                    path: 'assetfamilyquery',
                    loadComponent: () => import('./assetFamily/assetFamilyQuery/assetFamilyQuery.component').then(m => m.AssetFamilyQuery)
                },
                {
                    path: 'assetfamilylist',
                    loadComponent: () => import('./assetFamily/assetFamilyList/assetFamilyList.component').then(m => m.AssetFamilyList)
                },
                {
                    path: 'assetfamilyformview',
                    loadComponent: () => import('./assetFamily/assetFamilyFormView/assetFamilyFormView.component').then(m => m.AssetFamilyFormView)
                }
            ]
        },
        {
            path: 'gtassethistory',
            loadComponent: () => import('./gtAssetHistory/gtAssetHistory.component').then(m => m.GtAssetHistory)
        },
        {
            path: 'gtassetscurrentlyinuse',
            loadComponent: () => import('./gtAssetsCurrentlyInUse/gtAssetsCurrentlyInUse.component').then(m => m.GtAssetsCurrentlyInUse)
        },
        {
            path: 'gtcalibrationhistory',
            loadComponent: () => import('./gtCalibrationHistory/gtCalibrationHistory.component').then(m => m.GtCalibrationHistory)
        },
        {
            path: 'gtcalibrationschedule',
            loadComponent: () => import('./gtCalibrationSchedule/gtCalibrationSchedule.component').then(m => m.GtCalibrationSchedule)
        },
        {
            path: 'gtcertificationletter',
            loadComponent: () => import('./gtCertificationLetter/gtCertificationLetter.component').then(m => m.GtCertificationLetter)
        },
        {
            path: 'gtinactivetools',
            loadComponent: () => import('./gtInactiveTools/gtInactiveTools.component').then(m => m.GtInactiveTools)
        },
        {
            path: 'gtoverdueassets',
            loadComponent: () => import('./gtOverdueAssets/gtOverdueAssets.component').then(m => m.GtOverdueAssets)
        },
        {
            path: 'gtpmhistory',
            loadComponent: () => import('./gtPmHistory/gtPmHistory.component').then(m => m.GtPmHistory)
        },
        {
            path: 'gtpmschedule',
            loadComponent: () => import('./gtPMSchedule/gtPMSchedule.component').then(m => m.GtPMSchedule)
        },
        {
            path: 'gtreprintreceipts',
            loadComponent: () => import('./gtReprintReceipts/gtReprintReceipts.component').then(m => m.GtReprintReceipts)
        },
        {
            path: 'assetcategory',
            loadComponent: () => import('./assetCategory/assetCategory.component').then(m => m.AssetCategory),
            children: [
                {
                    path: '',
                    redirectTo: 'assetcategoryquery',
                    pathMatch: 'full'
                },
                {
                    path: 'assetcategoryquery',
                    loadComponent: () => import('./assetCategory/assetCategoryQuery/assetCategoryQuery.component').then(m => m.AssetCategoryQuery)
                },
                {
                    path: 'assetcategorylist',
                    loadComponent: () => import('./assetCategory/assetCategoryList/assetCategoryList.component').then(m => m.AssetCategoryList)
                },
                {
                    path: 'assetcategoryformview',
                    loadComponent: () => import('./assetCategory/assetCategoryFormView/assetCategoryFormView.component').then(m => m.AssetCategoryFormView)
                }
            ]
        },
        {
            path: 'assetclassification',
            loadComponent: () => import('./assetClassification/assetClassification.component').then(m => m.AssetClassification),
            children: [
                {
                    path: '',
                    redirectTo: 'assetclassificationquery',
                    pathMatch: 'full'
                },
                {
                    path: 'assetclassificationquery',
                    loadComponent: () => import('./assetClassification/assetClassificationQuery/assetClassificationQuery.component').then(m => m.AssetClassificationQuery)
                },
                {
                    path: 'assetclassificationlist',
                    loadComponent: () => import('./assetClassification/assetClassificationList/assetClassificationList.component').then(m => m.AssetClassificationList)
                },
                {
                    path: 'assetclassificationformview',
                    loadComponent: () => import('./assetClassification/assetClassificationFormView/assetClassificationFormView.component').then(m => m.AssetClassificationFormView)
                }
            ]
        },
        {
            path: 'assetcriticalitycode',
            loadComponent: () => import('./assetCriticalitycode/assetCriticalityCode.component').then(m => m.AssetCriticalityCode),
            children: [
                {
                    path: '',
                    redirectTo: 'assetcriticalitycodequery',
                    pathMatch: 'full'
                },
                {
                    path: 'assetcriticalitycodequery',
                    loadComponent: () => import('./assetCriticalitycode/assetCriticalitycodeQuery/assetCriticalityCodeQuery.component').then(m => m.AssetCriticalityCodeQuery)
                },
                {
                    path: 'assetcriticalitycodelist',
                    loadComponent: () => import('./assetCriticalitycode/assetCriticalitycodeList/assetCriticalityCodeList.component').then(m => m.AssetCriticalityCodeList)
                },
                {
                    path: 'assetcriticalitycodeformview',
                    loadComponent: () => import('./assetCriticalitycode/assetCriticalitycodeFormView/assetCriticalityCodeFormView.component').then(m => m.AssetCriticalityCodeFormView)
                }
            ]
        },
        {
            path: 'assetlimitation',
            loadComponent: () => import('./assetLimitation/assetLimitation.component').then(m => m.AssetLimitation),
            children: [
                {
                    path: '',
                    redirectTo: 'assetlimitationquery',
                    pathMatch: 'full'
                },
                {
                    path: 'assetlimitationquery',
                    loadComponent: () => import('./assetLimitation/assetLimitationQuery/assetLimitationQuery.component').then(m => m.AssetLimitationQuery)
                },
                {
                    path: 'assetlimitationlist',
                    loadComponent: () => import('./assetLimitation/assetLimitationList/assetLimitationList.component').then(m => m.AssetLimitationList)
                },
                {
                    path: 'assetlimitationformview',
                    loadComponent: () => import('./assetLimitation/assetLimitationFormView/assetLimitationFormView.component').then(m => m.AssetLimitationFormView)
                }
            ]
        },
        {
            path: 'assetstatus',
            loadComponent: () => import('./assetStatus/assetStatus.component').then(m => m.AssetStatus),
            children: [
                {
                    path: '',
                    redirectTo: 'assetstatusquery',
                    pathMatch: 'full'
                },
                {
                    path: 'assetstatusquery',
                    loadComponent: () => import('./assetStatus/assetStatusQuery/assetStatusQuery.component').then(m => m.AssetStatusQuery)
                },
                {
                    path: 'assetstatuslist',
                    loadComponent: () => import('./assetStatus/assetStatusList/assetStatusList.component').then(m => m.AssetStatusList)
                },
                {
                    path: 'assetstatusformview',
                    loadComponent: () => import('./assetStatus/assetStatusFormView/assetStatusFormView.component').then(m => m.AssetStatusFormView)
                }
            ]
        },
        {
            path: 'binlocation',
            loadChildren: () => import('./binLocation/binLocation.route').then(m => m.BinLocationRoute)
        },
        {
            path: 'defectcode',
            loadComponent: () => import('./defectCode/defectCode.component').then(m => m.DefectCode),
            children: [
                {
                    path: '',
                    redirectTo: 'defectcodequery',
                    pathMatch: 'full'
                },
                {
                    path: 'defectcodequery',
                    loadComponent: () => import('./defectCode/defectCodeQuery/defectCodeQuery.component').then(m => m.DefectCodeQuery)
                },
                {
                    path: 'defectcodelist',
                    loadComponent: () => import('./defectCode/defectCodeList/defectCodeList.component').then(m => m.DefectCodeList)
                },
                {
                    path: 'defectcodeformview',
                    loadComponent: () => import('./defectCode/defectCodeFormView/defectCodeFormView.component').then(m => m.DefectCodeFormView)
                }
            ]
        },
        {
            path: 'dispositioncode',
            loadChildren: () => import('./dispositionCode/dispositionCode.route').then(m => m.dispositionCodeRoute)
        },
        {
            path: 'causecode',
            loadChildren: () => import('./causeCode/causeCode.route').then(m => m.CauseCodeRoute)
        },
        {
            path: 'commoditycode',
            loadChildren: () => import('./commodityCode/commodityCode.route').then(m => m.CommodityCodeRoute)
        },
        {
            path: 'complaintcode',
            loadChildren: () => import('./complaintCode/complaintCode.route').then(m => m.ComplaintCodeRoute)
        },
        {
            path: 'criteriaclassification',
            loadComponent: () => import('./criteriaClassification/criteriaClassification.component').then(m => m.CriteriaClassification),
            children: [
                {
                    path: '',
                    redirectTo: 'criteriaclassificationquery',
                    pathMatch: 'full'
                },
                {
                    path: 'criteriaclassificationquery',
                    loadComponent: () => import('./criteriaClassification/criteriaClassificationQuery/criteriaClassificationQuery.component').then(m => m.CriteriaClassificationQuery)
                },
                {
                    path: 'criteriaclassificationlist',
                    loadComponent: () => import('./criteriaClassification/criteriaClassificationList/criteriaClassificationList.component').then(m => m.CriteriaClassificationList)
                },
                {
                    path: 'criteriaclassificationformview',
                    loadComponent: () => import('./criteriaClassification/criteriaClassificationFormView/criteriaClassificationFormView.component').then(m => m.CriteriaClassificationFormView)
                }
            ]
        },
        {
            path: 'criteriastatus',
            loadComponent: () => import('./criteriaStatus/criteriaStatus.component').then(m => m.CriteriaStatus),
            children: [
                {
                    path: '',
                    redirectTo: 'criteriastatusquery',
                    pathMatch: 'full'
                },
                {
                    path: 'criteriastatusquery',
                    loadComponent: () => import('./criteriaStatus/criteriaStatusQuery/criteriaStatusQuery.component').then(m => m.CriteriaStatusQuery)
                },
                {
                    path: 'criteriastatuslist',
                    loadComponent: () => import('./criteriaStatus/criteriaStatusList/criteriaStatusList.component').then(m => m.CriteriaStatusList)
                },
                {
                    path: 'criteriastatusformview',
                    loadComponent: () => import('./criteriaStatus/criteriaStatusFormView/criteriaStatusFormView.component').then(m => m.CriteriaStatusFormView)
                }
            ]
        },
        {
            path: 'customermaster',
            loadComponent: () => import('./customerMaster/customerMaster.component').then(m => m.CustomerMaster),
            children: [
                {
                    path: '',
                    redirectTo: 'customermasterquery',
                    pathMatch: 'full'
                },
                {
                    path: 'customermasterquery',
                    loadComponent: () => import('./customerMaster/customerMasterQuery/customerMasterQuery.component').then(m => m.CustomerMasterQuery)
                },
                {
                    path: 'customermasterlist',
                    loadComponent: () => import('./customerMaster/customerMasterList/customerMasterList.component').then(m => m.CustomerMasterList)
                },
                {
                    path: 'customermastergeneral',
                    loadComponent: () => import('./customerMaster/customerMasterGeneral/customerMasterGeneral.component').then(m => m.CustomerMasterGeneral)
                },
                {
                    path: 'customermasteraddress',
                    loadComponent: () => import('./customerMaster/customerMasterAddress/customerMasterAddress.component').then(m => m.CustomerMasterAddress)
                },
                {
                    path: 'customermastercontact',
                    loadComponent: () => import('./customerMaster/customerMasterContact/customerMasterContact.component').then(m => m.CustomerMasterContact)
                },
                {
                    path: 'customermasterpartnumber',
                    loadComponent: () => import('./customerMaster/customerMasterPartNumber/customerMasterPartNumber.component').then(m => m.CustomerMasterPartNumber)
                }
            ]
        },
        {
            path: 'datasegment',
            loadComponent: () => import('./dataSegment/dataSegment.component').then(m => m.DataSegment),
            children: [
                {
                    path: '',
                    redirectTo: 'datasegmentquery',
                    pathMatch: 'full'
                },
                {
                    path: 'datasegmentquery',
                    loadComponent: () => import('./dataSegment/dataSegmentQuery/dataSegmentQuery.component').then(m => m.DataSegmentQuery)
                },
                {
                    path: 'datasegmentlist',
                    loadComponent: () => import('./dataSegment/dataSegmentList/dataSegmentList.component').then(m => m.DataSegmentList)
                },
                {
                    path: 'datasegmentdetail',
                    loadComponent: () => import('./dataSegment/dataSegmentDetail/dataSegmentDetail.component').then(m => m.DataSegmentDetail)
                }
            ]
        },
        {
            path: 'defectlocation',
            loadComponent: () => import('./defectLocation/defectLocation.component').then(m => m.DefectLocation),
            children: [
                {
                    path: '',
                    redirectTo: 'defectlocationquery',
                    pathMatch: 'full'
                },
                {
                    path: 'defectlocationquery',
                    loadComponent: () => import('./defectLocation/defectLocationQuery/defectLocationQuery.component').then(m => m.DefectLocationQuery)
                },
                {
                    path: 'defectlocationlist',
                    loadComponent: () => import('./defectLocation/defectLocationList/defectLocationList.component').then(m => m.DefectLocationList)
                },
                {
                    path: 'defectlocationformview',
                    loadComponent: () => import('./defectLocation/defectLocationFormView/defectLocationFormView.component').then(m => m.DefectLocationFormView)
                }
            ]
        },
        {
            path: 'designauthority',
            loadComponent: () => import('./designAuthority/designAuthority.component').then(m => m.DesignAuthority),
            children: [
                {
                    path: '',
                    redirectTo: 'designauthorityquery',
                    pathMatch: 'full'
                },
                {
                    path: 'designauthorityquery',
                    loadComponent: () => import('./designAuthority/designAuthorityQuery/designAuthorityQuery.component').then(m => m.DesignAuthorityQuery)
                },
                {
                    path: 'designauthoritylist',
                    loadComponent: () => import('./designAuthority/designAuthorityList/designAuthorityList.component').then(m => m.DesignAuthorityList)
                },
                {
                    path: 'designauthorityformview',
                    loadComponent: () => import('./designAuthority/designAuthorityFormView/designAuthorityFormView.component').then(m => m.DesignAuthorityFormView)
                }
            ]
        },
        {
            path: 'endusepartmodel',
            loadComponent: () => import('./endUsePartModel/endUsePartModel.component').then(m => m.EndUsePartModel),
            children: [
                {
                    path: '',
                    redirectTo: 'endusepartmodelquery',
                    pathMatch: 'full'
                },
                {
                    path: 'endusepartmodelquery',
                    loadComponent: () => import('./endUsePartModel/endUsePartModelQuery/endUsePartModelQuery.component').then(m => m.EndUsePartModelQuery)
                },
                {
                    path: 'endusepartmodellist',
                    loadComponent: () => import('./endUsePartModel/endUsePartModelList/endUsePartModelList.component').then(m => m.EndUsePartModelList)
                },
                {
                    path: 'endusepartmodelformview',
                    loadComponent: () => import('./endUsePartModel/endUsePartModelFormView/endUsePartModelFormView.component').then(m => m.EndUsePartModelFormView)
                }
            ]
        },
        {
            path: 'factorycode',
            loadComponent: () => import('./factoryCode/factoryCode.component').then(m => m.FactoryCode),
            children: [
                {
                    path: '',
                    redirectTo: 'factorycodequery',
                    pathMatch: 'full'
                },
                {
                    path: 'factorycodequery',
                    loadComponent: () => import('./factoryCode/factoryCodeQuery/factoryCodeQuery.component').then(m => m.FactoryCodeQuery)
                },
                {
                    path: 'factorycodelist',
                    loadComponent: () => import('./factoryCode/factoryCodeList/factoryCodeList.component').then(m => m.FactoryCodeList)
                },
                {
                    path: 'factorycodeformview',
                    loadComponent: () => import('./factoryCode/factoryCodeFormView/factoryCodeFormView.component').then(m => m.FactoryCodeFormView)
                }
            ]
        },
        {
            path: 'findingcode',
            loadComponent: () => import('./findingCode/findingCode.component').then(m => m.FindingCode),
            children: [
                {
                    path: '',
                    redirectTo: 'findingcodequery',
                    pathMatch: 'full'
                },
                {
                    path: 'findingcodequery',
                    loadComponent: () => import('./findingCode/findingCodeQuery/findingCodeQuery.component').then(m => m.FindingCodeQuery)
                },
                {
                    path: 'findingcodelist',
                    loadComponent: () => import('./findingCode/findingCodeList/findingCodeList.component').then(m => m.FindingCodeList)
                },
                {
                    path: 'findingcodeformview',
                    loadComponent: () => import('./findingCode/findingCodeFormView/findingCodeFormView.component').then(m => m.FindingCodeFormView)
                }
            ]
        },
        {
            path: 'fracasidentifier',
            loadComponent: () => import('./fracas/fracas.component').then(m => m.Fracas),
            children: [
                {
                    path: '',
                    redirectTo: 'fracasidentifierquery',
                    pathMatch: 'full'
                },
                {
                    path: 'fracasidentifierquery',
                    loadComponent: () => import('./fracas/fracasQuery/fracasQuery.component').then(m => m.FracasQuery)
                },
                {
                    path: 'fracasidentifierlist',
                    loadComponent: () => import('./fracas/fracasList/fracasList.component').then(m => m.FracasList)
                },
                {
                    path: 'fracasidentifierformview',
                    loadComponent: () => import('./fracas/fracasFormView/fracasFormView.component').then(m => m.FracasFormView)
                }
            ]
        },
        {
            path: 'inspectionlevel',
            loadChildren: () => import('./inspectionLevel/inspectionLevel.route').then(m => m.InspectionLevelRoute)
        },
        {
            path: 'itemmaster',
            loadComponent: () => import('./itemMaster/itemMaster.component').then(m => m.ItemMaster),
            children: [
                {
                    path: '',
                    redirectTo: 'itemmasterquery',
                    pathMatch: 'full'
                },
                {
                    path: 'itemmasterquery',
                    loadComponent: () => import('./itemMaster/itemMasterQuery/itemMasterQuery.component').then(m => m.ItemMasterQuery)
                },
                {
                    path: 'itemmasterlist',
                    loadComponent: () => import('./itemMaster/itemMasterList/itemMasterList.component').then(m => m.ItemMasterList)
                },
                {
                    path: 'itemmasterpartnumber',
                    loadComponent: () => import('./itemMaster/itemMasterPartNumber/itemMasterPartNumber.component').then(m => m.ItemMasterPartNumber)
                },
                {
                    path: 'itemmastercontrol',
                    loadComponent: () => import('./itemMaster/itemMasterControl/itemMasterControl.component').then(m => m.ItemMasterControl)
                },
                {
                    path: 'itemmasteralternateparts',
                    loadComponent: () => import('./itemMaster/itemMasterAlternateParts/itemMasterAlternateParts.component').then(m => m.ItemMasterAlternateParts)
                },
                {
                    path: 'itemmasterintegration',
                    loadComponent: () => import('./itemMaster/itemMasterIntegration/itemMasterIntegration.component').then(m => m.ItemMasterIntegration)
                },
                {
                    path: 'itemmasteropportunitycount',
                    loadComponent: () => import('./itemMaster/itemMasterOpportunityCount/itemMasterOpportunityCount.component').then(m => m.ItemMasterOpportunityCount)
                },
                {
                    path: 'itemmasterrelatedsegments',
                    loadComponent: () => import('./itemMaster/itemMasterRelatedSegments/itemMasterRelatedSegments.component').then(m => m.ItemMasterRelatedSegments)
                },
                {
                    path: 'itemmastersncontrol',
                    loadComponent: () => import('./itemMaster/itemMasterSnControl/itemMasterSnControl.component').then(m => m.ItemMasterSnControl)
                }
            ]
        },
        {
            path: 'machinecode',
            loadComponent: () => import('./machineCode/machineCode.component').then(m => m.MachineCode),
            children: [
                {
                    path: '',
                    redirectTo: 'machinecodequery',
                    pathMatch: 'full'
                },
                {
                    path: 'machinecodequery',
                    loadComponent: () => import('./machineCode/machineCodeQuery/machineCodeQuery.component').then(m => m.MachineCodeQuery)
                },
                {
                    path: 'machinecodelist',
                    loadComponent: () => import('./machineCode/machineCodeList/machineCodeList.component').then(m => m.MachineCodeList)
                },
                {
                    path: 'machinecodeformview',
                    loadComponent: () => import('./machineCode/machineCodeFormView/machineCodeFormView.component').then(m => m.MachineCodeFormView)
                }
            ]
        },
        {
            path: 'manufacturer',
            loadChildren: () => import("./manufacturer/manufacturer.route").then(m => m.ManufacturerRoute)
        },
        {
            path: 'partcriticalitycode',
            loadComponent: () => import('./partCriticalityCode/partCriticalityCode.component').then(m => m.PartCriticalityCode),
            children: [
                {
                    path: '',
                    redirectTo: 'partcriticalitycodequery',
                    pathMatch: 'full'
                },
                {
                    path: 'partcriticalitycodequery',
                    loadComponent: () => import('./partCriticalityCode/partCriticalityCodeQuery/partCriticalityCodeQuery.component').then(m => m.PartCriticalityCodeQuery)
                },
                {
                    path: 'partcriticalitycodelist',
                    loadComponent: () => import('./partCriticalityCode/partCriticalityCodeList/partCriticalityCodeList.component').then(m => m.PartCriticalityCodeList)
                },
                {
                    path: 'partcriticalitycodeformview',
                    loadComponent: () => import('./partCriticalityCode/partCriticalityCodeFormView/partCriticalityCodeFormView.component').then(m => m.PartCriticalityCodeFormView)
                }
            ]
        },
        {
            path: 'partgroup',
            loadComponent: () => import('./partGroup/partGroup.component').then(m => m.PartGroup),
            children: [
                {
                    path: '',
                    redirectTo: 'partgroupquery',
                    pathMatch: 'full'
                },
                {
                    path: 'partgroupquery',
                    loadComponent: () => import('./partGroup/partGroupQuery/partGroupQuery.component').then(m => m.PartGroupQuery)
                },
                {
                    path: 'partgrouplist',
                    loadComponent: () => import('./partGroup/partGroupList/partGroupList.component').then(m => m.PartGroupList)
                },
                {
                    path: 'partgroupformview',
                    loadComponent: () => import('./partGroup/partGroupFormView/partGroupFormView.component').then(m => m.PartGroupFormView)
                }
            ]
        },
        {
            path: 'processcode',
            loadComponent: () => import('./processCode/processCode.component').then(m => m.ProcessCode),
            children: [
                {
                    path: '',
                    redirectTo: 'processcodequery',
                    pathMatch: 'full'
                },
                {
                    path: 'processcodequery',
                    loadComponent: () => import('./processCode/processCodeQuery/processCodeQuery.component').then(m => m.ProcessCodeQuery)
                },
                {
                    path: 'processCodeList',
                    loadComponent: () => import('./processCode/processCodeList/processCodeList.component').then(m => m.ProcessCodeList)
                },
                {
                    path: 'processcodeformview',
                    loadComponent: () => import('./processCode/processCodeFormView/processCodeFormView.component').then(m => m.ProcessCodeFormView)
                }
            ]
        },
        {
            path: 'productgroup',
            loadComponent: () => import('./productGroup/productGroup.component').then(m => m.ProductGroup),
            children: [
                {
                    path: '',
                    redirectTo: 'productgroupquery',
                    pathMatch: 'full'
                },
                {
                    path: 'productgroupquery',
                    loadComponent: () => import('./productGroup/productGroupQuery/productGroupQuery.component').then(m => m.ProductGroupQuery)
                },
                {
                    path: 'productgrouplist',
                    loadComponent: () => import('./productGroup/productGroupList/productGroupList.component').then(m => m.ProductGroupList)
                },
                {
                    path: 'productgroupformview',
                    loadComponent: () => import('./productGroup/productGroupFormView/productGroupFormView.component').then(m => m.ProductGroupFormView)
                }
            ]
        },
        {
            path: 'productsubgroup',
            loadComponent: () => import('./productSubGroup/productSubgroup.component').then(m => m.ProductSubgroup),
            children: [
                {
                    path: '',
                    redirectTo: 'productsubgroupquery',
                    pathMatch: 'full'
                },
                {
                    path: 'productsubgroupquery',
                    loadComponent: () => import('./productSubGroup/productSubgroupQuery/productSubgroupQuery.component').then(m => m.ProductSubgroupQuery)
                },
                {
                    path: 'productsubgrouplist',
                    loadComponent: () => import('./productSubGroup/productSubgroupList/productSubgroupList.component').then(m => m.ProductSubgroupList)
                },
                {
                    path: 'productsubgroupformview',
                    loadComponent: () => import('./productSubGroup/productSubgroupFormView/productSubgroupFormView.component').then(m => m.ProductSubgroupFormView)
                }
            ]
        },
        {
            path: 'project',
            loadChildren: () => import('./project/project.route').then(m => m.ProjectRoute)
        },
        {
            path: 'programcode',
            loadComponent: () => import('./programCode/programCode.component').then(m => m.ProgramCode),
            children: [
                {
                    path: '',
                    redirectTo: 'programcodequery',
                    pathMatch: 'full'
                },
                {
                    path: 'programcodequery',
                    loadComponent: () => import('./programCode/programCodeQuery/programCodeQuery.component').then(m => m.ProgramCodeQuery)
                },
                {
                    path: 'programcodelist',
                    loadComponent: () => import('./programCode/programCodeList/programCodeList.component').then(m => m.ProgramCodeList)
                },
                {
                    path: 'programcodeformview',
                    loadComponent: () => import('./programCode/programCodeFormView/programCodeFormView.component').then(m => m.ProgramCodeFormView)
                }
            ]
        },
        {
            path: 'recordlock',
            loadComponent: () => import('./recordlock/recordLock.component').then(m => m.RecordLock),
            children: [
                {
                    path: '',
                    redirectTo: 'recordlockquery',
                    pathMatch: 'full'
                },
                {
                    path: 'recordlockquery',
                    loadComponent: () => import('./recordlock/recordLockQuery/recordLockQuery.component').then(m => m.RecordLockQuery)
                },
                {
                    path: 'recordlocklist',
                    loadComponent: () => import('./recordlock/recordLockList/recordLockList.component').then(m => m.RecordLockList)
                },
                {
                    path: 'recordlockformview',
                    loadComponent: () => import('./recordlock/recordLockFormView/recordLockFormView.component').then(m => m.RecordLockFormView)
                }
            ]
        },
        {
            path: 'repairorder',
            loadComponent: () => import('./repairOrder/repairOrder.component').then(m => m.RepairOrder),
            children: [
                {
                    path: '',
                    redirectTo: 'repairorderquery',
                    pathMatch: 'full'
                },
                {
                    path: 'repairorderquery',
                    loadComponent: () => import('./repairOrder/repairOrderQuery/repairOrderQuery.component').then(m => m.RepairOrderQuery)
                },
                {
                    path: 'repairorderlist',
                    loadComponent: () => import('./repairOrder/repairOrderList/repairOrderList.component').then(m => m.RepairOrderList)
                },
                {
                    path: 'repairorderformview',
                    loadComponent: () => import('./repairOrder/repairOrderFormView/repairOrderFormView.component').then(m => m.RepairOrderFormView)
                },
                {
                    path: 'repairorderworkorders',
                    loadComponent: () => import('./repairOrder/repairOrderWorkOrders/repairOrderWorkOrders.component').then(m => m.RepairOrderWorkOrders)
                }
            ]
        },
        {
            path: 'specificinstruction',
            loadComponent: () => import('./specificInstruction/specificInstruction.component').then(m => m.SpecificInstructionComponent),
            children: [
                {
                    path: '',
                    redirectTo: 'specificinstructionquery',
                    pathMatch: 'full'
                },
                {
                    path: 'specificinstructiondetails',
                    loadComponent: () => import('./specificInstruction/specificInstructionDetails/specificInstructionDetails.component').then(m => m.SpecificInstructionDetailsComponent)
                },
                {
                    path: 'specificinstructionquery',
                    loadComponent: () => import('./specificInstruction/specificInstructionQuery/specificInstructionQuery.component').then(m => m.SpecificInstructionQueryComponent)
                },
                {
                    path: 'specificinstructionlist',
                    loadComponent: () => import('./specificInstruction/specificInstructionList/specificInstructionList.component').then(m => m.SpecificInstructionListComponent)
                },
                {
                    path: 'specificinstructionapprovals',
                    loadComponent: () => import('./specificInstruction/specificInstructionApprovals/specificInstructionApprovals.component').then(m => m.SpecificInstructionApprovalsComponent)
                }
            ]
        },
        {
            path: 'standardtext',
            loadComponent: () => import('./standardText/standardText.component').then(m => m.StandardText),
            children: [
                {
                    path: '',
                    redirectTo: 'standardtextquery',
                    pathMatch: 'full'
                },
                {
                    path: 'standardtextquery',
                    loadComponent: () => import('./standardText/standardTextQuery/standardTextQuery.component').then(m => m.StandardTextQuery)
                },
                {
                    path: 'standardtextlist',
                    loadComponent: () => import('./standardText/standardTextList/standardTextList.component').then(m => m.StandardTextList)
                },
                {
                    path: 'standardtextformview',
                    loadComponent: () => import('./standardText/standardTextFormView/standardTextFormView.component').then(m => m.StandardTextFormView)
                }
            ]
        },
        {
            path: 'standardclosure',
            loadChildren: () => import('./standardClosure/standardClosure.route').then(m => m.standardClosureRoute)
        },
        {
            path: 'standarddisposition',
            loadChildren: () => import('./standardDisposition/standardDisposition.route').then(m => m.standardDispositionRoute)
        },
        {
            path: 'correctiveactioncode',
            loadComponent: () => import('./correctiveActionCode/correctiveActionCode.component').then(m => m.CorrectiveActionCode),
            children: [
                {
                    path: '',
                    redirectTo: 'correctiveactioncodequery',
                    pathMatch: 'full'
                },
                {
                    path: 'correctiveactioncodequery',
                    loadComponent: () => import('./correctiveActionCode/correctiveActionCodeQuery/correctiveActionCodeQuery.component').then(m => m.CorrectiveActionCodeQuery)
                },
                {
                    path: 'correctiveactioncodelist',
                    loadComponent: () => import('./correctiveActionCode/correctiveActionCodeList/correctiveActionCodeList.component').then(m => m.CorrectiveActionCodeList)
                },
                {
                    path: 'correctiveactioncodeformview',
                    loadComponent: () => import('./correctiveActionCode/correctiveActionCodeFormView/correctiveActionCodeFormView.component').then(m => m.CorrectiveActionCodeFormView)
                }
            ]
        },
        {
            path: 'intervaltype',
            loadComponent: () => import('./intervalType/intervalType.component').then(m => m.IntervalType),
            children: [
                {
                    path: '',
                    redirectTo: 'intervaltypequery',
                    pathMatch: 'full'
                },
                {
                    path: 'intervaltypequery',
                    loadComponent: () => import('./intervalType/intervalTypeQuery/intervalTypeQuery.component').then(m => m.IntervalTypeQuery)
                },
                {
                    path: 'intervaltypelist',
                    loadComponent: () => import('./intervalType/intervalTypeList/intervalTypeList.component').then(m => m.IntervalTypeList)
                },
                {
                    path: 'intervaltypeformview',
                    loadComponent: () => import('./intervalType/intervalTypeFormView/intervalTypeFormView.component').then(m => m.IntervalTypeFormView)
                }
            ]
        },
        {
            path: 'locationcode',
            loadComponent: () => import('./locationCode/locationCode.component').then(m => m.LocationCode),
            children: [
                {
                    path: '',
                    redirectTo: 'locationcodequery',
                    pathMatch: 'full'
                },
                {
                    path: 'locationcodequery',
                    loadComponent: () => import('./locationCode/locationCodeQuery/locationCodeQuery.component').then(m => m.LocationCodeQuery)
                },
                {
                    path: 'locationcodelist',
                    loadComponent: () => import('./locationCode/locationCodeList/locationCodeList.component').then(m => m.LocationCodeList)
                },
                {
                    path: 'locationcodeformview',
                    loadComponent: () => import('./locationCode/locationCodeFormView/locationCodeFormView.component').then(m => m.LocationCodeFormView)
                }
            ]
        },
        {
            path: 'mdcategorycode',
            loadChildren: () => import("./mdCategoryCode/mdCategoryCode.route").then(m => m.MdCategoryCodeRoute)
        },
        {
            path: 'procedurecode',
            loadComponent: () => import('./procedureCode/procedureCode.component').then(m => m.ProcedureCode),
            children: [
                {
                    path: '',
                    redirectTo: 'procedurecodequery',
                    pathMatch: 'full'
                },
                {
                    path: 'procedurecodequery',
                    loadComponent: () => import('./procedureCode/procedureCodeQuery/procedureCodeQuery.component').then(m => m.ProcedureCodeQuery)
                },
                {
                    path: 'procedurecodelist',
                    loadComponent: () => import('./procedureCode/procedureCodeList/procedureCodeList.component').then(m => m.ProcedureCodeList)
                },
                {
                    path: 'procedurecodeformview',
                    loadComponent: () => import('./procedureCode/procedureCodeFormView/procedureCodeFormView.component').then(m => m.ProcedureCodeFormView)
                }
            ]
        },
        {
            path: 'repair',
            loadComponent: () => import('./repair/repair.component').then(m => m.Repair),
            children: [
                {
                    path: '',
                    redirectTo: 'repairquery',
                    pathMatch: 'full'
                },
                {
                    path: 'repairquery',
                    loadComponent: () => import('./repair/repairQuery/repairQuery.component').then(m => m.RepairQuery)
                },
                {
                    path: 'repairlist',
                    loadComponent: () => import('./repair/repairList/repairList.component').then(m => m.RepairList)
                },
                {
                    path: 'repairformview',
                    loadComponent: () => import('./repair/repairFormView/repairFormView.component').then(m => m.RepairFormView)
                }
            ]
        },
        {
            path: 'reorderpoint',
            loadComponent: () => import('./reorderPoint/reorderPoint.component').then(m => m.ReorderPoint)
        },
        {
            path: 'stockroom',
            loadComponent: () => import('./stockRoom/stockroom.component').then(m => m.Stockroom),
            children: [
                {
                    path: '',
                    redirectTo: 'stockroomquery',
                    pathMatch: 'full'
                },
                {
                    path: 'stockroomquery',
                    loadComponent: () => import('./stockRoom/stockRoomQuery/stockroomQuery.component').then(m => m.StockroomQuery)
                },
                {
                    path: 'stockroomlist',
                    loadComponent: () => import('./stockRoom/stockRoomList/stockroomList.component').then(m => m.StockroomList)
                },
                {
                    path: 'stockroomformview',
                    loadComponent: () => import('./stockRoom/stockRoomFormView/stockroomFormView.component').then(m => m.StockroomFormView)
                }
            ]
        },
        {
            path: 'stockroomlocation',
            loadComponent: () => import('./stockRoomLocation/stockRoomLocation.component').then(m => m.StockRoomLocation),
            children: [
                {
                    path: '',
                    redirectTo: 'stockroomlocationquery',
                    pathMatch: 'full'
                },
                {
                    path: 'stockroomlocationquery',
                    loadComponent: () => import('./stockRoomLocation/stockRoomLocationQuery/stockRoomLocationQuery.component').then(m => m.StockRoomLocationQuery)
                },
                {
                    path: 'stockroomlocationlist',
                    loadComponent: () => import('./stockRoomLocation/stockRoomLocationList/stockRoomLocationList.component').then(m => m.StockRoomLocationList)
                },
                {
                    path: 'stockroomlocationformview',
                    loadComponent: () => import('./stockRoomLocation/stockRoomLocationFormView/stockRoomLocationFormView.component').then(m => m.StockRoomLocationFormView)
                }
            ]
        },
        {
            path: 'taskcode',
            loadChildren: () => import("./taskCode/taskCode.route").then(m => m.TaskCodeRoute)
        },
        {
            path: 'countrycode',
            loadComponent: () => import('./countryCode/countryCode.component').then(m => m.CountryCode),
            children: [
                {
                    path: '',
                    redirectTo: 'countrycodequery',
                    pathMatch: 'full'
                },
                {
                    path: 'countrycodequery',
                    loadComponent: () => import('./countryCode/countryCodeQuery/countryCodeQuery.component').then(m => m.CountryCodeQuery)
                },
                {
                    path: 'countrycodelist',
                    loadComponent: () => import('./countryCode/countryCodeList/countryCodeList.component').then(m => m.CountryCodeList)
                },
                {
                    path: 'countrycodeformview',
                    loadComponent: () => import('./countryCode/countryCodeFormView/countryCodeFormView.component').then(m => m.CountryCodeFormView)
                }
            ]
        },
        {
            path: 'department',
            loadComponent: () => import('./department/department.component').then(m => m.Department),
            children: [
                {
                    path: '',
                    redirectTo: 'departmentquery',
                    pathMatch: 'full'
                },
                {
                    path: 'departmentquery',
                    loadComponent: () => import('./department/departmentQuery/departmentQuery.component').then(m => m.DepartmentQuery)
                },
                {
                    path: 'departmentlist',
                    loadComponent: () => import('./department/departmentList/departmentList.component').then(m => m.DepartmentList)
                },
                {
                    path: 'departmentformview',
                    loadComponent: () => import('./department/departmentFormView/departmentFormView.component').then(m => m.DepartmentFormView)
                }
            ]
        },
        {
            path: 'exportclassification',
            loadComponent: () => import('./exportClassification/exportClassification.component').then(m => m.ExportClassification),
            children: [
                {
                    path: '',
                    redirectTo: 'exportclassificationquery',
                    pathMatch: 'full'
                },
                {
                    path: 'exportclassificationquery',
                    loadComponent: () => import('./exportClassification/exportClassificationQuery/exportClassificationQuery.component').then(m => m.ExportClassificationQuery)
                },
                {
                    path: 'exportclassificationlist',
                    loadComponent: () => import('./exportClassification/exportClassificationList/exportClassificationList.component').then(m => m.ExportClassificationList)
                },
                {
                    path: 'exportclassificationformview',
                    loadComponent: () => import('./exportClassification/exportClassificationFormView/exportClassificationFormView.component').then(m => m.ExportClassificationFormView)
                }
            ]
        },
        {
            path: 'exportlicense',
            loadComponent: () => import('./exportLicense/exportLicense.component').then(m => m.ExportLicense),
            children: [
                {
                    path: '',
                    redirectTo: 'exportlicensequery',
                    pathMatch: 'full'
                },
                {
                    path: 'exportlicensequery',
                    loadComponent: () => import('./exportLicense/exportLicenseQuery/exportLicenseQuery.component').then(m => m.ExportLicenseQuery)
                },
                {
                    path: 'exportlicenselist',
                    loadComponent: () => import('./exportLicense/exportLicenseList/exportLicenseList.component').then(m => m.ExportLicenseList)
                },
                {
                    path: 'exportlicenseformview',
                    loadComponent: () => import('./exportLicense/exportLicenseFormView/exportLicenseFormView.component').then(m => m.ExportLicenseFormView)
                },
                {
                    path: 'exportlicensepartnumberrel',
                    loadComponent: () => import('./exportLicense/exportLicensePartNumberRel/exportLicensePartNumberRel.component').then(m => m.ExportLicensePartNumberRel)
                },
                {
                    path: 'exportlicenseloginidrel',
                    loadComponent: () => import('./exportLicense/exportLicenseLoginIdRel/exportLicenseLoginIdRel.component').then(m => m.ExportLicenseLoginIdRel)
                },
                {
                    path: 'exportlicensecountrycoderel',
                    loadComponent: () => import('./exportLicense/exportLicenseCountryCodeRel/exportLicenseCountryCodeRel.component').then(m => m.ExportLicenseCountryCodeRel)
                }
            ]
        },
        {
            path: 'subscriptionidentifier',
            loadComponent: () => import('./subscriptionIdentifier/subscriptionIdentifier.component').then(m => m.SubscriptionIdentifier),
            children: [
                {
                    path: '',
                    redirectTo: 'subscriptionidentifierquery',
                    pathMatch: 'full'
                },
                {
                    path: 'subscriptionidentifierquery',
                    loadComponent: () => import('./subscriptionIdentifier/subscriptionIdentifierQuery/subscriptionIdentifierQuery.component').then(m => m.SubscriptionIdentifierQuery)
                },
                {
                    path: 'subscriptionidentifierlist',
                    loadComponent: () => import('./subscriptionIdentifier/subscriptionIdentifierList/subscriptionIdentifierList.component').then(m => m.SubscriptionIdentifierList)
                },
                {
                    path: 'subscriptionidentifierformview',
                    loadComponent: () => import('./subscriptionIdentifier/subscriptionIdentifierFormView/subscriptionIdentifierFormView.component').then(m => m.SubscriptionIdentifierFormView)
                }
            ]
        },
        {
            path: 'titleoccupation',
            loadComponent: () => import('./titleOccupation/titleOccupation.component').then(m => m.TitleOccupation),
            children: [
                {
                    path: '',
                    redirectTo: 'titleoccupationquery',
                    pathMatch: 'full'
                },
                {
                    path: 'titleoccupationquery',
                    loadComponent: () => import('./titleOccupation/titleOccupationQuery/titleOccupationQuery.component').then(m => m.TitleOccupationQuery)
                },
                {
                    path: 'titleoccupationlist',
                    loadComponent: () => import('./titleOccupation/titleOccupationList/titleOccupationList.component').then(m => m.TitleOccupationList)
                },
                {
                    path: 'titleoccupationdetails',
                    loadComponent: () => import('./titleOccupation/titleOccupationDetails/titleOccupationDetails.component').then(m => m.TitleOccupationDetails)
                }
            ]
        },
        {
            path: 'workordertype',
            loadComponent: () => import('./workOrderType/workOrderType.component').then(m => m.WorkOrderType),
            children: [
                {
                    path: '',
                    redirectTo: 'workordertypequery',
                    pathMatch: 'full'
                },
                {
                    path: 'workordertypequery',
                    loadComponent: () => import('./workOrderType/workOrderTypeQuery/workOrderTypeQuery.component').then(m => m.WorkOrderTypeQuery)
                },
                {
                    path: 'workordertypelist',
                    loadComponent: () => import('./workOrderType/workOrderTypeList/workOrderTypeList.component').then(m => m.WorkOrderTypeList)
                },
                {
                    path: 'workordertypeformview',
                    loadComponent: () => import('./workOrderType/workOrderTypeFormView/workOrderTypeFormView.component').then(m => m.WorkOrderTypeFormView)
                }
            ]
        },
        {
            path: 'warehouse',
            loadComponent: () => import('./warehouse/warehouse.component').then(m => m.Warehouse),
            children: [
                {
                    path: '',
                    redirectTo: 'warehousequery',
                    pathMatch: 'full'
                },
                {
                    path: 'warehousequery',
                    loadComponent: () => import('./warehouse/warehouseQuery/warehouseQuery.component').then(m => m.WarehouseQuery)
                },
                {
                    path: 'warehouselist',
                    loadComponent: () => import('./warehouse/warehouseList/warehouseList.component').then(m => m.WarehouseList)
                },
                {
                    path: 'warehouseformview',
                    loadComponent: () => import('./warehouse/warehouseFormView/warehouseFormView.component').then(m => m.WarehouseFormView)
                },
                {
                    path: 'warehousepartnumber',
                    loadComponent: () => import('./warehouse/warehousePartNumber/warehousePartNumber.component').then(m => m.WarehousePartNumber)
                }
            ]
        },
        {
            path: 'workcenter',
            loadComponent: () => import('./workCenter/workCenter.component').then(m => m.WorkCenter),
            children: [
                {
                    path: '',
                    redirectTo: 'workcenterquery',
                    pathMatch: 'full'
                },
                {
                    path: 'workcenterquery',
                    loadComponent: () => import('./workCenter/workCenterQuery/workCenterQuery.component').then(m => m.WorkCenterQuery)
                },
                {
                    path: 'workcenterlist',
                    loadComponent: () => import('./workCenter/workCenterList/workCenterList.component').then(m => m.WorkCenterList)
                },
                {
                    path: 'workcenterformview',
                    loadComponent: () => import('./workCenter/workCenterFormView/workCenterFormView.component').then(m => m.WorkCenterFormView)
                }
            ]
        },
        {
            path: 'workshift',
            loadComponent: () => import('./workShift/workShift.component').then(m => m.WorkShift),
            children: [
                {
                    path: '',
                    redirectTo: 'workshiftquery',
                    pathMatch: 'full'
                },
                {
                    path: 'workshiftquery',
                    loadComponent: () => import('./workShift/workShiftQuery/workShiftQuery.component').then(m => m.WorkShiftQuery)
                },
                {
                    path: 'workshiftlist',
                    loadComponent: () => import('./workShift/workShiftList/workShiftList.component').then(m => m.WorkShiftList)
                },
                {
                    path: 'workshiftformview',
                    loadComponent: () => import('./workShift/workShiftFormView/workShiftFormView.component').then(m => m.WorkShiftFormView)
                }
            ]
        },
        // CH Administration Code Maintenance modules
        {
            path: 'sourcecode',
            loadComponent: () => import('./sourceCode/sourceCode.component').then(m => m.SourceCode),
            children: [
                {
                    path: '',
                    redirectTo: 'sourcecodequery',
                    pathMatch: 'full'
                },
                {
                    path: 'sourcecodequery',
                    loadComponent: () => import('./sourceCode/sourceCodeQuery/sourceCodeQuery.component').then(m => m.SourceCodeQuery)
                },
                {
                    path: 'sourcecodelist',
                    loadComponent: () => import('./sourceCode/sourceCodeList/sourceCodeList.component').then(m => m.SourceCodeList)
                },
                {
                    path: 'sourcecodeformview',
                    loadComponent: () => import('./sourceCode/sourceCodeFormView/sourceCodeFormView.component').then(m => m.SourceCodeFormView)
                }
            ]
        },
        {
            path: 'customertype',
            loadComponent: () => import('./customerType/customerType.component').then(m => m.CustomerType),
            children: [
                {
                    path: '',
                    redirectTo: 'customertypequery',
                    pathMatch: 'full'
                },
                {
                    path: 'customertypequery',
                    loadComponent: () => import('./customerType/customerTypeQuery/customerTypeQuery.component').then(m => m.CustomerTypeQuery)
                },
                {
                    path: 'customertypelist',
                    loadComponent: () => import('./customerType/customerTypeList/customerTypeList.component').then(m => m.CustomerTypeList)
                },
                {
                    path: 'customertypeformview',
                    loadComponent: () => import('./customerType/customerTypeFormView/customerTypeFormView.component').then(m => m.CustomerTypeFormView)
                }
            ]
        },
        {
            path: 'environment',
            loadComponent: () => import('./environment/environment.component').then(m => m.Environment),
            children: [
                {
                    path: '',
                    redirectTo: 'environmentquery',
                    pathMatch: 'full'
                },
                {
                    path: 'environmentquery',
                    loadComponent: () => import('./environment/environmentQuery/environmentQuery.component').then(m => m.EnvironmentQuery)
                },
                {
                    path: 'environmentlist',
                    loadComponent: () => import('./environment/environmentList/environmentList.component').then(m => m.EnvironmentList)
                },
                {
                    path: 'environmentformview',
                    loadComponent: () => import('./environment/environmentFormView/environmentFormView.component').then(m => m.EnvironmentFormView)
                }
            ]
        },
        {
            path: 'eventlocation',
            loadComponent: () => import('./eventLocation/eventLocation.component').then(m => m.EventLocation),
            children: [
                {
                    path: '',
                    redirectTo: 'eventlocationquery',
                    pathMatch: 'full'
                },
                {
                    path: 'eventlocationquery',
                    loadComponent: () => import('./eventLocation/eventLocationQuery/eventLocationQuery.component').then(m => m.EventLocationQuery)
                },
                {
                    path: 'eventlocationlist',
                    loadComponent: () => import('./eventLocation/eventLocationList/eventLocationList.component').then(m => m.EventLocationList)
                },
                {
                    path: 'eventlocationformview',
                    loadComponent: () => import('./eventLocation/eventLocationFormView/eventLocationFormView.component').then(m => m.EventLocationFormView)
                }
            ]
        },
        {
            path: 'federalsupplyclassification',
            loadComponent: () => import('./federalSupplyClassification/federalSupplyClassification.component').then(m => m.FederalSupplyClassification),
            children: [
                {
                    path: '',
                    redirectTo: 'federalsupplyclassificationquery',
                    pathMatch: 'full'
                },
                {
                    path: 'federalsupplyclassificationquery',
                    loadComponent: () => import('./federalSupplyClassification/federalSupplyClassificationQuery/federalSupplyClassificationQuery.component').then(m => m.FederalSupplyClassificationQuery)
                },
                {
                    path: 'federalsupplyclassificationlist',
                    loadComponent: () => import('./federalSupplyClassification/federalSupplyClassificationList/federalSupplyClassificationList.component').then(m => m.FederalSupplyClassificationList)
                },
                {
                    path: 'federalsupplyclassificationformview',
                    loadComponent: () => import('./federalSupplyClassification/federalSupplyClassificationFormView/federalSupplyClassificationFormView.component').then(m => m.FederalSupplyClassificationFormView)
                }
            ]
        },
        {
            path: 'federalsupplycode',
            loadComponent: () => import('./federalSupplyCode/federalSupplyCode.component').then(m => m.FederalSupplyCode),
            children: [
                {
                    path: '',
                    redirectTo: 'federalsupplycodequery',
                    pathMatch: 'full'
                },
                {
                    path: 'federalsupplycodequery',
                    loadComponent: () => import('./federalSupplyCode/federalSupplyCodeQuery/federalSupplyCodeQuery.component').then(m => m.FederalSupplyCodeQuery)
                },
                {
                    path: 'federalsupplycodelist',
                    loadComponent: () => import('./federalSupplyCode/federalSupplyCodeList/federalSupplyCodeList.component').then(m => m.FederalSupplyCodeList)
                },
                {
                    path: 'federalsupplycodeformview',
                    loadComponent: () => import('./federalSupplyCode/federalSupplyCodeFormView/federalSupplyCodeFormView.component').then(m => m.FederalSupplyCodeFormView)
                }
            ]
        },
        {
            path: 'industrialsecurityclassification',
            loadComponent: () => import('./industrialSecurityClassification/industrialSecurityClassification.component').then(m => m.IndustrialSecurityClassification),
            children: [
                {
                    path: '',
                    redirectTo: 'industrialsecurityclassificationquery',
                    pathMatch: 'full'
                },
                {
                    path: 'industrialsecurityclassificationquery',
                    loadComponent: () => import('./industrialSecurityClassification/industrialSecurityClassificationQuery/industrialSecurityClassificationQuery.component').then(m => m.IndustrialSecurityClassificationQuery)
                },
                {
                    path: 'industrialsecurityclassificationlist',
                    loadComponent: () => import('./industrialSecurityClassification/industrialSecurityClassificationList/industrialSecurityClassificationList.component').then(m => m.IndustrialSecurityClassificationList)
                },
                {
                    path: 'industrialsecurityclassificationformview',
                    loadComponent: () => import('./industrialSecurityClassification/industrialSecurityClassificationFormView/industrialSecurityClassificationFormView.component').then(m => m.IndustrialSecurityClassificationFormView)
                }
            ]
        },
        {
            path: 'manufacturersite',
            loadComponent: () => import('./manufacturerSite/manufacturerSite.component').then(m => m.ManufacturerSite),
            children: [
                {
                    path: '',
                    redirectTo: 'manufacturersitequery',
                    pathMatch: 'full'
                },
                {
                    path: 'manufacturersitequery',
                    loadComponent: () => import('./manufacturerSite/manufacturerSiteQuery/manufacturerSiteQuery.component').then(m => m.ManufacturerSiteQuery)
                },
                {
                    path: 'manufacturersitelist',
                    loadComponent: () => import('./manufacturerSite/manufacturerSiteList/manufacturerSiteList.component').then(m => m.ManufacturerSiteList)
                },
                {
                    path: 'manufacturersiteformview',
                    loadComponent: () => import('./manufacturerSite/manufacturerSiteFormView/manufacturerSiteFormView.component').then(m => m.ManufacturerSiteFormView)
                }
            ]
        },
        {
            path: 'costworktype',
            loadComponent: () => import('./costWorkType/costWorkType.component').then(m => m.CostWorkType),
            children: [
                {
                    path: '',
                    redirectTo: 'costworktypequery',
                    pathMatch: 'full'
                },
                {
                    path: 'costworktypequery',
                    loadComponent: () => import('./costWorkType/costWorkTypeQuery/costWorkTypeQuery.component').then(m => m.CostWorkTypeQuery)
                },
                {
                    path: 'costworktypelist',
                    loadComponent: () => import('./costWorkType/costWorkTypeList/costWorkTypeList.component').then(m => m.CostWorkTypeList)
                },
                {
                    path: 'costworktypeformview',
                    loadComponent: () => import('./costWorkType/costWorkTypeFormView/costWorkTypeFormView.component').then(m => m.CostWorkTypeFormView)
                }
            ]
        },
        {
            path: "samplemethod",
            loadChildren: () => import("./sampleMethod/sampleMethod.route").then(m => m.SampleMethodRoute)
        },
        {
            path: "samplemethodtosamplesize",
            loadChildren: () => import("./sampleMethodToSampleSize/sampleMethodToSampleSize.route").then(m => m.SampleMethodToSampleSizeRoute)
        },
        {
            path: 'sampleadjust',
            loadChildren: () => import('./sampleAdjust/sampleAdjust.route').then(m => m.SampleAdjustRoute)
        },
        {
            path: "popupcodesetup",
            loadComponent: () => import("./popupCodeSetup/popupCodeSetup.component").then(m => m.PopupCodeSetup)
        },
        {
            path: 'tmskillclassification',
            loadChildren: () => import('./tmSkillClassification/tmSkillClassification.route').then(m => m.TmSkillClassificationRoutes)
        },
        {
            path: 'tmsurveyfollowupfreq',
            loadChildren: () => import('./tmSurveyFollowUpFreq/tmSurveyFollowUpFreq.route').then(m => m.TmSurveyFollowUpFreqRoutes)
        },
        {
            path: 'tmtrainingmethod',
            loadChildren: () => import('./tmTrainingMethod/tmTrainingMethod.route').then(m => m.TmTrainingMethodRoutes)
        },
        {
            path: 'tmroomsetup',
            loadChildren: () => import('./tmRoomSetup/tmRoomSetup.route').then(m => m.TmRoomSetupRoutes)
        },
        {
            path: 'tmtrainingtype',
            loadChildren: () => import('./tmTrainingType/tmTrainingType.route').then(m => m.TmTrainingTypeRoutes)
        },
    ]
}];