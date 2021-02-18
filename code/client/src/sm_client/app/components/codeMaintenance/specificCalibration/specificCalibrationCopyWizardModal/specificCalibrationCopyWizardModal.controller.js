// LINT_TAG 1EED4BABF2142E7B9B1F8E9656EA4F74880A8D33525E7E81AF67570BE4CFD1FF
'use strict';
import $log from 'hlog';

import Enums from '../../../common/enums';

import { openAssetNumberFindForm } from '../../../common/assetNumberFindForm/assetNumberFindForm.controller';
import GridController from './../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid } from './../../../grid/grid.controller';
import ComponentController from '../../../components.controller';

var parentScope = {};
var childScope = {};
var multiSelect = false;

class SpecificCalibrationCopyWizardModalController extends ComponentController {
    constructor(dataService, $scope, $timeout, $compile, messageDialogBoxService) {
        super("specificCalibrationCopyWizard", dataService, null, null, $scope, null);
        this.dataService = dataService;
        this.scope = $scope;
        this.timeout = $timeout;
        this.enums = new Enums();
        this.$compile = $compile;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.messageDialogBoxService = messageDialogBoxService;
        this.specCalCopyWizListGridContainer = this.enums.SPECIFIC_CALIBRATION_COPY_WIZ_LIST_GRID_CONTAINER;
        this.specCalCopyWizListGenericName = this.enums.SPECIFIC_CALIBRATION_COPY_WIZ_LIST_GENERIC_NAME;
        this.specCalCopyWizCurrSelectGridContainer = this.enums.SPECIFIC_CALIBRATION_COPY_WIZ_CURR_SELECT_GRID_CONTAINER;
        this.specCalCopyWizCurrSelectGenericName = this.enums.SPECIFIC_CALIBRATION_COPY_WIZ_CURR_SELECT_GENERIC_NAME;
        this.specCalCopyWizPrevDataGridContainer = this.enums.SPECIFIC_CALIBRATION_COPY_WIZ_PREV_DATA_GRID_CONTAINER;
        this.specCalCopyWizPrevDataGenericName = this.enums.SPECIFIC_CALIBRATION_COPY_WIZ_PREV_DATA_GENERIC_NAME;
        this.screenNames = {
            "query":    "query",
            "copyFrom": "copyFrom",
            "copyTo":   "copyTo",
            "result":   "result",
        };
        childScope = this;
    }

    openAssetFindForm(dataField) {
        angular.element("#assetNumberQuery").modal("show");
        let gtData = {
            "gtype":         this.userData.gtData.gtype,
            "stockRoom":     this.userData.gtData.stockRoom,
            "stockRoomList": this.userData.gtData.stockRoomList,
            "calStandard":   true,
            "readOnly":      true
        };
        openAssetNumberFindForm(this, false, gtData, null);
        this.assetNumberFindFormDataField = dataField;
    }

    assetNumberFindFormGridClickOK(assetNumberObj) {
        if (assetNumberObj && assetNumberObj.length) {
            this[this.assetNumberFindFormDataField] = assetNumberObj[0].toolNum;
        }
        angular.element('#assetNumberQuery').modal('hide');
    }

    initializeScope() {
        this.assetNumberFindFormDataField = '';
        this.specCalCopyWizListGridConfig = this.getSpecCalCopyWizListGridConfig();
        this.specCalCopyWizCurrSelectGridConfig = this.getSpecCalCopyWizCurrSelectGridConfig();
        this.specCalCopyWizPrevDataGridConfig = this.getSpecCalCopyWizPrevDataGridConfig();
        this.visibleTabs = {
            "query":    true,
            "copyFrom": false,
            "copyTo":   false,
            "result":   false,
        };
        this.clearWizQuery();
        this.clearNewHeader();
        this.prevCritListGridData = [];
        this.triggerQueryTab();
    }

    clearWizQuery() {
        this.queryCriteriaCode = '';
        this.queryToolNumber = '';
    }

    clearNewHeader() {
        this.newHeaderToolNumber = '';
    }

    navNextToTab(screenName) {
        switch (screenName) {
            case this.screenNames.result:
                this.visibleTabs.result = true;
                this.visibleTabs.copyTo = true;
                this.visibleTabs.copyFrom = true;
                break;
            case this.screenNames.copyTo:
                this.visibleTabs.copyTo = true;
                this.visibleTabs.copyFrom = true;
                break;
            case this.screenNames.copyFrom:
                this.visibleTabs.copyFrom = true;
                break;
            default:
                break;
        }
        this.triggerTab(screenName);
    }

