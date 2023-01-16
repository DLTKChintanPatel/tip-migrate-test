// LINT_TAG 1EF0D3C1DB2772434E4C23D6F1F1A98C750D183465A309DB50996DC97BD8776D
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import Enums from '../../common/enums';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, gridGetRowIndexByKey } from '../../grid/grid.controller';

var parentScope = {};
var ffc;

//TODO Not used as of 4/6/2018, remove this all if still not used in a year.

class PreventionControlFindFormController {
    constructor ( $stateParams, $state, $q, $scope, $timeout, dataService, messageDialogBoxService ) {
        this.name = 'preventionControlFindForm';
        this.dataService = dataService;
        this.scope = $scope;
        this.timeout = $timeout;
        this.preventionControlListGridContainer = 'preventionControlListGridContainer';
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.enums = new Enums();
        this.preventionControl = "";
        ffc = this;
        this.initialize();
    }

    initialize () {
        $('#preventionControlQuery').find('.modal-content').resizable({ "minWidth": 400, "handles": 'e' });
        $('#preventionControlQuery').find('.modal-dialog').draggable({ "handle": '.modal-header' });
        $('#preventionControlQuery').on('show.bs.modal', function () {
            $(this).find('.modal-body').css({
                'max-height': '100%'
            });
        });
        $('#preventionControlQuery').on('shown.bs.modal', function () {
            $(document).off('focusin.modal');
        });
        this.preventionControlListGridConfig = this.getPreventionControlListGridConfig(this);
        this.preventionControlListGridData = [];
        this.findForm = {};
        this.isOKDisabled = false;
    }

    ready () {
        this.preventionControlMRUValues = this.dataService.getMRUList("preventionControlMRU");
    }

    isNullOrEmpty ( field ) {
        if ( field == '' || field == null || field == 0 ) {
            return true;
        }
        return false;
    }

    getVariMessage (message) {
        if (this.vari && this.vari[0]) {
            return this.vari[0][message] ? this.vari[0][message] : message;
        } else {
            return message;
        }
    }

    findPreventionControls () {
        this.preventionControlListGridData = [];
        if ( this.findForm.preventionControl ) {
            this.dataService.addMRUEntry( "preventionControlMRU", this.findForm.preventionControl );
        }
        let params = {
            "preventionControl": this.findForm.preventionControl,
            "rStatus":           'A',
            "businessUnit":      this.userData.businessUnit
        };
        this.dataService.getPreventionControlList( params ).then( data =>{
            if ( data.data.message ) {
                angular.element( '#preventionControlQuery' ).modal( 'hide' );
                this.messageDialogBoxService.show(this.getVariMessage(data.data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.preventionControlListGridData = data.data.preventionControlList;
                if ( !this.preventionControlListGridData || !( this.preventionControlListGridData.length > 0 ) ) {
                    this.isOKDisabled = true;
                } else if (this.preventionControlListGridData.length > 0) {
                    this.isOKDisabled = false;
                }
            }
        } );
        angular.element('#preventionControlListTab').trigger( 'click' );
    }

    getPreventionControlListGridConfig (self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = self.getPreventionControlListGridColumns( self.vari[0] );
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
            if (self.multi) {
                e.component.option("selection.mode", 'multiple');
                e.component.option("selection.allowSelectAll", true);
                e.component.option("selection.selectAllMode", 'allPages');
            } else {
                e.component.option("selection.mode", 'single');
            }
            let keys = e.component.getSelectedRowKeys();
            if ( keys.length == 0 ) {
                e.component.selectRowsByIndexes(0);
                self.preventionControlRowData = e.component.getSelectedRowsData()[0];
            }
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            self.preventionControlRowData = e.data;
            if (!self.multi) {
                if (gridDoubleClick(e)) {
                    self.timeout(() => {
                        self.clickPreventionControlOkFunction();
                    }, 0);
                }
            }
        };
        return gridConfig;
    }

    getPreventionControlListGridColumns ( lang ) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'preventionControl',
                "caption":   lang.PREVENTION_CONTROL
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            }
        ];
        return columns;
    }

    clickPreventionControlOkFunction () {
        let dataGrid = getGridInstance( this.preventionControlListGridContainer );
        let selectedRows = dataGrid.getSelectedRowsData();
        selectedRows.forEach(row => this.dataService.addMRUEntry('preventionControlMRU', row.preventionControl));
        parentScope.preventionControlFindFormGridClickOK( selectedRows );
        angular.element('#preventionControlQuery').modal('hide');
    }

    customerGridClickCancel () {
        this.clearFields();
        if (parentScope.preventionControlFindFormClickCancel) {
            parentScope.preventionControlFindFormClickCancel();
        }
    }

    clearFields () {
        this.findForm = {};
        this.preventionControlRowData = {};
    }
}

export function openPreventionControlFindForm ( pageScope, preventionControl, multiSelect ) {
    angular.element( '#preventionControlQueryTab' ).trigger( 'click' );
    parentScope = pageScope;
    ffc.preventionControl = preventionControl;
    ffc.multi = multiSelect;
    ffc.ready();
}

export default PreventionControlFindFormController;
