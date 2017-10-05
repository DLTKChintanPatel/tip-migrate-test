'use strict';
import $log from 'hlog';
import SupplierMasterController from '../supplierMaster.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys , getGridInstance } from '../../grid/grid.controller';

class SmCurrentRatingController extends SupplierMasterController {
    constructor(smCurrentRatingService, dataService, $state, suppliermasterdomain, $stateParams, $q, $scope, $location) {
        super('smCurrentRating', dataService, suppliermasterdomain, $state, $stateParams, $q, $scope, $location);
        
        this.stateParams = $stateParams;
        this.location =  $location;
        this.smCurrentRatingService = smCurrentRatingService;
        this.activate();
        this.initUISortingOptions();
        this.loadSMCurrentRatingData();

    }
    
     activate() {
        super.activate();
        this.lookUp = {};
        this.smRecord = {};
    }

     /** initUISortingOptions sets the bootstrap ui-sortable options. these allow ui fields to be dragged and dropped. */
    initUISortingOptions() {
        this.sortableOptionsSMDrawer = {
            connectWith: '#SMCurrentRatingParentId .tipitem',
            'ui-floating': true,
            stop: (e, ui) => {
                var logEntry = this.adminDrawerView.map(function (i) {
                    return i.id;
                }).join(', ');
            }
        }
        this.sortableOptionsCriticalView = {
            connectWith: '#SMCurrentRatingParentId .tipitem',
            'ui-floating': true,
            stop: (e, ui) => {
                var logEntry = this.criticalView.map(function (i) {
                    return i.id;
                }).join(', ');
            }
        }
         this.sortableOptionsRatingSummaryView = {
            connectWith: '#SMCurrentRatingParentId .tipitem',
            'ui-floating': true,
            stop: (e, ui) => {
                var logEntry = this.ratingSummary.map(function (i) {
                    return i.id;
                }).join(', ');
            }
        }
    }


    assingViewDataSources(criticalView, ratingSummary, adminDrawerView) {
        this.assignUILayoutDataSources(criticalView);
        this.assignUILayoutDataSources(ratingSummary)
        this.assignUILayoutDataSources(adminDrawerView);
    }

