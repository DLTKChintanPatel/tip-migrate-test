// LINT_TAG 8A381C27BABD80066CD8047A4E70C2F38FF070C6E8BE4ED15E87FAC186D72DEE
'use strict';
import $log from 'hlog';
import DataSegmentController from './../dataSegment.controller';
import GridController from './../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig } from './../../../grid/grid.controller';

class DataSegmentQueryController extends DataSegmentController {
    constructor(dataSegmentQueryService, dataService, $state, datasegmentdomain, $stateParams, $q, $scope, $location, $timeout, datasegmentservice, messageDialogBoxService) {
        super('dataSegmentQuery', dataService, datasegmentdomain, dataSegmentQueryService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService, $location);
        this.scope = $scope;
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.dataSegmentQueryService = dataSegmentQueryService;
        this.dataSegmentService = datasegmentservice;
        this.parentScope = $scope.$parent.$parent.vm;
        super.activate();
        this.domain = datasegmentdomain;
        this.domain.clear();
        this.warningMessage = "";
        this.domain.disableNavigation = true;
        this.domain.disableReactivate = true;

        if ($stateParams && $stateParams.accessType && $stateParams.accessType) {
            this.domain.viewOnly = $stateParams.accessType != "E";
        }
        this.initializeVariables();
        this.setUserAccess();
        let self1 = this;
        $scope.$on('LANGUAGE_READY', function (event, arg) {
            self1.vari = self.dataService.returnLanguage();
            self1.segmentTypeList = this.dataSegmentService.getSegmentTypeList(self1.vari[0]);
        });
        $scope.$on('CREATE_SEGMENT', function (event, arg) {
            self1.$state.go("app.datasegment.datasegmentdetail", { 'initNew': true });
        });

        this.domain.originalGridData = this.domain.dataSegmentGridData;
    }

    setUserAccess() {
        this.screenIsViewOnly = false;
        if (this.segmentRecord && !angular.equals(this.segmentRecord, {})) {
            this.screenIsViewOnly = (this.userData.businessUnit != this.segmentRecord.businessUnit);
        } else {
            this.screenIsViewOnly = true;
        }
        this.domain.createNewDisable = false;
        this.domain.deleteDisable = true;
        this.domain.saveDataDisable = true;
    }
    initializeVariables() {
        this.segmentTypeList = this.dataSegmentService.getSegmentTypeList(this.vari[0]);
        this.segmentName = "";
        this.segmentType = "";
        this.appliesToOperation = undefined;
        this.appliesToAM = undefined;
        this.appliesToDM = undefined;
        this.appliesToGT = undefined;
        this.appliesToSN = undefined;
        this.appliesToCA = undefined;
        this.appliesToNC = undefined;
        this.appliesToCH = undefined;
        this.appliesToRI = undefined;
        this.appliesToIP = undefined;
        this.appliesToSR = undefined;
        this.appliesToAPQ = undefined;
        this.appliesToRSK = undefined;
        this.appliesToFME = undefined;
        this.appliesToCM = undefined;
        this.appliesToFleetManagement = undefined;
        this.dataCaptureLevel = "";
        this.domain.deleteDisable = true;
        this.domain.createNewDisable = false;
        this.domain.saveDataDisable = true;
        this.domain.active = this.domain.active == false ? false : true;
    }

    performQuery() {
        var elementType = "";
        if (this.segmentType) {
            // reset elementType from datetimewithstamp to datetime
            elementType = this.segmentType.id == "datetimewithstamp" ? 'datetime' : this.segmentType.id;
        }

        let params = {
            "label":                    this.segmentName,
            "elementType":              elementType,
            "businessUnit":             this.userData.businessUnit,
            "appliesToOperation":       this.appliesToOperation == true ? "T" : (this.appliesToOperation == false ? 'F' : this.appliesToOperation),
            "appliesToAM":              this.appliesToAM == true ? "T" : (this.appliesToAM == false ? 'F' : this.appliesToAM),
            "appliesToDM":              this.appliesToDM == true ? "T" : (this.appliesToDM == false ? 'F' : this.appliesToDM),
            "appliesToGT":              this.appliesToGT == true ? "T" : (this.appliesToGT == false ? 'F' : this.appliesToGT),
            "appliesToSN":              this.appliesToSN == true ? "T" : (this.appliesToSN == false ? 'F' : this.appliesToSN),
            "appliesToCA":              this.appliesToCA == true ? "T" : (this.appliesToCA == false ? 'F' : this.appliesToCA),
            "appliesToNC":              this.appliesToNC == true ? "T" : (this.appliesToNC == false ? 'F' : this.appliesToNC),
            "appliesToRI":              this.appliesToRI == true ? "T" : (this.appliesToRI == false ? 'F' : this.appliesToRI),
            "appliesToIP":              this.appliesToIP == true ? "T" : (this.appliesToIP == false ? 'F' : this.appliesToIP),
            "appliesToCH":              this.appliesToCH == true ? "T" : (this.appliesToCH == false ? 'F' : this.appliesToCH),
            "appliesToSR":              this.appliesToSR == true ? "T" : (this.appliesToSR == false ? 'F' : this.appliesToSR),
            "appliesToAPQ":             this.appliesToAPQ == true ? "T" : (this.appliesToAPQ == false ? 'F' : this.appliesToAPQ),
            "appliesToRSK":             this.appliesToRSK == true ? "T" : (this.appliesToRSK == false ? 'F' : this.appliesToRSK),
            "appliesToFME":             this.appliesToFME == true ? "T" : (this.appliesToFME == false ? 'F' : this.appliesToFME),
            "appliesToCM":              this.appliesToCM == true ? "T" : (this.appliesToCM == false ? 'F' : this.appliesToCM),
            "appliesToFleetManagement": this.appliesToFleetManagement == true ? "T" : (this.appliesToFleetManagement == false ? 'F' : this.appliesToFleetManagement),
            "dataCaptureLevel":         this.dataCaptureLevel,
            "isFromDataSegmentQuery":   true,
            "RStatus":                  this.domain.active == true ? "A" : "I"
        };
        this.dataSegmentQueryService.findCustomElement(params).then(data =>{
            if (data.message) {
                this.warningMessage = data.message;
                angular.element("#warningModal").modal("show");
            } else {
                if (data.customElements) {
                    // changing elementType from datetime to datetimewithstamp
                    // to enable stamp functionality in tipqaui
                    this.dataSegmentService.updateElementType(data.customElements);
                    this.domain.dataSegmentGridData = data.customElements;
                } else {
                    this.domain.dataSegmentGridData = [];
                }
                this.domain.firstLoad = true;
                this.domain.currentSelectedDataSegment = {};
                this.$state.go("app.datasegment.datasegmentlist");
            }
        });
    }

    clear() {
        this.initializeVariables();
    }
}

export default DataSegmentQueryController;
