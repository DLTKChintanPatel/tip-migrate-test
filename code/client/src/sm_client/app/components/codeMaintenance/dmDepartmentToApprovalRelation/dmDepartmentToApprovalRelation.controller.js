// LINT_TAG 2A5D17C1F4CA6E6ED4F960817E3FECAD39C00ADA970FF36553893D143790F3E0
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import ComponentController from '../../components.controller';
import GridController from '../../grid/grid.controller';

class DMDepartmentToApprovalRelationController extends ComponentController {
    constructor(name, dataService, dmdepartmenttoapprovalrelationdomain, dmdepartmenttoapprovalrelationservice, $state, $stateParams, $q, $scope, $timeout) {
        super(name, dataService, $state, $q, $scope);
        this.domain = dmdepartmenttoapprovalrelationdomain;
        this.dmdepartmenttoapprovalrelationservice = dmdepartmenttoapprovalrelationservice;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.Scope = $scope;
        this.vari = this.dataService.returnLanguage();

        // if ( this.userData.menuAccessMap.NCfrmNcProgramToLogin199.accessType == "V" || !this.userData.menuAccessMap.NCfrmNcProgramToLogin199.accessType ) {
        //     this.domain.screenIsViewOnly = true;
        // }
        if (this.userData.menuAccessMap.DMfrmDepartmentToApproval657) {
            if (this.userData.menuAccessMap.DMfrmDepartmentToApproval657.accessType == "E") {
                this.domain.viewOnly = false;
                this.domain.createNewDisable = false;
            } else if (this.userData.menuAccessMap.DMfrmDepartmentToApproval657.accessType == "V") {
                this.domain.viewOnly = true;
                this.domain.createNewDisable = true;
            }
        }
    }

    getProgramData(programData, onClick) {
        let params = {
            businessUnit: this.userData.businessUnit,
            programCode: programData.programCode,
        }
        this.dataService.getProgramNcrApprovalData(params)
            .then(data => {
                $log.info('programNcrApprovalData: ', data);
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element('#generalProgramNcrApprovalWarningModal').modal('show');
                }
                else {
                    if(data.data.programNcrApprovalData){
                        this.domain.programCodeNcrApprovalData = data.data.programNcrApprovalData;
                    }else{
                        this.domain.programCodeNcrApprovalData = [];
                    }
                    
                    if (onClick) {
                        this.navigateToResultRelTab();
                    } else {
                        this.Scope.$broadcast('PROGRAM_CODE_CHANGED');
                    }

                }
            });
    }

    navigateToListTab() {
        this.$state.go('app.dmdepartmenttoapprovalrelation.dmdepartmenttoapprovalrelationlist');
    }

    navigateToResultRelTab() {
        this.$state.go('app.dmdepartmenttoapprovalrelation.dmdepartmenttoapprovalrelationformview');
    }
    
    //navigation
    prevRecord() {
        if (this.domain.programCodeList && this.domain.programCodeList.length > 1 && this.domain.selectedProgramIndex > 0) {
            this.domain.selectedProgramIndex--;
            this.domain.selectedProgram = this.domain.programCodeList[this.domain.selectedProgramIndex]
            this.getProgramData(this.domain.selectedProgram)
        }
    }

    nextRecord() {
        if (this.domain.programCodeList && this.domain.programCodeList.length > 1 && this.domain.selectedProgramIndex < this.domain.programCodeList.length - 1) {
            this.domain.selectedProgramIndex++;
            this.domain.selectedProgram = this.domain.programCodeList[this.domain.selectedProgramIndex]
            this.getProgramData(this.domain.selectedProgram)
        }

    }

    firstRecord() {
        if (this.domain.programCodeList && this.domain.programCodeList.length > 1) {
            this.domain.selectedProgramIndex = 0;
            this.domain.selectedProgram = this.domain.programCodeList[this.domain.selectedProgramIndex]
            this.getProgramData(this.domain.selectedProgram)
        }

    }

    lastRecord() {
        if (this.domain.programCodeList && this.domain.programCodeList.length > 1) {
            this.domain.selectedProgramIndex = this.domain.programCodeList.length - 1;
            this.domain.selectedProgram = this.domain.programCodeList[this.domain.selectedProgramIndex]
            this.getProgramData(this.domain.selectedProgram)
        }
    }

    allowFirst() {
        let result = (this.domain.selectedProgramIndex > 0 ? true : false);
        if (this.domain.recordEdited == true) {
            result = false;
        }
        return result;
    }

    allowPrev() {
        let result = (this.domain.selectedProgramIndex > 0 ? true : false);
        if (this.domain.recordEdited == true) {
            result = false;
        }
        return result;
    }

    allowNext() {
        let result = false;
        if (this.domain.programCodeList) {
            result = (this.domain.selectedProgramIndex < (this.domain.programCodeList.length - 1) ? true : false);
            if (this.domain.recordEdited == true) {
                result = false;
            }
        }
        return result;
    }

    allowLast() {
        let result = false;
        if (this.domain.programCodeList) {
            result = (this.domain.selectedProgramIndex < (this.domain.programCodeList.length - 1) ? true : false);
            if (this.domain.recordEdited == true) {
                result = false;
            }
        }
        return result;
    }
}
export default DMDepartmentToApprovalRelationController;