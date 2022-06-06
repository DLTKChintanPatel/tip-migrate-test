// LINT_TAG E51E3BF384E22092740A49C0E3DAE7F6920FD3FBAAA816AB318FF8551BBE52D0
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, gridGetRowIndexByKey } from '../../grid/grid.controller';
import { showInfoDrilldown } from '../../common/infoDrilldownForm/infoDrilldownForm.controller';
import Enums from '../../common/enums';

var parentScope = {};
var multiSelect = false;
var additionalParams = {};
var thisScope;

class LoginIdFindFormController {
    constructor($stateParams, $state, $q, $scope, $compile, $timeout, dataService, messageDialogBoxService) {
        this.name = 'loginIdFindForm';
        this.dataService = dataService;
        this.scope = $scope;
        this.timeout = $timeout;
        this.loginIdListGridContainer = 'loginIdListGridContainer';
        this.enums = new Enums();
        this.$scope = $scope;
        this.$compile = $compile;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.messageDialogBoxService = messageDialogBoxService;
        this.initialize();
    }

    initialize() {
        $('#loginIdQuery').find('.modal-content').resizable({ "minWidth": 400, "handles": 'e' });
        $('#loginIdQuery').find('.modal-dialog').draggable({ "handle": '.modal-header' });
        $('#loginIdQuery').on('show.bs.modal', function () {
            $(this).find('.modal-body').css({
                'max-height': '100%'
            });
        });
        $('#loginIdQuery').on('shown.bs.modal', function () {
            $(document).off('focusin.modal');
        });
        this.loginIdListGridConfig = this.getLoginIdListGridConfig();
        this.loginIdListGridData = [];
        this.findForm = {};
        this.isOKDisabled = false;
        thisScope = this;
    }

    isNullOrEmpty(field) {
        if (field == '' || field == null || field == 0) {
            return true;
        }
        return false;
    }

    findLoginIdCodes() {
        this.timeout(() => {
            angular.element('#findlogResult').trigger('click');
        }, 200);
        this.loginIdListGridData = [];
        let params = {
            "loginId":                this.findForm.loginId,
            "departmentNumber":       this.findForm.departmentNumber,
            "firstName":              this.findForm.firstName,
            "lastName":               this.findForm.lastName,
            "inspectionStamp":        this.findForm.inspectionStamp,
            "countryCode":            this.findForm.countryCode,
            "supervisor":             this.findForm.supervisor,
            "securityGroup":          this.findForm.securityGroup,
            "businessUnit":           this.userData.businessUnit,
            "includeMBURecord":       additionalParams.includeMBURecord,
            "supplier":               additionalParams.supplier,
            "siteCode":               additionalParams.siteCode,
            "includeInternalContact": additionalParams.includeInternalContact,
            "supplierSiteCodeMap":    this.userData.supplierSiteCodeMap
        };
        this.dataService.getLoginIdList(params).then(data =>{
            if (data.data.message) {
                this.warningMessage = data.data.message;
                angular.element('#loginIdQuery').modal('hide');
                angular.element('#warningMess').modal('show');
            } else {
                this.loginIdListGridData = data.data.loginIdList;
                if ((!this.loginIdListGridData || this.loginIdListGridData.length == 0) && this.forceCloseOperationWhenNoData) {
                    angular.element('#loginIdQuery').modal('hide');
                    this.messageDialogBoxService.show(this.vari[0].NO_CONTACT_FOR_REASSIGN, this.enums.MESSAGE_DIALOG_BOX.OK);
                    return;
                }
                if (!this.loginIdListGridData || !(this.loginIdListGridData.length > 0) ) {
                    this.isOKDisabled = true;
                } else {
                    this.isOKDisabled = false;
                }
            }
        });
    }

    getLoginIdListGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.getLoginIdListGridColumns(this.vari[0]);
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
            if ( multiSelect ) {
                e.component.option( 'selection.mode', 'multiple' );
            } else {
                e.component.option( 'selection.mode', 'single' );
            }
            var keys = e.component.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
                this.loginIdRowData = e.component.getSelectedRowsData(0)[0];
            }
        };
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.loginIdRowData = e.data;
                if (gridDoubleClick(e)) {
                    this.timeout(() => {
                        this.clickLoginIdOkFunction();
                    }, 0);
                }
            }
        };
        return gridConfig;
    }

    getLoginIdListGridColumns(lang) {
        let columns = [
            {
                "alignment":    'center',
                "dataField":    'loginId',
                "caption":      lang.LOGIN_ID,
                "cellTemplate": (container, options) => {
                    if (options.data.loginId) {
                        container.append(`${options.data.loginId} `);
                        container.append(this.$compile(`<i class="glyphicon glyphicon-info-sign show-pointer" ng-click="vm.drilldownLoginId(${options.rowIndex})"></i>`)(this.$scope));
                    }
                }
            },
            {
                "alignment": 'center',
                "dataField": 'firstName',
                "caption":   lang.FIRST_NAME
            },
            {
                "alignment": 'center',
                "dataField": 'lastName',
                "caption":   lang.LAST_NAME
            },
            {
                "alignment": 'center',
                "dataField": 'inspStamp',
                "caption":   lang.INSPECTION_STAMP
            },
            {
                "alignment": 'center',
                "dataField": 'phone',
                "caption":   lang.PHONE_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'phoneExtension',
                "caption":   lang.PHONE_EXTENSION
            },
            {
                "alignment": 'center',
                "dataField": 'email',
                "caption":   lang.EMAIL_ADDRESS
            },
            {
                "alignment":    'center',
                "dataField":    'partBuyer',
                "caption":      lang.BUYER,
                "cellTemplate": (container, options) => {
                    if (options.data.partBuyer) {
                        container.append(`${options.data.partBuyer} `);
                        container.append(this.$compile(`<i class="glyphicon glyphicon-info-sign show-pointer" ng-click="vm.drilldownBuyer(${options.rowIndex})"></i>`)(this.$scope));
                    }
                }
            },
            {
                "alignment":    'center',
                "dataField":    'partPlanner',
                "caption":      lang.PLANNER,
                "cellTemplate": (container, options) => {
                    if (options.data.partPlanner) {
                        container.append(`${options.data.partPlanner} `);
                        container.append(this.$compile(`<i class="glyphicon glyphicon-info-sign show-pointer" ng-click="vm.drilldownPlanner(${options.rowIndex})"></i>`)(this.$scope));
                    }
                }
            },
            {
                "alignment": 'center',
                "dataField": 'deptNum',
                "caption":   lang.DEPARTMENT_NUMBER
            },

        ];
        return columns;
    }

    clickLoginIdOkFunction() {
        this.timeout(() => {
            let dataGrid = getGridInstance(this.loginIdListGridContainer);
            let selectedRows = dataGrid.getSelectedRowsData();
            parentScope.loginIdFindFormGridClickOK(selectedRows);
        }, 200);
    }

    loginIdGridClickCancel() {
        this.clearFields();
        if (parentScope.loginIdFindFormGridClickCancel) {
            parentScope.loginIdFindFormGridClickCancel();
        }
    }

    clearFields() {
        this.findForm = {};
        this.loginIdRowData = {};
    }

    drilldownLoginId(index) {
        let datagrid = getGridInstance(this.loginIdListGridContainer);
        let key = datagrid.getKeyByRowIndex(index);
        if (key) {
            datagrid.byKey(key).then(data => {
                this.viewInfoDrilldown(data.loginId, this.vari[0].LOGIN_ID, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
            });
        }
    }

    drilldownBuyer(index) {
        let datagrid = getGridInstance(this.loginIdListGridContainer);
        let key = datagrid.getKeyByRowIndex(index);
        if (key) {
            datagrid.byKey(key).then(data => {
                this.viewInfoDrilldown(data.partBuyer, this.vari[0].BUYER, this.enums.INFO_DRILLDOWN_TYPE.BUYER);
            });
        }
    }

    drilldownPlanner(index) {
        let datagrid = getGridInstance(this.loginIdListGridContainer);
        let key = datagrid.getKeyByRowIndex(index);
        if (key) {
            datagrid.byKey(key).then(data => {
                this.viewInfoDrilldown(data.partPlanner, this.vari[0].PLANNER, this.enums.INFO_DRILLDOWN_TYPE.PLANNER);
            });
        }
    }

    drilldownSupervisor() {
        this.viewInfoDrilldown(this.findForm.supervisor, this.vari[0].SUPERVISOR, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
    }

    viewInfoDrilldown ( value, caption, type ) {
        //caption is the title for said drilldown
        if ( !this.isNullOrEmpty( value ) && type != null ) {
            let userData = this.dataService.getUser().getUserData();
            let params = {
                "drilldownValue": value,
                "businessUnit":   userData.businessUnit,
                "drilldownType":  type
            };
            showInfoDrilldown( this, caption, params );
        }
    }

    generateHtmlElementIdName(id) {
        return '#' + id;
    }

    unhideBackgroundTab(tabElementId) {
        let tabElement = angular.element(this.generateHtmlElementIdName(tabElementId));
        tabElement.css({
            'display': 'block'
        });
    }

    displayBackGroundTab() {
        if (parentScope && parentScope.tabElementId) {
            this.timeout(() => {
                this.unhideBackgroundTab(parentScope.tabElementId);
            }, 10);
        }
    }
}

export function openLoginIdFindForm(pageScope, selectionModeMultiple, params) {
    setTimeout( () => {
        angular.element('#findlogQuery').trigger('click');
    }, 0);

    parentScope = pageScope;

    if ( selectionModeMultiple ) {
        if ( selectionModeMultiple == true ) {
            multiSelect = true;
        } else {
            multiSelect = false;
        }
    } else {
        multiSelect = false;
    }
    thisScope.forceCloseOperationWhenNoData = false;
    if (params) {
        if (params.includeInternalContact) {
            thisScope.forceCloseOperationWhenNoData = true;
        }
        additionalParams = params;
        if (params.supervisor) {
            thisScope.findForm.supervisor = params.supervisor;
            thisScope.supervisorFixed = true;
        } else {
            thisScope.findForm.supervisor = null;
            thisScope.supervisorFixed = false;
        }
    } else {
        additionalParams = {};
    }
}

export default LoginIdFindFormController;