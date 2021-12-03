// LINT_TAG 71177EE82FD417EC7145A5EB6528EF4D498C857E561D77ECED2F935CF3C7A17B
'use strict';
import $log from 'hlog';
import ChEscalationController from '../chEscalation.controller';
import { openComplaintFindForm } from '../../../../../common/complaintFindForm/complaintFindForm.controller';

class ChEscalationQueryController extends ChEscalationController {
    constructor(chEscalationQueryService, dataService, $state, chEscalationDomain, $stateParams, $q, $scope, $location, $timeout, chEscalationService, messageDialogBoxService) {
        super("chEscalationQuery", chEscalationService, dataService, $state, chEscalationDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.chEscalationQueryService = chEscalationQueryService;
        this.parentScope = $scope.$parent.$parent;
        this.chNumberMRUValues = this.dataService.getMRUList("chNumberMRU");
        this.loadChType();
    }

    loadChType() {
        if (this.domain.loadChType) {
            let params = {
                "businessUnit": this.userData.businessUnit
            };

            this.chEscalationQueryService.getChTypeList(params).then(data => {
                if (data.message) {
                    let warningMessage = data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.chTypeList = data.chTypeList;
                    this.domain.chTypeList.sort((a, b) => (a.chType > b.chType) ? 1 : -1);
                }
            });
            this.domain.loadChType = false;
        }
    }

    chTypeModified(chType) {
        let selectedChType = this.domain.chTypeList.find(item => item.chType == chType);
        if (selectedChType != null && selectedChType.typeDesc) {
            this.domain.queryData.typeDesc = selectedChType.typeDesc;
        }
    }

    clearQuery() {
        $log.info('clearQuery');
        this.domain.queryData = {
            "selectedStatus":        [],
            "allOpenStatusSelected": false
        };
        this.domain.toggleBtn = this.vari[0].ALL_OPEN;
    }

    dateChanged(dateField) {
        if (this.domain.queryData.nextEscDateFrom && this.domain.queryData.nextEscDateTo && this.domain.queryData.nextEscDateFrom > this.domain.queryData.nextEscDateTo) {
            this.domain.queryData[dateField] = null;
            let warningMessage = this.vari[0].FROMDATE_MUST_BE_LESS_THAN_OR_EQUAL_TO_TODATE ? this.vari[0].FROMDATE_MUST_BE_LESS_THAN_OR_EQUAL_TO_TODATE : "FROMDATE_MUST_BE_LESS_THAN_OR_EQUAL_TO_TODATE";
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    selectAllOpenStatus() {
        if (!this.domain.queryData.allOpenStatusSelected) {
            this.domain.queryData.selectedStatus = [ "NEW", "WE", "WCA", "WA", "WCL" ];
            this.domain.queryData.allOpenStatusSelected = true;
            this.domain.toggleBtn = this.vari[0].CLEAR;
        } else {
            this.domain.queryData.selectedStatus = [];
            this.domain.toggleBtn = this.vari[0].ALL_OPEN;
            this.domain.queryData.allOpenStatusSelected = false;
        }
    }

    queryData() {
        $log.info('queryData');
        if (this.domain.queryData.selectedStatus == null || this.domain.queryData.selectedStatus.length == 0) {
            let warningMessage = this.vari[0].YOU_MUST_SELECT_RECORD_STATUS_BEFORE_CONTINUING ? this.vari[0].YOU_MUST_SELECT_RECORD_STATUS_BEFORE_CONTINUING : 'YOU_MUST_SELECT_RECORD_STATUS_BEFORE_CONTINUING';
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        } else {
            if (this.domain.queryData.chnumber) {
                this.dataService.addMRUEntry('chNumberMRU', this.domain.queryData.chnumber);
            }
            let params = {
                "chType":           this.domain.queryData.chType,
                "chnumber":         this.domain.queryData.chnumber,
                "nextEscDateFrom":  this.domain.queryData.nextEscDateFrom,
                "nextEscDateTo":    this.domain.queryData.nextEscDateTo,
                "selectedChStatus": this.domain.queryData.selectedStatus,
                "businessUnit":     this.userData.businessUnit
            };
            this.chEscalationQueryService.getChEscalationList(params)
                .then( data => {
                    $log.info('chEscalationList: ', data);
                    if ( data.message ) {
                        let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        let modifiedData = data.escalationList.map(item => {
                            item.nextEscDateObject = item.nextEscDate ? new Date(item.nextEscDate) : null;
                            return item;
                        });
                        this.domain.originalGridData = modifiedData;
                        this.domain.currentRecordIndex = 0;
                        this.domain.currentSelectedRecord = {};
                        this.domain.createMapSource();
                        this.$state.go('app.chescalation.chescalationlist');
                    }
                } );
        }
    }

    openComplaintFind() {
        openComplaintFindForm(this, false);
    }

    complaintFindFormGridClickOK(row) {
        this.domain.queryData.chnumber = row.chnumber;
    }
}

export default ChEscalationQueryController;
