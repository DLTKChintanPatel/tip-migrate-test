// LINT_TAG 2BD6213B7D2777519256AF5743239B0636E7EA37D16479E5399E36CA69740091
'use strict';
import $log from 'hlog';
import ComponentController from './../../components.controller';

class LoginIdController extends ComponentController {
    constructor ( name, dataService, loginIdDomain, loginIdService, $state, $stateParams, $q, $scope, $timeout ) {
        super( name, dataService, $state, $q, $scope );
        this.domain = loginIdDomain;
        this.Scope = $scope;
        this.$stateParams = $stateParams;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.loginIdService = loginIdService;
        this.vari = this.dataService.returnLanguage();

        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }

        $scope.$on('tip:logout', (event) => {
            $log.info("LoginIdController tip:logout");
            this.removeOrAddListeners(false);
            var doLogout = this.cleanup("tip:logout");
            if ( angular.isUndefined(doLogout) ) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });

    }

    firstRecord() {

    }

    prevRecord() {

    }

    nextRecord() {

    }

    lastRecord() {

    }

    createNewLoginId() {
        this.domain.currentSelectedLoginIdDetail = {
            dfltBusinessUnit: this.userData.businessUnit,
            chgPwNextLoginValue: false,
            receiveAmEmailValue: false,
            receiveCaEmailValue: false,
            receiveChEmailValue: false,
            receiveDmEmailValue: false,
            receiveNcEmailValue: false,
            receiveRiEmailValue: false,
            receiveSprEmailValue: false,
            receiveTmEmailValue: false,
            receiveGtEmailValue: false,
            rStatus: "A"
        }
        this.domain.isCreatingNew = true;
        this.$state.go("app.accesscontrol.loginid.loginiddetails");
    }

    saveData() {
        this.domain.currentSelectedLoginIdDetail.chgPwNextLogin = this.domain.currentSelectedLoginIdDetail.chgPwNextLoginValue == true ? 'T' : 'F'
        this.domain.currentSelectedLoginIdDetail.receiveAmEmail = this.domain.currentSelectedLoginIdDetail.receiveAmEmailValue == true ? 'T' : 'F'
        this.domain.currentSelectedLoginIdDetail.receiveCaEmail = this.domain.currentSelectedLoginIdDetail.receiveCaEmailValue == true ? 'T' : 'F'
        this.domain.currentSelectedLoginIdDetail.receiveChEmail = this.domain.currentSelectedLoginIdDetail.receiveChEmailValue == true ? 'T' : 'F'
        this.domain.currentSelectedLoginIdDetail.receiveDmEmail = this.domain.currentSelectedLoginIdDetail.receiveDmEmailValue == true ? 'T' : 'F'
        this.domain.currentSelectedLoginIdDetail.receiveNcEmail = this.domain.currentSelectedLoginIdDetail.receiveNcEmailValue == true ? 'T' : 'F'
        this.domain.currentSelectedLoginIdDetail.receiveRiEmail = this.domain.currentSelectedLoginIdDetail.receiveRiEmailValue == true ? 'T' : 'F'
        this.domain.currentSelectedLoginIdDetail.receiveSprEmail = this.domain.currentSelectedLoginIdDetail.receiveSprEmailValue == true ? 'T' : 'F'
        this.domain.currentSelectedLoginIdDetail.receiveTmEmail = this.domain.currentSelectedLoginIdDetail.receiveTmEmailValue == true ? 'T' : 'F'
        this.domain.currentSelectedLoginIdDetail.receiveGtEmail = this.domain.currentSelectedLoginIdDetail.receiveGtEmailValue == true ? 'T' : 'F'

        let param = {
            loginid: this.domain.currentSelectedLoginIdDetail.loginid,
            acIds: this.domain.currentSelectedLoginIdDetail,
            addedCountryCodeList: this.domain.addedCountryCodeList.length > 0 ? this.domain.addedCountryCodeList : null,
            deletedCountryCodeList: this.domain.deletedCountryCodeList.length > 0 ? this.domain.deletedCountryCodeList : null
        }

        if(this.domain.currentSelectedLoginIdDetail.loginid && this.domain.currentSelectedLoginIdDetail.dfltBusinessUnit) {
            let self = this;
            this.loginIdService.saveOrUpdateLoginId(param).then(data => {
                if(data.message) {
                    self.warningMessage = data.message;
                    angular.element("#loginIdModal").modal("show");
                } else {
                    self.domain.currentSelectedLoginIdDetail = data.acIds;
                    self.convertLoginIdDetailsData(self);
                    self.domain.preserveCurrentSelectedLoginIdDetail = angular.copy( self.domain.currentSelectedLoginIdDetail );
                    self.loadLoginIdCommentText(self);
                    self.domain.isEditMode = false;
                    this.domain.isCreatingNew = false;
                }
            })
        } else {
            this.warningMessage = "Please Enter Login Id and Default Business Unit";
            angular.element( "#loginIdModal" ).modal( "show" );
        }
        this.Scope.$broadcast('LOGIN_ID_SAVE_CHANGES');
        this.handleSupplierAccess();
    }

    deleteLoginId() {
        this.domain.currentLoginIdRStatus = this.domain.currentSelectedLoginIdRecord.rstatus;
        if(this.domain.currentSelectedLoginIdRecord != null && this.domain.currentSelectedLoginIdRecord.loginid) {
            let params = {
                loginid: this.domain.currentSelectedLoginIdRecord.loginid
            }
            let self = this;
            this.dataService.deleteLoginId(params).then(result => {
                let data = result.data;
                if(data.message) {
                    self.warningMessage = data.message;
                    angular.element("#loginIdModal").modal("show");
                } else {
                    self.domain.currentSelectedLoginIdDetail = data.acIds;
                    self.updateloginIdGridData()
                    self.Scope.$broadcast('LOAD_DATA_AGAIN');
                    self.warningMessage = "Successfuly Done";
                    angular.element("#loginIdModal").modal("show");
                }
            })
        }
    }

    updateloginIdGridData () {
        if ( this.domain.currentSelectedLoginIdDetail.revision > 1 ) {
            if ( this.domain.loginIdGridData && this.domain.loginIdGridData.length > 0 ) {
                let rowIndex = this.domain.loginIdGridData.indexOf( this.domain.currentSelectedLoginIdRecord );
                if ( rowIndex > -1 ) {
                    if ( this.domain.currentSelectedLoginIdDetail.rstatus != this.domain.currentLoginIdRStatus ) {
                        this.domain.loginIdGridData.splice( rowIndex, 1 );
                        if(this.domain.loginIdGridData.length == rowIndex && this.domain.loginIdGridData.length > 0) {
                            rowIndex = 0;
                        }
                        this.domain.currentSelectedLoginIdRecord = this.domain.loginIdGridData[rowIndex];
                    }
                } 
            }
            if ( this.domain.currentLoginIdGridResults && this.domain.currentLoginIdGridResults.length > 0 ) {
                let rowIndex = this.domain.currentLoginIdGridResults.indexOf( this.domain.currentSelectedLoginIdRecord );
                if ( rowIndex > -1 ) {
                    if ( this.domain.currentSelectedLoginIdDetail.rstatus != this.domain.currentLoginIdRStatus ) {
                        this.domain.currentLoginIdGridResults.splice( rowIndex, 1 );
                    }
                } 
            } 
        }
    }


    loadLoginIdCommentText(self) {
        if(self.domain.currentSelectedLoginIdDetail && self.domain.currentSelectedLoginIdDetail.commentsMtsn != null && self.domain.currentSelectedLoginIdDetail.commentsMtsn != 0) {
            let loginIdCommentTextParams = {
                "moduleType":   "SN",
                "rStatus":      "A",
                "mtsn":         self.domain.currentSelectedLoginIdDetail.commentsMtsn,
                "businessUnit": self.domain.currentSelectedLoginIdDetail.dfltBusinessUnit
            };

            self.loginIdService.getMemoText( loginIdCommentTextParams )
                .then( data => {
                    self.domain.currentSelectedLoginIdDetail.acIdsCommentTextUpdated = false;
                    self.domain.currentSelectedLoginIdDetail.acIdsCommentText = data.text;
                    self.domain.preserveCurrentSelectedLoginIdDetail.acIdsCommentText = data.text;
                } );
        }
    }

    cancelData() {
        this.domain.isEditMode = false;
        this.domain.isCreatingNew = false;
        this.Scope.$broadcast('CANCEL_EDIT_MODE');
    }

    setRecord(record){
        this.domain.currentSelectedLoginIdRecord = record;
        this.Scope.$broadcast('LOGIN_ID_RECORD_CHANGED');
    }

    handleSupplierAccess() {
        const supplierAccessPromises = [];

        if (this.domain.newSupplierAccessList && this.domain.newSupplierAccessList.length) {
            const supplierAccessSavePromise = this.loginIdService.addSupplierAccess(this.domain.newSupplierAccessList);
            supplierAccessPromises.push(supplierAccessSavePromise);
        }

        if (this.domain.deletedSupplierAccessList && this.domain.deletedSupplierAccessList.length) {
            const supplierAccessDeletePromise = this.loginIdService.deleteSupplierAccess(this.domain.deletedSupplierAccessList);
            supplierAccessPromises.push(supplierAccessDeletePromise);
        }

        this.domain.newSupplierAccessList = [];
        this.domain.deletedSupplierAccessList = [];

        return Promise
            .all(supplierAccessPromises)
            .then(() => {
                const needUpdateDefault = this.domain.defaultSupplier && this.domain.defaultSupplier.original &&
                    this.domain.defaultSupplier.current &&
                    this.domain.defaultSupplier.original.acIdSupplierRelPk !== this.domain.defaultSupplier.current.acIdSupplierRelPk &&
                    !this.domain.defaultSupplier.current.new;

                if (needUpdateDefault) {
                    this.loginIdService.setDefaultLoginIdSupplierAccess(this.domain.defaultSupplier.requestData);
                }
            })
    }

    dataModified() {
        this.domain.isEditMode = true;
    }

    convertLoginIdDetailsData(self) {
        self.domain.currentSelectedLoginIdDetail.lastLoggedInDateText = self.domain.currentSelectedLoginIdDetail.lastLoggedInDate ? self.dateToFrmtDateDetailed(self.domain.currentSelectedLoginIdDetail.lastLoggedInDate) : null;
        self.domain.currentSelectedLoginIdDetail.dateModifiedText = self.domain.currentSelectedLoginIdDetail.dateModified ? self.dateToFrmtDateDetailed(self.domain.currentSelectedLoginIdDetail.dateModified) : null;
        self.domain.currentSelectedLoginIdDetail.chgPwNextLoginValue = self.domain.currentSelectedLoginIdDetail.chgPwNextLogin == 'T' ? true : false;
        self.domain.currentSelectedLoginIdDetail.receiveAmEmailValue = self.domain.currentSelectedLoginIdDetail.receiveAmEmail == 'T' ? true : false;
        self.domain.currentSelectedLoginIdDetail.receiveCaEmailValue = self.domain.currentSelectedLoginIdDetail.receiveCaEmail == 'T' ? true : false;
        self.domain.currentSelectedLoginIdDetail.receiveChEmailValue = self.domain.currentSelectedLoginIdDetail.receiveChEmail == 'T' ? true : false;
        self.domain.currentSelectedLoginIdDetail.receiveDmEmailValue = self.domain.currentSelectedLoginIdDetail.receiveDmEmail == 'T' ? true : false;
        self.domain.currentSelectedLoginIdDetail.receiveNcEmailValue = self.domain.currentSelectedLoginIdDetail.receiveNcEmail == 'T' ? true : false;
        self.domain.currentSelectedLoginIdDetail.receiveRiEmailValue = self.domain.currentSelectedLoginIdDetail.receiveRiEmail == 'T' ? true : false;
        self.domain.currentSelectedLoginIdDetail.receiveSprEmailValue = self.domain.currentSelectedLoginIdDetail.receiveSprEmail == 'T' ? true : false;
        self.domain.currentSelectedLoginIdDetail.receiveTmEmailValue = self.domain.currentSelectedLoginIdDetail.receiveTmEmail == 'T' ? true : false;
        self.domain.currentSelectedLoginIdDetail.receiveGtEmailValue = self.domain.currentSelectedLoginIdDetail.receiveGtEmail == 'T' ? true : false;
    }
}

export default LoginIdController;
