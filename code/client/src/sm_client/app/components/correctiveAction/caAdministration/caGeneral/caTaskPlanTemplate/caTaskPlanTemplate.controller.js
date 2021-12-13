// LINT_TAG 7345EC4B948A392DBF5F39F6A44DD5E69A9478D4CFD697A3A449FDDA600048AB
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import ComponentController from '../../../../components.controller';
import GridController from '../../../../grid/grid.controller';

class CaTaskPlanTemplateController extends ComponentController {
    constructor(name, dataService, cataskplantemplatedomain, cataskplantemplateservice, $state, $stateParams, $q, $scope, $timeout) {
        super(name, dataService, $state, $q, $scope, cataskplantemplatedomain);
        this.domain = cataskplantemplatedomain;
        this.cataskplantemplateservice = cataskplantemplateservice;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.Scope = $scope;
        this.vari = this.dataService.returnLanguage();
        this.domain.screenIsViewOnly = false;
        if ( this.userData.menuAccessMap.CAfrmCaTaskPlanTemplates160.accessType == "V" || !this.userData.menuAccessMap.CAfrmCaTaskPlanTemplates160.accessType ) {
            this.domain.screenIsViewOnly = true;
        }
        super.activate();
    }

    getTemplateNameData(templateNameData, onClick, hideLoadPanel) {
        if (templateNameData && templateNameData.businessUnit) {
            let params = {
                "businessUnit": templateNameData.businessUnit,
                "templateUlsn": templateNameData.templateUlsn,
                "queryLbu":     this.domain.usingChildren
            };
            this.dataService.getCaTaskPlanTemplateNameData(params, hideLoadPanel ? true : false)
                .then(data => {
                    $log.info('getCaTaskPlanTemplateNameData: ', data);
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
    }

    navigateToListTab() {
        this.$state.go('app.cataskplantemplate.cataskplantemplatelist');
    }

    navigateToResultTab() {
        this.$state.go('app.cataskplantemplate.cataskplantemplateresult');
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
export default CaTaskPlanTemplateController;
