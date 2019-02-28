// LINT_TAG 361512EBFFB2A117328B7EA83796711EDD5378EB02FB884BFAA8481F60B4BA51
'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridGetRowIndexByKey } from '../../grid/grid.controller';

var parentScope = {};
var dmTemp;

class DmTemplateFindFormController extends ComponentController {
    constructor ( $stateParams, $state, $q, $scope, dataService ) {
        super( 'DmTemplateFindFormController', dataService, $state, $q, $scope );
        this.name = 'dmTemplateFindForm';
        this.dataService = dataService;
        this.scope = $scope;
        var generateUid = function (separator) {
            /// <summary>
            ///    Creates a unique id for identification purposes.
            /// </summary>
            /// <param name="separator" type="String" optional="true">
            /// The optional separator for grouping the generated segmants: default "-".    
            /// </param>

            var delim = separator || "-";

            function S4() {
                return (((1 + Math.random()) * 0x10000) | 0).toString(16).substring(1);
            }

            return (S4() + S4() + delim + S4() + delim + S4() + delim + S4() + delim + S4() + S4() + S4());
        };
        this.dmTemplateListGridContainer = 'dmTemplateListGridContainer' + generateUid('');
        this.methodTypes = [];
        this.setupDone = false;
        this.isOKDisabled = true;
        this.showDmTemplateFindForm = false;
        this.findDmTemplateQuery = true;
        this.findDmTemplateQueryResult = false;
        dmTemp = this;
    }

    setup () {
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.findForm = {};
        this.dmTemplateListGridData = [];
        this.dmTemplateListGridConfig = this.getDmTemplateListGridConfig();
    }

    cancel () {
        this.showDmTemplateFindForm = false;
        this.findDmTemplateQuery = true;
        this.findDmTemplateQueryResult = false;
    }

    findDmTemplate () {
        $log.info( "findDmTemplate" );
        this.showDmTemplateFindForm = true;
        this.findDmTemplateQuery = false;
        this.findDmTemplateQueryResult = true;
        this.dmTemplateListGridData = [];

        let params = {
            businessUnit:      this.dataService.getUser().getUserData().businessUnit,
            loginId:           this.dataService.getUser().getUserData().loginId,
            dmsn:              this.findForm.dmsn ? this.findForm.dmsn : null,
            title:             this.findForm.title ? this.findForm.title : null,
            dmType:            this.findForm.dmType ? this.findForm.dmType : null,
            dmCategoryCode:    this.findForm.dmCategoryCode ? this.findForm.dmCategoryCode : null,
            referenceDocument: this.findForm.referenceDocument ? this.findForm.referenceDocument : null,
            factoryCode:       this.findForm.factoryCode ? this.findForm.factoryCode : null,
            locationCode:      this.findForm.locationCode ? this.findForm.locationCode : null,
            keyword:           this.findForm.keyword ? this.findForm.keyword : null
        };

        this.dataService.findDmTemplateList( params ).then( data => {
            if ( data.data.message ) {
                parentScope.warningMessage = data.data.message;
                this.isOKDisabled = true;
                this.showDmTemplateFindForm = false;
                this.findDmTemplateQuery = true;
                this.findDmTemplateQueryResult = false;
            } else {
                this.dmTemplateListGridData = data.data.dmTemplateList;
                console.log(`DM template list: ${JSON.stringify(this.dmTemplateListGridData)}`);
                if ( !this.dmTemplateListGridData || !( this.dmTemplateListGridData.length > 0 ) ) {
                    this.isOKDisabled = true;
                }
            }
        } );
    }

    getDmTemplateListGridConfig () {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getDmTemplateListGridColumns( this.vari[0] );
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
            var dataGrid = getGridInstance( this.dmTemplateListGridContainer );
            var keys = dataGrid.getSelectedRowKeys();
            if ( keys.length == 0 ) {
                e.component.selectRowsByIndexes( 0 );
                this.dmTemplateRowData = e.component.getSelectedRowsData( 0 )[0];
                this.isOKDisabled = false;
            }
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            this.dmTemplateRowData = e.data;
            this.isOKDisabled = false;
        };
        return gridConfig;
    }

    getDmTemplateListGridColumns ( lang ) {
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

    clickDmTemplateOkFunction () {
        $log.info( "clickDmTemplateOkFunction" );
        let dataGrid = getGridInstance( this.dmTemplateListGridContainer );
        let selectedRows = dataGrid.getSelectedRowsData();
        this.showDmTemplateFindForm = false;
        this.findDmTemplateQuery = true;
        this.findDmTemplateQueryResult = false;
        if ( selectedRows && selectedRows.length > 0 ) {
            parentScope.selectDmTemplateFind( selectedRows[0] );
        }
    }

    dmTemplateGridClickCancel () {
        this.showDmTemplateFindForm = false;
        this.findDmTemplateQuery = true;
        this.findDmTemplateQueryResult = false;
        // angular.element( '#DmTemplateFind' ).modal( 'hide' );
        this.clearFields();
    }

    clearFields () {
        $log.info( "clearFields" );
        this.findForm = {};
        this.dmTemplateRowData = {};
    }

    goToTab (tab) {
        this.findDmTemplateQuery = false;
        this.findDmTemplateQueryResult = false;
        this[tab] = true;
    }
}

export function openDmTemplateFindForm ( pageScope ) {
    dmTemp.showDmTemplateFindForm = true;
    dmTemp.findDmTemplateQuery = true;
    dmTemp.findDmTemplateQueryResult = false;
    $log.info( "openDmTemplateFindForm" );
    parentScope = pageScope;
    dmTemp.setup();

    // ffo.lang = parentScope.vari[0];
    // ffo.setup();
    // ffo.appliesTo = applyModules;
    // angular.element( '#DmTemplateFind' ).modal( 'show' );
    // angular.element( '#ffoQueryTab' ).trigger( 'click' );
}

export default DmTemplateFindFormController;