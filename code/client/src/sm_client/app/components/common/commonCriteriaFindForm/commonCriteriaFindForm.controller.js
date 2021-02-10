// LINT_TAG 882A58863369820DD66E30B402AC32744994C26C4C6A3A65D6C4075D5FD8155F
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, gridGetRowIndexByKey } from '../../grid/grid.controller';
var parentScope = {};
var moduleType = "";
var multiSelect = false;
var ffo;
//Currently supported module types (IP) From web release II

class CommonCriteriaFindFormController {
    constructor ( $stateParams, $state, $q, $scope, $timeout, dataService ) {
        this.timeout = $timeout;
        this.name = 'commonCriteriaFindForm';
        this.dataService = dataService;
        this.commonCriteriaListGridContainer = 'commonCriteriaListGridContainer';
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.addedColumns = false;
        this.allowMultipleSelect = false;
        this.initialize();
        ffo = this;
    }

    initialize () {
        $('#commonCriteriaQuery').find('.modal-content').resizable({ "minWidth": 400, "handles": 'e' });
        $('#commonCriteriaQuery').find('.modal-dialog').draggable({ "handle": '.modal-header' });
        $('#commonCriteriaQuery').on('show.bs.modal', function () {
            $(this).find('.modal-body').css({
                'max-height': '100%'
            });
        });
        this.commonCriteriaListGridConfig = this.getCommonCriteriaListGridConfig();
        this.commonCriteriaListGridData = [];
        this.findForm = {};
        this.commonCriteriaMRUValues = this.dataService.getMRUList( "commonCriteriaMRU" );
    }

    setup() {
        this.moduleType = moduleType;
    }

    isNullOrEmpty ( field ) {
        if ( field == '' || field == null || field == 0 ) {
            return true;
        }
        return false;
    }

    findCommonCriteria () {
        angular.element( '#commonCriteriaListTab' ).trigger( 'click' );
        this.updateColumns();
        this.commonCriteriaListGridData = [];
        //if ( moduleType == "IP" ) {
        if ( moduleType && moduleType == "RI" ) {
            let params = {
                "critCode":       this.findForm.critCode,
                "critDesc":       this.findForm.critDesc,
                "classification": this.findForm.classification,
                "businessUnit":   this.userData.businessUnit
            };

            this.dataService.getRiCommonCriteriaList(params).then(data => {
                if ( data.data.message ) {
                    this.warningMessage = data.data.message;
                    angular.element( '#warningMess' ).modal( 'show' );
                } else {
                    this.commonCriteriaListGridData = data.data.riCommCritList;
                }
            } );
        } else if ( moduleType && moduleType == "AM" ) {
            angular.element( '#commonCriteriaListTab' ).trigger( 'click' );
            this.commonCriteriaListGridData = [];
            let params = {
                "critCode":     this.findForm.critCode,
                "critDesc":     this.findForm.critDesc,
                "businessUnit": this.userData.businessUnit
            };
            this.dataService.findCommonCriteriaAmList( params ).then( data =>{
                if ( data.data.message ) {
                    this.warningMessage = data.data.message;
                    angular.element( '#warningMess' ).modal( 'show' );
                } else {
                    this.commonCriteriaListGridData = data.data.commonCriteriaList;
                }
            } );
        } else if ( moduleType && moduleType == 'IP') {
            if ( this.findForm.critCode ) {
                this.dataService.addMRUEntry( "commonCriteriaMRU", this.findForm.critCode );
            }
            let params = {
                "critCode":       this.findForm.critCode,
                "critDesc":       this.findForm.critDesc,
                "classification": this.findForm.classification,
                "businessUnit":   this.userData.businessUnit
            };

            this.dataService.findCommonCriteriaIpList( params ).then( data =>{
            //this.dataService.findCommonCriteriaList( params ).then( data =>{
                if ( data.data.message ) {
                    this.warningMessage = data.data.message;
                    angular.element( '#warningMess' ).modal( 'show' );
                } else {
                    this.commonCriteriaListGridData = data.data.commonCriteriaList;
                }
            } );
        } else if ( moduleType ) {
            if ( this.findForm.critCode ) {
                this.dataService.addMRUEntry( "commonCriteriaMRU", this.findForm.critCode );
            }
            let params = {
                "critCode":       this.findForm.critCode,
                "critDesc":       this.findForm.critDesc,
                "classification": this.findForm.classification,
                "businessUnit":   this.userData.businessUnit
            };

            //this.dataService.findCommonCriteriaIpList( params ).then( data =>{
            this.dataService.findCommonCriteriaList( params ).then( data =>{
                if ( data.data.message ) {
                    this.warningMessage = data.data.message;
                    angular.element( '#warningMess' ).modal( 'show' );
                } else {
                    this.commonCriteriaListGridData = data.data.gtCommCritList;
                }
            } );
        }
    }

