// LINT_TAG E296A2AC796C8152DEBED23038BCBBF54DBAE77C1D92BE4CB2EF0E3C9AD6DD32
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, gridGetRowIndexByKey } from '../../grid/grid.controller';

var parentScope = {};
var lookupParams = {};
var multiSelect = false;

class ProjectFindFormController {
    constructor($stateParams, $state, $q, $scope, $timeout, dataService) {
        this.name = 'projectFindForm';
        this.dataService = dataService;
        this.timeout = $timeout;
        this.scope = $scope;
        this.projectListGridContainer = 'projectListGridContainer';
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.initialize();
    }

    initialize() {
        $('#projectQuery').find('.modal-content').resizable({ "minWidth": 400, "handles": 'e' });
        $('#projectQuery').find('.modal-dialog').draggable({ "handle": '.modal-header' });
        $('#projectQuery').on('show.bs.modal', function () {
            $(this).find('.modal-body').css({
                'max-height': '100%'
            });
        });
        $('#projectQuery').on('shown.bs.modal', function () {
            $(document).off('focusin.modal');
        });
        this.projectListGridConfig = this.getProjectListGridConfig();
        this.projectListGridData = [];
        this.findForm = {};
        this.isOKDisabled = false;
    }

    isNullOrEmpty(field) {
        if (field == '' || field == null || field == 0) {
            return true;
        }
        return false;
    }

    findProjectCodes() {
        angular.element('#fprojResult').trigger('click');
        this.projectListGridData = [];
        let params = {
            "project":             this.findForm.project,
            "description":         this.findForm.description,
            "businessUnit":        this.userData.businessUnit,
            "appliesToFracas":     this.findForm.fracas == true ? 'T' : (this.findForm.fracas == false ? 'F' : this.findForm.fracas),
            "contract":            this.findForm.contract,
            "priorityRating":      this.findForm.priorityRating,
            "contractType":        this.findForm.contractType,
            "useProgramToProject": (lookupParams.useProgramToProject && lookupParams.useProgramToProject == "T") ? "T" : "F",
            "programCode":         (lookupParams.programCode) ? lookupParams.programCode : "",
        };
        this.dataService.getProjectList(params).then(data =>{
            if (data.data.message) {
                parentScope.warningMessage = data.data.message;
                angular.element('#projectQuery').modal('hide');
                angular.element('#warningMess').modal('show');
            } else {
                this.projectListGridData = data.data.projectList;
                this.isOKDisabled = (!this.projectListGridData || (this.projectListGridData.length == 0));
            }
        });
    }

    getProjectListGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.getProjectListGridColumns(this.vari[0]);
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
                this.projectRowData = e.component.getSelectedRowsData(0)[0];
            }
        };
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.projectRowData = e.data;
                if (gridDoubleClick(e)) {
                    this.timeout(() => {
                        this.clickProjectOkFunction();
                    }, 0);
                }
            }
        };
        return gridConfig;
    }

    getProjectListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'project',
                "caption":   lang.PROJECT
            },
            {
                "alignment": 'center',
                "dataField": 'projectDesc',
                "caption":   lang.PROJECT_DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'contract',
                "caption":   lang.CONTRACT
            },
            {
                "alignment": 'center',
                "dataField": 'contractType',
                "caption":   lang.CONTRACT_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'priorityRating',
                "caption":   lang.PRIORITY_RATING
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            },
            {
                "alignment": 'center',
                "dataField": 'appliesToFracas',
                "caption":   lang.APPLIES_TO_FRACAS
            },
        ];
        return columns;
    }

    clickProjectOkFunction() {
        let dataGrid = getGridInstance(this.projectListGridContainer);
        let selectedRows = dataGrid.getSelectedRowsData();
        parentScope.projectFindFormGridClickOK(selectedRows);
    }

    projectGridClickCancel() {
        this.clearFields();
        if (parentScope.projectFindFormClickCancel) {
            parentScope.projectFindFormClickCancel();
        }
    }

    clearFields() {
        this.findForm = {};
        this.projectRowData = {};
    }
}

export function openProjectFindForm(pageScope, params, selectionModeMultiple, skipOpenTab) {
    angular.element('#fprojQuery').trigger('click');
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

    // if (!skipOpenTab) {
    //     openTab(event, 'findProjectQuery');
    // }
    if (params) {
        lookupParams = params;
    } else {
        lookupParams = {};
    }
}

export default ProjectFindFormController;
