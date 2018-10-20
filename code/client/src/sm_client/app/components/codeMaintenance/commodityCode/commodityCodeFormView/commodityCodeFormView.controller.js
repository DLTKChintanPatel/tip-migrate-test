// LINT_TAG CDB4C0AB6C711A6AAD0C8986734634D54766DEA12F162B118D4C4460A1F57D51
'use strict';
import CommodityCodeController from '../commodityCode.controller'

class CommodityCodeFormViewController extends CommodityCodeController {
    constructor(commodityCodeFormViewService, dataService, $state, commoditycodedomain, $stateParams, $q, $scope, $location, $timeout, commoditycodeservice) {
        super(commodityCodeFormViewService, dataService, $state, commoditycodedomain, $stateParams, $q, $scope)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.commodityCodeFormViewService = commodityCodeFormViewService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.commodityCodeService = commoditycodeservice;
        this.domain = commoditycodedomain;
        this.warningMessOkClickAction = null;

        this.record = {};
        if(this.domain.currentSelectedRecord && this.domain.recordEdited == false){
            this.record = angular.copy(this.domain.currentSelectedRecord);
        }

        if(this.domain.recordEdited){
            this.record = {
                businessUnit: this.userData.businessUnit,
                opportunityCount: 1
            }
        }

        let self = this;

        $scope.$on( 'RECORD_CHANGED', function ( ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        } );
        $scope.$on( 'SAVE_DATA', function ( ) {
            if(self.record.commRefNum && self.record.commRefNum != ""){
                self.saveData(self.record);
            }else{
                self.warningMessage = self.vari[0].ENTER_COMMODITY_CODE;
                self.warningMessOkClickAction = () => {
                    setTimeout(() => { $('#commRefNum').focus(); }, 500);
                };
                angular.element('#warningMessCommodityCodeFormView').modal('show');
            }
        } );
        $scope.$on( 'CANCEL_DATA', function ( ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        } );
        $scope.$on( 'CREATE_DATA', function ( ) {
            self.record = [];
            self.record = {
                businessUnit: self.userData.businessUnit,
                opportunityCount: 1
            }
        } );
        $scope.$on( 'DELETE_DATA', function ( ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        } );
        
        $scope.$on( '$stateChangeStart', function ( event ) {
            if ( self.domain.recordEdited ) {
                event.preventDefault();
                self.warningMessage = self.vari[0].SAVE_DATA_WARNING;
                angular.element('#warningMessCommodityCodeFormView').modal('show');
            }
            // transitionTo() promise will be rejected with
            // a 'transition prevented' error
        } );
    }

    warningMessOkClick() {
        let action = this.warningMessOkClickAction;
        this.warningMessOkClickAction = null;
        if(action) {
            action();
        }
    }

    opportunityCountIsBlurred () {
        if(this.record.opportunityCount === null) {
            this.record.opportunityCount = 1;
        }
    }
}

export default CommodityCodeFormViewController;
