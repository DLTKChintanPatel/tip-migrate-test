// LINT_TAG F60C9D06D3F8AFD292F1003F93BC46F03D62EEB8DBFD9F658685E7015168AE06
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import ComponentController from '../../components.controller';
//import GridController from '../../../grid/grid.controller';

class DMTaskPlanTemplateController extends ComponentController {
    constructor(name, dataService, dmtaskplantemplatedomain, dmtaskplantemplateservice, $state, $stateParams, $q, $scope, $timeout) {
        super(name, dataService, $state, $q, $scope);
        this.domain = dmtaskplantemplatedomain;
        this.dmtaskplantemplateservice = dmtaskplantemplateservice;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.Scope = $scope;
        this.vari = this.dataService.returnLanguage();

        // if ( this.userData.menuAccessMap.NCfrmNcTaskPlanTemplates199.accessType == "V" || !this.userData.menuAccessMap.NCfrmNcTaskPlanTemplates199.accessType ) {
        //     this.domain.screenIsViewOnly = true;
        // }
        if (this.userData.menuAccessMap.DMfrmGTaskPlanTemplates657) {
            if (this.userData.menuAccessMap.DMfrmGTaskPlanTemplates657.accessType == "E") {
                this.domain.viewOnly = false;
                this.domain.createNewDisable = false;
            } else if (this.userData.menuAccessMap.DMfrmGTaskPlanTemplates657.accessType == "V") {
                this.domain.viewOnly = true;
                this.domain.createNewDisable = true;
            }
        }
    }

    getTemplateNameData(templateNameData, onClick) {
        let params = {
            businessUnit: this.domain.selectedTemplateName.businessUnit,
            templateULSN: this.domain.selectedTemplateName.templateULSN,
            rstatus: "A",
            templateName: this.domain.selectedTemplateName.templateName
        }
        this.dataService.getGTaskPlanTemplate(params)
            .then(data => {
                $log.info('getGTaskPlanTemplate: ', data);
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element('#generalTaskPlanWarningModal').modal('show');
                }
                else {
                    this.domain.taskPlanTemplateNameData = data.data.gtaskPlanTemplateUpper[0].gtaskPlanTemplateLower;
                    if (onClick) {
                        this.navigateToResultTab();
                    } else {
                        this.Scope.$broadcast('TEMPLATE_NAME_CHANGED');
                    }

                }
            });
    }

    navigateToListTab() {
        this.$state.go('app.dmtaskplantemplate.dmtaskplantemplatelist');
    }

    navigateToResultTab() {
        this.$state.go('app.dmtaskplantemplate.dmtaskplantemplateresult');
    }
    
    //navigation
    prevRecord() {
        if (this.domain.templateNameList && this.domain.templateNameList.length > 1 && this.domain.selectedTemplateNameIndex > 0) {
            this.domain.selectedTemplateNameIndex--;
            this.domain.selectedTemplateName = this.domain.templateNameList[this.domain.selectedTemplateNameIndex]
            this.getTemplateNameData(this.domain.selectedTemplateName)
        }
    }

    nextRecord() {
        if (this.domain.templateNameList && this.domain.templateNameList.length > 1 && this.domain.selectedTemplateNameIndex < this.domain.templateNameList.length - 1) {
            this.domain.selectedTemplateNameIndex++;
            this.domain.selectedTemplateName = this.domain.templateNameList[this.domain.selectedTemplateNameIndex]
            this.getTemplateNameData(this.domain.selectedTemplateName)
        }

    }

    firstRecord() {
        if (this.domain.templateNameList && this.domain.templateNameList.length > 1) {
            this.domain.selectedTemplateNameIndex = 0;
            this.domain.selectedTemplateName = this.domain.templateNameList[this.domain.selectedTemplateNameIndex]
            this.getTemplateNameData(this.domain.selectedTemplateName)
        }

    }

    lastRecord() {
        if (this.domain.templateNameList && this.domain.templateNameList.length > 1) {
            this.domain.selectedTemplateNameIndex = this.domain.templateNameList.length - 1;
            this.domain.selectedTemplateName = this.domain.templateNameList[this.domain.selectedTemplateNameIndex]
            this.getTemplateNameData(this.domain.selectedTemplateName)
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

    addTemplateNameData(){
        this.Scope.$broadcast('ADD_NEW_TEMPLATE');
        this.domain.disabledNavigationBar = true;
        this.domain.addNewTemplate = true;
        this.navigateToResultTab();
    }

    saveTemplateNameData(){
        this.Scope.$broadcast('SAVE_NEW_TEMPLATE');
    }

    templateCancelChanges(){
        this.Scope.$broadcast('CANCEL_NEW_TEMPLATE');
    }

    deleteTemplateNameData(){
        this.Scope.$broadcast('DELETE_NEW_TEMPLATE');
    }

}
export default DMTaskPlanTemplateController;