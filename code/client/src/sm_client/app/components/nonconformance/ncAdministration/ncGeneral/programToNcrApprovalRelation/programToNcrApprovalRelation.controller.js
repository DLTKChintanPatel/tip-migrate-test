// LINT_TAG E0CDA1529871E59C2ED40DF36BB6466AD5E49132674198010912C70B7A91060
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import ComponentController from '../../../../components.controller';
import GridController from '../../../../grid/grid.controller';

class ProgramToNcrApprovalRelationController extends ComponentController {
    constructor(name, dataService, programtoncrapprovalrelationdomain, programtoncrapprovalrelationservice, $state, $stateParams, $q, $scope, $timeout) {
        super(name, dataService, $state, $q, $scope);
        this.domain = programtoncrapprovalrelationdomain;
        this.programtoncrapprovalrelationservice = programtoncrapprovalrelationservice;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.Scope = $scope;
        this.vari = this.dataService.returnLanguage();

        if ( this.userData.menuAccessMap.NCfrmNcProgramToLogin199.accessType == "V" || !this.userData.menuAccessMap.NCfrmNcProgramToLogin199.accessType ) {
            this.domain.screenIsViewOnly = true;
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
                    if(data.data.programCodeNcrApprovalData){
                        this.domain.programCodeNcrApprovalData = data.data.programCodeNcrApprovalData;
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
        this.$state.go('app.programtoncrapprovalrelation.programtoncrapprovalrelationlist');
    }

    navigateToResultRelTab() {
        this.$state.go('app.programtoncrapprovalrelation.programtoncrapprovalrelationresult');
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
export default ProgramToNcrApprovalRelationController;