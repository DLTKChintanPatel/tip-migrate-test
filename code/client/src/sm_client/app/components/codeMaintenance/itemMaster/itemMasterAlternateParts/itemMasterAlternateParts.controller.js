// LINT_TAG 8D8CDC6EFD0850045D5A6FF7C02400F3D33C990FA6F971FDD560DD5F6D5EEF18
'use strict';
import $log from 'hlog';
import ItemMasterController from '../itemMaster.controller';
import GridController from '../../../grid/grid.controller';

import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig } from '../../../grid/grid.controller';

class ItemMasterAlternateParts extends ItemMasterController {
    constructor ( itemMasterAlternatePartsService, dataService, $state, itemmasterdomain, $stateParams, $q, $scope, $location, $timeout ) {
        super( 'itemMasterAlternateParts', dataService, itemmasterdomain, itemMasterAlternatePartsService, $state, $stateParams, $q, $scope, $timeout, $location );
        this.scope = $scope;
        this.location = $location;
        this.fromState = $stateParams.fromState;
        this.itemmasterdomain = itemmasterdomain;
        this.itemMasterAlternatePartsService = itemMasterAlternatePartsService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.userData = this.dataService.getUser().getUserData();
        this.dataService = dataService;
        this.$state = $state

        var self = this;



        $scope.$on( 'tip:logout', () => {
            $log.info( "itemMasterAlternateParts tip:logout" );
            self.removeOrAddListeners( false );
            var doLogout = self.cleanup( "tip:logout" );
            if ( angular.isUndefined( doLogout ) ) {
                doLogout = true;
            }
            if ( doLogout ) {
                self.logout( true );
            } else {
                self.springlogout();
            }
        } );

        $scope.$on( 'LANGUAGE_READY', function () {
            self.vari = self.dataService.returnLanguage();
        } );

        $scope.$on( 'UPDATE_DOMAIN_OBJ', function ( event, arg ) {
            // self.updateDomainCritObjectOnTabChange();
        } );

        $scope.$on( 'CREATE_NEW_CRIT', function ( event, arg ) {
            self.createNewCrit();
        } );

        $scope.$on( 'RECORD_CHANGED_OR_SAVED_OR_CANCELED', function ( event, arg ) {
            self.isDataModified = false;
            self.loadDataOnScreen();
        } );

        this.alternatePartsListGridContainer = this.enums.ALTERNATE_PARTS_LIST_GRID_CONTAINER
        this.alternatePartsListGenericName = this.enums.ALTERNATE_PARTS_LIST_GENERIC_NAME
        this.alternatePartsList = []

        if ( this.vari ) {
            this.alternatePartsListGridConfig = this.listGetGridConfig( this );
        } else {
            $scope.$on( 'LANGUAGE_READY', function () {
                self.vari = self.dataService.returnLanguage();
                self.alternatePartsListGridConfig = self.listGetGridConfig( self );
            } );
        }

        // this.itemmasterdomain.createNewDisable = false
        // this.itemmasterdomain.deleteDisable = false

        // this.isDataModified = false
        this.loadDataOnScreen();
    }

    loadDataOnScreen () {
        let self = this;
        this.dataLoading = true;
        this.itemMasterRecord = this.itemmasterdomain.modifiedItemMasterRecord ? angular.copy( this.itemmasterdomain.modifiedItemMasterRecord ) : angular.copy( this.itemmasterdomain.selectedListRow );
        this.loadAlternatePartsData();
        this.manageScreenAccess();
        setTimeout( function () {
            self.dataLoading = false;
        }, 300 );
    }

    loadAlternatePartsData(){
        let params ={
            businessUnit: this.userData.businessUnit,
            partNumber: this.itemMasterRecord.partNumber
        }
        this.itemMasterAlternatePartsService.getAlternatePartListForItemMaster(params).then( data =>{
            if(data.message){
                this.warningMessage = data.message
                angular.element("#alternatePartsListWarningModal").modal("show")
            }
            else{
                this.alternatePartsList = data.gAltnatePartList? data.gAltnatePartList : [];
            }
        });
    }

