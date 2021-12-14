// LINT_TAG 1C703EA1CA64A7642D839F1E8A40F12A4B1700871723FBEE4BDBBB0CC7D9ADC5
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import ComponentController from '../../../../components.controller';
import GridController from '../../../../grid/grid.controller';

class NcTaskPlanTemplateController extends ComponentController {
    constructor(name, dataService, nctaskplantemplatedomain, nctaskplantemplateservice, $state, $stateParams, $q, $scope, $timeout) {
        super(name, dataService, $state, $q, $scope, nctaskplantemplatedomain);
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
            this.setRecord(this.domain.templateNameList[this.domain.selectedTemplateNameIndex]);
        }
    }

    nextRecord() {
        if (this.domain.templateNameList && this.domain.templateNameList.length > 1 && this.domain.selectedTemplateNameIndex < this.domain.templateNameList.length - 1) {
            this.domain.selectedTemplateNameIndex++;
            this.setRecord(this.domain.templateNameList[this.domain.selectedTemplateNameIndex]);
        }
    }

    firstRecord() {
        if (this.domain.templateNameList && this.domain.templateNameList.length > 1) {
            this.domain.selectedTemplateNameIndex = 0;
            this.setRecord(this.domain.templateNameList[this.domain.selectedTemplateNameIndex]);
        }
    }

    lastRecord() {
        if (this.domain.templateNameList && this.domain.templateNameList.length > 1) {
            this.domain.selectedTemplateNameIndex = this.domain.templateNameList.length - 1;
            this.setRecord(this.domain.templateNameList[this.domain.selectedTemplateNameIndex]);
        }
    }

    allowFirst() {
        let result = (this.domain.selectedTemplateNameIndex > 0 ? true : false);
        if (this.domain.recordEdited == true || this.domain.taskCodeDataEdited) {
            result = false;
        }
        return result;
    }

    allowPrev() {
        let result = (this.domain.selectedTemplateNameIndex > 0 ? true : false);
        if (this.domain.recordEdited == true || this.domain.taskCodeDataEdited) {
            result = false;
        }
        return result;
    }

    allowNext() {
        let result = false;
        if (this.domain.templateNameList) {
            result = (this.domain.selectedTemplateNameIndex < (this.domain.templateNameList.length - 1) ? true : false);
            if (this.domain.recordEdited == true || this.domain.taskCodeDataEdited) {
                result = false;
            }
        }
        return result;
    }

    allowLast() {
        let result = false;
        if (this.domain.templateNameList) {
            result = (this.domain.selectedTemplateNameIndex < (this.domain.templateNameList.length - 1) ? true : false);
            if (this.domain.recordEdited == true || this.domain.taskCodeDataEdited) {
                result = false;
            }
        }
        return result;
    }

    setRecord(record) {
        this.domain.selectedTemplateName = record;
        this.getTemplateNameData(this.domain.selectedTemplateName);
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

    removeFromGrid() {
        this.domain.templateNameList.splice(this.domain.selectedTemplateNameIndex, 1);
        let deleteIndex = this.findIndexFromList(this.domain.originalGridData, this.domain.selectedTemplateName, 'ncTaskPlanTemplateUppPk');
        if (deleteIndex >= 0) {
            this.domain.originalGridData.splice(deleteIndex, 1);
            if (this.domain.templateNameList.length == 0) {
                this.domain.selectedTemplateNameIndex = 0;
                this.domain.selectedTemplateName = null;
            } else if (this.domain.selectedTemplateNameIndex == this.domain.templateNameList.length) {
                this.domain.selectedTemplateNameIndex--;
            }
        }
    }
}
export default NcTaskPlanTemplateController;