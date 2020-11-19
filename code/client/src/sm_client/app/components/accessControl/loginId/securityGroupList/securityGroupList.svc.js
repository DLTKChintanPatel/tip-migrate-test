// LINT_TAG 2B805C58E1CAC14FE5E2C41B88C70BA9CE46B19FA4D998C81C88BE7FB8F12BBC
'use strict';

class securityGroupListService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getListGridColumns(lang) {
        let columns = [ {
            "alignment": 'center',
            "dataField": 'securityGroup',
            "caption":   lang.SECURITY_GROUP
        },
        {
            "alignment": 'center',
            "dataField": 'securityDesc',
            "caption":   lang.DESCRIPTION
        },
        {
            "alignment": 'center',
            "dataField": 'allowMaintainPublicGrids',
            "caption":   lang.MANAGE_PUBLIC_GRID_SETTINGS
        },
        {
            "alignment":          'center',
            "dataField":          'primarySecGroup',
            "caption":            lang.PRIMARY_ITEM_MASTER_UI,
            "calculateCellValue": (data) => {
                let cellValue = (data.primarySecGroup == 'T') ? true : false;
                return cellValue;
            },
        },
        {
            "alignment": 'center',
            "dataField": 'whoModified',
            "caption":   lang.REVISED_BY
        },
        {
            "alignment": 'center',
            "dataField": 'dateModified',
            "caption":   lang.DATE_REVISED,
            "dataType":  'datetime'
        },
        {
            "alignment": 'center',
            "dataField": 'licForViewOnlyAccess',
            "caption":   lang.LICENSED_FOR_VIEW_ONLY_ACCESS
        },
        ];
        return columns;
    }

    getAllBusinessUnitsGridColumns(lang) {
        let columns = [ {
            "alignment": 'center',
            "dataField": 'businessUnit',
            "caption":   lang.BUSINESS_UNIT
        },
        {
            "alignment": 'center',
            "dataField": 'allowAccess',
            "caption":   lang.ALLOW_ACCESS
        },
        {
            "alignment": 'center',
            "dataField": 'securityGroup',
            "caption":   lang.SECURITY_GROUP
        },
        {
            "alignment": 'center',
            "dataField": 'securityDesc',
            "caption":   lang.DESCRIPTION
        }
        ];
        return columns;
    }

    getAuditTrailGridColumns(lang) {
        let columns = [ {
            "alignment": 'center',
            "dataField": 'revisedBy',
            "caption":   lang.REVISED_BY
        },
        {
            "alignment": 'center',
            "dataField": 'dateRevised',
            "caption":   lang.DATE_REVISED,
            "dataType":  'datetime'
        },
        {
            "alignment": 'center',
            "dataField": 'securityGroup',
            "caption":   lang.SECURITY_GROUP
        },
        {
            "alignment": 'center',
            "dataField": 'securityDesc',
            "caption":   lang.DESCRIPTION
        },
        {
            "alignment": 'center',
            "dataField": 'managePublicGridSettings',
            "caption":   lang.MANAGE_PUBLIC_GRID_SETTINGS
        },
        {
            "alignment":          'center',
            "dataField":          'primarySecGroup',
            "caption":            lang.PRIMARY_ITEM_MASTER_UI,
            "calculateCellValue": (data) => {
                let cellValue = (data.primarySecGroup == 'T') ? true : false;
                return cellValue;
            },
        },
        {
            "alignment": 'center',
            "dataField": 'recordStatus',
            "caption":   lang.RECORD_STATUS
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

securityGroupListService.factory.$inject = [ 'dataService' ];
export default securityGroupListService;