    navBackToTab(screenName) {
        switch (screenName) {
            case this.screenNames.query:
                this.visibleTabs.copyFrom = false;
                this.visibleTabs.copyTo = false;
                this.visibleTabs.result = false;
                break;
            case this.screenNames.copyFrom:
                this.visibleTabs.copyTo = false;
                this.visibleTabs.result = false;
                this.timeout(() => {
                    let dataGrid = getGridInstance(this.specCalCopyWizListGridContainer);
                    dataGrid.selectRows(dataGrid.getSelectedRowKeys(), false);
                }, 300);
                break;
            case this.screenNames.copyTo:
                this.visibleTabs.result = false;
                break;
            default:
                break;
        }
        // if (screenName == this.screenNames.copyFrom) {
        //     this.clearSelection();
        // }
        this.triggerTab(screenName);
    }

    clearSelection() {
        this.selectedCritFromList = [];
        getGridInstance(this.specCalCopyWizListGridContainer).clearSelection();
    }

    triggerTab(screenName) {
        switch (screenName) {
            case this.screenNames.result:
                this.triggerResultTab();
                break;
            case this.screenNames.copyTo:
                this.triggerCopyToTab();
                break;
            case this.screenNames.copyFrom:
                this.triggerCopyFromTab();
                break;
            case this.screenNames.query:
                this.triggerQueryTab();
                break;
            default: break;
        }
    }

    queryCriteria() {
        this.navNextToTab(this.screenNames.copyFrom);
        this.loadCopyFromGridData();
        this.clearSelection();
    }

    openNewHeader() {
        this.navNextToTab(this.screenNames.copyTo);
    }

    loadExistingCrit() {
        let params = {
            "toolNum":      this.newHeaderToolNumber || '',
            "businessUnit": this.userData.businessUnit
        };
        return this.dataService.existingCriteriaList(params).then(result => result.data).then(data => {
            if (data.message) {
                let message = this.vari[0][data.message] || data.message;
                this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
            }

            this.prevCritListGridData = data.criteriaList || [];
        });
    }

    populateNewlyCreatedCriteriaData() {
        this.selectedCritFromList = this.selectedCritFromList.map((data) => {
            data.toolNum = this.newHeaderToolNumber;
            data.critRev = 1;
            data.whoModified = this.userData.loginId;
            return data;
        });
    }

    openCopyCritResult() {
        if (!this.newHeaderToolNumber) {
            this.messageDialogBoxService.show(this.vari[0].MISSING_ASSET_NUMBER_IN_HEADER_INFORMARTION, this.enums.MESSAGE_DIALOG_BOX.OK);
        } else {
            this.populateNewlyCreatedCriteriaData();
            this.loadExistingCrit();
            this.validateCritsForTool().then(() => {
                this.navNextToTab(this.screenNames.result);
            });
        }
    }

