// LINT_TAG 44318129E547F197DE0B9F339EC23CF14E400D2146781F74442AA01AC93D22E3
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import Enums from '../../common/enums';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, gridGetRowIndexByKey } from '../../grid/grid.controller';

var parentScope = {};
var ffc;

class DetectionControlFindFormController {
    constructor ( $stateParams, $state, $q, $scope, $timeout, dataService, messageDialogBoxService ) {
        this.name = 'detectionControlFindForm';
        this.dataService = dataService;
        this.scope = $scope;
        this.timeout = $timeout;
        this.detectionControlListGridContainer = 'detectionControlListGridContainer';
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.enums = new Enums();
        this.detectionControl = "";
        ffc = this;
        this.initialize();
    }

    initialize () {
        $('#detectionControlQuery').find('.modal-content').resizable({ "minWidth": 400, "handles": 'e' });
        $('#detectionControlQuery').find('.modal-dialog').draggable({ "handle": '.modal-header' });
        $('#detectionControlQuery').on('show.bs.modal', function () {
            $(this).find('.modal-body').css({
                'max-height': '100%'
            });
        });
        $('#detectionControlQuery').on('shown.bs.modal', function () {
            $(document).off('focusin.modal');
        });
        this.detectionControlListGridConfig = this.getDetectionControlListGridConfig(this);
        this.detectionControlListGridData = [];
        this.findForm = {};
        this.isOKDisabled = false;
    }

    ready () {
        this.detectionControlMRUValues = this.dataService.getMRUList("detectionControlMRU");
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

    findDetectionControls () {
        this.detectionControlListGridData = [];
        if ( this.findForm.detectionControl ) {
            this.dataService.addMRUEntry( "detectionControlMRU", this.findForm.detectionControl );
        }
        let params = {
            "detectionControl": this.findForm.detectionControl,
            "rStatus":          'A',
            "businessUnit":     this.userData.businessUnit
        };
        this.dataService.getDetectionControlList( params ).then( data =>{
            if ( data.data.message ) {
                angular.element( '#detectionControlQuery' ).modal( 'hide' );
                this.messageDialogBoxService.show(this.getVariMessage(data.data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.detectionControlListGridData = data.data.detectionControlList;
                if ( !this.detectionControlListGridData || !( this.detectionControlListGridData.length > 0 ) ) {
                    this.isOKDisabled = true;
                } else if (this.detectionControlListGridData.length > 0) {
                    this.isOKDisabled = false;
                }
            }
        } );
        angular.element('#detectionControlListTab').trigger( 'click' );
    }

    getDetectionControlListGridConfig (self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = self.getDetectionControlListGridColumns( self.vari[0] );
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
                self.detectionControlRowData = e.component.getSelectedRowsData()[0];
            }
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            self.detectionControlRowData = e.data;
            if (!self.multi) {
                if (gridDoubleClick(e)) {
                    self.timeout(() => {
                        self.clickDetectionControlOkFunction();
                    }, 0);
                }
            }
        };
        return gridConfig;
    }

    getDetectionControlListGridColumns ( lang ) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'detectionControl',
                "caption":   lang.DETECTION_CONTROL
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            }
        ];
        return columns;
    }

    clickDetectionControlOkFunction () {
        let dataGrid = getGridInstance( this.detectionControlListGridContainer );
        let selectedRows = dataGrid.getSelectedRowsData();
        selectedRows.forEach(row => this.dataService.addMRUEntry('detectionControlMRU', row.detectionControl));
        parentScope.detectionControlFindFormGridClickOK( selectedRows );
        angular.element('#detectionControlQuery').modal('hide');
    }

    customerGridClickCancel () {
        this.clearFields();
        if (parentScope.detectionControlFindFormClickCancel) {
            parentScope.detectionControlFindFormClickCancel();
        }
    }

    clearFields () {
        this.findForm = {};
        this.detectionControlRowData = {};
    }
}

export function openDetectionControlFindForm ( pageScope, detectionControl, multiSelect ) {
    angular.element( '#detectionControlQueryTab' ).trigger( 'click' );
    parentScope = pageScope;
    ffc.detectionControl = detectionControl;
    ffc.multi = multiSelect;
    ffc.ready();
}

export default DetectionControlFindFormController;
