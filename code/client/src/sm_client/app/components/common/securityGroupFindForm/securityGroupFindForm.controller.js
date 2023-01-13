// LINT_TAG 3965C7FA88C4461517497E9D7FC54C0A014F7C7DC8C68ED28AB1C7CCE8BBD2FA
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, gridGetRowIndexByKey } from '../../grid/grid.controller';
var parentScope = {};

class SecurityGroupFindFormController {
    constructor($stateParams, $state, $q, $scope, $timeout, dataService) {
        this.name = 'securityGroupFindForm';
        this.timeout = $timeout;
        this.dataService = dataService;
        this.securityGroupFindFormGridContainer = 'securityGroupFindFormGridContainer';
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.initialize();
    }

    initialize() {
        $('#securityGroupQuery').find('.modal-content').resizable({ "minWidth": 400, "handles": 'e' });
        $('#securityGroupQuery').find('.modal-dialog').draggable({ "handle": '.modal-header' });
        $('#securityGroupQuery').on('show.bs.modal', function () {
            $(this).find('.modal-body').css({
                'max-height': '100%'
            });
        });
        $('#securityGroupQuery').on('shown.bs.modal', function () {
            $(document).off('focusin.modal');
        });
        this.securityGroupFindFormGridConfig = this.getSecurityGroupFindFormGridConfig();
        this.securityGroupFindFormGridData = [];
        this.findForm = {};
    }

    findSecurityGroupList() {
        angular.element('#securityResult').trigger('click');
        this.securityGroupFindFormGridData = [];
        let params = {
            "businessUnit":    this.userData.businessUnit,
            "securityGroup":   this.findForm.securityGroup,
            "securityDesc":    this.findForm.securityDesc,
            "viewonlyLicense": this.findForm.licForViewOnlyAccess

        };

        this.dataService.findSecurityGroupList(params).then(data =>{
            if (data.data.message) {
                parentScope.warningMessage = data.data.message;
                angular.element('#warningMessage').modal('show');
            } else {
                this.securityGroupFindFormGridData = data.data.securityGroupList;
            }
        });
    }

    getSecurityGroupFindFormGridConfig() {
        //Load default config from Grid Component
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig['columns'] = this.getSecurityGroupGridColumns(this.vari[0]);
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
            var dataGrid = getGridInstance(this.securityGroupFindFormGridContainer);
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
            }
        };
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter' && gridDoubleClick(e)) {
                this.timeout(() => {
                    this.securityGroupGridClickOK();
                }, 0);
            }
        };
        return gridConfig;
    }

    getSecurityGroupGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'securityGroup',
                "caption":   lang.SECURITY_GROUP,
            },
            {
                "alignment": 'center',
                "dataField": 'securityDesc',
                "caption":   lang.DESCRIPTION,
            },
            {
                "alignment": 'center',
                "dataField": 'licForViewOnlyAccess',
                "caption":   lang.LICENSED_FOR_VIEW_ONLY_ACCESS,
            },
        ];

        return columns;
    }

    securityGroupGridClickOK() {
        let dataGrid = getGridInstance(this.securityGroupFindFormGridContainer);
        let selectedRows = dataGrid.getSelectedRowsData();
        parentScope.securityGroupFindFormGridClickOK(selectedRows);
    }

    securityGroupGridClickCancel() {
        this.clearFields();
    }

    clearFields() {
        this.findForm = {};
    }
}

export function openSecurityGroupFindForm(pageScope) {
    angular.element('#securityQuery').trigger('click');
    parentScope = pageScope;
}

export default SecurityGroupFindFormController;