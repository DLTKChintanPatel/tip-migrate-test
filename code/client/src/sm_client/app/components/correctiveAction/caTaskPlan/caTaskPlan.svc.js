// LINT_TAG 7CF7492445981083155C39DF94910ACADE5F6E877CA7A922E7BFC8A39E4C0F26
'use strict';
class caTaskPlanService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    caTaskPlanGridData ( request ) {
        return this.dataService.getCaTaskPlans( request ).then( result => result.data );
    }

    getMemoText ( request ) {
        return this.dataService.getMemo( request ).then( result => result.data );
    }

    saveTaskPlans ( request, hideLoadPanel ) {
        return this.dataService.saveTaskPlans( request, hideLoadPanel ).then( result => result.data );
    }

    getTaskPlanTemplate ( request ) {
        return this.dataService.getCaTaskPlanTemplate( request ).then( result => result.data );
    }

    validateAssignToData ( request ) {
        return this.dataService.validateAssignToData( request ).then( result => result.data );
    }

    getTaskPlanGridColumns ( lang, self, $scope, $compile ) {
        let columns = [
            {
                "alignment":    'center',
                "dataField":    'correctCode',
                "caption":      lang.CORRECTIVE_ACTION_CODE,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'correctLongDesc',
                "caption":      lang.CORRECTIVE_ACTION_CODE_DESCRIPTION,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'caLetter',
                "caption":      lang.CA_LETTER,
                "cssClass":     ( self.caData.caTypes.consolidateTaskPlan === 'T' && self.caRecord.caStatus === 'WCA' ) ? '' : 'readonly',
                "allowEditing": ( self.caData.caTypes.consolidateTaskPlan === 'T' && self.caRecord.caStatus === 'WCA' ) ? true : false
            },
            {
                "alignment":    'center',
                "dataField":    'taskSequence',
                "caption":      lang.TASK_SEQUENCE,
                "allowEditing": self.caPwadmin.allowTaskPlanSequence === 'T' ? true : false,
                "sortOrder":    'asc'
            },
            {
                "alignment": 'center',
                "dataField": 'correctOrPrevent',
                "caption":   lang.CORRECT_OR_PREVENT
            },
            {
                "alignment":    'center',
                "dataField":    'assignTo',
                "caption":      lang.ASSIGNED_TO,
                "cellTemplate": (container, options) => {
                    if (options.data.assignTo) {
                        container.append(`${options.data.assignTo} `);
                        container.append($compile(`<i class="glyphicon glyphicon-info-sign show-pointer" ng-click="vm.drilldownAssignedTo(${options.rowIndex})"></i>`)($scope));
                    }
                    if (!self.screenReadOnly && self.gridCanEdit) {
                        container.append($compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openPersonApprovalGroupModal(${options.rowIndex})"></i>`)($scope));
                    }
                },
                "editCellTemplate": (cellElement, options) => {
                    $('<div>')
                        .appendTo(cellElement)
                        .dxTextBox({
                            "value":          options.data.loginid,
                            "onValueChanged": (e) => {
                                options.setValue(e.value);
                            }
                        });
                    if (!self.screenReadOnly && self.gridCanEdit) {
                        let template = "";
                        template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback" 
                            style="pointer-events: auto;cursor: pointer;margin-top: 5px; width: 20.57px; height: 25.74px; padding-right: 6px" ng-click="vm.drilldownLoginId(${options.rowIndex})">`;
                        template += `</i>`;
                        cellElement.append($compile(template)($scope));
                    }
                }
            },
            {
                "alignment":    'center',
                "dataField":    'daysRequired',
                "caption":      lang.DAYS_REQUIRED,
                "cssClass":     self.caData.caTypes.calcWflDueWithDefFlwDays === 'F' ? '' : 'readonly',
                "allowEditing": self.caData.caTypes.calcWflDueWithDefFlwDays === 'F' ? true : false
            },
            {
                "alignment": 'center',
                "dataField": 'dateActionDue',
                "caption":   lang.DATE_ACTION_DUE,
                "dataType":  "date"
            },
            {
                "alignment": 'center',
                "dataField": 'dateExtended',
                "caption":   lang.DATE_EXTENDED,
                "dataType":  "date"
            },
            {
                "alignment":    'center',
                "dataField":    'dateVerified',
                "dataType":     "date",
                "caption":      lang.DATE_COMPLETED,
                "cssClass":     ( self.caPwadmin.alwEditTaskPlanFlw === 'T' && self.caData.caTypes.editTaskPlanDateComplete === 'T' && self.caRecord.caStatus === 'WFL' ) ? '' : 'readonly',
                "allowEditing": ( self.caPwadmin.alwEditTaskPlanFlw === 'T' && self.caData.caTypes.editTaskPlanDateComplete === 'T' && self.caRecord.caStatus === 'WFL' ) ? true : false
            },
            {
                "alignment":    'center',
                "dataField":    'verifiedBy',
                "caption":      lang.COMPLETED_BY,
                "cssClass":     ( self.caPwadmin.alwEditTaskPlanFlw === 'T' && self.caData.caTypes.editTaskPlanDateComplete === 'T' && self.caRecord.caStatus === 'WFL' ) ? '' : 'readonly',
                "allowEditing": ( self.caPwadmin.alwEditTaskPlanFlw === 'T' && self.caData.caTypes.editTaskPlanDateComplete === 'T' && self.caRecord.caStatus === 'WFL' ) ? true : false,
                "cellTemplate": (container, options) => {
                    if (options.data.verifiedBy) {
                        container.append(`${options.data.verifiedBy} `);
                        container.append($compile(`<i class="glyphicon glyphicon-info-sign show-pointer" ng-click="vm.drilldownCompletedBy(${options.rowIndex})"></i>`)($scope));
                    }

                    if ( self.caPwadmin.alwEditTaskPlanFlw === 'T'
                        && self.caData.caTypes.editTaskPlanDateComplete === 'T'
                        && self.caRecord.caStatus === 'WFL' && !self.screenReadOnly) {
                        container.append($compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openLoginIdFindFormModal(${options.rowIndex})"></i>`)($scope));
                    }
                },
                "editCellTemplate": (cellElement, options) => {
                    $('<div>')
                        .appendTo(cellElement)
                        .dxTextBox({
                            "value":          options.data.verifiedBy,
                            "onValueChanged": (e) => {
                                options.setValue(e.value);
                            }
                        });
                    if (!self.screenReadOnly) {
                        let template = "";
                        template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback" 
                        style="pointer-events: auto;cursor: pointer;margin-top: 5px; width: 20.57px; height: 25.74px; 
                        padding-right: 6px" ng-click="vm.drilldownCompletedBy(${options.rowIndex})">`;
                        template += `</i>`;
                        cellElement.append($compile(template)($scope));
                    }
                }
            },
            {
                "alignment":    'center',
                "dataField":    'nextEscDate',
                "caption":      lang.NEXT_ESC_DATE,
                "allowEditing": false,
                "cssClass":     'readonly',
                "dataType":     'date'
            },
            {
                "alignment":    'center',
                "dataField":    'lastEscLoginid',
                "caption":      lang.LAST_ESC_LOGINID,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'extendedBy',
                "caption":      lang.EXTENDED_BY,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'revision',
                "caption":      lang.REVISION,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'dateModified',
                "caption":      lang.DATE_REVISED,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'whoModified',
                "caption":      lang.REVISED_BY,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'isTaskPlanTextRevised',
                "caption":      lang.IS_TEXT_REVISED,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
        ];
        return columns;
    }

    getCaCodesGridColumns ( lang, $scope, $compile ) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'correctCode',
                "caption":   lang.CORRECTIVE_ACTION_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'correctLongDesc',
                "caption":   lang.CORRECTIVE_ACTION_CODE_DESC
            },
            {
                "alignment": 'center',
                "dataField": 'appliesToFracas',
                "caption":   lang.APPLIES_TO_FRACAS
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            }
        ];
        return columns;
    }

    getTaskPlanGridTemplateUpperColumns ( lang, $scope, $compile ) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'taskPlanTemplateUpper.templateName',
                "caption":   lang.TASK_PLAN_TEMPLATES_NAME
            },
            {
                "alignment": 'center',
                "dataField": 'taskPlanTemplateUpper.templateDesc',
                "caption":   lang.TASK_PLAN_DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'taskPlanTemplateUpper.businessUnit',
                "caption":   lang.BUSINESS_UNIT
            }
        ];
        return columns;
    }

    getTaskPlanGridTemplateLowerColumns ( lang, $scope, $compile ) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'correctCode',
                "caption":   lang.CORRECTIVE_ACTION_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'correctLongDesc',
                "caption":   lang.CORRECTIVE_ACTION_CODE_DESC
            },
            {
                "alignment": 'center',
                "dataField": 'taskSequence',
                "caption":   lang.TASK_SEQUENCE
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            }
        ];
        return columns;
    }

    static factory ( dataService ) {
        return new caTaskPlanService( dataService );
    }
}

caTaskPlanService.factory.$inject = [ 'dataService' ];
export default caTaskPlanService;
