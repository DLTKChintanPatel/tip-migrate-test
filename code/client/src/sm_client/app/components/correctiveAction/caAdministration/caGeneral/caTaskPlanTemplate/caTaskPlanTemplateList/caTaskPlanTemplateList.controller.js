// LINT_TAG F34B8B76F03F2B2BDB4D65C1526BBCAEB9B68C9D17294744385FCB7A710439C9
'use strict';
import $log from 'hlog';
import caTaskPlanTemplateController from '../caTaskPlanTemplate.controller';
import GridController from '../../../../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, getQueryConfig, getToolBarConfig, initGridStateStoring } from '../../../../../grid/grid.controller';

class caTaskPlanTemplateListController extends caTaskPlanTemplateController {
    constructor(caTaskPlanTemplateListService, dataService, $state, cataskplantemplatedomain, $stateParams, $q, $scope, $timeout) {
        super('caTaskPlanTemplateList', dataService, cataskplantemplatedomain, caTaskPlanTemplateListService, $state, $stateParams, $q, $scope, $timeout);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = cataskplantemplatedomain;
        this.caTaskPlanTemplateListService = caTaskPlanTemplateListService;
        this.userData = this.dataService.getUser().getUserData();

        this.templateNameListGridData = [];
        this.caTaskPlanTemplateListGridContainer = this.enums.CA_TASK_PLAN_TEMPLATE_LIST_GRID_CONTAINER;
        this.caTaskPlanTemplateListGenericName = this.enums.CA_TASK_PLAN_TEMPLATE_LIST_GENERIC_NAME;
        this.gridListConfig = this.getListGridConfigs(this);

        var self = this;
        $scope.$on('TEMPLATE_NAME_CHANGED', function (event, arg) {
            self.updateGridRow();
        });

        $scope.$on('tip:logout', () => {
            $log.info("caTaskPlanTemplateList tip:logout");
            self.removeOrAddListeners(false);
            var doLogout = self.cleanup("tip:logout");
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                self.logout(true);
            } else {
                self.springlogout();
            }
        });

        $scope.$on('DELETE_NEW_TEMPLATE', function (event, arg) {
            self.deleteTaskPlanUpper();
            self.DeleteCaCodeUpperData = true;
        });

        this.activate();
    }

    activate() {
        if (this.domain.templateNameList) {
            this.templateNameListGridData = this.domain.templateNameList;
        }
    }

    modelClickYes() {
        if (this.DeleteCaCodeUpperData) {
            this.deleteTaskPlanUpperData();
        }
    }

    deleteTaskPlanUpper() {
        this.warningMessage = this.vari[0].DELETE_RECORD_WITH_RELATIONS_CONFIRM;
        angular.element('#yesNoCaCodeWarningModal').modal('show');
        this.DeleteCaCodeUpperData = true;
    }

    deleteTaskPlanUpperData() {
        let params = {
            "caTaskPlanTemplateUppPk": this.domain.selectedTemplateName.caTaskPlanTemplateUppPk,
            "templateUlsn":            this.domain.selectedTemplateName.templateUlsn
        };
        this.dataService.deleteCaTaskPlanUpperData(params).then(data => {
            for (let i = 0; i < this.domain.templateNameList.length; i++) {
                if (this.domain.selectedTemplateName.templateName === this.domain.templateNameList[i].templateName) {
                    this.domain.templateNameList.splice(i, 1);
                    if (i === 0) {
                        this.domain.selectedTemplateNameIndex = 0;
                    } else {
                        this.domain.selectedTemplateNameIndex = i - 1;
                    }
                    if (this.domain.templateNameList.length > 0) {
                        this.domain.selectedTemplateName = this.domain.templateNameList[this.domain.selectedTemplateNameIndex];
                    }
                    this.domain.disabledNavigationBar = false;
                    this.templateNameListGridData = this.domain.templateNameList;
                    break;
                }
            }
        });
        this.DeleteCaCodeUpperData = false;
    }

    updateGridRow() {
        let dataGrid = getGridInstance(this.caTaskPlanTemplateListGridContainer);
        dataGrid.selectRows(this.domain.selectedTemplateName, false);
    }

    getListGridConfigs(self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'row'
        };

        gridConfig.scrolling = {
            "mode": "standard"
        };

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            superOnContentReady(e, true);
            var keys = e.component.getSelectedRowKeys();
            if (keys.length == 0 && self.domain.selectedTemplateName == null) {
                e.component.selectRowsByIndexes(0);
                self.domain.selectedTemplateNameIndex = 0;
                self.domain.selectedTemplateName = (self.domain.templateNameList && self.domain.templateNameList.length > 0) ? self.domain.templateNameList[0] : null;
                self.getTemplateNameData(self.domain.selectedTemplateName, false);
            } else {
                // if (self.domain.templateNameList.length > 0) {
                e.component.selectRowsByIndexes(self.domain.templateNameList.indexOf(self.domain.selectedTemplateName));
                self.domain.selectedTemplateNameIndex = self.domain.templateNameList.indexOf(self.domain.selectedTemplateName);
                self.domain.selectedTemplateName = self.domain.templateNameList[self.domain.templateNameList.indexOf(self.domain.selectedTemplateName)];
                //}
            }
        };

        let superOnRowScroll = gridConfig.onRowScroll;
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            self.domain.selectedTemplateNameIndex = self.domain.templateNameList.indexOf(e.selectedRowsData[0]);
            self.domain.selectedTemplateName = self.domain.templateNameList[self.domain.templateNameList.indexOf(e.selectedRowsData[0])];
            superOnRowScroll(e);
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    self.getTemplateNameData(self.domain.selectedTemplateName, true);
                } else {
                    self.getTemplateNameData(self.domain.selectedTemplateName, false, true);
                    self.domain.selectedTemplateNameIndex = self.domain.templateNameList.indexOf(e.data);
                    self.domain.selectedTemplateName = e.data;
                }
            }
        };
        gridConfig.stateStoring = initGridStateStoring(self, self.caTaskPlanTemplateListGridContainer, self.caTaskPlanTemplateListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.caTaskPlanTemplateListGridContainer, self.caTaskPlanTemplateListGenericName, self.gridConfigList, self.vari[0]);
        };

        return gridConfig;
    }

    getListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'templateName',
                "caption":   lang.TASK_PLAN_TEMPLATE_NAME
            },
            {
                "alignment": 'center',
                "dataField": 'templateDesc',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            }
        ];
        return columns;
    }
}

export default caTaskPlanTemplateListController;
