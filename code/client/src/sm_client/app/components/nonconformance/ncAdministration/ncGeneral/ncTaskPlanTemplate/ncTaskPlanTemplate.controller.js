// LINT_TAG 90E15C51F19A5C3C4D9CF41C6CEA907E47183397B72B0C02CE7874E8450F9795
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import ComponentController from '../../../../components.controller';
import GridController from '../../../../grid/grid.controller';

class NcTaskPlanTemplateController extends ComponentController {
    constructor(name, dataService, nctaskplantemplatedomain, nctaskplantemplateservice, $state, $stateParams, $q, $scope, $timeout) {
        super(name, dataService, $state, $q, $scope);
        this.domain = nctaskplantemplatedomain;
        this.nctaskplantemplateservice = nctaskplantemplateservice;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.Scope = $scope;
        this.vari = this.dataService.returnLanguage();

        if ( this.userData.menuAccessMap.NCfrmNcTaskPlanTemplates199.accessType == "V" || !this.userData.menuAccessMap.NCfrmNcTaskPlanTemplates199.accessType ) {
            this.domain.screenIsViewOnly = true;
        } else {
            this.domain.screenIsViewOnly = false;
        }
    }

    getTemplateNameData(templateNameData, onClick) {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "templateUlsn": templateNameData.templateUlsn
        };
        this.dataService.getNcTaskPlanTemplateNameData(params)
            .then(data => {
                $log.info('getNcTaskPlanTemplateNameData: ', data);
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element('#generalTaskPlanWarningModal').modal('show');
                } else {
                    this.domain.taskPlanTemplateNameData = data.data.taskPlanTemplateNameData;
                    if (onClick) {
                        this.navigateToResultTab();
                    } else {
                        this.Scope.$broadcast('TEMPLATE_NAME_CHANGED');
                    }
                }
            });
    }

    navigateToListTab() {
        this.$state.go('app.nctaskplantemplate.nctaskplantemplatelist');
    }

    navigateToResultTab() {
        this.$state.go('app.nctaskplantemplate.nctaskplantemplateresult');
    }

    //navigation
    prevRecord() {
        if (this.domain.templateNameList && this.domain.templateNameList.length > 1 && this.domain.selectedTemplateNameIndex > 0) {
            this.domain.selectedTemplateNameIndex--;
            this.domain.selectedTemplateName = this.domain.templateNameList[this.domain.selectedTemplateNameIndex];
            this.getTemplateNameData(this.domain.selectedTemplateName);
        }
    }

    nextRecord() {
        if (this.domain.templateNameList && this.domain.templateNameList.length > 1 && this.domain.selectedTemplateNameIndex < this.domain.templateNameList.length - 1) {
            this.domain.selectedTemplateNameIndex++;
            this.domain.selectedTemplateName = this.domain.templateNameList[this.domain.selectedTemplateNameIndex];
            this.getTemplateNameData(this.domain.selectedTemplateName);
        }
    }

    firstRecord() {
        if (this.domain.templateNameList && this.domain.templateNameList.length > 1) {
            this.domain.selectedTemplateNameIndex = 0;
            this.domain.selectedTemplateName = this.domain.templateNameList[this.domain.selectedTemplateNameIndex];
            this.getTemplateNameData(this.domain.selectedTemplateName);
        }
    }

    lastRecord() {
        if (this.domain.templateNameList && this.domain.templateNameList.length > 1) {
            this.domain.selectedTemplateNameIndex = this.domain.templateNameList.length - 1;
            this.domain.selectedTemplateName = this.domain.templateNameList[this.domain.selectedTemplateNameIndex];
            this.getTemplateNameData(this.domain.selectedTemplateName);
        }
    }

    allowFirst() {
        let result = (this.domain.selectedTemplateNameIndex > 0 ? true : false);
        if (this.domain.recordEdited == true) {
            result = false;
        }
        return result;
    }

    allowPrev() {
        let result = (this.domain.selectedTemplateNameIndex > 0 ? true : false);
        if (this.domain.recordEdited == true) {
            result = false;
        }
        return result;
    }

    allowNext() {
        let result = false;
        if (this.domain.templateNameList) {
            result = (this.domain.selectedTemplateNameIndex < (this.domain.templateNameList.length - 1) ? true : false);
            if (this.domain.recordEdited == true) {
                result = false;
            }
        }
        return result;
    }

    allowLast() {
        let result = false;
        if (this.domain.templateNameList) {
            result = (this.domain.selectedTemplateNameIndex < (this.domain.templateNameList.length - 1) ? true : false);
            if (this.domain.recordEdited == true) {
                result = false;
            }
        }
        return result;
    }

    addTemplateNameData() {
        this.Scope.$broadcast('ADD_NEW_TEMPLATE');
        this.domain.disabledNavigationBar = true;
        this.domain.addNewTemplate = true;
        this.navigateToResultTab();
    }

    saveTemplateNameData() {
        this.Scope.$broadcast('SAVE_NEW_TEMPLATE');
    }

    templateCancelChanges() {
        this.Scope.$broadcast('CANCEL_NEW_TEMPLATE');
    }

    deleteTemplateNameData() {
        this.Scope.$broadcast('DELETE_NEW_TEMPLATE');
    }
}
export default NcTaskPlanTemplateController;