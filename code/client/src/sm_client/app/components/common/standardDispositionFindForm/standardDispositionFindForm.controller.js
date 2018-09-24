// LINT_TAG C33B725831AF80B59718ED5BB9810BFCA32964F9ED2F07FE9DB6705F5D33316
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridGetRowIndexByKey } from '../../grid/grid.controller';
var parentScope = {};
var multiSelect = false;
//TODO Not used as of 4/6/2018, remove this all if still not used in a year.

class StandardDispositionFindFormController {
    constructor($stateParams, $state, $q, $scope, dataService) {
        this.name = 'standardDispositionFindForm';
        this.dataService = dataService
        this.scope = $scope;
        this.dispositionDataListGridContainer = 'dispositionDataListGridContainer'
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.initialize();


        this.dispositionDataAttachSettings = {
            "isViewOnly": true,
            "moduleType": "G",
            "canInsertAttachment": true,
            "maxAttachmentSize": 0,
            "allowProprietary": false,
            "canShowProprietary": false,
            "businessUnit": "",
            "attachmentGrp": 0,
            "viewingDoc": false
        };

        this.setupAttachBars(this.dispositionDataAttachSettings);
    }

    /**
     * This method is used to configure and setup attachment bars
     */
    setupAttachBars ( settings ) {
        let userData = this.userData;
        settings.canInsertAttachment = ( userData.businessUnitObj.attachmentInsert == "T" );
        settings.maxAttachmentSize = userData.setupObj.maxAttachmentSize;
        settings.allowProprietary = ( userData.consolidatedSecurityGroup.allowProprietaryAttachments == "T" );
        settings.canShowProprietary = ( userData.businessUnitObj.proprietaryAttachments == "T" );
        settings.businessUnit = userData.businessUnit;
    }

    initialize() {
        this.dispositionDataListGridConfig = this.getDispositionDataListGridConfig();
        this.dispositionDataListGridData = [];
        this.findForm = {}
        this.isOKDisabled = false
    }

    isNullOrEmpty(field) {
        if (field == '' || field == null || field == 0) {
            return true
        }
        return false
    }

    findDispositionData() {
        angular.element('#fndDispositionResult').trigger('click');
        this.dispositionDataListGridData = [];
        let params = {
			shortDesc: this.domain.queryData.shortDesc,
            rStatus: "A",
            businessUnit: this.userData.businessUnit
        }
        this.dataService.getStandardDispositionList(params).then(data => {
            if (data.data.message) {
                this.warningMessage = data.data.message;
                angular.element('#dispositionDataQuery').modal('hide');
                angular.element('#warningMess').modal('show');
            }
            else {
                this.dispositionDataListGridData = data.data.dispositionRecordList;
                this.isOKDisabled = (!this.dispositionDataListGridData || (this.dispositionDataListGridData.length == 0));
            }
        });
    }

    getDispositionDataListGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.getDispositionDataListGridColumns(this.vari[0]);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig['bindingOptions'] = {
            dataSource: 'vm.results'
        }
        gridConfig['height'] = 320
        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig['onContentReady'] = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            if (multiSelect) {
                getGridInstance(this.dispositionDataListGridContainer).option('selection.mode', 'multiple');
            } else {
                getGridInstance(this.dispositionDataListGridContainer).option('selection.mode', 'single');
            }
            var dataGrid = getGridInstance(this.dispositionDataListGridContainer);
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
                this.dispositionDataRowData = e.component.getSelectedRowsData(0)[0];
            }
        }
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            this.getDispositionDataNotesData(e.data);
            this.dispositionDataRowData = e.data;
        }
        return gridConfig;
    }

    getDispositionDataListGridColumns(lang) {
        let columns = [
			{            
                alignment: 'center',
                dataField: 'shortDesc',
                caption: lang.DESCRIPTION
            },
            {            
                alignment: 'center',
                dataField: 'loginid',
                caption: lang.REVISED_BY
            },
            {            
                alignment: 'center',
                dataField: 'ndate',
                caption: lang.DATE_REVISED
            },
            {            
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT
            }
        ];
        return columns;
    }

    clickStandardDispositionOkFunction() {
        let dataGrid = getGridInstance(this.dispositionDataListGridContainer);
        let selectedRows = dataGrid.getSelectedRowsData();
        parentScope.standardDispositionFindFormGridClickOK(selectedRows)

    }

    getDispositionDataNotesData(data) {
        this.dispositionDataAttachSettings.attachmentGrp = data.attachmentGrp;
        this.dispositionDataNotes = data.memoHtml;
    }

    updateText() {
        if (this.dispositionDataEdited == false) {
            this.selectedDispositionDataCopy = angular.copy(this.selectedDispositionData);
        }
        this.selectedDispositionData.memoText = this.dispositionDataNotes;
        this.selectedDispositionData.textEdited = true;
        this.dispositionDataEdited = true;
    }

    saveAttachments(grp) {
        if (this.dispositionDataEdited == false) {
            this.selectedDispositionDataCopy = angular.copy(this.selectedDispositionData);
        }
        this.selectedDispositionData.attachmentGrp = grp;
        this.dispositionDataEdited = true;
    }

    dispositionDataGridClickCancel() {
        this.clearFields();
    }

    clearFields() {
        this.findForm = {}
        this.dispositionDataRowData = {}
    }

}

export function openStandardDispositionFindForm(pageScope, selectionModeMultiple) {
    angular.element('#dispositionDataQuery').trigger('click');
    
    parentScope = pageScope;

    if (selectionModeMultiple) {
        if (selectionModeMultiple == true) {
            multiSelect = true;
        } else {
            multiSelect = false;
        }
    } else {
        multiSelect = false;
    }

    angular.element('#findDispositionDataQuery').trigger('click');
}

export default StandardDispositionFindFormController;