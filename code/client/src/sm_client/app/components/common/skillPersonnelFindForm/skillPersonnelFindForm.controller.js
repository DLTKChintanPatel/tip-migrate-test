// LINT_TAG 1356C78BE87288F0A3FE91B5D90F7F705042AC4ED4FBB622FFD8DD107086DC43
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, gridGetRowIndexByKey } from '../../grid/grid.controller';
var parentScope = {};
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
        this.initialize();
    }

    initialize() {
        $('#skillPersonnelQuery').find('.modal-content').resizable({ "minWidth": 400, "handles": 'e' });
        $('#skillPersonnelQuery').find('.modal-dialog').draggable({ "handle": '.modal-header' });
        $('#skillPersonnelQuery').on('show.bs.modal', function () {
            $(this).find('.modal-body').css({
                'max-height': '100%'
            });
        });
        this.skillPersonnelListGridConfig = this.getSkillPersonnelListGridConfig();
        this.skillPersonnelListGridData = [];
        this.findForm = {};
        this.findForm.routingReleased = true;
        //this.findSkillPersonnel();
    }

    isNullOrEmpty(field) {
        if (field == '' || field == null || field == 0) {
            return true;
        }
        return false;
    }

    loadOperatorGrid(rowIndex,operator) {
        var self = this;
       // this.scope.IsVisible = false;
        let datagrid = getGridInstance(this.sfeDashboardGridContainer);
        let key = datagrid.getKeyByRowIndex(rowIndex);
        if (key) {
            datagrid.byKey(key).then(data => {
                setTimeout(() => { // Timeout will push the execution until find form is loaded in DOM
                    let params = {
                        "loginid": data[operator],
                        "businessUnit": this.userData.businessUnit
                    };
                    //Load operator related grids one by one
                    let promise1 = this.getOperatorRecentActivity(params);
                    let promise2 = this.getOperatorNcActivity(params);
                    let promise3 = this.getOperatorSkills(params);

                    Promise.all([promise1, promise2, promise3]).then(data => {
                        $log.info('Operator Dashboard Grid: ', data);
                    });
                }, 0);
            });
        }
    }

    // findSkillPersonnel(rowIndex, skillsRequired) {
    //     var self = this;
    //     //angular.element('#skillPersonnelListTab').trigger('click');
    //     // let datagrid = getGridInstance(this.sfeDashboardGridContainer);
    //     // let key = datagrid.getKeyByRowIndex(rowIndex);
    //      this.skillPersonnelListGridData = [];
    //      this.skillsRequired = skillsRequired;

    //     // if (key) {
    //     //     datagrid.byKey(key).then(data => {
    //     //         setTimeout(() => { // Timeout will push the execution until find form is loaded in DOM
    //                 let params = {
    //                     "skillLevel": this.skillsRequired,
    //                     "businessUnit": this.userData.businessUnit
    //                 };
    //                 this.dataService.findSkillPersonnelList(params).then(data =>{
    //                     if (data.data.message) {
    //                         this.warningMessage = data.data.message;
    //                         angular.element('#warningMess').modal('show');
    //                     } else {
    //                         this.skillPersonnelListGridData = data.data.skillPersonnelList;
    //                     }
    //                 });
    //     //         }, 0);
    //     //     });
    //     // }
    // }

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
                "alignment": 'center',
                "dataField": 'skillLevel',
                "caption":   lang.SKILL_LEVEL,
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
            }

        ];

        return this.columns;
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
}

 export function findSkillPersonnel(pageScope) {
    //  this.skillPersonnelListGridData = [{id:1}, {id:2}];
    pageScope.skillPersonnelListGridData = [];
     this.skillsRequired = pageScope.skillsRequired;
     this.businessUnit = pageScope.businessUnit;

                let params = {
                    "skillLevel": this.skillsRequired,
                    "businessUnit": this.businessUnit
                };
                pageScope.dataService.findSkillPersonnelList(params).then(data =>{
                    if (data.data.message) {
                        pageScope.warningMessage = data.data.message;
                        angular.element('#warningMess').modal('show');
                    } else {
                        pageScope.skillPersonnelListGridData = data.data.skillPersonnelList;                    }
                });
}

export function openSkillPersonnelFindForm(pageScope, type, selectionModeMultiple) {
    self = this;
    angular.element('#skillPersonnelQueryTab').trigger('click');
    parentScope = pageScope;
    this.rowIndex = type;
    this.skillsRequired = selectionModeMultiple;
    moduleType = type;
    if ( selectionModeMultiple ) {
        if ( selectionModeMultiple == true ) {
            multipleSelect = true;
        } else {
            multipleSelect = false;
        }
    } else {
        multipleSelect = false;
    }
}

export default SkillPersonnelFindFormController;