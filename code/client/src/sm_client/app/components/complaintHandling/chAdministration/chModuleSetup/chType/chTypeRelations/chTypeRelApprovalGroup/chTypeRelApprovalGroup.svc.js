// LINT_TAG F32EB161B9545A28EA1CF03874C74D896B7A262B837BD42A39F6167EA0414865
'use strict';

class ChTypeRelApprovalGroupService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getChTypeToApprovalGroupList(params) {
        return this.dataService.getChTypeToApprovalGroupList(params).then(result => result.data);
    }

    saveUpdateChTypeToApprovalGroup(params) {
        return this.dataService.saveUpdateChTypeToApprovalGroup(params).then(result => result.data);
    }

    deleteChTypeToApprovalGroup(params) {
        return this.dataService.deleteChTypeToApprovalGroup(params).then(result => result.data);
    }

    getGridColumns(lang) {
        let columns = [
            {
                alignment: 'center',
                dataField: 'groupId',
                caption: lang.APPROVAL_GROUP
            },
            {
                alignment: 'center',
                dataField: 'asmntOrder',
                caption: lang.ASSIGNMENT_ORDER,
                dataType: 'number',
                allowEditing: false,
                cssClass:     'readonly'
            },
            {
                alignment: 'center',
                dataField: 'description',
                caption: lang.DESCRIPTION,
                allowEditing: false,
                cssClass:     'readonly'
            },
            {
                alignment: 'center',
                dataField: 'origBusinessUnit',
                caption: lang.ORIGINATING_BUSINESS_UNIT,
                allowEditing: false,
                cssClass:     'readonly'
            },
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT,
                allowEditing: false,
                cssClass:     'readonly'
            }
        ]
        return columns;
    }

    static factory(dataService) {
        return new ChTypeRelApprovalGroupService(dataService);
    }
}

ChTypeRelApprovalGroupService.factory.$inject = ['dataService'];
export default ChTypeRelApprovalGroupService;