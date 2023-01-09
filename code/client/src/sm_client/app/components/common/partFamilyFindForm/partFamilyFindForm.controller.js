// LINT_TAG 6D64B8C0BDABEA04B902E2FFF512790844A67884BDEE79D24BFA964C35CB2079
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import ComponentController from '../../components.controller';
import {
    gridGetSelectedRowKeys,
    getGridInstance,
    gridDoubleClick,
    gridGetRowIndexByKey
} from '../../grid/grid.controller';

var parentScope = {};
var pfff = {};

class PartFamilyFindFormController extends ComponentController {
    constructor($stateParams, $state, $q, $scope, dataService, $timeout, messageDialogBoxService) {
        super('partFamilyFindForm', dataService, $state, $q, $scope);
        this.dataService = dataService;
        this.timeout = $timeout;
        this.scope = $scope;
        this.messageDialogBoxService = messageDialogBoxService;
        this.partFamilyGridContainer = 'partFamilyFindFormGridContainer';
        this.vari = this.dataService.returnLanguage();
        if (!this.vari) {
            this.initLanguage($timeout);
        }
        this.userData = this.dataService.getUser().getUserData();
        pfff = this;
        this.initialize();
        this.initModal();
    }

    setup() {
        this.partFamilyGridConfig = this.getPartFamilyListGridConfig();
        this.partFamilyGridData = [];
        this.findForm = {};
        this.isOKDisabled = true;
    }

    initModal() {
        $('#partFamilyQuery').find('.modal-content').resizable({ "minWidth": 400, "handles": 'e' });
        $('#partFamilyQuery').find('.modal-dialog').draggable({ "handle": '.modal-header' });
        $('#partFamilyQuery').on('show.bs.modal', function () {
            $(this).find('.modal-body').css({
                'max-height': '100%'
            });
        });
        $('#partFamilyQuery').on('shown.bs.modal', function () {
            $(document).off('focusin.modal');
        });
    }

    isNullOrEmpty(field) {
        if (field == '' || field == null || field == 0) {
            return true;
        }
        return false;
    }

    findPartFamily() {
        angular.element( '#fpfamResult' ).trigger( 'click' );
        this.partFamilyGridData = [];
        let params = {
            "partNumber":   this.findForm.partFamily,
            "businessUnit": this.userData.businessUnit
        };
        let self = this;
        this.dataService.getPartFamilies(params).then(data => {
            $log.info("getPartFamilies data: ", data);
            if (data.data.message) {
                self.messageDialogBoxService.show(data.data.message, self.enums.MESSAGE_DIALOG_BOX.OK);
                if (data.data.messageType == "INFO") {
                    this.partFamilyGridData = data.data.gItemMasterList;
                    this.isOKDisabled = !this.partFamilyGridData || this.partFamilyGridData.length == 0;
                }
                // this.warningMessage = this.vari[0][data.data.message] ? this.vari[0][data.data.message] : data.data.message;
                // angular.element('#warningMessPartFamilyFindForm').modal('show');
            } else {
                this.partFamilyGridData = data.data.gItemMasterList;
                this.isOKDisabled = !this.partFamilyGridData || this.partFamilyGridData.length == 0;
            }
        });
    }

    getPartFamilyListGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.getPartFamilyGridColumns();
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results'
        };
        gridConfig.height = 320;
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.timeout(() => {
                        this.clickPartFamilyOkFunction();
                    }, 0);
                }
            }
        };
        return gridConfig;
    }

    getPartFamilyGridColumns() {
        let columns = [ {
            "alignment": 'center',
            "dataField": 'partFamily',
            "caption":   this.vari[0].PART_FAMILY
        },
        {
            "alignment": 'center',
            "dataField": 'businessUnit',
            "caption":   this.vari[0].BUSINESS_UNIT
        }
        ];
        return columns;
    }

    clickPartFamilyOkFunction() {
        let dataGrid = getGridInstance(this.partFamilyGridContainer);
        let selectedRows = dataGrid.getSelectedRowsData();
        parentScope.partFamilyFindFormGridClickOK(selectedRows);
    }

    partFamilyClickCancel() {
        this.clearFields();
        if (parentScope.partFamilyFindFormClickCancel) {
            parentScope.partFamilyFindFormClickCancel();
        }
    }

    clearFields() {
        this.findForm = {};
    }
}

export function openPartFamilyFindForm(pageScope) {
    parentScope = pageScope;
    pfff.setup();
    angular.element( '#fpfamQuery' ).trigger( 'click' );
}

export default PartFamilyFindFormController;
