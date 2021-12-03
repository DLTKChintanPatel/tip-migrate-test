// LINT_TAG E46C190B4FE80984084A06DE8C9BD047E7D256C3979615C9512C0D476FFD4638
'use strict';
import $log from 'hlog';

import ComponentController from '../../../components.controller';

import { openPartNumberFindForm } from '../../../common/partNumberFindForm/partNumberFindForm.controller';
import { openWorkOrderFindForm } from '../../../common/workOrderFindForm/workOrderFindForm.controller';
import { openOperationFindForm } from '../../../common/operationFindForm/operationFindForm.controller';
import { openFactoryFindForm } from '../../../common/factoryFindForm/factoryFindForm.controller';
import { openWorkCenterFindForm } from '../../../common/workCenterFindForm/workCenterFindForm.controller';
import { openCommodityFindForm } from '../../../common/commodityFindForm/commodityFindForm.controller';
import { openPartGroupFindForm } from '../../../common/partGroupFindForm/partGroupFindForm.controller';
import { openLocationFindForm } from '../../../common/locationFindForm/locationFindForm.controller';
import { openProgramFindForm } from '../../../common/programFindForm/programFindForm.controller';
import { openProjectFindForm } from '../../../common/projectFindForm/projectFindForm.controller';
import moment from 'moment';
class FirstPassYieldController extends ComponentController {
    constructor(firstPassYieldService, dataService, $state, firstPassYieldDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('firstpassyield', dataService, $state, $q, $scope, firstPassYieldDomain);

        this.dataService = dataService;
        this.firstPassYieldService = firstPassYieldService;
        this.domain = firstPassYieldDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.$timeout = $timeout;

        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();

        this.findFormLoaded = {};
        this.clearFields();

        let self = this;
        this.workOrderMRUValues = this.dataService.getMRUList("workOrderMRU");
        this.partNumberMRUValues = this.dataService.getMRUList("partNumberMRU");
        this.workCenterMRUValues = this.dataService.getMRUList("workCenterMRU");
        this.commodityCodeMRUValues = this.dataService.getMRUList("commodityCodeMRU");

        $scope.$on('tip:logout', () => {
            $log.info("FirstPassYieldController tip:logout");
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
    }

    isValid(record) {
        if (moment(record.fromDate).isAfter(record.toDate)) {
            return false;
        }
        return true;
    }

    runReport() {
        if ( this.params && this.params.fromDate && this.params.toDate ) {
            if (!this.isValid(this.params)) {
                this.messageDialogBoxService.show("FROMDATE_MUST_BE_LESS_THAN_OR_EQUAL_TO_TODATE", this.enums.MESSAGE_DIALOG_BOX.OK);
                return ;
            }
            if (this.params.fromDate) {
                this.params.dateFrom = this.dateToFrmtDate(this.params.fromDate);
            }
            if (this.params.toDate) {
                this.params.dateTo = this.dateToFrmtDate(this.params.toDate);
            }
            if (this.params.workOrder) {
                this.dataService.addMRUEntry('workOrderMRU', this.params.workOrder);
            }
            if (this.params.partNumber) {
                this.dataService.addMRUEntry('partNumberMRU', this.params.partNumber);
            }
            if (this.params.workCenter) {
                this.dataService.addMRUEntry('workCenterMRU', this.params.workCenter);
            }
            if (this.params.commodityCode) {
                this.dataService.addMRUEntry('commodityCodeMRU', this.params.commodityCode);
            }
            
            this.getReport();
        } else {
            this.messageDialogBoxService.show("RPT_GEN_DATE_REQ", this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    getReport() {
        let self = this;
        this.dataService.getFirstPassYieldReport(this.params).then( result => {
            let message = result.headers('Warning');
            if (message) {
                self.messageDialogBoxService.show(message, self.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                let contentDispositionHeader = result.headers('Content-Disposition');
                let fileName = contentDispositionHeader.split(';')[1].trim().split('=')[1].slice(1, -1);
                let file = new Blob([ result.data ], { "type": 'octet/stream' });
                let dllink = document.createElement('a');
                dllink.href = window.URL.createObjectURL(file);
                dllink.setAttribute("download", fileName);
                document.body.appendChild(dllink);
                dllink.click();
                document.body.removeChild(dllink);
            }
        });
    }

    clearFields() {
        this.params = {};
        this.params.toDate = new Date();
        let millis = this.params.toDate.getTime() - 2592000000; //30 day window
        this.params.fromDate = new Date(millis);
        this.params.businessUnit = this.userData.businessUnit;
        this.params.loginId = this.userData.loginId;
        this.params.groupBy = "partNumber";
        this.params.yieldBy = "none";
    }

    partNumberFind() {
        this.findFormLoaded.partNumber = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            openPartNumberFindForm(this, true);
        }, 0);
    }

    partNumberFindFormGridClickOK(rows) {
        this.params.partNumber = rows[0].partNumber;
        this.params.partRevision = rows[0].partRevision;
    }

    workOrderFind() {
        this.findFormLoaded.workOrder = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            openWorkOrderFindForm(this);
        }, 0);
    }

    selectWorkOrderFind(row) {
        this.params.workOrder = row.workOrder;
    }

    openOperationFindForm() {
        let params = {
            "unsetAll":  true,
            "appliesTo": [ "APPLIES_TO_IP" ]
        };
        this.findFormLoaded.operation = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            openOperationFindForm(this, params);
            setTimeout(() => {
                angular.element("#OperationFind").modal("show");
            }, 0);
        }, 0);
    }

