'use strict';
import $log from 'hlog';
import AuditProcessController from '../auditProcess.controller';
import GridController from '../../grid/grid.controller';
import AdminUIDrawerController from '../../common/adminUiDrawer/adminUiDrawer.controller';
import { gridGetSelectedRowKeys, getGridInstance, getToolBarConfig, initGridStateStoring, gridSaveEditData, gridDoubleClick} from '../../grid/grid.controller';
import { openReassignModal } from '../../common/reassigneeFindForm/reassigneeFindForm.controller';
import { openZoomMemoForm } from '../../common/zoomMemoForm/zoomMemoForm.controller';

class AuditResultController extends AuditProcessController {
    constructor(auditResultService, dataService, $state, auditprocessdomain, $stateParams, $q, $scope, $compile, $timeout) {
        super('auditResult', dataService, auditprocessdomain, auditResultService, $state, $stateParams, $q, $scope, $timeout);

        this.gridContainer = this.enums.AUDIT_RESULT_GRID_CONTAINER;
        this.generatingCaSelectListGridContainer = 'generatingCaSelectListGridContainer';
        this.caTypeListGridContainer = 'caTypeListGridContainer';
        this.auditResultGenericName = this.enums.AUDIT_RESULT_GRID_GENERIC_NAME;
        this.gridInstance = null;
        this.gridConfig = null;
        this.auditResultService = auditResultService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.fromState = this.$state.previousState.url;
        $log.info("auditResult fromState:", this.fromState);
        this.auditCriteriaGridData = [];
        this.auditToCaListGridData =[]
        this.params = this.domain.getAuditIdentificationParams();
        this.isAuditReadOnly = ((this.params && this.params.isAuditViewOnly)? true : false);
        var self = this;
        this.state = $state
        this.stateParams = $stateParams;
        this.defaultContacts = [];
        this.unsavedDataIsOk = false
        this.dataChanged = false
        this.$scope = $scope;
        this.$compile = $compile;
        this.loadDataBasedOnPreviousState()
        if (this.vari) {
            this.activate(self);
        } else {
            $scope.$on('LANGUAGE_READY', function (event, arg) {
                self.vari = self.dataService.returnLanguage();
                self.activate(self);
            });
        }

        if ( this.fromState && !this.fromState.startsWith("/audit") ) {
            this.setHeaderInfo(this.domain.getSelectedListRow(), this.parentScope);
        }

        $scope.$on('AM_RECORD_SAVE', function(event,arg){
            self.saveAudit();
         });

        this.gridCanEdit = this.params.isAuditViewOnly ? false : true;
        this.isRecordViewOnly = this.params.isAuditViewOnly ? true : false;

        this.instructionText = "Describe Instruction";
        this.placeholderText = "Placeholder Text";
        this.uiDataSource = {};

        this.internalUser = (this.userData.restrictSupplier==null? true:false);

        this.resultAttachSettings = {
            isViewOnly: true,
            moduleType: "AM",
            canInsertAttachment: true,
            maxAttachmentSize: 0,
            allowProprietary: false,
            canShowProprietary: false,
            businessUnit: "",
            attachmentGrp: 0,
            viewingDoc: false
        };
        this.instructionAttachSettings = {
            isViewOnly: true,
            moduleType: "AM",
            canInsertAttachment: false,
            maxAttachmentSize: 0,
            allowProprietary: false,
            canShowProprietary: false,
            businessUnit: "",
            attachmentGrp: 0,
            viewingDoc: false
        };
        this.auditorsRemarksAttachSettings = {
            isViewOnly: false,
            moduleType: "AM",
            canInsertAttachment: true,
            maxAttachmentSize: 0,
            allowProprietary: false,
            canShowProprietary: false,
            businessUnit: "",
            attachmentGrp: 0,
            viewingDoc: false
        };

        this.sortableObptions = {
            connectWith: '#parentId .tipitem',
            'ui-floating': true,
            stop: function (e, ui) {
                var logEntry = self.adminDrawerElements.map(function (i) {
                    return i.id;
                }).join(', ');
                console.log('After: ' + logEntry);
            }
        }
        this.sortableObptions2 = {
            connectWith: '#parentId .tipitem',
            'ui-floating': true,
            stop: function (e, ui) {
                var logEntry2 = self.criteriaSectionElements.map(function (i) {
                    return i.id;
                }).join(', ');
                console.log('After: ' + logEntry2);
            }
        }
        this.sortableObptions3 = {
            connectWith: '#parentId .tipitem',
            'ui-floating': true,
            stop: function (e, ui) {
                var logEntry3 = self.resultSectionElements.map(function (i) {
                    return i.id;
                }).join(', ');
                console.log('After: ' + logEntry3);
            }
        }

        if(this.userData.isWebAdmin == false){
            this.sortableObptions = {
                disabled : true
            }
            this.sortableObptions2 = {
                disabled : true
            }
            this.sortableObptions3 = {
                disabled : true
            }
        }

        //If auditTypeCode is present in parameter that means, User is in UI config mode so we do not need to load data
        if (!this.params.auditTypeCode) {
            this.offlineStatus(this.params);
            this.loadCriteria(this.params);
        } else {
            this.loadUILayout(this.params.auditTypeCode, this.params.auditTypeRev);
        }
        this.selRowKey = null;
        this.selRowData = null;

        $scope.$on('tip:logout', (event) => {
            $log.info("auditresult tip:logout");
            this.removeOrAddListeners(false);
            var doLogout = this.cleanup("tip:logout");
            if ( angular.isUndefined(doLogout) ) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });

        $scope.$on('AM_RECORD_CHANGED', function(event,arg){
            self.loadCriteria(self.domain.getSelectedListRow());
         });

        $scope.$on('AM_RELOAD', function(event,arg){
            self.loadCriteria(self.domain.getSelectedListRow());
        });
    }

    setAttachmentBars() {
        $log.info('setAttachmentBars');
        this.setupAttachBars(this.resultAttachSettings);
        this.setupAttachBars(this.instructionAttachSettings);
        this.setupAttachBars(this.auditorsRemarksAttachSettings);
    }

    loadDataBasedOnPreviousState(){
        if(this.state.previousState.name == "app.auditprocess.auditresult"){
            console.log("AmIdentification params from CA Info:", this.stateParams)
            this.domain.setAuditIdentificationParams(this.stateParams.amIdentificationPrams)
        }
    }

    activate(self) {
        super.activate();
        this.isFirstLoad = true;
    }

    setGridConfigForCriteriaGrid(){
        let self1 = this
        this.gridConfig = new GridController().getGridDefaultConfig();      //Load default config from Grid Component
        this.gridConfig['columns'] = this.getAuditResultGridColumns(this.vari[0]);
        this.gridConfig['editing'] = {
            mode: 'cell'
        }
        this.gridConfig['bindingOptions'] = {
            dataSource: 'vm.results',
            'editing.allowUpdating': 'vm.gridcanedit',
        }
        let superCustomizeColumns = this.gridConfig['customizeColumns'];
        this.gridConfig['customizeColumns'] = (columns , refreshColumnOnly) => {
            superCustomizeColumns(columns); 
            if(refreshColumnOnly){
                return;
            }
            $.each(columns, function (index, col) {
                if (col.dataField === 'amResult.pfCode') {
                    col.lookup = {
                        dataSource: self1.auditCriteriaAndDetails.passFailCodesListDTO,
                        valueExpr: 'pfCode',
                        displayExpr: 'pfCode'
                    }
                }
                if (col.dataField === 'amResult.operationStatus') {
                    col.lookup = {
                        dataSource: self1.auditCriteriaAndDetails.gOperationStatusList,
                        valueExpr: 'statusCode',
                        displayExpr: 'statusCode'
                    }
                }
            });
        }
        let superOnContentReady = this.gridConfig['onContentReady'];
        this.gridConfig['onContentReady'] = (e) => {   
            $log.info('onContentReady');
            superOnContentReady(e); 
            this.gridInstance = e.component;
            /* var selectedRowKeys = e.component.getSelectedRowKeys();
             if (selectedRowKeys == undefined || selectedRowKeys.length === 0) {
                     e.component.selectRowsByIndexes(0);
                     selectedRowKeys = e.component.getSelectedRowKeys();
             }
             if(selectedRowKeys != undefined && selectedRowKeys.length !== 0) {
                      $log.info('selected row data', e.component.getSelectedRowsData()[0]);
                      e.component.editRow(e.component.getRowIndexByKey(selectedRowKeys[0])); //test

             }*/
        }
        this.gridConfig['onSelectionChanged'] = (e) => {
            $log.info('onSelectionChanged', e);
            let cont = true;
            let dataGrid = e.component;
            if (this.selRowData && this.selRowKey) {
                let deferred = gridSaveEditData(this.gridContainer);
                deferred.done(function (result) {
                    cont = self1.saveCriteriaRow(self1.selRowData.amResult, self1.selRowData.amResult, self1.selRowKey);
                    if (cont){
                        self1.changeRow(e.selectedRowKeys[0], dataGrid);
                    }
                });
            } else {
                if (cont){
                    this.changeRow(e.selectedRowKeys[0], dataGrid);
                }
            }
        }
        this.gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            e.component.selectRows(e.key, true);
            /*e.component.editRow(e.rowIndex);
            if(e.isSelected && !this.isRecordViewOnly && this.lookUpUIElementById){
                this.lookUpUIElementById[2].isReadOnly = false;
                this.resultAttachSettings.isViewOnly = false;
            }*/
        }

