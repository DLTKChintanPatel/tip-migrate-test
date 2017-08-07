'use strict';
import $log from 'hlog';
import CorrectiveActionController from '../correctiveAction.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys , getGridInstance } from '../../grid/grid.controller';

class CaIdentificationController extends CorrectiveActionController {
    constructor(caIdentificationService, dataService, $state, correctiveactiondomain, $stateParams, $q, $scope, $location) {
        super('caIdentification', dataService, correctiveactiondomain, $state, $stateParams, $q, $scope, $location);
        
        this.stateParams = $stateParams;
        this.location =  $location;
        this.caIdentificationService = caIdentificationService;
        this.activate();
        this.initUISortingOptions();
        this.loadCAIdentificationData();

    }
    
     activate() {
        super.activate();
        this.userData = this.dataService.getUser().getUserData();
        this.lookUp = {};
        this.caRecord = {};
        this.caIdentificationData = this.domain.getCaRecord();
    }

     /** initUISortingOptions sets the bootstrap ui-sortable options. these allow ui fields to be dragged and dropped. */
    initUISortingOptions() {
        this.sortableOptionsCADrawer = {
            connectWith: '#CAIdentificationParentId .tipitem',
            'ui-floating': true,
            stop: (e, ui) => {
                var logEntry = this.adminDrawerView.map(function (i) {
                    return i.id;
                }).join(', ');
            }
        }
        this.sortableOptionsCriticalView = {
            connectWith: '#CAIdentificationParentId .tipitem',
            'ui-floating': true,
            stop: (e, ui) => {
                var logEntry = this.criticalView.map(function (i) {
                    return i.id;
                }).join(', ');
            }
        }
         this.sortableOptionsQuantityView = {
            connectWith: '#CAIdentificationParentId .tipitem',
            'ui-floating': true,
            stop: (e, ui) => {
                var logEntry = this.quantityView.map(function (i) {
                    return i.id;
                }).join(', ');
            }
        }
        this.sortableOptionsStandardView = {
            connectWith: '#CAIdentificationParentId .tipitem',
            'ui-floating': true,
            stop: (e, ui) => {
                var logEntry = this.standardView.map(function (i) {
                    return i.id;
                }).join(', ');
            }
        }
    }
    // loadUILayout() {

    //     this.defaultUiFields();
    //     let combinedArrayOfAllSection = [this.criticalView, this.quantityView, this.standardView, this.adminDrawerView];
    //     this.lookUp = super.createAndLoadLookUpMap(combinedArrayOfAllSection);
    //     this.assingViewDataSources(this.criticalView, this.quantityView, this.standardView, this.adminDrawerView);      
    // }

    assingViewDataSources(criticalView, quantityView, standardView, adminDrawerView) {
        this.assignUILayoutDataSources(criticalView);
        this.assignUILayoutDataSources(standardView)
        this.assignUILayoutDataSources(quantityView);
        this.assignUILayoutDataSources(adminDrawerView);
    }

