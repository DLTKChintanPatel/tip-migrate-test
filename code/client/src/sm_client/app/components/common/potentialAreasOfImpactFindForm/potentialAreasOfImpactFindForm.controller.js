// LINT_TAG A31699D01A018D960D44AF0F768E193163E0528246E937DA7327C8660EA577D7
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import Enums from '../enums';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, gridGetRowIndexByKey } from '../../grid/grid.controller';

var parentScope = {};
var ffc;

class PotentialAreasOfImpactFindFormController {
    constructor ( $stateParams, $state, $q, $scope, $timeout, dataService, messageDialogBoxService ) {
        this.name = 'potentialAreasOfImpactFindForm';
        this.dataService = dataService;
        this.scope = $scope;
        this.timeout = $timeout;
        this.potentialAreasOfImpactListGridContainer = 'potentialAreasOfImpactListGridContainer';
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.enums = new Enums();
        this.potentialAreasOfImpact = "";
        ffc = this;
        this.initialize();
    }

    initialize () {
        $('#potentialAreasOfImpactQuery').find('.modal-content').resizable({ "minWidth": 400, "handles": 'e' });
        $('#potentialAreasOfImpactQuery').find('.modal-dialog').draggable({ "handle": '.modal-header' });
        $('#potentialAreasOfImpactQuery').on('show.bs.modal', function () {
            $(this).find('.modal-body').css({
                'max-height': '100%'
            });
        });
        $('#potentialAreasOfImpactQuery').on('shown.bs.modal', function () {
            $(document).off('focusin.modal');
        });
        this.potentialAreasOfImpactListGridConfig = this.getPotentialAreasOfImpactListGridConfig(this);
        this.potentialAreasOfImpactListGridData = [];
        this.findForm = {};
        this.isOKDisabled = false;
    }

    ready () {
        this.potentialAreasOfImpactMRUValues = this.dataService.getMRUList("potentialAreasOfImpactMRU");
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

    findPotentialAreasOfImpacts () {
        this.potentialAreasOfImpactListGridData = [];
        let params = {
            "potAreaOfImpactName": this.findForm.potentialAreasOfImpact,
            "rStatus":             'A',
            "businessUnit":        this.userData.businessUnit
        };
        this.dataService.getPotentialAreasOfImpactList( params ).then( data =>{
            if ( data.data.message ) {
                angular.element( '#potentialAreasOfImpactQuery' ).modal( 'hide' );
                this.messageDialogBoxService.show(this.getVariMessage(data.data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.potentialAreasOfImpactListGridData = data.data.potentialAreasOfImpactList;
                if ( !this.potentialAreasOfImpactListGridData || !( this.potentialAreasOfImpactListGridData.length > 0 ) ) {
                    this.isOKDisabled = true;
                } else if (this.potentialAreasOfImpactListGridData.length > 0) {
                    this.isOKDisabled = false;
                }
            }
        } );
        angular.element('#potentialAreasOfImpactListTab').trigger( 'click' );
    }

    getPotentialAreasOfImpactListGridConfig (self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = self.getPotentialAreasOfImpactListGridColumns( self.vari[0] );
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
                self.potentialAreasOfImpactRowData = e.component.getSelectedRowsData()[0];
            }
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            self.potentialAreasOfImpactRowData = e.data;
            if (!self.multi) {
                if (gridDoubleClick(e)) {
                    self.timeout(() => {
                        self.clickPotentialAreasOfImpactOkFunction();
                    }, 0);
                }
            }
        };
        return gridConfig;
    }

    getPotentialAreasOfImpactListGridColumns ( lang ) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'potAreaOfImpactName',
                "caption":   lang.POTENTIAL_AREA_OF_IMPACT
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            }
        ];
        return columns;
    }

    clickPotentialAreasOfImpactOkFunction () {
        let dataGrid = getGridInstance( this.potentialAreasOfImpactListGridContainer );
        let selectedRows = dataGrid.getSelectedRowsData();
        selectedRows.forEach(row => this.dataService.addMRUEntry('potentialAreasOfImpactMRU', row.potAreaOfImpactName));
        parentScope.potentialAreasOfImpactFindFormGridClickOK( selectedRows );
        angular.element('#potentialAreasOfImpactQuery').modal('hide');
    }

    customerGridClickCancel () {
        this.clearFields();
        if (parentScope.potentialAreasOfImpactFindFormClickCancel) {
            parentScope.potentialAreasOfImpactFindFormClickCancel();
        }
    }

    clearFields () {
        this.findForm = {};
        this.potentialAreasOfImpactRowData = {};
    }
}

export function openPotentialAreasOfImpactFindForm ( pageScope, potentialAreasOfImpact, multiSelect ) {
    angular.element( '#potentialAreasOfImpactQueryTab' ).trigger( 'click' );
    parentScope = pageScope;
    ffc.potentialAreasOfImpact = potentialAreasOfImpact;
    ffc.multi = multiSelect;
    ffc.ready();
}

export default PotentialAreasOfImpactFindFormController;