// LINT_TAG 49A262FAA92FBACF7E807A1EFCA5FB5F17981B40CF56A53C8D9A36915D1977C3
'use strict';
import $log from 'hlog';
import LogEventsController from '../logEvents.controller';
import { openPartNumberFindForm } from '../../common/partNumberFindForm/partNumberFindForm.controller';
import { openDataSegmentFindForm } from '../../common/dataSegmentFindForm/dataSegmentFindForm.controller';
import { openWorkOrderFindForm } from '../../common/workOrderFindForm/workOrderFindForm.controller';

class LogEventsQueryController extends LogEventsController {
    constructor(logEventsQueryService, dataService, $state, logEventsDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService, $compile, eventsdomain) {
        super(logEventsQueryService, dataService, $state, logEventsDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService, $compile, eventsdomain);
        this.scope = $scope;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.logEventsQueryService = logEventsQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.domain = logEventsDomain;
        this.partNumberMRUValues = this.dataService.getMRUList( "partNumberMRU" );
        this.workOrderMRUValues = this.dataService.getMRUList( "workOrderMRU" );
        this.findFormLoaded = {};
    }

    clearQuery() {
        this.domain.queryData = {};
    }

    queryData() {
        if (this.domain.queryData.partNumber) {
            this.dataService.addMRUEntry('partNumberMRU', this.domain.queryData.partNumber);
        }
        if (this.domain.queryData.workOrder) {
            this.dataService.addMRUEntry('workOrderMRU', this.domain.queryData.workOrder);
        }
        let params = {
            "partNumber":    this.domain.queryData.partNumber,
            "serialNumber":  this.domain.queryData.serialNumber,
            "workOrder":     this.domain.queryData.workOrder,
            "eventType":     this.domain.queryData.eventType,
            "segment":       this.domain.queryData.segment,
            "segmentResult": this.domain.queryData.segmentResult,
            "rStatus":       this.domain.active == true ? "A" : "I",
            "businessUnit":  this.userData.businessUnit
        };
        return this.dataService.getLogEventSummaryList(params).then(result => result.data).then(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.activeQuery = this.domain.active;
                this.domain.originalGridData = data.summaryList;
                this.domain.currentRecordIndex = null;
                this.domain.currentSelectedRecord = null;
                this.scope.$emit('UPDATE_INTERVAL_CONTROL_GRID');
                this.navToListTab();
            }
        });
    }

    openPartNumberFindForm () {
        this.findFormLoaded.partNumberFindForm = true;
        this.timeout(() => {
            openPartNumberFindForm( this, true );
        }, 0);
    }

    partNumberFindFormGridClickOK ( selectedRows ) {
        angular.element( '#partNumberQuery' ).modal( 'hide' );
        if (selectedRows && selectedRows.length > 0) {
            this.domain.queryData.partNumber = selectedRows[0].partNumber;
        }
    }

    openWorkOrderFindForm () {
        this.findFormLoaded.workOrderFindForm = true;
        this.timeout(() => {
            openWorkOrderFindForm( this );
            angular.element( '#WorkOrderFind' ).modal( 'show' );
        }, 0);
    }

    selectWorkOrderFind ( rowData ) {
        angular.element( '#WorkOrderFind' ).modal( 'hide' );
        if (rowData) {
            this.domain.queryData.workOrder = rowData.workOrder;
        }
    }

    openDataSegmentFindForm() {
        this.findFormLoaded.dataSegmentFindForm = true;
        this.timeout(() => {
            let findFormParams = {
                "appliesTo": "fleetManagement"
            };
            openDataSegmentFindForm(this, true, findFormParams, this.timeout);
        }, 0);
    }

    /**Called when user click on Ok button in data segment find form*/
    dataSegmentFindFormGridClickOK (selectedRows) {
        if (selectedRows && selectedRows.length > 0) {
            this.domain.queryData.segment = selectedRows[0].label;
        }
    }
}

export default LogEventsQueryController;
