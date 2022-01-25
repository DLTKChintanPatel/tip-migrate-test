// LINT_TAG 74E13BEF368777C0BA9478CD714D73294E4263ECB56B4B8BA3D7FAED6E4E141E
'use strict';
import $log from 'hlog';
import ItemMasterController from '../itemMaster.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig, gridGetRowIndexByKey, gridDoubleClick, getAllSortOptions } from '../../../grid/grid.controller';
import { openPartNumberFindForm } from '../../../common/partNumberFindForm/partNumberFindForm.controller';
import { openRouteCodeFindForm } from '../../../common/routeCodeFindForm/routeCodeFindForm.controller';
import { openCountryCodeFindForm } from '../../../common/countryCodeFindForm/countryCodeFindForm.controller';
import { openPartGroupFindForm } from '../../../common/partGroupFindForm/partGroupFindForm.controller';
import { openPartFamilyFindForm } from '../../../common/partFamilyFindForm/partFamilyFindForm.controller';

class ItemMasterListController extends ItemMasterController {
    constructor(itemMasterListService, dataService, $state, itemmasterdomain, itemMasterService, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService) {
        super('itemMasterList', dataService, itemmasterdomain, itemMasterService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.$state = $state;
        this.itemmasterdomain = itemmasterdomain;
        this.itemMasterListService = itemMasterListService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.userData = this.dataService.getUser().getUserData();
        this.dataService = dataService;

        this.itemMasterListGridContainer = this.enums.ITEM_MASTER_LIST_GRID_CONTAINER;
        this.itemMasterListGenericName = this.enums.ITEM_MASTER_LIST_GENERIC_NAME;
        this.gridCanEdit = false;
        this.qyeryButton = false;
        this.repaintGrid = false;
        this.lastRowCLickedId = null;
        this.cotsItemArray = [ "", "T", "F" ];

        var self = this;

        $scope.$on( 'tip:logout', () => {
            $log.info("itemMasterList tip:logout");
            self.removeOrAddListeners(false);
            var doLogout = self.cleanup("tip:logout");
            if ( angular.isUndefined(doLogout) ) {
                doLogout = true;
            }
            if (doLogout) {
                self.logout(true);
            } else {
                self.springlogout();
            }
        });

        if ( this.vari ) {
            this.itemMasterListGridConfig = this.listGetGridConfig( this );
        } else {
            $scope.$on( 'LANGUAGE_READY', function () {
                self.vari = self.dataService.returnLanguage();
                self.itemMasterListGridConfig = self.listGetGridConfig( self );
            } );
        }

        $scope.$on('RECORD_CHANGED_OR_SAVED_OR_CANCELED', function(event, arg) {
            self.changeSelectedRow();
        });

        this.itemmasterdomain.createNewDisable = false;
        this.itemmasterdomain.deleteDisable = true;
        this.activate();
        this.loadListData();
    }

    activate() {
        this.firstLoad = true;
        this.createMapSource();
    }

    createMapSource() {
        this.itemmasterdomain.mapSource = new DevExpress.data.DataSource( {
            "store":    this.itemmasterdomain.itemMasterGridData,
            "paginate": false
        } );
        this.itemmasterdomain.itemMasterList = this.itemmasterdomain.mapSource.store()._array.slice();
    }

    buildAdditionalGridColumns() {
        let dataGrid = getGridInstance(this.itemMasterListGridContainer);
        let columns = this.getListGridColumns(this.vari[0]);

        let additionalColumns = this.getAdditionalGridColumns(dataGrid, this.itemmasterdomain.itemMasterList, columns, []);
        additionalColumns = additionalColumns && additionalColumns.length > 0 ? additionalColumns : columns;
        return additionalColumns;
    }
    setupGridConfig() {
        let self = this;
        setTimeout(() => {
            let columns = self.buildAdditionalGridColumns();
            self.pivotGridConfig = updatePivotGridConfig(self.itemmasterdomain.itemMasterList, 'imListPivot', self, self.gridConfigList, 'imListPivotGeneric', columns);
            self.pivotGridConfig.stateStoring = initGridStateStoring(self, 'imListPivot', 'imListPivotGeneric');
            self.pivotGridConfig.pivotgridcontainer = 'imListPivot';
            self.pivotGridConfig.stategenericname = 'imListPivotGeneric';
        }, 500);
    }

    loadListData() {
        let self_ = this;
        this.setupGridConfig();
        if (this.itemmasterdomain.newQueryExecuted) {
            this.firstLoad = true;
            this.repaintGrid = true;
            this.itemmasterdomain.newQueryExecuted = false;
            this.itemmasterdomain.currentRecordIndex = 0;
            if (this.itemmasterdomain.accessType != 'E') {
                this.itemmasterdomain.createNewDisable = true;
                this.itemmasterdomain.deleteDisable = true;
            } else if (this.itemmasterdomain.itemMasterList && this.itemmasterdomain.itemMasterList.length > 0) {
                this.itemmasterdomain.createNewDisable = false;
                this.itemmasterdomain.deleteDisable = false;
            }
        } else {
            if (this.itemmasterdomain.accessType != 'E') {
                this.itemmasterdomain.createNewDisable = true;
                this.itemmasterdomain.deleteDisable = true;
            } else if (this.itemmasterdomain.itemMasterList && this.itemmasterdomain.itemMasterList.length > 0) {
                this.itemmasterdomain.createNewDisable = false;
                this.itemmasterdomain.deleteDisable = false;
            }
        }
    }
    listGetGridConfig ( self ) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getListGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.paging = {
            "enabled": false
        };
        gridConfig.grouping = {
            "autoExpandAll": true,
            "expandMode":    "rowClick"
        },
        gridConfig.groupPanel = {
            "visible": true
        },
        gridConfig.paging = {
            "pageSize": 10
        };
        gridConfig.selection = { "mode": 'multiple' },
        // gridConfig.height = 500;
        gridConfig.bindingOptions = {
            'dataSource':            'vm.results',
            'editing.allowUpdating': false,
            'editing.allowDeleting': false,
            'editing.allowAdding':   false,
        };

        gridConfig.scrolling.columnRenderingMode = 'virtual';
        gridConfig.scrolling.rowRenderingMode = 'virtual';

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            e.component.beginUpdate();
            superOnContentReady(e);
            if (self.itemmasterdomain.itemMasterGridData && self.itemmasterdomain.itemMasterGridData.length > 0) {
                if (self.firstLoad) {
                    self.firstLoad = false;
                    self.itemmasterdomain.gridSettings.selectedRowKeys = [];
                    e.component.state(self.itemmasterdomain.gridSettings);
                    let selectedKeys = e.component.getSelectedRowKeys();
                    if (selectedKeys.length == 0 && self.itemmasterdomain.selectedListRow == null) {
                        self.itemmasterdomain.selectedListRow = self.itemmasterdomain.itemMasterList[0];
                    }
                    self.itemmasterdomain.currentItemMasterRecordIndex = self.itemmasterdomain.itemMasterList.indexOf(self.itemmasterdomain.selectedListRow);
                    if (self.itemmasterdomain.currentItemMasterRecordIndex >= 0) {
                        self.changeSelectedRow();
                    }
                }
                let newFilter = e.component.getCombinedFilter();
                let newSortOptions = getAllSortOptions(e.component);
                let isFilterOrSortChanged = self.isNewFilterOrSortApplied(self.filter, newFilter, self.sortOptions, newSortOptions);
                if (isFilterOrSortChanged) {
                    self.filter = newFilter;
                    self.sortOptions = newSortOptions;
                    self.itemmasterdomain.mapSource.filter(self.filter ? self.filter : null);
                    self.itemmasterdomain.mapSource.sort(self.sortOptions ? self.sortOptions : null);
                    self.itemmasterdomain.mapSource.load().done((items) => {
                        $log.info('My filtered datasource', items);
                        self.itemmasterdomain.itemMasterList = items;
                        self.setRecordAfterSortOrFilterChanged();
                    });
                }
            }
            self.itemmasterdomain.gridSettings = e.component.state();
            e.component.endUpdate();
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            if (e.selectedRowsData.length > 0) {
                self.itemmasterdomain.selectedListRow = e.selectedRowsData[0];
                self.itemmasterdomain.currentItemMasterRecordIndex = self.itemmasterdomain.itemMasterList.indexOf(e.selectedRowsData[0]);
            }
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    self.navigateToDetailPage();
                } else {
                    self.itemmasterdomain.selectedListRow = e.data;
                    self.itemmasterdomain.currentItemMasterRecordIndex = self.itemmasterdomain.itemMasterList.indexOf(e.data);
                    self.changeSelectedRow(true);
                }
            }
        };
        gridConfig.onRowRemoving = ( e ) => {
            $log.info( 'onRowRemoving', e );
        };
        gridConfig.onInitNewRow = ( e ) => {
            $log.info( 'onInitNewRow', e );
        };
        gridConfig.stateStoring = initGridStateStoring( self, self.itemMasterListGridContainer, self.itemMasterListGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, self, self.itemMasterListGridContainer, self.itemMasterListGenericName, self.gridConfigList, self.vari[0], self.qyeryButton );
            //Add pivot grid button
            self.findFormLoaded = {};
            activatePivotGrid(e, self.vari[0], self.findFormLoaded, 'imListPivot');
        };
        return gridConfig;
    }

    clearGridSelection() {
        this.itemmasterdomain.currentItemMasterRecordIndex = -1;
        this.itemmasterdomain.selectedListRow = null;
        let dataGrid = getGridInstance(this.gridListContainer);
        if (dataGrid) {
            let selectedKeys = dataGrid.getSelectedRowKeys();
            dataGrid.deselectRows(selectedKeys);
        }
    }

    setRecordAfterSortOrFilterChanged() {
        this.itemmasterdomain.currentItemMasterRecordIndex = this.itemmasterdomain.itemMasterList.indexOf(this.itemmasterdomain.selectedListRow);
        if (this.itemmasterdomain.currentItemMasterRecordIndex == -1) {
            if (this.itemmasterdomain.itemMasterList.length > 0) {
                this.itemmasterdomain.currentItemMasterRecordIndex = 0;
                this.itemmasterdomain.selectedListRow = this.itemmasterdomain.itemMasterList[0];
            } else {
                this.clearGridSelection();
            }
        }
        this.changeSelectedRow();
    }

    changeSelectedRow (avoidScroll = false) {
        if (!avoidScroll) {
            let dataGrid = getGridInstance( this.itemMasterListGridContainer );
            dataGrid.selectRows( this.itemmasterdomain.selectedListRow, false ).then(() => {
                this.scrollToSelectedListRow( dataGrid, this.itemmasterdomain.currentItemMasterRecordIndex );
            });
        }
        this.updateHeaderInfo(this.itemmasterdomain.selectedListRow);
        this.storeCurrentBuDataInDomain(this.itemmasterdomain.selectedListRow);
    }

    navigateToDetailPage() {
        this.$state.go( 'app.itemmaster.itemmasterpartnumber' );
    }

    loadParentBuObject(record) {
        if (!record.parentBu || record.parentBu == record.businessUnit || record.parentBu == "") {
            this.itemmasterdomain.parentBuObject = record;
            return;
        }
        let params = {
            "businessUnit": record.parentBu
        };
        this.itemMasterListService.getBUObject(params).then(data =>{
            if (data.message) {
                this.warningMessage = data.message;
                angular.element("#itemMasterListWarningModal").modal("show");
            } else {
                this.itemmasterdomain.parentBuObject = data;
            }
        });
    }

    storeCurrentBuDataInDomain(record) {
        if (record && record.businessUnit) {
            let params = {
                "businessUnit": record.businessUnit
            };
            this.itemMasterListService.getBUObject(params).then(data =>{
                if (data.message) {
                    this.warningMessage = data.message;
                    angular.element("#itemMasterListWarningModal").modal("show");
                } else {
                    this.itemmasterdomain.buObject = data;
                    this.loadParentBuObject(data);
                }
            });
        }
    }

    //Mass Update Code
    massUpdateButtonClicked() {
        if (this.itemmasterdomain.selectedListRow && this.itemmasterdomain.selectedListRow.RStatus == 'A') {
            let dataGrid = getGridInstance( this.itemMasterListGridContainer );
            let keys = dataGrid.getSelectedRowKeys();
            if (keys && keys.length > 1) {
                this.initializeMassUpdatePrompt();
                angular.element("#massUpdateModal").modal("show");
            } else {
                this.warningMessage = this.vari[0].SELECT_MORE_THAN_ONE_RECORDS;
                angular.element("#itemMasterListWarningModal").modal("show");
            }
        }
    }

    initializeMassUpdatePrompt() {
        this.partFamily = "";
        this.serialPattern = "";
        this.partGroup = "";
        this.routeCode = "";
        this.routeNumber = null;
        this.countryCode = "";
        this.cotsItem = "";
        this.clearPartFamily = "F";
        this.clearRouteCode = "F";
        this.clearPartGroup = "F";
        this.clearCountryCode = "F";
    }

    massUpdateClickOk() {
        //check for rputeNumber prompt
        if (this.routeCode && (this.routeNumber == null || !(this.routeNumber > 0))) {
            angular.element("#routeNumberModal").modal("show");
        } else {
            this.performMassUpdate();
        }
    }

    routeNumberClickOk() {
        if (this.routeNumber > 0) {
            angular.element("#massUpdateModal").modal("show");
        } else {
            this.messageDialogBoxService.show(this.vari[0].ROUTE_CODE_MUST_BE_GREATER_THAN_ZERO, this.enums.MESSAGE_DIALOG_BOX.OK).then( () => {
                angular.element("#routeNumberModal").modal("show");
            });
        }
    }

    convertToDataToSaveForMassUpdate(itemMaster) {
        for (let index in itemMaster) {
            itemMaster[index].dateModified = this.dateToFrmtDate(itemMaster[index].dateModified);
        }
        return itemMaster;
    }

    performMassUpdate() {
        let dataGrid = getGridInstance( this.itemMasterListGridContainer );
        let keys = dataGrid.getSelectedRowKeys();

        if (keys && keys.length > 0) {
            keys = this.convertToDataToSaveForMassUpdate(keys);
            let params = {
                "partFamily":       this.partFamily,
                "serialPattern":    this.serialPattern,
                "partGroup":        this.partGroup,
                "routeCode":        this.routeCode,
                "routeNumber":      this.routeNumber,
                "countryCode":      this.countryCode,
                "cotsItem":         this.cotsItem,
                "clearPartFamily":  this.clearPartFamily,
                "clearRouteCode":   this.clearRouteCode,
                "clearPartGroup":   this.clearPartGroup,
                "clearCountryCode": this.clearCountryCode,
                "itemMasterList":   keys

            };
            this.itemMasterListService.massUpdateItemMaster(params).then(data =>{
                if (data.message) {
                    if (data.message.includes("_")) {
                        this.warningMessage = this.vari[0][data.message];
                    } else {
                        this.warningMessage = data.message;
                    }
                    angular.element("#itemMasterListWarningModal").modal("show");
                } else {
                    if (data.itemMasterList && data.itemMasterList.length > 0) {
                        this.firstLoad = true;
                        for (let i = 0;i < data.itemMasterList.length;i++) {
                            this.itemmasterdomain.currentGridResults[gridGetRowIndexByKey(this.itemMasterListGridContainer, keys[i])] = data.itemMasterList[i];
                        }
                        this.itemmasterdomain.selectedListRow =  this.itemmasterdomain.currentGridResults[this.itemmasterdomain.currentItemMasterRecordIndex];
                    }
                }
            });
        }
    }

    //Find Forms
    openPartFind () {
        if (this.userData.consolidatedSecurityGroup.itarAllowFindPartForm == "T" || this.clearPartFamily == "F") {
            openPartNumberFindForm( this, true );
        }
    }

    partNumberFindFormGridClickOK ( rowData ) {
        angular.element( '#partNumberQuery' ).modal( 'hide' );
        if (rowData && rowData[0].partNumber) {
            this.partFamily = rowData[0].partNumber;
            this.serialPattern = rowData[0].patternNumber;
        }
    }

    partNumberFindFormClickCancel() {
        angular.element( '#partNumberQuery' ).modal( 'hide' );
    }

    openPartFamilyFind () {
        $('#partFamilyQuery').attr('style', 'z-index: 1070');
        if (this.userData.consolidatedSecurityGroup.itarAllowFindPartForm == "T" || this.clearPartFamily == "F") {
            angular.element('#partFamilyQuery').modal('show');
            openPartFamilyFindForm(this);
        }
    }

    partFamilyFindFormGridClickOK ( rowData ) {
        angular.element( '#partFamilyQuery' ).modal( 'hide' );
        if (rowData && rowData[0].partNumber) {
            this.partFamily = rowData[0].partNumber;
            this.serialPattern = rowData[0].patternNumber;
        }
    }

    partFamilyFindFormClickCancel() {
        angular.element( '#partFamilyQuery' ).modal( 'hide' );
    }

    openPartGroupForm() {
        if (this.clearPartGroup == "F") {
            angular.element( '#partGroupQuery' ).modal( 'show' );
            openPartGroupFindForm( this );
        }
    }

    partGroupFindFormGridClickOK( selectedRow ) {
        angular.element( '#partGroupQuery' ).modal( 'hide' );
        if (selectedRow && selectedRow[0].partGroup) {
            this.partGroup = selectedRow[0].partGroup;
        }
    }

    openRouteFindForm() {
        if (this.clearRouteCode == "F") {
            angular.element( '#routeCodeQuery' ).modal( 'show' );
            openRouteCodeFindForm( this );
        }
    }

    routeCodeFindFormGridClickOK( selectedRow ) {
        angular.element( '#routeCodeQuery' ).modal( 'hide' );
        if (selectedRow) {
            this.routeCode = selectedRow.routeCode;
            this.routeNumber = selectedRow.routeNumber;
        }
    }

    openCountryCodeFind() {
        if (this.clearCountryCode == "F") {
            angular.element('#countryCodeQuery').modal('show');
            openCountryCodeFindForm( this );
        }
    }

    countryCodeFindFormGridClickOK ( selectedRow ) {
        angular.element( '#countryCodeQuery' ).modal( 'hide' );
        if (selectedRow && selectedRow[0].countryCode) {
            this.countryCode = selectedRow[0].countryCode;
        }
    }
}

export default ItemMasterListController;
