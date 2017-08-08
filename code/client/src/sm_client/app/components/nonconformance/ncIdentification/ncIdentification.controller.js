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
        // this.activate();
        // this.initUISortingOptions();
        // this.loadCAIdentificationData();

    }
    
    //  activate() {
    //     super.activate();
    //     this.userData = this.dataService.getUser().getUserData();
    //     this.lookUp = {};
    //     this.caRecord = {};
    //     this.caIdentificationData = this.domain.getCaRecord();
    // }

    //  /** initUISortingOptions sets the bootstrap ui-sortable options. these allow ui fields to be dragged and dropped. */
    // initUISortingOptions() {
    //     this.sortableOptionsCADrawer = {
    //         connectWith: '#CAIdentificationParentId .tipitem',
    //         'ui-floating': true,
    //         stop: (e, ui) => {
    //             var logEntry = this.CADrawerView.map(function (i) {
    //                 return i.id;
    //             }).join(', ');
    //         }
    //     }
    //     this.sortableOptionsCriticalView = {
    //         connectWith: '#CAIdentificationParentId .tipitem',
    //         'ui-floating': true,
    //         stop: (e, ui) => {
    //             var logEntry = this.criticalView.map(function (i) {
    //                 return i.id;
    //             }).join(', ');
    //         }
    //     }
    //      this.sortableOptionsQuantityView = {
    //         connectWith: '#CAIdentificationParentId .tipitem',
    //         'ui-floating': true,
    //         stop: (e, ui) => {
    //             var logEntry = this.quantityView.map(function (i) {
    //                 return i.id;
    //             }).join(', ');
    //         }
    //     }
    //     this.sortableOptionsStandardView = {
    //         connectWith: '#CAIdentificationParentId .tipitem',
    //         'ui-floating': true,
    //         stop: (e, ui) => {
    //             var logEntry = this.standardView.map(function (i) {
    //                 return i.id;
    //             }).join(', ');
    //         }
    //     }
    // }
    // loadUILayout() {

    //     this.defaultUiFields();
    //     let combinedArrayOfAllSection = [this.criticalView, this.quantityView, this.standardView, this.CADrawerView];
    //     this.lookUp = super.createAndLoadLookUpMap(combinedArrayOfAllSection);
    //     this.assingViewDataSources(this.criticalView, this.standardView, this.adminDrawerView);      
    // }

    // assingViewDataSources(criticalView, quantityView, standardView, CADrawerView) {
    //     this.assignUILayoutDataSources(criticalView);
    //     this.assignUILayoutDataSources(standardView)
    //     this.assignUILayoutDataSources(quantityView);
    //     this.assignUILayoutDataSources(CADrawerView);
    // }

    // defaultUiFields() {
    //     this.CADrawerView = [
                            
    //     ];
    //     this.criticalView = [
    //         {
    //             id: 1,
    //             elementType: "textarea",
    //             displayLabelID: "CA_SUMMARY",
    //             isVisible: true,
    //             isReadOnly: false,
    //             isRequired: true,
    //             dataSourceName: "caRecord",
    //             bindValue: "caSummary",
    //         },           
    //         {
    //             id: 3,
    //             elementType: "input",
    //             displayLabelID: "PO_NUMBER",
    //             isVisible: true,
    //             isReadOnly: false,
    //             dataSourceName: "caRecord",
    //             bindValue: "caPo",
    //         },
    //         {
    //             id: 2,
    //             elementType: "input",
    //             displayLabelID: "PART_NUMBER",
    //             isVisible: true,
    //             isReadOnly: true,
    //             dataSourceName: "caRecord",
    //             bindValue: "caPn",
    //         },
    //         {
    //             id: 5,
    //             elementType: "input",
    //             displayLabelID: "PO_LINE_NUMBER",
    //             isVisible: true,
    //             isReadOnly: false,
    //             dataSourceName: "caRecord",
    //             bindValue: "caLn",
    //         },
    //         {
    //             id: 6,
    //             elementType: "input",
    //             displayLabelID: "MFG_PART_NUMBER",
    //             isVisible: true,
    //             isReadOnly: true,
    //             dataSourceName: "caRecord",
    //             bindValue: "mfgPartNumber",
    //         },
    //         {
    //             id: 4,
    //             elementType: "input",
    //             displayLabelID: "PART_REVISION",
    //             isVisible: true,
    //             isReadOnly: true,
    //             dataSourceName: "caRecord",
    //             bindValue: "caPnRev",
    //         },   
    //         {
    //             id: 7,
    //             elementType: "input",
    //             displayLabelID: "SUPPLIER_PART_NUMBER",
    //             isVisible: true,
    //             isReadOnly: false,
    //             dataSourceName: "caRecord",
    //             bindValue: "caSupPn",
    //         },
    //         {
    //             id: 8,
    //             elementType: "input",
    //             displayLabelID: "COMMODITY_CODE",
    //             isVisible: true,
    //             isReadOnly: true,
    //             dataSourceName: "caRecord",
    //             bindValue: "caCommodity",
    //         },

    //     ];
    //     this.quantityView = [
    //         {
    //             id: 9,
    //             elementType: "input",
    //             displayLabelID: "LOT",
    //             isVisible: true,
    //             isReadOnly: false,
    //             dataSourceName: "caRecord",
    //             bindValue: "caLotQty",
    //         },
    //         {
    //             id: 10,
    //             elementType: "input",
    //             displayLabelID: "INSPECTED",
    //             isVisible: true,
    //             isReadOnly: false,
    //             dataSourceName: "caRecord",
    //             bindValue: "caQtyInsp",
    //         },
    //         {
    //             id: 11,
    //             elementType: "input",
    //             displayLabelID: "NONCONFORMING",
    //             isVisible: true,
    //             isReadOnly: false,
    //             dataSourceName: "caRecord",
    //             bindValue: "caQtyNc",
    //         },
    //         {
    //             id: 12,
    //             elementType: "input",
    //             displayLabelID: "DATE_IDENTIFIED",
    //             isVisible: true,
    //             isReadOnly: false,
    //             dataSourceName: "caRecord",
    //             bindValue: "dateIdentified",
    //         },   
           
    //     ];
    //     this.standardView = [
    //         {
    //             id: 13,
    //             elementType: "input",
    //             displayLabelID: "DATE_RESPONSE_DUE",
    //             isVisible: true,
    //             isReadOnly: true,
    //             dataSourceName: "caRecord",
    //             bindValue: "caDateReq",
    //         },
    //         {
    //             id: 14,
    //             elementType: "input",
    //             displayLabelID: "DRAWING_NUMBER",
    //             isVisible: true,
    //             isReadOnly: true,
    //             dataSourceName: "caRecord",
    //             bindValue: "caDrawNum",
    //         },
    //         {
    //             id: 15,
    //             elementType: "input",
    //             displayLabelID: "BUYER",
    //             isVisible: true,
    //             isReadOnly: true,
    //             dataSourceName: "caRecord",
    //             bindValue: "caBuyer",
    //         },
    //         {
    //             id: 16,
    //             elementType: "input",
    //             displayLabelID: "DATE_RESPONSE_RECEIVED",
    //             isVisible: true,
    //             isReadOnly: true,
    //             dataSourceName: "caRecord",
    //             bindValue: "dateResponseReceived",
    //         }, 
    //          {
    //             id: 17,
    //             elementType: "input",
    //             displayLabelID: "DRAWING_REVISION",
    //             isVisible: true,
    //             isReadOnly: true,
    //             dataSourceName: "caRecord",
    //             bindValue: "caDrawRev",
    //         },   
    //          {
    //             id: 18,
    //             elementType: "input",
    //             displayLabelID: "AUTHOR",
    //             isVisible: true,
    //             isReadOnly: true,
    //             dataSourceName: "caRecord",
    //             bindValue: "caInspector",
    //         }, 
    //          {
    //             id: 19,
    //             elementType: "input",
    //             displayLabelID: "DATE_EXTENDED",
    //             isVisible: true,
    //             isReadOnly: true,
    //             dataSourceName: "caRecord",
    //             bindValue: "caInspector",
    //         },
    //         {
    //             id: 20,
    //             elementType: "input",
    //             displayLabelID: "PART_CRITICALITY",
    //             isVisible: true,
    //             isReadOnly: true,
    //             dataSourceName: "caRecord",
    //             bindValue: "caPartCriticality",
    //         }, 
           
    //     ];
    // }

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
