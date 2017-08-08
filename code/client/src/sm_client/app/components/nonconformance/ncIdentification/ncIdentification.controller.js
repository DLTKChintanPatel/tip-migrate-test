'use strict';
import $log from 'hlog';
import NonconformanceController from '../nonconformance.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys , getGridInstance } from '../../grid/grid.controller';

class NcIdentificationController extends NonconformanceController {
    constructor(ncIdentificationService, dataService, $state, nonconformancedomain, $stateParams, $q, $scope, $location) {
        super('ncIdentification', dataService, nonconformancedomain, $state, $stateParams, $q, $scope, $location);
        
        this.stateParams = $stateParams;
        this.location =  $location;
        this.ncIdentificationService = ncIdentificationService;
        this.activate();
        this.initUISortingOptions();
         this.loadUILayout();
        // this.loadNcIdentificationData();


    }
    
     activate() {
        super.activate();
        this.userData = this.dataService.getUser().getUserData();
        this.lookUp = {};
        this.ncRecord = {};
        this.ncIdentificationData = this.domain.getNcRecord();
    }

     /* initUISortingOptions sets the bootstrap ui-sortable options. these allow ui fields to be dragged and dropped. */
    initUISortingOptions() {
        this.sortableOptionsCADrawer = {
            connectWith: '#NCIdentificationParentId .tipitem',
            'ui-floating': true,
            stop: (e, ui) => {
                var logEntry = this.NcDrawerView.map(function (i) {
                    return i.id;
                }).join(', ');
            }
        }
        this.sortableOptionsCriticalView = {
            connectWith: '#NCIdentificationParentId .tipitem',
            'ui-floating': true,
            stop: (e, ui) => {
                var logEntry = this.criticalView.map(function (i) {
                    return i.id;
                }).join(', ');
            }
        }
         this.sortableOptionsQuantityView = {
            connectWith: '#NCIdentificationParentId .tipitem',
            'ui-floating': true,
            stop: (e, ui) => {
                var logEntry = this.quantityView.map(function (i) {
                    return i.id;
                }).join(', ');
            }
        }
        this.sortableOptionsStandardView = {
            connectWith: '#NCIdentificationParentId .tipitem',
            'ui-floating': true,
            stop: (e, ui) => {
                var logEntry = this.standardView.map(function (i) {
                    return i.id;
                }).join(', ');
            }
        }
    }
    
    loadUILayout() {
        this.defaultUiFields();
        let combinedArrayOfAllSection = [this.criticalView, this.quantityView, this.standardView, this.NcDrawerView];
        this.lookUp = super.createAndLoadLookUpMap(combinedArrayOfAllSection);
        this.assingViewDataSources(this.criticalView, this.quantityView, this.standardView, this.NcDrawerView);      
    }

    assingViewDataSources(criticalView, quantityView, standardView, NcDrawerView) {
        // this.assignUILayoutDataSources(criticalView);
        // this.assignUILayoutDataSources(standardView)
        // this.assignUILayoutDataSources(quantityView);
        // this.assignUILayoutDataSources(CADrawerView);
    }

