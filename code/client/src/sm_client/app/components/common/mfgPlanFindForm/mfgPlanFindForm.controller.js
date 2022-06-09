// LINT_TAG AB05BD296363ECB7818A526FB648EE5479B38E119ECD36FFE94518F91BE81C7B
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, gridGetRowIndexByKey } from '../../grid/grid.controller';
import ComponentController from '../../components.controller';

var parentScope = {};
var ffo;

class MfgPlanFindFormController extends ComponentController {
    constructor($stateParams, $state, $q, $scope, $timeout, dataService) {
        //this.name = 'mfgPlanFindForm';
        super( 'mfgPlanFindForm', dataService, $state, $q, $scope );
        this.timeout = $timeout;
        this.dataService = dataService;
        this.mfgPlanListGridContainer = 'mfgPlanListGridContainer';
        //this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.setupDone = false;
        this.findForm = {};
        ffo = this;
        //this.initialize();
        $('#mfgPlanQuery').find('.modal-content').resizable({ "minWidth": 400, "handles": 'e' });
        $('#mfgPlanQuery').find('.modal-dialog').draggable({ "handle": '.modal-header' });
        $('#mfgPlanQuery').on('show.bs.modal', function () {
            $(this).find('.modal-body').css({
                'max-height': '100%'
            });
        });
        $('#mfgPlanQuery').on('shown.bs.modal', function () {
            $(document).off('focusin.modal');
        });
    }

    setup() {
        this.userData = this.dataService.getUser().getUserData();
        if (!this.vari) {
            this.vari = this.dataService.returnLanguage();
        }
        if ( !this.setupDone ) {
            this.mfgPlanListGridConfig = this.getMfgPlanListGridConfig();
            this.setupDone = true;
        }
        this.mfgPlanListGridData = [];
        this.findForm.routingReleased = true;
        this.mfgPlanRowData = {};
    }

    isNullOrEmpty(field) {
        if (field == '' || field == null || field == 0) {
            return true;
        }
        return false;
    }

    findMfgPlan(e) {
        $log.info("findMfgPlan: ", e);
        angular.element('#mfgPlanListTab').trigger('click');

        this.mfgPlanListGridData = [];
        let params = {
            "partNumber":           this.findForm.partNumber,
            "partRevision":         this.findForm.partRevision,
            "mrbRevision":          this.findForm.mrbRevision,
            "alternate":            this.findForm.alternate,
            "planNumber":           this.findForm.planNumber,
            "planRevision":         this.findForm.planRevision,
            "planningApprovalType": this.findForm.planningApprovalType,
            "rStatus":              'A',
            "businessUnit":         this.userData.businessUnit,
            "planApprovalStatus":   this.findForm.planApprovalStatus,
            "useCase":              this.findForm.useCase
        };

        this.dataService.getManufacturingPlanList(params).then(data =>{
            if (data.data.message) {
                this.warningMessage = data.data.message;
                angular.element('#warningMess').modal('show');
            } else {
                this.mfgPlanListGridData = data.data.manufacturingPlanList;
            }
        });
    }

    getMfgPlanListGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.getMfgPlanListGridColumns(this.vari[0]);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig['bindingOptions'] =  {
            "dataSource": 'vm.results'
        };
        gridConfig['height'] = 320;
        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig['onContentReady'] = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            var dataGrid = getGridInstance(this.mfgPlanListGridContainer);
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
                this.mfgPlanRowData = e.component.getSelectedRowsData(0)[0];
            }
        };
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.mfgPlanRowData = e.data;
                if (gridDoubleClick(e)) {
                    this.timeout(() => {
                        this.mfgPlanGridClickOK();
                    }, 0);
                }
            }
        };
        return gridConfig;
    }

    getMfgPlanListGridColumns(lang) {
        this.columns = [
            {
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang.PART_NUMBER,
            },
            {
                "alignment": 'center',
                "dataField": 'partRevision',
                "caption":   lang.PART_REVISION,
            },
            {
                "alignment": 'center',
                "dataField": 'mrbRevision',
                "caption":   lang.MRB_REVISION,
            },
            {
                "alignment": 'center',
                "dataField": 'alternate',
                "caption":   lang.ALTERNATE,
            },
            {
                "alignment": 'center',
                "dataField": 'planNumber',
                "caption":   lang.PLAN_NUMBER,
            },
            {
                "alignment": 'center',
                "dataField": 'planRevision',
                "caption":   lang.PLAN_REVISION,
            },
            {
                "alignment": 'center',
                "dataField": 'planningApprovalType',
                "caption":   lang.PLANNING_APPROVAL_TYPE,
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT,
            },

        ];

        return this.columns;
    }

    mfgPlanGridClickOK() {
        parentScope.mfgPlanFindFormGridClickOK(this.mfgPlanRowData);
        angular.element('#mfgPlanQuery').modal('hide');
    }

    mfgPlanGridClickCancel() {
        this.clearFields();
        parentScope.mfgPlanFindFormGrindClickCancel();
        angular.element('#mfgPlanQuery').modal('hide');
    }

    clearFields() {
        this.findForm = {};
        this.findForm.routingReleased = true;
        this.mfgPlanRowData = {};
    }
}

export function openMfgPlanFindForm(pageScope, findForm = {}) {
    parentScope = pageScope;
    ffo.findForm = findForm;
    ffo.setup();

    angular.element( '#mfgPlanQuery' ).modal( 'show' );
    angular.element('#mfgPlanQueryTab').trigger('click');
}

export default MfgPlanFindFormController;