    defaultUiFields() {
        this.adminDrawerView = [
                            
        ];
        this.criticalView = [
            {
                id: 1,
                elementType: "textarea",
                displayLabelID: "CA_SUMMARY",
                isVisible: true,
                isReadOnly: false,
                isRequired: true,
                dataSourceName: "caRecord",
                bindValue: "caSummary",
            },           
            {
                id: 3,
                elementType: "input",
                displayLabelID: "PO_NUMBER",
                isVisible: true,
                isReadOnly: false,
                dataSourceName: "caRecord",
                bindValue: "caPo",
                ngBlurEventName: "lookUpPart",
            },
            {
                id: 2,
                elementType: "input",
                displayLabelID: "PART_NUMBER",
                isVisible: true,
                isReadOnly: true,
                dataSourceName: "caRecord",
                bindValue: "caPn",
            },
            {
                id: 5,
                elementType: "number",
                displayLabelID: "PO_LINE_NUMBER",
                isVisible: true,
                isReadOnly: false,
                dataSourceName: "caRecord",
                bindValue: "caLn",
                ngBlurEventName: "lookUpPart",
            },
            {
                id: 6,
                elementType: "input",
                displayLabelID: "MFG_PART_NUMBER",
                isVisible: true,
                isReadOnly: true,
                dataSourceName: "caRecord",
                bindValue: "mfgPartNumber",
            },
            {
                id: 4,
                elementType: "input",
                displayLabelID: "PART_REVISION",
                isVisible: true,
                isReadOnly: true,
                dataSourceName: "caRecord",
                bindValue: "caPnRev",
            },   
            {
                id: 7,
                elementType: "input",
                displayLabelID: "SUPPLIER_PART_NUMBER",
                isVisible: true,
                isReadOnly: false,
                dataSourceName: "caRecord",
                bindValue: "caSupPn",
            },
            {
                id: 8,
                elementType: "input",
                displayLabelID: "COMMODITY_CODE",
                isVisible: true,
                isReadOnly: true,
                dataSourceName: "caRecord",
                bindValue: "caCommodity",
            },

        ];
        this.quantityView = [
            {
                id: 9,
                elementType: "input",
                displayLabelID: "LOT",
                isVisible: true,
                isReadOnly: false,
                dataSourceName: "caRecord",
                bindValue: "caLotQty",
            },
            {
                id: 10,
                elementType: "input",
                displayLabelID: "INSPECTED",
                isVisible: true,
                isReadOnly: false,
                dataSourceName: "caRecord",
                bindValue: "caQtyInsp",
            },
            {
                id: 11,
                elementType: "input",
                displayLabelID: "NONCONFORMING",
                isVisible: true,
                isReadOnly: false,
                dataSourceName: "caRecord",
                bindValue: "caQtyNc",
            },
            {
                id: 12,
                elementType: "date",
                displayLabelID: "DATE_IDENTIFIED",
                isVisible: true,
                isReadOnly: false,
                dataSourceName: "caRecord",
                bindValue: "dateIdentified",
            },   
           
        ];
        this.standardView = [
            {
                id: 13,
                elementType: "input",
                displayLabelID: "DATE_RESPONSE_DUE",
                isVisible: true,
                isReadOnly: true,
                dataSourceName: "caRecord",
                bindValue: "caDateReq",
            },
            {
                id: 14,
                elementType: "input",
                displayLabelID: "DRAWING_NUMBER",
                isVisible: true,
                isReadOnly: true,
                dataSourceName: "caRecord",
                bindValue: "caDrawNum",
            },
            {
                id: 15,
                elementType: "input",
                displayLabelID: "BUYER",
                isVisible: true,
                isReadOnly: true,
                dataSourceName: "caRecord",
                bindValue: "caBuyer",
            },
            {
                id: 16,
                elementType: "input",
                displayLabelID: "DATE_RESPONSE_RECEIVED",
                isVisible: true,
                isReadOnly: true,
                dataSourceName: "caRecord",
                bindValue: "dateResponseReceived",
            }, 
             {
                id: 17,
                elementType: "input",
                displayLabelID: "DRAWING_REVISION",
                isVisible: true,
                isReadOnly: true,
                dataSourceName: "caRecord",
                bindValue: "caDrawRev",
            },   
             {
                id: 18,
                elementType: "input",
                displayLabelID: "AUTHOR",
                isVisible: true,
                isReadOnly: true,
                dataSourceName: "caRecord",
                bindValue: "caInspector",
            }, 
             {
                id: 19,
                elementType: "input",
                displayLabelID: "DATE_EXTENDED",
                isVisible: true,
                isReadOnly: true,
                dataSourceName: "caRecord",
                bindValue: "caExtension",
            },
            {
                id: 20,
                elementType: "input",
                displayLabelID: "PART_CRITICALITY",
                isVisible: true,
                isReadOnly: true,
                dataSourceName: "caRecord",
                bindValue: "caPartCriticality",
            }, 
           
        ];
    }

    loadCAIdentificationData() {   
        this.bindDataToScreen();
                
    }

    processIdentification( path ) {
        this.location.path( path );
    };

     /** bindDataToScreen binds the CA information to the UI: Fields, grids and the CA Objective attachment bar. */
    bindDataToScreen() {
        this.caRecord = this.caIdentificationData.caResults? this.caIdentificationData.caResults : this.caRecord;
        this.formatDate();
        this.loadUILayout();
    }

    navigateToIdentification(params) {
        this.$state.go('app.auditprocess.auditidentification', params);
    }

