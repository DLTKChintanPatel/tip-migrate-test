// LINT_TAG 53B8D84C835E56A077690FFFD0E053F7A7BC3F0D35920F567E5140C6D1AE65CF
'use strict';

class securityGroupListService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getListGridColumns(lang) {
        let columns = [{
                alignment: 'center',
                dataField: 'securityGroup',
                caption: lang.SECURITY_GROUP
            },
            {
                alignment: 'center',
                dataField: 'securityDesc',
                caption: lang.DESCRIPTION
            },
            {
                alignment: 'center',
                dataField: 'allowMaintainPublicGrids',
                caption: lang.MANAGE_PUBLIC_GRID_SETTINGS
            }, {
                alignment: 'center',
                dataField: 'whoModified',
                caption: lang.REVISED_BY
            },
            {
                alignment: 'center',
                dataField: 'dateModified',
                caption: lang.DATE_REVISED,
                dataType : 'datetime'
            },
        ];
        return columns;
    }

    getAllBusinessUnitsGridColumns(lang) {
        let columns = [{
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT
            },
            {
                alignment: 'center',
                dataField: 'allowAccess',
                caption: lang.ALLOW_ACCESS
            },
            {
                alignment: 'center',
                dataField: 'securityGroup',
                caption: lang.SECURITY_GROUP
            },
            {
                alignment: 'center',
                dataField: 'securityDesc',
                caption: lang.DESCRIPTION
            }
        ];
        return columns;
    }

    getAuditTrailGridColumns(lang) {
        let columns = [{
                alignment: 'center',
                dataField: 'revisedBy',
                caption: lang.REVISED_BY
            },
            {
                alignment: 'center',
                dataField: 'dateRevised',
                caption: lang.DATE_REVISED,
                dataType : 'datetime'
            },
            {
                alignment: 'center',
                dataField: 'securityGroup',
                caption: lang.SECURITY_GROUP
            },
            {
                alignment: 'center',
                dataField: 'securityDesc',
                caption: lang.DESCRIPTION
            },
            {
                alignment: 'center',
                dataField: 'managePublicGridSettings',
                caption: lang.MANAGE_PUBLIC_GRID_SETTINGS
            },
            {
                alignment: 'center',
                dataField: 'recordStatus',
                caption: lang.RECORD_STATUS
            }
        ];
        return columns;
    }

    getSecurityGroupListData(params) {
        return this.dataService.getSecurityGroupListDataForLoginId(params).then(result => result.data);
    }

    getAllBusinessUnitsData(params) {
        return this.dataService.getAllBusinessUnitsDataForSecurityGroup(params).then(result => result.data);
    }

    getAuditTrailData(params) {
        return this.dataService.getAuditTrailDataForSecurityGroup(params).then(result => result.data);
    }

    saveLoginIdSecurityGroupList(params) {
        return this.dataService.saveLoginIdSecurityGroupListData(params).then(result => result.data);
    }

    static factory(dataService) {
        return new securityGroupListService(dataService);
    }
}

securityGroupListService.factory.$inject = ['dataService'];
export default securityGroupListService;
