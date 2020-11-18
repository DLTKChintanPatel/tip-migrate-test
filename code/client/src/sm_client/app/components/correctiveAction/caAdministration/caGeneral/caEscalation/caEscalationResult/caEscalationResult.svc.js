// LINT_TAG E83E8675D4036D6C31107FAA95CFBDA5992DB9FAC6AC4F3C9E317468920568F6
'use strict';
import $log from 'hlog';

class caEscalationResultService {
    constructor (dataService) {
        this.dataService = dataService;
    }
    
	validateAssignToDataForNc(request){
        return this.dataService.validateAssignToData(request).then(result => result.data);
    }

    static factory (dataService) {
        return new caEscalationResultService(dataService);
    }

    taskPlanGridData ( request ) {
        return this.dataService.getCaTaskPlans( request ).then( result => result.data );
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
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'taskSequence',
                "caption":      lang.TASK_SEQUENCE,
                "sortOrder":    'asc',
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'nextEscDate',
                "caption":      lang.NEXT_ESC_DATE,
                "allowEditing": !self.domain.screenIsViewOnly,
                "dataType":     'date',
            },
            {
                "alignment":    'center',
                "dataField":    'lastEscLoginid',
                "caption":      lang.LAST_ESC_LOGINID,
                "allowEditing": !self.domain.screenIsViewOnly,
                "cellTemplate": (container, options) => {
                    if (options.data.lastEscLoginid) {
                        container.append(`${options.data.lastEscLoginid} `);
                    }
                    if (!self.domain.screenIsViewOnly) {
                        container.append($compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openLoginIdFindFormGrid(${options.rowIndex})"></i>`)($scope));
                    }
                },
            },
            {
                "alignment":    'center',
                "dataField":    'correctOrPrevent',
                "caption":      lang.CORRECT_OR_PREVENT,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'assignTo',
                "caption":      lang.ASSIGNED_TO,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'daysRequired',
                "caption":      lang.DAYS_REQUIRED,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment": 'center',
                "dataField": 'dateActionDue',
                "caption":   lang.DATE_ACTION_DUE,
                "dataType":  "date",
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment": 'center',
                "dataField": 'dateExtended',
                "caption":   lang.DATE_EXTENDED,
                "dataType":  "date",
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'dateVerified',
                "allowEditing": false,
                "caption":      lang.DATE_COMPLETED,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'verifiedBy',
                "allowEditing": false,
                "caption":      lang.COMPLETED_BY,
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
}


caEscalationResultService.factory.$inject = ['dataService'];
export default caEscalationResultService;