    defaultUiFields() {
        this.NcDrawerView = [
                            
        ];
        this.criticalView = [
            {
                id: 1,
                elementType: "textarea",
                displayLabelID: "NC_SUMMARY",
                isVisible: true,
                isReadOnly: false,
                isRequired: true,
                // dataSourceName: //"ncRecord",
                // bindValue: //"ncSummary",
            },
            {
                id: 5,
                elementType: "input",
                displayLabelID: "PART_NUMBER",
                isVisible: true,
                isReadOnly: false,
                // dataSourceName: //"ncRecord",
                // bindValue: //"ncPn",
            },
            {
                id: 4,
                elementType: "input",
                displayLabelID: "PART_REVISION",
                isVisible: true,
                isReadOnly: true,
                // dataSourceName: //"ncRecord",
                // bindValue: //"ncPnRev",
            },         
            {
                id: 3,
                elementType: "input",
                displayLabelID: "PO_NUMBER",
                isVisible: true,
                isReadOnly: false,
                // dataSourceName: //"ncRecord",
                // bindValue: //"ncPo",
            },   
            {
                id: 8,
                elementType: "input",
                displayLabelID: "COMMODITY_CODE",
                isVisible: true,
                isReadOnly: true,
                // dataSourceName: //"ncRecord",
                // bindValue: //"ncCommodity",
            },
            {
                id: 2,
                elementType: "number",
                displayLabelID: "PO_LINE_NUMBER",
                isVisible: true,
                isReadOnly: true,
                // dataSourceName: //"ncRecord",
                // bindValue: //"ncLn",
            },
            {
                id: 7,
                elementType: "input",
                displayLabelID: "SUPPLIER_PART_NUMBER",
                isVisible: true,
                isReadOnly: false,
                // dataSourceName: //"ncRecord",
                // bindValue: //"ncSupPn",
            },
            {
                id: 6,
                elementType: "input",
                displayLabelID: "MFG_PART_NUMBER",
                isVisible: true,
                isReadOnly: true,
                // dataSourceName: //"ncRecord",
                // bindValue: //"mfgPartNumber",
            }
            

        ];
        this.quantityView = [
            {
                id: 8,
                elementType: "input",
                displayLabelID: "LOT",
                isVisible: true,
                isReadOnly: false,
                // dataSourceName: "caRecord",
                // bindValue: "caLotQty",
            },
            {
                id: 9,
                elementType: "input",
                displayLabelID: "INSPECTED",
                isVisible: true,
                isReadOnly: false,
                // dataSourceName: "caRecord",
                // bindValue: "caQtyInsp",
            },
            {
                id: 10,
                elementType: "input",
                displayLabelID: "NONCONFORMING",
                isVisible: true,
                isReadOnly: false,
                // dataSourceName: "caRecord",
                // bindValue: "caQtyNc",
            }
           
        ];
        this.standardView = [
               
             {
                id: 11,
                elementType: "input",
                displayLabelID: "AUTHOR",
                isVisible: true,
                isReadOnly: true,
                // dataSourceName: "caRecord",
                // bindValue: "caInspector",
            },
            {
                id: 12,
                elementType: "number",
                displayLabelID: "DRAWING_NUMBER",
                isVisible: true,
                isReadOnly: true,
                // dataSourceName: "caRecord",
                // bindValue: "caDrawNum",
            },
            {
                id: 13,
                elementType: "date",
                displayLabelID: "DATE_CREATED",
                isVisible: true,
                isReadOnly: true,
                // dataSourceName: "caRecord",
                // bindValue: "caBuyer",
            },
            {
                id: 14,
                elementType: "input",
                displayLabelID: "DRAWING_REVISION",
                isVisible: true,
                isReadOnly: true,
                // dataSourceName: "caRecord",
                // bindValue: "caDrawRev",
            },
            {
                id: 15,
                elementType: "input",
                displayLabelID: "BUYER",
                isVisible: true,
                isReadOnly: true,
                // dataSourceName: "caRecord",
                // bindValue: "caBuyer",
            }
           
        ];
    }

    // loadCAIdentificationData() {   
    //     this.bindDataToScreen();
                
    // }

    // processIdentification( path ) {
    //     this.location.path( path );
    // };

    //  /** bindDataToScreen binds the CA information to the UI: Fields, grids and the CA Objective attachment bar. */
    // bindDataToScreen() {
    //     this.caRecord = this.caIdentificationData.caResults? this.caIdentificationData.caResults : this.caRecord;  
    //     this.loadUILayout();
    // }

    // navigateToIdentification(params) {
    //     this.$state.go('app.auditprocess.auditidentification', params);
    // }

     lookUpPart() {
        console.log('ngblur');
        let params = {
            supplierNum: this.userData.restrictSupplier,
            businessUnit: this.userData.businessUnit,
            poNumber: this.ncRecord.ncPo,
            poLine: this.ncRecord.ncLn
        }
        if(params.poNumber && params.poLine){
            this.ncIdentificationService.validatePO(params)
                .then(data => {
                    let message = data.message;
                    if (message) {
                        if (message.indexOf("exception") >= 0) {
                            this.warningMessage = message;
                        } else {
                            this.warningMessage = this.vari[0][message];
                        }
                        angular.element('#warningMess').modal('show');
                    } else {
                        this.ncRecord.ncPn = data.partNumber;
                        this.ncRecord.mfgPartNumber = data.mfgPartNumber;
                        this.ncRecord.ncCommodity = data.commRefNum;
                        this.ncRecord.ncPnRev = data.partRevision;
                        // this.domain.setCAList(this.caListGridData);
                    }
                });
        }
    }

    // saveData() {
    //     this.caRecord.caSupplier = 10;
    //     // this.caIdentificationService.saveCaIdentification(this.caRecord)
    //     //     .then(data => {
    //     //         $log.info('Received: ', data);
    //     //         if (message) {
    //     //             if (message.indexOf("exception") >= 0) {
    //     //                 this.warningMessage = message;
    //     //             } else {
    //     //                 this.warningMessage = this.vari[0][message];
    //     //             }
    //     //             angular.element('#warningMess').modal('show');
    //     //         } else {
    //     //             this.caRecord = data.caRedord;
    //     //             // this.domain.setCAList(this.caListGridData);
    //     //         }
    //     //     });
    // }
    
}

export default NcIdentificationController;
