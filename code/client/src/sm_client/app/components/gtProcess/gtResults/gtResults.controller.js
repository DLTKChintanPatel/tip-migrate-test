// LINT_TAG B39B2CF70AE2B457167A7F7BE0C1A7B91345BE2A14FA9234B1889384B5A0955C
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import GtProcessController from '../gtProcess.controller';
import GridController from '../../grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    activatePivotGrid,
    updatePivotGridConfig
} from '../../grid/grid.controller';


// For handling the common functionality
class GtResultsController extends GtProcessController {
    constructor(name,  dataService, $state, gtprocessdomain, $stateParams, $q, $scope, $timeout, gtprocessservice) {
        super(name, dataService, gtprocessdomain, gtprocessservice, $state, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.$state = $state;
        // this.fromState = $stateParams.fromState;
        this.gtprocessservice = gtprocessservice;
        this.parentScope = $scope.$parent.$parent.vm;
        this.gtprocessdomain = gtprocessdomain;
        // this.isInspectionComplete = true;
        // this.resultAcceptedWarnings = [];
        // this.failedCriteriaListGridContainer = this.enums.FAILED_CRITERIA_LIST_GRID_CONTAINER;
        // this.failedCriteriaGenericName = this.enums.FAILED_CRITERIA_GENERIC_NAME;
        // this.failedCriteriaListGridConfig = this.getFailedCriteriaListGridConfigs();
        // this.failedCriteriaListGridData = [];
        // this.quantities = {};
        // this.previousQuantity = {};

        let self = this;

        // $scope.$on('RECEIVING_INSPECTION_RECORD_CHANGED', () => {
        //     this.loadData();
        // });

        // $scope.$on('RELOAD_RI_RESULT', () => {
        //     this.loadData();
        // });

        // $scope.$on('SAVE_RECEIVING_INSPECTION_CHANGES', () => {
        //     this.isInspectionComplete = false;
        //     this.saveRiResult();
        // });

        // $scope.$on('CANCEL_RECEIVING_INSPECTION_CHANGES', () => {
        //     this.domain.modifiedRiIdentRec = angular.copy(this.domain.riIdentRec);
        //     this.cancelChanges();
        //     this.loadUILayout();
        //     this.loadGridData();
        //     this.loadResultRemarks();
        //     this.getAttachmentSettings();
        //     this.clearQuantities();
        //     this.domain.setFlagChange(false);
        // });

        // this.editAccessBasedOnModuleSetup = this.domain.allowViewEditInspections || (!this.objectIsEmpty(this.domain.currentSelectedRI)  && this.domain.currentSelectedRI.startedBy == this.userData.loginId);
        // this.fieldReadOnly = this.domain.isScreenReadOnly || this.objectIsEmpty(this.domain.currentSelectedRI) || !this.editAccessBasedOnModuleSetup;
        // this.getAttachmentSettings();
        // this.loadUILayout();

        // if(!this.objectIsEmpty(this.domain.currentSelectedRI) && (this.objectIsEmpty(this.domain.modifiedRiIdentRec) || this.domain.modifiedRiIdentRec.riRecord.risn != this.domain.currentSelectedRI.risn)) {
        //     if (this.objectIsEmpty(this.domain.riPwAdmin) || this.objectIsEmpty(this.domain.psPwAdmin)) {
        //         this.getPwAdmin().then(()=> {
        //             this.loadData();
        //         });
        //     } else {
        //         this.loadData();
        //     }
        // } else if (!this.objectIsEmpty(this.domain.currentSelectedRI)) {
        //     this.loadUILayout();
        //     this.loadResultRemarks();
        //     this.getAttachmentSettings();
        //     $timeout(() => { this.clearQuantities(); }, 300);
        // }
    }

    enableDisableShowHideFields(lookUpUIElementById, gtMasterRec, recordType, pmSchedList){
        let gtTypeObj = this.domain.gtType;
        if(gtTypeObj){
            lookUpUIElementById["startDate"].isReadOnly = gtTypeObj.lockCalStartdate == "T";
            lookUpUIElementById["locationCode"].isRequiredIconVisible = gtTypeObj.issuedToValidate == 'V';
            lookUpUIElementById["supplier"].isRequiredIconVisible = gtTypeObj.supValidate == "V";
            lookUpUIElementById["siteCode"].isRequiredIconVisible = this.userData.businessUnitObj.activateSupplierBySiteCode == 'T' && gtTypeObj.supValidate == "V";

            if(recordType == "C"){
                lookUpUIElementById["endLogin"].isReadOnly = gtTypeObj.editCalEmployee == 'F' || (gtTypeObj.editCalEmployee == 'T' && gtMasterRec.calIntOrExt == 'E');
                lookUpUIElementById["completeDate"].isReadOnly = gtTypeObj.editCompleteDate == 'F' || (this.domain.gtSelectRow.inspStatus == 'C' && this.userData.gtData.gtPwadmin.editClosedCal != 'T');
                lookUpUIElementById["calDueDate"].isReadOnly = gtTypeObj.lockCalDueRslt == 'T' || (this.domain.gtSelectRow.inspStatus == 'C' && this.userData.gtData.gtPwadmin.editClosedCal == 'F');
                lookUpUIElementById["nextCalDate"].isReadOnly = gtTypeObj.lockNextCalDate == 'T' || (this.domain.gtSelectRow.inspStatus == 'C' && this.userData.gtData.gtPwadmin.editClosedCal == 'F');
            }
            else{
                lookUpUIElementById["completeDate"].isReadOnly = gtTypeObj.editCompleteDate == 'F' || (this.domain.gtSelectRow.inspStatus == 'C' && this.userData.gtData.gtPwadmin.allowEditClosedPm != 'T');
                lookUpUIElementById["endLogin"].isReadOnly = gtTypeObj.editCalEmployee == 'F' || (gtTypeObj.editCalEmployee == 'T' && this.isAllEType(pmSchedList));

            }
        }
            lookUpUIElementById["cirtificateNumber"].isReadOnly = this.domain.gtSelectRow.inspStatus == 'C' && this.userData.gtData.gtPwadmin.editClosedCal != 'T';
            if(recordType == "C"){
                lookUpUIElementById["passOrFail"].isReadOnly = this.domain.gtSelectRow.inspStatus == 'C' && this.userData.gtData.gtPwadmin.editClosedCal != 'T';
                lookUpUIElementById["supplier"].isReadOnly = gtMasterRec.calIntOrExt == "I";
                lookUpUIElementById["siteCode"].isReadOnly = gtMasterRec.calIntOrExt == "I";
                lookUpUIElementById["calibrationCost"].isReadOnly = this.domain.gtSelectRow.inspStatus == 'W' || (this.domain.gtSelectRow.inspStatus == 'C' && this.userData.gtData.gtPwadmin.editClosedCal == 'F');
                lookUpUIElementById["calibWithAdj"].isReadOnly = this.domain.gtSelectRow.inspStatus == 'C' && this.userData.gtData.gtPwadmin.editClosedCal != 'T';
                lookUpUIElementById["locationCode"].isReadOnly = this.domain.gtSelectRow.inspStatus == 'C' && this.userData.gtData.gtPwadmin.editClosedCal != 'T' ? true : (this.domain.gtSelectRow.inspStatus != 'C' ? true: false) 

            }
            else{
                lookUpUIElementById["passOrFail"].isReadOnly = this.domain.gtSelectRow.inspStatus == 'C' && this.userData.gtData.gtPwadmin.allowEditClosedPm != 'T';
                lookUpUIElementById["supplier"].isReadOnly = !this.isSupplierSiteCodeEditable(pmSchedList);
                lookUpUIElementById["siteCode"].isReadOnly = !this.isSupplierSiteCodeEditable(pmSchedList);
                lookUpUIElementById["locationCode"].isReadOnly = this.domain.gtSelectRow.inspStatus == 'C' && this.userData.gtData.gtPwadmin.allowEditClosedPm != 'T' ? true : (this.domain.gtSelectRow.inspStatus != 'C' ? true: false) 

            }
    }

    isSupplierSiteCodeEditable(maintSchedList){
        let isAnyE = false;
        let existingMainIOrE = maintSchedList.map(row => row.maintainedIntOrExt);
        if(existingMainIOrE.includes("E")){
            isAnyE = true;
        }
        return isAnyE;
    }

    isAllEType(maintSchedList){
        let isAllE = true;
        let existingMainIOrE = maintSchedList.map(row => row.maintainedIntOrExt);
        if(existingMainIOrE.includes("I")){
            isAllE = false;
        }
        return isAllE;
    }

    commonValidateSupplierAndGetSiteCodes(mainRecord, supplier, businessUnit) {
        if (supplier) {
            let params = {
                "businessUnit": businessUnit,
                "supplier": supplier
            };
            this.dataService.validateSupplier(params).then(data => {
                if(data.data.message && data.data.message != "Supplier Name"){
                    this.warningMessage = data.data.message;
                    angular.element("#gtCalibResultsWarningModal").modal("show");
                }
                else{
                    mainRecord.siteCodeList = data.data.siteCodeList || [];
                    mainRecord.siteCode = "";
                    if (mainRecord.siteCodeList && mainRecord.siteCode && mainRecord.siteCodeList.indexOf(mainRecord.siteCode) < 0) {
                        mainRecord.siteCode = "";
                    }
                }
                
            });
        }
    }

    getListGridColumns(lang) {
        let columns = [{
                alignment: 'center',
                dataField: 'toolNum',
                caption: lang.TOOL_NUM
            },
            {
                alignment: 'center',
                dataField: 'toolDesc',
                caption: lang.TOOL_DESC,
                allowEditing: false,
                "cssClass":     'readonly'
            },
            {
                alignment: 'center',
                dataField: 'autoLoad',
                caption: lang.AUTO_LOADED,
                allowEditing: false,
                "cssClass":     'readonly',
                dataType: "boolean",
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.autoLoad == 'T' || data.autoLoad == true ) ? true : false;
                    return cellvalue;
                },
            },
            {
                alignment: 'center',
                dataField: 'whoModified',
                caption: lang.RECORDED_BY,
                allowEditing: false,
                "cssClass":     'readonly'
            },
            {
                alignment: 'center',
                dataField: 'dateModified',
                caption: lang.DATE_RECORDED,
                allowEditing: false,
                "dataType" : 'date',
                calculateCellValue: data => this.dateToFrmtDateDetailed(data.dateModified),
                "cssClass":     'readonly'
            },
        ];
        return columns;
    }

    getMaintSchedulingListGridColumns(lang){
        let columns = [{
            alignment: 'center',
            dataField: 'gtsn',
            caption: lang.SEQUENCE_NUMBER,
            allowEditing: false,
        },
        {
            alignment: 'center',
            dataField: 'pmType',
            caption: lang.PM_TYPE,
            allowEditing: false,
        },
        {
            alignment: 'center',
            dataField: '',
            caption: lang.CURRENT_PM_DUE,
            allowEditing: false,
            "dataType" : 'date',
            // calculateCellValue: data => this.dateToFrmtDateDetailed(data.dateModified),
        },
        {
            alignment: 'center',
            dataField: 'pmDueDate',
            caption: lang.NEXT_DUE_DATE,
            allowEditing: false,
            "dataType" : 'date',
            calculateCellValue: data => this.dateToFrmtDate(data.pmDueDate),
        },
        {
            alignment: 'center',
            dataField: 'maintainedIntOrExt',
            caption: lang.MAINTAINED_INTERNAL_EXTERNAL,
            allowEditing: false,
        },
        {
            alignment: 'center',
            dataField: 'commRefNum',
            caption: lang.PROCEDURE_CODE,
            allowEditing: false,
        },
        {
            alignment: 'center',
            dataField: 'intervalType',
            caption: lang.INTERVAL_TYPE,
            allowEditing: false,
        },
        {
            alignment: 'center',
            dataField: 'intervalQtyToDate',
            caption: lang.CURRENT_INTERVAL,
            allowEditing: false,
        },
        {
            alignment: 'center',
            dataField: 'pmIntervalFrequency',
            caption: lang.INTERVAL_FREQUENCY,
            allowEditing: false,
        },
        {
            alignment: 'center',
            dataField: 'pmIntervalDue',
            caption: lang.INTERVAL_DUE,
            allowEditing: false,
        },
        {
            alignment: 'center',
            dataField: 'pmLastIntervalCompleted',
            caption: lang.LAST_INTERVAL_COMPLETED,
            allowEditing: false,
        },
    ];
    return columns;

    }


    getAuditListGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            enabled: true
        };
        gridConfig.scrolling = {
            mode: 'infinite'
        };
        gridConfig.height = 300;
        gridConfig.bindingOptions = {
            dataSource: 'vm.results'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
        };
        gridConfig.stateStoring = initGridStateStoring(self, self.historyListGridContainer, self.historyListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.historyListGridContainer, self.historyListGenericName, self.gridConfigList, self.vari[0]);
            //Add pivot grid button
            activatePivotGrid( e, this.vari[0], this.pivotGridConfig, self.historyList );
        };
        return gridConfig;
    }

    openStdToolNumAuditTrail(self){
        if(self.domain.gtSelectRow && self.domain.gtSelectRow.toolNum){
            let params = {
                gtsn: self.domain.gtSelectRow.gtsn,
                businessUnit: self.domain.gtSelectRow.businessUnit
            }
            self.gtProcessCaliResultsService.getGtStdToolsUsedHistoryList(params).then(data =>{
                if(data.message){
                    self.warningMessage = data.message
                    angular.element("#gtCalibResultsWarningModal").modal("show");
                }
                else{
                    self.historyList = data.standardToolUsedHistoryList || [];
                    angular.element("#stdToolUsageAuditModal").modal("show");
                    self.stdToolNumHistoryListGridConfig = self.getAuditListGridConfig(self);
                }
            })
        }
    }

    getAssetStatusList(self) {
        if(!self.domain.assetStatusList) {
            let params = {
                status: "A",
                businessUnit: self.userData.businessUnit
            };
            self.dataService.getAssetStatusList( params )
                .then( data => {
                    data = data.data;
                    if ( data.message ) {
                        self.warningMessage = self.vari[0][data.message] ? self.vari[0][data.message] : data.message;
                        angular.element('#gtCalibResultsWarningModal').modal('show');
                    } else {
                        self.domain.assetStatusList = data.statusList;
                        
                    }
                } );
        }
    }
    
}

export default GtResultsController;
