// LINT_TAG 6545766749FE7CD27E95E5D1746B34DFB603DF31640EC5CFE98D9EF73AFFB911
'use strict';
import $log from 'hlog';
import ncTaskPlanTemplateController from '../ncTaskPlanTemplate.controller';
import GridController from '../../../../../grid/grid.controller';
import { getGridInstance } from '../../../../../grid/grid.controller';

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

        this.activate();
    }


        activate() {
           if (this.domain.templateNameList) {
               this.templateNameListGridData = this.domain.templateNameList;
           }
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
                self.getTemplateNameData(self.domain.selectedTemplateName, false);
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
            self.getTemplateNameData(self.domain.selectedTemplateName, true);
        };
        return gridConfig;
    }

    getListGridColumns(lang) {
        let columns = [
            {
                alignment: 'center',
                dataField: 'templateName',
                caption: lang.TASK_PLAN_TEMPLATE_NAME
            },
            {
                alignment: 'center',
                dataField: 'templateDesc',
                caption: lang.DESCRIPTION
            },
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.templateDesc
            }
        ];
        return columns;
    }

}

export default ncTaskPlanTemplateListController;