    getCommonCriteriaListGridConfig () {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getCommonCriteriaListGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results'
        };
        gridConfig.selection = {
            "allowSelectAll": false,
            // "showCheckBoxesMode": 'none',
        };
        gridConfig.height = 320;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady' );
            superOnContentReady( e );
            if ( multiSelect ) {
                getGridInstance( this.commonCriteriaListGridContainer ).option( 'selection.mode', 'multiple' );
            } else {
                getGridInstance( this.commonCriteriaListGridContainer ).option( 'selection.mode', 'single' );
            }
            var dataGrid = getGridInstance( this.commonCriteriaListGridContainer );
            var keys = dataGrid.getSelectedRowKeys();
            if ( keys.length == 0 ) {
                e.component.selectRowsByIndexes( 0 );
                this.commonCriteriaRowData = e.component.getSelectedRowsData( 0 )[0];
            }
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.commonCriteriaRowData = e.data;
                if (gridDoubleClick(e)) {
                    this.timeout(() => {
                        this.commonCriteriaGridClickOK();
                    }, 0);
                }
            }
        };
        return gridConfig;
    }

    updateColumns () {
        if ( moduleType == "IP" && !this.addedColumns ) {
            this.addedColumns = true;
            var dataGrid = getGridInstance( this.commonCriteriaListGridContainer );
            dataGrid.addColumn({
                "alignment": 'center',
                "dataField": 'classification',
                "caption":   this.vari[0].CLASSIFICATION_CODE,
            });
        }
    }

    getCommonCriteriaListGridColumns ( lang ) {
        this.columns = [
            {
                "alignment": 'center',
                "dataField": 'critCode',
                "caption":   lang.COMMON_CRITERIA_CODE,
            },
            {
                "alignment": 'center',
                "dataField": 'critDesc',
                "caption":   lang.DESCRIPTION,
            },
            {
                "alignment": 'center',
                "dataField": 'critRev',
                "caption":   lang.CRITERIA_REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'classification',
                "caption":   lang.CLASSIFICATION_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'skillLevel',
                "caption":   lang.SKILL_LEVEL
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT,
            },

        ];

        return this.columns;
    }

    commonCriteriaGridClickOK () {
        let dataGrid = getGridInstance( this.commonCriteriaListGridContainer );
        let selectedCriterias = dataGrid.getSelectedRowsData();
        parentScope.commonCriteriaFindFormGridClickOK( selectedCriterias );
        angular.element('#commonCriteriaQuery').modal('hide');
    }

    commonCriteriaGridClickCancel () {
        this.clearFields();
    }

    clearFields () {
        this.findForm = {};
        this.commonCriteriaRowData = {};
    }
}

export function openCommonCriteriaFindForm ( pageScope, type, selectionModeMultiple ) {
    angular.element( '#commonCriteriaQueryTab' ).trigger( 'click' );
    if ( type == "IP" ) {
        angular.element( '#ipCriteria' ).show();
    }
    if ( type == "RI" ) {
        angular.element( '#ipCriteria' ).show();
    }
    if ( type == "AM" ) {
        angular.element( '#amCriteria' ).show();
    }
    if ( selectionModeMultiple ) {
        if ( selectionModeMultiple == true ) {
            multiSelect = true;
        } else {
            multiSelect = false;
        }
    } else {
        multiSelect = false;
    }

    parentScope = pageScope;
    moduleType = type;
    ffo.setup();
}

export default CommonCriteriaFindFormController;