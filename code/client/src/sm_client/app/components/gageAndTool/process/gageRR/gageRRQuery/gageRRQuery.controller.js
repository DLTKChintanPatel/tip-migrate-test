// LINT_TAG D39104778586E8A0307B8DB9DA0B3DF6725A3363237859C1EA70AABBB75A06DC
'use strict';
import $log from 'hlog';
import GageRRController from '../gageRR.controller';
import { openPartNumberFindForm } from '../../../../common/partNumberFindForm/partNumberFindForm.controller';
import { openCustomerFindForm } from '../../../../common/customerFindForm/customerFindForm.controller';
import { openAssetNumberFindForm } from '../../../../common/assetNumberFindForm/assetNumberFindForm.controller';
import { openAssetFamilyFindForm } from '../../../../common/assetFamilyFindForm/assetFamilyFindForm.controller';

class GageRRQueryController extends GageRRController {
    constructor(gageRRQueryService, dataService, $state, gagerrdomain, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService) {
        super('gageRRQuery', dataService, gagerrdomain, gageRRQueryService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.fromState = $stateParams.fromState;
        this.gageRRQueryService = gageRRQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        if ($stateParams && $stateParams.accessType) {
            this.domain.accessType = $stateParams.accessType;
        }
        this.userData = this.dataService.getUser().getUserData();
        this.partNumberMRUValues = this.dataService.getMRUList("partNumberMRU");
        this.customerNumberMRUValues = this.dataService.getMRUList("customerNumberMRU");
        var self = this;

        $scope.$on( 'tip:logout', () => {
            $log.info("gageRRQuery tip:logout");
            self.removeOrAddListeners(false);
            var doLogout = self.cleanup("tip:logout");
            if ( angular.isUndefined(doLogout) ) {
                doLogout = true;
            }
            if (doLogout) {
                self.logout(true);
            } else {
                self.springlogout();
            }
        });

        $scope.$on('LANGUAGE_READY', function (event, arg) {
            this.vari = this.dataService.returnLanguage();
        }, this);

        if (!this.$state.previousState.name.includes('gagerr')) {
            this.initializeVariables();
        }

        this.domain.setCurrentGridResults(this.domain.gageRRGridData);
    }

    initializeVariables() {
        this.domain.queryObject.session = null;
        this.domain.queryObject.customer = "";
        this.domain.queryObject.partNumber = "";
        this.domain.queryObject.nominal = null;
        this.domain.queryObject.tolerancePlus = null;
        this.domain.queryObject.toleranceMinus = null;
        this.domain.queryObject.gageNumber = "";
        this.domain.queryObject.dateStartedFrom = null;
        this.domain.queryObject.dateStartedTo = null;
        this.domain.queryObject.performedBy = "";
        this.domain.queryObject.toolFamily = "";
    }

    performQuery() {
        if (this.domain.queryObject.partNumber) {
            this.dataService.addMRUEntry('partNumberMRU', this.domain.queryObject.partNumber);
        } 
        if (this.domain.queryObject.customer) {
            this.dataService.addMRUEntry('customerNumberMRU', this.domain.queryObject.customer);
        }
        let params = {
            "businessUnit":    this.userData.businessUnit,
            "session":         this.domain.queryObject.session,
            "customer":        this.domain.queryObject.customer,
            "partNumber":      this.domain.queryObject.partNumber,
            "nominal":         this.domain.queryObject.nominal,
            "tolerancePlus":   this.domain.queryObject.tolerancePlus,
            "toleranceMinus":  this.domain.queryObject.toleranceMinus,
            "gageNumber":      this.domain.queryObject.gageNumber,
            "performedBy":     this.domain.queryObject.performedBy,
            "toolFamily":      this.domain.queryObject.toolFamily,
            "dateStartedFrom": this.domain.queryObject.dateStartedFrom ? this.dateToFrmtDate(this.domain.queryObject.dateStartedFrom) : this.domain.queryObject.dateStartedFrom,
            "dateStartedTo":   this.domain.queryObject.dateStartedTo ? this.dateToFrmtDate(this.domain.queryObject.dateStartedTo) : this.domain.queryObject.dateStartedTo,
        };
        let self = this;
        this.gageRRQueryService.getGageRrQueryResult(params).then(data =>{
            $log.info("getGageRrQueryResult: ", data);
            if (data.message && !self.isMessageTypeInfo(data.message, data.messageType, self.dialogBoxService)) {
                let warningMessage = self.getVariMessage(data.message);
                self.dialogBoxService.show(warningMessage, self.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.clear();
                this.domain.gageRRGridData = data.gageRRAnalysisList || [];
                this.$state.go( 'app.gagerr.gagerrlist' );
            }
        });
    }

    clearScreen() {
        this.initializeVariables();
    }

    openPartNumberFindFormModal() {
        openPartNumberFindForm(this, true);
    }

    partNumberFindFormGridClickOK(selectedRows) {
        angular.element( '#partNumberQuery' ).modal( 'hide' );
        if (selectedRows && selectedRows.length > 0) {
            this.domain.queryObject.partNumber = selectedRows[0].partNumber;
        }
    }

    openCustomerFindFormModal() {
        angular.element("#customerQuery").modal("show");
        openCustomerFindForm(this, null);
    }

    customerFindFormGridClickOK(selectedListRows) {
        angular.element("#customerQuery").modal("hide");
        if (selectedListRows && selectedListRows.length > 0) {
            this.domain.queryObject.customer = selectedListRows[0].customer;
        }
    }

    openAssetNumberFindFormModal() {
        angular.element("#assetNumberQuery").modal("show");
        let gtData = {
            "gtype":         this.userData.gtData.gtype,
            "stockRoom":     this.userData.gtData.stockRoom,
            "stockRoomList": this.userData.gtData.stockRoomList,
            "readOnly":      true
        };
        openAssetNumberFindForm(this, false, gtData, null);
    }

    assetNumberFindFormGridClickOK(selectedRows) {
        angular.element('#assetNumberQuery').modal("hide");
        if (selectedRows && selectedRows.length > 0) {
            this.domain.queryObject.gageNumber = selectedRows[0].toolNum;
        }
    }

    openAssetFamilyFindFormModal() {
        angular.element("#assetFamilyQuery").modal("show");
        openAssetFamilyFindForm(this, false);
    }

    assetFamilyFindFormGridClickOK(selectedRows) {
        angular.element('#assetFamilyQuery').modal("hide");
        if (selectedRows && selectedRows.length > 0) {
            this.domain.queryObject.toolFamily = selectedRows[0].toolFamily;
        }
    }

    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                $log.info( "goingtostate=", super.getGoingToState() );
                if (this.domain.dataChanged && !super.getGoingToState().includes("gagerr") ) {
                    event.preventDefault();
                    let warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    this.dialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
                doLogout = false;
                break;
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler":
                super.cleanup("unloadHandler");
                break;
            case "tip:logout":
                $log.info( "unloadHandler" );
                doLogout = false;
                break;
        }
        return doLogout;
    }
}

export default GageRRQueryController;
