// LINT_TAG 9E65691823855F01D213BC042A830BF8A15A16205247458A30D40AE9A32038EE
'use strict';
import $log from 'hlog';
import SupplierCommAdminController from '../supplierCommAdmin.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, initGridStateStoring, getToolBarConfig, gridDoubleClick } from '../../../grid/grid.controller';

class LetterListController extends SupplierCommAdminController {
    constructor(letterListService, dataService, suppliermanagementdomain, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService, supplierCommAdminService) {
        super('commLetterList', supplierCommAdminService, dataService, $state, suppliermanagementdomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.domain = suppliermanagementdomain;
        this.dataService = dataService;
        this.letterListService = letterListService;
        this.supplierCommAdminService = supplierCommAdminService;
        this.vari = this.dataService.returnLanguage();

        $log.info('letterListService', letterListService);

        this.gridContainer = 'gridContainer';
        this.smLetterTypeGenericName = this.enums.SM_LETTER_TYPE_GENERIC_NAME;
        let self = this;
        if (this.vari) {
            this.gridConfig = this.listGridConfig(this.vari);
        } else {
            $scope.$on('LANGUAGE_READY', function (event, arg) {
                self.vari = self.dataService.returnLanguage();
                self.gridConfig = self.listGridConfig(self.vari);
            });
        }
        this.gridcanedit = false;

        this.supplierCommAdminService.addLetter = false;
        this.supplierCommAdminService.isLetterUpdated = false;

        this.loadData();

        $scope.$on('UPDATE_LANG', function(event, arg) {
            self.vari = self.dataService.returnLanguage();
        });
    }

    listGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.supplierCommAdminService.getLetterListGridColumns(this.vari[0]);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig['onContentReady'] = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady(e);
            var dataGrid = getGridInstance(this.gridContainer);
            if (this.supplierCommAdminService.letterSetupData) {
                let firstDataRowIndex = e.component.getVisibleRows().findIndex(item => item.rowType == "data");
                if (this.supplierCommAdminService.letterSetupData.length > 0 && firstDataRowIndex > -1) {
                    e.component.selectRowsByIndexes(firstDataRowIndex);
                    this.supplierCommAdminService.commAdminData = e.component.getSelectedRowsData(0)[0];
                    this.getLetterSetupDetails(this.supplierCommAdminService.commAdminData);
                    this.supplierCommAdminService.isLetterReadOnly = !(this.supplierCommAdminService.commAdminData.businessUnit == this.userData.businessUnit);
                    this.supplierCommAdminService.origIsLetterReadOnly = this.supplierCommAdminService.isLetterReadOnly;
                } else {
                    this.supplierCommAdminService.isLetterReadOnly = false;
                    this.supplierCommAdminService.origIsLetterReadOnly = false;
                }
            } else {
                this.supplierCommAdminService.isLetterReadOnly = false;
                this.supplierCommAdminService.origIsLetterReadOnly = false;
            }
        };
        gridConfig['onRowClick'] = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                let dataGrid = getGridInstance(this.gridContainer);
                this.supplierCommAdminService.commAdminData = e.data;
                this.getLetterSetupDetails(this.supplierCommAdminService.commAdminData);
                this.supplierCommAdminService.isLetterReadOnly = !(this.supplierCommAdminService.commAdminData.businessUnit == this.userData.businessUnit);
                this.supplierCommAdminService.origIsLetterReadOnly = this.supplierCommAdminService.isLetterReadOnly;
                if (gridDoubleClick(e)) {
                    this.navigateToHeader();
                }
            }
        };
        gridConfig.stateStoring = initGridStateStoring( this, this.gridContainer, this.smLetterTypeGenericName );
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, this, this.gridContainer, this.smLetterTypeGenericName, this.gridConfigList, this.vari[0]);
        };
        return gridConfig;
    }

    loadData() {
        var params = {
            "businessUnit":  this.userData.businessUnit,
            "allowQueryLbu": this.userData.consolidatedSecurityGroup.allowQueryLbuCodeMaint,
        };
        this.supplierCommAdminService.letterSetupData = this.supplierCommAdminService.getLetterSetupListData(params)
            .then(data => {
                $log.info('Received: ', data);
                if (data.message) {
                    this.$state.go('error', { "data": data.message });
                }
                this.supplierCommAdminService.letterSetupData = data.letterSetupList;
                this.letterSetupListData = this.supplierCommAdminService.letterSetupData;
            });
    }

    getLetterSetupDetails(rowData) {
        if (!this.supplierCommAdminService.addLetter) {
            var params = {
                "configName":       rowData.configName,
                "businessUnit":     rowData.businessUnit,
                "srVendorLetterPk": rowData.srVendorLetterPk,
                "addressMtsn":      rowData.addressMtsn,
                "introMtsn":        rowData.introMtsn,
                "trendsMtsn":       rowData.trendsMtsn,
                "goalsMtsn":        rowData.goalsMtsn,
                "closeMtsn":        rowData.closeMtsn
            };
            this.supplierCommAdminService.getLetterSetupDetails(params, true)
                .then(data => {
                    $log.info('Received: ', data);
                    if (data.message) {
                        this.$state.go('error', { "data": data.message });
                    }
                    this.supplierCommAdminService.letterSetupQmData = data.letterSetupQm;
                    this.supplierCommAdminService.commAdminMemoData = data.memoText;
                    this.supplierCommAdminService.origCommAdminData = JSON.stringify(this.supplierCommAdminService.commAdminData);
                    this.supplierCommAdminService.origCommAdminMemoData = JSON.stringify(this.supplierCommAdminService.commAdminMemoData);
                    this.supplierCommAdminService.origLetterSetupQmData = JSON.stringify(this.supplierCommAdminService.letterSetupQmData);
                });
        }
    }
}

export default LetterListController;
