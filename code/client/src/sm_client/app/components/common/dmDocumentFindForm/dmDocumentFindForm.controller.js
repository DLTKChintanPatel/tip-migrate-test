// LINT_TAG 5B24B8E31AA96FEA4C418273F891F86BD1014588111032B5220AC6AD539F8C37
'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, gridGetRowIndexByKey } from '../../grid/grid.controller';

var parentScope = {};
var dmTemp;

class DmDocumentFindFormController extends ComponentController {
    constructor ( $stateParams, $state, $q, $scope, $timeout, dataService ) {
        super( 'DmDocumentFindFormController', dataService, $state, $q, $scope );
        this.name = 'dmDocumentFindForm';
        this.timeout = $timeout;
        this.dataService = dataService;
        this.scope = $scope;
        var generateUid = function (separator) {
            var delim = separator || "-";
            function S4() {
                return (((1 + Math.random()) * 0x10000) | 0).toString(16).substring(1);
            }
            return (S4() + S4() + delim + S4() + delim + S4() + delim + S4() + delim + S4() + S4() + S4());
        };
        this.dmDocumentListGridContainer = 'dmDocumentListGridContainer' + generateUid('');
        this.methodTypes = [];
        this.setupDone = false;
        this.isOKDisabled = true;
        this.showDmDocumentFindForm = false;
        this.findDmDocumentQuery = true;
        this.findDmDocumentQueryResult = false;
        dmTemp = this;
    }

    setup () {
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.findForm = {};
        this.dmDocumentListGridData = [];
        this.dmDocumentListGridConfig = this.getDmDocumentListGridConfig();
    }

    cancel () {
        this.showDmDocumentFindForm = false;
        this.findDmDocumentQuery = true;
        this.findDmDocumentQueryResult = false;
    }

    findDmDocument () {
        $log.info( "findDmDocument" );
        this.showDmDocumentFindForm = true;
        this.findDmDocumentQuery = false;
        this.findDmDocumentQueryResult = true;
        this.dmDocumentListGridData = [];

        let params = {
            "businessUnit":        this.dataService.getUser().getUserData().businessUnit,
            "loginId":             this.dataService.getUser().getUserData().loginId,
            "dmsn":                this.findForm.dmsn ? this.findForm.dmsn : null,
            "title":               this.findForm.title ? this.findForm.title : null,
            "dmType":              this.findForm.dmType ? this.findForm.dmType : null,
            "dmCategoryCode":      this.findForm.dmCategoryCode ? this.findForm.dmCategoryCode : null,
            "referenceDocument":   this.findForm.referenceDocument ? this.findForm.referenceDocument : null,
            "factoryCode":         this.findForm.factoryCode ? this.findForm.factoryCode : null,
            "locationCode":        this.findForm.locationCode ? this.findForm.locationCode : null,
            "keyword":             this.findForm.keyword ? this.findForm.keyword : null,
            "findFillInTemplates": this.findFillInTemplates
        };

        this.dataService.findDmDocumentList( params ).then( data => {
            if ( data.data.message ) {
                parentScope.warningMessage = data.data.message;
                this.isOKDisabled = true;
                this.showDmDocumentFindForm = false;
                this.findDmDocumentQuery = true;
                this.findDmDocumentQueryResult = false;
            } else {
                this.dmDocumentListGridData = data.data.dmDocumentList;
                console.log(`DM template list: ${JSON.stringify(this.dmDocumentListGridData)}`);
                if ( !this.dmDocumentListGridData || !( this.dmDocumentListGridData.length > 0 ) ) {
                    this.isOKDisabled = true;
                }
            }
        } );
    }

    getDmDocumentListGridConfig () {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getDmDocumentListGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results'
        };
        gridConfig.height = 320;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady' );
            superOnContentReady( e );
            var dataGrid = getGridInstance( this.dmDocumentListGridContainer );
            var keys = dataGrid.getSelectedRowKeys();
            if ( keys.length == 0 ) {
                e.component.selectRowsByIndexes( 0 );
                this.dmDocumentRowData = e.component.getSelectedRowsData( 0 )[0];
                this.isOKDisabled = false;
            }
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            this.dmDocumentRowData = e.data;
            this.isOKDisabled = false;
            if (gridDoubleClick(e)) {
                this.timeout(() => {
                    this.clickDmDocumentOkFunction();
                }, 0);
            }
        };
        return gridConfig;
    }

    getDmDocumentListGridColumns ( lang ) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'dmsn',
                "caption":   lang.DMSN
            },
            {
                "alignment": 'center',
                "dataField": 'docTitle',
                "caption":   lang.TITLE
            },
            {
                "alignment": 'center',
                "dataField": 'docRev',
                "caption":   lang.DOCUMENT_REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'filename',
                "caption":   lang.FILE_NAME
            },
            {
                "alignment": 'center',
                "dataField": 'dmCategory',
                "caption":   lang.DM_CATEGORY_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'dmTypeCode',
                "caption":   lang.DM_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'dmReferenceDoc',
                "caption":   lang.REFERENCE_DOCUMENT
            },
            {
                "alignment": 'center',
                "dataField": 'factoryCode',
                "caption":   lang.FACTORY_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'location',
                "caption":   lang.LOCATION
            },
        ];
        return columns;
    }

    clickDmDocumentOkFunction () {
        $log.info( "clickDmDocumentOkFunction" );
        let dataGrid = getGridInstance( this.dmDocumentListGridContainer );
        let selectedRows = dataGrid.getSelectedRowsData();
        angular.element('#dmDocumentFindFormModal').modal('hide');
        this.findDmDocumentQuery = true;
        this.findDmDocumentQueryResult = false;
        if ( selectedRows && selectedRows.length > 0 ) {
            parentScope.selectDmDocumentFind( selectedRows[0] );
        }
    }

    dmDocumentGridClickCancel () {
        angular.element('#dmDocumentFindFormModal').modal('hide');
        this.findDmDocumentQuery = true;
        this.findDmDocumentQueryResult = false;
        // angular.element( '#DmDocumentFind' ).modal( 'hide' );
        this.clearFields();
    }

    clearFields () {
        $log.info( "clearFields" );
        this.findForm = {};
        this.dmDocumentRowData = {};
    }

    goToTab (tab) {
        this.findDmDocumentQuery = false;
        this.findDmDocumentQueryResult = false;
        this[tab] = true;
    }
}

export function openDmDocumentFindForm ( pageScope, findFillInTemplates ) {
    angular.element('#dmDocumentFindFormModal').modal('show');
    dmTemp.findDmDocumentQuery = true;
    dmTemp.findDmDocumentQueryResult = false;
    dmTemp.findFillInTemplates = findFillInTemplates;
    $log.info( "openDmDocumentFindForm" );
    parentScope = pageScope;
    dmTemp.setup();

    // ffo.lang = parentScope.vari[0];
    // ffo.setup();
    // ffo.appliesTo = applyModules;
    // angular.element( '#DmDocumentFind' ).modal( 'show' );
    // angular.element( '#ffoQueryTab' ).trigger( 'click' );
}

export default DmDocumentFindFormController;