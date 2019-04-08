// LINT_TAG 70C916F20F22AFC17103A5D52AB709BA504E4B9B8F1DFE6477208E4A24FECEEC
'use strict';
import $log from 'hlog';
import ComponentController from '../components.controller';
import { openDataSegmentFindForm } from './../common/dataSegmentFindForm/dataSegmentFindForm.controller';

class ReceivingInspectionController extends ComponentController {
    constructor(name, receivingInspectionService, dataService, $state, receivingInspectionDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super(name, dataService, $state, $q, $scope);
        this.domain = receivingInspectionDomain;
        this.Scope = $scope.vm;
        this.segmentScope = $scope;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.receivingInspectionService = receivingInspectionService;
        this.vari = this.dataService.returnLanguage();
        this.timeout = $timeout;
        if (!this.vari) {
            this.initLanguage($timeout);
        }
        this.messageDialogBoxService = messageDialogBoxService;
        let self = this;
        $scope.$on('UPDATE_LANG', function (event, arg) {
            self.vari = self.dataService.returnLanguage();
        });

        $scope.$on('tip:logout', (event) => {
            this.removeOrAddListeners(false);
            var doLogout = this.cleanup("tip:logout");
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });

        this.loading = false;
        this.domain.isScreenReadOnly = true;
        if (this.userData && this.userData.menuAccessMap["RIfrmRIInspect2"].accessType == 'E') {
            this.domain.isScreenReadOnly = false;
        }

        if (this.objectIsEmpty(this.domain.riSetup)) {
            this.riSetupData();
        } else {
            this.canCreateSiSetup = this.domain.riSetup.activateSrcInsp == 'T';
        }

        if (this.objectIsEmpty(this.domain.riPwAdmin) || this.objectIsEmpty(this.domain.psPwAdmin)) {
            this.getPwAdmin();
        } else {
            this.canCreateSiModule = this.domain.psPwAdmin.allowCreateSi == 'T';
        }

    }

    /**Called when user click on Add Data segment from NC Type setup */
    addDataSegment() {
        let findFormParams = {
            appliesTo: "NC"
        }
        openDataSegmentFindForm(this, false, findFormParams, this.timeout);
    }

