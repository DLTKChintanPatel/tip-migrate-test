// LINT_TAG F46AFE255AE7CB94984E45DECAE8201C453DB0A41AA3531F61375C81F23BBCC
'use strict';
import $log from 'hlog';
import moment from 'moment';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, gridGetRowIndexByKey } from '../../grid/grid.controller';
var parentScope = {};
var skillParams = {};
var skillInit;
var moduleType = "";
//possible module types (RI, IP, GT, AM, SN, TM, NC, CA)
var multipleSelect = false;

class SkillPersonnelFindFormController {
    constructor($stateParams, $state, $q, $scope, $timeout, dataService) {
        this.name = 'skillPersonnelFindForm';
        this.timeout = $timeout;
        this.dataService = dataService;
        this.skillPersonnelListGridContainer = 'skillPersonnelListGridContainer';
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        skillInit = this;
    }

    initialize() {
        $('#skillPersonnelQuery').find('.modal-content').resizable({ "minWidth": 400, "handles": 'e' });
        $('#skillPersonnelQuery').find('.modal-dialog').draggable({ "handle": '.modal-header' });
        $('#skillPersonnelQuery').on('show.bs.modal', function () {
            $(this).find('.modal-body').css({
                'max-height': '100%'
            });
        });
        $('#skillPersonnelQuery').on('shown.bs.modal', function () {
            $(document).off('focusin.modal');
        });
        this.skillPersonnelListGridConfig = this.getSkillPersonnelListGridConfig();
        this.skillPersonnelListGridData = [];
        this.findForm = {};
        this.findForm.routingReleased = true;
        this.findSkillPersonnel();
    }

    isNullOrEmpty(field) {
        if (field == '' || field == null || field == 0) {
            return true;
        }
        return false;
    }

    loadOperatorGrid(rowIndex, operator) {
        var self = this;
        // this.scope.IsVisible = false;
        let datagrid = getGridInstance(this.sfeDashboardGridContainer);
        let key = datagrid.getKeyByRowIndex(rowIndex);
        if (key) {
            datagrid.byKey(key).then(data => {
                setTimeout(() => { // Timeout will push the execution until find form is loaded in DOM
                    let params = {
                        "loginid":      data[operator],
                        "businessUnit": this.userData.businessUnit
                    };
                    //Load operator related grids one by one
                    let promise1 = this.getOperatorRecentActivity(params);
                    let promise2 = this.getOperatorNcActivity(params);
                    let promise3 = this.getOperatorSkills(params);

                    Promise.all([ promise1, promise2, promise3 ]).then(data => {
                        $log.info('Operator Dashboard Grid: ', data);
                    });
                }, 0);
            });
        }
    }

    getSkillPersonnelListGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.getSkillPersonnelListGridColumns(this.vari[0]);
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
            if (multipleSelect) {
                getGridInstance(this.skillPersonnelListGridContainer).option('selection.mode', 'multiple');
            } else {
                getGridInstance(this.skillPersonnelListGridContainer).option('selection.mode', 'single');
            }

            var dataGrid = getGridInstance(this.skillPersonnelListGridContainer);
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
                if (!multipleSelect) {
                    this.skillPersonnelRowData = e.component.getSelectedRowsData(0)[0];
                }
            }
        };
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (!multipleSelect) {
                    this.skillPersonnelRowData = e.data;
                }
                if (gridDoubleClick(e)) {
                    this.timeout(() => {
                        this.skillPersonnelGridClickOK();
                    }, 0);
                }
            }
        };
        return gridConfig;
    }

    getSkillPersonnelListGridColumns(lang) {
        this.columns = [
            {
                "alignment": 'center',
                "dataField": 'loginId',
                "caption":   lang.LOGINID,
            },
            {
                "alignment":    'center',
                "dataField":    'skillLevel',
                "caption":      lang.SKILL_LEVEL,
                "cellTemplate": (container, options) => {
                    container[0].innerText = options.data.skillLevel;
                    if (skillParams.isFromSfeDashboard && skillInit.isSkillExpired(options.data.dateSkillExpires)) {
                        container.addClass('tip-red-background');
                    }
                }
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT,
            },
            {
                "alignment": 'center',
                "dataField": 'rstatus',
                "caption":   lang.RSTATUS,
            },
            {
                "alignment": 'center',
                "dataField": 'dateSkillObtained',
                "caption":   lang.DATE_SKILL_OBTAINED,
            },
            {
                "alignment": 'center',
                "dataField": 'dateSkillExpires',
                "caption":   lang.DATE_SKILL_EXPIRED,
            },
            {
                "alignment": 'center',
                "dataField": 'dateExtended',
                "caption":   lang.DATE_SKILL_EXTENDED,
            }

        ];

        return this.columns;
    }

    isSkillExpired(dateSkillExpires) {
        let currentDate = moment();
        return moment(dateSkillExpires).isBefore(currentDate);
    }

    skillPersonnelGridClickOK() {
        if (!multipleSelect) {
            parentScope.skillPersonnelFindFormGridClickOK(this.skillPersonnelRowData);
        } else {
            let dataGrid = getGridInstance( this.skillPersonnelListGridContainer );
            let selectedRows = dataGrid.getSelectedRowsData();
            parentScope.skillPersonnelFindFormGridMutipleClickOK(selectedRows);
        }

        angular.element("#skillPersonnelQuery").modal("hide");
    }

    skillPersonnelGridClickCancel() {
        this.clearFields();
    }

    clearFields() {
        this.findForm = {};
        this.findForm.routingReleased = true;
        this.skillPersonnelRowData = {};
    }
    findSkillPersonnel() {
        this.skillPersonnelListGridData = [];
        let params = {
            "skillLevel":         skillParams.skillLevel,
            "businessUnit":       skillParams.businessUnit,
            "operationType":      skillParams.operationType,
            "isFromSfeDashboard": skillParams.isFromSfeDashboard
        };
        this.dataService.findSkillPersonnelList(params).then(data =>{
            if (data.data.message) {
                this.warningMessage = data.data.message;
                angular.element('#warningMess').modal('show');
            } else {
                this.skillPersonnelListGridData = data.data.skillPersonnelList;
                angular.element('#skillPersonnelQuery').modal('show');
            }
        });
    }
}

export function openSkillPersonnelFindForm(pageScope, params) {
    self = this;
    parentScope = pageScope;
    skillParams = {};
    if (params) {
        skillParams.skillLevel =    params.skillsRequired;
        skillParams.businessUnit =  params.businessUnit;
        skillParams.operationType = params.operationType;
        skillParams.isFromSfeDashboard = params.isFromSfeDashboard;
    }
    skillInit.initialize();
}

export default SkillPersonnelFindFormController;