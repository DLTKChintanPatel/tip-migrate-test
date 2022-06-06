// LINT_TAG 58228289C0E80C97A91AF0218FB39BEEC150148AE3EDCC0D850F01315CB2D673
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import Enums from '../../common/enums';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, gridGetRowIndexByKey } from '../../grid/grid.controller';

var parentScope = {};
var ffc;

class FailureModeFindFormController {
    constructor ( $stateParams, $state, $q, $scope, $timeout, dataService, messageDialogBoxService ) {
        this.name = 'failureModeFindForm';
        this.dataService = dataService;
        this.scope = $scope;
        this.timeout = $timeout;
        this.failureModeListGridContainer = 'failureModeListGridContainer';
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.enums = new Enums();
        this.failureMode = "";
        ffc = this;
        this.initialize();
    }

    initialize () {
        $('#failureModeQuery').find('.modal-content').resizable({ "minWidth": 400, "handles": 'e' });
        $('#failureModeQuery').find('.modal-dialog').draggable({ "handle": '.modal-header' });
        $('#failureModeQuery').on('show.bs.modal', function () {
            $(this).find('.modal-body').css({
                'max-height': '100%'
            });
        });
        $('#failureModeQuery').on('shown.bs.modal', function () {
            $(document).off('focusin.modal');
        });
        this.failureModeListGridConfig = this.getFailureModeListGridConfig(this);
        this.failureModeListGridData = [];
        this.findForm = {};
        this.isOKDisabled = false;
    }

    ready () {
        this.failureModeMRUValues = this.dataService.getMRUList("failureModeMRU");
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

    findFailureModes () {
        this.failureModeListGridData = [];
        if ( this.findForm.failureMode ) {
            this.dataService.addMRUEntry( "failureModeMRU", this.findForm.failureMode );
        }
        let params = {
            "failureMode":  this.findForm.failureMode,
            "rStatus":      'A',
            "businessUnit": this.userData.businessUnit
        };
        this.dataService.getFailureModeList( params ).then( data =>{
            if ( data.data.message ) {
                angular.element( '#failureModeQuery' ).modal( 'hide' );
                this.messageDialogBoxService.show(this.getVariMessage(data.data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.failureModeListGridData = data.data.failureModeList;
                if ( !this.failureModeListGridData || !( this.failureModeListGridData.length > 0 ) ) {
                    this.isOKDisabled = true;
                } else if (this.failureModeListGridData.length > 0) {
                    this.isOKDisabled = false;
                }
            }
        } );
        angular.element('#failureModeListTab').trigger( 'click' );
    }

    getFailureModeListGridConfig (self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = self.getFailureModeListGridColumns( self.vari[0] );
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
                self.failureModeRowData = e.component.getSelectedRowsData()[0];
            }
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            self.failureModeRowData = e.data;
            if (!self.multi) {
                if (gridDoubleClick(e)) {
                    self.timeout(() => {
                        self.clickFailureModeOkFunction();
                    }, 0);
                }
            }
        };
        return gridConfig;
    }

    getFailureModeListGridColumns ( lang ) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'failureMode',
                "caption":   lang.FAILURE_MODE
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            }
        ];
        return columns;
    }

    clickFailureModeOkFunction () {
        let dataGrid = getGridInstance( this.failureModeListGridContainer );
        let selectedRows = dataGrid.getSelectedRowsData();
        selectedRows.forEach(row => this.dataService.addMRUEntry('failureModeMRU', row.failureMode));
        parentScope.failureModeFindFormGridClickOK( selectedRows );
        angular.element('#failureModeQuery').modal('hide');
    }

    customerGridClickCancel () {
        this.clearFields();
        if (parentScope.failureModeFindFormClickCancel) {
            parentScope.failureModeFindFormClickCancel();
        }
    }

    clearFields () {
        this.findForm = {};
        this.failureModeRowData = {};
    }
}

export function openFailureModeFindForm ( pageScope, failureMode, multiSelect ) {
    angular.element( '#failureModeQueryTab' ).trigger( 'click' );
    parentScope = pageScope;
    ffc.failureMode = failureMode;
    ffc.multi = multiSelect;
    ffc.ready();
}

export default FailureModeFindFormController;
