// LINT_TAG 516E8412854D8A70C9BA357B9243ED56621656CA2E9FDB8D76971EAA6B1B2A13
'use strict';
import $log from 'hlog';
import ComponentController from '../components.controller';

class CharManagementController extends ComponentController {
    constructor(name, charManagementService, dataService, $state, charManagementDomain, $q, $scope, $timeout, messageDialogBoxService) {
        super(name, dataService, $state, $q, $scope);
        this.charManagementService = charManagementService;
        this.dataService = dataService;
        this.domain = charManagementDomain;
        this.scope = $scope;
        this.timeout = $timeout;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();

        if (!this.vari) {
            this.initLanguage(this.timeout);
        }

        let self = this;
        this.scope.$on('UPDATE_LANG', function (event, arg) {
            self.vari = self.dataService.returnLanguage();
        });

        this.scope.$on('tip:logout', (event) => {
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
    }

    create() {
        this.attachedDocuments = [];
        this.documentNames = [];
        let self = this;
        if (this.inputElem == null) {
            this.inputElem = document.createElement("INPUT");
            this.inputElem.setAttribute("type", "file");
            this.inputElem.setAttribute("ng-model", "file");
            this.inputElem.setAttribute("multiple", "true");
            this.inputElem.addEventListener('change', function (evt) {
                self.domain.fileRef = evt.target.files[0];
                self.initNewRecord(self.domain.fileRef.name);
            }, false);
        }
        this.inputElem.click();
    }

    initNewRecord(fileName) {
        this.charManagementRecord = {
            "drawaing":         "",
            "drawingNumber":    "",
            "firstarticle":     "F",
            "lotByLot":         "T",
            "engineering":      "F",
            "periodicInsp":     "F",
            "appliesToCertify": "F",
            "sourceInsp":       "F",
            "periodType":       "N",
            "fileName":         fileName,
            "businessUnit":     this.userData.businessUnit
        };

        this.domain.currentSelectedRecord = this.charManagementRecord;

        let params = {
            "charManagement": this.apqRecord.apqsn,
            "newRecord":      true,
            "businessUnit":   this.userdata.businessUnit
        };
        return this.apqProcessingService.getApqTaskPlanList(params)
            .then(data => {
                this.domain.currentSelectedRecord = data.charManagement;
                self.scope.$broadcast("CREATE_NEW");
            });
    }
}

export default CharManagementController;
