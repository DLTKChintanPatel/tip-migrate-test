// LINT_TAG 26C9B55B0A261DBC9D8709F228E994E306BE027B37CD813967CE28D1BF2A55F6
'use strict';
import $log from 'hlog';
import ComponentController from '../components.controller';

class GtProcessController extends ComponentController {
    // constructor(name, dataService, $state, $stateParams, $q, doSync, $scope) {
    //     super(name, dataService, $state, $q, $scope);
    constructor(name, dataService, gtprocessdomain, gtprocessservice, $state, $stateParams, $q, $scope, $timeout) {
        super(name, dataService, $state, $q, $scope);
        this.name = "gtProcess";
        this.dataService = dataService;
        this.domain = gtprocessdomain;
        this.gtProcessService = gtprocessservice;
        this.$stateParams = $stateParams;
        this.timeout = $timeout;
        this.vari = this.dataService.returnLanguage();
        this.userData = this.dataService.getUser().getUserData();
        $log.info("userData: ", this.userData);
        this.calibrationTypeList = [
            { "id": 'I', "name": this.vari[0].INSPECTION_CALIBRATION },
            { "id": 'N', "name": this.vari[0].NEW_ARTICLE },
        ]

        this.activate();
    }

    activate() {
        super.activate();
        this.getGtType();
    }

    getGtType() {
        let params = {
            gtType: this.userData.gtData.gtype,
            businessUnit: this.userData.businessUnit
        }
        return this.dataService.getGtType(params)
            .then(data => {
                data = angular.copy(data.data);
                if (data.message) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element('#gtWarn').modal('show');
                } else {
                    this.domain.gtType = data.gtType;
                }
            })
    }

    canInitiate() {
        return (this.domain && this.domain.gtSelectRow && this.domain.gtSelectRow.toolNum && this.domain.gtSelectRow.inspStatus == 'W')
    }

    initiate() {
        this.assetNumber = this.domain.gtSelectRow.toolNum;
        this.dynamicPrefixType = this.calibrationTypeList.find(x => x.id === 'I');
        this.initModalLabel = this.vari[0].SET_DYNAMIC_PARAMETERS.replace( "%1%", this.domain.gtType.calScreenDesc? this.domain.gtType.calScreenDesc : "" );
        this.typeLabel = (this.domain.gtType.calScreenDesc? this.domain.gtType.calScreenDesc + " " : "") + this.vari[0].TYPE;
        angular.element('#initModal').modal('show');
    }

    initOkClick() {
        angular.element('#initModal').modal('hide');
        let params = {
            isInit : true,
            processInit: {
                toolsType : this.dynamicPrefixType,
                temperature: this.temperature,
                humidity: this.humidity,
                assetNumber: this.assetNumber
            }
        }
        this.dataService.saveUpdateGtProcess(params).then( data => {
            data = data.data;
            if (data.message) {
                this.warningMessage = this.getVariMessage(data.message);
                angular.element('#gtWarn').modal('show');
            } else {
                this.domain.toolCriteria = data.data.toolCriteria;
                this.navigateToState('app.gtprocess.gtprocesstoolcriteria');
            }
        });
    }

    navigateToState(stateName, params, reloadPage) {
        if (reloadPage) {
            this.$state.go(stateName, params, { "reload": stateName });
        } else {
            this.$state.go(stateName, params);
        }
    }

}

export default GtProcessController;