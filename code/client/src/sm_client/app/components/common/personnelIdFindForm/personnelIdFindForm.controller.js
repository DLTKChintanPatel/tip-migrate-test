// LINT_TAG C91CC19196C8F1288FAB8534CBCDFEE5C86ED437C7C403C105288D871094401F
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, gridGetRowIndexByKey } from '../../grid/grid.controller';
import lodash from 'lodash';
var parentScope = {};
var multipleSelect = false;
var currentScope = {};

class PersonnelIdFindFormController {
    constructor($stateParams, $state, $q, $scope, $timeout, dataService) {
        this.name = 'personnelIdFindForm';
        this.$state = $state;
        this.timeout = $timeout;
        this.dataService = dataService;
        this.personnelIdListGridContainer = 'personnelIdListGridContainer';
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.initialize();
        currentScope = this;
    }

    initialize() {
        $('#personnelIdQuery').find('.modal-content').resizable({ "minWidth": 400, "handles": 'e' });
        $('#personnelIdQuery').find('.modal-dialog').draggable({ "handle": '.modal-header' });
        $('#personnelIdQuery').on('show.bs.modal', function () {
            $(this).find('.modal-body').css({
                'max-height': '100%'
            });
        });
        $('#personnelIdQuery').on('shown.bs.modal', function () {
            $(document).off('focusin.modal');
        });
        this.personnelIdListGridConfig = this.getPersonnelIdListGridConfig();
        this.personnelIdListGridData = [];
        this.findForm = {};
        this.ignoreFld = "";
        if (!this.$state && this.$state.current.name.includes("app.accesscontrol.loginid")) {
            this.ignoreFld = "LOGINID";
        }
        this.supplierMRUValues = this.dataService.getMRUList("supplierMRU");
    }

    isNullOrEmpty(field) {
        if (field == '' || field == null || field == 0) {
            return true;
        }
        return false;
    }

    findPersonnelId() {
        angular.element('#personnelIdListTab').trigger('click');
        if (this.findForm.supplier) {
            this.dataService.addMRUEntry('supplierMRU', this.findForm.supplier);
        }

        this.personnelIdListGridData = [];
        let params = {
            "personnelId":    this.findForm.personnelId,
            "loginId":        this.findForm.loginId,
            "firstName":      this.findForm.firstName,
            "lastName":       this.findForm.lastName,
            "deptNum":        this.findForm.deptNumber,
            "supervisor":     this.findForm.supervisor,
            "jobCode":        this.findForm.jobCode,
            "instructor":     currentScope && currentScope.isInstructor === true ? "T" : undefined,
            "instructorType": this.findForm.instructorType,
            "supplier":       this.findForm.supplier,
            "pIdExist":       this.findForm.pIdExist == true ? "T" : this.findForm.pIdExist == false ? "F" : undefined,
            "businessUnit":   this.userData.businessUnit,
            "ignoreFld":      this.ignoreFld
        };

        this.dataService.findPersonnelIdList(params).then(data =>{
            if (data.data.message) {
                this.warningMessage = data.data.message;
                angular.element('#warningMess').modal('show');
            } else {
                this.personnelIdListGridData = data.data.personnelIdList ? data.data.personnelIdList.filter(element => element.personnelId) : [];
                this.personnelIdListGridData.forEach(element => {
                    element.deptNum = lodash.toUpper(element.deptNum);
                });
                if (currentScope.isInstructor) {
                    this.personnelIdListGridData = this.personnelIdListGridData.filter(row => row.instructor == 'T');
                }
            }
        });
    }

    getPersonnelIdListGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.getPersonnelIdListGridColumns(this.vari[0]);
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
                getGridInstance(this.personnelIdListGridContainer).option('selection.mode', 'multiple');
            } else {
                getGridInstance(this.personnelIdListGridContainer).option('selection.mode', 'single');
            }

            var dataGrid = getGridInstance(this.personnelIdListGridContainer);
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
                if (!multipleSelect) {
                    this.personnelIdRowData = e.component.getSelectedRowsData(0)[0];
                }
            }
        };
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (!multipleSelect) {
                    this.personnelIdRowData = e.data;
                }
                if (gridDoubleClick(e)) {
                    this.timeout(() => {
                        this.personnelIdGridClickOK();
                    }, 0);
                }
            }
        };
        return gridConfig;
    }

    getPersonnelIdListGridColumns(lang) {
        this.columns = [
            {
                "alignment": 'center',
                "dataField": 'personnelId',
                "caption":   lang.PERSONNEL_ID,
            },
            {
                "alignment": 'center',
                "dataField": 'loginId',
                "caption":   lang.LOGIN_ID,
            },
            {
                "alignment": 'center',
                "dataField": 'firstname',
                "caption":   lang.FIRST_NAME,
            },
            {
                "alignment": 'center',
                "dataField": 'lastname',
                "caption":   lang.LAST_NAME,
            },
            {
                "alignment": 'center',
                "dataField": 'firstInitial',
                "caption":   lang.MIDDLE_INITIAL,
            },
            {
                "alignment": 'center',
                "dataField": 'deptNum',
                "caption":   lang.DEPT_NUM,
            },
            {
                "alignment": 'center',
                "dataField": 'supervisor',
                "caption":   lang.SUPERVISOR,
            },
            {
                "alignment": 'center',
                "dataField": 'pisn',
                "caption":   lang.PERSONNEL_NUMBER,
            },
            {
                "alignment": 'center',
                "dataField": 'instructor',
                "caption":   lang.INSTRUCTOR,
            },
            {
                "alignment": 'center',
                "dataField": 'instructorType',
                "caption":   lang.INSTRUCTOR_TYPE,
            },
            {
                "alignment": 'center',
                "dataField": 'supplier',
                "caption":   lang.SUPPLIER,
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT,
            }

        ];

        return this.columns;
    }

    personnelIdGridClickOK() {
        if (!multipleSelect) {
            parentScope.personnelIdFindFormGridClickOK(this.personnelIdRowData);
        } else {
            let dataGrid = getGridInstance( this.personnelIdListGridContainer );
            let selectedRows = dataGrid.getSelectedRowsData();
            parentScope.personnelIdFindFormGridMutipleClickOK(selectedRows);
        }

        angular.element("#personnelIdQuery").modal("hide");
    }

    personnelIdGridClickCancel() {
        this.clearFields();
    }

    clearFields() {
        this.findForm = {};
        this.findForm.routingReleased = true;
        this.personnelIdRowData = {};
    }
}

export function openPersonnelIdFindForm(pageScope, selectionModeMultiple, isInstructor) {
    angular.element('#personnelIdQueryTab').trigger('click');
    parentScope = pageScope;
    if ( selectionModeMultiple ) {
        if ( selectionModeMultiple == true ) {
            multipleSelect = true;
        } else {
            multipleSelect = false;
        }
    } else {
        multipleSelect = false;
    }
    currentScope.isInstructor = isInstructor ? true : false;
    if (parentScope.domain && parentScope.domain.tmPwadmin.personnelAccess == 1) {
        currentScope.findForm.deptNumber = currentScope.userData.deptResp;
        document.getElementById('detpNum').setAttribute('readonly', true);
    }
}

export default PersonnelIdFindFormController;