    /**Called when user click on Ok button in data segment find form*/
    dataSegmentFindFormGridClickOK(selectedRow) {
        let selectedElements = selectedRow.length > 0 ? selectedRow : null;
        if (selectedElements) {
            for (let i = 0; i < selectedElements.length; i++) {
                let duplicateElement = this.lookUpUIElementById[selectedElements[i].elementId];
                if (duplicateElement) {
                    this.messageDialogBoxService.show(this.vari[0].DUPLICATE_DATA_SEGMENT_IN_TAB, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let newElementToAdd = angular.copy(selectedElements[i]);
                    // newElementToAdd.isRequired = 'T';
                    this.prepareElementToDisplay(newElementToAdd);
                    this.NCDrawerView.push(newElementToAdd);
                    this.lookUpUIElementById[newElementToAdd.id] = newElementToAdd;
                    this.hasCustomElement = true;
                    this.isCustomElementUpdated = true;
                }
            }
        }
    }

    riSetupData() {
        let params = {
            businessUnit: this.userData.businessUnit
        }
        this.dataService.getSIConfig(params)
            .then(result => {
                if (result.data.message) {
                    this.$state.go('error', {
                        data: result.data.message
                    });
                } else {
                    this.domain.setRiSetup(result.data.riSetup);
                    this.canCreateSiSetup = result.data.riSetup.activateSrcInsp == 'T';
                }
            });
    }


    getPwAdmin() {
        let params = {
            loginId: this.userData.loginId,
            businessUnit: this.userData.businessUnit
        }

        return this.dataService.getSiPwAdmin(params)
            .then(data => {
                $log.info('get pwadmin: ', data);
                if (data.data.message) {
                    this.$state.go('error', {
                        data: this.getVariMessage(data.message)
                    });
                } else {
                    this.domain.setRiPwAdmin(data.data.riPwAdmin);
                    this.domain.setPsPwAdmin(data.data.psPwAdmin);
                    this.canCreateSiModule = data.data.psPwAdmin.allowCreateSi == 'T';
                }
            });
    }

    getInspStatus() {
        if(this.domain.modifiedRiIdentRec && this.domain.modifiedRiIdentRec.riRecord) {
            return this.domain.modifiedRiIdentRec.riRecord.inspStatus;
        } else if(this.domain.currentSelectedRI) {
            return this.domain.currentSelectedRI.inspStatus;
        } else {
            return null;
        }
    }

    checkNavigationValidity() {
        let tabs = ["receivingInspectionIdentification", "receivingInspectionCriteria", "nonTraceableResultRI", "traceableResultRI"];
        if (tabs.indexOf(this.name) > -1) {
            return this.domain.recordIsEdited;
        }
        return false;
    }

    openSaveCancelWarningModal() {
        this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
        this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
    }

    valueChanged() {
        if(!this.loading) {
            this.domain.recordIsEdited = true;
        }
    }

    cleanup(eventType, event) {
        $log.info("cleanup eventType =" + eventType);
        var doLogout = true;
        switch (eventType) {
            case "stateChange":
                super.cleanup();
                $log.info("goingtostate=", super.getGoingToState());
                if (this.checkNavigationValidity()) {
                    event.preventDefault();
                    this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    this.openSaveCancelWarningModal();
                }
                doLogout = false;
                break;
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler":
            case "tip:logout":
                $log.info("unloadHandler");
                doLogout = false;
                break;
        }
        return doLogout;
    }

    doFocus() {
        if (this.domain.focusId) { //set focus for validation.
            $('#' + this.domain.focusId + this.domain.suffixFocusId).focus();
            this.domain.focusId = "";
        }
    }

    getSiteCode(supplier) {
        if (this.userData.restrictSupplier) {
            let siteCodeList = [];
            for (var i in this.userData.supplierSiteCodeMap[supplier]) {
                siteCodeList.push(this.userData.supplierSiteCodeMap[supplier][i]);
            }
            return siteCodeList;
        }
        return [];
    }

    isSerialized() {
        return this.domain.modifiedRiIdentRec.riRecord && (this.domain.modifiedRiIdentRec.riRecord.isSerialized == 'T' || this.domain.modifiedRiIdentRec.riRecord.isLotSerial == 'T');
    }

    isTraceable() {
        return this.isSerialized() || (this.domain.modifiedRiIdentRec.riRecord && this.domain.modifiedRiIdentRec.riRecord.isLotControlled);
    }
    
    saveRITransactList(serialOnly = false) {
        return new Promise((resolve, reject) => {
          let params = {
              serialOnly: !!serialOnly,
              businessUnit: this.domain.modifiedRiIdentRec.riRecord.businessUnit,
              risn: this.domain.modifiedRiIdentRec.riRecord.risn,
              transactList: this.transactList,
              userAcceptedWarnings: this.userAcceptedWarnings ? this.userAcceptedWarnings : []
          };
          this.receivingInspectionService.saveRITransactList(params).then(data => {
              if (data.message) {
                  return this.handleTransactListValidation(data.message).then(res => {
                      res.yes = true;
                      resolve(res);
                    }).catch(err => reject(err));
              } else {
                  this.domain.modifiedRiIdentRec.transactList = data.transactList;
                  resolve(data);
              }
          });
        });
    }

    // Transaction Validation part

    handleTransactListValidation(message, serialOnly) {
        return new Promise((resolve, reject) => {
            let errors;
            let isJson = true;
            let self = this;
            try {
                errors = JSON.parse(message);
            } catch (e) {
                isJson = false;
            }
            if (message.indexOf("exception") >= 0 || !isJson) {
                if (this.vari[0][message]) {
                    this.warningMessage = this.vari[0][message];
                } else {
                    this.warningMessage = message;
                }
                this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(response => {
                    if (response == this.enums.MESSAGE_DIALOG_BOX.OK) {
                        reject(response);
                    }
                });
            } else {
                this.validData = true;
                this.domain.savedDataConfirmMsgs = [];
                this.userAcceptedWarnings = [];

                let str = "";
                let errorMsg = "";
                let ekey = "";
                let dkey = "";

                Object.keys(errors).forEach(key => {
                    let valType = errors[key][0];
                    if (valType == 'V' || valType == 'N') {
                        self.validData = false;
                        ekey = errors[key][1];
                        str = self.vari[0][ekey];
                        dkey = key;
                        errorMsg += (str.replace("%1%", self.vari[0][dkey]) + '\n');
                    } else {
                        ekey = errors[key][1];
                        let pair = [key, ekey];
                        self.domain.savedDataConfirmMsgs.push(pair);
                    }
                });

                if (!this.validData) {
                    // If there are Errors, user cannot continue.
                    this.domain.savedDataConfirmMsgs = [];
                    this.warningMessage = errorMsg;
                    this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(response => {
                        if (response == this.enums.MESSAGE_DIALOG_BOX.OK) {
                            reject(response);
                        }
                    });
                } else {
                    // If there are Warnings, user must accept them to continue
                    if (this.domain.savedDataConfirmMsgs != []) {
                        this.showNextTransactionWarningMessage(serialOnly).then(res => resolve(res).catch(err => reject(err)));
                    } else {
                        resolve();
                    }
                }
            }
        });
    }

    showNextTransactionWarningMessage(serialOnly) {
        return new Promise((resolve, reject) => {
          if (this.domain.savedDataConfirmMsgs.length) {
              let key = this.domain.savedDataConfirmMsgs[0][0];
              let ekey = this.domain.savedDataConfirmMsgs[0][1];
              let dkey = key;

              this.domain.focusId = key;
              let createWarningMessage = this.vari[0][ekey];
              createWarningMessage = createWarningMessage.replace("%1%", this.vari[0][dkey]);
              this.confirmMessage = createWarningMessage;
              this.messageDialogBoxService.show(this.confirmMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                  if (response == this.enums.MESSAGE_DIALOG_BOX.NO) {
                      reject(response);
                  } else {
                      this.userAcceptedWarnings.push(this.domain.focusId);
                      this.showNextTransactionWarningMessage(serialOnly).then(res => resolve(res).catch(err => reject(err)));
                  }
              });
          } else {
              this.saveFunction(serialOnly).then(res => resolve(res).catch(err => reject(err)));
          }
        });
    }

