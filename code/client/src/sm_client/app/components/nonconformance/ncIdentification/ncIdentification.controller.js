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
        this.loadNcIdentificationData();


    }
    
     activate() {
        super.activate();
        this.userData = this.dataService.getUser().getUserData();
        this.lookUp = {};
        this.ncRecord = {};
        this.ncIdentificationData = this.domain.getNcData();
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
    
    saveData() {
        // this.validateRequiredFields();
        this.ncRecord.ncSupplier = this.ncRecord.ncSupplier? this.ncRecord.ncSupplier : this.userData.restrictSupplier;
        this.ncRecord.businessUnit = this.ncRecord.businessUnit? this.ncRecord.businessUnit : this.userData.businessUnit;
        this.ncRecord.ncType = this.ncRecord.ncType? this.ncRecord.ncType : this.domain.getNcType().typeCode;
        this.ncRecord.ncTypeRev = this.ncRecord.ncTypeRev? this.ncRecord.ncTypeRev : this.domain.getNcType().typeRev;
        if(this.ncRecord.ncDateCreat){
            this.ncRecord.ncDateCreat = this.dateToFrmtDate(this.ncRecord.ncDateCreat);
        }else{
            this.ncRecord.ncDateCreat = $('#ncDateCreat').val()? $('#ncDateCreat').val() : null;
        }
        let ncRecordParams = {};
        ncRecordParams.nonconformance = angular.copy(this.ncRecord);
        ncRecordParams.loginId = this.userData.loginId;
        ncRecordParams.businessUnit = this.userData.businessUnit;
        ncRecordParams.isNcCreating = this.ncRecord.ncsn? false : true;
        ncRecordParams.isNcUpdating = this.ncRecord.ncsn? true : false;
        ncRecordParams.ncsn = this.ncRecord.ncsn? this.ncRecord.ncsn : 0;
        ncRecordParams.isSerialized = this.ncIdentificationData.seralized;
        ncRecordParams.isLotControlled = this.ncIdentificationData.lotControlled;
        this.ncIdentificationService.saveNcIdentification(ncRecordParams)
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
                    this.ncRecord = data.nonconformance;
                    this.formatDate();
                    // this.domain.setCAList(this.caListGridData);
                }
            });
    }


    /** Load Ui layout from database. If there is not configuration exist in database it will load default config. */
    loadUILayout(){
        let ncType = this.ncRecord.ncType
        let params = {
            loginId : this.userData.loginId,
            screenName : 'ncIdentification',
            typeCode: ncType,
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
                $log.info("using default UI Layout for screen:"+params.screenName+" type:"+ncType);
                if (result && result.message) {
                    $log.warn("Error from server on uiLoad: ", result.message);
                }
            }
            this.assingViewDataSources(this.criticalView, this.quantityView, this.standardView, this.adminDrawerView);
            let combinedArrayOfAllSection = [this.criticalView, this.quantityView, this.standardView, this.adminDrawerView];
            this.lookUpUIElementById = super.createAndLoadLookUpMap(combinedArrayOfAllSection);            
            // this.enableDisableField();
        });
    }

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
                id: "ncSummary",
                elementType: "textarea",
                displayLabelID: "NC_SUMMARY",
                isVisible: true,
                isReadOnly: false,
                isRequired: true,
                dataSourceName: "ncRecord",
                bindValue: "ncSummary",
            },
            {
                id: "ncPn",
                elementType: "input",
                displayLabelID: "PART_NUMBER",
                isVisible: true,
                isReadOnly: false,
                dataSourceName: "ncRecord",
                bindValue: "ncPn",
            },
            {
                id: "ncPnDesc",
                elementType: "input",
                displayLabelID: "PART_DESCRIPTION",
                isVisible: true,
                isReadOnly: true,
                dataSourceName: "ncRecord",
                bindValue: "ncPnDesc",
            }, 
            {
                id: "ncRecNum",
                elementType: "input",
                displayLabelID: "RECEIVER_NUMBER",
                isVisible: true,
                isReadOnly: true,
                dataSourceName: "ncRecord",
                bindValue: "ncRecNum",
            },      
            {
                id:  "ncPnRev",
                elementType: "input",
                displayLabelID: "PART_REVISION",
                isVisible: true,
                isReadOnly: true,
                dataSourceName: "ncRecord",
                bindValue: "ncPnRev",
            },         
            {
                id: "ncPo",
                elementType: "input",
                displayLabelID: "PO_NUMBER",
                isVisible: true,
                isReadOnly: false,
                dataSourceName: "ncRecord",
                bindValue: "ncPo",
            },   
            {
                id: "ncCommodity",
                elementType: "input",
                displayLabelID: "COMMODITY_CODE",
                isVisible: true,
                isReadOnly: true,
                dataSourceName: "ncRecord",
                bindValue: "ncCommodity",
            },
            {
                id: "lookUpPart",
                elementType: "number",
                displayLabelID: "PO_LINE_NUMBER",
                isVisible: true,
                isReadOnly: false,
                dataSourceName: "ncRecord",
                bindValue: "ncLn",
                ngBlurEventName: "lookUpPart",
            },
            {
                id: "ncSupplier",
                elementType: "input",
                displayLabelID: "SUPPLIER",
                isVisible: true,
                isReadOnly: false,
                dataSourceName: "ncRecord",
                bindValue: "ncSupplier",
            },
            {
                id: "ncSupPn",
                elementType: "input",
                displayLabelID: "SUPPLIER_PART_NUMBER",
                isVisible: true,
                isReadOnly: false,
                dataSourceName: "ncRecord",
                bindValue: "ncSupPn",
            },
            {
                id: "siteCode",
                elementType: "input",
                displayLabelID: "SITE_CODE",
                isVisible: true,
                isReadOnly: false,
                dataSourceName: "ncRecord",
                bindValue: "siteCode",
            },
            {
                id: "mfgPartNumber",
                elementType: "input",
                displayLabelID: "MFG_PART_NUMBER",
                isVisible: true,
                isReadOnly: true,
                dataSourceName: "ncRecord",
                bindValue: "mfgPartNumber",
            }
            

        ];
        this.quantityView = [
            {
                id: "ncLotQty",
                elementType: "input",
                displayLabelID: "LOT",
                isVisible: true,
                isReadOnly: false,
                dataSourceName: "ncRecord",
                bindValue: "ncLotQty",
            },
            {
                id: "ncQtyInsp",
                elementType: "input",
                displayLabelID: "INSPECTED",
                isVisible: true,
                isReadOnly: false,
                dataSourceName: "ncRecord",
                bindValue: "ncQtyInsp",
            },
            {
                id: "ncQtyNc",
                elementType: "input",
                displayLabelID: "NONCONFORMING",
                isVisible: true,
                isReadOnly: false,
                dataSourceName: "ncRecord",
                bindValue: "ncQtyNc",
            }
           
        ];
        this.standardView = [
            {
                id: "ncBuyer",
                elementType: "input",
                displayLabelID: "BUYER",
                isVisible: true,
                isReadOnly: true,
                dataSourceName: "ncRecord",
                bindValue: "ncBuyer",
            },
            {
                id: "customerNumber",
                elementType: "input",
                displayLabelID: "CUSTOMER",
                isVisible: true,
                isReadOnly: true,
                dataSourceName: "ncRecord",
                bindValue: "customerNumber",
            },
            {
                id: "ncInspector",
                elementType: "input",
                displayLabelID: "AUTHOR",
                isVisible: true,
                isReadOnly: true,
                dataSourceName: "ncRecord",
                bindValue: "ncInspector",
            },
            {
                id: "ncDrawNum",
                elementType: "input",
                displayLabelID: "DRAWING_NUMBER",
                isVisible: true,
                isReadOnly: false,
                dataSourceName: "ncRecord",
                bindValue: "ncDrawNum",
            },
            {
                id: "ncDateCreat",
                elementType: "date",
                displayLabelID: "DATE_CREATED",
                isVisible: true,
                isReadOnly: true,
                dataSourceName: "ncRecord",
                bindValue: "ncDateCreat",
            },
            {
                id: "ncDrawRev",
                elementType: "input",
                displayLabelID: "DRAWING_REVISION",
                isVisible: true,
                isReadOnly: false,
                dataSourceName: "ncRecord",
                bindValue: "ncDrawRev",
            },
            {
                id: "mslLevel",
                elementType: "input",
                displayLabelID: "MOISTURE",
                isVisible: true,
                isReadOnly: true,
                dataSourceName: "ncRecord",
                bindValue: "mslLevel",
            }
        ];
    }

    loadNcIdentificationData() {   
        this.bindDataToScreen();
    }

     /** bindDataToScreen binds the CA information to the UI: Fields, grids and the CA Objective attachment bar. */
    bindDataToScreen() {
        this.ncRecord = this.ncIdentificationData.ncRecord? this.ncIdentificationData.ncRecord : this.ncRecord;  
        this.formatDate();
        this.loadUILayout();
    }

       /** Convert all string date into javascript object to display in UI*/
    formatDate(){
        this.ncRecord.ncDateCreat = this.ncRecord.ncDateCreat? this.frmtDateToDate(this.ncRecord.ncDateCreat) : null;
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

    // navigateToIdentification(params) {
    //     this.$state.go('app.auditprocess.auditidentification', params);
    // }

     lookUpPart() {
        console.log('ngblur');
        let params = {
            supplierNum: "1013",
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
                        this.ncRecord.ncPnDesc = data.partDesc;
                        this.ncRecord.mfgPartNumber = data.mfgPartNumber;
                        this.ncRecord.ncCommodity = data.commRefNum;
                        this.ncRecord.ncPnRev = data.partRevision;
                        this.ncRecord.mslLevel = data.mslLevel;
                        this.ncRecord.ncBuyer = data.partBuyer;
                        // this.domain.setCAList(this.caListGridData);
                    }
                });
        }
    }

    /** Save UI layout configuration into the database */
    saveConfiguration() {
        let ncType = this.ncRecord.ncType

        let criticalView = this.getViewWithoutDataSources(this.criticalView);
        let quantityView = this.getViewWithoutDataSources(this.quantityView);
        let standardView = this.getViewWithoutDataSources(this.standardView);
        let adminDrawerView = this.getViewWithoutDataSources(this.adminDrawerView);

        let uiLayout = {criticalView: criticalView, quantityView: quantityView, standardView: standardView, adminDrawerView: adminDrawerView};
        let uiLayoutString = angular.toJson(uiLayout);  //Angular toJson strips out any $$ properties. 
        
        let params = {
            loginId : this.userData.loginId,
            screenName : this.name,
            typeCode: ncType,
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