        this.gridConfig['onCellClick'] = (e) =>{
            $log.info('onCellClick ', e);
            this.selectedRows = e.key;
            e.component.selectRows(e.key, false);
        }

        this.gridConfig['onEditingStart'] = (e) => {
            $log.info('onEditingStart', e);
            //Need to check this.selectedRows == e.data because onEditingStart start called every row if boolean column exist in grid
            if(this.gridInstance && (this.selectedRows == e.data)){
                let rowData = e.data;
                this.hasRequiredSkill = true;
                if (rowData.amResult.skillLevel) {
                    var hasSkill = this.auditCriteriaAndDetails.employeeSkills.some(skill => {
                        return skill === rowData.amResult.skillLevel;
                    });
                    if (!hasSkill) {
                        if ( !self1.isFirstLoad ) {
                            let tmsg = self1.vari[0].NO_REQUIRED_SKILL;
                            self1.warningMessage = tmsg.replace("%1%", rowData.amResult.skillLevel);
                            angular.element('#warningMess').modal('show');
                        }
                        self1.hasRequiredSkill = false;
                        e.cancel = true;
                    }
                }
                self1.isFirstLoad = false;
            }else{
                //If we don't cancel this editing and if we click on any boolean cell, then onCellClick won't called.
                //Hence selected row data would be different then actual selected data in grid
                if(e.column.dataField == 'amResult.caRequired'){
                    e.cancel = true;
                }
            }
        }
        this.gridConfig['onRowUpdated'] = (e) => {
            $log.info('onRowUpdated', e);
            //this.saveCriteriaRow(e.data.amResult, e.key.amResult, e.key);
            self1.isFirstLoad = false;
        }
        this.gridConfig['onRowPrepared'] = (e) => {
            $log.info('onRowPrepared', e);
            if (e.isEditing && e.isSelected && this.lookUpUIElementById) {
                this.lookUpUIElementById[2].isReadOnly = this.isAuditReadOnly;
                this.resultAttachSettings.isViewOnly = this.isAuditReadOnly;
            } else {
                if (this.lookUpUIElementById) {
                    this.lookUpUIElementById[2].isReadOnly = this.isAuditReadOnly;
                    this.resultAttachSettings.isViewOnly = this.isAuditReadOnly;
                }
            }
        }
        this.gridConfig['paging'] = { pageSize: 8 }
        this.gridConfig['stateStoring'] = initGridStateStoring(this, this.gridContainer, this.auditResultGenericName);
        this.gridConfig['onToolbarPreparing'] = (e) => getToolBarConfig(e, this, this.gridContainer, this.auditResultGenericName, this.gridConfigList, this.vari[0]);

    }

    setAuditToCaListGrid() {
        this.auditToCaListGridContainer = this.enums.AUDIT_TO_CA_LIST_GRID_CONTAINER;
        this.auditToCaListGeneraicName = this.enums.AUDIT_TO_CA_LIST_GRID_GENERIC_NAME;
        this.gridConfigForAuditToCaList = new GridController().getGridDefaultConfig();
        this.gridConfigForAuditToCaList['columns'] = this.auditResultService.getAuditToCaListGridColumns(this.vari[0]);
        this.gridConfigForAuditToCaList['stateStoring'] = initGridStateStoring(this, this.auditToCaListGridContainer, this.auditToCaListGeneraicName);
        this.gridConfigForAuditToCaList['onToolbarPreparing'] = (e) => getToolBarConfig(e, this, this.auditToCaListGridContainer, this.auditToCaListGeneraicName, this.gridConfigForAuditToCaList, this.vari[0]);
        this.auditToCaListGridData = this.auditCriteriaAndDetails.caRecordsList
    }

    changeRow(rowData, gridInstance){
        this.selRowKey = rowData;
        this.selRowData = rowData;
        this.updateCriteriaSection(rowData);
        gridInstance.editRow(gridInstance.getRowIndexByKey(rowData));
    }

    defaultUiFields() {
        this.adminDrawerElements = [

        ];

        this.criteriaSectionElements = [
            {
                id: 1,
                elementType: "attachmentbarWithTextarea",
                displayLabelID: "INSTRUCTION",
                isVisible: true,
                isReadOnly: true,
                dataSourceName: "uiDataSource",
                bindValue: "instructionText",
                attachmentSettingsName: "instructionAttachSettings",
                zoomMemoEventName: "openZoomMemoForm"
            }, {
                id: 2,
                elementType: "attachmentbarWithTextarea",
                displayLabelID: "RESULT",
                isVisible: true,
                isReadOnly: true,
                dataSourceName: "uiDataSource",
                bindValue: "resultText",
                attachmentSettingsName: "resultAttachSettings",
                attachmentSaveEventName: "saveResultAttachments",
                ngChangeEventName: "inputChanged",
                zoomMemoEventName: "openZoomMemoForm"
            }, {
                id: 3,
                elementType: "input",
                displayLabelID: "REVISION",
                isVisible: true,
                isReadOnly: true,
                dataSourceName: "uiDataSource",
                bindValue: "revision"
            }, {
                id: 4,
                elementType: "input",
                displayLabelID: "DATE_REVISED",
                isVisible: true,
                isReadOnly: true,
                dataSourceName: "uiDataSource",
                bindValue: "revisionDate"
            }
        ];

        this.resultSectionElements = [
            {
                id: 5,
                elementType: "attachmentbarWithTextarea",
                displayLabelID: "AUDITORS_REMARKS",
                isVisible: true,
                dataSourceName: "uiDataSource",
                bindValue: "auditorsRemarks",
                attachmentSettingsName: "auditorsRemarksAttachSettings",
                attachmentSaveEventName: "saveAuditorRemarksAttachments",
                zoomMemoEventName: "openZoomMemoForm"
            }, {
                id: 6,
                elementType: "input",
                displayLabelID: "PASS_OR_FAIL",
                isVisible: true,
                isReadOnly: true,
                dataSourceName: "uiDataSource",
                bindValue: "passFail",
            }, {
                id: 8,
                elementType: "input",
                displayLabelID: "DATE_COMPLETED",
                isVisible: true,
                isReadOnly: true,
                dataSourceName: "uiDataSource",
                bindValue: "dateAuditCompleted",
            }, {
                id: 9,
                elementType: "input",
                displayLabelID: "REVISED_BY",
                isVisible: true,
                isReadOnly: true,
                dataSourceName: "uiDataSource",
                bindValue: "revisedBy",
                isDrilldown: true,
                drilldownClickEventName: 'drilldownStandaloneRevisedBy'
            }, {
                id: 10,
                elementType: "input",
                displayLabelID: "COMPLETED_BY",
                isVisible: true,
                isReadOnly: true,
                dataSourceName: "uiDataSource",
                bindValue: "completedByName",
                isDrilldown: true,
                drilldownClickEventName: 'drilldownCompletedBy'
            }
        ];

    }

    drilldownStandaloneRevisedBy() {
        this.viewInfoDrilldown(this.uiDataSource.revisedBy, this.vari[0].REVISED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
    }

    drilldownCompletedBy() {
        this.viewInfoDrilldown(this.uiDataSource.completedByName, this.vari[0].COMPLETED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
    }

    saveCriteriaRow(modifiedData, rowData, key) {
        let result = true;
        //If user do not have required skill to pass/fail criteria then allow row change without saving
        if (!this.isAuditReadOnly && this.hasRequiredSkill) {
            let params = {
                amsn: rowData.amsn,
                critSn: rowData.critSn,
                critCode: rowData.critCode,
                critType: rowData.critType,
                passFailCode: modifiedData.pfCode ? modifiedData.pfCode : rowData.pfCode,
                operationStatus: modifiedData.operationStatus ? modifiedData.operationStatus : rowData.operationStatus,
                caRequired: rowData.caRequired,
                caNumber: rowData.caNumber,
                resultMtsn: rowData.resultMtsn,
                resultMemoText: this.resultText == this.uiDataSource.resultText ? null : this.uiDataSource.resultText,
                resultAttachmentGrp: this.uiDataSource.attachmentUpdated ? this.resultAttachSettings.attachmentGrp : 0,
                businessUnit: rowData.businessUnit
            }
            this.rowDataToSave = params; //Need to access params from html as vm.rowDataToSave
            this.updatedRow = key;
            result = this.validateRowSave(modifiedData, rowData, key, params);
        }
        return result;
    }
    validateRowSave(modifiedData, rowData, key, rowDataToSave){
        let contin = false;
        if (this.getAuditCriteriaPassFailData(rowData.critCode) == 'T' && this.auditCriteriaAndDetails.auditSettings.requestPassFail == 'P') {
            if (rowData.pfCode) {
                this.doSave(rowDataToSave, key, true);
                contin = true;
            } else {
                this.warningMessage = this.vari[0].PASS_FAIL_IS_REQUIRED;
                angular.element('#warningMess').modal('show');
                let gridInstance = getGridInstance(this.gridContainer);
                gridInstance.selectRowsByIndexes([gridInstance.getRowIndexByKey(key)]);
            }
        }
        else if (this.getAuditCriteriaPassFailData(rowData.critCode) == 'T' && this.auditCriteriaAndDetails.auditSettings.requestPassFail == 'M') {
            if (rowData.pfCode) {
                this.doSave(rowDataToSave, key, true);
                contin = true;
            } else {
                this.warningMessage = this.vari[0].PASS_FAIL_IS_REQUIRED_CONTINUE;
                angular.element('#OKCancelWarn').modal('show');
            }
        }
        else { //If 'N';
            this.doSave(rowDataToSave, key, true);
            contin = true;
        }
        return contin;
    }

    clickNo(){
        let gridInstance = getGridInstance(this.gridContainer);
        gridInstance.selectRowsByIndexes([gridInstance.getRowIndexByKey(this.updatedRow)]);
    }

    clickYes() {
        this.doSave(this.rowDataToSave, this.updatedRow);
        let gridInstance = getGridInstance(this.gridContainer);
        this.changeRow(gridGetSelectedRowKeys(this.gridContainer)[0], gridInstance);
    }

    doSave(rowDataToSave, key, hideLoadPanel) {
        this.auditResultService.saveCriteriaRow(rowDataToSave , hideLoadPanel)
            .then(data => {
                if (data.message) {
                    this.warningMessage = data.message;
                    angular.element('#warningMess').modal('show');
                } else {
                    if(data.isSuccess){
                        angular.merge(key.amResult, data.amResult);
                        key.amResult.isTextRevised = 'F';
                        this.dataChanged = false
                        this.resultText = this.uiDataSource.resultText;
                        this.uiDataSource.attachmentUpdated = false;
                    }
                }
            });
    }

    loadUILayout(auditType, revision) {
        let params = {
            loginId: this.userData.loginId,
            screenName: 'auditResult',
            typeCode: auditType,
            typeRev: revision,
            businessUnit: this.userData.businessUnit
        }
        super.loadUILayout(params).then(result => {
            if (result && angular.isString(result.layoutObject)) {
                this.defaultUiFields();
                let uiLayoutObj = angular.fromJson(result.layoutObject);
                let allSavedElements = super.createAndLoadLookUpMap([uiLayoutObj.criticalView, uiLayoutObj.standardView, uiLayoutObj.adminDrawerView]);
                let allDefaultElements = super.createAndLoadLookUpMap([this.criteriaSectionElements, this.resultSectionElements, this.adminDrawerElements]);
                if (uiLayoutObj) {
                    $log.info("Loading custom layout from server");
                    if (uiLayoutObj.criticalView) {
                        this.criteriaSectionElements = this.mergeUiLayout(uiLayoutObj.criticalView, this.criteriaSectionElements, allSavedElements, allDefaultElements);
                    }
                    if (uiLayoutObj.standardView) {
                        this.resultSectionElements = this.mergeUiLayout(uiLayoutObj.standardView, this.resultSectionElements, allSavedElements, allDefaultElements);
                    }
                    if (uiLayoutObj.adminDrawerView) {
                        this.adminDrawerElements = this.mergeUiLayout(uiLayoutObj.adminDrawerView, this.adminDrawerElements, allSavedElements, allDefaultElements);
                    }
                }
            }
            else {
                this.defaultUiFields();
                $log.info("using default UI Layout for screen:" + params.screenName + " type:" + auditType);
                if (result && result.message) {
                    $log.warn("Error from server on uiLoad: ", result.message);
                }
            }
            this.assingViewDataSources(this.criteriaSectionElements, this.resultSectionElements, this.adminDrawerElements);
            let combinedArrayOfAllSection = [this.criteriaSectionElements, this.resultSectionElements, this.adminDrawerElements];
            this.lookUpUIElementById = super.createAndLoadLookUpMap(combinedArrayOfAllSection);
            this.applyMenuItemAccess();
            if (this.isRecordViewOnly) {
                this.lookUpUIElementById[5].isReadOnly = true;
                this.auditorsRemarksAttachSettings.isViewOnly = true;
            }
            if (this.internalUser) {
                this.lookUpUIElementById[2].isReadOnly = this.isAuditReadOnly;
                this.resultAttachSettings.isViewOnly = this.isAuditReadOnly;
            }
        });
    }
    assingViewDataSources(criticalView, standardView, adminDrawerView) {
        this.assignUILayoutDataSources(criticalView);
        this.assignUILayoutDataSources(standardView);
        this.assignUILayoutDataSources(adminDrawerView);
    }
    saveResultAttachments(attachmentGrp) {
        this.resultAttachSettings.attachmentGrp = attachmentGrp;
        //Mark criteria row as updated so it saves.
        //Get editing row and update a value?
        this.uiDataSource.attachmentUpdated = true;
    }
    saveAuditorRemarksAttachments(attachmentGrp) {
        this.auditorsRemarksAttachSettings.attachmentGrp = attachmentGrp;
        //Save the audit record.
        this.saveAudit();
    }
    saveAudit(cleanup) {
        //Save grid row
        // let selectedRows = gridGetSelectedRowKeys(this.gridContainer);
        // if(selectedRows.length > 0){
        //     let rowData = selectedRows[0];
        //     if(rowData){
        //         let params = {
        //             amsn: rowData.amResult.amsn,
        //             critSn: rowData.amResult.critSn,
        //             critCode: rowData.amResult.critCode,
        //             critType: rowData.amResult.critType,
        //             passFailCode: rowData.amResult.pfCode,
        //             operationStatus: rowData.amResult.operationStatus,
        //             caRequired: rowData.amResult.caRequired,
        //             resultMtsn: rowData.amResult.resultMtsn,
        //             resultMemoText: this.resultText == this.uiDataSource.resultText ? null : this.uiDataSource.resultText,
        //             resultAttachmentGrp: this.uiDataSource.attachmentUpdated ? this.resultAttachSettings.attachmentGrp : 0,
        //             businessUnit: rowData.amResult.businessUnit
        //         }
        //         this.doSave(params, rowData, true)
        //     }
        // }
        let self2 = this;
        let deferred = gridSaveEditData(this.gridContainer);
        deferred.done(function (result) {
            let dataGrid = getGridInstance(self2.gridContainer);
            let selRowData = dataGrid.getSelectedRowsData();
            let selRowKey = gridGetSelectedRowKeys(self2.gridContainer)[0];
            let cont = false
            if(selRowData &&  selRowData[0] && selRowKey){
                 cont = self2.saveCriteriaRow(selRowData[0], selRowData[0].amResult, selRowKey);
            }
            else{
                cont = true
            }
            if (cont){
                //Save Auditor's remarks
                let params = {
                    loginId: self2.userData.loginId,
                    businessUnit: self2.userData.businessUnit,
                    amSn: self2.uiDataSource.amsn,
                    inspMtsn: self2.uiDataSource.inspMtsn,
                    auditRemarksText: '',
                    attachmentGrp: self2.auditorsRemarksAttachSettings.attachmentGrp
                }

                if (self2.auditorsRemarksText != self2.uiDataSource.auditorsRemarks) {
                    params.auditRemarksText = self2.uiDataSource.auditorsRemarks;
                    if (cleanup) {
                        self2.auditResultService.saveAuditRecordAndCleanup(params, cleanup);
                    } else {
                        self2.auditResultService.saveAuditRecord(params).then(data => {
                            if (data.message) {
                                self2.warningMessage = data.message;
                                angular.element('#warningMess').modal('show');
                            }
                        });
                    }
                } else {
                    self2.auditResultService.saveAuditRecordAndCleanup(params, cleanup);
                }
            }
            self2.unsavedDataIsOk = true;
        });


    }

    getAuditCriteriaPassFailData(critCode){
        let selItem = this.auditCriteriaGridData.filter(function(item) {
            return item.amResult.critCode === critCode;
          })[0];
        return selItem.passFailRequired;

    }

    saveUILayout(auditType, auditTypeRev) {
        //remove dataSource so the object is not saved in the json string in the database.
        let criticalView = this.getViewWithoutDataSources(this.criteriaSectionElements);
        let standardView = this.getViewWithoutDataSources(this.resultSectionElements);
        let adminDrawerView = this.getViewWithoutDataSources(this.adminDrawerElements);

        let uiLayout = { criticalView: criticalView, standardView: standardView, adminDrawerView: adminDrawerView };
        let uiLayoutString = angular.toJson(uiLayout);  //Angular toJson strips out any $$ properties.
        let params = {
            loginId: this.userData.loginId,
            screenName: this.name,
            typeCode: auditType,
            typeRev: auditTypeRev,
            businessUnit: this.userData.businessUnit,
            layoutObject: uiLayoutString
        }
        $log.info("UI Layout save obj:", params);
        super.saveUILayout(params).then(result => {
            if (result.message) {
                this.warningMessage = this.vari[0].ERROR_SAVING_UI_LAYOUT + result.message;
                angular.element('#warningMess').modal('show');
            }
        });
    }

    saveConfiguration() {
        let auditType = this.uiDataSource.auditType ? this.uiDataSource.auditType : this.params.auditTypeCode;
        let auditTypeRev = this.uiDataSource.auditTypeRev ? this.uiDataSource.auditTypeRev : this.params.auditTypeRev;
        this.saveUILayout(auditType, auditTypeRev);
    }

    applyMenuItemAccess() {
        /*Based on menu item access set following flag
          For accessType == "E" default permissions will apply*/
        if ((this.userData.restrictSupplier && this.userData.menuAccessMap.PSfrmAMAudit384.accessType == "V") || ( this.auditCriteriaAndDetails && this.auditCriteriaAndDetails.auditRecord.auditStatus != "S") || ( this.auditCriteriaAndDetails && this.auditCriteriaAndDetails.auditRecord.RStatus == "I") || (this.auditCriteriaAndDetails.auditRecord && this.auditCriteriaAndDetails.auditRecord.businessUnit != this.userData.businessUnit)) {
            this.setScreenViewOnly();
        }
    }

    /**Set screen in view only mode */
    setScreenViewOnly() {
        this.gridCanEdit = false;
        this.isAuditReadOnly = true;
        this.auditorsRemarksAttachSettings.isViewOnly = true;
        this.resultAttachSettings.isViewOnly = true;
        let combinedArrayOfAllSection = [];
        if ( this.criteriaSectionElements ) {
            combinedArrayOfAllSection.push(this.criteriaSectionElements);
        }
        if ( this.resultSectionElements ) {
            combinedArrayOfAllSection.push(this.resultSectionElements);
        }
        super.setScreenViewOnly(combinedArrayOfAllSection);
    }

    reassignAudit() {
        let params = {
            supplier: this.userData.loginId,
            businessUnit: this.userData.businessUnit,
            amsn: this.uiDataSource.amsn,
            siteCode: this.userData.defaultSiteCode,
            activateSupplierBySiteCode: this.userData.activateSupplierBySiteCode
        }
        $log.info("UI Layout save obj:", params);
        this.auditResultService.reassignAudit(params).then(data => {
            $log.info(' this.auditResultService.reassignAudit data: ', data);
            if (data.message) {
                this.warningMessage = this.vari[0].ERROR_SAVING_UI_LAYOUT + data.message;
                angular.element('#warningMess').modal('show');
            } else {
                this.warningMessage = this.vari[0].AUDIT_HAS_BEEN_REASSIGNED_BACK_TO + " " + "SQE" + ".";
                angular.element('#warningMess').modal('show');
            }
        });
    }

    loadCriteria(params) {
        let request = {
            amSn: params.amsn,
            loginId: this.userData.loginId,
            businessUnit: params.businessUnit,
            auditTypeCode: params.auditType,
            auditTypeRev: params.auditTypeRev,
            lockRecord: !this.isRecordViewOnly
        }
        if (request.amSn && request.loginId && request.businessUnit && request.auditTypeCode) {
            this.isAuditReadOnly = false;
            this.auditResultService.getCriteria(request)
                .then(data => {
                    $log.info('Received: ', data);

                    if (data.message && data.messageType == 'ERROR') {
                        this.$state.go('error', { data: data.message });
                    } else if (data.message && data.messageType == 'INFO') {
                        this.warningMessage = data.message;
                        angular.element('#warningMess').modal('show');

                        /*Make read only screen when record is locked*/
                        this.isRecordViewOnly = true
                        this.setScreenViewOnly();
                        this.gridCanEdit = false;
                    }
                    this.auditCriteriaAndDetails = data;
                    this.auditCriteriaGridData = this.auditCriteriaAndDetails.criteriaDetailsResponseListDTO;
                    this.loadUILayout(data.auditRecord.auditType, data.auditRecord.auditTypeRev)
                    this.updateResultSection(this.auditCriteriaAndDetails.auditRecord);
                    this.setAttachmentBars();
                    this.setGridConfigForCriteriaGrid();
                    this.setAuditToCaListGrid();
                    if (params && params.isAuditViewOnly) {
                        this.setScreenViewOnly();
                    } else if(this.userData.restrictSupplier) {
                        this.getDefaultContacts();
                    }
                    

                });
        }
    }

    updateCriteriaSection(rowData) {
        this.uiDataSource.revision = rowData.amResult.revision;
        this.uiDataSource.revisionDate = rowData.amResult.revisionDate;
        this.uiDataSource.instMtsn = rowData.instMtsn;
        //If criteria is from MBU then load attachment from MBU
        this.instructionAttachSettings.businessUnit = rowData.amResult.origBusinessUnit;
        this.instructionAttachSettings.attachmentGrp = rowData.attachmentGrp;
        this.resultAttachSettings.attachmentGrp = rowData.amResult.resultAttachmentGrp;
        this.getCriteriaSectionMemoText(rowData);
        this.uiDataSource.resultMtsn = rowData.amResult.resultMtsn;
    }

    updateResultSection(auditRecord) {
        $log.info('auditRecord: ', auditRecord);
        let auditorRemarksMemoReqDto = {
            mtsn: auditRecord.inspMtsn,
            businessUnit: auditRecord.businessUnit
        };
        if (auditorRemarksMemoReqDto.mtsn != null && auditorRemarksMemoReqDto.mtsn != 0) {
            this.auditResultService.getMemoText(auditorRemarksMemoReqDto)
                .then(data => {
                    this.uiDataSource.auditorsRemarks = data.text;
                    this.auditorsRemarksText = data.text;
                });
        } else {
            this.uiDataSource.auditorsRemarks = '';
            this.auditorsRemarksText = '';
        }
        this.auditorsRemarksAttachSettings.attachmentGrp = auditRecord.attachmentGrp;
        this.uiDataSource.amsn = auditRecord.amsn;
        this.uiDataSource.inspMtsn = auditRecord.inspMtsn;
        this.uiDataSource.auditType = auditRecord.auditType;
        this.uiDataSource.auditTypeRev = auditRecord.auditTypeRev;
        this.uiDataSource.passFail = auditRecord.passFail;
        this.uiDataSource.qtyPassedPercent = auditRecord.pcntPassed;
        this.uiDataSource.completedByName = auditRecord.completedByName;
        this.uiDataSource.dateAuditCompleted = auditRecord.dateCompleted;
        this.uiDataSource.revisedBy = auditRecord.whoModified;
        this.uiDataSource.totalPossible = auditRecord.totalPossible;
        this.uiDataSource.totalScore = auditRecord.totalScore;
        this.uiDataSource.totalPosWeighted = auditRecord.totalPosWeighted;
        this.uiDataSource.totalWeighted = auditRecord.totalWeighted;
        this.uiDataSource.pcntMaxWeighted = auditRecord.pcntMaxWeighted;
        this.uiDataSource.totalPassed = auditRecord.totalPassed;
        this.uiDataSource.totalFailed = auditRecord.totalFailed;
    }

    getCriteriaSectionMemoText(rowData) {
        let instMemoReqDto = {
            mtsn: rowData.instMtsn,
            businessUnit: rowData.amResult.origBusinessUnit
        };
        if (instMemoReqDto.mtsn != null && instMemoReqDto.mtsn != 0) {
            this.auditResultService.getMemoText(instMemoReqDto)
                .then(data => {
                    this.uiDataSource.instructionText = data.text;
                    rowData.instructionText = data.text
                });
        } else {
            this.uiDataSource.instructionText = '';

        }

        let resultMemoReqDto = {
            mtsn: rowData.amResult.resultMtsn,
            businessUnit: rowData.amResult.businessUnit
        };
        if (resultMemoReqDto.mtsn != null && resultMemoReqDto.mtsn != 0) {
            this.auditResultService.getMemoText(resultMemoReqDto)
                .then(data => {
                    this.uiDataSource.resultText = data.text;
                    rowData.resultText = data.text
                    this.resultText = data.text;
                });
        } else {
            this.uiDataSource.resultText = '';
            this.resultText = '';
        }

    }

    cleanup(eventType, event) {
        $log.info("cleanup eventType =" + eventType);
        var doLogout = true;
        switch(eventType) {
            case "stateChange":
                super.cleanup();
                $log.info("goingtostate=", super.getGoingToState());
                // if (super.getGoingToState() != "app.auditprocess.auditidentification") {
                if (this.auditorsRemarksText != this.uiDataSource.auditorsRemarks || this.dataChanged) {
                    // this.saveAudit(false);
                    if(!this.unsavedDataIsOk){
                        event.preventDefault();
                        angular.element('#unsavedDataWarning').modal('show');
                    }

                }
                switch (super.getGoingToState()) {
                    case "app.auditprocess.auditidentification":
                    case "app.auditprocess.offlineAudit":
                        break;
                    default:
                        this.unlockAudit();
                        break;
                }
                doLogout = false;
                break;
            case "tip:download":
                if (this.resultAttachSettings.viewingDoc || this.instructionAttachSettings.viewingDoc || this.auditorsRemarksAttachSettings.viewingDoc) {
                    this.resultAttachSettings.viewingDoc = false;
                    this.instructionAttachSettings.viewingDoc = false;
                    this.auditorsRemarksAttachSettings.viewingDoc = false;
                    doLogout = false;
                }
                break;
            case "unloadHandler":
            case "tip:logout":
                super.cleanup();
                this.saveAudit(true);
                doLogout = false;
                break;

        }
        return doLogout;
    }

    unlockAudit() {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "loginId": this.userData.loginId,
            "amSn": this.uiDataSource.amsn
        }
        this.auditResultService.unlockAudit(params);
    }





    //offline
    offlineStatus(params) {
        var indexedDB = window.indexedDB || window.mozIndexedDB || window.webkitIndexedDB || window.msIndexedDB;
        window.IDBTransaction = window.IDBTransaction || window.webkitIDBTransaction || window.msIDBTransaction || { READ_WRITE: "readwrite" };
        window.IDBKeyRange = window.IDBKeyRange || window.webkitIDBKeyRange || window.msIDBKeyRange;

        var open = indexedDB.open("offlineAudit", 1);

        open.onupgradeneeded = function () {
            var db = event.target.result;
            var store = db.createObjectStore("offlineAudit", { keypath: "audit" });

        };

        open.onsuccess = function (e) {
            var db = e.target.result;
            var tx = db.transaction("offlineAudit", "readwrite");
            var store = tx.objectStore("offlineAudit");
            if (params && params.amsn) {
                var getStatus = store.get(params.amsn);
                getStatus.onsuccess = function () {
                    if (getStatus.result == params.amsn) {
                        $("#offlineButton").removeClass("btn btn-primary btn-md").addClass("btn btn-warning btn-md");
                    }
                    else {

                    }

                }
            }
        }
    }

    offlineAudit() {


        if (this.gridCanEdit == true) {
            this.storedbNames(this.params);
            this.loadCriteriaIndexeddb(this.params);
            this.loadAuditIdentificationDataIndexeddb(this.params);
            $("#offlineButton").removeClass("btn btn-primary btn-md").addClass("btn btn-warning btn-md");
            this.$state.go("app.auditprocess.offlineaudit");
        }

    }

    loadCriteriaIndexeddb(params) {
        let request = {
            amSn: params.amsn,
            loginId: this.userData.loginId,
            businessUnit: params.businessUnit,
            auditTypeCode: params.auditType,
            auditTypeRev: params.auditTypeRev,
            lockRecord: !this.isRecordViewOnly
        }
        if (request.amSn && request.loginId && request.businessUnit && request.auditTypeCode) {
            this.auditResultService.getCriteria(request)
                .then(data => {
                    $log.info('Criteria Received: ', data);
                    if (data.message && data.messageType == 'ERROR') {
                        this.$state.go('error', { data: data.message });
                    } else if (data.message && data.messageType == 'INFO') {
                        this.warningMessage = data.message;
                        angular.element('#warningMess').modal('show');

                        /*Make read only screen when record is locked*/
                        this.isRecordViewOnly = true;
                        this.gridCanEdit = false;

                    }
                    this.auditCriteriaAndDetails = data;
                    this.storeCriteriaIndexeddb(this.auditCriteriaAndDetails);
                    this.getAuditRemarksIndexeddb(this.auditCriteriaAndDetails.auditRecord.businessUnit, this.auditCriteriaAndDetails.auditRecord.inspMtsn);

                });
        }
    }

    getAuditRemarksIndexeddb(businessUnit, inspMtsn) {

        let auditorRemarksMemoReqDto = {
            mtsn: inspMtsn,
            businessUnit: businessUnit
        };
        this.auditResultService.getMemoText(auditorRemarksMemoReqDto)
            .then(data => {
                this.storeAuditRemarksIndexedb(this.params, data.text);

            });


    }

    getCriteriaSectionMemoTextIndexeddb(criteriaCode, criteria, i) {
        var resultText = null;

        var CriteriaMemo = {
            criteriaCode: criteriaCode.amResult.critCode,
            instructionText: " ", 
            resultText: " ", 
            instMtsn: criteriaCode.instMtsn,
            resultMtsn: criteriaCode.amResult.resultMtsn
        };

        let resultMemoReqDto = {
            mtsn: criteriaCode.amResult.resultMtsn,
            businessUnit: criteriaCode.amResult.origBusinessUnit
        };
        if (resultMemoReqDto.mtsn != null && resultMemoReqDto.mtsn != 0) {
            this.auditResultService.getMemoText(resultMemoReqDto)
                .then(data => {
                    CriteriaMemo.resultText = data.text;
                    resultText = data.text;
                    this.getResultInstructions(criteriaCode, CriteriaMemo, criteria, i, resultText);

                });
        } else {
            CriteriaMemo.resultText = '';
            resultText = " ";
            this.getResultInstructions(criteriaCode, CriteriaMemo, criteria, i, resultText);
        }


    }

    getResultInstructions(criteriaCode, CriteriaMemo, criteria, i, resultText) {
        var instructionText = null;
        let instMemoReqDto = {
            mtsn: criteriaCode.instMtsn,
            businessUnit: criteriaCode.amResult.origBusinessUnit
        };
        if (instMemoReqDto.mtsn != null && instMemoReqDto.mtsn != 0) {
            this.auditResultService.getMemoText(instMemoReqDto)
                .then(data => {
                    CriteriaMemo.instructionText = data.text
                    instructionText = data.text;
                    this.storeMemoTextIndexeddb(this.params, CriteriaMemo, criteria, i, resultText, instructionText);
                });
        } else {

            CriteriaMemo.instructionText = " ";
            instructionText = " ";
            this.storeMemoTextIndexeddb(this.params, CriteriaMemo, criteria, i, resultText, instructionText);
        }


    }

    loadAuditIdentificationDataIndexeddb(auditParams) {
        let userData = this.dataService.getUser().getUserData();
        let request = {
            amSn: auditParams.amsn,
            auditTypeRev: auditParams.auditTypeRev,
            loginId: userData.loginId,
            businessUnit: auditParams.businessUnit,
            auditTypeCode: auditParams.auditType,
            lockRecord: !this.isAuditReadOnly
        }
        if (request.amSn && request.auditTypeRev && request.loginId && request.businessUnit && request.auditTypeCode) {
            this.auditResultService.getAuditIdentificationData(request)
                .then(data => {
                    $log.info('Ident Received: ', data);
                    if (data.message && data.messageType == 'ERROR') {
                        this.$state.go('error', { data: data.message });
                    } else if (data.message && data.messageType == 'INFO') {
                        this.warningMessage = data.message;
                        angular.element('#warningMess').modal('show');

                        /*Make read only screen when record is locked*/
                        this.isRecordViewOnly = true;
                        this.storeIdentificationIndexeddb(data, userData);

                    } else {
                        this.storeIdentificationIndexeddb(data, userData);
                    }
                });
        }
    }

    storeCriteriaIndexeddb(criteria) {
        var _this = this;
        var indexedDB = window.indexedDB || window.mozIndexedDB || window.webkitIndexedDB || window.msIndexedDB;
        window.IDBTransaction = window.IDBTransaction || window.webkitIDBTransaction || window.msIDBTransaction || { READ_WRITE: "readwrite" };
        window.IDBKeyRange = window.IDBKeyRange || window.webkitIDBKeyRange || window.msIDBKeyRange;

        if (!window.indexedDB) {
            window.alert(this.vari[0].BROWSER_DOESNT_SUPPORT_INDEXDB)
        }
        $log.info("criteria: " + criteria);

        var open = indexedDB.open(criteria.auditRecord.amsn, 1);

        open.onupgradeneeded = function () {
            var db = event.target.result;
            var store = db.createObjectStore(criteria.auditRecord.amsn, { keypath: "dataType" });

        };

        open.onsuccess = function (e) {

            var db = e.target.result;
            var tx = db.transaction(criteria.auditRecord.amsn, "readwrite");
            var store = tx.objectStore(criteria.auditRecord.amsn);
            var addCriteria = store.add(criteria, "criteria");
            addCriteria.onsuccess = function () {
                for (var i = 0; i < criteria.criteriaDetailsResponseListDTO.length; i++) {
                    _this.getCriteriaSectionMemoTextIndexeddb(criteria.criteriaDetailsResponseListDTO[i], criteria, i);

                }
            }
        }

    }

    storeIdentificationIndexeddb(identification, userData) {

        var indexedDB = window.indexedDB || window.mozIndexedDB || window.webkitIndexedDB || window.msIndexedDB;
        window.IDBTransaction = window.IDBTransaction || window.webkitIDBTransaction || window.msIDBTransaction || { READ_WRITE: "readwrite" };
        window.IDBKeyRange = window.IDBKeyRange || window.webkitIDBKeyRange || window.msIDBKeyRange;

        if (!window.indexedDB) {
            window.alert(this.vari[0].BROWSER_DOESNT_SUPPORT_INDEXDB)
        }

        var open = indexedDB.open(identification.amRecord.amsn, 1);

        open.onupgradeneeded = function () {
            var db = event.target.result;
            var store = db.createObjectStore(identification.amRecord.amsn, { keypath: "dataType" });

        };

        open.onsuccess = function (e) {

            var db = e.target.result;
            var tx = db.transaction(identification.amRecord.amsn, "readwrite");
            var store = tx.objectStore(identification.amRecord.amsn);

            var addIdentification = store.add(identification, "identification");

            var addUser = store.add(userData.loginId, "user");

        }

    }

    storeAuditRemarksIndexedb(params, remarks) {
        var indexedDB = window.indexedDB || window.mozIndexedDB || window.webkitIndexedDB || window.msIndexedDB;
        window.IDBTransaction = window.IDBTransaction || window.webkitIDBTransaction || window.msIDBTransaction || { READ_WRITE: "readwrite" };
        window.IDBKeyRange = window.IDBKeyRange || window.webkitIDBKeyRange || window.msIDBKeyRange;

        if (!window.indexedDB) {
            window.alert(this.vari[0].BROWSER_DOESNT_SUPPORT_INDEXDB)
        }
        var open = indexedDB.open(params.amsn, 1);

        open.onupgradeneeded = function () {
            var db = event.target.result;
            var store = db.createObjectStore(params.amsn, { keypath: "dataType" });

        };

        open.onsuccess = function (e) {

            var db = e.target.result;
            var tx = db.transaction(params.amsn, "readwrite");
            var store = tx.objectStore(params.amsn);

            var addremarks = store.add(remarks, "auditRemarks");

        }

    }

    storeMemoTextIndexeddb(params, memo, criteria, i, resultText, instructionText) {

        var indexedDB = window.indexedDB || window.mozIndexedDB || window.webkitIndexedDB || window.msIndexedDB;
        window.IDBTransaction = window.IDBTransaction || window.webkitIDBTransaction || window.msIDBTransaction || { READ_WRITE: "readwrite" };
        window.IDBKeyRange = window.IDBKeyRange || window.webkitIDBKeyRange || window.msIDBKeyRange;

        if (!window.indexedDB) {
            window.alert(this.vari[0].BROWSER_DOESNT_SUPPORT_INDEXDB)
        }
        var open = indexedDB.open(criteria.auditRecord.amsn, 1);

        open.onupgradeneeded = function () {
            var db = event.target.result;
            var store = db.createObjectStore(criteria.auditRecord.amsn, { keypath: "dataType" });
        };

        open.onsuccess = function (e) {

            var db = e.target.result;
            var tx = db.transaction(criteria.auditRecord.amsn, "readwrite");
            var store = tx.objectStore(criteria.auditRecord.amsn);

            var getCriteria = store.get("criteria");

            getCriteria.onsuccess = function (C) {

                var data = C.target.result;

                data.criteriaDetailsResponseListDTO[i].memo = memo;

                var test = memo.resultText;

                data.criteriaDetailsResponseListDTO[i].memo.resultText = resultText;
                data.criteriaDetailsResponseListDTO[i].memo.instructionText = instructionText;


                var addMemo = store.put(data, "criteria");
                $log.info("revised criteria: " + data);
            }

        }

    }

    storedbNames(params) {
        var indexedDB = window.indexedDB || window.mozIndexedDB || window.webkitIndexedDB || window.msIndexedDB;
        window.IDBTransaction = window.IDBTransaction || window.webkitIDBTransaction || window.msIDBTransaction || { READ_WRITE: "readwrite" };
        window.IDBKeyRange = window.IDBKeyRange || window.webkitIDBKeyRange || window.msIDBKeyRange;

        var open = indexedDB.open("offlineAudit", 1);

        open.onupgradeneeded = function () {
            var db = event.target.result;
            var store = db.createObjectStore("offlineAudit", { keypath: "audit" });

        };

        open.onsuccess = function (e) {

            var db = e.target.result;
            var tx = db.transaction("offlineAudit", "readwrite");
            var store = tx.objectStore("offlineAudit");

            var addName = store.add(params.amsn, params.amsn);
            $log.info('storedbNames - params: ', params);
            //downloadlink
            addName.onsuccess = function () {
                var pathname = window.location.pathname; // Returns path only
                var url = window.location.href;

                var fields = url.split("/")
                var test = "[InternetShortcut] \n URL=" + fields[0] + "//" + fields[1] + fields[2] + "/app/auditprocess/offlineaudit.html";


                var hiddenElement = document.createElement('a');

                hiddenElement.href = 'data:attachment/text,' + encodeURI(test);
                hiddenElement.target = '_blank';
                hiddenElement.download = 'offlineaudit_' + params.amsn + '.URL';
                hiddenElement.click();
            }
        }
    }



    //CA Generation
    checkForCaRequired(){
        let isCaRequired = false;
        let displayGenerateCa = false;
        if(this.auditCriteriaGridData){
            for(let i=0;i<this.auditCriteriaGridData.length;i++){
                if(this.auditCriteriaGridData[i].amResult.caRequired == "T"){
                    if(this.auditCriteriaGridData[i].amResult.caNumber == null){
                        isCaRequired = true;
                        break
                    }
                }
            }
            if(this.isRecordViewOnly == false && isCaRequired == true){
                if(this.auditCriteriaAndDetails.caPwadmin.allowDocumentCreation == "T" && this.auditCriteriaAndDetails.auditRecord.auditStatus == "S"){
                    displayGenerateCa = true;
                }
            }
            else{
                displayGenerateCa = false;
            }
        }

        return displayGenerateCa;
    }

    generateCA(){

        var element = [];
        for(let i=0;i<this.auditCriteriaGridData.length;i++){
            if(this.auditCriteriaGridData[i].amResult.caRequired == "T"){
                if(this.auditCriteriaGridData[i].amResult.caNumber == null){
                    element.push(this.auditCriteriaGridData[i]);
                }
            }
        }

        this.generatingCaSelectListGridConfig = this.getGeneratingCaSelectListGrid();
        this.generatingCaSelectListGridData = element;
        angular.element('#generateCaSelect').modal('show');

    }

    getGeneratingCaSelectListGrid() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['selection'] = { mode: "multiple" }
        gridConfig['columns'] = this.auditResultService.getGeneratingCaSelectGridColumns(this.vari[0]);
        gridConfig['editing'] =  {
            mode: 'row'
        }
        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig['onContentReady'] = (e) => {   
            $log.info('onContentReady');
            superOnContentReady(e); 
            var dataGrid = getGridInstance(this.generatingCaSelectListGridContainer);
            var keys = dataGrid.getSelectedRowKeys();
            if(keys.length == 0){
                e.component.selectRowsByIndexes(0);
            }
        }
        gridConfig['onSelectionChanged'] = (e) => {
            $log.info('onSelectionChanged', e);
        }
        gridConfig['onRowClick'] = (e) => {
            if ( gridDoubleClick(e) ) {
                this.generatingCaSelectOKClick();
            }
        }
        gridConfig['onKeyDown'] = (e) => {
            $log.info('onKeyDown', e.jQueryEvent.key);
            switch ( e.jQueryEvent.key ) {
                case "Enter":
                    e.handled = true;
                    this.generatingCaSelectOKClick();
                    break;
                case "Escape":
                    e.handled = true;
                    angular.element('#generateCaSelect').modal('hide');
                    break;
            }
        }

        return gridConfig;
    }

    generatingCaSelectOKClick(){
        let dataGrid = getGridInstance(this.generatingCaSelectListGridContainer);
        let selectedCriterias = dataGrid.getSelectedRowsData();
        if(selectedCriterias && selectedCriterias.length > 0){
            angular.element('#generateCaSelect').modal('hide');
            this.caTypeListGridData =[]
            this.caTypeListGridConfig = this.getCaTypeListGrid();
            let request = {
                amType: this.auditCriteriaAndDetails.amType.auditTypeCode,
                amTypeRev: this.auditCriteriaAndDetails.amType.typeRev
            }

            this.auditResultService.getCaTypesListForCaGeneration(request)
                .then(data => {
                    if (data.message) {
                        this.warningMessage = data.message
                        angular.element('#warningMess').modal('show');
                    }else{
                        this.caTypeListGridData = data.caTypes;
                        angular.element('#CaTypeSelect').modal('show');
                    }
                    for (let i = 0; i < selectedCriterias.length; i++) {
                        this.getCriteriaSectionMemoText(selectedCriterias[i])
                      }
                });
        }

    }


    getCaTypeListGrid() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.auditResultService.getCaTypeListGridColumns(this.vari[0]);
        gridConfig['editing'] =  {
            mode: 'row'
        }
        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig['onContentReady'] = (e) => {   
            $log.info('onContentReady');
            superOnContentReady(e); 
            var dataGrid = getGridInstance(this.caTypeListGridContainer);
            var keys = dataGrid.getSelectedRowKeys();
            if(keys.length == 0){
                e.component.selectRowsByIndexes(0);
                // this.caType = e.component.getSelectedRowsData(0)[0];
                // if(this.caType){
                //     this.getCA(this.caType);
                // }
            }
        }
        gridConfig['onSelectionChanged'] = (e) => {
            $log.info('onSelectionChanged', e);
        }
        gridConfig['onRowClick'] = (e) => {
            if ( gridDoubleClick(e) ) {
                this.caTypeSelectOKClick();
            }
        }
        gridConfig['onKeyDown'] = (e) => {
            $log.info('onKeyDown', e.jQueryEvent.key);
            switch ( e.jQueryEvent.key ) {
                case "Enter":
                    e.handled = true;
                    this.caTypeSelectOKClick();
                    break;
                case "Escape":
                    e.handled = true;
                    angular.element('#CaTypeSelect').modal('hide');
                    break;
            }
        }
        gridConfig['stateStoring'] = initGridStateStoring(this, this.caTypeListGridContainer, this.caTypeListConfigGenericName);
        gridConfig['onToolbarPreparing'] = (e) => getToolBarConfig(e, this, this.caTypeListGridContainer, this.caTypeListConfigGenericName, this.gridConfigList, this.vari[0]);

        return gridConfig;
    }

    caTypeSelectOKClick(){
        this.generateLinkedCA();
    }


    generateLinkedCA(){
        let dataGridCaType = getGridInstance(this.caTypeListGridContainer);
        let selectedRowCaType = dataGridCaType.getSelectedRowsData();
        if(selectedRowCaType && selectedRowCaType.length > 0){
            angular.element('#CaTypeSelect').modal('hide');
            let caRecordDataInfo ={
                loginId: this.userData.loginId,
                isCaCreating: true,
                isCaUpdating: false,
                isCaDeleting: false,
                typeRev: selectedRowCaType[0].typeRev,
                modLinkFrom: "AM",
                modLinkSn: this.auditCriteriaAndDetails.auditRecord.amsn,
                businessUnit: this.userData.businessUnit,
                caSummary: '',
                caPn: '',
                caPo: '',
                caLn: 0,
                releaseNum: 0,
                mfgPartNumber:'',
                caCommodity: '',
                caSupPn: '',
                caLotQty: 0,
                caQtyInsp: 0,
                caQtyNc: 0,
                caBuyer: '',
                caInspector: this.userData.loginId,
                caType:selectedRowCaType[0].type,
                caSupplier: this.auditCriteriaAndDetails.auditRecord.supplier,
                siteCode: this.auditCriteriaAndDetails.auditRecord.siteCode,
                caRev: '',
                caWhoResp: this.userData.loginId,
                caLocation: this.auditCriteriaAndDetails.auditRecord.location,
                caFactoryCode: this.auditCriteriaAndDetails.auditRecord.factoryCode,
                fracasIdentifier: this.auditCriteriaAndDetails.auditRecord.fracasIdentifier,
                caProject: this.auditCriteriaAndDetails.auditRecord.project,
                caProgramCode: this.auditCriteriaAndDetails.auditRecord.programCode
            }
            let dataGrid = getGridInstance(this.generatingCaSelectListGridContainer);
            let selectedCriterias = dataGrid.getSelectedRowsData();
            let amResultList = []
            if(selectedCriterias){
                for(let i = 0;i<selectedCriterias.length;i++){
                    amResultList.push(selectedCriterias[i].amResult)
                }
            }

            let params ={
                caRecordDataInfo: caRecordDataInfo,
                calineList: this.generateCalineDList(),
                amResultList: amResultList
            }

            this.auditResultService.createLinkedCA(params).then(data =>{
                if(data.message){
                    this.warningMessage = data.message
                    angular.element('#warningMess').modal('show');
                }
                else{
                    let stateParams = {
                        caParams: data,
                        amIdentificationParams: this.params
                    }
                    this.$state.go('app.correctiveaction.caidentification', stateParams);
                }
            })
        }
    }

    getLetterFromNumber(currentNumber) {
        if (currentNumber < 0) {
            return '';
        }
        let firstLetter = '';
        let secondLetter = '';
        if (currentNumber / 26 < 1) {
            firstLetter = '';
        } else {
            firstLetter = String.fromCharCode((currentNumber / 26) + 64);
        }
        secondLetter = String.fromCharCode((currentNumber % 26) + 65);
        return firstLetter + secondLetter;
    }

    generateCalineDList(){
        let dataGrid = getGridInstance(this.generatingCaSelectListGridContainer);
        let selectedCriterias = dataGrid.getSelectedRowsData();

        let caLineDList = []
        for(let i=0;i<selectedCriterias.length;i++){
            let descriptionText ="";
            if(this.auditCriteriaAndDetails.amType.passCritInstToCa == 'T'){
                if(selectedCriterias[i].instructionText && selectedCriterias[i].instructionText.trim() != ""){
                    descriptionText = "Instructions: " + '\n' + selectedCriterias[i].instructionText
                }
                if(selectedCriterias[i].resultText && selectedCriterias[i].resultText.trim() != ""){
                    descriptionText = descriptionText + '\n' + "Result: " + '\n' + selectedCriterias[i].resultText
                }
            }
            let caLineObject ={
                "casn": 0,
                "caLetter": this.getLetterFromNumber(i),
                "discrepMtsn": 0,
                "revisedBy": null,
                "revisedDate": null,
                "popupComplete": 'F',
                "attachmentGrp": 0,
                "caCategory": '',
                "businessUnit": this.userData.businessUnit,
                "revision": 1,
                "isTextRevised": 'T',
                "processCode": '',
                "caLetterOrd": 0,
                "isPopupRevised": 'F',
                "isAttachmentRevised": 'F',
                "eraImplemented": 'F',
                "eraPerformedBy": '',
                "dateEraComplete": null,
                "eraMtsn": 0,
                "eraAttachmentGrp": 0,
                "isEraTextRevised": 'F',
                "isEraAttachmentRevised": 'F',
                "containImplemented": 'F',
                "containPerformedBy": '',
                "dateContainComplete": null,
                "containMtsn": 0,
                "containAttachmentGrp": 0,
                "isContainTextRevised": 'F',
                "isContainAttachmentRevised": 'F',
                "d2ProblemDefined": 'F',
                "dateContainmentDue": null,
                "isLetterDeleted": 'F',
                "defectLocation": '',
                "riskCompleted": 'F',
                "riskCompletedBy": '',
                "dateRiskCompleted": null,
                "riskMtsn": 0,
                "riskAttachmentGrp": 0,
                "isRiskTextRevised": 'F',
                "isRiskAttachmentRevised": 'F',
                "riskAssessmentLevel": '',
                "descriptionText": descriptionText
            }
            caLineDList.push(caLineObject);
        }

        return caLineDList;
    }

    isNullOrEmpty(field){
        if(field == '' || field == null || field == 0){
            return true
        }
        return false
    }

    getDefaultContacts() {
        let selected = this.domain.getSelectedListRow();
        let params = {
            "supplier": selected.supplier,
            "siteCode": selected.siteCode,
            "businessUnit": selected.businessUnit
        }
        this.dataService.getSupplierDefaultContacts(params).then(data =>{
            if (data.data.message){
                this.warningMessage = this.vari[0].VIEW_PERSON_APPR_GRP
                angular.element('#warningMess').modal('show');
            } else {
                if ( data.data.contactList.length > 0 ) {
                    this.defaultContacts[0] = data.data.contactList[0];
                    if ( data.data.contactList[1] ) {
                        this.defaultContacts[1] = data.data.contactList[1];
                    }
                }
            }
        });
    }

    reassignAmPrompt() {
        if ( !this.isNullOrEmpty(this.uiDataSource.amsn) && this.uiDataSource.amsn != 0 ) {
            if ( this.userData.restrictSupplier && this.defaultContacts.length == 0 ) {
                this.warningMessage = this.vari[0].NO_CONTACT_FOR_REASSIGN;
                angular.element('#warningMess').modal('show');
            } else  {
                angular.element('#reassignModel').modal('show');
                openReassignModal(this.uiDataSource.auditType, this, "AM");
            }
        } else {
            this.warningMessage = this.vari[0].SAVE_BEFORE_REASSIGN;
            angular.element('#warningMess').modal('show');
        }
    }

    reassignAm(toWho) {
        if(!this.isNullOrEmpty(this.uiDataSource.amsn) && this.uiDataSource.amsn != 0) {
            let params = {
                amsn: this.uiDataSource.amsn,
                assignTo: toWho
            }
            this.dataService.reassignAudit(params).then(data =>{
                $log.info("reassignAm: " + data);
                $log.info("message: " + data.data.message);
                if(data.data.message){
                    this.warningMessage = this.vari[0][data.data.message];
                    angular.element('#warningMess').modal('show');
                }
                else{
                    this.updateRecordFieldAfterReassign(data.data);
                    this.warningMessage = this.vari[0].RECORD_REASSIGNED + " " + data.data.assignedTo;
                    angular.element('#warningMess').modal('show');
                }
            });
        }
        else{
            this.warningMessage = this.vari[0].SAVE_BEFORE_REASSIGN
            angular.element('#warningMess').modal('show');
        }

    }

    inputChanged(){
        let dataGrid = getGridInstance(this.gridContainer);
        let selRowData = dataGrid.getSelectedRowsData();
        if(selRowData && selRowData[0]){
            this.dataChanged = true
            this.unsavedDataIsOk = false;
        }
    }

    unsavedDataOk(){
        this.unsavedDataIsOk = true
    }

    openZoomMemoForm(element) {
        this.zoomElement = element;
        angular.element("#zoomMemo").modal("show")
        openZoomMemoForm(this);
    }

    // drilldownRevisedBy(index) {
    //     let datagrid = getGridInstance(this.gridContainer);
    //     let key = datagrid.getKeyByRowIndex(index);
    //     if (key) {
    //         datagrid.byKey(key).then(data => {
    //             this.viewInfoDrilldown(data.amResult.whoModified, this.vari[0].REVISED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
    //         });
    //     }
    // }

    getAuditResultGridColumns(lang) {
        let columns = [
            {
                allowEditing: false,
                cssClass: 'readonly',
                alignment: 'center',
                dataField: 'amResult.critCode',
                caption: lang.CRITERIA_CODE,
                width: "10%"
            },
            {
                allowEditing: false,
                cssClass: 'readonly',
                alignment: 'center',
                dataField: 'critDesc',
                caption: lang.DESCRIPTION,
                width: "40%"
            },
            {
                allowEditing: false,
                cssClass: 'readonly',
                alignment: 'center',
                dataField: 'minScore',
                caption: lang.MINIMUM,
                visible: false
            },
            {
                allowEditing: false,
                cssClass: 'readonly',
                alignment: 'center',
                dataField: 'maxScore',
                caption: lang.MAXIMUM,
                visible: false
            },
            {
                allowEditing: false,
                cssClass: 'readonly',
                alignment: 'center',
                dataField: 'weight',
                caption: lang.WEIGHT,
                visible: false
            },
            {
                allowEditing: false,
                cssClass: 'readonly',
                alignment: 'center',
                dataField: 'Score',
                caption: lang.SCORE,
                visible: false
            },
            {
                allowEditing: false,
                cssClass: 'readonly',
                alignment: 'center',
                dataField: 'Weighted Score',
                caption: lang.WEIGHTED_SCORE,
                visible: false
            },
            {
                alignment: 'center',
                dataField: 'amResult.pfCode',
                caption: lang.PASS_OR_FAIL,
                cellTemplate: function (container, options) {
                    container.addClass('tip-blue-background');
                    container[0].innerText = options.data.amResult.pfCode ? options.data.amResult.pfCode : "";
                },
                width: '10%'
            },
            {
                alignment: 'center',
                dataField: 'amResult.caRequired',
                caption: lang.CA_REQUIRED,
                dataType: 'boolean',
                calculateCellValue: function (data) {
                    let cellvalue = (data.amResult.caRequired == 'T' || data.amResult.caRequired == true) ? true : false;
                    return cellvalue;
                },
                setCellValue: function (rowData, value) {
                    var newValue = (value == true ? 'T' : 'F');
                    this.defaultSetCellValue(rowData, newValue);
                },
                width: '10%'
            },
            {
                alignment: 'center',
                dataField: 'amResult.operationStatus',
                caption: lang.CRITERIA_STATUS,
                width: '10%'
            },
            {
                allowEditing: false,
                cssClass: 'readonly',
                alignment: 'center',
                dataField: 'amResult.caNumber',
                caption: lang.CA_NUMBER,
                width: '20%'
            },
            {
                allowEditing: false,
                cssClass: 'readonly',
                alignment: 'center',
                dataField: 'amResult.skillLevel',
                caption: lang.SKILL_LEVEL,
                visible: false
            },
            {
                allowEditing: false,
                cssClass: 'readonly',
                alignment: 'center',
                dataField: 'amResult.critRev',
                caption: lang.CRITERIA_REV,
                visible: false
            },
            {
                allowEditing: false,
                cssClass: 'readonly',
                alignment: 'center',
                dataField: 'amResult.critType',
                caption: lang.CRITERIA_TYPE,
                visible: false
            },
            {
                allowEditing: false,
                cssClass: 'readonly',
                alignment: 'center',
                dataField: 'amResult.revision',
                caption: lang.REVISION,
                visible: false
            },
            {
                allowEditing: false,
                cssClass: 'readonly',
                alignment: 'center',
                dataField: 'amResult.whoModified',
                caption: lang.REVISED_BY,
                visible: false,
                // cellTemplate: (container, options) => {
                //     if(options.data.amResult.whoModified) {
                //         container.append(`${options.data.amResult.whoModified} `);
                //         container.append(this.$compile(`<i class="glyphicon glyphicon-info-sign" ng-click="vm.drilldownRevisedBy(${options.rowIndex})"></i>`)(this.$scope));
                //     }
                // }
            },
            {
                allowEditing: false,
                cssClass: 'readonly',
                alignment: 'center',
                dataField: 'amResult.revisionDate',
                caption: lang.DATE_REVISED,
                visible: false
            },
            {
                allowEditing: false,
                cssClass: 'readonly',
                alignment: 'center',
                dataField: 'amResult.businessUnit',
                caption: lang.BUSINESS_UNIT,
                visible: false
            },
            {
                allowEditing: false,
                cssClass: 'readonly',
                alignment: 'center',
                dataField: 'amResult.origBusinessUnit',
                caption: lang.ORIGINATING_BUSINESS_UNIT,
                visible: false
            },
            {
                allowEditing: false,
                cssClass: 'readonly',
                alignment: 'center',
                dataField: 'processCode',
                caption: lang.PROCESS_CODE,
                visible: false
            },
            {
                allowEditing: false,
                cssClass: 'readonly',
                alignment: 'center',
                dataField: 'rowOrder',
                caption: lang.ROW_ORDER,
                visible: false
            },
        ];
        return columns;
    }

    getGeneratingCaSelectGridColumns(lang) {
        let columns = [
            {
                alignment: 'center',
                dataField: 'amResult.critCode',
                caption: lang.CRITERIA_CODE
            },
            {
                alignment: 'center',
                dataField: 'critDesc',
                caption: lang.DESCRIPTION
            },
            {
                alignment: 'center',
                dataField: 'amResult.critRev',
                caption: lang.CRITERIA_REVISION
            }
        ];
        return columns;
    }

    getCaTypeListGridColumns(lang) {
        let columns = [
            {
                alignment: 'center',
                dataField: 'type',
                caption: lang.CA_TYPE
            },
            {
                alignment: 'center',
                dataField: 'typeDesc',
                caption: lang.CA_TYPE_DESCRIPTION
            },
            {
                alignment: 'center',
                dataField: 'typeStyle',
                caption: lang.TYPE_STYLE
            },
            {
                alignment: 'center',
                dataField: 'caTypeClass',
                caption: lang.TYPE_CLASSIFICATION
            }
        ];
        return columns;
    }
}

export default AuditResultController;
