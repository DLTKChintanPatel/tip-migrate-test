// LINT_TAG CF04E91AF83CAE75AEEC7D670DC0DC064EB530347DD5276369B57C98D001006E
'use strict';
import CommodityCodeController from '../commodityCode.controller';

class CommodityCodeFormViewController extends CommodityCodeController {
    constructor(commodityCodeFormViewService, dataService, $state, commoditycodedomain, $stateParams, $q, $scope, $compile, $location, $timeout, commoditycodeservice, messageDialogBoxService) {
        super(commodityCodeFormViewService, dataService, $state, commoditycodedomain, $stateParams, $q, $scope, $compile, messageDialogBoxService);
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
        if (this.domain.currentSelectedRecord && this.domain.recordEdited == false) {
            this.record = angular.copy(this.domain.currentSelectedRecord);
        }

        if (this.domain.recordEdited) {
            this.record = {
                "businessUnit":     this.userData.businessUnit,
                "opportunityCount": 1
            };
        }

        let self = this;

        $scope.$on( 'RECORD_CHANGED', function ( ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        } );
        $scope.$on( 'SAVE_DATA', function ( ) {
            if (self.record.opportunityCount !== undefined && self.record.opportunityCount !== null) {
                if (self.record.commRefNum && self.record.commRefNum != "") {
                    self.saveData(self.record);
                } else {
                    self.warningMessage = self.vari[0].ENTER_COMMODITY_CODE;
                    self.warningMessOkClickAction = () => {
                        setTimeout(() => {
                            $('#commRefNum').focus();
                        }, 500);
                    };
                    angular.element('#warningMessCommodityCodeFormView').modal('show');
                }
            } else {
                self.warningMessage = self.vari[0].OPPORTUNITY_COUNT_MUST_BE_A_NUMBER;
                self.warningMessOkClickAction = () => {
                    setTimeout(() => {
                        $('#opportunityCount').focus();
                    }, 500);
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
                "businessUnit":     self.userData.businessUnit,
                "opportunityCount": 1
            };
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
        if (action) {
            action();
        }
    }

    opportunityCountIsBlurred () {
        if (this.record.opportunityCount === null) {
            this.record.opportunityCount = 1;
        }
    }
}

export default CommodityCodeFormViewController;
