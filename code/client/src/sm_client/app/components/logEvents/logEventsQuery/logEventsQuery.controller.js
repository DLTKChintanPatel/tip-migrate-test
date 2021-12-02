// LINT_TAG 90BA30D27AE76A5ACF8273E1408C199C20C311ABEA87C56936C937345BCE8EDC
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
        this.partNumberMRUValues = this.dataService.getMRUList("partNumberMRU");
        this.workOrderMRUValues = this.dataService.getMRUList("workOrderMRU");
        this.segmentMRUValues = this.dataService.getMRUList("segmentMRU");
        this.eventTypeList = [ '' ];
        this.findFormLoaded = {};
        this.getEventTypeList();
    }

    getEventTypeList () {
        let params = {
            "eventType":    null,
            "description":  null,
            "rStatus":      'A',
            "businessUnit": this.userData.businessUnit
        };
        this.dataService.getEventList(params).then( data => {
            if (data.data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (data.data.eventList) {
                    this.eventTypeList = data.data.eventList.map(event => event.eventType);
                    this.eventTypeList = this.eventTypeList.sort((a, b) => a > b ? 1 : -1);
                    this.eventTypeList.splice(0, 0, '');
                }
            }
        });
    }

    clearQuery() {
        this.domain.queryData = {};
        this.domain.active = true;
    }

    queryData() {
        if (this.domain.queryData.partNumber) {
            this.dataService.addMRUEntry('partNumberMRU', this.domain.queryData.partNumber);
        }
        if (this.domain.queryData.workOrder) {
            this.dataService.addMRUEntry('workOrderMRU', this.domain.queryData.workOrder);
        }
        if (this.domain.queryData.segment) {
            this.dataService.addMRUEntry('segmentMRU', this.domain.queryData.segment);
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
            let params = {
                "forceTraceBySerialNumber": 'T'
            };
            openPartNumberFindForm(this, true, params);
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