    lookUpPart() {
        console.log('ngblur');
        let params = {
            supplierNum: this.userData.restrictSupplier,
            businessUnit: this.userData.businessUnit,
            poNumber: this.caRecord.caPo,
            poLine: this.caRecord.caLn
        }
        if(params.poNumber && params.poLine){
            this.caIdentificationService.validatePO(params)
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
                        this.caRecord.caPn = data.partNumber;
                        this.caRecord.mfgPartNumber = data.mfgPartNumber;
                        this.caRecord.caCommodity = data.commRefNum;
                        this.caRecord.caPnRev = data.partRevision;
                        // this.domain.setCAList(this.caListGridData);
                    }
                });
        }
    }

    saveData() {
        this.caRecord.caSupplier = this.caRecord.caSupplier? this.caRecord.caSupplier : this.userData.restrictSupplier;
        this.caRecord.businessUnit = this.caRecord.businessUnit? this.caRecord.businessUnit : this.userData.businessUnit;
        this.caRecord.caType = this.caRecord.caType? this.caRecord.caType : this.caIdentificationData.caTypes.type;
        this.caRecord.typeRev = this.caRecord.typeRev? this.caRecord.typeRev : this.caIdentificationData.caTypes.typeRev;
        let coRecordParams = angular.copy(this.caRecord);
        coRecordParams.dateIdentified = coRecordParams.dateIdentified ? this.dateToFrmtDate(coRecordParams.dateIdentified) : null;
        coRecordParams.loginId = this.userData.loginId;
        coRecordParams.isCaCreating = coRecordParams.casn? false : true;
        coRecordParams.isCaUpdating = coRecordParams.isCaCreating? false : true;
        this.caIdentificationService.saveCaIdentification(coRecordParams)
            .then(data => {
                $log.info('Received: ', data);
                let message = data.message;
                if (message) {
                    if (message.indexOf("exception") >= 0) {
                        this.warningMessage = message;
                    } else {
                        this.warningMessage = this.vari[0][message];
                    }
                    angular.element('#warningMess').modal('show');
                } else {
                    this.caRecord = data.caRecord;
                    this.formatDate();
                    // this.domain.setCAList(this.caListGridData);
                }
            });
    }

    /** Convert all string date into javascript object to display in UI*/
    formatDate(){
        this.caRecord.dateIdentified = this.caRecord.dateIdentified? this.frmtDateToDate(this.caRecord.dateIdentified) : null;
    }

    /** Convert string date into javascript object */
    frmtDateToDate(strDate) {
        let date = new Date(strDate);
        return date;
    }

    /** Convert date object into mm/dd/yyyy format */
    dateToFrmtDate(dateObj) {
        let date = new Date(dateObj);
        let frmtDate = (date.getMonth() + 1) + '/' + date.getDate() + '/' +  date.getFullYear();
        return frmtDate;
    }

    /** Load Ui layout from database. If there is not configuration exist in database it will load default config. */
    loadUILayout(){
        let caType = this.caRecord.caType
        let params = {
            loginId : this.userData.loginId,
            screenName : 'caIdentification',
            typeCode: caType,
            businessUnit: this.userData.businessUnit
        }
        super.loadUILayout(params).then(result =>{
            if(result && angular.isString(result.layoutObject)){
                let uiLayoutObj = angular.fromJson(result.layoutObject);
                if(uiLayoutObj) {
                    $log.info("Loading custom layout from server");
                    if(uiLayoutObj.criticalView) {
                        this.criticalView = uiLayoutObj.criticalView;
                    }
                    if(uiLayoutObj.quantityView) {
                        this.quantityView = uiLayoutObj.quantityView;
                    }
                    if(uiLayoutObj.standardView) {
                        this.standardView = uiLayoutObj.standardView;
                    }
                    if(uiLayoutObj.adminDrawerView) {
                        this.adminDrawerView = uiLayoutObj.adminDrawerView;
                    }
                } else {
                    this.defaultUiFields();                
                }
            }
            else{
                this.defaultUiFields();
                $log.info("using default UI Layout for screen:"+params.screenName+" type:"+caType);
                if (result && result.message) {
                    $log.warn("Error from server on uiLoad: ", result.message);
                }
            }
            this.assingViewDataSources(this.criticalView, this.quantityView, this.standardView, this.adminDrawerView);
            let combinedArrayOfAllSection = [this.criticalView, this.quantityView, this.standardView, this.adminDrawerView];
            this.lookUpUIElementById = super.createAndLoadLookUpMap(combinedArrayOfAllSection);            
            //Make read only
        });
    }
    
    /** Save UI layout configuration into the database */
    saveConfiguration() {
        let caType = this.caRecord.caType

        let criticalView = this.getViewWithoutDataSources(this.criticalView);
        let quantityView = this.getViewWithoutDataSources(this.quantityView);
        let standardView = this.getViewWithoutDataSources(this.standardView);
        let adminDrawerView = this.getViewWithoutDataSources(this.adminDrawerView);

        let uiLayout = {criticalView: criticalView, quantityView: quantityView, standardView: standardView, adminDrawerView: adminDrawerView};
        let uiLayoutString = angular.toJson(uiLayout);  //Angular toJson strips out any $$ properties. 
        
        let params = {
            loginId : this.userData.loginId,
            screenName : this.name,
            typeCode: caType,
            businessUnit: this.userData.businessUnit,
            layoutObject: uiLayoutString
        }
        $log.info("UI Layout save obj:", params);
        super.saveUILayout(params).then(result =>{
            if(result.message){
                this.warningMessage = "Error saving UI Layout. The layout was not saved. Error is: " + result.message;
                angular.element('#warningMess').modal('show');
            }
        });
    }


}

export default CaIdentificationController;
