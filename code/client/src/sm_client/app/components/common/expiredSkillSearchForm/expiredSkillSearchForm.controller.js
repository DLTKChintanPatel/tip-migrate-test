// LINT_TAG D199860DB95D34144FDEE0F6E286A94F875DF3093452AC782B035605D7B92702
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, gridGetRowIndexByKey } from '../../grid/grid.controller';
var parentScope = {};
var multiSelect = false;
var currentScope = {};

class ExpiredSkillSearchFormController {
    constructor($stateParams, $state, $q, $scope, $timeout, dataService) {
        this.name = 'expiredSkillSearchForm';
        this.dataService = dataService;
        this.scope = $scope;
        this.timeout = $timeout;
        this.expiredSkillSearchListGridContainer = 'expiredSkillSearchListGridContainer';
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.modalHeading = this.vari[0].FIND_PERSONNEL_WITH_EXPIRED_SKILL;
        currentScope = this;
        $('#expiredSkillSearchQuery').find('.modal-content').resizable({ "minWidth": 400, "handles": 'e' });
        $('#expiredSkillSearchQuery').find('.modal-dialog').draggable({ "handle": '.modal-header' });
        $('#expiredSkillSearchQuery').on('show.bs.modal', function () {
            $(this).find('.modal-body').css({
                'max-height': '100%'
            });
        });
        $('#expiredSkillSearchQuery').on('shown.bs.modal', function () {
            $(document).off('focusin.modal');
        });
    }

    initialize(skillLevel, description, businessUnit) {
        this.expiredSkillSearchListGridConfig = this.getExpiredSkillSearchListGridConfig();
        this.expiredSkillSearchListGridData = [];
        this.findForm = {
            "skillLevel":    skillLevel,
            "lookAheadDays": 0,
            "businessUnit":  businessUnit,
            "description":   description
        };
        this.isOKDisabled = false;
    }

    findExpiredSkillSearchData() {
        angular.element('#findPersonnelResult').trigger('click');
        this.expiredSkillSearchListGridData = [];
        let params = {
            "skillLevel":    this.findForm.skillLevel,
            "businessUnit":  this.findForm.businessUnit,
            "lookAheadDays": this.findForm.lookAheadDays
        };
        this.updateHeader(this.findForm.lookAheadDays);
        this.dataService.getPersonnelIdWithExpiredSkill(params).then(data =>{
            if (data.data.message) {
                this.warningMessage = this.vari[0][data.data.message] || data.data.message;
                // angular.element('#expiredSkillSearchQuery').modal('hide');
                angular.element('#expiredSkillSearchWarningModal').modal('show');
            } else {
                this.expiredSkillSearchListGridData = data.data.expiredPersonnelIdList;
                if (this.expiredSkillSearchListGridData) {
                    this.expiredSkillSearchListGridData.forEach(item => {
                        item.dateSkillObtained = item.dateSkillObtained ? new Date(item.dateSkillObtained) : null;
                        item.dateSkillExpires = item.dateSkillExpires ? new Date(item.dateSkillExpires) : null;
                        item.dateExtended = item.dateExtended ? new Date(item.dateExtended) : null;
                    });
                    var dataGrid = getGridInstance(this.expiredSkillSearchListGridContainer);
                    dataGrid.deselectAll();
                    dataGrid.selectRowsByIndexes(0);
                }
                if (!this.expiredSkillSearchListGridData || !(this.expiredSkillSearchListGridData.length > 0) ) {
                    this.isOKDisabled = true;
                }
            }
        });
    }

    getExpiredSkillSearchListGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.getExpiredSkillSearchListGridColumns(this.vari[0]);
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
                getGridInstance( this.expiredSkillSearchListGridContainer ).option( 'selection.mode', 'multiple' );
            } else {
                getGridInstance( this.expiredSkillSearchListGridContainer ).option( 'selection.mode', 'single' );
            }
            var dataGrid = getGridInstance(this.expiredSkillSearchListGridContainer);
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
            }
        };
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter' && gridDoubleClick(e)) {
                this.timeout(() => {
                    this.clickExpiredSkillSearchOkFunction();
                }, 0);
            }
        };
        return gridConfig;
    }

    getExpiredSkillSearchListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'personnelId',
                "caption":   lang.PERSONNEL_ID
            },
            {
                "alignment": 'center',
                "dataField": 'loginId',
                "caption":   lang.LOGIN_ID
            },
            {
                "alignment": 'center',
                "dataField": 'firstname',
                "caption":   lang.FIRST_NAME
            },
            {
                "alignment": 'center',
                "dataField": 'lastname',
                "caption":   lang.LAST_NAME
            },
            {
                "alignment": 'center',
                "dataField": 'deptNum',
                "caption":   lang.DEPARTMENT_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'supervisor',
                "caption":   lang.SUPERVISOR
            },
            {
                "alignment": 'center',
                "dataField": 'jobCode',
                "caption":   lang.JOB_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'dateSkillObtained',
                "dataType":  'date',
                "caption":   lang.DATE_SKILL_OBTAINED,
            },
            {
                "alignment": 'center',
                "dataField": 'dateSkillExpires',
                "dataType":  'date',
                "caption":   lang.DATE_SKILL_EXPIRES
            },
            {
                "alignment": 'center',
                "dataField": 'dateExtended',
                "dataType":  'date',
                "caption":   lang.DATE_SKILL_EXTENDED

            },
            {
                "alignment": 'center',
                "dataField": 'reasonModified',
                "caption":   lang.REASON_MODIFIED
            }

        ];
        return columns;
    }

    clickExpiredSkillSearchOkFunction() {
        let dataGrid = getGridInstance(this.expiredSkillSearchListGridContainer);
        let selectedRows = dataGrid.getSelectedRowsData();
        parentScope.expiredSkillSearchFormGridClickOK(selectedRows);
    }

    expiredSkillSearchGridClickCancel() {
        this.clearFields();
        if (parentScope.expiredSkillSearchFormClickCancel) {
            parentScope.expiredSkillSearchFormClickCancel();
        }
    }

    clearFields() {
        this.findForm = {};
    }

    updateHeader(numDays) {
        this.modalHeading = this.vari[0].FIND_PERSONNEL_WITH_EXPIRED_SKILL.replace("%1%", this.findForm.skillLevel).replace("%2%", numDays || 0);
    }
}

export function openExpiredSkillSearchForm(pageScope, skillLevel, description, businessUnit, selectionModeMultiple) {
    angular.element('#findPersonnelQuery').trigger('click');
    parentScope = pageScope;
    currentScope.initialize(skillLevel, description, businessUnit);
    currentScope.updateHeader(0);
    if ( selectionModeMultiple ) {
        if ( selectionModeMultiple == true ) {
            multiSelect = true;
        } else {
            multiSelect = false;
        }
    } else {
        multiSelect = false;
    }
    currentScope.findExpiredSkillSearchData();
}

export default ExpiredSkillSearchFormController;