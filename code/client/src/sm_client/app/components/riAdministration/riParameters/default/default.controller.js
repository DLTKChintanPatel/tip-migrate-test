// LINT_TAG 890CB157D2FC597ED6E8E7081AD52BD436B61CE89F209CEAC0A9D66A20813DE4
'use strict';
import $log from 'hlog';
import RiParametersController from '../riParameters.controller';

class DefaultController extends RiParametersController {
    constructor(defaultService, dataService, $state, riParametersDomain, $stateParams, $q, $scope, $location, $timeout, riParametersService, messageDialogBoxService) {
        super("default", riParametersService, dataService, $state, riParametersDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.defaultService = defaultService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.riParametersService = riParametersService;

        let self = this;

        $scope.$on('RI_SETUP_LOADED', () => {
            this.loadOptions();
        });
        this.loadOptions();
    }

    loadOptions() {
        this.inspTypeDfltOptions = [
            { "type": 'F', "label": this.vari[0].INSP_FIRST_ARTICLE },
            { "type": 'L', "label": this.vari[0].INSP_LOT_BY_LOT },
            { "type": 'P', "label": this.vari[0].INSP_PERIODIC },
            { "type": 'E', "label": this.vari[0].INSP_ENGINEERING }
        ];
        this.recOrPartPriorOptions = [
            { "type": 'R', "label": this.vari[0].PRIORITY_RECEIVER },
            { "type": 'P', "label": this.vari[0].PRIORITY_PART_NUMBER },
            { "type": 'N', "label": this.vari[0].PRIORITY_NONE }
        ];
        this.sampMthdDfltOptions = angular.copy(this.domain.methodList.map(method => {
            return {
                "label":  method.planCode + ' - ' + method.planName,
                "method": method.planCode
            };
        }));
        this.sampMthdDfltOptions.sort((a, b) => (a.label > b.label) ? 1 : -1);
        this.inspLevelDfltOptions = angular.copy(this.domain.inspectionLevelList
            .filter(level => (['F', '1916', 'Z14', '%'].indexOf(this.domain.currentSelectedRevision.sampMthdDflt) < 0) ||
                (level.planCode == this.domain.currentSelectedRevision.sampMthdDflt))
            .map(level => {
                return {
                    "label": level.inspectionLevel + ' - ' + level.inspLevelName,
                    "level": level.inspectionLevel
                };
            }));
        this.inspLevelDfltOptions.sort((a, b) => (a.label > b.label) ? 1 : -1);
        this.asSampMthdDfltOptions = angular.copy(this.domain.methodList.map(method => {
            return {
                "label":  method.planCode + ' - ' + method.planName,
                "method": method.planCode
            };
        }));
        this.asSampMthdDfltOptions.sort((a, b) => (a.label > b.label) ? 1 : -1);
        this.riDfltInspLevelOptions = angular.copy(this.domain.inspectionLevelList
            .filter(level => (['F', '1916', 'Z14', '%'].indexOf(this.domain.currentSelectedRevision.asSampMthdDflt) < 0) ||
                (level.planCode == this.domain.currentSelectedRevision.asSampMthdDflt))
            .map(level => {
                return {
                    "label": level.inspectionLevel + ' - ' + level.inspLevelName,
                    "level": level.inspectionLevel
                };
            }));
        this.riDfltInspLevelOptions.sort((a, b) => (a.label > b.label) ? 1 : -1);
        this.getAqlSampleListByPlanCode();
        this.getAsAqlSampleListByPlanCode();
    }

    changeSampleMethod() {
        this.getAqlSampleListByPlanCode();
        this.inspLevelDfltOptions = angular.copy(this.domain.inspectionLevelList
            .filter(level => (['F', '1916', 'Z14', '%'].indexOf(this.domain.currentSelectedRevision.sampMthdDflt) < 0) ||
                (level.planCode == this.domain.currentSelectedRevision.sampMthdDflt))
            .map(level => {
                return {
                    "label": level.inspectionLevel + ' - ' + level.inspLevelName,
                    "level": level.inspectionLevel
                };
            }));
        this.valueChanged();
    }

    changeAsSampleMethod() {
        this.getAsAqlSampleListByPlanCode();
        this.riDfltInspLevelOptions = angular.copy(this.domain.inspectionLevelList
            .filter(level => (['F', '1916', 'Z14', '%'].indexOf(this.domain.currentSelectedRevision.asSampMthdDflt) < 0) ||
                (level.planCode == this.domain.currentSelectedRevision.asSampMthdDflt))
            .map(level => {
                return {
                    "label": level.inspectionLevel + ' - ' + level.inspLevelName,
                    "level": level.inspectionLevel
                };
            }));
        this.valueChanged();
    }

    getAqlSampleListByPlanCode () {
        if ( this.domain.currentSelectedRevision.sampMthdDflt ) {
            let params = {
                "businessUnit": this.userData.businessUnit,
                "planCode":     this.domain.currentSelectedRevision.sampMthdDflt
            };
            this.defaultService.getAqlSampleList( params ).then( data =>{
                if ( data.message ) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX_OK);
                    this.aqlArrayList = [];
                } else {
                    let initAqlArrayList = [];
                    for (let item of data.aqlSampleList) {
                        if (initAqlArrayList.indexOf(item.aql) == -1) {
                            initAqlArrayList.push(item.aql);
                        }
                    }
                    let index = 0;
                    this.aqlArrayList = [];
                    for (let item of initAqlArrayList) {
                        this.aqlArrayList.push({
                            "aql":   item,
                            "order": index++
                        });
                    }
                }
            } );
        } else {
            this.aqlArrayList = [];
        }
    }

    getAsAqlSampleListByPlanCode () {
        if ( this.domain.currentSelectedRevision.asSampMthdDflt ) {
            let params = {
                "businessUnit": this.userData.businessUnit,
                "planCode":     this.domain.currentSelectedRevision.asSampMthdDflt
            };
            this.defaultService.getAqlSampleList( params ).then( data =>{
                if ( data.message ) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX_OK);
                    this.asAqlArrayList = [];
                } else {
                    let initAqlArrayList = [];
                    for (let item of data.aqlSampleList) {
                        if (initAqlArrayList.indexOf(item.aql) == -1) {
                            initAqlArrayList.push(item.aql);
                        }
                    }
                    let index = 0;
                    this.asAqlArrayList = [];
                    for (let item of initAqlArrayList) {
                        this.asAqlArrayList.push({
                            "aql":   item,
                            "order": index++
                        });
                    }
                }
            } );
        } else {
            this.asAqlArrayList = [];
        }
    }
}

export default DefaultController;