    selectOperationFind(selectRow) {
        angular.element("#OperationFind").modal("hide");
        if (selectRow && selectRow.length > 0) {
            this.params.operationCode = selectRow[0].operationCode;
        }
    }

    openFactoryCodeFindForm () {
        this.findFormLoaded.factoryCode = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            angular.element( '#factoryQuery' ).modal( 'show' );
            openFactoryFindForm( this );
        }, 0);
    }

    factoryFindFormGridClickOK ( selectedRow ) {
        angular.element( '#factoryQuery' ).modal( 'hide' );
        this.params.factoryCode = selectedRow[0].factoryCode;
    }

    openWorkCenterFindForm() {
        this.findFormLoaded.workCenter = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            angular.element( '#workCenterFormQuery' ).modal( 'show' );
            openWorkCenterFindForm(this);
        }, 0);
    }

    workCenterFindFormGridClickOK(row) {
        angular.element( '#workCenterFormQuery' ).modal( 'hide' );
        if (row && row.length > 0) {
            this.params.workCenter = row[0].workCenter;
        }
    }

    openCommodityFindForm () {
        this.findFormLoaded.commodityCode = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            angular.element( '#commodityQuery' ).modal( 'show' );
            openCommodityFindForm( this, false );
        }, 0);
    }

    commodityFindFormGridClickOK ( selectedRow ) {
        angular.element( '#commodityQuery' ).modal( 'hide' );
        if (selectedRow && selectedRow[0] && selectedRow[0].commRefNum) {
            this.params.commodityCode = selectedRow[0].commRefNum;
        }
    }

    openPartGroupFindForm() {
        this.findFormLoaded.tippartgroupfindform = true;
        setTimeout(() => {
            angular.element('#partGroupQuery').modal('show');
            openPartGroupFindForm(this);
        }, 0);
    }
    partGroupFindFormGridClickOK(data) {
        this.params.partGroup = data[0].partGroup;
        angular.element('#partGroupQuery').modal('hide');
    }

    openLocationFindForm() {
        this.findFormLoaded.locationCode = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            angular.element('#locationQuery').modal('show');
            let findFormParams = {};
            findFormParams.moduleType = "IP";
            openLocationFindForm(this, findFormParams, false);
        }, 0);
    }

    locationFindFormGridClickOK(selectedRow) {
        angular.element('#locationQuery').modal('hide');
        if (selectedRow && selectedRow[0] && selectedRow[0].locateCode) {
            this.params.locationCode = selectedRow[0].locateCode;
        }
    }

    openProgramFindForm () {
        this.findFormLoaded.programCode = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            angular.element( '#programQuery' ).modal( 'show' );
            openProgramFindForm( this, null, false );
        }, 0);
    }

    programFindFormGridClickOK ( selectedRow ) {
        angular.element( '#programQuery' ).modal( 'hide' );
        if (selectedRow && selectedRow[0] && selectedRow[0].programCode) {
            this.params.programCode = selectedRow[0].programCode;
        }
    }

    openProjectFindForm () {
        this.findFormLoaded.project = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            angular.element( '#projectQuery' ).modal( 'show' );
            openProjectFindForm( this, null, false );
        }, 0);
    }

    projectFindFormGridClickOK ( selectedRow ) {
        angular.element( '#projectQuery' ).modal( 'hide' );
        if (selectedRow && selectedRow[0] && selectedRow[0].project) {
            this.params.project = selectedRow[0].project;
        }
    }
}

export default FirstPassYieldController;
