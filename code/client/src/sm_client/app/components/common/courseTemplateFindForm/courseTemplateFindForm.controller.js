// LINT_TAG 17F7D1F812BDA6AA73FFB3C9B4217A9AB2207462EF3EBBFB39E89B8B8260CC8
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, gridGetRowIndexByKey } from '../../grid/grid.controller';
var parentScope = {};
//possible module types (RI, IP, GT, AM, SN, TM, NC, CA)
var multipleSelect = false;

class CourseTemplateFindFormController {
    constructor($stateParams, $state, $q, $scope, $timeout, dataService) {
        this.name = 'courseTemplateFindForm';
        this.timeout = $timeout;
        this.dataService = dataService;
        this.courseTemplateListGridContainer = 'courseTemplateListGridContainer';
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.initialize();
    }

    initialize() {
        $('#courseTemplateQuery').find('.modal-content').resizable({ "minWidth": 400, "handles": 'e' });
        $('#courseTemplateQuery').find('.modal-dialog').draggable({ "handle": '.modal-header' });
        $('#courseTemplateQuery').on('show.bs.modal', function () {
            $(this).find('.modal-body').css({
                'max-height': '100%'
            });
        });
        $('#courseTemplateQuery').on('shown.bs.modal', function () {
            $(document).off('focusin.modal');
        });
        this.courseTemplateListGridConfig = this.getCourseTemplateListGridConfig();
        this.courseTemplateListGridData = [];
        this.findForm = {};
        this.findForm.routingReleased = true;
    }

    isNullOrEmpty(field) {
        if (field == '' || field == null || field == 0) {
            return true;
        }
        return false;
    }

    findCourseTemplate() {
        angular.element('#courseTemplateListTab').trigger('click');

        this.courseTemplateListGridData = [];
        let params = {
            "courseId":     this.findForm.courseId,
            "courseDesc":   this.findForm.courseDesc,
            "businessUnit": this.userData.businessUnit
        };

        this.dataService.getTmCourseTemplateList(params).then(data =>{
            if (data.data.message) {
                this.warningMessage = data.data.message;
                angular.element('#warningMess').modal('show');
            } else {
                this.courseTemplateListGridData = data.data.tmCourseTemplateList;
            }
        });
    }

    getCourseTemplateListGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.getCourseTemplateListGridColumns(this.vari[0]);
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
                getGridInstance(this.courseTemplateListGridContainer).option('selection.mode', 'multiple');
            } else {
                getGridInstance(this.courseTemplateListGridContainer).option('selection.mode', 'single');
            }

            var dataGrid = getGridInstance(this.courseTemplateListGridContainer);
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
                if (!multipleSelect) {
                    this.courseTemplateRowData = e.component.getSelectedRowsData(0)[0];
                }
            }
        };
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (!multipleSelect) {
                    this.courseTemplateRowData = e.data;
                }
                if (gridDoubleClick(e)) {
                    this.timeout(() => {
                        this.courseTemplateGridClickOK();
                    }, 0);
                }
            }
        };
        return gridConfig;
    }

    getCourseTemplateListGridColumns(lang) {
        this.columns = [
            {
                "alignment": 'center',
                "dataField": 'courseId',
                "caption":   lang.SKILL_LEVEL,
            },
            {
                "alignment": 'center',
                "dataField": 'courseDesc',
                "caption":   lang.DESCRIPTION,
            },
            // {
            //     alignment: 'center',
            //     dataField: 'appliesToAm',
            //     caption: lang.APPLIES_TO_AM,
            // },
            // {
            //     alignment: 'center',
            //     dataField: 'appliesToCa',
            //     caption: lang.APPLIES_TO_CA,
            // },
            // {
            //     alignment: 'center',
            //     dataField: 'appliesToGt',
            //     caption: lang.APPLIES_TO_GT,
            // },
            // {
            //     alignment: 'center',
            //     dataField: 'appliesToIp',
            //     caption: lang.APPLIES_TO_IP,
            // },
            // {
            //     alignment: 'center',
            //     dataField: 'appliesToNc',
            //     caption: lang.APPLIES_TO_NC,
            // },
            // {
            //     alignment: 'center',
            //     dataField: 'appliesToRi',
            //     caption: lang.APPLIES_TO_RI,
            // },
            // {
            //     alignment: 'center',
            //     dataField: 'appliesToSn',
            //     caption: lang.APPLIES_TO_SN,
            // },
            // {
            //     alignment: 'center',
            //     dataField: 'trainingTypeCode',
            //     caption: lang.TRAINING_TYPE_CODE,
            // },
            // {
            //     alignment: 'center',
            //     dataField: 'trainingType',
            //     caption: lang.TRAINING_TYPE,
            // },
            // {
            //     alignment: 'center',
            //     dataField: 'skillClass',
            //     caption: lang.SKILL_CLASSIFICATION,
            // },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT,
            },

        ];

        return this.columns;
    }

    courseTemplateGridClickOK() {
        if (!multipleSelect) {
            parentScope.courseTemplateFindFormGridClickOK(this.courseTemplateRowData);
        } else {
            let dataGrid = getGridInstance( this.courseTemplateListGridContainer );
            let selectedRows = dataGrid.getSelectedRowsData();
            parentScope.courseTemplateFindFormGridMutipleClickOK(selectedRows);
        }

        angular.element("#courseTemplateQuery").modal("hide");
    }

    courseTemplateGridClickCancel() {
        this.clearFields();
    }

    clearFields() {
        this.findForm = {};
        this.findForm.routingReleased = true;
        this.courseTemplateRowData = {};
    }
}

export function openCourseTemplateFindForm(pageScope,  selectionModeMultiple) {
    angular.element('#courseTemplateQueryTab').trigger('click');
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
}

export default CourseTemplateFindFormController;