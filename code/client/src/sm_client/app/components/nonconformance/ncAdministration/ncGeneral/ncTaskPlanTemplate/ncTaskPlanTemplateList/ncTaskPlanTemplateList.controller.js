// LINT_TAG 55CB61060B46C2AA2F7AFA707C933AA83B6944C3DA0C309D52FFD40270D5F138
'use strict';
import $log from 'hlog';
import ncTaskPlanTemplateController from '../ncTaskPlanTemplate.controller';
import GridController from '../../../../../grid/grid.controller';
import { getGridInstance, gridDoubleClick } from '../../../../../grid/grid.controller';

class ncTaskPlanTemplateListController extends ncTaskPlanTemplateController {
    constructor(ncTaskPlanTemplateListService, dataService, $state, nctaskplantemplatedomain, $stateParams, $q, $scope, $timeout) {
        super('ncTaskPlanTemplateList', dataService, nctaskplantemplatedomain, ncTaskPlanTemplateListService, $state, $stateParams, $q, $scope, $timeout);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = nctaskplantemplatedomain;
        this.ncTaskPlanTemplateListService = ncTaskPlanTemplateListService;
        this.userData = this.dataService.getUser().getUserData();

        this.templateNameListGridData = [];
        this.gridListContainer = 'gridListContainer';
        this.gridListConfig = this.getListGridConfigs(this);

        var self = this;
        $scope.$on('TEMPLATE_NAME_CHANGED', function (event, arg) {
            self.updateGridRow();
        });

        $scope.$on('tip:logout', () => {
            $log.info("ncTaskPlanTemplateList tip:logout");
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
            self.DeleteTaskCodeUpperData = true;
        });

        this.activate();
    }

    activate() {
        if (this.domain.templateNameList) {
            this.templateNameListGridData = this.domain.templateNameList;
        }
    }

    modelClickYes() {
        if (this.DeleteTaskCodeUpperData) {
            this.deleteTaskPlanUpperData();
        }
    }

    deleteTaskPlanUpper() {
        this.warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        angular.element('#yesNoTaskCodeWarningModal').modal('show');
        this.DeleteTaskCodeUpperData = true;
    }

    deleteTaskPlanUpperData() {
        let params = {
            "ncTaskPlanTemplateUppPk": this.domain.selectedTemplateName.ncTaskPlanTemplateUppPk,
            "templateUlsn":            this.domain.selectedTemplateName.templateUlsn
        };
        this.dataService.deleteTaskPlanUpperData(params).then(data => {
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
        this.DeleteTaskCodeUpperData = false;
    }

    updateGridRow() {
        let dataGrid = getGridInstance(this.gridListContainer);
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
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            var keys = e.component.getSelectedRowKeys();
            if (keys.length == 0 && self.domain.selectedTemplateName == null) {
                e.component.selectRowsByIndexes(0);
                self.domain.selectedTemplateNameIndex = 0;
                self.domain.selectedTemplateName = (self.domain.templateNameList && self.domain.templateNameList.length > 0) ? self.domain.templateNameList[0] : {};
                //self.getTemplateNameData(self.domain.selectedTemplateName, false);
            } else {
                // if (self.domain.templateNameList.length > 0) {
                e.component.selectRowsByIndexes(self.domain.templateNameList.indexOf(self.domain.selectedTemplateName));
                self.domain.selectedTemplateNameIndex = self.domain.templateNameList.indexOf(self.domain.selectedTemplateName);
                self.domain.selectedTemplateName = self.domain.templateNameList[self.domain.templateNameList.indexOf(self.domain.selectedTemplateName)];
                //}
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            self.domain.selectedTemplateNameIndex = self.domain.templateNameList.indexOf(e.selectedRowsData[0]);
            self.domain.selectedTemplateName = self.domain.templateNameList[self.domain.templateNameList.indexOf(e.selectedRowsData[0])];
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    self.getTemplateNameData(self.domain.selectedTemplateName, true);
                } else {
                    self.domain.selectedTemplateNameIndex = self.domain.templateNameList.indexOf(e.data);
                    self.domain.selectedTemplateName = e.data;
                }
            }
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
                "caption":   lang.templateDesc
            }
        ];
        return columns;
    }
}

export default ncTaskPlanTemplateListController;