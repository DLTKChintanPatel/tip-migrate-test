// LINT_TAG 2616C6F947331D42EDB0DDBCFCB319AB97E55A4405BDFDDABA8A44A640CC1045
'use strict';

class CmProcessingService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getCmTaskPlanList(params) {
        return this.dataService.getCmTaskPlanList(params).then(result => result.data);
    }

    getCmProcessingGridList(params) {
        return this.dataService.getCmProcessingGridList(params).then(result => result.data);
    }

    saveDeleteCmEngChngReqRel(params) {
        return this.dataService.saveDeleteCmEngChngReqRel(params).then(result => result.data);
    }

    getCmProcessingGridColumns(self, lang, $scope, $compile) {
        let cmType = self.domain.getCmType();

        return [
            {
                "alignment":    'center',
                "minWidth":     120,
                "dataField":    'partNumber',
                "caption":      lang.PART_NUMBER,
                "allowEditing": false,
                "cellTemplate": (container, options) => {
                    if (options.data.partNumber) {
                        container.append(`${options.data.partNumber} `);
                    }
                    container.append($compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openPartNumberFindForm(${options.rowIndex})"></i>`)($scope));
                }
            },
            {
                "alignment":    'center',
                "minWidth":     120,
                "dataType":     'string',
                "dataField":    'oldRev',
                "caption":      lang.OLD_REVISION,
                "allowEditing": self.canEditCmProcessingGrid(),
            },
            {
                "alignment":    'center',
                "minWidth":     120,
                "dataType":     'string',
                "dataField":    'newRev',
                "caption":      lang.NEW_REVISION,
                "allowEditing": self.canEditCmProcessingGrid(),
            },
            {
                "alignment":    'center',
                "minWidth":     120,
                "dataField":    'dmNum',
                "caption":      lang.DM_NUMBER,
                "allowEditing": false,
                "cellTemplate": (container, options) => {
                    if (options.data.dmNum) {
                        container.append(`${options.data.dmNum} `);
                    }
                    container.append($compile(`<i class="fa fa-eraser pull-right cell-findform" ng-click="vm.clearProcessingGridFieldsValues(${options.rowIndex}, 'dmNum')"></i>`)($scope));
                    container.append($compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openDmNumberFindForm(${options.rowIndex})"></i>`)($scope));

                    if (self.isNullOrEmpty(options.data.dmNum) && cmType && cmType.reqDmNumber == 'T') {
                        container.addClass('tip-red-background');
                    } else {
                        container.removeClass('tip-red-background');
                    }
                }
            },
            {
                "alignment":    'center',
                "minWidth":     120,
                "dataField":    'dmTypeCode',
                "caption":      lang.DM_TYPE,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "minWidth":     120,
                "dataField":    'docRev',
                "caption":      lang.DM_REVISION,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "minWidth":     120,
                "dataField":    "dmCategoryCode",
                "caption":      lang.DM_CATEGORY_CODE,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment": 'center',
                "minWidth":  120,
                "dataField": "changeClassification",
                "caption":   lang.CHANGE_CLASSIFICATION,
                "lookup":    {
                    "dataSource":  self.cmRecord.changeClassificationList,
                    "valueExpr":   "id",
                    "displayExpr": "name"
                },
                "allowEditing": self.canEditCmProcessingGrid(),
                "cellTemplate": (container, options) => {
                    if (options.data.changeClassification) {
                        container.append(`${options.data.changeClassification} `);
                    }

                    if (self.isNullOrEmpty(options.data.changeClassification) && cmType && cmType.reqChangeClassification == 'T') {
                        container.addClass('tip-red-background');
                    } else {
                        container.removeClass('tip-red-background');
                    }
                }
            },
            {
                "alignment": 'center',
                "minWidth":  120,
                "dataField": "category",
                "caption":   lang.CATEGORY_CODE,
                "lookup":    {
                    "dataSource":  self.cmRecord.categoryList,
                    "valueExpr":   "id",
                    "displayExpr": "name"
                },
                "allowEditing": self.canEditCmProcessingGrid(),
                "cellTemplate": (container, options) => {
                    if (options.data.category) {
                        container.append(`${options.data.category} `);
                    }

                    if (self.isNullOrEmpty(options.data.category) && cmType && cmType.reqCategoryCode == 'T') {
                        container.addClass('tip-red-background');
                    } else {
                        container.removeClass('tip-red-background');
                    }
                }
            },
            {
                "alignment": 'center',
                "minWidth":  120,
                "dataField": "changeDisposition",
                "caption":   lang.CHANGE_DISPOSITION,
                "lookup":    {
                    "dataSource":  self.cmRecord.changeDispositionList,
                    "valueExpr":   "id",
                    "displayExpr": "name"
                },
                "allowEditing": self.canEditCmProcessingGrid(),
                "cellTemplate": (container, options) => {
                    if (options.data.changeDisposition) {
                        container.append(`${options.data.changeDisposition} `);
                    }

                    if (self.isNullOrEmpty(options.data.changeDisposition) && cmType && cmType.forceChangeDisposition == 'T') {
                        container.addClass('tip-red-background');
                    } else {
                        container.removeClass('tip-red-background');
                    }
                }
            },
            {
                "alignment":    'center',
                "minWidth":     120,
                "dataType":     'string',
                "dataField":    'changeEffectivity',
                "caption":      lang.CHANGE_EFFECTIVITY,
                "allowEditing": self.canEditCmProcessingGrid(),
                "cellTemplate": (container, options) => {
                    if (options.data.changeEffectivity) {
                        container.append(`${options.data.changeEffectivity} `);
                    }

                    if (self.isNullOrEmpty(options.data.changeEffectivity) && cmType && cmType.reqChangeEffectivity == 'T') {
                        container.addClass('tip-red-background');
                    } else {
                        container.removeClass('tip-red-background');
                    }
                }
            },
            {
                "alignment":    'center',
                "minWidth":     120,
                "dataField":    'ncNum',
                "caption":      lang.NC_NUMBER,
                "allowEditing": false,
                "cellTemplate": (container, options) => {
                    if (options.data.ncNum) {
                        container.append(`${options.data.ncNum} `);
                    }
                    container.append($compile(`<i class="fa fa-eraser pull-right cell-findform" ng-click="vm.clearProcessingGridFieldsValues(${options.rowIndex}, 'ncNum')"></i>`)($scope));
                    container.append($compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openNcNumberFindForm(${options.rowIndex})"></i>`)($scope));
                }
            },
            {
                "alignment":    'center',
                "minWidth":     120,
                "dataField":    'ncStatus',
                "caption":      lang.NC_STATUS,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "minWidth":     120,
                "dataField":    'caNum',
                "caption":      lang.CA_NUMBER,
                "allowEditing": false,
                "cellTemplate": (container, options) => {
                    if (options.data.caNum) {
                        container.append(`${options.data.caNum} `);
                    }
                    container.append($compile(`<i class="fa fa-eraser pull-right cell-findform" ng-click="vm.clearProcessingGridFieldsValues(${options.rowIndex}, 'caNum')"></i>`)($scope));
                    container.append($compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openCaNumberFindForm(${options.rowIndex})"></i>`)($scope));
                }
            },
            {
                "alignment":    'center',
                "minWidth":     120,
                "dataField":    'caStatus',
                "caption":      lang.CA_STATUS,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "minWidth":     120,
                "dataField":    'chNum',
                "caption":      lang.CH_NUMBER,
                "allowEditing": false,
                "cellTemplate": (container, options) => {
                    if (options.data.chNum) {
                        container.append(`${options.data.chNum} `);
                    }
                    container.append($compile(`<i class="fa fa-eraser pull-right cell-findform" ng-click="vm.clearProcessingGridFieldsValues(${options.rowIndex}, 'chNum')"></i>`)($scope));
                    container.append($compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openChNumberFindForm(${options.rowIndex})"></i>`)($scope));
                }
            },
            {
                "alignment":    'center',
                "minWidth":     120,
                "dataField":    'chStatus',
                "caption":      lang.CH_STATUS,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "minWidth":     120,
                "dataField":    'cmNum',
                "caption":      lang.CM_NUMBER,
                "allowEditing": false,
                "cellTemplate": (container, options) => {
                    if (options.data.cmNum) {
                        container.append(`${options.data.cmNum} `);
                    }
                    container.append($compile(`<i class="fa fa-eraser pull-right cell-findform" ng-click="vm.clearProcessingGridFieldsValues(${options.rowIndex}, 'cmNum')"></i>`)($scope));
                    container.append($compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openChangeManagementFindForm(${options.rowIndex})"></i>`)($scope));
                }
            },
            {
                "alignment":    'center',
                "minWidth":     120,
                "dataField":    'cmStatus',
                "caption":      lang.CM_STATUS,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "minWidth":     120,
                "dataField":    'whoModified',
                "caption":      lang.REVISED_BY,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "minWidth":     120,
                "dataField":    'dateModified',
                "caption":      lang.DATE_REVISED,
                "dataType":     'date',
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "minWidth":     120,
                "dataField":    'businessUnit',
                "caption":      lang.BUSINESS_UNIT,
                "allowEditing": false,
                "cssClass":     'readonly'
            }
        ];
    }

    static factory(dataService) {
        return new CmProcessingService(dataService);
    }
}

CmProcessingService.factory.$inject = [ 'dataService' ];
export default CmProcessingService;
