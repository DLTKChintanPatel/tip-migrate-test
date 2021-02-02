// LINT_TAG E3009B42B509026B0763708B5CB781EEF72BC9E4D02FBC5EC293352A7258F702
'use strict';
import $log from 'hlog';
import ItemMasterController from '../itemMaster.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig, gridGetRowIndexByKey, gridDoubleClick } from '../../../grid/grid.controller';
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
        this.itemMasterList = [];
        this.gridCanEdit = false;
        this.qyeryButton = false;
        this.repaintGrid = false;
        this.firstLoad = true;
        this.clickTimer = null;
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
        this.loadListData();
    }

    loadListData() {
        this.itemMasterList = this.itemmasterdomain.itemMasterGridData ? this.itemmasterdomain.itemMasterGridData : [];
        this.pivotGridConfig = updatePivotGridConfig(this.itemMasterList, 'imListPivot', this, this.gridConfigList, 'imListPivotGeneric');
        this.pivotGridConfig.stateStoring = initGridStateStoring(this, 'imListPivot', 'imListPivotGeneric');
        this.pivotGridConfig.pivotgridcontainer = "imListPivot";
        this.pivotGridConfig.stategenericname = 'imListPivotGeneric';
        let self_ = this;
        this.mapSource = new DevExpress.data.DataSource( {
            "store":    self_.itemMasterList,
            "paginate": false
        } );
        if (this.itemmasterdomain.newQueryExecuted) {
            this.firstLoad = true;
            this.repaintGrid = true;
            this.itemmasterdomain.newQueryExecuted = false;
            this.itemmasterdomain.currentRecordIndex = 0;
            if (this.itemmasterdomain.accessType != 'E') {
                this.itemmasterdomain.createNewDisable = true;
                this.itemmasterdomain.deleteDisable = true;
            } else if (this.itemMasterList && this.itemMasterList.length > 0) {
                this.itemmasterdomain.createNewDisable = false;
                this.itemmasterdomain.deleteDisable = false;
            }
        } else {
            if (this.itemmasterdomain.accessType != 'E') {
                this.itemmasterdomain.createNewDisable = true;
                this.itemmasterdomain.deleteDisable = true;
            } else if (this.itemMasterList && this.itemMasterList.length > 0) {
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
        /*gridConfig.scrolling = {
            "mode": "infinite"
        };*/
        gridConfig.selection = { "mode": 'multiple' },
        gridConfig.height = 500;
        gridConfig.pageSize = 10;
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
            superOnContentReady(e);

            if ( this.itemmasterdomain.itemMasterGridData && this.itemmasterdomain.itemMasterGridData.length > 0 && this.firstLoad ) {
                this.firstLoad = false;
                var dataGrid = getGridInstance( self.itemMasterListGridContainer );
                // let filter = dataGrid.getCombinedFilter();
                // $log.info( 'filter', filter );
                // let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;

                var lastSelectedRow = self.itemmasterdomain.getSelectedListRow();
                // self.mapSource.filter( filter ? filter : null );
                // self.mapSource.sort( sortOptions ? sortOptions : null );
                self.itemmasterdomain.setCurrentGridResults( self.mapSource.store()._array );
                var keys = dataGrid.getSelectedRowKeys();
                if ( keys.length == 0 && lastSelectedRow == null ) {
                    e.component.selectRowsByIndexes( 0 );
                    self.itemMasterRow = e.component.getSelectedRowsData( 0 )[0];
                    self.itemmasterdomain.setSelectedListRow( self.itemMasterRow );
                    this.itemmasterdomain.currentItemMasterRecordIndex = this.itemmasterdomain.currentGridResults.indexOf( self.itemMasterRow );
                    self.updateHeaderInfo(self.itemMasterRow);
                    this.storeCurrentBuDataInDomain(this.itemmasterdomain.selectedListRow);
                } else if ( lastSelectedRow ) {
                    this.changeSelectedRow();
                }

                // let self_ = this;
                // if ( filter || sortOptions ) {
                //     self_.mapSource.load()
                //         .done( function ( items ) {
                //             $log.info( 'My filtered datasource', items );
                //             self_.itemmasterdomain.setCurrentGridResults( items );
                //             if ( !self_.firstLoad ) {
                //                 self_.itemmasterdomain.currentRecordIndex = 0;
                //                 // self_.setRecord( ( self.itemmasterdomain.getCurrentGridResults()[self_.itemmasterdomain.currentRecordIndex] ), self.parentScope );
                //                 self_.changeSelectedRow();
                //                 self_.itemmasterdomain.createNewDisable = true
                //             }
                //             // else {
                //             //     self_.firstLoad = false;
                //             // }
                //         } );
                // }
                // else {
                //     self_.firstLoad = false;
                // }

                if ( self.repaintGrid ) { // grid isn't always loading showing all data
                    self.repaintGrid = false;
                    dataGrid.repaint();
                }
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            // self.domain.clear();
        };
        gridConfig.onRowClick = ( e ) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (this.clickTimer && this.lastRowCLickedId === e.rowIndex) {
                    clearTimeout(this.clickTimer);
                    this.clickTimer = null;
                    this.lastRowCLickedId = e.rowIndex;
                    self.loadClickedRowData(e, true);
                } else {
                    this.clickTimer = setTimeout(function () {
                        self.loadClickedRowData(e, false);
                    }, 350);
                }
                this.lastRowCLickedId = e.rowIndex;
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

    loadClickedRowData(e, isNavigate) {
        this.itemmasterdomain.currentItemMasterRecordIndex = this.itemmasterdomain.currentGridResults.indexOf( e.data );
        this.itemmasterdomain.selectedListRow = this.itemmasterdomain.currentGridResults[this.itemmasterdomain.currentItemMasterRecordIndex];
        if (this.itemmasterdomain.selectedListRow) {
            this.changeSelectedRow();
            if (isNavigate) {
                this.navigateToDetailPage();
            }
        }
    }

    changeSelectedRow () {
        let dataGrid = getGridInstance( this.itemMasterListGridContainer );
        dataGrid.selectRows( this.itemmasterdomain.selectedListRow, false );
        this.scrollToSelectedListRow( dataGrid, this.itemmasterdomain.currentItemMasterRecordIndex );
        this.updateHeaderInfo(this.itemmasterdomain.selectedListRow);
        this.storeCurrentBuDataInDomain(this.itemmasterdomain.selectedListRow);
    }

    // www.devexpress.com/Support/Center/Question/Details/T501746/dxdatagrid-how-to-scroll-to-the-selected-row-on-another-page
    scrollToSelectedListRow ( dataGrid, rowIndex ) {
        if ( rowIndex >= 0 ) {
            let pgSize = dataGrid.pageSize();
            let pageIndex = Math.floor( rowIndex / pgSize );
            if ( pageIndex !== dataGrid.pageIndex() ) {
                dataGrid.pageIndex( pageIndex );
            }
        }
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
                            this.domain.currentGridResults[gridGetRowIndexByKey(this.itemMasterListGridContainer, keys[i])] = data.itemMasterList[i];
                        }
                        this.itemmasterdomain.selectedListRow =  this.domain.currentGridResults[this.itemmasterdomain.currentItemMasterRecordIndex];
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