    isTraceControlled() {
        if(!this.domain.currentSelectedRI) return false;
        return this.domain.currentSelectedRI.isSerialized == 'T' || this.domain.currentSelectedRI.isLotControlled == 'T';
    }

    processReport(){
        let form = this.constructDownloadForm();
        form.submit();
        document.body.removeChild( form );
        return;
    }

    constructDownloadForm() {
        this.API_BASE_URL = this.dataService.API_BASE_URL;
        var url = this.API_BASE_URL + 'ri/getRiReport';
        var form = document.createElement( "form" );
        form.method = "POST";
        form.action = url;
        form.encoding = "application/x-www-form-urlencoded";

        this.addFieldsToDownloadForm( form );

        document.body.appendChild( form );

        return form;
    }
    addFieldsToDownloadForm ( form ) {
        let params = this.prepParamsForReport();

        Object.keys( params ).forEach( function ( key ) {
            var value = params[key];

            var hiddenField = document.createElement( "input" );
            hiddenField.setAttribute( "type", "hidden" );
            hiddenField.setAttribute( "name", key );
            hiddenField.setAttribute( "value", value );

            form.appendChild( hiddenField );
        } );
    }

    prepParamsForReport () {
        let params = {};
        params.businessUnit = this.userData.businessUnit;
        params.risn = this.domain.currentSelectedRI.risn;
        return params;
    }

}

export default ReceivingInspectionController;