    defaultUiFields() {
        this.adminDrawerView = [
                            
        ];
        this.criticalView = [
            {
                id: "businessUnit",
                elementType: "input",
                displayLabelID: "BUSINESS_UNIT",
                isVisible: true,
                isReadOnly: true,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "currentRating",
                bindValue: "businessUnit",
            },
            {
                id: "rmnt",
                elementType: "input",
                displayLabelID: "MONTH",
                isVisible: true,
                isReadOnly: true,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "currentRating",
                bindValue: "rmnt",
            },
            {
                id: "ryr",
                elementType: "input",
                displayLabelID: "YEAR",
                isVisible: true,
                isReadOnly: true,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "currentRating",
                bindValue: "ryr",
            },
            {
                id: "riActivity",
                elementType: "input",
                displayLabelID: "RI_ACTIVITY",
                isVisible: true,
                isReadOnly: true,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "currentRating",
                bindValue: "riActivity",
            },
            {
                id: "poActivity",
                elementType: "input",
                displayLabelID: "PO_ACTIVITY",
                isVisible: true,
                isReadOnly: true,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "currentRating",
                bindValue: "poActivity",
            },
            {
                id: "ncActivity",
                elementType: "input",
                displayLabelID: "NC_ACTIVITY",
                isVisible: true,
                isReadOnly: true,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "currentRating",
                bindValue: "ncActivity",
            }
        ];

        this.ratingSummary = [   
             {
 
                 id: "overall",
                 elementType: "input",
                 displayLabelID: "OVERALL_1_MONTH",
                 isVisible: true,
                 isReadOnly: true,
                 isRequired: false,
                 drawRedBorder: false,
                 dataSourceName: "currentRating",
                 bindValue: "overall",
             },
             {
                 id: "o3Month",
                 elementType: "input",
                 displayLabelID: "OVERALL_3_MONTH_AVG",
                 isVisible: true,
                 isReadOnly: true,
                 isRequired: false,
                 drawRedBorder: false,
                 dataSourceName: "currentRating",
                 bindValue: "o3Month",
             },
             {
                 id: "o6Month",
                 elementType: "input",
                 displayLabelID: "OVERALL_6_MONTH_AVG",
                 isVisible: true,
                 isReadOnly: true,
                 isRequired: false,
                 drawRedBorder: false,
                 dataSourceName: "currentRating",
                 bindValue: "o6Month",
             },
             {
                 id: "o12Month",
                 elementType: "input",
                 displayLabelID: "OVERALL_12_MONTH_AVG",
                 isVisible: true,
                 isReadOnly: true,
                 isRequired: false,
                 drawRedBorder: false,
                 dataSourceName: "currentRating",
                 bindValue: "o12Month",
             },
             {
                 id: "delivery1Month",
                 elementType: "input",
                 displayLabelID: "DELIVERY_1_MONTH",
                 isVisible: true,
                 isReadOnly: true,
                 isRequired: false,
                 drawRedBorder: false,
                 dataSourceName: "currentRating",
                 bindValue: "delivery1Month",
             },
             {
                 id: "delivery3Month",
                 elementType: "input",
                 displayLabelID: "DELIVERY_3_MONTH_AVG",
                 isVisible: true,
                 isReadOnly: true,
                 isRequired: false,
                 drawRedBorder: false,
                 dataSourceName: "currentRating",
                 bindValue: "delivery3Month",
             },   
             {
                 id: "delivery6Month",
                 elementType: "input",
                 displayLabelID: "DELIVERY_6_MONTH_AVG",
                 isVisible: true,
                 isReadOnly: true,
                 isRequired: false,
                 drawRedBorder: false,
                 dataSourceName: "currentRating",
                 bindValue: "delivery6Month",
             },
             {
                 id: "delivery12Month",
                 elementType: "input",
                 displayLabelID: "DELIVERY_12_MONTH_AVG",
                 isVisible: true,
                 isReadOnly: true,
                 isRequired: false,
                 drawRedBorder: false,
                 dataSourceName: "currentRating",
                 bindValue: "delivery12Month",
             },
             {
                 id: "qoverall",
                 elementType: "input",
                 displayLabelID: "QUALITY_1_MONTH",
                 isVisible: true,
                 isReadOnly: true,
                 isRequired: false,
                 drawRedBorder: false,
                 dataSourceName: "currentRating",
                 bindValue: "qoverall",
             },
             {
                 id: "q3Month",
                 elementType: "input",
                 displayLabelID: "QUALITY_3_MONTH_AVG",
                 isVisible: true,
                 isReadOnly: true,
                 isRequired: false,
                 drawRedBorder: false,
                 dataSourceName: "currentRating",
                 bindValue: "q3Month",
             }, 
              {
                 id: "q6Month",
                 elementType: "input",
                 displayLabelID: "QUALITY_6_MONTH_AVG",
                 isVisible: true,
                 isReadOnly: true,
                 isRequired: false,
                 drawRedBorder: false,
                 dataSourceName: "currentRating",
                 bindValue: "q6Month",
             },   
              {
                 id: "q12Month",
                 elementType: "input",
                 displayLabelID: "QUALITY_12_MONTH_AVG",
                 isVisible: true,
                 isReadOnly: true,
                 isRequired: false,
                 drawRedBorder: false,
                 dataSourceName: "currentRating",
                 bindValue: "q12Month",
             } 
         ];
    }

    loadUILayout() {
        this.defaultUiFields();
        let combinedArrayOfAllSection = [this.criticalView, this.ratingSummary, this.adminDrawerView];
        this.lookUp = super.createAndLoadLookUpMap(combinedArrayOfAllSection);
        this.assingViewDataSources(this.criticalView, this.ratingSummary, this.adminDrawerView);      
    }

    loadSMCurrentRatingData() {   
        this.bindDataToScreen();  
        this.loadCurrentRatings(); 
        this.loadUILayout();      
    }

     /** bindDataToScreen binds the SM information to the UI: Fields, grids and the SM Objective attachment bar. */
    bindDataToScreen() {
        // this.smRecord = this.smCurrentRatingData.smResults? this.smCurrentRatingData.smResults : this.smRecord;
    }

    loadCurrentRatings() {
        let params = {
            loginId : this.userData.loginId,
            supplier : "5037",
            siteCode : "CORP HQ",            
            businessUnit : this.userData.businessUnit,
            masterBusinessUnit : this.userData.masterBusinessUnit,
            manageBySiteCode : this.userData.businessUnitObj.activateSupplierBySiteCode === 'T' ? true: false
        }
        this.currentRating = {};
        this.smCurrentRatingService.getCurrentRating(params)
            .then(data => {
                $log.info('Received: ', data);
                if (data.message) {
                    this.$state.go('error', { data: data.message });                    
                }else{
                    this.currentRating = data;
                    this.assingViewDataSources(this.criticalView, this.ratingSummary, this.adminDrawerView); 
                }
            });
    }

}

export default SmCurrentRatingController;