    createCritFromWizard() {
        getGridInstance(this.specCalCopyWizCurrSelectGridContainer).saveEditData().then(() => {
            if (this.hasInvalidCrits()) {
                this.messageDialogBoxService.show(this.vari[0].DUPLICATE_CRITERIA_CODE_EXISTS_CONTINUE, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                    if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                        this.saveSelectedCritCodes().done(() => {
                            this.hideCopyWizardModal();
                        });
                    }
                });
            } else {
                this.saveSelectedCritCodes().done(() => {
                    this.hideCopyWizardModal();
                });
            }
        });
    }

    hideCopyWizardModal() {
        angular.element('#gtSpecificCriteriaCopyWizardModal').modal('hide');
    }

    againFunction() {
        getGridInstance(this.specCalCopyWizCurrSelectGridContainer).saveEditData().then(() => {
            if (this.hasInvalidCrits()) {
                this.messageDialogBoxService.show(this.vari[0].DUPLICATE_CRITERIA_CODE_EXISTS_CONTINUE, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                    if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                        this.showSaveHistPrompt().done(() => {
                            this.navBackToTab(this.screenNames.query);
                        });
                    }
                });
            } else {
                this.showSaveHistPrompt().done(() => {
                    this.navBackToTab(this.screenNames.query);
                });
            }
        });
    }

    hasInvalidCrits() {
        let invalidCrits = this.selectedCritFromList.filter(x => x.validCrit == 'F');
        return invalidCrits && invalidCrits.length > 0;
    }

    showSaveHistPrompt() {
        let deferred = $.Deferred();
        this.messageDialogBoxService.show(this.vari[0].DO_YOU_WANT_TO_SAVE_THIS_NEW_SET_OF_CRITERIA_RECORDS, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.saveSelectedCritCodes().done(() => {
                    deferred.resolve();
                }).fail(() => {
                    deferred.reject();
                });
            } else {
                deferred.resolve();
            }
        });

        return deferred.promise();
    }

    triggerQueryTab() {
        angular.element("#gtSpecificCriteriaCopyWizardModal-query-tab").trigger('click');
    }
    triggerCopyFromTab() {
        angular.element("#gtSpecificCriteriaCopyWizardModal-copy-from-tab").trigger('click');
    }
    triggerCopyToTab() {
        angular.element("#gtSpecificCriteriaCopyWizardModal-copy-to-tab").trigger('click');
    }
    triggerResultTab() {
        angular.element("#gtSpecificCriteriaCopyWizardModal-result-tab").trigger('click');
    }

    loadCopyFromGridData() {
        let params = {
            "toolNum":      this.queryToolNumber || '',
            "critCode":     this.queryCriteriaCode || '',
            "businessUnit": this.userData.businessUnit
        };
        this.dataService.getSpecificCalibrationList(params).then(result => result.data).then(data => {
            if (data.message) {
                let message = this.vari[0][data.message] || data.message;
                this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.critListGridData = data.gtCalCriteriaList || [];
            }
        });
    }

    // loadPrevCritGridData() {
    //     let params = {
    //         "toolNum": this.newHeaderToolNumber || ''
    //     }
    //     this.dataService.getSpecificCalibrationList(params).then(result => result.data).then(data => {
    //         if(data.message) {
    //             let message = this.vari[0][data.message] || data.message;
    //             this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
    //         } else {
    //             this.prevCritListGridData = data.gtCalCriteriaList || [];
    //         }
    //     });
    // }

    validateCritsForTool() {
        let deferred = $.Deferred();
        let params = {
            "toolNum":      this.newHeaderToolNumber || '',
            "criteriaList": this.selectedCritFromList || [],
            "businessUnit": this.userData.businessUnit
        };
        this.dataService.validateGtCritsFromCopyWiz(params).then(result => result.data).then(data => {
            if (data.message) {
                this.selectedCritFromList = data.criteriaList || [];
                if (data.message != "INVALID_TOOL_NUMBER") {
                    let message = this.vari[0][data.message] || data.message;
                    this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
                    deferred.resolve();
                } else {
                    let message = this.vari[0][data.message] || data.message;
                    this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
                    deferred.reject();
                }
            } else {
                this.selectedCritFromList = data.criteriaList || [];
                deferred.resolve();
            }
        });
        return deferred.promise();
    }

    getSpecCalCopyWizListGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getGridColumns( this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.paging = {
            "enabled": false
        };
        gridConfig.scrolling = {
            "mode": "virtual"
        };
        gridConfig.selection = {
            "mode":               'multiple',
            "showCheckBoxesMode": 'none'
        };
        gridConfig.height = 350;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady(e);
            if (this.critListGridData && this.critListGridData.length > 0) {
                e.component.selectRowsByIndexes(0);
                this.selectedCritFromList = e.component.getSelectedRowsData();
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            // self.domain.clear();
            this.selectedCritFromList = e.selectedRowsData || [];
        };
        gridConfig.stateStoring = initGridStateStoring( this, this.specCalCopyWizListGridContainer, this.specCalCopyWizListGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, this, this.specCalCopyWizListGridContainer, this.specCalCopyWizListGenericName, this.gridConfigList, this.vari[0], false );
            //Add pivot grid button
            activatePivotGrid( e, this.vari[0], this.pivotGridConfig, this.critListGridData );
        };
        return gridConfig;
    }

    getGridColumns(lang, errorVisible) {
        let columns = [
            {
                "alignment":    'center',
                "dataField":    'critCode',
                "caption":      lang.CRITERIA_CODE,
                "allowEditing": errorVisible ? true : false
            },
            {
                "alignment":    'center',
                "dataField":    'critDesc',
                "caption":      lang.CRITERIA_DESC,
                "allowEditing": false,
            },
            {
                "alignment":    'center',
                "dataField":    'critRev',
                "caption":      lang.REVISION,
                "allowEditing": false,
            },
            {
                "alignment":    'center',
                "dataField":    'skillLevel',
                "caption":      lang.SKILL_LEVEL,
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'toolNum',
                "caption":      lang.ASSET_NUMBER,
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'alwNumValues',
                "caption":      lang.ALLOW_NUMERIC_VALUES_ONLY,
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'measurementReq',
                "caption":      lang.MEASUREMENT_REQURED,
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'critDate',
                "dataType":     'datetime',
                "caption":      lang.DATE_REVISED,
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'whoModified',
                "caption":      lang.REVISED_BY,
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'specMin',
                "caption":      lang.MINIMUM,
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'specMax',
                "caption":      lang.MAXIMUM,
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'target',
                "caption":      lang.TARGET,
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'newArticle',
                "caption":      lang.NEW_ARTICLE,
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'calArticle',
                "caption":      lang.INSPECTION_CALIBRATION,
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'critCodeOrder',
                "caption":      lang.DISPLAY_ORDER,
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'classification',
                "caption":      lang.CLASSIFICATION_CODE,
                "allowEditing": false
            }
        ];

        if (errorVisible) {
            columns.unshift({
                "alignment":          'center',
                "dataField":          'error', //validCrit
                "caption":            lang.ERROR,
                "allowEditing":       false,
                "calculateCellValue": (data) => {
                    return data.validCrit == 'T' ? 'F' : 'T';
                }
            });
        }
        return columns;
    }

    getSpecCalCopyWizCurrSelectGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getGridColumns( this.vari[0], true);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.paging = {
            "enabled": false
        };
        gridConfig.scrolling = {
            "mode": "virtual"
        };
        gridConfig.editing = {
            "mode":          'cell',
            'allowUpdating': true
        };
        gridConfig.height = 350;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady(e);
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
        };
        gridConfig.onRowUpdating = (e) => {
            let params = {
                "toolNum":      this.newHeaderToolNumber || '',
                "criteriaList": [ e.newData ],
                "businessUnit": this.userData.businessUnit
            };
            e.cancel = this.dataService.validateGtCritsFromCopyWiz(params).then(result => result.data).then(data => {
                if (data.message) {
                    let message = this.vari[0].DUPLICATE_CRITERIA_CODE_NOT_CHANGED;
                    this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    e.newData.validCrit = 'T';
                }
            });
        };
        gridConfig.stateStoring = initGridStateStoring( this, this.specCalCopyWizCurrSelectGridContainer, this.specCalCopyWizCurrSelectGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, this, this.specCalCopyWizCurrSelectGridContainer, this.specCalCopyWizCurrSelectGenericName, this.gridConfigList, this.vari[0], false );
            //Add pivot grid button
            activatePivotGrid( e, this.vari[0], this.pivotGridConfig, this.critListGridData );
        };
        return gridConfig;
    }

    getSpecCalCopyWizPrevDataGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getGridColumns( this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.paging = {
            "enabled": false
        };
        gridConfig.scrolling = {
            "mode": "virtual"
        };
        gridConfig.height = 350;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady(e);
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
        };
        gridConfig.stateStoring = initGridStateStoring( this, this.specCalCopyWizPrevDataGridContainer, this.specCalCopyWizPrevDataGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, this, this.specCalCopyWizPrevDataGridContainer, this.specCalCopyWizPrevDataGenericName, this.gridConfigList, this.vari[0], false );
            //Add pivot grid button
            activatePivotGrid( e, this.vari[0], this.pivotGridConfig, this.critListGridData );
        };
        return gridConfig;
    }

    saveSelectedCritCodes() {
        let deferred  = $.Deferred();
        let params = {
            "toolNum":      this.newHeaderToolNumber || '',
            "criteriaList": this.selectedCritFromList || [],
            "businessUnit": this.userData.businessUnit
        };
        this.dataService.createMultipleGtCriteriaFromCopyWiz(params).then(result => result.data).then(data => {
            if (data.message) {
                let message = this.vari[0][data.message] || data.message;
                this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
                deferred.reject();
            } else {
                deferred.resolve();
            }
        });

        return deferred.promise();
    }

    confirmCancelWithoutSaving() {
        this.messageDialogBoxService.show(this.vari[0].ARE_YOU_SURE_YOU_WANT_TO_CLOSE_WITHOUT_SAVING_THE_NEW_CRITERIA, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.hideCopyWizardModal();
            }
        });
    }
}

export function openSpecificCalibrationCopyWizard(pageScope) {
    parentScope = pageScope;
    angular.element('#gtSpecificCriteriaCopyWizardModal').modal('show');
    childScope.initializeScope();
}

export default SpecificCalibrationCopyWizardModalController;