    listGetGridConfig ( self ) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getAlternatePartsListGridColumns( this.vari[0] );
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
        gridConfig.height = 500;
        gridConfig.pageSize = 10;
        gridConfig.bindingOptions = {
            'dataSource':            'vm.results',
            'editing.allowUpdating': false,
            'editing.allowDeleting': false,
            'editing.allowAdding':   false,
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady(e); 
            this.firstLoad = false;
            var dataGrid = getGridInstance( self.alternatePartsListGridContainer );
            var keys = dataGrid.getSelectedRowKeys();
            if ( keys.length == 0) {
                e.component.selectRowsByIndexes( 0 );
            } 
        
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            // self.domain.clear();
        };
        gridConfig.onRowClick = ( e ) => {

        };
        gridConfig.onRowRemoving = ( e ) => {
            $log.info( 'onRowRemoving', e );
        };
        gridConfig.onInitNewRow = ( e ) => {
            $log.info( 'onInitNewRow', e );
        };
        gridConfig.stateStoring = initGridStateStoring( self, self.alternatePartsListGridContainer, self.alternatePartsListGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, self, self.alternatePartsListGridContainer, self.alternatePartsListGenericName, self.gridConfigList, self.vari[0], self.qyeryButton );
            //Add pivot grid button
            activatePivotGrid( e, self.vari[0], self.pivotGridConfig, self.alternatePartsList );
        };
        return gridConfig;
    }

    getAlternatePartsListGridColumns(lang){
        let columns = [
            {
                alignment: 'center',
                dataField: 'altPartSeqNo',
                caption: lang.SEQUENCE_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'preferredPart',
                caption: lang.PREFERRED_PART,
                dataType: 'boolean',
                "calculateCellValue": function ( data ) {
                     let cellvalue = ( data.preferredPart == 'T' || data.preferredPart == true ) ? true : false;
                     return cellvalue;
                 },
            },
            {
                alignment: 'center',
                dataField: 'supplier',
                caption: lang.SUPPLIER
            },
            {
                alignment: 'center',
                dataField: 'supplierPartNumber',
                caption: lang.SUPPLIER_PART_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'supplierPartRev',
                caption: lang.SUPPLIER_PART_REVISION
            },
            {
                alignment: 'center',
                dataField: 'manufacturer',
                caption: lang.MANUFACTURER
            },
            {
                alignment: 'center',
                dataField: 'mfgPartNumber',
                caption: lang.MANUFACTURER_PART_NUMBER
            },
            {            
                alignment: 'center',
                dataField: 'mfgPartRev',
                caption: lang.MANUFACTURER_PART_REVISION,
            },
            {
                alignment: 'center',
                dataField: 'hostOrganization',
                caption: lang.HOST_ORGANIZATION
            },
            {
                alignment: 'center',
                dataField: 'hostLastImportDate',
                caption: lang.HOST_LAST_IMPORT_DATE
            },
            {
                alignment: 'center',
                dataField: 'whoModified',
                caption: lang.REVISED_BY
            },
            {
                alignment: 'center',
                dataField: 'dateModified',
                caption: lang.DATE_REVISED,
                dataType: "date"
            },
        ];
        return columns;
    }

    manageScreenAccess () {
        // this.isToolNumberDisable = false;
        // this.isScreenReadOnly = false;
        // this.itemmasterdomain.saveDataDisable = this.itemmasterdomain.modifiedCritRecord ? false : true;
        // if ( this.itemmasterdomain.accessType != "E" || ( this.itemMasterRecord && this.itemMasterRecord.businessUnit != this.userData.businessUnit ) ) {
        //     this.isScreenReadOnly = true;
        //     $('#instructionsMemo').attr('contenteditable',!this.isScreenReadOnly);
        //     this.dmTemplateAttachmentSettings.isViewOnly = this.isScreenReadOnly
        //     this.visibleAttachmentSettings.isViewOnly = this.isScreenReadOnly;
        //     this.instructionAttachSettings.isViewOnly = this.isScreenReadOnly
        //     this.itemmasterdomain.deleteDisable = true
        //     if(this.itemmasterdomain.accessType != "E"){
        //         this.itemmasterdomain.createNewDisable = true
        //         this.itemmasterdomain.deleteDisable = true
        //     }
        // }
        // else if(this.itemmasterdomain.modifiedCritRecord){
        //     this.itemmasterdomain.createNewDisable = true
        //     this.itemmasterdomain.deleteDisable = true
        // }
    }

    dataChanged () {
        if ( !this.dataLoading && !this.isScreenReadOnly ) {
            this.isDataModified = true;
            this.itemmasterdomain.saveDataDisable = false;
            this.itemmasterdomain.createNewDisable = true;
            this.itemmasterdomain.deleteDisable = true
        }
    }

    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                $log.info( "goingtostate=", super.getGoingToState() );
                // if ( this.checkGoingToStateToSaveModifiedData()  && (this.isDataModified || this.itemmasterdomain.modifiedCritRecord )) {
                //     event.preventDefault();
                //     this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
                //     angular.element( '#specCriteriaDetailWarningModal' ).modal( 'show' );
                // } else {
                //     this.updateDomainCritObjectOnTabChange();
                // }
                doLogout = false;

                break;
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler":
            case "tip:logout":
                $log.info( "unloadHandler" );
                doLogout = false;
                break;
        }
        return doLogout;
    }

    warnClickOK () {
        switch ( this.okExecute ) {
            case "methodReset":
                this.resetMethod();
            default:
                break;
        }
        this.okExecute = null;
    }

}

export default ItemMasterAlternateParts;
